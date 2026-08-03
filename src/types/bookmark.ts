export interface Bookmark {
  id: string;
  name: string;
  officialUrl: string;
  savedUrl: string | null;
  category: string;
  subcategory: string;
  shortUseCase: string;
  description: string;
  tags: string[];
  favicon: string | null;
  popularityScore: number | null;
  dateAdded: string | null;
  isFavorite: boolean;
  lastOpenedAt: string | null;
  openCount: number;
}

export interface CategoryInfo {
  name: string;
  count: number;
  iconName: string;
  colorClass: string;
}

export interface FilterState {
  category: string;
  subcategory: string;
  tag: string;
  onlyFavorites: boolean;
  onlyRecent: boolean;
  searchQuery: string;
}

export type SortOption =
  | 'relevance'
  | 'useful'
  | 'most-opened'
  | 'recent-opened'
  | 'recent-added'
  | 'alphabetical'
  | 'category';

export type ViewMode = 'grid' | 'list';

export interface Collection {
  id: string;
  name: string;
  description: string;
  icon: string;
  bookmarkIds: string[];
}

export type ActivePage =
  | 'dashboard'
  | 'explore'
  | 'categories'
  | 'favorites'
  | 'collections'
  | 'recent';
