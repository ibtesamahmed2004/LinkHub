import React from 'react';
import { X, Sparkles, Crown, ShieldCheck, Zap, Palette } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { useBookmarks } from '../../context/BookmarkContext';
import { useUserDisplayName } from '../../utils/normalize';

interface PremiumModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PremiumModal: React.FC<PremiumModalProps> = ({ isOpen, onClose }) => {
  const { showToast } = useToast();
  const { allBookmarks } = useBookmarks();
  const { displayName } = useUserDisplayName();

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isOpen && e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleManage = () => {
    showToast('LinkHub Pro subscription is active (All Premium features unlocked)', 'success');
    onClose();
  };

  const features = [
    {
      icon: <Zap size={18} style={{ color: '#fbbf24' }} />,
      title: 'Unlimited Vaults & AI Collections',
      desc: 'Organize and curate infinite bookmarks with intelligent category normalization.',
    },
    {
      icon: <Sparkles size={18} style={{ color: '#38bdf8' }} />,
      title: 'Instant Deep Search (⌘K)',
      desc: `Search ${allBookmarks.length}+ bookmarks instantly by name, subcategory, and use case.`,
    },
    {
      icon: <Palette size={18} style={{ color: '#a855f7' }} />,
      title: 'Custom Light & Dark Theme Tokens',
      desc: 'Sleek glassmorphism layouts and user-specified design tokens.',
    },
    {
      icon: <ShieldCheck size={18} style={{ color: '#34d399' }} />,
      title: 'Privacy-First Local Storage Vault',
      desc: 'All bookmarks, favorites, and recents are persisted defensively in your browser.',
    },
  ];

  return (
    <>
      {/* Backdrop */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.65)',
          backdropFilter: 'blur(6px)',
          zIndex: 100,
        }}
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="premium-modal-title"
        style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '90%',
          maxWidth: '480px',
          background: 'var(--bg-glass)',
          border: '1px solid var(--border-color-hover)',
          borderRadius: 'var(--radius-xl)',
          boxShadow: 'var(--shadow-xl), var(--border-shine)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          zIndex: 101,
          padding: '1.75rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div
              style={{
                width: '2.75rem',
                height: '2.75rem',
                borderRadius: 'var(--radius-lg)',
                background: 'rgba(251, 191, 36, 0.15)',
                color: '#fbbf24',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid rgba(251, 191, 36, 0.3)',
              }}
            >
              <Crown size={22} />
            </div>
            <div>
              <h2 id="premium-modal-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                LinkHub Pro
              </h2>
              <span style={{ fontSize: '0.75rem', color: '#fbbf24', fontWeight: 600 }}>
                Active Premium Membership 👑
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close Premium Modal"
            style={{
              padding: '0.5rem',
              borderRadius: 'var(--radius-md)',
              color: 'var(--text-tertiary)',
              minWidth: '44px',
              minHeight: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Member Card */}
        <div
          style={{
            padding: '1rem',
            borderRadius: 'var(--radius-lg)',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', fontWeight: 600 }}>
              Subscriber Profile
            </div>
            <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
              {displayName}
            </div>
          </div>
          <span
            style={{
              padding: '0.25rem 0.6rem',
              borderRadius: 'var(--radius-full)',
              background: 'rgba(52, 211, 153, 0.15)',
              color: '#34d399',
              fontSize: '0.75rem',
              fontWeight: 600,
              border: '1px solid rgba(52, 211, 153, 0.3)',
            }}
          >
            Active
          </span>
        </div>

        {/* Features List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
          {features.map((feat, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
              <div
                style={{
                  width: '2rem',
                  height: '2rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-pill)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {feat.icon}
              </div>
              <div>
                <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  {feat.title}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                  {feat.desc}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.5rem' }}>
          <button
            onClick={handleManage}
            className="btn-primary"
            style={{
              flex: 1,
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-md)',
              fontWeight: 600,
              fontSize: '0.875rem',
              minHeight: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            Manage Membership
          </button>
          <button
            onClick={onClose}
            className="btn-secondary"
            style={{
              padding: '0.75rem 1.25rem',
              borderRadius: 'var(--radius-md)',
              fontWeight: 600,
              fontSize: '0.875rem',
              minHeight: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            Close
          </button>
        </div>
      </div>
    </>
  );
};
