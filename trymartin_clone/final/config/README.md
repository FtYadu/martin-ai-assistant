# Configuration Guide

This directory contains configuration files for the Martin AI Assistant backend.

## Quick Start

1. **Copy the environment template:**
   ```bash
   cp .env.example .env
   ```

2. **Fill in required values in `.env`:**
   - `DATABASE_URL` - Your Neon PostgreSQL connection string
   - `JWT_SECRET` - A secure random string for JWT signing
   - `OPENAI_API_KEY` - Your OpenAI API key (optional but recommended)
   - `GEMINI_API_KEY` - Your Google Gemini API key (optional but recommended)

3. **Start the server:**
   ```bash
   cd ../backend
   npm install
   npm start
   ```

## Required Configuration

### Database (Neon PostgreSQL)

1. **Create a Neon account:** https://console.neon.tech/
2. **Create a new project**
3. **Copy the connection string** from the dashboard
4. **Set in `.env`:**
   ```
   DATABASE_URL=postgresql://user:password@ep-xxx.us-east-2.aws.neon.tech/neondb?sslmode=require
   ```

### JWT Secret

Generate a secure random string for JWT token signing:

```bash
# Using OpenSSL
openssl rand -base64 32

# Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Set in `.env`:
```
JWT_SECRET=your-generated-secret-here
```

## Optional Configuration

### OpenAI API

1. **Get API key:** https://platform.openai.com/api-keys
2. **Set in `.env`:**
   ```
   OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   OPENAI_MODEL=gpt-4o
   ```

**Note:** OpenAI is used for complex, multi-step tasks requiring advanced reasoning.

### Google Gemini API

1. **Get API key:** https://ai.google.dev/gemini-api/docs/api-key
2. **Set in `.env`:**
   ```
   GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
   GEMINI_MODEL=gemini-2.0-flash-exp
   ```

**Note:** Gemini is used for quick responses and natural language understanding.

## AI Orchestration

The system can route requests between OpenAI and Gemini based on complexity:

```env
# Default provider when routing is not used
DEFAULT_AI_PROVIDER=gemini

# Routing strategy: 'complexity' or 'fixed'
AI_ROUTING_STRATEGY=complexity

