# CiviOne - Complete Installation Guide

## 📋 System Requirements

- Node.js 18.x or higher
- npm 9.x or higher
- Git (for version control)
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection

## 🎯 What You'll Need

### Required Services (Free Tiers Available)
1. **MongoDB Atlas** - Database (Free M0 cluster)
2. **OpenAI API** - AI responses ($5 free credit for new users)
3. **Firebase** - Authentication (Free Spark plan)
4. **Cloudinary** - Image storage (Free tier: 25GB)
5. **Google Cloud** - OAuth & Maps (Free tier available)

## 📥 Installation Steps

### 1. Clone or Extract the Project

If you have a zip file:
```bash
# Extract the zip file to your desired location
# Navigate to the directory
cd CiviOne
```

If using Git:
```bash
git clone <repository-url>
cd CiviOne
```

### 2. Install Dependencies

```bash
# This will install all frontend and backend dependencies
npm install

# Expected time: 2-5 minutes depending on internet speed
```

**Installed Packages Include:**
- Frontend: Next.js, React, TypeScript, Tailwind, Framer Motion, shadcn/ui
- Backend: Express, Mongoose, Socket.io, bcrypt, JWT
- AI: OpenAI SDK
- Utilities: axios, date-fns, zod, react-hook-form

### 3. Environment Configuration

```bash
# Copy the example environment file
cp .env.example .env

# Open .env in your text editor
# notepad .env  (Windows)
# nano .env     (Mac/Linux)
```

### 4. Set Up MongoDB Atlas

#### Create Account & Cluster
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for a free account
3. Create a new project (name it "CiviOne")
4. Click "Build a Database"
5. Choose "M0 Free" tier
6. Select a cloud provider and region (closest to you)
7. Click "Create Cluster"

#### Configure Access
1. **Database Access:**
   - Go to "Database Access" in left menu
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Username: `civione_admin`
   - Generate a secure password and save it
   - Database User Privileges: "Atlas admin"
   - Click "Add User"

2. **Network Access:**
   - Go to "Network Access" in left menu
   - Click "Add IP Address"
   - Choose "Allow Access from Anywhere" (0.0.0.0/0)
   - Click "Confirm"

#### Get Connection String
1. Go back to "Database" in left menu
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Driver: Node.js, Version: 4.1 or later
5. Copy the connection string
6. Replace `<password>` with your database user password
7. Replace `<dbname>` with `civione`

**Final format:**
```
mongodb+srv://civione_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/civione?retryWrites=true&w=majority
```

Add to `.env`:
```env
MONGODB_URI=mongodb+srv://civione_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/civione?retryWrites=true&w=majority
```

### 5. Set Up OpenAI

