# 📂 Project Structure

```
hotel-luxe/
│
├── 📄 package.json              # Project dependencies and scripts
├── 📄 tsconfig.json             # TypeScript configuration
├── 📄 next.config.js            # Next.js configuration
├── 📄 tailwind.config.js        # Tailwind CSS theme and plugins
├── 📄 postcss.config.js         # PostCSS configuration
├── 📄 .gitignore                # Git ignore rules
├── 📄 .env.example              # Environment variables template
├── 📄 README.md                 # Complete documentation
├── 📄 QUICKSTART.md             # Quick start guide
│
├── 📁 app/                      # Next.js App Router pages
│   ├── 📄 layout.tsx            # Root layout (includes Navbar)
│   ├── 📄 page.tsx              # Landing page (/)
│   ├── 📄 globals.css           # Global styles and custom CSS
│   │
│   ├── 📁 login/                # Login page
│   │   └── 📄 page.tsx          # Sign in form with validation
│   │
│   ├── 📁 register/             # Registration page
│   │   └── 📄 page.tsx          # Sign up form with validation
│   │
│   ├── 📁 rooms/                # Room listings page
│   │   └── 📄 page.tsx          # Filterable room grid
│   │
│   ├── 📁 payment/              # Payment processing page
│   │   └── 📄 page.tsx          # Checkout with booking summary
│   │
│   └── 📁 dashboard/            # Protected dashboard
│       └── 📄 page.tsx          # User bookings and stats
│
├── 📁 components/               # Reusable React components
│   ├── 📄 Navbar.tsx            # Navigation bar with auth
│   ├── 📄 Button.tsx            # Styled button component
│   ├── 📄 Input.tsx             # Form input with validation
│   └── 📄 Card.tsx              # Card container component
│
├── 📁 lib/                      # Utilities and state management
│   ├── 📄 store.ts              # Auth state (Zustand)
│   ├── 📄 booking-store.ts      # Booking state (Zustand)
│   └── 📄 data.ts               # Sample data (rooms, testimonials)
│
└── 📁 types/                    # TypeScript type definitions
    └── 📄 index.ts              # All interface definitions
```

---

## 📋 File Descriptions

### Configuration Files

**package.json**
- Dependencies: Next.js, React, Zustand, Tailwind CSS
- Scripts: dev, build, start, lint

**tsconfig.json**
- TypeScript compiler settings
- Path aliases configured (@/*)

**tailwind.config.js**
- Custom color palette (midnight, gold, sand)
- Custom fonts (Cormorant Garamond, Manrope)
- Animation keyframes
- Extended theme configuration

**next.config.js**
- Image domain configuration (Unsplash)
- Build optimization settings

---

### App Directory (`app/`)

**layout.tsx** (Root Layout)
- Wraps all pages
- Includes Navbar component
- Sets up global metadata
- Applies global styles

**page.tsx** (Landing Page)
- Hero section with search
- Featured rooms grid
- Testimonials section
- Call-to-action sections

**login/page.tsx**
- Email/password form
- Social login buttons (UI only)
- Form validation
- Success/error states
- Auto-redirect logic

**register/page.tsx**
- User registration form
- Password confirmation
- Terms acceptance
- Form validation
- Account creation flow

**rooms/page.tsx**
- Filterable room grid
- Category filters
- Price range slider
- Room cards with details
- Book now functionality

**payment/page.tsx**
- Booking summary card
- Payment form
- Card details input
- Payment processing simulation
- Protected route (auth required)

**dashboard/page.tsx**
- User statistics
- Booking history
- Hotel news/updates
- Premium member badge
- Protected route (auth + payment required)

**globals.css**
- Tailwind directives
- Custom font imports
- Global styles
- Custom scrollbar
- Utility classes

---

### Components (`components/`)

**Navbar.tsx**
- Sticky navigation
- Auth state display
- Mobile menu
- Logo and branding
- Route highlighting

**Button.tsx**
- Multiple variants (primary, secondary, outline, ghost)
- Size options (sm, md, lg)
- Loading state
- Icon support
- Hover animations

**Input.tsx**
- Label support
- Icon support
- Error states
- Validation styling
- Accessible focus states

**Card.tsx**
- Standard and glass variants
- Hover effects option
- Flexible children
- Responsive padding

---

### Library (`lib/`)

**store.ts** (Auth Store)
- User authentication state
- Login function
- Register function
- Logout function
- Mark as paid function
- Persistent storage

**booking-store.ts** (Booking Store)
- Current booking state
- Booking history
- Create booking function
- Confirm booking function
- Persistent storage

**data.ts**
- Sample room data (6 rooms)
- Room categories
- Amenities
- Pricing information
- Testimonials (3 entries)

---

### Types (`types/`)

**index.ts**
- User interface
- AuthState interface
- Room interface
- Booking interface
- BookingState interface

---

## 🎨 Design System Overview

### Color Palette
```
Midnight: Deep navy blues (#0d1d2f to #c1c9d4)
Gold: Warm accent colors (#5e4119 to #fef9f0)
Sand: Neutral backgrounds (#50483c to #faf9f7)
```

### Typography
```
Display: Cormorant Garamond (serif)
- Used for: Headings, hero text, brand name
- Weights: 400, 500, 600, 700

Body: Manrope (sans-serif)
- Used for: Body text, UI elements
- Weights: 300, 400, 500, 600, 700, 800
```

### Animation Classes
```
animate-fade-in: Opacity 0 → 1
animate-slide-up: Translate Y + opacity
animate-scale-in: Scale 0.95 → 1
animation-delay-[200-800]: Staggered animations
```

### Component Patterns
- Glass cards: `bg-white/10 backdrop-blur-xl`
- Luxury shadows: Multi-layer shadows with color
- Gradient text: `bg-gradient-to-r bg-clip-text`
- Smooth transitions: `transition-all duration-300`

---

## 🔄 Data Flow

```
User Action → Component → Zustand Store → Persist to localStorage
                ↓
            Update UI → Reflect new state
```

### Authentication Flow
```
Login/Register → store.ts → Update user state → Persist
                                    ↓
                            Redirect based on paid status
```

### Booking Flow
```
Select Room → Create Booking → booking-store.ts
                                    ↓
                            Payment → Confirm Booking
                                    ↓
                            Dashboard → View History
```

---

## 📦 Dependencies

### Production
- next: ^14.1.0
- react: ^18.2.0
- react-dom: ^18.2.0
- zustand: ^4.5.0
- date-fns: ^3.0.0

### Development
- typescript: ^5.3.3
- tailwindcss: ^3.4.1
- autoprefixer: ^10.4.17
- postcss: ^8.4.33
- @types packages

---

## 🚀 Getting Started

1. Install dependencies: `npm install`
2. Run dev server: `npm run dev`
3. Open: `http://localhost:3000`

For detailed instructions, see `QUICKSTART.md`
