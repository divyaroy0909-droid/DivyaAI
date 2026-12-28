# DivyaAI 🤖

### Your All-in-One Multi-Agent AI Platform

DivyaAI is a full-stack, microservices-based AI platform designed to bring multiple specialized AI agents into one unified application. Users will be able to interact with different AI agents for tasks such as general conversations, coding, web research, document analysis, PDF question answering, presentation generation, and image generation.

The platform is being developed with a scalable backend architecture, centralized API Gateway, authentication, AI orchestration, and a credit-based usage system.

---

## 1. System Architecture

DivyaAI follows a **microservices architecture** in which different backend services handle independent responsibilities.

```mermaid
flowchart TB
    U[User] --> FE[React Frontend]
    FE --> FB[Firebase Authentication]
    FE --> GW[API Gateway - Express]

    GW --> AUTH[Auth Service]
    GW --> CHAT[Chat Service]
    GW --> AGENT[Agent Service]
    GW --> BILL[Billing Service]

    AUTH --> MDB[(MongoDB)]
    CHAT --> MDB
    CHAT --> REDIS[(Redis)]
    AGENT --> LG[LangGraph / LangChain]
    LG --> LLM[OpenRouter / LLM Providers]
    AGENT --> Q[(Qdrant Vector Database)]
    BILL --> RP[Razorpay]
    BILL --> MDB

    AGENT --> S3[AWS S3]
    FE --> CDN[CloudFront]
```

*The diagram represents the intended architecture. Components shown beyond the currently implemented authentication flow are planned integrations.*

---

## 2. Technology Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- Redux Toolkit
- Axios
- Firebase Authentication

### Backend
- Node.js
- Express.js
- JavaScript ES Modules
- Microservices Architecture
- HTTP Proxy Middleware

### Database & Storage
- MongoDB
- Mongoose
- Redis (planned)
- Qdrant Vector Database (planned)
- AWS S3 (planned)
- AWS CloudFront (planned)

### AI Infrastructure
- LangChain
- LangGraph
- OpenRouter
- DeepSeek models
- Tool Calling
- Streaming Responses

### Authentication & Payments
- Firebase Authentication
- Firebase Admin SDK
- JWT / Session Cookies
- Razorpay (planned)

### DevOps & Deployment
- Docker (planned)
- AWS Deployment (planned)
- CI/CD Pipeline (planned)

---

## 3. Backend Architecture

The backend is divided into independently manageable services.

### API Gateway

**Location:** `backend/gateway/`

The API Gateway acts as the single entry point for frontend requests.

Responsibilities:
- Receive frontend API requests.
- Route requests to the appropriate microservice.
- Handle centralized CORS configuration.
- Provide a unified backend entry point.
- Support future middleware for rate limiting and request validation.

Example routing:

| API Route | Target Service |
|---|---|
| `/auth/*` | Auth Service |
| `/chat/*` | Chat Service |
| `/agent/*` | Agent Service |
| `/billing/*` | Billing Service |

### Auth Service

**Location:** `backend/services/auth/`

The Auth Service manages user authentication and persistence.

Responsibilities:
- Verify Firebase authentication tokens.
- Authenticate Google login requests.
- Identify existing users using their Firebase UID.
- Create new users in MongoDB.
- Maintain user profile information.
- Handle session cookie creation.

**Current authentication flow:**

1. User clicks Google Sign-In.
2. Firebase authenticates the user.
3. Frontend obtains a Firebase ID token.
4. Frontend sends the token to `/auth/login`.
5. API Gateway forwards the request to Auth Service.
6. Auth Service verifies the token using Firebase Admin SDK.
7. Auth Service searches MongoDB using `firebaseUid`.
8. If the user doesn't exist, a new user document is created.
9. Auth Service returns the authenticated user information.

### Chat Service (Planned)

Responsible for managing conversations and chat history.

Responsibilities:
- Create conversations.
- Store and retrieve messages.
- Maintain conversation history.
- Manage chat context.
- Support streaming AI responses.

### Agent Service (Planned)

Responsible for AI agent execution and orchestration.

Responsibilities:
- Select the appropriate AI agent.
- Execute agent workflows.
- Manage LLM interactions.
- Handle tool calling.
- Coordinate multi-step tasks.
- Stream generated responses.

### Billing Service (Planned)

Responsible for usage limits and payment management.

Responsibilities:
- Manage user credits.
- Track AI usage.
- Process payments through Razorpay.
- Maintain transaction history.
- Handle credit deductions.

---

## 4. AI Agent Architecture

DivyaAI aims to provide multiple specialized AI agents instead of relying on one general-purpose chatbot.

| Agent | Responsibility |
|---|---|
| Chat Agent | General-purpose AI conversations |
| Search Agent | Web research and information retrieval |
| Coding Agent | Code generation, debugging and assistance |
| Vision Agent | Image understanding and analysis |
| PDF Agent | PDF reading and summarization |
| PDF-RAG Agent | Document-based retrieval augmented generation |
| PPT Agent | Presentation generation |
| Image Agent | AI image generation |

### AI Orchestration

LangGraph and LangChain are intended to coordinate AI workflows.

Expected execution flow:

```mermaid
flowchart TD
    A[User Request] --> B[Agent Router]
    B --> C{Select Agent}
    C --> D[Chat Agent]
    C --> E[Search Agent]
    C --> F[Coding Agent]
    C --> G[Vision Agent]
    C --> H[Document Agent]

    D --> I[LLM Provider]
    E --> I
    F --> I
    G --> I
    H --> I

    I --> J[Response Processing]
    J --> K[Stream Response to Frontend]
```

