/**
 * Database Connection and Query Functions
 * Neon PostgreSQL Serverless Integration
 * Uses @neondatabase/serverless for optimal serverless performance
 */

import { neon, neonConfig } from '@neondatabase/serverless';
import config from '../config/config.js';

// Configure Neon for optimal performance
neonConfig.fetchConnectionCache = true;

// Create SQL query function
const sql = neon(config.database.url);

/**
 * Execute a SQL query
 * @param {string} query - SQL query string
 * @param {Array} params - Query parameters
 * @returns {Promise<Array>} Query results
 */
export async function query(query, params = []) {
    try {
        if (config.database.logQueries) {
            console.log('SQL Query:', query, 'Params:', params);
        }
        
        const result = await sql(query, params);
        return result;
    } catch (error) {
        console.error('Database query error:', error);
        throw error;
    }
}

/**
 * Execute a query and return the first row
 * @param {string} query - SQL query string
 * @param {Array} params - Query parameters
 * @returns {Promise<Object|null>} First row or null
 */
export async function queryOne(query, params = []) {
    const results = await sql(query, params);
    return results.length > 0 ? results[0] : null;
}

/**
 * Test database connection
 * @returns {Promise<boolean>} True if connected
 */
export async function testConnection() {
    try {
        const result = await sql`SELECT NOW() as current_time, version() as version`;
        console.log('✓ Database connected successfully');
        console.log('  Server time:', result[0].current_time);
        return true;
    } catch (error) {
        console.error('✗ Database connection failed:', error.message);
        return false;
    }
}

/**
 * Initialize database schema
 * @returns {Promise<boolean>} True if successful
 */
export async function initializeSchema() {
    try {
        // Check if users table exists
        const tableCheck = await sql`
            SELECT EXISTS (
                SELECT FROM information_schema.tables 
                WHERE table_name = 'users'
            ) as exists
        `;
        
        if (tableCheck[0].exists) {
            console.log('✓ Database schema already initialized');
            return true;
        }
        
        console.log('Initializing database schema...');
        // Note: For production, run db-schema.sql separately
        console.log('⚠️  Please run db-schema.sql manually to initialize the database');
        return false;
    } catch (error) {
        console.error('Schema initialization error:', error);
        return false;
    }
}

// ============================================================================
// USER QUERIES
// ============================================================================

export const userQueries = {
    /**
     * Create a new user
     */
    async create(email, passwordHash, phone = null) {
        const result = await sql`
            INSERT INTO users (email, password_hash, phone)
            VALUES (${email}, ${passwordHash}, ${phone})
            RETURNING id, email, phone, created_at, settings
        `;
        return result[0];
    },

    /**
     * Find user by email
     */
    async findByEmail(email) {
        const result = await sql`
            SELECT * FROM users WHERE email = ${email}
        `;
        return result[0] || null;
    },

    /**
     * Find user by ID
     */
    async findById(userId) {
        const result = await sql`
            SELECT id, email, phone, created_at, updated_at, settings 
            FROM users WHERE id = ${userId}
        `;
        return result[0] || null;
    },

    /**
     * Update user settings
     */
    async updateSettings(userId, settings) {
        const result = await sql`
            UPDATE users 
            SET settings = ${JSON.stringify(settings)}
            WHERE id = ${userId}
            RETURNING id, email, phone, settings
        `;
        return result[0];
    },
};

// ============================================================================
// SESSION QUERIES
// ============================================================================

export const sessionQueries = {
    /**
     * Create a new session
     */
    async create(userId, tokenHash, expiresAt) {
        const result = await sql`
            INSERT INTO sessions (user_id, token_hash, expires_at)
            VALUES (${userId}, ${tokenHash}, ${expiresAt})
            RETURNING id, user_id, expires_at, created_at
        `;
        return result[0];
    },

    /**
     * Find session by token hash
     */
    async findByTokenHash(tokenHash) {
        const result = await sql`
            SELECT * FROM sessions 
            WHERE token_hash = ${tokenHash} 
            AND expires_at > NOW()
        `;
        return result[0] || null;
    },

    /**
     * Delete session
     */
    async delete(tokenHash) {
        await sql`DELETE FROM sessions WHERE token_hash = ${tokenHash}`;
    },

    /**
     * Clean expired sessions
     */
    async cleanExpired() {
        const result = await sql`
            DELETE FROM sessions WHERE expires_at < NOW()
        `;
        return result.length;
    },
};

// ============================================================================
// TASK QUERIES
// ============================================================================

