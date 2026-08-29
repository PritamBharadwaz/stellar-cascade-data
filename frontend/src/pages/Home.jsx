import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroFamilyIntro from '../components/HeroFamilyIntro';
import FamilyStatsBoard from '../components/FamilyStatsBoard';
import SearchBar from '../components/SearchBar';
import Seo from '../components/Seo';
import heritageHouse from '../assets/heritage_house_exterior.jpg';
import oldLetters from '../assets/old_letters_and_documents.jpg';
import grandparents from '../assets/grandparents_portrait_sepia.jpg';
import reunionOutdoor from '../assets/family_reunion_outdoor.jpg';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.23, 1, 0.32, 1] } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

export default function Home() {
  return (
    <div className="bg-[#f3eee5] min-h-screen">
      <Seo
        title="Heritage Archive — Our Family's Living Record"
        description="Explore the Heritage Archive: our family tree, photographs, stories, and timeline preserved for every generation to come."
        canonical="https://heritage-archive-works.preview.imagine.bo/"
      />
      <Header />

      {/* OPENING MOVE: staggered diagonal hero */}
      <section className="relative pt-20 pb-16 px-6 md:px-12 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#c2985b]/10 blur-3xl" />
        <div className="absolute top-40 right-0 w-[360px] h-[360px] rounded-full bg-[#46321d]/5 blur-3xl" />
        <div className="relative max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-y-6">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="md:col-start-1 md:col-span-5 text-xs tracking-[0.2em] uppercase text-[#c2985b] font-['DM_Sans'] font-medium"
          >
            The Heritage Archive
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
            className="md:col-start-2 md:col-span-9 text-balance font-['Cormorant_Garamond'] font-semibold text-[#46321d] leading-[0.98] tracking-[-0.03em]"
            style={{ fontSize: 'clamp(2.75rem, 7vw, 5.5rem)' }}
          >
            The People, Places &amp; Stories That Made Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.23, 1, 0.32, 1] }}
            className="md:col-start-4 md:col-span-6 text-pretty text-[#46321d]/80 font-['DM_Sans'] text-lg leading-relaxed"
          >
            Preserving the people, stories, and memories that make our family who we are —
            gathered across generations, kept safe for the ones still to come.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: [0.23, 1, 0.32, 1] }}
            className="md:col-start-6 md:col-span-6 flex flex-wrap gap-4 mt-2"
          >
            <Link
              to="/family-tree"
              className="inline-flex items-center rounded-full bg-[#46321d] text-[#f3eee5] px-7 py-3 font-['DM_Sans'] font-medium shadow-[0_4px_12px_rgba(0,0,0,0.15)] hover:bg-[#5a4227] transition-colors"
            >
              Explore Family Tree
            </Link>
            <Link
              to="/people"
              className="inline-flex items-center rounded-full border border-[#46321d]/30 text-[#46321d] px-7 py-3 font-['DM_Sans'] font-medium hover:bg-[#46321d]/5 transition-colors"
            >
              Meet the Family
            </Link>
          </motion.div>
        </div>
      </section>

      <HeroFamilyIntro />

      {/* Stat band */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="py-20 px-6 md:px-12 bg-[#ede4d1] border-y border-[#c2985b]/20"
      >
        <div className="max-w-6xl mx-auto">
          <FamilyStatsBoard />
        </div>
      </motion.section>

      {/* Editorial text block: short family history */}
      <section className="py-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="md:col-span-4"
          >
            <h2 className="font-['Cormorant_Garamond'] font-semibold text-3xl md:text-4xl text-[#46321d] tracking-[-0.02em] text-balance">
              A Family History, Kept Alive
            </h2>
          </motion.div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: 0.08 }}
            className="md:col-span-7 md:col-start-6 space-y-5 text-[#46321d]/80 font-['DM_Sans'] text-base md:text-lg leading-relaxed text-pretty max-w-2xl"
          >
            <p>
              What began as a handful of letters, sepia photographs and half-remembered
              stories has grown into something we can finally hold onto. This archive exists
              so that a name on a family tree is never just a name — it comes with a face, a
              place, a story.
            </p>
            <p>
              Every branch here was added by someone who cared enough to ask a grandparent
              one more question, to scan one more photograph, to write down what might
              otherwise have been forgotten. We hope you'll add to it too.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Full-bleed zone with featured photograph */}
      <section className="relative min-h-[70vh] overflow-hidden">
        <img
          src={reunionOutdoor}
          alt="Family gathered outdoors for a reunion"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/35" />
        <div className="relative z-10 min-h-[70vh] flex flex-col justify-end px-6 md:px-16 pb-16 max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            className="text-xs tracking-[0.15em] uppercase text-white/70 font-['DM_Sans'] mb-3"
          >
            Featured Photograph
          </motion.span>
          <motion.h3
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.23, 1, 0.32, 1] }}
            className="font-['Cormorant_Garamond'] font-semibold text-3xl md:text-5xl text-white text-balance"
          >
            Every Reunion Adds Another Page
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="text-white/80 font-['DM_Sans'] mt-4 max-w-xl leading-relaxed"
          >
            Summer gatherings, quiet Sunday dinners, and everything in between — the gallery
            keeps growing as our family does.
          </motion.p>
        </div>
      </section>

      {/* Bento tiles (unequal) — asymmetric 2:1 card arity */}
      <section className="py-24 px-6 md:px-12 bg-[#ede4d1]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="mb-12 max-w-xl"
          >
            <h2 className="font-['Cormorant_Garamond'] font-semibold text-3xl md:text-4xl text-[#46321d] tracking-[-0.02em] text-balance">
              Where to Start Looking
            </h2>
            <p className="text-[#46321d]/70 font-['DM_Sans'] mt-2 leading-relaxed">
              Three doors into the archive — pick the one that matches how you like to
              remember.
            </p>
          </motion.div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <motion.div
              variants={fadeUp}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="md:row-span-2 rounded-[20px] bg-[#f3eee5] shadow-[0_4px_12px_rgba(0,0,0,0.15)] overflow-hidden flex flex-col"
            >
              <img
                src={heritageHouse}
                alt="The family's ancestral house"
                loading="lazy"
                className="w-full h-56 object-cover"
              />
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="font-['Cormorant_Garamond'] font-semibold text-2xl text-[#46321d] mb-2">
                  The Family Tree
                </h3>
                <p className="text-[#46321d]/70 font-['DM_Sans'] text-sm leading-relaxed flex-1">
                  Trace every branch, from great-grandparents down to the newest arrivals,
                  in one interactive view built entirely from our own records.
                </p>
                <Link
                  to="/family-tree"
                  className="mt-6 text-sm font-['DM_Sans'] font-medium text-[#c2985b] hover:text-[#46321d] transition-colors"
                >
                  View the tree →
                </Link>
              </div>
            </motion.div>
            <motion.div
              variants={fadeUp}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="rounded-[20px] bg-[#f3eee5] shadow-[0_1px_3px_rgba(0,0,0,0.1)] p-8"
            >
              <div className="w-10 h-10 rounded-lg bg-[#c2985b]/10 flex items-center justify-center text-lg mb-4">
                📖
              </div>
              <h3 className="font-['Cormorant_Garamond'] font-semibold text-xl text-[#46321d] mb-2">
                Family Stories
              </h3>
              <p className="text-[#46321d]/70 font-['DM_Sans'] text-sm leading-relaxed">
                Memories and anecdotes passed down, written in the words of the people who
                lived them.
              </p>
              <Link
                to="/stories"
                className="inline-block mt-4 text-sm font-['DM_Sans'] font-medium text-[#c2985b] hover:text-[#46321d] transition-colors"
              >
                Read the stories →
              </Link>
            </motion.div>
            <motion.div
              variants={fadeUp}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="rounded-[20px] bg-[#f3eee5] shadow-[0_1px_3px_rgba(0,0,0,0.1)] p-8"
            >
              <div className="w-10 h-10 rounded-lg bg-[#c2985b]/10 flex items-center justify-center text-lg mb-4">
                🕰️
              </div>
              <h3 className="font-['Cormorant_Garamond'] font-semibold text-xl text-[#46321d] mb-2">
                The Timeline
              </h3>
              <p className="text-[#46321d]/70 font-['DM_Sans'] text-sm leading-relaxed">
                Births, weddings, journeys and milestones, laid out chronologically across
                generations.
              </p>
              <Link
                to="/timeline"
                className="inline-block mt-4 text-sm font-['DM_Sans'] font-medium text-[#c2985b] hover:text-[#46321d] transition-colors"
              >
                See the timeline →
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Split row: text | media (documents) */}
      <section className="py-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="order-2 md:order-1"
          >
            <h2 className="font-['Cormorant_Garamond'] font-semibold text-3xl md:text-4xl text-[#46321d] tracking-[-0.02em] mb-4 text-balance">
              Letters, Certificates &amp; Keepsakes
            </h2>
            <p className="text-[#46321d]/75 font-['DM_Sans'] leading-relaxed max-w-md">
              Beyond photographs, the archive holds the paper trail of our family — old
              letters, birth records, and documents that give context to the names on the
              tree. Each one is catalogued alongside the person it belongs to.
            </p>
            <Link
              to="/gallery"
              className="inline-flex items-center rounded-full bg-[#46321d] text-[#f3eee5] px-6 py-3 mt-6 font-['DM_Sans'] font-medium text-sm hover:bg-[#5a4227] transition-colors"
            >
              Browse the gallery
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="order-1 md:order-2"
          >
            <img
              src={oldLetters}
              alt="Old family letters and documents"
              loading="lazy"
              className="w-full h-80 object-cover rounded-[20px] shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
            />
          </motion.div>
        </div>
      </section>

      {/* Oversized pull-quote */}
      <section className="py-24 px-6 md:px-12 bg-[#46321d]">
        <motion.blockquote
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="max-w-4xl mx-auto text-center"
        >
          <p className="font-['Cormorant_Garamond'] font-semibold text-3xl md:text-5xl text-[#f3eee5] leading-tight tracking-[-0.02em] text-balance">
            "We don't inherit the earth from our ancestors — we borrow it from our
            grandchildren, and this archive is how we hand it back with the story attached."
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <img
              src={grandparents}
              alt="Sepia portrait of grandparents"
              loading="lazy"
              className="w-14 h-14 rounded-full object-cover"
            />
            <span className="text-[#e6d3ad] font-['DM_Sans'] text-sm">
              Written by the family, for the family
            </span>
          </div>
        </motion.blockquote>
      </section>

      {/* Search band */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="py-24 px-6 md:px-12"
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-['Cormorant_Garamond'] font-semibold text-3xl md:text-4xl text-[#46321d] tracking-[-0.02em] mb-3 text-balance">
            Looking for Someone Specific?
          </h2>
          <p className="text-[#46321d]/70 font-['DM_Sans'] mb-8 leading-relaxed">
            Search by name, nickname, occupation, or hometown to jump straight to a
            relative's profile.
          </p>
          <div className="max-w-xl mx-auto">
            <SearchBar />
          </div>
        </div>
      </motion.section>

      <Footer />
    </div>
  );
}
