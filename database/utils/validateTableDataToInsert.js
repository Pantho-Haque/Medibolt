export function validateTableDataToInsert(data, schema) {
    const errors = [];
    const { columns, requiredFields, autoFields } = schema;

    // Check required fields (excluding auto-generated ones)
    const requiredNonAutoFields = requiredFields.filter(field => !autoFields.includes(field));
    
    requiredNonAutoFields.forEach(field => {
        if (!(field in data) || data[field] === null || data[field] === undefined || data[field] === '') {
            errors.push(`Required field '${field}' is missing or empty`);
        }
    });

    // Validate provided fields
    Object.entries(data).forEach(([field, value]) => {
        if (!columns[field]) {
            errors.push(`Unknown field '${field}' for this table`);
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