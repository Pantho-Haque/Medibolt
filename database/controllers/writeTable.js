import { db } from "../drivers/db.js";
import { getTableSchema } from "../utils/getTableSchema.js";
import { validateTableDataToInsert } from "../utils/validateTableDataToInsert.js";

export default async (req, res) => {
    try {
        const { table } = req.params;
        const data = req.body;

        // Validate input
        if (!data || Object.keys(data).length === 0) {
            return res.status(400).json({
                status: "error",
                message: "Request body is empty or invalid"
            });
        }

        // Get table schema
        const schema = await getTableSchema(table);
        
        // Validate data against schema
        const validationErrors = validateTableDataToInsert(data, schema);
        
        if (validationErrors.length > 0) {
            return res.status(400).json({
                status: "error",
                message: "Data validation failed",
                errors: validationErrors,
                requiredFields: schema.requiredFields.filter(field => !schema.autoFields.includes(field)),
                availableFields: Object.keys(schema.columns)
            });
        }

        // Insert data
        const result = await db.insertInto(table).values(data).returningAll().executeTakeFirst();
        
        res.status(201).json({
            status: "success",
            message: "Data inserted successfully",
            data: result
        });
    } catch (error) {
        console.error('Database write error:', error);
        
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
                message: "Duplicate entry - record with this unique field already exists",
                error: error.message
            });
        }

        res.status(500).json({
            status: "error",
            message: "Failed to insert data into database",
            error: error.message
        });
    }
};