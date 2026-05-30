# Quick Start Guide - Drasken CRM Dashboard

## 🚀 Quick Setup (5 Minutes)

### 1️⃣ Install Dependencies
```bash
npm install
```

### 2️⃣ Start Development Server
```bash
npm run dev
```

### 3️⃣ Open Browser
Navigate to: **http://localhost:3000**

### 4️⃣ Login with Demo Credentials
```
Email:    admin@drasken.com
Password: 123456
```

---

## 📋 All Available Commands

### Development
```bash
# Start development server with hot reload
npm run dev
```
- Runs on http://localhost:3000
- Auto-reloads on file changes
- See errors in terminal and browser

### Production Build
```bash
# Create optimized production build
npm run build
```
- Optimizes and bundles the code
- Creates `.next` folder with build output
- Ready for deployment

### Start Production Server
```bash
# Run the production build locally
npm start
```
- Requires `npm run build` first
- Simulates production environment
- Better performance than dev mode

### Linting
```bash
# Check code for errors and warnings
npm run lint
```
- Uses Next.js built-in linting
- Identifies potential issues
- Helps maintain code quality

---

## 🔧 Development Workflow

### First Time Setup
```bash
# 1. Navigate to project
cd "Drasken CRM Dashboard"

# 2. Install dependencies (one time)
npm install

# 3. Start development
npm run dev

# 4. Open http://localhost:3000
```

### Day-to-Day Development
```bash
# Start dev server
npm run dev

# Make changes to files
# Changes auto-reload in browser

# Test features
# Use demo credentials to login
```

---

## 🏗️ Building & Deployment

### Build for Production
```bash
npm run build
```
Output: `.next/` folder

### Test Production Build Locally
```bash
npm run build
npm start
```
Visit: http://localhost:3000

### Deploy to Vercel (Recommended)
1. Push code to GitHub
2. Go to vercel.com
3. Import project from GitHub
4. Click Deploy
5. Live URL will be generated

### Deploy to Other Platforms
Build output is in `.next/` folder

---

## 📝 File Changes During Development

### Make Changes
- Edit files in `app/`, `components/`, `data/` folders
- Changes auto-refresh in dev mode

### Add New Components
```bash
# Create new component
touch components/MyComponent.tsx
```

### Add New Pages
```bash
# Create new page (App Router)
mkdir -p app/mynewpage
touch app/mynewpage/page.tsx
```

### Update Styles
- Tailwind CSS classes in components
- Global styles in `app/globals.css`
- Theme colors in `tailwind.config.ts`

---

## 🐛 Troubleshooting Commands

### Clear Node Modules & Reinstall
```bash
rm -rf node_modules package-lock.json
npm install
```

### Clear Next.js Cache
```bash
rm -rf .next
npm run build
```

### Stop All Running Processes
```bash
# Windows
taskkill /F /IM node.exe

# Mac/Linux
killall node
```

### Check Port Status
```bash
# Windows
netstat -ano | findstr :3000

# Mac/Linux
lsof -i :3000
```

---

## 📦 Required Dependencies

All automatically installed with `npm install`:

```
✓ next@15.0.0
✓ react@19.0.0
✓ react-dom@19.0.0
✓ typescript@5.3.0
✓ tailwindcss@3.3.0
✓ postcss@8.4.0
✓ autoprefixer@10.4.0
✓ lucide-react@0.365.0
```

---

## ✅ Verify Installation

After `npm install`, check:

```bash
# Verify Node.js version
node --version
# Should be 18 or higher

# Verify npm version
npm --version
# Should be 8 or higher

# Verify dependencies installed
npm list
# Should show all packages listed
```

---

## 🎯 Development Environment Setup

### Recommended VS Code Extensions
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- Prettier - Code formatter
- ESLint
- Thunder Client (API testing)

### VS Code Settings
```json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "tailwindCSS.experimental.classRegex": [
    ["clsx\\(([^)]*)\\)", "(?:'|\"|`)([^']*)(?:'|\"|`)"]
  ]
}
```

---

## 📱 Testing on Different Devices

### Test Responsive Design
```bash
# Start dev server
npm run dev

# Open DevTools (F12)
# Toggle device toolbar (Ctrl+Shift+M)
# Test on different screen sizes
```

### Test on Actual Mobile Device
```bash
# Find your machine IP
# Visit http://<YOUR_IP>:3000 on mobile
```

---

## 🔒 Security Notes

### Demo Mode
- Uses local sessionStorage only
- No real authentication
- Credentials: admin@drasken.com / 123456
- FOR DEMO PURPOSES ONLY

### Before Production
- Implement real backend authentication
- Use secure API endpoints
- Add HTTPS
- Implement JWT or OAuth
- Validate all inputs on server
- Never store passwords in code

---

## 📊 Performance Tips

### Optimize Images
```bash
# Place images in public/ folder
# Use next/image component
```

### Build Analysis
```bash
npm run build
npm start
```

### Check Bundle Size
- Next.js provides analysis on build
- Monitor console output

---

## 🚀 Deployment Checklist

- [ ] `npm run build` completes without errors
- [ ] `npm run lint` shows no critical errors
- [ ] All features tested on `npm start`
- [ ] Tested on mobile devices
- [ ] Environment variables configured
- [ ] API endpoints (if any) updated for production
- [ ] No console errors or warnings
- [ ] Images optimized
- [ ] Performance acceptable

---

## 📞 Help & Support

### Common Issues

**Q: Port 3000 is already in use**
```bash
# Use different port
npm run dev -- -p 3001
```

**Q: Styles not loading**
```bash
# Restart dev server
# Clear browser cache
# Check Tailwind config
```

**Q: TypeScript errors**
```bash
# Check tsconfig.json
# Restart TypeScript server in VS Code
# Run npm run build to see full errors
```

**Q: Hot reload not working**
```bash
# Restart dev server
# Check for syntax errors
# Verify file is saved
```

---

## 📚 Additional Resources

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Lucide React Icons](https://lucide.dev)

---

**Last Updated: May 30, 2026**

Ready to build! 🚀
