import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Search,
  X,
  Folder,
  Home,
  Compass,
  LayoutGrid,
  Heart,
  Clock,
  Sun,
  Moon,
  Trash2,
  HelpCircle,
  CornerDownLeft
} from 'lucide-react';
import { useBookmarks } from '../../context/BookmarkContext';
import { useTheme } from '../../context/ThemeContext';
import { searchBookmarks } from '../../utils/normalize';
import type { Bookmark, ActivePage } from '../../types/bookmark';
import { getWebsiteLogoUrl } from '../../utils/brandLogos';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenHelpModal: () => void;
}

type PaletteItemType = 'bookmark' | 'category' | 'nav' | 'action';

interface PaletteItem {
  id: string;
  type: PaletteItemType;
  title: string;
  subtitle: string;
  badge?: string;
  icon: React.ReactNode;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenHelpModal,
}) => {
  const {
    allBookmarks,
    categories,
    setActivePage,
    openBookmark,
    clearRecentHistory,
    resetFilters,
  } = useBookmarks();
  const { theme, toggleTheme } = useTheme();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const items = useMemo<PaletteItem[]>(() => {
    const list: PaletteItem[] = [];

    // 1. Navigation items
    const navOptions: { id: ActivePage; label: string; icon: React.ReactNode }[] = [
      { id: 'dashboard', label: 'Go to Dashboard', icon: <Home size={16} /> },
      { id: 'explore', label: 'Go to Explore Directory', icon: <Compass size={16} /> },
      { id: 'categories', label: 'Go to Categories', icon: <LayoutGrid size={16} /> },
      { id: 'favorites', label: 'Go to Favorites', icon: <Heart size={16} /> },
      { id: 'recent', label: 'Go to Recently Used', icon: <Clock size={16} /> },
    ];

    navOptions.forEach((nav) => {
      if (!query || nav.label.toLowerCase().includes(query.toLowerCase())) {
        list.push({
          id: `nav-${nav.id}`,
          type: 'nav',
          title: nav.label,
          subtitle: 'Navigation',
          icon: nav.icon,
          action: () => {
            setActivePage(nav.id);
            onClose();
          },
        });
      }
    });

    // 2. Categories
    categories.forEach((cat) => {
      if (!query || cat.name.toLowerCase().includes(query.toLowerCase())) {
        list.push({
          id: `cat-${cat.name}`,
          type: 'category',
          title: `Category: ${cat.name}`,
          subtitle: `${cat.count} tools available`,
          badge: 'Category',
          icon: <Folder size={16} style={{ color: 'var(--accent-primary)' }} />,
          action: () => {
            setActivePage('explore');
            onClose();
          },
        });
      }
    });

    // 3. Bookmarks (top 15 matches)
    const matchingBookmarks = searchBookmarks(allBookmarks, query).slice(0, 15);
    matchingBookmarks.forEach((bm: Bookmark) => {
      list.push({
        id: `bm-${bm.id}`,
        type: 'bookmark',
        title: bm.name,
        subtitle: `${bm.category} · ${bm.shortUseCase}`,
        badge: bm.subcategory,
        icon: (
          <img
            src={getWebsiteLogoUrl(bm)}
            alt=""
            style={{ width: 16, height: 16, borderRadius: 4 }}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        ),
        action: () => {
          openBookmark(bm);
          onClose();
        },
      });
    });

    // 4. Actions
    const actionOptions: {
      id: string;
      title: string;
      subtitle: string;
      icon: React.ReactNode;
      fn: () => void;
    }[] = [
      {
        id: 'act-theme',
        title: theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme',
        subtitle: 'Appearance',
        icon: theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />,
        fn: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: 'act-clear-recents',
        title: 'Clear Recently Opened History',
        subtitle: 'Privacy & History',
        icon: <Trash2 size={16} style={{ color: '#f87171' }} />,
        fn: () => {
          clearRecentHistory();
          onClose();
        },
      },
      {
        id: 'act-reset-filters',
        title: 'Reset All Active Filters',
        subtitle: 'Filters',
        icon: <LayoutGrid size={16} />,
        fn: () => {
          resetFilters();
          onClose();
        },
      },
      {
        id: 'act-help',
        title: 'View Shortcuts & Help',
        subtitle: 'Help',
        icon: <HelpCircle size={16} style={{ color: 'var(--accent-primary)' }} />,
        fn: () => {
          onClose();
          onOpenHelpModal();
        },
      },
    ];

    actionOptions.forEach((act) => {
      if (!query || act.title.toLowerCase().includes(query.toLowerCase())) {
        list.push({
          id: act.id,
          type: 'action',
          title: act.title,
          subtitle: act.subtitle,
          icon: act.icon,
          action: act.fn,
        });
      }
    });

    return list;
  }, [allBookmarks, categories, query, theme, setActivePage, openBookmark, toggleTheme, clearRecentHistory, resetFilters, onClose, onOpenHelpModal]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % items.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + items.length) % items.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (items[selectedIndex]) {
        items[selectedIndex].action();
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '10vh 1rem',
        background: 'rgba(0, 0, 0, 0.7)',
        backdropFilter: 'blur(8px)',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div
        className="animate-scale-up"
        style={{
          width: '100%',
          maxWidth: '640px',
          background: 'var(--bg-glass)',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--border-color-hover)',
          boxShadow: 'var(--shadow-xl), var(--border-shine)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          maxHeight: '75vh',
        }}
        onKeyDown={handleKeyDown}
      >
        {/* Input Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '1rem 1.25rem',
            borderBottom: '1px solid var(--border-color)',
            background: 'var(--bg-secondary)',
          }}
        >
          <Search size={20} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded={items.length > 0}
            aria-autocomplete="list"
            aria-controls="command-palette-listbox"
            aria-activedescendant={items[selectedIndex] ? `palette-item-${items[selectedIndex].id}` : undefined}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Type a command or search ${allBookmarks.length} websites...`}
            style={{
              flex: 1,
              border: 'none',
              background: 'transparent',
              color: 'var(--text-primary)',
              fontSize: '1rem',
              outline: 'none',
              fontFamily: 'inherit',
            }}
            aria-label="Search websites and commands"
          />
          <button
            onClick={onClose}
            aria-label="Close command palette"
            style={{
              padding: '0.25rem',
              color: 'var(--text-tertiary)',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* List Items */}
        <div
          id="command-palette-listbox"
          role="listbox"
          aria-label="Search results"
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '0.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.25rem',
          }}
        >
          {items.length === 0 ? (
            <div
              style={{
                padding: '3rem 1.5rem',
                textAlign: 'center',
                color: 'var(--text-tertiary)',
                fontSize: '0.875rem',
              }}
            >
              No matching websites or commands found.
            </div>
          ) : (
            items.map((item, index) => {
              const isSelected = index === selectedIndex;
              return (
                <div
                  id={`palette-item-${item.id}`}
                  key={item.id}
                  onClick={() => item.action()}
                  onMouseEnter={() => setSelectedIndex(index)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    background: isSelected ? 'var(--bg-card-active)' : 'transparent',
                    borderLeft: isSelected
                      ? '3px solid var(--accent-primary)'
                      : '3px solid transparent',
                    cursor: 'pointer',
                    transition: 'background 120ms ease',
                  }}
                  role="option"
                  aria-selected={isSelected}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
                    <div
                      style={{
                        width: '2rem',
                        height: '2rem',
                        borderRadius: '0.5rem',
                        background: 'var(--bg-pill)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--text-secondary)',
                        flexShrink: 0,
                      }}
                    >
                      {item.icon}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: '0.875rem',
                          fontWeight: isSelected ? 600 : 500,
                          color: 'var(--text-primary)',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {item.title}
                      </div>
                      <div
                        style={{
                          fontSize: '0.75rem',
                          color: 'var(--text-tertiary)',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {item.subtitle}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
                    {item.badge && (
                      <span
                        style={{
                          fontSize: '0.6875rem',
                          padding: '0.2rem 0.5rem',
                          borderRadius: 'var(--radius-sm)',
                          background: 'var(--bg-pill)',
                          color: 'var(--text-secondary)',
                          fontWeight: 500,
                        }}
                      >
                        {item.badge}
                      </span>
                    )}
                    {isSelected && (
                      <CornerDownLeft
                        size={14}
                        style={{ color: 'var(--text-tertiary)', marginLeft: '0.25rem' }}
                      />
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.625rem 1.25rem',
            background: 'var(--bg-secondary)',
            borderTop: '1px solid var(--border-color)',
            fontSize: '0.75rem',
            color: 'var(--text-tertiary)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span><kbd style={{ background: 'var(--bg-pill)', padding: '0.1rem 0.35rem', borderRadius: 4 }}>↑↓</kbd> navigate</span>
            <span><kbd style={{ background: 'var(--bg-pill)', padding: '0.1rem 0.35rem', borderRadius: 4 }}>Enter</kbd> open</span>
            <span><kbd style={{ background: 'var(--bg-pill)', padding: '0.1rem 0.35rem', borderRadius: 4 }}>Esc</kbd> close</span>
          </div>
          <div>{items.length} options</div>
        </div>
      </div>
    </div>
  );
};
