/**
 * Configuration Management Module
 * Loads and validates environment variables
 * Provides centralized configuration access
 */

import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Load environment variables
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '.env') });

/**
 * Validate required environment variables
 */
function validateConfig() {
    const required = [
        'DATABASE_URL',
        'JWT_SECRET'
    ];

    const missing = required.filter(key => !process.env[key]);
    
    if (missing.length > 0) {
        console.error('❌ Missing required environment variables:', missing.join(', '));
        console.error('Please copy .env.example to .env and fill in the required values');
        process.exit(1);
    }

    // Warn about missing optional but recommended variables
    const recommended = ['OPENAI_API_KEY', 'GEMINI_API_KEY'];
    const missingRecommended = recommended.filter(key => !process.env[key]);
    
    if (missingRecommended.length > 0) {
        console.warn('⚠️  Missing recommended environment variables:', missingRecommended.join(', '));
        console.warn('AI features may not work without API keys');
    }
}

// Run validation
validateConfig();

/**
 * Configuration object
 */
const config = {
    // Server configuration
    server: {
        env: process.env.NODE_ENV || 'development',
        port: parseInt(process.env.PORT || '3000', 10),
        host: process.env.HOST || 'localhost',
        isDevelopment: process.env.NODE_ENV !== 'production',
        isProduction: process.env.NODE_ENV === 'production',
    },

    // Database configuration
    database: {
        url: process.env.DATABASE_URL,
        ssl: process.env.DATABASE_SSL !== 'false',
        poolSize: parseInt(process.env.DATABASE_POOL_SIZE || '10', 10),
        logQueries: process.env.LOG_SQL_QUERIES === 'true',
    },

    // JWT configuration
    jwt: {
        secret: process.env.JWT_SECRET,
        expiresIn: process.env.JWT_EXPIRES_IN || '7d',
        algorithm: 'HS256',
    },

    // OpenAI configuration
    openai: {
        apiKey: process.env.OPENAI_API_KEY,
        model: process.env.OPENAI_MODEL || 'gpt-4o',
        maxTokens: parseInt(process.env.OPENAI_MAX_TOKENS || '4096', 10),
        temperature: parseFloat(process.env.OPENAI_TEMPERATURE || '0.7'),
        enabled: !!process.env.OPENAI_API_KEY,
    },

    // Gemini configuration
    gemini: {
        apiKey: process.env.GEMINI_API_KEY,
        model: process.env.GEMINI_MODEL || 'gemini-2.0-flash-exp',
        temperature: parseFloat(process.env.GEMINI_TEMPERATURE || '0.7'),
        maxTokens: parseInt(process.env.GEMINI_MAX_TOKENS || '8192', 10),
        enabled: !!process.env.GEMINI_API_KEY,
    },

    // AI orchestration configuration
    ai: {
        defaultProvider: process.env.DEFAULT_AI_PROVIDER || 'gemini',
        routingStrategy: process.env.AI_ROUTING_STRATEGY || 'complexity',
        complexityThreshold: parseInt(process.env.AI_COMPLEXITY_THRESHOLD || '7', 10),
    },

    // MCP configuration
    mcp: {
        enabled: process.env.MCP_ENABLED !== 'false',
        calendarPort: parseInt(process.env.MCP_CALENDAR_PORT || '3001', 10),
        tasksPort: parseInt(process.env.MCP_TASKS_PORT || '3002', 10),
        emailPort: parseInt(process.env.MCP_EMAIL_PORT || '3003', 10),
    },

    // CORS configuration
    cors: {
        origins: process.env.CORS_ORIGINS 
            ? process.env.CORS_ORIGINS.split(',').map(o => o.trim())
            : ['http://localhost:3000', 'http://localhost:8080', 'http://127.0.0.1:3000'],
        credentials: true,
    },

    // Rate limiting configuration
    rateLimit: {
        max: parseInt(process.env.RATE_LIMIT_MAX || '100', 10),
        windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '15', 10) * 60 * 1000,
    },

    // Logging configuration
    logging: {
        level: process.env.LOG_LEVEL || 'info',
        requests: process.env.LOG_REQUESTS !== 'false',
    },

    // External integrations (optional)
    integrations: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            redirectUri: process.env.GOOGLE_REDIRECT_URI,
            enabled: !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET),
        },
        microsoft: {
            clientId: process.env.MICROSOFT_CLIENT_ID,
            clientSecret: process.env.MICROSOFT_CLIENT_SECRET,
            redirectUri: process.env.MICROSOFT_REDIRECT_URI,
            enabled: !!(process.env.MICROSOFT_CLIENT_ID && process.env.MICROSOFT_CLIENT_SECRET),
        },
        slack: {
            botToken: process.env.SLACK_BOT_TOKEN,
            signingSecret: process.env.SLACK_SIGNING_SECRET,
            enabled: !!(process.env.SLACK_BOT_TOKEN && process.env.SLACK_SIGNING_SECRET),
        },
    },

    // Feature flags
    features: {
        aiChat: process.env.FEATURE_AI_CHAT !== 'false',
        taskManagement: process.env.FEATURE_TASK_MANAGEMENT !== 'false',
        calendar: process.env.FEATURE_CALENDAR !== 'false',
        email: process.env.FEATURE_EMAIL !== 'false',
        reminders: process.env.FEATURE_REMINDERS !== 'false',
        shortcuts: process.env.FEATURE_SHORTCUTS !== 'false',
        briefings: process.env.FEATURE_BRIEFINGS !== 'false',
    },

    // Development settings
    development: {
        debug: process.env.DEBUG === 'true',
        simulateExternalServices: process.env.SIMULATE_EXTERNAL_SERVICES !== 'false',
    },
};

/**
 * Get configuration value by path
 * @param {string} path - Dot-separated path (e.g., 'server.port')
 * @returns {any} Configuration value
 */
export function getConfig(path) {
    return path.split('.').reduce((obj, key) => obj?.[key], config);
}

/**
 * Check if a feature is enabled
 * @param {string} featureName - Feature name
 * @returns {boolean} True if enabled
 */
export function isFeatureEnabled(featureName) {
    return config.features[featureName] === true;
}

/**
 * Get AI provider configuration
 * @param {string} provider - 'openai' or 'gemini'
 * @returns {object} Provider configuration
 */
export function getAIProviderConfig(provider) {
    return config[provider] || null;
}

/**
 * Print configuration summary (safe for logging)
 */
export function printConfigSummary() {
    console.log('\n📋 Configuration Summary:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`Environment: ${config.server.env}`);
    console.log(`Server: ${config.server.host}:${config.server.port}`);
    console.log(`Database: ${config.database.url ? '✓ Connected' : '✗ Not configured'}`);
    console.log(`OpenAI: ${config.openai.enabled ? '✓ Enabled' : '✗ Disabled'} (${config.openai.model})`);
    console.log(`Gemini: ${config.gemini.enabled ? '✓ Enabled' : '✗ Disabled'} (${config.gemini.model})`);
    console.log(`Default AI Provider: ${config.ai.defaultProvider}`);
    console.log(`MCP Servers: ${config.mcp.enabled ? '✓ Enabled' : '✗ Disabled'}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
}

export default config;