# Complexity threshold (0-10): Tasks above this use OpenAI
AI_COMPLEXITY_THRESHOLD=7
```

**Routing Strategies:**
- `complexity`: Automatically routes based on message complexity analysis
- `fixed`: Always uses the default provider

## Model Context Protocol (MCP)

MCP servers provide standardized tool integration:

```env
MCP_ENABLED=true
MCP_CALENDAR_PORT=3001
MCP_TASKS_PORT=3002
MCP_EMAIL_PORT=3003
```

## CORS Configuration

Configure allowed origins for frontend access:

```env
CORS_ORIGINS=http://localhost:3000,http://localhost:8080
```

## Rate Limiting

Protect your API from abuse:

```env
RATE_LIMIT_MAX=100          # Max requests per window
RATE_LIMIT_WINDOW_MS=15     # Window duration in minutes
```

## Environment Variables Reference

### Server
- `NODE_ENV` - Environment (development/production)
- `PORT` - Server port (default: 3000)
- `HOST` - Server host (default: localhost)

### Database
- `DATABASE_URL` - Neon PostgreSQL connection string (required)
- `DATABASE_SSL` - Enable SSL (default: true)
- `LOG_SQL_QUERIES` - Log SQL queries (default: false)

### Authentication
- `JWT_SECRET` - JWT signing secret (required)
- `JWT_EXPIRES_IN` - Token expiration (default: 7d)

### OpenAI
- `OPENAI_API_KEY` - OpenAI API key
- `OPENAI_MODEL` - Model to use (default: gpt-4o)
- `OPENAI_MAX_TOKENS` - Max tokens (default: 4096)
- `OPENAI_TEMPERATURE` - Temperature (default: 0.7)

### Gemini
- `GEMINI_API_KEY` - Google Gemini API key
- `GEMINI_MODEL` - Model to use (default: gemini-2.0-flash-exp)
- `GEMINI_MAX_TOKENS` - Max tokens (default: 8192)
- `GEMINI_TEMPERATURE` - Temperature (default: 0.7)

### AI Orchestration
- `DEFAULT_AI_PROVIDER` - Default provider (openai/gemini)
- `AI_ROUTING_STRATEGY` - Routing strategy (complexity/fixed)
- `AI_COMPLEXITY_THRESHOLD` - Complexity threshold (0-10)

### MCP
- `MCP_ENABLED` - Enable MCP servers (default: true)
- `MCP_CALENDAR_PORT` - Calendar server port (default: 3001)
- `MCP_TASKS_PORT` - Tasks server port (default: 3002)
- `MCP_EMAIL_PORT` - Email server port (default: 3003)

### CORS
- `CORS_ORIGINS` - Allowed origins (comma-separated)

### Rate Limiting
- `RATE_LIMIT_MAX` - Max requests per window (default: 100)
- `RATE_LIMIT_WINDOW_MS` - Window duration in minutes (default: 15)

### Logging
- `LOG_LEVEL` - Log level (error/warn/info/debug)
- `LOG_REQUESTS` - Log HTTP requests (default: true)

### Feature Flags
- `FEATURE_AI_CHAT` - Enable AI chat (default: true)
- `FEATURE_TASK_MANAGEMENT` - Enable tasks (default: true)
- `FEATURE_CALENDAR` - Enable calendar (default: true)
- `FEATURE_EMAIL` - Enable email (default: true)
- `FEATURE_REMINDERS` - Enable reminders (default: true)
- `FEATURE_SHORTCUTS` - Enable shortcuts (default: true)
- `FEATURE_BRIEFINGS` - Enable briefings (default: true)

### Development
- `DEBUG` - Enable debug mode (default: false)
- `SIMULATE_EXTERNAL_SERVICES` - Simulate integrations (default: true)

## Security Best Practices

1. **Never commit `.env` file** - It's in `.gitignore` by default
2. **Use strong JWT secrets** - At least 32 characters, randomly generated
3. **Rotate API keys regularly** - Especially in production
4. **Use environment-specific configs** - Different keys for dev/staging/prod
5. **Enable rate limiting** - Protect against abuse
6. **Use HTTPS in production** - Never send credentials over HTTP

## Troubleshooting

### Database Connection Issues
- Verify your Neon connection string is correct
- Check if your IP is whitelisted in Neon dashboard
- Ensure SSL mode is enabled (`?sslmode=require`)

### AI Provider Issues
- Verify API keys are correct and active
- Check API key permissions and quotas
- Review rate limits for your API tier

### MCP Server Issues
- Ensure ports are not already in use
- Check firewall settings
- Verify WebSocket support

## Support

For issues or questions:
- Check the main README.md in the backend directory
- Review the API documentation at `/api`
- Check logs for detailed error messages

## Production Deployment

When deploying to production:

1. Set `NODE_ENV=production`
2. Use strong, unique secrets
3. Enable HTTPS
4. Configure proper CORS origins
5. Set up monitoring and logging
6. Use environment variables (not `.env` file)
7. Enable rate limiting
8. Review security headers (Helmet configuration)

## Example Production Configuration

```env
NODE_ENV=production
PORT=3000
DATABASE_URL=postgresql://prod-user:secure-password@prod-host/prod-db?sslmode=require
JWT_SECRET=very-long-random-secure-production-secret
OPENAI_API_KEY=sk-prod-xxxxx
GEMINI_API_KEY=AIzaSy-prod-xxxxx
CORS_ORIGINS=https://app.yourdomain.com
RATE_LIMIT_MAX=50
LOG_LEVEL=warn
DEBUG=false
```
