import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

/**
 * FamilyStatsBoard — at-a-glance family statistics.
 *
 * Renders a heritage-editorial stat band: oversized serif numerals in the
 * display face (Cormorant Garamond), small tracked uppercase labels in the
 * body face (DM Sans), hairline tan rules, on the warm ivory surface.
 *
 * Accepts `statistics` in any of these shapes (null-safe throughout):
 *   - Array:  [{ label: 'Family Members', value: 12 }, ...]
 *   - Object: { members: 12, generations: 4, branches: 3, albums: 8 }
 *   - Object with nested list: { stats: [...] } / { items: [...] }
 */

const LABEL_OVERRIDES = {
  members: 'Family Members',
  people: 'Family Members',
  persons: 'Family Members',
  generations: 'Generations',
  branches: 'Family Branches',
  albums: 'Family Albums',
  photos: 'Photographs',
  photographs: 'Photographs',
  stories: 'Family Stories',
  events: 'Life Events',
};

function humanizeKey(key) {
  if (!key) return '';
  const normalized = String(key).replace(/[_-]+/g, ' ').trim();
  const lower = normalized.toLowerCase().replace(/\s+/g, '');
  if (LABEL_OVERRIDES[lower]) return LABEL_OVERRIDES[lower];
  return normalized
    .split(' ')
    .map((w) => (w ? w.charAt(0).toUpperCase() + w.slice(1) : ''))
    .join(' ');
}

function normalizeStatistics(statistics) {
  if (!statistics) return [];

  // Array shape: [{ label, value }]
  if (Array.isArray(statistics)) {
    return statistics
      .filter((s) => s && typeof s === 'object')
      .map((s) => ({
        label: s.label ?? s.name ?? s.title ?? humanizeKey(s.key),
        value: s.value ?? s.count ?? s.total ?? 0,
        note: s.note ?? s.caption ?? null,
      }))
      .filter((s) => s.label);
  }

  // Object with a nested list
  if (typeof statistics === 'object') {
    const nested = statistics.stats ?? statistics.items ?? statistics.data;
    if (Array.isArray(nested)) return normalizeStatistics(nested);

    // Plain key/value map
    return Object.entries(statistics)
      .filter(([, v]) => typeof v === 'number' || typeof v === 'string')
      .map(([k, v]) => ({ label: humanizeKey(k), value: v ?? 0, note: null }));
  }

  return [];
}

/** Count-up numeral that eases to its target when scrolled into view. */
function CountUp({ value, duration = 1.4 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const numeric = typeof value === 'number' ? value : parseInt(value, 10);
  const isNumeric = Number.isFinite(numeric);
  const [display, setDisplay] = useState(isNumeric ? 0 : value);

  useEffect(() => {
    if (!inView || !isNumeric) {
      if (isNumeric) setDisplay(numeric);
      return;
    }
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / (duration * 1000), 1);
      // ease-out-quint
      const eased = 1 - Math.pow(1 - t, 5);
      setDisplay(Math.round(eased * numeric));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, numeric, isNumeric, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {isNumeric ? display : value ?? '—'}
    </span>
  );
}

export default function FamilyStatsBoard({ statistics }) {
  const stats = normalizeStatistics(statistics);

  if (stats.length === 0) return null;

  // Asymmetric editorial composition: first stat is dominant (oversized),
  // the rest sit in a quieter row beside/below it — never a uniform grid.
  const [lead, ...rest] = stats;

  return (
    <section
      aria-label="Family statistics"
      className="relative w-full bg-[#f3eee5] py-16 md:py-24"
    >
      {/* faint linen texture via layered radial tints */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(70,50,29,0.05) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.14em] text-[#c2985b]"
        >
          The family at a glance
        </motion.p>

        <motion.hr
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="mt-4 h-px w-24 origin-left border-0 bg-[#c2985b]/60"
        />

        <div className="mt-10 grid grid-cols-1 gap-10 md:mt-14 md:grid-cols-12 md:gap-8">
          {/* Dominant stat — oversized numeral, offset to the left columns */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="md:col-span-5 md:border-r md:border-[#e6d3ad] md:pr-10"
          >
            <div className="font-['Cormorant_Garamond'] text-7xl font-bold leading-none tracking-[-0.03em] text-[#46321d] md:text-8xl lg:text-9xl">
              <CountUp value={lead.value} />
            </div>
            <p className="mt-4 font-['DM_Sans'] text-sm font-medium uppercase tracking-[0.12em] text-[#46321d]/70">
              {lead.label}
            </p>
            {lead.note && (
              <p className="mt-2 max-w-xs font-['DM_Sans'] text-sm leading-relaxed text-[#46321d]/60">
                {lead.note}
              </p>
            )}
          </motion.div>

          {/* Remaining stats — stacked asymmetrically, staggered entrance */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:col-span-7 md:grid-cols-3 md:content-center">
            {(rest ?? []).map((stat, i) => (
              <motion.div
                key={`${stat.label}-${i}`}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{
                  duration: 0.45,
                  ease: [0.23, 1, 0.32, 1],
                  delay: 0.08 + Math.min(i, 5) * 0.06,
                }}
                className={i % 3 === 1 ? 'md:translate-y-6' : ''}
              >
                <div className="font-['Cormorant_Garamond'] text-5xl font-semibold leading-none tracking-[-0.02em] text-[#46321d] md:text-6xl">
                  <CountUp value={stat.value} />
                </div>
                <hr className="mt-3 h-px w-10 border-0 bg-[#c2985b]/50" />
                <p className="mt-3 font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.12em] text-[#46321d]/70">
                  {stat.label}
                </p>
                {stat.note && (
                  <p className="mt-1 font-['DM_Sans'] text-xs leading-relaxed text-[#46321d]/55">
                    {stat.note}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
