import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import type {
  Bookmark,
  CategoryInfo,
  FilterState,
  SortOption,
  ViewMode,
  ActivePage,
  Collection
} from '../types/bookmark';
import rawBookmarksData from '../data/bookmarks.json';
import {
  deduplicateBookmarks,
  getCategoryBadgeClass,
  getCategoryIconName,
  filterAndSortBookmarks
} from '../utils/normalize';
import { useToast } from './ToastContext';

const LOCAL_STORAGE_KEY_BOOKMARKS = 'linkhub_user_bookmarks_v1';
const LOCAL_STORAGE_KEY_FAVORITES = 'linkhub_user_favorites_v1';
const LOCAL_STORAGE_KEY_RECENTS = 'linkhub_user_recents_v1';
const LOCAL_STORAGE_KEY_VIEWMODE = 'linkhub_viewmode_v1';
const LOCAL_STORAGE_KEY_COLLECTIONS = 'linkhub_user_collections_v1';

const DEFAULT_COLLECTIONS: Collection[] = [
  {
    id: 'col-ai-essentials',
    name: 'AI & Generative Tools',
    description: 'Top artificial intelligence assistants, prompt libraries, and generators.',
    icon: 'Brain',
    // Note: bm-3 was removed from the dataset; replaced with bm-2 (Claude) which exists.
    bookmarkIds: ['bm-1', 'bm-2', 'bm-5', 'bm-9', 'bm-20']
  },
  {
    id: 'col-dev-stack',
    name: 'Modern Dev Stack',
    description: 'Essential frontend, API, and cloud deployment platforms for developers.',
    icon: 'Code2',
    bookmarkIds: ['bm-10', 'bm-36', 'bm-51', 'bm-54', 'bm-55']
  },
  {
    id: 'col-design-ui',
    name: 'UI & Design System',
    description: 'Design inspiration, icon sets, color palettes, and component libraries.',
    icon: 'Palette',
    bookmarkIds: ['bm-2', 'bm-4', 'bm-12', 'bm-13', 'bm-17', 'bm-18']
  }
];

interface BookmarkContextType {
  allBookmarks: Bookmark[];
  filteredBookmarks: Bookmark[];
  categories: CategoryInfo[];
  subcategories: string[];
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  sortOption: SortOption;
  setSortOption: (option: SortOption) => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  selectedBookmark: Bookmark | null;
  setSelectedBookmark: (bm: Bookmark | null) => void;
  openBookmark: (bm: Bookmark) => void;
  toggleFavorite: (id: string) => void;
  addBookmark: (newBm: Omit<Bookmark, 'id' | 'openCount' | 'lastOpenedAt'>) => void;
  clearRecentHistory: () => void;
  collections: Collection[];
  addCollection: (name: string, description: string, icon: string) => void;
  addToCollection: (collectionId: string, bookmarkId: string) => void;
}

const BookmarkContext = createContext<BookmarkContextType | undefined>(undefined);

const initialFilters: FilterState = {
  category: '',
  subcategory: '',
  tag: '',
  onlyFavorites: false,
  onlyRecent: false,
  searchQuery: '',
};

