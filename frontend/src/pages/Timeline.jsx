import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TimelineComponent from '../components/Timeline';
import Seo from '../components/Seo';

const eras = [
  { label: '1920s – 1940s', desc: 'The founding generation — arrivals, homesteads, and the first recorded marriages.' },
  { label: '1950s – 1970s', desc: 'Growth years — new branches, migrations, and the family taking root across towns.' },
  { label: '1980s – 2000s', desc: 'Expansion — graduations, weddings, and the generation that built on what came before.' },
  { label: '2010s – Present', desc: 'The living archive — recent milestones, reunions, and the newest additions to the family.' },
];

const legend = [
  { label: 'Birth', color: '#c2985b' },
  { label: 'Marriage', color: '#46321d' },
  { label: 'Achievement', color: '#8a6d3b' },
  { label: 'Relocation', color: '#b9a06a' },
];

export default function Timeline() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f3eee5]">
      <Seo
        title="Family Timeline — Heritage Archive"
        description="Trace births, marriages, achievements, and relocations across generations in the Heritage Archive's chronological family timeline."
        canonical="https://heritage-archive-works.preview.imagine.bo/timeline"
      />
      <Header />

      <main className="flex-1">
        {/* OPENING HEADER — asymmetric grid, not a hero, not centered */}
        <section className="relative border-b border-[#c2985b]/30 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28 grid grid-cols-1 md:grid-cols-12 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              className="md:col-span-7 md:col-start-1"
            >
              <span className="text-xs uppercase tracking-[0.2em] text-[#c2985b] font-medium font-['DM_Sans']">
                Chronicle
              </span>
              <h1 className="mt-3 font-['Cormorant_Garamond'] text-5xl md:text-7xl font-bold text-[#46321d] leading-[0.98] text-balance">
                The Family, Told in Order
              </h1>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
              className="md:col-span-4 md:col-start-9 flex flex-col justify-end"
            >
              <p className="font-['DM_Sans'] text-[#46321d]/70 text-base leading-relaxed text-pretty">
                Every birth, marriage, and milestone — arranged as it happened, generation after generation.
              </p>
              <Link
                to="/stories"
                className="mt-6 inline-flex items-center gap-2 text-sm font-['DM_Sans'] font-medium text-[#46321d] border-b border-[#c2985b] pb-1 w-fit hover:text-[#c2985b] transition-colors"
              >
                Read the family stories →
              </Link>
            </motion.div>
          </div>
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-24 w-[420px] h-[420px] rounded-full opacity-10 blur-3xl"
            style={{ background: '#c2985b' }}
          />
        </section>

        {/* ERA BAND — stat-band style numerals/labels, typographic only */}
        <section className="py-20 md:py-28 bg-[#f3eee5]">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
              className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-bold text-[#46321d] mb-12 text-balance"
            >
              Four Eras, One Lineage
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-x-8 gap-y-10">
              {eras.map((era, i) => (
                <motion.div
                  key={era.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.45, delay: i * 0.06, ease: [0.23, 1, 0.32, 1] }}
                  className={`pt-6 ${i > 0 ? 'md:border-l md:border-[#c2985b]/30 md:pl-8' : ''}`}
                >
                  <div className="font-['Cormorant_Garamond'] text-2xl md:text-3xl font-semibold text-[#c2985b] tabular-nums">
                    {era.label}
                  </div>
                  <p className="mt-3 font-['DM_Sans'] text-sm text-[#46321d]/70 leading-relaxed text-pretty">
                    {era.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* LEGEND STRIP — inline typographic legend, tinted surface */}
        <section className="py-10 bg-[#e6d3ad]/40 border-y border-[#c2985b]/30">
          <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-wrap items-center gap-x-10 gap-y-4">
            <span className="text-xs uppercase tracking-[0.15em] font-['DM_Sans'] text-[#46321d]/60 font-medium">
              Event Key
            </span>
            {legend.map((item) => (
              <span key={item.label} className="flex items-center gap-2 font-['DM_Sans'] text-sm text-[#46321d]">
                <span
                  className="inline-block w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                />
                {item.label}
              </span>
            ))}
          </div>
        </section>

        {/* MAIN TIMELINE — the shared component, given room */}
        <section className="py-20 md:py-32 bg-[#f3eee5]">
          <div className="max-w-5xl mx-auto px-6 md:px-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            >
              <TimelineComponent />
            </motion.div>
          </div>
        </section>

        {/* EDITORIAL PULL-QUOTE — distinct composition, typographic only */}
        <section className="py-24 md:py-32 bg-[#46321d]">
          <div className="max-w-4xl mx-auto px-6 md:px-10 text-center">
            <motion.blockquote
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              className="font-['Cormorant_Garamond'] text-3xl md:text-5xl font-semibold text-[#f3eee5] leading-tight text-balance"
            >
              "We do not remember days, we remember moments — and this is where we keep them, in order, for those who come after."
            </motion.blockquote>
            <p className="mt-6 font-['DM_Sans'] text-sm uppercase tracking-[0.15em] text-[#c2985b]">
              From the family archive
            </p>
          </div>
        </section>

        {/* CTA BAND — inline form-adjacent closer, distinct from all above */}
        <section className="py-20 md:py-28 bg-[#e6d3ad]/30 border-t border-[#c2985b]/30">
          <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
              className="md:col-span-7"
            >
              <h3 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-bold text-[#46321d] text-balance">
                Have a milestone to add?
              </h3>
              <p className="mt-3 font-['DM_Sans'] text-[#46321d]/70 text-base leading-relaxed max-w-lg">
                Family admins can record new births, marriages, and achievements directly from the dashboard.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
              className="md:col-span-4 md:col-start-9 flex md:justify-end"
            >
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} transition={{ type: 'spring', stiffness: 400, damping: 30 }}>
                <Link
                  to="/login"
                  className="inline-block rounded-full bg-[#46321d] text-[#f3eee5] px-8 py-3.5 font-['DM_Sans'] font-medium text-sm hover:bg-[#c2985b] transition-colors"
                >
                  Get Started
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
