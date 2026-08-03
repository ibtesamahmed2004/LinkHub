import React, { useState, useEffect } from 'react';
import { Search, X, Sparkles } from 'lucide-react';
import { useBookmarks } from '../../context/BookmarkContext';

export const GlobalSearch: React.FC = () => {
  const { filters, setFilters, allBookmarks } = useBookmarks();
  const [localQuery, setLocalQuery] = useState(filters.searchQuery);

  useEffect(() => {
    setLocalQuery(filters.searchQuery);
  }, [filters.searchQuery]);

  // Debounce search — 280ms feels instant but prevents excessive filter recalcs
  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters((prev) => ({ ...prev, searchQuery: localQuery }));
    }, 280);

    return () => clearTimeout(timer);
  }, [localQuery, setFilters]);

  const handleClear = () => {
    setLocalQuery('');
    setFilters((prev) => ({ ...prev, searchQuery: '' }));
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.75rem 1.25rem',
        borderRadius: 'var(--radius-lg)',
        background: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        boxShadow: 'var(--shadow-md)',
        marginBottom: '1.5rem',
        position: 'relative',
        cursor: 'text',
      }}
    >
      <Search size={20} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
      <input
        type="text"
        value={localQuery}
        onChange={(e) => setLocalQuery(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            handleClear();
          }
        }}
        placeholder={`Search ${allBookmarks.length} websites by name, category, subcategory, use case, or tag...`}
        style={{
          flex: 1,
          border: 'none',
          background: 'transparent',
          color: 'var(--text-primary)',
          fontSize: '0.9375rem',
          outline: 'none',
          fontFamily: 'inherit',
        }}
        aria-label="Filter links by keyword"
      />
      {localQuery ? (
        <button
          onClick={handleClear}
          aria-label="Clear search query"
          style={{
            padding: '0.35rem',
            borderRadius: 'var(--radius-sm)',
            color: 'var(--text-tertiary)',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <X size={18} />
        </button>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <Sparkles size={16} style={{ color: 'var(--text-tertiary)' }} />
          <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
            Instant search
          </span>
        </div>
      )}
    </div>
  );
};
