export default function checkFieldsExists(payload, fields) {
  for (const field of fields) {
    if (!payload[field]) {
      throw Error(`Missing required field: ${field}`);
    }
  }
}