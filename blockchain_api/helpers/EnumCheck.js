export default function EnumCheck(validEntries, data, res) {
    if (!validEntries.includes(data)) {
        res.status(400).json({
            status: "error",
            message: `Invalid ${data}. Must be one of: ${validEntries.join(", ")}`
        });
        return false;
    }
    return true;
}