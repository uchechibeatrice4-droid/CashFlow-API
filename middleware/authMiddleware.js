const jwt = require('jsonwebtoken');
const User = require('../models/user');

const protect = async (req, res, next) => {
    try {
        // Get the token from the request headers
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                message: 'Not authorized. No token provided.'
            });
        }

        // Extract the token
        const token = authHeader.split(' ')[1];

        // Verify the token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Find the user who owns the token
        const user = await User.findById(decoded.id);

        if (!user) {
            return res.status(401).json({
                message: 'User no longer exists.'
            });
        }

        // Attach the user to the request
        req.user = user;

        // Continue to the next middleware or controller
        next();

    } catch (error) {
        return res.status(401).json({
            message: 'Not authorized. Invalid or expired token.'
        });
    }
};

module.exports = protect;