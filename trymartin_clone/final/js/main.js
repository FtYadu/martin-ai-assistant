/**
 * Martin AI Assistant - Main Application Entry Point
 * Handles application initialization, view management, and core UI interactions
 */

import { AuthManager } from './auth.js';
import { APIClient } from './api.js';
import { DashboardManager } from './dashboard.js';
import { ChatManager } from './chat.js';
import { SettingsManager } from './settings.js';
import { showToast, showLoading, hideLoading } from './utils.js';

/**
 * Main Application Class
 * Coordinates all application modules and manages global state
 */
class MartinApp {
    constructor() {
        this.auth = new AuthManager();
        this.api = new APIClient();
        this.dashboard = null;
        this.chat = null;
        this.settings = null;
        this.currentView = 'dashboard';
        this.user = null;
    }

    /**
     * Initialize the application
     */
    async init() {
        console.log('Initializing Martin AI Assistant...');
        
        // Check if user is already authenticated
        const token = this.auth.getToken();
        
        if (token) {
            try {
                // Verify token and load user data
                showLoading();
                this.user = await this.api.getCurrentUser();
                hideLoading();
                
                if (this.user) {
                    this.showApp();
                } else {
                    this.showAuth();
                }
            } catch (error) {
                console.error('Token verification failed:', error);
                this.auth.logout();
                this.showAuth();
                hideLoading();
            }
        } else {
            this.showAuth();
        }
        
        // Set up event listeners
        this.setupEventListeners();
    }

    /**
     * Show authentication screen
     */
    showAuth() {
        document.getElementById('auth-screen').classList.remove('hidden');
        document.getElementById('app-screen').classList.add('hidden');
        
        // Set up auth form handlers
        this.setupAuthForms();
    }

    /**
     * Show main application
     */
    showApp() {
        document.getElementById('auth-screen').classList.add('hidden');
        document.getElementById('app-screen').classList.remove('hidden');
        
        // Initialize managers
        this.dashboard = new DashboardManager(this.api, this.user);
        this.chat = new ChatManager(this.api, this.user);
        this.settings = new SettingsManager(this.api, this.user);
        
        // Load initial data
        this.loadAppData();
        
        // Update UI with user info
        this.updateUserInfo();
        
        // Set time of day greeting
        this.updateTimeOfDay();
    }

