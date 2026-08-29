import { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import FamilyStories from '../components/FamilyStories';
import Seo from '../components/Seo';
import oldLetters from '../assets/old_letters_and_documents.jpg';

const EASE = [0.23, 1, 0.32, 1];

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.45, ease: EASE },
};

const seedStories = [
  {
    id: 1,
    title: 'The Journey from Silchar',
    author: 'Aunt Rina',
    date: '1962',
    snippet:
      'Grandfather rarely spoke of the crossing, but the one time he did, over tea on a rainy afternoon, he described a single suitcase and a promise to his mother that he would return for the rest of the family.',
    tag: 'Migration',
  },
  {
    id: 2,
    title: 'How Grandma Learned to Bake',
    author: 'Uncle Pradeep',
    date: '1958',
    snippet:
      'Nobody taught her — she learned by watching the baker next door through a fence for three summers, then simply started baking for the whole street on festival mornings.',
    tag: 'Memory',
  },
  {
    id: 3,
    title: 'The Letter That Never Arrived',
    author: 'Maya',
    date: '1975',
    snippet:
      'For forty years the family believed the letter was lost in the post. It turned up in 2003, tucked inside a hymn book, still sealed, addressed in handwriting nobody recognized at first.',
    tag: 'Discovery',
  },
  {
    id: 4,
    title: 'Founding the Family Shop',
    author: 'Grandfather Dev',
    date: '1968',
    snippet:
      'With three hundred rupees and a borrowed cart, the first shop opened on a corner that no longer exists on any map — but the ledger, water-stained and half-legible, still survives.',
    tag: 'History',
  },
  {
    id: 5,
    title: 'The Wedding That Almost Wasn\u2019t',
    author: 'Aunt Rina',
    date: '1980',
    snippet:
      'A monsoon flood delayed the groom\u2019s party by two days. The priest waited. The guests waited. And somehow, everyone says, the ceremony felt more joyful for the waiting.',
    tag: 'Celebration',
  },
];

