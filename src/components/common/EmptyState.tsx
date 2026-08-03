import React from 'react';
import { Search, FolderOpen, Heart, RefreshCw } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  type?: 'search' | 'favorites' | 'collections' | 'recent' | 'default';
  actionLabel?: string;
  onAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  type = 'default',
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
}) => {
  const getIcon = () => {
    switch (type) {
      case 'search':
        return <Search size={32} style={{ color: 'var(--accent-primary)' }} />;
      case 'favorites':
        return <Heart size={32} style={{ color: '#f43f5e' }} />;
      case 'collections':
        return <FolderOpen size={32} style={{ color: '#38bdf8' }} />;
      default:
        return <RefreshCw size={32} style={{ color: 'var(--accent-primary)' }} />;
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '4rem 2rem',
        borderRadius: 'var(--radius-xl)',
        background: 'var(--bg-secondary)',
        border: '1px dashed var(--border-color-hover)',
        margin: '2rem 0',
      }}
    >
      <div
        style={{
          width: '4.5rem',
          height: '4.5rem',
          borderRadius: '9999px',
          background: 'var(--bg-pill)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1.25rem',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        {getIcon()}
      </div>

      <h3
        style={{
          fontSize: '1.25rem',
          fontWeight: 700,
          color: 'var(--text-primary)',
          marginBottom: '0.5rem',
        }}
      >
        {title}
      </h3>

      <p
        style={{
          fontSize: '0.875rem',
          color: 'var(--text-secondary)',
          maxWidth: '420px',
          margin: '0 auto 1.75rem auto',
          lineHeight: 1.5,
        }}
      >
        {description}
      </p>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        {actionLabel && onAction && (
          <button
            onClick={onAction}
            className="btn-primary"
            style={{
              padding: '0.625rem 1.25rem',
              borderRadius: 'var(--radius-md)',
              fontWeight: 600,
            }}
          >
            <span>{actionLabel}</span>
          </button>
        )}

        {secondaryActionLabel && onSecondaryAction && (
          <button
            onClick={onSecondaryAction}
            className="btn-secondary"
            style={{
              padding: '0.625rem 1.25rem',
              borderRadius: 'var(--radius-md)',
            }}
          >
            <span>{secondaryActionLabel}</span>
          </button>
        )}
      </div>
    </div>
  );
};
