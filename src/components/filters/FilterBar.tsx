import React from 'react';
import { X, Heart, Clock, LayoutGrid, List } from 'lucide-react';
import { useBookmarks } from '../../context/BookmarkContext';
import { SortMenu } from './SortMenu';

export const FilterBar: React.FC = () => {
  const {
    filters,
    setFilters,
    resetFilters,
    categories,
    subcategories,
    viewMode,
    setViewMode,
  } = useBookmarks();

  const isFilterActive =
    filters.category ||
    filters.subcategory ||
    filters.tag ||
    filters.onlyFavorites ||
    filters.onlyRecent;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        marginBottom: '1.5rem',
      }}
    >
      {/* Primary Category Selector Pill Carousel */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          overflowX: 'auto',
          paddingBottom: '0.25rem',
        }}
      >
        <button
          onClick={() =>
            setFilters((prev) => ({ ...prev, category: '', subcategory: '' }))
          }
          style={{
            padding: '0.45rem 1rem',
            borderRadius: '9999px',
            fontSize: '0.8125rem',
            fontWeight: !filters.category ? 600 : 500,
            background: !filters.category ? 'var(--accent-gradient)' : 'var(--bg-pill)',
            color: !filters.category ? '#fff' : 'var(--text-secondary)',
            border: !filters.category
              ? '1px solid rgba(255, 255, 255, 0.28)'
              : '1px solid var(--border-color)',
            whiteSpace: 'nowrap',
            transition: 'all var(--transition-fast)',
            boxShadow: !filters.category ? 'var(--shadow-sm), var(--shadow-glow)' : 'var(--border-shine)',
          }}
        >
          All Categories
        </button>

        {categories.map((cat) => {
          const isActive =
            filters.category.toLowerCase() === cat.name.toLowerCase();
          return (
            <button
              key={cat.name}
              onClick={() =>
                setFilters((prev) => ({
                  ...prev,
                  category: isActive ? '' : cat.name,
                  subcategory: '', // reset subcat on cat switch
                }))
              }
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.45rem 0.9rem',
                borderRadius: '9999px',
                fontSize: '0.8125rem',
                fontWeight: isActive ? 600 : 500,
                background: isActive ? 'var(--accent-gradient)' : 'var(--bg-pill)',
                color: isActive ? '#fff' : 'var(--text-secondary)',
                border: isActive
                  ? '1px solid rgba(255, 255, 255, 0.28)'
                  : '1px solid var(--border-color)',
                whiteSpace: 'nowrap',
                transition: 'all var(--transition-fast)',
                boxShadow: isActive ? 'var(--shadow-sm), var(--shadow-glow)' : 'var(--border-shine)',
              }}
            >
              <span>{cat.name}</span>
              <span
                style={{
                  fontSize: '0.6875rem',
                  padding: '0.1rem 0.35rem',
                  borderRadius: '9999px',
                  background: isActive ? 'rgba(255, 255, 255, 0.25)' : 'var(--bg-card)',
                  color: isActive ? '#fff' : 'var(--text-tertiary)',
                }}
              >
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Secondary Controls Bar: Subcategory dropdown + Quick filter toggles + Sort Menu + View mode toggle */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          padding: '0.75rem 1rem',
          borderRadius: 'var(--radius-lg)',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.625rem' }}>
          {/* Subcategory Select */}
          {subcategories.length > 0 && (
            <select
              value={filters.subcategory}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, subcategory: e.target.value }))
              }
              aria-label="Filter by subcategory"
              style={{
                padding: '0.45rem 0.75rem',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-input)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-color)',
                fontSize: '0.8125rem',
                outline: 'none',
              }}
            >
              <option value="">All Subcategories</option>
              {subcategories.map((sc) => (
                <option key={sc} value={sc}>
                  {sc}
                </option>
              ))}
            </select>
          )}

          {/* Favorites filter toggle */}
          <button
            onClick={() =>
              setFilters((prev) => ({ ...prev, onlyFavorites: !prev.onlyFavorites }))
            }
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.45rem 0.85rem',
              borderRadius: 'var(--radius-md)',
              background: filters.onlyFavorites
                ? 'rgba(244, 63, 94, 0.15)'
                : 'var(--bg-pill)',
              color: filters.onlyFavorites ? '#f43f5e' : 'var(--text-secondary)',
              border: filters.onlyFavorites
                ? '1px solid rgba(244, 63, 94, 0.4)'
                : '1px solid var(--border-color)',
              fontSize: '0.8125rem',
              fontWeight: filters.onlyFavorites ? 600 : 500,
              transition: 'all var(--transition-fast)',
            }}
            aria-pressed={filters.onlyFavorites}
          >
            <Heart size={15} fill={filters.onlyFavorites ? 'currentColor' : 'none'} />
            <span>Favorites</span>
          </button>

          {/* Recently Opened filter toggle */}
          <button
            onClick={() =>
              setFilters((prev) => ({ ...prev, onlyRecent: !prev.onlyRecent }))
            }
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.45rem 0.85rem',
              borderRadius: 'var(--radius-md)',
              background: filters.onlyRecent
                ? 'rgba(139, 92, 246, 0.15)'
                : 'var(--bg-pill)',
              color: filters.onlyRecent
                ? 'var(--accent-primary)'
                : 'var(--text-secondary)',
              border: filters.onlyRecent
                ? '1px solid rgba(139, 92, 246, 0.4)'
                : '1px solid var(--border-color)',
              fontSize: '0.8125rem',
              fontWeight: filters.onlyRecent ? 600 : 500,
              transition: 'all var(--transition-fast)',
            }}
            aria-pressed={filters.onlyRecent}
          >
            <Clock size={15} />
            <span>Recently Opened</span>
          </button>

          {/* Reset Filters button if any filter is active */}
          {isFilterActive && (
            <button
              onClick={resetFilters}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.45rem 0.85rem',
                borderRadius: 'var(--radius-md)',
                background: 'transparent',
                color: '#f87171',
                fontSize: '0.8125rem',
                fontWeight: 600,
                border: '1px dashed rgba(248, 113, 113, 0.4)',
              }}
              aria-label="Reset all filters"
            >
              <X size={15} />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Right side: Sort Menu & View Mode Switcher */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <SortMenu />

          {/* Grid / List View switch */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              background: 'var(--bg-input)',
              borderRadius: 'var(--radius-md)',
              padding: '0.2rem',
              border: '1px solid var(--border-color)',
            }}
          >
            <button
              onClick={() => setViewMode('grid')}
              style={{
                padding: '0.35rem 0.5rem',
                borderRadius: 'var(--radius-sm)',
                background: viewMode === 'grid' ? 'var(--bg-card)' : 'transparent',
                color: viewMode === 'grid' ? 'var(--text-primary)' : 'var(--text-tertiary)',
                boxShadow: viewMode === 'grid' ? 'var(--shadow-sm)' : 'none',
              }}
              aria-label="Grid View"
              aria-pressed={viewMode === 'grid'}
              title="Grid View"
            >
              <LayoutGrid size={16} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              style={{
                padding: '0.35rem 0.5rem',
                borderRadius: 'var(--radius-sm)',
                background: viewMode === 'list' ? 'var(--bg-card)' : 'transparent',
                color: viewMode === 'list' ? 'var(--text-primary)' : 'var(--text-tertiary)',
                boxShadow: viewMode === 'list' ? 'var(--shadow-sm)' : 'none',
              }}
              aria-label="List View"
              aria-pressed={viewMode === 'list'}
              title="List View"
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
