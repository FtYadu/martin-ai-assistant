/**
 * Chat Manager
 * Handles AI chat interface and communication with AI orchestration layer
 */

import { showToast } from './utils.js';

export class ChatManager {
    constructor(apiClient, user) {
        this.api = apiClient;
        this.user = user;
        this.messages = [];
        this.isTyping = false;
        
        this.setupEventListeners();
    }

    /**
     * Set up event listeners for chat interface
     */
    setupEventListeners() {
        const chatForm = document.getElementById('chat-form');
        if (chatForm) {
            chatForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                await this.handleSendMessage(e.target);
            });
        }

        // Allow Enter to send, Shift+Enter for new line
        const chatInput = document.getElementById('chat-input');
        if (chatInput) {
            chatInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    chatForm.dispatchEvent(new Event('submit'));
                }
            });
        }
    }

    /**
     * Load chat history
     */
    async loadHistory() {
        try {
            const response = await this.api.getChatHistory();
            this.messages = response.messages || [];
            this.renderMessages();
        } catch (error) {
            console.error('Error loading chat history:', error);
        }
    }

    /**
     * Handle send message
     */
    async handleSendMessage(form) {
        const input = form.querySelector('#chat-input');
        const message = input.value.trim();

        if (!message) return;

        // Clear input
        input.value = '';

        // Add user message to UI
        this.addMessage({
            id: 'temp_' + Date.now(),
            sender: 'user',
            message: message,
            created_at: new Date().toISOString(),
        });

        // Show typing indicator
        this.showTypingIndicator();

        try {
            // Send message to API
            const response = await this.api.sendMessage(message);

            // Hide typing indicator
            this.hideTypingIndicator();

            // Add AI response to UI
            if (response.message) {
                this.addMessage(response.message);
            }
        } catch (error) {
            console.error('Error sending message:', error);
            this.hideTypingIndicator();
            showToast('Failed to send message', 'error');
        }
    }

    /**
     * Add message to chat
     */
    addMessage(message) {
        this.messages.push(message);
        this.renderMessages();
        this.scrollToBottom();
    }

    /**
     * Render all messages
     */
    renderMessages() {
        const container = document.getElementById('chat-messages');
        if (!container) return;

        if (this.messages.length === 0) {
            container.innerHTML = `
                <div class="text-center text-gray-500 text-sm">
                    <p class="mb-4">👋 Hi! I'm Martin, your AI assistant.</p>
                    <p class="mb-2">I can help you with:</p>
                    <ul class="text-left inline-block space-y-1">
                        <li>• Managing tasks and to-do lists</li>
                        <li>• Scheduling calendar events</li>
                        <li>• Setting reminders</li>
                        <li>• Organizing your day</li>
                    </ul>
                    <p class="mt-4">Try asking me something like "Add buy milk to my shopping list"</p>
                </div>
            `;
            return;
        }

        container.innerHTML = this.messages.map(msg => this.renderMessage(msg)).join('');
    }

    /**
     * Render single message
     */
    renderMessage(message) {
        const isUser = message.sender === 'user';
        const bubbleClass = isUser ? 'user' : 'assistant';

        return `
            <div class="chat-message ${bubbleClass}">
                <div class="chat-bubble">
                    ${this.formatMessageContent(message.message)}
                </div>
            </div>
        `;
    }

    /**
     * Format message content (handle markdown, links, etc.)
     */
    formatMessageContent(content) {
        // Basic formatting
        let formatted = content;

        // Convert URLs to links
        formatted = formatted.replace(
            /(https?:\/\/[^\s]+)/g,
            '<a href="$1" target="_blank" class="text-primary underline">$1</a>'
        );

        // Convert line breaks
        formatted = formatted.replace(/\n/g, '<br>');

        // Bold text **text**
        formatted = formatted.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

        // Italic text *text*
        formatted = formatted.replace(/\*([^*]+)\*/g, '<em>$1</em>');

        return formatted;
    }

    /**
     * Show typing indicator
     */
    showTypingIndicator() {
        this.isTyping = true;
        const container = document.getElementById('chat-messages');
        if (!container) return;

        const indicator = document.createElement('div');
        indicator.id = 'typing-indicator';
        indicator.className = 'chat-message assistant';
        indicator.innerHTML = `
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        `;

        container.appendChild(indicator);
        this.scrollToBottom();
    }

    /**
     * Hide typing indicator
     */
    hideTypingIndicator() {
        this.isTyping = false;
        const indicator = document.getElementById('typing-indicator');
        if (indicator) {
            indicator.remove();
        }
    }

    /**
     * Scroll chat to bottom
     */
    scrollToBottom() {
        const container = document.getElementById('chat-messages');
        if (container) {
            setTimeout(() => {
                container.scrollTop = container.scrollHeight;
            }, 100);
        }
    }

    /**
     * Clear chat history
     */
    async clearHistory() {
        if (!confirm('Are you sure you want to clear all chat history?')) {
            return;
        }

        try {
            await this.api.clearChatHistory();
            this.messages = [];
            this.renderMessages();
            showToast('Chat history cleared', 'success');
        } catch (error) {
            console.error('Error clearing chat history:', error);
            showToast('Failed to clear chat history', 'error');
        }
    }

    /**
     * Handle action confirmation from AI
     * This would be called when AI suggests an action that needs confirmation
     */
    showActionConfirmation(action) {
        const container = document.getElementById('chat-messages');
        if (!container) return;

        const confirmationCard = document.createElement('div');
        confirmationCard.className = 'chat-message assistant';
        confirmationCard.innerHTML = `
            <div class="chat-bubble">
                <div class="chat-action-card">
                    <p class="mb-3">I'd like to ${action.description}</p>
                    <div class="flex space-x-2">
                        <button class="px-4 py-2 bg-primary rounded-lg hover:bg-orange-600 text-sm" 
                                onclick="window.chatManager.confirmAction('${action.id}')">
                            Confirm
                        </button>
                        <button class="px-4 py-2 bg-dark-200 rounded-lg hover:bg-dark-300 text-sm"
                                onclick="window.chatManager.cancelAction('${action.id}')">
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        `;

        container.appendChild(confirmationCard);
        this.scrollToBottom();
    }

    /**
     * Confirm action
     */
    async confirmAction(actionId) {
        console.log('Confirming action:', actionId);
        showToast('Action confirmed', 'success');
        // In a real implementation, this would execute the action via the API
    }

    /**
     * Cancel action
     */
    cancelAction(actionId) {
        console.log('Cancelling action:', actionId);
        showToast('Action cancelled', 'info');
    }

    /**
     * Export chat history
     */
    exportHistory() {
        const data = JSON.stringify(this.messages, null, 2);
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `martin-chat-history-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast('Chat history exported', 'success');
    }
}

// Make ChatManager available globally for action confirmations
if (typeof window !== 'undefined') {
    window.ChatManager = ChatManager;
}
