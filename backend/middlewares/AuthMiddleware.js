import { getSession } from "../services/SessionService.js";

export const AuthMiddleware = (req, res, next) => {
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
            message: "Token is missing"
        });
    }
    
    const session = getSession(token);
    if (!session) {
        return res.status(401).json({
            status: "error",
            message: "Invalid or expired token"
        });
    }
    req.session = session;
    next();
}