# CiviOne - AI Government Companion

A modern, production-ready, full-stack GenAI-powered web application that acts as a digital civic assistant, helping citizens easily access government services, report public issues, receive personalized recommendations, and interact with an intelligent AI companion.

## 🚀 Features

### Core Features
- ✨ **AI Assistant** - Natural language chatbot powered by OpenAI GPT
- 🏛️ **Government Services** - Browse 500+ government services with smart recommendations
- 📝 **Issue Reporting** - Report civic problems with photos and real-time tracking
- 📊 **Dashboard** - Personalized user dashboard with analytics
- 🌍 **Multilingual** - Support for 11 Indian languages
- 🎨 **Dark/Light Mode** - Beautiful UI with theme persistence
- 🔐 **Secure Authentication** - Google OAuth & Email/Password login

### AI Capabilities
- Natural conversation understanding
- Government scheme recommendations
- Document requirement analysis
- Eligibility checking
- Complaint summarization
- Multilingual responses
- Context-aware responses

### User Features
- Personal document management
- Complaint tracking with timeline
- Service bookmarking
- Real-time notifications
- Voice input/output
- Profile customization

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **shadcn/ui** - Component library
- **Radix UI** - Accessible primitives

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB Atlas** - Database
- **Mongoose** - ODM

### AI & Services
- **OpenAI GPT** - AI assistant
- **Firebase Auth** - Authentication
- **Cloudinary** - Image storage
- **Google Maps API** - Location services
- **Socket.io** - Real-time updates

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- MongoDB Atlas account
- OpenAI API key
- Firebase project
- Cloudinary account
- Google Cloud project (for OAuth & Maps)