OpenRouter will serve as the model access layer, with DeepSeek models among the intended LLM options.

---

## 5. Database Architecture

### MongoDB

MongoDB is the primary application database.

The current Auth Service uses a User model containing:

| Field | Description |
|---|---|
| `_id` | MongoDB document ID |
| `firebaseUid` | Unique Firebase user ID |
| `name` | User's display name |
| `email` | User's email |
| `avatar` | Profile picture URL |
| `createdAt` | Account creation timestamp |
| `updatedAt` | Last update timestamp |

The `firebaseUid` field has a unique index to prevent duplicate user records for the same Firebase account.

Future collections may include:
- Users
- Conversations
- Messages
- Agent executions
- Transactions
- Credit usage

### Redis (Planned)

Redis is intended for:
- Session management.
- Caching.
- Temporary conversation state.
- Frequently accessed data.

### Qdrant (Planned)

Qdrant will support vector storage and semantic retrieval for document-based RAG workflows.

---

## 6. Frontend Architecture

The frontend is built using React and Vite.

Main responsibilities:
- User interface and navigation.
- Google authentication.
- API communication through Axios.
- Application state management using Redux Toolkit.
- Chat interface.
- Agent selection and interaction.
- Streaming AI response display.
- User profile and credit management.

The frontend communicates with the backend through the API Gateway rather than directly accessing individual microservices.

---

## 7. Project Structure

Current known repository structure:

```text
DivyaAI/
│
├── backend/
│   │
│   ├── gateway/
│   │   ├── index.js
│   │   └── package.json
│   │
│   └── services/
│       │
│       └── auth/
│           ├── config/
│           │   ├── db.js
│           │   └── firebase.js
│           │
│           ├── controllers/
│           │   └── auth.controller.js
│           │
│           ├── models/
│           │   └── user.model.js
│           │
│           ├── routes/
│           │   └── auth.route.js
│           │
│           ├── index.js
│           └── package.json
│
└── frontend/
    ├── src/
    │   ├── utils/
    │   │   ├── axios.js
    │   │   └── firebase.js
    │   └── App.jsx
    │
    └── package.json
```

*This shows the current known structure, not every file or future service directory.*

---

## 8. Running the Project Locally

DivyaAI currently uses separate development processes for the frontend, API Gateway, and Auth Service.

### Prerequisites

- Node.js and npm
- MongoDB connection string
- Firebase project with Google Authentication enabled
- Firebase Admin service account credentials

### Step 1: Clone Repository

```bash
git clone https://github.com/divyaroy0909-droid/DivyaAI.git
cd DivyaAI
```

### Step 2: Install Dependencies

Install dependencies inside each application directory:

```bash
cd backend/services/auth
npm install
```

```bash
cd backend/gateway
npm install
```

```bash
cd frontend
npm install
```

### Step 3: Configure Environment Variables

Configure the Auth Service `.env`:

```env
PORT=8001
MONGODB_URI=your_mongodb_connection_string
```

Configure the API Gateway `.env`:

```env
PORT=8000
AUTH_SERVICE=http://localhost:8001
```

Configure the frontend `.env`:

```env
VITE_SERVER_URL=http://localhost:8000
```

Also configure your Firebase Admin credentials securely using the service account configuration expected by the Auth Service.

**Never commit `.env` files, Firebase service account keys, API keys, or other secrets to GitHub.**

### Step 4: Start Auth Service

Open a terminal:

```bash
cd backend/services/auth
npm run dev
```

Expected output:

```text
MongoDB connected successfully
Auth service started at 8001
```

### Step 5: Start API Gateway

Open another terminal:

```bash
cd backend/gateway
npm run dev
```

Expected output:

```text
gateway started at 8000
```

### Step 6: Start Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

Open the local Vite URL, normally:

```text
http://localhost:5173
```

---

## 9. Current Development Status

DivyaAI is under active development.

### Implemented

- [x] React + Vite frontend setup.
- [x] Express API Gateway.
- [x] Auth microservice.
- [x] MongoDB connection using Mongoose.
- [x] Firebase Admin SDK integration.
- [x] Google Sign-In through Firebase.
- [x] Firebase ID token verification.
- [x] User creation and lookup in MongoDB.
- [x] Unique Firebase UID index.
- [x] Frontend-to-Gateway-to-Auth request flow.
- [x] Basic CORS configuration.

### Planned / In Progress

- [ ] Redis session management.
- [ ] Protected routes and persistent frontend auth state.
- [ ] Chat microservice.
- [ ] Agent microservice.
- [ ] Billing microservice.
- [ ] LangGraph agent orchestration.
- [ ] OpenRouter and DeepSeek integration.
- [ ] AI response streaming.
- [ ] Specialized AI agents.
- [ ] PDF RAG with Qdrant.
- [ ] Credit-based usage system.
- [ ] Razorpay integration.
- [ ] AWS S3 and CloudFront.
- [ ] Docker containerization.
- [ ] AWS deployment.
- [ ] CI/CD pipeline.

---

## 10. Future Vision

The long-term goal of DivyaAI is to build a unified AI workspace where users can delegate different tasks to specialized AI agents through one application.

The platform is designed around:
- Modular microservices.
- Specialized AI agents.
- Scalable LLM orchestration.
- Retrieval augmented generation.
- Secure user authentication.
- Credit-based monetization.
- Cloud infrastructure and deployment.

---

## 11. Repository

**GitHub:** https://github.com/divyaroy0909-droid/DivyaAI

---

*DivyaAI — One Platform. Multiple Agents. Limitless Possibilities.*
