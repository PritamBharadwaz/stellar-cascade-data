import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SearchBar from '../components/SearchBar';
import Seo from '../components/Seo';

const PEOPLE = [
  { id: 1, name: 'Margaret "Nana" Hartley', years: '1928 – 2011', branch: 'Hartley Line', generation: 'Generation I', occupation: 'Homemaker & Seamstress', location: 'Silchar, Assam', initials: 'MH' },
  { id: 2, name: 'Edward Hartley', years: '1925 – 2004', branch: 'Hartley Line', generation: 'Generation I', occupation: 'Railway Engineer', location: 'Silchar, Assam', initials: 'EH' },
  { id: 3, name: 'Rosalind Hartley-Doe', years: 'b. 1950', branch: 'Doe Branch', generation: 'Generation II', occupation: 'Schoolteacher', location: 'Kolkata, India', initials: 'RD' },
  { id: 4, name: 'John Doe', years: 'b. 1950', branch: 'Doe Branch', generation: 'Generation II', occupation: 'Civil Engineer', location: 'Guwahati, Assam', initials: 'JD' },
  { id: 5, name: 'Priya Doe-Sharma', years: 'b. 1978', branch: 'Sharma Branch', generation: 'Generation III', occupation: 'Physician', location: 'Bengaluru, India', initials: 'PS' },
  { id: 6, name: 'Arjun Doe', years: 'b. 1982', branch: 'Doe Branch', generation: 'Generation III', occupation: 'Architect', location: 'Mumbai, India', initials: 'AD' },
  { id: 7, name: 'Vikram Sharma', years: 'b. 1975', branch: 'Sharma Branch', generation: 'Generation III', occupation: 'Entrepreneur', location: 'Bengaluru, India', initials: 'VS' },
  { id: 8, name: 'Ananya Sharma', years: 'b. 2006', branch: 'Sharma Branch', generation: 'Generation IV', occupation: 'Student', location: 'Bengaluru, India', initials: 'AS' },
  { id: 9, name: 'Kabir Doe', years: 'b. 2010', branch: 'Doe Branch', generation: 'Generation IV', occupation: 'Student', location: 'Mumbai, India', initials: 'KD' },
  { id: 10, name: 'Meera Doe', years: 'b. 2012', branch: 'Doe Branch', generation: 'Generation IV', occupation: 'Student', location: 'Guwahati, Assam', initials: 'MD' },
];

const BRANCHES = ['All Branches', 'Hartley Line', 'Doe Branch', 'Sharma Branch'];
const GENERATIONS = ['All Generations', 'Generation I', 'Generation II', 'Generation III', 'Generation IV'];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.23, 1, 0.32, 1] } },
};

