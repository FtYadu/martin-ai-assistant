/**
 * Tasks MCP Server
 * Model Context Protocol implementation for task management operations
 * Implements JSON-RPC 2.0 protocol
 */

import { WebSocketServer } from 'ws';
import config from '../../config/config.js';
import { taskQueries, listQueries } from '../database.js';

/**
 * Tasks MCP Server Class
 */
class TasksMCPServer {
    constructor(port) {
        this.port = port || config.mcp.tasksPort;
        this.wss = null;
        this.tools = this.defineTools();
    }

    /**
     * Define available tools for task operations
     */
    defineTools() {
        return [
            {
                name: 'list_tasks',
                description: 'List tasks for a user, optionally filtered by list',
                inputSchema: {
                    type: 'object',
                    properties: {
                        user_id: {
                            type: 'string',
                            description: 'User ID',
                        },
                        list_id: {
                            type: 'string',
                            description: 'Optional list ID to filter tasks',
                        },
                        completed: {
                            type: 'boolean',
                            description: 'Filter by completion status',
                        },
                    },
                    required: ['user_id'],
                },
            },
            {
                name: 'create_task',
                description: 'Create a new task',
                inputSchema: {
                    type: 'object',
                    properties: {
                        user_id: {
                            type: 'string',
                            description: 'User ID',
                        },
                        title: {
                            type: 'string',
                            description: 'Task title',
                        },
                        description: {
                            type: 'string',
                            description: 'Task description',
                        },
                        list_id: {
                            type: 'string',
                            description: 'List ID to add task to',
                        },
                        priority: {
                            type: 'string',
                            enum: ['low', 'medium', 'high'],
                            description: 'Task priority',
                        },
                        due_date: {
                            type: 'string',
                            description: 'Due date in ISO format',
                        },
                    },
                    required: ['user_id', 'title'],
                },
            },
            {
                name: 'update_task',
                description: 'Update an existing task',
                inputSchema: {
                    type: 'object',
                    properties: {
                        user_id: {
                            type: 'string',
                            description: 'User ID',
                        },
                        task_id: {
                            type: 'string',
                            description: 'Task ID',
                        },
                        updates: {
                            type: 'object',
                            description: 'Fields to update',
                        },
                    },
                    required: ['user_id', 'task_id', 'updates'],
                },
            },
            {
                name: 'delete_task',
                description: 'Delete a task',
                inputSchema: {
                    type: 'object',
                    properties: {
                        user_id: {
                            type: 'string',
                            description: 'User ID',
                        },
                        task_id: {
                            type: 'string',
                            description: 'Task ID',
                        },
                    },
                    required: ['user_id', 'task_id'],
                },
            },
            {
                name: 'complete_task',
                description: 'Mark a task as completed',
                inputSchema: {
                    type: 'object',
                    properties: {
                        user_id: {
                            type: 'string',
                            description: 'User ID',
                        },
                        task_id: {
                            type: 'string',
                            description: 'Task ID',
                        },
                    },
                    required: ['user_id', 'task_id'],
                },
            },
            {
                name: 'list_lists',
                description: 'List all task lists for a user',
                inputSchema: {
                    type: 'object',
                    properties: {
                        user_id: {
                            type: 'string',
                            description: 'User ID',
                        },
                    },
                    required: ['user_id'],
                },
            },
            {
                name: 'create_list',
                description: 'Create a new task list',
                inputSchema: {
                    type: 'object',
                    properties: {
                        user_id: {
                            type: 'string',
                            description: 'User ID',
                        },
                        name: {
                            type: 'string',
                            description: 'List name',
                        },
                        icon: {
                            type: 'string',
                            description: 'List icon (emoji)',
                        },
                        color: {
                            type: 'string',
                            description: 'List color (hex)',
                        },
                    },
                    required: ['user_id', 'name'],
                },
            },
        ];
    }

    /**
     * Start the MCP server
     */
    start() {
        this.wss = new WebSocketServer({ port: this.port });

        this.wss.on('connection', (ws) => {
            console.log(`✅ Tasks MCP client connected on port ${this.port}`);

            ws.on('message', async (data) => {
                try {
                    const message = JSON.parse(data.toString('utf-8'));
                    const response = await this.handleMessage(message);
                    ws.send(JSON.stringify(response));
                } catch (error) {
                    console.error('Tasks MCP error:', error);
                    ws.send(JSON.stringify(this.createErrorResponse(null, -32700, 'Parse error')));
                }
            });

            ws.on('close', () => {
                console.log('✅ Tasks MCP client disconnected');
            });

            // Send welcome message
            ws.send(JSON.stringify({
                jsonrpc: '2.0',
                method: 'server.info',
                params: {
                    name: 'Tasks MCP Server',
                    version: '1.0.0',
                    tools: this.tools,
                },
            }));
        });

        console.log(`✓ Tasks MCP Server started on port ${this.port}`);
    }

