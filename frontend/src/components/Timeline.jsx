import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, User } from 'lucide-react';

/**
 * Timeline — Chronological family history display.
 * Aesthetic: bold-editorial, warm heritage archive.
 * Light ivory background, Cormorant Garamond display, DM Sans body.
 * Accent gold/sand (#c2985b), primary deep brown (#46321d), secondary sand (#e6d3ad).
 */

const TYPE_META = {
  birth:      { label: 'Birth',      color: '#c2985b' },
  marriage:   { label: 'Marriage',   color: '#a67c52' },
  death:      { label: 'Passing',    color: '#6b4f35' },
  graduation: { label: 'Graduation', color: '#8a6d3b' },
  relocation: { label: 'Relocation', color: '#7a5c3e' },
  achievement:{ label: 'Achievement',color: '#b08d4f' },
  event:      { label: 'Event',      color: '#c2985b' },
};

function getTypeMeta(type) {
  if (!type) return TYPE_META.event;
  const key = String(type).toLowerCase();
  return TYPE_META[key] || TYPE_META.event;
}

function formatYear(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return String(dateStr).slice(0, 4);
  return d.getFullYear();
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return String(dateStr);
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
}

export default function Timeline({ events }) {
  const sorted = useMemo(() => {
    const list = Array.isArray(events) ? [...events] : [];
    return list.sort((a, b) => {
      const da = new Date(a?.date || a?.eventDate || 0).getTime() || 0;
      const db = new Date(b?.date || b?.eventDate || 0).getTime() || 0;
      return da - db;
    });
  }, [events]);

  if (!sorted.length) {
    return (
      <section className="w-full bg-[#f3eee5] py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-['DM_Sans'] text-[#46321d]/60 text-lg">
            No timeline events recorded yet.
          </p>
        </div>
      </section>
    );
  }

  // Group events by decade for editorial rhythm
  const decades = useMemo(() => {
    const groups = [];
    let currentDecade = null;
    sorted.forEach((ev) => {
      const year = formatYear(ev?.date || ev?.eventDate);
      const decade = year ? Math.floor(Number(year) / 10) * 10 : 'Unknown';
      if (decade !== currentDecade) {
        currentDecade = decade;
        groups.push({ decade, events: [] });
      }
      groups[groups.length - 1].events.push(ev);
    });
    return groups;
  }, [sorted]);

  return (
    <section className="w-full bg-[#f3eee5] py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="mb-20">
          <span className="font-['DM_Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#c2985b]">
            Our History
          </span>
          <h2 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl font-bold text-[#46321d] mt-3 text-balance leading-[1.05] tracking-[-0.02em]">
            A Family Through Time
          </h2>
          <div className="w-16 h-px bg-[#c2985b] mt-6" />
        </div>

        {/* Timeline spine */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-[#e6d3ad] md:-translate-x-1/2" />

          {decades.map((group, gi) => (
            <div key={group.decade} className="mb-20 last:mb-0">
              {/* Decade marker */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
                className="relative flex items-center mb-12 md:justify-center"
              >
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-[#c2985b] md:-translate-x-1/2 -translate-x-[5px]" />
                <span className="ml-12 md:ml-0 font-['Cormorant_Garamond'] text-4xl md:text-5xl font-bold text-[#46321d]/20 tracking-[-0.03em]">
                  {group.decade === 'Unknown' ? 'Undated' : `${group.decade}s`}
                </span>
              </motion.div>

              {/* Events in this decade */}
              <div className="space-y-10">
                {group.events.map((ev, i) => {
                  const meta = getTypeMeta(ev?.type || ev?.eventType);
                  const isLeft = i % 2 === 0;
                  const year = formatYear(ev?.date || ev?.eventDate);
                  const fullDate = formatDate(ev?.date || ev?.eventDate);
                  const title = ev?.title || ev?.name || 'Untitled Event';
                  const description = ev?.description || ev?.details || '';
                  const location = ev?.location || ev?.place || '';
                  const personName = ev?.personName || ev?.person?.name || '';

                  return (
                    <motion.article
                      key={ev?.id ?? `${gi}-${i}`}
                      initial={{ opacity: 0, y: 32 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{
                        duration: 0.45,
                        ease: [0.23, 1, 0.32, 1],
                        delay: i * 0.06,
                      }}
                      className={`relative flex flex-col md:flex-row items-start ${
                        isLeft ? 'md:flex-row-reverse' : ''
                      }`}
                    >
                      {/* Dot on spine */}
                      <div className="absolute left-4 md:left-1/2 top-6 w-3 h-3 rounded-full border-2 border-[#c2985b] bg-[#f3eee5] md:-translate-x-1/2 -translate-x-[5px] z-10" />

                      {/* Spacer for alternating layout */}
                      <div className="hidden md:block md:w-1/2" />

                      {/* Card */}
                      <div
                        className={`ml-12 md:ml-0 md:w-1/2 ${
                          isLeft ? 'md:pr-12' : 'md:pl-12'
                        }`}
                      >
                        <div className="bg-white rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-shadow duration-300 p-6 md:p-8 border border-[#e6d3ad]/40">
                          {/* Year + type badge */}
                          <div className="flex items-center gap-3 mb-4">
                            <span className="font-['Cormorant_Garamond'] text-3xl font-bold text-[#46321d] tracking-[-0.02em]">
                              {year}
                            </span>
                            <span
                              className="font-['DM_Sans'] text-[10px] font-semibold uppercase tracking-[0.08em] px-2.5 py-1 rounded-full"
                              style={{
                                backgroundColor: `${meta.color}18`,
                                color: meta.color,
                              }}
                            >
                              {meta.label}
                            </span>
                          </div>

                          {/* Title */}
                          <h3 className="font-['Cormorant_Garamond'] text-2xl font-bold text-[#46321d] leading-snug text-balance">
                            {title}
                          </h3>

                          {/* Description */}
                          {description && (
                            <p className="font-['DM_Sans'] text-[#46321d]/75 text-base leading-relaxed mt-3 text-pretty">
                              {description}
                            </p>
                          )}

                          {/* Meta row */}
                          <div className="flex flex-wrap items-center gap-4 mt-5 pt-4 border-t border-[#e6d3ad]/50">
                            {fullDate && (
                              <span className="inline-flex items-center gap-1.5 font-['DM_Sans'] text-xs text-[#46321d]/60">
                                <Calendar size={13} strokeWidth={2} />
                                {fullDate}
                              </span>
                            )}
                            {location && (
                              <span className="inline-flex items-center gap-1.5 font-['DM_Sans'] text-xs text-[#46321d]/60">
                                <MapPin size={13} strokeWidth={2} />
                                {location}
                              </span>
                            )}
                            {personName && (
                              <span className="inline-flex items-center gap-1.5 font-['DM_Sans'] text-xs text-[#46321d]/60">
                                <User size={13} strokeWidth={2} />
                                {personName}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
