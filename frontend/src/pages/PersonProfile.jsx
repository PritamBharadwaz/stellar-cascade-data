import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Seo from '../components/Seo';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PersonProfileView from '../components/PersonProfile';
import AddEditPersonForm from '../components/AddEditPersonForm';
import Gallery from '../components/Gallery';
import Timeline from '../components/Timeline';
import LifeEventForm from '../components/LifeEventForm';

import grandparentsPortrait from '../assets/grandparents_portrait_sepia.jpg';
import vintagePortrait from '../assets/vintage_family_portrait.jpg';

const MOCK_PEOPLE = [
  { id: '1', name: 'Eleanor Whitfield', relation: 'Grandmother' },
  { id: '2', name: 'Arthur Whitfield', relation: 'Grandfather' },
  { id: '3', name: 'Margaret Hale', relation: 'Mother' },
  { id: '4', name: 'Thomas Hale', relation: 'Father' },
  { id: '5', name: 'Rosalind Hale', relation: 'Sibling' },
];

const fadeUpProps = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.45, ease: [0.23, 1, 0.32, 1] },
};

export default function PersonProfile() {
  const { id } = useParams();
  const [isAdmin] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [showEventForm, setShowEventForm] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');

  const person = useMemo(() => ({
    id: id || '1',
    name: 'Eleanor Whitfield',
    nickname: 'Nell',
    gender: 'Female',
    dateOfBirth: '12 March 1932',
    placeOfBirth: 'Charleston, South Carolina',
    dateOfDeath: '4 September 2011',
    placeOfDeath: 'Savannah, Georgia',
    occupation: 'Schoolteacher & Seamstress',
    education: 'Charleston Normal School, 1950',
    currentLocation: '',
    photo: grandparentsPortrait,
    biography:
      "Eleanor was the quiet center of gravity for three generations of our family. She taught primary school for over thirty years and was known throughout the county for the quilts she stitched by hand each winter — one for every grandchild's wedding. Her kitchen table was where every family decision, celebration, and hard conversation eventually happened.",
  }), [id]);

  const relationships = {
    parents: [
      { id: 'p1', name: 'Josephine Carter', photo: vintagePortrait },
      { id: 'p2', name: 'Walter Carter', photo: null },
    ],
    spouse: [{ id: 's1', name: 'Arthur Whitfield', photo: grandparentsPortrait }],
    children: [
      { id: 'c1', name: 'Margaret Hale', photo: null },
      { id: 'c2', name: 'Frances Whitfield', photo: null },
      { id: 'c3', name: 'Robert Whitfield', photo: null },
    ],
    siblings: [{ id: 'sb1', name: 'Dorothy Carter', photo: null }],
  };

  const events = [
    { id: 1, year: 1932, title: 'Born', description: 'Born in Charleston, South Carolina.' },
    { id: 2, year: 1950, title: 'Graduated', description: 'Completed studies at Charleston Normal School.' },
    { id: 3, year: 1953, title: 'Married Arthur Whitfield', description: 'Wedding held at St. Michael\u2019s Church.' },
    { id: 4, year: 1955, title: 'First Child Born', description: 'Welcomed daughter Margaret.' },
    { id: 5, year: 1978, title: 'Retired from Teaching', description: 'Closed thirty years at Ashwood Primary.' },
    { id: 6, year: 2011, title: 'Passed Away', description: 'Passed peacefully in Savannah, surrounded by family.' },
  ];

  const photos = [
    { id: 1, src: grandparentsPortrait, caption: 'Eleanor and Arthur, 1954' },
    { id: 2, src: vintagePortrait, caption: 'Family gathering, 1962' },
  ];

  const handleEditSubmit = () => {
    setShowEditForm(false);
    setSavedMessage('Profile changes saved locally (no backend connected yet).');
    setTimeout(() => setSavedMessage(''), 4000);
  };

  const handleEventSubmit = () => {
    setShowEventForm(false);
    setSavedMessage('Life event added locally (no backend connected yet).');
    setTimeout(() => setSavedMessage(''), 4000);
  };

  return (
    <div className="min-h-screen bg-[#f3eee5] font-['DM_Sans']">
      <Seo
        title="Eleanor Whitfield — Heritage Archive"
        description="Full profile of Eleanor Whitfield: biography, family relationships, life timeline, and personal photographs preserved in the family archive."
        canonical="https://heritage-archive-works.preview.imagine.bo/people/:id"
      />
      <Header />

      {/* OPENING SECTION — asymmetric grid header, not a centered banner */}
      <section className="relative border-b border-[#c2985b]/30 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-10 pt-16 pb-20 grid grid-cols-1 md:grid-cols-12 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="md:col-span-3 md:col-start-1 flex flex-col items-center md:items-start"
          >
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.2)] border-4 border-[#f3eee5] ring-1 ring-[#c2985b]/40">
              <img src={person.photo} alt={person.name} className="w-full h-full object-cover" loading="lazy" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="md:col-span-6 md:col-start-5 flex flex-col justify-center"
          >
            <p className="uppercase tracking-[0.08em] text-xs text-[#c2985b] font-medium mb-2">
              Family Member Profile
            </p>
            <h1 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl font-semibold text-[#46321d] text-balance leading-[1.05]">
              {person.name}
            </h1>
            {person.nickname && (
              <p className="mt-2 text-lg text-[#46321d]/70 italic">&ldquo;{person.nickname}&rdquo;</p>
            )}
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-sm text-[#46321d]/80">
              {person.dateOfBirth && <span>Born {person.dateOfBirth}</span>}
              {person.placeOfBirth && <span>{person.placeOfBirth}</span>}
              {person.dateOfDeath && <span>Died {person.dateOfDeath}</span>}
              {person.occupation && <span>{person.occupation}</span>}
            </div>
            <div className="mt-4 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e6d3ad]/50 border border-[#c2985b]/40 text-[10px] uppercase tracking-[0.08em] text-[#46321d]/70 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c2985b]" />
                Public profile · family-only fields not shown
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="md:col-span-3 md:col-start-10 flex flex-col justify-center items-start md:items-end gap-3"
          >
            <Link
              to="/people"
              className="text-sm text-[#46321d]/70 hover:text-[#c2985b] transition-colors"
            >
              ← Back to People
            </Link>
            {isAdmin && (
              <div className="flex gap-2 flex-wrap md:justify-end">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  onClick={() => setShowEditForm(true)}
                  className="px-4 py-2 rounded-full bg-[#46321d] text-[#f3eee5] text-sm font-medium shadow-sm"
                >
                  Edit Profile
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  onClick={() => setShowEventForm(true)}
                  className="px-4 py-2 rounded-full border border-[#c2985b] text-[#46321d] text-sm font-medium"
                >
                  Add Life Event
                </motion.button>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {savedMessage && (
        <div className="max-w-7xl mx-auto px-6 md:px-10 pt-6">
          <div className="rounded-xl bg-[#e6d3ad]/60 border border-[#c2985b]/40 text-[#46321d] text-sm px-4 py-3">
            {savedMessage}
          </div>
        </div>
      )}

      {/* EDITORIAL TEXT BLOCK — biography */}
      <section className="py-20 md:py-28 bg-[#f3eee5]">
        <motion.div {...fadeUpProps} className="max-w-4xl mx-auto px-6 md:px-10">
          <h2 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-semibold text-[#46321d] mb-6 text-balance">
            Biography
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-[#46321d]/85 text-pretty max-w-prose">
            {person.biography}
          </p>
          {person.education && (
            <p className="mt-6 text-sm text-[#46321d]/70">
              <span className="uppercase tracking-[0.08em] text-xs text-[#c2985b] mr-2">Education</span>
              {person.education}
            </p>
          )}
        </motion.div>
      </section>

      {/* ASYMMETRIC 2:1 CARD GRID — relationship panels: one dominant + two stacked */}
      <section className="py-20 md:py-28 bg-[#ede4d1] border-y border-[#c2985b]/30">
        <motion.div {...fadeUpProps} className="max-w-7xl mx-auto px-6 md:px-10">
          <h2 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-semibold text-[#46321d] mb-3 text-balance">
            Family Relationships
          </h2>
          <p className="text-sm text-[#46321d]/70 mb-10 max-w-prose">
            The people who shaped and were shaped by {person.name.split(' ')[0]}'s life.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* dominant card */}
            <div className="md:col-span-2 rounded-[20px] bg-[#f3eee5] shadow-[0_4px_12px_rgba(0,0,0,0.15)] p-8 hover:-translate-y-1 transition-transform duration-200">
              <p className="uppercase tracking-[0.08em] text-xs text-[#c2985b] font-medium mb-4">Children</p>
              <div className="flex flex-wrap gap-4">
                {relationships.children.map((c) => (
                  <Link
                    key={c.id}
                    to={`/people/${c.id}`}
                    className="flex items-center gap-3 bg-[#e6d3ad]/40 rounded-full pr-5 pl-1.5 py-1.5 hover:bg-[#e6d3ad] transition-colors"
                  >
                    <span className="w-10 h-10 rounded-full overflow-hidden bg-[#c2985b]/30 flex items-center justify-center text-[#46321d] font-semibold text-sm">
                      {c.photo ? (
                        <img src={c.photo} alt={c.name} className="w-full h-full object-cover" loading="lazy" />
                      ) : (
                        c.name.charAt(0)
                      )}
                    </span>
                    <span className="text-sm text-[#46321d] font-medium">{c.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* two stacked smaller cards */}
            <div className="flex flex-col gap-6">
              <div className="rounded-[20px] bg-[#f3eee5] shadow-[0_4px_12px_rgba(0,0,0,0.15)] p-6 hover:-translate-y-1 transition-transform duration-200">
                <p className="uppercase tracking-[0.08em] text-xs text-[#c2985b] font-medium mb-3">Parents</p>
                <div className="flex flex-col gap-2">
                  {relationships.parents.map((p) => (
                    <Link key={p.id} to={`/people/${p.id}`} className="flex items-center gap-3 group">
                      <span className="w-8 h-8 rounded-full overflow-hidden bg-[#c2985b]/30 flex items-center justify-center text-[#46321d] text-xs font-semibold">
                        {p.photo ? (
                          <img src={p.photo} alt={p.name} className="w-full h-full object-cover" loading="lazy" />
                        ) : (
                          p.name.charAt(0)
                        )}
                      </span>
                      <span className="text-sm text-[#46321d] group-hover:text-[#c2985b] transition-colors">{p.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
              <div className="rounded-[20px] bg-[#f3eee5] shadow-[0_4px_12px_rgba(0,0,0,0.15)] p-6 hover:-translate-y-1 transition-transform duration-200">
                <p className="uppercase tracking-[0.08em] text-xs text-[#c2985b] font-medium mb-3">Spouse &amp; Siblings</p>
                <div className="flex flex-col gap-2">
                  {[...relationships.spouse, ...relationships.siblings].map((p) => (
                    <Link key={p.id} to={`/people/${p.id}`} className="flex items-center gap-3 group">
                      <span className="w-8 h-8 rounded-full overflow-hidden bg-[#c2985b]/30 flex items-center justify-center text-[#46321d] text-xs font-semibold">
                        {p.photo ? (
                          <img src={p.photo} alt={p.name} className="w-full h-full object-cover" loading="lazy" />
                        ) : (
                          p.name.charAt(0)
                        )}
                      </span>
                      <span className="text-sm text-[#46321d] group-hover:text-[#c2985b] transition-colors">{p.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* PersonProfile shared component — full detail render */}
      <section className="py-20 md:py-28 bg-[#f3eee5]">
        <motion.div {...fadeUpProps} className="max-w-7xl mx-auto px-6 md:px-10">
          <PersonProfileView person={person} relationships={relationships} photos={photos} events={events} />
        </motion.div>
      </section>

      {/* STAT BAND — large numerals summarizing this person's recorded life */}
      <section className="py-20 md:py-28 bg-[#46321d] text-[#f3eee5]">
        <motion.div {...fadeUpProps} className="max-w-7xl mx-auto px-6 md:px-10">
          <p className="uppercase tracking-[0.08em] text-xs text-[#c2985b] font-medium mb-10">
            Archive at a Glance
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <div>
              <p className="font-['Cormorant_Garamond'] text-6xl md:text-7xl font-semibold text-[#e6d3ad] tabular-nums">
                {events.length}
              </p>
              <p className="mt-2 text-sm text-[#f3eee5]/70">Recorded life events</p>
            </div>
            <div>
              <p className="font-['Cormorant_Garamond'] text-6xl md:text-7xl font-semibold text-[#e6d3ad] tabular-nums">
                {photos.length}
              </p>
              <p className="mt-2 text-sm text-[#f3eee5]/70">Archived photographs</p>
            </div>
            <div>
              <p className="font-['Cormorant_Garamond'] text-6xl md:text-7xl font-semibold text-[#e6d3ad] tabular-nums">
                {relationships.children.length + relationships.parents.length + relationships.spouse.length + relationships.siblings.length}
              </p>
              <p className="mt-2 text-sm text-[#f3eee5]/70">Direct relationships</p>
            </div>
            <div>
              <p className="font-['Cormorant_Garamond'] text-6xl md:text-7xl font-semibold text-[#e6d3ad] tabular-nums">
                {person.dateOfDeath ? '79' : '—'}
              </p>
              <p className="mt-2 text-sm text-[#f3eee5]/70">Years of life</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* OVERSIZED PULL-QUOTE */}
      <section className="py-24 md:py-32 bg-[#f3eee5]">
        <motion.div {...fadeUpProps} className="max-w-5xl mx-auto px-6 md:px-10 text-center">
          <span className="block font-['Cormorant_Garamond'] text-[#c2985b] text-6xl leading-none mb-4">&ldquo;</span>
          <blockquote className="font-['Cormorant_Garamond'] text-3xl md:text-5xl font-semibold text-[#46321d] leading-tight text-balance">
            Her kitchen table was where every family decision, celebration, and hard conversation eventually happened.
          </blockquote>
          <p className="mt-8 text-sm uppercase tracking-[0.08em] text-[#46321d]/60">
            — Remembered by the Whitfield &amp; Hale family
          </p>
        </motion.div>
      </section>

      {/* TIMELINE section */}
      <section className="py-20 md:py-28 bg-[#ede4d1] border-y border-[#c2985b]/30">
        <motion.div {...fadeUpProps} className="max-w-4xl mx-auto px-6 md:px-10">
          <h2 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-semibold text-[#46321d] mb-3 text-balance">
            Life Timeline
          </h2>
          <p className="text-sm text-[#46321d]/70 mb-10 max-w-prose">
            Milestones recorded across {person.name.split(' ')[0]}'s life.
          </p>
          <Timeline events={events} />
        </motion.div>
      </section>

      {/* GALLERY MOSAIC */}
      <section className="py-20 md:py-28 bg-[#f3eee5]">
        <motion.div {...fadeUpProps} className="max-w-7xl mx-auto px-6 md:px-10">
          <h2 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-semibold text-[#46321d] mb-3 text-balance">
            Personal Gallery
          </h2>
          <p className="text-sm text-[#46321d]/70 mb-10 max-w-prose">
            Photographs featuring {person.name.split(' ')[0]} across the family archive.
          </p>
          <Gallery photos={photos} />
        </motion.div>
      </section>

      {showEditForm && (
        <div className="fixed inset-0 z-50 bg-[#46321d]/40 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="bg-[#f3eee5] rounded-[20px] shadow-[0_8px_24px_rgba(0,0,0,0.2)] max-w-2xl w-full my-8 p-6"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-['Cormorant_Garamond'] text-2xl font-semibold text-[#46321d]">Edit Profile</h3>
              <button onClick={() => setShowEditForm(false)} className="text-[#46321d]/60 hover:text-[#46321d] text-sm">
                Close
              </button>
            </div>
            <AddEditPersonForm person={person} onSubmit={handleEditSubmit} peopleList={MOCK_PEOPLE} mode="edit" />
          </motion.div>
        </div>
      )}

      {showEventForm && (
        <div className="fixed inset-0 z-50 bg-[#46321d]/40 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="bg-[#f3eee5] rounded-[20px] shadow-[0_8px_24px_rgba(0,0,0,0.2)] max-w-lg w-full my-8 p-6"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-['Cormorant_Garamond'] text-2xl font-semibold text-[#46321d]">Add Life Event</h3>
              <button onClick={() => setShowEventForm(false)} className="text-[#46321d]/60 hover:text-[#46321d] text-sm">
                Close
              </button>
            </div>
            <LifeEventForm onSubmit={handleEventSubmit} personList={MOCK_PEOPLE} />
          </motion.div>
        </div>
      )}

      <Footer />
    </div>
  );
}
