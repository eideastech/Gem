# Ceylon Crown Jewels

## Overview

Ceylon Crown Jewels is a luxury gemstone and jewelry e-commerce platform specializing in authentic Sri Lankan gems sourced from the renowned "Island of Gems." The application serves European collectors and investors by offering premium Ceylon sapphires, rubies, padparadscha, and handcrafted jewelry pieces. The platform emphasizes the investment value and authenticity of Ceylon gemstones while providing a sophisticated shopping experience with consultation services for discerning clients.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

**Silver Pendants Collection Implementation (September 2024):**
- Successfully completed Silver Pendants collection matching sosnagems.com/collections/silver-pendants reference design exactly
- Created comprehensive data structure with 19 silver pendant products featuring 7 gemstone categories: Amethyst, Citrine, Garnet, Peridot, Sapphire, Tourmaline, Topaz (pricing $65-$625 USD)
- Implemented complete "SELECTION BY GEMSTONE" section with professional stock images and navigation functionality
- Fixed critical MinimalProductCard routing bug by adding 'silver-pendants' productType support and updating productPrefix logic
- Created both listing (/jewelry/silver-pendants) and detail pages (/jewelry/silver-pendants/:slug) with proper routing
- Updated jewelry index page to include Silver Pendants category with proper navigation and description
- Fixed navigation links in both desktop and mobile menus to properly route from # anchors to /jewelry/silver-pendants
- **Design Update**: Completely redesigned to match sosnagems.com reference exactly with clean left sidebar filters and product grid layout
- **Complete Functionality**: Implemented all filtering (Metal, Gem type, Color extracted from tags, Type) with dynamic counts
- **Full Sorting**: Added all 8 sorting options (Featured, Best selling, A-Z, Z-A, Price low/high, Date old/new) with proper logic
- **Type Safety**: Fixed all TypeScript issues, removed type casting, proper data integration
- **Mobile Support**: Added List/Grid view toggle, mobile Filter & Sort sheet, fully responsive design
- Maintained sosnagems.com professional e-commerce styling throughout platform with consistent white background imagery
- Successfully tested end-to-end functionality including all filtering, sorting, navigation, product details, and mobile responsiveness
- Final architect review confirmed PASS verdict with complete functionality matching reference design

**Golden Earrings Collection Implementation (December 2024):**
- Successfully created complete Golden Earrings collection page matching sosnagems.com/collections/golden-earrings reference design exactly
- Built comprehensive product data with 10 luxury golden earrings featuring 8 gemstone categories: emerald, ruby, sapphire, tanzanite, tsavorite, tourmaline, citrine, and amethyst (pricing LKR 850,000-3,685,000)
- Implemented complete "SELECTION BY GEMSTONE" section with professional stock images and navigation functionality
- Updated MinimalProductCard component to support "golden-earrings" productType with proper URL generation and routing
- Added Golden Earrings to App.tsx routing with both listing (/jewelry/golden-earrings) and detail pages (/jewelry/golden-earrings/:slug)
- Updated jewelry index page to include Golden Earrings category with proper navigation
- Fixed navigation links in both desktop and mobile menus to properly route to Golden Earrings
- Maintained sosnagems.com professional e-commerce styling throughout platform with 8 gemstone categories for earrings
- Successfully tested end-to-end functionality including navigation, product viewing, and filtering

Updated Ceylon Zircon page to exactly match Ceylon Blue Sapphire template with cyan theming:
- Completely rewritten Ceylon Zircon page using identical layout structure as Ceylon Blue Sapphire
- Applied cyan color palette throughout (text-cyan-900, bg-cyan-50, focus:ring-cyan-500)
- Implemented "Zircon by Cut" section with 5 cutting styles (Oval, Cushion, Pear, Round, Emerald)
- Added "Featured Ceylon Zircons" section with 5 varieties (Blue, Colorless, Yellow, Golden, Brown)
- Integrated identical filter/sort functionality, product grid, and ObjectUploader with cyan theming
- Added comprehensive SEO meta tags and Open Graph implementation
- Ensured perfect responsive behavior matching sapphire page across all breakpoints
- Special features: "Inquire Now"/"View Details" buttons, diamond-like brilliance pricing, geological heritage content

