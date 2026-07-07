# 🚀 CiviOne Deployment Guide

Complete guide to deploy CiviOne to production.

## 📋 Pre-Deployment Checklist

### Code Preparation
- [ ] All features tested locally
- [ ] Environment variables configured
- [ ] Database seeded with services
- [ ] No console.log statements in production code
- [ ] Error handling implemented
- [ ] Loading states added
- [ ] API rate limiting configured

### Security
- [ ] All secrets in .env (not hardcoded)
- [ ] CORS configured for production domain
- [ ] Helmet.js security headers enabled
- [ ] JWT secrets are strong (32+ characters)
- [ ] MongoDB IP whitelist updated
- [ ] API keys have restrictions enabled

### Performance
- [ ] Images optimized
- [ ] Database indexed
- [ ] API responses cached where appropriate
- [ ] Bundle size optimized

---

## 🎯 Deployment Options

### Option 1: Vercel (Frontend) + Render (Backend)
**Best for:** Quick deployment, free tier available
**Difficulty:** Easy

### Option 2: Vercel (Frontend) + Railway (Backend)
**Best for:** Generous free tier, good DX
**Difficulty:** Easy

### Option 3: AWS/GCP/Azure
**Best for:** Enterprise, complete control
**Difficulty:** Advanced

---

## 📦 Part 1: Deploy Frontend to Vercel

### Step 1: Prepare Repository
```bash
# Initialize git if not already
git init
git add .
git commit -m "Initial commit"

# Push to GitHub
git remote add origin https://github.com/yourusername/civione.git
git push -u origin main
```

### Step 2: Deploy to Vercel

