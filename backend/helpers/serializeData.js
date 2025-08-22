export function serializeData(data, sensitiveFields = ['public_key', 'salt']) {
  if (!data) return data;
  
  if (Array.isArray(data)) {
    return data.map(item => serializeData(item, sensitiveFields));
  }
  
  if (typeof data === 'object' && data !== null) {
    const sanitized = { ...data };
    
    sensitiveFields.forEach(field => {
      if (field in sanitized) {
        delete sanitized[field];
      }
    });
    
    return sanitized;
  }
  
  return data;
}
