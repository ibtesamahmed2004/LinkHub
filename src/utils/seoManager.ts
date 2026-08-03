import { useEffect } from 'react';
import type { ActivePage } from '../types/bookmark';

interface SEOMetadata {
  title: string;
  description: string;
  canonicalPath: string;
  keywords: string;
  schema: Record<string, any>[];
}

const SEO_CONFIG: Record<ActivePage, SEOMetadata> = {
  dashboard: {
    title: 'LinkHub — Intelligent Link Manager & Web Directory Dashboard',
    description: 'Organize, search, and discover your bookmarked websites with instant 150ms debounced search, topic clusters, and structured categorization.',
    canonicalPath: '',
    keywords: 'bookmark manager, link manager, intelligent workspace, website organizer, web directory, productivity tool, link directory',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': 'https://linkhub.app/'
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'What is LinkHub and how does it improve productivity?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'LinkHub is an enterprise-grade intelligent bookmark manager and website directory platform that organizes your saved links with instant debounced search, tag indexing, and structured category silos.'
            }
          },
          {
            '@type': 'Question',
            'name': 'How does LinkHub instant search and categorization work?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'LinkHub features 150ms debounced search across bookmark titles, URLs, tags, and category metadata, enabling sub-second link retrieval and zero-latency topic cluster filtering.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Is my bookmark data private and secure in LinkHub?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Yes, LinkHub operates with a privacy-first architecture using encrypted local browser storage, zero third-party tracking, strict Content Security Policy (CSP), and automatic XSS sanitization.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Can I organize links into topic clusters and custom collections?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Yes, LinkHub supports hierarchical silo architecture, category taxonomy, and curated link collections to streamline information architecture and workflow efficiency.'
            }
          }
        ]
      }
    ]
  },
  explore: {
    title: 'Explore Web Directory — Curated Websites & Topic Clusters | LinkHub',
    description: 'Explore curated high-authority websites, developer tools, AI platforms, and productivity resources organized into semantic topic clusters.',
    canonicalPath: 'explore',
    keywords: 'web directory, curated websites, developer tools, AI platforms, topic clusters, discovery platform, best web resources',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': 'https://linkhub.app/'
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': 'Explore Directory',
            'item': 'https://linkhub.app/explore'
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        'name': 'Explore Web Directory & Topic Clusters',
        'description': 'Curated collection of high-authority websites and digital tools.',
        'url': 'https://linkhub.app/explore'
      }
    ]
  },
  categories: {
    title: 'Category Hub & Silo Architecture — Website Taxonomy | LinkHub',
    description: 'Browse categorized bookmarks by topic silo including Artificial Intelligence, Developer Tools, Design & UI/UX, News, and Productivity.',
    canonicalPath: 'categories',
    keywords: 'bookmark categories, website taxonomy, topic silos, AI links, dev tools, UI UX bookmarks, organized links',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': 'https://linkhub.app/'
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': 'Categories',
            'item': 'https://linkhub.app/categories'
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        'name': 'Bookmark Categories & Silo Taxonomy',
        'description': 'Structured topic silos for efficient bookmark discovery.',
        'url': 'https://linkhub.app/categories'
      }
    ]
  },
  collections: {
    title: 'Curated Link Collections & Resource Hubs | LinkHub',
    description: 'Discover curated bookmark collections, topic bundles, and specialized resource directories built for modern digital workflows.',
    canonicalPath: 'collections',
    keywords: 'link collections, curated bookmarks, resource hubs, website bundles, developer collections, productivity stacks',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': 'https://linkhub.app/'
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': 'Collections',
            'item': 'https://linkhub.app/collections'
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        'name': 'Curated Link Collections & Resource Hubs',
        'description': 'Specialized bundles of curated websites and tools.',
        'url': 'https://linkhub.app/collections'
      }
    ]
  },
  favorites: {
    title: 'Favorite Websites & Starred Bookmarks | LinkHub',
    description: 'Quick access to your most important starred websites and favorite online tools with instant debounced filtering.',
    canonicalPath: 'favorites',
    keywords: 'favorite websites, starred bookmarks, top web tools, essential links, quick access bookmarks',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': 'https://linkhub.app/'
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': 'Favorites',
            'item': 'https://linkhub.app/favorites'
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        'name': 'Favorite Websites & Starred Bookmarks',
        'url': 'https://linkhub.app/favorites'
      }
    ]
  },
  recent: {
    title: 'Recently Accessed Websites & History | LinkHub',
    description: 'Review your recently opened websites and browsing history with structured timestamp sorting and search.',
    canonicalPath: 'recent',
    keywords: 'recent bookmarks, website history, recently opened links, link audit, history tracker',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': 'https://linkhub.app/'
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': 'Recent History',
            'item': 'https://linkhub.app/recent'
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        'name': 'Recently Accessed Websites & History',
        'url': 'https://linkhub.app/recent'
      }
    ]
  }
};

export function useSEOManager(activePage: ActivePage): void {
  useEffect(() => {
    const config = SEO_CONFIG[activePage] || SEO_CONFIG.dashboard;
    const fullCanonicalUrl = `https://linkhub.app/${config.canonicalPath}`;

    // 1. Update Document Title
    document.title = config.title;

    // 2. Update Meta Description
    let descMeta = document.querySelector('meta[name="description"]');
    if (!descMeta) {
      descMeta = document.createElement('meta');
      descMeta.setAttribute('name', 'description');
      document.head.appendChild(descMeta);
    }
    descMeta.setAttribute('content', config.description);

    // 3. Update Meta Keywords
    let keywordsMeta = document.querySelector('meta[name="keywords"]');
    if (!keywordsMeta) {
      keywordsMeta = document.createElement('meta');
      keywordsMeta.setAttribute('name', 'keywords');
      document.head.appendChild(keywordsMeta);
    }
    keywordsMeta.setAttribute('content', config.keywords);

    // 4. Update Canonical Link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', fullCanonicalUrl);

    // 5. Update OpenGraph Tags
    const updateOG = (property: string, content: string) => {
      let meta = document.querySelector(`meta[property="${property}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('property', property);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };
    updateOG('og:title', config.title);
    updateOG('og:description', config.description);
    updateOG('og:url', fullCanonicalUrl);

    // 6. Update Twitter Card Tags
    const updateTwitter = (name: string, content: string) => {
      let meta = document.querySelector(`meta[name="${name}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', name);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };
    updateTwitter('twitter:title', config.title);
    updateTwitter('twitter:description', config.description);

    // 7. Dynamic JSON-LD Structured Data Injection
    const scriptId = 'dynamic-page-schema';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': config.schema
    });
  }, [activePage]);
}
