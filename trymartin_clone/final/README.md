# Martin AI Assistant

A modern, AI-powered personal assistant web application featuring intelligent task management, calendar scheduling, reminders, and natural language interaction powered by OpenAI and Google Gemini.

## 🌟 Overview

Martin AI Assistant is a functional prototype demonstrating advanced AI orchestration, Model Context Protocol (MCP) integration, and serverless database architecture. Built with modern web technologies, it provides a responsive, intuitive interface for managing your daily productivity tasks through both traditional UI interactions and natural language commands.

**Live Demo:** Open `index.html` in your browser after setup  
**Documentation:** See [ARCHITECTURE.md](./ARCHITECTURE.md) and [SETUP.md](./SETUP.md)  
**License:** MIT

## ✨ Key Features

### 🤖 AI-Powered Intelligence
- **Dual AI Provider Support**: Intelligent routing between OpenAI GPT-4o and Google Gemini 2.0 Flash
- **Natural Language Processing**: Create tasks, schedule events, and set reminders through conversation
- **Smart Orchestration**: Complexity-based routing for optimal performance and cost
- **Context-Aware Responses**: Maintains conversation history and user context

### 📋 Task Management
- Create, organize, and complete tasks across custom lists
- AI-powered task creation from natural language
- Priority levels and due date tracking
- Visual checkbox indicators and list organization

### 📅 Calendar Integration
- Week and month calendar views
- Event creation with time, location, and attendees
- Conflict detection via MCP
- Natural language event scheduling

### ⏰ Smart Reminders
- Time-based reminder system
- AI-assisted reminder creation
- Notification support
- Completion tracking

### 💬 Conversational Interface
- Natural language chat with Martin AI
- Intent recognition and action execution
- Chat history persistence
- Typing indicators and real-time responses

### ⚙️ Comprehensive Settings
- AI provider configuration (OpenAI/Gemini)
- Model selection and response style
- Integration management
- Notification preferences
- Theme customization

### 🔌 Model Context Protocol (MCP)
- JSON-RPC 2.0 compliant MCP servers
- Calendar, Tasks, and Email tool integration
- Standardized tool discovery and invocation
- WebSocket-based communication

### 🔐 Secure Authentication
- JWT-based authentication
- bcrypt password hashing
- Session management
- Profile management

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend (Browser)                       │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │Dashboard │  │   Chat   │  │ Settings │  │   Auth   │   │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘   │
│       │             │              │              │          │
│       └─────────────┴──────────────┴──────────────┘          │
│                          │                                    │
│                    ┌─────▼─────┐                            │
│                    │  API.js   │                            │
│                    └─────┬─────┘                            │
└──────────────────────────┼──────────────────────────────────┘
                           │ HTTP/REST
┌──────────────────────────▼──────────────────────────────────┐
│                  Backend API (Node.js/Express)               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Auth    │  │  Tasks   │  │ Calendar │  │   Chat   │   │
│  │ Routes   │  │  Routes  │  │  Routes  │  │  Routes  │   │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘   │
│       │             │              │              │          │
│  ┌────▼─────────────▼──────────────▼──────────────▼─────┐  │
│  │              AI Orchestrator                          │  │
│  │  ┌──────────────┐         ┌──────────────┐          │  │
│  │  │ OpenAI Agent │         │ Gemini Agent │          │  │
│  │  │   (GPT-4o)   │         │ (2.0 Flash)  │          │  │
│  │  └──────────────┘         └──────────────┘          │  │
│  └───────────────────────┬───────────────────────────────┘  │
│                          │                                   │
│  ┌───────────────────────▼───────────────────────────────┐  │
│  │         Model Context Protocol (MCP) Servers          │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐           │  │
│  │  │ Calendar │  │  Tasks   │  │  Email   │           │  │
│  │  │   MCP    │  │   MCP    │  │   MCP    │           │  │
│  │  └──────────┘  └──────────┘  └──────────┘           │  │
│  └───────────────────────┬───────────────────────────────┘  │
└──────────────────────────┼──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│              Neon PostgreSQL Database                        │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐   │
│  │Users │ │Tasks │ │Events│ │Emails│ │Chats │ │ ...  │   │
│  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘   │
└─────────────────────────────────────────────────────────────┘
```

For detailed architecture information, see [ARCHITECTURE.md](./ARCHITECTURE.md).

## 🚀 Quick Start

### Prerequisites
- **Node.js** >= 20.0.0
- **Modern web browser** (Chrome, Firefox, Safari, Edge)
- **Neon PostgreSQL** account ([Sign up free](https://console.neon.tech/))
- **OpenAI API key** (optional, [Get key](https://platform.openai.com/api-keys))
- **Google Gemini API key** (optional, [Get key](https://ai.google.dev/gemini-api/docs/api-key))

### Installation

1. **Clone or download the project**
   ```bash
   cd final
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cd ../config
   cp .env.example .env
   # Edit .env with your configuration (see SETUP.md for details)
   ```

4. **Initialize the database**
   - Log in to [Neon Console](https://console.neon.tech/)
   - Create a new project
   - Run the SQL from `backend/db-schema.sql` in the SQL Editor
   - Copy your connection string to `.env`

5. **Start the backend server**
   ```bash
   cd ../backend
   npm start
   ```
   Server will run on `http://localhost:3000`

