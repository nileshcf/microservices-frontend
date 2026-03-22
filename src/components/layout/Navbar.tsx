/**
 * Navbar — Nike-style sticky top navigation
 *
 * Structure:
 *   1. Promo bar (thin strip with scrolling promo text)
 *   2. Main nav (logo · links · action icons)
 *   3. Mobile menu (slide-down drawer)
 *
 * Auth-aware: shows user avatar when logged in, otherwise "Sign In".
 */

import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectIsAuthenticated } from '@/features/auth/store/authSelectors';
import { selectUserProfile, selectUserDisplayName, selectUserInitial } from '@/features/user/store/userSelectors';
import { logoutThunk }     from '@/features/auth/store/authSlice';
import { clearProfile }    from '@/features/user/store/userSlice';
import { ROUTES }          from '@/config/constants';
import type { AppDispatch } from '@/lib/redux/store';

// ── Icons (inline SVGs) ──────────────────────────────────────────────────────

const SearchIcon: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
  </svg>
);

const HeartIcon: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
  </svg>
);

const BagIcon: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
  </svg>
);

const MenuIcon: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
  </svg>
);

const CloseIcon: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
  </svg>
);

// ── Promo messages ───────────────────────────────────────────────────────────

const PROMO_MESSAGES = [
  'Free Shipping On Orders Over $150',
  'New Members: 15% Off Your First Order',
  'Spring Collection Now Available',
];

// ── Nav links ────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: 'New & Featured', href: '/' },
  { label: 'Men',            href: '/' },
  { label: 'Women',          href: '/' },
  { label: 'Kids',           href: '/' },
  { label: 'Sale',           href: '/' },
];

// ── Component ────────────────────────────────────────────────────────────────

const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled]     = useState(false);
  const [promoIndex, setPromoIndex] = useState(0);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const location        = useLocation();
  const navigate        = useNavigate();
  const dispatch        = useDispatch<AppDispatch>();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const profile         = useSelector(selectUserProfile);
  const displayName     = useSelector(selectUserDisplayName);
  const initial         = useSelector(selectUserInitial);

  // Track scroll for shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Rotate promo messages
  useEffect(() => {
    const timer = setInterval(() => {
      setPromoIndex((i) => (i + 1) % PROMO_MESSAGES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname]);

  // Close user menu on outside click
  useEffect(() => {
    if (!userMenuOpen) return;
    const handleClick = () => setUserMenuOpen(false);
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [userMenuOpen]);

  const handleLogout = async () => {
    await dispatch(logoutThunk());
    dispatch(clearProfile());
    navigate(ROUTES.LOGIN, { replace: true });
  };

  return (
    <header className="sticky top-0 z-50">
      {/* ── Promo bar ─────────────────────────────────────────────── */}
      <div className="bg-brand-100 text-center">
        <p className="py-2 text-[11px] font-medium tracking-wide text-brand-700 transition-opacity duration-500">
          {PROMO_MESSAGES[promoIndex]}
        </p>
      </div>

      {/* ── Main nav ──────────────────────────────────────────────── */}
      <nav
        className={`bg-white transition-shadow duration-300 ${
          scrolled ? 'shadow-nav' : ''
        }`}
      >
        <div className="section-container flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="text-xl font-bold tracking-[-0.04em] uppercase text-brand-950">
              Elevate
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="nav-link py-1 text-[13px]"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Action icons */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Search"
              className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full hover:bg-brand-100 text-brand-950"
            >
              <SearchIcon />
            </button>
            <button
              type="button"
              aria-label="Wishlist"
              className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full hover:bg-brand-100 text-brand-950"
            >
              <HeartIcon />
            </button>
            <button
              type="button"
              aria-label="Cart"
              className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-brand-100 text-brand-950 relative"
            >
              <BagIcon />
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand-950 text-[9px] font-bold text-white">
                0
              </span>
            </button>

            {/* Auth-aware: User avatar or Sign In */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setUserMenuOpen(!userMenuOpen); }}
                  className="hidden md:flex items-center gap-2 ml-2"
                  aria-label="User menu"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-950 text-xs font-semibold text-white transition-transform hover:scale-105">
                    {initial}
                  </div>
                  {displayName && (
                    <span className="text-[13px] font-medium text-brand-950 max-w-[100px] truncate">
                      {displayName}
                    </span>
                  )}
                </button>

                {/* Dropdown */}
                {userMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-52 rounded-xl border border-surface-border bg-white py-2 shadow-card-lg animate-fade-in z-50">
                    {profile && (
                      <div className="px-4 py-2 border-b border-surface-border mb-1">
                        <p className="text-sm font-semibold text-brand-950 truncate">{profile.name || profile.username}</p>
                        <p className="text-xs text-ink-muted truncate">{profile.email}</p>
                      </div>
                    )}
                    <Link
                      to={ROUTES.DASHBOARD}
                      className="block px-4 py-2 text-sm text-brand-950 hover:bg-surface-subtle transition-colors"
                    >
                      Dashboard
                    </Link>
                    <Link
                      to={ROUTES.PROFILE}
                      className="block px-4 py-2 text-sm text-brand-950 hover:bg-surface-subtle transition-colors"
                    >
                      Profile
                    </Link>
                    <div className="border-t border-surface-border mt-1 pt-1">
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-accent hover:bg-accent-light transition-colors"
                      >
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/auth/login"
                className="hidden md:inline-flex text-[13px] font-medium text-brand-950 hover:text-brand-600 ml-2"
              >
                Sign In
              </Link>
            )}

            {/* Mobile menu toggle */}
            <button
              type="button"
              aria-label="Toggle menu"
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full hover:bg-brand-100 text-brand-950"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* ── Mobile drawer ─────────────────────────────────────────── */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-surface-border animate-fade-in">
            <div className="section-container py-6 space-y-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="block py-3 text-lg font-semibold text-brand-950 hover:text-brand-600"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-surface-border mt-4">
                {isAuthenticated ? (
                  <>
                    <Link
                      to={ROUTES.DASHBOARD}
                      className="block py-3 text-lg font-semibold text-brand-950 hover:text-brand-600"
                    >
                      Dashboard
                    </Link>
                    <Link
                      to={ROUTES.PROFILE}
                      className="block py-3 text-lg font-semibold text-brand-950 hover:text-brand-600"
                    >
                      Profile
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="block py-3 text-lg font-semibold text-accent hover:text-accent-hover"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <Link
                    to="/auth/login"
                    className="block py-3 text-lg font-semibold text-brand-950 hover:text-brand-600"
                  >
                    Sign In
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
