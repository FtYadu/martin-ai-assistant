/**
 * Martin AI Assistant - Backend API Server
 * Express server with Neon database, JWT authentication, and AI orchestration
 */

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import config, { printConfigSummary } from '../config/config.js';
import { testConnection, initializeSchema } from './database.js';
import { errorHandler, notFoundHandler } from './middleware/error-handler.js';

// Import routes
import authRoutes from './routes/auth-routes.js';
import tasksRoutes from './routes/tasks-routes.js';
import calendarRoutes from './routes/calendar-routes.js';
import chatRoutes from './routes/chat-routes.js';
import settingsRoutes from './routes/settings-routes.js';
import remindersRoutes from './routes/reminders-routes.js';

// Import MCP servers
import CalendarMCPServer from './agents/mcp-calendar.js';
import TasksMCPServer from './agents/mcp-tasks.js';
import EmailMCPServer from './agents/mcp-email.js';

// Initialize Express app
const app = express();

// ============================================================================
// MIDDLEWARE
// ============================================================================

// Security middleware
app.use(helmet({
    contentSecurityPolicy: false, // Disable for development
    crossOriginEmbedderPolicy: false,
}));

// CORS configuration
app.use(cors({
    origin: config.cors.origins,
    credentials: config.cors.credentials,
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Rate limiting
const limiter = rateLimit({
    windowMs: config.rateLimit.windowMs,
    max: config.rateLimit.max,
    message: {
        success: false,
        message: 'Too many requests, please try again later',
    },
    standardHeaders: true,
    legacyHeaders: false,
});
app.use('/api/', limiter);

// Request logging middleware
if (config.logging.requests) {
    app.use((req, res, next) => {
        const start = Date.now();
        res.on('finish', () => {
            const duration = Date.now() - start;
            console.log(`${req.method} ${req.path} - ${res.statusCode} (${duration}ms)`);
        });
        next();
    });
}

// ============================================================================
// ROUTES
// ============================================================================

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        success: true,
        status: 'healthy',
        timestamp: new Date().toISOString(),
        environment: config.server.env,
    });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', tasksRoutes);
app.use('/api/lists', tasksRoutes); // Lists are part of tasks routes
app.use('/api/calendar', calendarRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/reminders', remindersRoutes);

// API info endpoint
app.get('/api', (req, res) => {
    res.json({
        success: true,
        name: 'Martin AI Assistant API',
        version: '1.0.0',
        endpoints: {
            auth: '/api/auth',
            tasks: '/api/tasks',
            lists: '/api/lists',
            calendar: '/api/calendar',
            chat: '/api/chat',
            settings: '/api/settings',
            reminders: '/api/reminders',
        },
        documentation: '/api/docs',
    });
});

// ============================================================================
// ERROR HANDLING
// ============================================================================

// 404 handler
app.use(notFoundHandler);

// Global error handler
app.use(errorHandler);

// ============================================================================
// MCP SERVERS
// ============================================================================

let mcpServers = {
    calendar: null,
    tasks: null,
    email: null,
};

/**
 * Start MCP servers if enabled
 */
function startMCPServers() {
    if (!config.mcp.enabled) {
        console.log('⚠️  MCP servers disabled');
        return;
    }

    try {
        // Start Calendar MCP Server
        mcpServers.calendar = new CalendarMCPServer(config.mcp.calendarPort);
        mcpServers.calendar.start();

        // Start Tasks MCP Server
        mcpServers.tasks = new TasksMCPServer(config.mcp.tasksPort);
        mcpServers.tasks.start();

        // Start Email MCP Server
        mcpServers.email = new EmailMCPServer(config.mcp.emailPort);
        mcpServers.email.start();

        console.log('✓ All MCP servers started successfully');
    } catch (error) {
        console.error('❌ Error starting MCP servers:', error);
    }
}

/**
 * Stop MCP servers
 */
function stopMCPServers() {
    if (mcpServers.calendar) mcpServers.calendar.stop();
    if (mcpServers.tasks) mcpServers.tasks.stop();
    if (mcpServers.email) mcpServers.email.stop();
    console.log('MCP servers stopped');
}

// ============================================================================
// SERVER STARTUP
// ============================================================================

/**
 * Start the server
 */
async function startServer() {
    try {
        console.log('\n🚀 Starting Martin AI Assistant Backend...\n');

        // Print configuration summary
        printConfigSummary();

        // Test database connection
        console.log('📊 Testing database connection...');
        const dbConnected = await testConnection();
        
        if (!dbConnected) {
            console.error('❌ Database connection failed. Please check your DATABASE_URL');
            process.exit(1);
        }

        // Initialize database schema (check if tables exist)
        await initializeSchema();

        // Start MCP servers
        if (config.mcp.enabled) {
            console.log('\n🔌 Starting MCP servers...');
            startMCPServers();
        }

        // Start Express server
        const server = app.listen(config.server.port, config.server.host, () => {
            console.log('\n✅ Server started successfully!');
            console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
            console.log(`🌐 API Server: http://${config.server.host}:${config.server.port}`);
            console.log(`📚 API Docs: http://${config.server.host}:${config.server.port}/api`);
            console.log(`💚 Health Check: http://${config.server.host}:${config.server.port}/health`);
            if (config.mcp.enabled) {
                console.log(`\n🔌 MCP Servers:`);
                console.log(`   Calendar: ws://localhost:${config.mcp.calendarPort}`);
                console.log(`   Tasks: ws://localhost:${config.mcp.tasksPort}`);
                console.log(`   Email: ws://localhost:${config.mcp.emailPort}`);
            }
            console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`);
            console.log('Press Ctrl+C to stop the server\n');
        });

        // Graceful shutdown
        process.on('SIGTERM', () => gracefulShutdown(server));
        process.on('SIGINT', () => gracefulShutdown(server));

    } catch (error) {
        console.error('❌ Failed to start server:', error);
        process.exit(1);
    }
}

/**
 * Graceful shutdown
 */
function gracefulShutdown(server) {
    console.log('\n\n🛑 Shutting down gracefully...');
    
    // Stop accepting new connections
    server.close(() => {
        console.log('✓ HTTP server closed');
        
        // Stop MCP servers
        stopMCPServers();
        
        console.log('✓ Shutdown complete');
        process.exit(0);
    });

    // Force shutdown after 10 seconds
    setTimeout(() => {
        console.error('⚠️  Forced shutdown after timeout');
        process.exit(1);
    }, 10000);
}

// ============================================================================
// START THE SERVER
// ============================================================================

startServer();

// Export for testing
export default app;
