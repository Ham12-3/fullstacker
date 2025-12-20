# PromptSite

An AI-powered website builder that lets you create websites through natural language prompts. Describe what you want, and PromptSite generates it for you.

## Features

- **Prompt-to-Website**: Describe your website in plain English and watch it come to life
- **Live Preview**: See your website as it's being built with real-time updates
- **AI Chat Interface**: Iterate on your design through conversation
- **Version Control**: Track changes, compare versions, and rollback when needed
- **Multi-Environment Deployment**: Preview, Staging, and Production environments
- **Team Collaboration**: Invite team members with role-based permissions

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **UI**: React 19 + Tailwind CSS 4
- **AI**: Google Gemini for code generation
- **Storage**: AWS S3 for generated websites
- **Language**: TypeScript

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Set up environment variables:

```bash
cp .env.example .env.local
```

Add your API keys:
- `GEMINI_API_KEY` - Google Gemini API key
- `AWS_ACCESS_KEY_ID` - AWS access key for S3
- `AWS_SECRET_ACCESS_KEY` - AWS secret key
- `AWS_S3_BUCKET` - S3 bucket name for storing generated sites

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/
│   ├── (app)/              # Main application (dashboard, projects, workspace)
│   ├── (auth)/             # Authentication (sign-in, sign-up)
│   └── api/                # API routes
├── components/             # Shared UI components
├── lib/                    # Utilities and helpers
└── types/                  # TypeScript type definitions
```

## Key Pages

| Route | Description |
|-------|-------------|
| `/sign-in` | User authentication |
| `/projects` | Projects dashboard |
| `/projects/new` | Create new project wizard |
| `/projects/[id]/workspace` | AI builder workspace |
| `/projects/[id]/publish` | Deployment management |

## How It Works

1. **Create a Project**: Start by describing what website you want to build
2. **AI Generation**: PromptSite uses Google Gemini to generate HTML, CSS, and JavaScript
3. **Iterate**: Chat with the AI to refine your design and add features
4. **Preview**: See live updates as changes are made
5. **Deploy**: Publish to preview, staging, or production with one click

## Deployment

Deploy to Vercel:

```bash
npm run build
vercel deploy
```

## License

MIT
