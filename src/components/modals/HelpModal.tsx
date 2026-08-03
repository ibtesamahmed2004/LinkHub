import React, { useEffect, useState } from 'react';
import { X, Sparkles, Keyboard, ShieldCheck, Zap, User, Check, RotateCcw } from 'lucide-react';
import { useUserDisplayName } from '../../utils/normalize';
import { useToast } from '../../context/ToastContext';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  const { displayName, updateDisplayName } = useUserDisplayName();
  const { showToast } = useToast();
  const [nameInput, setNameInput] = useState(displayName === 'LinkHub Member' ? '' : displayName);

  useEffect(() => {
    if (isOpen) {
      setNameInput(displayName === 'LinkHub Member' ? '' : displayName);
    }
  }, [isOpen, displayName]);

  // Close on Escape key (ARIA accessibility requirement for all modal dialogs)
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    updateDisplayName(trimmed || 'LinkHub Member');
    showToast(
      trimmed ? `Updated display name to ${trimmed}` : 'Reset display name to LinkHub Member',
      'success'
    );
  };

  const handleResetProfile = () => {
    setNameInput('');
    updateDisplayName('LinkHub Member');
    showToast('Reset display name to LinkHub Member', 'info');
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.7)',
        backdropFilter: 'blur(8px)',
        zIndex: 999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-modal-title"
    >
      <div
        className="animate-scale-up"
        style={{
          width: '100%',
          maxWidth: '540px',
          background: 'var(--bg-glass)',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--border-color-hover)',
          boxShadow: 'var(--shadow-xl), var(--border-shine)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          maxHeight: '90vh',
        }}
      >
        {/* Modal Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '1.25rem 1.5rem',
            background: 'var(--bg-secondary)',
            borderBottom: '1px solid var(--border-color)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
            <div
              style={{
                width: '2.25rem',
                height: '2.25rem',
                borderRadius: '0.625rem',
                background: 'var(--accent-gradient)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
              }}
            >
              <Sparkles size={18} />
            </div>
            <div>
              <h2 id="help-modal-title" style={{ fontSize: '1.125rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
                Settings & Shortcuts
              </h2>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                Manage your profile, preferences, and shortcuts
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close help modal"
            style={{
              padding: '0.35rem',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-pill)',
              color: 'var(--text-secondary)',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* User Profile Settings Section */}
          <div
            style={{
              padding: '1.25rem',
              borderRadius: 'var(--radius-lg)',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <User size={18} style={{ color: 'var(--accent-primary)' }} />
              <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
                User Profile & Personalization
              </h3>
            </div>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', margin: '0 0 1rem 0', lineHeight: 1.5 }}>
              Personalize the display name shown on your dashboard greeting and subscriber profile badge.
            </p>

            <form
              onSubmit={handleSaveProfile}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                flexWrap: 'wrap',
              }}
            >
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Enter your name..."
                style={{
                  flex: 1,
                  minWidth: '180px',
                  padding: '0.55rem 0.875rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-input)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color-hover)',
                  fontSize: '0.875rem',
                  outline: 'none',
                }}
              />
              <button
                type="submit"
                className="btn-primary"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.55rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: 'none',
                }}
              >
                <Check size={16} />
                <span>Save</span>
              </button>
              <button
                type="button"
                onClick={handleResetProfile}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.55rem 0.875rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-pill)',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border-color)',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
                title="Reset to default LinkHub Member"
              >
                <RotateCcw size={16} />
                <span>Reset</span>
              </button>
            </form>
          </div>

          {/* Shortcuts section */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.875rem' }}>
              <Keyboard size={18} style={{ color: 'var(--accent-primary)' }} />
              <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
                Global Shortcuts
              </h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.625rem 0.875rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Open Command Palette & Search</span>
                <div>
                  <kbd style={{ padding: '0.2rem 0.5rem', background: 'var(--bg-pill)', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>⌘K</kbd>
                  <span style={{ margin: '0 0.25rem', color: 'var(--text-tertiary)' }}>or</span>
                  <kbd style={{ padding: '0.2rem 0.5rem', background: 'var(--bg-pill)', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>Ctrl+K</kbd>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.625rem 0.875rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Navigate results in palette</span>
                <div>
                  <kbd style={{ padding: '0.2rem 0.5rem', background: 'var(--bg-pill)', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>↑</kbd>
                  <span style={{ margin: '0 0.25rem', color: 'var(--text-tertiary)' }}>/</span>
                  <kbd style={{ padding: '0.2rem 0.5rem', background: 'var(--bg-pill)', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>↓</kbd>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.625rem 0.875rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Open selected website or execute command</span>
                <kbd style={{ padding: '0.2rem 0.5rem', background: 'var(--bg-pill)', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>Enter</kbd>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.625rem 0.875rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Close active modal or clear search</span>
                <kbd style={{ padding: '0.2rem 0.5rem', background: 'var(--bg-pill)', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>Esc</kbd>
              </div>
            </div>
          </div>

          {/* Privacy & Storage section */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.875rem' }}>
              <ShieldCheck size={18} style={{ color: '#34d399' }} />
              <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
                100% Private Local Storage
              </h3>
            </div>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
              LinkHub stores all your custom bookmarks, favorites, collections, and recently opened history directly in your browser's local storage. Zero third-party trackers, instant load speeds, and complete data ownership.
            </p>
          </div>

          {/* About section */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.875rem' }}>
              <Zap size={18} style={{ color: '#fbbf24' }} />
              <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
                Intelligent Normalization & Deduplication
              </h3>
            </div>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
              Our engine automatically cleans and deduplicates bookmarked websites using normalized domain matching, prioritizing official verified URLs while preserving your custom saved deep links.
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div style={{ padding: '1rem 1.5rem', background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'flex-end' }}>
          <button
            onClick={onClose}
            className="btn-primary"
            style={{ padding: '0.625rem 1.5rem' }}
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};
