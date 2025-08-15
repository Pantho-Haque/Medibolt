import { db } from "../drivers/db.js";
import { getTableSchema } from "../utils/getTableSchema.js";

// # Delete user by ID
// { "where": { "id": 5 } }

// # Delete multiple users by role
// { "where": { "role": "inactive" } }

// # Delete with multiple conditions
// { "where": { "role": "user", "status": "deleted" } }

// # Delete all records
// { "where": { "id": "*" }, "confirmDelete": true }

export default async (req, res) => {
    try {
        const { table } = req.params;
        const { where, confirmDelete } = req.body;
        // Safety check - require WHERE clause to prevent accidental full table deletion
        if (!where || Object.keys(where).length === 0) {
            return res.status(400).json({
                status: "error",
                message: "DELETE operations require 'where' conditions for safety",
                note: "To delete all records, use { \"where\": { \"id\": \"*\" }, \"confirmDelete\": true }",
                example: {
                    where: { id: 1 }
                }
            });
        }

        // Get table schema for validation
        const schema = await getTableSchema(table);

        // Validate WHERE clause fields exist
        const whereErrors = [];
        Object.keys(where).forEach(field => {
            if (field !== "*" && !schema.columns[field]) {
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

        
        if (where.id === "*" || where["*"]) {
            if (!confirmDelete) {
                return res.status(400).json({
                    status: "error",
                    message: "Deleting all records requires confirmation",
                    required: { "confirmDelete": true },
                    warning: "This will delete ALL records in the table!"
                });
            }

            
            const result = await db.deleteFrom(table).returningAll().execute();
            
            return res.status(200).json({
                status: "success",
                message: `Deleted ALL ${result.length} record(s) from table '${table}'`,
                deletedCount: result.length,
                data: result
            });
        }

        
        let query = db.deleteFrom(table);
        
        Object.entries(where).forEach(([field, value]) => {
            if (value === null) {
                query = query.where(field, 'is', null);
            } else if (value === 'not_null') {
                query = query.where(field, 'is not', null);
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
            message: `Deleted ${result.length} record(s) successfully`,
            deletedCount: result.length,
            data: result
        });

    } catch (error) {
        console.error('Database delete error:', error);
        
        // Handle specific database errors
        if (error.message.includes('does not exist')) {
            return res.status(404).json({
                status: "error",
                message: `Table '${req.params.table}' does not exist`
            });
        }

        if (error.message.includes('foreign key')) {
            return res.status(409).json({
                status: "error",
                message: "Cannot delete record - it's referenced by other records (foreign key constraint)",
                error: error.message
            });
        }

        res.status(500).json({
            status: "error",
            message: "Failed to delete data from database",
            error: error.message
        });
    }
};
