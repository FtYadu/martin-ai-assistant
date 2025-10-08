/**
 * AI Orchestrator
 * Coordinates between OpenAI and Gemini AI services
 * Routes requests to appropriate AI based on complexity and configuration
 */

/**
 * AI Orchestrator Class
 * Manages AI agent selection and coordination
 */
export class AIOrchestrator {
    constructor(apiClient, settings = {}) {
        this.api = apiClient;
        this.settings = settings;
        this.conversationContext = [];
        this.maxContextMessages = 10;
    }

    /**
     * Update settings
     */
    updateSettings(settings) {
        this.settings = settings;
    }

    /**
     * Process user message and route to appropriate AI
     * @param {string} message - User message
     * @param {Object} context - Additional context
     * @returns {Promise<Object>} AI response
     */
    async processMessage(message, context = {}) {
        try {
            // Add message to conversation context
            this.addToContext('user', message);

            // Analyze message complexity
            const complexity = this.analyzeComplexity(message);

            // Select appropriate AI agent
            const agent = this.selectAgent(complexity);

            // Extract intent from message
            const intent = this.extractIntent(message);

            // Process with selected agent
            const response = await this.executeWithAgent(agent, message, intent, context);

            // Add response to context
            this.addToContext('assistant', response.message);

            return {
                success: true,
                message: response.message,
                agent: agent,
                intent: intent,
                actions: response.actions || [],
            };
        } catch (error) {
            console.error('AI Orchestrator error:', error);
            return {
                success: false,
                message: 'I apologize, but I encountered an error processing your request. Please try again.',
                error: error.message,
            };
        }
    }

    /**
     * Analyze message complexity
     * @param {string} message - Message to analyze
     * @returns {string} Complexity level (simple, moderate, complex)
     */
    analyzeComplexity(message) {
        const lowerMessage = message.toLowerCase();

        // Complex indicators
        const complexIndicators = [
            'find the best',
            'optimize',
            'analyze',
            'compare',
            'recommend',
            'suggest based on',
            'what if',
            'draft',
            'compose',
            'write',
        ];

        // Simple indicators
        const simpleIndicators = [
            'add',
            'create',
            'delete',
            'remove',
            'show',
            'list',
            'get',
            'set',
            'mark',
            'complete',
        ];

        // Check for complex patterns
        for (const indicator of complexIndicators) {
            if (lowerMessage.includes(indicator)) {
                return 'complex';
            }
        }

        // Check for simple patterns
        for (const indicator of simpleIndicators) {
            if (lowerMessage.includes(indicator)) {
                return 'simple';
            }
        }

        // Check message length and structure
        const words = message.split(' ').length;
        const hasMultipleSentences = message.split(/[.!?]/).length > 2;

        if (words > 20 || hasMultipleSentences) {
            return 'moderate';
        }

        return 'simple';
    }

    /**
     * Select appropriate AI agent based on complexity and settings
     * @param {string} complexity - Message complexity
     * @returns {string} Selected agent (gemini-flash, gemini-pro, openai)
     */
    selectAgent(complexity) {
        const provider = this.settings.ai_provider || 'gemini';
        const model = this.settings.ai_model || 'auto';

        // If specific model is selected, use it
        if (model !== 'auto') {
            if (model.startsWith('gemini')) {
                return model;
            } else if (model.startsWith('gpt') || model === 'o1') {
                return 'openai';
            }
        }

        // Auto-select based on provider preference and complexity
        if (provider === 'openai') {
            return complexity === 'complex' ? 'openai-o1' : 'openai-gpt4o';
        } else if (provider === 'gemini') {
            return complexity === 'simple' ? 'gemini-flash' : 'gemini-pro';
        } else if (provider === 'auto') {
            // Intelligent routing
            if (complexity === 'simple') {
                return 'gemini-flash';
            } else if (complexity === 'moderate') {
                return 'gemini-pro';
            } else {
                return 'openai-gpt4o';
            }
        }

        return 'gemini-flash'; // Default fallback
    }

