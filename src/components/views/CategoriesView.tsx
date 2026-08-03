import React from 'react';
import { FolderOpen, ArrowRight } from 'lucide-react';
import { useBookmarks } from '../../context/BookmarkContext';
import { getCategoryBadgeClass } from '../../utils/normalize';

export const CategoriesView: React.FC = () => {
  const { categories, setActivePage, setFilters, allBookmarks } = useBookmarks();

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, margin: 0, letterSpacing: '-0.03em' }}>
          All Categories
        </h1>
        <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', marginTop: '0.4rem', margin: 0, lineHeight: 1.6 }}>
          Browse all {allBookmarks.length} bookmarked websites structured across {categories.length} core categories.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {categories.map((cat) => {
          const badgeClass = getCategoryBadgeClass(cat.name);
          return (
            <div
              key={cat.name}
              className="card-interactive"
              onClick={() => {
                setFilters((prev) => ({ ...prev, category: cat.name, subcategory: '' }));
                setActivePage('explore');
              }}
              style={{
                padding: '1.5rem',
                borderRadius: 'var(--radius-lg)',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                cursor: 'pointer',
                boxShadow: 'var(--shadow-sm)',
                minHeight: '160px',
              }}
              role="button"
              tabIndex={0}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div
                  style={{
                    width: '3rem',
                    height: '3rem',
                    borderRadius: '0.75rem',
                    background: 'var(--bg-pill)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <FolderOpen size={22} style={{ color: 'var(--accent-primary)' }} />
                </div>
                <span className={`badge-chip ${badgeClass}`}>
                  {cat.count} {cat.count === 1 ? 'Link' : 'Links'}
                </span>
              </div>

              <div>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
                  {cat.name}
                </h3>
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.35rem', marginBottom: 0 }}>
                  Explore curated websites and tools in {cat.name}
                </p>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: '1.25rem',
                  paddingTop: '0.875rem',
                  borderTop: '1px solid var(--border-color)',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  color: 'var(--accent-primary)',
                }}
              >
                <span>Browse category</span>
                <ArrowRight size={16} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
