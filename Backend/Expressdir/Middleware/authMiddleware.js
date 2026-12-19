const jwt = require("jsonwebtoken");

const JWT_SECRET = "mysecretkey";

const auth = (req, res, next) => {
    console.log("Middleware started");

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Access denied. Invalid or missing token"
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, JWT_SECRET);

        req.user = decoded;

        console.log("Authenticated User:", req.user);

        next();

    } catch (err) {
        console.log("JWT Error:", err.message);

        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

module.exports = auth;