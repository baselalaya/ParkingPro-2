# Parkin.ae - Smart Parking Solution

## Overview
Parkin.ae is a mobile-first interactive homepage for a smart parking service in Dubai. It features a React frontend and Express.js backend, offering premium parking solutions through an engaging, scroll-based user experience with sophisticated animations and micro-interactions. The project aims to provide a modern, intuitive platform for managing parking needs.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React 18** with TypeScript
- **Vite** for build and development
- **Tailwind CSS** for utility-first styling
- **Framer Motion** for animations and scroll effects
- **Radix UI** for accessible UI primitives
- **Wouter** for client-side routing
- **TanStack Query** for server state management

### Backend Architecture
- **Express.js** server with TypeScript and ESM modules
- **Middleware-based request handling**
- **In-memory storage** with interface-based design for future database integration

### Key Features
- **Interactive Homepage:** Features include a Hero section with parallax and an interactive parking form, How to Pay, Benefits, New Feature, Popular Services, Personalized Features, and Help sections, all with rich animations.
- **Animation System:** Utilizes scroll-triggered, parallax, hover, staggered, and loading animations.
- **Styling System:** Custom CSS variables, responsive design, brand-compliant color palette (Primary: #005060, Secondary: #00DAB2), custom Effra font, and component variants.
- **Data Flow:** React hooks and TanStack Query for client-side state; RESTful API with JSON format for server communication.
- **User Authentication & Dashboard:** Features a login/signup system with pill tabs, redirects to a comprehensive member dashboard with overview cards, account management, and personal information forms, all styled according to brand guidelines.
- **Mobile Responsiveness:** Optimized for mobile devices across all sections and components, including dynamic forms and navigation.

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: PostgreSQL database connection
- **drizzle-orm**: Type-safe database ORM
- **drizzle-zod**: Schema validation
- **wouter**: Lightweight routing
- **date-fns**: Date manipulation utilities

### UI/Animation Libraries
- **@radix-ui/react-***: UI component primitives
- **framer-motion**: Animation library
- **embla-carousel-react**: Carousel component
- **cmdk**: Command menu component
- **class-variance-authority**: Variant-based styling