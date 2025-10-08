/**
 * Email MCP Server
 * Model Context Protocol implementation for email operations
 * Implements JSON-RPC 2.0 protocol
 * Note: This is a simplified/simulated implementation for prototype
 */

import { WebSocketServer } from 'ws';
import config from '../../config/config.js';
import { query } from '../database.js';

/**
 * Email MCP Server Class
 */
class EmailMCPServer {
    constructor(port) {
        this.port = port || config.mcp.emailPort;
        this.wss = null;
        this.tools = this.defineTools();
    }

    /**
     * Define available tools for email operations
     */
    defineTools() {
        return [
            {
                name: 'list_emails',
                description: 'List emails for a user',
                inputSchema: {
                    type: 'object',
                    properties: {
                        user_id: {
                            type: 'string',
                            description: 'User ID',
                        },
                        limit: {
                            type: 'number',
                            description: 'Maximum number of emails to return',
                            default: 50,
                        },
                        unread_only: {
                            type: 'boolean',
                            description: 'Only return unread emails',
                        },
                    },
                    required: ['user_id'],
                },
            },
            {
                name: 'send_email',
                description: 'Send an email (simulated for prototype)',
                inputSchema: {
                    type: 'object',
                    properties: {
                        user_id: {
                            type: 'string',
                            description: 'User ID',
                        },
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
                        cc: {
                            type: 'array',
                            description: 'CC recipients',
                        },
                        bcc: {
                            type: 'array',
                            description: 'BCC recipients',
                        },
                    },
                    required: ['user_id', 'to', 'subject', 'body'],
                },
            },
            {
                name: 'search_emails',
                description: 'Search emails by query',
                inputSchema: {
                    type: 'object',
                    properties: {
                        user_id: {
                            type: 'string',
                            description: 'User ID',
                        },
                        query: {
                            type: 'string',
                            description: 'Search query',
                        },
                        limit: {
                            type: 'number',
                            description: 'Maximum number of results',
                            default: 20,
                        },
                    },
                    required: ['user_id', 'query'],
                },
            },
            {
                name: 'mark_as_read',
                description: 'Mark an email as read',
                inputSchema: {
                    type: 'object',
                    properties: {
                        user_id: {
                            type: 'string',
                            description: 'User ID',
                        },
                        email_id: {
                            type: 'string',
                            description: 'Email ID',
                        },
                    },
                    required: ['user_id', 'email_id'],
                },
            },
            {
                name: 'star_email',
                description: 'Star/unstar an email',
                inputSchema: {
                    type: 'object',
                    properties: {
                        user_id: {
                            type: 'string',
                            description: 'User ID',
                        },
                        email_id: {
                            type: 'string',
                            description: 'Email ID',
                        },
                        starred: {
                            type: 'boolean',
                            description: 'Star status',
                        },
                    },
                    required: ['user_id', 'email_id', 'starred'],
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
            console.log(`📧 Email MCP client connected on port ${this.port}`);

            ws.on('message', async (data) => {
                try {
                    const message = JSON.parse(data.toString('utf-8'));
                    const response = await this.handleMessage(message);
                    ws.send(JSON.stringify(response));
                } catch (error) {
                    console.error('Email MCP error:', error);
                    ws.send(JSON.stringify(this.createErrorResponse(null, -32700, 'Parse error')));
                }
            });

            ws.on('close', () => {
                console.log('📧 Email MCP client disconnected');
            });

            // Send welcome message
            ws.send(JSON.stringify({
                jsonrpc: '2.0',
                method: 'server.info',
                params: {
                    name: 'Email MCP Server',
                    version: '1.0.0',
                    tools: this.tools,
                },
            }));
        });

        console.log(`✓ Email MCP Server started on port ${this.port}`);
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
                case 'list_emails':
                    result = await this.listEmails(args);
                    break;

                case 'send_email':
                    result = await this.sendEmail(args);
                    break;

                case 'search_emails':
                    result = await this.searchEmails(args);
                    break;

                case 'mark_as_read':
                    result = await this.markAsRead(args);
                    break;

                case 'star_email':
                    result = await this.starEmail(args);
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
    async listEmails(args) {
        const { user_id, limit = 50, unread_only = false } = args;
        
        let queryStr = `
            SELECT * FROM emails 
            WHERE user_id = $1
        `;
        const params = [user_id];

        if (unread_only) {
            queryStr += ` AND read = false`;
        }

        queryStr += ` ORDER BY received_at DESC LIMIT $2`;
        params.push(limit);

        const emails = await query(queryStr, params);

        return {
            success: true,
            emails,
            count: emails.length,
        };
    }

    async sendEmail(args) {
        const { user_id, to, subject, body, cc = [], bcc = [] } = args;

        // In a real implementation, this would integrate with email service (Gmail, Outlook, etc.)
        // For prototype, we simulate the send and store in database
        
        const result = await query(`
            INSERT INTO emails (user_id, subject, sender, recipient, body, received_at, read)
            VALUES ($1, $2, 
                (SELECT email FROM users WHERE id = $1),
                $3, $4, NOW(), true)
            RETURNING *
        `, [user_id, subject, to, body]);

        return {
            success: true,
            message: `Email sent to ${to}`,
            email: result[0],
            simulated: true,
        };
    }

    async searchEmails(args) {
        const { user_id, query: searchQuery, limit = 20 } = args;

        const emails = await query(`
            SELECT * FROM emails 
            WHERE user_id = $1 
            AND (
                subject ILIKE $2 
                OR body ILIKE $2 
                OR sender ILIKE $2
            )
            ORDER BY received_at DESC
            LIMIT $3
        `, [user_id, `%${searchQuery}%`, limit]);

        return {
            success: true,
            emails,
            count: emails.length,
            query: searchQuery,
        };
    }

    async markAsRead(args) {
        const { user_id, email_id } = args;

        const result = await query(`
            UPDATE emails 
            SET read = true
            WHERE id = $1 AND user_id = $2
            RETURNING *
        `, [email_id, user_id]);

        if (result.length === 0) {
            throw new Error('Email not found or unauthorized');
        }

        return {
            success: true,
            email: result[0],
            message: 'Email marked as read',
        };
    }

    async starEmail(args) {
        const { user_id, email_id, starred } = args;

        const result = await query(`
            UPDATE emails 
            SET starred = $1
            WHERE id = $2 AND user_id = $3
            RETURNING *
        `, [starred, email_id, user_id]);

        if (result.length === 0) {
            throw new Error('Email not found or unauthorized');
        }

        return {
            success: true,
            email: result[0],
            message: starred ? 'Email starred' : 'Email unstarred',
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
            console.log('Email MCP Server stopped');
        }
    }
}

/**
 * HTTP API wrapper for MCP tools (for REST API access)
 */
export async function executeEmailTool(toolName, args) {
    const server = new EmailMCPServer();
    
    try {
        switch (toolName) {
            case 'list_emails':
                return await server.listEmails(args);
            case 'send_email':
                return await server.sendEmail(args);
            case 'search_emails':
                return await server.searchEmails(args);
            case 'mark_as_read':
                return await server.markAsRead(args);
            case 'star_email':
                return await server.starEmail(args);
            default:
                throw new Error(`Unknown tool: ${toolName}`);
        }
    } catch (error) {
        console.error('Email tool execution error:', error);
        throw error;
    }
}

export default EmailMCPServer;
