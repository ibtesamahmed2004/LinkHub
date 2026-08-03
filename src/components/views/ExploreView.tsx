import React from 'react';
import { useBookmarks } from '../../context/BookmarkContext';
import { WebsiteCard } from '../cards/WebsiteCard';
import { GlobalSearch } from '../search/GlobalSearch';
import { FilterBar } from '../filters/FilterBar';
import { EmptyState } from '../common/EmptyState';

export const ExploreView: React.FC = () => {
  const { filteredBookmarks, allBookmarks, viewMode, resetFilters } = useBookmarks();

  return (
    <div className="animate-fade-in">
      {/* Title Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, margin: 0, letterSpacing: '-0.03em' }}>
          Explore Directory
        </h1>
        <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', marginTop: '0.4rem', marginBottom: 0, lineHeight: 1.6 }}>
          Search, filter, and open any of your {allBookmarks.length} bookmarked websites in seconds.
        </p>
      </div>

      {/* Global Search Box */}
      <GlobalSearch />

      {/* Filter Chips & Controls */}
      <FilterBar />

      {/* Results summary counter */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1.25rem',
          fontSize: '0.8125rem',
          color: 'var(--text-tertiary)',
        }}
      >
        <div>
          Showing{' '}
          <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
            {filteredBookmarks.length}
          </strong>{' '}
          of {allBookmarks.length} websites
        </div>
      </div>

      {/* Content Grid or List */}
      {filteredBookmarks.length === 0 ? (
        <EmptyState
          type="search"
          title="No Matching Websites Found"
          description="Try broadening your search query or removing active category and subcategory filters to see more results."
          actionLabel="Reset All Filters"
          onAction={resetFilters}
        />
      ) : (
        <div
          style={{
            display: viewMode === 'grid' ? 'grid' : 'flex',
            gridTemplateColumns:
              viewMode === 'grid'
                ? 'repeat(auto-fill, minmax(290px, 1fr))'
                : undefined,
            flexDirection: viewMode === 'list' ? 'column' : undefined,
            gap: '1.25rem',
          }}
        >
          {filteredBookmarks.map((bm) => (
            <WebsiteCard key={bm.id} bookmark={bm} viewMode={viewMode} />
          ))}
        </div>
      )}
    </div>
  );
};
