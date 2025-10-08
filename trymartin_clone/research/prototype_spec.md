# Martin AI Assistant - Prototype Technical Specification

**Document Version:** 1.0  
**Date:** October 8, 2025  
**Purpose:** Technical specification for building a functional prototype demonstrating core AI assistant capabilities  
**Target Audience:** WebAppBuilder, GeneralistAgent, and development team

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [MVP Feature Set](#mvp-feature-set)
3. [System Architecture](#system-architecture)
4. [Database Schema](#database-schema)
5. [AI Agent Architecture](#ai-agent-architecture)
6. [MCP Integration Specification](#mcp-integration-specification)
7. [Authentication & Security](#authentication--security)
8. [Settings & Configuration](#settings--configuration)
9. [Technology Stack](#technology-stack)
10. [Implementation Roadmap](#implementation-roadmap)

---

## Executive Summary

### Prototype Scope and Objectives

This specification defines a functional prototype of the Martin AI Assistant that demonstrates core AI orchestration, database integration, and authentication capabilities. The prototype focuses on showcasing the integration of modern AI technologies (OpenAI Agents API and Gemini API) with the Model Context Protocol (MCP) and Neon serverless PostgreSQL database.

**Primary Objectives:**
1. Demonstrate AI-powered personal assistant capabilities with multi-agent coordination
2. Showcase Model Context Protocol implementation for standardized tool integration
3. Implement core productivity features (tasks, calendar, email management)
4. Provide a responsive web interface with modern UI/UX patterns
5. Establish authentication and settings management framework
6. Create a scalable, extensible architecture for future enhancements

**Prototype vs. Full Implementation:**
- **Prototype Focus:** Core features with simulated/cached external integrations
- **Full Implementation:** Complete OAuth flows, real-time sync, mobile apps, voice features
- **Timeline:** Prototype designed for rapid development and demonstration
- **Scalability:** Architecture designed to support full implementation

**Success Criteria:**
- Functional web application with responsive design
- Working AI agent coordination between OpenAI and Gemini
- Operational MCP servers for key integrations
- Secure authentication and user management
- Settings interface for configuration
- Clear documentation for extension and deployment

---

## MVP Feature Set

### Core Features (Priority 1 - Must Have)

#### 1. User Authentication & Profile Management
- **User Registration/Login**
  - Email-based authentication with JWT tokens
  - Secure password hashing (bcrypt)
  - Session management
  - User profile display (email, phone)

- **Account Management**
  - View connected accounts status
  - Basic profile settings
  - Logout functionality

#### 2. Dashboard Interface
- **Three-Column Layout (Desktop)**
  - Left: User info, lists, briefings
  - Center: Calendar view, reminders
  - Right: Shortcuts, inbox preview

- **Responsive Mobile Layout**
  - Single-column stacked layout
  - Bottom navigation bar
  - Collapsible sections
  - Touch-optimized interactions

- **Dark Theme UI**
  - Black/dark gray background (#000000 to #1a1a1a)
  - Orange/amber accents for CTAs
  - White/light gray text
  - Card-based component design

#### 3. Task Management (To-Do Lists)
- **Core Functionality:**
  - Create tasks with title and description
  - Mark tasks as complete/incomplete
  - Organize tasks into custom lists
  - Delete tasks
  - View all tasks by list

- **AI Integration:**
  - Natural language task creation via chat
  - AI-powered task suggestions
  - Task prioritization recommendations

- **UI Components:**
  - Checkbox circles for completion
  - Add task button (+)
  - List selector/organizer
  - Task detail view

#### 4. Calendar Management
- **Core Functionality:**
  - Week view calendar display
  - Day/week navigation
  - Event creation with title, time, location
  - All-day event support
  - Event list view

- **AI Integration:**
  - Natural language event creation
  - Schedule conflict detection
  - Meeting time suggestions

- **UI Components:**
  - Calendar widget with time blocks
  - Event creation modal
  - Navigation arrows
  - Account connection indicator

#### 5. Reminders
- **Core Functionality:**
  - Create time-based reminders
  - View upcoming reminders
  - Mark reminders as complete
  - Delete reminders

- **AI Integration:**
  - Natural language reminder setting
  - Smart reminder suggestions

- **UI Components:**
  - Reminder list with timestamps
  - Add reminder button
  - Completion checkboxes

#### 6. AI Chat Interface
- **Core Functionality:**
  - Natural language input
  - Conversational AI responses
  - Action execution from chat
  - Chat history display

- **AI Integration:**
  - OpenAI Agents for complex reasoning
  - Gemini API for quick responses
  - Context-aware interactions
  - Multi-turn conversations

- **UI Components:**
  - Message input field
  - Chat message bubbles
  - Action confirmation cards
  - Typing indicators

#### 7. Shortcuts
- **Core Functionality:**
  - Create custom quick actions
  - Execute shortcuts with one click
  - Organize shortcuts by category
  - Edit/delete shortcuts

- **AI Integration:**
  - AI-suggested shortcuts based on usage
  - Natural language shortcut creation

- **UI Components:**
  - Shortcut cards with icons
  - Add shortcut button
  - Integration indicators

### Secondary Features (Priority 2 - Should Have)

#### 8. Email Management (Simplified)
- **Core Functionality:**
  - Display cached email list
  - Email preview (subject, sender, snippet)
  - Mark as read/unread
  - Important/Other categorization

- **AI Integration:**
  - Email summarization
  - Draft reply suggestions
  - Email triaging

- **UI Components:**
  - Inbox widget with email list
  - Email detail view
  - Category tabs

#### 9. Briefings
- **Core Functionality:**
  - Daily AI-generated summaries
  - View past briefings
  - Briefing content display

- **AI Integration:**
  - Automated daily briefing generation
  - Personalized content based on user data

- **UI Components:**
  - Briefing card with date
  - Expandable content view

#### 10. Settings & Configuration
- **Core Functionality:**
  - User profile settings
  - AI model selection (OpenAI/Gemini)
  - API key configuration
  - Integration management
  - Theme preferences

- **UI Components:**
  - Settings modal/page
  - Configuration forms
  - Save/cancel buttons
  - Status indicators

### Features Excluded from Prototype (Future Implementation)

- **Voice Interaction:** Phone calls, voice commands (requires Twilio/SIP integration)
- **Real-time OAuth Integrations:** Live Google Calendar, Gmail, Outlook sync
- **SMS/WhatsApp:** Text messaging capabilities
- **Slack Integration:** Real-time Slack messaging
- **Mobile Native Apps:** iOS/Android applications
- **Multi-language Support:** Focus on English only for prototype
- **Advanced AI Features:** Proactive suggestions, autonomous actions without confirmation

---

## System Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         Frontend Layer                          │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Web Application (HTML/CSS/JavaScript)                   │  │
│  │  - Responsive UI (Desktop & Mobile)                      │  │
│  │  - Dashboard Components                                  │  │
│  │  - Chat Interface                                        │  │
│  │  - Settings Management                                   │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              ↓ HTTPS/WebSocket
┌─────────────────────────────────────────────────────────────────┐
│                      API Gateway / Backend                      │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Node.js Express Server                                  │  │
│  │  - REST API Endpoints                                    │  │
│  │  - Authentication Middleware (JWT)                       │  │
│  │  - Request Validation                                    │  │
│  │  - Error Handling                                        │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                    AI Orchestration Layer                       │
│  ┌────────────────────┐         ┌─────────────────────────┐    │
│  │  OpenAI Agents     │         │  Gemini API             │    │
│  │  - Complex tasks   │         │  - Quick responses      │    │
│  │  - Multi-step      │         │  - NLU processing       │    │
│  │  - Reasoning       │         │  - Multi-modal          │    │
│  └────────────────────┘         └─────────────────────────┘    │
│              ↓                              ↓                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │           AI Orchestrator (Coordinator)                  │  │
│  │  - Route requests to appropriate AI                     │  │
│  │  - Manage context and conversation state                │  │
│  │  - Coordinate multi-agent workflows                     │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                  Model Context Protocol Layer                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐ │
│  │ Calendar MCP │  │  Email MCP   │  │  Task Management MCP │ │
│  │   Server     │  │   Server     │  │       Server         │ │
│  └──────────────┘  └──────────────┘  └──────────────────────┘ │
│         ↓                  ↓                     ↓              │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │           MCP Protocol Handler (JSON-RPC)                │  │
│  │  - Tool discovery and invocation                        │  │
│  │  - Authentication and authorization                     │  │
│  │  - Request/response handling                            │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                      Data & Storage Layer                       │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Neon PostgreSQL Database (Serverless)                  │  │
│  │  - User data and authentication                         │  │
│  │  - Tasks, reminders, lists                              │  │
│  │  - Calendar events (cached)                             │  │
│  │  - Email data (cached)                                  │  │
│  │  - Conversation history                                 │  │
│  │  - Agent action logs                                    │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│              External Services (Simulated/Cached)               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐ │
│  │Google Calendar│  │    Gmail     │  │  Outlook Calendar   │ │
│  │   (Cached)    │  │  (Cached)    │  │     (Cached)        │ │
│  └──────────────┘  └──────────────┘  └──────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

### Component Descriptions

#### Frontend Layer
- **Technology:** HTML5, CSS3, Vanilla JavaScript (or lightweight framework)
- **Responsibilities:**
  - Render responsive UI components
  - Handle user interactions
  - Manage client-side state
  - Communicate with backend via REST API
  - Display real-time updates

#### API Gateway / Backend
- **Technology:** Node.js with Express
- **Responsibilities:**
  - Expose REST API endpoints
  - Authenticate and authorize requests
  - Validate input data
  - Route requests to appropriate services
  - Handle errors and logging

#### AI Orchestration Layer
- **Components:**
  - **OpenAI Agents:** Handle complex, multi-step tasks requiring reasoning
  - **Gemini API:** Handle quick responses, NLU, and multi-modal inputs
  - **AI Orchestrator:** Coordinate between AI services based on task complexity

- **Responsibilities:**
  - Analyze user intent
  - Route to appropriate AI service
  - Manage conversation context
  - Execute multi-agent workflows
  - Return structured responses

#### Model Context Protocol Layer
- **Components:**
  - **MCP Servers:** Separate servers for calendar, email, and task management
  - **MCP Handler:** Central protocol handler for JSON-RPC communication

- **Responsibilities:**
  - Expose standardized tool interfaces
  - Handle authentication for external services
  - Execute tool calls from AI agents
  - Return structured results
  - Log all interactions

#### Data & Storage Layer
- **Technology:** Neon PostgreSQL (serverless)
- **Responsibilities:**
  - Store user data and authentication
  - Persist tasks, reminders, calendar events
  - Cache external service data
  - Store conversation history
  - Log agent actions for debugging

### Data Flow Examples

#### Example 1: User Creates Task via Chat
```
1. User types: "Add 'Buy groceries' to my shopping list"
2. Frontend sends message to backend API
3. Backend forwards to AI Orchestrator
4. Orchestrator routes to Gemini API (quick NLU task)
5. Gemini extracts intent: create_task(title="Buy groceries", list="shopping")
6. Orchestrator calls Task Management MCP Server
7. MCP Server validates and creates task in database
8. Response flows back through layers
9. Frontend updates UI with new task
10. Chat shows confirmation message
```

#### Example 2: User Requests Calendar Event
```
1. User types: "Schedule meeting with John tomorrow at 2pm"
2. Frontend → Backend → AI Orchestrator
3. Orchestrator routes to OpenAI Agents (complex scheduling)
4. Agent extracts: create_event(title="Meeting with John", time="tomorrow 2pm")
5. Agent calls Calendar MCP Server via MCP Protocol
6. MCP Server checks for conflicts in database
7. If no conflict, creates event
8. Returns confirmation with event details
9. Frontend displays event in calendar widget
10. Chat shows confirmation card
```

### Scalability Considerations

- **Horizontal Scaling:** Backend can be scaled across multiple instances
- **Database:** Neon's serverless architecture handles scaling automatically
- **AI Services:** Both OpenAI and Gemini APIs scale independently
- **Caching:** Implement Redis for frequently accessed data (future)
- **Load Balancing:** Use nginx or cloud load balancer for production

---

## Database Schema

### Simplified Neon PostgreSQL Schema

```sql
-- ============================================================================
-- USERS AND AUTHENTICATION
-- ============================================================================

-- Users table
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

-- Sessions for JWT token management
CREATE TABLE sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    token_hash VARCHAR(255) NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),
    last_accessed TIMESTAMP DEFAULT NOW()
);

-- ============================================================================
-- EXTERNAL INTEGRATIONS
-- ============================================================================

-- Connected accounts (OAuth integrations) - Simplified for prototype
CREATE TABLE connected_accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    provider VARCHAR(50) NOT NULL, -- 'google', 'outlook', 'slack'
    account_email VARCHAR(255),
    status VARCHAR(20) DEFAULT 'simulated', -- 'connected', 'disconnected', 'simulated'
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(user_id, provider, account_email)
);

-- ============================================================================
-- TASK MANAGEMENT
-- ============================================================================

-- Lists (categories for tasks)
CREATE TABLE lists (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    icon VARCHAR(50) DEFAULT '📝',
    color VARCHAR(20) DEFAULT '#FF6B35',
    position INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(user_id, name)
);

-- Tasks/To-dos
CREATE TABLE tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    list_id UUID REFERENCES lists(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT FALSE,
    completed_at TIMESTAMP,
    due_date TIMESTAMP,
    priority INTEGER DEFAULT 0, -- 0=normal, 1=high, 2=urgent
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- ============================================================================
-- REMINDERS
-- ============================================================================

-- Reminders
CREATE TABLE reminders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    remind_at TIMESTAMP NOT NULL,
    completed BOOLEAN DEFAULT FALSE,
    notification_sent BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- ============================================================================
-- CALENDAR
-- ============================================================================

-- Calendar events (cached from external calendars or created directly)
CREATE TABLE calendar_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    connected_account_id UUID REFERENCES connected_accounts(id) ON DELETE SET NULL,
    external_id VARCHAR(255), -- ID from external calendar service
    title TEXT NOT NULL,
    description TEXT,
    start_time TIMESTAMP NOT NULL,
    end_time TIMESTAMP NOT NULL,
    location TEXT,
    attendees JSONB DEFAULT '[]'::jsonb,
    all_day BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- ============================================================================
-- EMAIL (SIMPLIFIED/CACHED)
-- ============================================================================

-- Emails (cached for quick access and demo purposes)
CREATE TABLE emails (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    connected_account_id UUID REFERENCES connected_accounts(id) ON DELETE SET NULL,
    external_id VARCHAR(255),
    thread_id VARCHAR(255),
    subject TEXT,
    from_address VARCHAR(255),
    to_addresses TEXT[],
    body_preview TEXT,
    received_at TIMESTAMP,
    is_read BOOLEAN DEFAULT FALSE,
    is_important BOOLEAN DEFAULT FALSE,
    labels TEXT[] DEFAULT ARRAY[]::TEXT[],
    created_at TIMESTAMP DEFAULT NOW()
);

-- ============================================================================
-- SHORTCUTS
-- ============================================================================

-- Shortcuts (quick actions)
CREATE TABLE shortcuts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    action_type VARCHAR(50) NOT NULL, -- 'create_task', 'create_event', 'send_email'
    action_config JSONB NOT NULL, -- Configuration for the action
    integrations TEXT[] DEFAULT ARRAY[]::TEXT[], -- ['google_calendar', 'slack']
    position INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- ============================================================================
-- BRIEFINGS
-- ============================================================================

-- Briefings (AI-generated daily summaries)
CREATE TABLE briefings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    content TEXT NOT NULL,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(user_id, date)
);

-- ============================================================================
-- CONVERSATIONS
-- ============================================================================

-- Conversations (chat history with Martin)
CREATE TABLE conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    message TEXT NOT NULL,
    sender VARCHAR(20) NOT NULL, -- 'user' or 'martin'
    message_type VARCHAR(50) DEFAULT 'text', -- 'text', 'action', 'system'
    metadata JSONB DEFAULT '{}'::jsonb, -- Store action details, AI provider used, etc.
    created_at TIMESTAMP DEFAULT NOW()
);

-- ============================================================================
-- AGENT ACTIONS LOG
-- ============================================================================

-- Agent actions log (for debugging and analytics)
CREATE TABLE agent_actions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    agent_type VARCHAR(50) NOT NULL, -- 'openai', 'gemini'
    action_type VARCHAR(100) NOT NULL, -- 'create_task', 'schedule_event', etc.
    input_data JSONB,
    output_data JSONB,
    status VARCHAR(20) NOT NULL, -- 'success', 'error', 'pending'
    error_message TEXT,
    execution_time_ms INTEGER,
    created_at TIMESTAMP DEFAULT NOW()
);

-- ============================================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================================

CREATE INDEX idx_sessions_user_id ON sessions(user_id);
CREATE INDEX idx_sessions_token_hash ON sessions(token_hash);
CREATE INDEX idx_sessions_expires_at ON sessions(expires_at);

CREATE INDEX idx_tasks_user_id ON tasks(user_id);
CREATE INDEX idx_tasks_list_id ON tasks(list_id);
CREATE INDEX idx_tasks_completed ON tasks(user_id, completed);
CREATE INDEX idx_tasks_due_date ON tasks(user_id, due_date) WHERE due_date IS NOT NULL;

CREATE INDEX idx_reminders_user_remind_at ON reminders(user_id, remind_at);
CREATE INDEX idx_reminders_completed ON reminders(user_id, completed);

CREATE INDEX idx_calendar_events_user_time ON calendar_events(user_id, start_time);
CREATE INDEX idx_calendar_events_time_range ON calendar_events(start_time, end_time);

CREATE INDEX idx_emails_user_received ON emails(user_id, received_at DESC);
CREATE INDEX idx_emails_is_read ON emails(user_id, is_read);

CREATE INDEX idx_conversations_user_created ON conversations(user_id, created_at DESC);

CREATE INDEX idx_connected_accounts_user ON connected_accounts(user_id);

CREATE INDEX idx_agent_actions_user_created ON agent_actions(user_id, created_at DESC);
CREATE INDEX idx_agent_actions_status ON agent_actions(status, created_at DESC);

-- ============================================================================
-- SEED DATA FOR PROTOTYPE (Optional - for demo purposes)
-- ============================================================================

-- Insert default lists for new users (can be done via trigger or application logic)
-- Example: Personal, Work, Shopping, Movies to watch

```

### Database Design Rationale

**Key Design Decisions:**

1. **UUID Primary Keys:** Better for distributed systems and prevents ID enumeration attacks
2. **JSONB Fields:** Flexible storage for settings, metadata, and configuration without schema changes
3. **Timestamps:** All tables include created_at and updated_at for audit trails
4. **Soft Deletes:** Can be implemented via deleted_at column if needed (not included in MVP)
5. **Foreign Keys:** Enforce referential integrity with CASCADE deletes where appropriate
6. **Indexes:** Strategic indexes on frequently queried columns for performance
7. **Array Types:** PostgreSQL arrays for simple lists (labels, integrations) without join tables

**Simplified for Prototype:**
- No complex OAuth token storage (access_token, refresh_token) - using simulated connections
- No detailed email body storage - only previews
- No attachment handling
- No complex permission system - simple user ownership
- No audit log tables - using agent_actions for basic logging

---

## AI Agent Architecture

### Multi-Agent Coordination Strategy

#### Agent Roles and Responsibilities

**1. OpenAI Agents (Complex Reasoning)**
- **Use Cases:**
  - Multi-step task planning
  - Complex scheduling with conflict resolution
  - Email drafting with context awareness
  - Proactive suggestions based on patterns
  - Long-form content generation

- **Models:**
  - **o1:** For complex reasoning tasks
  - **GPT-4o:** For multimodal tasks and general intelligence

- **Implementation:**
  - Use OpenAI Agents SDK (Python microservice)
  - Implement structured outputs for tool calls
  - Leverage built-in guardrails
  - Support multi-turn conversations

**2. Gemini API (Quick Responses & NLU)**
- **Use Cases:**
  - Natural language understanding
  - Quick task extraction
  - Simple queries and responses
  - Multi-modal input processing (future: images, audio)
  - Real-time chat interactions

- **Models:**
  - **Gemini 2.5 Pro:** For complex reasoning when OpenAI is unavailable
  - **Gemini 2.5 Flash:** For quick responses and simple tasks

- **Implementation:**
  - Use Gemini Node.js SDK
  - Implement function calling for tool integration
  - Support streaming responses
  - Context caching for performance

#### Orchestration Logic

**Decision Tree for Agent Selection:**

```
User Input Received
    ↓
Analyze Request Complexity
    ↓
┌───────────────────────────────────────┐
│ Is it a simple, single-step task?    │
└───────────────────────────────────────┘
    ↓ YES                    ↓ NO
Use Gemini 2.5 Flash    Use OpenAI GPT-4o or o1
    ↓                        ↓
Quick Response          Complex Reasoning
    ↓                        ↓
Execute Tool Call       Multi-step Planning
    ↓                        ↓
Return Result           Execute Steps
                            ↓
                        Return Result
```

**Complexity Criteria:**
- **Simple (Gemini Flash):**
  - Single tool call
  - Clear intent extraction
  - No multi-step planning
  - Examples: "Add task", "Show calendar", "List reminders"

- **Moderate (Gemini Pro):**
  - Multiple tool calls
  - Some context awareness needed
  - Basic reasoning
  - Examples: "What's on my schedule today?", "Summarize my emails"

- **Complex (OpenAI Agents):**
  - Multi-step workflows
  - Conflict resolution
  - Pattern analysis
  - Proactive suggestions
  - Examples: "Find the best time for a meeting with John next week", "Draft a response to my last email"

#### Agent Communication Flow

```javascript
// Pseudo-code for AI Orchestrator

class AIOrchestrator {
  async processUserMessage(userId, message, context) {
    // 1. Analyze complexity
    const complexity = await this.analyzeComplexity(message);
    
    // 2. Select appropriate agent
    let agent;
    if (complexity === 'simple') {
      agent = this.geminiFlash;
    } else if (complexity === 'moderate') {
      agent = this.geminiPro;
    } else {
      agent = this.openaiAgent;
    }
    
    // 3. Process with selected agent
    const response = await agent.process(message, context);
    
    // 4. If tool calls needed, route through MCP
    if (response.toolCalls) {
      const results = await this.executeMCPTools(response.toolCalls);
      response.results = results;
    }
    
    // 5. Generate final response
    const finalResponse = await agent.generateResponse(response);
    
    // 6. Log action
    await this.logAgentAction(userId, agent.type, response);
    
    return finalResponse;
  }
  
  async executeMCPTools(toolCalls) {
    const results = [];
    for (const call of toolCalls) {
      const result = await this.mcpHandler.executeTool(
        call.server,
        call.tool,
        call.parameters
      );
      results.push(result);
    }
    return results;
  }
}
```

#### Tool Definitions for AI Agents

**Standard Tool Interface (MCP-compatible):**

```javascript
// Calendar Tools
{
  "name": "create_calendar_event",
  "description": "Create a new calendar event",
  "parameters": {
    "title": "string (required)",
    "start_time": "ISO 8601 datetime (required)",
    "end_time": "ISO 8601 datetime (required)",
    "description": "string (optional)",
    "location": "string (optional)",
    "attendees": "array of email addresses (optional)",
    "all_day": "boolean (optional)"
  }
}

{
  "name": "find_available_slots",
  "description": "Find available time slots in calendar",
  "parameters": {
    "start_date": "ISO 8601 date (required)",
    "end_date": "ISO 8601 date (required)",
    "duration_minutes": "integer (required)",
    "preferred_times": "array of time ranges (optional)"
  }
}

// Task Tools
{
  "name": "create_task",
  "description": "Create a new task in a list",
  "parameters": {
    "title": "string (required)",
    "list_name": "string (optional, defaults to 'Personal')",
    "description": "string (optional)",
    "due_date": "ISO 8601 datetime (optional)",
    "priority": "integer 0-2 (optional)"
  }
}

{
  "name": "list_tasks",
  "description": "List tasks, optionally filtered",
  "parameters": {
    "list_name": "string (optional)",
    "completed": "boolean (optional)",
    "due_before": "ISO 8601 datetime (optional)"
  }
}

{
  "name": "complete_task",
  "description": "Mark a task as completed",
  "parameters": {
    "task_id": "UUID (required)"
  }
}

// Reminder Tools
{
  "name": "create_reminder",
  "description": "Create a time-based reminder",
  "parameters": {
    "title": "string (required)",
    "remind_at": "ISO 8601 datetime (required)",
    "description": "string (optional)"
  }
}

// Email Tools (Simplified for prototype)
{
  "name": "list_emails",
  "description": "List recent emails",
  "parameters": {
    "limit": "integer (optional, default 10)",
    "unread_only": "boolean (optional)",
    "important_only": "boolean (optional)"
  }
}

{
  "name": "summarize_email",
  "description": "Generate a summary of an email",
  "parameters": {
    "email_id": "UUID (required)"
  }
}

// Shortcut Tools
{
  "name": "execute_shortcut",
  "description": "Execute a predefined shortcut",
  "parameters": {
    "shortcut_id": "UUID (required)"
  }
}
```

#### Context Management

**Conversation Context Structure:**

```javascript
{
  "user_id": "uuid",
  "conversation_id": "uuid",
  "messages": [
    {
      "role": "user",
      "content": "Add buy milk to my shopping list",
      "timestamp": "2025-10-08T10:30:00Z"
    },
    {
      "role": "assistant",
      "content": "I've added 'buy milk' to your shopping list.",
      "tool_calls": [
        {
          "tool": "create_task",
          "parameters": {"title": "buy milk", "list_name": "shopping"}
        }
      ],
      "timestamp": "2025-10-08T10:30:02Z"
    }
  ],
  "user_context": {
    "current_lists": ["Personal", "Work", "Shopping"],
    "upcoming_events": [...],
    "recent_tasks": [...]
  }
}
```

**Context Retention:**
- Store last 10 messages in conversation context
- Include relevant user data (lists, upcoming events)
- Clear context after 30 minutes of inactivity
- Persist important context to database

#### Error Handling and Fallbacks

**Fallback Strategy:**
1. **Primary Agent Fails:** Switch to backup agent (Gemini ↔ OpenAI)
2. **Tool Execution Fails:** Return error message with retry option
3. **API Rate Limits:** Queue requests and notify user
4. **Invalid Tool Parameters:** Ask user for clarification
5. **Network Errors:** Retry with exponential backoff

**Error Response Format:**
```javascript
{
  "success": false,
  "error": {
    "code": "TOOL_EXECUTION_FAILED",
    "message": "Unable to create calendar event due to time conflict",
    "details": {...},
    "suggestions": ["Try a different time", "View calendar"]
  }
}
```

---

## MCP Integration Specification

### Model Context Protocol Implementation

#### MCP Server Architecture

**Server Structure:**

```
backend/mcp-servers/
├── calendar-server/
│   ├── server.js           # MCP server implementation
│   ├── tools.js            # Tool definitions
│   ├── handlers.js         # Tool execution handlers
│   └── config.js           # Configuration
├── task-server/
│   ├── server.js
│   ├── tools.js
│   ├── handlers.js
│   └── config.js
├── email-server/
│   ├── server.js
│   ├── tools.js
│   ├── handlers.js
│   └── config.js
└── mcp-protocol/
    ├── protocol.js         # JSON-RPC implementation
    ├── auth.js             # Authentication middleware
    └── types.js            # Type definitions
```

#### MCP Protocol Handler

**JSON-RPC Message Format:**

```javascript
// Request
{
  "jsonrpc": "2.0",
  "id": "unique-request-id",
  "method": "tools/call",
  "params": {
    "server": "calendar-server",
    "tool": "create_calendar_event",
    "arguments": {
      "title": "Team Meeting",
      "start_time": "2025-10-09T14:00:00Z",
      "end_time": "2025-10-09T15:00:00Z"
    }
  }
}

// Response (Success)
{
  "jsonrpc": "2.0",
  "id": "unique-request-id",
  "result": {
    "success": true,
    "data": {
      "event_id": "uuid",
      "title": "Team Meeting",
      "start_time": "2025-10-09T14:00:00Z",
      "end_time": "2025-10-09T15:00:00Z"
    }
  }
}

// Response (Error)
{
  "jsonrpc": "2.0",
  "id": "unique-request-id",
  "error": {
    "code": -32603,
    "message": "Internal error",
    "data": {
      "details": "Time conflict detected"
    }
  }
}
```

#### MCP Server Implementations

**1. Calendar MCP Server**

**Tools Exposed:**
- `create_calendar_event` - Create new calendar event
- `update_calendar_event` - Update existing event
- `delete_calendar_event` - Delete event
- `list_calendar_events` - List events in date range
- `find_available_slots` - Find free time slots
- `check_conflicts` - Check for scheduling conflicts

**Implementation Example:**

```javascript
// calendar-server/server.js
import { MCPServer } from '../mcp-protocol/protocol.js';
import { calendarTools } from './tools.js';
import { CalendarHandlers } from './handlers.js';

class CalendarMCPServer extends MCPServer {
  constructor(dbConnection) {
    super('calendar-server');
    this.db = dbConnection;
    this.handlers = new CalendarHandlers(dbConnection);
    this.registerTools(calendarTools);
  }
  
  async handleToolCall(toolName, parameters, context) {
    // Validate authentication
    if (!context.userId) {
      throw new Error('Authentication required');
    }
    
    // Execute tool
    switch(toolName) {
      case 'create_calendar_event':
        return await this.handlers.createEvent(context.userId, parameters);
      case 'find_available_slots':
        return await this.handlers.findAvailableSlots(context.userId, parameters);
      // ... other tools
      default:
        throw new Error(`Unknown tool: ${toolName}`);
    }
  }
}

export default CalendarMCPServer;
```

**2. Task Management MCP Server**

**Tools Exposed:**
- `create_task` - Create new task
- `update_task` - Update task details
- `complete_task` - Mark task as complete
- `delete_task` - Delete task
- `list_tasks` - List tasks with filters
- `create_list` - Create new task list
- `move_task` - Move task to different list

**3. Email MCP Server (Simplified)**

**Tools Exposed:**
- `list_emails` - List emails with filters
- `get_email` - Get full email details
- `mark_as_read` - Mark email as read
- `mark_as_important` - Mark email as important
- `summarize_email` - Generate AI summary of email
- `draft_reply` - Generate draft reply (AI-powered)

#### Authentication and Authorization

**Authentication Flow:**

```javascript
// MCP Authentication Middleware
class MCPAuthMiddleware {
  async authenticate(request) {
    // Extract user context from request
    const token = request.headers['authorization'];
    
    // Verify JWT token
    const decoded = await this.verifyToken(token);
    
    // Check user permissions for requested tool
    const hasPermission = await this.checkPermission(
      decoded.userId,
      request.params.server,
      request.params.tool
    );
    
    if (!hasPermission) {
      throw new Error('Insufficient permissions');
    }
    
    return {
      userId: decoded.userId,
      permissions: decoded.permissions
    };
  }
}
```

**Permission Model:**
- All users have full access to their own data
- MCP servers validate user_id matches authenticated user
- No cross-user data access
- Admin users can access logs and analytics (future)

#### Tool Discovery

**Tool Discovery Endpoint:**

```javascript
// GET /mcp/tools
{
  "servers": [
    {
      "name": "calendar-server",
      "description": "Calendar management tools",
      "tools": [
        {
          "name": "create_calendar_event",
          "description": "Create a new calendar event",
          "parameters": {...}
        },
        // ... more tools
      ]
    },
    {
      "name": "task-server",
      "description": "Task management tools",
      "tools": [...]
    },
    {
      "name": "email-server",
      "description": "Email management tools",
      "tools": [...]
    }
  ]
}
```

#### Error Handling

**Error Codes (JSON-RPC Standard):**
- `-32700` - Parse error
- `-32600` - Invalid request
- `-32601` - Method not found
- `-32602` - Invalid params
- `-32603` - Internal error
- `-32000 to -32099` - Server-defined errors

**Custom Error Codes:**
- `-32000` - Authentication failed
- `-32001` - Authorization failed
- `-32002` - Resource not found
- `-32003` - Validation error
- `-32004` - External service error

#### Logging and Monitoring

**MCP Interaction Logging:**

```javascript
// Log all MCP calls to agent_actions table
{
  "user_id": "uuid",
  "agent_type": "mcp",
  "action_type": "calendar-server.create_calendar_event",
  "input_data": {...},
  "output_data": {...},
  "status": "success",
  "execution_time_ms": 45
}
```

**Monitoring Metrics:**
- Request count per tool
- Average execution time
- Error rate by tool
- User activity patterns

---

## Authentication & Security

### Authentication Flow

#### User Registration

```
1. User submits email and password
2. Backend validates email format and password strength
3. Password hashed with bcrypt (10 rounds)
4. User record created in database
5. JWT token generated and returned
6. Frontend stores token in localStorage
7. User redirected to dashboard
```

#### User Login

```
1. User submits email and password
2. Backend retrieves user by email
3. Password verified with bcrypt.compare()
4. If valid, generate JWT token
5. Create session record in database
6. Return token to frontend
7. Frontend stores token and redirects to dashboard
```

#### JWT Token Structure

```javascript
{
  "header": {
    "alg": "HS256",
    "typ": "JWT"
  },
  "payload": {
    "userId": "uuid",
    "email": "user@example.com",
    "iat": 1696780800,  // Issued at
    "exp": 1696867200   // Expires (24 hours)
  },
  "signature": "..."
}
```

**Token Configuration:**
- **Algorithm:** HS256 (HMAC with SHA-256)
- **Expiration:** 24 hours
- **Refresh:** Automatic refresh on activity (future)
- **Storage:** localStorage (frontend), sessions table (backend)

#### Authentication Middleware

```javascript
// Express middleware for protected routes
async function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN
  
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Check if session is still valid
    const session = await db.query(
      'SELECT * FROM sessions WHERE user_id = $1 AND token_hash = $2 AND expires_at > NOW()',
      [decoded.userId, hashToken(token)]
    );
    
    if (session.rows.length === 0) {
      return res.status(401).json({ error: 'Session expired' });
    }
    
    // Update last accessed time
    await db.query(
      'UPDATE sessions SET last_accessed = NOW() WHERE id = $1',
      [session.rows[0].id]
    );
    
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ error: 'Invalid token' });
  }
}
```

### Security Measures

#### Password Security
- **Hashing:** bcrypt with 10 salt rounds
- **Minimum Requirements:**
  - At least 8 characters
  - Mix of uppercase, lowercase, numbers
  - Special characters recommended
- **Storage:** Never store plain text passwords
- **Reset:** Secure password reset flow (future)

#### Token Security
- **Secret Key:** Strong random secret stored in environment variable
- **Expiration:** 24-hour expiration
- **Refresh:** Implement refresh tokens (future)
- **Revocation:** Session table allows token revocation
- **HTTPS Only:** Tokens only transmitted over HTTPS in production

#### API Security
- **Rate Limiting:** Implement rate limiting per user/IP
- **Input Validation:** Validate all inputs on backend
- **SQL Injection Prevention:** Use parameterized queries
- **XSS Prevention:** Sanitize user inputs
- **CSRF Protection:** Implement CSRF tokens for state-changing operations

#### Database Security
- **Connection:** SSL/TLS encrypted connections to Neon
- **Credentials:** Store in environment variables
- **Access Control:** Principle of least privilege
- **Encryption:** Sensitive data encrypted at rest (Neon default)
- **Backups:** Regular automated backups (Neon feature)

#### External Service Security (Future)
- **OAuth 2.1:** For third-party integrations
- **Token Storage:** Encrypted token storage
- **Scope Limitation:** Request minimum necessary scopes
- **Token Refresh:** Automatic token refresh handling
- **Revocation:** Support token revocation

### Environment Variables

```bash
# Application
NODE_ENV=development
PORT=3000
FRONTEND_URL=http://localhost:3000

# Database
DATABASE_URL=postgresql://user:password@host/database?sslmode=require
NEON_PROJECT_ID=your-project-id

# Authentication
JWT_SECRET=your-very-strong-random-secret-key-here
JWT_EXPIRATION=24h

# AI Services
OPENAI_API_KEY=sk-...
GEMINI_API_KEY=...

# MCP Configuration
MCP_CALENDAR_SERVER_URL=http://localhost:3001
MCP_TASK_SERVER_URL=http://localhost:3002
MCP_EMAIL_SERVER_URL=http://localhost:3003

# External Services (Future)
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
OUTLOOK_CLIENT_ID=...
OUTLOOK_CLIENT_SECRET=...
```

---

## Settings & Configuration

### Settings Interface Specification

#### Settings Categories

**1. User Profile Settings**
- Email address (display only, not editable in prototype)
- Phone number (optional)
- Display name (optional)
- Profile picture (future)

**2. AI Configuration**
- **Primary AI Provider:**
  - Options: "Gemini" (default), "OpenAI", "Auto" (intelligent routing)
  - Description: Choose which AI service to use for chat interactions
  
- **AI Model Selection:**
  - For OpenAI: GPT-4o, o1
  - For Gemini: Gemini 2.5 Pro, Gemini 2.5 Flash
  - Default: Auto-select based on task complexity

- **Response Style:**
  - Options: "Concise", "Detailed", "Conversational"
  - Default: "Conversational"

**3. Integration Management**
- **Connected Accounts:**
  - List of connected services (Google, Outlook, Slack)
  - Status indicators (Connected, Disconnected, Simulated)
  - Connect/Disconnect buttons
  - Last sync time display

- **API Keys (Admin/Developer Mode):**
  - OpenAI API Key input
  - Gemini API Key input
  - Save/Update buttons
  - Masked display for security

**4. Notification Preferences**
- Email notifications (on/off)
- Reminder notifications (on/off)
- Briefing notifications (on/off)
- Notification time preferences

**5. Appearance Settings**
- **Theme:**
  - Options: "Dark" (default), "Light" (future)
  - Auto theme based on system preference (future)

- **Display Preferences:**
  - Calendar view: Week/Month
  - Task sorting: Priority/Date/Manual
  - Email preview length

**6. Privacy & Security**
- Change password
- View active sessions
- Logout from all devices
- Delete account (with confirmation)

**7. Advanced Settings**
- **Developer Mode:**
  - Enable/disable MCP debugging
  - View agent action logs
  - API request logging
  
- **Data Management:**
  - Export data (JSON format)
  - Clear conversation history
  - Reset to defaults

### Settings UI Components

#### Settings Modal/Page Structure

```
┌─────────────────────────────────────────────────────────────┐
│  Settings                                          [X Close] │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐  ┌────────────────────────────────────┐  │
│  │              │  │                                    │  │
│  │  Profile     │  │  User Profile                      │  │
│  │              │  │  ─────────────────────────────────  │  │
│  │  AI Config   │  │  Email: user@example.com           │  │
│  │              │  │  Phone: +1 234 567 8900            │  │
│  │  Integrations│  │                                    │  │
│  │              │  │  [Update Profile]                  │  │
│  │  Notifications│ │                                    │  │
│  │              │  │                                    │  │
│  │  Appearance  │  │                                    │  │
│  │              │  │                                    │  │
│  │  Security    │  │                                    │  │
│  │              │  │                                    │  │
│  │  Advanced    │  │                                    │  │
│  │              │  │                                    │  │
│  └──────────────┘  └────────────────────────────────────┘  │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

#### Settings API Endpoints

```javascript
// GET /api/settings
// Returns current user settings
{
  "profile": {
    "email": "user@example.com",
    "phone": "+1234567890"
  },
  "ai_config": {
    "primary_provider": "gemini",
    "model": "auto",
    "response_style": "conversational"
  },
  "integrations": [
    {
      "provider": "google",
      "status": "simulated",
      "last_sync": "2025-10-08T10:00:00Z"
    }
  ],
  "notifications": {
    "email_enabled": true,
    "reminders_enabled": true,
    "briefings_enabled": true
  },
  "appearance": {
    "theme": "dark",
    "calendar_view": "week"
  }
}

// PUT /api/settings
// Update user settings
{
  "ai_config": {
    "primary_provider": "openai"
  }
}

// Response: Updated settings object
```

### Configuration Storage

**Database Storage:**
- User settings stored in `users.settings` JSONB column
- Default settings applied on user creation
- Settings validated on update
- Settings versioning for future migrations

**Default Settings:**
```javascript
{
  "theme": "dark",
  "ai_provider": "gemini",
  "ai_model": "auto",
  "response_style": "conversational",
  "notifications_enabled": true,
  "calendar_view": "week",
  "task_sorting": "priority",
  "developer_mode": false
}
```

---

## Technology Stack

### Frontend Technologies

**Core Technologies:**
- **HTML5:** Semantic markup, accessibility features
- **CSS3:** Modern styling, flexbox, grid, animations
- **JavaScript (ES6+):** Modern JavaScript features

**Framework Options (Choose One):**

**Option 1: Vanilla JavaScript (Recommended for Prototype)**
- **Pros:** No build step, fast development, lightweight
- **Cons:** More manual DOM manipulation
- **Use Case:** Quick prototype, minimal dependencies

**Option 2: React**
- **Pros:** Component reusability, large ecosystem, familiar
- **Cons:** Build step required, larger bundle size
- **Use Case:** If planning to scale to full application

**Option 3: Vue.js**
- **Pros:** Easy to learn, good documentation, lightweight
- **Cons:** Smaller ecosystem than React
- **Use Case:** Balance between simplicity and features

**Recommended for Prototype: Vanilla JavaScript with modular structure**

**UI Libraries:**
- **No heavy frameworks** - Keep it lightweight
- **Custom CSS** - Based on Martin's design system
- **Icons:** Use SVG icons or simple icon font

**Frontend Structure:**
```
final/
├── index.html              # Main application page
├── login.html              # Login/register page
├── css/
│   ├── main.css            # Global styles
│   ├── dashboard.css       # Dashboard-specific styles
│   ├── chat.css            # Chat interface styles
│   ├── settings.css        # Settings modal styles
│   └── responsive.css      # Mobile responsive styles
├── js/
│   ├── main.js             # Application initialization
│   ├── auth.js             # Authentication logic
│   ├── api.js              # API client
│   ├── dashboard.js        # Dashboard components
│   ├── chat.js             # Chat interface
│   ├── ai-orchestrator.js  # AI coordination (client-side)
│   ├── settings.js         # Settings management
│   └── utils.js            # Utility functions
└── assets/
    ├── icons/              # SVG icons
    └── images/             # Images (logo, etc.)
```

### Backend Technologies

**Runtime & Framework:**
- **Node.js:** v18+ (LTS)
- **Express.js:** v4.18+ (Web framework)
- **Alternative:** Fastify (if performance is critical)

**Database:**
- **Neon PostgreSQL:** Serverless PostgreSQL
- **Driver:** `@neondatabase/serverless` or `pg` (node-postgres)
- **Connection Pooling:** Built-in with Neon driver

**Authentication:**
- **jsonwebtoken:** JWT token generation and verification
- **bcrypt:** Password hashing
- **express-rate-limit:** Rate limiting middleware

**AI Integration:**
- **OpenAI:**
  - `openai` npm package (v4+)
  - OpenAI Agents SDK (Python microservice)
- **Gemini:**
  - `@google/generative-ai` npm package
  - Gemini Node.js SDK

**MCP Implementation:**
- **Custom JSON-RPC implementation**
- **WebSocket support:** `ws` package (optional)
- **HTTP/HTTPS:** Standard Express routes

**Utilities:**
- **dotenv:** Environment variable management
- **cors:** CORS middleware
- **helmet:** Security headers
- **morgan:** HTTP request logging
- **joi:** Input validation

**Backend Structure:**
```
final/backend/
├── server.js               # Main server entry point
├── config/
│   ├── database.js         # Database connection
│   ├── auth.js             # Auth configuration
│   └── ai.js               # AI service configuration
├── routes/
│   ├── auth.routes.js      # Authentication endpoints
│   ├── tasks.routes.js     # Task management endpoints
│   ├── calendar.routes.js  # Calendar endpoints
│   ├── reminders.routes.js # Reminder endpoints
│   ├── chat.routes.js      # Chat/AI endpoints
│   └── settings.routes.js  # Settings endpoints
├── middleware/
│   ├── auth.middleware.js  # JWT authentication
│   ├── validation.middleware.js  # Input validation
│   └── error.middleware.js # Error handling
├── services/
│   ├── ai-orchestrator.js  # AI coordination service
│   ├── openai.service.js   # OpenAI integration
│   ├── gemini.service.js   # Gemini integration
│   └── mcp.service.js      # MCP protocol handler
├── mcp-servers/
│   ├── calendar-server/
│   │   ├── server.js
│   │   ├── tools.js
│   │   └── handlers.js
│   ├── task-server/
│   │   ├── server.js
│   │   ├── tools.js
│   │   └── handlers.js
│   └── email-server/
│       ├── server.js
│       ├── tools.js
│       └── handlers.js
├── models/
│   ├── user.model.js       # User data access
│   ├── task.model.js       # Task data access
│   ├── calendar.model.js   # Calendar data access
│   └── conversation.model.js  # Chat history access
└── utils/
    ├── logger.js           # Logging utility
    ├── validators.js       # Validation helpers
    └── helpers.js          # General helpers
```

### Database

**Primary Database:**
- **Neon PostgreSQL:** Serverless, auto-scaling
- **Version:** PostgreSQL 15+
- **Connection:** SSL/TLS encrypted

**Schema Management:**
- **Migration Tool:** Plain SQL files (for prototype)
- **Future:** Consider Prisma or Knex for migrations

**Database Files:**
```
final/backend/
├── db-schema.sql           # Complete schema definition
├── db-seed.sql             # Sample data for demo (optional)
└── migrations/             # Future migration files
```

### Development Tools

**Code Quality:**
- **ESLint:** JavaScript linting
- **Prettier:** Code formatting
- **Git:** Version control

**Testing (Future):**
- **Jest:** Unit testing
- **Supertest:** API testing
- **Playwright:** E2E testing

**Development Server:**
- **nodemon:** Auto-restart on file changes
- **Live Server:** Frontend development server

### Deployment Considerations

**Hosting Options:**
- **Frontend:** Vercel, Netlify, or GitHub Pages
- **Backend:** Vercel, Railway, Render, or AWS
- **Database:** Neon (already serverless)

**Environment:**
- **Development:** Local development with .env file
- **Production:** Environment variables via hosting platform

**Build Process:**
- **Frontend:** No build step for vanilla JS (or Vite for frameworks)
- **Backend:** No build step for Node.js

---

## Implementation Roadmap

### Phase 1: Foundation (Step 3 - WebAppBuilder)

**Objective:** Set up project structure, database, and basic authentication

**Tasks:**
1. **Project Setup**
   - Initialize project directory structure
   - Set up package.json with dependencies
   - Configure environment variables
   - Set up Git repository

2. **Database Setup**
   - Create Neon database project
   - Execute schema creation (db-schema.sql)
   - Test database connection
   - Create seed data (optional)

3. **Backend Foundation**
   - Set up Express server
   - Implement database connection
   - Create authentication endpoints (register, login)
   - Implement JWT middleware
   - Set up error handling

4. **Frontend Foundation**
   - Create HTML structure (login, dashboard)
   - Implement basic CSS (dark theme)
   - Create authentication UI
   - Implement API client
   - Set up routing (if using framework)

5. **Testing**
   - Test user registration
   - Test user login
   - Test JWT authentication
   - Test database operations

**Deliverables:**
- Working authentication system
- Database schema deployed
- Basic frontend and backend structure
- API documentation (basic)

### Phase 2: Core Features (Step 4 - GeneralistAgent)

**Objective:** Implement core productivity features (tasks, calendar, reminders)

**Tasks:**
1. **Task Management**
   - Backend: Task CRUD endpoints
   - Backend: List management endpoints
   - Frontend: Task list UI components
   - Frontend: Task creation/editing forms
   - Integration: Connect frontend to backend

2. **Calendar Management**
   - Backend: Calendar event CRUD endpoints
   - Backend: Availability checking logic
   - Frontend: Calendar widget (week view)
   - Frontend: Event creation modal
   - Integration: Connect frontend to backend

3. **Reminders**
   - Backend: Reminder CRUD endpoints
   - Frontend: Reminder list UI
   - Frontend: Reminder creation form
   - Integration: Connect frontend to backend

4. **Dashboard Layout**
   - Frontend: Three-column layout (desktop)
   - Frontend: Responsive mobile layout
   - Frontend: Navigation sidebar
   - Frontend: Component integration
   - CSS: Responsive design implementation

5. **Testing**
   - Test all CRUD operations
   - Test responsive design
   - Test data persistence
   - User acceptance testing

**Deliverables:**
- Functional task management
- Functional calendar management
- Functional reminders
- Responsive dashboard UI
- API documentation (complete)

### Phase 3: AI Integration (Step 5 - GeneralistAgent)

**Objective:** Integrate AI agents and MCP protocol

**Tasks:**
1. **AI Service Setup**
   - Set up OpenAI API integration
   - Set up Gemini API integration
   - Implement AI orchestrator
   - Configure model selection logic
   - Test AI service connections

2. **MCP Server Implementation**
   - Implement MCP protocol handler (JSON-RPC)
   - Create Calendar MCP server
   - Create Task MCP server
   - Create Email MCP server (simplified)
   - Test MCP tool calls

3. **AI Agent Integration**
   - Define tool interfaces for AI agents
   - Implement tool calling for OpenAI
   - Implement function calling for Gemini
   - Connect AI agents to MCP servers
   - Test end-to-end AI workflows

4. **Chat Interface**
   - Frontend: Chat UI component
   - Frontend: Message input and display
   - Backend: Chat endpoint
   - Backend: Conversation history storage
   - Integration: Connect chat to AI orchestrator

5. **AI Features**
   - Natural language task creation
   - Natural language event creation
   - Natural language reminder setting
   - Email summarization (if time permits)
   - Briefing generation (if time permits)

6. **Testing**
   - Test AI intent recognition
   - Test tool execution
   - Test multi-turn conversations
   - Test error handling
   - Performance testing

**Deliverables:**
- Working AI chat interface
- Functional MCP servers
- AI-powered task/calendar/reminder creation
- Conversation history
- AI orchestration documentation

### Phase 4: Polish & Documentation (Step 5 - GeneralistAgent)

**Objective:** Complete remaining features, polish UI, and create documentation

**Tasks:**
1. **Remaining Features**
   - Shortcuts implementation
   - Email inbox (simplified/cached)
   - Briefings (if not done in Phase 3)
   - Settings interface
   - Profile management

2. **UI/UX Polish**
   - Refine visual design
   - Add loading states
   - Add error messages
   - Add success notifications
   - Improve animations and transitions

3. **Settings & Configuration**
   - Implement settings modal
   - AI provider selection
   - Integration management UI
   - Profile settings
   - Theme preferences (if time permits)

4. **Documentation**
   - README.md with setup instructions
   - API documentation
   - Architecture documentation
   - Deployment guide
   - User guide

5. **Testing & Bug Fixes**
   - Comprehensive testing
   - Bug fixes
   - Performance optimization
   - Security review
   - Cross-browser testing

**Deliverables:**
- Complete prototype application
- Polished UI/UX
- Settings interface
- Complete documentation
- Deployment-ready code

### Timeline Estimates

**Phase 1 (Foundation):** 2-3 days
**Phase 2 (Core Features):** 3-4 days
**Phase 3 (AI Integration):** 4-5 days
**Phase 4 (Polish & Documentation):** 2-3 days

**Total Estimated Time:** 11-15 days

### Success Metrics

**Functional Metrics:**
- ✅ User can register and login
- ✅ User can create, view, and complete tasks
- ✅ User can create and view calendar events
- ✅ User can set and view reminders
- ✅ User can chat with AI assistant
- ✅ AI can create tasks/events via natural language
- ✅ MCP servers execute tool calls successfully
- ✅ Settings can be configured and saved

**Technical Metrics:**
- ✅ All API endpoints functional
- ✅ Database schema deployed and working
- ✅ Authentication secure (JWT, bcrypt)
- ✅ Responsive design works on mobile and desktop
- ✅ AI orchestration routes requests correctly
- ✅ MCP protocol implemented correctly

**Quality Metrics:**
- ✅ Code is well-organized and documented
- ✅ UI is visually appealing and user-friendly
- ✅ Error handling is comprehensive
- ✅ Documentation is complete and clear
- ✅ Application is deployment-ready

---

## Appendix

### API Endpoint Reference

**Authentication Endpoints:**
```
POST   /api/auth/register      # Register new user
POST   /api/auth/login         # Login user
POST   /api/auth/logout        # Logout user
GET    /api/auth/me            # Get current user info
```

**Task Endpoints:**
```
GET    /api/tasks              # List all tasks
POST   /api/tasks              # Create new task
GET    /api/tasks/:id          # Get task by ID
PUT    /api/tasks/:id          # Update task
DELETE /api/tasks/:id          # Delete task
PATCH  /api/tasks/:id/complete # Mark task as complete
```

**List Endpoints:**
```
GET    /api/lists              # List all lists
POST   /api/lists              # Create new list
PUT    /api/lists/:id          # Update list
DELETE /api/lists/:id          # Delete list
```

**Calendar Endpoints:**
```
GET    /api/calendar/events    # List calendar events
POST   /api/calendar/events    # Create new event
GET    /api/calendar/events/:id # Get event by ID
PUT    /api/calendar/events/:id # Update event
DELETE /api/calendar/events/:id # Delete event
GET    /api/calendar/availability # Check availability
```

**Reminder Endpoints:**
```
GET    /api/reminders          # List all reminders
POST   /api/reminders          # Create new reminder
GET    /api/reminders/:id      # Get reminder by ID
PUT    /api/reminders/:id      # Update reminder
DELETE /api/reminders/:id      # Delete reminder
PATCH  /api/reminders/:id/complete # Mark reminder as complete
```

**Chat Endpoints:**
```
POST   /api/chat/message       # Send message to AI
GET    /api/chat/history       # Get conversation history
DELETE /api/chat/history       # Clear conversation history
```

**Settings Endpoints:**
```
GET    /api/settings           # Get user settings
PUT    /api/settings           # Update user settings
```

**MCP Endpoints:**
```
POST   /api/mcp/call           # Execute MCP tool call
GET    /api/mcp/tools          # List available tools
```

### Environment Setup Guide

**Prerequisites:**
- Node.js v18+ installed
- Neon account created
- OpenAI API key
- Gemini API key

**Setup Steps:**
1. Clone repository
2. Install dependencies: `npm install`
3. Create `.env` file with required variables
4. Create Neon database and copy connection string
5. Run database schema: `psql $DATABASE_URL -f backend/db-schema.sql`
6. Start backend: `npm run dev`
7. Open frontend: `http://localhost:3000`

### Troubleshooting Guide

**Common Issues:**
1. **Database connection fails:** Check DATABASE_URL and SSL settings
2. **JWT authentication fails:** Verify JWT_SECRET is set
3. **AI API calls fail:** Check API keys and rate limits
4. **CORS errors:** Configure CORS middleware correctly
5. **MCP tool calls fail:** Check MCP server is running and accessible

### Future Enhancements

**Post-Prototype Features:**
1. Real OAuth integrations (Google, Outlook, Slack)
2. Voice interaction (Twilio, SIP)
3. SMS/WhatsApp messaging
4. Mobile native apps (iOS, Android)
5. Advanced AI features (proactive suggestions, autonomous actions)
6. Multi-language support
7. Team collaboration features
8. Advanced analytics and insights
9. Custom AI training on user data
10. Integration marketplace

---

**Document Status:** Complete and ready for implementation  
**Next Step:** Step 3 - WebAppBuilder (Foundation Phase)  
**Last Updated:** October 8, 2025
