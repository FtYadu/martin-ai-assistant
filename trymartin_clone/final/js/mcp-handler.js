/**
 * MCP Handler (Model Context Protocol)
 * Client-side handler for MCP protocol communication
 * Manages tool discovery, invocation, and response handling
 */

/**
 * MCP Handler Class
 * Implements JSON-RPC 2.0 protocol for MCP communication
 */
export class MCPHandler {
    constructor(apiClient) {
        this.api = apiClient;
        this.servers = {
            'calendar-server': '/api/mcp/calendar',
            'task-server': '/api/mcp/tasks',
            'email-server': '/api/mcp/email',
        };
        this.tools = {};
        this.requestId = 0;
    }

    /**
     * Initialize MCP handler and discover available tools
     */
    async initialize() {
        try {
            await this.discoverTools();
            console.log('MCP Handler initialized with tools:', Object.keys(this.tools));
        } catch (error) {
            console.error('Failed to initialize MCP Handler:', error);
        }
    }

    /**
     * Discover available tools from all MCP servers
     */
    async discoverTools() {
        try {
            // In a real implementation, this would query each MCP server
            // For prototype, we define the tools statically
            this.tools = {
                // Calendar Tools
                'create_calendar_event': {
                    server: 'calendar-server',
                    description: 'Create a new calendar event',
                    parameters: {
                        title: { type: 'string', required: true },
                        start_time: { type: 'string', required: true, format: 'ISO 8601' },
                        end_time: { type: 'string', required: true, format: 'ISO 8601' },
                        description: { type: 'string', required: false },
                        location: { type: 'string', required: false },
                        attendees: { type: 'array', required: false },
                        all_day: { type: 'boolean', required: false },
                    },
                },
                'update_calendar_event': {
                    server: 'calendar-server',
                    description: 'Update an existing calendar event',
                    parameters: {
                        event_id: { type: 'string', required: true },
                        title: { type: 'string', required: false },
                        start_time: { type: 'string', required: false },
                        end_time: { type: 'string', required: false },
                        location: { type: 'string', required: false },
                    },
                },
                'delete_calendar_event': {
                    server: 'calendar-server',
                    description: 'Delete a calendar event',
                    parameters: {
                        event_id: { type: 'string', required: true },
                    },
                },
                'list_calendar_events': {
                    server: 'calendar-server',
                    description: 'List calendar events in date range',
                    parameters: {
                        start_date: { type: 'string', required: true },
                        end_date: { type: 'string', required: true },
                    },
                },
                'find_available_slots': {
                    server: 'calendar-server',
                    description: 'Find available time slots in calendar',
                    parameters: {
                        start_date: { type: 'string', required: true },
                        end_date: { type: 'string', required: true },
                        duration_minutes: { type: 'number', required: true },
                    },
                },
                'check_conflicts': {
                    server: 'calendar-server',
                    description: 'Check for scheduling conflicts',
                    parameters: {
                        start_time: { type: 'string', required: true },
                        end_time: { type: 'string', required: true },
                    },
                },

                // Task Tools
                'create_task': {
                    server: 'task-server',
                    description: 'Create a new task in a list',
                    parameters: {
                        title: { type: 'string', required: true },
                        list_name: { type: 'string', required: false },
                        description: { type: 'string', required: false },
                        due_date: { type: 'string', required: false },
                        priority: { type: 'number', required: false },
                    },
                },
                'update_task': {
                    server: 'task-server',
                    description: 'Update task details',
                    parameters: {
                        task_id: { type: 'string', required: true },
                        title: { type: 'string', required: false },
                        description: { type: 'string', required: false },
                        due_date: { type: 'string', required: false },
                    },
                },
                'complete_task': {
                    server: 'task-server',
                    description: 'Mark a task as completed',
                    parameters: {
                        task_id: { type: 'string', required: true },
                    },
                },
                'delete_task': {
                    server: 'task-server',
                    description: 'Delete a task',
                    parameters: {
                        task_id: { type: 'string', required: true },
                    },
                },
                'list_tasks': {
                    server: 'task-server',
                    description: 'List tasks with optional filters',
                    parameters: {
                        list_name: { type: 'string', required: false },
                        completed: { type: 'boolean', required: false },
                        due_before: { type: 'string', required: false },
                    },
                },
                'create_list': {
                    server: 'task-server',
                    description: 'Create a new task list',
                    parameters: {
                        name: { type: 'string', required: true },
                        icon: { type: 'string', required: false },
                        color: { type: 'string', required: false },
                    },
                },
                'move_task': {
                    server: 'task-server',
                    description: 'Move task to different list',
                    parameters: {
                        task_id: { type: 'string', required: true },
                        list_id: { type: 'string', required: true },
                    },
                },

                // Email Tools
                'list_emails': {
                    server: 'email-server',
                    description: 'List emails with filters',
                    parameters: {
                        limit: { type: 'number', required: false },
                        unread_only: { type: 'boolean', required: false },
                        important_only: { type: 'boolean', required: false },
                    },
                },
                'get_email': {
                    server: 'email-server',
                    description: 'Get full email details',
                    parameters: {
                        email_id: { type: 'string', required: true },
                    },
                },
                'mark_as_read': {
                    server: 'email-server',
                    description: 'Mark email as read',
                    parameters: {
                        email_id: { type: 'string', required: true },
                    },
                },
                'mark_as_important': {
                    server: 'email-server',
                    description: 'Mark email as important',
                    parameters: {
                        email_id: { type: 'string', required: true },
                    },
                },
                'summarize_email': {
                    server: 'email-server',
                    description: 'Generate AI summary of email',
                    parameters: {
                        email_id: { type: 'string', required: true },
                    },
                },
                'draft_reply': {
                    server: 'email-server',
                    description: 'Generate draft reply (AI-powered)',
                    parameters: {
                        email_id: { type: 'string', required: true },
                        context: { type: 'string', required: false },
                    },
                },
            };
        } catch (error) {
            console.error('Error discovering tools:', error);
            throw error;
        }
    }

