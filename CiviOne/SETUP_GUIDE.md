# CiviOne - Complete Setup Guide

## 🎯 Project Overview

CiviOne is a full-stack, production-ready GenAI-powered civic assistant application built with:
- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS, Framer Motion, shadcn/ui
- **Backend**: Node.js, Express, MongoDB Atlas, Socket.io
- **AI**: OpenAI GPT
- **Auth**: Firebase/NextAuth with Google OAuth
- **Storage**: Cloudinary
- **Maps**: Google Maps API

## 📋 Prerequisites

Before you begin, ensure you have:
- ✅ Node.js 18+ installed
- ✅ npm or yarn package manager
- ✅ Git installed
- ✅ MongoDB Atlas account
- ✅ OpenAI API key
- ✅ Firebase project
- ✅ Cloudinary account
- ✅ Google Cloud project

## 🚀 Step-by-Step Setup

### 1. Install Dependencies

```bash
cd CiviOne
npm install
```

This will install all frontend and backend dependencies including:
- Next.js, React, TypeScript
- Express, Mongoose
- OpenAI SDK
- Socket.io
- All UI components and utilities

### 2. MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Click "Connect" → "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your database user password
6. Add the connection string to `.env`

```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/civione?retryWrites=true&w=majority
```

### 3. OpenAI Setup

