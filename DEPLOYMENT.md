# SmartAttend - Deployment Guide

Complete guide for deploying SmartAttend to production on Vercel or Firebase Hosting.

## Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] Firebase project created and configured
- [ ] Firestore database created
- [ ] Authentication enabled
- [ ] Security rules deployed
- [ ] Build successful (`npm run build`)
- [ ] No console errors or warnings
- [ ] Tested with demo data
- [ ] Tested with real Firebase credentials
- [ ] .env.local added to .gitignore
- [ ] All sensitive data removed from code

## Option 1: Deploy to Vercel (Recommended)

Vercel is the fastest and easiest option for Vite applications.

### Prerequisites
- Vercel account (free at vercel.com)
- Git repository (GitHub, GitLab, or Bitbucket)
- Firebase project with credentials

### Steps

1. **Prepare your repository**
   ```bash
   # Ensure .env.local is in .gitignore
   echo ".env.local" >> .gitignore
   
   # Commit and push to Git
   git add .
   git commit -m "Prepare for deployment"
   git push
   ```

2. **Connect to Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Select "Import Git Repository"
   - Choose your repository
   - Click "Import"

3. **Configure Environment Variables**
   - In Vercel dashboard, go to Settings → Environment Variables
   - Add all variables from `.env.example`:
     ```
     VITE_FIREBASE_API_KEY
     VITE_FIREBASE_AUTH_DOMAIN
     VITE_FIREBASE_PROJECT_ID
     VITE_FIREBASE_STORAGE_BUCKET
     VITE_FIREBASE_MESSAGING_SENDER_ID
     VITE_FIREBASE_APP_ID
     VITE_APP_NAME=SmartAttend
     ```
   - Apply to Production, Preview, and Development environments

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Visit your deployment URL

5. **Configure Custom Domain (Optional)**
   - In Settings → Domains
   - Add your custom domain
   - Follow DNS configuration steps

### Auto-Deployment

- Every push to main branch automatically deploys
- Preview deployments created for pull requests
- Rollback any deployment from Deployments tab

## Option 2: Deploy to Firebase Hosting

Good option if already using Firebase Firestore.

### Prerequisites
- Firebase CLI installed
- Firebase project with Firestore and Auth
- .env.local configured with Firebase credentials