export default function Stories() {
  const [expanded, setExpanded] = useState(null);

  return (
    <div className="min-h-screen bg-[#f3eee5] text-[#46321d]">
      <Seo
        title="Family Stories & Memories | Heritage Archive"
        description="Read cherished family stories, memories, and histories preserved across generations — the anecdotes that never made it into any record book."
        canonical="https://heritage-archive-works.preview.imagine.bo/stories"
      />
      <Header />

      {/* Asymmetric editorial page header */}
      <section className="relative border-b border-[#c2985b]/30 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-10 pt-32 pb-20 grid grid-cols-1 md:grid-cols-12 gap-8">
          <motion.div
            {...fadeUp}
            className="md:col-span-7 md:col-start-1"
          >
            <span className="font-['DM_Sans'] text-xs uppercase tracking-[0.2em] text-[#c2985b] font-medium">
              Told, not just recorded
            </span>
            <h1 className="font-['Cormorant_Garamond'] text-balance text-5xl md:text-7xl font-bold leading-[0.98] tracking-[-0.03em] mt-4">
              Family Stories
            </h1>
          </motion.div>
          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.08 }}
            className="md:col-span-4 md:col-start-9 flex items-end"
          >
            <p className="font-['DM_Sans'] text-pretty text-base md:text-lg leading-relaxed text-[#46321d]/80 border-l-2 border-[#c2985b] pl-5">
              The moments that never made it into a record book — spoken at kitchen
              tables, half-remembered, passed hand to hand. This is where we keep them.
            </p>
          </motion.div>
        </div>
        <div
          className="absolute -right-24 -bottom-24 w-[420px] h-[420px] rounded-full opacity-10 blur-3xl"
          style={{ background: '#c2985b' }}
        />
      </section>

      {/* Pull-quote editorial band */}
      <section className="bg-[#46321d] text-[#f3eee5] py-24 md:py-28">
        <div className="max-w-5xl mx-auto px-6 md:px-10">
          <motion.blockquote {...fadeUp} className="relative">
            <span
              aria-hidden="true"
              className="font-['Cormorant_Garamond'] text-[#c2985b] text-8xl leading-none absolute -top-8 -left-2 select-none opacity-70"
            >
              &ldquo;
            </span>
            <p className="font-['Cormorant_Garamond'] text-pretty text-3xl md:text-5xl font-semibold leading-[1.15] tracking-[-0.02em] pl-8">
              We do not remember days, we remember moments — and it is the stories
              that keep those moments from slipping away entirely.
            </p>
            <footer className="font-['DM_Sans'] text-sm uppercase tracking-[0.12em] text-[#e6d3ad] mt-6 pl-8">
              — passed down through three generations
            </footer>
          </motion.blockquote>
        </div>
      </section>

      {/* Featured story split-row: text | media (image used once here) */}
      <section className="bg-[#f3eee5] py-24 md:py-32 border-b border-[#c2985b]/20">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <motion.div {...fadeUp} className="md:col-span-5 md:col-start-1">
            <div
              className="rounded-[20px] overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
              style={{ aspectRatio: '4/5' }}
            >
              <img
                src={oldLetters}
                alt="A bundle of old family letters and documents"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.1 }}
            className="md:col-span-6 md:col-start-7"
          >
            <span className="font-['DM_Sans'] text-xs uppercase tracking-[0.2em] text-[#c2985b] font-medium">
              Featured
            </span>
            <h2 className="font-['Cormorant_Garamond'] text-balance text-4xl md:text-5xl font-bold tracking-[-0.02em] mt-3 mb-5">
              The Letter That Never Arrived
            </h2>
            <p className="font-['DM_Sans'] text-pretty text-base md:text-lg leading-relaxed text-[#46321d]/80 max-w-prose">
              <span className="font-['Cormorant_Garamond'] text-5xl float-left mr-2 leading-[0.8] text-[#c2985b] font-bold">
                F
              </span>
              or forty years the family believed the letter was lost in the post.
              It turned up in 2003, tucked inside a hymn book at a cousin&rsquo;s
              house, still sealed and addressed in handwriting nobody recognized
              at first glance. When it was finally opened, it changed how we
              understood an entire decade of the family&rsquo;s history.
            </p>
            <p className="font-['DM_Sans'] text-sm text-[#46321d]/60 mt-5 uppercase tracking-[0.1em]">
              Maya &middot; 1975
            </p>
          </motion.div>
        </div>
      </section>

      {/* Journal grid — asymmetric 2:1 (one dominant + two stacked) */}
      <section className="bg-[#e6d3ad]/30 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div {...fadeUp} className="mb-14 max-w-2xl">
            <h2 className="font-['Cormorant_Garamond'] text-balance text-4xl md:text-5xl font-bold tracking-[-0.02em] mb-3">
              All Stories
            </h2>
            <p className="font-['DM_Sans'] text-pretty text-[#46321d]/70 leading-relaxed">
              Every memory here was written down by someone who lived it, or who
              heard it firsthand from someone who did.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* dominant card */}
            <motion.article
              {...fadeUp}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="md:col-span-2 md:row-span-2 bg-[#f3eee5] rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.15)] p-8 md:p-10 flex flex-col justify-between cursor-pointer"
              onClick={() => setExpanded(expanded === seedStories[0].id ? null : seedStories[0].id)}
            >
              <div>
                <span className="font-['DM_Sans'] text-xs uppercase tracking-[0.15em] text-[#c2985b] font-medium">
                  {seedStories[0].tag}
                </span>
                <h3 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-bold tracking-[-0.02em] mt-3 mb-4">
                  {seedStories[0].title}
                </h3>
                <p className="font-['DM_Sans'] text-pretty text-base leading-relaxed text-[#46321d]/80 max-w-prose">
                  {seedStories[0].snippet}
                </p>
                {expanded === seedStories[0].id && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="font-['DM_Sans'] text-pretty text-base leading-relaxed text-[#46321d]/80 mt-4"
                  >
                    He kept that single suitcase his whole life, stored under the
                    bed, and never once opened it in front of the grandchildren.
                    It was found, still packed, after he passed &mdash; a spare
                    shirt, a photograph, and a train ticket dated the day he left.
                  </motion.p>
                )}
              </div>
              <p className="font-['DM_Sans'] text-sm text-[#46321d]/60 mt-6 uppercase tracking-[0.1em]">
                {seedStories[0].author} &middot; {seedStories[0].date}
              </p>
            </motion.article>

            {/* two stacked smaller cards */}
            {seedStories.slice(1, 3).map((s, i) => (
              <motion.article
                key={s.id}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: 0.05 * (i + 1) }}
                whileHover={{ y: -4 }}
                className="bg-[#f3eee5] rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.15)] p-6 flex flex-col justify-between cursor-pointer"
                style={{ transition: 'transform 0.2s' }}
                onClick={() => setExpanded(expanded === s.id ? null : s.id)}
              >
                <div>
                  <span className="font-['DM_Sans'] text-xs uppercase tracking-[0.15em] text-[#c2985b] font-medium">
                    {s.tag}
                  </span>
                  <h3 className="font-['Cormorant_Garamond'] text-2xl font-bold tracking-[-0.01em] mt-2 mb-3">
                    {s.title}
                  </h3>
                  <p className="font-['DM_Sans'] text-pretty text-sm leading-relaxed text-[#46321d]/75 line-clamp-3">
                    {s.snippet}
                  </p>
                </div>
                <p className="font-['DM_Sans'] text-xs text-[#46321d]/60 mt-4 uppercase tracking-[0.1em]">
                  {s.author} &middot; {s.date}
                </p>
              </motion.article>
            ))}
          </div>

          {/* remaining stories as a horizontal scroll-snap rail */}
          <motion.div {...fadeUp} className="mt-14">
            <h3 className="font-['DM_Sans'] text-xs uppercase tracking-[0.15em] text-[#46321d]/60 mb-5">
              More Memories
            </h3>
            <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-2 px-2">
              {seedStories.slice(3).map((s) => (
                <motion.div
                  key={s.id}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                  className="snap-start shrink-0 w-[280px] bg-[#f3eee5] rounded-[20px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] p-6"
                >
                  <span className="font-['DM_Sans'] text-xs uppercase tracking-[0.15em] text-[#c2985b] font-medium">
                    {s.tag}
                  </span>
                  <h4 className="font-['Cormorant_Garamond'] text-xl font-bold tracking-[-0.01em] mt-2 mb-2">
                    {s.title}
                  </h4>
                  <p className="font-['DM_Sans'] text-pretty text-sm leading-relaxed text-[#46321d]/75 line-clamp-4">
                    {s.snippet}
                  </p>
                  <p className="font-['DM_Sans'] text-xs text-[#46321d]/60 mt-4 uppercase tracking-[0.1em]">
                    {s.author} &middot; {s.date}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Shared FamilyStories component — manage/preserve stories, admin CRUD affordances */}
      <section className="bg-[#f3eee5] py-24 md:py-32 border-t border-[#c2985b]/20">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div {...fadeUp} className="mb-12 max-w-2xl">
            <h2 className="font-['Cormorant_Garamond'] text-balance text-4xl md:text-5xl font-bold tracking-[-0.02em] mb-3">
              Preserve a Memory
            </h2>
            <p className="font-['DM_Sans'] text-pretty text-[#46321d]/70 leading-relaxed">
              Family admins can add, edit, or retire stories here so nothing that
              matters is left only to memory.
            </p>
          </motion.div>
          <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }}>
            <FamilyStories />
          </motion.div>
        </div>
      </section>

      {/* Stat band — large numerals showcasing heritage preservation impact */}
      <section className="bg-[#46321d] text-[#f3eee5] py-20 md:py-28 border-t border-[#c2985b]/20">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            <motion.div {...fadeUp} className="text-center">
              <p className="font-['Cormorant_Garamond'] text-7xl md:text-8xl font-bold text-[#c2985b] leading-none mb-3">
                5+
              </p>
              <p className="font-['DM_Sans'] text-lg md:text-xl text-[#f3eee5] leading-relaxed">
                Generations Connected
              </p>
              <p className="font-['DM_Sans'] text-sm text-[#e6d3ad] mt-2 leading-relaxed">
                Stories spanning from the 1950s to today
              </p>
            </motion.div>
            <motion.div
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.05 }}
              className="text-center"
            >
              <p className="font-['Cormorant_Garamond'] text-7xl md:text-8xl font-bold text-[#c2985b] leading-none mb-3">
                40+
              </p>
              <p className="font-['DM_Sans'] text-lg md:text-xl text-[#f3eee5] leading-relaxed">
                Stories Preserved
              </p>
              <p className="font-['DM_Sans'] text-sm text-[#e6d3ad] mt-2 leading-relaxed">
                Each with dates, authors, and full details
              </p>
            </motion.div>
            <motion.div
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.1 }}
              className="text-center"
            >
              <p className="font-['Cormorant_Garamond'] text-7xl md:text-8xl font-bold text-[#c2985b] leading-none mb-3">
                ∞
              </p>
              <p className="font-['DM_Sans'] text-lg md:text-xl text-[#f3eee5] leading-relaxed">
                Legacy Endures
              </p>
              <p className="font-['DM_Sans'] text-sm text-[#e6d3ad] mt-2 leading-relaxed">
                Knowledge passed forward, never forgotten
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
