# Community AI-Powered Local Help & Service Exchange Platform

A modern, responsive web application built with React and Tailwind CSS where users in the same locality can post requests, offer services, volunteer, exchange items, and get AI-recommended matches based on skills, ratings, and proximity.

## 🚀 Features

### Core Features Implemented

#### 1. **Authentication** ✓
- Sign up with email/password
- Sign in with email/password  
- Mock Google OAuth integration ready
- Forgot password flow
- Terms & privacy policy acceptance
- Guest access option

#### 2. **Onboarding & Profile Setup** ✓
- 6-step guided onboarding
- Profile photo upload with emoji avatar fallback
- Location detection with geolocation API
- Skills & interests selection with custom skills
- Notification preferences
- PWA installation prompt support

#### 3. **Home Feed with AI Matching** ✓
- Location-based service matching
- AI match-score calculation (mock)
- Grid and list view toggle
- Quick stats and filters
- Infinite scroll ready
- Card-based UI with:
  - Service type badges
  - Match score bubble
  - Rating visualization
  - Quick action buttons (Message, Apply, Save)

#### 4. **Request/Offer Board** ✓
- Search with auto-suggest ready
- Multiple filter options:
  - Category
  - Distance range
  - Rating threshold
  - Type (request/offer)
- Grid/list view toggle
- Listing cards with:
  - Images
  - Descriptions
  - User info with verification badges
  - Distance calculations
  - Skills display

#### 5. **Interactive Map UI** ✓
- Mapbox/Leaflet ready (simplified demo)
- User location marker
- Listing markers with clustering simulation
- Radius filter (1-20 km)
- Bottom sheet with list view
- Locate me FAB button
- Marker click to preview details

#### 6. **Real-Time Chat UI** ✓
- Chat list with conversations
- Message window with:
  - Typing indicators ready
  - Read receipts (mock)
  - Optimistic UI for messages
  - Time formatting
  - Attachment buttons ready
  - Call/video buttons ready
- User avatars and status
- Offline message queueing ready

#### 7. **Create Request/Offer** ✓
- 7-step multi-step form:
  1. Type selection (Request/Offer)
  2. Title & Category
  3. Description & Photos
  4. Location & Availability
  5. Compensation & Tags
  6. Visibility & Settings
  7. Preview & Publish
- Image upload with preview
- Location picker
- Date/time selection
- Tag management
- Visibility controls
- Estimated reach preview

#### 8. **User Profiles** ✓
- Public profile view with:
  - Profile photo & verification badge
  - Rating and reviews
  - Skills and badges
  - Contact information
  - Recent activity
  - Report button
- My Dashboard with tabs:
  - Active listings
  - Pending applicants
  - Completed services
  - Drafts
  - Bookmarked items
- Quick stats (ratings, response time, availability)

#### 9. **Credits Marketplace** ✓
- Balance display
- Credit packages with discounts
- Transaction history
- Send credits to users
- Promo code support
- How it works guide
- Earning/spending explanation

#### 10. **Settings & Preferences** ✓
- Account information
- Security options (password, 2FA)
- Notification preferences (push, email, SMS)
- Privacy controls:
  - Profile visibility
  - Location sharing
  - Message permissions
  - Review permissions
- App preferences (dark mode, offline mode)
- Language & region selection
- PWA options

#### 11. **Safety & Reports** ✓
- Report user or content form
- Report status tracking:
  - Pending
  - Under Review
  - Resolved
- Block user functionality
- Blocked users list
- Profile verification section
- Safety tips
- Recent activity log

#### 12. **Bottom Navigation** ✓
- Mobile-first fixed bottom nav
- 5 main tabs:
  - Home (Feed)
  - Map
  - Create (Floating Action Button)
  - Chat
  - Profile
- Active route indicator
- Safe area inset support

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **React Router DOM** - Routing
- **Tailwind CSS** - Styling with mobile-first approach
- **Zustand** - Lightweight state management
- **Lucide React** - Icon library
- **Axios** - HTTP client ready
- **Socket.io Client** - WebSocket support ready
- **Date-fns** - Date formatting
- **WorkBox** - Service worker for PWA
- **IDB** - IndexedDB wrapper for offline storage

### Build Tools
- **Vite** - Lightning-fast build tool
- **PostCSS & Autoprefixer** - CSS processing

## 📁 Project Structure

```
src/
├── components/
│   ├── auth/              # Authentication components
│   │   ├── SignUp.jsx
│   │   ├── SignIn.jsx
│   │   └── Onboarding.jsx
│   ├── common/            # Reusable components
│   │   ├── index.jsx      # Button, Card, Badge, Input, etc.
│   │   └── Navigation.jsx # BottomNav, TopNav
│   ├── feed/              # Feed & listing components
│   │   ├── Feed.jsx
│   │   └── CreateListing.jsx
│   ├── map/               # Map components
│   │   └── MapView.jsx
│   ├── chat/              # Chat components
│   │   └── ChatWindow.jsx
│   ├── profile/           # Profile components
│   │   ├── Profile.jsx
│   │   ├── Settings.jsx
│   │   └── Reports.jsx
│   └── marketplace/       # Credits/marketplace
│       └── Marketplace.jsx
├── pages/                 # Full page views
├── contexts/              # React contexts (if needed)
├── hooks/                 # Custom hooks
├── utils/
│   ├── store.js          # Zustand stores
│   ├── helpers.js        # Utility functions
│   └── constants.js      # App constants
├── services/             # API services
├── styles/
│   └── globals.css       # Global styles
├── config/
│   └── index.js          # App configuration
├── App.jsx               # Main app component
├── main.jsx              # Entry point
└── index.html
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:5173`

