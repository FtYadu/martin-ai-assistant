/**
 * Tasks Routes
 * Handles task and list management operations
 */

import express from 'express';
import { requireAuth } from '../middleware/auth-middleware.js';
import { validateTaskCreation, validateUUID } from '../middleware/validation.js';
import { asyncHandler } from '../middleware/error-handler.js';
import { taskQueries, listQueries } from '../database.js';

const router = express.Router();

// ============================================================================
// TASK ROUTES
// ============================================================================

/**
 * GET /api/tasks
 * Get all tasks for the authenticated user
 */
router.get('/', requireAuth, asyncHandler(async (req, res) => {
    const { list_id } = req.query;
    const tasks = await taskQueries.getAll(req.user.id, list_id || null);

    res.json({
        success: true,
        tasks,
        count: tasks.length,
    });
}));

/**
 * POST /api/tasks
 * Create a new task
 */
router.post('/', requireAuth, validateTaskCreation, asyncHandler(async (req, res) => {
    const task = await taskQueries.create(req.user.id, req.body);

    res.status(201).json({
        success: true,
        message: 'Task created successfully',
        task,
    });
}));

/**
 * PUT /api/tasks/:id
 * Update a task
 */
router.put('/:id', requireAuth, validateUUID('id'), asyncHandler(async (req, res) => {
    const { id } = req.params;
    const task = await taskQueries.update(id, req.user.id, req.body);

    if (!task) {
        return res.status(404).json({
            success: false,
            message: 'Task not found',
        });
    }

    res.json({
        success: true,
        message: 'Task updated successfully',
        task,
    });
}));

/**
 * DELETE /api/tasks/:id
 * Delete a task
 */
router.delete('/:id', requireAuth, validateUUID('id'), asyncHandler(async (req, res) => {
    const { id } = req.params;
    const success = await taskQueries.delete(id, req.user.id);

    if (!success) {
        return res.status(404).json({
            success: false,
            message: 'Task not found',
        });
    }

    res.json({
        success: true,
        message: 'Task deleted successfully',
    });
}));

/**
 * POST /api/tasks/:id/complete
 * Mark a task as completed
 */
router.post('/:id/complete', requireAuth, validateUUID('id'), asyncHandler(async (req, res) => {
    const { id } = req.params;
    const task = await taskQueries.complete(id, req.user.id);

    if (!task) {
        return res.status(404).json({
            success: false,
            message: 'Task not found',
        });
    }

    res.json({
        success: true,
        message: 'Task marked as completed',
        task,
    });
}));

// ============================================================================
// LIST ROUTES
// ============================================================================

/**
 * GET /api/lists
 * Get all lists for the authenticated user
 */
router.get('/lists', requireAuth, asyncHandler(async (req, res) => {
    const lists = await listQueries.getAll(req.user.id);

    res.json({
        success: true,
        lists,
        count: lists.length,
    });
}));

/**
 * POST /api/lists
 * Create a new list
 */
router.post('/lists', requireAuth, asyncHandler(async (req, res) => {
    const list = await listQueries.create(req.user.id, req.body);

    res.status(201).json({
        success: true,
        message: 'List created successfully',
        list,
    });
}));

/**
 * PUT /api/lists/:id
 * Update a list
 */
router.put('/lists/:id', requireAuth, validateUUID('id'), asyncHandler(async (req, res) => {
    const { id } = req.params;
    const list = await listQueries.update(id, req.user.id, req.body);

    if (!list) {
        return res.status(404).json({
            success: false,
            message: 'List not found',
        });
    }

    res.json({
        success: true,
        message: 'List updated successfully',
        list,
    });
}));

/**
 * DELETE /api/lists/:id
 * Delete a list
 */
router.delete('/lists/:id', requireAuth, validateUUID('id'), asyncHandler(async (req, res) => {
    const { id } = req.params;
    const success = await listQueries.delete(id, req.user.id);

    if (!success) {
        return res.status(404).json({
            success: false,
            message: 'List not found',
        });
    }

    res.json({
        success: true,
        message: 'List deleted successfully',
    });
}));

export default router;
