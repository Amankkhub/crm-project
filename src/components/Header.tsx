'use client';

import { useEffect, useState } from 'react';
import { Bell, User, Settings } from 'lucide-react';

interface UserInfo {
  email: string | null;
}

/**
 * Header Component
 * Top navigation bar with user info and actions
 * 
 * Features:
 * - User email display
 * - Notification bell
 * - User profile menu
 * - Settings access
 * - Responsive design
 */
export default function Header() {
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    // Get user email from session storage
    const email = sessionStorage.getItem('userEmail');
    setUserEmail(email);
  }, []);

  // Extract name from email
  const getUserName = (email: string | null) => {
    if (!email) return 'Admin';
    const name = email.split('@')[0];
    return name.charAt(0).toUpperCase() + name.slice(1);
  };

  return (
    <header className="sticky top-0 z-20 bg-card border-b border-border">
      <div className="flex items-center justify-between h-16 px-6 md:px-8">
        {/* Spacer for mobile (sidebar button area) */}
        <div className="md:hidden w-10" />

        {/* Welcome Message */}
        <div className="hidden sm:block">
          <p className="text-sm text-secondary-text">Welcome back,</p>
          <p className="text-lg font-semibold text-primary-text">
            {getUserName(userEmail)}
          </p>
        </div>

        {/* Mobile Welcome */}
        <div className="sm:hidden flex-1 text-center">
          <p className="text-sm font-semibold text-primary-text">
            Welcome, {getUserName(userEmail)}
          </p>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <button className="relative p-2 text-secondary-text hover:text-primary-blue rounded-lg hover:bg-background transition-all">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          {/* Settings */}
          <button className="p-2 text-secondary-text hover:text-primary-blue rounded-lg hover:bg-background transition-all">
            <Settings size={20} />
          </button>

          {/* User Profile */}
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-background transition-all">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-blue to-hover-blue flex items-center justify-center">
              <User size={16} className="text-white" />
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-medium text-primary-text">
                {getUserName(userEmail)}
              </p>
              <p className="text-xs text-secondary-text">{userEmail || 'Admin'}</p>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}