6. **Serve the frontend**
   
   In a new terminal:
   ```bash
   cd final
   python -m http.server 8080
   ```
   Or use any static file server.

7. **Open in browser**
   ```
   http://localhost:8080
   ```

8. **Register and start using Martin!**
   - Click "Sign Up" to create an account
   - Explore the dashboard
   - Try chatting: "Add buy groceries to my shopping list"

For detailed setup instructions, see [SETUP.md](./SETUP.md).

## 📁 Project Structure

```
final/
├── README.md                    # This file
├── ARCHITECTURE.md              # Technical architecture documentation
├── SETUP.md                     # Detailed setup instructions
├── index.html                   # Main application entry point
├── css/
│   └── styles.css              # Custom styles and theme
├── js/                         # Frontend JavaScript modules
│   ├── main.js                 # Application initialization
│   ├── auth.js                 # Authentication logic
│   ├── api.js                  # API client
│   ├── dashboard.js            # Dashboard components
│   ├── chat.js                 # Chat interface
│   ├── settings.js             # Settings management
│   ├── ai-orchestrator.js      # AI coordination (frontend)
│   ├── mcp-handler.js          # MCP client implementation
│   └── utils.js                # Utility functions
├── backend/                    # Backend API server
│   ├── server.js               # Express server
│   ├── database.js             # Neon database connection
│   ├── auth.js                 # JWT authentication
│   ├── db-schema.sql           # Database schema
│   ├── package.json            # Dependencies
│   ├── routes/                 # API route handlers
│   │   ├── auth-routes.js
│   │   ├── tasks-routes.js
│   │   ├── calendar-routes.js
│   │   ├── chat-routes.js
│   │   ├── settings-routes.js
│   │   └── reminders-routes.js
│   ├── agents/                 # AI agent implementations
│   │   ├── openai-agent.js     # OpenAI integration
│   │   ├── gemini-agent.js     # Gemini integration
│   │   ├── orchestrator.js     # AI orchestration logic
│   │   ├── mcp-calendar.js     # Calendar MCP server
│   │   ├── mcp-tasks.js        # Tasks MCP server
│   │   └── mcp-email.js        # Email MCP server
│   └── middleware/             # Express middleware
│       ├── auth-middleware.js
│       ├── validation.js
│       └── error-handler.js
└── config/                     # Configuration files
    ├── config.js               # Configuration management
    ├── .env.example            # Environment template
    └── README.md               # Configuration guide
```

## 🛠️ Technology Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Tailwind CSS (CDN)
- **JavaScript (ES6+)** - Modular architecture with ES modules
- **No build step** - Runs directly in browser

### Backend
- **Node.js** (>= 20.0.0) - Runtime environment
- **Express.js** (4.18.2) - Web framework
- **Neon PostgreSQL** - Serverless database
- **@neondatabase/serverless** (0.9.0) - Neon driver

### AI & ML
- **OpenAI SDK** (6.2.0) - GPT-4o and Responses API
- **@google/generative-ai** (0.21.0) - Gemini 2.0 Flash
- **Custom AI Orchestrator** - Intelligent routing

### Authentication & Security
- **jsonwebtoken** (9.0.2) - JWT tokens
- **bcrypt** (5.1.1) - Password hashing
- **helmet** (7.1.0) - Security headers
- **express-rate-limit** (7.1.5) - Rate limiting

### Communication
- **ws** (8.16.0) - WebSocket for MCP
- **cors** (2.8.5) - Cross-origin resource sharing

### Database
- **pg** (8.11.3) - PostgreSQL client
- **Neon Serverless** - Serverless PostgreSQL

## 📖 Documentation

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - System architecture, component descriptions, data flow, AI orchestration, MCP implementation
- **[SETUP.md](./SETUP.md)** - Detailed setup instructions for all services, API configuration, troubleshooting
- **[Backend README](./backend/README.md)** - Backend API documentation, endpoints, testing
- **[Config README](./config/README.md)** - Configuration guide, environment variables

## 🔑 Key Concepts

### AI Orchestration
Martin uses intelligent routing to select the best AI provider for each task:
- **High complexity tasks** (≥7/10) → OpenAI GPT-4o (advanced reasoning)
- **Low complexity tasks** (<7/10) → Gemini 2.0 Flash (fast, cost-effective)