#### Via Vercel Dashboard (Recommended)
1. Go to [vercel.com](https://vercel.com)
2. Sign up/Login with GitHub
3. Click "New Project"
4. Import your GitHub repository
5. Configure:
   - **Framework Preset**: Next.js
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`

#### Via Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Step 3: Configure Environment Variables

In Vercel Dashboard → Project → Settings → Environment Variables, add:

```env
NEXT_PUBLIC_API_URL=https://your-backend-url.onrender.com
NEXTAUTH_URL=https://your-app.vercel.app
NEXTAUTH_SECRET=your-nextauth-secret

# Firebase Config
FIREBASE_API_KEY=your-firebase-api-key
FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_STORAGE_BUCKET=your-project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=123456789
FIREBASE_APP_ID=1:123:web:abc

# Google
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_MAPS_API_KEY=your-maps-api-key

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

### Step 4: Update Authorized URLs

**Firebase Console:**
- Add `https://your-app.vercel.app` to Authorized domains

**Google Cloud Console:**
- Add `https://your-app.vercel.app/api/auth/callback/google` to Authorized redirect URIs

### Step 5: Deploy
Click "Deploy" in Vercel or push to GitHub (auto-deploys)

---

## 🔧 Part 2: Deploy Backend to Render

### Step 1: Create Web Service

1. Go to [render.com](https://render.com)
2. Sign up/Login with GitHub
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Configure:
   - **Name**: civione-api
   - **Environment**: Node
   - **Region**: Choose closest to your users
   - **Branch**: main
   - **Root Directory**: `./`
   - **Build Command**: `npm install`
   - **Start Command**: `npm run server`

### Step 2: Add Environment Variables

Add all backend environment variables:

```env
# MongoDB
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/civione

# OpenAI
OPENAI_API_KEY=sk-proj-your-key

# JWT
JWT_SECRET=your-jwt-secret
JWT_EXPIRE=7d

# Google
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Firebase Admin
FIREBASE_API_KEY=your-firebase-api-key
FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_STORAGE_BUCKET=your-project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=123456789
FIREBASE_APP_ID=1:123:web:abc
FIREBASE_PRIVATE_KEY=your-admin-private-key
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@project.iam.gserviceaccount.com

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Server Config
PORT=5000
NODE_ENV=production

# Frontend URL (for CORS)
NEXTAUTH_URL=https://your-app.vercel.app
```

### Step 3: Deploy
Click "Create Web Service" - Render will build and deploy automatically

### Step 4: Update Frontend

Go back to Vercel and update:
```env
NEXT_PUBLIC_API_URL=https://your-backend-url.onrender.com
```

Redeploy frontend.

---

## 🚂 Alternative: Deploy Backend to Railway

### Step 1: Install Railway CLI
```bash
npm i -g @railway/cli
railway login
```

### Step 2: Initialize Project
```bash
cd CiviOne
railway init
```

### Step 3: Add Variables
```bash
railway variables set MONGODB_URI="mongodb+srv://..."
railway variables set OPENAI_API_KEY="sk-proj-..."
# ... add all other variables
```

### Step 4: Deploy
```bash
railway up
```

### Step 5: Get URL
```bash
railway domain
```

Use this URL as `NEXT_PUBLIC_API_URL` in Vercel.

---

## 🗄️ Part 3: MongoDB Atlas Production Setup

### Step 1: Upgrade Cluster (Optional)
- For production traffic, consider upgrading from M0 free tier
- M2 shared cluster: ~$9/month
- M10 dedicated: ~$57/month

### Step 2: Production Security

**Network Access:**
```
Instead of 0.0.0.0/0, add specific IPs:
- Render: Get from Render Dashboard → Settings
- Vercel: Not needed (backend calls MongoDB)
- Your office/home IP for admin access
```

**Database Users:**
```
- Create separate users for production
- Use strong passwords
- Grant minimum required privileges
```

### Step 3: Backups

Enable automatic backups:
- Atlas UI → Clusters → Backup
- Cloud provider snapshots (every 24h)
- Point-in-time recovery (for paid tiers)

### Step 4: Monitoring

Set up alerts for:
- High CPU usage (>80%)
- High connections (>80% of limit)
- Low storage space (<20% remaining)

---

## 🔒 Part 4: Security Hardening

### Rate Limiting
Already implemented in code. Verify settings:
```javascript
// server/index.js
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests"
});
```

### CORS Configuration
Update for production:
```javascript
// server/index.js
app.use(cors({
  origin: process.env.NEXTAUTH_URL,
  credentials: true,
}));
```

### Environment-Specific Configs
```javascript
if (process.env.NODE_ENV === 'production') {
  // Enable stricter security
  // Disable debug logs
  // Use production API endpoints
}
```

### SSL/HTTPS
- Vercel: Automatic SSL
- Render: Automatic SSL
- Custom domain: Add in respective dashboards

---

## 📊 Part 5: Monitoring & Analytics

### Application Monitoring

**Sentry (Errors)**
```bash
npm install @sentry/nextjs @sentry/node

# Add to next.config.js and server/index.js
```

**Vercel Analytics**
- Enabled by default in Vercel Dashboard

**LogRocket (User Sessions)**
```bash
npm install logrocket
```

### Database Monitoring
- MongoDB Atlas built-in monitoring
- Set up email alerts

### Uptime Monitoring
- [UptimeRobot](https://uptimerobot.com) - Free
- [Pingdom](https://www.pingdom.com)
- [StatusCake](https://www.statuscake.com)

---

## 🚀 Part 6: Custom Domain Setup

### For Frontend (Vercel)

1. **Buy Domain** (Namecheap, GoDaddy, etc.)
2. **Add to Vercel:**
   - Project → Settings → Domains
   - Add `civione.com` and `www.civione.com`
3. **Update DNS:**
   ```
   Type: A
   Name: @
   Value: 76.76.21.21
   
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```
4. **Update Environment Variables:**
   ```env
   NEXTAUTH_URL=https://civione.com
   ```

### For Backend (Render)

1. **In Render Dashboard:**
   - Service → Settings → Custom Domain
   - Add `api.civione.com`
2. **Update DNS:**
   ```
   Type: CNAME
   Name: api
   Value: your-app.onrender.com
   ```
3. **Update Frontend:**
   ```env
   NEXT_PUBLIC_API_URL=https://api.civione.com
   ```

---

## ✅ Part 7: Post-Deployment Testing

### Test Checklist

- [ ] Homepage loads correctly
- [ ] User can sign up
- [ ] User can log in
- [ ] Google OAuth works
- [ ] AI Assistant responds
- [ ] Services page displays data
- [ ] User can file complaint
- [ ] Image upload works
- [ ] Notifications work
- [ ] Email notifications (if configured)
- [ ] Dashboard displays correctly
- [ ] Dark mode works
- [ ] Mobile responsive
- [ ] All API endpoints responding

### Load Testing
```bash
# Install Apache Bench
# Test homepage
ab -n 100 -c 10 https://your-app.vercel.app/

# Test API
ab -n 100 -c 10 https://your-backend.onrender.com/health
```

### Performance Testing
- Google PageSpeed Insights
- GTmetrix
- WebPageTest

---

## 📈 Part 8: Scaling Considerations

### Database Scaling
- **Current**: MongoDB Atlas M0 (Free)
- **Next**: M2 ($9/month) - 2GB storage
- **Production**: M10+ - Auto-scaling, backups

### API Scaling
- **Render**: Auto-scales on paid plans
- **Railway**: Vertical scaling
- **Alternative**: AWS ECS, Google Cloud Run

### CDN
- Vercel has built-in CDN
- For static assets: Cloudinary CDN

### Caching
```javascript
// Add Redis for caching
// - User sessions
// - API responses
// - Service data
```

---

## 💰 Cost Estimation

### Minimal Setup (Free Tier)
- MongoDB Atlas M0: Free
- Vercel Hobby: Free
- Render Free: Free (with limitations)
- **Total: $0/month**

### Small Production
- MongoDB Atlas M2: $9/month
- Vercel Pro: $20/month (optional)
- Render Starter: $7/month
- OpenAI API: ~$5/month (1M tokens)
- **Total: ~$21-41/month**

### Medium Production
- MongoDB Atlas M10: $57/month
- Vercel Pro: $20/month
- Render Standard: $25/month
- Cloudinary Plus: $0 (free tier sufficient)
- OpenAI API: ~$20/month
- **Total: ~$122/month**

---

## 🆘 Troubleshooting Deployment

### Build Fails on Vercel
```
Check:
- package.json scripts correct
- All dependencies installed
- TypeScript errors resolved
- Environment variables set
```

### Backend Not Responding
```
Check:
- Environment variables set on Render
- MongoDB connection string correct
- Port variable set to 5000
- CORS origin matches frontend URL
```

### API Calls Failing
```
Check:
- NEXT_PUBLIC_API_URL correct in Vercel
- Backend is running (check Render logs)
- CORS configured for your domain
- API routes returning JSON
```

### Database Connection Issues
```
Check:
- MongoDB Atlas IP whitelist
- Connection string includes database name
- Username/password correct
- Network access configured
```

---

## 🎓 Best Practices

1. **Environment Separation**
   - Use different databases for dev/prod
   - Separate API keys for staging/production

2. **Continuous Deployment**
   - Push to main branch → Auto-deploy
   - Use preview deployments for testing

3. **Monitoring**
   - Set up error tracking day 1
   - Monitor API response times
   - Watch database metrics

4. **Backups**
   - Enable MongoDB automatic backups
   - Export database weekly
   - Store backup credentials securely

5. **Security**
   - Regular dependency updates
   - API key rotation
   - Security headers enabled
   - Rate limiting active

---

## 📚 Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Render Documentation](https://render.com/docs)
- [MongoDB Atlas Guide](https://docs.atlas.mongodb.com)
- [Next.js Deployment](https://nextjs.org/docs/deployment)

---

## ✨ Success!

Your CiviOne application is now live in production!

**Share your deployment:**
- Frontend: https://your-app.vercel.app
- API: https://your-backend.onrender.com

Remember to:
- Monitor logs regularly
- Update dependencies monthly
- Review security settings
- Optimize based on usage patterns

---

**Need help?** Check the troubleshooting section or review service-specific documentation.