1. Go to https://platform.openai.com/
2. Sign up or log in
3. Go to "API keys" (left menu)
4. Click "Create new secret key"
5. Name it "CiviOne"
6. Copy the key (you won't see it again!)

Add to `.env`:
```env
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

**Note:** New accounts get $5 free credit. Check your usage at https://platform.openai.com/usage

### 6. Set Up Firebase (Authentication)

#### Create Firebase Project
1. Go to https://console.firebase.google.com/
2. Click "Add project"
3. Project name: "CiviOne"
4. Disable Google Analytics (optional)
5. Click "Create project"

#### Enable Authentication
1. In your Firebase project, click "Authentication"
2. Click "Get started"
3. Enable "Email/Password" sign-in method
4. Enable "Google" sign-in method
5. Save

#### Get Firebase Config
1. Click the gear icon ⚙️ → "Project settings"
2. Scroll to "Your apps"
3. Click the web icon "</>"
4. Register app: "CiviOne Web"
5. Copy the config values

Add to `.env`:
```env
FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXX
FIREBASE_AUTH_DOMAIN=civione-xxxxx.firebaseapp.com
FIREBASE_PROJECT_ID=civione-xxxxx
FIREBASE_STORAGE_BUCKET=civione-xxxxx.appspot.com
FIREBASE_MESSAGING_SENDER_ID=123456789012
FIREBASE_APP_ID=1:123456789012:web:xxxxxxxxxxxx
```

### 7. Set Up Google Cloud (OAuth & Maps)

#### Create Google Cloud Project
1. Go to https://console.cloud.google.com/
2. Click "Select a project" → "New Project"
3. Project name: "CiviOne"
4. Click "Create"

#### Enable APIs
1. Go to "APIs & Services" → "Library"
2. Search and enable:
   - Google Maps JavaScript API
   - Google+ API

#### Create OAuth Credentials
1. Go to "APIs & Services" → "Credentials"
2. Click "Create Credentials" → "OAuth client ID"
3. Configure consent screen if prompted:
   - User Type: External
   - App name: CiviOne
   - Support email: your email
   - Save
4. Application type: Web application
5. Name: CiviOne Web Client
6. Authorized redirect URIs:
   - http://localhost:3000/api/auth/callback/google
   - https://yourdomain.com/api/auth/callback/google (for production)
7. Click "Create"
8. Copy Client ID and Client Secret

#### Create Maps API Key
1. Go to "APIs & Services" → "Credentials"
2. Click "Create Credentials" → "API key"
3. Copy the API key
4. Click "Restrict key" (recommended):
   - API restrictions: Restrict key
   - Select "Maps JavaScript API"
   - Save

Add to `.env`:
```env
GOOGLE_CLIENT_ID=123456789012-xxxxxxxxxxxxxxxxxxxxxxxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xxxxxxxxxxxxxxxxxxxxxxxx
GOOGLE_MAPS_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXX
```

### 8. Set Up Cloudinary (Image Storage)

1. Go to https://cloudinary.com/
2. Sign up for free account
3. Verify your email
4. Go to Dashboard
5. Copy:
   - Cloud Name
   - API Key
   - API Secret

Add to `.env`:
```env
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=123456789012345
CLOUDINARY_API_SECRET=xxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### 9. Generate Security Secrets

```bash
# Run this command to generate a secure secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Run it twice to get two different secrets
```

Add to `.env`:
```env
JWT_SECRET=your_first_generated_secret_here
NEXTAUTH_SECRET=your_second_generated_secret_here
```

### 10. Complete Environment Variables

Your `.env` should now have:
```env
# MongoDB
MONGODB_URI=mongodb+srv://...

# OpenAI
OPENAI_API_KEY=sk-proj-...

# JWT
JWT_SECRET=...
JWT_EXPIRE=7d

# Google OAuth
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...

# Firebase
FIREBASE_API_KEY=...
FIREBASE_AUTH_DOMAIN=...
FIREBASE_PROJECT_ID=...
FIREBASE_STORAGE_BUCKET=...
FIREBASE_MESSAGING_SENDER_ID=...
FIREBASE_APP_ID=...

# Cloudinary
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...

# Google Maps
GOOGLE_MAPS_API_KEY=...

# Next.js
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=...

# Server
PORT=5000
NODE_ENV=development
```

## 🚀 Running the Application

### Option 1: Two Separate Terminals

**Terminal 1 - Frontend:**
```bash
npm run dev
```
Output: Server running on http://localhost:3000

**Terminal 2 - Backend:**
```bash
npm run server:dev
```
Output: Server running on port 5000

### Option 2: Single Terminal (Recommended)

First, install concurrently:
```bash
npm install -D concurrently
```

Add to `package.json` scripts section:
```json
"dev:all": "concurrently \"npm run dev\" \"npm run server:dev\" --names \"NEXT,API\" --prefix-colors \"blue,green\""
```

Then run:
```bash
npm run dev:all
```

### Verify Installation

1. Open browser to http://localhost:3000
2. You should see the CiviOne homepage
3. Backend API: http://localhost:5000/health
4. Should show: `{"status":"OK","message":"Server is running"}`

## ✅ Post-Installation Checklist

- [ ] Can access homepage at localhost:3000
- [ ] Can create a new account (signup)
- [ ] Can log in with created account
- [ ] AI Assistant responds to messages
- [ ] Services page loads (may be empty - needs seeding)
- [ ] Can file a complaint
- [ ] Dashboard shows user info
- [ ] Dark mode toggle works
- [ ] Responsive on mobile (use browser dev tools)

## 🐛 Troubleshooting

### MongoDB Connection Failed
```
Error: querySrv ENOTFOUND
```
**Solution:**
- Check your connection string format
- Verify password doesn't contain special characters (use URL encoding)
- Ensure IP whitelist includes 0.0.0.0/0
- Wait 5 minutes after creating cluster

### OpenAI API Error
```
Error: 401 Unauthorized
```
**Solution:**
- Verify API key is correct
- Check you have credits: https://platform.openai.com/usage
- Ensure no extra spaces in .env

### Port Already in Use
```
Error: Port 3000 is already in use
```
**Solution (Windows):**
```bash
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Solution (Mac/Linux):**
```bash
lsof -ti:3000 | xargs kill -9
```

### Firebase Auth Not Working
**Solution:**
- Verify all Firebase config values
- Check Firebase console for errors
- Ensure email/password auth is enabled
- Add localhost to authorized domains

### Module Not Found
**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

## 📊 Seeding Database (Optional)

To add sample government services:

1. Create `server/seeds/sampleServices.js`:
```javascript
const mongoose = require('mongoose');
const Service = require('../models/Service');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI);

const services = [
  {
    title: "Passport Application",
    description: "Apply for a new Indian passport",
    category: "documents",
    eligibility: "Indian citizens of all ages",
    requiredDocuments: ["Birth Certificate", "Address Proof", "ID Proof"],
    // ... more fields
  },
  // Add more services
];

Service.insertMany(services)
  .then(() => {
    console.log('Services added!');
    process.exit();
  });
```

2. Run:
```bash
node server/seeds/sampleServices.js
```

## 🎉 Success!

If you've followed all steps:
- ✅ Application is installed
- ✅ All services are configured
- ✅ Frontend and backend are running
- ✅ You can create an account
- ✅ You can use the AI assistant

## 📚 Next Steps

1. **Read Documentation:**
   - README.md - Project overview
   - SETUP_GUIDE.md - Detailed features
   - PROJECT_SUMMARY.md - Complete summary

2. **Explore Features:**
   - Sign up and create an account
   - Chat with the AI assistant
   - Browse government services
   - File a test complaint
   - Check your dashboard

3. **Customize:**
   - Add government services to database
   - Modify colors in tailwind.config.ts
   - Add your organization logo
   - Customize content

4. **Deploy:**
   - See SETUP_GUIDE.md for deployment instructions
   - Deploy frontend to Vercel
   - Deploy backend to Render/Railway
   - Update environment variables

## 💡 Tips

- Keep your `.env` file secure and never commit it
- Use environment-specific .env files (.env.local, .env.production)
- Monitor API usage for OpenAI and other services
- Set up error logging for production
- Use a proper database backup strategy
- Implement rate limiting for production

## 🆘 Getting Help

If you encounter issues not covered here:
1. Check the error message carefully
2. Search the error in Google/Stack Overflow
3. Check service status pages (MongoDB, Firebase, etc.)
4. Review environment variables
5. Check console logs in browser and terminal

---

**Installation Time: ~30-45 minutes**
**Difficulty: Intermediate**

Good luck! 🚀
