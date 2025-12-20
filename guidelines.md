# PromptSite Development Guidelines

PromptSite is an AI-powered website builder. Users describe what they want in natural language, and the platform generates fully functional websites.

## Core Concept

**Prompt-to-Website**: Transform natural language descriptions into complete websites using AI (Google Gemini) for code generation.

## Application Architecture

### Frontend (User-Facing)

#### 1) Authentication
- Email/password sign-in with Google OAuth
- Session management
- Organization/workspace switching for teams

#### 2) Projects Dashboard
- Create new project (via prompt wizard)
- Project grid with search, filters, favorites
- Usage stats (tokens used, build minutes)
- Quick actions (preview, edit, publish)

#### 3) Create Project Wizard
- **Step 1 - Prompt**: Describe the website you want
  - Text area for detailed description
  - Quick tags: Business, Portfolio, Landing page, Blog
  - Example prompts for guidance
- **Step 2 - Brand**: Configure visual style
  - Accent color picker
  - Font selection (Inter, Roboto, etc.)
  - Tone: Professional, Friendly, Bold
- **Step 3 - Pages**: Select pages to generate
  - Homepage, About, Contact, Pricing, etc.
- **Step 4 - Generate**: AI creates the website

#### 4) Builder Workspace
- **Left Panel**: AI Chat
  - Conversation history
  - Task progress (Planning, Generating, Building, Styling)
  - Prompt input for iterations
- **Center Panel**: Live Preview
  - Device toggle (Desktop/Tablet/Mobile)
  - Shareable preview link
  - Refresh/reload preview
- **Right Panel**: Tabs
  - Files: Generated code tree (HTML, CSS, JS)
  - Versions: Timeline with restore capability
  - Logs: Build output and errors
  - Assets: Images, fonts, uploads

#### 5) Publish/Deploy
- Three environments: Preview, Staging, Production
- Domain configuration
- Environment variables
- Deploy history with rollback
- Build status and logs

#### 6) Organization Settings
- Team members and roles (Owner, Admin, Editor, Viewer)
- Security settings (MFA, SSO)
- Billing and usage
- Integrations

---

### Backend Services

#### 1) AI Generation Service (Google Gemini)
- Accepts user prompt + brand settings
- Returns structured website specification
- Generates HTML/CSS/JavaScript code
- Handles iterative refinements via chat

#### 2) Build Service
- Compiles generated code
- Runs validation (syntax, accessibility)
- Creates deployable artifacts
- Isolated execution environment

#### 3) Storage Service (AWS S3)
- Stores generated website files
- Manages versions and snapshots
- Serves static assets
- Handles file uploads

#### 4) Preview Service
- Hosts live previews
- Unique URLs per project/version
- Optional authentication
- Hot reload on changes

#### 5) Deployment Service
- Manages environment deployments
- Handles domain configuration
- SSL certificate management
- Rollback capability

---

## Data Models

### Project
```typescript
{
  id: string;
  name: string;
  description: string;
  prompt: string;           // Original user prompt
  brandSettings: {
    accentColor: string;
    font: string;
    tone: 'professional' | 'friendly' | 'bold';
  };
  status: 'draft' | 'generating' | 'ready' | 'published';
  currentVersion: string;
  organizationId: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### Version
```typescript
{
  id: string;
  projectId: string;
  number: number;
  files: FileMap;           // Generated code files
  prompt: string;           // Prompt that created this version
  changes: string;          // Summary of changes
  author: string;
  createdAt: Date;
}
```

### Deployment
```typescript
{
  id: string;
  projectId: string;
  versionId: string;
  environment: 'preview' | 'staging' | 'production';
  url: string;
  status: 'pending' | 'building' | 'live' | 'failed';
  deployedAt: Date;
}
```

---

## AI Prompt Engineering

### System Prompt Structure
```
You are a website generator. Given a description, generate clean,
modern HTML/CSS/JavaScript code.

Requirements:
- Responsive design (mobile-first)
- Semantic HTML5
- Modern CSS (flexbox/grid)
- Accessible (ARIA labels, alt text)
- Fast loading (minimal dependencies)

Brand Settings:
- Color: {accentColor}
- Font: {font}
- Tone: {tone}
```

### Generation Flow
1. Parse user prompt for intent (landing page, portfolio, etc.)
2. Generate page structure (sections, components)
3. Create HTML with semantic markup
4. Add CSS styling with brand colors
5. Include minimal JavaScript for interactivity
6. Validate output for errors

---

## Technology Choices

| Layer | Technology | Why |
|-------|------------|-----|
| Framework | Next.js 16 | App Router, Server Components, API Routes |
| UI | Tailwind CSS 4 | Utility-first, fast styling |
| AI | Google Gemini | Strong code generation, fast responses |
| Storage | AWS S3 | Reliable, scalable, CDN-ready |
| Database | TBD | PostgreSQL or PlanetScale |
| Auth | NextAuth.js | Easy OAuth, session management |
| Hosting | Vercel | Seamless Next.js deployment |

---

## Development Priorities

### Phase 1: Core MVP
- [x] Sign-in page
- [x] Projects dashboard
- [ ] Create project wizard
- [ ] AI generation integration
- [ ] Live preview

### Phase 2: Builder Experience
- [ ] Chat-based iteration
- [ ] Version history
- [ ] File browser
- [ ] Code editing

### Phase 3: Deployment
- [ ] Preview deployments
- [ ] Custom domains
- [ ] Production publishing

### Phase 4: Team Features
- [ ] Team invitations
- [ ] Role permissions
- [ ] Activity audit log
