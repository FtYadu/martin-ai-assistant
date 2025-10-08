# Martin AI Assistant - Architecture Documentation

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
