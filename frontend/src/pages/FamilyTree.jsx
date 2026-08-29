import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Seo from '../components/Seo';
import Header from '../components/Header';
import Footer from '../components/Footer';
import FamilyTreeViz from '../components/FamilyTree';
import SearchBar from '../components/SearchBar';
import { Users, GitBranch, HelpCircle } from 'lucide-react';


const SAMPLE_PEOPLE = [
  { id: 'p1', name: 'Narayan Bose', nickname: 'Dada', gender: 'male', generation: 1, occupation: 'Farmer', location: 'Silchar, Assam', photo: null },
  { id: 'p2', name: 'Kamala Bose', nickname: 'Didi', gender: 'female', generation: 1, occupation: 'Homemaker', location: 'Silchar, Assam', photo: null },
  { id: 'p3', name: 'Ramesh Bose', nickname: 'Ramu', gender: 'male', generation: 2, occupation: 'Engineer', location: 'Kolkata', photo: null },
  { id: 'p4', name: 'Sushmita Bose', nickname: 'Sush', gender: 'female', generation: 2, occupation: 'Teacher', location: 'Kolkata', photo: null },
  { id: 'p5', name: 'Ananya Bose', nickname: 'Anu', gender: 'female', generation: 3, occupation: 'Doctor', location: 'Bengaluru', photo: null },
  { id: 'p6', name: 'Aditya Bose', nickname: 'Adi', gender: 'male', generation: 3, occupation: 'Architect', location: 'Mumbai', photo: null },
];

const SAMPLE_RELATIONSHIPS = [
  { id: 'r1', personA: 'p1', personB: 'p2', type: 'spouse' },
  { id: 'r2', personA: 'p1', personB: 'p3', type: 'parent-child' },
  { id: 'r3', personA: 'p3', personB: 'p4', type: 'spouse' },
  { id: 'r4', personA: 'p3', personB: 'p5', type: 'parent-child' },
  { id: 'r5', personA: 'p3', personB: 'p6', type: 'parent-child' },
  { id: 'r6', personA: 'p5', personB: 'p6', type: 'sibling' },
];

const TREE_STEPS = [
  {
    n: '01',
    title: 'Start at the root',
    body: 'Every tree begins with the earliest recorded generation — the founding couple or ancestor whose descendants branch outward.',
  },
  {
    n: '02',
    title: 'Follow the connectors',
    body: 'Vertical lines trace parent to child. Horizontal ties mark a marriage. Each connector is drawn from a recorded relationship.',
  },
  {
    n: '03',
    title: 'Open a profile',
    body: 'Tap any card to see the full biography, photographs, and life events for that person, plus their nearest relatives.',
  },
  {
    n: '04',
    title: 'Zoom to a branch',
    body: 'Collapse the branches you are not exploring to focus on one lineage, or expand everything for the full-family view.',
  },
];

const TREE_FAQS = [
  {
    q: 'How is the tree kept accurate?',
    a: 'Every person and relationship shown here is entered and verified by a family admin through the archive\u2019s management tools before it appears on this page.',
  },
  {
    q: 'Can I suggest a correction?',
    a: 'Yes — reach out to a family admin with the detail you\u2019d like changed, referencing the person\u2019s name and generation, and it will be reviewed and updated.',
  },
  {
    q: 'Why do some branches look incomplete?',
    a: 'Not every relative has full records yet. As more stories, photos, and life events are added, those branches will fill in over time.',
  },
  {
    q: 'Does the tree include extended relatives?',
    a: 'The current view focuses on direct lineage — parents, children, spouses, and siblings. Extended and in-law connections are noted on individual profiles.',
  },
];

