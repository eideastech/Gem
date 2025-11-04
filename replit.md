# Manidara - Ceylon Gemstone E-Commerce

## Overview

Manidara (operated by Luminous Nexus Pvt Ltd) is a luxury e-commerce platform dedicated to authentic Sri Lankan gemstones and handcrafted jewelry. It targets European collectors and investors, offering premium Ceylon sapphires, rubies, padparadscha, and other gems. The platform emphasizes the investment value and authenticity of these gemstones, providing a sophisticated shopping experience complemented by consultation services.

## Recent Changes (November 2025)

### Above-the-Fold Ring Detail Optimization (November 4, 2025)
Optimized cushion-blue-sapphire-solitaire ring detail page for laptop screens (1366×768) with all essential purchase information visible without scrolling:

**Layout Structure:**
- **Grid Layout**: 55% gallery / 45% info panel at ≥1280px, max-width 1280px
- **Main Image**: Reduced to min(48vh, 400px) ≈ 368px on 768px viewport, object-fit: contain
- **Vertical Thumbnail Rail**: 5-7 thumbnails (88px each) on left side of gallery
- **Container Spacing**: 16px padding, 20px grid gap, 12-16px section gaps

**Above the Fold (Essential Purchase Info):**
1. Product title + Featured badge
2. Star rating (4.0/5) + Review count
3. SKU
4. Price display ($417 or "Price available on request")
5. Ring Size selector (6, 7, 8, 9)
6. Quantity selector (stepper)
7. Add to Cart + Buy Now buttons
8. Service info grid (6 items): Free Shipping, Delivery 5-7 Days, Returns 30 Days, Security Verified, Authentic Ceylon Gems, Quality Guaranteed

**Below the Fold (Long Content):**
- Description (full text in white card with 96px top margin)
- Specifications (2-column grid in white card)
- Features (bullet list in white card)
- More Items section (4 recommended products)

**Technical Implementation:**
- **Optimized Route**: `/jewelry/rings/cushion-blue-sapphire-solitaire-optimized` (appends `-optimized` suffix)
- **Route Handling**: Component detects suffix, extracts base slug for product lookup
- **CSS Scoping**: `body[data-page="ring-detail-optimized"]` attribute for scoped styling
- **CSS File**: `client/src/styles/ring-detail-optimized.css`
- **Fallback**: Default route `/jewelry/rings/cushion-blue-sapphire-solitaire` unchanged

**Testing & Validation:**
- E2E tests confirm all purchase controls visible without scrolling on 1366×768
- Main image ~367px height, fits within viewport
- Description/Specs/Features require scrolling (below 768px fold)
- No horizontal overflow, clean professional layout
- Architect approved: Implementation meets all objectives

### Location-Based Price Visibility (October 25, 2025)
Implemented geolocation-based price visibility that hides prices for users from Sri Lanka:
- **IP-Based Detection**: Uses ipapi.co free API to detect user's country
- **Conservative Approach**: Prices hidden by default until geolocation confirms non-LK location
- **Error Handling**: On API failure, prices remain hidden to ensure policy compliance
- **No Price Flash**: Initialization with 'UNKNOWN' state prevents brief exposure of prices
- **USD Format**: All prices display in clean USD format ($X,XXX)
- **Coverage**: Applied across all product cards (MinimalProductCard, ProductCard) and 23+ detail pages
- **Components**: `LocationContext.tsx`, `geolocation.ts`, integrated throughout jewelry and gem pages
- **Testing**: E2E tests confirm no price flash, correct price display, and proper error handling
- **Architect Recommendations**: Consider localStorage caching, monitor API reliability, add automated failure tests

### Product Image Magnifier on Detail Pages (October 24, 2025)
Implemented interactive image magnifier for jewelry detail pages with in-place zoom and pan capabilities:
- **Desktop**: Hover over product images to activate magnified lens view with smooth zoom/pan
- **Scroll Zoom**: Mouse wheel adjusts magnification from 1.5x to 4x
- **Pan Support**: Click and drag or hover movement to navigate magnified areas
- **Mobile**: Tap product image to toggle magnifier, tap outside or press Escape to close
- **Features**: High-resolution image preloading, stable layout (no page jumps), zoom level indicator
- **Smart Cleanup**: Global mouseup/leave handlers ensure panning always resets properly
- **Keyboard Support**: Escape key exits zoom mode
- **Pages**: Integrated on Ring, Earring, Pendant, and Bracelet detail pages
- **Component**: `ProductImageMagnifier.tsx` - Separate from collection page ImageViewer

