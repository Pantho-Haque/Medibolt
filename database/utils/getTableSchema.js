import { db } from "../drivers/db.js";

const schemaCache = new Map();

export async function getTableSchema(tableName) {
    if (schemaCache.has(tableName)) {
        return schemaCache.get(tableName);
    }

    try {
        // Query PostgreSQL information_schema to get column details
        const schema = await db
            .selectFrom('information_schema.columns')
            .select([
                'column_name',
                'is_nullable',
                'data_type',
                'column_default',
                'character_maximum_length'
            ])
            .where('table_name', '=', tableName)
            .where('table_schema', '=', 'public')
            .execute();

        if (schema.length === 0) {
            throw new Error(`Table '${tableName}' does not exist`);
        }

        // Process schema info
        const processedSchema = {
            columns: {},
            requiredFields: [],
            autoFields: []
        };

        schema.forEach(col => {
            processedSchema.columns[col.column_name] = {
                type: col.data_type,
                nullable: col.is_nullable === 'YES',
                maxLength: col.character_maximum_length,
                hasDefault: col.column_default !== null
            };

            // Check if field is required (not nullable and no default)
            if (col.is_nullable === 'NO' && col.column_default === null) {
                processedSchema.requiredFields.push(col.column_name);
            }

            // Check if field is auto-generated (serial, uuid, timestamp defaults)
            if (col.column_default && (
                col.column_default.includes('nextval') || 
                col.column_default.includes('now()') ||
                col.column_default.includes('uuid')
            )) {
                processedSchema.autoFields.push(col.column_name);
            }
        });

        schemaCache.set(tableName, processedSchema);
        return processedSchema;
    } catch (error) {
        throw new Error(`Failed to get schema for table '${tableName}': ${error.message}`);
    }
}