export const taskQueries = {
    /**
     * Get all tasks for a user
     */
    async getAll(userId, listId = null) {
        if (listId) {
            return await sql`
                SELECT * FROM tasks 
                WHERE user_id = ${userId} AND list_id = ${listId}
                ORDER BY position ASC, created_at DESC
            `;
        }
        return await sql`
            SELECT * FROM tasks 
            WHERE user_id = ${userId}
            ORDER BY position ASC, created_at DESC
        `;
    },

    /**
     * Create a new task
     */
    async create(userId, taskData) {
        const { title, description, list_id, priority, due_date } = taskData;
        const result = await sql`
            INSERT INTO tasks (user_id, title, description, list_id, priority, due_date)
            VALUES (${userId}, ${title}, ${description || null}, ${list_id || null}, 
                    ${priority || 'medium'}, ${due_date || null})
            RETURNING *
        `;
        return result[0];
    },

    /**
     * Update a task
     */
    async update(taskId, userId, updates) {
        const fields = [];
        const values = [];
        
        Object.entries(updates).forEach(([key, value]) => {
            fields.push(`${key} = $${values.length + 1}`);
            values.push(value);
        });
        
        if (fields.length === 0) return null;
        
        const query = `
            UPDATE tasks 
            SET ${fields.join(', ')}
            WHERE id = $${values.length + 1} AND user_id = $${values.length + 2}
            RETURNING *
        `;
        
        const result = await sql(query, [...values, taskId, userId]);
        return result[0] || null;
    },

    /**
     * Delete a task
     */
    async delete(taskId, userId) {
        const result = await sql`
            DELETE FROM tasks 
            WHERE id = ${taskId} AND user_id = ${userId}
            RETURNING id
        `;
        return result.length > 0;
    },

    /**
     * Mark task as completed
     */
    async complete(taskId, userId) {
        const result = await sql`
            UPDATE tasks 
            SET completed = true, completed_at = NOW()
            WHERE id = ${taskId} AND user_id = ${userId}
            RETURNING *
        `;
        return result[0] || null;
    },
};

// ============================================================================
// LIST QUERIES
// ============================================================================

export const listQueries = {
    /**
     * Get all lists for a user
     */
    async getAll(userId) {
        return await sql`
            SELECT * FROM lists 
            WHERE user_id = ${userId}
            ORDER BY position ASC, created_at ASC
        `;
    },

    /**
     * Create a new list
     */
    async create(userId, listData) {
        const { name, icon, color } = listData;
        const result = await sql`
            INSERT INTO lists (user_id, name, icon, color)
            VALUES (${userId}, ${name}, ${icon || '📋'}, ${color || '#3b82f6'})
            RETURNING *
        `;
        return result[0];
    },

    /**
     * Update a list
     */
    async update(listId, userId, updates) {
        const { name, icon, color, position } = updates;
        const result = await sql`
            UPDATE lists 
            SET name = COALESCE(${name}, name),
                icon = COALESCE(${icon}, icon),
                color = COALESCE(${color}, color),
                position = COALESCE(${position}, position)
            WHERE id = ${listId} AND user_id = ${userId}
            RETURNING *
        `;
        return result[0] || null;
    },

    /**
     * Delete a list
     */
    async delete(listId, userId) {
        const result = await sql`
            DELETE FROM lists 
            WHERE id = ${listId} AND user_id = ${userId}
            RETURNING id
        `;
        return result.length > 0;
    },
};

// ============================================================================
// CALENDAR QUERIES
// ============================================================================

export const calendarQueries = {
    /**
     * Get calendar events for a date range
     */
    async getEvents(userId, startDate, endDate) {
        return await sql`
            SELECT * FROM calendar_events 
            WHERE user_id = ${userId}
            AND start_time >= ${startDate}
            AND start_time <= ${endDate}
            ORDER BY start_time ASC
        `;
    },

    /**
     * Create a calendar event
     */
    async create(userId, eventData) {
        const { title, description, start_time, end_time, location, attendees } = eventData;
        const result = await sql`
            INSERT INTO calendar_events 
            (user_id, title, description, start_time, end_time, location, attendees)
            VALUES (${userId}, ${title}, ${description || null}, ${start_time}, 
                    ${end_time}, ${location || null}, ${JSON.stringify(attendees || [])})
            RETURNING *
        `;
        return result[0];
    },

    /**
     * Update a calendar event
     */
    async update(eventId, userId, updates) {
        const { title, description, start_time, end_time, location, attendees } = updates;
        const result = await sql`
            UPDATE calendar_events 
            SET title = COALESCE(${title}, title),
                description = COALESCE(${description}, description),
                start_time = COALESCE(${start_time}, start_time),
                end_time = COALESCE(${end_time}, end_time),
                location = COALESCE(${location}, location),
                attendees = COALESCE(${attendees ? JSON.stringify(attendees) : null}, attendees)
            WHERE id = ${eventId} AND user_id = ${userId}
            RETURNING *
        `;
        return result[0] || null;
    },

    /**
     * Delete a calendar event
     */
    async delete(eventId, userId) {
        const result = await sql`
            DELETE FROM calendar_events 
            WHERE id = ${eventId} AND user_id = ${userId}
            RETURNING id
        `;
        return result.length > 0;
    },
};

