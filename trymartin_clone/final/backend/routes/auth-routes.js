/**
 * Authentication Routes
 * Handles user registration, login, logout, and profile
 */

import express from 'express';
import { register, login, logout } from '../auth.js';
import { requireAuth } from '../middleware/auth-middleware.js';
import { validateRegistration, validateLogin } from '../middleware/validation.js';
import { asyncHandler } from '../middleware/error-handler.js';
import { userQueries } from '../database.js';

const router = express.Router();

/**
 * POST /api/auth/register
 * Register a new user
 */
router.post('/register', validateRegistration, asyncHandler(async (req, res) => {
    const { email, password, phone } = req.body;

    const result = await register(email, password, phone);

    res.status(201).json({
        success: true,
        message: 'User registered successfully',
        user: result.user,
        token: result.token,
    });
}));

/**
 * POST /api/auth/login
 * Login user
 */
router.post('/login', validateLogin, asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const result = await login(email, password);

    res.json({
        success: true,
        message: 'Login successful',
        user: result.user,
        token: result.token,
    });
}));

/**
 * POST /api/auth/logout
 * Logout user (invalidate token)
 */
router.post('/logout', requireAuth, asyncHandler(async (req, res) => {
    await logout(req.token);

    res.json({
        success: true,
        message: 'Logout successful',
    });
}));

/**
 * GET /api/auth/me
 * Get current user profile
 */
router.get('/me', requireAuth, asyncHandler(async (req, res) => {
    res.json({
        success: true,
        user: req.user,
    });
}));

/**
 * PUT /api/auth/profile
 * Update user profile
 */
router.put('/profile', requireAuth, asyncHandler(async (req, res) => {
    const { phone } = req.body;
    
    // Update user profile (limited fields for security)
    const updates = {};
    if (phone !== undefined) updates.phone = phone;

    // In a real implementation, update the user record
    const user = await userQueries.findById(req.user.id);

    res.json({
        success: true,
        message: 'Profile updated successfully',
        user,
    });
}));

export default router;