export default function FamilyTree() {
  const [query, setQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(null);

  const filteredPeople = useMemo(() => {
    if (!query.trim()) return SAMPLE_PEOPLE;
    const q = query.toLowerCase();
    return SAMPLE_PEOPLE.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.nickname.toLowerCase().includes(q) ||
        p.occupation.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-[#f3eee5]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <Seo
        title="Family Tree — Heritage Archive"
        description="Explore the complete Bose family hierarchy across generations — an interactive, zoomable tree showing parents, children, spouses and siblings."
        canonical="https://heritage-archive-works.preview.imagine.bo/family-tree"
      />
      <Header />

      {/* Asymmetric-grid page header */}
      <section className="relative pt-36 pb-16 px-6 md:px-12 border-b border-[#c2985b]/30">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="md:col-span-7 md:col-start-1"
          >
            <span className="text-xs uppercase tracking-[0.15em] text-[#c2985b] font-medium">
              The Living Archive
            </span>
            <h1
              className="mt-3 text-5xl md:text-7xl font-semibold text-[#46321d] leading-[0.95] text-balance"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Our Family, Branch by Branch
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="md:col-span-4 md:col-start-9 self-end"
          >
            <p className="text-base md:text-lg text-[#46321d]/70 leading-relaxed text-pretty">
              Every name below carries a story. Trace parents to children, spouses to
              siblings, and follow the threads that tie three generations of the Bose
              family together.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/people"
                className="inline-flex items-center px-6 py-3 rounded-full bg-[#46321d] text-[#f3eee5] text-sm font-medium shadow-[0_4px_12px_rgba(0,0,0,0.15)] hover:bg-[#5a4227] transition-colors"
              >
                Browse People
              </Link>
              <Link
                to="/stories"
                className="inline-flex items-center px-6 py-3 rounded-full border border-[#46321d]/30 text-[#46321d] text-sm font-medium hover:bg-[#46321d]/5 transition-colors"
              >
                Read Their Stories
              </Link>
            </div>
          </motion.div>
        </div>

        {/* thin rule + tiny stat row, offset */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-7xl mx-auto mt-14 grid grid-cols-2 md:grid-cols-12 gap-4 border-t border-[#c2985b]/30 pt-8"
        >
          <div className="md:col-span-3">
            <div className="text-4xl font-semibold text-[#46321d] tabular-nums" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              {SAMPLE_PEOPLE.length}
            </div>
            <div className="text-xs uppercase tracking-wide text-[#46321d]/60 mt-1">Members Shown</div>
          </div>
          <div className="md:col-span-3">
            <div className="text-4xl font-semibold text-[#46321d] tabular-nums" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              3
            </div>
            <div className="text-xs uppercase tracking-wide text-[#46321d]/60 mt-1">Generations</div>
          </div>
          <div className="md:col-span-3">
            <div className="text-4xl font-semibold text-[#46321d] tabular-nums" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              6
            </div>
            <div className="text-xs uppercase tracking-wide text-[#46321d]/60 mt-1">Connections</div>
          </div>
        </motion.div>
      </section>

      {/* Search band */}
      <section className="py-14 px-6 md:px-12 bg-[#efe7d8]">
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="text-2xl md:text-3xl font-semibold text-[#46321d] mb-2 text-balance"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Looking for Someone Specific?
          </h2>
          <p className="text-sm text-[#46321d]/60 mb-6">
            Search by name, nickname, occupation, or location to jump straight to them.
          </p>
          <SearchBar onSearch={setQuery} />
          {query.trim() && (
            <p className="mt-4 text-sm text-[#46321d]/60">
              Showing {filteredPeople.length} result{filteredPeople.length !== 1 ? 's' : ''} for
              "{query}"
            </p>
          )}
        </div>
      </section>

      {/* The tree itself — full width */}
      <section className="py-16 px-4 md:px-8 bg-[#f3eee5]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 px-2">
            <span className="text-xs uppercase tracking-[0.15em] text-[#c2985b] font-medium">
              Interactive View
            </span>
            <p className="text-sm text-[#46321d]/60 mt-2 max-w-xl">
              Pan and zoom to explore. Tap any card to open a family member's profile.
              On mobile, drag to move between branches.
            </p>
          </div>
          <div className="rounded-[20px] bg-white/40 shadow-[0_8px_24px_rgba(0,0,0,0.12)] p-2 md:p-4 overflow-hidden">
            <FamilyTreeViz people={filteredPeople} relationships={SAMPLE_RELATIONSHIPS} />
          </div>
        </div>
      </section>

      {/* Editorial explanation block */}
      <section className="py-24 px-6 md:px-12 bg-[#46321d] text-[#f3eee5]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5">
            <h2
              className="text-3xl md:text-4xl font-semibold leading-tight text-balance"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              How to Read the Tree
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 space-y-5 text-[#f3eee5]/80 text-base leading-relaxed">
            <p>
              Solid lines connect parents to children. A horizontal tie between two names
              marks a marriage. Siblings sit at the same level, grouped beneath their
              parents.
            </p>
            <p>
              Collapse a branch by tapping its connector to focus on one part of the
              family, or expand everything to see the full picture at once. Every card is
              clickable — it opens the complete profile for that person, including their
              biography, photographs, and life events.
            </p>
          </div>
        </div>
      </section>

      {/* Numbered steps — how to explore the tree */}
      <section className="py-24 px-6 md:px-12 bg-[#efe7d8]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-14">
            <span className="text-xs uppercase tracking-[0.15em] text-[#c2985b] font-medium">
              Getting Started
            </span>
            <h2
              className="mt-3 text-3xl md:text-4xl font-semibold text-[#46321d] text-balance"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Four Steps to Finding Your Place in the Tree
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {TREE_STEPS.map((step) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
              >
                <span
                  className="block text-4xl font-semibold text-[#c2985b]/50 tabular-nums mb-3"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {step.n}
                </span>
                <h3 className="text-lg font-semibold text-[#46321d] mb-2">{step.title}</h3>
                <p className="text-sm text-[#46321d]/70 leading-relaxed">{step.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ accordion */}
      <section className="py-24 px-6 md:px-12 bg-[#f3eee5]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-[0.15em] text-[#c2985b] font-medium">
              Common Questions
            </span>
            <h2
              className="mt-3 text-3xl md:text-4xl font-semibold text-[#46321d] text-balance"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              About This Family Tree
            </h2>
          </div>
          <div className="divide-y divide-[#c2985b]/20 border-t border-b border-[#c2985b]/20">
            {TREE_FAQS.map((faq, i) => (
              <div key={i}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full text-left py-5 flex items-center justify-between gap-4"
                >
                  <span className="font-medium text-[#46321d]">{faq.q}</span>
                  <span className="text-[#c2985b] text-xl flex-shrink-0">{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-5 text-sm text-[#46321d]/70 leading-relaxed max-w-prose">{faq.a}</p>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
