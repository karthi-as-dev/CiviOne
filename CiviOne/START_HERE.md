# 🚀 START HERE - CiviOne Quick Setup

Welcome to CiviOne! Follow these steps to get started quickly.

## 📋 Prerequisites Check

Before starting, make sure you have:
- ✅ Node.js 18+ installed (`node --version`)
- ✅ npm installed (`npm --version`)
- ✅ A code editor (VS Code recommended)
- ✅ Git installed (optional)

## ⚡ Quick Start (3 Steps)

### Step 1: Install Dependencies (2 minutes)
```bash
cd CiviOne
npm install
```

### Step 2: Set Up Environment (3 minutes)
```bash
# Copy the example file
copy .env.example .env

# Edit .env and add:
# 1. MongoDB URI (get free from mongodb.com/cloud/atlas)
# 2. OpenAI API Key (get from platform.openai.com)
# 3. Generate JWT secrets (see below)
```

**Generate Secrets:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
Run this twice and add the outputs as `JWT_SECRET` and `NEXTAUTH_SECRET` in .env

**Minimum Required .env:**
```env
MONGODB_URI=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_api_key
JWT_SECRET=generated_secret_1
NEXTAUTH_SECRET=generated_secret_2
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXTAUTH_URL=http://localhost:3000
PORT=5000
NODE_ENV=development
```

### Step 3: Run the Application (1 minute)
```bash
# Terminal 1 - Frontend
npm run dev

# Terminal 2 - Backend  
npm run server:dev
```

## 🎯 Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/health
- **AI Assistant**: http://localhost:3000/ai-assistant

## ✅ First Steps

1. **Visit Homepage**: http://localhost:3000
2. **Sign Up**: Create a new account
3. **Try AI Chat**: Go to AI Assistant page
4. **Browse Services**: Check government services (will be empty - see seeding below)
5. **Report Issue**: File a test complaint

## 🌱 Seed Sample Data (Optional)

To add sample government services:
```bash
node server/seeds/sampleServices.js
```

This adds 8 sample services including:
- Passport Application
- Aadhaar Enrollment
- Driving License
- PAN Card
- Ration Card
- Birth Certificate
- PM Awas Yojana
- Ayushman Bharat

## 📚 Next Steps

### For Quick Testing
- Use the app with just MongoDB + OpenAI
- Everything works except image uploads and OAuth

### For Full Features
Read `INSTALLATION.md` to set up:
- Firebase (Google OAuth)
- Cloudinary (Image uploads)
- Google Cloud (Maps API)

### For Production
Read `SETUP_GUIDE.md` for:
- Deployment instructions
- Security checklist
- Performance optimization

## 🆘 Troubleshooting

**MongoDB Connection Error?**
- Check connection string format
- Whitelist IP address (0.0.0.0/0 for testing)
- Wait 5 minutes after creating cluster

**OpenAI Error?**
- Verify API key is correct
- Check you have credits at platform.openai.com/usage

**Port Already in Use?**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

**Can't Install Dependencies?**
```bash
# Clear cache and try again
npm cache clean --force
npm install
```

## 📖 Documentation Files

1. **START_HERE.md** (this file) - Quick setup
2. **QUICK_START.md** - 5-minute guide
3. **INSTALLATION.md** - Detailed setup
4. **SETUP_GUIDE.md** - Complete guide
5. **PROJECT_SUMMARY.md** - Full overview
6. **README.md** - Main documentation

## 💡 Tips

- Start with minimum .env variables
- Add more services as needed
- Use dark mode toggle (top right)
- Check browser console for errors
- Backend logs show in terminal

## 🎉 You're Ready!

The application should now be running at http://localhost:3000

Create an account and start exploring!

---

**Need Help?** Check the other documentation files or review the troubleshooting section above.

**Ready for More?** Read INSTALLATION.md for complete setup including Firebase, Cloudinary, and Google Cloud.
