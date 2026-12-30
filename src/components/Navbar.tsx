import {useState} from 'react';
import {Menu, Moon, Sun, X} from 'lucide-react';
import {PageRoute, RESTAURANT_INFO} from '../data/restaurantData';

interface NavbarProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_ITEMS: {id: PageRoute; label: string}[] = [
  {id: 'home', label: 'Home'},
  {id: 'menu', label: 'Menu'},
  {id: 'gallery', label: 'Gallery & Owner'},
  {id: 'about', label: 'About & Reviews'},
  {id: 'contact', label: 'Contact'},
];

export function Navbar({activePage, onNavigate, isDark, onToggleTheme}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageRoute) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="theme-surface sticky top-0 z-50 border-b border-[#ddd4c5] bg-[#f7f3ec]/95 backdrop-blur-md dark:border-[#2c2620] dark:bg-[#12100e]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Single clean wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight text-[#1b1714] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9e5d0c] dark:text-[#f4efe6] dark:focus-visible:outline-[#d99026]"
        >
          {RESTAURANT_INFO.shortName}
        </button>

        {/* Zone 2: Five single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex lg:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9e5d0c] dark:focus-visible:outline-[#d99026] ${
                  isActive
                    ? 'text-[#9e5d0c] dark:text-[#d99026]'
                    : 'text-[#524940] hover:text-[#1b1714] dark:text-[#b8afa2] dark:hover:text-[#f4efe6]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[2px] h-[2px] bg-[#9e5d0c] dark:bg-[#d99026]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Prominent Dark/Light mode toggle + mobile menu trigger */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#cfc4b2] bg-[#fffdf9] px-3 text-xs font-semibold text-[#1b1714] transition-colors hover:border-[#9e5d0c] hover:text-[#9e5d0c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e5d0c] dark:border-[#3a322a] dark:bg-[#1f1b17] dark:text-[#f4efe6] dark:hover:border-[#d99026] dark:hover:text-[#d99026] dark:focus-visible:outline-[#d99026]"
          >
            {isDark ? (
              <>
                <Sun className="h-4 w-4 text-[#d99026]" aria-hidden="true" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-[#9e5d0c]" aria-hidden="true" />
                <span>Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#cfc4b2] bg-[#fffdf9] text-[#1b1714] transition-colors hover:border-[#9e5d0c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e5d0c] md:hidden dark:border-[#3a322a] dark:bg-[#1f1b17] dark:text-[#f4efe6]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#ddd4c5] bg-[#fffdf9] px-4 py-3 md:hidden dark:border-[#2c2620] dark:bg-[#181512]"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex min-h-[44px] items-center justify-between rounded-md px-3 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#efe9de] text-[#9e5d0c] dark:bg-[#27221d] dark:text-[#d99026]'
                      : 'text-[#3d352e] hover:bg-[#f2ece2] dark:text-[#d4ccc0] dark:hover:bg-[#1f1b17]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs">Current</span>}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
