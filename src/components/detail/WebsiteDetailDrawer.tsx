import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  ExternalLink,
  Copy,
  Check,
  Heart,
  FolderPlus
} from 'lucide-react';
import { useBookmarks } from '../../context/BookmarkContext';
import { useToast } from '../../context/ToastContext';
import { getCategoryBadgeClass, isSafeHttpUrl } from '../../utils/normalize';
import { getWebsiteLogoUrl, getCleanDomain } from '../../utils/brandLogos';

export const WebsiteDetailDrawer: React.FC = () => {
  const {
    selectedBookmark,
    setSelectedBookmark,
    openBookmark,
    toggleFavorite,
    collections,
    addToCollection,
  } = useBookmarks();
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const [showColMenu, setShowColMenu] = useState(false);
  const [fallbackIndex, setFallbackIndex] = useState(0);
  const [hasImageError, setHasImageError] = useState(false);
  const colMenuRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  // Close drawer on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedBookmark(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [setSelectedBookmark]);

  // Close collection dropdown on outside click
  useEffect(() => {
    if (!showColMenu) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (colMenuRef.current && !colMenuRef.current.contains(e.target as Node)) {
        setShowColMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showColMenu]);

  useEffect(() => {
    setFallbackIndex(0);
    setHasImageError(false);
  }, [selectedBookmark?.id, selectedBookmark?.favicon]);

  if (!selectedBookmark) return null;

  const bm = selectedBookmark;
  const badgeClass = getCategoryBadgeClass(bm.category);
  const domain = getCleanDomain(bm.officialUrl);

  const primaryLogo = getWebsiteLogoUrl(bm);
  const fallbacks = [
    primaryLogo,
    `https://www.google.com/s2/favicons?domain=${domain}&sz=128`,
    `https://icons.duckduckgo.com/ip3/${domain}.ico`,
    `https://${domain}/favicon.ico`,
  ];
  const logoSrc = fallbacks[Math.min(fallbackIndex, fallbacks.length - 1)];

  const handleImageError = () => {
    if (fallbackIndex < fallbacks.length - 1) {
      setFallbackIndex((prev) => prev + 1);
    } else {
      setHasImageError(true);
    }
  };

  const handleOpen = () => {
    if (!isSafeHttpUrl(bm.officialUrl)) {
      showToast('Blocked unsafe URL scheme (security protection)', 'error');
      return;
    }
    openBookmark(bm);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(bm.officialUrl).then(() => {
      setCopied(true);
      showToast('Link copied to clipboard', 'success');
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    }).catch(() => {
      showToast('Failed to copy link', 'error');
    });
  };

  return (
    <>
      {/* Backdrop overlay */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.65)',
          backdropFilter: 'blur(6px)',
          zIndex: 80,
        }}
        onClick={() => setSelectedBookmark(null)}
        role="button"
        tabIndex={-1}
        aria-label="Close details panel"
      />

      {/* Slide-in Drawer Pane */}
      <aside
        className="animate-slide-right"
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          width: '100%',
          maxWidth: '440px',
          background: 'var(--bg-glass)',
          borderLeft: '1px solid var(--border-color-hover)',
          boxShadow: 'var(--shadow-xl), var(--border-shine)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          zIndex: 90,
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto',
          padding: '1.75rem 1.75rem',
        }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
      >
        {/* Header bar: Close button */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', marginBottom: '1.25rem' }}>
          <button
            onClick={() => setSelectedBookmark(null)}
            aria-label="Close details panel"
            style={{
              padding: '0.45rem',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-pill)',
              color: 'var(--text-secondary)',
              border: '1px solid var(--border-color)',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Icon & Title Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <div
            style={{
              width: '3.5rem',
              height: '3.5rem',
              borderRadius: '1rem',
              background: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              padding: '0.4rem',
            }}
            title={`${bm.name} Official Logo`}
          >
            {hasImageError ? (
              <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                {bm.name.charAt(0).toUpperCase()}
              </span>
            ) : (
              <img
                src={logoSrc}
                alt={`${bm.name} logo`}
                loading="lazy"
                decoding="async"
                width={36}
                height={36}
                className="favicon-img-lg"
                onError={handleImageError}
              />
            )}
          </div>
          <div>
            <h2 id="drawer-title" style={{ fontSize: '1.375rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
              {bm.name}
            </h2>
            <div style={{ marginTop: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className={`badge-chip ${badgeClass}`}>{bm.subcategory}</span>
            </div>
          </div>
        </div>

        {/* Description paragraph */}
        <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
          {bm.description}
        </p>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.75rem' }}>
          {bm.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: '0.75rem',
                padding: '0.25rem 0.65rem',
                borderRadius: '9999px',
                background: 'var(--bg-pill)',
                color: 'var(--text-tertiary)',
                fontWeight: 500,
              }}
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Primary Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
          <button
            onClick={handleOpen}
            className="btn-primary"
            style={{
              flex: 1,
              padding: '0.75rem 1.25rem',
              fontSize: '0.9375rem',
              fontWeight: 600,
              borderRadius: 'var(--radius-md)',
            }}
          >
            <span>Open Website</span>
            <ExternalLink size={18} />
          </button>

          <button
            onClick={handleCopy}
            className="btn-secondary"
            style={{
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.875rem',
            }}
          >
            {copied ? <Check size={18} style={{ color: '#34d399' }} /> : <Copy size={18} />}
            <span>{copied ? 'Copied' : 'Copy Link'}</span>
          </button>
        </div>

        {/* Link Information Card */}
        <div
          style={{
            padding: '1.25rem',
            borderRadius: 'var(--radius-lg)',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            marginBottom: '1.5rem',
          }}
        >
          <h3 style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: '1rem' }}>
            Link Information
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>Official URL</span>
              <a
                href={bm.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '0.8125rem', color: 'var(--accent-primary)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.3rem' }}
              >
                <span>{bm.officialUrl.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]}</span>
                <ExternalLink size={13} />
              </a>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>Saved On</span>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>{bm.dateAdded ?? 'N/A'}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>Category</span>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>{bm.category}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>Use Case</span>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{bm.shortUseCase}</span>
            </div>
          </div>
        </div>

        {/* Actions Card */}
        <div
          style={{
            padding: '1.25rem',
            borderRadius: 'var(--radius-lg)',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
          }}
        >
          <h3 style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: '1rem' }}>
            Actions
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <button
              onClick={() => toggleFavorite(bm.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                background: bm.isFavorite ? 'rgba(244, 63, 94, 0.15)' : 'var(--bg-card)',
                color: bm.isFavorite ? '#f43f5e' : 'var(--text-primary)',
                border: '1px solid var(--border-color)',
                fontSize: '0.875rem',
                fontWeight: 500,
                transition: 'all var(--transition-fast)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                <Heart size={18} fill={bm.isFavorite ? 'currentColor' : 'none'} />
                <span>{bm.isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}</span>
              </div>
            </button>

            {/* Add to Collection selector */}
            <div style={{ position: 'relative' }} ref={colMenuRef}>
              <button
                onClick={() => setShowColMenu(!showColMenu)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  transition: 'all var(--transition-fast)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                  <FolderPlus size={18} style={{ color: 'var(--accent-primary)' }} />
                  <span>Add to Collection</span>
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>→</span>
              </button>

              {showColMenu && (
                <div
                  style={{
                    position: 'absolute',
                    top: '105%',
                    left: 0,
                    right: 0,
                    background: 'var(--bg-card)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color-hover)',
                    boxShadow: 'var(--shadow-lg)',
                    zIndex: 20,
                    padding: '0.45rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.25rem',
                  }}
                >
                  {collections.map((col) => {
                    const inCol = col.bookmarkIds.includes(bm.id);
                    return (
                      <button
                        key={col.id}
                        disabled={inCol}
                        onClick={() => {
                          addToCollection(col.id, bm.id);
                          setShowColMenu(false);
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.5rem 0.75rem',
                          borderRadius: 'var(--radius-sm)',
                          fontSize: '0.8125rem',
                          color: inCol ? 'var(--text-tertiary)' : 'var(--text-primary)',
                          background: 'transparent',
                        }}
                      >
                        <span>{col.name}</span>
                        {inCol && <Check size={14} style={{ color: '#34d399' }} />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
