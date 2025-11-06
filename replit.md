# Manidara - Ceylon Gemstone E-Commerce

## Overview
Manidara, operated by Luminous Nexus Pvt Ltd, is a luxury e-commerce platform specializing in authentic Sri Lankan gemstones and handcrafted jewelry. It targets European collectors and investors, offering premium Ceylon sapphires, rubies, and padparadscha. The platform emphasizes investment value, authenticity, and a sophisticated shopping experience complemented by consultation services. Its ambition is to be a premier destination for high-value, ethically sourced gemstones.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend is a React-based single-page application built with TypeScript, using Vite, Tailwind CSS for styling, and Radix UI/shadcn/ui for components. State management is handled by TanStack Query, routing by Wouter, and form handling by React Hook Form with Zod validation. The design emphasizes a modern, component-based approach with a luxury-focused color palette.

### Backend Architecture
The backend is a RESTful API server developed with Express.js and TypeScript on Node.js. It currently uses in-memory storage but is designed with interfaces for future PostgreSQL integration.

### Data Storage Solutions
The system uses an in-memory storage solution with defined interfaces for Users, Gems, JewelryPieces, and ConsultationRequests, configured for a future transition to PostgreSQL using Drizzle ORM.

### Authentication and Authorization
A basic authentication structure is prepared, defining user entities and configuring `connect-pg-simple` for PostgreSQL session storage, ready for future JWT or session-based authentication implementation.

### Design System and Theming
A sophisticated design system reflecting luxury gemstone commerce is implemented with Google Fonts (Playfair Display, Inter, Geist Mono), a custom gemstone-inspired color palette, and a mobile-first responsive design using Tailwind CSS. Radix UI primitives ensure WCAG compliance.

### UI/UX Decisions
The platform features professional e-commerce styling with consistent white background imagery for products. Detailed product pages include filtering, sorting, and responsive layouts. Dedicated collection pages for various jewelry types and gemstone categories adhere to a consistent, elegant template. Homepage sections like "Why Choose Us" and "Discover Our Jewelry Cabinet" are designed for visual appeal, showcasing authenticity, quality, and the breadth of the collection. The "Island of Gems Heritage" section highlights the unique provenance of Ceylon gems with a refined two-column layout. Specific features include:
- **Navigation/Header**: Sticky navigation with high z-index for menus to appear above all content. Mobile menu includes scroll lock and auto-closes on navigation.
- **Product Image Interaction**: Click-to-zoom for product detail pages, while collection pages use hover-activated image viewers (desktop) or tap-to-fullscreen (mobile).
- **Above-the-Fold Optimization**: Specific product detail pages are optimized to show all essential purchase information without scrolling on common laptop screen sizes.
- **Location-Based Price Visibility**: Prices are hidden for users from Sri Lanka based on IP detection via ipapi.co, ensuring compliance.
- **Currency Standardization**: All product pricing is standardized to USD format across the application.

### Collection Status
The platform features extensive gemstone jewelry collections with real product images and data, including various silver, colored gemstone (red, green, blue, pink, purple, yellow, brown), ruby, sapphire, and garnet collections. All collections include SEO-optimized alt text, unique slugs, complete detail fields, filtering, sorting, and responsive grid/list views.

## External Dependencies

### Frontend Dependencies
- `@radix-ui/`: Accessible UI primitives
- `@tanstack/react-query`: Server state management
- `@hookform/resolvers`: Form validation
- `tailwindcss`: CSS framework
- `wouter`: Routing library
- `date-fns`: Date utilities
- `embla-carousel-react`: Carousel component
- `ipapi.co`: Geolocation API for price visibility

### Backend Dependencies
- `express`: Web framework
- `drizzle-orm`: Type-safe ORM
- `@neondatabase/serverless`: Serverless PostgreSQL client
- `connect-pg-simple`: PostgreSQL session store
- `zod`: Schema validation
- `drizzle-zod`: Drizzle and Zod integration
- `Resend`: For email notifications (e.g., consultation form)

### Database Configuration
- **PostgreSQL**: Primary database (via Neon Database serverless client)
- **Drizzle Kit**: Database migration and schema management