/**
 * Authentication Middleware
 * Provides middleware functions for protecting routes
 */

import { authenticateToken, optionalAuth } from '../auth.js';

/**
 * Require authentication for route
 * Usage: router.get('/protected', requireAuth, handler)
 */
export const requireAuth = authenticateToken;

/**
 * Optional authentication (doesn't fail if no token)
 * Usage: router.get('/public', optionalAuthMiddleware, handler)
 */
export const optionalAuthMiddleware = optionalAuth;

/**
 * Check if user has specific permissions (placeholder for future implementation)
 */
export function requirePermission(permission) {
    return async (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Authentication required',
            });
        }

        // In a real implementation, check user permissions
        // For now, all authenticated users have all permissions
        next();
    };
}

export default {
    requireAuth,
    optionalAuthMiddleware,
    requirePermission,
};