### 1. Clone the Repository
\`\`\`bash
git clone https://github.com/yourusername/civione.git
cd civione
\`\`\`

### 2. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 3. Environment Setup

Create a \`.env\` file in the root directory:

\`\`\`env
# MongoDB
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/civione?retryWrites=true&w=majority

# OpenAI
OPENAI_API_KEY=sk-your-openai-api-key

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=7d

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Firebase
FIREBASE_API_KEY=your-firebase-api-key
FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_STORAGE_BUCKET=your-project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=123456789
FIREBASE_APP_ID=1:123456789:web:abcdef

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Google Maps
GOOGLE_MAPS_API_KEY=your-google-maps-api-key

# Next.js
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret-key

# Server
PORT=5000
NODE_ENV=development
\`\`\`

### 4. Setup MongoDB Atlas

1. Create a MongoDB Atlas account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Add your IP address to the whitelist
4. Create a database user
5. Get your connection string and add it to \`.env\`

### 5. Setup OpenAI

1. Create an account at https://platform.openai.com/
2. Generate an API key
3. Add it to your \`.env\` file

### 6. Setup Firebase

1. Go to https://console.firebase.google.com/
2. Create a new project
3. Enable Authentication and Storage
4. Enable Google Sign-In in Authentication
5. Get your config and add to \`.env\`

### 7. Setup Cloudinary

1. Create account at https://cloudinary.com/
2. Get your cloud name, API key, and secret
3. Add to \`.env\`

### 8. Setup Google Cloud

1. Go to https://console.cloud.google.com/
2. Create a project
3. Enable Google Maps JavaScript API
4. Enable Google OAuth
5. Create credentials (OAuth 2.0 Client ID)
6. Add authorized redirect URIs
7. Add credentials to \`.env\`

## 🚀 Running the Application

### Development Mode

Run both frontend and backend in development mode:

\`\`\`bash
# Terminal 1 - Frontend
npm run dev

# Terminal 2 - Backend
npm run server:dev
\`\`\`

The application will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

### Production Build

\`\`\`bash
# Build frontend
npm run build

# Start production server
npm start

# Start backend
npm run server
\`\`\`

## 📁 Project Structure

\`\`\`
CiviOne/
├── app/                      # Next.js app directory
│   ├── page.tsx             # Homepage
│   ├── layout.tsx           # Root layout
│   ├── globals.css          # Global styles
│   ├── ai-assistant/        # AI chat page
│   ├── services/            # Government services
│   ├── report-issue/        # Report complaints
│   ├── complaints/          # Track complaints
│   ├── dashboard/           # User dashboard
│   ├── login/               # Login page
│   ├── signup/              # Signup page
│   └── api/                 # API routes (optional)
├── components/              # React components
│   ├── ui/                  # shadcn/ui components
│   ├── navbar.tsx           # Navigation bar
│   ├── auth-provider.tsx    # Auth context
│   └── theme-provider.tsx   # Theme context
├── lib/                     # Utility functions
│   └── utils.ts             # Helper functions
├── hooks/                   # Custom React hooks
│   └── use-toast.ts         # Toast notifications
├── server/                  # Backend server
│   ├── index.js             # Express server
│   ├── config/              # Configuration
│   ├── models/              # Mongoose models
│   ├── routes/              # API routes
│   ├── controllers/         # Route controllers
│   ├── middleware/          # Express middleware
│   └── utils/               # Backend utilities
├── public/                  # Static files
├── .env.example             # Environment template
├── package.json             # Dependencies
├── tailwind.config.ts       # Tailwind config
├── tsconfig.json            # TypeScript config
└── next.config.ts           # Next.js config
\`\`\`

## 🔒 Security Features

- JWT-based authentication
- HTTP-only cookies
- Password hashing with bcrypt
- Rate limiting
- Input validation
- XSS protection
- CSRF protection
- MongoDB injection prevention
- Helmet.js security headers

## 🌍 Supported Languages

- English
- Hindi (हिंदी)
- Tamil (தமிழ்)
- Telugu (తెలుగు)
- Kannada (ಕನ್ನಡ)
- Malayalam (മലയാളം)
- Marathi (मराठी)
- Bengali (বাংলা)
- Punjabi (ਪੰਜਾਬੀ)
- Gujarati (ગુજરાતી)
- Odia (ଓଡ଼ିଆ)

## 📱 Responsive Design

- Mobile-first approach
- Tablet optimized
- Desktop optimized
- Touch-friendly
- Smooth animations
- Fast performance

## 🚀 Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables
4. Deploy

\`\`\`bash
vercel --prod
\`\`\`

### Backend (Render/Railway)

1. Create new web service
2. Connect repository
3. Add environment variables
4. Deploy

### Database (MongoDB Atlas)

Already hosted in the cloud - just use your connection string.

## 🧪 API Endpoints

### Authentication
- \`POST /api/auth/signup\` - Register new user
- \`POST /api/auth/login\` - Login user
- \`POST /api/auth/google\` - Google OAuth login
- \`GET /api/auth/me\` - Get current user
- \`POST /api/auth/logout\` - Logout user

### AI Assistant
- \`POST /api/ai/chat\` - Send message to AI
- \`GET /api/ai/history\` - Get chat history
- \`DELETE /api/ai/history/:id\` - Delete conversation

### Government Services
- \`GET /api/services\` - Get all services
- \`GET /api/services/:id\` - Get service by ID
- \`GET /api/services/recommend\` - Get recommendations
- \`POST /api/services/bookmark\` - Bookmark service

### Complaints
- \`POST /api/complaints\` - Create complaint
- \`GET /api/complaints\` - Get user complaints
- \`GET /api/complaints/:id\` - Get complaint details
- \`PUT /api/complaints/:id\` - Update complaint
- \`DELETE /api/complaints/:id\` - Delete complaint

### Users
- \`GET /api/users/profile\` - Get user profile
- \`PUT /api/users/profile\` - Update profile
- \`PUT /api/users/password\` - Change password
- \`DELETE /api/users/account\` - Delete account

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📄 License

This project is licensed under the MIT License.

## 👏 Acknowledgments

- OpenAI for GPT API
- Vercel for Next.js
- shadcn for UI components
- Radix UI for accessible primitives
- Government of India for inspiration

## 📞 Support

For support, email support@civione.com or join our Discord server.

## 🗺️ Roadmap

- [ ] Mobile apps (iOS & Android)
- [ ] Voice assistant integration
- [ ] Offline mode
- [ ] More government services
- [ ] Advanced analytics
- [ ] Payment integration
- [ ] Document verification
- [ ] Biometric authentication

---

Built with ❤️ for better civic engagement
