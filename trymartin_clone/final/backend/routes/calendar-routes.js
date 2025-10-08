/**
 * Calendar Routes
 * Handles calendar event operations
 */

import express from 'express';
import { requireAuth } from '../middleware/auth-middleware.js';
import { validateEventCreation, validateUUID } from '../middleware/validation.js';
import { asyncHandler } from '../middleware/error-handler.js';
import { calendarQueries } from '../database.js';

const router = express.Router();

/**
 * GET /api/calendar/events
 * Get calendar events for a date range
 */
router.get('/events', requireAuth, asyncHandler(async (req, res) => {
    const { start_date, end_date } = req.query;

    if (!start_date || !end_date) {
        return res.status(400).json({
            success: false,
            message: 'start_date and end_date are required',
        });
    }

    const events = await calendarQueries.getEvents(req.user.id, start_date, end_date);

    res.json({
        success: true,
        events,
        count: events.length,
    });
}));

/**
 * POST /api/calendar/events
 * Create a new calendar event
 */
router.post('/events', requireAuth, validateEventCreation, asyncHandler(async (req, res) => {
    const event = await calendarQueries.create(req.user.id, req.body);

    res.status(201).json({
        success: true,
        message: 'Event created successfully',
        event,
    });
}));

/**
 * PUT /api/calendar/events/:id
 * Update a calendar event
 */
router.put('/events/:id', requireAuth, validateUUID('id'), asyncHandler(async (req, res) => {
    const { id } = req.params;
    const event = await calendarQueries.update(id, req.user.id, req.body);

    if (!event) {
        return res.status(404).json({
            success: false,
            message: 'Event not found',
        });
    }

    res.json({
        success: true,
        message: 'Event updated successfully',
        event,
    });
}));

/**
 * DELETE /api/calendar/events/:id
 * Delete a calendar event
 */
router.delete('/events/:id', requireAuth, validateUUID('id'), asyncHandler(async (req, res) => {
    const { id } = req.params;
    const success = await calendarQueries.delete(id, req.user.id);

    if (!success) {
        return res.status(404).json({
            success: false,
            message: 'Event not found',
        });
    }

    res.json({
        success: true,
        message: 'Event deleted successfully',
    });
}));

export default router;
