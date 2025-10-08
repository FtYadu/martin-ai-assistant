/**
 * Error Handling Middleware
 * Centralized error handling for the API
 */

import config from '../../config/config.js';

/**
 * Custom API Error class
 */
export class APIError extends Error {
    constructor(message, statusCode = 500, details = null) {
        super(message);
        this.statusCode = statusCode;
        this.details = details;
        this.name = 'APIError';
    }
}

/**
 * Not Found handler (404)
 */
export function notFoundHandler(req, res, next) {
    res.status(404).json({
        success: false,
        message: `Route ${req.method} ${req.path} not found`,
    });
}

/**
 * Global error handler
 */
export function errorHandler(err, req, res, next) {
    // Log error
    console.error('Error:', {
        message: err.message,
        stack: config.server.isDevelopment ? err.stack : undefined,
        path: req.path,
        method: req.method,
    });

    // Handle specific error types
    let statusCode = err.statusCode || 500;
    let message = err.message || 'Internal server error';
    let details = err.details || null;

    // Database errors
    if (err.code === '23505') {
        statusCode = 409;
        message = 'Resource already exists';
    } else if (err.code === '23503') {
        statusCode = 400;
        message = 'Invalid reference';
    } else if (err.code === '22P02') {
        statusCode = 400;
        message = 'Invalid data format';
    }

    // JWT errors
    if (err.name === 'JsonWebTokenError') {
        statusCode = 401;
        message = 'Invalid token';
    } else if (err.name === 'TokenExpiredError') {
        statusCode = 401;
        message = 'Token expired';
    }

    // Validation errors
    if (err.name === 'ValidationError') {
        statusCode = 400;
        message = 'Validation error';
        details = err.errors;
    }

    // Send error response
    const response = {
        success: false,
        message,
    };

    if (details) {
        response.details = details;
    }

    // Include stack trace in development
    if (config.server.isDevelopment && err.stack) {
        response.stack = err.stack;
    }

    res.status(statusCode).json(response);
}

/**
 * Async handler wrapper to catch errors in async route handlers
 */
export function asyncHandler(fn) {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
}

export default {
    APIError,
    notFoundHandler,
    errorHandler,
    asyncHandler,
};
