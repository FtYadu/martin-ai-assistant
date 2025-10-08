/**
 * Calendar MCP Server
 * Model Context Protocol implementation for calendar operations
 * Implements JSON-RPC 2.0 protocol
 */

import { WebSocketServer } from 'ws';
import config from '../../config/config.js';
import { calendarQueries } from '../database.js';

/**
 * Calendar MCP Server Class
 */
class CalendarMCPServer {
    constructor(port) {
        this.port = port || config.mcp.calendarPort;
        this.wss = null;
        this.tools = this.defineTools();
    }

    /**
     * Define available tools for calendar operations
     */
    defineTools() {
        return [
            {
                name: 'list_events',
                description: 'List calendar events for a date range',
                inputSchema: {
                    type: 'object',
                    properties: {
                        user_id: {
                            type: 'string',
                            description: 'User ID',
                        },
                        start_date: {
                            type: 'string',
                            description: 'Start date in ISO format',
                        },
                        end_date: {
                            type: 'string',
                            description: 'End date in ISO format',
                        },
                    },
                    required: ['user_id', 'start_date', 'end_date'],
                },
            },
            {
                name: 'create_event',
                description: 'Create a new calendar event',
                inputSchema: {
                    type: 'object',
                    properties: {
                        user_id: {
                            type: 'string',
                            description: 'User ID',
                        },
                        title: {
                            type: 'string',
                            description: 'Event title',
                        },
                        description: {
                            type: 'string',
                            description: 'Event description',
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
                            description: 'Event location',
                        },
                        attendees: {
                            type: 'array',
                            description: 'List of attendee emails',
                        },
                    },
                    required: ['user_id', 'title', 'start_time', 'end_time'],
                },
            },
            {
                name: 'update_event',
                description: 'Update an existing calendar event',
                inputSchema: {
                    type: 'object',
                    properties: {
                        user_id: {
                            type: 'string',
                            description: 'User ID',
                        },
                        event_id: {
                            type: 'string',
                            description: 'Event ID',
                        },
                        updates: {
                            type: 'object',
                            description: 'Fields to update',
                        },
                    },
                    required: ['user_id', 'event_id', 'updates'],
                },
            },
            {
                name: 'delete_event',
                description: 'Delete a calendar event',
                inputSchema: {
                    type: 'object',
                    properties: {
                        user_id: {
                            type: 'string',
                            description: 'User ID',
                        },
                        event_id: {
                            type: 'string',
                            description: 'Event ID',
                        },
                    },
                    required: ['user_id', 'event_id'],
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
            console.log(`📅 Calendar MCP client connected on port ${this.port}`);

            ws.on('message', async (data) => {
                try {
                    const message = JSON.parse(data.toString('utf-8'));
                    const response = await this.handleMessage(message);
                    ws.send(JSON.stringify(response));
                } catch (error) {
                    console.error('Calendar MCP error:', error);
                    ws.send(JSON.stringify(this.createErrorResponse(null, -32700, 'Parse error')));
                }
            });

            ws.on('close', () => {
                console.log('📅 Calendar MCP client disconnected');
            });

            // Send welcome message
            ws.send(JSON.stringify({
                jsonrpc: '2.0',
                method: 'server.info',
                params: {
                    name: 'Calendar MCP Server',
                    version: '1.0.0',
                    tools: this.tools,
                },
            }));
        });

        console.log(`✓ Calendar MCP Server started on port ${this.port}`);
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
                case 'list_events':
                    result = await this.listEvents(args);
                    break;

                case 'create_event':
                    result = await this.createEvent(args);
                    break;

                case 'update_event':
                    result = await this.updateEvent(args);
                    break;

                case 'delete_event':
                    result = await this.deleteEvent(args);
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
    async listEvents(args) {
        const { user_id, start_date, end_date } = args;
        const events = await calendarQueries.getEvents(user_id, start_date, end_date);
        return {
            success: true,
            events,
            count: events.length,
        };
    }

    async createEvent(args) {
        const { user_id, ...eventData } = args;
        const event = await calendarQueries.create(user_id, eventData);
        return {
            success: true,
            event,
            message: 'Event created successfully',
        };
    }

    async updateEvent(args) {
        const { user_id, event_id, updates } = args;
        const event = await calendarQueries.update(event_id, user_id, updates);
        
        if (!event) {
            throw new Error('Event not found or unauthorized');
        }

        return {
            success: true,
            event,
            message: 'Event updated successfully',
        };
    }

    async deleteEvent(args) {
        const { user_id, event_id } = args;
        const success = await calendarQueries.delete(event_id, user_id);
        
        if (!success) {
            throw new Error('Event not found or unauthorized');
        }

        return {
            success: true,
            message: 'Event deleted successfully',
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
            console.log('Calendar MCP Server stopped');
        }
    }
}

/**
 * HTTP API wrapper for MCP tools (for REST API access)
 */
export async function executeCalendarTool(toolName, args) {
    const server = new CalendarMCPServer();
    
    try {
        switch (toolName) {
            case 'list_events':
                return await server.listEvents(args);
            case 'create_event':
                return await server.createEvent(args);
            case 'update_event':
                return await server.updateEvent(args);
            case 'delete_event':
                return await server.deleteEvent(args);
            default:
                throw new Error(`Unknown tool: ${toolName}`);
        }
    } catch (error) {
        console.error('Calendar tool execution error:', error);
        throw error;
    }
}

export default CalendarMCPServer;
