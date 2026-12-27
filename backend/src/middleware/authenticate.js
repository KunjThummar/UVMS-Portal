const jwt = require("jsonwebtoken");

const authenticate = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Authentication token required."
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = {
            id: decoded.id,
            role: decoded.role?.toLowerCase(),
            isFirstLogin: Boolean(decoded.isFirstLogin)
        };

        const requestPath = (req.originalUrl || '').split('?')[0].replace(/\/+$/, '');
        const isChangePasswordRoute =
            requestPath.endsWith("/first-login-change-password");

        if (req.user.isFirstLogin && !isChangePasswordRoute) {
            return res.status(403).json({
                success: false,
                message: "Password change required on first login.",
                isFirstLogin: true
            });
        }

        next();         //this next() function is used to pass control to the next middleware function in the stack. 
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token."
        });
    }
};

module.exports = authenticate;