// ============================================================================
// REMINDER QUERIES
// ============================================================================

export const reminderQueries = {
    /**
     * Get all reminders for a user
     */
    async getAll(userId) {
        return await sql`
            SELECT * FROM reminders 
            WHERE user_id = ${userId}
            ORDER BY remind_at ASC
        `;
    },

    /**
     * Create a reminder
     */
    async create(userId, reminderData) {
        const { title, description, remind_at } = reminderData;
        const result = await sql`
            INSERT INTO reminders (user_id, title, description, remind_at)
            VALUES (${userId}, ${title}, ${description || null}, ${remind_at})
            RETURNING *
        `;
        return result[0];
    },

    /**
     * Update a reminder
     */
    async update(reminderId, userId, updates) {
        const { title, description, remind_at, completed } = updates;
        const result = await sql`
            UPDATE reminders 
            SET title = COALESCE(${title}, title),
                description = COALESCE(${description}, description),
                remind_at = COALESCE(${remind_at}, remind_at),
                completed = COALESCE(${completed}, completed)
            WHERE id = ${reminderId} AND user_id = ${userId}
            RETURNING *
        `;
        return result[0] || null;
    },

    /**
     * Delete a reminder
     */
    async delete(reminderId, userId) {
        const result = await sql`
            DELETE FROM reminders 
            WHERE id = ${reminderId} AND user_id = ${userId}
            RETURNING id
        `;
        return result.length > 0;
    },

    /**
     * Mark reminder as completed
     */
    async complete(reminderId, userId) {
        const result = await sql`
            UPDATE reminders 
            SET completed = true
            WHERE id = ${reminderId} AND user_id = ${userId}
            RETURNING *
        `;
        return result[0] || null;
    },
};

// ============================================================================
// CONVERSATION QUERIES
// ============================================================================

export const conversationQueries = {
    /**
     * Get or create conversation for user
     */
    async getOrCreate(userId) {
        let result = await sql`
            SELECT * FROM conversations 
            WHERE user_id = ${userId}
            ORDER BY updated_at DESC
            LIMIT 1
        `;
        
        if (result.length === 0) {
            result = await sql`
                INSERT INTO conversations (user_id, title, messages)
                VALUES (${userId}, 'New Conversation', '[]'::jsonb)
                RETURNING *
            `;
        }
        
        return result[0];
    },

    /**
     * Add message to conversation
     */
    async addMessage(conversationId, message) {
        const result = await sql`
            UPDATE conversations 
            SET messages = messages || ${JSON.stringify([message])}::jsonb,
                updated_at = NOW()
            WHERE id = ${conversationId}
            RETURNING *
        `;
        return result[0];
    },

    /**
     * Clear conversation history
     */
    async clear(userId) {
        const result = await sql`
            UPDATE conversations 
            SET messages = '[]'::jsonb
            WHERE user_id = ${userId}
            RETURNING *
        `;
        return result[0] || null;
    },
};

// ============================================================================
// AGENT ACTION LOGGING
// ============================================================================

export const agentQueries = {
    /**
     * Log an agent action
     */
    async logAction(userId, agentType, actionType, inputData, outputData, success, errorMessage = null, executionTimeMs = 0) {
        const result = await sql`
            INSERT INTO agent_actions 
            (user_id, agent_type, action_type, input_data, output_data, success, error_message, execution_time_ms)
            VALUES (${userId}, ${agentType}, ${actionType}, ${JSON.stringify(inputData)}, 
                    ${JSON.stringify(outputData)}, ${success}, ${errorMessage}, ${executionTimeMs})
            RETURNING *
        `;
        return result[0];
    },

    /**
     * Get agent action history
     */
    async getHistory(userId, limit = 50) {
        return await sql`
            SELECT * FROM agent_actions 
            WHERE user_id = ${userId}
            ORDER BY created_at DESC
            LIMIT ${limit}
        `;
    },
};

export default {
    query,
    queryOne,
    testConnection,
    initializeSchema,
    userQueries,
    sessionQueries,
    taskQueries,
    listQueries,
    calendarQueries,
    reminderQueries,
    conversationQueries,
    agentQueries,
};
