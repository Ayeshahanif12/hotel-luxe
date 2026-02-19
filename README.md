# 🏨 Luxe Haven - Premium Hotel Booking Application

A stunning, production-ready hotel booking web application built with Next.js 14, featuring a luxury aesthetic, modern UI/UX, and complete booking flow with authentication and payment processing.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)
![Zustand](https://img.shields.io/badge/Zustand-4.5-orange)

## ✨ Features

### 🎨 Design & UI/UX
- **Luxury Color Palette**: Deep navy, charcoal, beige, and soft gold accents
- **Premium Typography**: Cormorant Garamond (display) + Manrope (body)
- **Glassmorphism Effects**: Modern glass cards with backdrop blur
- **Smooth Animations**: Fade-in, slide-up, scale-in effects with staggered delays
- **Fully Responsive**: Mobile-first design that works beautifully on all devices
- **Dark Mode Support**: Automatic theme switching
- **Custom Components**: Reusable Input, Button, Card components

### 🔐 Authentication System
- **Login Page** (`/login`)
  - Email/password validation
  - Social login UI (Google, GitHub)
  - "Remember me" functionality
  - Smooth success animations
  
- **Register Page** (`/register`)
  - Full form validation
  - Password confirmation
  - Terms & conditions checkbox
  - Account creation flow

### 🏨 Core Pages

#### Landing Page (`/`)
- Hero section with search functionality
- Featured rooms showcase
- Customer testimonials
- Call-to-action sections
- Smooth scroll animations

#### Rooms Page (`/rooms`)
- Grid layout with filters
- Category filtering (Deluxe, Suite, Presidential)
- Price range slider
- Real-time filtering
- Detailed room cards with amenities
- "Book Now" functionality

#### Payment Page (`/payment`)
- Booking summary with room details
- Secure payment form
- Card number formatting
- Expiry date & CVV validation
- Payment processing simulation
- Success confirmation

#### Dashboard Page (`/dashboard`) - Protected
- Welcome message with user name
- Premium member badge
- Stats cards (bookings, loyalty points, member since)
- Booking history with details
- Hotel news and updates
- Quick actions

### 🔒 Protected Route Logic

```
User Flow:
1. Not logged in → Redirect to /login
2. Logged in but not paid → Redirect to /payment
3. Logged in and paid → Access to /dashboard
```

### 📦 State Management
- **Zustand** for global state
- **Persistent Storage** using localStorage
- **Auth Store**: User authentication state
- **Booking Store**: Booking management

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Navigate to project directory**
```bash
cd hotel-luxe
```

2. **Install dependencies**
```bash
npm install
```

3. **Run development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
hotel-luxe/
├── app/
│   ├── dashboard/
│   │   └── page.tsx          # Protected dashboard
│   ├── login/
│   │   └── page.tsx          # Login page
│   ├── payment/
│   │   └── page.tsx          # Payment processing
│   ├── register/
│   │   └── page.tsx          # Registration page
│   ├── rooms/
│   │   └── page.tsx          # Room listings
│   ├── layout.tsx            # Root layout with navbar
│   ├── page.tsx              # Landing page
│   └── globals.css           # Global styles
├── components/
│   ├── Button.tsx            # Reusable button component
│   ├── Card.tsx              # Card component with variants
│   ├── Input.tsx             # Form input component
│   └── Navbar.tsx            # Navigation bar
├── lib/
│   ├── booking-store.ts      # Booking state management
│   ├── data.ts               # Sample data (rooms, testimonials)
│   └── store.ts              # Auth state management
├── types/
│   └── index.ts              # TypeScript type definitions
├── next.config.js            # Next.js configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies
```

## 🎨 Design System

### Colors
```javascript
midnight: {
  900: '#0d1d2f',  // Primary dark
  800: '#1a3049',
  700: '#243d59',
}
gold: {
  600: '#b88d42',  // Primary accent
  500: '#d4a650',
  400: '#f3cd72',
}
sand: {
  100: '#f3f1ed',  // Light backgrounds
  200: '#e8e4dc',
}
```

### Typography
- **Display Font**: Cormorant Garamond (serif)
- **Body Font**: Manrope (sans-serif)

### Components

#### Button Variants
- `primary`: Gold gradient with hover effects
- `secondary`: Dark background
- `outline`: Border with hover fill
- `ghost`: Transparent with hover background

#### Card Variants
- Standard: White background with shadow
- Glass: Glassmorphism effect with backdrop blur

## 🔑 Key Features Implementation

### Authentication Flow
```typescript
// Login
const success = await login(email, password);
if (success) {
  // Redirect based on payment status
  if (!user.paid) router.push('/payment');
  else router.push('/dashboard');
}
```

### Protected Routes
```typescript
useEffect(() => {
  if (!isAuthenticated) {
    router.push('/login');
  } else if (!user?.paid) {
    router.push('/payment');
  }
}, [isAuthenticated, user]);
```

### Booking Creation
```typescript
createBooking({
  roomId: room.id,
  roomName: room.name,
  checkIn: '2026-02-20',
  checkOut: '2026-02-23',
  guests: 2,
  totalPrice: room.price * 3,
});
```

## 🎯 User Journey

1. **Discovery**: Land on homepage, browse featured rooms
2. **Exploration**: Navigate to rooms page, filter by preferences
3. **Selection**: Choose a room, click "Book Now"
4. **Authentication**: Sign up or login
5. **Payment**: Complete booking with payment details
6. **Confirmation**: View booking in dashboard

## 🧪 Testing the Application

### Test User Flow
1. Register a new account at `/register`
2. You'll be redirected to `/payment`
3. Enter any card details (simulation):
   - Card Number: `4242 4242 4242 4242`
   - Name: `Your Name`
   - Expiry: `12/25`
   - CVV: `123`
4. Complete payment
5. Access dashboard at `/dashboard`

## 🛠️ Technologies Used

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand with persistence
- **Fonts**: Google Fonts (Cormorant Garamond, Manrope)
- **Image Optimization**: Next.js Image component
- **Routing**: Next.js App Router

## 🎨 Customization

### Changing Colors
Edit `tailwind.config.js` to modify the color palette:

```javascript
colors: {
  midnight: { /* your colors */ },
  gold: { /* your colors */ },
  sand: { /* your colors */ },
}
```

### Adding New Rooms
Edit `lib/data.ts` to add more rooms:

```typescript
{
  id: '7',
  name: 'Your Room Name',
  description: 'Description',
  price: 499,
  image: 'https://...',
  category: 'deluxe',
  rating: 4.9,
  amenities: ['...'],
  maxGuests: 2,
}
```

## 📝 License

This project is a demonstration of modern web development practices and is free to use for learning purposes.

## 🤝 Contributing

This is a demonstration project. Feel free to fork and customize for your own needs!

## 📧 Support

For questions or feedback about this implementation, please refer to the source code comments and documentation.

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS

## Online Deployment Checklist

Use this checklist before pushing live:

1. Set production environment variables:
```env
MONGODB_URI=your_mongodb_connection_string
MONGODB_DB=hotel_luxe
```
2. Deploy on Vercel (recommended for Next.js):
```bash
npm run build
```
3. Add the same env vars in your hosting dashboard.
4. Verify API routes in production:
- `GET /api/rooms`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/mark-paid`
- `GET /api/bookings?status=confirmed&userId=<id>`
5. Create at least one test user through `/register`, complete payment, then verify bookings appear on `/dashboard`.

Notes:
- Passwords are hashed with `bcryptjs` before storage.
- Bookings are user-scoped through `userId`, so each user sees their own data.
