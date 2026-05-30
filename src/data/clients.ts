/**
 * Sample Clients Data
 * Mock data for the CRM dashboard
 */

export interface Client {
  id: string;
  name: string;
  project: string;
  status: 'Active' | 'Pending' | 'Completed';
  lastContact: string;
  revenue?: string;
  email?: string;
}

export const clientsData: Client[] = [
  {
    id: '1',
    name: 'ABC Corp',
    project: 'CRM Platform',
    status: 'Active',
    lastContact: 'Today',
    revenue: '₹45,000',
    email: 'contact@abccorp.com',
  },
  {
    id: '2',
    name: 'TechFlow',
    project: 'Cloud Setup',
    status: 'Completed',
    lastContact: 'Yesterday',
    revenue: '₹32,500',
    email: 'info@techflow.io',
  },
  {
    id: '3',
    name: 'NextSoft',
    project: 'AI Dashboard',
    status: 'Pending',
    lastContact: '2 Days Ago',
    revenue: '₹28,000',
    email: 'hello@nextsoft.dev',
  },
  {
    id: '4',
    name: 'DataViz Inc',
    project: 'Analytics Tool',
    status: 'Active',
    lastContact: 'Today',
    revenue: '₹55,000',
    email: 'contact@dataviz.co',
  },
  {
    id: '5',
    name: 'CloudNine',
    project: 'Infrastructure Migration',
    status: 'Active',
    lastContact: '3 Days Ago',
    revenue: '₹65,000',
    email: 'support@cloudnine.com',
  },
  {
    id: '6',
    name: 'SmartApps Ltd',
    project: 'Mobile Development',
    status: 'Completed',
    lastContact: '1 Week Ago',
    revenue: '₹38,500',
    email: 'team@smartapps.in',
  },
];
