import React, { useState, useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { MobileNavigation } from './MobileNavigation';

interface AppShellProps {
  children: React.ReactNode;
  onOpenCommandPalette: () => void;
  onOpenAddModal: () => void;
  onOpenHelpModal: () => void;
}

export const AppShell: React.FC<AppShellProps> = ({
  children,
  onOpenCommandPalette,
  onOpenAddModal,
  onOpenHelpModal,
}) => {
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    return typeof window !== 'undefined' && window.innerWidth < 1024;
  });

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="app-container">
      {/* Premium Architectural Dot-Matrix & Ambient Radial Gradient Background */}
      <div className="bg-ambient-layer" aria-hidden="true">
        <div className="bg-grid-pattern" />
        <div className="bg-ambient-orb-left" />
        <div className="bg-ambient-orb-right" />
      </div>

      {/* Desktop Sidebar */}
      {!isMobile && (
        <Sidebar
          onOpenAddModal={onOpenAddModal}
          onOpenHelpModal={onOpenHelpModal}
        />
      )}

      {/* Main Content Pane */}
      <div className="main-content">
        <Header
          onOpenCommandPalette={onOpenCommandPalette}
          onOpenAddModal={onOpenAddModal}
          onOpenHelpModal={onOpenHelpModal}
        />
        <main className="page-body" role="main">
          {children}
        </main>
      </div>

      {/* Touch Bottom Navigation for Mobile & Tablet */}
      {isMobile && <MobileNavigation />}
    </div>
  );
};
