# Parkin.ae - Smart Parking Solution

## Overview

Parkin.ae is a modern, mobile-first interactive homepage for a smart parking service based in Dubai. The application features a React frontend with Express.js backend, showcasing premium parking solutions through an engaging, scroll-based user experience with sophisticated animations and micro-interactions.

## System Architecture

### Frontend Architecture
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server for fast compilation
- **Tailwind CSS** for utility-first styling with custom theming
- **Framer Motion** for advanced animations and scroll-triggered effects
- **Radix UI** components for accessible, unstyled UI primitives
- **Wouter** for lightweight client-side routing
- **TanStack Query** for server state management and caching

### Backend Architecture
- **Express.js** server with TypeScript support
- **ESM modules** for modern JavaScript import/export syntax
- **Middleware-based request handling** with logging and error management
- **In-memory storage** implementation with interface-based design for future database integration

### Build System
- **Vite** for frontend bundling with React plugin
- **esbuild** for backend compilation targeting Node.js
- **TypeScript** compilation with strict type checking
- **PostCSS** with Tailwind CSS processing

## Key Components

### Frontend Components
1. **Header** - Sticky navigation with scroll-based transparency effects
2. **Hero Section** - Full-screen landing with parallax background and interactive parking form
3. **How to Pay Section** - Three-card layout showcasing payment methods
4. **Benefits Section** - Feature highlights with animated icons
5. **New Feature Section** - Dark-themed promotional banner with 3D elements
6. **Popular Services Section** - Four-card grid of main services
7. **Personalized Features Section** - Three visual tiles with app mockups
8. **Help Section** - Contact options with animated interactions
9. **Footer** - Comprehensive site links and social media integration

### Animation System
- **Scroll-triggered animations** using Framer Motion with IntersectionObserver
- **Parallax effects** on hero background elements
- **Hover animations** with scale, rotation, and color transitions
- **Staggered animations** for list items and card grids
- **Loading animations** for icons and interactive elements

