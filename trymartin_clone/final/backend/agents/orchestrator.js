/**
 * AI Orchestration Logic
 * Coordinates between OpenAI and Gemini based on task complexity
 * Routes requests to the most appropriate AI service
 */

import config from '../../config/config.js';
import * as openaiAgent from './openai-agent.js';
import * as geminiAgent from './gemini-agent.js';
import { conversationQueries } from '../database.js';

/**
 * Process a user message with AI orchestration
 * @param {string} message - User message
 * @param {string} userId - User ID
 * @param {object} options - Additional options
 * @returns {Promise<object>} AI response
 */
export async function processMessage(message, userId, options = {}) {
    try {
        // Get conversation history
        const conversation = await conversationQueries.getOrCreate(userId);
        const conversationHistory = conversation.messages || [];

        // Determine which AI to use
        const aiProvider = selectAIProvider(message, options);
        
        console.log(`📡 Routing to ${aiProvider.toUpperCase()} for message: "${message.substring(0, 50)}..."`);

        let response;
        
        if (aiProvider === 'openai' && openaiAgent.isAvailable()) {
            response = await openaiAgent.sendMessage(
                message,
                conversationHistory,
                { ...options, userId }
            );
        } else if (aiProvider === 'gemini' && geminiAgent.isAvailable()) {
            response = await geminiAgent.sendMessage(
                message,
                conversationHistory,
                { ...options, userId }
            );
        } else {
            // Fallback to available provider
            if (geminiAgent.isAvailable()) {
                console.log('⚠️  Falling back to Gemini');
                response = await geminiAgent.sendMessage(
                    message,
                    conversationHistory,
                    { ...options, userId }
                );
            } else if (openaiAgent.isAvailable()) {
                console.log('⚠️  Falling back to OpenAI');
                response = await openaiAgent.sendMessage(
                    message,
                    conversationHistory,
                    { ...options, userId }
                );
            } else {
                throw new Error('No AI providers available. Please configure API keys.');
            }
        }

        // Add messages to conversation history
        await conversationQueries.addMessage(conversation.id, {
            role: 'user',
            content: message,
            timestamp: new Date().toISOString(),
        });

        await conversationQueries.addMessage(conversation.id, {
            role: 'assistant',
            content: response.message,
            provider: aiProvider,
            timestamp: new Date().toISOString(),
        });

        return {
            success: true,
            message: response.message,
            provider: aiProvider,
            executionTime: response.executionTime,
            toolCalls: response.toolCalls || response.functionCalls || [],
            conversationId: conversation.id,
        };
    } catch (error) {
        console.error('Orchestration error:', error);
        throw error;
    }
}

/**
 * Select the appropriate AI provider based on message and strategy
 * @param {string} message - User message
 * @param {object} options - Options including preferred provider
 * @returns {string} Selected provider ('openai' or 'gemini')
 */
export function selectAIProvider(message, options = {}) {
    // If provider is explicitly specified, use it
    if (options.provider) {
        return options.provider;
    }

    // Get routing strategy from config
    const strategy = config.ai.routingStrategy;

    if (strategy === 'fixed') {
        // Always use default provider
        return config.ai.defaultProvider;
    }

    if (strategy === 'complexity') {
        // Route based on message complexity
        return routeByComplexity(message);
    }

    // Default to configured provider
    return config.ai.defaultProvider;
}

/**
 * Route message based on complexity analysis
 * @param {string} message - User message
 * @returns {string} Selected provider
 */
function routeByComplexity(message) {
    const complexity = analyzeMessageComplexity(message);
    const threshold = config.ai.complexityThreshold;

    console.log(`📊 Message complexity: ${complexity}/10 (threshold: ${threshold})`);

    // High complexity -> OpenAI (better reasoning)
    // Low complexity -> Gemini (faster, cheaper)
    if (complexity >= threshold) {
        return 'openai';
    } else {
        return 'gemini';
    }
}

/**
 * Analyze message complexity
 * @param {string} message - User message
 * @returns {number} Complexity score (0-10)
 */
