/**
 * Dashboard Manager
 * Handles all dashboard components: tasks, calendar, reminders, lists, shortcuts, etc.
 */

import { showToast, showLoading, hideLoading, formatDate, formatTime } from './utils.js';

export class DashboardManager {
    constructor(apiClient, user) {
        this.api = apiClient;
        this.user = user;
        this.tasks = [];
        this.lists = [];
        this.events = [];
        this.reminders = [];
        this.shortcuts = [];
        this.emails = [];
        this.currentWeekStart = this.getWeekStart(new Date());
        
        this.setupEventListeners();
    }

    /**
     * Set up event listeners for dashboard interactions
     */
    setupEventListeners() {
        // Add task button
        document.getElementById('add-task-btn')?.addEventListener('click', () => {
            this.showAddTaskModal();
        });

        // Add event buttons
        document.getElementById('add-event-btn')?.addEventListener('click', () => {
            this.showAddEventModal();
        });
        document.getElementById('add-event-btn-2')?.addEventListener('click', () => {
            this.showAddEventModal();
        });

        // Add reminder button
        document.getElementById('add-reminder-btn')?.addEventListener('click', () => {
            this.showAddReminderModal();
        });

        // Add list button
        document.getElementById('add-list-btn')?.addEventListener('click', () => {
            this.showAddListModal();
        });

        // Add shortcut button
        document.getElementById('add-shortcut-btn')?.addEventListener('click', () => {
            this.showAddShortcutModal();
        });

        // Calendar navigation
        document.getElementById('prev-week')?.addEventListener('click', () => {
            this.navigateWeek(-1);
        });
        document.getElementById('next-week')?.addEventListener('click', () => {
            this.navigateWeek(1);
        });

        // Task list filter
        document.getElementById('task-list-filter')?.addEventListener('change', (e) => {
            this.filterTasks(e.target.value);
        });
    }

    /**
     * Load all dashboard data
     */
    async loadDashboard() {
        try {
            showLoading();
            
            await Promise.all([
                this.loadLists(),
                this.loadTasks(),
                this.loadCalendar(),
                this.loadReminders(),
                this.loadShortcuts(),
                this.loadEmails(),
                this.loadBriefing(),
            ]);
            
            this.updateStats();
            hideLoading();
        } catch (error) {
            console.error('Error loading dashboard:', error);
            showToast('Failed to load dashboard data', 'error');
            hideLoading();
        }
    }

    /**
     * Load lists
     */
    async loadLists() {
        try {
            const response = await this.api.getLists();
            this.lists = response.lists || [];
            this.renderLists();
            this.updateTaskListFilter();
        } catch (error) {
            console.error('Error loading lists:', error);
        }
    }

    /**
     * Render lists in sidebar
     */
    renderLists() {
        const container = document.getElementById('lists-container');
        if (!container) return;

        if (this.lists.length === 0) {
            container.innerHTML = '<p class="text-sm text-gray-500">No lists yet</p>';
            return;
        }

        container.innerHTML = this.lists.map(list => `
            <div class="list-item" data-list-id="${list.id}">
                <span class="list-icon">${list.icon || '📝'}</span>
                <span class="flex-1">${list.name}</span>
                <span class="list-count">${this.getTaskCountForList(list.id)}</span>
            </div>
        `).join('');

        // Add click handlers
        container.querySelectorAll('.list-item').forEach(item => {
            item.addEventListener('click', () => {
                const listId = item.dataset.listId;
                this.filterTasks(listId);
            });
        });
    }

    /**
     * Get task count for a list
     */
    getTaskCountForList(listId) {
        return this.tasks.filter(t => t.list_id === listId && !t.completed).length;
    }

    /**
     * Update task list filter dropdown
     */
    updateTaskListFilter() {
        const filter = document.getElementById('task-list-filter');
        if (!filter) return;

        const options = [
            '<option value="all">All Lists</option>',
            ...this.lists.map(list => `<option value="${list.id}">${list.name}</option>`)
        ];

        filter.innerHTML = options.join('');
    }

