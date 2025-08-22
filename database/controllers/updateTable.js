import { db } from "../drivers/db.js";
import { getTableSchema } from "../utils/getTableSchema.js";
import { validateTableDataToUpdate } from "../utils/validateTableDataToUpdate.js";

// # Update user by ID
// { "where": { "id": 5 }, "data": { "name": "John Updated" } }

// # Update multiple users by role 
// { "where": { "role": "user" }, "data": { "role": "member" } }

// # Update with multiple conditions
// { "where": { "role": "admin", "name": "john" }, "data": { "email": "new@email.com" } }


export default async (req, res) => {
    try {
        const { table } = req.params;
        const { where, data } = req.body;

        // Validate input structure
        if (!data || Object.keys(data).length === 0) {
            return res.status(400).json({
                status: "error",
                message: "Send Data to update on table " + table
            });
        }

        if (!where || Object.keys(where).length === 0) {
            return res.status(400).json({
                status: "error",
                message: "Request body must contain 'where' object to identify records to update",
                example: {
                    where: { id: 1 },
                    data: { name: "Updated Name" }
                }
            });
        }

        // Get table schema
        const schema = await getTableSchema(table);
        
        // Validate update data against schema
        const validationErrors = validateTableDataToUpdate(data, schema);
        
        if (validationErrors.length > 0) {
            return res.status(400).json({
                status: "error",
                message: "Data validation failed",
                errors: validationErrors,
                availableFields: Object.keys(schema.columns).filter(field => !schema.autoFields.includes(field))
            });
        }

        // Validate WHERE clause fields exist
        const whereErrors = [];
        Object.keys(where).forEach(field => {
            let actualColumn = field;
            if (field.endsWith('_exact')) {
                actualColumn = field.replace(/_exact$/, '');
            }
            if (!schema.columns[actualColumn]) {
                whereErrors.push(`Unknown field '${field}' in WHERE clause`);
            }
        });

        if (whereErrors.length > 0) {
            return res.status(400).json({
                status: "error",
                message: "WHERE clause validation failed",
                errors: whereErrors,
                availableFields: Object.keys(schema.columns)
            });
        }

        // Build and execute UPDATE query
        let query = db.updateTable(table).set(data);
        
        // Add WHERE conditions
        Object.entries(where).forEach(([field, value]) => {
            if (field.endsWith('_exact')) {
                const actualColumn = field.replace(/_exact$/, '');
                query = query.where(actualColumn, '=', value);
              } else if (value === null) {
                query = query.where(field, 'is', null);
            } else if (!isNaN(value) && value !== '') {
                query = query.where(field, '=', parseFloat(value));
            } else {
                query = query.where(field, '=', value);
            }
        });

        const result = await query.returningAll().execute();
        
        if (result.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "No records found matching the WHERE conditions"
            });
        }

        res.status(200).json({
            status: "success",
            message: `Updated ${result.length} record(s) successfully`,
            data: result
        });
    } catch (error) {
        console.error('Database update error:', error);
        
        // Handle specific database errors
        if (error.message.includes('does not exist')) {
            return res.status(404).json({
                status: "error",
                message: `Table '${req.params.table}' does not exist`
            });
        }
        
        if (error.message.includes('duplicate key')) {
            return res.status(409).json({
                status: "error",
                message: "Update would create duplicate entry for unique field",
                error: error.message
            });
        }

        res.status(500).json({
            status: "error",
            message: "Failed to update data in database",
            error: error.message
        });
    }
};