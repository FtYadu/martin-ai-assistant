/**
 * Reminders Routes
 * Handles reminder operations
 */

import express from 'express';
import { requireAuth } from '../middleware/auth-middleware.js';
import { validateReminderCreation, validateUUID } from '../middleware/validation.js';
import { asyncHandler } from '../middleware/error-handler.js';
import { reminderQueries } from '../database.js';

const router = express.Router();

/**
 * GET /api/reminders
 * Get all reminders for the authenticated user
 */
router.get('/', requireAuth, asyncHandler(async (req, res) => {
    const reminders = await reminderQueries.getAll(req.user.id);

    res.json({
        success: true,
        reminders,
        count: reminders.length,
    });
}));

/**
 * POST /api/reminders
 * Create a new reminder
 */
router.post('/', requireAuth, validateReminderCreation, asyncHandler(async (req, res) => {
    const reminder = await reminderQueries.create(req.user.id, req.body);

    res.status(201).json({
        success: true,
        message: 'Reminder created successfully',
        reminder,
    });
}));

/**
 * PUT /api/reminders/:id
 * Update a reminder
 */
router.put('/:id', requireAuth, validateUUID('id'), asyncHandler(async (req, res) => {
    const { id } = req.params;
    const reminder = await reminderQueries.update(id, req.user.id, req.body);

    if (!reminder) {
        return res.status(404).json({
            success: false,
            message: 'Reminder not found',
        });
    }

    res.json({
        success: true,
        message: 'Reminder updated successfully',
        reminder,
    });
}));

/**
 * DELETE /api/reminders/:id
 * Delete a reminder
 */
router.delete('/:id', requireAuth, validateUUID('id'), asyncHandler(async (req, res) => {
    const { id } = req.params;
    const success = await reminderQueries.delete(id, req.user.id);

    if (!success) {
        return res.status(404).json({
            success: false,
            message: 'Reminder not found',
        });
    }

    res.json({
        success: true,
        message: 'Reminder deleted successfully',
    });
}));

/**
 * POST /api/reminders/:id/complete
 * Mark a reminder as completed
 */
router.post('/:id/complete', requireAuth, validateUUID('id'), asyncHandler(async (req, res) => {
    const { id } = req.params;
    const reminder = await reminderQueries.complete(id, req.user.id);

    if (!reminder) {
        return res.status(404).json({
            success: false,
            message: 'Reminder not found',
        });
    }

    res.json({
        success: true,
        message: 'Reminder marked as completed',
        reminder,
    });
}));

export default router;
