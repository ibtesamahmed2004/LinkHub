import React from 'react';
import { Heart, ExternalLink, Copy, Check } from 'lucide-react';
import type { Bookmark } from '../../types/bookmark';
import { useBookmarks } from '../../context/BookmarkContext';
import { useToast } from '../../context/ToastContext';
import { getCategoryBadgeClass, isSafeHttpUrl } from '../../utils/normalize';
import { getWebsiteLogoUrl, getCleanDomain } from '../../utils/brandLogos';

interface WebsiteCardProps {
  bookmark: Bookmark;
  viewMode?: 'grid' | 'list';
}

export const WebsiteCard: React.FC<WebsiteCardProps> = React.memo(({
  bookmark,
  viewMode = 'grid',
}) => {
  const { toggleFavorite, openBookmark, setSelectedBookmark } = useBookmarks();
  const { showToast } = useToast();
  const [copied, setCopied] = React.useState(false);
  const [fallbackIndex, setFallbackIndex] = React.useState(0);
  const [hasImageError, setHasImageError] = React.useState(false);
  const copyTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  React.useEffect(() => {
    setFallbackIndex(0);
    setHasImageError(false);
  }, [bookmark.id, bookmark.favicon]);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(bookmark.officialUrl).then(() => {
      setCopied(true);
      showToast('Link copied to clipboard', 'success');
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    }).catch(() => {
      showToast('Failed to copy link', 'error');
    });
  };

  const handleOpen = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isSafeHttpUrl(bookmark.officialUrl)) {
      showToast('Blocked unsafe URL scheme (security protection)', 'error');
      return;
    }
    openBookmark(bookmark);
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(bookmark.id);
  };

  const handleCardClick = () => setSelectedBookmark(bookmark);

  const handleCardKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelectedBookmark(bookmark);
    }
  };

  const badgeClass = getCategoryBadgeClass(bookmark.category);
  const domain = getCleanDomain(bookmark.officialUrl);

  const primaryLogo = getWebsiteLogoUrl(bookmark);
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

  // ─── LIST ROW ──────────────────────────────────────────────────────────────
  if (viewMode === 'list') {
    return (
      <div
        onClick={handleCardClick}
        onKeyDown={handleCardKeyDown}
        className="card-interactive"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.875rem 1.25rem',
          borderRadius: 'var(--radius-lg)',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          cursor: 'pointer',
          gap: '1rem',
          boxShadow: 'var(--shadow-sm), var(--border-shine)',
        }}
        role="button"
        tabIndex={0}
        aria-label={`View details for ${bookmark.name}`}
      >
        {/* Left: official website logo + info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1, minWidth: 0 }}>
          <div
            style={{
              width: '2.6rem',
              height: '2.6rem',
              borderRadius: '0.625rem',
              background: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              overflow: 'hidden',
              border: '1px solid rgba(15, 23, 42, 0.12)',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.12), inset 0 1px 0 0 rgba(255, 255, 255, 1)',
              padding: '0.25rem',
            }}
            title={`${bookmark.name} Official Logo`}
          >
            {hasImageError ? (
              <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                {bookmark.name.charAt(0).toUpperCase()}
              </span>
            ) : (
              <img
                src={logoSrc}
                alt={`${bookmark.name} logo`}
                loading="lazy"
                decoding="async"
                width={24}
                height={24}
                className="favicon-img-sm"
                onError={handleImageError}
              />
            )}
          </div>

          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                {bookmark.name}
              </span>
              <span className={`badge-chip ${badgeClass}`}>{bookmark.subcategory}</span>
            </div>
            <p
              style={{
                fontSize: '0.8125rem',
                color: 'var(--text-secondary)',
                margin: 0,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {bookmark.shortUseCase}
            </p>
          </div>
        </div>

        {/* Right: actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
          <button
            onClick={handleFavorite}
            aria-label={bookmark.isFavorite ? 'Remove favorite' : 'Add favorite'}
            style={{
              padding: '0.5rem',
              borderRadius: 'var(--radius-md)',
              color: bookmark.isFavorite ? '#f43f5e' : 'var(--text-tertiary)',
              background: bookmark.isFavorite ? 'rgba(244, 63, 94, 0.12)' : 'transparent',
              transition: 'all var(--transition-fast)',
            }}
          >
            <Heart size={18} fill={bookmark.isFavorite ? 'currentColor' : 'none'} />
          </button>

          <button
            onClick={handleCopy}
            aria-label="Copy website URL"
            style={{
              padding: '0.5rem',
              borderRadius: 'var(--radius-md)',
              color: copied ? '#34d399' : 'var(--text-tertiary)',
              background: copied ? 'rgba(52, 211, 153, 0.15)' : 'transparent',
              transition: 'all var(--transition-fast)',
            }}
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
          </button>

          <button
            onClick={handleOpen}
            aria-label={`Open ${bookmark.name} website in new tab`}
            className="btn-primary"
            style={{ padding: '0.45rem 0.85rem', borderRadius: 'var(--radius-md)', fontSize: '0.8125rem', fontWeight: 600 }}
          >
            <span>Open</span>
            <ExternalLink size={15} />
          </button>
        </div>
      </div>
    );
  }

  // ─── GRID CARD ─────────────────────────────────────────────────────────────
  return (
    <div
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
      className="card-interactive"
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '1.35rem',
        borderRadius: 'var(--radius-lg)',
        background: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        cursor: 'pointer',
        position: 'relative',
        boxShadow: 'var(--shadow-sm), var(--border-shine)',
        minHeight: '200px',
      }}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${bookmark.name}`}
    >
      {/* Top: official logo + name + favorite */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '0.875rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div
            style={{
              width: '3.1rem',
              height: '3.1rem',
              borderRadius: '0.75rem',
              background: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.15), inset 0 1px 0 0 rgba(255, 255, 255, 1)',
              flexShrink: 0,
              border: '1px solid rgba(15, 23, 42, 0.12)',
              padding: '0.35rem',
            }}
            title={`${bookmark.name} Official Logo`}
          >
            {hasImageError ? (
              <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                {bookmark.name.charAt(0).toUpperCase()}
              </span>
            ) : (
              <img
                src={logoSrc}
                alt={`${bookmark.name} logo`}
                loading="lazy"
                decoding="async"
                width={28}
                height={28}
                className="favicon-img"
                onError={handleImageError}
              />
            )}
          </div>
          <div style={{ minWidth: 0 }}>
            <h3
              style={{
                fontSize: '1rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
                margin: 0,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                maxWidth: '160px',
              }}
            >
              {bookmark.name}
            </h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', display: 'block', marginTop: '0.1rem' }}>
              {domain}
            </span>
          </div>
        </div>

        <button
          onClick={handleFavorite}
          aria-label={bookmark.isFavorite ? 'Remove favorite' : 'Add favorite'}
          style={{
            padding: '0.45rem',
            borderRadius: 'var(--radius-md)',
            color: bookmark.isFavorite ? '#f43f5e' : 'var(--text-tertiary)',
            background: bookmark.isFavorite ? 'rgba(244, 63, 94, 0.12)' : 'transparent',
            transition: 'all var(--transition-fast)',
            flexShrink: 0,
          }}
        >
          <Heart size={18} fill={bookmark.isFavorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Middle: badge + use case */}
      <div style={{ marginBottom: '1.15rem', flex: 1 }}>
        <div style={{ marginBottom: '0.5rem' }}>
          <span className={`badge-chip ${badgeClass}`}>{bookmark.subcategory}</span>
        </div>
        <p
          style={{
            fontSize: '0.8125rem',
            color: 'var(--text-secondary)',
            margin: 0,
            lineHeight: 1.45,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {bookmark.shortUseCase}
        </p>
      </div>

      {/* Bottom: actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginTop: 'auto' }}>
        <button
          onClick={handleOpen}
          aria-label={`Open ${bookmark.name} website`}
          className="btn-primary"
          style={{ flex: 1, padding: '0.55rem 1rem', borderRadius: 'var(--radius-md)', fontSize: '0.8125rem', fontWeight: 600 }}
        >
          <span>Open Website</span>
          <ExternalLink size={15} />
        </button>

        <button
          onClick={handleCopy}
          aria-label="Copy link URL"
          style={{
            padding: '0.55rem 0.75rem',
            borderRadius: 'var(--radius-md)',
            background: copied ? 'rgba(52, 211, 153, 0.15)' : 'var(--bg-pill)',
            color: copied ? '#34d399' : 'var(--text-secondary)',
            border: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all var(--transition-fast)',
          }}
          title="Copy Link"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
        </button>
      </div>
    </div>
  );
});

WebsiteCard.displayName = 'WebsiteCard';
