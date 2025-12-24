# PromptSite - Complete Application Documentation

**AI-Powered Website Builder**
*Version 1.0 | December 2024*

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Application Overview](#2-application-overview)
3. [Technology Stack](#3-technology-stack)
4. [Architecture](#4-architecture)
5. [Features & Functionality](#5-features--functionality)
6. [User Workflows](#6-user-workflows)
7. [Data Models](#7-data-models)
8. [API Reference](#8-api-reference)
9. [Security](#9-security)
10. [Project Structure](#10-project-structure)
11. [Development Roadmap](#11-development-roadmap)

---

## 1. Executive Summary

### What is PromptSite?

PromptSite is an **AI-powered website builder** that enables users to create fully functional websites through natural language prompts. The platform eliminates the need for coding knowledge by leveraging Google's Gemini AI to transform plain English descriptions into production-ready HTML, CSS, and JavaScript code.

### Core Value Proposition

| Benefit | Description |
|---------|-------------|
| **No-Code Creation** | Build websites without writing a single line of code |
| **Rapid Development** | Generate complete websites in minutes, not days |
| **Iterative Refinement** | Refine your website through conversational AI chat |
| **Professional Quality** | AI generates clean, responsive, production-ready code |
| **Version Control** | Track changes and rollback to any previous version |
| **Team Collaboration** | Work together with role-based access control |

### Target Users

- Entrepreneurs and small business owners
- Freelancers and creative professionals
- Marketing teams needing landing pages
- Anyone who needs a website but lacks technical skills

---

## 2. Application Overview

### 2.1 The "Prompt-to-Website" Concept

PromptSite's revolutionary approach allows users to:

1. **Describe** their desired website in natural language
2. **Configure** brand settings (colors, fonts, tone)
3. **Select** which pages to generate
4. **Generate** the complete website with AI
5. **Iterate** through chat-based refinements
6. **Deploy** to production with one click

### 2.2 Key Differentiators

- **Conversational Interface**: Unlike traditional drag-and-drop builders, PromptSite uses natural language
- **AI-First Approach**: Every aspect of website creation is AI-assisted
- **Full Code Ownership**: Users get clean, exportable HTML/CSS/JS code
- **Multi-Environment Deployment**: Preview, Staging, and Production environments
- **Enterprise Features**: Role-based access, audit logs, and team management

---

## 3. Technology Stack

### 3.1 Frontend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 16 | React framework with App Router |
| **React** | 19 | UI component library |
| **Tailwind CSS** | 4 | Utility-first styling |
| **TypeScript** | Latest | Type-safe development |

### 3.2 Backend Technologies

| Technology | Purpose |
|------------|---------|
| **Next.js API Routes** | RESTful API endpoints |
| **SQLite** | Relational database (better-sqlite3) |
| **AWS S3** | File storage for generated websites |

### 3.3 AI & Machine Learning

| Technology | Purpose |
|------------|---------|
| **Google Gemini 2.5-flash** | Code generation from natural language |

### 3.4 Authentication & Security

| Technology | Purpose |
|------------|---------|
| **Custom Auth System** | Email/password authentication |
| **TOTP (Time-based OTP)** | Two-factor authentication |
| **PBKDF2/Scrypt** | Password hashing |

### 3.5 Development Tools

| Tool | Purpose |
|------|---------|
| **ESLint** | Code quality and linting |
| **Babel React Compiler** | Build optimization |
| **TypeScript** | Static type checking |

---

## 4. Architecture

### 4.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                            │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐ │
│  │   Auth UI   │  │  Dashboard  │  │   Builder Workspace     │ │
│  │  (Sign In/  │  │  (Projects  │  │  (Chat + Preview +      │ │
│  │   Sign Up)  │  │   Grid)     │  │   Files + Versions)     │ │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                         API LAYER                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌────────────────┐  │
│  │  /auth   │  │/projects │  │ /generate│  │    /orgs       │  │
│  │  routes  │  │  routes  │  │  routes  │  │    routes      │  │
│  └──────────┘  └──────────┘  └──────────┘  └────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                       SERVICE LAYER                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌────────────────┐  │
│  │  Auth    │  │  Store   │  │  Gemini  │  │      S3        │  │
│  │  Service │  │  (CRUD)  │  │    AI    │  │    Storage     │  │
│  └──────────┘  └──────────┘  └──────────┘  └────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                       DATA LAYER                                │
│  ┌─────────────────────────┐  ┌─────────────────────────────┐  │
│  │        SQLite           │  │         AWS S3              │  │
│  │   (Users, Projects,     │  │   (Generated Website        │  │
│  │    Sessions, Orgs)      │  │    Files & Assets)          │  │
│  └─────────────────────────┘  └─────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

### 4.2 Request Flow

```
User Input (Prompt)
       │
       ▼
┌──────────────┐
│  Next.js UI  │
└──────────────┘
       │
       ▼
┌──────────────┐
│  API Route   │
│  /generate   │
└──────────────┘
       │
       ▼
┌──────────────┐
│ Gemini AI    │ ──► Generates HTML/CSS/JS
└──────────────┘
       │
       ▼
┌──────────────┐
│  AWS S3      │ ──► Stores generated files
└──────────────┘
       │
       ▼
┌──────────────┐
│  SQLite DB   │ ──► Saves version metadata
└──────────────┘
       │
       ▼
Preview URL returned to user
```

---

## 5. Features & Functionality

### 5.1 Authentication System

#### Sign Up
- Email and password registration
- Password strength validation
- Automatic organization creation

#### Sign In
- Email/password authentication
- Optional two-factor authentication (TOTP)
- Session management with expiration

#### Two-Factor Authentication
- TOTP-based (Google Authenticator compatible)
- QR code setup flow
- Backup codes support

### 5.2 Dashboard

The main dashboard provides:

- **Overview Statistics**: Total projects, published sites, usage metrics
- **Quick Actions**: Create new project, view recent projects
- **Usage Tracking**: Tokens used, build minutes consumed

### 5.3 Projects Management

#### Projects Grid
- Card-based project display
- Status indicators (Draft, Generating, Ready, Published)
- Filters: All, Favorites, Archived
- Search and sort functionality
- Quick actions menu per project

#### Project Status Types

| Status | Description |
|--------|-------------|
| `draft` | Project created but not generated |
| `generating` | AI is currently generating the website |
| `ready` | Website generated and ready for preview |
| `published` | Website is live in production |

### 5.4 Project Creation Wizard (4 Steps)

#### Step 1: Prompt
- Large text area for website description
- Quick tags for common types:
  - Business
  - Portfolio
  - Landing Page
  - Blog
- Optional: Include contact form

**Example Prompt:**
> "Create a modern portfolio website for a freelance photographer. Include a hero section with a stunning background image, a gallery grid showcasing work, an about section with bio, and a contact form. Use a dark theme with elegant typography."

#### Step 2: Brand Settings
- **Accent Color**: Color picker with presets
- **Font Family**: Inter, Roboto, Poppins, etc.
- **Tone**: Professional, Friendly, or Bold

#### Step 3: Page Selection
Choose which pages to generate:
- Homepage (required)
- About
- Contact
- Services/Pricing
- Portfolio/Gallery
- Blog

#### Step 4: Generate
- AI generates all selected pages
- Progress indicator shows generation status
- Preview becomes available upon completion

### 5.5 Builder Workspace

The workspace features a **3-panel layout**:

#### Left Panel: Chat Interface
- Conversation history with AI
- Task progress indicators:
  - Planning
  - Generating
  - Building
  - Styling
- Prompt input for iterative changes

#### Center Panel: Live Preview
- Real-time website preview
- Device toggle: Desktop / Tablet / Mobile
- Shareable preview URL
- Refresh and zoom controls

#### Right Panel: Tabs
1. **Files**: Generated code file tree
2. **Versions**: Version history with restore capability
3. **Logs**: Build output and error logs
4. **Assets**: Image and font management

### 5.6 Version Control

- Automatic version creation on each generation
- Version metadata:
  - Version number
  - Author
  - Timestamp
  - Change summary
- One-click restore to any previous version
- Version comparison (diff view)

### 5.7 Publishing & Deployment

#### Deployment Environments

| Environment | Purpose |
|-------------|---------|
| **Preview** | Internal testing and review |
| **Staging** | Pre-production testing |
| **Production** | Live public website |

#### Deployment Features
- One-click deployment to any environment
- Custom domain configuration
- Environment variables management
- Deploy history with rollback
- Build status and logs
- SSL certificate management

### 5.8 Organization Management

#### Team Management
- Invite team members via email
- Role assignment during invitation
- Member list with role display
- Remove or update member roles

#### Role-Based Access Control (RBAC)

| Role | Permissions |
|------|-------------|
| **Owner** | Full access, billing, delete org |
| **Admin** | Manage members, all project operations |
| **Editor** | Create, edit, publish projects |
| **Viewer** | View projects and previews only |

#### Organization Settings
- Organization name and slug
- Security settings (enforce MFA)
- SSO configuration (enterprise)
- Billing and subscription management

### 5.9 Audit Logging

All critical actions are logged:
- User authentication events
- Project CRUD operations
- Publishing actions
- Member management changes
- Settings modifications

Audit log entry includes:
- Timestamp
- Actor (user email)
- Action type
- Target resource
- IP address

### 5.10 Templates

Pre-built website templates for quick starts:

| Category | Examples |
|----------|----------|
| **Business** | Corporate, Startup, Agency |
| **E-commerce** | Product Landing, Shop |
| **Portfolio** | Designer, Photographer, Developer |
| **Creative** | Studio, Art Gallery |

---

## 6. User Workflows

### 6.1 New User Onboarding

```
1. Visit landing page
           │
           ▼
2. Click "Get Started"
           │
           ▼
3. Sign up with email/password
           │
           ▼
4. Organization auto-created
           │
           ▼
5. Redirected to dashboard
           │
           ▼
6. Create first project
```

### 6.2 Creating a Website

```
1. Click "New Project"
           │
           ▼
2. Enter website description (prompt)
           │
           ▼
3. Configure brand settings
   - Choose accent color
   - Select font
   - Pick tone
           │
           ▼
4. Select pages to generate
           │
           ▼
5. Click "Generate"
           │
           ▼
6. Wait for AI generation (~30-60 seconds)
           │
           ▼
7. Preview generated website
           │
           ▼
8. Iterate with chat refinements (optional)
           │
           ▼
9. Publish when satisfied
```

### 6.3 Iterating on a Website

```
1. Open project workspace
           │
           ▼
2. View current preview
           │
           ▼
3. Enter refinement in chat:
   "Make the header sticky and add a subtle shadow"
           │
           ▼
4. AI regenerates affected components
           │
           ▼
5. New version created automatically
           │
           ▼
6. Review changes in preview
           │
           ▼
7. Continue iterating or publish
```

### 6.4 Publishing a Website

```
1. Open project
           │
           ▼
2. Navigate to "Publish" tab
           │
           ▼
3. Select environment (Preview/Staging/Production)
           │
           ▼
4. Click "Deploy"
           │
           ▼
5. Wait for deployment (~10-30 seconds)
           │
           ▼
6. Receive live URL
           │
           ▼
7. Configure custom domain (optional)
```

---

## 7. Data Models

### 7.1 Entity Relationship Diagram

```
┌─────────────┐       ┌─────────────────┐       ┌─────────────┐
│    User     │       │   Membership    │       │Organisation │
├─────────────┤       ├─────────────────┤       ├─────────────┤
│ id (PK)     │──┐    │ userId (FK)     │    ┌──│ id (PK)     │
│ email       │  └───►│ organisationId  │◄───┘  │ name        │
│ name        │       │ role            │       │ slug        │
│ password*   │       └─────────────────┘       └─────────────┘
│ mfaEnabled  │                                        │
│ mfaSecret   │                                        │
└─────────────┘                                        │
       │                                               │
       ▼                                               ▼
┌─────────────┐                               ┌─────────────────┐
│   Session   │                               │    Project      │
├─────────────┤                               ├─────────────────┤
│ id (PK)     │                               │ id (PK)         │
│ userId (FK) │                               │ organisationId  │
│ createdAt   │                               │ name            │
│ expiresAt   │                               │ description     │
│ mfaVerified │                               │ status          │
└─────────────┘                               │ brandSettings   │
                                              │ currentVersionId│
                                              └─────────────────┘
                                                       │
                                                       ▼
                                              ┌─────────────────┐
                                              │ ProjectVersion  │
                                              ├─────────────────┤
                                              │ id (PK)         │
                                              │ projectId (FK)  │
                                              │ number          │
                                              │ files (JSON)    │
                                              │ prompt          │
                                              │ summary         │
                                              │ createdAt       │
                                              └─────────────────┘
```

### 7.2 Type Definitions

```typescript
// User & Authentication
interface User {
  id: string;
  email: string;
  name: string;
  passwordSalt: string;
  passwordHash: string;
  mfaSecret: string | null;
  mfaEnabled: boolean;
  createdAt: string;
}

interface Session {
  id: string;
  userId: string;
  createdAt: string;
  expiresAt: string;
  mfaVerified: boolean;
}

// Organization & Membership
interface Organisation {
  id: string;
  name: string;
  slug: string;
  createdAt: string;
}

interface Membership {
  userId: string;
  organisationId: string;
  role: 'OWNER' | 'ADMIN' | 'EDITOR' | 'VIEWER';
  createdAt: string;
}

// Projects
interface Project {
  id: string;
  organisationId: string;
  name: string;
  description: string;
  tags: string[];
  brandSettings: BrandSettings;
  status: 'draft' | 'generating' | 'ready' | 'published';
  currentVersionId: string | null;
  createdAt: string;
  updatedAt: string;
}

interface BrandSettings {
  accentColor: string;
  font: string;
  tone: 'professional' | 'friendly' | 'bold';
}

interface ProjectVersion {
  id: string;
  projectId: string;
  number: number;
  files: GeneratedFile[];
  prompt: string;
  summary: string;
  createdAt: string;
}

interface GeneratedFile {
  name: string;
  path: string;
  content: string;
  type: 'html' | 'css' | 'js';
}

// Audit
interface AuditEvent {
  id: string;
  organisationId: string;
  actorEmail: string;
  action: string;
  target: string;
  metadata: Record<string, any>;
  ip: string;
  createdAt: string;
}
```

---

## 8. API Reference

### 8.1 Authentication Endpoints

#### POST /api/auth/register
Create a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!",
  "name": "John Doe"
}
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "usr_123",
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

#### POST /api/auth/login
Authenticate and create a session.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!"
}
```

**Response:**
```json
{
  "success": true,
  "sessionId": "ses_456",
  "requiresMfa": false
}
```

#### POST /api/auth/logout
End the current session.

**Response:**
```json
{
  "success": true
}
```

### 8.2 Project Endpoints

#### GET /api/projects
List all projects for the current organization.

**Query Parameters:**
- `status` (optional): Filter by status
- `search` (optional): Search by name

**Response:**
```json
{
  "projects": [
    {
      "id": "prj_789",
      "name": "My Portfolio",
      "status": "ready",
      "updatedAt": "2024-12-01T10:00:00Z"
    }
  ]
}
```

#### POST /api/projects
Create a new project.

**Request Body:**
```json
{
  "name": "My Portfolio",
  "description": "A photography portfolio",
  "brandSettings": {
    "accentColor": "#3B82F6",
    "font": "Inter",
    "tone": "professional"
  }
}
```

#### GET /api/projects/:id
Get project details.

#### PATCH /api/projects/:id
Update project.

#### DELETE /api/projects/:id
Delete project.

### 8.3 Generation Endpoints

#### POST /api/generate
Generate website from prompt.

**Request Body:**
```json
{
  "projectId": "prj_789",
  "prompt": "Create a modern portfolio with gallery",
  "pages": ["home", "about", "contact"],
  "brandSettings": {
    "accentColor": "#3B82F6",
    "font": "Inter",
    "tone": "professional"
  }
}
```

**Response:**
```json
{
  "success": true,
  "versionId": "ver_101",
  "files": [
    {
      "name": "index.html",
      "path": "/index.html",
      "url": "https://s3.../index.html"
    }
  ],
  "previewUrl": "https://preview.promptsite.com/prj_789"
}
```

### 8.4 Organization Endpoints

#### GET /api/orgs
List user's organizations.

#### POST /api/orgs
Create new organization.

#### GET /api/orgs/:id/members
List organization members.

#### POST /api/orgs/:id/members
Invite new member.

#### DELETE /api/orgs/:id/members/:userId
Remove member.

---

## 9. Security

### 9.1 Authentication Security

| Measure | Implementation |
|---------|----------------|
| **Password Hashing** | PBKDF2/Scrypt with unique salt per user |
| **Session Tokens** | Cryptographically random, 256-bit |
| **Session Expiry** | Configurable, default 24 hours |
| **MFA Support** | TOTP (RFC 6238) compatible |

### 9.2 Authorization

- **Role-Based Access Control (RBAC)** at API level
- **Organization Isolation**: Users can only access their org's data
- **Resource-Level Permissions**: Fine-grained control per project

### 9.3 Data Protection

| Layer | Protection |
|-------|------------|
| **Transport** | HTTPS/TLS 1.3 |
| **Storage** | AWS S3 server-side encryption |
| **Database** | SQLite with WAL mode |

### 9.4 API Security

- CORS configuration restricts origins
- CSRF protection via Next.js
- Rate limiting on authentication endpoints
- Input validation on all endpoints

### 9.5 Audit & Compliance

- Comprehensive audit logging
- All critical actions recorded
- IP address tracking
- Timestamp with timezone

---

## 10. Project Structure

### 10.1 Directory Tree

```
/home/user/fullstacker/
│
├── src/
│   ├── app/                          # Next.js App Router
│   │   │
│   │   ├── (auth)/                   # Auth route group
│   │   │   ├── sign-in/
│   │   │   │   └── page.tsx          # Sign in page
│   │   │   ├── sign-up/
│   │   │   │   └── page.tsx          # Sign up page
│   │   │   └── layout.tsx            # Auth layout
│   │   │
│   │   ├── (app)/                    # Protected app routes
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx          # Main dashboard
│   │   │   │
│   │   │   ├── projects/
│   │   │   │   ├── page.tsx          # Projects list
│   │   │   │   ├── new/
│   │   │   │   │   └── page.tsx      # Creation wizard
│   │   │   │   ├── [projectId]/
│   │   │   │   │   ├── page.tsx      # Project overview
│   │   │   │   │   ├── workspace/
│   │   │   │   │   │   └── page.tsx  # Builder workspace
│   │   │   │   │   ├── publish/
│   │   │   │   │   │   └── page.tsx  # Deploy settings
│   │   │   │   │   └── versions/
│   │   │   │   │       └── page.tsx  # Version history
│   │   │   │   └── _components/      # Project components
│   │   │   │
│   │   │   ├── templates/
│   │   │   │   └── page.tsx          # Template browser
│   │   │   │
│   │   │   ├── admin/
│   │   │   │   └── page.tsx          # Admin dashboard
│   │   │   │
│   │   │   ├── audit/
│   │   │   │   └── page.tsx          # Audit logs
│   │   │   │
│   │   │   ├── layout.tsx            # App layout + sidebar
│   │   │   └── _components/          # Shared components
│   │   │
│   │   ├── api/                      # API routes
│   │   │   ├── auth/
│   │   │   │   ├── login/
│   │   │   │   │   └── route.ts
│   │   │   │   ├── register/
│   │   │   │   │   └── route.ts
│   │   │   │   └── logout/
│   │   │   │       └── route.ts
│   │   │   ├── projects/
│   │   │   │   └── route.ts
│   │   │   ├── generate/
│   │   │   │   └── route.ts
│   │   │   ├── orgs/
│   │   │   │   └── route.ts
│   │   │   ├── context/
│   │   │   │   └── route.ts
│   │   │   └── audit/
│   │   │       └── route.ts
│   │   │
│   │   ├── page.tsx                  # Landing page
│   │   ├── layout.tsx                # Root layout
│   │   ├── globals.css               # Global styles
│   │   └── favicon.ico
│   │
│   └── lib/                          # Shared utilities
│       ├── gemini.ts                 # Google Gemini AI integration
│       ├── s3.ts                     # AWS S3 operations
│       ├── db.ts                     # SQLite database setup
│       ├── store.ts                  # Data access layer
│       ├── auth.ts                   # Auth utilities
│       ├── context.ts                # Session context
│       ├── rbac.ts                   # Role-based access
│       └── templates.ts              # Template definitions
│
├── public/                           # Static assets
│   └── ...
│
├── package.json                      # Dependencies
├── tsconfig.json                     # TypeScript config
├── next.config.ts                    # Next.js config
├── tailwind.config.js                # Tailwind config
├── eslint.config.mjs                 # ESLint config
├── README.md                         # Project readme
└── guidelines.md                     # Dev guidelines
```

### 10.2 Key Files Reference

| File | Purpose |
|------|---------|
| `src/lib/gemini.ts` | AI code generation logic |
| `src/lib/db.ts` | Database schema and setup |
| `src/lib/store.ts` | CRUD operations for all entities |
| `src/lib/s3.ts` | File upload/download operations |
| `src/lib/auth.ts` | Password hashing, TOTP verification |
| `src/lib/rbac.ts` | Permission checking utilities |
| `src/app/(app)/projects/new/page.tsx` | 4-step creation wizard |
| `src/app/(app)/projects/[projectId]/workspace/page.tsx` | Main builder UI |
| `src/app/api/generate/route.ts` | AI generation endpoint |

---

## 11. Development Roadmap

### Phase 1: MVP (Current)

- [x] User authentication (sign in/sign up)
- [x] Project creation wizard
- [x] AI-powered code generation
- [x] Live preview functionality
- [x] Basic version control
- [x] SQLite database
- [x] S3 file storage

### Phase 2: Enhanced Builder

- [ ] Chat-based iteration refinement
- [ ] File browser with code editing
- [ ] Component library integration
- [ ] Asset management (images, fonts)
- [ ] Export to ZIP functionality

### Phase 3: Collaboration

- [ ] Team invitations
- [ ] Real-time collaboration
- [ ] Comments and feedback
- [ ] Activity feed
- [ ] Role-based permissions (full)

### Phase 4: Deployment

- [ ] Custom domain support
- [ ] SSL certificate management
- [ ] CDN integration
- [ ] Analytics dashboard
- [ ] SEO optimization tools

### Phase 5: Enterprise

- [ ] SSO/SAML integration
- [ ] Advanced audit logging
- [ ] API access for integrations
- [ ] White-label options
- [ ] Priority support

---

## Appendix A: Environment Variables

```env
# Database
DATABASE_URL=./data/promptsite.db

# AWS S3
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_REGION=us-east-1
AWS_S3_BUCKET=promptsite-files

# Google Gemini AI
GEMINI_API_KEY=your_gemini_api_key

# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000
SESSION_SECRET=your_session_secret
```

---

## Appendix B: Glossary

| Term | Definition |
|------|------------|
| **Prompt** | Natural language description of desired website |
| **Brand Settings** | Visual configuration (colors, fonts, tone) |
| **Version** | Snapshot of generated website at a point in time |
| **Workspace** | Main builder interface with chat, preview, and files |
| **Organization** | Team/company workspace containing projects |
| **RBAC** | Role-Based Access Control |
| **TOTP** | Time-based One-Time Password (for 2FA) |

---

## Appendix C: Contact & Support

- **Documentation**: Internal (this document)
- **Issues**: GitHub Issues
- **Email**: support@promptsite.com

---

*Document generated on December 24, 2024*
*PromptSite v1.0*