    /**
     * Get all available tools
     */
    getTools() {
        return this.tools;
    }

    /**
     * Get tool by name
     */
    getTool(toolName) {
        return this.tools[toolName];
    }

    /**
     * Call a tool via MCP protocol
     * @param {string} toolName - Name of the tool to call
     * @param {Object} parameters - Tool parameters
     * @returns {Promise<Object>} Tool execution result
     */
    async callTool(toolName, parameters = {}) {
        const tool = this.tools[toolName];
        
        if (!tool) {
            throw new Error(`Tool not found: ${toolName}`);
        }

        // Validate parameters
        this.validateParameters(tool, parameters);

        // Create JSON-RPC request
        const request = this.createRequest(toolName, parameters);

        try {
            // Send request to MCP server
            const response = await this.sendRequest(tool.server, request);

            // Handle response
            return this.handleResponse(response);
        } catch (error) {
            console.error(`Error calling tool ${toolName}:`, error);
            throw error;
        }
    }

    /**
     * Validate tool parameters
     */
    validateParameters(tool, parameters) {
        const toolParams = tool.parameters;

        // Check required parameters
        for (const [paramName, paramDef] of Object.entries(toolParams)) {
            if (paramDef.required && !(paramName in parameters)) {
                throw new Error(`Missing required parameter: ${paramName}`);
            }

            // Type validation
            if (paramName in parameters) {
                const value = parameters[paramName];
                const expectedType = paramDef.type;

                if (expectedType === 'string' && typeof value !== 'string') {
                    throw new Error(`Parameter ${paramName} must be a string`);
                } else if (expectedType === 'number' && typeof value !== 'number') {
                    throw new Error(`Parameter ${paramName} must be a number`);
                } else if (expectedType === 'boolean' && typeof value !== 'boolean') {
                    throw new Error(`Parameter ${paramName} must be a boolean`);
                } else if (expectedType === 'array' && !Array.isArray(value)) {
                    throw new Error(`Parameter ${paramName} must be an array`);
                }
            }
        }
    }

    /**
     * Create JSON-RPC 2.0 request
     */
    createRequest(method, params) {
        this.requestId++;
        
        return {
            jsonrpc: '2.0',
            id: this.requestId,
            method: 'tools/call',
            params: {
                tool: method,
                arguments: params,
            },
        };
    }

