import { useState, useEffect } from 'react';
import type { Bookmark, FilterState, SortOption } from '../types/bookmark';

/**
 * Strictly verifies that a URL uses a safe HTTP or HTTPS scheme.
 * Protects against javascript:, data:, vbscript:, or file: DOM XSS vectors.
 */
export function isSafeHttpUrl(url: string | null | undefined): boolean {
  if (!url || typeof url !== 'string') return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Normalizes a URL string for domain matching and deduplication
 */
export function normalizeUrl(url: string): string {
  if (!url) return '';
  try {
    const parsed = new URL(url);
    let domain = parsed.hostname;
    if (domain.startsWith('www.')) {
      domain = domain.slice(4);
    }
    return `${domain.toLowerCase()}${parsed.pathname === '/' ? '' : parsed.pathname}`;
  } catch {
    return url.trim().toLowerCase();
  }
}

/**
 * Detects and removes duplicates from an array of bookmarks based on normalized domain and name
 */
export function deduplicateBookmarks(bookmarks: Bookmark[]): Bookmark[] {
  const seenUrls = new Set<string>();
  const result: Bookmark[] = [];

  for (const bm of bookmarks) {
    const normUrl = normalizeUrl(bm.officialUrl);
    if (!seenUrls.has(normUrl)) {
      seenUrls.add(normUrl);
      result.push(bm);
    }
  }
  return result;
}

/**
 * Checks if a URL looks incomplete or malformed
 */
export function isSuspiciousUrl(url: string): boolean {
  if (!url || !url.startsWith('http')) return true;
  try {
    const parsed = new URL(url);
    if (!parsed.hostname || parsed.hostname.length < 3 || !parsed.hostname.includes('.')) {
      return true;
    }
    return false;
  } catch {
    return true;
  }
}

/**
 * Gets the appropriate CSS badge class for a high-level category
 */
export function getCategoryBadgeClass(category: string): string {
  const lower = category.toLowerCase();
  if (lower.includes('ai')) return 'badge-ai';
  if (lower.includes('dev')) return 'badge-dev';
  if (lower.includes('design') || lower.includes('animation') || lower.includes('3d') || lower.includes('visual')) return 'badge-design';
  if (lower.includes('productivity') || lower.includes('workflow')) return 'badge-productivity';
  if (lower.includes('education') || lower.includes('learning') || lower.includes('math')) return 'badge-education';
  if (lower.includes('cyber') || lower.includes('security') || lower.includes('utility') || lower.includes('file')) return 'badge-cyber';
  if (lower.includes('cloud') || lower.includes('host') || lower.includes('data') || lower.includes('analytics')) return 'badge-cloud';
  if (lower.includes('finance') || lower.includes('bank')) return 'badge-finance';
  return 'badge-default';
}

/**
 * Gets the icon name for a category
 */
export function getCategoryIconName(category: string): string {
  const lower = category.toLowerCase();
  if (lower.includes('ai')) return 'Brain';
  if (lower.includes('dev')) return 'Code2';
  if (lower.includes('design')) return 'Palette';
  if (lower.includes('productivity')) return 'Zap';
  if (lower.includes('education') || lower.includes('learning')) return 'BookOpen';
  if (lower.includes('cyber') || lower.includes('security')) return 'ShieldCheck';
  if (lower.includes('cloud') || lower.includes('host')) return 'Cloud';
  if (lower.includes('finance') || lower.includes('bank')) return 'DollarSign';
  if (lower.includes('career') || lower.includes('job')) return 'Briefcase';
  if (lower.includes('research')) return 'Search';
  if (lower.includes('shop') || lower.includes('deal')) return 'ShoppingBag';
  if (lower.includes('travel')) return 'MapPin';
  if (lower.includes('health')) return 'HeartPulse';
  return 'Folder';
}

/**
 * Performs fuzzy debounced matching across bookmark fields
 * Ranks exact matches above partial matches
 */
export function searchBookmarks(bookmarks: Bookmark[], query: string): Bookmark[] {
  if (!query || !query.trim()) return bookmarks;
  const terms = query.toLowerCase().trim().split(/\s+/);

  return bookmarks
    .map((bm) => {
      let score = 0;
      const nameLower = bm.name.toLowerCase();
      const catLower = bm.category.toLowerCase();
      const subcatLower = bm.subcategory.toLowerCase();
      const ucLower = bm.shortUseCase.toLowerCase();
      const descLower = bm.description.toLowerCase();
      const tagsLower = bm.tags.map((t) => t.toLowerCase());
      const urlLower = bm.officialUrl.toLowerCase();

      // Exact match bonus
      if (nameLower === query.toLowerCase()) score += 100;
      if (nameLower.startsWith(query.toLowerCase())) score += 50;

      for (const term of terms) {
        if (nameLower.includes(term)) score += 30;
        if (catLower.includes(term) || subcatLower.includes(term)) score += 20;
        if (ucLower.includes(term)) score += 15;
        if (tagsLower.some((t) => t.includes(term))) score += 15;
        if (descLower.includes(term)) score += 10;
        if (urlLower.includes(term)) score += 5;
      }

      // Boost favorites and high popularity
      if (score > 0) {
        if (bm.isFavorite) score += 8;
        if (bm.popularityScore) score += bm.popularityScore * 0.05;
        if (bm.openCount > 0) score += Math.min(bm.openCount, 20) * 0.2;
      }

      return { bookmark: bm, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.bookmark);
}

/**
 * Filters and sorts bookmarks based on active FilterState and SortOption
 */
export function filterAndSortBookmarks(
  bookmarks: Bookmark[],
  filters: FilterState,
  sortOption: SortOption
): Bookmark[] {
  // Apply search query first
  let result = searchBookmarks(bookmarks, filters.searchQuery);

  // Apply filters
  if (filters.category) {
    result = result.filter(
      (bm) => bm.category.toLowerCase() === filters.category.toLowerCase()
    );
  }
  if (filters.subcategory) {
    result = result.filter(
      (bm) => bm.subcategory.toLowerCase() === filters.subcategory.toLowerCase()
    );
  }
  if (filters.tag) {
    result = result.filter((bm) =>
      bm.tags.some((t) => t.toLowerCase() === filters.tag.toLowerCase())
    );
  }
  if (filters.onlyFavorites) {
    result = result.filter((bm) => bm.isFavorite);
  }
  if (filters.onlyRecent) {
    result = result.filter((bm) => bm.lastOpenedAt !== null);
  }

  // Apply sorting
  return result.sort((a, b) => {
    switch (sortOption) {
      case 'useful':
        return (b.popularityScore || 0) - (a.popularityScore || 0);
      case 'most-opened':
        return b.openCount - a.openCount;
      case 'recent-opened': {
        const timeA = a.lastOpenedAt ? new Date(a.lastOpenedAt).getTime() : 0;
        const timeB = b.lastOpenedAt ? new Date(b.lastOpenedAt).getTime() : 0;
        return timeB - timeA;
      }
      case 'recent-added': {
        const timeA = a.dateAdded ? new Date(a.dateAdded).getTime() : 0;
        const timeB = b.dateAdded ? new Date(b.dateAdded).getTime() : 0;
        return timeB - timeA;
      }
      case 'alphabetical':
        return a.name.localeCompare(b.name);
      case 'category':
        return a.category.localeCompare(b.category) || a.name.localeCompare(b.name);
      case 'relevance':
      default:
        // If a search query is active, results are already ranked by score from searchBookmarks.
        // Without a query, fall back to popularityScore to surface most useful tools first.
        if (!filters.searchQuery) {
          return (b.popularityScore || 0) - (a.popularityScore || 0);
        }
        return 0; // Preserve search-score ordering when query is active
    }
  });
}

/**
 * Personalization helpers for user profile display name in localStorage
 */
const USER_NAME_STORAGE_KEY = 'linkhub_user_name';

export function getUserDisplayName(): string {
  try {
    return localStorage.getItem(USER_NAME_STORAGE_KEY) || 'LinkHub Member';
  } catch {
    return 'LinkHub Member';
  }
}

export function setUserDisplayName(name: string): void {
  try {
    const cleaned = name.trim();
    if (cleaned) {
      localStorage.setItem(USER_NAME_STORAGE_KEY, cleaned);
    } else {
      localStorage.removeItem(USER_NAME_STORAGE_KEY);
    }
    window.dispatchEvent(new Event('linkhub_username_changed'));
  } catch {
    // Ignore storage errors
  }
}

export function useUserDisplayName(): {
  displayName: string;
  updateDisplayName: (name: string) => void;
} {
  const [displayName, setDisplayNameState] = useState<string>(getUserDisplayName);

  useEffect(() => {
    const handleUpdate = () => {
      setDisplayNameState(getUserDisplayName());
    };
    window.addEventListener('linkhub_username_changed', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      window.removeEventListener('linkhub_username_changed', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  const updateDisplayName = (name: string) => {
    setUserDisplayName(name);
    setDisplayNameState(getUserDisplayName());
  };

  return { displayName, updateDisplayName };
}

