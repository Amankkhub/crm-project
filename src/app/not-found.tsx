import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="max-w-xl w-full bg-card border border-border rounded-3xl p-10 text-center shadow-lg">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary-blue mb-4">Page Not Found</p>
        <h1 className="text-5xl font-bold text-primary-text mb-4">404</h1>
        <p className="text-base text-secondary-text mb-8">
          The page you are looking for doesn’t exist or may have been moved.
          Use the button below to return to the login page.
        </p>
        <Link
          href="/login"
          className="inline-flex items-center justify-center rounded-full bg-primary-blue px-6 py-3 text-white font-semibold transition hover:bg-hover-blue"
        >
          Go to Login
        </Link>
      </div>
    </div>
  );
}
