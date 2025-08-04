# Overview

Al-Mansi Brothers Car Trading is a full-stack web application for a Saudi Arabian car dealership established in 1998. The application serves as a comprehensive platform for showcasing car inventory, managing customer inquiries, and providing company information. It features a bilingual interface (Arabic/English) with right-to-left (RTL) language support and includes functionality for car listings, contact forms, video background uploads, and content management.

## Recent Updates (Jan 2025)
- Integrated custom logo from attached assets (PNG image and ICO favicon)
- Implemented video background functionality with upload capability
- Fixed React component errors and query issues
- Added object storage integration for file uploads
- Optimized Arabic text rendering and RTL support

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom CSS variables for theming and RTL support
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management and caching
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **File Uploads**: Uppy library with AWS S3 integration for file management

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API architecture with JSON responses
- **Middleware**: Custom logging, error handling, and CORS support
- **Development**: Hot module replacement with Vite integration

## Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Connection**: Neon Database serverless PostgreSQL for cloud hosting
- **Schema**: Structured tables for users, cars, contacts, and site settings
- **Object Storage**: Google Cloud Storage for file and media management
- **Caching**: In-memory storage fallback with Map-based implementations

## Authentication and Authorization
- **Object ACL**: Custom access control system for file permissions
- **Security**: Environment-based configuration with secure credential management
- **Session Management**: Cookie-based session handling for user authentication

## External Dependencies
- **Database**: Neon Database (@neondatabase/serverless) for PostgreSQL hosting
- **File Storage**: Google Cloud Storage (@google-cloud/storage) for media files
- **UI Components**: Extensive Radix UI component library for accessible interfaces
- **Build Tools**: Vite for development and production builds with ESBuild bundling
- **Development**: Replit-specific plugins for development environment integration
- **Fonts**: Google Fonts (Inter, Noto Sans Arabic) for multilingual typography
- **Icons**: Font Awesome and Lucide React for comprehensive icon coverage

The application follows a modern full-stack architecture with strong type safety, accessibility standards, and internationalization support specifically designed for the Middle Eastern market.