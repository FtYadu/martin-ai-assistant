/**
 * Google Gemini Agent Integration
 * Uses Gemini 2.5 Pro/Flash models with multi-modal capabilities
 * Handles quick responses, NLU processing, and multi-modal inputs
 */

import { GoogleGenerativeAI } from '@google/generative-ai';
import config from '../../config/config.js';
import { agentQueries } from '../database.js';

// Initialize Gemini client
let geminiClient = null;
let model = null;

/**
 * Initialize Gemini client
 */
function initializeClient() {
    if (!config.gemini.enabled) {
        console.warn('⚠️  Gemini is not enabled. Set GEMINI_API_KEY in .env');
        return null;
    }

    if (!geminiClient) {
        geminiClient = new GoogleGenerativeAI(config.gemini.apiKey);
        model = geminiClient.getGenerativeModel({ 
            model: config.gemini.model,
            generationConfig: {
                temperature: config.gemini.temperature,
                maxOutputTokens: config.gemini.maxTokens,
            },
        });
        console.log('✓ Gemini client initialized');
    }

    return model;
}

/**
 * Send a message to Gemini and get response
 * @param {string} message - User message
 * @param {Array} conversationHistory - Previous messages
 * @param {object} options - Additional options
 * @returns {Promise<object>} Response object
 */
export async function sendMessage(message, conversationHistory = [], options = {}) {
    const startTime = Date.now();
    
    try {
        const geminiModel = initializeClient();
        if (!geminiModel) {
            throw new Error('Gemini client not initialized');
        }

        // Build conversation context
        const systemPrompt = options.systemPrompt || getDefaultSystemPrompt();
        
        // Create chat session with history
        const chat = geminiModel.startChat({
            history: buildChatHistory(conversationHistory, systemPrompt),
            generationConfig: {
                temperature: options.temperature || config.gemini.temperature,
                maxOutputTokens: options.maxTokens || config.gemini.maxTokens,
            },
        });

        // Send message and get response
        const result = await chat.sendMessage(message);
        const response = result.response;
        const text = response.text();

        const executionTime = Date.now() - startTime;

        // Check for function calls in response
        const functionCalls = extractFunctionCalls(text);

        const resultData = {
            success: true,
            message: text,
            functionCalls: functionCalls,
            model: config.gemini.model,
            executionTime,
        };

        // Log action if userId provided
        if (options.userId) {
            await agentQueries.logAction(
                options.userId,
                'gemini',
                'chat_completion',
                { message, conversationHistory },
                resultData,
                true,
                null,
                executionTime
            );
        }

        return resultData;
    } catch (error) {
        const executionTime = Date.now() - startTime;
        console.error('Gemini API error:', error);

        // Log error if userId provided
        if (options.userId) {
            await agentQueries.logAction(
                options.userId,
                'gemini',
                'chat_completion',
                { message, conversationHistory },
                null,
                false,
                error.message,
                executionTime
            );
        }

        throw error;
    }
}

/**
 * Send a message with multi-modal content (text + images)
 * @param {Array} parts - Array of content parts (text and/or images)
 * @param {object} options - Additional options
 * @returns {Promise<object>} Response object
 */
export async function sendMultiModalMessage(parts, options = {}) {
    const startTime = Date.now();
    
    try {
        const geminiModel = initializeClient();
        if (!geminiModel) {
            throw new Error('Gemini client not initialized');
        }

        const result = await geminiModel.generateContent(parts);
        const response = result.response;
        const text = response.text();

        const executionTime = Date.now() - startTime;

        const resultData = {
            success: true,
            message: text,
            model: config.gemini.model,
            executionTime,
        };

        // Log action if userId provided
        if (options.userId) {
            await agentQueries.logAction(
                options.userId,
                'gemini',
                'multimodal_completion',
                { parts: 'multimodal content' },
                resultData,
                true,
                null,
                executionTime
            );
        }

        return resultData;
    } catch (error) {
        const executionTime = Date.now() - startTime;
        console.error('Gemini multi-modal error:', error);

        if (options.userId) {
            await agentQueries.logAction(
                options.userId,
                'gemini',
                'multimodal_completion',
                { parts: 'multimodal content' },
                null,
                false,
                error.message,
                executionTime
            );
        }

        throw error;
    }
}

/**
 * Use Gemini with function calling
 * @param {string} message - User message
 * @param {Array} functions - Available functions
 * @param {object} options - Additional options
 * @returns {Promise<object>} Response with function calls
 */
export async function sendMessageWithFunctions(message, functions, options = {}) {
    const startTime = Date.now();
    
    try {
        const geminiClient = new GoogleGenerativeAI(config.gemini.apiKey);
        const functionModel = geminiClient.getGenerativeModel({
            model: config.gemini.model,
            tools: [{ functionDeclarations: functions }],
        });

        const chat = functionModel.startChat();
        const result = await chat.sendMessage(message);
        const response = result.response;

        const executionTime = Date.now() - startTime;

        // Check if function calls were made
        const functionCalls = response.functionCalls();
        
        const resultData = {
            success: true,
            message: response.text() || '',
            functionCalls: functionCalls || [],
            model: config.gemini.model,
            executionTime,
        };

        if (options.userId) {
            await agentQueries.logAction(
                options.userId,
                'gemini',
                'function_calling',
                { message, functions: functions.map(f => f.name) },
                resultData,
                true,
                null,
                executionTime
            );
        }

        return resultData;
    } catch (error) {
        const executionTime = Date.now() - startTime;
        console.error('Gemini function calling error:', error);

        if (options.userId) {
            await agentQueries.logAction(
                options.userId,
                'gemini',
                'function_calling',
                { message },
                null,
                false,
                error.message,
                executionTime
            );
        }

        throw error;
    }
}