export function analyzeMessageComplexity(message) {
    let complexity = 0;

    // 1. Length-based complexity
    if (message.length > 300) complexity += 2;
    else if (message.length > 150) complexity += 1;

    // 2. Multi-step task indicators
    const multiStepKeywords = [
        'and then', 'after that', 'also', 'additionally', 
        'furthermore', 'next', 'followed by', 'then'
    ];
    const multiStepCount = multiStepKeywords.filter(keyword => 
        message.toLowerCase().includes(keyword)
    ).length;
    complexity += Math.min(multiStepCount * 2, 3);

    // 3. Complex reasoning indicators
    const reasoningKeywords = [
        'analyze', 'compare', 'evaluate', 'assess', 'determine',
        'calculate', 'plan', 'strategy', 'optimize', 'recommend',
        'why', 'how', 'explain', 'reason', 'because'
    ];
    const reasoningCount = reasoningKeywords.filter(keyword => 
        message.toLowerCase().includes(keyword)
    ).length;
    complexity += Math.min(reasoningCount * 2, 4);

    // 4. Multiple questions
    const questionCount = (message.match(/\?/g) || []).length;
    if (questionCount > 2) complexity += 2;
    else if (questionCount > 1) complexity += 1;

    // 5. Technical or domain-specific terms
    const technicalKeywords = [
        'algorithm', 'implementation', 'architecture', 'design',
        'integration', 'optimization', 'performance', 'security'
    ];
    const technicalCount = technicalKeywords.filter(keyword => 
        message.toLowerCase().includes(keyword)
    ).length;
    complexity += Math.min(technicalCount, 2);

    // 6. Conditional logic indicators
    const conditionalKeywords = ['if', 'unless', 'when', 'in case', 'depending on'];
    const conditionalCount = conditionalKeywords.filter(keyword => 
        message.toLowerCase().includes(keyword)
    ).length;
    complexity += Math.min(conditionalCount, 2);

    // Cap at 10
    return Math.min(complexity, 10);
}

/**
 * Process a multi-modal message (with images)
 * @param {Array} parts - Content parts (text and images)
 * @param {string} userId - User ID
 * @param {object} options - Additional options
 * @returns {Promise<object>} AI response
 */
export async function processMultiModalMessage(parts, userId, options = {}) {
    try {
        // Multi-modal is best handled by Gemini
        if (!geminiAgent.isAvailable()) {
            throw new Error('Gemini is required for multi-modal processing');
        }

        console.log('📸 Processing multi-modal message with Gemini');

        const response = await geminiAgent.sendMultiModalMessage(
            parts,
            { ...options, userId }
        );

        return {
            success: true,
            message: response.message,
            provider: 'gemini',
            executionTime: response.executionTime,
        };
    } catch (error) {
        console.error('Multi-modal processing error:', error);
        throw error;
    }
}

/**
 * Execute a complex multi-agent workflow
 * @param {string} task - Task description
 * @param {string} userId - User ID
 * @param {object} options - Additional options
 * @returns {Promise<object>} Workflow result
 */
export async function executeWorkflow(task, userId, options = {}) {
    try {
        console.log('🔄 Executing multi-agent workflow');

        // Step 1: Use Gemini for initial understanding and planning
        const planningResponse = await geminiAgent.sendMessage(
            `Break down this task into steps: ${task}`,
            [],
            { ...options, userId }
        );

        // Step 2: Use OpenAI for complex execution
        const executionResponse = await openaiAgent.sendMessage(
            `Execute this plan: ${planningResponse.message}`,
            [
                { role: 'user', content: task },
                { role: 'assistant', content: planningResponse.message }
            ],
            { ...options, userId }
        );

        return {
            success: true,
            planning: planningResponse.message,
            execution: executionResponse.message,
            providers: ['gemini', 'openai'],
            totalExecutionTime: planningResponse.executionTime + executionResponse.executionTime,
        };
    } catch (error) {
        console.error('Workflow execution error:', error);
        throw error;
    }
}

/**
 * Get AI provider status
 * @returns {object} Status of all providers
 */
export function getProviderStatus() {
    return {
        openai: {
            available: openaiAgent.isAvailable(),
            model: config.openai.model,
            enabled: config.openai.enabled,
        },
        gemini: {
            available: geminiAgent.isAvailable(),
            model: config.gemini.model,
            enabled: config.gemini.enabled,
        },
        orchestration: {
            defaultProvider: config.ai.defaultProvider,
            routingStrategy: config.ai.routingStrategy,
            complexityThreshold: config.ai.complexityThreshold,
        },
    };
}

/**
 * Test AI providers
 * @returns {Promise<object>} Test results
 */
export async function testProviders() {
    const results = {
        openai: { available: false, tested: false, error: null },
        gemini: { available: false, tested: false, error: null },
    };

    // Test OpenAI
    if (openaiAgent.isAvailable()) {
        try {
            const response = await openaiAgent.sendMessage(
                'Hello, this is a test message. Please respond with "OK".',
                [],
                { maxTokens: 50 }
            );
            results.openai = {
                available: true,
                tested: true,
                response: response.message,
                executionTime: response.executionTime,
            };
        } catch (error) {
            results.openai = {
                available: true,
                tested: true,
                error: error.message,
            };
        }
    }

    // Test Gemini
    if (geminiAgent.isAvailable()) {
        try {
            const response = await geminiAgent.sendMessage(
                'Hello, this is a test message. Please respond with "OK".',
                [],
                { maxTokens: 50 }
            );
            results.gemini = {
                available: true,
                tested: true,
                response: response.message,
                executionTime: response.executionTime,
            };
        } catch (error) {
            results.gemini = {
                available: true,
                tested: true,
                error: error.message,
            };
        }
    }

    return results;
}

export default {
    processMessage,
    processMultiModalMessage,
    executeWorkflow,
    selectAIProvider,
    analyzeMessageComplexity,
    getProviderStatus,
    testProviders,
};