1. Visit [OpenAI Platform](https://platform.openai.com/)
2. Create an account or sign in
3. Go to API Keys section
4. Create a new secret key
5. Copy and add to `.env`:

```env
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### 4. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication → Sign-in methods → Google
4. Enable Storage
5. Get your config from Project Settings
6. Add to `.env`:

```env
FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXX
FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_STORAGE_BUCKET=your-project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=123456789012
FIREBASE_APP_ID=1:123456789012:web:xxxxxxxxxxxxx
```

### 5. Google Cloud Setup (OAuth & Maps)

#### OAuth Setup:
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Go to Credentials → Create OAuth 2.0 Client ID
5. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google` (dev)
   - `https://yourdomain.com/api/auth/callback/google` (prod)
6. Copy Client ID and Secret to `.env`

#### Maps API Setup:
1. In same Google Cloud project
2. Enable "Maps JavaScript API"
3. Create API key
4. Add to `.env`

```env
GOOGLE_CLIENT_ID=xxxxx-xxxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xxxxxxxxxxxxx
GOOGLE_MAPS_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXX
```

### 6. Cloudinary Setup

1. Create account at [Cloudinary](https://cloudinary.com/)
2. Go to Dashboard
3. Copy Cloud Name, API Key, and API Secret
4. Add to `.env`:

```env
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=123456789012345
CLOUDINARY_API_SECRET=xxxxxxxxxxxxxxxxx
```

### 7. Environment Variables

Create `.env` file in the root directory with all required variables:

```bash
cp .env.example .env
```

Then fill in all the values from steps 2-6.

### 8. Generate Secrets

Generate secure secrets for JWT and NextAuth:

```bash
# For JWT_SECRET and NEXTAUTH_SECRET, use:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Add to `.env`:
```env
JWT_SECRET=your-generated-secret-here
NEXTAUTH_SECRET=your-generated-secret-here
```

## 🏃 Running the Application

### Development Mode

#### Option 1: Run Both Servers Separately

**Terminal 1 - Frontend:**
```bash
npm run dev
```
Frontend will start on http://localhost:3000

**Terminal 2 - Backend:**
```bash
npm run server:dev
```
Backend will start on http://localhost:5000

#### Option 2: Using Concurrently (Recommended)

Add to `package.json` scripts:
```json
"dev:all": "concurrently \"npm run dev\" \"npm run server:dev\""
```

Install concurrently:
```bash
npm install -D concurrently
```

Then run:
```bash
npm run dev:all
```

### Production Build

```bash
# Build frontend
npm run build

# Start production server
npm start

# Start backend
npm run server
```

## 🗄️ Database Seeding (Optional)

To populate your database with sample government services:

1. Create `server/seeds/services.js`:
```javascript
// Add sample government services
```

2. Run seeder:
```bash
node server/seeds/services.js
```

## 🧪 Testing the Application

1. **Visit Homepage**: http://localhost:3000
2. **Sign Up**: Create a new account
3. **AI Assistant**: Test the chatbot at /ai-assistant
4. **Browse Services**: Check government services at /services
5. **Report Issue**: File a test complaint at /report-issue
6. **Dashboard**: View your dashboard at /dashboard

## 🔧 Troubleshooting

### Common Issues:

**MongoDB Connection Error:**
```
Error: querySrv ENOTFOUND
```
- Check your MongoDB connection string
- Ensure IP address is whitelisted in MongoDB Atlas
- Verify database user credentials

**OpenAI API Error:**
```
Error: 401 Unauthorized
```
- Verify your OpenAI API key is correct
- Check if you have credits available
- Ensure API key has proper permissions

**Port Already in Use:**
```
Error: Port 3000 is already in use
```
- Kill the process using the port:
  ```bash
  # Windows
  netstat -ano | findstr :3000
  taskkill /PID <PID> /F
  
  # Mac/Linux
  lsof -ti:3000 | xargs kill -9
  ```
- Or use a different port in `.env`

**Firebase Auth Error:**
- Verify all Firebase config values
- Check Firebase Console for enabled auth methods
- Ensure authorized domains are added

## 📦 Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

```bash
# Using Vercel CLI
npm i -g vercel
vercel --prod
```

### Backend (Render/Railway)

**Render:**
1. Create new Web Service
2. Connect GitHub repo
3. Build Command: `npm install`
4. Start Command: `npm run server`
5. Add environment variables
6. Deploy

**Railway:**
1. New Project → Deploy from GitHub
2. Add environment variables
3. Railway will auto-deploy

### Environment Variables for Production

Add all these variables in your deployment platform:
- All MongoDB, OpenAI, Firebase, Cloudinary, Google credentials
- Update `NEXT_PUBLIC_API_URL` to your backend URL
- Update `NEXTAUTH_URL` to your frontend URL
- Set `NODE_ENV=production`

## 🔐 Security Checklist

Before deploying to production:

- [ ] Change all default secrets
- [ ] Enable rate limiting
- [ ] Set up CORS properly
- [ ] Use HTTPS only
- [ ] Enable Helmet.js
- [ ] Sanitize user inputs
- [ ] Set up MongoDB IP whitelist
- [ ] Enable Firebase App Check
- [ ] Set up proper authentication
- [ ] Add CSP headers
- [ ] Enable API key restrictions
- [ ] Set up monitoring and logging

## 📊 Features Implemented

✅ **Authentication**
- Email/Password signup and login
- Google OAuth integration
- JWT-based sessions
- Protected routes

✅ **AI Assistant**
- OpenAI GPT integration
- Context-aware conversations
- Chat history
- Multilingual support

✅ **Government Services**
- Service browsing and search
- Category filtering
- Personalized recommendations
- Service bookmarking

✅ **Complaint System**
- File complaints with images
- Track complaint status
- Real-time updates
- Status timeline

✅ **User Dashboard**
- Statistics overview
- Recent activities
- Quick actions
- Personalized content

✅ **Notifications**
- Real-time notifications via Socket.io
- Email notifications
- Push notifications ready

✅ **UI/UX**
- Responsive design
- Dark/Light mode
- Smooth animations
- Modern glassmorphism design
- Accessible components

## 🎨 Customization

### Changing Colors

Edit `tailwind.config.ts` to customize the color scheme:
```typescript
theme: {
  extend: {
    colors: {
      primary: {...},
      // Add your colors
    }
  }
}
```

### Adding New Pages

1. Create file in `app/your-page/page.tsx`
2. Add route to navbar in `components/navbar.tsx`
3. Create API endpoints if needed in `server/routes/`

### Adding Government Services

Use the Admin Panel or directly add to MongoDB:
```javascript
{
  title: "Passport Application",
  description: "Apply for new passport",
  category: "documents",
  eligibility: "Indian citizens",
  // ... more fields
}
```

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com/)
- [OpenAI API Reference](https://platform.openai.com/docs)
- [Firebase Docs](https://firebase.google.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)

## 🤝 Support

If you encounter issues:
1. Check the troubleshooting section
2. Review the error logs
3. Check environment variables
4. Verify all API keys are valid
5. Ensure all services are running

## 📝 Next Steps

After setup, you can:
1. Add more government services to database
2. Customize the UI theme
3. Add more AI capabilities
4. Implement document OCR
5. Add voice commands
6. Create mobile apps
7. Add payment integration
8. Implement advanced analytics

---

🎉 **Congratulations!** Your CiviOne application is now set up and ready to help citizens access government services efficiently.
