import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // CRM Dashboard Color Theme
        background: '#F8FAFC',
        card: '#FFFFFF',
        'primary-blue': '#2563EB',
        'hover-blue': '#3B82F6',
        'primary-text': '#1E293B',
        'secondary-text': '#64748B',
        border: '#E2E8F0',
      },
      spacing: {
        'sidebar-width': '256px',
        'sidebar-collapsed': '80px',
      },
    },
  },
  plugins: [],
};

export default config;
