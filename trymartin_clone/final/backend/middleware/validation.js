/**
 * Validation Middleware
 * Request validation using express-validator
 */

import { body, param, query, validationResult } from 'express-validator';

/**
 * Handle validation errors
 */
export function handleValidationErrors(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: 'Validation error',
            errors: errors.array(),
        });
    }
    next();
}

/**
 * Validation rules for user registration
 */
export const validateRegistration = [
    body('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Valid email is required'),
    body('password')
        .isLength({ min: 8 })
        .withMessage('Password must be at least 8 characters long'),
    body('phone')
        .optional()
        .isMobilePhone()
        .withMessage('Valid phone number required'),
    handleValidationErrors,
];

/**
 * Validation rules for user login
 */
export const validateLogin = [
    body('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Valid email is required'),
    body('password')
        .notEmpty()
        .withMessage('Password is required'),
    handleValidationErrors,
];

/**
 * Validation rules for task creation
 */
export const validateTaskCreation = [
    body('title')
        .notEmpty()
        .trim()
        .isLength({ max: 500 })
        .withMessage('Title is required (max 500 characters)'),
    body('description')
        .optional()
        .trim(),
    body('priority')
        .optional()
        .isIn(['low', 'medium', 'high'])
        .withMessage('Priority must be low, medium, or high'),
    body('due_date')
        .optional()
        .isISO8601()
        .withMessage('Due date must be in ISO format'),
    body('list_id')
        .optional()
        .isUUID()
        .withMessage('List ID must be a valid UUID'),
    handleValidationErrors,
];

/**
 * Validation rules for calendar event creation
 */
export const validateEventCreation = [
    body('title')
        .notEmpty()
        .trim()
        .isLength({ max: 500 })
        .withMessage('Title is required (max 500 characters)'),
    body('start_time')
        .isISO8601()
        .withMessage('Start time must be in ISO format'),
    body('end_time')
        .isISO8601()
        .withMessage('End time must be in ISO format')
        .custom((value, { req }) => {
            if (new Date(value) <= new Date(req.body.start_time)) {
                throw new Error('End time must be after start time');
            }
            return true;
        }),
    body('description')
        .optional()
        .trim(),
    body('location')
        .optional()
        .trim(),
    body('attendees')
        .optional()
        .isArray()
        .withMessage('Attendees must be an array'),
    handleValidationErrors,
];

/**
 * Validation rules for reminder creation
 */
export const validateReminderCreation = [
    body('title')
        .notEmpty()
        .trim()
        .isLength({ max: 500 })
        .withMessage('Title is required (max 500 characters)'),
    body('remind_at')
        .isISO8601()
        .withMessage('Remind at must be in ISO format'),
    body('description')
        .optional()
        .trim(),
    handleValidationErrors,
];

/**
 * Validation rules for UUID parameters
 */
export const validateUUID = (paramName) => [
    param(paramName)
        .isUUID()
        .withMessage(`${paramName} must be a valid UUID`),
    handleValidationErrors,
];

/**
 * Validation rules for chat message
 */
export const validateChatMessage = [
    body('message')
        .notEmpty()
        .trim()
        .isLength({ max: 5000 })
        .withMessage('Message is required (max 5000 characters)'),
    body('provider')
        .optional()
        .isIn(['openai', 'gemini'])
        .withMessage('Provider must be openai or gemini'),
    handleValidationErrors,
];

/**
 * Validation rules for settings update
 */
export const validateSettingsUpdate = [
    body('theme')
        .optional()
        .isIn(['light', 'dark'])
        .withMessage('Theme must be light or dark'),
    body('ai_provider')
        .optional()
        .isIn(['openai', 'gemini'])
        .withMessage('AI provider must be openai or gemini'),
    body('notifications_enabled')
        .optional()
        .isBoolean()
        .withMessage('Notifications enabled must be boolean'),
    handleValidationErrors,
];

export default {
    handleValidationErrors,
    validateRegistration,
    validateLogin,
    validateTaskCreation,
    validateEventCreation,
    validateReminderCreation,
    validateUUID,
    validateChatMessage,
    validateSettingsUpdate,
};
