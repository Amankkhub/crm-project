'use client';

import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Menu, X, LogOut, Home, Users, Briefcase, BarChart3, Settings } from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  href: string;
}

/**
 * Sidebar Component
 * Responsive navigation sidebar with collapsible menu on mobile
 * 
 * Features:
 * - Desktop: Fixed sidebar
 * - Mobile: Collapsible hamburger menu
 * - Active route highlighting
 * - Logout functionality
 */
export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Navigation items
  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <Home size={20} />, href: '/dashboard' },
    { id: 'clients', label: 'Clients', icon: <Users size={20} />, href: '/dashboard' },
    { id: 'projects', label: 'Projects', icon: <Briefcase size={20} />, href: '/dashboard' },
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 size={20} />, href: '/dashboard' },
    { id: 'settings', label: 'Settings', icon: <Settings size={20} />, href: '/dashboard' },
  ];

  // Handle logout
  const handleLogout = () => {
    sessionStorage.removeItem('isLoggedIn');
    sessionStorage.removeItem('userEmail');
    router.push('/login');
  };

  // Check if route is active
  const isActive = (href: string) => pathname === href;

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 p-2 rounded-lg bg-card border border-border hover:bg-background md:hidden"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar Overlay (Mobile) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-sidebar-width bg-card border-r border-border z-40 transition-transform duration-300 ease-out md:translate-x-0 flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo Section */}
        <div className="p-6 border-b border-border">
          <h1 className="text-2xl font-bold text-primary-blue">Drasken</h1>
          <p className="text-xs text-secondary-text mt-1">CRM Dashboard</p>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive(item.href)
                  ? 'bg-blue-100 text-primary-blue shadow-sm'
                  : 'text-primary-text hover:bg-background'
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Divider */}
        <div className="border-t border-border"></div>

        {/* Logout Section */}
        <div className="p-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-all duration-200"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Desktop Spacer */}
      <div className="hidden md:block w-sidebar-width" />
    </>
  );
}
