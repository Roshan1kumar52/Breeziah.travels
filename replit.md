# Travel & Tours Website

## Overview

This is a full-stack travel and tours website built for Breeziah Travel & Tours, specializing in Northeast India tourism. The application features a modern React frontend with a Node.js/Express backend, offering tour package browsing, quote requests, and contact management functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with pages for home, packages, about, contact, and individual itineraries
- **UI Framework**: Radix UI components with shadcn/ui design system and Tailwind CSS for styling
- **State Management**: TanStack Query (React Query) for server state management
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Component Structure**: Modular component architecture with reusable UI components in `/components/ui/`

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API endpoints for quotes and contacts management
- **Data Storage**: In-memory storage implementation with interface for future database integration
- **Validation**: Zod schemas for request validation shared between frontend and backend
- **Development Setup**: Vite dev server integration for hot module replacement in development

### Data Storage Solutions
- **Current Implementation**: In-memory storage using Map data structures for development/testing
- **Database Ready**: Drizzle ORM configured for PostgreSQL with schema definitions
- **Database Provider**: Neon Database serverless PostgreSQL configured but not yet connected
- **Schema Management**: Shared TypeScript schema definitions between client and server using Drizzle and Zod

### Authentication and Authorization
- **Current State**: No authentication system implemented
- **Session Management**: Express session configuration present but not actively used
- **Future Ready**: Structure in place for user management with username/password schema defined

### Form Management and Validation
- **Quote Requests**: Comprehensive form for travel quote requests with package selection, travel dates, and special requirements
- **Contact Forms**: General inquiry form with package interest selection
- **Validation Strategy**: Shared Zod schemas ensure consistent validation between frontend and backend
- **User Experience**: Toast notifications for form submission feedback

### Development and Build Process
- **Development**: Hot reload with Vite dev server and TypeScript checking
- **Build Process**: Vite builds frontend, esbuild bundles backend for production
- **Code Quality**: TypeScript strict mode with comprehensive type checking
- **Asset Management**: Vite handles static assets with optimized bundling

## External Dependencies

### UI and Styling
- **Radix UI**: Comprehensive accessible UI primitives for components
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Shadcn/ui**: Pre-built component library built on Radix UI and Tailwind
- **Google Fonts**: Custom font integration for typography

### Database and ORM
- **Drizzle ORM**: Type-safe database toolkit for PostgreSQL
- **Neon Database**: Serverless PostgreSQL database provider
- **Drizzle Kit**: Database migration and schema management tools

### Form and Validation
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: TypeScript-first schema validation library
- **Hookform Resolvers**: Integration between React Hook Form and Zod

### Development Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Static type checking and enhanced developer experience
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Integration**: Development environment optimizations for Replit platform

### Utilities and Helpers
- **Class Variance Authority**: Utility for creating variant-based component APIs
- **clsx/tailwind-merge**: Conditional CSS class name utilities
- **date-fns**: Modern JavaScript date utility library
- **nanoid**: Secure URL-friendly unique string ID generator