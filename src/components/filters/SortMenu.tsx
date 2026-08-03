import React from 'react';
import { ArrowUpDown } from 'lucide-react';
import { useBookmarks } from '../../context/BookmarkContext';
import type { SortOption } from '../../types/bookmark';

export const SortMenu: React.FC = () => {
  const { sortOption, setSortOption } = useBookmarks();

  const options: { value: SortOption; label: string }[] = [
    { value: 'relevance', label: 'Most Relevant' },
    { value: 'useful', label: 'Most Useful' },
    { value: 'most-opened', label: 'Most Opened' },
    { value: 'recent-opened', label: 'Recently Opened' },
    { value: 'recent-added', label: 'Recently Added' },
    { value: 'alphabetical', label: 'Alphabetical: A–Z' },
    { value: 'category', label: 'Category' },
  ];

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <ArrowUpDown size={16} style={{ color: 'var(--text-tertiary)' }} />
      <span
        style={{
          fontSize: '0.8125rem',
          color: 'var(--text-secondary)',
          fontWeight: 500,
        }}
      >
        Sort by:
      </span>
      <select
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value as SortOption)}
        aria-label="Sort bookmark results"
        style={{
          padding: '0.45rem 0.75rem',
          borderRadius: 'var(--radius-md)',
          background: 'var(--bg-input)',
          color: 'var(--text-primary)',
          border: '1px solid var(--border-color)',
          fontSize: '0.8125rem',
          fontWeight: 600,
          outline: 'none',
          cursor: 'pointer',
        }}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};