### Interactive Image Viewer on Collection Pages (October 24, 2025)
Implemented interactive image viewer across all product collection pages:
- **Desktop**: Hover over product images for 300ms to open enlarged viewer with pan/drag support
- **Mobile**: Tap product images to open fullscreen viewer
- **Features**: Mouse wheel zoom (1x-4x), click-and-drag panning, keyboard navigation (arrows, Escape)
- **Smart Positioning**: Fixed viewport positioning with collision detection, auto-adapts to viewport size
- **Shared Hook**: All components use `useImageViewer` hook for consistent behavior and proper cleanup
- **Pages**: Available on all Ceylon Gems and Jewelry collection pages (not on detail pages)
- **Components**: `ImageViewer.tsx`, `useImageViewer.ts` hook, integrated in `MinimalProductCard.tsx`

### USD Currency Standardization (October 24, 2025)
All product pricing standardized to USD format across the entire application:
- **JSON Data Files**: Converted all 24 product data files from LKR to USD (~300:1 conversion ratio)
- **Schema Updates**: Changed default currency from "LKR" to "USD" in shared/schema.ts for all product types
- **Component Updates**: Updated formatPrice functions in all components (MinimalProductCard, ProductCard) and 16 detail pages to display clean USD format with "$" prefix
- **Jewelry Showcase**: Updated all hardcoded prices from mixed currencies (EUR, LKR) to clean USD format
- **Format Standard**: All prices display as "$X,XXX" (no currency code suffix)

### Branding Updates
- Replaced "Ceylon Crown Jewels" with "Manidara" throughout the site
- Updated social media links:
  - Instagram: https://www.instagram.com/manidara.official/
  - Facebook: https://www.facebook.com/profile.php?id=61578767701038

### Consultation Form
- Implemented with PostgreSQL persistence
- Email notifications sent to dmshan4u@gmail.com via Resend integration
- Form includes: name, email, phone, gem type, budget, and message fields

### Product Images
- Replaced 8 jewelry collection showcase images (earrings, pendants, bracelets, golden/silver categories)
- Updated About page "Our Promise" section with new Manidara jewelry collection photo

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend is a React-based single-page application built with TypeScript, emphasizing a modern, component-based design.
- **UI Framework**: React with Vite
- **Styling**: Tailwind CSS with a luxury-focused color palette
- **Component Library**: Radix UI primitives integrated with shadcn/ui
- **State Management**: TanStack Query for server state and caching
- **Routing**: Wouter for client-side routing
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
The backend is a RESTful API server developed with Express.js and TypeScript.
- **Runtime**: Node.js with ES modules
- **Framework**: Express.js
- **Data Layer**: Currently in-memory storage, designed with interfaces for future database integration.
- **API Design**: RESTful endpoints for gems, jewelry, and consultation services.

### Data Storage Solutions
The system uses an in-memory storage solution with defined interfaces for various data entities (Users, Gems, JewelryPieces, ConsultationRequests). It is configured for a future transition to PostgreSQL using Drizzle ORM.

### Authentication and Authorization
A basic authentication structure is prepared, defining user entities and configuring `connect-pg-simple` for PostgreSQL session storage, ready for future JWT or session-based authentication implementation.

### Design System and Theming
A sophisticated design system is implemented to reflect luxury gemstone commerce.
- **Typography**: Google Fonts (Playfair Display, Inter, Geist Mono)
- **Color Palette**: Custom, gemstone-inspired luxury theme
- **Responsive Design**: Mobile-first approach using Tailwind CSS.
- **Accessibility**: Radix UI primitives ensure WCAG compliance.

### UI/UX Decisions
The platform features professional e-commerce styling, consistent white background imagery for products, and detailed product pages with filtering, sorting, and responsive layouts. Recent enhancements include dedicated collection pages for various jewelry types and gemstone categories, all adhering to a consistent, elegant template. Homepage sections like "Why Choose Us" and "Discover Our Jewelry Cabinet" are designed for visual appeal and intuitive navigation, showcasing authenticity, quality, and the breadth of the collection. The "Island of Gems Heritage" section highlights the unique provenance of Ceylon gems with a refined two-column layout.

