import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const FOOTER_LINKS = [
  { label: 'Home', route: '/' },
  { label: 'Family Tree', route: '/family-tree' },
  { label: 'People', route: '/people' },
  { label: 'Gallery', route: '/gallery' },
  { label: 'Timeline', route: '/timeline' },
  { label: 'Stories', route: '/stories' },
];

const ACCOUNT_LINKS = [
  { label: 'Admin Dashboard', route: '/admin' },
  { label: 'Log in', route: '/login' },
  { label: 'Sign up', route: '/signup' },
];

function BrandGlyph() {
  return (
    <svg
      width="2.5rem"
      height="2.5rem"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* geometric-glyph: branching heritage mark built from tokens.colors */}
      <circle cx="20" cy="8" r="4" fill="#c2985b" />
      <circle cx="10" cy="30" r="4" fill="#46321d" />
      <circle cx="30" cy="30" r="4" fill="#46321d" />
      <path
        d="M20 12 L20 18 M20 18 L10 26 M20 18 L30 26"
        stroke="#c2985b"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#46321d] text-[#f3eee5]">
      {/* CTA band */}
      <div className="border-b border-[#c2985b]/25">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <motion.div
              className="md:col-span-7 md:col-start-1"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="font-['DM Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#c2985b]">
                Our living archive
              </p>
              <h2 className="mt-3 font-['Cormorant Garamond'] text-4xl md:text-5xl font-bold leading-[1.05] tracking-[-0.02em] text-balance">
                Every name has a story worth keeping.
              </h2>
            </motion.div>
            <motion.div
              className="md:col-span-4 md:col-start-9 flex md:justify-end"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1], delay: 0.08 }}
            >
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} transition={{ type: 'spring', stiffness: 400, damping: 30 }}>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 rounded-full bg-[#c2985b] px-8 py-3 font-['DM Sans'] text-sm font-semibold text-[#46321d] transition-colors duration-150 hover:brightness-105 active:scale-95"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main footer body */}
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand lockup + mission */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandGlyph />
              <div>
                <span className="font-['Cormorant Garamond'] text-2xl font-bold tracking-[-0.01em] text-[#f3eee5]">
                  Heritage
                </span>
                <span className="font-['Cormorant Garamond'] text-2xl font-semibold italic tracking-[-0.01em] text-[#c2985b]">
                  {' '}Archive
                </span>
              </div>
            </div>
            <p className="mt-5 max-w-sm font-['DM Sans'] text-sm leading-relaxed text-[#e6d3ad] text-pretty">
              Preserving the people, stories, and memories that make our family
              who we are — one generation at a time.
            </p>
          </div>

          {/* Explore links */}
          <nav className="md:col-span-3 md:col-start-7" aria-label="Footer — explore">
            <h3 className="font-['DM Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#c2985b]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((l) => (
                <li key={l.route}>
                  <Link
                    to={l.route}
                    className="font-['DM Sans'] text-sm font-medium text-[#e6d3ad] transition-colors duration-200 hover:text-[#f3eee5]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Account links */}
          <nav className="md:col-span-2 md:col-start-10" aria-label="Footer — account">
            <h3 className="font-['DM Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#c2985b]">
              Family Access
            </h3>
            <ul className="mt-4 space-y-2.5">
              {ACCOUNT_LINKS.map((l) => (
                <li key={l.route}>
                  <Link
                    to={l.route}
                    className="font-['DM Sans'] text-sm font-medium text-[#e6d3ad] transition-colors duration-200 hover:text-[#f3eee5]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom rule */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[#c2985b]/25 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-['DM Sans'] text-xs text-[#e6d3ad]/80">
            © {year} Heritage Archive. A private family record.
          </p>
          <p className="font-['DM Sans'] text-xs text-[#e6d3ad]/80">
            Built with care for the generations to come.
          </p>
        </div>
      </div>
    </footer>
  );
}
