import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type PageSlug =
  | 'index.html'
  | 'shop.html'
  | 'about.html'
  | 'services.html'
  | 'contact.html'
  | 'cart.html'
  | 'faq.html';

interface RouteState {
  page: PageSlug;
  searchParams: URLSearchParams;
  hash: string;
}

const PAGE_TITLES: Record<PageSlug, string> = {
  'index.html': 'MediCare Pharmacy – Trusted Medicines & Healthcare Store',
  'shop.html': 'Shop Medicines & Healthcare Products – MediCare Pharmacy',
  'about.html': 'About MediCare Pharmacy – Genuine Medicines & Care',
  'services.html': 'Pharmacy Services & Rx Review – MediCare Pharmacy',
  'contact.html': 'Contact Us & Store Location – MediCare Pharmacy',
  'cart.html': 'Shopping Cart & Order Enquiry – MediCare Pharmacy',
  'faq.html': 'Frequently Asked Questions – MediCare Pharmacy',
};

function parseCurrentLocation(): RouteState {
  const pathname = window.location.pathname;
  const cleanSegment = pathname.split('/').filter(Boolean).pop() || 'index.html';

  const validPages: PageSlug[] = [
    'index.html',
    'shop.html',
    'about.html',
    'services.html',
    'contact.html',
    'cart.html',
    'faq.html',
  ];

  const matchedPage = validPages.includes(cleanSegment as PageSlug)
    ? (cleanSegment as PageSlug)
    : 'index.html';

  return {
    page: matchedPage,
    searchParams: new URLSearchParams(window.location.search),
    hash: window.location.hash,
  };
}

interface RouterContextValue {
  page: PageSlug;
  searchParams: URLSearchParams;
  hash: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<RouteState>(() => parseCurrentLocation());

  useEffect(() => {
    document.title = PAGE_TITLES[route.page];
  }, [route.page]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseCurrentLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (route.hash) {
      const targetId = route.hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [route.page, route.hash, route.searchParams]);

  const navigate = useCallback((to: string) => {
    const normalized = to.startsWith('/') ? to : `/${to}`;
    window.history.pushState({}, '', normalized);
    setRoute(parseCurrentLocation());
  }, []);

  return (
    <RouterContext.Provider
      value={{
        page: route.page,
        searchParams: route.searchParams,
        hash: route.hash,
        navigate,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}
