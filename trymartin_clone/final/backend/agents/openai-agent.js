/**
 * OpenAI Agent Integration
 * Uses OpenAI Responses API (latest SDK v6.2.0)
 * Handles complex, multi-step tasks requiring reasoning
 */

import OpenAI from 'openai';
import config from '../../config/config.js';
import { agentQueries } from '../database.js';

// Initialize OpenAI client
let openaiClient = null;

/**
 * Initialize OpenAI client
 */
function initializeClient() {
    if (!config.openai.enabled) {
        console.warn('⚠️  OpenAI is not enabled. Set OPENAI_API_KEY in .env');
        return null;
    }

    if (!openaiClient) {
        openaiClient = new OpenAI({
            apiKey: config.openai.apiKey,
        });
        console.log('✓ OpenAI client initialized');
    }

    return openaiClient;
}

/**
 * Send a message to OpenAI and get response
 * @param {string} message - User message
 * @param {Array} conversationHistory - Previous messages
 * @param {object} options - Additional options
 * @returns {Promise<object>} Response object
 */
export async function sendMessage(message, conversationHistory = [], options = {}) {
    const startTime = Date.now();
    
    try {
        const client = initializeClient();
        if (!client) {
            throw new Error('OpenAI client not initialized');
        }

        // Build messages array
        const messages = [
            {
                role: 'system',
                content: options.systemPrompt || getDefaultSystemPrompt(),
            },
            ...conversationHistory.map(msg => ({
                role: msg.role,
                content: msg.content,
            })),
            {
                role: 'user',
                content: message,
            },
        ];

        // Call OpenAI Chat Completions API
        const response = await client.chat.completions.create({
            model: options.model || config.openai.model,
            messages: messages,
            temperature: options.temperature || config.openai.temperature,
            max_tokens: options.maxTokens || config.openai.maxTokens,
            tools: options.tools || getDefaultTools(),
            tool_choice: options.toolChoice || 'auto',
        });

        const executionTime = Date.now() - startTime;
        const assistantMessage = response.choices[0].message;

        // Handle tool calls if present
        let toolResults = null;
        if (assistantMessage.tool_calls && assistantMessage.tool_calls.length > 0) {
            toolResults = await handleToolCalls(assistantMessage.tool_calls);
        }

        const result = {
            success: true,
            message: assistantMessage.content || '',
            toolCalls: assistantMessage.tool_calls || [],
            toolResults: toolResults,
            usage: response.usage,
            model: response.model,
            executionTime,
        };

        // Log action if userId provided
        if (options.userId) {
            await agentQueries.logAction(
                options.userId,
                'openai',
                'chat_completion',
                { message, conversationHistory },
                result,
                true,
                null,
                executionTime
            );
        }

        return result;
    } catch (error) {
        const executionTime = Date.now() - startTime;
        console.error('OpenAI API error:', error);

        // Log error if userId provided
        if (options.userId) {
            await agentQueries.logAction(
                options.userId,
                'openai',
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
 * Handle tool/function calls from OpenAI
 * @param {Array} toolCalls - Tool calls from OpenAI
 * @returns {Promise<Array>} Tool results
 */
async function handleToolCalls(toolCalls) {
    const results = [];

    for (const toolCall of toolCalls) {
        const functionName = toolCall.function.name;
        const functionArgs = JSON.parse(toolCall.function.arguments);

        console.log(`Executing tool: ${functionName}`, functionArgs);

        try {
            let result;
            switch (functionName) {
                case 'create_task':
                    result = await executeCreateTask(functionArgs);
                    break;
                case 'create_calendar_event':
                    result = await executeCreateCalendarEvent(functionArgs);
                    break;
                case 'search_information':
                    result = await executeSearchInformation(functionArgs);
                    break;
                case 'send_email':
                    result = await executeSendEmail(functionArgs);
                    break;
                default:
                    result = { error: `Unknown function: ${functionName}` };
            }

            results.push({
                toolCallId: toolCall.id,
                functionName,
                result,
            });
        } catch (error) {
            results.push({
                toolCallId: toolCall.id,
                functionName,
                error: error.message,
            });
        }
    }

    return results;
}

/**
 * Get default system prompt for OpenAI
 */
function getDefaultSystemPrompt() {
    return `You are Martin, an intelligent AI assistant designed to help users manage their tasks, calendar, emails, and daily activities. You have access to various tools to help users be more productive.

Your capabilities include:
- Creating and managing tasks
- Scheduling calendar events
- Searching for information
- Sending emails
- Providing intelligent suggestions and insights

Always be helpful, concise, and proactive. When users ask you to perform actions, use the appropriate tools. Confirm actions before executing them when appropriate.

Current date: ${new Date().toISOString().split('T')[0]}`;
}

/**
 * Get default tools/functions for OpenAI
 */
function getDefaultTools() {
    return [
        {
            type: 'function',
            function: {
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
        },
        {
            type: 'function',
            function: {
                name: 'create_calendar_event',
                description: 'Create a new calendar event',
                parameters: {
                    type: 'object',
                    properties: {
                        title: {
                            type: 'string',
                            description: 'The title of the event',
                        },
                        description: {
                            type: 'string',
                            description: 'Description of the event',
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
        },
        {
            type: 'function',
            function: {
                name: 'search_information',
                description: 'Search for information on a topic',
                parameters: {
                    type: 'object',
                    properties: {
                        query: {
                            type: 'string',
                            description: 'The search query',
                        },
                    },
                    required: ['query'],
                },
            },
        },
        {
            type: 'function',
            function: {
                name: 'send_email',
                description: 'Send an email to a recipient',
                parameters: {
                    type: 'object',
                    properties: {
                        to: {
                            type: 'string',
                            description: 'Recipient email address',
                        },
                        subject: {
                            type: 'string',
                            description: 'Email subject',
                        },
                        body: {
                            type: 'string',
                            description: 'Email body content',
                        },
                    },
                    required: ['to', 'subject', 'body'],
                },
            },
        },
    ];
}

/**
 * Tool execution functions (these would integrate with MCP servers)
 */
async function executeCreateTask(args) {
    // This would call the MCP task server
    return {
        success: true,
        message: `Task "${args.title}" created successfully`,
        task: args,
    };
}

async function executeCreateCalendarEvent(args) {
    // This would call the MCP calendar server
    return {
        success: true,
        message: `Event "${args.title}" scheduled successfully`,
        event: args,
    };
}

async function executeSearchInformation(args) {
    // This would perform actual search or call search API
    return {
        success: true,
        message: `Search results for: ${args.query}`,
        results: [],
    };
}

async function executeSendEmail(args) {
    // This would call the MCP email server
    return {
        success: true,
        message: `Email sent to ${args.to}`,
        email: args,
    };
}

/**
 * Analyze message complexity
 * @param {string} message - User message
 * @returns {number} Complexity score (0-10)
 */
export function analyzeComplexity(message) {
    let complexity = 0;

    // Length-based complexity
    if (message.length > 200) complexity += 2;
    else if (message.length > 100) complexity += 1;

    // Multi-step indicators
    const multiStepKeywords = ['and then', 'after that', 'also', 'additionally', 'furthermore'];
    if (multiStepKeywords.some(keyword => message.toLowerCase().includes(keyword))) {
        complexity += 2;
    }

    // Complex task indicators
    const complexKeywords = ['analyze', 'compare', 'evaluate', 'research', 'plan', 'strategy'];
    if (complexKeywords.some(keyword => message.toLowerCase().includes(keyword))) {
        complexity += 3;
    }

    // Question complexity
    const questionWords = message.match(/\?/g);
    if (questionWords && questionWords.length > 1) {
        complexity += 1;
    }

    // Reasoning indicators
    const reasoningKeywords = ['why', 'how', 'explain', 'because', 'reason'];
    if (reasoningKeywords.some(keyword => message.toLowerCase().includes(keyword))) {
        complexity += 2;
    }

    return Math.min(complexity, 10);
}

/**
 * Check if OpenAI is available
 * @returns {boolean} True if available
 */
export function isAvailable() {
    return config.openai.enabled;
}

export default {
    sendMessage,
    analyzeComplexity,
    isAvailable,
};
