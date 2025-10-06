# Cleaning Tracker Desktop App

A modern desktop application for tracking cleaning habits and tasks, built with Tauri 2.0, React 18, and TypeScript.

## Overview

This is a production-ready desktop application that helps users track cleaning tasks, build habits, and maintain a clean living space. The app features a beautiful UI with dark mode support, local SQLite database storage, and cross-platform compatibility.

## Tech Stack

### Frontend
- **React 18.3** - UI library with latest features
- **TypeScript 5.7** - Type-safe JavaScript
- **Vite 6** - Fast build tool and dev server
- **TailwindCSS 3.4** - Utility-first CSS framework
- **Framer Motion 11** - Animation library
- **Radix UI** - Accessible component primitives
- **TanStack Query 5** - Data fetching and caching
- **Zustand 5** - State management
- **Lucide React** - Icon library
- **date-fns 4** - Date utilities

### Backend
- **Tauri 2.0** - Rust-based desktop framework
- **Rust 1.87** - Systems programming language
- **SQLite** - Local database via tauri-plugin-sql
- **Drizzle ORM 0.33** - TypeScript ORM

### Development Tools
- **PostCSS & Autoprefixer** - CSS processing
- **React Query Devtools** - Query debugging
- **Drizzle Kit** - Database migrations

## Project Structure

```
cleaning_desktop/
├── src/                          # React frontend source
│   ├── components/               # React components
│   │   └── ui/                  # Reusable UI components
│   ├── contexts/                # React contexts (Theme, etc.)
│   ├── db/                      # Database schemas and queries
│   │   ├── client.ts           # SQLite client setup
│   │   ├── schema.ts           # Drizzle ORM schemas
│   │   └── seed.ts             # Seed data
│   ├── hooks/                   # Custom React hooks
│   │   ├── use-chores.ts       # Chore operations
│   │   └── use-completions.ts  # Completion tracking
│   ├── lib/                     # Utilities and helpers
│   │   ├── api.ts              # API layer for database
│   │   ├── utils.ts            # General utilities
│   │   └── animations.ts       # Animation variants
│   ├── styles/                  # Global styles
│   │   └── globals.css         # TailwindCSS + custom styles
│   ├── App.tsx                  # Main app component
│   └── main.tsx                 # React entry point
│
├── src-tauri/                   # Rust backend source
│   ├── src/
│   │   ├── main.rs             # Tauri app entry
│   │   ├── lib.rs              # Library exports
│   │   └── database.rs         # Database handlers
│   ├── icons/                   # App icons for all platforms
│   ├── capabilities/            # Tauri capabilities
│   ├── Cargo.toml              # Rust dependencies
│   └── tauri.conf.json         # Tauri configuration
│
├── docs/                        # Documentation
│   ├── INDEX.md                # Documentation index
│   ├── QUICK_START_GUIDE.md    # Getting started
│   ├── IMPLEMENTATION_STARTER.md
│   ├── DESKTOP_UX_DEEP_DESIGN.md
│   ├── DESKTOP_VISUAL_REFERENCE.md
│   ├── TECH_STACK_RESEARCH.md
│   └── examples/               # Code examples
│
├── public/                      # Static assets
├── dist/                        # Build output
├── package.json                 # Node dependencies
├── tsconfig.json               # TypeScript config
├── vite.config.ts              # Vite config
├── tailwind.config.js          # TailwindCSS config
├── drizzle.config.ts           # Drizzle ORM config
└── README.md                   # This file
```

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js 20+** (v22.15.1 recommended)
- **Rust 1.87+** with Cargo
- **npm** or **pnpm**

### Installation Verification