### Steps

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   firebase login
   ```

2. **Initialize Firebase**
   ```bash
   firebase init hosting
   ```
   
   When prompted:
   - Select your Firebase project
   - Set public directory to `dist`
   - Configure as single-page app: Yes
   - Don't overwrite index.html: No

3. **Build the application**
   ```bash
   npm run build
   ```

4. **Deploy**
   ```bash
   firebase deploy --only hosting
   ```

5. **View your site**
   - Check console output for URL
   - Visit the provided Firebase hosting URL

### Continuous Deployment

Set up GitHub integration for auto-deploy:
1. Go to Firebase Console → Hosting
2. Click "Connect repository"
3. Select your GitHub repo
4. Configure build settings
5. Deploy on commit

## Option 3: Deploy to Netlify

Alternative to Vercel with similar capabilities.

### Steps

1. **Connect to Netlify**
   - Go to [netlify.com/drop](https://app.netlify.com/drop)
   - Drag and drop the `dist` folder, OR
   - Go to Sites, click "Add new site"
   - Choose "Import from Git"

2. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Environment variables: Add all Firebase credentials

3. **Deploy**
   - Netlify automatically deploys

## Environment Variables in Production

### Vercel
```
Settings → Environment Variables → Add Variable
```

### Firebase Hosting
Create `.env.production.local` (not committed):
```
VITE_FIREBASE_API_KEY=your_production_key
VITE_FIREBASE_AUTH_DOMAIN=your_production_domain
# ... etc
```

### GitHub Secrets (For CI/CD)
```
Settings → Secrets and variables → Actions → New repository secret
```

## Post-Deployment

### Verification Checklist
- [ ] Application loads without errors
- [ ] Login works with Firebase auth
- [ ] Can create/edit data
- [ ] Attendance sessions submit correctly
- [ ] Admin dashboard loads data
- [ ] Teacher dashboard shows assigned classes
- [ ] Mobile responsive design works
- [ ] Dark mode toggles
- [ ] Exports (PDF/CSV) work
- [ ] Firebase rules block unauthorized access

### Monitoring

1. **Vercel**
   - Check Function Logs
   - Monitor Analytics
   - Set up Error tracking

2. **Firebase**
   - Monitor Firestore usage in Console
   - Check Authentication activity
   - Review Security Rules violations

3. **Tools**
   - Set up Sentry for error tracking
   - Google Analytics for user tracking
   - LogRocket for session recording (optional)

## Performance Optimization

### Before Deployment

1. **Code Splitting**
   - Already optimized with Vite
   - Route-based code splitting enabled

2. **Asset Optimization**
   - Images optimized
   - CSS purged for unused styles
   - JavaScript minified

3. **Bundle Analysis**
   ```bash
   npm run build
   # Check dist folder size - should be <500KB
   ```

### CDN Caching

**Vercel**: Automatic, optimized for Vite
**Firebase Hosting**: Set caching headers in `firebase.json`

```json
{
  "hosting": {
    "headers": [
      {
        "source": "/index.html",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "max-age=3600"
          }
        ]
      },
      {
        "source": "**/*.js",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "max-age=31536000"
          }
        ]
      }
    ]
  }
}
```

## Security in Production

### Essential Steps

1. **Security Rules**
   - Deploy Firestore rules (see firestore-rules.txt)
   - Enable authentication
   - Restrict API keys by referrer

2. **Environment Variables**
   - Never commit `.env.local`
   - Use platform-specific secret management
   - Rotate credentials quarterly

3. **HTTPS**
   - Automatic on Vercel/Firebase/Netlify
   - Enable HSTS headers

4. **Backups**
   - Enable Firestore backups
   - Schedule weekly exports
   - Store in secure location

### Security Headers

For custom headers (Firebase Hosting):

```json
{
  "hosting": {
    "headers": [
      {
        "source": "**",
        "headers": [
          {
            "key": "X-Content-Type-Options",
            "value": "nosniff"
          },
          {
            "key": "X-Frame-Options",
            "value": "DENY"
          },
          {
            "key": "X-XSS-Protection",
            "value": "1; mode=block"
          }
        ]
      }
    ]
  }
}
```

## Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Environment Variables Not Loading
- Check variable names match exactly
- Restart build after adding variables
- Clear browser cache

### Firestore Rules Error
- Deploy rules before first request
- Check rules syntax in Firebase Console
- Test with authenticated user

### API Key Errors
- Verify all credentials in .env
- Check Firebase project is active
- Ensure authentication is enabled

### Performance Issues
- Check bundle size: `npm run build`
- Monitor Firestore usage
- Enable compression
- Use Firefox DevTools for profiling

## Rollback

### Vercel
1. Go to Deployments
2. Find previous deployment
3. Click "Redeploy"

### Firebase Hosting
```bash
firebase hosting:channel:list
firebase deploy --only hosting:staging
```

## Monitoring & Analytics

### Free Tools
- **Vercel Analytics**: Built-in
- **Firebase Console**: Built-in
- **Google Search Console**: Free SEO
- **UptimeRobot**: Free uptime monitoring

### Paid Tools
- **Sentry**: Error tracking ($29/month)
- **LogRocket**: Session recording ($99/month)
- **DataDog**: Comprehensive monitoring ($15+/month)

## Domain & SSL

### Custom Domain
1. Register domain at GoDaddy, Namecheap, etc.
2. Update nameservers to platform's DNS
3. Platform automatically provisions SSL

### SSL Certificate
- Vercel: Automatic
- Firebase: Automatic
- Netlify: Automatic

## Database Scaling

As user base grows:

1. **Firestore Indexes**
   - Create recommended indexes (see schema doc)
   - Monitor index usage

2. **Data Archival**
   - Archive old attendance data
   - Keep reports for compliance
   - Remove inactive users periodically

3. **Backup Strategy**
   - Daily automated backups
   - Monthly manual backups
   - Test restore procedures

## Migration Checklist

When migrating from development:

- [ ] Firebase project created
- [ ] Firestore database initialized
- [ ] Authentication enabled
- [ ] Security rules deployed
- [ ] Sample data imported
- [ ] Staging environment tested
- [ ] Production environment configured
- [ ] Backup system set up
- [ ] Monitoring enabled
- [ ] Team trained on system

## Support & Resources

- **Vercel Docs**: https://vercel.com/docs
- **Firebase Docs**: https://firebase.google.com/docs
- **Vite Docs**: https://vitejs.dev
- **TailwindCSS Docs**: https://tailwindcss.com/docs

---

**Congratulations!** Your SmartAttend application is now live. 🎉
