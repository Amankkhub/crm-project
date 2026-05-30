"use client";

import Link from 'next/link';

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="max-w-xl w-full bg-card border border-border rounded-3xl p-10 text-center shadow-lg">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary-blue mb-4">Something went wrong</p>
        <h1 className="text-5xl font-bold text-primary-text mb-4">500</h1>
        <p className="text-base text-secondary-text mb-6">
          {error?.message || 'An unexpected error occurred. Refresh the page or go back to the login screen.'}
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <button
            onClick={() => reset()}
            className="inline-flex items-center justify-center rounded-full bg-primary-blue px-6 py-3 text-white font-semibold transition hover:bg-hover-blue"
          >
            Retry
          </button>
          <Link
            href="/login"
            className="inline-flex items-center justify-center rounded-full border border-border px-6 py-3 text-primary-text font-semibold transition hover:bg-background"
          >
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}