    /**
     * Extract intent from message
     * @param {string} message - User message
     * @returns {Object} Intent object
     */
    extractIntent(message) {
        const lowerMessage = message.toLowerCase();

        // Task-related intents
        if (lowerMessage.includes('task') || lowerMessage.includes('todo')) {
            if (lowerMessage.includes('add') || lowerMessage.includes('create')) {
                return { type: 'create_task', entity: 'task' };
            } else if (lowerMessage.includes('complete') || lowerMessage.includes('done')) {
                return { type: 'complete_task', entity: 'task' };
            } else if (lowerMessage.includes('list') || lowerMessage.includes('show')) {
                return { type: 'list_tasks', entity: 'task' };
            }
        }

        // Calendar-related intents
        if (lowerMessage.includes('calendar') || lowerMessage.includes('event') || 
            lowerMessage.includes('meeting') || lowerMessage.includes('schedule')) {
            if (lowerMessage.includes('add') || lowerMessage.includes('create') || 
                lowerMessage.includes('schedule')) {
                return { type: 'create_event', entity: 'calendar' };
            } else if (lowerMessage.includes('show') || lowerMessage.includes('what')) {
                return { type: 'list_events', entity: 'calendar' };
            } else if (lowerMessage.includes('find') || lowerMessage.includes('available')) {
                return { type: 'find_availability', entity: 'calendar' };
            }
        }

        // Reminder-related intents
        if (lowerMessage.includes('remind') || lowerMessage.includes('reminder')) {
            if (lowerMessage.includes('set') || lowerMessage.includes('create') || 
                lowerMessage.includes('add')) {
                return { type: 'create_reminder', entity: 'reminder' };
            } else if (lowerMessage.includes('show') || lowerMessage.includes('list')) {
                return { type: 'list_reminders', entity: 'reminder' };
            }
        }

        // Email-related intents
        if (lowerMessage.includes('email') || lowerMessage.includes('mail')) {
            if (lowerMessage.includes('summarize') || lowerMessage.includes('summary')) {
                return { type: 'summarize_email', entity: 'email' };
            } else if (lowerMessage.includes('draft') || lowerMessage.includes('reply')) {
                return { type: 'draft_email', entity: 'email' };
            } else if (lowerMessage.includes('show') || lowerMessage.includes('list')) {
                return { type: 'list_emails', entity: 'email' };
            }
        }

        // General query
        return { type: 'general_query', entity: 'none' };
    }

    /**
     * Execute request with selected agent
     * @param {string} agent - Selected agent
     * @param {string} message - User message
     * @param {Object} intent - Extracted intent
     * @param {Object} context - Additional context
     * @returns {Promise<Object>} Agent response
     */
    async executeWithAgent(agent, message, intent, context) {
        // In a real implementation, this would call the actual AI APIs
        // For the prototype, we'll simulate intelligent responses

        console.log(`Executing with agent: ${agent}, intent: ${intent.type}, context:`, context);

        // Simulate AI processing delay
        await this.simulateDelay(500, 1500);

        // Generate response based on intent
        const response = this.generateResponse(message, intent, agent);

        return response;
    }

    /**
     * Generate response based on intent (simulation for prototype)
     * @param {string} message - User message
     * @param {Object} intent - Extracted intent
     * @param {string} agent - Selected agent
     * @returns {Object} Response object
     */
    generateResponse(message, intent, agent) {
        console.log(`Generating response with agent: ${agent}`);
        
        const responses = {
            create_task: {
                message: "I'll help you create that task. What list would you like to add it to?",
                actions: [{ type: 'create_task', data: { title: this.extractTaskTitle(message) } }],
            },
            complete_task: {
                message: "I'll mark that task as complete for you.",
                actions: [{ type: 'complete_task' }],
            },
            list_tasks: {
                message: "Here are your current tasks. You can view them in the Tasks section.",
                actions: [{ type: 'list_tasks' }],
            },
            create_event: {
                message: "I can help you schedule that event. When would you like it to be?",
                actions: [{ type: 'create_event', data: { title: this.extractEventTitle(message) } }],
            },
            list_events: {
                message: "Let me show you your upcoming events. Check your calendar for details.",
                actions: [{ type: 'list_events' }],
            },
            find_availability: {
                message: "I'll check your calendar for available time slots.",
                actions: [{ type: 'find_availability' }],
            },
            create_reminder: {
                message: "I'll set that reminder for you. When should I remind you?",
                actions: [{ type: 'create_reminder', data: { title: this.extractReminderTitle(message) } }],
            },
            list_reminders: {
                message: "Here are your upcoming reminders.",
                actions: [{ type: 'list_reminders' }],
            },
            summarize_email: {
                message: "I can summarize your emails. Which email would you like me to summarize?",
                actions: [{ type: 'summarize_email' }],
            },
            draft_email: {
                message: "I can help you draft an email. What would you like to say?",
                actions: [{ type: 'draft_email' }],
            },
            list_emails: {
                message: "Here are your recent emails. Check the inbox section for more details.",
                actions: [{ type: 'list_emails' }],
            },
            general_query: {
                message: this.generateGeneralResponse(message),
                actions: [],
            },
        };

        return responses[intent.type] || responses.general_query;
    }

    /**
     * Extract task title from message
     */
    extractTaskTitle(message) {
        const patterns = [
            /add (?:task )?["']?([^"']+)["']?/i,
            /create (?:task )?["']?([^"']+)["']?/i,
            /todo (?:task )?["']?([^"']+)["']?/i,
        ];

        for (const pattern of patterns) {
            const match = message.match(pattern);
            if (match) {
                return match[1].trim();
            }
        }

        return message;
    }

