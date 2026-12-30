/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {
  DEFAULT_MENU_ITEMS,
  DEFAULT_OWNER_PROFILE,
  DEFAULT_RESPONSIBLE_SERVICE_NOTICE,
  MenuItem,
  OwnerProfile,
  PageRoute,
} from './data/restaurantData';
import {Navbar} from './components/Navbar';
import {Footer} from './components/Footer';
import {HomePage} from './pages/HomePage';
import {MenuPage} from './pages/MenuPage';
import {GalleryOwnerPage} from './pages/GalleryOwnerPage';
import {AboutReviewsPage} from './pages/AboutReviewsPage';
import {ContactLocationPage} from './pages/ContactLocationPage';

const THEME_KEY = 'three-star-theme';
const MENU_KEY = 'three-star-menu-prices-v1';
const OWNER_KEY = 'three-star-owner-v1';
const NOTICE_KEY = 'three-star-service-notice-v1';

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'Three Star Restaurant & Bar – Nagve, Verna, Goa',
  menu: 'Menu & Bar Card – Three Star Restaurant & Bar, Goa',
  gallery: 'Gallery & Owner – Three Star Restaurant & Bar, Goa',
  about: 'About & Reviews – Three Star Restaurant & Bar, Goa',
  contact: 'Contact & Location – Three Star Restaurant & Bar, Goa',
};

function parseRouteFromHash(): PageRoute {
  const clean = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (clean === 'menu' || clean === 'gallery' || clean === 'about' || clean === 'contact') {
    return clean;
  }
  return 'home';
}

function loadSavedMenu(): MenuItem[] {
  try {
    const raw = localStorage.getItem(MENU_KEY);
    if (!raw) return DEFAULT_MENU_ITEMS;
    const priceMap = JSON.parse(raw) as Record<string, number>;
    return DEFAULT_MENU_ITEMS.map((item) => ({
      ...item,
      price: typeof priceMap[item.id] === 'number' ? priceMap[item.id] : item.price,
    }));
  } catch {
    return DEFAULT_MENU_ITEMS;
  }
}

function loadSavedOwner(): OwnerProfile {
  try {
    const raw = localStorage.getItem(OWNER_KEY);
    if (!raw) return DEFAULT_OWNER_PROFILE;
    return {...DEFAULT_OWNER_PROFILE, ...(JSON.parse(raw) as Partial<OwnerProfile>)};
  } catch {
    return DEFAULT_OWNER_PROFILE;
  }
}

function loadSavedNotice(): string {
  try {
    return localStorage.getItem(NOTICE_KEY) || DEFAULT_RESPONSIBLE_SERVICE_NOTICE;
  } catch {
    return DEFAULT_RESPONSIBLE_SERVICE_NOTICE;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>(() => parseRouteFromHash());
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => loadSavedMenu());
  const [owner, setOwner] = useState<OwnerProfile>(() => loadSavedOwner());
  const [responsibleServiceNotice, setResponsibleServiceNotice] = useState<string>(() =>
    loadSavedNotice()
  );

  // Sync theme class with document root and localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  // Listen to browser hash navigation
  useEffect(() => {
    const onHashChange = () => {
      setActivePage(parseRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update page title on route change
  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  const handleNavigate = (page: PageRoute) => {
    setActivePage(page);
    const targetHash = page === 'home' ? '#home' : `#${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleUpdatePrice = (id: string, newPrice: number) => {
    setMenuItems((prev) => {
      const next = prev.map((item) => (item.id === id ? {...item, price: newPrice} : item));
      try {
        const priceMap: Record<string, number> = {};
        for (const item of next) {
          priceMap[item.id] = item.price;
        }
        localStorage.setItem(MENU_KEY, JSON.stringify(priceMap));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleResetMenu = () => {
    setMenuItems(DEFAULT_MENU_ITEMS);
    try {
      localStorage.removeItem(MENU_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleUpdateOwner = (updated: OwnerProfile) => {
    setOwner(updated);
    try {
      localStorage.setItem(OWNER_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }
  };

  const handleUpdateNotice = (text: string) => {
    setResponsibleServiceNotice(text);
    try {
      localStorage.setItem(NOTICE_KEY, text);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="theme-surface flex min-h-screen flex-col bg-[#f7f3ec] text-[#1b1714] dark:bg-[#12100e] dark:text-[#f4efe6]">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage menuItems={menuItems} owner={owner} onNavigate={handleNavigate} />
        )}
        {activePage === 'menu' && (
          <MenuPage
            menuItems={menuItems}
            onUpdatePrice={handleUpdatePrice}
            onResetMenu={handleResetMenu}
            responsibleServiceNotice={responsibleServiceNotice}
            onUpdateNotice={handleUpdateNotice}
          />
        )}
        {activePage === 'gallery' && (
          <GalleryOwnerPage owner={owner} onUpdateOwner={handleUpdateOwner} />
        )}
        {activePage === 'about' && (
          <AboutReviewsPage responsibleServiceNotice={responsibleServiceNotice} />
        )}
        {activePage === 'contact' && <ContactLocationPage />}
      </main>

      <Footer
        activePage={activePage}
        onNavigate={handleNavigate}
        responsibleServiceNotice={responsibleServiceNotice}
      />
    </div>
  );
}
