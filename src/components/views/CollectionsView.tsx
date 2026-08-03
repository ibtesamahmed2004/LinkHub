import React, { useState } from 'react';
import { Folder, Plus, ArrowRight } from 'lucide-react';
import { useBookmarks } from '../../context/BookmarkContext';
import { WebsiteCard } from '../cards/WebsiteCard';

export const CollectionsView: React.FC = () => {
  const { collections, addCollection, allBookmarks } = useBookmarks();
  const [selectedColId, setSelectedColId] = useState<string | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [newColName, setNewColName] = useState('');
  const [newColDesc, setNewColDesc] = useState('');

  const activeCol = collections.find((c) => c.id === selectedColId);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newColName.trim()) return;
    addCollection(newColName.trim(), newColDesc.trim() || 'Custom collection of websites', 'Folder');
    setNewColName('');
    setNewColDesc('');
    setShowCreate(false);
  };

  if (activeCol) {
    const colBookmarks = allBookmarks.filter((b) =>
      activeCol.bookmarkIds.includes(b.id)
    );

    return (
      <div className="animate-fade-in">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <button
            onClick={() => setSelectedColId(null)}
            className="btn-secondary"
            style={{ padding: '0.45rem 0.85rem', fontSize: '0.8125rem' }}
          >
            ← Back to Collections
          </button>
        </div>

        <div style={{ marginBottom: '1.75rem' }}>
          <h1 style={{ fontSize: '1.875rem', fontWeight: 700, margin: 0 }}>
            {activeCol.name}
          </h1>
          <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', marginTop: '0.35rem', margin: 0 }}>
            {activeCol.description} ({colBookmarks.length} links)
          </p>
        </div>

        {colBookmarks.length === 0 ? (
          <div
            style={{
              padding: '3rem',
              textAlign: 'center',
              background: 'var(--bg-secondary)',
              borderRadius: 'var(--radius-lg)',
              color: 'var(--text-tertiary)',
            }}
          >
            No websites in this collection yet. Open any website details drawer to add bookmarks!
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
              gap: '1.25rem',
            }}
          >
            {colBookmarks.map((bm) => (
              <WebsiteCard key={bm.id} bookmark={bm} viewMode="grid" />
            ))}
          </div>
        )}
      </div>
    );
  }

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
          <h1 style={{ fontSize: '2rem', fontWeight: 700, margin: 0, letterSpacing: '-0.03em' }}>
            Custom Collections
          </h1>
          <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', marginTop: '0.4rem', margin: 0, lineHeight: 1.6 }}>
            Organize your bookmarked websites into focused workspaces and project folders.
          </p>
        </div>

        <button
          onClick={() => setShowCreate(!showCreate)}
          className="btn-primary"
          style={{ padding: '0.625rem 1.15rem' }}
        >
          <Plus size={18} />
          <span>New Collection</span>
        </button>
      </div>

      {showCreate && (
        <form
          onSubmit={handleCreate}
          style={{
            padding: '1.5rem',
            borderRadius: 'var(--radius-lg)',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            marginBottom: '2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            maxWidth: '520px',
          }}
        >
          <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: 0 }}>
            Create New Collection
          </h3>
          <input
            type="text"
            required
            value={newColName}
            onChange={(e) => setNewColName(e.target.value)}
            placeholder="Collection Title (e.g. Daily Standup Tools)"
            style={{
              width: '100%',
              padding: '0.625rem 0.875rem',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-input)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-primary)',
              fontSize: '0.875rem',
              outline: 'none',
            }}
          />
          <input
            type="text"
            value={newColDesc}
            onChange={(e) => setNewColDesc(e.target.value)}
            placeholder="Brief description..."
            style={{
              width: '100%',
              padding: '0.625rem 0.875rem',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-input)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-primary)',
              fontSize: '0.875rem',
              outline: 'none',
            }}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.625rem' }}>
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Create
            </button>
          </div>
        </form>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {collections.map((col) => {
          const count = col.bookmarkIds.length;
          return (
            <div
              key={col.id}
              className="card-interactive"
              onClick={() => setSelectedColId(col.id)}
              style={{
                padding: '1.5rem',
                borderRadius: 'var(--radius-lg)',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                cursor: 'pointer',
                boxShadow: 'var(--shadow-sm)',
                minHeight: '160px',
              }}
              role="button"
              tabIndex={0}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div
                  style={{
                    width: '3rem',
                    height: '3rem',
                    borderRadius: '0.75rem',
                    background: 'var(--bg-pill)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Folder size={22} style={{ color: 'var(--accent-primary)' }} />
                </div>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    padding: '0.2rem 0.625rem',
                    borderRadius: '9999px',
                    background: 'var(--bg-pill)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {count} {count === 1 ? 'Link' : 'Links'}
                </span>
              </div>

              <div>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
                  {col.name}
                </h3>
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.35rem', marginBottom: 0 }}>
                  {col.description}
                </p>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: '1.25rem',
                  paddingTop: '0.875rem',
                  borderTop: '1px solid var(--border-color)',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  color: 'var(--accent-primary)',
                }}
              >
                <span>View collection</span>
                <ArrowRight size={16} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
