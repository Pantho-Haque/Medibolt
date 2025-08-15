export function validateTableDataToUpdate(data, schema) {
    const errors = [];
    const { columns, autoFields } = schema;

    // For updates, we don't require all fields - only validate provided ones
    Object.entries(data).forEach(([field, value]) => {
        if (!columns[field]) {
            errors.push(`Unknown field '${field}' for this table`);
            return;
        }

        // Don't allow updating auto-generated fields
        if (autoFields.includes(field)) {
            errors.push(`Cannot update auto-generated field '${field}'`);
            return;
        }

        const colInfo = columns[field];

        // Check string length limits
        if (colInfo.type === 'character varying' && colInfo.maxLength && value && value.length > colInfo.maxLength) {
            errors.push(`Field '${field}' exceeds maximum length of ${colInfo.maxLength} characters`);
        }

        // Basic type validation
        if (value !== null && value !== undefined) {
            if (colInfo.type === 'integer' && !Number.isInteger(Number(value))) {
                errors.push(`Field '${field}' must be an integer`);
            }
            if (colInfo.type === 'boolean' && typeof value !== 'boolean') {
                errors.push(`Field '${field}' must be a boolean`);
            }
        }
    });

    return errors;
}
