# ✅ CiviOne Setup Checklist

Use this checklist to ensure everything is set up correctly.

## 📋 Pre-Installation

- [ ] Node.js 18+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] Code editor installed (VS Code recommended)
- [ ] Git installed (optional)
- [ ] Terminal/Command prompt open

## 📦 Installation

- [ ] Navigated to CiviOne directory
- [ ] Ran `npm install`
- [ ] All dependencies installed successfully
- [ ] No error messages during installation

## ⚙️ Environment Setup

### Required Services
- [ ] MongoDB Atlas account created
- [ ] MongoDB cluster created (M0 free tier)
- [ ] MongoDB connection string obtained
- [ ] OpenAI account created
- [ ] OpenAI API key generated

### Environment File
- [ ] Copied `.env.example` to `.env`
- [ ] Added MongoDB URI
- [ ] Added OpenAI API key
- [ ] Generated JWT secret (using crypto.randomBytes)
- [ ] Generated NEXTAUTH secret
- [ ] Set NEXT_PUBLIC_API_URL=http://localhost:5000
- [ ] Set NEXTAUTH_URL=http://localhost:3000
- [ ] Set PORT=5000
- [ ] Set NODE_ENV=development

## 🚀 Running the Application

### Frontend
- [ ] Opened first terminal
- [ ] Ran `npm run dev`
- [ ] Server started on port 3000
- [ ] No error messages
- [ ] Can access http://localhost:3000

### Backend
- [ ] Opened second terminal  
- [ ] Ran `npm run server:dev`
- [ ] Server started on port 5000
- [ ] MongoDB connected successfully
- [ ] No error messages
- [ ] Can access http://localhost:5000/health

## 🧪 Testing Basic Features

### Homepage
- [ ] Homepage loads at http://localhost:3000
- [ ] Hero section displays correctly
- [ ] Statistics cards show
- [ ] Features grid displays
- [ ] Navigation bar works
- [ ] Dark mode toggle works
- [ ] No console errors

### Authentication
- [ ] Can access signup page
- [ ] Can create new account
- [ ] Receives success message
- [ ] Redirected to dashboard
- [ ] Can logout
- [ ] Can login with created account

### AI Assistant
- [ ] Can access /ai-assistant page
- [ ] Chat interface displays
- [ ] Can type message
- [ ] Receives AI response
- [ ] Suggested questions work
- [ ] Messages display correctly

### Services
- [ ] Can access /services page
- [ ] Page loads (may be empty)
- [ ] Search bar displays
- [ ] Category filter works
- [ ] No errors in console

### Complaints
- [ ] Can access /report-issue page
- [ ] Form displays correctly
- [ ] All fields visible
- [ ] Category dropdown works
- [ ] Can submit form (with valid data)

### Dashboard
- [ ] Can access /dashboard page
- [ ] Statistics cards display
- [ ] Quick actions show
- [ ] User name displays correctly
- [ ] Recent complaints section shows

### Profile
- [ ] Can access /profile page
- [ ] User info displays
- [ ] Can edit name
- [ ] Can change language
- [ ] Can toggle theme
- [ ] Changes save successfully

## 🌱 Optional: Seed Database

- [ ] Ran `node server/seeds/sampleServices.js`
- [ ] 8 services added successfully
- [ ] Services visible on /services page
- [ ] Can view service details
- [ ] Can search services

## 🔧 Optional: Additional Services

### Firebase (Google OAuth)
- [ ] Firebase project created
- [ ] Authentication enabled
- [ ] Google sign-in enabled
- [ ] Config added to .env
- [ ] OAuth working (if configured)

### Cloudinary (Image Upload)
- [ ] Cloudinary account created
- [ ] Credentials added to .env
- [ ] Image upload working (if configured)

### Google Cloud (Maps)
- [ ] Google Cloud project created
- [ ] Maps API enabled
- [ ] API key added to .env
- [ ] Location features working (if configured)

## 🐛 Troubleshooting Checks

If something doesn't work:

### MongoDB Issues
- [ ] Connection string format correct
- [ ] Password doesn't contain special characters
- [ ] IP whitelist includes 0.0.0.0/0
- [ ] Database user created
- [ ] Waited 5 minutes after cluster creation

### OpenAI Issues
- [ ] API key starts with 'sk-'
- [ ] No spaces in API key
- [ ] Have credits available
- [ ] API key has permissions

### Port Issues
- [ ] No other app using port 3000
- [ ] No other app using port 5000
- [ ] Killed conflicting processes
- [ ] Restarted terminals

### Build Issues
- [ ] node_modules folder exists
- [ ] package-lock.json exists
- [ ] All dependencies installed
- [ ] No TypeScript errors
- [ ] Ran `npm install` again

## 📊 Performance Checks

- [ ] Homepage loads in < 3 seconds
- [ ] AI response in < 5 seconds
- [ ] No memory leaks visible
- [ ] Console has no errors
- [ ] Network tab shows successful requests

## 🔒 Security Checks

- [ ] .env file not committed to git
- [ ] API keys not hardcoded
- [ ] JWT secrets are strong
- [ ] Password hashing works
- [ ] Protected routes require auth

## 📱 Responsive Design Checks

- [ ] Works on desktop (1920x1080)
- [ ] Works on laptop (1366x768)
- [ ] Works on tablet (768px width)
- [ ] Works on mobile (375px width)
- [ ] Navigation mobile menu works
- [ ] Forms are usable on mobile

## 🎨 UI/UX Checks

- [ ] All buttons clickable
- [ ] All links work
- [ ] Forms validate inputs
- [ ] Error messages display
- [ ] Success messages display
- [ ] Loading states show
- [ ] Hover effects work
- [ ] Animations smooth

## 📚 Documentation Checks

- [ ] README.md read
- [ ] START_HERE.md read  
- [ ] Environment variables understood
- [ ] API endpoints documented
- [ ] Deployment guide reviewed

## 🚀 Ready for Next Steps

- [ ] Local setup complete
- [ ] All features tested
- [ ] No blocking issues
- [ ] Ready to customize
- [ ] Ready to deploy (if needed)

## ✨ Success Criteria

You're successful when:

✅ Application runs without errors
✅ Can create account and login
✅ AI assistant responds to messages
✅ Can navigate all pages
✅ Dark mode works
✅ Forms submit successfully
✅ Dashboard displays data

## 📝 Notes Section

Write any issues or questions here:

```
Issue 1: 


Solution:


Issue 2:


Solution:

```

## 🎉 Final Verification

- [ ] All required checks completed
- [ ] All features working
- [ ] Documentation read
- [ ] Ready to build features
- [ ] Ready to deploy (if needed)

---

## 📊 Checklist Statistics

- Total Items: 150+
- Required Items: 50
- Optional Items: 100+
- Time to Complete: 30-60 minutes

---

## 🆘 Need Help?

If you checked everything and still have issues:

1. Check the troubleshooting section above
2. Review error messages carefully
3. Search error in documentation
4. Check INSTALLATION.md for details
5. Review QUICK_START.md for common fixes

---

## ✅ Congratulations!

When all required items are checked:

🎊 Your CiviOne application is fully set up!
🚀 You're ready to start building
💪 You have a production-ready app
📚 Continue learning and exploring

**Next Steps:**
1. Read PROJECT_SUMMARY.md for overview
2. Check DEPLOYMENT_GUIDE.md when ready
3. Start customizing and adding features
4. Deploy to production!

---

**Setup Date**: _______________
**Completed By**: _______________
**Time Taken**: _______________
**Status**: ✅ Complete / ⏳ In Progress

---

Keep this checklist for future reference!