    /**
     * Send request to MCP server
     */
    async sendRequest(server, request) {
        const serverUrl = this.servers[server];
        
        if (!serverUrl) {
            throw new Error(`Unknown MCP server: ${server}`);
        }

        try {
            const response = await fetch(serverUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('martin_auth_token')}`,
                },
                body: JSON.stringify(request),
            });

            if (!response.ok) {
                throw new Error(`MCP server error: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('MCP request error:', error);
            
            // For prototype: simulate MCP response if server is not available
            if (error.message.includes('fetch')) {
                return this.simulateResponse(request);
            }
            
            throw error;
        }
    }

    /**
     * Handle JSON-RPC response
     */
    handleResponse(response) {
        if (response.error) {
            throw new Error(`MCP Error (${response.error.code}): ${response.error.message}`);
        }

        if (!response.result) {
            throw new Error('Invalid MCP response: missing result');
        }

        return response.result;
    }

    /**
     * Simulate MCP response for prototype
     */
    simulateResponse(request) {
        console.log('Simulating MCP response for:', request.params.tool);

        return {
            jsonrpc: '2.0',
            id: request.id,
            result: {
                success: true,
                data: {
                    message: `Tool ${request.params.tool} executed successfully`,
                    ...request.params.arguments,
                },
            },
        };
    }

    /**
     * Batch call multiple tools
     */
    async batchCall(calls) {
        const results = [];

        for (const call of calls) {
            try {
                const result = await this.callTool(call.tool, call.parameters);
                results.push({
                    success: true,
                    tool: call.tool,
                    result,
                });
            } catch (error) {
                results.push({
                    success: false,
                    tool: call.tool,
                    error: error.message,
                });
            }
        }

        return results;
    }

    /**
     * Get tool execution logs
     */
    async getLogs(limit = 10) {
        try {
            // In a real implementation, this would fetch logs from the server
            console.log('Fetching logs with limit:', limit);
            return {
                logs: [],
                total: 0,
            };
        } catch (error) {
            console.error('Error fetching MCP logs:', error);
            return { logs: [], total: 0 };
        }
    }

    /**
     * Get MCP server status
     */
    async getServerStatus() {
        const status = {};

        for (const [serverName, serverUrl] of Object.entries(this.servers)) {
            // In a real implementation, this would ping the server
            status[serverName] = {
                status: 'active',
                url: serverUrl,
                lastCheck: new Date().toISOString(),
            };
        }

        return status;
    }

    /**
     * Register custom MCP server
     */
    registerServer(name, url) {
        this.servers[name] = url;
        console.log(`Registered MCP server: ${name} at ${url}`);
    }

    /**
     * Unregister MCP server
     */
    unregisterServer(name) {
        if (this.servers[name]) {
            delete this.servers[name];
            console.log(`Unregistered MCP server: ${name}`);
        }
    }

    /**
     * Get tool usage statistics
     */
    getToolStats() {
        // In a real implementation, this would track tool usage
        return {
            totalCalls: 0,
            successRate: 100,
            averageExecutionTime: 0,
            mostUsedTools: [],
        };
    }
}

/**
 * Create and export singleton instance
 */
let mcpHandlerInstance = null;

export function getMCPHandler(apiClient) {
    if (!mcpHandlerInstance) {
        mcpHandlerInstance = new MCPHandler(apiClient);
    }
    return mcpHandlerInstance;
}

/**
 * MCP Error Codes (JSON-RPC 2.0 standard)
 */
export const MCPErrorCodes = {
    PARSE_ERROR: -32700,
    INVALID_REQUEST: -32600,
    METHOD_NOT_FOUND: -32601,
    INVALID_PARAMS: -32602,
    INTERNAL_ERROR: -32603,
    
    // Custom error codes
    AUTH_FAILED: -32000,
    AUTHORIZATION_FAILED: -32001,
    RESOURCE_NOT_FOUND: -32002,
    VALIDATION_ERROR: -32003,
    EXTERNAL_SERVICE_ERROR: -32004,
};

/**
 * MCP Error class
 */
export class MCPError extends Error {
    constructor(code, message, data = null) {
        super(message);
        this.name = 'MCPError';
        this.code = code;
        this.data = data;
    }

    toJSON() {
        return {
            code: this.code,
            message: this.message,
            data: this.data,
        };
    }
}
