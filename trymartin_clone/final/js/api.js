/**
 * API Client
 * Handles all communication with the backend API
 * Includes fallback simulation for prototype testing without backend
 */

const API_BASE_URL = '/api';

export class APIClient {
    constructor() {
        this.authManager = null;
        this.simulationMode = false;
    }

    /**
     * Set auth manager for token access
     */
    setAuthManager(authManager) {
        this.authManager = authManager;
    }

    /**
     * Get authorization headers
     */
    getHeaders() {
        const headers = {
            'Content-Type': 'application/json',
        };

        const token = localStorage.getItem('martin_auth_token');
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        return headers;
    }

    /**
     * Make API request with error handling
     */
    async request(endpoint, options = {}) {
        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                ...options,
                headers: {
                    ...this.getHeaders(),
                    ...options.headers,
                },
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || 'API request failed');
            }

            return await response.json();
        } catch (error) {
            console.error(`API Error (${endpoint}):`, error);
            
            // Enable simulation mode if backend is not available
            if (error.message.includes('fetch') || error.message.includes('Failed to fetch')) {
                console.warn('Backend not available, using simulation mode');
                this.simulationMode = true;
                return this.simulateRequest(endpoint, options);
            }
            
            throw error;
        }
    }

    /**
     * Simulate API requests for prototype testing
     */
    simulateRequest(endpoint, options) {
        console.log('Simulating request:', endpoint, options.method || 'GET');
        
        // Parse endpoint and method
        const method = options.method || 'GET';
        const body = options.body ? JSON.parse(options.body) : null;
        
        // Route to appropriate simulation
        if (endpoint === '/auth/me') {
            return this.simulateGetCurrentUser();
        } else if (endpoint.startsWith('/tasks')) {
            return this.simulateTasksAPI(endpoint, method, body);
        } else if (endpoint.startsWith('/calendar')) {
            return this.simulateCalendarAPI(endpoint, method, body);
        } else if (endpoint.startsWith('/reminders')) {
            return this.simulateRemindersAPI(endpoint, method, body);
        } else if (endpoint.startsWith('/chat')) {
            return this.simulateChatAPI(endpoint, method, body);
        } else if (endpoint.startsWith('/settings')) {
            return this.simulateSettingsAPI(endpoint, method, body);
        } else if (endpoint.startsWith('/lists')) {
            return this.simulateListsAPI(endpoint, method, body);
        } else if (endpoint.startsWith('/shortcuts')) {
            return this.simulateShortcutsAPI(endpoint, method, body);
        } else if (endpoint.startsWith('/emails')) {
            return this.simulateEmailsAPI(endpoint, method, body);
        } else if (endpoint.startsWith('/briefings')) {
            return this.simulateBriefingsAPI(endpoint, method, body);
        }
        
        return { success: true, data: {} };
    }

    // ========================================================================
    // User API
    // ========================================================================

    async getCurrentUser() {
        return this.request('/auth/me');
    }

    simulateGetCurrentUser() {
        const email = localStorage.getItem('martin_user_email') || 'user@example.com';
        return {
            user: {
                id: 'user_123',
                email: email,
                phone: '+1234567890',
                created_at: '2025-10-01T00:00:00Z',
                settings: {
                    theme: 'dark',
                    ai_provider: 'gemini',
                    notifications_enabled: true,
                },
            },
        };
    }

    // ========================================================================
    // Tasks API
    // ========================================================================

    async getTasks(listId = null) {
        const endpoint = listId ? `/tasks?list_id=${listId}` : '/tasks';
        return this.request(endpoint);
    }

    async createTask(taskData) {
        return this.request('/tasks', {
            method: 'POST',
            body: JSON.stringify(taskData),
        });
    }

    async updateTask(taskId, updates) {
        return this.request(`/tasks/${taskId}`, {
            method: 'PUT',
            body: JSON.stringify(updates),
        });
    }

    async deleteTask(taskId) {
        return this.request(`/tasks/${taskId}`, {
            method: 'DELETE',
        });
    }

    async completeTask(taskId) {
        return this.request(`/tasks/${taskId}/complete`, {
            method: 'PATCH',
        });
    }

    simulateTasksAPI(endpoint, method, body) {
        const tasks = JSON.parse(localStorage.getItem('martin_tasks') || '[]');
        
        if (method === 'GET') {
            return { tasks };
        } else if (method === 'POST') {
            const newTask = {
                id: 'task_' + Date.now(),
                ...body,
                completed: false,
                created_at: new Date().toISOString(),
            };
            tasks.push(newTask);
            localStorage.setItem('martin_tasks', JSON.stringify(tasks));
            return { task: newTask };
        } else if (method === 'PUT') {
            const taskId = endpoint.split('/')[2];
            const index = tasks.findIndex(t => t.id === taskId);
            if (index !== -1) {
                tasks[index] = { ...tasks[index], ...body };
                localStorage.setItem('martin_tasks', JSON.stringify(tasks));
                return { task: tasks[index] };
            }
        } else if (method === 'DELETE') {
            const taskId = endpoint.split('/')[2];
            const filtered = tasks.filter(t => t.id !== taskId);
            localStorage.setItem('martin_tasks', JSON.stringify(filtered));
            return { success: true };
        } else if (method === 'PATCH' && endpoint.includes('/complete')) {
            const taskId = endpoint.split('/')[2];
            const index = tasks.findIndex(t => t.id === taskId);
            if (index !== -1) {
                tasks[index].completed = !tasks[index].completed;
                tasks[index].completed_at = tasks[index].completed ? new Date().toISOString() : null;
                localStorage.setItem('martin_tasks', JSON.stringify(tasks));
                return { task: tasks[index] };
            }
        }
        
        return { success: true };
    }

    // ========================================================================
    // Lists API
    // ========================================================================

    async getLists() {
        return this.request('/lists');
    }

    async createList(listData) {
        return this.request('/lists', {
            method: 'POST',
            body: JSON.stringify(listData),
        });
    }

    async updateList(listId, updates) {
        return this.request(`/lists/${listId}`, {
            method: 'PUT',
            body: JSON.stringify(updates),
        });
    }

    async deleteList(listId) {
        return this.request(`/lists/${listId}`, {
            method: 'DELETE',
        });
    }

    simulateListsAPI(endpoint, method, body) {
        let lists = JSON.parse(localStorage.getItem('martin_lists') || '[]');
        
        // Initialize default lists if empty
        if (lists.length === 0) {
            lists = [
                { id: 'list_1', name: 'Personal', icon: '📝', color: '#FF6B35', position: 0 },
                { id: 'list_2', name: 'Work', icon: '💼', color: '#3B82F6', position: 1 },
                { id: 'list_3', name: 'Shopping', icon: '🛒', color: '#10B981', position: 2 },
            ];
            localStorage.setItem('martin_lists', JSON.stringify(lists));
        }
        
        if (method === 'GET') {
            return { lists };
        } else if (method === 'POST') {
            const newList = {
                id: 'list_' + Date.now(),
                ...body,
                position: lists.length,
                created_at: new Date().toISOString(),
            };
            lists.push(newList);
            localStorage.setItem('martin_lists', JSON.stringify(lists));
            return { list: newList };
        } else if (method === 'PUT') {
            const listId = endpoint.split('/')[2];
            const index = lists.findIndex(l => l.id === listId);
            if (index !== -1) {
                lists[index] = { ...lists[index], ...body };
                localStorage.setItem('martin_lists', JSON.stringify(lists));
                return { list: lists[index] };
            }
        } else if (method === 'DELETE') {
            const listId = endpoint.split('/')[2];
            lists = lists.filter(l => l.id !== listId);
            localStorage.setItem('martin_lists', JSON.stringify(lists));
            return { success: true };
        }
        
        return { lists };
    }

    // ========================================================================
    // Calendar API
    // ========================================================================

    async getCalendarEvents(startDate, endDate) {
        return this.request(`/calendar/events?start=${startDate}&end=${endDate}`);
    }

    async createCalendarEvent(eventData) {
        return this.request('/calendar/events', {
            method: 'POST',
            body: JSON.stringify(eventData),
        });
    }

    async updateCalendarEvent(eventId, updates) {
        return this.request(`/calendar/events/${eventId}`, {
            method: 'PUT',
            body: JSON.stringify(updates),
        });
    }

    async deleteCalendarEvent(eventId) {
        return this.request(`/calendar/events/${eventId}`, {
            method: 'DELETE',
        });
    }

    simulateCalendarAPI(endpoint, method, body) {
        const events = JSON.parse(localStorage.getItem('martin_events') || '[]');
        
        if (method === 'GET') {
            return { events };
        } else if (method === 'POST') {
            const newEvent = {
                id: 'event_' + Date.now(),
                ...body,
                created_at: new Date().toISOString(),
            };
            events.push(newEvent);
            localStorage.setItem('martin_events', JSON.stringify(events));
            return { event: newEvent };
        } else if (method === 'PUT') {
            const eventId = endpoint.split('/')[3];
            const index = events.findIndex(e => e.id === eventId);
            if (index !== -1) {
                events[index] = { ...events[index], ...body };
                localStorage.setItem('martin_events', JSON.stringify(events));
                return { event: events[index] };
            }
        } else if (method === 'DELETE') {
            const eventId = endpoint.split('/')[3];
            const filtered = events.filter(e => e.id !== eventId);
            localStorage.setItem('martin_events', JSON.stringify(filtered));
            return { success: true };
        }
        
        return { events };
    }

    // ========================================================================
    // Reminders API
    // ========================================================================

    async getReminders() {
        return this.request('/reminders');
    }

    async createReminder(reminderData) {
        return this.request('/reminders', {
            method: 'POST',
            body: JSON.stringify(reminderData),
        });
    }

    async updateReminder(reminderId, updates) {
        return this.request(`/reminders/${reminderId}`, {
            method: 'PUT',
            body: JSON.stringify(updates),
        });
    }

    async deleteReminder(reminderId) {
        return this.request(`/reminders/${reminderId}`, {
            method: 'DELETE',
        });
    }

    async completeReminder(reminderId) {
        return this.request(`/reminders/${reminderId}/complete`, {
            method: 'PATCH',
        });
    }

    simulateRemindersAPI(endpoint, method, body) {
        const reminders = JSON.parse(localStorage.getItem('martin_reminders') || '[]');
        
        if (method === 'GET') {
            return { reminders };
        } else if (method === 'POST') {
            const newReminder = {
                id: 'reminder_' + Date.now(),
                ...body,
                completed: false,
                created_at: new Date().toISOString(),
            };
            reminders.push(newReminder);
            localStorage.setItem('martin_reminders', JSON.stringify(reminders));
            return { reminder: newReminder };
        } else if (method === 'PUT') {
            const reminderId = endpoint.split('/')[2];
            const index = reminders.findIndex(r => r.id === reminderId);
            if (index !== -1) {
                reminders[index] = { ...reminders[index], ...body };
                localStorage.setItem('martin_reminders', JSON.stringify(reminders));
                return { reminder: reminders[index] };
            }
        } else if (method === 'DELETE') {
            const reminderId = endpoint.split('/')[2];
            const filtered = reminders.filter(r => r.id !== reminderId);
            localStorage.setItem('martin_reminders', JSON.stringify(filtered));
            return { success: true };
        } else if (method === 'PATCH' && endpoint.includes('/complete')) {
            const reminderId = endpoint.split('/')[2];
            const index = reminders.findIndex(r => r.id === reminderId);
            if (index !== -1) {
                reminders[index].completed = !reminders[index].completed;
                localStorage.setItem('martin_reminders', JSON.stringify(reminders));
                return { reminder: reminders[index] };
            }
        }
        
        return { reminders };
    }

    // ========================================================================
    // Chat API
    // ========================================================================

    async sendMessage(message) {
        return this.request('/chat/message', {
            method: 'POST',
            body: JSON.stringify({ message }),
        });
    }

    async getChatHistory() {
        return this.request('/chat/history');
    }

    async clearChatHistory() {
        return this.request('/chat/history', {
            method: 'DELETE',
        });
    }

    simulateChatAPI(endpoint, method, body) {
        const messages = JSON.parse(localStorage.getItem('martin_chat') || '[]');
        
        if (method === 'GET' && endpoint.includes('/history')) {
            return { messages };
        } else if (method === 'POST' && endpoint.includes('/message')) {
            const userMessage = {
                id: 'msg_' + Date.now(),
                sender: 'user',
                message: body.message,
                created_at: new Date().toISOString(),
            };
            messages.push(userMessage);
            
            // Simulate AI response
            const aiResponse = {
                id: 'msg_' + (Date.now() + 1),
                sender: 'martin',
                message: this.generateAIResponse(body.message),
                created_at: new Date().toISOString(),
            };
            messages.push(aiResponse);
            
            localStorage.setItem('martin_chat', JSON.stringify(messages));
            return { message: aiResponse };
        } else if (method === 'DELETE' && endpoint.includes('/history')) {
            localStorage.setItem('martin_chat', '[]');
            return { success: true };
        }
        
        return { messages };
    }

    generateAIResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();
        
        if (lowerMessage.includes('task') || lowerMessage.includes('todo')) {
            return "I can help you manage your tasks. You can ask me to add, complete, or list your tasks.";
        } else if (lowerMessage.includes('calendar') || lowerMessage.includes('event') || lowerMessage.includes('meeting')) {
            return "I can help you with your calendar. You can ask me to schedule events, check your schedule, or find available time slots.";
        } else if (lowerMessage.includes('reminder')) {
            return "I can set reminders for you. Just tell me what you want to be reminded about and when.";
        } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
            return "Hello! I'm Martin, your AI assistant. How can I help you today?";
        } else {
            return "I understand. I'm here to help you manage your tasks, calendar, reminders, and more. What would you like to do?";
        }
    }

    // ========================================================================
    // Settings API
    // ========================================================================

    async getSettings() {
        return this.request('/settings');
    }

    async updateSettings(settings) {
        return this.request('/settings', {
            method: 'PUT',
            body: JSON.stringify(settings),
        });
    }

    simulateSettingsAPI(endpoint, method, body) {
        let settings = JSON.parse(localStorage.getItem('martin_settings') || '{}');
        
        // Initialize default settings
        if (Object.keys(settings).length === 0) {
            settings = {
                theme: 'dark',
                ai_provider: 'gemini',
                ai_model: 'auto',
                response_style: 'conversational',
                notifications_enabled: true,
                calendar_view: 'week',
                task_sorting: 'priority',
            };
        }
        
        if (method === 'GET') {
            return { settings };
        } else if (method === 'PUT') {
            settings = { ...settings, ...body };
            localStorage.setItem('martin_settings', JSON.stringify(settings));
            return { settings };
        }
        
        return { settings };
    }

    // ========================================================================
    // Shortcuts API
    // ========================================================================

    async getShortcuts() {
        return this.request('/shortcuts');
    }

    async createShortcut(shortcutData) {
        return this.request('/shortcuts', {
            method: 'POST',
            body: JSON.stringify(shortcutData),
        });
    }

    simulateShortcutsAPI(endpoint, method, body) {
        console.log('Simulating shortcuts API:', endpoint, method);
        let shortcuts = JSON.parse(localStorage.getItem('martin_shortcuts') || '[]');
        
        if (shortcuts.length === 0) {
            shortcuts = [
                { id: 'shortcut_1', name: 'Daily Standup', action_type: 'create_event', integrations: ['google_calendar'] },
                { id: 'shortcut_2', name: 'Weekly Review', action_type: 'create_task', integrations: [] },
            ];
            localStorage.setItem('martin_shortcuts', JSON.stringify(shortcuts));
        }
        
        if (method === 'GET') {
            return { shortcuts };
        } else if (method === 'POST') {
            const newShortcut = {
                id: 'shortcut_' + Date.now(),
                ...body,
                created_at: new Date().toISOString(),
            };
            shortcuts.push(newShortcut);
            localStorage.setItem('martin_shortcuts', JSON.stringify(shortcuts));
            return { shortcut: newShortcut };
        }
        
        return { shortcuts };
    }

    // ========================================================================
    // Emails API
    // ========================================================================

    async getEmails() {
        return this.request('/emails');
    }

    simulateEmailsAPI(endpoint, method, body) {
        console.log('Simulating emails API:', endpoint, method, body);
        let emails = JSON.parse(localStorage.getItem('martin_emails') || '[]');
        
        if (emails.length === 0) {
            emails = [
                {
                    id: 'email_1',
                    from_address: 'john@example.com',
                    subject: 'Project Update',
                    body_preview: 'Here is the latest update on the project...',
                    received_at: new Date(Date.now() - 3600000).toISOString(),
                    is_read: false,
                    is_important: true,
                },
                {
                    id: 'email_2',
                    from_address: 'sarah@example.com',
                    subject: 'Meeting Tomorrow',
                    body_preview: 'Just confirming our meeting tomorrow at 2pm...',
                    received_at: new Date(Date.now() - 7200000).toISOString(),
                    is_read: true,
                    is_important: false,
                },
            ];
            localStorage.setItem('martin_emails', JSON.stringify(emails));
        }
        
        return { emails };
    }

    // ========================================================================
    // Briefings API
    // ========================================================================

    async getBriefing(date) {
        return this.request(`/briefings?date=${date}`);
    }

    simulateBriefingsAPI(endpoint, method, body) {
        console.log('Simulating briefings API:', endpoint, method, body);
        const today = new Date().toISOString().split('T')[0];
        return {
            briefing: {
                id: 'briefing_' + today,
                date: today,
                content: 'Good morning! You have 3 tasks due today, 2 upcoming meetings, and 1 unread important email.',
                created_at: new Date().toISOString(),
            },
        };
    }
}
