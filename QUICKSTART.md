# Quick Start Guide - SmartAttend

Get SmartAttend up and running in 5 minutes!

## Prerequisites
- Node.js 18+ installed
- Terminal/Command prompt access
- Basic understanding of npm

## Step 1: Install Dependencies (1 minute)

```bash
cd "c:\Users\Darsh\Documents\New project"
npm install
```

This installs all required packages from `package.json`.

## Step 2: Start Development Server (30 seconds)

```bash
npm run dev
```

Output will show:
```
  VITE v7.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  press h + enter to show help
```

## Step 3: Open in Browser (10 seconds)

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Step 4: Login with Demo Account (20 seconds)

Choose one:

**Admin Dashboard:**
- Email: `admin@smartattend.edu`
- Password: `admin123`

**Teacher Dashboard:**
- Email: `teacher@smartattend.edu`
- Password: `teacher123`

## You're Done! 🎉

Explore the application:

### Admin Can:
- View admin dashboard with stats
- Create/edit/delete students
- Create/edit/delete teachers
- View all attendance data
- Generate reports
- View analytics

### Teacher Can:
- View teacher dashboard
- Start attendance sessions
- Mark attendance for their classes
- View reports
- Check analytics for their classes

## What's Pre-loaded?

- ✅ 10+ sample students
- ✅ 3+ sample teachers
- ✅ 3 sample departments
- ✅ 4 sample classes
- ✅ Mock attendance records
- ✅ Activity logs

## Customize App Name

Edit `.env.local` (create if needed):
```
VITE_APP_NAME=YourCollegeName
```

Restart the dev server (`Ctrl+C` then `npm run dev`).

## Firebase Integration (Optional)

To use real Firebase instead of demo data:

1. Create Firebase project at [firebase.google.com](https://firebase.google.com)
2. Copy credentials
3. Create `.env.local`:
   ```
   VITE_FIREBASE_API_KEY=your_key
   VITE_FIREBASE_AUTH_DOMAIN=your_domain
   VITE_FIREBASE_PROJECT_ID=your_id
   VITE_FIREBASE_STORAGE_BUCKET=your_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```
4. Restart dev server

## Build for Production

```bash
npm run build
```

Creates optimized `dist/` folder ready for deployment.

## Deploy (Optional)

### To Vercel
```bash
npm install -g vercel
vercel
```

### To Firebase
```bash
npm install -g firebase-tools
firebase login
firebase deploy
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

## Common Issues

### "Port 5173 already in use"
```bash
npm run dev -- --port 3000
```

### "Cannot find module" errors
```bash
rm -rf node_modules
npm install
```

### "Firebase not configured"
This is normal! App uses demo data. Configure `.env.local` for Firebase.

### Dark mode not working
Clear browser cache or try incognito window.

## Useful Commands

```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Check code quality
```

## File Structure

Key files to know:
- `src/App.jsx` - Main app routing
- `src/pages/*` - Page components (dashboards, forms)
- `src/components/*` - Reusable components
- `src/contexts/*` - State management
- `src/data/mockData.js` - Sample data
- `.env.example` - Environment variables template

## Next Steps

1. **Explore the Dashboard**: Click around, try creating students
2. **Start Attendance**: Go to Attendance, mark some students absent
3. **View Reports**: Generate and export a report
4. **Configure Firebase**: Follow the optional Firebase setup
5. **Deploy**: Push to Vercel or Firebase for production

## Get Help

- Check [README.md](./README.md) for features overview
- See [ARCHITECTURE.md](./ARCHITECTURE.md) for system design
- Review [firebase-schema.md](./firebase-schema.md) for database structure
- Check [DEPLOYMENT.md](./DEPLOYMENT.md) for production setup

## Happy Coding! 🚀

You now have a fully functional college attendance system!

Questions? Check the docs or review the code - it's well-commented and organized.
