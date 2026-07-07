# CiviOne - Quick Start Guide

## ⚡ Get Started in 5 Minutes

### Step 1: Install Dependencies (1 min)
```bash
cd CiviOne
npm install
```

### Step 2: Configure Environment (2 min)
```bash
# Copy the example environment file
cp .env.example .env

# Edit .env and add your credentials:
# - MONGODB_URI (required)
# - OPENAI_API_KEY (required)
# - JWT_SECRET (required)
# - Other services (optional for testing)
```

**Minimum Required Variables:**
```env
MONGODB_URI=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_api_key
JWT_SECRET=your_jwt_secret_key_here
NEXTAUTH_SECRET=your_nextauth_secret
```

**Generate Secrets:**
```bash
# Run this command twice to generate two secrets:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Step 3: Run the Application (2 min)

**Option A: Two Terminals**
```bash
# Terminal 1 - Frontend
npm run dev

# Terminal 2 - Backend
npm run server:dev
```

**Option B: One Terminal (Install concurrently first)**
```bash
npm install -D concurrently

# Add to package.json scripts:
"dev:all": "concurrently \"npm run dev\" \"npm run server:dev\""

# Then run:
npm run dev:all
```

### Step 4: Open in Browser
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## 🎯 Quick Setup for Testing

### MongoDB Atlas (Free Tier)
1. Go to mongodb.com/cloud/atlas
2. Sign up / Log in
3. Create a free M0 cluster
4. Create a database user
5. Get connection string
6. Add to .env as MONGODB_URI

### OpenAI API Key
1. Go to platform.openai.com
2. Sign up / Log in
3. Go to API keys
4. Create new secret key
5. Add to .env as OPENAI_API_KEY

## ✅ Test the Application

1. **Homepage** - Visit http://localhost:3000
2. **Sign Up** - Create an account
3. **AI Assistant** - Go to /ai-assistant and chat
4. **Services** - Browse government services
5. **Dashboard** - View your dashboard

## 🔧 Troubleshooting

**Port Already in Use:**
```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
PORT=3001 npm run dev
```

**MongoDB Connection Error:**
- Check connection string format
- Ensure IP whitelist includes your IP (0.0.0.0/0 for testing)
- Verify username/password

**OpenAI Error:**
- Verify API key is correct
- Check you have credits available

## 📚 Next Steps

1. Read SETUP_GUIDE.md for detailed setup
2. Read PROJECT_SUMMARY.md for complete overview
3. Add government services to database
4. Configure Firebase for Google Auth
5. Set up Cloudinary for images
6. Deploy to production

## 🚀 Ready to Deploy?

See SETUP_GUIDE.md deployment section for:
- Vercel (Frontend)
- Render/Railway (Backend)
- Environment variables for production

---

That's it! You're now running CiviOne locally. 🎉