### Styling System
- **Custom CSS variables** for consistent theming
- **Responsive design** with mobile-first approach
- **Brand colors** - Primary (#005060) and Secondary (#00DAB2) with proper contrast
- **Typography** - Custom Effra font family (Regular 400, Bold 700) for brand consistency
- **Component variants** using class-variance-authority

## Data Flow

### Client-Side State Management
- **React hooks** for local component state
- **TanStack Query** for server state with automatic caching
- **Custom hooks** for scroll position tracking and mobile detection
- **Context providers** for global state (Toast notifications, Tooltips)

### Server Communication
- **RESTful API** structure with `/api` prefix
- **JSON request/response** format
- **Credential-based authentication** setup
- **Error handling** with proper HTTP status codes

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless** - Database connection (PostgreSQL)
- **drizzle-orm** - Type-safe database ORM
- **drizzle-zod** - Schema validation integration
- **wouter** - Lightweight routing
- **date-fns** - Date manipulation utilities

### UI/Animation Libraries
- **@radix-ui/react-*** - Comprehensive UI component primitives
- **framer-motion** - Animation library
- **embla-carousel-react** - Carousel component
- **cmdk** - Command menu component
- **class-variance-authority** - Variant-based styling

### Development Tools
- **tsx** - TypeScript execution for development
- **@replit/vite-plugin-runtime-error-modal** - Enhanced error reporting
- **@replit/vite-plugin-cartographer** - Development tooling

## Deployment Strategy

### Development Environment
- **Node.js** runtime with ESM support
- **Vite dev server** with hot module replacement
- **TypeScript compilation** in watch mode
- **Replit integration** with custom plugins and error handling

### Production Build
- **Vite static build** for frontend assets
- **esbuild bundling** for backend with external package handling
- **Static file serving** from Express server
- **Environment-based configuration** for database and external services

### Database Integration
- **Drizzle ORM** configured for PostgreSQL
- **Migration system** with schema versioning
- **Connection pooling** via Neon serverless database
- **Type-safe queries** with automated TypeScript generation

## Changelog

```
Changelog:
- July 01, 2025. Initial setup
- July 02, 2025. Added automatic animation demo page with 15+ self-running animations
- July 02, 2025. Enhanced demo page with brand-compliant interactive elements: toggle switches, progress sliders, selection cards, and auto-hover button states - all following exact micro-animations design patterns without gradients
- July 07, 2025. Enhanced Interactive Micro-Animations page with Lottie export functionality - users can now export animations as Lottie JSON files or PNG images
- July 14, 2025. Added professional README.md with comprehensive deployment steps, project structure, and development guidelines
- July 25, 2025. Enhanced parking widget in hero section with modern tabbed design matching reference screenshot - includes zone code input, duration dropdown with pricing, and "Now" button
- July 25, 2025. Disabled preloader from main application and home page for immediate loading
- July 25, 2025. Changed routing to make home page the main landing page at root path ("/")
- July 25, 2025. Completed Pay Fines tab with dynamic dropdown system - replaced sub-tabs with "Search By" dropdown (Plate Details, License Number, Traffic Code Number, Fine Number) with corresponding form fields
- July 25, 2025. Restructured homepage sections to match reference design: "How to Pay for Parking" (3 cards), "Discover the Key to Stress-Free Parking" (3 benefits), "New Feature!" (dark section), "Explore Our Most Popular Services" (4 service cards), "Personalized Features" (3 app features), and "Need Help?" sections
- July 25, 2025. Updated all CTA buttons across homepage to match micro-animations page styling - consistent px-8 py-3 padding, font-bold text-sm typography, shadow-sm, and professional hover/tap effects with scale and boxShadow animations
- July 25, 2025. Enhanced "New Feature" section with AI-powered smart parking theme - added predictive intelligence, navigation, and dynamic pricing features with advanced 3D animations, particle effects, gradient backgrounds, and dual CTA buttons
- July 25, 2025. Converted "Popular Services" grid to responsive carousel using Embla - added navigation arrows, loop functionality, and 2 additional service cards (Mobile Payments, Digital Receipts) with mobile-first responsive design
- July 25, 2025. Updated "How to Pay for Parking" section content to match reference design - changed titles to "Variable parking tariff", "Parking Zone Guide", and "Parkin Machines" with corresponding descriptions about zone codes, fees, and offline payment processes
- July 30, 2025. Made parking widget collapsed by default with smooth expand/collapse animation for cleaner hero section appearance
- July 30, 2025. Added animated scroll down indicator with mouse wheel design and smooth scrolling functionality to hero section
- July 30, 2025. Optimized hero section for mobile devices - responsive typography (text-3xl to lg:text-7xl), full-width CTA buttons on mobile, improved spacing and padding, smaller navigation arrows and indicators, optimized parking widget with mobile-friendly form elements and responsive grid layout
- July 30, 2025. Removed all shadows from cards across the homepage for cleaner design aesthetic - removed shadow-lg, shadow-xl, shadow-sm, shadow-2xl, and drop-shadow classes from all cards, buttons, images, and navigation elements while maintaining clean borders and proper styling
- July 31, 2025. Implemented pill tabs in login page to switch between login and signup forms - added professional tabbed interface with smooth animations, comprehensive signup form with fields for First Name, Last Name, Nationality, Username, Country+Mobile, Email, Password, Confirm Password, and Terms acceptance matching reference design
- July 31, 2025. Optimized navigation mega menu layout for full width, boxed, and centered design - converted fixed-width absolute positioning to full-screen width with centered content containers, updated all three mega menus (Individuals, Investors, More) with consistent styling, enhanced spacing and typography in mega menu cards, and applied same optimizations to both home page and login page
- July 31, 2025. Extracted header into reusable Header component (client/src/components/Header.tsx) with configurable showLoginButton prop - updated both home.tsx and login.tsx to use the centralized Header component, eliminating code duplication and enabling consistent navigation across all pages with easier maintenance
- July 31, 2025. Created compact parking widget variant (ParkingFormCompact) with dynamic height, always-expanded design, pill-style tabs matching login page, proper brand color compliance, and optimized positioning for laptop screens to prevent content overlap
- July 31, 2025. Created comprehensive Investors page (/investors) following home page design system - includes hero section with "Unlock Growth Potential: Invest in Parkin's Future" title, financial statistics grid (9 key metrics like 206.4k transactions, AED 925.2m revenue), investment highlights section, and complete footer matching brand standards
- July 31, 2025. Added live market prices marquee to investors mega menu with stock ticker displaying last price, change, open/high/low, volume, and PARKIN branding with 30-second smooth scrolling animation
- July 31, 2025. Fixed all mega menu positioning (Individuals, Investors, More) to use proper fixed positioning with left-0 right-0 for true full-width coverage and proper centering without alignment issues
- July 31, 2025. Created new standalone hero demo page (/hero-demo) with horizontal split layout featuring full parking widget alongside content - preserves original home page design while offering alternative layout variant with complete widget functionality and pill-style tabs
- July 31, 2025. Added footer link to hero demo page for easy access to the alternative horizontal split layout variant
- July 31, 2025. Updated hero demo page UI to match micro-animations page styling - applied consistent card designs with shadow-xl borders, rounded-2xl corners, dark mode support, micro-interaction animations (hover scale, focus effects), and professional button styling with proper shadow and animation patterns following brand design system
- August 12, 2025. Created modern 2025 variant of "How to Pay for Parking" section below original section - follows brand colors only (no gradients), uses real imagery instead of icons, maintains exact original text content, features clean white background with subtle hover effects and modern card design
- August 12, 2025. Removed promotional badges ("Latest Updates" and "Modern Payment Methods") from News Room and payment sections for cleaner, more professional appearance following user preference for streamlined design
- August 12, 2025. Created comprehensive mobile app landing page (/app) with brand-compliant design - includes hero section with animated phone mockup, feature showcase with app screenshots (placeholder), user testimonials, download CTAs, and complete footer integration following established design system and color palette
- August 20, 2025. Redesigned parking widget with compact, non-collapsible design using login page pill-style tabs - replaced ParkingFormCollapsed with ParkingFormCompact component, featuring simplified UI with dark blue pill tab navigation matching login page styling, always-expanded form content, and improved mobile responsiveness while maintaining all functional features including zone code input, duration selection, and cost estimation
- August 21, 2025. Created comprehensive member dashboard page (/dashboard) following reference design with dashboard overview cards (Wallet, Transactions, Notifications, Subscriptions, Fines, Refunds), account management menu, and personal information form - implemented using established design patterns with brand-compliant styling and responsive layout
- August 21, 2025. Added functional login system for testing - login and signup forms now redirect to dashboard when any information is entered, allowing easy testing of member features without full authentication system
- August 21, 2025. Added dashboard navigation link in header for easy access to member dashboard page during development and testing
- August 21, 2025. Enhanced dashboard with professional sidebar layout and modern UI/UX design - added fixed sidebar navigation with 9 sections, quick action cards, enhanced overview cards, recent transactions, mobile responsive design, and dynamic content switching
- August 21, 2025. Updated dashboard design to strictly follow brand colors - removed all gradient backgrounds and colored icons, using only Parkin brand colors (primary blue, secondary green, dark gray) with white backgrounds for professional consistency
- August 21, 2025. Enhanced header authentication state - login button now hides when user is on dashboard page, replaced with logout button that redirects to home page, implemented for both desktop and mobile views
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
```