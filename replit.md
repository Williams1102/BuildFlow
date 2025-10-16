# BuildPro Construction Design Website

## Overview

BuildPro is a professional construction design and development portfolio website that showcases construction projects and services. The application serves as a digital presence for a construction company, featuring project galleries, service offerings, process workflows, and contact capabilities. Built as a full-stack web application, it combines modern design aesthetics with industrial sophistication to present construction expertise in an engaging digital format.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18+ with TypeScript for type-safe component development
- Vite as the build tool and development server for fast hot module replacement
- Wouter for lightweight client-side routing (alternative to React Router)
- Single Page Application (SPA) architecture with client-side routing

**UI Component System**
- Shadcn/ui component library (New York style variant) with Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Dark mode support as the primary theme with light mode fallback
- Custom color palette featuring construction orange (HSL 35 85% 55%) as primary brand color

**State Management**
- TanStack Query (React Query) for server state management and data fetching
- React Hook Form with Zod validation for form handling
- Context API for theme management (ThemeProvider)

**Design System**
- Typography: Inter font family for headings and body text, JetBrains Mono for technical specs
- Responsive grid layouts with mobile-first approach
- Component-based architecture with reusable UI primitives
- Custom elevation system using hover/active states for interactive elements

### Backend Architecture

**Server Framework**
- Express.js running on Node.js
- TypeScript for type safety across the stack
- ESM module system (type: "module" in package.json)

**API Design**
- RESTful API endpoints under `/api` prefix
- JSON request/response format
- Simple route structure:
  - GET `/api/projects` - Fetch all projects
  - GET `/api/projects/:id` - Fetch single project
  - POST `/api/contact` - Submit contact form

**Development vs Production**
- Development: Vite middleware integrated with Express for HMR
- Production: Static file serving from compiled dist directory
- Request logging middleware for API endpoints

### Data Storage Solutions

**Database Setup**
- Drizzle ORM with PostgreSQL dialect for type-safe database queries
- Neon Database serverless PostgreSQL (`@neondatabase/serverless`)
- Schema-first approach with Zod validation integration

**Schema Design**
- `projects` table: Portfolio items with title, description, category, image URLs, metadata (duration, technologies, team size, featured flag)
- `contact_submissions` table: Contact form submissions with name, email, project type, budget range, message, and timestamp

**Current Implementation**
- In-memory storage implementation (MemStorage class) for development/demo
- Seeded sample project data for portfolio display
- Ready for database integration via Drizzle migration system

### External Dependencies

**UI Component Libraries**
- Radix UI: Complete set of unstyled, accessible UI primitives (accordion, dialog, dropdown, select, etc.)
- Embla Carousel: Carousel/slider functionality
- cmdk: Command palette component
- Lucide React: Icon library

**Form & Validation**
- React Hook Form: Form state management
- Zod: Schema validation
- @hookform/resolvers: Integration between React Hook Form and Zod

**Styling**
- Tailwind CSS: Utility-first CSS framework
- class-variance-authority: Type-safe variant styling
- clsx & tailwind-merge: Conditional className utilities

**Data Fetching**
- TanStack Query: Server state management with caching
- Native fetch API for HTTP requests

**Development Tools**
- Replit-specific plugins: vite-plugin-runtime-error-modal, vite-plugin-cartographer, vite-plugin-dev-banner
- tsx: TypeScript execution for development server
- esbuild: Production bundling for server code

**Database & ORM**
- Drizzle ORM: TypeScript ORM with migration support
- Drizzle Zod: Schema to Zod validator conversion
- @neondatabase/serverless: Neon PostgreSQL client
- connect-pg-simple: PostgreSQL session store (included but not actively used)

**Build & Deployment**
- Vite for frontend bundling
- PostCSS with Autoprefixer for CSS processing
- Path aliases configured for clean imports (@/, @shared/, @assets/)