/**
 * Build chat history for Gemini
 * @param {Array} conversationHistory - Previous messages
 * @param {string} systemPrompt - System prompt
 * @returns {Array} Formatted history
 */
function buildChatHistory(conversationHistory, systemPrompt) {
    const history = [];

    // Add system prompt as first user message
    if (systemPrompt) {
        history.push({
            role: 'user',
            parts: [{ text: systemPrompt }],
        });
        history.push({
            role: 'model',
            parts: [{ text: 'Understood. I am ready to assist you.' }],
        });
    }

    // Add conversation history
    for (const msg of conversationHistory) {
        history.push({
            role: msg.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: msg.content }],
        });
    }

    return history;
}

/**
 * Extract function calls from response text
 * @param {string} text - Response text
 * @returns {Array} Extracted function calls
 */
function extractFunctionCalls(text) {
    const functionCalls = [];
    
    // Look for patterns like [FUNCTION:function_name(args)]
    const functionPattern = /\[FUNCTION:(\w+)\((.*?)\)\]/g;
    let match;
    
    while ((match = functionPattern.exec(text)) !== null) {
        try {
            functionCalls.push({
                name: match[1],
                arguments: JSON.parse(match[2] || '{}'),
            });
        } catch (error) {
            console.error('Error parsing function call:', error);
        }
    }
    
    return functionCalls;
}

/**
 * Get default system prompt for Gemini
 */
function getDefaultSystemPrompt() {
    return `You are Martin, an intelligent AI assistant designed to help users manage their tasks, calendar, emails, and daily activities. You provide quick, helpful responses and can understand natural language queries.

Your capabilities include:
- Answering questions quickly and accurately
- Understanding user intent and context
- Providing suggestions and recommendations
- Processing multi-modal inputs (text and images)
- Helping with task and calendar management

Always be helpful, friendly, and concise. Provide clear and actionable responses.

Current date: ${new Date().toISOString().split('T')[0]}`;
}

/**
 * Get default function declarations for Gemini
 */
export function getDefaultFunctions() {
    return [
        {
            name: 'create_task',
            description: 'Create a new task for the user',
            parameters: {
                type: 'object',
                properties: {
                    title: {
                        type: 'string',
                        description: 'The title of the task',
                    },
                    description: {
                        type: 'string',
                        description: 'Detailed description of the task',
                    },
                    priority: {
                        type: 'string',
                        enum: ['low', 'medium', 'high'],
                        description: 'Priority level of the task',
                    },
                    due_date: {
                        type: 'string',
                        description: 'Due date in ISO format (YYYY-MM-DD)',
                    },
                },
                required: ['title'],
            },
        },
        {
            name: 'create_calendar_event',
            description: 'Create a new calendar event',
            parameters: {
                type: 'object',
                properties: {
                    title: {
                        type: 'string',
                        description: 'The title of the event',
                    },
                    start_time: {
                        type: 'string',
                        description: 'Start time in ISO format',
                    },
                    end_time: {
                        type: 'string',
                        description: 'End time in ISO format',
                    },
                    location: {
                        type: 'string',
                        description: 'Location of the event',
                    },
                },
                required: ['title', 'start_time', 'end_time'],
            },
        },
        {
            name: 'search_tasks',
            description: 'Search for existing tasks',
            parameters: {
                type: 'object',
                properties: {
                    query: {
                        type: 'string',
                        description: 'Search query',
                    },
                    completed: {
                        type: 'boolean',
                        description: 'Filter by completion status',
                    },
                },
                required: ['query'],
            },
        },
    ];
}

/**
 * Analyze if message is suitable for Gemini (quick response)
 * @param {string} message - User message
 * @returns {boolean} True if suitable for Gemini
 */
export function isSuitableForGemini(message) {
    // Gemini is good for:
    // - Quick questions
    // - Simple tasks
    // - Information retrieval
    // - Natural language understanding
    
    const quickIndicators = [
        'what', 'when', 'where', 'who', 'which',
        'show', 'list', 'get', 'find', 'search',
        'tell me', 'how many', 'is there',
    ];

    const messageLower = message.toLowerCase();
    const hasQuickIndicator = quickIndicators.some(indicator => 
        messageLower.includes(indicator)
    );

    const isShort = message.length < 150;
    const isSingleQuestion = (message.match(/\?/g) || []).length <= 1;

    return hasQuickIndicator || (isShort && isSingleQuestion);
}

/**
 * Check if Gemini is available
 * @returns {boolean} True if available
 */
export function isAvailable() {
    return config.gemini.enabled;
}

export default {
    sendMessage,
    sendMultiModalMessage,
    sendMessageWithFunctions,
    getDefaultFunctions,
    isSuitableForGemini,
    isAvailable,
};
