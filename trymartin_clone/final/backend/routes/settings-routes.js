/**
 * Settings Routes
 * Handles user settings and configuration
 */

import express from 'express';
import { requireAuth } from '../middleware/auth-middleware.js';
import { validateSettingsUpdate } from '../middleware/validation.js';
import { asyncHandler } from '../middleware/error-handler.js';
import { userQueries, query } from '../database.js';

const router = express.Router();

/**
 * GET /api/settings
 * Get user settings
 */
router.get('/', requireAuth, asyncHandler(async (req, res) => {
    const user = await userQueries.findById(req.user.id);

    res.json({
        success: true,
        settings: user.settings || {},
    });
}));

/**
 * PUT /api/settings
 * Update user settings
 */
router.put('/', requireAuth, validateSettingsUpdate, asyncHandler(async (req, res) => {
    const currentUser = await userQueries.findById(req.user.id);
    const currentSettings = currentUser.settings || {};

    // Merge new settings with existing ones
    const updatedSettings = {
        ...currentSettings,
        ...req.body,
    };

    const user = await userQueries.updateSettings(req.user.id, updatedSettings);

    res.json({
        success: true,
        message: 'Settings updated successfully',
        settings: user.settings,
    });
}));

/**
 * GET /api/settings/integrations
 * Get connected accounts/integrations
 */
router.get('/integrations', requireAuth, asyncHandler(async (req, res) => {
    const accounts = await query(`
        SELECT id, provider, account_email, status, created_at, updated_at
        FROM connected_accounts
        WHERE user_id = $1
        ORDER BY created_at DESC
    `, [req.user.id]);

    res.json({
        success: true,
        integrations: accounts,
    });
}));

/**
 * POST /api/settings/integrations
 * Add a new integration (simulated for prototype)
 */
router.post('/integrations', requireAuth, asyncHandler(async (req, res) => {
    const { provider, account_email } = req.body;

    if (!provider || !account_email) {
        return res.status(400).json({
            success: false,
            message: 'Provider and account_email are required',
        });
    }

    const result = await query(`
        INSERT INTO connected_accounts (user_id, provider, account_email, status)
        VALUES ($1, $2, $3, 'simulated')
        RETURNING *
    `, [req.user.id, provider, account_email]);

    res.status(201).json({
        success: true,
        message: 'Integration added successfully (simulated)',
        integration: result[0],
    });
}));

/**
 * DELETE /api/settings/integrations/:id
 * Remove an integration
 */
router.delete('/integrations/:id', requireAuth, asyncHandler(async (req, res) => {
    const { id } = req.params;

    const result = await query(`
        DELETE FROM connected_accounts
        WHERE id = $1 AND user_id = $2
        RETURNING id
    `, [id, req.user.id]);

    if (result.length === 0) {
        return res.status(404).json({
            success: false,
            message: 'Integration not found',
        });
    }

    res.json({
        success: true,
        message: 'Integration removed successfully',
    });
}));

/**
 * GET /api/settings/api-keys
 * Get API key configuration status (not the actual keys)
 */
router.get('/api-keys', requireAuth, asyncHandler(async (req, res) => {
    const config = await import('../../config/config.js');

    res.json({
        success: true,
        apiKeys: {
            openai: {
                configured: config.default.openai.enabled,
                model: config.default.openai.model,
            },
            gemini: {
                configured: config.default.gemini.enabled,
                model: config.default.gemini.model,
            },
        },
    });
}));

export default router;
