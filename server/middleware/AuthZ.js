const jwt = require('jsonwebtoken');
const User = require('../models/user');
require('dotenv').config();


exports.isAuthorization = async (req, res, next) => {
    try {
        // console.log("req in the headers", req.headers.authorization);
        // console.log("req in the headers ", req.headers);
        // Extract token from cookies, body, or headers
        const token = (req.headers.authorization && req.headers.authorization.replace('Bearer ', '')) 
        || (req.headers.Authorization && req.headers.Authorization.replace('Bearer ', '')) ;

        // Token not found
        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Please login to access this resource'
            });
        }

        // Verify token
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        if (!decodedToken) {
            return res.status(401).json({
                success: false,
                message: 'Invalid token, please login again'
            });
        }

        // Check if user still exists in database
        const user = await User.findById(decodedToken.id);
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'User not found, please login again'
            });
        }
        req.user = user;
        next();
    }
    catch (error) {
        console.error('Error in authentication middleware:', error);

        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({
                success: false,
                message: 'Invalid token, please login again'
            });
        }

        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                success: false,
                message: 'Token expired, please login again'
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
}


// admin middleware
exports.isAdmin = async (req, res, next) => {
    try {
        if (req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Access denied, you are not a admin'
            });
        }
        next();
    } catch (error) {
        console.error('Error in admin middleware:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
}


// user middleware
exports.isTeacher = async (req, res, next) => {
    try {
        if (req.user.role !== 'user') {
            return res.status(403).json({
                success: false,
                message: 'Access denied, you are not an Teacher'
            });
        }
        next();
    } catch (error) {
        console.error('Error in teacher middleware:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
}

// guest middleware
exports.isStudent = async (req, res, next) => {
    try {
        if (req.user.role !== 'guest') {
            return res.status(403).json({
                success: false,
                message: 'Access denied, you are not an Student'
            });
        }
        next();
    } catch (error) {
        console.error('Error in student middleware:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
}