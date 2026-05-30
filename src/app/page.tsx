'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

/**
 * Home Page - Redirects to login page
 * This serves as the entry point of the application
 */
export default function Home() {
  const router = useRouter();

  // Redirect to login on mount
  useEffect(() => {
    router.push('/login');
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-primary-text mb-2">
          Drasken CRM Dashboard
        </h1>
        <p className="text-secondary-text">Redirecting to login...</p>
      </div>
    </div>
  );
}
