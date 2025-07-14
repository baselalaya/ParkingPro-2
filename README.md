# Parkin.ae - Smart Parking Solution

A modern, mobile-first interactive homepage for Dubai's premier smart parking service. Built with React, TypeScript, and advanced animations to showcase innovative parking solutions through engaging user experiences.

## Features

- **Interactive Micro-Animations**: Professional UI components with smooth transitions and hover effects
- **Dual Theme Support**: Dark and light theme variants optimized for different viewing preferences
- **Advanced Loading Animations**: Brand-integrated loading states with bouncing dots and pulse effects
- **Lottie Animation Export**: Export animations as Lottie JSON files or PNG images
- **Responsive Design**: Mobile-first approach with seamless desktop scaling
- **Premium Styling**: Brand-compliant design using Parkin's signature colors (#005060, #00DAB2)

## Technology Stack

### Frontend
- **React 18** with TypeScript for type-safe development
- **Vite** for fast development and optimized builds
- **Tailwind CSS** for utility-first styling
- **Framer Motion** for advanced animations and scroll effects
- **Radix UI** for accessible component primitives
- **Wouter** for lightweight client-side routing

### Backend
- **Express.js** with TypeScript support
- **ESM modules** for modern JavaScript syntax
- **In-memory storage** with interface-based design
- **TanStack Query** for server state management

### Build & Development
- **esbuild** for backend compilation
- **PostCSS** with Tailwind CSS processing
- **TypeScript** with strict type checking
- **Replit** integration for seamless development

## Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd parkin-ae
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5000`

## Available Routes

- `/` - Homepage with full parking service showcase
- `/demo` - Dark theme micro-animations demonstration
- `/demo-light` - Light theme micro-animations demonstration
- `/parking-services` - Comprehensive parking solutions overview

## Project Structure

```
parkin-ae/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route-based page components
│   │   ├── hooks/          # Custom React hooks
│   │   └── lib/            # Utility functions and configuration
├── server/                 # Backend Express server
│   ├── index.ts           # Server entry point
│   ├── routes.ts          # API route definitions
│   └── storage.ts         # Data storage interface
├── shared/                 # Shared types and schemas
└── attached_assets/        # Brand assets and images
```

## Deployment

### Replit Deployment (Recommended)

1. **Prepare for deployment**:
   ```bash
   npm run build
   ```

2. **Deploy on Replit**:
   - Click the "Deploy" button in the Replit interface
   - Select "Replit Deployments" for automatic scaling
   - Configure custom domain if required

3. **Environment Configuration**:
   - Ensure all environment variables are set in Replit Secrets
   - Verify port configuration matches Replit requirements

### Manual Deployment

1. **Build the application**:
   ```bash
   npm run build
   ```

2. **Start production server**:
   ```bash
   npm start
   ```

3. **Server Requirements**:
   - Node.js 18+
   - Port 5000 (configurable via environment)
   - SSL certificate for HTTPS (recommended)

### Environment Variables

```bash
NODE_ENV=production
PORT=5000
DATABASE_URL=postgresql://... # If using PostgreSQL
```

## Brand Guidelines

### Colors
- **Primary**: #005060 (Parkin Teal)
- **Secondary**: #00DAB2 (Parkin Mint)
- **Neutral**: Carefully balanced grays for premium feel

### Typography
- **Font Family**: Effra (Regular 400, Bold 700)
- **Hierarchy**: Consistent sizing and spacing throughout

### Animation Principles
- **Smooth Transitions**: 0.3s ease-in-out for interactive elements
- **Subtle Effects**: Professional micro-interactions without distraction
- **Performance**: Optimized animations for all devices

## Development Guidelines

### Code Standards
- TypeScript for all new code
- ESLint and Prettier for consistent formatting
- Component-based architecture with clear separation of concerns

### Animation Standards
- Use Framer Motion for complex animations
- CSS transitions for simple hover effects
- Maintain 60fps performance on all devices

### Testing
- Component testing with React Testing Library
- E2E testing for critical user flows
- Performance testing for animation smoothness

## Support

For technical support or deployment assistance, contact the development team or refer to the Replit documentation for platform-specific deployment guidance.

## License

This project is proprietary software developed for Parkin.ae. All rights reserved.