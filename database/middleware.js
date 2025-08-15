export const checkHeader = (req, res, next) => {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            status: "error",
            message: "Authorization header missing or invalid format"
        });
    }
    const token = authHeader.replace('Bearer ', '').trim();
    if (!token) {
        return res.status(401).json({
            status: "error",
            message: "Token missing"
        });
    }
    if (token === "pantho") {
        next();
    } else {
        return res.status(401).json({
            status: "error",
            message: "Invalid or expired token"
        });
    }
}