import LoginForm from '@/components/LoginForm';

/**
 * Login Page
 * Professional SaaS-style login page for Drasken CRM Dashboard
 * 
 * Features:
 * - Responsive design (mobile, tablet, desktop)
 * - Email and password validation
 * - Demo credentials: admin@drasken.com / 123456
 * - Error handling and user feedback
 * - Modern blue accent colors
 */
export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col lg:flex-row">
      {/* Left Side - Branding (Hidden on Mobile) */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-blue to-hover-blue flex-col justify-between p-12 text-white">
        <div>
          <h1 className="text-4xl font-bold mb-3">Drasken</h1>
          <p className="text-blue-100 text-lg">CRM Dashboard</p>
        </div>

        <div className="space-y-8">
          <div className="space-y-3">
            <h3 className="text-xl font-semibold">Manage Everything</h3>
            <p className="text-blue-100">Efficiently manage clients, projects, and business operations from a single dashboard.</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-semibold">Professional Interface</h3>
            <p className="text-blue-100">Clean, intuitive design built for productivity and collaboration.</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-semibold">Real-time Analytics</h3>
            <p className="text-blue-100">Track performance metrics and gain insights into your business operations.</p>
          </div>
        </div>

        <p className="text-blue-100 text-sm">© 2026 Drasken CRM. All rights reserved.</p>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-8 md:p-12">
        <div className="w-full max-w-md">
          {/* Mobile Branding */}
          <div className="lg:hidden mb-8 text-center">
            <h1 className="text-3xl font-bold text-primary-text mb-2">Drasken</h1>
            <p className="text-secondary-text">CRM Dashboard</p>
          </div>

          {/* Form Container */}
          <div className="bg-card border border-border rounded-xl p-8 shadow-sm">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-primary-text mb-2">Welcome Back</h2>
              <p className="text-secondary-text">Sign in to your account to continue</p>
            </div>

            {/* Login Form Component */}
            <LoginForm />

            {/* Footer */}
            <p className="text-center text-sm text-secondary-text mt-8">
              This is a demo application.
              <br />
              Use the credentials provided above to login.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
