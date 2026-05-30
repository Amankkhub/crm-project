# Drasken CRM Dashboard

A professional, production-ready CRM Dashboard built with **Next.js 15**, **React**, **TypeScript**, and **Tailwind CSS**.

## 🎯 Project Overview

Drasken is a modern, responsive CRM dashboard designed for managing clients, projects, and business operations efficiently. The project is built with beginner-friendly code architecture while maintaining professional, production-quality standards.

### Key Features

✅ **Professional Login System**
- Email and password validation
- Demo credentials for testing
- Session-based authentication
- Responsive SaaS-style design

✅ **Responsive Dashboard Layout**
- Desktop: Fixed sidebar navigation
- Tablet: Responsive grid layout
- Mobile: Collapsible hamburger menu
- Sticky header with user info

✅ **Dashboard Components**
- 4 professional statistic cards (Total Clients, Active Projects, Monthly Leads, Revenue)
- Hover effects and animations
- Responsive grid (1 → 4 columns)
- Gradient backgrounds

✅ **Client Management Table**
- Searchable client table
- Sortable columns
- Status badges (Active, Pending, Completed)
- Responsive horizontal scroll on mobile
- 6 sample clients included

✅ **Modern UI/UX**
- Clean professional color scheme
- White premium interface
- Blue accent colors (#2563EB)
- Smooth transitions and animations
- Interview-ready design

## 🚀 Tech Stack

- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Professional icons library

## 🎨 Color Theme

```
Background:     #F8FAFC (Light slate)
Cards:          #FFFFFF (White)
Primary Blue:   #2563EB (Professional blue)
Hover Blue:     #3B82F6 (Lighter blue)
Primary Text:   #1E293B (Dark slate)
Secondary Text: #64748B (Medium slate)
Borders:        #E2E8F0 (Light border)
```

## 📁 Project Structure

```
Drasken CRM Dashboard/
├── app/
│   ├── login/
│   │   └── page.tsx              # Login page
│   ├── dashboard/
│   │   └── page.tsx              # Dashboard page
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home (redirects to login)
│   └── globals.css               # Global styles
│
├── components/
│   ├── LoginForm.tsx             # Login form with validation
│   ├── Sidebar.tsx               # Navigation sidebar
│   ├── Header.tsx                # Top navigation header
│   ├── DashboardCards.tsx        # Statistics cards
│   └── ClientTable.tsx           # Client management table
│
├── data/
│   └── clients.ts                # Sample client data
│
├── public/                        # Static assets
│
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
├── tailwind.config.ts            # Tailwind configuration
├── postcss.config.mjs            # PostCSS config
├── next.config.ts                # Next.js config
└── README.md                      # This file
```

## 🔐 Demo Credentials

Test the application with these credentials:

```
Email:    admin@drasken.com
Password: 123456
```

## 📋 Features Breakdown

### 1. Login Page (`/login`)
- Professional SaaS-style design
- Email validation (format check)
- Password visibility toggle
- Error handling with user feedback
- Demo credentials display
- Loading spinner on submission
- Split-screen layout (branding + form)
- Fully responsive

### 2. Dashboard Page (`/dashboard`)
- Authentication check (redirects to login if not authenticated)
- Responsive layout with sidebar and header
- Welcome section with personalized greeting
- Statistics dashboard
- Client management table
- Protected route

### 3. Sidebar Navigation
- **Desktop**: Fixed 256px sidebar
- **Mobile**: Collapsible hamburger menu with overlay
- Navigation items:
  - Dashboard
  - Clients
  - Projects
  - Analytics
  - Settings
- Active route highlighting
- Logout functionality

### 4. Header Component
- Sticky top navigation
- User welcome message with name extraction
- Notification bell with indicator
- Settings button
- User profile card with avatar
- Responsive design

### 5. Dashboard Cards
- Total Clients: 150+
- Active Projects: 12
- Monthly Leads: 340+
- Revenue: ₹1.2L
- Gradient backgrounds
- Hover animations
- Trend indicators
- Responsive grid

### 6. Client Table
- Columns: Client Name, Project, Status, Last Contact
- Search functionality (real-time filtering)
- Sortable columns (click headers)
- Status badges with colors:
  - 🟢 Active (green)
  - 🟡 Pending (yellow)
  - 🔵 Completed (blue)
- Horizontal scroll on mobile
- Alternating row colors
- Result counter
- 6 sample clients

## 🛠 Installation & Setup

### Prerequisites
- Node.js 18+ (LTS recommended)
- npm or yarn package manager

### Step 1: Navigate to Project Directory
```bash
cd "Drasken CRM Dashboard"
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install:
- next (^15.0.0)
- react (^19.0.0)
- react-dom (^19.0.0)
- typescript (^5.3.0)
- tailwindcss (^3.3.0)
- lucide-react (^0.365.0)

### Step 3: Start Development Server
```bash
npm run dev
```

The application will start at **http://localhost:3000**

### Step 4: Open in Browser
- Navigate to `http://localhost:3000`
- You'll be automatically redirected to `/login`
- Use demo credentials to access the dashboard

## 📦 Build & Production

### Build for Production
```bash
npm run build
```

This creates an optimized production build in the `.next` folder.

### Start Production Server
```bash
npm start
```

### Lint Code
```bash
npm run lint
```

## 🎯 Login Workflow

1. Visit `http://localhost:3000`
2. You're redirected to `/login` (home page)
3. Enter email: `admin@drasken.com`
4. Enter password: `123456`
5. Click "Sign In"
6. Redirected to `/dashboard` with session stored
7. Access dashboard features:
   - View statistics cards
   - Search and sort clients
   - Navigate using sidebar
   - Click logout to return to login

## 🔧 Configuration

### Tailwind CSS
- Configured in `tailwind.config.ts`
- Custom colors defined in theme extend
- Global styles in `app/globals.css`

### TypeScript
- Strict mode enabled
- Path aliases configured (@/*)
- Full type safety

### Next.js
- App Router (not Pages Router)
- React Strict Mode enabled
- Optimized for performance

## 🎨 Responsive Design

### Mobile (< 768px)
- Single column layout
- Collapsible sidebar with hamburger menu
- Stacked dashboard cards
- Table horizontal scroll
- Optimized touch targets

### Tablet (768px - 1024px)
- 2-column card grid
- Responsive spacing
- Sidebar visible

### Desktop (> 1024px)
- 4-column card grid
- Fixed sidebar (256px)
- Full table view
- Optimized spacing

## 📝 Code Quality

- ✅ **TypeScript** - Full type safety
- ✅ **React Best Practices** - Hooks, functional components
- ✅ **Clean Architecture** - Modular, reusable components
- ✅ **Comments** - Clear documentation in code
- ✅ **Production Ready** - No console errors
- ✅ **Beginner Friendly** - Simple, understandable code

## 🚫 What's NOT Included

- ❌ Redux/Zustand (State management)
- ❌ Firebase (Backend)
- ❌ Backend APIs
- ❌ Database
- ❌ Authentication service

This is a frontend-only demo using local sample data and sessionStorage.

## 🎓 Learning Resources

### Key Concepts Covered
- **Next.js App Router** - Modern routing with /app directory
- **TypeScript Interfaces** - Type-safe data structures
- **React Hooks** - useState, useEffect, useRouter, usePathname
- **Tailwind CSS** - Responsive utility-first styling
- **Component Composition** - Reusable, modular components
- **Form Validation** - Client-side input validation
- **Responsive Design** - Mobile-first approach

## 💡 Tips for Development

### Add New Features
1. Create new components in `/components`
2. Create new pages in `/app/[route]`
3. Update data in `/data/clients.ts`

### Customize Styling
- Edit color theme in `tailwind.config.ts`
- Modify global styles in `app/globals.css`
- Update component styles in Tailwind classes

### Debug Issues
- Check browser console for errors
- Verify authentication in sessionStorage
- Ensure all imports are correct
- Check TypeScript types

## 📸 Screenshots

### Login Page
- Professional SaaS-style design
- Blue gradient branding section
- Email and password inputs
- Demo credentials display
- Responsive on all devices

### Dashboard
- Welcome message with user name
- 4 statistics cards with icons
- Responsive sidebar navigation
- Sticky header with user profile
- Client management table
- Real-time search and sort

## 🤝 Contributing

This is an internship project. The code is designed to be:
- **Clean and Readable** - Easy for others to understand
- **Well-Documented** - Comments where necessary
- **Modular** - Reusable components
- **Professional** - Production-quality code

## 📄 License

This project is created as an internship assignment. Feel free to use and modify for learning purposes.

## 🎯 Interview Readiness

This project is designed to be:
- ✅ Interview-ready
- ✅ Production-quality code
- ✅ Modern best practices
- ✅ Professional UI/UX
- ✅ Fully functional
- ✅ Well-documented

## 🚀 Next Steps (Optional Enhancements)

Future improvements could include:
- Backend API integration
- Real database (PostgreSQL, MongoDB)
- User authentication (JWT, OAuth)
- Email notifications
- Advanced analytics
- Export functionality
- Dark mode
- Internationalization (i18n)

## 🆘 Troubleshooting

### Port 3000 Already in Use
```bash
# Kill the process on port 3000
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

### Dependencies Not Installing
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

### Tailwind CSS Not Working
- Ensure tailwindcss is installed: `npm install tailwindcss`
- Check `tailwind.config.ts` content paths
- Restart development server

## 📞 Support

For questions or issues:
1. Check the code comments
2. Review component documentation
3. Verify the project structure
4. Test with demo credentials

---

**Built with ❤️ for the internship program**

Last Updated: May 30, 2026
