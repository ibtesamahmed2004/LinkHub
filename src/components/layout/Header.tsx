import React from 'react';
import { Search, Plus, Sun, Moon, Sparkles } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useBookmarks } from '../../context/BookmarkContext';

interface HeaderProps {
  onOpenCommandPalette: () => void;
  onOpenAddModal: () => void;
  onOpenHelpModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenCommandPalette,
  onOpenAddModal,
  onOpenHelpModal,
}) => {
  const { theme, toggleTheme } = useTheme();
  const { filters } = useBookmarks();

  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        padding: '0.875rem 1.75rem',
        background: 'var(--bg-glass)',
        borderBottom: '1px solid var(--border-color)',
        position: 'sticky',
        top: 0,
        zIndex: 40,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow: 'var(--border-shine)',
        transition: 'background-color var(--duration-normal) var(--ease-in-out)',
      }}
    >
      {/* Mobile-only brand mark */}
      <div
        className="hidden-desktop"
        style={{
          display: 'none',
          alignItems: 'center',
          gap: '0.5rem',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: '2rem',
            height: '2rem',
            borderRadius: '0.5rem',
            background: 'var(--accent-gradient)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
        </div>
      </div>
      {/* Search Input Bar with ⌘K Shortcut */}
      <div style={{ flex: 1, maxWidth: '580px', position: 'relative' }}>
        <div
          onClick={onOpenCommandPalette}
          className="search-input-wrapper"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.625rem 1rem',
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-input)',
            border: '1px solid var(--border-color)',
            color: 'var(--text-tertiary)',
            cursor: 'text',
            transition: 'border-color var(--transition-fast), box-shadow var(--transition-fast)',
            boxShadow: 'var(--shadow-sm)',
          }}
          role="button"
          tabIndex={0}
          aria-label="Search tools, categories, or use cases. Press Cmd+K or Ctrl+K"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenCommandPalette();
            }
          }}
        >
          <Search size={18} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
          <span style={{ flex: 1, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            {filters.searchQuery
              ? `Searching: "${filters.searchQuery}"`
              : 'Search tools, categories, or use cases...'}
          </span>
          <kbd
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '0.2rem 0.45rem',
              fontSize: '0.75rem',
              fontWeight: 600,
              color: 'var(--text-secondary)',
              background: 'var(--bg-pill)',
              border: '1px solid var(--border-color-hover)',
              borderRadius: '0.375rem',
              fontFamily: 'inherit',
            }}
          >
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Action Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button
          onClick={onOpenAddModal}
          className="btn-primary"
          style={{
            padding: '0.625rem 1.25rem',
            borderRadius: 'var(--radius-md)',
            fontWeight: 600,
            fontSize: '0.875rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
          aria-label="Add New Link"
        >
          <Plus size={18} />
          <span>Add New Link</span>
        </button>

        <button
          onClick={onOpenHelpModal}
          className="btn-secondary"
          style={{
            padding: '0.625rem 0.85rem',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.8125rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
          }}
          aria-label="Help and Shortcuts"
        >
          <Sparkles size={16} style={{ color: 'var(--accent-primary)' }} />
          <span className="hidden-mobile">Shortcuts</span>
        </button>

        <button
          onClick={toggleTheme}
          className="btn-icon"
          style={{
            width: '2.5rem',
            height: '2.5rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-color)',
            background: 'var(--bg-pill)',
            color: 'var(--text-primary)',
          }}
          aria-label={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
          title={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
};