    /**
     * Set up authentication forms
     */
    setupAuthForms() {
        // Toggle between login and register
        const showRegisterBtn = document.getElementById('show-register');
        const showLoginBtn = document.getElementById('show-login');
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');
        
        showRegisterBtn?.addEventListener('click', (e) => {
            e.preventDefault();
            loginForm.classList.add('hidden');
            registerForm.classList.remove('hidden');
        });
        
        showLoginBtn?.addEventListener('click', (e) => {
            e.preventDefault();
            registerForm.classList.add('hidden');
            loginForm.classList.remove('hidden');
        });
        
        // Login form submission
        const loginFormElement = document.getElementById('login-form-element');
        loginFormElement?.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.handleLogin(e.target);
        });
        
        // Register form submission
        const registerFormElement = document.getElementById('register-form-element');
        registerFormElement?.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.handleRegister(e.target);
        });
    }

    /**
     * Handle login form submission
     */
    async handleLogin(form) {
        const email = form.querySelector('#login-email').value;
        const password = form.querySelector('#login-password').value;
        
        try {
            showLoading();
            const response = await this.auth.login(email, password);
            
            if (response.success) {
                this.user = response.user;
                this.showApp();
                showToast('Welcome back!', 'success');
            } else {
                showToast(response.error || 'Login failed', 'error');
            }
        } catch (error) {
            console.error('Login error:', error);
            showToast('Login failed. Please try again.', 'error');
        } finally {
            hideLoading();
        }
    }

    /**
     * Handle register form submission
     */
    async handleRegister(form) {
        const email = form.querySelector('#register-email').value;
        const phone = form.querySelector('#register-phone').value;
        const password = form.querySelector('#register-password').value;
        
        try {
            showLoading();
            const response = await this.auth.register(email, password, phone);
            
            if (response.success) {
                this.user = response.user;
                this.showApp();
                showToast('Account created successfully!', 'success');
            } else {
                showToast(response.error || 'Registration failed', 'error');
            }
        } catch (error) {
            console.error('Registration error:', error);
            showToast('Registration failed. Please try again.', 'error');
        } finally {
            hideLoading();
        }
    }

    /**
     * Set up global event listeners
     */
    setupEventListeners() {
        // Logout button
        document.getElementById('logout-btn')?.addEventListener('click', () => {
            this.handleLogout();
        });
        
        // Settings button
        document.getElementById('settings-btn')?.addEventListener('click', () => {
            this.settings?.show();
        });
        
        // Mobile navigation
        const navButtons = document.querySelectorAll('.nav-btn');
        navButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const view = btn.dataset.view;
                this.switchView(view);
                
                // Update active state
                navButtons.forEach(b => {
                    b.classList.remove('text-primary');
                    b.classList.add('text-gray-400');
                });
                btn.classList.remove('text-gray-400');
                btn.classList.add('text-primary');
            });
        });
    }

    /**
     * Switch between different views
     */
    switchView(viewName) {
        // Hide all views
        const views = ['dashboard-view', 'tasks-view', 'calendar-view', 'chat-view'];
        views.forEach(view => {
            document.getElementById(view)?.classList.add('hidden');
        });
        
        // Show selected view
        const targetView = `${viewName}-view`;
        document.getElementById(targetView)?.classList.remove('hidden');
        
        this.currentView = viewName;
        
        // Load view-specific data
        this.loadViewData(viewName);
    }

    /**
     * Load data for specific view
     */
    async loadViewData(viewName) {
        switch (viewName) {
            case 'dashboard':
                await this.dashboard?.loadDashboard();
                break;
            case 'tasks':
                await this.dashboard?.loadTasks();
                break;
            case 'calendar':
                await this.dashboard?.loadCalendar();
                break;
            case 'chat':
                await this.chat?.loadHistory();
                break;
        }
    }

    /**
     * Load all application data
     */
    async loadAppData() {
        try {
            showLoading();
            
            // Load dashboard data
            await this.dashboard?.loadDashboard();
            
            // Load settings
            await this.settings?.loadSettings();
            
            hideLoading();
        } catch (error) {
            console.error('Error loading app data:', error);
            showToast('Failed to load some data', 'warning');
            hideLoading();
        }
    }

    /**
     * Update user info in UI
     */
    updateUserInfo() {
        if (this.user) {
            const nameElement = document.getElementById('user-name');
            const emailElement = document.getElementById('user-email');
            
            if (nameElement) {
                nameElement.textContent = this.user.name || this.user.email.split('@')[0];
            }
            
            if (emailElement) {
                emailElement.textContent = this.user.email;
            }
        }
    }

    /**
     * Update time of day greeting
     */
    updateTimeOfDay() {
        const hour = new Date().getHours();
        let timeOfDay = 'morning';
        
        if (hour >= 12 && hour < 17) {
            timeOfDay = 'afternoon';
        } else if (hour >= 17) {
            timeOfDay = 'evening';
        }
        
        const timeOfDayElement = document.getElementById('time-of-day');
        if (timeOfDayElement) {
            timeOfDayElement.textContent = timeOfDay;
        }
    }

    /**
     * Handle logout
     */
    handleLogout() {
        if (confirm('Are you sure you want to logout?')) {
            this.auth.logout();
            this.user = null;
            this.dashboard = null;
            this.chat = null;
            this.settings = null;
            this.showAuth();
            showToast('Logged out successfully', 'info');
        }
    }
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        const app = new MartinApp();
        app.init();
    });
} else {
    const app = new MartinApp();
    app.init();
}

// Export for debugging
window.MartinApp = MartinApp;