### Collection Status (October 2025)
Completed gemstone jewelry collections with real product images and data:
- **Silver Collections**: Bracelets (18), Pendants (19), Earrings (15), Rings (15) - Architect-approved
- **Red Gemstone Jewelry**: 20 numbered products - Architect-approved
- **Green Gemstone Jewelry**: 9 products - Architect-approved
- **Blue Gemstone Jewelry**: 15 numbered products (01-15) - Architect-approved
- **Pink Gemstone Jewelry**: 16 products featuring Pink Sapphire, Morganite, Pink Tourmaline, and Rose Quartz - Architect-approved
- **Purple Gemstone Jewelry**: 15 products featuring Purple Sapphire, Tanzanite, Amethyst, and Iolite - Architect-approved
- **Yellow Gemstone Jewelry**: 15 products featuring Yellow Sapphire, Citrine, Yellow Topaz, Canary Diamond, and Yellow Zircon - Architect-approved
- **Brown Gemstone Jewelry**: 9 products featuring Smoky Quartz, Brown Tourmaline, Hessonite Garnet, Tiger's Eye, Chocolate Moonstone, Brown Zircon, and Bronze Pearl - Architect-approved
- **Ruby Jewelry**: 8 products featuring Vintage Ruby Cocktail Ring, Thai Ruby Tennis Necklace, Ruby Diamond Bracelet, Star Ruby Pendant, Ruby Drop Earrings, Ruby Eternity Band, Ruby Flower Brooch, and Ruby Cufflinks - Architect-approved
- **Sapphire Jewelry**: 12 products featuring Ceylon Blue Sapphire Engagement Ring, Kashmir Sapphire Tennis Necklace, Padparadscha Sapphire Cocktail Ring, Yellow Sapphire Stud Earrings, Star Sapphire Cabochon Ring, Pink Sapphire Eternity Band, Blue Sapphire Three-Stone Ring, White Sapphire Bridal Set, Orange Sapphire Pendant Necklace, Teal Sapphire Vintage Ring, Multi-Color Sapphire Bracelet, and Cornflower Blue Sapphire Earrings - Architect-approved
- **Garnet Jewelry**: 12 products featuring Bohemian Garnet Engagement Ring, Spessartine Garnet Cocktail Ring, Rhodolite Garnet Drop Earrings, Almandine Garnet Tennis Necklace, Pyrope Garnet Solitaire Pendant, Demantoid Garnet Eternity Band, Tsavorite Garnet Three-Stone Ring, Garnet Stud Earrings, Garnet Vintage Brooch, Garnet Halo Ring, Garnet Tennis Bracelet, and Garnet Chandelier Earrings - Architect-approved

All collections feature:
- Real product images with proper permissions (644)
- SEO-optimized alt text (format: "Luxury [Product Name]" or custom lowercase format)
- Unique slugs with number suffixes to prevent React key collisions
- Complete detail fields (caratWeight, cut, color, clarity, origin)
- Filtering by gem type, color, metal, type, and price
- Sorting capabilities (featured, price, alphabetical, date)
- Responsive grid and list view modes

## External Dependencies

### Frontend Dependencies
- **@radix-ui/**: Accessible UI primitives
- **@tanstack/react-query**: Server state management
- **@hookform/resolvers**: Form validation
- **tailwindcss**: CSS framework
- **wouter**: Routing library
- **date-fns**: Date utilities
- **embla-carousel-react**: Carousel component

### Backend Dependencies
- **express**: Web framework
- **drizzle-orm**: Type-safe ORM
- **@neondatabase/serverless**: Serverless PostgreSQL client
- **connect-pg-simple**: PostgreSQL session store
- **zod**: Schema validation
- **drizzle-zod**: Drizzle and Zod integration

### Development Dependencies
- **vite**: Build tool and dev server
- **typescript**: Static type checking
- **esbuild**: Bundler
- **tsx**: TypeScript execution
- **@replit/vite-plugin-cartographer**: Replit integration

### Database Configuration
- **PostgreSQL**: Primary database (via Neon Database serverless client)
- **Drizzle Kit**: Database migration and schema management