```bash
node --version  # Should be 20+
rustc --version # Should be 1.87+
cargo --version # Should be 1.87+
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Development Mode

Run the app in development mode with hot reload:

```bash
npm run tauri:dev
```

This will:
- Start the Vite dev server on port 1420
- Launch the Tauri app window
- Enable hot module replacement (HMR)
- Open React Query Devtools

### 3. Build for Production

Build the app for your current platform:

```bash
npm run tauri:build
```

The built app will be in `src-tauri/target/release/bundle/`.

## Available Scripts

### Development
- `npm run dev` - Start Vite dev server only
- `npm run tauri:dev` - Start Tauri in development mode
- `npm run build` - Build frontend with TypeScript check

### Production
- `npm run tauri:build` - Build production app for current platform
- `npm run preview` - Preview production build

### Database
- `npm run db:generate` - Generate Drizzle migrations
- `npm run db:push` - Push schema changes to database
- `npm run db:studio` - Open Drizzle Studio (database GUI)

## Configuration

### TypeScript

The project uses strict TypeScript configuration with:
- Strict mode enabled
- Path aliases configured (`@/`, `@components/`, etc.)
- No unchecked indexed access
- Force consistent casing in file names

### Vite

Optimized for Tauri development:
- Fixed port (1420) for consistent Tauri integration
- HMR configured for Tauri environment
- Path aliases matching TypeScript config

### TailwindCSS

Custom design system with:
- Light and dark mode support
- Custom color palette for task states
- Accessible focus styles
- Reduced motion support
- High contrast mode support

### Tauri

Configured with:
- SQLite plugin for local database
- Custom window settings (1280x800, resizable)
- macOS-specific optimizations
- Security policies

## Database

The app uses SQLite for local data storage with the following tables:

- `chores` - Cleaning tasks
- `categories` - Task categories
- `completions` - Task completion records
- `schedule_states` - Scheduling information
- `settings` - App settings
- `progress_snapshots` - Historical progress data

See `/Users/why/repos/cleaning_desktop/DATABASE.md` for detailed schema documentation.

## Features

### Current Implementation
- Project structure with TypeScript & React
- Database schema with Drizzle ORM
- API layer for type-safe database operations
- React hooks for data fetching with TanStack Query
- UI components with Radix UI primitives
- Dark mode support with theme context
- Global styles with TailwindCSS
- Animation support with Framer Motion

### Planned Features
- Task management UI
- Calendar view
- Progress tracking
- Statistics and analytics
- Notifications
- Data export/import

## Development Guidelines

### Code Style
- Use TypeScript strict mode
- Prefer functional components with hooks
- Use path aliases for imports
- Follow the existing component structure

### Component Organization
```typescript
// Use path aliases
import { Button } from '@components/ui/button'
import { api } from '@lib/api'
import { useChores } from '@hooks/use-chores'
```

### State Management
- Use Zustand for global state
- Use TanStack Query for server state
- Use React Context for theme and app-wide settings

## Troubleshooting

### npm Permission Issues

If you encounter npm cache permission errors, use:

```bash
npm install --cache /tmp/npm-cache
```

### TypeScript Errors

Ensure all dependencies are installed and run:

```bash
npm run build
```

### Database Issues

Reset the database by deleting the SQLite file and reseeding:

```bash
npm run db:push
```

## Documentation

Comprehensive documentation is available in the `/docs` directory:

- `/docs/INDEX.md` - Documentation overview
- `/docs/QUICK_START_GUIDE.md` - Quick start guide
- `/docs/DESKTOP_UX_DEEP_DESIGN.md` - UX design specifications
- `/docs/TECH_STACK_RESEARCH.md` - Technology decisions
- `/docs/DATABASE.md` - Database schema details

## Contributing

This is a personal project, but suggestions and feedback are welcome through issues.

## License

Private - All rights reserved

## Acknowledgments

Built with:
- [Tauri](https://tauri.app/) - Rust-based desktop framework
- [React](https://react.dev/) - UI library
- [Vite](https://vitejs.dev/) - Build tool
- [TailwindCSS](https://tailwindcss.com/) - CSS framework
- [Drizzle ORM](https://orm.drizzle.team/) - TypeScript ORM

## Support

For issues and questions, refer to the documentation in the `/docs` directory or create an issue in the repository.

---

**Status**: Initial setup complete, ready for feature implementation

**Version**: 0.1.0

**Last Updated**: October 6, 2025
