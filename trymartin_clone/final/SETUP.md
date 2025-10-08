# Martin AI Assistant - Setup Guide

**Version:** 1.0  
**Date:** October 8, 2025  
**Purpose:** Comprehensive setup instructions for all services

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Quick Start](#quick-start)
3. [Detailed Setup](#detailed-setup)
   - [Neon Database Setup](#neon-database-setup)
   - [OpenAI API Setup](#openai-api-setup)
   - [Gemini API Setup](#gemini-api-setup)
   - [Environment Configuration](#environment-configuration)
   - [Database Initialization](#database-initialization)
   - [Backend Setup](#backend-setup)
   - [Frontend Setup](#frontend-setup)
4. [Running the Application](#running-the-application)
5. [API Configuration](#api-configuration)
6. [Testing](#testing)
7. [Troubleshooting](#troubleshooting)
8. [Production Deployment](#production-deployment)

---

## Prerequisites

Before you begin, ensure you have the following installed and configured:

### Required Software

1. **Node.js** (>= 20.0.0)
   ```bash
   # Check version
   node --version
   
   # If not installed, download from:
   # https://nodejs.org/
   ```

2. **npm** (comes with Node.js)
   ```bash
   # Check version
   npm --version
   ```

3. **Modern Web Browser**
   - Chrome 90+
   - Firefox 88+
   - Safari 14+
   - Edge 90+

4. **Text Editor / IDE**
   - VS Code (recommended)
   - Sublime Text
   - Atom
   - Any editor of your choice

### Required Accounts

1. **Neon PostgreSQL** (Required)
   - Sign up: https://console.neon.tech/
   - Free tier available
   - No credit card required for free tier

2. **OpenAI** (Optional but recommended)
   - Sign up: https://platform.openai.com/
   - API key required
   - Pay-as-you-go pricing
   - Free trial credits available

3. **Google AI Studio** (Optional but recommended)
   - Sign up: https://ai.google.dev/
   - API key required
   - Free tier available
   - No credit card required for free tier

### System Requirements

- **RAM**: 4GB minimum, 8GB recommended
- **Disk Space**: 500MB for dependencies
- **Internet**: Required for API calls and CDN resources
- **Ports**: 3000 (backend), 8080 (frontend), 3001-3003 (MCP servers)

---

## Quick Start

For experienced developers who want to get started quickly:

```bash
# 1. Navigate to project directory
cd final

# 2. Install backend dependencies
cd backend
npm install

# 3. Configure environment
cd ../config
cp .env.example .env
# Edit .env with your configuration

# 4. Initialize database
# - Create Neon account and database
# - Run db-schema.sql in Neon SQL Editor
# - Add DATABASE_URL to .env

# 5. Start backend
cd ../backend
npm start

# 6. In a new terminal, serve frontend
cd final
python -m http.server 8080

# 7. Open browser
# http://localhost:8080
```

For detailed instructions, continue reading.

---

## Detailed Setup

### Neon Database Setup

Neon is a serverless PostgreSQL database that provides instant provisioning, auto-scaling, and database branching.

#### Step 1: Create Neon Account

1. Go to https://console.neon.tech/
2. Click "Sign Up"
3. Sign up with:
   - GitHub account (recommended)
   - Google account
   - Email and password

#### Step 2: Create a New Project

1. After logging in, click "Create Project"
2. Configure your project:
   - **Project Name**: `martin-assistant` (or any name)
   - **Region**: Choose closest to your location
     - US East (Ohio) - `us-east-2`
     - US West (Oregon) - `us-west-2`
     - Europe (Frankfurt) - `eu-central-1`
     - Asia Pacific (Singapore) - `ap-southeast-1`
   - **PostgreSQL Version**: 16 (latest)
   - **Compute Size**: Shared (free tier)

3. Click "Create Project"

#### Step 3: Get Connection String

1. On the project dashboard, find the "Connection Details" section
2. Copy the connection string:
   ```
   postgresql://[user]:[password]@[host]/[database]?sslmode=require
   ```
   
   Example:
   ```
   postgresql://martin_user:AbCdEf123456@ep-cool-sound-123456.us-east-2.aws.neon.tech/neondb?sslmode=require
   ```

3. **Important**: Save this connection string securely. You'll need it for the `.env` file.

#### Step 4: Initialize Database Schema

1. In the Neon Console, click "SQL Editor" in the left sidebar
2. Open the `backend/db-schema.sql` file from the project
3. Copy the entire contents
4. Paste into the SQL Editor
5. Click "Run" to execute the schema

Alternatively, use the command line:
```bash
# If you have psql installed
psql "postgresql://[your-connection-string]" -f backend/db-schema.sql
```

#### Step 5: Verify Database

Run this query in the SQL Editor to verify tables were created:
```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public';
```

You should see 13 tables:
- users
- sessions
- connected_accounts
- lists
- tasks
- reminders
- calendar_events
- emails
- shortcuts
- briefings
- conversations
- agent_actions

---

### OpenAI API Setup

OpenAI provides the GPT-4o model for complex reasoning tasks.

#### Step 1: Create OpenAI Account

1. Go to https://platform.openai.com/
2. Click "Sign Up"
3. Complete registration
4. Verify your email

#### Step 2: Add Payment Method (if needed)

1. Go to https://platform.openai.com/account/billing
2. Add a payment method
3. Set up billing limits (recommended):
   - Soft limit: $10/month
   - Hard limit: $20/month

**Note**: OpenAI offers $5 in free trial credits for new accounts.

#### Step 3: Generate API Key

1. Go to https://platform.openai.com/api-keys
2. Click "Create new secret key"
3. Name it: `martin-assistant-dev`
4. Copy the key (starts with `sk-proj-...`)
5. **Important**: Save this key securely. You won't be able to see it again.

#### Step 4: Configure API Key

Add to your `.env` file:
```env
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
OPENAI_MODEL=gpt-4o
OPENAI_MAX_TOKENS=4096
OPENAI_TEMPERATURE=0.7
```

#### Step 5: Test API Key

```bash
curl https://api.openai.com/v1/models \
  -H "Authorization: Bearer YOUR_API_KEY"
```

If successful, you'll see a list of available models.

---

### Gemini API Setup

Google Gemini provides fast, cost-effective AI responses.

#### Step 1: Access Google AI Studio

1. Go to https://ai.google.dev/
2. Click "Get API key in Google AI Studio"
3. Sign in with your Google account

#### Step 2: Create API Key

1. In Google AI Studio, click "Get API key"
2. Select or create a Google Cloud project
3. Click "Create API key"
4. Copy the key (starts with `AIzaSy...`)
5. **Important**: Save this key securely.

#### Step 3: Configure API Key

Add to your `.env` file:
```env
GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
GEMINI_MODEL=gemini-2.0-flash-exp
GEMINI_TEMPERATURE=0.7
GEMINI_MAX_TOKENS=8192
```

#### Step 4: Test API Key

```bash
curl "https://generativelanguage.googleapis.com/v1beta/models?key=YOUR_API_KEY"
```

If successful, you'll see a list of available models including `gemini-2.0-flash-exp`.

---

### Environment Configuration

#### Step 1: Copy Environment Template

```bash
cd final/config
cp .env.example .env
```

#### Step 2: Edit .env File

Open `.env` in your text editor and fill in the required values:

```env
# ============================================================================
# REQUIRED CONFIGURATION
# ============================================================================

# Database (REQUIRED)
DATABASE_URL=postgresql://[your-neon-connection-string]

# JWT Secret (REQUIRED)
# Generate with: openssl rand -base64 32
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# ============================================================================
# OPTIONAL CONFIGURATION (Recommended)
# ============================================================================

# OpenAI (Optional but recommended)
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
OPENAI_MODEL=gpt-4o

# Gemini (Optional but recommended)
GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
GEMINI_MODEL=gemini-2.0-flash-exp

# ============================================================================
# DEFAULT CONFIGURATION (Can be left as-is)
# ============================================================================

# Server
NODE_ENV=development
PORT=3000
HOST=localhost

# AI Orchestration
DEFAULT_AI_PROVIDER=gemini
AI_ROUTING_STRATEGY=complexity
AI_COMPLEXITY_THRESHOLD=7

# MCP
MCP_ENABLED=true
MCP_CALENDAR_PORT=3001
MCP_TASKS_PORT=3002
MCP_EMAIL_PORT=3003

# CORS
CORS_ORIGINS=http://localhost:3000,http://localhost:8080,http://127.0.0.1:8080

# Rate Limiting
RATE_LIMIT_MAX=100
RATE_LIMIT_WINDOW_MS=15

# Logging
LOG_LEVEL=info
LOG_REQUESTS=true
```

#### Step 3: Generate JWT Secret

**Option 1: Using OpenSSL**
```bash
openssl rand -base64 32
```

**Option 2: Using Node.js**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Copy the output and paste it as your `JWT_SECRET` in `.env`.

#### Step 4: Verify Configuration

```bash
# Check if .env file exists
ls -la config/.env

# Verify required variables are set
grep -E "DATABASE_URL|JWT_SECRET" config/.env
```

---

### Database Initialization

The database schema should already be initialized from the Neon setup. If you need to reinitialize:

#### Option 1: Neon SQL Editor (Recommended)

1. Log in to Neon Console
2. Go to SQL Editor
3. Copy contents of `backend/db-schema.sql`
4. Paste and run

#### Option 2: Command Line (psql)

```bash
# Install psql if not already installed
# macOS: brew install postgresql
# Ubuntu: sudo apt-get install postgresql-client
# Windows: Download from postgresql.org

# Run schema
psql "postgresql://[your-connection-string]" -f backend/db-schema.sql
```

#### Option 3: Node.js Script

Create a script to initialize the database:

```javascript
// backend/scripts/init-database.js
import { neon } from '@neondatabase/serverless';
import fs from 'fs';
import dotenv from 'dotenv';

dotenv.config({ path: '../config/.env' });

const sql = neon(process.env.DATABASE_URL);
const schema = fs.readFileSync('./db-schema.sql', 'utf8');

async function initDatabase() {
  try {
    await sql(schema);
    console.log('✅ Database initialized successfully');
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
  }
}

initDatabase();
```

Run it:
```bash
cd backend
node scripts/init-database.js
```

---

### Backend Setup

#### Step 1: Install Dependencies

```bash
cd final/backend
npm install
```

This will install:
- express (4.18.2)
- cors (2.8.5)
- dotenv (16.3.1)
- jsonwebtoken (9.0.2)
- bcrypt (5.1.1)
- pg (8.11.3)
- @neondatabase/serverless (0.9.0)
- openai (6.2.0)
- @google/generative-ai (0.21.0)
- uuid (9.0.1)
- express-validator (7.0.1)
- helmet (7.1.0)
- express-rate-limit (7.1.5)
- ws (8.16.0)

#### Step 2: Verify Installation

```bash
# Check if node_modules exists
ls -la node_modules

# Verify package.json
cat package.json
```

#### Step 3: Test Backend

```bash
# Start the server
npm start

# You should see:
# 🚀 Server running on http://localhost:3000
# 📊 Database connected
# 🤖 AI providers initialized
# 🔌 MCP servers started on ports 3001, 3002, 3003
```

#### Step 4: Test Health Endpoint

In a new terminal:
```bash
curl http://localhost:3000/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "2025-10-08T10:00:00.000Z",
  "uptime": 5.123,
  "database": "connected",
  "ai_providers": {
    "openai": "configured",
    "gemini": "configured"
  }
}
```

---

### Frontend Setup

The frontend requires no build step and runs directly in the browser.

#### Step 1: Verify Files

```bash
cd final
ls -la

# You should see:
# index.html
# css/
# js/
# backend/
# config/
```

#### Step 2: Serve Frontend

**Option 1: Python HTTP Server (Recommended)**
```bash
python -m http.server 8080
```

**Option 2: Node.js http-server**
```bash
npx http-server -p 8080
```

**Option 3: VS Code Live Server**
1. Install "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"

#### Step 3: Open in Browser

Navigate to:
```
http://localhost:8080
```

You should see the Martin AI Assistant login page.

---

## Running the Application

### Development Mode

**Terminal 1: Backend**
```bash
cd final/backend
npm run dev  # Auto-reload on changes
```

**Terminal 2: Frontend**
```bash
cd final
python -m http.server 8080
```

**Terminal 3: Logs (Optional)**
```bash
cd final/backend
tail -f logs/app.log  # If logging to file
```

### Production Mode

```bash
cd final/backend
NODE_ENV=production npm start
```

### Using the Application

#### 1. Register an Account

1. Open http://localhost:8080
2. Click "Sign Up"
3. Enter:
   - Email: `test@example.com`
   - Password: `password123` (min 8 characters)
   - Phone: `+1234567890` (optional)
4. Click "Create Account"

#### 2. Explore the Dashboard

After registration, you'll see:
- **Left Column**: User info, task lists, briefing
- **Center Column**: Calendar, reminders
- **Right Column**: Shortcuts, inbox preview

#### 3. Create a Task

1. Click "+ Add Task"
2. Enter task title: "Buy groceries"
3. Select list: "Personal"
4. Click "Add Task"

#### 4. Chat with Martin

1. Type: "Add buy milk to my shopping list"
2. Press Enter
3. Martin will respond and create the task

#### 5. Schedule an Event

1. Click "+ Add Event" in calendar
2. Enter:
   - Title: "Team Meeting"
   - Start: Tomorrow at 2:00 PM
   - End: Tomorrow at 3:00 PM
   - Location: "Conference Room A"
3. Click "Add Event"

#### 6. Configure Settings

1. Click the gear icon (⚙️) in user profile
2. Navigate through tabs:
   - **Profile**: Update email, phone, password
   - **AI Config**: Select provider, model, response style
   - **Integrations**: Manage connected accounts
   - **Notifications**: Configure notification preferences
   - **Appearance**: Theme settings

---

## API Configuration

### Rate Limiting

Configure in `.env`:
```env
RATE_LIMIT_MAX=100          # Max requests per window
RATE_LIMIT_WINDOW_MS=15     # Window duration in minutes
```

Adjust based on your needs:
- **Development**: 100 requests / 15 minutes
- **Production**: 50 requests / 15 minutes (more restrictive)
- **High Traffic**: Use Redis-based rate limiting

### CORS Configuration

Configure allowed origins in `.env`:
```env
CORS_ORIGINS=http://localhost:3000,http://localhost:8080,https://yourdomain.com
```

**Important**: In production, only allow your actual domain.

### Security Settings

#### JWT Configuration

```env
JWT_SECRET=your-super-secret-key-min-32-characters
JWT_EXPIRES_IN=7d  # Token expiration
```

**Recommendations:**
- **Development**: 7 days
- **Production**: 1 day or less
- **High Security**: 1 hour with refresh tokens

#### Password Requirements

Currently: Minimum 8 characters

To add more requirements, edit `backend/middleware/validation.js`:
```javascript
body('password')
  .isLength({ min: 8 })
  .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/)
  .withMessage('Password must contain uppercase, lowercase, number, and special character')
```

### AI Provider Configuration

#### OpenAI Settings

```env
OPENAI_API_KEY=sk-proj-xxxxx
OPENAI_MODEL=gpt-4o                # or gpt-4o-mini for lower cost
OPENAI_MAX_TOKENS=4096             # Max response length
OPENAI_TEMPERATURE=0.7             # Creativity (0-2)
```

**Models:**
- `gpt-4o` - Best reasoning, higher cost
- `gpt-4o-mini` - Good balance, lower cost
- `gpt-4-turbo` - Previous generation

#### Gemini Settings

```env
GEMINI_API_KEY=AIzaSyxxxxx
GEMINI_MODEL=gemini-2.0-flash-exp  # Experimental, fast
GEMINI_TEMPERATURE=0.7             # Creativity (0-2)
GEMINI_MAX_TOKENS=8192             # Max response length
```

**Models:**
- `gemini-2.0-flash-exp` - Fastest, experimental
- `gemini-1.5-pro` - Stable, production-ready
- `gemini-1.5-flash` - Fast, stable

#### AI Orchestration

```env
DEFAULT_AI_PROVIDER=gemini         # Default provider
AI_ROUTING_STRATEGY=complexity     # 'complexity' or 'fixed'
AI_COMPLEXITY_THRESHOLD=7          # Threshold for OpenAI (0-10)
```

**Strategies:**
- `complexity` - Route based on message complexity
- `fixed` - Always use default provider

**Threshold:**
- Lower (5) - Use OpenAI more often (higher cost, better quality)
- Higher (8) - Use Gemini more often (lower cost, faster)

### MCP Configuration

```env
MCP_ENABLED=true               # Enable/disable MCP servers
MCP_CALENDAR_PORT=3001         # Calendar server port
MCP_TASKS_PORT=3002            # Tasks server port
MCP_EMAIL_PORT=3003            # Email server port
```

**Note**: Ensure these ports are not in use by other applications.

### Feature Flags

Enable/disable features for testing:

```env
FEATURE_AI_CHAT=true
FEATURE_TASK_MANAGEMENT=true
FEATURE_CALENDAR=true
FEATURE_EMAIL=true
FEATURE_REMINDERS=true
FEATURE_SHORTCUTS=true
FEATURE_BRIEFINGS=true
```

---

## Testing

### Manual Testing

#### Test Authentication

```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "phone": "+1234567890"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'

# Save the token from the response
TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

# Get current user
curl http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer $TOKEN"
```

#### Test Tasks

```bash
# Create task
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "priority": "high"
  }'

# List tasks
curl http://localhost:3000/api/tasks \
  -H "Authorization: Bearer $TOKEN"

# Complete task
curl -X POST http://localhost:3000/api/tasks/TASK_ID/complete \
  -H "Authorization: Bearer $TOKEN"
```

#### Test AI Chat

```bash
# Send message
curl -X POST http://localhost:3000/api/chat/message \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "message": "Add buy milk to my shopping list"
  }'

# Test AI providers
curl -X POST http://localhost:3000/api/chat/test \
  -H "Authorization: Bearer $TOKEN"
```

#### Test Calendar

```bash
# Create event
curl -X POST http://localhost:3000/api/calendar/events \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "title": "Team Meeting",
    "start_time": "2025-10-10T14:00:00Z",
    "end_time": "2025-10-10T15:00:00Z",
    "location": "Conference Room A"
  }'

# List events
curl "http://localhost:3000/api/calendar/events?start_date=2025-10-01&end_date=2025-10-31" \
  -H "Authorization: Bearer $TOKEN"
```

### Automated Testing

Create test scripts:

```javascript
// backend/tests/api.test.js
import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../server.js';

describe('Authentication', () => {
  it('should register a new user', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'test@example.com',
        password: 'password123'
      });
    
    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.token).toBeDefined();
  });
});
```

Run tests:
```bash
npm test
```

---

## Troubleshooting

### Common Issues

#### Issue: Backend won't start

**Error**: `Error: Cannot find module 'express'`

**Solution**:
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

---

#### Issue: Database connection failed

**Error**: `Error: connect ECONNREFUSED` or `Connection timeout`

**Solutions**:

1. **Verify connection string**:
   ```bash
   echo $DATABASE_URL
   # Should show: postgresql://user:pass@host/db?sslmode=require
   ```

2. **Check Neon dashboard**:
   - Go to https://console.neon.tech/
   - Verify project is active
   - Check connection string is correct

3. **Test connection**:
   ```bash
   psql "$DATABASE_URL" -c "SELECT 1"
   ```

4. **Check SSL mode**:
   - Ensure connection string ends with `?sslmode=require`

5. **Firewall/Network**:
   - Check if your network blocks PostgreSQL port (5432)
   - Try from a different network

---

#### Issue: AI providers not working

**Error**: `Error: Invalid API key` or `401 Unauthorized`

**Solutions**:

1. **Verify API keys**:
   ```bash
   # Check if keys are set
   grep -E "OPENAI_API_KEY|GEMINI_API_KEY" config/.env
   ```

2. **Test OpenAI key**:
   ```bash
   curl https://api.openai.com/v1/models \
     -H "Authorization: Bearer $OPENAI_API_KEY"
   ```

3. **Test Gemini key**:
   ```bash
   curl "https://generativelanguage.googleapis.com/v1beta/models?key=$GEMINI_API_KEY"
   ```

4. **Check quotas**:
   - OpenAI: https://platform.openai.com/account/usage
   - Gemini: https://console.cloud.google.com/apis/api/generativelanguage.googleapis.com/quotas

5. **Regenerate keys**:
   - If keys are invalid, generate new ones
   - Update `.env` file

---

#### Issue: Port already in use

**Error**: `Error: listen EADDRINUSE: address already in use :::3000`

**Solutions**:

1. **Find process using port**:
   ```bash
   # macOS/Linux
   lsof -ti:3000
   
   # Windows
   netstat -ano | findstr :3000
   ```

2. **Kill process**:
   ```bash
   # macOS/Linux
   kill -9 $(lsof -ti:3000)
   
   # Windows
   taskkill /PID <PID> /F
   ```

3. **Use different port**:
   ```env
   # In .env
   PORT=3001
   ```

---

#### Issue: Frontend can't connect to backend

**Error**: `Failed to fetch` or `CORS error`

**Solutions**:

1. **Verify backend is running**:
   ```bash
   curl http://localhost:3000/health
   ```

2. **Check CORS settings**:
   ```env
   # In .env
   CORS_ORIGINS=http://localhost:8080,http://127.0.0.1:8080
   ```

3. **Update API_BASE_URL**:
   ```javascript
   // In js/api.js
   const API_BASE_URL = 'http://localhost:3000';
   ```

4. **Check browser console**:
   - Open DevTools (F12)
   - Look for error messages
   - Check Network tab for failed requests

---

#### Issue: JWT token expired

**Error**: `401 Unauthorized: Token expired`

**Solutions**:

1. **Clear localStorage**:
   ```javascript
   // In browser console
   localStorage.clear();
   ```

2. **Login again**:
   - Refresh page
   - Login with credentials

3. **Increase token expiration**:
   ```env
   # In .env
   JWT_EXPIRES_IN=30d  # 30 days
   ```

---

#### Issue: MCP servers not starting

**Error**: `MCP server failed to start on port 3001`

**Solutions**:

1. **Check if ports are available**:
   ```bash
   lsof -ti:3001
   lsof -ti:3002
   lsof -ti:3003
   ```

2. **Use different ports**:
   ```env
   # In .env
   MCP_CALENDAR_PORT=4001
   MCP_TASKS_PORT=4002
   MCP_EMAIL_PORT=4003
   ```

3. **Disable MCP temporarily**:
   ```env
   # In .env
   MCP_ENABLED=false
   ```

---

#### Issue: Database queries are slow

**Solutions**:

1. **Check indexes**:
   ```sql
   SELECT * FROM pg_indexes WHERE schemaname = 'public';
   ```

2. **Analyze query performance**:
   ```sql
   EXPLAIN ANALYZE SELECT * FROM tasks WHERE user_id = 'uuid';
   ```

3. **Add missing indexes**:
   ```sql
   CREATE INDEX idx_tasks_user_id ON tasks(user_id);
   ```

4. **Use Neon's query insights**:
   - Go to Neon Console
   - Check "Monitoring" tab
   - Review slow queries

---

#### Issue: High API costs

**Solutions**:

1. **Use Gemini more**:
   ```env
   DEFAULT_AI_PROVIDER=gemini
   AI_COMPLEXITY_THRESHOLD=8  # Higher threshold
   ```

2. **Enable response caching**:
   ```javascript
   // In backend/agents/orchestrator.js
   const cache = new Map();
   // Cache responses for identical queries
   ```

3. **Reduce max tokens**:
   ```env
   OPENAI_MAX_TOKENS=2048  # Lower limit
   GEMINI_MAX_TOKENS=4096
   ```

4. **Monitor usage**:
   - OpenAI: https://platform.openai.com/account/usage
   - Gemini: https://console.cloud.google.com/apis/api/generativelanguage.googleapis.com/quotas

---

### Getting Help

If you're still experiencing issues:

1. **Check logs**:
   ```bash
   # Backend logs
   cd backend
   npm start
   # Look for error messages
   ```

2. **Enable debug mode**:
   ```env
   DEBUG=true
   LOG_LEVEL=debug
   ```

3. **Check documentation**:
   - [README.md](./README.md)
   - [ARCHITECTURE.md](./ARCHITECTURE.md)
   - [Backend README](./backend/README.md)
   - [Config README](./config/README.md)

4. **Review API documentation**:
   ```
   http://localhost:3000/api
   ```

5. **Check external service status**:
   - OpenAI: https://status.openai.com/
   - Neon: https://neon.tech/status
   - Google Cloud: https://status.cloud.google.com/

---

## Production Deployment

### Pre-Deployment Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Use strong JWT secret (32+ characters)
- [ ] Configure production database
- [ ] Set proper CORS origins (your domain only)
- [ ] Enable HTTPS
- [ ] Set up monitoring and logging
- [ ] Configure error tracking (e.g., Sentry)
- [ ] Enable rate limiting
- [ ] Review security headers
- [ ] Set up backups
- [ ] Configure CI/CD pipeline
- [ ] Test thoroughly in staging environment

### Environment Variables for Production

```env
NODE_ENV=production
PORT=3000

# Database
DATABASE_URL=postgresql://prod-user:secure-pass@prod-host/prod-db?sslmode=require

# JWT
JWT_SECRET=very-long-random-secure-production-secret-min-32-chars
JWT_EXPIRES_IN=1d

# AI Providers
OPENAI_API_KEY=sk-prod-xxxxx
GEMINI_API_KEY=AIzaSy-prod-xxxxx

# CORS (your domain only)
CORS_ORIGINS=https://app.yourdomain.com

# Rate Limiting (more restrictive)
RATE_LIMIT_MAX=50
RATE_LIMIT_WINDOW_MS=15

# Logging
LOG_LEVEL=warn
LOG_REQUESTS=true

# Security
DEBUG=false
SIMULATE_EXTERNAL_SERVICES=false
```

### Deployment Platforms

#### Vercel (Recommended for Serverless)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   cd final
   vercel
   ```

3. Configure environment variables in Vercel dashboard

4. Set up custom domain

#### Railway

1. Install Railway CLI:
   ```bash
   npm install -g @railway/cli
   ```

2. Login:
   ```bash
   railway login
   ```

3. Deploy:
   ```bash
   cd final/backend
   railway up
   ```

4. Configure environment variables in Railway dashboard

#### Render

1. Create account at https://render.com/
2. Connect GitHub repository
3. Create new Web Service
4. Configure:
   - Build Command: `cd backend && npm install`
   - Start Command: `cd backend && npm start`
5. Add environment variables
6. Deploy

#### Docker

Create `Dockerfile`:
```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY backend/package*.json ./
RUN npm install --production

COPY backend/ ./
COPY config/.env ./

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t martin-assistant .
docker run -p 3000:3000 --env-file config/.env martin-assistant
```

### Post-Deployment

1. **Test all endpoints**:
   ```bash
   curl https://api.yourdomain.com/health
   ```

2. **Monitor logs**:
   - Set up log aggregation (e.g., Logtail, Papertrail)
   - Monitor error rates

3. **Set up alerts**:
   - Uptime monitoring (e.g., UptimeRobot)
   - Error tracking (e.g., Sentry)
   - Performance monitoring (e.g., New Relic)

4. **Configure backups**:
   - Neon automatic backups (enabled by default)
   - Export database regularly

5. **SSL/TLS**:
   - Use Let's Encrypt for free SSL
   - Configure HTTPS redirect

6. **CDN** (optional):
   - Use Cloudflare for frontend assets
   - Improve global performance

---

## Conclusion

You should now have a fully functional Martin AI Assistant running locally. The application demonstrates:

- ✅ AI-powered personal assistant
- ✅ Task and calendar management
- ✅ Natural language interaction
- ✅ Dual AI provider support (OpenAI + Gemini)
- ✅ Model Context Protocol integration
- ✅ Secure authentication
- ✅ Responsive web interface

For architecture details, see [ARCHITECTURE.md](./ARCHITECTURE.md).  
For quick reference, see [README.md](./README.md).

**Next Steps:**
1. Explore the application
2. Try different AI commands
3. Customize settings
4. Extend with new features (see ARCHITECTURE.md)

---

*Last Updated: October 8, 2025*
