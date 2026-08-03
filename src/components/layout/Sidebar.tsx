import React, { useState, useEffect, useRef } from 'react';
import {
  Home,
  Compass,
  LayoutGrid,
  Heart,
  Folder,
  Clock,
  PlusCircle,
  Settings,
  Sparkles,
  ChevronDown,
  Crown,
  ChevronRight,
  User,
  Keyboard,
  LogOut
} from 'lucide-react';
import { useBookmarks } from '../../context/BookmarkContext';
import { useToast } from '../../context/ToastContext';
import type { ActivePage } from '../../types/bookmark';
import { PremiumModal } from '../modals/PremiumModal';
import { useUserDisplayName } from '../../utils/normalize';

interface SidebarProps {
  onOpenAddModal: () => void;
  onOpenHelpModal?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onOpenAddModal, onOpenHelpModal }) => {
  const { activePage, setActivePage, allBookmarks, collections } = useBookmarks();
  const { displayName, updateDisplayName } = useUserDisplayName();
  const { showToast } = useToast();
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
    };
    if (showProfileMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showProfileMenu]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowProfileMenu(false);
      }
    };
    if (showProfileMenu) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [showProfileMenu]);

  const favCount = allBookmarks.filter((b) => b.isFavorite).length;
  const recentCount = allBookmarks.filter((b) => b.lastOpenedAt !== null).length;

  const navItems: {
    id: ActivePage;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <Home size={18} /> },
    { id: 'explore', label: 'Explore', icon: <Compass size={18} /> },
    { id: 'categories', label: 'Categories', icon: <LayoutGrid size={18} /> },
    { id: 'favorites', label: 'Favorites', icon: <Heart size={18} />, badge: favCount },
    { id: 'collections', label: 'Collections', icon: <Folder size={18} />, badge: collections.length },
    { id: 'recent', label: 'Recent', icon: <Clock size={18} />, badge: recentCount },
  ];

  return (
    <aside
      style={{
        width: '260px',
        height: '100vh',
        background: 'var(--bg-secondary)',
        borderRight: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        padding: '1.5rem 1rem 1rem 1.25rem',
        position: 'sticky',
        top: 0,
        flexShrink: 0,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        zIndex: 20,
        overflowY: 'auto',
        transition: 'background-color var(--duration-normal) var(--ease-in-out)',
      }}
      aria-label="Sidebar Navigation"
    >
      {/* Brand Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          marginBottom: '2rem',
          paddingLeft: '0.5rem',
        }}
      >
        <div
          style={{
            width: '2.5rem',
            height: '2.5rem',
            borderRadius: '0.75rem',
            background: 'var(--accent-gradient)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-glow)',
            color: '#fff',
            fontWeight: 700,
            fontSize: '1.25rem',
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
        </div>
        <div>
          <h1 style={{ fontSize: '1.125rem', fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>
            LinkHub
          </h1>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', margin: 0 }}>
            Your Intelligent Link Manager
          </p>
        </div>
      </div>

      {/* Main Navigation Items */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', flex: 1 }}>
        {navItems.map((item) => {
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 1rem',
                borderRadius: '0.75rem',
                background: isActive ? 'var(--badge-ai-bg)' : 'transparent',
                color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                fontWeight: isActive ? 600 : 500,
                fontSize: '0.875rem',
                border: isActive ? '1px solid var(--badge-ai-border)' : '1px solid transparent',
                transition: 'all var(--transition-fast)',
                boxShadow: isActive ? '0 2px 12px rgba(56, 189, 248, 0.12), var(--border-shine)' : 'none',
              }}
              aria-current={isActive ? 'page' : undefined}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)' }}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </div>
              {typeof item.badge === 'number' && item.badge > 0 && (
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    padding: '0.125rem 0.45rem',
                    borderRadius: '9999px',
                    background: isActive
                      ? 'var(--badge-ai-border)'
                      : 'var(--bg-pill)',
                    color: isActive ? 'var(--accent-primary)' : 'var(--text-tertiary)',
                  }}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        {/* MANAGE Section */}
        <div style={{ marginTop: '1.5rem', marginBottom: '0.35rem', paddingLeft: '0.75rem' }}>
          <span
            style={{
              fontSize: '0.6875rem',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--text-tertiary)',
            }}
          >
            MANAGE
          </span>
        </div>
        <button
          onClick={onOpenAddModal}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.75rem 1rem',
            borderRadius: '0.75rem',
            color: 'var(--text-secondary)',
            fontWeight: 500,
            fontSize: '0.875rem',
            transition: 'all var(--transition-fast)',
          }}
        >
          <PlusCircle size={18} style={{ color: 'var(--accent-primary)' }} />
          <span>Add New Link</span>
        </button>

        {/* SETTINGS Section */}
        <div style={{ marginTop: '1rem', marginBottom: '0.35rem', paddingLeft: '0.75rem' }}>
          <span
            style={{
              fontSize: '0.6875rem',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--text-tertiary)',
            }}
          >
            SETTINGS
          </span>
        </div>
        <button
          onClick={onOpenHelpModal}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.75rem 1rem',
            borderRadius: '0.75rem',
            color: 'var(--text-secondary)',
            fontWeight: 500,
            fontSize: '0.875rem',
            transition: 'all var(--transition-fast)',
          }}
        >
          <Settings size={18} style={{ color: 'var(--text-tertiary)' }} />
          <span>Settings</span>
        </button>
      </nav>

      {/* Quick Tip Card matching UI reference */}
      <div
        style={{
          padding: '0.875rem 1rem',
          borderRadius: '0.875rem',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          marginBottom: '1rem',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
          <Sparkles size={15} style={{ color: 'var(--accent-primary)' }} />
          <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            Quick Tip
          </span>
        </div>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.4 }}>
          Press <kbd style={{ background: 'var(--bg-pill)', padding: '0.1rem 0.35rem', borderRadius: '0.25rem' }}>⌘K</kbd> anytime to search links quickly
        </p>
      </div>

      {/* Standalone LinkHub Pro CTA Button (Zero Collision with Name) */}
      <button
        type="button"
        onClick={() => setShowPremiumModal(true)}
        aria-label="View LinkHub Pro Premium Membership Details"
        className="premium-cta-btn"
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', minWidth: 0 }}>
          <div
            style={{
              width: '2rem',
              height: '2rem',
              borderRadius: '0.5rem',
              background: 'rgba(251, 191, 36, 0.2)',
              color: '#fbbf24',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Crown size={17} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#fbbf24', lineHeight: 1.2 }}>
              LinkHub Pro 👑
            </div>
            <div style={{ fontSize: '0.6875rem', color: 'var(--text-secondary)', marginTop: '0.1rem' }}>
              All Features Unlocked
            </div>
          </div>
        </div>
        <ChevronRight size={16} style={{ color: '#fbbf24', flexShrink: 0 }} />
      </button>

      {/* Standalone User Profile Footer (Completely Separate Element) */}
      <div
        ref={profileMenuRef}
        style={{
          position: 'relative',
          flexShrink: 0,
        }}
      >
        {/* User Profile Menu Popover */}
        {showProfileMenu && (
          <div
            className="animate-scale-up"
            style={{
              position: 'absolute',
              bottom: 'calc(100% + 0.65rem)',
              left: 0,
              right: 0,
              background: 'var(--bg-glass)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-color-hover)',
              boxShadow: 'var(--shadow-xl), var(--shadow-glow), var(--border-shine)',
              padding: '0.5rem',
              zIndex: 100,
              display: 'flex',
              flexDirection: 'column',
              gap: '0.25rem',
            }}
          >
            {/* Header info card inside menu */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.5rem 0.625rem',
                borderBottom: '1px solid var(--border-color)',
                marginBottom: '0.25rem',
              }}
            >
              <div
                style={{
                  width: '2rem',
                  height: '2rem',
                  borderRadius: '9999px',
                  background: 'var(--accent-gradient)',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  flexShrink: 0,
                }}
              >
                {displayName.split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase() || 'LH'}
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {displayName}
                </div>
                <div style={{ fontSize: '0.6875rem', color: '#fbbf24', display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 500 }}>
                  <Crown size={12} />
                  <span>Pro Subscriber</span>
                </div>
              </div>
            </div>

            {/* Menu Items */}
            <button
              onClick={() => {
                setShowProfileMenu(false);
                if (onOpenHelpModal) onOpenHelpModal();
              }}
              className="sidebar-nav-item"
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                padding: '0.55rem 0.7rem',
                borderRadius: 'var(--radius-md)',
                background: 'transparent',
                border: 'none',
                color: 'var(--text-primary)',
                fontSize: '0.8125rem',
                fontWeight: 500,
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all var(--transition-fast)',
              }}
            >
              <User size={16} style={{ color: 'var(--accent-primary)' }} />
              <span>Edit Profile Name</span>
            </button>

            <button
              onClick={() => {
                setShowProfileMenu(false);
                setShowPremiumModal(true);
              }}
              className="sidebar-nav-item"
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                padding: '0.55rem 0.7rem',
                borderRadius: 'var(--radius-md)',
                background: 'transparent',
                border: 'none',
                color: 'var(--text-primary)',
                fontSize: '0.8125rem',
                fontWeight: 500,
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all var(--transition-fast)',
              }}
            >
              <Crown size={16} style={{ color: '#fbbf24' }} />
              <span>Pro Membership</span>
            </button>

            <button
              onClick={() => {
                setShowProfileMenu(false);
                if (onOpenHelpModal) onOpenHelpModal();
              }}
              className="sidebar-nav-item"
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                padding: '0.55rem 0.7rem',
                borderRadius: 'var(--radius-md)',
                background: 'transparent',
                border: 'none',
                color: 'var(--text-primary)',
                fontSize: '0.8125rem',
                fontWeight: 500,
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all var(--transition-fast)',
              }}
            >
              <Keyboard size={16} style={{ color: 'var(--text-tertiary)' }} />
              <span>Keyboard Shortcuts</span>
            </button>

            <div style={{ height: '1px', background: 'var(--border-color)', margin: '0.2rem 0' }} />

            <button
              onClick={() => {
                setShowProfileMenu(false);
                updateDisplayName('LinkHub Member');
                showToast('Signed out of user profile. Switched to guest member.', 'info');
              }}
              className="sidebar-nav-item"
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                padding: '0.55rem 0.7rem',
                borderRadius: 'var(--radius-md)',
                background: 'transparent',
                border: 'none',
                color: 'var(--text-secondary)',
                fontSize: '0.8125rem',
                fontWeight: 500,
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all var(--transition-fast)',
              }}
            >
              <LogOut size={16} style={{ color: 'var(--text-tertiary)' }} />
              <span>Sign Out Profile</span>
            </button>
          </div>
        )}

        {/* Clickable Footer Bar */}
        <button
          onClick={() => setShowProfileMenu((prev) => !prev)}
          aria-expanded={showProfileMenu}
          aria-label="User profile menu"
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.75rem 0.875rem',
            borderRadius: '0.75rem',
            background: showProfileMenu ? 'var(--bg-card-hover)' : 'var(--bg-secondary)',
            border: showProfileMenu ? '1px solid var(--accent-primary)' : '1px solid var(--border-color)',
            minHeight: '44px',
            cursor: 'pointer',
            transition: 'all var(--transition-fast)',
            textAlign: 'left',
          }}
          className="hover-glow"
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
            <div
              style={{
                width: '2.25rem',
                height: '2.25rem',
                borderRadius: '9999px',
                background: 'var(--accent-gradient)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: '0.875rem',
                flexShrink: 0,
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              {displayName.split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase() || 'LH'}
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {displayName}
              </div>
              <div style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>
                Pro Member
              </div>
            </div>
          </div>
          <ChevronDown
            size={16}
            style={{
              color: 'var(--text-tertiary)',
              flexShrink: 0,
              transform: showProfileMenu ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform var(--transition-fast)',
            }}
          />
        </button>
      </div>

      <PremiumModal
        isOpen={showPremiumModal}
        onClose={() => setShowPremiumModal(false)}
      />
    </aside>
  );
};
