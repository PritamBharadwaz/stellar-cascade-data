import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Seo from '../components/Seo';
import Header from '../components/Header';
import Footer from '../components/Footer';
import FamilyStatsBoard from '../components/FamilyStatsBoard';
import AddEditPersonForm from '../components/AddEditPersonForm';
import RelationshipManager from '../components/RelationshipManager';
import Gallery from '../components/Gallery';
import AlbumList from '../components/AlbumList';
import FamilyStories from '../components/FamilyStories';
import LifeEventForm from '../components/LifeEventForm';
import PhotoUploadForm from '../components/PhotoUploadForm';
import AlbumForm from '../components/AlbumForm';
import Timeline from '../components/Timeline';


const TABS = [
  { key: 'overview', label: 'Overview' },
  { key: 'people', label: 'People' },
  { key: 'relationships', label: 'Relationships' },
  { key: 'gallery', label: 'Gallery & Albums' },
  { key: 'stories', label: 'Stories' },
  { key: 'events', label: 'Life Events' },
  { key: 'timeline', label: 'Timeline' },
];

const RECENT_CHANGES = [
  { who: 'Margaret Hale', action: 'Profile updated — added biography', when: '2 days ago' },
  { who: 'Wedding Album 1978', action: 'New photograph uploaded', when: '4 days ago' },
  { who: 'Samuel & Ruth Hale', action: 'Spouse relationship added', when: '1 week ago' },
  { who: 'The Winter We Lost the Farm', action: 'New family story published', when: '2 weeks ago' },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [notice, setNotice] = useState(null);

  const isAuthed = typeof localStorage !== 'undefined' && localStorage.getItem('token');

  const flashNotice = (msg) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(null), 3200);
  };

  if (!isAuthed) {
    return (
      <div className="min-h-screen flex flex-col bg-[#f3eee5]">
        <Seo
          title="Admin Sign-In Required | Heritage Archive"
          description="Secure admin access for managing the Heritage Archive family records, photos, and stories."
          canonical="https://heritage-archive-works.preview.imagine.bo/admin"
        />
        <Header />
        <div className="flex-1 flex items-center justify-center px-6 py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="max-w-md w-full text-center bg-white rounded-[20px] shadow-[0_8px_24px_rgba(0,0,0,0.12)] px-10 py-14 border-t-4"
            style={{ borderColor: '#c2985b' }}
          >
            <h1 className="font-['Cormorant_Garamond'] text-4xl font-semibold text-[#46321d] mb-3">
              This Room Is Locked
            </h1>
            <p className="font-['DM_Sans'] text-[#6b5843] leading-relaxed mb-8">
              The archive's back office is reserved for trusted family administrators. Please sign in to continue.
            </p>
            <Link
              to="/login"
              className="inline-block px-8 py-3 rounded-full font-['DM_Sans'] font-medium text-white transition-transform duration-150 hover:scale-[1.04] active:scale-[0.97]"
              style={{ backgroundColor: '#46321d' }}
            >
              Go to Login
            </Link>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f3eee5]">
      <Seo
        title="Admin Dashboard | Heritage Archive"
        description="Securely manage family members, relationships, photo albums, stories, and timeline events across the Heritage Archive."
        canonical="https://heritage-archive-works.preview.imagine.bo/admin"
      />
      <Header />

      {/* Opening move — asymmetric admin masthead */}
      <section className="relative border-b" style={{ borderColor: '#e6d3ad' }}>
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            <div className="md:col-span-7 md:col-start-1">
              <span className="font-['DM_Sans'] text-xs uppercase tracking-[0.14em] text-[#c2985b] font-medium">
                Family Archive · Back Office
              </span>
              <h1 className="font-['Cormorant_Garamond'] font-semibold text-[#46321d] text-5xl md:text-6xl leading-[1.02] tracking-tight mt-3 text-balance">
                Manage the Heritage Archive
              </h1>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <p className="font-['DM_Sans'] text-[#6b5843] leading-relaxed">
                Add relatives, connect family branches, curate photographs and preserve the stories that don't
                live anywhere else. Every change here appears instantly across the public archive.
              </p>
              <div className="mt-5 flex items-center gap-2 text-xs font-['DM_Sans'] text-[#8a7457]">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#c2985b' }} />
                Signed in as family administrator
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success toast */}
      <AnimatePresence>
        {notice && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10, transition: { duration: 0.15 } }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="fixed top-6 right-6 z-50 px-5 py-3 rounded-[12px] shadow-[0_8px_24px_rgba(0,0,0,0.2)] font-['DM_Sans'] text-sm text-white"
            style={{ backgroundColor: '#46321d' }}
          >
            {notice}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stat band */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
        className="py-16 md:py-20"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <FamilyStatsBoard />
        </div>
      </motion.section>

      {/* Tab rail — horizontal scroll-snap */}
      <section className="sticky top-0 z-30 bg-[#f3eee5]/95 backdrop-blur-0 border-y" style={{ borderColor: '#e6d3ad' }}>
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex gap-1 overflow-x-auto py-3 no-scrollbar">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-5 py-2.5 rounded-full whitespace-nowrap font-['DM_Sans'] text-sm font-medium transition-colors duration-150 ${
                  activeTab === tab.key ? 'text-white' : 'text-[#6b5843] hover:text-[#46321d]'
                }`}
                style={{ backgroundColor: activeTab === tab.key ? '#46321d' : 'transparent' }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* OVERVIEW — asymmetric 2:1 card grid + editorial recent-changes list */}
      {activeTab === 'overview' && (
        <>
          <motion.section
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            className="py-20 md:py-28"
          >
            <div className="max-w-7xl mx-auto px-6 md:px-10">
              <div className="mb-10 max-w-2xl">
                <h2 className="font-['Cormorant_Garamond'] font-semibold text-4xl text-[#46321d] text-balance">
                  Quick Actions
                </h2>
                <p className="font-['DM_Sans'] text-[#6b5843] mt-2 leading-relaxed">
                  The most common archive tasks, arranged so the biggest job — adding someone new — gets the room
                  it deserves.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                  className="md:col-span-2 md:row-span-2 bg-white rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.1)] p-8 md:p-10 flex flex-col justify-between"
                >
                  <div>
                    <div
                      className="w-12 h-12 rounded-[12px] flex items-center justify-center text-xl mb-5"
                      style={{ backgroundColor: 'rgba(194,152,91,0.12)' }}
                    >
                      👤
                    </div>
                    <h3 className="font-['Cormorant_Garamond'] font-semibold text-2xl text-[#46321d] mb-2">
                      Add a Family Member
                    </h3>
                    <p className="font-['DM_Sans'] text-[#6b5843] leading-relaxed mb-6 max-w-md">
                      Enter a full profile — photograph, dates, occupation, parents, spouse and children — and
                      they'll appear in the tree automatically.
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('people')}
                    className="self-start px-6 py-2.5 rounded-full font-['DM_Sans'] font-medium text-sm text-white transition-transform duration-150 hover:scale-[1.04] active:scale-[0.97]"
                    style={{ backgroundColor: '#c2985b' }}
                  >
                    Open Person Form
                  </button>
                </motion.div>

                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                  className="bg-white rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.1)] p-7 flex flex-col justify-between"
                >
                  <div>
                    <div
                      className="w-10 h-10 rounded-[10px] flex items-center justify-center text-lg mb-4"
                      style={{ backgroundColor: 'rgba(70,50,29,0.08)' }}
                    >
                      🔗
                    </div>
                    <h3 className="font-['Cormorant_Garamond'] font-semibold text-xl text-[#46321d] mb-1.5">
                      Link a Relationship
                    </h3>
                    <p className="font-['DM_Sans'] text-sm text-[#6b5843] leading-relaxed mb-4">
                      Connect parents, spouses and siblings across branches.
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('relationships')}
                    className="self-start text-sm font-['DM_Sans'] font-medium text-[#46321d] underline decoration-[#c2985b] underline-offset-4"
                  >
                    Manage relationships
                  </button>
                </motion.div>

                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                  className="bg-white rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.1)] p-7 flex flex-col justify-between"
                >
                  <div>
                    <div
                      className="w-10 h-10 rounded-[10px] flex items-center justify-center text-lg mb-4"
                      style={{ backgroundColor: 'rgba(70,50,29,0.08)' }}
                    >
                      🖼️
                    </div>
                    <h3 className="font-['Cormorant_Garamond'] font-semibold text-xl text-[#46321d] mb-1.5">
                      Upload Photographs
                    </h3>
                    <p className="font-['DM_Sans'] text-sm text-[#6b5843] leading-relaxed mb-4">
                      Add to an album and tag the people pictured.
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('gallery')}
                    className="self-start text-sm font-['DM_Sans'] font-medium text-[#46321d] underline decoration-[#c2985b] underline-offset-4"
                  >
                    Go to gallery
                  </button>
                </motion.div>
              </div>
            </div>
          </motion.section>

          {/* Editorial recent changes + privacy notice — split row */}
          <motion.section
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            className="py-20 md:py-28 bg-white border-y"
            style={{ borderColor: '#e6d3ad' }}
          >
            <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-12">
              <div className="md:col-span-7">
                <h2 className="font-['Cormorant_Garamond'] font-semibold text-3xl text-[#46321d] mb-6">
                  Recent Changes
                </h2>
                <ul className="divide-y" style={{ borderColor: '#e6d3ad' }}>
                  {RECENT_CHANGES.map((c, i) => (
                    <li key={i} className="py-4 flex items-start justify-between gap-6 border-t first:border-t-0" style={{ borderColor: '#e6d3ad' }}>
                      <div className="min-w-0">
                        <p className="font-['DM_Sans'] font-medium text-[#46321d] truncate">{c.who}</p>
                        <p className="font-['DM_Sans'] text-sm text-[#6b5843] mt-0.5">{c.action}</p>
                      </div>
                      <span className="font-['DM_Sans'] text-xs text-[#8a7457] whitespace-nowrap tabular-nums pt-1">
                        {c.when}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:col-span-5">
                <div
                  className="rounded-[20px] p-8 h-full flex flex-col justify-center"
                  style={{ backgroundColor: '#f3eee5', border: '1px solid #e6d3ad' }}
                >
                  <span className="font-['DM_Sans'] text-xs uppercase tracking-[0.1em] text-[#c2985b] font-medium">
                    Privacy Reminder
                  </span>
                  <p className="font-['Cormorant_Garamond'] font-semibold text-2xl text-[#46321d] mt-3 leading-snug text-balance">
                    Not every detail belongs on the public page.
                  </p>
                  <p className="font-['DM_Sans'] text-sm text-[#6b5843] mt-3 leading-relaxed">
                    Contact information, current addresses, and sensitive notes should be marked family-only
                    or private when editing a profile. Deletions are permanent — confirm carefully before
                    removing a person, relationship, or story.
                  </p>
                </div>
              </div>
            </div>
          </motion.section>
        </>
      )}

      {/* PEOPLE TAB */}
      {activeTab === 'people' && (
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="py-20 md:py-28"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="mb-10 max-w-2xl">
              <h2 className="font-['Cormorant_Garamond'] font-semibold text-4xl text-[#46321d] text-balance">
                Add or Edit a Family Member
              </h2>
              <p className="font-['DM_Sans'] text-[#6b5843] mt-2 leading-relaxed">
                Fill in what you know — you can always come back and add more later.
              </p>
            </div>
            <AddEditPersonForm />
          </div>
        </motion.section>
      )}

      {/* RELATIONSHIPS TAB */}
      {activeTab === 'relationships' && (
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="py-20 md:py-28"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="mb-10 max-w-2xl">
              <h2 className="font-['Cormorant_Garamond'] font-semibold text-4xl text-[#46321d] text-balance">
                Relationship Manager
              </h2>
              <p className="font-['DM_Sans'] text-[#6b5843] mt-2 leading-relaxed">
                Parent–child, spouse, and sibling links that power the family tree visualization.
              </p>
            </div>
            <RelationshipManager />
          </div>
        </motion.section>
      )}

      {/* GALLERY TAB — bento tiles */}
      {activeTab === 'gallery' && (
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="py-20 md:py-28"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-10 space-y-16">
            <div>
              <h2 className="font-['Cormorant_Garamond'] font-semibold text-4xl text-[#46321d] mb-8 text-balance">
                Albums
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                <div className="md:col-span-2">
                  <AlbumList />
                </div>
                <div>
                  <AlbumForm />
                </div>
              </div>
            </div>
            <div>
              <h2 className="font-['Cormorant_Garamond'] font-semibold text-4xl text-[#46321d] mb-8 text-balance">
                Upload Photographs
              </h2>
              <PhotoUploadForm />
            </div>
            <div>
              <h2 className="font-['Cormorant_Garamond'] font-semibold text-4xl text-[#46321d] mb-8 text-balance">
                Gallery Preview
              </h2>
              <Gallery />
            </div>
          </div>
        </motion.section>
      )}

      {/* STORIES TAB */}
      {activeTab === 'stories' && (
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="py-20 md:py-28"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="mb-10 max-w-2xl">
              <h2 className="font-['Cormorant_Garamond'] font-semibold text-4xl text-[#46321d] text-balance">
                Family Stories
              </h2>
              <p className="font-['DM_Sans'] text-[#6b5843] mt-2 leading-relaxed">
                Preserve the memories that don't fit in a birth date or a family tree line.
              </p>
            </div>
            <FamilyStories />
          </div>
        </motion.section>
      )}

      {/* EVENTS TAB */}
      {activeTab === 'events' && (
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="py-20 md:py-28"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="mb-10 max-w-2xl">
              <h2 className="font-['Cormorant_Garamond'] font-semibold text-4xl text-[#46321d] text-balance">
                Life Events
              </h2>
              <p className="font-['DM_Sans'] text-[#6b5843] mt-2 leading-relaxed">
                Births, marriages, graduations, and the milestones that build the family timeline.
              </p>
            </div>
            <LifeEventForm />
          </div>
        </motion.section>
      )}

      {/* TIMELINE TAB */}
      {activeTab === 'timeline' && (
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="py-20 md:py-28"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="mb-10 max-w-2xl">
              <h2 className="font-['Cormorant_Garamond'] font-semibold text-4xl text-[#46321d] text-balance">
                Family Timeline Overview
              </h2>
              <p className="font-['DM_Sans'] text-[#6b5843] mt-2 leading-relaxed">
                Review the full chronology of births, marriages, and milestones across the archive.
              </p>
            </div>
            <Timeline />
          </div>
        </motion.section>
      )}

      {/* Archive health snapshot — inline stat strip, always visible regardless of tab */}
      <section className="py-14 border-t border-b" style={{ borderColor: '#e6d3ad', backgroundColor: '#ede4d1' }}>
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex flex-wrap gap-x-12 gap-y-6 justify-between">
            {[
              { label: 'Pending photo tags', value: '7' },
              { label: 'Unlinked relationships', value: '2' },
              { label: 'Draft stories', value: '3' },
              { label: 'Last backup', value: 'Today' },
            ].map((stat, i) => (
              <div key={i}>
                <p className="font-['Cormorant_Garamond'] font-semibold text-3xl text-[#46321d]">{stat.value}</p>
                <p className="font-['DM_Sans'] text-xs uppercase tracking-[0.08em] text-[#8a7457] mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admin guidelines — editorial numbered list, always visible regardless of tab */}
      <section className="py-20 md:py-28 bg-white border-t" style={{ borderColor: '#e6d3ad' }}>
        <div className="max-w-5xl mx-auto px-6 md:px-10">
          <span className="font-['DM_Sans'] text-xs uppercase tracking-[0.14em] text-[#c2985b] font-medium">
            Stewardship Guidelines
          </span>
          <h2 className="font-['Cormorant_Garamond'] font-semibold text-4xl text-[#46321d] mt-3 mb-10 text-balance">
            Before You Make Changes
          </h2>
          <ol className="space-y-6">
            {[
              { title: 'Verify before you publish', body: 'Cross-check dates and names against at least one other family record when possible.' },
              { title: 'Respect living relatives\u2019 privacy', body: 'Mark contact details and current addresses as family-only or private.' },
              { title: 'Credit your sources', body: 'Note where a story or photograph came from in the description field.' },
              { title: 'Ask before deleting', body: 'Deletions are permanent — check with another admin first if you are unsure.' },
            ].map((item, i) => (
              <li key={i} className="flex gap-5 items-start">
                <span
                  className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-['Cormorant_Garamond'] font-semibold text-white"
                  style={{ backgroundColor: '#c2985b' }}
                >
                  {i + 1}
                </span>
                <div>
                  <p className="font-['DM_Sans'] font-medium text-[#46321d]">{item.title}</p>
                  <p className="font-['DM_Sans'] text-sm text-[#6b5843] mt-1 leading-relaxed">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Support & resources — split row with contact card */}
      <section className="py-20 md:py-28" style={{ backgroundColor: '#f3eee5' }}>
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7">
            <h2 className="font-['Cormorant_Garamond'] font-semibold text-3xl text-[#46321d] mb-4 text-balance">
              Need a Hand With the Archive?
            </h2>
            <p className="font-['DM_Sans'] text-[#6b5843] leading-relaxed max-w-lg">
              If you're unsure how to merge two duplicate profiles, restore an accidentally deleted photo,
              or format a longer story, reach out to another family administrator before making irreversible
              changes.
            </p>
          </div>
          <div className="md:col-span-5">
            <div
              className="rounded-[20px] p-8 flex flex-col gap-3"
              style={{ backgroundColor: '#46321d' }}
            >
              <span className="font-['DM_Sans'] text-xs uppercase tracking-[0.1em] text-[#c2985b] font-medium">
                Admin Support
              </span>
              <p className="font-['Cormorant_Garamond'] text-2xl font-semibold text-white text-balance">
                Two heads remember more than one.
              </p>
              <p className="font-['DM_Sans'] text-sm text-white/70 leading-relaxed">
                Coordinate with fellow admins before large edits, bulk uploads, or removals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA band */}
      <section className="py-16 border-t" style={{ borderColor: '#e6d3ad', backgroundColor: '#46321d' }}>
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="font-['Cormorant_Garamond'] font-semibold text-2xl text-white text-balance">
            Finished for today? Everything you've entered is already live on the archive.
          </p>
          <button
            onClick={() => {
              flashNotice('All changes are saved to the archive.');
              navigate('/');
            }}
            className="px-7 py-3 rounded-full font-['DM_Sans'] font-medium text-sm whitespace-nowrap transition-transform duration-150 hover:scale-[1.04] active:scale-[0.97]"
            style={{ backgroundColor: '#c2985b', color: '#46321d' }}
          >
            View Public Archive
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
