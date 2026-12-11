import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { navLinks } from '../data';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('ysa-theme');
      if (saved) return saved === 'dark';
      return document.documentElement.classList.contains('dark');
    } catch {
      return false;
    }
  });

  const location = useLocation();

  // Apply dark/light class to <html> and save preference
  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
      localStorage.setItem('ysa-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('ysa-theme', 'light');
    }
  }, [dark]);

  // Automatically close mobile drawer when route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Close drawer on Escape key and lock background scroll while open
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line bg-canvas/85 backdrop-blur-md">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5">
          {/* Brand / Logo */}
          <Link
            to="/"
            className="font-pixel text-lg tracking-tight hover:text-accent transition-colors"
          >
            PORTFOLIO
          </Link>

          {/* Desktop Navigation + Theme Toggle */}
          <div className="hidden md:flex items-center gap-6">
            <ul className="flex items-center gap-6 text-sm">
              {navLinks.map(({ id, label, to }) => (
                <li key={id}>
                  <NavLink
                    to={to}
                    end={to === '/'}
                    className={({ isActive }) =>
                      `transition-colors hover:text-accent ${
                        isActive ? 'font-semibold text-accent' : 'text-muted'
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setDark((prev) => !prev)}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 rounded-lg border border-line bg-card text-muted hover:text-accent hover:border-accent transition-colors cursor-pointer"
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {/* Mobile Controls: Dark/Light Toggle + Menu Icon */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setDark((prev) => !prev)}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 rounded-lg border border-line bg-card text-muted hover:text-accent hover:border-accent transition-colors cursor-pointer"
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="p-2 rounded-lg border border-line bg-card text-muted hover:text-accent hover:border-accent transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!menuOpen}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 bg-black/50 backdrop-blur-xs"
        />

        {/* Sliding Panel from Right */}
        <aside
          className={`fixed top-0 right-0 bottom-0 w-64 max-w-[80vw] border-l border-line bg-canvas p-5 shadow-2xl flex flex-col justify-between transition-transform duration-300 ease-out ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-4 border-b border-line">
              <span className="font-pixel text-sm text-muted">MENU</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-1.5 rounded-lg border border-line bg-card text-muted hover:text-accent hover:border-accent transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Slide Choices */}
            <ul className="mt-5 space-y-2">
              {navLinks.map(({ id, label, to }) => (
                <li key={id}>
                  <NavLink
                    to={to}
                    end={to === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `block px-3.5 py-2.5 rounded-xl font-mono text-sm transition-colors ${
                        isActive
                          ? 'bg-accent text-canvas font-semibold'
                          : 'text-muted hover:bg-card hover:text-accent'
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Drawer Footer Quick Theme Switch */}
          <div className="pt-4 border-t border-line">
            <button
              type="button"
              onClick={() => setDark((prev) => !prev)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-line bg-card text-xs font-mono hover:border-accent transition-colors cursor-pointer"
            >
              <span>{dark ? 'Light Mode' : 'Dark Mode'}</span>
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}