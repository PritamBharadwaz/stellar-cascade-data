import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, LogOut, User } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', route: '/' },
  { label: 'Family Tree', route: '/family-tree' },
  { label: 'People', route: '/people' },
  { label: 'Stories', route: '/stories' },
  { label: 'Gallery', route: '/gallery' },
  { label: 'Timeline', route: '/timeline' },
];

function BrandMark() {
  return (
    <svg
      viewBox="0 0 40 40"
      className="h-9 w-9 shrink-0"
      aria-hidden="true"
    >
      {/* Heritage archive glyph: layered branches forming an abstract tree/root mark */}
      <rect x="2" y="2" width="36" height="36" rx="8" fill="#46321d" />
      <path
        d="M20 30 V18 M20 18 C20 14 16 12 12 12 M20 18 C20 14 24 12 28 12 M20 24 C20 21 17 19 14 19 M20 24 C20 21 23 19 26 19"
        stroke="#c2985b"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="20" cy="9" r="2" fill="#e6d3ad" />
    </svg>
  );
}

export default function Header({ user, onLoginClick, onSignupClick, onLogoutClick }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isActive = (route) => {
    if (route === '/') return location.pathname === '/';
    return location.pathname.startsWith(route);
  };

  const handleLogin = () => {
    if (typeof onLoginClick === 'function') {
      onLoginClick();
    } else {
      navigate('/login');
    }
  };

  const handleSignup = () => {
    if (typeof onSignupClick === 'function') {
      onSignupClick();
    } else {
      navigate('/signup');
    }
  };

  const handleLogout = () => {
    if (typeof onLogoutClick === 'function') {
      onLogoutClick();
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-[background-color,box-shadow,border-color] duration-200 ${
        scrolled
          ? 'bg-[#f3eee5]/95 shadow-[0_1px_3px_rgba(70,50,29,0.08)] border-[#d8c9a8]'
          : 'bg-[#f3eee5] border-[#e0d5bd]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand lockup */}
        <Link
          to="/"
          className="flex items-center gap-3 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-[#c2985b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f3eee5]"
          aria-label="Heritage Archive home"
        >
          <BrandMark />
          <span className="flex flex-col leading-none">
            <span className="font-['Cormorant_Garamond'] text-xl font-bold tracking-[-0.01em] text-[#46321d]">
              Heritage
            </span>
            <span className="font-['DM_Sans'] text-[0.65rem] font-medium uppercase tracking-[0.18em] text-[#8a6f4d]">
              Family Archive
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.route);
            return (
              <Link
                key={link.route}
                to={link.route}
                className={`relative rounded-md px-3 py-2 font-['DM_Sans'] text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#c2985b] ${
                  active
                    ? 'text-[#46321d]'
                    : 'text-[#7a6547] hover:text-[#46321d]'
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-3 -bottom-[1px] h-[2px] rounded-full bg-[#c2985b]"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop auth actions */}
        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <>
              <span className="flex items-center gap-2 rounded-full border border-[#d8c9a8] bg-[#ede6d6] px-3 py-1.5 font-['DM_Sans'] text-sm font-medium text-[#46321d]">
                <User className="h-4 w-4 text-[#8a6f4d]" aria-hidden="true" />
                <span className="max-w-[10rem] truncate">{user?.name ?? user?.email ?? 'Member'}</span>
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-1.5 rounded-md border border-[#d8c9a8] bg-transparent px-4 py-2 font-['DM_Sans'] text-sm font-semibold text-[#46321d] transition-colors duration-150 hover:bg-[#e6d3ad]/40 active:scale-95"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Log out
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={handleLogin}
                className="rounded-md border border-[#d8c9a8] bg-transparent px-4 py-2 font-['DM_Sans'] text-sm font-semibold text-[#46321d] transition-colors duration-150 hover:bg-[#e6d3ad]/40 active:scale-95"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={handleSignup}
                className="rounded-md bg-[#46321d] px-5 py-2 font-['DM_Sans'] text-sm font-semibold text-[#f3eee5] shadow-[0_1px_3px_rgba(70,50,29,0.2)] transition-[background-color,box-shadow] duration-150 hover:bg-[#5a4228] hover:shadow-[0_4px_12px_rgba(70,50,29,0.18)] active:scale-95"
              >
                Get Started
              </button>
            </>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-md text-[#46321d] transition-colors duration-150 hover:bg-[#e6d3ad]/40 active:scale-95 md:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden border-t border-[#e0d5bd] bg-[#f3eee5] md:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.route);
                return (
                  <Link
                    key={link.route}
                    to={link.route}
                    className={`rounded-md px-3 py-2.5 font-['DM_Sans'] text-base font-medium transition-colors duration-150 ${
                      active
                        ? 'bg-[#e6d3ad]/50 text-[#46321d]'
                        : 'text-[#7a6547] hover:bg-[#e6d3ad]/30 hover:text-[#46321d]'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="mt-3 flex flex-col gap-2 border-t border-[#e0d5bd] pt-4">
                {user ? (
                  <>
                    <span className="flex items-center gap-2 px-3 py-2 font-['DM_Sans'] text-sm font-medium text-[#46321d]">
                      <User className="h-4 w-4 text-[#8a6f4d]" aria-hidden="true" />
                      <span className="truncate">{user?.name ?? user?.email ?? 'Member'}</span>
                    </span>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex items-center justify-center gap-1.5 rounded-md border border-[#d8c9a8] px-4 py-2.5 font-['DM_Sans'] text-sm font-semibold text-[#46321d] transition-colors duration-150 hover:bg-[#e6d3ad]/40 active:scale-95"
                    >
                      <LogOut className="h-4 w-4" aria-hidden="true" />
                      Log out
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={handleLogin}
                      className="rounded-md border border-[#d8c9a8] px-4 py-2.5 font-['DM_Sans'] text-sm font-semibold text-[#46321d] transition-colors duration-150 hover:bg-[#e6d3ad]/40 active:scale-95"
                    >
                      Log in
                    </button>
                    <button
                      type="button"
                      onClick={handleSignup}
                      className="rounded-md bg-[#46321d] px-4 py-2.5 font-['DM_Sans'] text-sm font-semibold text-[#f3eee5] transition-colors duration-150 hover:bg-[#5a4228] active:scale-95"
                    >
                      Get Started
                    </button>
                  </>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
