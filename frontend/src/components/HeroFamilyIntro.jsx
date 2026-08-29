import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Users } from 'lucide-react';
import featuredDefault from '../assets/family_gathering_warm_light.jpg';

const EASE_OUT_QUINT = [0.23, 1, 0.32, 1];

const fadeUp = {
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
};

/**
 * HeroFamilyIntro — warm, editorial homepage entry.
 * Staggered diagonal composition: eyebrow/headline, subhead+CTAs, and the
 * featured photograph each begin on a different grid column, per the
 * asymmetric-grid opening move.
 *
 * Props: familyTitle, intro, stats, featuredPhoto
 */
export default function HeroFamilyIntro({ familyTitle, intro, stats, featuredPhoto }) {
  const title = familyTitle ?? 'Our Family Archive';
  const lede =
    intro ??
    'Preserving the people, stories, and memories that make our family who we are.';

  const statItems = (stats ?? [])
    .map((s) => {
      if (s == null) return null;
      if (typeof s === 'object') {
        return { value: s.value ?? s.count ?? '—', label: s.label ?? s.name ?? '' };
      }
      return { value: s, label: '' };
    })
    .filter(Boolean)
    .slice(0, 3);

  const photoSrc = featuredPhoto ?? featuredDefault;
  const photoAlt =
    typeof featuredPhoto === 'object' && featuredPhoto?.alt
      ? featuredPhoto.alt
      : 'The family gathered together in warm light';

  const resolvedPhoto = typeof photoSrc === 'string' ? photoSrc : featuredDefault;

  return (
    <section
      className="relative overflow-hidden bg-[#f3eee5]"
      aria-label="Family introduction"
    >
      {/* subtle paper-grain detail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(70,50,29,0.06) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />
      {/* soft warm wash, top right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-[#e6d3ad]/40 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-16 sm:pt-20 lg:px-10 lg:pb-28 lg:pt-24">
        <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-10">
          {/* ── Row 1: headline block — starts at column 1 ───────────────── */}
          <motion.div
            className="lg:col-span-7 lg:col-start-1"
            {...fadeUp}
            transition={{ duration: 0.45, ease: EASE_OUT_QUINT }}
          >
            <p className="font-['DM Sans'] text-xs font-medium uppercase tracking-[0.18em] text-[#c2985b]">
              A Living Family Heritage
            </p>
            <h1 className="mt-4 text-balance font-['Cormorant Garamond'] text-5xl font-bold leading-[1.02] tracking-[-0.02em] text-[#46321d] sm:text-6xl lg:text-7xl">
              {title}
            </h1>
            <div
              aria-hidden="true"
              className="mt-6 h-px w-24 bg-[#c2985b]"
            />
          </motion.div>

          {/* ── Row 2: subhead + CTAs — offset to column 3 (the diagonal) ── */}
          <motion.div
            className="lg:col-span-5 lg:col-start-3"
            {...fadeUp}
            transition={{ duration: 0.45, ease: EASE_OUT_QUINT, delay: 0.12 }}
          >
            <p className="max-w-xl text-pretty font-['DM Sans'] text-lg leading-relaxed text-[#46321d]/75">
              {lede}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.div
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              >
                <Link
                  to="/family-tree"
                  className="inline-flex items-center gap-2 rounded-[20px] bg-[#46321d] px-8 py-3 font-['DM Sans'] text-sm font-semibold text-[#f3eee5] shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-colors duration-150 hover:bg-[#5a4228]"
                >
                  Explore Family Tree
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              >
                <Link
                  to="/people"
                  className="inline-flex items-center gap-2 rounded-[20px] border border-[#c2985b] bg-transparent px-8 py-3 font-['DM Sans'] text-sm font-semibold text-[#46321d] transition-colors duration-150 hover:bg-[#c2985b]/10"
                >
                  <Users className="h-4 w-4" aria-hidden="true" />
                  Meet the Family
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* ── Row 3: featured photograph — offset to column 6 ──────────── */}
          <motion.figure
            className="lg:col-span-6 lg:col-start-6 lg:-mt-4"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT_QUINT, delay: 0.24 }}
          >
            <div className="overflow-hidden rounded-[20px] shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
              <img
                src={resolvedPhoto}
                alt={photoAlt}
                className="aspect-[4/3] w-full object-cover"
                loading="eager"
              />
            </div>
            <figcaption className="mt-3 flex items-baseline gap-3 pl-1">
              <span
                aria-hidden="true"
                className="inline-block h-px w-8 self-center bg-[#c2985b]"
              />
              <span className="font-['DM Sans'] text-xs font-medium uppercase tracking-[0.14em] text-[#46321d]/60">
                From the family album
              </span>
            </figcaption>
          </motion.figure>

          {/* ── Stat band — large serif numerals, back at column 1 ───────── */}
          {statItems.length > 0 && (
            <motion.dl
              className="flex flex-wrap gap-x-14 gap-y-8 border-t border-[#c2985b]/40 pt-8 lg:col-span-8 lg:col-start-1"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT_QUINT, delay: 0.36 }}
            >
              {statItems.map((s, i) => (
                <div key={`${s.label}-${i}`} className="min-w-[7rem]">
                  <dd className="font-['Cormorant Garamond'] text-5xl font-bold tabular-nums tracking-[-0.03em] text-[#46321d] lg:text-6xl">
                    {s.value}
                  </dd>
                  <dt className="mt-1 font-['DM Sans'] text-xs font-medium uppercase tracking-[0.14em] text-[#46321d]/60">
                    {s.label}
                  </dt>
                </div>
              ))}
            </motion.dl>
          )}
        </div>
      </div>
    </section>
  );
}
