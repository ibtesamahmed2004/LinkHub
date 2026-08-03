import React, { useState, useEffect } from 'react';
import { useBookmarks } from './context/BookmarkContext';
import { useSEOManager } from './utils/seoManager';
import { AppShell } from './components/layout/AppShell';
import { DashboardView } from './components/views/DashboardView';
import { ExploreView } from './components/views/ExploreView';
import { CategoriesView } from './components/views/CategoriesView';
import { FavoritesView } from './components/views/FavoritesView';
import { CollectionsView } from './components/views/CollectionsView';
import { RecentView } from './components/views/RecentView';
import { CommandPalette } from './components/search/CommandPalette';
import { AddLinkModal } from './components/modals/AddLinkModal';
import { HelpModal } from './components/modals/HelpModal';
import { WebsiteDetailDrawer } from './components/detail/WebsiteDetailDrawer';

export const AppContent: React.FC = () => {
  const { activePage } = useBookmarks();
  useSEOManager(activePage);

  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);

  // Global shortcut handler for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const renderActiveView = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardView />;
      case 'explore':
        return <ExploreView />;
      case 'categories':
        return <CategoriesView />;
      case 'favorites':
        return <FavoritesView />;
      case 'collections':
        return <CollectionsView />;
      case 'recent':
        return <RecentView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <AppShell
      onOpenCommandPalette={() => setIsCommandOpen(true)}
      onOpenAddModal={() => setIsAddModalOpen(true)}
      onOpenHelpModal={() => setIsHelpModalOpen(true)}
    >
      {renderActiveView()}

      {/* Slide-out Website Details Drawer */}
      <WebsiteDetailDrawer />

      {/* Command Palette Modal (Cmd+K / Ctrl+K) */}
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onOpenHelpModal={() => setIsHelpModalOpen(true)}
      />

      {/* Add New Link Modal */}
      <AddLinkModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />

      {/* Shortcuts & Help Modal */}
      <HelpModal
        isOpen={isHelpModalOpen}
        onClose={() => setIsHelpModalOpen(false)}
      />
    </AppShell>
  );
};
