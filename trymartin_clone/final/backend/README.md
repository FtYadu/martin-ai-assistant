# Martin AI Assistant - Backend API

Complete backend implementation for the Martin AI Assistant with Neon database, JWT authentication, OpenAI Agents API, Google Gemini API, and Model Context Protocol (MCP) integration.

## 🚀 Features

- **RESTful API** - Express.js server with comprehensive endpoints
- **Neon PostgreSQL** - Serverless database with optimized queries
- **JWT Authentication** - Secure token-based authentication with bcrypt
- **AI Orchestration** - Intelligent routing between OpenAI and Gemini
- **OpenAI Agents API** - Latest Responses API (SDK v6.2.0)
- **Google Gemini API** - Gemini 2.5 Pro/Flash models with multi-modal support
- **Model Context Protocol** - JSON-RPC 2.0 compliant MCP servers
- **Rate Limiting** - Protection against API abuse
- **Request Validation** - Input validation with express-validator
- **Error Handling** - Centralized error handling middleware
- **CORS Support** - Configurable cross-origin resource sharing

## 📋 Prerequisites

- **Node.js** >= 20.0.0
- **npm** or **yarn**
- **Neon PostgreSQL** account and database
- **OpenAI API key** (optional but recommended)
- **Google Gemini API key** (optional but recommended)

## 🛠️ Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   ```bash
   cd ../config
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Initialize database:**
   - Run the SQL schema from `db-schema.sql` in your Neon console
   - Or use a database migration tool

4. **Start the server:**
   ```bash
   npm start
   ```

   For development with auto-reload:
   ```bash
   npm run dev
   ```

## 📁 Project Structure

```
backend/
├── server.js                 # Main Express server
├── database.js              # Neon database connection and queries
├── auth.js                  # JWT authentication logic
├── db-schema.sql            # Complete database schema
├── package.json             # Dependencies and scripts
├── routes/                  # API route handlers
│   ├── auth-routes.js       # Authentication endpoints
│   ├── tasks-routes.js      # Task management endpoints
│   ├── calendar-routes.js   # Calendar endpoints
│   ├── chat-routes.js       # AI chat endpoints
│   ├── settings-routes.js   # Settings endpoints
│   └── reminders-routes.js  # Reminders endpoints
├── agents/                  # AI agent implementations
│   ├── openai-agent.js      # OpenAI Agents API integration
│   ├── gemini-agent.js      # Google Gemini API integration
│   ├── orchestrator.js      # AI orchestration logic
│   ├── mcp-calendar.js      # Calendar MCP server
│   ├── mcp-tasks.js         # Tasks MCP server
│   └── mcp-email.js         # Email MCP server
└── middleware/              # Express middleware
    ├── auth-middleware.js   # Authentication middleware
    ├── validation.js        # Request validation
    └── error-handler.js     # Error handling
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Tasks
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `POST /api/tasks/:id/complete` - Complete task

### Lists
- `GET /api/lists` - Get all lists
- `POST /api/lists` - Create list
- `PUT /api/lists/:id` - Update list
- `DELETE /api/lists/:id` - Delete list

### Calendar
- `GET /api/calendar/events` - Get events (requires start_date, end_date)
- `POST /api/calendar/events` - Create event
- `PUT /api/calendar/events/:id` - Update event
- `DELETE /api/calendar/events/:id` - Delete event

### Chat (AI)
- `POST /api/chat/message` - Send message to AI
- `GET /api/chat/history` - Get conversation history
- `DELETE /api/chat/history` - Clear history
- `GET /api/chat/providers` - Get AI provider status
- `POST /api/chat/test` - Test AI providers

### Reminders
- `GET /api/reminders` - Get all reminders
- `POST /api/reminders` - Create reminder
- `PUT /api/reminders/:id` - Update reminder
- `DELETE /api/reminders/:id` - Delete reminder
- `POST /api/reminders/:id/complete` - Complete reminder

### Settings
- `GET /api/settings` - Get user settings
- `PUT /api/settings` - Update settings
- `GET /api/settings/integrations` - Get connected accounts
- `POST /api/settings/integrations` - Add integration
- `DELETE /api/settings/integrations/:id` - Remove integration
- `GET /api/settings/api-keys` - Get API key status

### System
- `GET /health` - Health check
- `GET /api` - API information

## 🤖 AI Orchestration

The system intelligently routes requests between OpenAI and Gemini based on task complexity:

### Complexity-Based Routing

```javascript
// Messages are analyzed for complexity (0-10 scale)
// High complexity (≥7) → OpenAI (better reasoning)
// Low complexity (<7) → Gemini (faster, cheaper)
```

**Complexity Factors:**
- Message length
- Multi-step indicators
- Reasoning requirements
- Technical terminology
- Conditional logic

### Configuration

```env
DEFAULT_AI_PROVIDER=gemini
AI_ROUTING_STRATEGY=complexity
AI_COMPLEXITY_THRESHOLD=7
```

### Provider Capabilities

**OpenAI (GPT-4o):**
- Complex multi-step tasks
- Advanced reasoning
- Function calling
- Long-form content generation

**Gemini (2.0 Flash):**
- Quick responses
- Natural language understanding
- Multi-modal inputs (text + images)
- Fast inference

## 🔐 Authentication

JWT-based authentication with bcrypt password hashing:

```javascript
// Register
POST /api/auth/register
{
  "email": "user@example.com",
  "password": "securepassword",
  "phone": "+1234567890"
}