    /**
     * Load tasks
     */
    async loadTasks() {
        try {
            const response = await this.api.getTasks();
            this.tasks = response.tasks || [];
            this.renderTasks();
        } catch (error) {
            console.error('Error loading tasks:', error);
        }
    }

    /**
     * Render tasks
     */
    renderTasks(filteredTasks = null) {
        const container = document.getElementById('tasks-list');
        if (!container) return;

        const tasksToRender = filteredTasks || this.tasks;

        if (tasksToRender.length === 0) {
            container.innerHTML = '<p class="text-sm text-gray-500">No tasks yet. Add your first task!</p>';
            return;
        }

        container.innerHTML = tasksToRender.map(task => `
            <div class="task-item" data-task-id="${task.id}">
                <div class="task-checkbox ${task.completed ? 'completed' : ''}" data-task-id="${task.id}"></div>
                <div class="task-title ${task.completed ? 'completed' : ''}">${task.title}</div>
                <button class="text-gray-500 hover:text-red-500 ml-2" data-delete-task="${task.id}">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                    </svg>
                </button>
            </div>
        `).join('');

        // Add event listeners
        container.querySelectorAll('.task-checkbox').forEach(checkbox => {
            checkbox.addEventListener('click', async () => {
                const taskId = checkbox.dataset.taskId;
                await this.toggleTaskComplete(taskId);
            });
        });

        container.querySelectorAll('[data-delete-task]').forEach(btn => {
            btn.addEventListener('click', async () => {
                const taskId = btn.dataset.deleteTask;
                await this.deleteTask(taskId);
            });
        });
    }

    /**
     * Filter tasks by list
     */
    filterTasks(listId) {
        if (listId === 'all') {
            this.renderTasks();
        } else {
            const filtered = this.tasks.filter(t => t.list_id === listId);
            this.renderTasks(filtered);
        }
    }

    /**
     * Toggle task completion
     */
    async toggleTaskComplete(taskId) {
        try {
            await this.api.completeTask(taskId);
            const task = this.tasks.find(t => t.id === taskId);
            if (task) {
                task.completed = !task.completed;
                this.renderTasks();
                this.updateStats();
            }
        } catch (error) {
            console.error('Error toggling task:', error);
            showToast('Failed to update task', 'error');
        }
    }

    /**
     * Delete task
     */
    async deleteTask(taskId) {
        if (!confirm('Are you sure you want to delete this task?')) return;

        try {
            await this.api.deleteTask(taskId);
            this.tasks = this.tasks.filter(t => t.id !== taskId);
            this.renderTasks();
            this.updateStats();
            showToast('Task deleted', 'success');
        } catch (error) {
            console.error('Error deleting task:', error);
            showToast('Failed to delete task', 'error');
        }
    }

