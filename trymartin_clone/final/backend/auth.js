/**
 * Authentication Module
 * JWT-based authentication with bcrypt password hashing
 * Implements secure user registration, login, and token validation
 */

import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import config from '../config/config.js';
import { userQueries, sessionQueries } from './database.js';

// Constants
const SALT_ROUNDS = 10;
const TOKEN_EXPIRY = config.jwt.expiresIn;

/**
 * Hash a password using bcrypt
 * @param {string} password - Plain text password
 * @returns {Promise<string>} Hashed password
 */
export async function hashPassword(password) {
    return await bcrypt.hash(password, SALT_ROUNDS);
}

/**
 * Compare password with hash
 * @param {string} password - Plain text password
 * @param {string} hash - Hashed password
 * @returns {Promise<boolean>} True if password matches
 */
export async function comparePassword(password, hash) {
    return await bcrypt.compare(password, hash);
}

/**
 * Generate JWT token for user
 * @param {object} user - User object
 * @returns {string} JWT token
 */
export function generateToken(user) {
    const payload = {
        userId: user.id,
        email: user.email,
    };

    return jwt.sign(payload, config.jwt.secret, {
        expiresIn: TOKEN_EXPIRY,
        algorithm: config.jwt.algorithm,
    });
}

/**
 * Verify JWT token
 * @param {string} token - JWT token
 * @returns {object|null} Decoded token payload or null if invalid
 */
export function verifyToken(token) {
    try {
        return jwt.verify(token, config.jwt.secret, {
            algorithms: [config.jwt.algorithm],
        });
    } catch (error) {
        console.error('Token verification failed:', error.message);
        return null;
    }
}

/**
 * Hash token for storage (for session management)
 * @param {string} token - JWT token
 * @returns {string} SHA256 hash of token
 */
export function hashToken(token) {
    return crypto.createHash('sha256').update(token).digest('hex');
}

/**
 * Register a new user
 * @param {string} email - User email
 * @param {string} password - User password
 * @param {string} phone - User phone (optional)
 * @returns {Promise<object>} User object and token
 */
export async function register(email, password, phone = null) {
    try {
        // Validate email format
        if (!isValidEmail(email)) {
            throw new Error('Invalid email format');
        }

        // Validate password strength
        if (!isValidPassword(password)) {
            throw new Error('Password must be at least 8 characters long');
        }

        // Check if user already exists
        const existingUser = await userQueries.findByEmail(email);
        if (existingUser) {
            throw new Error('User with this email already exists');
        }

        // Hash password
        const passwordHash = await hashPassword(password);

        // Create user
        const user = await userQueries.create(email, passwordHash, phone);

        // Generate token
        const token = generateToken(user);

        // Store session
        const tokenHash = hashToken(token);
        const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
        await sessionQueries.create(user.id, tokenHash, expiresAt);

        // Remove sensitive data
        delete user.password_hash;

        return {
            user,
            token,
        };
    } catch (error) {
        console.error('Registration error:', error);
        throw error;
    }
}

/**
 * Login user
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<object>} User object and token
 */
export async function login(email, password) {
    try {
        // Find user by email
        const user = await userQueries.findByEmail(email);
        if (!user) {
            throw new Error('Invalid email or password');
        }

        // Verify password
        const isValidPassword = await comparePassword(password, user.password_hash);
        if (!isValidPassword) {
            throw new Error('Invalid email or password');
        }

        // Generate token
        const token = generateToken(user);

        // Store session
        const tokenHash = hashToken(token);
        const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
        await sessionQueries.create(user.id, tokenHash, expiresAt);

        // Remove sensitive data
        delete user.password_hash;

        return {
            user,
            token,
        };
    } catch (error) {
        console.error('Login error:', error);
        throw error;
    }
}

/**
 * Logout user (invalidate token)
 * @param {string} token - JWT token
 * @returns {Promise<boolean>} True if successful
 */
export async function logout(token) {
    try {
        const tokenHash = hashToken(token);
        await sessionQueries.delete(tokenHash);
        return true;
    } catch (error) {
        console.error('Logout error:', error);
        return false;
    }
}

/**
 * Validate token and get user
 * @param {string} token - JWT token
 * @returns {Promise<object|null>} User object or null
 */
export async function validateTokenAndGetUser(token) {
    try {
        // Verify JWT token
        const decoded = verifyToken(token);
        if (!decoded) {
            return null;
        }

        // Check if session exists and is valid
        const tokenHash = hashToken(token);
        const session = await sessionQueries.findByTokenHash(tokenHash);
        if (!session) {
            return null;
        }

        // Get user
        const user = await userQueries.findById(decoded.userId);
        if (!user) {
            return null;
        }

        // Remove sensitive data
        delete user.password_hash;

        return user;
    } catch (error) {
        console.error('Token validation error:', error);
        return null;
    }
}

/**
 * Validate email format
 * @param {string} email - Email address
 * @returns {boolean} True if valid
 */
export function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate password strength
 * @param {string} password - Password
 * @returns {boolean} True if valid
 */
export function isValidPassword(password) {
    return password && password.length >= 8;
}

/**
 * Express middleware to authenticate requests
 * Usage: app.get('/protected', authenticateToken, (req, res) => {...})
 */
export async function authenticateToken(req, res, next) {
    try {
        // Get token from Authorization header
        const authHeader = req.headers['authorization'];
        const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

        if (!token) {
            return res.status(401).json({ 
                success: false,
                message: 'Access token required' 
            });
        }

        // Validate token and get user
        const user = await validateTokenAndGetUser(token);
        if (!user) {
            return res.status(403).json({ 
                success: false,
                message: 'Invalid or expired token' 
            });
        }

        // Attach user to request
        req.user = user;
        req.token = token;
        next();
    } catch (error) {
        console.error('Authentication middleware error:', error);
        return res.status(500).json({ 
            success: false,
            message: 'Authentication error' 
        });
    }
}

/**
 * Optional authentication middleware (doesn't fail if no token)
 * Useful for endpoints that work with or without authentication
 */
export async function optionalAuth(req, res, next) {
    try {
        const authHeader = req.headers['authorization'];
        const token = authHeader && authHeader.split(' ')[1];

        if (token) {
            const user = await validateTokenAndGetUser(token);
            if (user) {
                req.user = user;
                req.token = token;
            }
        }

        next();
    } catch (error) {
        console.error('Optional auth error:', error);
        next();
    }
}

/**
 * Clean expired sessions (should be run periodically)
 * @returns {Promise<number>} Number of sessions cleaned
 */
export async function cleanExpiredSessions() {
    try {
        const count = await sessionQueries.cleanExpired();
        console.log(`Cleaned ${count} expired sessions`);
        return count;
    } catch (error) {
        console.error('Error cleaning expired sessions:', error);
        return 0;
    }
}

export default {
    hashPassword,
    comparePassword,
    generateToken,
    verifyToken,
    hashToken,
    register,
    login,
    logout,
    validateTokenAndGetUser,
    isValidEmail,
    isValidPassword,
    authenticateToken,
    optionalAuth,
    cleanExpiredSessions,
};
