# Vite + React + TypeScript + Tailwind + shadcn/ui Admin Starter

A modern admin dashboard starter template built with Vite, React, TypeScript, Tailwind CSS, and shadcn/ui components.

## 🚀 Technologies

- **Vite** - Next-generation frontend build tool
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful and accessible component library built on Radix UI
- **React Router** - Client-side routing
- **Lucide React** - Icon library

## 📋 Prerequisites

- Node.js 18+ 
- pnpm, npm, or yarn
- OpenAI API Key ([Get one here](https://platform.openai.com/api-keys))

## 🛠️ Setup Instructions

### Install Dependencies

```bash
# Using pnpm (recommended)
pnpm install

# Using npm
npm install

# Using yarn
yarn install
```

### Environment Setup

1. Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

2. Add your OpenAI API key to `.env`:
```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=3001
```

### Install shadcn/ui Components

After installing dependencies, you can add shadcn/ui components using:

```bash
npx shadcn@latest add [component-name]
```

For example:
```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add input
```

Components will be added to `src/components/ui/` directory.

## 🏃 Running Locally

### Running with App Generator Feature

The App Generator feature requires both the frontend (Vite) and backend (Express) servers to be running.

**Option 1: Run both servers together (Recommended)**
```bash
# Using pnpm
pnpm dev:all

# Using npm
npm run dev:all

# Using yarn
yarn dev:all
```

**Option 2: Run servers separately**

Terminal 1 - Frontend:
```bash
# Using pnpm
pnpm dev

# Using npm
npm run dev

# Using yarn
yarn dev
```

Terminal 2 - Backend:
```bash
# Using pnpm
pnpm dev:server

# Using npm
npm run dev:server

# Using yarn
yarn dev:server
```

The frontend will be available at `http://localhost:5173`
The backend API will be available at `http://localhost:3001`

### Using the App Generator

1. Navigate to `/app-generator` in the sidebar
2. Fill out the form with:
   - **Project Name**: Name of your app
   - **Purpose**: What your app does
   - **Target User**: Who will use your app
   - **Required Features**: Key features needed
   - **Monetization Strategy**: subscription, one-time, ads, or freemium
3. Click "Generate App Specification"
4. Wait for the AI to generate the specification (usually 10-30 seconds)
5. View the generated JSON specification on the `/output` page

The generated specification includes:
- **Entities**: Data models with fields and types
- **Pages**: Application pages with routes and components
- **Components**: Reusable UI components
- **Data Models**: Database schema definitions
- **API Routes**: RESTful API endpoints
- **Auth**: Authentication strategy and providers

## 🏗️ Building for Production

Build the application for production:

```bash
# Using pnpm
pnpm build

# Using npm
npm run build

# Using yarn
yarn build
```

The production-ready files will be generated in the `dist/` directory.

Preview the production build locally:

```bash
# Using pnpm
pnpm preview

# Using npm
npm run preview

# Using yarn
yarn preview
```

## 📁 Project Structure

```
starter-kit/
├── public/          # Static assets
├── server/           # Express API server
│   ├── index.ts     # API server entry point
│   └── openai.ts     # OpenAI integration
├── src/
│   ├── components/   # React components
│   │   ├── ui/       # shadcn/ui components
│   │   └── layout/   # Layout components (Sidebar, Navbar)
│   ├── lib/          # Utility functions
│   │   ├── utils.ts  # General utilities
│   │   └── openai-types.ts # Shared TypeScript types
│   ├── pages/        # Page components
│   │   ├── Dashboard.tsx
│   │   ├── Builder.tsx
│   │   ├── AppGenerator.tsx
│   │   └── Output.tsx
│   ├── App.tsx       # Main app component
│   ├── main.tsx      # Entry point
│   └── index.css     # Global styles
├── index.html        # HTML template
├── vite.config.ts    # Vite configuration
├── tailwind.config.ts # Tailwind configuration
├── tsconfig.json     # TypeScript configuration
└── .env.example      # Environment variables template
```

## 🎨 Features

- ✅ Modern admin dashboard layout with sidebar navigation
- ✅ Top navbar with search and notifications
- ✅ `/builder` route with blank canvas for AI No-code Builder
- ✅ `/app-generator` route with form-based app specification generator
- ✅ `/output` route with syntax-highlighted JSON specification display
- ✅ OpenAI integration for AI-powered app generation
- ✅ Fully configured Tailwind CSS with dark mode support
- ✅ TypeScript for type safety
- ✅ shadcn/ui components (button, input, textarea, select, label, alert)
- ✅ React Router for client-side routing
- ✅ React Hook Form for form management
- ✅ Loading and error states
- ✅ Responsive design

## 🚀 Deploying to Vercel

### Option 1: Using Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

### Option 2: Using Vercel Dashboard

1. Push your code to GitHub
2. Import your repository in [Vercel Dashboard](https://vercel.com/dashboard)
3. Configure build settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build` (or `pnpm build` / `yarn build`)
   - **Output Directory**: `dist`
4. Click "Deploy"

### Build Configuration for Vercel

Vercel will automatically detect Vite projects. The default configuration should work, but you can create a `vercel.json` for custom settings:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

### Environment Variables

If you need environment variables:

1. Add them in Vercel Dashboard → Project Settings → Environment Variables
2. Access them in your code using `import.meta.env.VITE_YOUR_VARIABLE`

## 📝 Available Scripts

- `dev` - Start frontend development server (Vite)
- `dev:server` - Start backend API server (Express)
- `dev:all` - Start both frontend and backend servers concurrently
- `build` - Build frontend for production
- `preview` - Preview production build locally
- `lint` - Run ESLint
- `format` - Format code with Prettier

## 🎯 Next Steps

1. Add shadcn/ui components as needed:
   ```bash
   npx shadcn@latest add [component]
   ```

2. Customize the layout in `src/components/layout/`

3. Build out the `/builder` route with your AI No-code Builder functionality

4. Add additional routes and pages as needed

## 📄 License

Private - All rights reserved