    /**
     * Extract event title from message
     */
    extractEventTitle(message) {
        const patterns = [
            /schedule (?:a )?(?:meeting )?(?:with )?["']?([^"']+)["']?/i,
            /create (?:event )?["']?([^"']+)["']?/i,
            /add (?:event )?["']?([^"']+)["']?/i,
        ];

        for (const pattern of patterns) {
            const match = message.match(pattern);
            if (match) {
                return match[1].trim();
            }
        }

        return message;
    }

    /**
     * Extract reminder title from message
     */
    extractReminderTitle(message) {
        const patterns = [
            /remind me to ["']?([^"']+)["']?/i,
            /set (?:a )?reminder (?:to )?["']?([^"']+)["']?/i,
            /reminder (?:to )?["']?([^"']+)["']?/i,
        ];

        for (const pattern of patterns) {
            const match = message.match(pattern);
            if (match) {
                return match[1].trim();
            }
        }

        return message;
    }

    /**
     * Generate general response
     */
    generateGeneralResponse(message) {
        const lowerMessage = message.toLowerCase();

        if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
            return "Hello! I'm Martin, your AI assistant. I can help you manage tasks, schedule events, set reminders, and more. What would you like to do?";
        }

        if (lowerMessage.includes('help')) {
            return "I can help you with:\n• Managing tasks and to-do lists\n• Scheduling calendar events\n• Setting reminders\n• Organizing your emails\n• And much more! Just ask me what you need.";
        }

        if (lowerMessage.includes('thank')) {
            return "You're welcome! Let me know if you need anything else.";
        }

        return "I understand. I'm here to help you stay organized and productive. You can ask me to manage tasks, schedule events, set reminders, or answer questions about your day.";
    }

    /**
     * Add message to conversation context
     */
    addToContext(role, content) {
        this.conversationContext.push({
            role,
            content,
            timestamp: new Date().toISOString(),
        });

        // Keep only last N messages
        if (this.conversationContext.length > this.maxContextMessages) {
            this.conversationContext = this.conversationContext.slice(-this.maxContextMessages);
        }
    }

    /**
     * Get conversation context
     */
    getContext() {
        return this.conversationContext;
    }

    /**
     * Clear conversation context
     */
    clearContext() {
        this.conversationContext = [];
    }

    /**
     * Simulate processing delay
     */
    async simulateDelay(min = 500, max = 1500) {
        const delay = Math.floor(Math.random() * (max - min + 1)) + min;
        return new Promise(resolve => setTimeout(resolve, delay));
    }

    /**
     * Execute tool call via MCP
     * This would integrate with the MCP handler in a full implementation
     */
    async executeToolCall(toolName, parameters) {
        console.log(`Executing tool: ${toolName}`, parameters);
        
        // In a real implementation, this would call the MCP handler
        // For prototype, we return a simulated response
        return {
            success: true,
            result: {
                message: `Tool ${toolName} executed successfully`,
                data: parameters,
            },
        };
    }

    /**
     * Get available tools for AI agents
     */
    getAvailableTools() {
        return [
            {
                name: 'create_task',
                description: 'Create a new task in a list',
                parameters: {
                    title: 'string (required)',
                    list_name: 'string (optional)',
                    description: 'string (optional)',
                    due_date: 'ISO 8601 datetime (optional)',
                },
            },
            {
                name: 'create_calendar_event',
                description: 'Create a new calendar event',
                parameters: {
                    title: 'string (required)',
                    start_time: 'ISO 8601 datetime (required)',
                    end_time: 'ISO 8601 datetime (required)',
                    location: 'string (optional)',
                },
            },
            {
                name: 'create_reminder',
                description: 'Create a time-based reminder',
                parameters: {
                    title: 'string (required)',
                    remind_at: 'ISO 8601 datetime (required)',
                },
            },
            {
                name: 'list_tasks',
                description: 'List tasks with optional filters',
                parameters: {
                    list_name: 'string (optional)',
                    completed: 'boolean (optional)',
                },
            },
            {
                name: 'list_calendar_events',
                description: 'List calendar events in date range',
                parameters: {
                    start_date: 'ISO 8601 date (required)',
                    end_date: 'ISO 8601 date (required)',
                },
            },
        ];
    }
}

/**
 * Create and export singleton instance
 */
let orchestratorInstance = null;

export function getOrchestrator(apiClient, settings) {
    if (!orchestratorInstance) {
        orchestratorInstance = new AIOrchestrator(apiClient, settings);
    } else if (settings) {
        orchestratorInstance.updateSettings(settings);
    }
    return orchestratorInstance;
}