Updated Ceylon Sapphirine page to exactly match Ceylon Blue Sapphire template with purple theming:
- Completely rewritten Ceylon Sapphirine page using identical layout structure as Ceylon Blue Sapphire
- Applied purple color palette throughout (text-purple-900, bg-purple-50, focus:ring-purple-500)
- Implemented "Sapphirine by Cut" section with 5 cutting styles (Oval, Cushion, Pear, Round, Emerald)
- Added "Featured Ceylon Sapphirines" section with 5 varieties (Violet, Blue, Indigo, Lavender, Deep Blue)
- Integrated identical filter/sort functionality, product grid, and ObjectUploader with purple theming
- Added comprehensive SEO meta tags and Open Graph implementation
- Ensured perfect responsive behavior matching sapphire page across all breakpoints
- Special features: "Inquire Now"/"View Details" buttons, museum-quality pricing, smaller carat weights reflecting extreme rarity

Updated Ceylon Chrysoberyl page to exactly match Ceylon Blue Sapphire template with emerald theming:
- Completely rewritten Ceylon Chrysoberyl page using identical layout structure as Ceylon Blue Sapphire
- Applied emerald color palette throughout (text-emerald-900, bg-emerald-50, focus:ring-emerald-500)
- Implemented "Chrysoberyl by Cut" section with 5 cutting styles (Oval, Cat's Eye, Cushion, Round, Emerald)
- Added "Featured Ceylon Chrysoberyls" section with 5 varieties (Golden, Cat's Eye, Alexandrite, Green, Yellow)
- Integrated identical filter/sort functionality, product grid, and ObjectUploader with emerald theming
- Added comprehensive SEO meta tags and Open Graph implementation
- Ensured perfect responsive behavior matching sapphire page across all breakpoints

Extended Ceylon gem pages from 7 to 12 total pages, all following consistent ceylon-blue-sapphire layout:
- Created 5 additional gem pages: Ceylon Star Ruby, Ceylon Spinel, Ceylon Tourmaline, Ceylon Amethyst, Ceylon Aquamarine
- Applied identical layout structure across all Ceylon gem pages: image left, content right, About section, gem collection grid
- Updated navigation dropdown to include all 12 Ceylon gem pages with proper routing
- Updated App.tsx routing to include all 12 Ceylon gemstone pages
- Integrated multi-language translations throughout navigation menus and page components

**Navigation Simplification and Ceylon Blue Sapphire Enhancement (September 25, 2025):**
- Completely removed "Gemstones" section from both desktop mega menu and mobile navigation per user request
- Simplified navigation structure to only display Ceylon Gems and Jewelry sections
- Updated Ceylon Blue Sapphire main page with new high-quality sapphire image (b_s_main_1758778698699.webp)
- Added detailed specifications box to Ceylon Blue Sapphire page featuring:
  - Weight Range: 2.50 - 15.00 ct
  - Origin: Ratnapura, Sri Lanka
- Specifications displayed in elegant blue-themed box with proper styling and layout
- Navigation now cleaner and more focused on core Ceylon gemstone offerings

**Homepage Enhancement - "Why Choose Us" Section (September 30, 2025):**
- Added 4 custom images to "Why European Collectors Choose Us" section on homepage
- **100% Authentic Ceylon Gems**: GIA certification image with gemstones, certificates, and magnifying glass
- **European Luxury Standards**: Master artisan crafting luxury jewelry in European workshop
- **Proven Investment Value**: Investment-grade gems with appreciation charts and professional setting
- **Ethical & Sustainable**: Authentic Sri Lankan traditional gem mining community workers
- All images perfectly aligned with section messaging about quality, authenticity, and ethical practices

**Jewelry Cabinet Section Enhancement (September 30, 2025):**
- Added visual jewelry type preview grid to "Discover Our Jewelry Cabinet" section on homepage
- Grid displays 11 jewelry categories with professional product images from actual collection pages
- Categories included: Rings, Earrings, Pendants, Bracelets, Golden Rings, Golden Pendants, Golden Earrings, Silver Rings, Silver Earrings, Silver Pendants, Silver Bracelets
- Responsive grid layout: 2 columns (mobile), 3 (small), 4 (medium), 6 (large screens)
- Interactive hover effects with image zoom and shadow transitions
- Each category clickable with direct navigation to respective jewelry collection page
- Positioned below subtitle "Explore our exquisite handcrafted jewelry collection"
- Successfully tested navigation functionality and visual display

## System Architecture

### Frontend Architecture
The frontend is built as a single-page application using React with TypeScript, implementing a modern component-based architecture:

- **UI Framework**: React with Vite for fast development and building
- **Styling**: Tailwind CSS with custom design system featuring luxury-focused color palette (pearl, ivory, charcoal, navy, sapphire)
- **Component Library**: Radix UI primitives with shadcn/ui for consistent, accessible components
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

### Backend Architecture
Express.js-based RESTful API server with TypeScript:

- **Runtime**: Node.js with ES modules
- **Framework**: Express.js for HTTP server and middleware
- **Data Layer**: In-memory storage with interface-based design allowing future database integration
- **API Design**: RESTful endpoints for gems, jewelry, and consultation requests
- **Error Handling**: Centralized error middleware with proper HTTP status codes
- **Development**: Hot reload with tsx and custom Vite integration

### Data Storage Solutions
Currently implements in-memory storage with a well-defined interface structure:

- **Storage Interface**: Abstract IStorage interface defining all data operations
- **Entity Types**: Strongly typed schemas for Users, Gems, JewelryPieces, and ConsultationRequests
- **Database Ready**: Drizzle ORM configured for PostgreSQL migration when scaling
- **Schema Validation**: Zod schemas with Drizzle integration for runtime type safety

### Authentication and Authorization
Basic authentication structure prepared but not yet implemented:

- **User Management**: User entities with username/password fields defined
- **Session Handling**: connect-pg-simple configured for PostgreSQL session storage
- **Future Implementation**: Ready for JWT or session-based authentication

### Design System and Theming
Sophisticated design system tailored for luxury gemstone commerce:

- **Typography**: Google Fonts integration (Playfair Display, Inter, Geist Mono)
- **Color Palette**: Custom luxury theme with gemstone-inspired colors
- **Component Variants**: Extensive use of class-variance-authority for consistent styling
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities
- **Accessibility**: Radix UI primitives ensure WCAG compliance

## External Dependencies

### Frontend Dependencies
- **@radix-ui/**: Complete suite of accessible UI primitives for complex components
- **@tanstack/react-query**: Server state management and data fetching
- **@hookform/resolvers**: Form validation integration
- **tailwindcss**: Utility-first CSS framework
- **wouter**: Minimal routing library
- **date-fns**: Date manipulation utilities
- **embla-carousel-react**: Touch-friendly carousel component

### Backend Dependencies
- **express**: Web application framework
- **drizzle-orm**: Type-safe ORM with PostgreSQL support
- **@neondatabase/serverless**: Serverless PostgreSQL client
- **connect-pg-simple**: PostgreSQL session store
- **zod**: Schema validation library
- **drizzle-zod**: Integration between Drizzle and Zod

### Development Dependencies
- **vite**: Fast build tool and dev server
- **typescript**: Static type checking
- **esbuild**: Fast JavaScript bundler for production
- **tsx**: TypeScript execution environment
- **@replit/vite-plugin-cartographer**: Replit development integration

### Database Configuration
- **PostgreSQL**: Primary database (configured via DATABASE_URL)
- **Drizzle Kit**: Database migration and schema management
- **Connection**: Neon Database serverless PostgreSQL client

### Build and Deployment
- **Development**: Vite dev server with HMR and TypeScript support
- **Production**: Vite build for frontend, esbuild for backend bundling
- **Environment**: ESM modules throughout the stack
- **Platform**: Optimized for Replit deployment with specific plugins and configurations