Complexity factors: message length, multi-step indicators, reasoning requirements, technical terminology.

### Model Context Protocol (MCP)
MCP provides standardized tool integration following JSON-RPC 2.0:
- **Calendar MCP** - Event management tools
- **Tasks MCP** - Task and list management tools
- **Email MCP** - Email operations (simulated)

### Responsive Design
- **Desktop**: Three-column layout with full features
- **Mobile**: Single-column with bottom navigation
- **Touch-optimized**: Swipe gestures and touch interactions

## 🧪 Testing

### Test the Backend API
```bash
# Health check
curl http://localhost:3000/health

# Register user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Test AI chat (use token from login)
curl -X POST http://localhost:3000/api/chat/message \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"message":"Hello Martin, add buy milk to my shopping list"}'
```

### Test AI Providers
```bash
curl -X POST http://localhost:3000/api/chat/test \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## 🔒 Security Features

- **JWT Authentication** - Secure token-based auth
- **bcrypt Password Hashing** - 10 rounds
- **Helmet.js** - Security headers
- **CORS Protection** - Configurable origins
- **Rate Limiting** - Request throttling
- **Input Validation** - express-validator
- **SQL Injection Protection** - Parameterized queries
- **Error Sanitization** - No sensitive data in responses

## 🌐 Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📱 Mobile Support

Fully responsive design optimized for:
- Touch interactions
- Bottom navigation
- Single-column layout
- Collapsible sections
- Mobile-first approach

## 🚀 Deployment

### Recommended Platforms
- **Vercel** - Serverless deployment
- **Railway** - Full-stack deployment
- **Render** - Container deployment
- **AWS/GCP/Azure** - Cloud deployment

### Production Checklist
- [ ] Set `NODE_ENV=production`
- [ ] Use strong JWT secret (32+ characters)
- [ ] Configure production database
- [ ] Set proper CORS origins
- [ ] Enable HTTPS
- [ ] Configure monitoring and logging
- [ ] Set up error tracking
- [ ] Enable rate limiting
- [ ] Review security headers

## 🐛 Troubleshooting

### Common Issues

**Backend won't start**
- Check Node.js version: `node --version` (should be >= 20.0.0)
- Verify all dependencies installed: `npm install`
- Check `.env` file exists and has required variables

**Database connection failed**
- Verify `DATABASE_URL` in `.env`
- Check Neon dashboard for connection string
- Ensure SSL mode is enabled: `?sslmode=require`

**AI providers not working**
- Verify API keys are set correctly in `.env`
- Check API key permissions and quotas
- Review rate limits for your tier
- Test with: `npm run test-ai` (if available)

**Frontend can't connect to backend**
- Verify backend is running on port 3000
- Check CORS settings in backend
- Update `API_BASE_URL` in `js/api.js` if needed

For more troubleshooting, see [SETUP.md](./SETUP.md).

## 🤝 Contributing

This is a prototype application. To extend it:

1. **Add new features** - Follow existing code structure
2. **Create custom AI agents** - See `backend/agents/` for examples
3. **Add MCP tools** - Implement JSON-RPC 2.0 servers
4. **Customize UI** - Edit `css/styles.css` and Tailwind config
5. **Extend database** - Add tables to `db-schema.sql`

See [ARCHITECTURE.md](./ARCHITECTURE.md) for extension guidelines.

## 📄 License

MIT License - See LICENSE file for details.

This is a prototype application for demonstration purposes.

## 🙏 Acknowledgments

- **OpenAI** - GPT-4o and Responses API
- **Google** - Gemini 2.0 Flash model
- **Neon** - Serverless PostgreSQL
- **Model Context Protocol** - Standardized tool integration
- **Tailwind CSS** - Utility-first CSS framework

## 📞 Support

For issues or questions:
- Check the [SETUP.md](./SETUP.md) troubleshooting section
- Review [ARCHITECTURE.md](./ARCHITECTURE.md) for technical details
- Check backend logs for error messages
- Verify all services are running
- Review API documentation at `http://localhost:3000/api`

## 🗺️ Roadmap

### Prototype (Current)
- ✅ Core task management
- ✅ Calendar integration
- ✅ AI chat interface
- ✅ MCP implementation
- ✅ Dual AI provider support

### Future Enhancements
- Real OAuth integrations (Google, Outlook, Slack)
- Voice interaction capabilities
- SMS/WhatsApp integration
- Mobile native apps (iOS/Android)
- Advanced AI features (proactive suggestions)
- Multi-language support
- Team collaboration features
- Offline mode with service workers
- Advanced analytics and insights

---

**Built with ❤️ for the Martin AI Assistant Project**

*Last Updated: October 8, 2025*
