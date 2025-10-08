/**
 * Authentication Manager
 * Handles user authentication, token management, and session state
 */

const API_BASE_URL = '/api';

export class AuthManager {
    constructor() {
        this.token = null;
        this.user = null;
        this.loadToken();
    }

    /**
     * Load token from localStorage
     */
    loadToken() {
        try {
            this.token = localStorage.getItem('martin_auth_token');
        } catch (error) {
            console.error('Error loading token:', error);
        }
    }

    /**
     * Save token to localStorage
     */
    saveToken(token) {
        try {
            this.token = token;
            localStorage.setItem('martin_auth_token', token);
        } catch (error) {
            console.error('Error saving token:', error);
        }
    }

    /**
     * Remove token from localStorage
     */
    removeToken() {
        try {
            this.token = null;
            localStorage.removeItem('martin_auth_token');
        } catch (error) {
            console.error('Error removing token:', error);
        }
    }

    /**
     * Get current token
     */
    getToken() {
        return this.token;
    }

    /**
     * Check if user is authenticated
     */
    isAuthenticated() {
        return !!this.token;
    }

    /**
     * Register new user
     * @param {string} email - User email
     * @param {string} password - User password
     * @param {string} phone - User phone (optional)
     * @returns {Promise<Object>} Response with user data and token
     */
    async register(email, password, phone = '') {
        try {
            const response = await fetch(`${API_BASE_URL}/auth/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email,
                    password,
                    phone,
                }),
            });

            const data = await response.json();

            if (response.ok && data.token) {
                this.saveToken(data.token);
                this.user = data.user;
                return {
                    success: true,
                    user: data.user,
                    token: data.token,
                };
            } else {
                return {
                    success: false,
                    error: data.error || 'Registration failed',
                };
            }
        } catch (error) {
            console.error('Registration error:', error);
            
            // For prototype: simulate successful registration if API is not available
            if (error.message.includes('fetch')) {
                return this.simulateAuth(email, phone);
            }
            
            return {
                success: false,
                error: 'Network error. Please try again.',
            };
        }
    }

    /**
     * Login user
     * @param {string} email - User email
     * @param {string} password - User password
     * @returns {Promise<Object>} Response with user data and token
     */
    async login(email, password) {
        try {
            const response = await fetch(`${API_BASE_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email,
                    password,
                }),
            });

            const data = await response.json();

            if (response.ok && data.token) {
                this.saveToken(data.token);
                this.user = data.user;
                return {
                    success: true,
                    user: data.user,
                    token: data.token,
                };
            } else {
                return {
                    success: false,
                    error: data.error || 'Login failed',
                };
            }
        } catch (error) {
            console.error('Login error:', error);
            
            // For prototype: simulate successful login if API is not available
            if (error.message.includes('fetch')) {
                return this.simulateAuth(email);
            }
            
            return {
                success: false,
                error: 'Network error. Please try again.',
            };
        }
    }

    /**
     * Logout user
     */
    async logout() {
        try {
            // Call logout endpoint if available
            if (this.token) {
                await fetch(`${API_BASE_URL}/auth/logout`, {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${this.token}`,
                        'Content-Type': 'application/json',
                    },
                });
            }
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            // Always clear local state
            this.removeToken();
            this.user = null;
        }
    }

    /**
     * Verify current token
     * @returns {Promise<Object>} User data if token is valid
     */
    async verifyToken() {
        if (!this.token) {
            return null;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/auth/me`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${this.token}`,
                    'Content-Type': 'application/json',
                },
            });

            if (response.ok) {
                const data = await response.json();
                this.user = data.user;
                return data.user;
            } else {
                // Token is invalid
                this.removeToken();
                return null;
            }
        } catch (error) {
            console.error('Token verification error:', error);
            
            // For prototype: simulate token verification if API is not available
            if (error.message.includes('fetch')) {
                return this.simulateTokenVerification();
            }
            
            return null;
        }
    }

    /**
     * Simulate authentication for prototype (when backend is not available)
     * This allows the frontend to be tested independently
     */
    simulateAuth(email, phone = '') {
        console.warn('Using simulated authentication - backend not available');
        
        // Generate a fake token
        const fakeToken = 'simulated_token_' + btoa(email + Date.now());
        
        // Create fake user object
        const fakeUser = {
            id: 'simulated_user_id',
            email: email,
            phone: phone,
            created_at: new Date().toISOString(),
            settings: {
                theme: 'dark',
                ai_provider: 'gemini',
                notifications_enabled: true,
            },
        };
        
        this.saveToken(fakeToken);
        this.user = fakeUser;
        
        return {
            success: true,
            user: fakeUser,
            token: fakeToken,
        };
    }

    /**
     * Simulate token verification for prototype
     */
    simulateTokenVerification() {
        console.warn('Using simulated token verification - backend not available');
        
        if (!this.token || !this.token.startsWith('simulated_token_')) {
            return null;
        }
        
        // Extract email from token
        try {
            const tokenParts = this.token.replace('simulated_token_', '');
            const decoded = atob(tokenParts.split(/\d/)[0]);
            
            const fakeUser = {
                id: 'simulated_user_id',
                email: decoded || 'user@example.com',
                phone: '',
                created_at: new Date().toISOString(),
                settings: {
                    theme: 'dark',
                    ai_provider: 'gemini',
                    notifications_enabled: true,
                },
            };
            
            this.user = fakeUser;
            return fakeUser;
        } catch (error) {
            console.error('Error simulating token verification:', error);
            return null;
        }
    }

    /**
     * Get authorization header for API requests
     */
    getAuthHeader() {
        if (this.token) {
            return {
                'Authorization': `Bearer ${this.token}`,
            };
        }
        return {};
    }

    /**
     * Change password
     * @param {string} currentPassword - Current password
     * @param {string} newPassword - New password
     * @returns {Promise<Object>} Response
     */
    async changePassword(currentPassword, newPassword) {
        try {
            const response = await fetch(`${API_BASE_URL}/auth/change-password`, {
                method: 'POST',
                headers: {
                    ...this.getAuthHeader(),
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    current_password: currentPassword,
                    new_password: newPassword,
                }),
            });

            const data = await response.json();

            if (response.ok) {
                return {
                    success: true,
                    message: 'Password changed successfully',
                };
            } else {
                return {
                    success: false,
                    error: data.error || 'Failed to change password',
                };
            }
        } catch (error) {
            console.error('Change password error:', error);
            return {
                success: false,
                error: 'Network error. Please try again.',
            };
        }
    }

    /**
     * Update user profile
     * @param {Object} updates - Profile updates
     * @returns {Promise<Object>} Response
     */
    async updateProfile(updates) {
        try {
            const response = await fetch(`${API_BASE_URL}/auth/profile`, {
                method: 'PUT',
                headers: {
                    ...this.getAuthHeader(),
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(updates),
            });

            const data = await response.json();

            if (response.ok) {
                this.user = { ...this.user, ...data.user };
                return {
                    success: true,
                    user: this.user,
                };
            } else {
                return {
                    success: false,
                    error: data.error || 'Failed to update profile',
                };
            }
        } catch (error) {
            console.error('Update profile error:', error);
            
            // For prototype: simulate profile update
            if (error.message.includes('fetch') && this.user) {
                this.user = { ...this.user, ...updates };
                return {
                    success: true,
                    user: this.user,
                };
            }
            
            return {
                success: false,
                error: 'Network error. Please try again.',
            };
        }
    }
}
