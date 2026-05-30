'use client';

import { useState, useMemo } from 'react';
import { Search, ChevronUp, ChevronDown } from 'lucide-react';
import { clientsData, Client } from '@/data/clients';

type SortKey = 'name' | 'project' | 'status' | 'lastContact';
type SortOrder = 'asc' | 'desc';

/**
 * ClientTable Component
 * Displays clients in a responsive table with search and sorting
 * 
 * Features:
 * - Search functionality
 * - Sorting by columns
 * - Status badges (Active, Pending, Completed)
 * - Responsive table (horizontal scroll on mobile)
 * - Professional styling
 */
export default function ClientTable() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

  // Filter and sort data
  const filteredAndSortedClients = useMemo(() => {
    let filtered = clientsData.filter((client) =>
      client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.status.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Sort data
    filtered.sort((a, b) => {
      const aValue = a[sortKey];
      const bValue = b[sortKey];

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        const comparison = aValue.localeCompare(bValue);
        return sortOrder === 'asc' ? comparison : -comparison;
      }

      return 0;
    });

    return filtered;
  }, [searchTerm, sortKey, sortOrder]);

  // Handle sort
  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  // Status badge styles
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return 'badge badge-active';
      case 'Pending':
        return 'badge badge-pending';
      case 'Completed':
        return 'badge badge-completed';
      default:
        return 'badge';
    }
  };

  // Sort indicator
  const SortIndicator = ({ column }: { column: SortKey }) => {
    if (sortKey !== column) return null;
    return sortOrder === 'asc' ? (
      <ChevronUp size={16} className="inline ml-1" />
    ) : (
      <ChevronDown size={16} className="inline ml-1" />
    );
  };

  return (
    <div className="space-y-4">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-4 top-3.5 text-secondary-text" size={20} />
        <input
          type="text"
          placeholder="Search by client name, project, or status..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-3 border border-border rounded-lg bg-card text-primary-text placeholder-secondary-text focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all"
        />
      </div>

      {/* Table Container with Horizontal Scroll */}
      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full">
          {/* Table Header */}
          <thead>
            <tr className="bg-background border-b border-border">
              <th className="px-4 md:px-6 py-4 text-left text-sm font-semibold text-primary-text cursor-pointer hover:bg-border transition-colors"
                onClick={() => handleSort('name')}
              >
                Client Name <SortIndicator column="name" />
              </th>
              <th className="px-4 md:px-6 py-4 text-left text-sm font-semibold text-primary-text cursor-pointer hover:bg-border transition-colors"
                onClick={() => handleSort('project')}
              >
                Project <SortIndicator column="project" />
              </th>
              <th className="px-4 md:px-6 py-4 text-left text-sm font-semibold text-primary-text cursor-pointer hover:bg-border transition-colors"
                onClick={() => handleSort('status')}
              >
                Status <SortIndicator column="status" />
              </th>
              <th className="px-4 md:px-6 py-4 text-left text-sm font-semibold text-primary-text cursor-pointer hover:bg-border transition-colors"
                onClick={() => handleSort('lastContact')}
              >
                Last Contact <SortIndicator column="lastContact" />
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {filteredAndSortedClients.length > 0 ? (
              filteredAndSortedClients.map((client, index) => (
                <tr
                  key={client.id}
                  className={`border-b border-border hover:bg-background transition-colors ${
                    index % 2 === 0 ? 'bg-white' : 'bg-background'
                  }`}
                >
                  {/* Client Name */}
                  <td className="px-4 md:px-6 py-4">
                    <div className="flex flex-col">
                      <p className="font-semibold text-primary-text text-sm md:text-base">
                        {client.name}
                      </p>
                      <p className="text-xs text-secondary-text md:hidden">
                        {client.project}
                      </p>
                    </div>
                  </td>

                  {/* Project */}
                  <td className="px-4 md:px-6 py-4 hidden md:table-cell">
                    <p className="text-sm text-primary-text">{client.project}</p>
                  </td>

                  {/* Status */}
                  <td className="px-4 md:px-6 py-4">
                    <span className={getStatusBadge(client.status)}>
                      {client.status}
                    </span>
                  </td>

                  {/* Last Contact */}
                  <td className="px-4 md:px-6 py-4">
                    <p className="text-sm text-secondary-text">{client.lastContact}</p>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-secondary-text">
                  No clients found. Try adjusting your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Results Count */}
      <div className="text-sm text-secondary-text">
        Showing <span className="font-semibold text-primary-text">{filteredAndSortedClients.length}</span> of{' '}
        <span className="font-semibold text-primary-text">{clientsData.length}</span> clients
      </div>
    </div>
  );
}
