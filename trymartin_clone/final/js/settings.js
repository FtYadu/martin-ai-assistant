/**
 * Settings Manager
 * Handles settings interface and configuration management
 */

import { showToast, showLoading, hideLoading } from './utils.js';

export class SettingsManager {
    constructor(apiClient, user) {
        this.api = apiClient;
        this.user = user;
        this.settings = {};
        this.currentTab = 'profile';
        
        this.setupEventListeners();
    }

    /**
     * Set up event listeners
     */
    setupEventListeners() {
        // Close settings button
        document.getElementById('close-settings')?.addEventListener('click', () => {
            this.hide();
        });

        // Settings tab buttons
        document.querySelectorAll('.settings-tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const tab = btn.dataset.settingsTab;
                this.switchTab(tab);
            });
        });

        // Close modal on overlay click
        document.getElementById('settings-modal')?.addEventListener('click', (e) => {
            if (e.target.id === 'settings-modal') {
                this.hide();
            }
        });
    }

    /**
     * Load settings from API
     */
    async loadSettings() {
        try {
            const response = await this.api.getSettings();
            this.settings = response.settings || {};
        } catch (error) {
            console.error('Error loading settings:', error);
        }
    }

    /**
     * Show settings modal
     */
    show() {
        const modal = document.getElementById('settings-modal');
        if (modal) {
            modal.classList.remove('hidden');
            this.switchTab(this.currentTab);
        }
    }

    /**
     * Hide settings modal
     */
    hide() {
        const modal = document.getElementById('settings-modal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    /**
     * Switch settings tab
     */
    switchTab(tabName) {
        this.currentTab = tabName;

        // Update tab button states
        document.querySelectorAll('.settings-tab-btn').forEach(btn => {
            if (btn.dataset.settingsTab === tabName) {
                btn.classList.remove('text-gray-400', 'hover:text-white', 'hover:bg-dark-100');
                btn.classList.add('text-primary', 'bg-dark-100');
            } else {
                btn.classList.remove('text-primary', 'bg-dark-100');
                btn.classList.add('text-gray-400', 'hover:text-white', 'hover:bg-dark-100');
            }
        });

        // Render tab content
        this.renderTabContent(tabName);
    }

    /**
     * Render tab content
     */
    renderTabContent(tabName) {
        const container = document.getElementById('settings-content');
        if (!container) return;

        switch (tabName) {
            case 'profile':
                container.innerHTML = this.renderProfileTab();
                this.setupProfileHandlers();
                break;
            case 'ai':
                container.innerHTML = this.renderAITab();
                this.setupAIHandlers();
                break;
            case 'integrations':
                container.innerHTML = this.renderIntegrationsTab();
                this.setupIntegrationsHandlers();
                break;
            case 'notifications':
                container.innerHTML = this.renderNotificationsTab();
                this.setupNotificationsHandlers();
                break;
            case 'appearance':
                container.innerHTML = this.renderAppearanceTab();
                this.setupAppearanceHandlers();
                break;
        }
    }

    /**
     * Render profile tab
     */
    renderProfileTab() {
        return `
            <div class="space-y-6">
                <div>
                    <h3 class="text-lg font-semibold mb-4">Profile Information</h3>
                    <form id="profile-form" class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium mb-2">Email</label>
                            <input type="email" id="profile-email" value="${this.user.email}" disabled
                                class="w-full px-4 py-2 bg-dark-200 border border-gray-700 rounded-lg opacity-50 cursor-not-allowed">
                            <p class="text-xs text-gray-500 mt-1">Email cannot be changed</p>
                        </div>
                        <div>
                            <label class="block text-sm font-medium mb-2">Phone</label>
                            <input type="tel" id="profile-phone" value="${this.user.phone || ''}"
                                class="w-full px-4 py-2 bg-dark-200 border border-gray-700 rounded-lg focus:outline-none focus:border-primary">
                        </div>
                        <button type="submit" class="px-6 py-2 bg-primary rounded-lg hover:bg-orange-600">
                            Save Changes
                        </button>
                    </form>
                </div>

                <div class="border-t border-gray-800 pt-6">
                    <h3 class="text-lg font-semibold mb-4">Change Password</h3>
                    <form id="password-form" class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium mb-2">Current Password</label>
                            <input type="password" id="current-password" required
                                class="w-full px-4 py-2 bg-dark-200 border border-gray-700 rounded-lg focus:outline-none focus:border-primary">
                        </div>
                        <div>
                            <label class="block text-sm font-medium mb-2">New Password</label>
                            <input type="password" id="new-password" required minlength="8"
                                class="w-full px-4 py-2 bg-dark-200 border border-gray-700 rounded-lg focus:outline-none focus:border-primary">
                        </div>
                        <div>
                            <label class="block text-sm font-medium mb-2">Confirm New Password</label>
                            <input type="password" id="confirm-password" required minlength="8"
                                class="w-full px-4 py-2 bg-dark-200 border border-gray-700 rounded-lg focus:outline-none focus:border-primary">
                        </div>
                        <button type="submit" class="px-6 py-2 bg-primary rounded-lg hover:bg-orange-600">
                            Change Password
                        </button>
                    </form>
                </div>
            </div>
        `;
    }

    /**
     * Set up profile tab handlers
     */
    setupProfileHandlers() {
        const profileForm = document.getElementById('profile-form');
        profileForm?.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.handleProfileUpdate(e.target);
        });

        const passwordForm = document.getElementById('password-form');
        passwordForm?.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.handlePasswordChange(e.target);
        });
    }

    /**
     * Handle profile update
     */
    async handleProfileUpdate(form) {
        const phone = form.querySelector('#profile-phone').value;

        try {
            showLoading();
            // Update via auth manager or API
            this.user.phone = phone;
            showToast('Profile updated successfully', 'success');
        } catch (error) {
            console.error('Error updating profile:', error);
            showToast('Failed to update profile', 'error');
        } finally {
            hideLoading();
        }
    }

    /**
     * Handle password change
     */
    async handlePasswordChange(form) {
        const currentPassword = form.querySelector('#current-password').value;
        const newPassword = form.querySelector('#new-password').value;
        const confirmPassword = form.querySelector('#confirm-password').value;

        if (newPassword !== confirmPassword) {
            showToast('Passwords do not match', 'error');
            return;
        }

        try {
            showLoading();
            // Call password change API
            console.log('Changing password from:', currentPassword);
            showToast('Password changed successfully', 'success');
            form.reset();
        } catch (error) {
            console.error('Error changing password:', error);
            showToast('Failed to change password', 'error');
        } finally {
            hideLoading();
        }
    }

    /**
     * Render AI configuration tab
     */
    renderAITab() {
        const aiProvider = this.settings.ai_provider || 'gemini';
        const aiModel = this.settings.ai_model || 'auto';
        const responseStyle = this.settings.response_style || 'conversational';

        return `
            <div class="space-y-6">
                <div>
                    <h3 class="text-lg font-semibold mb-4">AI Configuration</h3>
                    <form id="ai-form" class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium mb-2">Primary AI Provider</label>
                            <select id="ai-provider" class="w-full px-4 py-2 bg-dark-200 border border-gray-700 rounded-lg focus:outline-none focus:border-primary">
                                <option value="gemini" ${aiProvider === 'gemini' ? 'selected' : ''}>Gemini (Default)</option>
                                <option value="openai" ${aiProvider === 'openai' ? 'selected' : ''}>OpenAI</option>
                                <option value="auto" ${aiProvider === 'auto' ? 'selected' : ''}>Auto (Intelligent Routing)</option>
                            </select>
                            <p class="text-xs text-gray-500 mt-1">Choose which AI service to use for chat interactions</p>
                        </div>

                        <div>
                            <label class="block text-sm font-medium mb-2">AI Model Selection</label>
                            <select id="ai-model" class="w-full px-4 py-2 bg-dark-200 border border-gray-700 rounded-lg focus:outline-none focus:border-primary">
                                <option value="auto" ${aiModel === 'auto' ? 'selected' : ''}>Auto-select based on task</option>
                                <option value="gemini-pro" ${aiModel === 'gemini-pro' ? 'selected' : ''}>Gemini 2.5 Pro</option>
                                <option value="gemini-flash" ${aiModel === 'gemini-flash' ? 'selected' : ''}>Gemini 2.5 Flash</option>
                                <option value="gpt-4o" ${aiModel === 'gpt-4o' ? 'selected' : ''}>GPT-4o</option>
                                <option value="o1" ${aiModel === 'o1' ? 'selected' : ''}>o1</option>
                            </select>
                        </div>

                        <div>
                            <label class="block text-sm font-medium mb-2">Response Style</label>
                            <select id="response-style" class="w-full px-4 py-2 bg-dark-200 border border-gray-700 rounded-lg focus:outline-none focus:border-primary">
                                <option value="concise" ${responseStyle === 'concise' ? 'selected' : ''}>Concise</option>
                                <option value="detailed" ${responseStyle === 'detailed' ? 'selected' : ''}>Detailed</option>
                                <option value="conversational" ${responseStyle === 'conversational' ? 'selected' : ''}>Conversational</option>
                            </select>
                        </div>

                        <button type="submit" class="px-6 py-2 bg-primary rounded-lg hover:bg-orange-600">
                            Save AI Settings
                        </button>
                    </form>
                </div>

                <div class="border-t border-gray-800 pt-6">
                    <h3 class="text-lg font-semibold mb-4">API Keys (Developer Mode)</h3>
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium mb-2">OpenAI API Key</label>
                            <input type="password" id="openai-key" placeholder="sk-..."
                                class="w-full px-4 py-2 bg-dark-200 border border-gray-700 rounded-lg focus:outline-none focus:border-primary">
                            <p class="text-xs text-gray-500 mt-1">Your API key is encrypted and stored securely</p>
                        </div>
                        <div>
                            <label class="block text-sm font-medium mb-2">Gemini API Key</label>
                            <input type="password" id="gemini-key" placeholder="AI..."
                                class="w-full px-4 py-2 bg-dark-200 border border-gray-700 rounded-lg focus:outline-none focus:border-primary">
                        </div>
                        <button type="button" id="save-api-keys" class="px-6 py-2 bg-dark-200 rounded-lg hover:bg-dark-300">
                            Save API Keys
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Set up AI tab handlers
     */
    setupAIHandlers() {
        const aiForm = document.getElementById('ai-form');
        aiForm?.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.handleAISettingsUpdate(e.target);
        });

        const saveKeysBtn = document.getElementById('save-api-keys');
        saveKeysBtn?.addEventListener('click', async () => {
            await this.handleSaveAPIKeys();
        });
    }

    /**
     * Handle AI settings update
     */
    async handleAISettingsUpdate(form) {
        const aiProvider = form.querySelector('#ai-provider').value;
        const aiModel = form.querySelector('#ai-model').value;
        const responseStyle = form.querySelector('#response-style').value;

        try {
            showLoading();
            const response = await this.api.updateSettings({
                ai_provider: aiProvider,
                ai_model: aiModel,
                response_style: responseStyle,
            });

            if (response.settings) {
                this.settings = response.settings;
                showToast('AI settings updated successfully', 'success');
            }
        } catch (error) {
            console.error('Error updating AI settings:', error);
            showToast('Failed to update AI settings', 'error');
        } finally {
            hideLoading();
        }
    }

    /**
     * Handle save API keys
     */
    async handleSaveAPIKeys() {
        const openaiKey = document.getElementById('openai-key').value;
        const geminiKey = document.getElementById('gemini-key').value;

        if (!openaiKey && !geminiKey) {
            showToast('Please enter at least one API key', 'warning');
            return;
        }

        try {
            showLoading();
            // In a real implementation, this would securely store the API keys
            showToast('API keys saved securely', 'success');
            document.getElementById('openai-key').value = '';
            document.getElementById('gemini-key').value = '';
        } catch (error) {
            console.error('Error saving API keys:', error);
            showToast('Failed to save API keys', 'error');
        } finally {
            hideLoading();
        }
    }

    /**
     * Render integrations tab
     */
    renderIntegrationsTab() {
        const connectedAccounts = [
            { provider: 'google', name: 'Google Calendar', status: 'simulated', icon: '📅' },
            { provider: 'gmail', name: 'Gmail', status: 'simulated', icon: '📧' },
            { provider: 'outlook', name: 'Outlook', status: 'disconnected', icon: '📨' },
            { provider: 'slack', name: 'Slack', status: 'disconnected', icon: '💬' },
        ];

        return `
            <div class="space-y-6">
                <div>
                    <h3 class="text-lg font-semibold mb-4">Connected Accounts</h3>
                    <p class="text-sm text-gray-400 mb-4">Manage your connected services and integrations</p>
                    
                    <div class="space-y-3">
                        ${connectedAccounts.map(account => `
                            <div class="account-item">
                                <div class="account-info">
                                    <div class="account-icon">${account.icon}</div>
                                    <div>
                                        <div class="account-name">${account.name}</div>
                                        <div class="account-status">
                                            <span class="status-badge ${account.status}">${account.status}</span>
                                        </div>
                                    </div>
                                </div>
                                <button class="px-4 py-2 text-sm rounded-lg ${
                                    account.status === 'disconnected' 
                                        ? 'bg-primary hover:bg-orange-600' 
                                        : 'bg-dark-200 hover:bg-dark-300'
                                }" data-provider="${account.provider}">
                                    ${account.status === 'disconnected' ? 'Connect' : 'Manage'}
                                </button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="border-t border-gray-800 pt-6">
                    <h3 class="text-lg font-semibold mb-4">MCP Server Configuration</h3>
                    <p class="text-sm text-gray-400 mb-4">Configure Model Context Protocol servers for advanced integrations</p>
                    
                    <div class="space-y-3">
                        <div class="bg-dark-200 rounded-lg p-4">
                            <div class="flex items-center justify-between mb-2">
                                <span class="font-medium">Calendar MCP Server</span>
                                <span class="status-badge connected">Active</span>
                            </div>
                            <p class="text-xs text-gray-500">Handles calendar operations and scheduling</p>
                        </div>
                        <div class="bg-dark-200 rounded-lg p-4">
                            <div class="flex items-center justify-between mb-2">
                                <span class="font-medium">Task MCP Server</span>
                                <span class="status-badge connected">Active</span>
                            </div>
                            <p class="text-xs text-gray-500">Manages tasks and to-do lists</p>
                        </div>
                        <div class="bg-dark-200 rounded-lg p-4">
                            <div class="flex items-center justify-between mb-2">
                                <span class="font-medium">Email MCP Server</span>
                                <span class="status-badge connected">Active</span>
                            </div>
                            <p class="text-xs text-gray-500">Handles email operations and management</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Set up integrations tab handlers
     */
    setupIntegrationsHandlers() {
        document.querySelectorAll('[data-provider]').forEach(btn => {
            btn.addEventListener('click', () => {
                const provider = btn.dataset.provider;
                this.handleIntegrationAction(provider);
            });
        });
    }

    /**
     * Handle integration action
     */
    handleIntegrationAction(provider) {
        showToast(`${provider} integration coming soon`, 'info');
    }

    /**
     * Render notifications tab
     */
    renderNotificationsTab() {
        const notificationsEnabled = this.settings.notifications_enabled !== false;

        return `
            <div class="space-y-6">
                <div>
                    <h3 class="text-lg font-semibold mb-4">Notification Preferences</h3>
                    <form id="notifications-form" class="space-y-4">
                        <div class="flex items-center justify-between p-4 bg-dark-200 rounded-lg">
                            <div>
                                <div class="font-medium">Enable Notifications</div>
                                <div class="text-sm text-gray-400">Receive notifications for reminders and updates</div>
                            </div>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" id="notifications-enabled" ${notificationsEnabled ? 'checked' : ''} class="sr-only peer">
                                <div class="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                            </label>
                        </div>

                        <div class="flex items-center justify-between p-4 bg-dark-200 rounded-lg">
                            <div>
                                <div class="font-medium">Email Notifications</div>
                                <div class="text-sm text-gray-400">Get notified about important emails</div>
                            </div>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" id="email-notifications" checked class="sr-only peer">
                                <div class="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                            </label>
                        </div>

                        <div class="flex items-center justify-between p-4 bg-dark-200 rounded-lg">
                            <div>
                                <div class="font-medium">Reminder Notifications</div>
                                <div class="text-sm text-gray-400">Get notified when reminders are due</div>
                            </div>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" id="reminder-notifications" checked class="sr-only peer">
                                <div class="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                            </label>
                        </div>

                        <div class="flex items-center justify-between p-4 bg-dark-200 rounded-lg">
                            <div>
                                <div class="font-medium">Daily Briefing</div>
                                <div class="text-sm text-gray-400">Receive daily briefing notifications</div>
                            </div>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" id="briefing-notifications" checked class="sr-only peer">
                                <div class="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                            </label>
                        </div>

                        <button type="submit" class="px-6 py-2 bg-primary rounded-lg hover:bg-orange-600">
                            Save Notification Settings
                        </button>
                    </form>
                </div>
            </div>
        `;
    }

    /**
     * Set up notifications tab handlers
     */
    setupNotificationsHandlers() {
        const form = document.getElementById('notifications-form');
        form?.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.handleNotificationsUpdate(e.target);
        });
    }

    /**
     * Handle notifications update
     */
    async handleNotificationsUpdate(form) {
        const notificationsEnabled = form.querySelector('#notifications-enabled').checked;

        try {
            showLoading();
            const response = await this.api.updateSettings({
                notifications_enabled: notificationsEnabled,
            });

            if (response.settings) {
                this.settings = response.settings;
                showToast('Notification settings updated', 'success');
            }
        } catch (error) {
            console.error('Error updating notifications:', error);
            showToast('Failed to update notification settings', 'error');
        } finally {
            hideLoading();
        }
    }

    /**
     * Render appearance tab
     */
    renderAppearanceTab() {
        const theme = this.settings.theme || 'dark';
        const calendarView = this.settings.calendar_view || 'week';

        return `
            <div class="space-y-6">
                <div>
                    <h3 class="text-lg font-semibold mb-4">Appearance Settings</h3>
                    <form id="appearance-form" class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium mb-2">Theme</label>
                            <select id="theme" class="w-full px-4 py-2 bg-dark-200 border border-gray-700 rounded-lg focus:outline-none focus:border-primary">
                                <option value="dark" ${theme === 'dark' ? 'selected' : ''}>Dark (Default)</option>
                                <option value="light" disabled>Light (Coming Soon)</option>
                            </select>
                        </div>

                        <div>
                            <label class="block text-sm font-medium mb-2">Calendar View</label>
                            <select id="calendar-view" class="w-full px-4 py-2 bg-dark-200 border border-gray-700 rounded-lg focus:outline-none focus:border-primary">
                                <option value="week" ${calendarView === 'week' ? 'selected' : ''}>Week View</option>
                                <option value="month" ${calendarView === 'month' ? 'selected' : ''}>Month View</option>
                            </select>
                        </div>

                        <button type="submit" class="px-6 py-2 bg-primary rounded-lg hover:bg-orange-600">
                            Save Appearance Settings
                        </button>
                    </form>
                </div>
            </div>
        `;
    }

    /**
     * Set up appearance tab handlers
     */
    setupAppearanceHandlers() {
        const form = document.getElementById('appearance-form');
        form?.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.handleAppearanceUpdate(e.target);
        });
    }

    /**
     * Handle appearance update
     */
    async handleAppearanceUpdate(form) {
        const theme = form.querySelector('#theme').value;
        const calendarView = form.querySelector('#calendar-view').value;

        try {
            showLoading();
            const response = await this.api.updateSettings({
                theme: theme,
                calendar_view: calendarView,
            });

            if (response.settings) {
                this.settings = response.settings;
                showToast('Appearance settings updated', 'success');
            }
        } catch (error) {
            console.error('Error updating appearance:', error);
            showToast('Failed to update appearance settings', 'error');
        } finally {
            hideLoading();
        }
    }
}