## 📱 Mobile-First Design

- **Responsive breakpoints**: Mobile-first, tablet, desktop
- **Safe area insets**: Support for notch devices
- **Touch-friendly**: 44-48px minimum tap targets
- **Bottom navigation**: Mobile-optimized tab bar
- **PWA support**: Add to home screen, offline access

## 🔐 Security Features (To Implement)

- Firebase Authentication for secure auth
- Firestore security rules for data access
- OAuth 2.0 for social sign-in
- Re-authentication for sensitive actions
- Rate limiting for API calls
- Input validation and sanitization
- HTTPS encryption
- CORS configuration

## 🌍 Real-Time Features (To Implement)

- WebSocket integration with Socket.io
- Firebase Realtime Database or Firestore listeners
- Typing indicators
- Presence detection
- Message delivery status
- Online/offline status
- Real-time notifications

## 🗺️ Map Integration (To Implement)

Choose one:
- **Mapbox GL JS** - Better UI, paid tier
- **Leaflet** - Open source, flexible

Current implementation uses simplified mockup.

## 💾 Offline & PWA (To Implement)

- Service Worker registration
- Cache strategies (Network-first, Cache-first)
- IndexedDB for draft storage
- Sync API for background sync
- Install prompts
- Offline fallback pages

## 🤖 AI Matching Algorithm (Mock Implemented)

Current scoring factors:
1. **Distance** (0-30 points) - Closer users score higher
2. **Skills Match** (0-40 points) - Matching skills
3. **Rating** (0-20 points) - Higher-rated users
4. **Availability** (0-10 points) - Matching schedules

The algorithm shows top 3 contributing factors for transparency.

## 📊 State Management

Using **Zustand** stores:
- `useAuthStore` - User authentication state
- `useProfileStore` - User profile data
- `useFeedStore` - Feed listings and filters
- `useChatStore` - Chat conversations and messages
- `useNotificationStore` - Notifications
- `useCreditsStore` - Credits and transactions

## 🎨 Design System

### Colors
- **Primary**: Blue (#0ea5e9)
- **Success**: Green (#22c55e)
- **Warning**: Yellow (#eab308)
- **Danger**: Red (#ef4444)
- **Neutral**: Gray palette

### Typography
- Font: System fonts (-apple-system, Segoe UI, etc.)
- Base size: 16px
- Scale: 12, 14, 16, 18, 20px

### Components
- Buttons (primary, secondary, outline, danger, ghost)
- Cards
- Badges
- Inputs
- Modals
- Toasts
- Loading spinners
- Avatars
- Rating stars

## 🔄 API Integration (Mock Ready)

The app is ready for backend integration:
- Axios instance pre-configured
- Firebase config ready
- Socket.io client ready
- API service structure in place

## 📝 Environment Variables

Create `.env` file:
```
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_domain
VITE_FIREBASE_PROJECT_ID=your_project
VITE_FIREBASE_STORAGE_BUCKET=your_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender
VITE_FIREBASE_APP_ID=your_app_id
VITE_MAPBOX_TOKEN=your_mapbox_token
VITE_SOCKET_URL=http://localhost:3001
```

## 🧪 Testing & Validation

- Responsive design tested
- Mobile viewport support
- Touch interactions
- Form validation
- Error handling

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Deployment

### Recommended Platforms
- **Vercel** - Optimal for Vite + React
- **Netlify** - Great build support
- **AWS Amplify** - Full AWS integration
- **Firebase Hosting** - Firebase ecosystem

### Build & Deploy
```bash
npm run build
# Deploy the dist/ folder
```

## 🔄 Next Steps for Production

1. **Backend API**
   - Build Node.js/Express or Python backend
   - Implement database schema
   - Set up authentication

2. **Firebase Setup**
   - Create Firebase project
   - Configure Auth, Firestore, Storage
   - Set security rules

3. **Real-time Features**
   - Implement Socket.io server
   - Add message broadcasting
   - Typing indicators
   - Presence tracking

4. **Map Integration**
   - Set up Mapbox or Leaflet
   - Implement clustering
   - Add map filters

5. **PWA Implementation**
   - Generate service worker
   - Set up manifest.json
   - Test offline functionality

6. **Testing**
   - Unit tests with Vitest
   - Integration tests
   - E2E tests with Cypress

7. **Performance**
   - Code splitting
   - Image optimization
   - Lazy loading

## 📄 License

MIT

## 🤝 Contributing

Contributions are welcome! Please follow the project structure and component conventions.

## 📞 Support

For issues or questions, please create an issue on the repository.

---

**Built with ❤️ for local communities**
