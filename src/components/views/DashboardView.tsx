import React from 'react';
import {
  Link2,
  FolderOpen,
  Heart,
  Clock,
  ArrowRight,
  Sparkles,
  HelpCircle,
  ShieldCheck,
  Zap,
  FolderTree
} from 'lucide-react';
import { useBookmarks } from '../../context/BookmarkContext';
import { WebsiteCard } from '../cards/WebsiteCard';
import { getCategoryBadgeClass, useUserDisplayName } from '../../utils/normalize';

export const DashboardView: React.FC = () => {
  const {
    allBookmarks,
    categories,
    setActivePage,
    setFilters,
  } = useBookmarks();
  const { displayName } = useUserDisplayName();

  // Greeting time
  const hour = new Date().getHours();
  const greeting =
    hour < 12
      ? 'Good morning'
      : hour < 18
      ? 'Good afternoon'
      : 'Good evening';

  const favCount = React.useMemo(() => allBookmarks.filter((b) => b.isFavorite).length, [allBookmarks]);
  const recentCount = React.useMemo(() => allBookmarks.filter((b) => b.lastOpenedAt !== null).length, [allBookmarks]);

  // Top 6 categories
  const topCategories = React.useMemo(() => categories.slice(0, 6), [categories]);

  // Top 8 featured / frequent bookmarks sorted by usage and popularity
  const featuredBookmarks = React.useMemo(() => {
    return [...allBookmarks]
      .sort((a, b) => {
        const scoreB = (b.openCount * 15) + (b.popularityScore || 50);
        const scoreA = (a.openCount * 15) + (a.popularityScore || 50);
        return scoreB - scoreA;
      })
      .slice(0, 8);
  }, [allBookmarks]);

  const stats = React.useMemo(() => [
    {
      label: 'Total Links',
      value: allBookmarks.length.toString(),
      icon: <Link2 size={22} style={{ color: 'var(--badge-ai-text)' }} />,
      bg: 'var(--badge-ai-bg)',
      border: 'var(--badge-ai-border)',
      onClick: () => setActivePage('explore'),
    },
    {
      label: 'Categories',
      value: categories.length.toString(),
      icon: <FolderOpen size={22} style={{ color: 'var(--badge-dev-text)' }} />,
      bg: 'var(--badge-dev-bg)',
      border: 'var(--badge-dev-border)',
      onClick: () => setActivePage('categories'),
    },
    {
      label: 'Favorites',
      value: favCount.toString(),
      icon: <Heart size={22} style={{ color: 'var(--badge-design-text)' }} />,
      bg: 'var(--badge-design-bg)',
      border: 'var(--badge-design-border)',
      onClick: () => setActivePage('favorites'),
    },
    {
      label: 'Recently Used',
      value: recentCount.toString(),
      icon: <Clock size={22} style={{ color: 'var(--badge-edu-text)' }} />,
      bg: 'var(--badge-edu-bg)',
      border: 'var(--badge-edu-border)',
      onClick: () => setActivePage('recent'),
    },
  ], [allBookmarks.length, categories.length, favCount, recentCount, setActivePage]);

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
      {/* Welcome Banner */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem',
          padding: '2.25rem 2.75rem',
          borderRadius: 'var(--radius-xl)',
          background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.14) 0%, rgba(99, 102, 241, 0.12) 100%)',
          border: '1px solid rgba(56, 189, 248, 0.38)',
          boxShadow: 'var(--shadow-lg), var(--shadow-glow), var(--border-shine)',
          position: 'relative',
          overflow: 'hidden',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-primary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              INTELLIGENT WORKSPACE
            </span>
            <Sparkles size={14} style={{ color: '#fbbf24' }} />
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)', letterSpacing: '-0.03em' }}>
            {greeting}, {displayName}! 👋
          </h1>
          <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', marginTop: '0.4rem', marginBottom: 0, maxWidth: '640px', lineHeight: 1.6 }}>
            Find, understand, and open any of your bookmarked websites in seconds with instant debounced search and structured categorization.
          </p>
        </div>

        <button
          onClick={() => setActivePage('explore')}
          className="btn-primary"
          style={{
            padding: '0.75rem 1.65rem',
            fontSize: '0.9375rem',
            fontWeight: 600,
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-glow)',
          }}
        >
          <span>Explore Directory</span>
          <ArrowRight size={18} />
        </button>
      </div>

      {/* 4 Stats Cards matching user screenshot */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.25rem',
        }}
      >
        {stats.map((item) => (
          <div
            key={item.label}
            onClick={item.onClick}
            className="card-interactive"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '1.5rem 1.5rem',
              borderRadius: 'var(--radius-lg)',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              cursor: 'pointer',
              boxShadow: 'var(--shadow-sm)',
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                item.onClick();
              }
            }}
          >
            <div>
              <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                {item.value}
              </div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.2rem', fontWeight: 500 }}>
                {item.label}
              </div>
            </div>

            <div
              style={{
                width: '3.25rem',
                height: '3.25rem',
                borderRadius: '0.875rem',
                background: item.bg,
                border: `1px solid ${item.border}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {item.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Popular Categories Section */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div>
            <h2 style={{ fontSize: '1.375rem', fontWeight: 700, margin: 0 }}>
              Popular Categories
            </h2>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)', margin: 0, marginTop: '0.2rem' }}>
              Browse your links grouped by topic and purpose
            </p>
          </div>
          <button
            onClick={() => setActivePage('categories')}
            style={{
              fontSize: '0.875rem',
              color: 'var(--accent-primary)',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
            }}
          >
            <span>View all ({categories.length})</span>
            <ArrowRight size={16} />
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {topCategories.map((cat) => {
            const badgeClass = getCategoryBadgeClass(cat.name);
            return (
              <div
                key={cat.name}
                onClick={() => {
                  setFilters((prev) => ({ ...prev, category: cat.name, subcategory: '' }));
                  setActivePage('explore');
                }}
                className="card-interactive"
                style={{
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-lg)',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                }}
                role="button"
                tabIndex={0}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div
                    style={{
                      width: '2.75rem',
                      height: '2.75rem',
                      borderRadius: '0.75rem',
                      background: 'var(--bg-pill)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <FolderOpen size={20} style={{ color: 'var(--accent-primary)' }} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
                      {cat.name}
                    </h3>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                      {cat.count} {cat.count === 1 ? 'website' : 'websites'}
                    </span>
                  </div>
                </div>

                <span className={`badge-chip ${badgeClass}`}>
                  Explore →
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Featured & Frequently Opened Bookmarks Section */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div>
            <h2 style={{ fontSize: '1.375rem', fontWeight: 700, margin: 0 }}>
              Recently Added & Frequent Links
            </h2>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)', margin: 0, marginTop: '0.2rem' }}>
              Quick access to your most used daily websites
            </p>
          </div>
          <button
            onClick={() => setActivePage('explore')}
            style={{
              fontSize: '0.875rem',
              color: 'var(--accent-primary)',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
            }}
          >
            <span>View All {allBookmarks.length} Links</span>
            <ArrowRight size={16} />
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {featuredBookmarks.map((bm) => (
            <WebsiteCard key={bm.id} bookmark={bm} viewMode="grid" />
          ))}
        </div>
      </div>

      {/* Enterprise SEO Semantic Topical Authority & FAQ Section */}
      <section
        aria-labelledby="seo-faq-heading"
        style={{
          marginTop: '2.5rem',
          padding: '2rem',
          background: 'var(--bg-card)',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--border-color)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
          <HelpCircle size={20} style={{ color: 'var(--accent-primary)' }} />
          <div>
            <h2 id="seo-faq-heading" style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
              Frequently Asked Questions &amp; Semantic Discovery
            </h2>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)', margin: '0.2rem 0 0 0' }}>
              Authoritative guide to LinkHub architecture, debounced search, and topic clusters
            </p>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.25rem',
            marginTop: '1.25rem',
          }}
        >
          <article
            style={{
              padding: '1.25rem',
              borderRadius: 'var(--radius-lg)',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color-hover)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <Zap size={16} style={{ color: '#fbbf24' }} />
              <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
                What is LinkHub and how does it improve productivity?
              </h3>
            </div>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>
              LinkHub is an enterprise-grade intelligent bookmark manager and website directory platform that organizes your saved links with instant debounced search, tag indexing, and structured category silos.
            </p>
          </article>

          <article
            style={{
              padding: '1.25rem',
              borderRadius: 'var(--radius-lg)',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color-hover)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <Sparkles size={16} style={{ color: 'var(--accent-primary)' }} />
              <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
                How does LinkHub instant search and categorization work?
              </h3>
            </div>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>
              LinkHub features 150ms debounced search across bookmark titles, URLs, tags, and category metadata, enabling sub-second link retrieval and zero-latency topic cluster filtering.
            </p>
          </article>

          <article
            style={{
              padding: '1.25rem',
              borderRadius: 'var(--radius-lg)',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color-hover)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <ShieldCheck size={16} style={{ color: '#34d399' }} />
              <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
                Is my bookmark data private and secure in LinkHub?
              </h3>
            </div>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>
              Yes, LinkHub operates with a privacy-first architecture using encrypted local browser storage, zero third-party tracking, strict Content Security Policy (CSP), and automatic XSS sanitization.
            </p>
          </article>

          <article
            style={{
              padding: '1.25rem',
              borderRadius: 'var(--radius-lg)',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color-hover)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <FolderTree size={16} style={{ color: '#a855f7' }} />
              <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
                Can I organize links into topic clusters and custom collections?
              </h3>
            </div>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>
              Yes, LinkHub supports hierarchical silo architecture, category taxonomy, and curated link collections to streamline information architecture and workflow efficiency.
            </p>
          </article>
        </div>
      </section>

      {/* Bottom CTA bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          background: 'var(--bg-secondary)',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--border-color)',
          marginTop: '1rem',
        }}
      >
        <button
          onClick={() => setActivePage('explore')}
          className="btn-primary"
          style={{
            padding: '0.875rem 2rem',
            fontSize: '1rem',
            fontWeight: 600,
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-glow)',
          }}
        >
          <span>Explore All {allBookmarks.length} Websites Directory →</span>
        </button>
      </div>
    </div>
  );
};
