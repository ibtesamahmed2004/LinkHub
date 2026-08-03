import React from 'react';
import { Home, Compass, LayoutGrid, Heart, Clock } from 'lucide-react';
import { useBookmarks } from '../../context/BookmarkContext';
import type { ActivePage } from '../../types/bookmark';

export const MobileNavigation: React.FC = () => {
  const { activePage, setActivePage } = useBookmarks();

  const navItems: {
    id: ActivePage;
    label: string;
    icon: React.ReactNode;
  }[] = [
    { id: 'dashboard', label: 'Home', icon: <Home size={20} /> },
    { id: 'explore', label: 'Explore', icon: <Compass size={20} /> },
    { id: 'categories', label: 'Categories', icon: <LayoutGrid size={20} /> },
    { id: 'favorites', label: 'Favorites', icon: <Heart size={20} /> },
    { id: 'recent', label: 'Recent', icon: <Clock size={20} /> },
  ];

  return (
    <nav
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: '68px',
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        padding: '0 0.5rem',
        zIndex: 50,
        backdropFilter: 'blur(12px)',
      }}
      aria-label="Mobile Navigation Bar"
    >
      {navItems.map((item) => {
        const isActive = activePage === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.25rem',
              padding: '0.35rem 0.75rem',
              borderRadius: '0.625rem',
              color: isActive ? 'var(--accent-primary)' : 'var(--text-tertiary)',
              fontWeight: isActive ? 600 : 500,
              fontSize: '0.6875rem',
              background: isActive ? 'var(--bg-pill)' : 'transparent',
              transition: 'all var(--transition-fast)',
            }}
            aria-current={isActive ? 'page' : undefined}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
