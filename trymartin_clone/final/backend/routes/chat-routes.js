/**
 * Chat Routes
 * Handles AI chat interactions with orchestration
 */

import express from 'express';
import { requireAuth } from '../middleware/auth-middleware.js';
import { validateChatMessage } from '../middleware/validation.js';
import { asyncHandler } from '../middleware/error-handler.js';
import { conversationQueries } from '../database.js';
import orchestrator from '../agents/orchestrator.js';

const router = express.Router();

/**
 * POST /api/chat/message
 * Send a message to the AI assistant
 */
router.post('/message', requireAuth, validateChatMessage, asyncHandler(async (req, res) => {
    const { message, provider } = req.body;

    // Process message through AI orchestrator
    const response = await orchestrator.processMessage(
        message,
        req.user.id,
        { provider }
    );

    res.json({
        success: true,
        response: response.message,
        provider: response.provider,
        executionTime: response.executionTime,
        conversationId: response.conversationId,
    });
}));

/**
 * GET /api/chat/history
 * Get chat conversation history
 */
router.get('/history', requireAuth, asyncHandler(async (req, res) => {
    const conversation = await conversationQueries.getOrCreate(req.user.id);

    res.json({
        success: true,
        conversation: {
            id: conversation.id,
            messages: conversation.messages || [],
            created_at: conversation.created_at,
            updated_at: conversation.updated_at,
        },
    });
}));

/**
 * DELETE /api/chat/history
 * Clear chat history
 */
router.delete('/history', requireAuth, asyncHandler(async (req, res) => {
    await conversationQueries.clear(req.user.id);

    res.json({
        success: true,
        message: 'Chat history cleared successfully',
    });
}));

/**
 * GET /api/chat/providers
 * Get AI provider status
 */
router.get('/providers', requireAuth, asyncHandler(async (req, res) => {
    const status = orchestrator.getProviderStatus();

    res.json({
        success: true,
        providers: status,
    });
}));

/**
 * POST /api/chat/test
 * Test AI providers
 */
router.post('/test', requireAuth, asyncHandler(async (req, res) => {
    const results = await orchestrator.testProviders();

    res.json({
        success: true,
        results,
    });
}));

export default router;
