#!/usr/bin/env python3
"""
Generate comprehensive documentation for Martin AI Assistant
Creates README.md, ARCHITECTURE.md, and SETUP.md in ./final/ directory
"""

import os

# Ensure we're in the correct directory
os.chdir('./')

# ============================================================================
# README.md - Main Project Documentation with Quick Start
# ============================================================================

readme_content = """# Martin AI Assistant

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
curl -X POST http://localhost:3000/api/auth/register \\
  -H "Content-Type: application/json" \\
  -d '{"email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{"email":"test@example.com","password":"password123"}'

# Test AI chat (use token from login)
curl -X POST http://localhost:3000/api/chat/message \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_TOKEN" \\
  -d '{"message":"Hello Martin, add buy milk to my shopping list"}'
```

### Test AI Providers
```bash
curl -X POST http://localhost:3000/api/chat/test \\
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
"""

# ============================================================================
# ARCHITECTURE.md - Technical Architecture Documentation
# ============================================================================

architecture_content = """# Martin AI Assistant - Architecture Documentation

**Version:** 1.0  
**Date:** October 8, 2025  
**Purpose:** Technical architecture and system design documentation

---

## Table of Contents

1. [System Overview](#system-overview)
2. [Architecture Diagram](#architecture-diagram)
3. [Component Descriptions](#component-descriptions)
4. [Data Flow](#data-flow)
5. [Authentication Flow](#authentication-flow)
6. [AI Orchestration Strategy](#ai-orchestration-strategy)
7. [Model Context Protocol Implementation](#model-context-protocol-implementation)
8. [Database Architecture](#database-architecture)
9. [API Design](#api-design)
10. [Security Architecture](#security-architecture)
11. [Technology Choices and Rationale](#technology-choices-and-rationale)
12. [Scalability Considerations](#scalability-considerations)
13. [Extension Guidelines](#extension-guidelines)

---

## System Overview

Martin AI Assistant is a full-stack web application built on a modern, serverless architecture. The system integrates multiple AI providers (OpenAI and Google Gemini) with a standardized tool interface (Model Context Protocol) to provide intelligent personal assistant capabilities.

### Key Architectural Principles

1. **Separation of Concerns** - Clear boundaries between frontend, backend, AI agents, and data layers
2. **Modularity** - Independent, reusable components
3. **Scalability** - Serverless database and stateless API design
4. **Extensibility** - Plugin-based AI agents and MCP tools
5. **Security** - JWT authentication, encrypted passwords, input validation
6. **Performance** - Intelligent AI routing, database indexing, caching strategies

### System Characteristics

- **Type**: Single-page application (SPA) with RESTful API backend
- **Deployment**: Serverless-ready (frontend + backend)
- **Database**: Neon PostgreSQL (serverless)
- **AI Providers**: OpenAI GPT-4o, Google Gemini 2.0 Flash
- **Communication**: HTTP/REST, WebSocket (MCP)
- **Authentication**: JWT-based stateless auth

---

## Architecture Diagram

### High-Level System Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER (Browser)                       │
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                     index.html (SPA)                          │  │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐            │  │
│  │  │ Dashboard  │  │    Chat    │  │  Settings  │            │  │
│  │  │ Component  │  │ Component  │  │ Component  │            │  │
│  │  └─────┬──────┘  └─────┬──────┘  └─────┬──────┘            │  │
│  │        │                │                │                    │  │
│  │  ┌─────▼────────────────▼────────────────▼──────┐           │  │
│  │  │         JavaScript Module Layer               │           │  │
│  │  │  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────────┐   │           │  │
│  │  │  │Auth  │ │ API  │ │Utils │ │AI Orch.  │   │           │  │
│  │  │  └──────┘ └──┬───┘ └──────┘ └──────────┘   │           │  │
│  │  └───────────────┼──────────────────────────────┘           │  │
│  └──────────────────┼──────────────────────────────────────────┘  │
└────────────────────┼─────────────────────────────────────────────┘
                     │ HTTP/REST (JSON)
┌────────────────────▼─────────────────────────────────────────────┐
│                    APPLICATION LAYER (Node.js)                    │
│                                                                    │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │                  Express.js Server                        │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐              │   │
│  │  │Middleware│  │  Routes  │  │  Auth    │              │   │
│  │  │  Layer   │  │  Layer   │  │  Layer   │              │   │
│  │  └────┬─────┘  └────┬─────┘  └────┬─────┘              │   │
│  └───────┼─────────────┼─────────────┼────────────────────┘   │
│          │             │             │                          │
│  ┌───────▼─────────────▼─────────────▼────────────────────┐   │
│  │              Business Logic Layer                       │   │
│  │  ┌──────────────────────────────────────────────────┐  │   │
│  │  │           AI Orchestration Engine                │  │   │
│  │  │  ┌────────────────┐    ┌────────────────┐       │  │   │
│  │  │  │  OpenAI Agent  │    │  Gemini Agent  │       │  │   │
│  │  │  │   (GPT-4o)     │    │ (2.0 Flash)    │       │  │   │
│  │  │  │                │    │                │       │  │   │
│  │  │  │ - Responses API│    │ - Gen AI SDK   │       │  │   │
│  │  │  │ - Function Call│    │ - Multi-modal  │       │  │   │
│  │  │  │ - Reasoning    │    │ - Fast Inference│      │  │   │
│  │  │  └────────────────┘    └────────────────┘       │  │   │
│  │  └──────────────────┬───────────────────────────────┘  │   │
│  └─────────────────────┼──────────────────────────────────┘   │
│                        │                                        │
│  ┌─────────────────────▼──────────────────────────────────┐   │
│  │         Model Context Protocol (MCP) Layer             │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │   │
│  │  │  Calendar    │  │    Tasks     │  │    Email     │ │   │
│  │  │  MCP Server  │  │  MCP Server  │  │  MCP Server  │ │   │
│  │  │  (Port 3001) │  │  (Port 3002) │  │  (Port 3003) │ │   │
│  │  │              │  │              │  │              │ │   │
│  │  │ JSON-RPC 2.0 │  │ JSON-RPC 2.0 │  │ JSON-RPC 2.0 │ │   │
│  │  │  WebSocket   │  │  WebSocket   │  │  WebSocket   │ │   │
│  │  └──────────────┘  └──────────────┘  └──────────────┘ │   │
│  └─────────────────────┬──────────────────────────────────┘   │
└────────────────────────┼─────────────────────────────────────┘
                         │ SQL Queries (Parameterized)
┌────────────────────────▼─────────────────────────────────────┐
│                    DATA LAYER (Neon PostgreSQL)               │
│                                                                │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              Serverless PostgreSQL                    │   │
│  │  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐      │   │
│  │  │Users │ │Tasks │ │Events│ │Emails│ │Chats │      │   │
│  │  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘      │   │
│  │  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐      │   │
│  │  │Lists │ │Remind│ │Short │ │Brief │ │Agent │      │   │
│  │  │      │ │ -ers │ │ cuts │ │ ings │ │Action│      │   │
│  │  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘      │   │
│  │  ┌──────┐ ┌──────┐ ┌──────┐                         │   │
│  │  │Sess  │ │Connec│ │Conver│                         │   │
│  │  │-ions │ │ ted  │ │sation│                         │   │
│  │  └──────┘ └──────┘ └──────┘                         │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                                │
│  Features: Auto-scaling, Branching, Instant Replicas         │
└────────────────────────────────────────────────────────────────┘

External Services:
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│   OpenAI     │  │    Google    │  │     Neon     │
│  Platform    │  │  AI Studio   │  │   Console    │
│              │  │              │  │              │
│ API Endpoint │  │ API Endpoint │  │  Database    │
└──────────────┘  └──────────────┘  └──────────────┘
```

---

## Component Descriptions

### Frontend Components

#### 1. **index.html** - Application Shell
- Single-page application entry point
- Loads Tailwind CSS via CDN
- Defines application structure and layout
- Responsive design with mobile-first approach
- Dark theme with orange/amber accents

#### 2. **JavaScript Modules**

**main.js** - Application Initialization
- Bootstraps the application
- Initializes all modules
- Sets up event listeners
- Manages application state
- Coordinates between components

**auth.js** - Authentication Management
- User registration and login
- JWT token management
- Session persistence (localStorage)
- Token refresh logic
- Logout functionality

**api.js** - API Client
- HTTP request wrapper
- Automatic token injection
- Error handling and retry logic
- Fallback to simulation mode
- Request/response interceptors

**dashboard.js** - Dashboard Components
- Task list rendering
- Calendar widget
- Reminders display
- Quick stats
- User briefing

**chat.js** - Chat Interface
- Message rendering
- User input handling
- Typing indicators
- Chat history management
- Intent extraction

**settings.js** - Settings Management
- Profile settings
- AI configuration
- Integration management
- Notification preferences
- Theme customization

**ai-orchestrator.js** - Frontend AI Coordination
- Message preprocessing
- Provider selection logic
- Context management
- Response handling

**mcp-handler.js** - MCP Client
- JSON-RPC 2.0 message formatting
- WebSocket connection management
- Tool discovery
- Tool invocation
- Error handling

**utils.js** - Utility Functions
- Date formatting
- String manipulation
- Validation helpers
- DOM utilities
- Storage helpers

### Backend Components

#### 1. **server.js** - Express Application
- HTTP server setup
- Middleware configuration
- Route registration
- MCP server initialization
- Error handling
- Graceful shutdown

#### 2. **Route Handlers**

**auth-routes.js**
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

**tasks-routes.js**
- `GET /api/tasks` - List tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `POST /api/tasks/:id/complete` - Complete task
- `GET /api/lists` - List task lists
- `POST /api/lists` - Create list

**calendar-routes.js**
- `GET /api/calendar/events` - List events
- `POST /api/calendar/events` - Create event
- `PUT /api/calendar/events/:id` - Update event
- `DELETE /api/calendar/events/:id` - Delete event

**chat-routes.js**
- `POST /api/chat/message` - Send message to AI
- `GET /api/chat/history` - Get conversation history
- `DELETE /api/chat/history` - Clear history
- `GET /api/chat/providers` - Get AI provider status
- `POST /api/chat/test` - Test AI providers

**reminders-routes.js**
- `GET /api/reminders` - List reminders
- `POST /api/reminders` - Create reminder
- `PUT /api/reminders/:id` - Update reminder
- `DELETE /api/reminders/:id` - Delete reminder
- `POST /api/reminders/:id/complete` - Complete reminder

**settings-routes.js**
- `GET /api/settings` - Get user settings
- `PUT /api/settings` - Update settings
- `GET /api/settings/integrations` - Get integrations
- `POST /api/settings/integrations` - Add integration
- `DELETE /api/settings/integrations/:id` - Remove integration

#### 3. **AI Agents**

**openai-agent.js** - OpenAI Integration
- Uses OpenAI SDK v6.2.0
- Implements Responses API
- GPT-4o model (default)
- Function calling support
- Streaming responses
- Error handling and retries

**gemini-agent.js** - Gemini Integration
- Uses @google/generative-ai v0.21.0
- Gemini 2.0 Flash experimental model
- Multi-modal support (text + images)
- Fast inference
- Context management
- Safety settings

**orchestrator.js** - AI Orchestration
- Complexity analysis (0-10 scale)
- Provider selection logic
- Context aggregation
- Response formatting
- Action extraction
- Logging and analytics

#### 4. **MCP Servers**

**mcp-calendar.js** - Calendar MCP Server
- Port: 3001
- Tools: list_events, create_event, update_event, delete_event
- JSON-RPC 2.0 compliant
- WebSocket communication
- Database integration

**mcp-tasks.js** - Tasks MCP Server
- Port: 3002
- Tools: list_tasks, create_task, update_task, delete_task, complete_task, list_lists, create_list
- JSON-RPC 2.0 compliant
- WebSocket communication
- Database integration

**mcp-email.js** - Email MCP Server
- Port: 3003
- Tools: list_emails, send_email, search_emails, mark_as_read, star_email
- JSON-RPC 2.0 compliant
- WebSocket communication
- Simulated email operations

#### 5. **Middleware**

**auth-middleware.js**
- JWT token verification
- User authentication
- Token expiration handling
- Error responses

**validation.js**
- Input validation using express-validator
- Request sanitization
- Validation error formatting

**error-handler.js**
- Centralized error handling
- Error logging
- Error response formatting
- Stack trace sanitization (production)

#### 6. **Database Layer**

**database.js** - Neon Connection
- Connection pool management
- Query execution
- Transaction support
- Error handling
- Connection retry logic

**db-schema.sql** - Database Schema
- 13 tables with relationships
- Indexes for performance
- JSONB columns for flexibility
- UUID primary keys
- Timestamps for auditing

---

## Data Flow

### 1. User Authentication Flow

```
User → Frontend (auth.js)
  ↓
  POST /api/auth/login
  ↓
Backend (auth-routes.js)
  ↓
Validate credentials (bcrypt)
  ↓
Query users table (database.js)
  ↓
Generate JWT token (jsonwebtoken)
  ↓
Return token + user data
  ↓
Frontend stores token (localStorage)
  ↓
Subsequent requests include token in Authorization header
```

### 2. AI Chat Message Flow

```
User types message → Frontend (chat.js)
  ↓
  POST /api/chat/message
  ↓
Backend (chat-routes.js)
  ↓
Authenticate user (auth-middleware.js)
  ↓
Pass to AI Orchestrator (orchestrator.js)
  ↓
Analyze complexity
  ├─ High complexity (≥7) → OpenAI Agent (openai-agent.js)
  │   ↓
  │   Call OpenAI Responses API
  │   ↓
  │   Extract actions/intents
  │
  └─ Low complexity (<7) → Gemini Agent (gemini-agent.js)
      ↓
      Call Gemini API
      ↓
      Extract actions/intents
  ↓
If action required → Call MCP Server
  ↓
Execute action (create task, event, etc.)
  ↓
Update database
  ↓
Return response to frontend
  ↓
Display in chat interface
  ↓
Update UI components (tasks, calendar, etc.)
```

### 3. Task Creation Flow (via UI)

```
User clicks "Add Task" → Frontend (dashboard.js)
  ↓
  POST /api/tasks
  ↓
Backend (tasks-routes.js)
  ↓
Authenticate user
  ↓
Validate input (validation.js)
  ↓
Insert into tasks table (database.js)
  ↓
Return created task
  ↓
Frontend updates task list
```

### 4. Task Creation Flow (via AI Chat)

```
User: "Add buy milk to shopping list" → Frontend (chat.js)
  ↓
  POST /api/chat/message
  ↓
Backend AI Orchestrator
  ↓
Gemini Agent (low complexity)
  ↓
Extract intent: create_task
  ↓
Call Tasks MCP Server (mcp-tasks.js)
  ↓
  JSON-RPC: tools/call → create_task
  ↓
Insert into tasks table
  ↓
Return success
  ↓
AI generates response: "I've added 'buy milk' to your shopping list"
  ↓
Frontend displays response + updates task list
```

### 5. Calendar Event Flow

```
User creates event → Frontend (dashboard.js)
  ↓
  POST /api/calendar/events
  ↓
Backend (calendar-routes.js)
  ↓
Authenticate user
  ↓
Check for conflicts via Calendar MCP
  ↓
Insert into calendar_events table
  ↓
Return created event
  ↓
Frontend updates calendar widget
```

---

## Authentication Flow

### Registration

```
┌──────┐                                    ┌──────────┐
│Client│                                    │  Server  │
└───┬──┘                                    └────┬─────┘
    │                                            │
    │ POST /api/auth/register                   │
    │ { email, password, phone }                │
    ├──────────────────────────────────────────>│
    │                                            │
    │                                            ├─ Validate input
    │                                            │
    │                                            ├─ Check if email exists
    │                                            │
    │                                            ├─ Hash password (bcrypt, 10 rounds)
    │                                            │
    │                                            ├─ Insert into users table
    │                                            │
    │                                            ├─ Generate JWT token
    │                                            │  (payload: { userId, email })
    │                                            │  (expires: 7 days)
    │                                            │
    │ { token, user: { id, email, phone } }     │
    │<──────────────────────────────────────────┤
    │                                            │
    ├─ Store token in localStorage               │
    │                                            │
    ├─ Redirect to dashboard                     │
    │                                            │
```

### Login

```
┌──────┐                                    ┌──────────┐
│Client│                                    │  Server  │
└───┬──┘                                    └────┬─────┘
    │                                            │
    │ POST /api/auth/login                      │
    │ { email, password }                       │
    ├──────────────────────────────────────────>│
    │                                            │
    │                                            ├─ Validate input
    │                                            │
    │                                            ├─ Query user by email
    │                                            │
    │                                            ├─ Compare password (bcrypt)
    │                                            │
    │                                            ├─ Generate JWT token
    │                                            │
    │                                            ├─ Create session record
    │                                            │
    │ { token, user: { id, email, phone } }     │
    │<──────────────────────────────────────────┤
    │                                            │
    ├─ Store token in localStorage               │
    │                                            │
    ├─ Set Authorization header for future reqs  │
    │                                            │
```

### Authenticated Request

```
┌──────┐                                    ┌──────────┐
│Client│                                    │  Server  │
└───┬──┘                                    └────┬─────┘
    │                                            │
    │ GET /api/tasks                            │
    │ Authorization: Bearer <token>             │
    ├──────────────────────────────────────────>│
    │                                            │
    │                                            ├─ Extract token from header
    │                                            │
    │                                            ├─ Verify JWT signature
    │                                            │
    │                                            ├─ Check expiration
    │                                            │
    │                                            ├─ Decode payload → userId
    │                                            │
    │                                            ├─ Attach user to request
    │                                            │
    │                                            ├─ Execute route handler
    │                                            │
    │                                            ├─ Query tasks for userId
    │                                            │
    │ { tasks: [...] }                          │
    │<──────────────────────────────────────────┤
    │                                            │
```

### Token Expiration Handling

```
┌──────┐                                    ┌──────────┐
│Client│                                    │  Server  │
└───┬──┘                                    └────┬─────┘
    │                                            │
    │ GET /api/tasks                            │
    │ Authorization: Bearer <expired_token>     │
    ├──────────────────────────────────────────>│
    │                                            │
    │                                            ├─ Verify JWT
    │                                            │
    │                                            ├─ Token expired!
    │                                            │
    │ 401 Unauthorized                          │
    │ { error: "Token expired" }                │
    │<──────────────────────────────────────────┤
    │                                            │
    ├─ Clear localStorage                        │
    │                                            │
    ├─ Redirect to login                         │
    │                                            │
```

---

## AI Orchestration Strategy

### Complexity-Based Routing

The AI orchestrator analyzes each message to determine its complexity and routes it to the most appropriate AI provider.

#### Complexity Scoring Algorithm

```javascript
function calculateComplexity(message) {
  let score = 0;
  
  // Length factor (0-2 points)
  if (message.length > 200) score += 2;
  else if (message.length > 100) score += 1;
  
  // Multi-step indicators (0-3 points)
  const multiStepKeywords = ['then', 'after', 'next', 'also', 'and then', 'followed by'];
  const multiStepCount = multiStepKeywords.filter(kw => message.toLowerCase().includes(kw)).length;
  score += Math.min(multiStepCount, 3);
  
  // Reasoning requirements (0-2 points)
  const reasoningKeywords = ['why', 'how', 'explain', 'analyze', 'compare', 'evaluate'];
  if (reasoningKeywords.some(kw => message.toLowerCase().includes(kw))) score += 2;
  
  // Technical terminology (0-2 points)
  const technicalKeywords = ['algorithm', 'optimize', 'calculate', 'integrate', 'configure'];
  if (technicalKeywords.some(kw => message.toLowerCase().includes(kw))) score += 2;
  
  // Conditional logic (0-1 point)
  const conditionalKeywords = ['if', 'unless', 'when', 'depending on'];
  if (conditionalKeywords.some(kw => message.toLowerCase().includes(kw))) score += 1;
  
  return Math.min(score, 10); // Cap at 10
}
```

#### Routing Decision

```javascript
const complexity = calculateComplexity(message);
const threshold = process.env.AI_COMPLEXITY_THRESHOLD || 7;

if (complexity >= threshold) {
  // Use OpenAI for complex tasks
  response = await openaiAgent.processMessage(message, context);
} else {
  // Use Gemini for simple tasks
  response = await geminiAgent.processMessage(message, context);
}
```

### Provider Capabilities

#### OpenAI GPT-4o (High Complexity)

**Strengths:**
- Advanced reasoning and logic
- Multi-step task planning
- Complex problem solving
- Function calling
- Long-form content generation
- Code generation and debugging

**Use Cases:**
- "Analyze my schedule for next week and suggest optimizations"
- "Create a detailed project plan with milestones"
- "Explain the differences between these two approaches"

**Configuration:**
```javascript
{
  model: "gpt-4o",
  max_tokens: 4096,
  temperature: 0.7,
  response_format: { type: "text" }
}
```

#### Google Gemini 2.0 Flash (Low Complexity)

**Strengths:**
- Fast inference (< 1 second)
- Natural language understanding
- Multi-modal inputs (text + images)
- Cost-effective
- Good for simple tasks
- 1 million token context window

**Use Cases:**
- "Add buy milk to my shopping list"
- "What's on my calendar today?"
- "Set a reminder for 3pm"

**Configuration:**
```javascript
{
  model: "gemini-2.0-flash-exp",
  maxOutputTokens: 8192,
  temperature: 0.7,
  safetySettings: [...]
}
```

### Context Management

The orchestrator maintains conversation context across messages:

```javascript
{
  conversationId: "uuid",
  userId: "uuid",
  messages: [
    { role: "user", content: "..." },
    { role: "assistant", content: "..." }
  ],
  metadata: {
    lastProvider: "gemini",
    totalMessages: 5,
    createdAt: "2025-10-08T10:00:00Z"
  }
}
```

### Intent Extraction

After receiving a response from either AI provider, the orchestrator extracts actionable intents:

```javascript
{
  intent: "create_task",
  confidence: 0.95,
  parameters: {
    title: "Buy milk",
    list: "Shopping",
    priority: "medium"
  },
  requiresConfirmation: false
}
```

### Action Execution

If an intent is extracted, the orchestrator calls the appropriate MCP server:

```javascript
if (intent.intent === "create_task") {
  const result = await mcpTasksServer.call("create_task", {
    user_id: userId,
    title: intent.parameters.title,
    list_id: intent.parameters.listId
  });
}
```

---

## Model Context Protocol Implementation

### MCP Overview

The Model Context Protocol (MCP) is an open standard for connecting AI assistants to external tools and data sources. Martin implements MCP using JSON-RPC 2.0 over WebSocket.

**Specification:** [Model Context Protocol](https://modelcontextprotocol.io/specification/2025-03-26/basic)

### JSON-RPC 2.0 Message Format

#### Request

```json
{
  "jsonrpc": "2.0",
  "method": "tools/call",
  "params": {
    "name": "create_task",
    "arguments": {
      "user_id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "Buy groceries",
      "list_id": "660e8400-e29b-41d4-a716-446655440000"
    }
  },
  "id": 1
}
```

#### Success Response

```json
{
  "jsonrpc": "2.0",
  "result": {
    "success": true,
    "data": {
      "id": "770e8400-e29b-41d4-a716-446655440000",
      "title": "Buy groceries",
      "completed": false,
      "created_at": "2025-10-08T10:00:00Z"
    }
  },
  "id": 1
}
```

#### Error Response

```json
{
  "jsonrpc": "2.0",
  "error": {
    "code": -32602,
    "message": "Invalid params",
    "data": {
      "field": "title",
      "reason": "Title is required"
    }
  },
  "id": 1
}
```

### MCP Server Implementations

#### Calendar MCP Server (Port 3001)

**Tools:**

1. **list_events**
   ```json
   {
     "name": "list_events",
     "description": "List calendar events for a date range",
     "parameters": {
       "user_id": "string (required)",
       "start_date": "string (ISO 8601, required)",
       "end_date": "string (ISO 8601, required)"
     }
   }
   ```

2. **create_event**
   ```json
   {
     "name": "create_event",
     "description": "Create a new calendar event",
     "parameters": {
       "user_id": "string (required)",
       "title": "string (required)",
       "start_time": "string (ISO 8601, required)",
       "end_time": "string (ISO 8601, required)",
       "location": "string (optional)",
       "description": "string (optional)"
     }
   }
   ```

3. **update_event**
4. **delete_event**

#### Tasks MCP Server (Port 3002)

**Tools:**

1. **list_tasks**
   ```json
   {
     "name": "list_tasks",
     "description": "List all tasks for a user",
     "parameters": {
       "user_id": "string (required)",
       "list_id": "string (optional)",
       "completed": "boolean (optional)"
     }
   }
   ```

2. **create_task**
   ```json
   {
     "name": "create_task",
     "description": "Create a new task",
     "parameters": {
       "user_id": "string (required)",
       "title": "string (required)",
       "list_id": "string (optional)",
       "description": "string (optional)",
       "priority": "string (optional: low, medium, high)",
       "due_date": "string (ISO 8601, optional)"
     }
   }
   ```

3. **update_task**
4. **delete_task**
5. **complete_task**
6. **list_lists**
7. **create_list**

#### Email MCP Server (Port 3003)

**Tools:**

1. **list_emails**
2. **send_email** (simulated)
3. **search_emails**
4. **mark_as_read**
5. **star_email**

### WebSocket Communication

MCP servers use WebSocket for bidirectional communication:

```javascript
// Server setup
const wss = new WebSocket.Server({ port: 3001 });

wss.on('connection', (ws) => {
  ws.on('message', async (message) => {
    const request = JSON.parse(message);
    const response = await handleRequest(request);
    ws.send(JSON.stringify(response));
  });
});

// Client connection
const ws = new WebSocket('ws://localhost:3001');

ws.on('open', () => {
  ws.send(JSON.stringify({
    jsonrpc: "2.0",
    method: "tools/call",
    params: { name: "list_events", arguments: {...} },
    id: 1
  }));
});

ws.on('message', (data) => {
  const response = JSON.parse(data);
  console.log(response.result);
});
```

### Tool Discovery

MCP servers support tool discovery:

```json
{
  "jsonrpc": "2.0",
  "method": "tools/list",
  "params": {},
  "id": 1
}
```

Response:
```json
{
  "jsonrpc": "2.0",
  "result": {
    "tools": [
      {
        "name": "list_events",
        "description": "List calendar events",
        "parameters": {...}
      },
      ...
    ]
  },
  "id": 1
}
```

---

## Database Architecture

### Schema Overview

Martin uses Neon PostgreSQL with 13 tables organized into logical groups:

#### 1. Users & Authentication
- **users** - User accounts and profiles
- **sessions** - JWT token management
- **connected_accounts** - External integrations (OAuth)

#### 2. Task Management
- **lists** - Task categories/lists
- **tasks** - Individual tasks

#### 3. Calendar & Reminders
- **calendar_events** - Calendar entries
- **reminders** - Time-based reminders

#### 4. Communication
- **emails** - Cached/simulated emails
- **conversations** - AI chat history

#### 5. AI & Automation
- **shortcuts** - Quick actions
- **briefings** - AI-generated daily summaries
- **agent_actions** - AI action logging

### Key Tables

#### users
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(50),
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    settings JSONB DEFAULT '{
        "theme": "dark",
        "ai_provider": "gemini",
        "notifications_enabled": true
    }'::jsonb
);
```

#### tasks
```sql
CREATE TABLE tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    list_id UUID REFERENCES lists(id) ON DELETE SET NULL,
    title VARCHAR(500) NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT FALSE,
    priority VARCHAR(20) DEFAULT 'medium',
    due_date TIMESTAMP,
    completed_at TIMESTAMP,
    position INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

#### calendar_events
```sql
CREATE TABLE calendar_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(500) NOT NULL,
    description TEXT,
    start_time TIMESTAMP NOT NULL,
    end_time TIMESTAMP NOT NULL,
    location VARCHAR(500),
    attendees JSONB DEFAULT '[]'::jsonb,
    external_id VARCHAR(255),
    external_provider VARCHAR(50),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

#### conversations
```sql
CREATE TABLE conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(500),
    messages JSONB DEFAULT '[]'::jsonb,
    context JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### Indexes

Performance-critical indexes:

```sql
-- User lookups
CREATE INDEX idx_users_email ON users(email);

-- Task queries
CREATE INDEX idx_tasks_user_id ON tasks(user_id);
CREATE INDEX idx_tasks_list_id ON tasks(list_id);
CREATE INDEX idx_tasks_completed ON tasks(completed);
CREATE INDEX idx_tasks_due_date ON tasks(due_date);

-- Calendar queries
CREATE INDEX idx_calendar_events_user_id ON calendar_events(user_id);
CREATE INDEX idx_calendar_events_start_time ON calendar_events(start_time);
CREATE INDEX idx_calendar_events_end_time ON calendar_events(end_time);

-- Reminder queries
CREATE INDEX idx_reminders_user_id ON reminders(user_id);
CREATE INDEX idx_reminders_remind_at ON reminders(remind_at);
```

### JSONB Usage

JSONB columns provide flexibility for semi-structured data:

**User Settings:**
```json
{
  "theme": "dark",
  "ai_provider": "gemini",
  "notifications_enabled": true,
  "notification_channels": ["email", "push"],
  "ai_config": {
    "model": "gemini-2.0-flash-exp",
    "temperature": 0.7,
    "response_style": "concise"
  }
}
```

**Conversation Messages:**
```json
[
  {
    "role": "user",
    "content": "Add buy milk to my shopping list",
    "timestamp": "2025-10-08T10:00:00Z"
  },
  {
    "role": "assistant",
    "content": "I've added 'buy milk' to your shopping list.",
    "timestamp": "2025-10-08T10:00:01Z",
    "actions": [
      {
        "type": "create_task",
        "task_id": "uuid"
      }
    ]
  }
]
```

### Neon-Specific Features

**Serverless Architecture:**
- Automatic scaling based on load
- Pay-per-use pricing
- Instant database provisioning

**Branching:**
- Create database branches for testing
- Similar to Git branches
- Instant branch creation

**Connection Pooling:**
```javascript
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

// Automatic connection pooling
const result = await sql`SELECT * FROM users WHERE id = ${userId}`;
```

---

## API Design

### RESTful Principles

Martin's API follows REST conventions:

- **Resources** - Nouns (tasks, events, users)
- **HTTP Methods** - Verbs (GET, POST, PUT, DELETE)
- **Status Codes** - Semantic (200, 201, 400, 401, 404, 500)
- **JSON** - Request and response format

### Endpoint Structure

```
/api/{resource}/{id?}/{action?}
```

Examples:
- `GET /api/tasks` - List all tasks
- `GET /api/tasks/123` - Get specific task
- `POST /api/tasks` - Create task
- `PUT /api/tasks/123` - Update task
- `DELETE /api/tasks/123` - Delete task
- `POST /api/tasks/123/complete` - Complete task (action)

### Request/Response Format

#### Request
```http
POST /api/tasks HTTP/1.1
Host: localhost:3000
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "title": "Buy groceries",
  "list_id": "550e8400-e29b-41d4-a716-446655440000",
  "priority": "high",
  "due_date": "2025-10-10T18:00:00Z"
}
```

#### Success Response
```http
HTTP/1.1 201 Created
Content-Type: application/json

{
  "success": true,
  "data": {
    "id": "660e8400-e29b-41d4-a716-446655440000",
    "title": "Buy groceries",
    "list_id": "550e8400-e29b-41d4-a716-446655440000",
    "priority": "high",
    "due_date": "2025-10-10T18:00:00Z",
    "completed": false,
    "created_at": "2025-10-08T10:00:00Z",
    "updated_at": "2025-10-08T10:00:00Z"
  }
}
```

#### Error Response
```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input",
    "details": [
      {
        "field": "title",
        "message": "Title is required"
      }
    ]
  }
}
```

### Status Codes

- **200 OK** - Successful GET, PUT, DELETE
- **201 Created** - Successful POST
- **400 Bad Request** - Invalid input
- **401 Unauthorized** - Missing or invalid token
- **403 Forbidden** - Insufficient permissions
- **404 Not Found** - Resource not found
- **429 Too Many Requests** - Rate limit exceeded
- **500 Internal Server Error** - Server error

### Rate Limiting

```javascript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests per window
  message: 'Too many requests, please try again later'
});

app.use('/api/', limiter);
```

### CORS Configuration

```javascript
import cors from 'cors';

const corsOptions = {
  origin: process.env.CORS_ORIGINS.split(','),
  credentials: true,
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
```

---

## Security Architecture

### Authentication & Authorization

**JWT Tokens:**
- Signed with HS256 algorithm
- 7-day expiration (configurable)
- Payload: `{ userId, email, iat, exp }`
- Stored in localStorage (frontend)

**Password Security:**
- bcrypt hashing with 10 rounds
- Minimum 8 characters
- No password strength requirements (prototype)

**Session Management:**
- Sessions table tracks active tokens
- Token revocation support
- Automatic cleanup of expired sessions

### Input Validation

```javascript
import { body, validationResult } from 'express-validator';

const validateTask = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('title').isLength({ max: 500 }).withMessage('Title too long'),
  body('priority').optional().isIn(['low', 'medium', 'high']),
  body('due_date').optional().isISO8601()
];

app.post('/api/tasks', validateTask, (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // Process request
});
```

### SQL Injection Protection

All queries use parameterized statements:

```javascript
// ✅ Safe
const result = await sql`
  SELECT * FROM tasks 
  WHERE user_id = ${userId} AND completed = ${completed}
`;

// ❌ Unsafe (never do this)
const result = await sql`
  SELECT * FROM tasks 
  WHERE user_id = '${userId}'
`;
```

### XSS Protection

- Input sanitization on backend
- Content-Type headers
- No `eval()` or `innerHTML` usage
- CSP headers (via Helmet)

### CSRF Protection

- SameSite cookie attribute
- CORS configuration
- Token-based auth (stateless)

### Security Headers (Helmet)

```javascript
import helmet from 'helmet';

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://cdn.tailwindcss.com"],
      scriptSrc: ["'self'", "https://cdn.tailwindcss.com"]
    }
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true
  }
}));
```

### API Key Security

- API keys stored in environment variables
- Never exposed to frontend
- Separate keys for dev/staging/prod
- Regular rotation recommended

---

## Technology Choices and Rationale

### Frontend

**Why No Framework (Vanilla JS)?**
- **Simplicity**: No build step, runs directly in browser
- **Learning**: Easier to understand for developers
- **Performance**: Minimal overhead
- **Flexibility**: Easy to integrate any library
- **Prototype Focus**: Faster development for MVP

**Why Tailwind CSS (CDN)?**
- **Rapid Development**: Utility-first approach
- **Consistency**: Design system built-in
- **Responsive**: Mobile-first utilities
- **No Build Step**: CDN version for simplicity
- **Customization**: Easy theme configuration

### Backend

**Why Node.js?**
- **JavaScript Everywhere**: Same language as frontend
- **Async I/O**: Perfect for I/O-heavy operations
- **NPM Ecosystem**: Rich library ecosystem
- **Serverless Ready**: Easy deployment to serverless platforms
- **Modern**: ES modules, async/await

**Why Express.js?**
- **Simplicity**: Minimal, unopinionated framework
- **Middleware**: Flexible request processing
- **Community**: Large ecosystem of plugins
- **Performance**: Fast and lightweight
- **Familiarity**: Industry standard

### Database

**Why Neon PostgreSQL?**
- **Serverless**: Auto-scaling, pay-per-use
- **PostgreSQL**: Full SQL support, ACID compliance
- **Branching**: Database branches for testing
- **Performance**: Fast queries, instant replicas
- **Developer Experience**: Easy setup, great docs
- **Modern**: Built for cloud-native apps

**Why Not MongoDB?**
- Need for relational data (users → tasks → lists)
- ACID transactions
- Complex queries with JOINs
- Data integrity constraints

### AI Providers

**Why OpenAI GPT-4o?**
- **Reasoning**: Best-in-class reasoning capabilities
- **Function Calling**: Native tool integration
- **Reliability**: Stable API, good uptime
- **Documentation**: Excellent docs and examples
- **Responses API**: New unified interface for agents

**Why Google Gemini 2.0 Flash?**
- **Speed**: Sub-second inference
- **Cost**: More affordable than GPT-4o
- **Context**: 1 million token context window
- **Multi-modal**: Text + image support
- **Innovation**: Cutting-edge Google AI

**Why Both?**
- **Optimization**: Use best tool for each task
- **Cost Efficiency**: Gemini for simple tasks
- **Redundancy**: Fallback if one provider fails
- **Comparison**: Evaluate performance differences

### MCP

**Why Model Context Protocol?**
- **Standardization**: Open standard for tool integration
- **Flexibility**: Works with any AI provider
- **Extensibility**: Easy to add new tools
- **Future-Proof**: Industry adoption growing
- **JSON-RPC 2.0**: Well-established protocol

---

## Scalability Considerations

### Current Architecture (Prototype)

- **Single server**: Express app on one instance
- **Serverless database**: Neon auto-scales
- **Stateless API**: Easy to horizontally scale
- **localStorage**: Client-side state

### Scaling Strategies

#### Horizontal Scaling

```
┌─────────────┐
│Load Balancer│
└──────┬──────┘
       │
   ┌───┴───┬───────┬───────┐
   │       │       │       │
┌──▼──┐ ┌──▼──┐ ┌──▼──┐ ┌──▼──┐
│API 1│ │API 2│ │API 3│ │API N│
└──┬──┘ └──┬──┘ └──┬──┘ └──┬──┘
   │       │       │       │
   └───┬───┴───────┴───────┘
       │
┌──────▼──────┐
│Neon Database│
└─────────────┘
```

**Benefits:**
- Handle more concurrent users
- Fault tolerance
- Zero-downtime deployments

**Requirements:**
- Stateless API (✅ already implemented)
- Shared database (✅ Neon)
- Session management (✅ JWT tokens)

#### Caching Layer

```
┌──────┐     ┌─────┐     ┌──────────┐
│Client│────>│Redis│────>│API Server│
└──────┘     └─────┘     └────┬─────┘
                               │
                         ┌─────▼─────┐
                         │  Database │
                         └───────────┘
```

**Cache Strategy:**
- User sessions (Redis)
- Frequently accessed data (tasks, events)
- AI responses (for identical queries)
- Rate limiting counters

#### Database Optimization

**Read Replicas:**
```
┌──────────┐
│API Server│
└────┬─────┘
     │
     ├─ Writes ──> ┌─────────┐
     │             │ Primary │
     │             └────┬────┘
     │                  │ Replication
     │                  ▼
     └─ Reads ──> ┌─────────┐
                  │ Replica │
                  └─────────┘
```

**Benefits:**
- Distribute read load
- Faster queries
- Geographic distribution

**Connection Pooling:**
```javascript
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20, // Maximum connections
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000
});
```

#### AI Provider Optimization

**Request Batching:**
- Batch multiple AI requests
- Reduce API calls
- Lower costs

**Response Caching:**
```javascript
const cache = new Map();

async function getCachedResponse(message) {
  const key = hashMessage(message);
  if (cache.has(key)) {
    return cache.get(key);
  }
  const response = await aiProvider.generate(message);
  cache.set(key, response);
  return response;
}
```

**Streaming Responses:**
```javascript
const stream = await openai.chat.completions.create({
  model: "gpt-4o",
  messages: [...],
  stream: true
});

for await (const chunk of stream) {
  res.write(chunk.choices[0]?.delta?.content || '');
}
```

#### MCP Server Scaling

**Multiple Instances:**
```
┌──────────┐     ┌──────────┐     ┌──────────┐
│Calendar  │     │Calendar  │     │Calendar  │
│MCP (3001)│     │MCP (3011)│     │MCP (3021)│
└──────────┘     └──────────┘     └──────────┘
     │                │                │
     └────────────────┴────────────────┘
                      │
              ┌───────▼───────┐
              │  Load Balancer│
              └───────────────┘
```

### Performance Targets

**Current (Prototype):**
- Response time: < 2s (API)
- AI response: < 5s
- Concurrent users: ~100
- Database queries: < 100ms

**Production Goals:**
- Response time: < 500ms (API)
- AI response: < 3s
- Concurrent users: 10,000+
- Database queries: < 50ms
- Uptime: 99.9%

---

## Extension Guidelines

### Adding New Features

#### 1. Add a New API Endpoint

**Step 1: Create route handler**
```javascript
// backend/routes/notes-routes.js
import express from 'express';
import { authenticateToken } from '../middleware/auth-middleware.js';

const router = express.Router();

router.get('/notes', authenticateToken, async (req, res) => {
  const userId = req.user.id;
  // Query database
  const notes = await db.query('SELECT * FROM notes WHERE user_id = $1', [userId]);
  res.json({ success: true, data: notes });
});

router.post('/notes', authenticateToken, async (req, res) => {
  const { title, content } = req.body;
  const userId = req.user.id;
  // Insert into database
  const note = await db.query(
    'INSERT INTO notes (user_id, title, content) VALUES ($1, $2, $3) RETURNING *',
    [userId, title, content]
  );
  res.status(201).json({ success: true, data: note });
});

export default router;
```

**Step 2: Register route in server.js**
```javascript
import notesRoutes from './routes/notes-routes.js';
app.use('/api', notesRoutes);
```

**Step 3: Add database table**
```sql
CREATE TABLE notes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(500) NOT NULL,
    content TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_notes_user_id ON notes(user_id);
```

**Step 4: Add frontend API call**
```javascript
// js/api.js
export async function getNotes() {
  return apiRequest('/api/notes');
}

export async function createNote(title, content) {
  return apiRequest('/api/notes', {
    method: 'POST',
    body: JSON.stringify({ title, content })
  });
}
```

#### 2. Create a Custom AI Agent

**Step 1: Create agent file**
```javascript
// backend/agents/custom-agent.js
import OpenAI from 'openai';

export class CustomAgent {
  constructor(apiKey) {
    this.client = new OpenAI({ apiKey });
  }

  async processMessage(message, context) {
    const response = await this.client.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: "You are a specialized assistant for..." },
        ...context.messages,
        { role: "user", content: message }
      ]
    });

    return {
      content: response.choices[0].message.content,
      intent: this.extractIntent(response),
      confidence: 0.9
    };
  }

  extractIntent(response) {
    // Custom intent extraction logic
    return { intent: "custom_action", parameters: {} };
  }
}
```

**Step 2: Register in orchestrator**
```javascript
// backend/agents/orchestrator.js
import { CustomAgent } from './custom-agent.js';

const customAgent = new CustomAgent(process.env.CUSTOM_API_KEY);

export async function routeMessage(message, context) {
  // Add custom routing logic
  if (message.includes("special keyword")) {
    return await customAgent.processMessage(message, context);
  }
  // ... existing routing logic
}
```

#### 3. Add a New MCP Tool

**Step 1: Define tool in MCP server**
```javascript
// backend/agents/mcp-tasks.js
const tools = [
  // ... existing tools
  {
    name: "prioritize_tasks",
    description: "Automatically prioritize tasks based on due dates and importance",
    parameters: {
      user_id: { type: "string", required: true },
      list_id: { type: "string", required: false }
    }
  }
];

async function handleToolCall(toolName, args) {
  switch (toolName) {
    // ... existing cases
    case "prioritize_tasks":
      return await prioritizeTasks(args.user_id, args.list_id);
    default:
      throw new Error(`Unknown tool: ${toolName}`);
  }
}

async function prioritizeTasks(userId, listId) {
  // Implementation
  const tasks = await db.query(
    'SELECT * FROM tasks WHERE user_id = $1 AND list_id = $2 ORDER BY due_date ASC',
    [userId, listId]
  );
  
  // Update priorities
  for (let i = 0; i < tasks.length; i++) {
    await db.query(
      'UPDATE tasks SET priority = $1, position = $2 WHERE id = $3',
      [calculatePriority(tasks[i]), i, tasks[i].id]
    );
  }
  
  return { success: true, updated: tasks.length };
}
```

#### 4. Customize the UI

**Add a new component:**
```javascript
// js/notes.js
export function initNotes() {
  const notesContainer = document.getElementById('notes-container');
  
  async function loadNotes() {
    const notes = await getNotes();
    renderNotes(notes);
  }
  
  function renderNotes(notes) {
    notesContainer.innerHTML = notes.map(note => `
      <div class="note-card">
        <h3>${note.title}</h3>
        <p>${note.content}</p>
      </div>
    `).join('');
  }
  
  loadNotes();
}
```

**Add to main.js:**
```javascript
import { initNotes } from './notes.js';

document.addEventListener('DOMContentLoaded', () => {
  // ... existing initialization
  initNotes();
});
```

**Add styles:**
```css
/* css/styles.css */
.note-card {
  background: #1a1a1a;
  border: 1px solid #333;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;
}

.note-card h3 {
  color: #FF6B35;
  margin-bottom: 8px;
}
```

#### 5. Extend Database Schema

**Add new table:**
```sql
-- Add to db-schema.sql
CREATE TABLE notes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(500) NOT NULL,
    content TEXT,
    tags JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_notes_user_id ON notes(user_id);
CREATE INDEX idx_notes_tags ON notes USING GIN (tags);
```

**Run migration:**
```bash
psql $DATABASE_URL -f db-schema.sql
```

#### 6. Integrate External Service

**Example: Slack integration**

**Step 1: Add OAuth flow**
```javascript
// backend/routes/integrations-routes.js
router.get('/integrations/slack/oauth', authenticateToken, (req, res) => {
  const redirectUri = `https://slack.com/oauth/v2/authorize?client_id=${process.env.SLACK_CLIENT_ID}&scope=chat:write,channels:read&redirect_uri=${process.env.SLACK_REDIRECT_URI}`;
  res.redirect(redirectUri);
});

router.get('/integrations/slack/callback', authenticateToken, async (req, res) => {
  const { code } = req.query;
  
  // Exchange code for token
  const response = await fetch('https://slack.com/api/oauth.v2.access', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `code=${code}&client_id=${process.env.SLACK_CLIENT_ID}&client_secret=${process.env.SLACK_CLIENT_SECRET}`
  });
  
  const data = await response.json();
  
  // Store token in connected_accounts
  await db.query(
    'INSERT INTO connected_accounts (user_id, provider, access_token, status) VALUES ($1, $2, $3, $4)',
    [req.user.id, 'slack', data.access_token, 'connected']
  );
  
  res.redirect('/settings?tab=integrations');
});
```

**Step 2: Create MCP server**
```javascript
// backend/agents/mcp-slack.js
import { WebClient } from '@slack/web-api';

export function createSlackMCPServer(port) {
  const wss = new WebSocket.Server({ port });
  
  wss.on('connection', (ws) => {
    ws.on('message', async (message) => {
      const request = JSON.parse(message);
      
      if (request.method === 'tools/call') {
        const { name, arguments: args } = request.params;
        
        if (name === 'send_slack_message') {
          const slack = new WebClient(args.access_token);
          await slack.chat.postMessage({
            channel: args.channel,
            text: args.message
          });
          
          ws.send(JSON.stringify({
            jsonrpc: "2.0",
            result: { success: true },
            id: request.id
          }));
        }
      }
    });
  });
}
```

### Best Practices

1. **Follow existing patterns** - Maintain consistency with current code
2. **Add validation** - Validate all inputs
3. **Handle errors** - Comprehensive error handling
4. **Update documentation** - Document new features
5. **Test thoroughly** - Test all edge cases
6. **Security first** - Consider security implications
7. **Performance** - Optimize database queries
8. **Logging** - Add appropriate logging

---

## Conclusion

Martin AI Assistant demonstrates a modern, scalable architecture for building AI-powered applications. The system leverages cutting-edge AI technologies (OpenAI GPT-4o and Google Gemini 2.0 Flash) with standardized tool integration (Model Context Protocol) and serverless database infrastructure (Neon PostgreSQL).

The architecture is designed for:
- **Extensibility** - Easy to add new features and integrations
- **Scalability** - Ready for horizontal scaling
- **Maintainability** - Clear separation of concerns
- **Performance** - Optimized for speed and efficiency
- **Security** - Built with security best practices

For setup instructions, see [SETUP.md](./SETUP.md).  
For quick start, see [README.md](./README.md).

---

*Last Updated: October 8, 2025*
"""