export const BookmarkProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { showToast } = useToast();

  const [allBookmarks, setAllBookmarks] = useState<Bookmark[]>(() => {
    try {
      const baseList = deduplicateBookmarks(rawBookmarksData as Bookmark[]);
      
      // Load favorites and recents from local storage
      const storedFavs = localStorage.getItem(LOCAL_STORAGE_KEY_FAVORITES);
      const favIds: Set<string> = storedFavs ? new Set(JSON.parse(storedFavs)) : new Set();
      
      const storedRecents = localStorage.getItem(LOCAL_STORAGE_KEY_RECENTS);
      const recentsMap: Record<string, { lastOpenedAt: string; openCount: number }> = storedRecents
        ? JSON.parse(storedRecents)
        : {};

      const storedCustom = localStorage.getItem(LOCAL_STORAGE_KEY_BOOKMARKS);
      const customList: Bookmark[] = storedCustom ? JSON.parse(storedCustom) : [];

      const merged = [...baseList, ...customList].map((bm) => {
        const isFav = favIds.has(bm.id); // Only restore active state from actual persisted user data (false by default)
        const recentInfo = recentsMap[bm.id];
        return {
          ...bm,
          isFavorite: isFav,
          lastOpenedAt: recentInfo ? recentInfo.lastOpenedAt : bm.lastOpenedAt,
          openCount: recentInfo ? recentInfo.openCount : bm.openCount,
        };
      });

      return deduplicateBookmarks(merged);
    } catch {
      return deduplicateBookmarks(rawBookmarksData as Bookmark[]);
    }
  });

  const [activePage, setActivePage] = useState<ActivePage>('dashboard');
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [sortOption, setSortOption] = useState<SortOption>('relevance');
  const [viewMode, setViewModeState] = useState<ViewMode>(() => {
    try {
      return (localStorage.getItem(LOCAL_STORAGE_KEY_VIEWMODE) as ViewMode) || 'grid';
    } catch {
      return 'grid';
    }
  });
  const [selectedBookmark, setSelectedBookmark] = useState<Bookmark | null>(null);

  const [collections, setCollections] = useState<Collection[]>(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY_COLLECTIONS);
      return stored ? JSON.parse(stored) : DEFAULT_COLLECTIONS;
    } catch {
      return DEFAULT_COLLECTIONS;
    }
  });

  const handleStorageError = useCallback((err: unknown) => {
    if (
      err instanceof DOMException &&
      (err.code === 22 || err.code === 1014 || err.name === 'QuotaExceededError' || err.name === 'NS_ERROR_DOM_QUOTA_REACHED')
    ) {
      showToast('Browser storage quota exceeded. Some changes could not be saved locally.', 'error');
    }
  }, [showToast]);

  const setViewMode = useCallback((mode: ViewMode) => {
    setViewModeState(mode);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_VIEWMODE, mode);
    } catch (err) {
      handleStorageError(err);
    }
  }, [handleStorageError]);

  // Sync favorites & recents to storage whenever bookmarks change
  useEffect(() => {
    try {
      const favIds = allBookmarks.filter((b) => b.isFavorite).map((b) => b.id);
      localStorage.setItem(LOCAL_STORAGE_KEY_FAVORITES, JSON.stringify(favIds));

      const recentsMap: Record<string, { lastOpenedAt: string; openCount: number }> = {};
      allBookmarks.forEach((b) => {
        if (b.lastOpenedAt || b.openCount > 0) {
          recentsMap[b.id] = {
            lastOpenedAt: b.lastOpenedAt || '',
            openCount: b.openCount,
          };
        }
      });
      localStorage.setItem(LOCAL_STORAGE_KEY_RECENTS, JSON.stringify(recentsMap));
    } catch (err) {
      handleStorageError(err);
    }
  }, [allBookmarks, handleStorageError]);

  // Sync collections to storage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_COLLECTIONS, JSON.stringify(collections));
    } catch (err) {
      handleStorageError(err);
    }
  }, [collections, handleStorageError]);

  const categories = useMemo<CategoryInfo[]>(() => {
    const countsMap = new Map<string, number>();
    allBookmarks.forEach((bm) => {
      countsMap.set(bm.category, (countsMap.get(bm.category) || 0) + 1);
    });

    const list: CategoryInfo[] = [];
    countsMap.forEach((count, name) => {
      list.push({
        name,
        count,
        iconName: getCategoryIconName(name),
        colorClass: getCategoryBadgeClass(name),
      });
    });

    return list.sort((a, b) => b.count - a.count);
  }, [allBookmarks]);

  const subcategories = useMemo<string[]>(() => {
    const subcatSet = new Set<string>();
    allBookmarks.forEach((bm) => {
      if (!filters.category || bm.category.toLowerCase() === filters.category.toLowerCase()) {
        subcatSet.add(bm.subcategory);
      }
    });
    return Array.from(subcatSet).sort();
  }, [allBookmarks, filters.category]);

  const filteredBookmarks = useMemo<Bookmark[]>(() => {
    return filterAndSortBookmarks(allBookmarks, filters, sortOption);
  }, [allBookmarks, filters, sortOption]);

  const resetFilters = useCallback(() => {
    setFilters(initialFilters);
  }, []);

  const openBookmark = useCallback((bm: Bookmark) => {
    window.open(bm.officialUrl, '_blank', 'noopener,noreferrer');
    const now = new Date().toISOString();

    setAllBookmarks((prev) =>
      prev.map((item) =>
        item.id === bm.id
          ? {
              ...item,
              openCount: item.openCount + 1,
              lastOpenedAt: now,
            }
          : item
      )
    );
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setAllBookmarks((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) {
        showToast(
          !target.isFavorite ? 'Added to Favorites' : 'Removed from Favorites',
          'success'
        );
      }
      return prev.map((item) =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
      );
    });
  }, [showToast]);

  const addBookmark = useCallback((newBm: Omit<Bookmark, 'id' | 'openCount' | 'lastOpenedAt'>) => {
    // ── Duplicate URL guard ──────────────────────────────────────────
    const normalizeForCheck = (url: string) => {
      try {
        const u = new URL(url);
        return u.hostname.replace(/^www\./, '').toLowerCase() + u.pathname.replace(/\/$/, '');
      } catch { return url.toLowerCase(); }
    };
    const incomingKey = normalizeForCheck(newBm.officialUrl);
    const isDuplicate = (prev: Bookmark[]) =>
      prev.some((bm) => normalizeForCheck(bm.officialUrl) === incomingKey);

    let duplicate = false;
    setAllBookmarks((prev) => {
      if (isDuplicate(prev)) { duplicate = true; return prev; }
      const id = `custom-${Date.now()}`;
      const bm: Bookmark = { ...newBm, id, openCount: 0, lastOpenedAt: null };
      try {
        const storedCustom = localStorage.getItem(LOCAL_STORAGE_KEY_BOOKMARKS);
        const customList: Bookmark[] = storedCustom ? JSON.parse(storedCustom) : [];
        localStorage.setItem(LOCAL_STORAGE_KEY_BOOKMARKS, JSON.stringify([bm, ...customList]));
      } catch (err) { handleStorageError(err); }
      return [bm, ...prev];
    });

    // Toast must be shown after setState callback — use a microtask
    Promise.resolve().then(() => {
      if (duplicate) {
        showToast('This website already exists in your directory.', 'error');
      } else {
        showToast(`Added "${newBm.name}" to LinkHub!`, 'success');
      }
    });
  }, [showToast, handleStorageError]);

  const clearRecentHistory = useCallback(() => {
    setAllBookmarks((prev) =>
      prev.map((item) => ({
        ...item,
        lastOpenedAt: null,
        openCount: 0,
      }))
    );
    try {
      localStorage.removeItem(LOCAL_STORAGE_KEY_RECENTS);
    } catch {
      // ignore
    }
    showToast('Recent history cleared', 'info');
  }, [showToast]);

  const addCollection = useCallback((name: string, description: string, icon: string) => {
    const newCol: Collection = {
      id: `col-${Date.now()}`,
      name,
      description,
      icon,
      bookmarkIds: []
    };
    setCollections((prev) => [...prev, newCol]);
    showToast(`Created collection "${name}"`, 'success');
  }, [showToast]);

  const addToCollection = useCallback((collectionId: string, bookmarkId: string) => {
    setCollections((prev) =>
      prev.map((col) => {
        if (col.id === collectionId && !col.bookmarkIds.includes(bookmarkId)) {
          return { ...col, bookmarkIds: [...col.bookmarkIds, bookmarkId] };
        }
        return col;
      })
    );
    showToast('Added to Collection', 'success');
  }, [showToast]);

  const contextValue = useMemo<BookmarkContextType>(() => ({
    allBookmarks,
    filteredBookmarks,
    categories,
    subcategories,
    activePage,
    setActivePage,
    filters,
    setFilters,
    resetFilters,
    sortOption,
    setSortOption,
    viewMode,
    setViewMode,
    selectedBookmark,
    setSelectedBookmark,
    openBookmark,
    toggleFavorite,
    addBookmark,
    clearRecentHistory,
    collections,
    addCollection,
    addToCollection,
  }), [
    allBookmarks,
    filteredBookmarks,
    categories,
    subcategories,
    activePage,
    filters,
    sortOption,
    viewMode,
    setViewMode,
    selectedBookmark,
    openBookmark,
    toggleFavorite,
    addBookmark,
    clearRecentHistory,
    collections,
    addCollection,
    addToCollection,
    resetFilters,
  ]);

  return (
    <BookmarkContext.Provider value={contextValue}>
      {children}
    </BookmarkContext.Provider>
  );
};

export const useBookmarks = (): BookmarkContextType => {
  const context = useContext(BookmarkContext);
  if (!context) {
    throw new Error('useBookmarks must be used within a BookmarkProvider');
  }
  return context;
};