    /**
     * Handle incoming JSON-RPC 2.0 messages
     */
    async handleMessage(message) {
        // Validate JSON-RPC 2.0 format
        if (message.jsonrpc !== '2.0') {
            return this.createErrorResponse(message.id, -32600, 'Invalid Request');
        }

        const { method, params, id } = message;

        try {
            // Handle different methods
            switch (method) {
                case 'tools/list':
                    return this.createSuccessResponse(id, { tools: this.tools });

                case 'tools/call':
                    return await this.handleToolCall(id, params);

                default:
                    return this.createErrorResponse(id, -32601, 'Method not found');
            }
        } catch (error) {
            console.error('Message handling error:', error);
            return this.createErrorResponse(id, -32603, 'Internal error', error.message);
        }
    }

    /**
     * Handle tool call requests
     */
    async handleToolCall(id, params) {
        const { name, arguments: args } = params;

        try {
            let result;

            switch (name) {
                case 'list_tasks':
                    result = await this.listTasks(args);
                    break;

                case 'create_task':
                    result = await this.createTask(args);
                    break;

                case 'update_task':
                    result = await this.updateTask(args);
                    break;

                case 'delete_task':
                    result = await this.deleteTask(args);
                    break;

                case 'complete_task':
                    result = await this.completeTask(args);
                    break;

                case 'list_lists':
                    result = await this.listLists(args);
                    break;

                case 'create_list':
                    result = await this.createList(args);
                    break;

                default:
                    return this.createErrorResponse(id, -32602, 'Invalid tool name');
            }

            return this.createSuccessResponse(id, result);
        } catch (error) {
            console.error(`Tool call error (${name}):`, error);
            return this.createErrorResponse(id, -32603, 'Tool execution error', error.message);
        }
    }

    /**
     * Tool implementations
     */
    async listTasks(args) {
        const { user_id, list_id, completed } = args;
        let tasks = await taskQueries.getAll(user_id, list_id);
        
        // Filter by completion status if specified
        if (typeof completed === 'boolean') {
            tasks = tasks.filter(task => task.completed === completed);
        }

        return {
            success: true,
            tasks,
            count: tasks.length,
        };
    }

    async createTask(args) {
        const { user_id, ...taskData } = args;
        const task = await taskQueries.create(user_id, taskData);
        return {
            success: true,
            task,
            message: 'Task created successfully',
        };
    }

    async updateTask(args) {
        const { user_id, task_id, updates } = args;
        const task = await taskQueries.update(task_id, user_id, updates);
        
        if (!task) {
            throw new Error('Task not found or unauthorized');
        }

        return {
            success: true,
            task,
            message: 'Task updated successfully',
        };
    }

    async deleteTask(args) {
        const { user_id, task_id } = args;
        const success = await taskQueries.delete(task_id, user_id);
        
        if (!success) {
            throw new Error('Task not found or unauthorized');
        }

        return {
            success: true,
            message: 'Task deleted successfully',
        };
    }

    async completeTask(args) {
        const { user_id, task_id } = args;
        const task = await taskQueries.complete(task_id, user_id);
        
        if (!task) {
            throw new Error('Task not found or unauthorized');
        }

        return {
            success: true,
            task,
            message: 'Task marked as completed',
        };
    }

    async listLists(args) {
        const { user_id } = args;
        const lists = await listQueries.getAll(user_id);
        return {
            success: true,
            lists,
            count: lists.length,
        };
    }

    async createList(args) {
        const { user_id, ...listData } = args;
        const list = await listQueries.create(user_id, listData);
        return {
            success: true,
            list,
            message: 'List created successfully',
        };
    }

    /**
     * Create JSON-RPC 2.0 success response
     */
    createSuccessResponse(id, result) {
        return {
            jsonrpc: '2.0',
            id,
            result,
        };
    }

    /**
     * Create JSON-RPC 2.0 error response
     */
    createErrorResponse(id, code, message, data = null) {
        const response = {
            jsonrpc: '2.0',
            id,
            error: {
                code,
                message,
            },
        };

        if (data) {
            response.error.data = data;
        }

        return response;
    }

    /**
     * Stop the server
     */
    stop() {
        if (this.wss) {
            this.wss.close();
            console.log('Tasks MCP Server stopped');
        }
    }
}

/**
 * HTTP API wrapper for MCP tools (for REST API access)
 */
export async function executeTaskTool(toolName, args) {
    const server = new TasksMCPServer();
    
    try {
        switch (toolName) {
            case 'list_tasks':
                return await server.listTasks(args);
            case 'create_task':
                return await server.createTask(args);
            case 'update_task':
                return await server.updateTask(args);
            case 'delete_task':
                return await server.deleteTask(args);
            case 'complete_task':
                return await server.completeTask(args);
            case 'list_lists':
                return await server.listLists(args);
            case 'create_list':
                return await server.createList(args);
            default:
                throw new Error(`Unknown tool: ${toolName}`);
        }
    } catch (error) {
        console.error('Task tool execution error:', error);
        throw error;
    }
}

export default TasksMCPServer;