# ============================================================================
# SETUP.md - Detailed Setup Instructions
# ============================================================================

setup_content = """# Martin AI Assistant - Setup Guide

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
curl https://api.openai.com/v1/models \\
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
  .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])/)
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
curl -X POST http://localhost:3000/api/auth/register \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "phone": "+1234567890"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'

# Save the token from the response
TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

# Get current user
curl http://localhost:3000/api/auth/me \\
  -H "Authorization: Bearer $TOKEN"
```

#### Test Tasks

```bash
# Create task
curl -X POST http://localhost:3000/api/tasks \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $TOKEN" \\
  -d '{
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "priority": "high"
  }'

# List tasks
curl http://localhost:3000/api/tasks \\
  -H "Authorization: Bearer $TOKEN"

# Complete task
curl -X POST http://localhost:3000/api/tasks/TASK_ID/complete \\
  -H "Authorization: Bearer $TOKEN"
```

#### Test AI Chat

```bash
# Send message
curl -X POST http://localhost:3000/api/chat/message \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $TOKEN" \\
  -d '{
    "message": "Add buy milk to my shopping list"
  }'

# Test AI providers
curl -X POST http://localhost:3000/api/chat/test \\
  -H "Authorization: Bearer $TOKEN"
```

#### Test Calendar

```bash
# Create event
curl -X POST http://localhost:3000/api/calendar/events \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $TOKEN" \\
  -d '{
    "title": "Team Meeting",
    "start_time": "2025-10-10T14:00:00Z",
    "end_time": "2025-10-10T15:00:00Z",
    "location": "Conference Room A"
  }'

# List events
curl "http://localhost:3000/api/calendar/events?start_date=2025-10-01&end_date=2025-10-31" \\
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
   curl https://api.openai.com/v1/models \\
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
"""

# ============================================================================
# Write all documentation files
# ============================================================================

def write_file(path, content):
    """Write content to file"""
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"✅ Created: {path}")

# Write documentation files to ./final/ directory
write_file('./final/README.md', readme_content)
write_file('./final/ARCHITECTURE.md', architecture_content)
write_file('./final/SETUP.md', setup_content)

print("\n" + "="*70)
print("📚 Documentation Generation Complete!")
print("="*70)
print("\nCreated files:")
print("  - ./final/README.md (Main documentation with quick start)")
print("  - ./final/ARCHITECTURE.md (Technical architecture guide)")
print("  - ./final/SETUP.md (Detailed setup instructions)")
print("\nTotal size:")
import os
readme_size = os.path.getsize('./final/README.md')
arch_size = os.path.getsize('./final/ARCHITECTURE.md')
setup_size = os.path.getsize('./final/SETUP.md')
total_size = readme_size + arch_size + setup_size
print(f"  - README.md: {readme_size:,} bytes")
print(f"  - ARCHITECTURE.md: {arch_size:,} bytes")
print(f"  - SETUP.md: {setup_size:,} bytes")
print(f"  - Total: {total_size:,} bytes")
print("\n✨ All documentation files have been successfully created!")