export default function People() {
  const [query, setQuery] = useState('');
  const [branch, setBranch] = useState('All Branches');
  const [generation, setGeneration] = useState('All Generations');

  const handleSearch = (val) => setQuery(val || '');

  const filtered = useMemo(() => {
    return PEOPLE.filter((p) => {
      const matchesQuery = query.trim() === '' ||
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.occupation.toLowerCase().includes(query.toLowerCase()) ||
        p.location.toLowerCase().includes(query.toLowerCase());
      const matchesBranch = branch === 'All Branches' || p.branch === branch;
      const matchesGen = generation === 'All Generations' || p.generation === generation;
      return matchesQuery && matchesBranch && matchesGen;
    });
  }, [query, branch, generation]);

  const [dominant, ...rest] = filtered;

  return (
    <div className="min-h-screen bg-[#f3eee5] font-['DM_Sans']">
      <Seo
        title="The Family Directory | Heritage Archive"
        description="Browse every person in our family archive — search by name, occupation or location, and open a full profile for each relative."
        canonical="https://heritage-archive-works.preview.imagine.bo/people"
      />
      <Header />

      {/* OPENING SECTION — asymmetric-grid page header, typographic only */}
      <section className="relative pt-36 pb-16 px-6 md:px-16 border-b border-[#c2985b]/30 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, #46321d 0px, transparent 1px, transparent 26px), repeating-linear-gradient(90deg, #46321d 0px, transparent 1px, transparent 26px)',
          }}
        />
        <div className="relative grid grid-cols-1 md:grid-cols-12 gap-y-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="md:col-span-3 md:col-start-1 text-xs uppercase tracking-[0.2em] text-[#c2985b] font-medium self-start"
          >
            The Directory
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1], delay: 0.05 }}
            className="md:col-span-8 md:col-start-4 text-balance font-['Cormorant_Garamond'] font-semibold text-[#46321d] leading-[1.02] text-[clamp(2.5rem,6vw,5rem)] -tracking-[0.02em]"
          >
            Everyone Who Made Us Who We Are
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1], delay: 0.12 }}
            className="md:col-span-5 md:col-start-8 text-pretty text-[#46321d]/70 text-base md:text-lg leading-relaxed max-w-prose"
          >
            From the earliest recorded Hartleys to the youngest cousins still in school —
            search, filter, and step into anyone's story.
          </motion.p>
        </div>
      </section>

      {/* SEARCH + FILTER BAND */}
      <section className="px-6 md:px-16 py-10 bg-[#e6d3ad]/25 border-b border-[#c2985b]/20">
        <div className="max-w-5xl mx-auto flex flex-col gap-6">
          <SearchBar onSearch={handleSearch} />
          <div className="flex flex-wrap gap-3">
            <div className="flex flex-wrap gap-2">
              {BRANCHES.map((b) => (
                <button
                  key={b}
                  onClick={() => setBranch(b)}
                  className={`px-4 py-2 rounded-full text-sm transition-colors border ${
                    branch === b
                      ? 'bg-[#46321d] text-[#f3eee5] border-[#46321d]'
                      : 'bg-transparent text-[#46321d] border-[#c2985b]/50 hover:border-[#c2985b]'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
            <div className="w-px bg-[#c2985b]/40 mx-1 hidden md:block" />
            <div className="flex flex-wrap gap-2">
              {GENERATIONS.map((g) => (
                <button
                  key={g}
                  onClick={() => setGeneration(g)}
                  className={`px-4 py-2 rounded-full text-sm transition-colors border ${
                    generation === g
                      ? 'bg-[#c2985b] text-[#46321d] border-[#c2985b]'
                      : 'bg-transparent text-[#46321d]/80 border-[#c2985b]/30 hover:border-[#c2985b]'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
          <p className="text-sm text-[#46321d]/60">
            {filtered.length} {filtered.length === 1 ? 'person' : 'people'} found
          </p>
        </div>
      </section>

      {/* ASYMMETRIC 2:1 DIRECTORY GRID — dominant card + two stacked */}
      {filtered.length > 0 ? (
        <section className="px-6 md:px-16 py-24 bg-[#f3eee5]">
          <div className="max-w-6xl mx-auto">
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-80px' }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6"
            >
              {dominant && (
                <motion.div variants={item} className="md:col-span-2">
                  <PersonCard person={dominant} large />
                </motion.div>
              )}
              <div className="flex flex-col gap-6">
                {rest.slice(0, 2).map((p) => (
                  <motion.div key={p.id} variants={item}>
                    <PersonCard person={p} />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {rest.length > 2 && (
              <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-80px' }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {rest.slice(2).map((p) => (
                  <motion.div key={p.id} variants={item}>
                    <PersonCard person={p} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </section>
      ) : (
        <section className="px-6 md:px-16 py-32 bg-[#f3eee5] text-center">
          <p className="font-['Cormorant_Garamond'] text-3xl text-[#46321d] mb-2">No one matches your search</p>
          <p className="text-[#46321d]/60">Try a different name, branch, or generation.</p>
        </section>
      )}

      {/* HORIZONTAL SCROLL-SNAP RAIL — browse by branch */}
      <section className="py-20 bg-[#f3eee5] border-t border-[#c2985b]/20">
        <div className="px-6 md:px-16 mb-8 flex items-end justify-between">
          <h2 className="text-balance font-['Cormorant_Garamond'] font-semibold text-3xl md:text-4xl text-[#46321d] -tracking-[0.02em]">
            Browse by Branch
          </h2>
          <p className="hidden md:block text-sm text-[#46321d]/60">Scroll to explore &rarr;</p>
        </div>
        <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory px-6 md:px-16 pb-4 [scrollbar-width:thin]">
          {BRANCHES.filter((b) => b !== 'All Branches').map((b, i) => {
            const members = PEOPLE.filter((p) => p.branch === b);
            return (
              <motion.button
                key={b}
                onClick={() => {
                  setBranch(b);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1], delay: i * 0.06 }}
                whileHover={{ y: -4 }}
                className="snap-start flex-shrink-0 w-72 text-left bg-white/70 rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.15)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)] p-7 border-none"
              >
                <p className="text-xs uppercase tracking-[0.14em] text-[#c2985b] font-medium mb-3">
                  {members.length} {members.length === 1 ? 'member' : 'members'}
                </p>
                <h3 className="font-['Cormorant_Garamond'] font-semibold text-2xl text-[#46321d] mb-3">
                  {b}
                </h3>
                <p className="text-sm text-[#46321d]/70 leading-relaxed">
                  {members.slice(0, 3).map((m) => m.name.split(' ')[0]).join(', ')}
                  {members.length > 3 ? ' and more' : ''}
                </p>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* EDITORIAL TEXT BLOCK — no photography, typographic rhythm */}
      <section className="px-6 md:px-16 py-28 bg-[#46321d] text-[#f3eee5] border-y border-[#c2985b]/40">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="md:col-span-6 md:col-start-1 text-balance font-['Cormorant_Garamond'] font-semibold text-3xl md:text-5xl leading-tight -tracking-[0.02em]"
          >
            Four generations. Three branches. One family.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1], delay: 0.08 }}
            className="md:col-span-5 md:col-start-8 text-pretty text-[#e6d3ad]/90 text-base md:text-lg leading-relaxed self-center"
          >
            Every entry in this directory connects back to the same two people who started it
            all in Silchar. Can't find who you're looking for? Try browsing the{' '}
            <Link to="/family-tree" className="underline decoration-[#c2985b] underline-offset-4 hover:text-[#c2985b] transition-colors">
              full family tree
            </Link>{' '}
            instead.
          </motion.p>
        </div>
      </section>

      {/* STAT BAND */}
      <section className="px-6 md:px-16 py-20 bg-[#e6d3ad]/20">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { n: '25', l: 'People Archived' },
            { n: '4', l: 'Generations' },
            { n: '3', l: 'Family Branches' },
            { n: '1928', l: 'Earliest Record' },
          ].map((s) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="font-['Cormorant_Garamond'] font-semibold text-5xl md:text-6xl text-[#c2985b] tabular-nums -tracking-[0.02em]">
                {s.n}
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.12em] text-[#46321d]/70">{s.l}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

function PersonCard({ person, large }) {
  return (
    <Link to={`/people/${person.id}`} className="block h-full">
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className={`h-full bg-white/70 rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.15)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)] p-6 md:p-8 flex ${
          large ? 'flex-row items-center gap-6' : 'flex-col gap-4'
        }`}
      >
        <div
          className={`flex-shrink-0 rounded-full bg-[#c2985b]/20 text-[#46321d] flex items-center justify-center font-['Cormorant_Garamond'] font-semibold ${
            large ? 'w-20 h-20 text-2xl' : 'w-14 h-14 text-lg'
          }`}
        >
          {person.initials}
        </div>
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-[0.1em] text-[#c2985b] font-medium mb-1">
            {person.generation} &middot; {person.branch}
          </p>
          <h3 className={`font-['Cormorant_Garamond'] font-semibold text-[#46321d] leading-snug truncate ${large ? 'text-3xl' : 'text-xl'}`}>
            {person.name}
          </h3>
          <p className="text-sm text-[#46321d]/60 mt-1">{person.years}</p>
          <p className="text-sm text-[#46321d]/70 mt-2 truncate">{person.occupation} &middot; {person.location}</p>
        </div>
      </motion.div>
    </Link>
  );
}
