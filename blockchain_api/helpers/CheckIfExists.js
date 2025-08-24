export default function CheckIfExist(list, data, res) {
    for (const item of list) {
        if (!data[item]) {
            res.status(400).json({
                status: "error",
                message: item + " is required",
                required_fields: list
            });
            return false;
        }
    }
    return true;
}