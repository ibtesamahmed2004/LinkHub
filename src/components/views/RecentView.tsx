import React, { useState } from 'react';
import { Clock, Trash2 } from 'lucide-react';
import { useBookmarks } from '../../context/BookmarkContext';
import { WebsiteCard } from '../cards/WebsiteCard';
import { EmptyState } from '../common/EmptyState';

export const RecentView: React.FC = () => {
  const { allBookmarks, clearRecentHistory, setActivePage } = useBookmarks();
  const [confirmClear, setConfirmClear] = useState(false);

  const recentBookmarks = React.useMemo(() => {
    return allBookmarks
      .filter((b) => b.lastOpenedAt !== null)
      .sort((a, b) => {
        const timeA = a.lastOpenedAt ? new Date(a.lastOpenedAt).getTime() : 0;
        const timeB = b.lastOpenedAt ? new Date(b.lastOpenedAt).getTime() : 0;
        return timeB - timeA;
      });
  }, [allBookmarks]);

  const handleClear = () => {
    clearRecentHistory();
    setConfirmClear(false);
  };

  return (
    <div className="animate-fade-in">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1.75rem',
        }}
      >
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, margin: 0, display: 'flex', alignItems: 'center', gap: '0.625rem', letterSpacing: '-0.03em' }}>
            <span>Recently Opened</span>
            <Clock size={24} style={{ color: 'var(--accent-primary)' }} />
          </h1>
          <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', marginTop: '0.4rem', margin: 0, lineHeight: 1.6 }}>
            Quickly jump back to websites and tools you've recently used.
          </p>
        </div>

        {recentBookmarks.length > 0 && (
          <div>
            {!confirmClear ? (
              <button
                onClick={() => setConfirmClear(true)}
                className="btn-secondary"
                style={{
                  color: '#f87171',
                  borderColor: 'rgba(248, 113, 113, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                }}
              >
                <Trash2 size={16} />
                <span>Clear History</span>
              </button>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <button
                  onClick={handleClear}
                  style={{
                    padding: '0.5rem 0.875rem',
                    borderRadius: 'var(--radius-md)',
                    background: '#f43f5e',
                    color: '#fff',
                    fontWeight: 600,
                    fontSize: '0.8125rem',
                  }}
                >
                  Confirm Clear
                </button>
                <button
                  onClick={() => setConfirmClear(false)}
                  className="btn-secondary"
                  style={{ padding: '0.5rem 0.875rem', fontSize: '0.8125rem' }}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {recentBookmarks.length === 0 ? (
        <EmptyState
          type="recent"
          title="No Recent History"
          description="Websites you open will appear here chronologically for easy re-discovery."
          actionLabel="Explore Directory"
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
          {recentBookmarks.map((bm) => (
            <WebsiteCard key={bm.id} bookmark={bm} viewMode="grid" />
          ))}
        </div>
      )}
    </div>
  );
};
