import React from 'react';
import { Heart } from 'lucide-react';
import { useBookmarks } from '../../context/BookmarkContext';
import { WebsiteCard } from '../cards/WebsiteCard';
import { EmptyState } from '../common/EmptyState';

export const FavoritesView: React.FC = () => {
  const { allBookmarks, setActivePage } = useBookmarks();

  const favBookmarks = React.useMemo(() => {
    return allBookmarks.filter((b) => b.isFavorite);
  }, [allBookmarks]);

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, margin: 0, display: 'flex', alignItems: 'center', gap: '0.625rem', letterSpacing: '-0.03em' }}>
          <span>Saved Favorites</span>
          <Heart size={24} style={{ color: '#f43f5e' }} fill="currentColor" />
        </h1>
        <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', marginTop: '0.4rem', margin: 0, lineHeight: 1.6 }}>
          Your handpicked daily tools and bookmarked websites saved for one-click access.
        </p>
      </div>

      {favBookmarks.length === 0 ? (
        <EmptyState
          type="favorites"
          title="No Favorites Saved Yet"
          description="Click the heart icon on any website card to save your most frequently used tools here."
          actionLabel="Explore All Websites"
          onAction={() => setActivePage('explore')}
        />
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {favBookmarks.map((bm) => (
            <WebsiteCard key={bm.id} bookmark={bm} viewMode="grid" />
          ))}
        </div>
      )}
    </div>
  );
};