// Login
POST /api/auth/login
{
  "email": "user@example.com",
  "password": "securepassword"
}

// Use token in subsequent requests
Authorization: Bearer <token>
```

## 🗄️ Database Schema

13 tables with comprehensive relationships:

- **users** - User accounts and profiles
- **sessions** - JWT token management
- **connected_accounts** - External integrations
- **lists** - Task categories
- **tasks** - To-do items
- **reminders** - User reminders
- **calendar_events** - Calendar entries
- **emails** - Cached emails
- **shortcuts** - Quick actions
- **briefings** - AI-generated summaries
- **conversations** - Chat history
- **agent_actions** - AI action logging

See `db-schema.sql` for complete schema.

## 🔌 Model Context Protocol (MCP)

Three MCP servers implementing JSON-RPC 2.0:

### Calendar MCP Server (Port 3001)
- `list_events` - List calendar events
- `create_event` - Create new event
- `update_event` - Update existing event
- `delete_event` - Delete event

### Tasks MCP Server (Port 3002)
- `list_tasks` - List tasks
- `create_task` - Create new task
- `update_task` - Update existing task
- `delete_task` - Delete task
- `complete_task` - Mark as completed
- `list_lists` - List task lists
- `create_list` - Create new list

### Email MCP Server (Port 3003)
- `list_emails` - List emails
- `send_email` - Send email (simulated)
- `search_emails` - Search emails
- `mark_as_read` - Mark as read
- `star_email` - Star/unstar email

### MCP Protocol

All servers follow JSON-RPC 2.0 specification:

```json
{
  "jsonrpc": "2.0",
  "method": "tools/call",
  "params": {
    "name": "create_task",
    "arguments": {
      "user_id": "uuid",
      "title": "Task title"
    }
  },
  "id": 1
}
```

## 🧪 Testing

### Health Check
```bash
curl http://localhost:3000/health
```

### Test Authentication
```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Test AI Chat
```bash
curl -X POST http://localhost:3000/api/chat/message \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"message":"Hello, what can you help me with?"}'
```

### Test AI Providers
```bash
curl -X POST http://localhost:3000/api/chat/test \
  -H "Authorization: Bearer <token>"
```

## 🔧 Configuration

See `../config/README.md` for detailed configuration guide.

### Minimum Required Configuration

```env
DATABASE_URL=postgresql://user:pass@host/db
JWT_SECRET=your-secret-key
```

### Recommended Configuration

```env
DATABASE_URL=postgresql://user:pass@host/db
JWT_SECRET=your-secret-key
OPENAI_API_KEY=sk-proj-xxxxx
GEMINI_API_KEY=AIzaSyxxxxx
```

## 📊 Logging

The server logs:
- HTTP requests (method, path, status, duration)
- Database queries (if enabled)
- AI agent actions (stored in database)
- Errors with stack traces (development only)

Configure logging:
```env
LOG_LEVEL=info
LOG_REQUESTS=true
LOG_SQL_QUERIES=false
```

## 🛡️ Security Features

- **Helmet.js** - Security headers
- **CORS** - Configurable origins
- **Rate Limiting** - Request throttling
- **JWT** - Secure token authentication
- **bcrypt** - Password hashing (10 rounds)
- **Input Validation** - express-validator
- **SQL Injection Protection** - Parameterized queries
- **Error Sanitization** - No sensitive data in responses

## 🚀 Deployment

### Environment Setup

1. Set `NODE_ENV=production`
2. Use strong JWT secret
3. Configure production database
4. Set proper CORS origins
5. Enable HTTPS
6. Configure monitoring

### Recommended Platforms

- **Vercel** - Serverless deployment
- **Railway** - Full-stack deployment
- **Render** - Container deployment
- **AWS/GCP/Azure** - Cloud deployment

### Database Migration

Run `db-schema.sql` in your Neon console or use a migration tool:

```bash
psql $DATABASE_URL -f db-schema.sql
```

## 🐛 Troubleshooting

### Database Connection Failed
- Verify `DATABASE_URL` is correct
- Check Neon dashboard for connection string
- Ensure SSL mode is enabled

### AI Provider Not Working
- Verify API keys are set correctly
- Check API key permissions and quotas
- Review rate limits for your tier

### Port Already in Use
- Change `PORT` in `.env`
- Kill process using the port: `lsof -ti:3000 | xargs kill`

### MCP Servers Not Starting
- Check if ports are available
- Verify `MCP_ENABLED=true`
- Review WebSocket support

## 📚 API Documentation

Full API documentation available at:
```
http://localhost:3000/api
```

## 🤝 Contributing

1. Follow existing code structure
2. Add validation for new endpoints
3. Include error handling
4. Update documentation
5. Test thoroughly

## 📄 License

MIT License - See LICENSE file for details

## 🔗 Related Documentation

- [Configuration Guide](../config/README.md)
- [Database Schema](db-schema.sql)
- [OpenAI API Docs](https://platform.openai.com/docs)
- [Gemini API Docs](https://ai.google.dev/gemini-api/docs)
- [MCP Specification](https://modelcontextprotocol.io)
- [Neon Docs](https://neon.tech/docs)

## 📞 Support

For issues or questions:
- Check logs for detailed error messages
- Review configuration in `.env`
- Verify all required services are running
- Check API endpoint documentation

---

**Built with:** Node.js, Express, Neon PostgreSQL, OpenAI SDK v6.2.0, Google Generative AI, WebSocket, JWT, bcrypt
