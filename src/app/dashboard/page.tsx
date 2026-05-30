'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import DashboardCards from '@/components/DashboardCards';
import ClientTable from '@/components/ClientTable';

/**
 * Dashboard Page
 * Main CRM dashboard with overview cards and client table
 * 
 * Features:
 * - Protected route (redirects to login if not authenticated)
 * - Responsive layout with sidebar and header
 * - Statistics cards
 * - Client management table
 */
export default function DashboardPage() {
  const router = useRouter();

  // Check authentication on mount
  useEffect(() => {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
      router.push('/login');
    }
  }, [router]);

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <Header />

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-4 md:p-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-primary-text mb-2">
              Welcome Back, Admin
            </h1>
            <p className="text-secondary-text text-lg">
              Manage clients, projects and business operations efficiently.
            </p>
          </div>

          {/* Dashboard Cards */}
          <DashboardCards />

          {/* Client Table Section */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-primary-text mb-6">Recent Clients</h2>
            <ClientTable />
          </div>
        </main>
      </div>
    </div>
  );
}