    /**
     * Show add task modal
     */
    showAddTaskModal() {
        const modal = this.createModal('Add Task', `
            <form id="add-task-form">
                <div class="mb-4">
                    <label class="block text-sm font-medium mb-2">Task Title</label>
                    <input type="text" id="task-title" required class="w-full px-4 py-2 bg-dark-200 border border-gray-700 rounded-lg focus:outline-none focus:border-primary">
                </div>
                <div class="mb-4">
                    <label class="block text-sm font-medium mb-2">List</label>
                    <select id="task-list" class="w-full px-4 py-2 bg-dark-200 border border-gray-700 rounded-lg focus:outline-none focus:border-primary">
                        ${this.lists.map(list => `<option value="${list.id}">${list.name}</option>`).join('')}
                    </select>
                </div>
                <div class="mb-4">
                    <label class="block text-sm font-medium mb-2">Description (Optional)</label>
                    <textarea id="task-description" rows="3" class="w-full px-4 py-2 bg-dark-200 border border-gray-700 rounded-lg focus:outline-none focus:border-primary"></textarea>
                </div>
                <div class="flex justify-end space-x-2">
                    <button type="button" class="px-4 py-2 bg-dark-200 rounded-lg hover:bg-dark-300" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
                    <button type="submit" class="px-4 py-2 bg-primary rounded-lg hover:bg-orange-600">Add Task</button>
                </div>
            </form>
        `);

        document.getElementById('add-task-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.handleAddTask(e.target);
            modal.remove();
        });
    }

    /**
     * Handle add task form submission
     */
    async handleAddTask(form) {
        const title = form.querySelector('#task-title').value;
        const listId = form.querySelector('#task-list').value;
        const description = form.querySelector('#task-description').value;

        try {
            showLoading();
            const response = await this.api.createTask({
                title,
                list_id: listId,
                description,
            });

            if (response.task) {
                this.tasks.push(response.task);
                this.renderTasks();
                this.updateStats();
                showToast('Task added successfully', 'success');
            }
        } catch (error) {
            console.error('Error adding task:', error);
            showToast('Failed to add task', 'error');
        } finally {
            hideLoading();
        }
    }

    /**
     * Load calendar events
     */
    async loadCalendar() {
        try {
            const startDate = this.currentWeekStart.toISOString();
            const endDate = new Date(this.currentWeekStart.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString();
            
            const response = await this.api.getCalendarEvents(startDate, endDate);
            this.events = response.events || [];
            this.renderCalendar();
        } catch (error) {
            console.error('Error loading calendar:', error);
        }
    }

    /**
     * Render calendar
     */
    renderCalendar() {
        const container = document.getElementById('calendar-grid');
        if (!container) return;

        const weekDays = this.getWeekDays(this.currentWeekStart);
        
        container.innerHTML = weekDays.map(day => {
            const dayEvents = this.events.filter(e => {
                const eventDate = new Date(e.start_time);
                return eventDate.toDateString() === day.toDateString();
            });

            return `
                <div class="calendar-day ${this.isToday(day) ? 'today' : ''}">
                    <div class="calendar-day-header">${day.toLocaleDateString('en-US', { weekday: 'short' })}</div>
                    <div class="calendar-day-date">${day.getDate()}</div>
                    <div class="space-y-1 mt-2">
                        ${dayEvents.map(event => `
                            <div class="calendar-event">
                                <div class="font-semibold">${event.title}</div>
                                <div class="text-xs text-gray-400">${formatTime(event.start_time)}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }).join('');

        // Update week label
        const weekLabel = document.getElementById('current-week');
        if (weekLabel) {
            weekLabel.textContent = `Week of ${this.currentWeekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
        }
    }

    /**
     * Navigate calendar week
     */
    navigateWeek(direction) {
        this.currentWeekStart = new Date(this.currentWeekStart.getTime() + direction * 7 * 24 * 60 * 60 * 1000);
        this.loadCalendar();
    }

    /**
     * Get week start date (Sunday)
     */
    getWeekStart(date) {
        const d = new Date(date);
        const day = d.getDay();
        const diff = d.getDate() - day;
        return new Date(d.setDate(diff));
    }

    /**
     * Get array of dates for the week
     */
    getWeekDays(startDate) {
        const days = [];
        for (let i = 0; i < 7; i++) {
            const day = new Date(startDate);
            day.setDate(startDate.getDate() + i);
            days.push(day);
        }
        return days;
    }

    /**
     * Check if date is today
     */
    isToday(date) {
        const today = new Date();
        return date.toDateString() === today.toDateString();
    }

    /**
     * Show add event modal
     */
    showAddEventModal() {
        const modal = this.createModal('Add Event', `
            <form id="add-event-form">
                <div class="mb-4">
                    <label class="block text-sm font-medium mb-2">Event Title</label>
                    <input type="text" id="event-title" required class="w-full px-4 py-2 bg-dark-200 border border-gray-700 rounded-lg focus:outline-none focus:border-primary">
                </div>
                <div class="mb-4">
                    <label class="block text-sm font-medium mb-2">Start Time</label>
                    <input type="datetime-local" id="event-start" required class="w-full px-4 py-2 bg-dark-200 border border-gray-700 rounded-lg focus:outline-none focus:border-primary">
                </div>
                <div class="mb-4">
                    <label class="block text-sm font-medium mb-2">End Time</label>
                    <input type="datetime-local" id="event-end" required class="w-full px-4 py-2 bg-dark-200 border border-gray-700 rounded-lg focus:outline-none focus:border-primary">
                </div>
                <div class="mb-4">
                    <label class="block text-sm font-medium mb-2">Location (Optional)</label>
                    <input type="text" id="event-location" class="w-full px-4 py-2 bg-dark-200 border border-gray-700 rounded-lg focus:outline-none focus:border-primary">
                </div>
                <div class="flex justify-end space-x-2">
                    <button type="button" class="px-4 py-2 bg-dark-200 rounded-lg hover:bg-dark-300" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
                    <button type="submit" class="px-4 py-2 bg-primary rounded-lg hover:bg-orange-600">Add Event</button>
                </div>
            </form>
        `);

        document.getElementById('add-event-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.handleAddEvent(e.target);
            modal.remove();
        });
    }

    /**
     * Handle add event form submission
     */
    async handleAddEvent(form) {
        const title = form.querySelector('#event-title').value;
        const startTime = form.querySelector('#event-start').value;
        const endTime = form.querySelector('#event-end').value;
        const location = form.querySelector('#event-location').value;

        try {
            showLoading();
            const response = await this.api.createCalendarEvent({
                title,
                start_time: new Date(startTime).toISOString(),
                end_time: new Date(endTime).toISOString(),
                location,
            });

            if (response.event) {
                this.events.push(response.event);
                this.renderCalendar();
                this.updateStats();
                showToast('Event added successfully', 'success');
            }
        } catch (error) {
            console.error('Error adding event:', error);
            showToast('Failed to add event', 'error');
        } finally {
            hideLoading();
        }
    }

    /**
     * Load reminders
     */
    async loadReminders() {
        try {
            const response = await this.api.getReminders();
            this.reminders = response.reminders || [];
            this.renderReminders();
        } catch (error) {
            console.error('Error loading reminders:', error);
        }
    }

    /**
     * Render reminders
     */
    renderReminders() {
        const container = document.getElementById('reminders-list');
        if (!container) return;

        const upcomingReminders = this.reminders
            .filter(r => !r.completed)
            .sort((a, b) => new Date(a.remind_at) - new Date(b.remind_at))
            .slice(0, 5);

        if (upcomingReminders.length === 0) {
            container.innerHTML = '<p class="text-sm text-gray-500">No upcoming reminders</p>';
            return;
        }

        container.innerHTML = upcomingReminders.map(reminder => `
            <div class="reminder-item">
                <div class="reminder-checkbox ${reminder.completed ? 'completed' : ''}" data-reminder-id="${reminder.id}"></div>
                <div class="reminder-content">
                    <div class="reminder-title">${reminder.title}</div>
                    <div class="reminder-time">${formatDate(reminder.remind_at)}</div>
                </div>
            </div>
        `).join('');

        // Add event listeners
        container.querySelectorAll('.reminder-checkbox').forEach(checkbox => {
            checkbox.addEventListener('click', async () => {
                const reminderId = checkbox.dataset.reminderId;
                await this.toggleReminderComplete(reminderId);
            });
        });
    }

    /**
     * Toggle reminder completion
     */
    async toggleReminderComplete(reminderId) {
        try {
            await this.api.completeReminder(reminderId);
            const reminder = this.reminders.find(r => r.id === reminderId);
            if (reminder) {
                reminder.completed = !reminder.completed;
                this.renderReminders();
                this.updateStats();
            }
        } catch (error) {
            console.error('Error toggling reminder:', error);
            showToast('Failed to update reminder', 'error');
        }
    }

    /**
     * Show add reminder modal
     */
    showAddReminderModal() {
        const modal = this.createModal('Add Reminder', `
            <form id="add-reminder-form">
                <div class="mb-4">
                    <label class="block text-sm font-medium mb-2">Reminder Title</label>
                    <input type="text" id="reminder-title" required class="w-full px-4 py-2 bg-dark-200 border border-gray-700 rounded-lg focus:outline-none focus:border-primary">
                </div>
                <div class="mb-4">
                    <label class="block text-sm font-medium mb-2">Remind At</label>
                    <input type="datetime-local" id="reminder-time" required class="w-full px-4 py-2 bg-dark-200 border border-gray-700 rounded-lg focus:outline-none focus:border-primary">
                </div>
                <div class="flex justify-end space-x-2">
                    <button type="button" class="px-4 py-2 bg-dark-200 rounded-lg hover:bg-dark-300" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
                    <button type="submit" class="px-4 py-2 bg-primary rounded-lg hover:bg-orange-600">Add Reminder</button>
                </div>
            </form>
        `);

        document.getElementById('add-reminder-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.handleAddReminder(e.target);
            modal.remove();
        });
    }

    /**
     * Handle add reminder form submission
     */
    async handleAddReminder(form) {
        const title = form.querySelector('#reminder-title').value;
        const remindAt = form.querySelector('#reminder-time').value;

        try {
            showLoading();
            const response = await this.api.createReminder({
                title,
                remind_at: new Date(remindAt).toISOString(),
            });

            if (response.reminder) {
                this.reminders.push(response.reminder);
                this.renderReminders();
                this.updateStats();
                showToast('Reminder added successfully', 'success');
            }
        } catch (error) {
            console.error('Error adding reminder:', error);
            showToast('Failed to add reminder', 'error');
        } finally {
            hideLoading();
        }
    }

    /**
     * Show add list modal
     */
    showAddListModal() {
        const modal = this.createModal('Add List', `
            <form id="add-list-form">
                <div class="mb-4">
                    <label class="block text-sm font-medium mb-2">List Name</label>
                    <input type="text" id="list-name" required class="w-full px-4 py-2 bg-dark-200 border border-gray-700 rounded-lg focus:outline-none focus:border-primary">
                </div>
                <div class="mb-4">
                    <label class="block text-sm font-medium mb-2">Icon (Emoji)</label>
                    <input type="text" id="list-icon" value="📝" maxlength="2" class="w-full px-4 py-2 bg-dark-200 border border-gray-700 rounded-lg focus:outline-none focus:border-primary">
                </div>
                <div class="flex justify-end space-x-2">
                    <button type="button" class="px-4 py-2 bg-dark-200 rounded-lg hover:bg-dark-300" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
                    <button type="submit" class="px-4 py-2 bg-primary rounded-lg hover:bg-orange-600">Add List</button>
                </div>
            </form>
        `);

        document.getElementById('add-list-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.handleAddList(e.target);
            modal.remove();
        });
    }

    /**
     * Handle add list form submission
     */
    async handleAddList(form) {
        const name = form.querySelector('#list-name').value;
        const icon = form.querySelector('#list-icon').value;

        try {
            showLoading();
            const response = await this.api.createList({ name, icon });

            if (response.list) {
                this.lists.push(response.list);
                this.renderLists();
                this.updateTaskListFilter();
                showToast('List added successfully', 'success');
            }
        } catch (error) {
            console.error('Error adding list:', error);
            showToast('Failed to add list', 'error');
        } finally {
            hideLoading();
        }
    }

    /**
     * Load shortcuts
     */
    async loadShortcuts() {
        try {
            const response = await this.api.getShortcuts();
            this.shortcuts = response.shortcuts || [];
            this.renderShortcuts();
        } catch (error) {
            console.error('Error loading shortcuts:', error);
        }
    }

    /**
     * Render shortcuts
     */
    renderShortcuts() {
        const container = document.getElementById('shortcuts-container');
        if (!container) return;

        if (this.shortcuts.length === 0) {
            container.innerHTML = '<p class="text-sm text-gray-500">No shortcuts yet</p>';
            return;
        }

        container.innerHTML = this.shortcuts.map(shortcut => `
            <div class="shortcut-card">
                <div class="shortcut-icon">⚡</div>
                <div class="shortcut-name">${shortcut.name}</div>
                ${shortcut.integrations && shortcut.integrations.length > 0 ? 
                    `<div class="shortcut-integrations">${shortcut.integrations.join(', ')}</div>` : ''}
            </div>
        `).join('');
    }

    /**
     * Show add shortcut modal
     */
    showAddShortcutModal() {
        showToast('Shortcut creation coming soon', 'info');
    }

    /**
     * Load emails
     */
    async loadEmails() {
        try {
            const response = await this.api.getEmails();
            this.emails = response.emails || [];
            this.renderEmails();
        } catch (error) {
            console.error('Error loading emails:', error);
        }
    }

    /**
     * Render emails
     */
    renderEmails() {
        const container = document.getElementById('inbox-preview');
        if (!container) return;

        const recentEmails = this.emails.slice(0, 3);

        if (recentEmails.length === 0) {
            container.innerHTML = '<p class="text-sm text-gray-500">No emails</p>';
            return;
        }

        container.innerHTML = recentEmails.map(email => `
            <div class="email-preview ${!email.is_read ? 'unread' : ''}">
                <div class="email-sender">${email.from_address}</div>
                <div class="email-subject">${email.subject}</div>
                <div class="email-snippet">${email.body_preview}</div>
            </div>
        `).join('');

        // Update unread count
        const unreadCount = this.emails.filter(e => !e.is_read).length;
        const unreadElement = document.getElementById('unread-count');
        if (unreadElement) {
            unreadElement.textContent = `${unreadCount} unread`;
        }
    }

    /**
     * Load briefing
     */
    async loadBriefing() {
        try {
            const today = new Date().toISOString().split('T')[0];
            const response = await this.api.getBriefing(today);
            this.renderBriefing(response.briefing);
        } catch (error) {
            console.error('Error loading briefing:', error);
        }
    }

    /**
     * Render briefing
     */
    renderBriefing(briefing) {
        const container = document.getElementById('briefing-content');
        if (!container) return;

        if (briefing && briefing.content) {
            container.innerHTML = `<p class="text-sm">${briefing.content}</p>`;
        } else {
            container.innerHTML = '<p class="text-sm text-gray-500">No briefing available</p>';
        }
    }

    /**
     * Update dashboard stats
     */
    updateStats() {
        const tasksCount = this.tasks.filter(t => !t.completed).length;
        const eventsCount = this.events.length;
        const remindersCount = this.reminders.filter(r => !r.completed).length;

        const tasksElement = document.getElementById('tasks-count');
        const eventsElement = document.getElementById('events-count');
        const remindersElement = document.getElementById('reminders-count');

        if (tasksElement) tasksElement.textContent = tasksCount;
        if (eventsElement) eventsElement.textContent = eventsCount;
        if (remindersElement) remindersElement.textContent = remindersCount;
    }

    /**
     * Create modal helper
     */
    createModal(title, content) {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4';
        modal.innerHTML = `
            <div class="modal-content bg-dark-100 rounded-lg max-w-md w-full">
                <div class="modal-header p-6 border-b border-gray-800 flex items-center justify-between">
                    <h3 class="text-xl font-semibold">${title}</h3>
                    <button class="text-gray-400 hover:text-white" onclick="this.closest('.modal-overlay').remove()">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
                <div class="modal-body p-6">
                    ${content}
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        return modal;
    }
}
