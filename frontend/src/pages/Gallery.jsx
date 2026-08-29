import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Seo from '../components/Seo';
import Header from '../components/Header';
import Footer from '../components/Footer';
import GalleryComp from '../components/Gallery';
import AlbumList from '../components/AlbumList';
import PhotoUploadForm from '../components/PhotoUploadForm';
import AlbumForm from '../components/AlbumForm';

import familyGathering from '../assets/family_gathering_warm_light.jpg';
import familyReunion from '../assets/family_reunion_outdoor.jpg';
import grandparents from '../assets/grandparents_portrait_sepia.jpg';
import heritageHouse from '../assets/heritage_house_exterior.jpg';
import albumBw from '../assets/old_family_photo_album_black_and_white.jpg';
import lettersDocs from '../assets/old_letters_and_documents.jpg';
import vintagePortrait from '../assets/vintage_family_portrait.jpg';
import weddingVintage from '../assets/wedding_vintage_photograph.jpg';

const MOCK_ALBUMS = [
  { id: 'all', name: 'All Photographs', count: 8 },
  { id: 'gatherings', name: 'Family Gatherings', count: 2 },
  { id: 'weddings', name: 'Weddings', count: 1 },
  { id: 'archive', name: 'Old Family Archive', count: 3 },
  { id: 'home', name: 'Heritage Home', count: 2 },
];

const MOCK_PHOTOS = [
  { id: 1, src: familyGathering, album: 'gatherings', year: 2018, caption: 'Sunday supper at the old table' },
  { id: 2, src: familyReunion, album: 'gatherings', year: 2015, caption: 'The whole family, gathered outdoors' },
  { id: 3, src: grandparents, album: 'archive', year: 1958, caption: 'Grandmother and Grandfather, newly wed' },
  { id: 4, src: heritageHouse, album: 'home', year: 1972, caption: 'The house on Maple Lane' },
  { id: 5, src: albumBw, album: 'archive', year: 1945, caption: 'Pages from the original photo album' },
  { id: 6, src: lettersDocs, album: 'archive', year: 1961, caption: 'Letters kept for six decades' },
  { id: 7, src: vintagePortrait, album: 'home', year: 1950, caption: 'A formal portrait, framed still' },
  { id: 8, src: weddingVintage, album: 'weddings', year: 1949, caption: 'Their wedding day, in sepia' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.23, 1, 0.32, 1] } },
};

export default function Gallery() {
  const [activeAlbum, setActiveAlbum] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [showUpload, setShowUpload] = useState(false);
  const [showAlbumForm, setShowAlbumForm] = useState(false);
  const [notice, setNotice] = useState('');

  const filteredPhotos = useMemo(() => {
    if (activeAlbum === 'all') return MOCK_PHOTOS;
    return MOCK_PHOTOS.filter((p) => p.album === activeAlbum);
  }, [activeAlbum]);

  const openLightbox = (idx) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);
  const nextPhoto = () =>
    setLightboxIndex((i) => (i === null ? null : (i + 1) % filteredPhotos.length));
  const prevPhoto = () =>
    setLightboxIndex((i) => (i === null ? null : (i - 1 + filteredPhotos.length) % filteredPhotos.length));

  const handleLocalUpload = () => {
    setShowUpload(false);
    setNotice('Photo added to the archive (demo only — not saved).');
    setTimeout(() => setNotice(''), 3500);
  };

  const handleLocalAlbum = () => {
    setShowAlbumForm(false);
    setNotice('Album created (demo only — not saved).');
    setTimeout(() => setNotice(''), 3500);
  };

  return (
    <div className="min-h-screen bg-[#f3eee5] text-[#46321d] font-['DM_Sans']">
      <Seo
        title="Family Photo Gallery | Heritage Archive"
        description="Browse decades of family photographs sorted by album — gatherings, weddings, and the old archive — and upload new pictures to preserve for future generations."
        canonical="https://heritage-archive-works.preview.imagine.bo/gallery"
      />
      <Header />

      {/* Asymmetric-grid page header */}
      <section className="relative border-b border-[#c2985b]/30 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#c2985b]/10 blur-3xl" />
        <div className="max-w-7xl mx-auto px-6 md:px-10 pt-24 pb-16 grid grid-cols-12 gap-6">
          <motion.div
            className="col-span-12 md:col-span-7"
            initial="hidden"
            animate="show"
            variants={fadeUp}
          >
            <span className="text-xs uppercase tracking-[0.08em] text-[#c2985b] font-medium">
              The Family Archive
            </span>
            <h1 className="font-['Cormorant_Garamond'] text-5xl md:text-7xl font-bold leading-[1.05] tracking-[-0.03em] mt-3 text-balance">
              Every Photograph We&rsquo;ve Kept
            </h1>
          </motion.div>
          <motion.div
            className="col-span-12 md:col-span-4 md:col-start-9 flex flex-col justify-end gap-4"
            initial="hidden"
            animate="show"
            variants={{ ...fadeUp, show: { ...fadeUp.show, transition: { ...fadeUp.show.transition, delay: 0.1 } } }}
          >
            <p className="text-base leading-relaxed text-[#46321d]/70 text-pretty">
              From sepia portraits to Sunday suppers — sorted into albums, ready to browse,
              and open to new contributions from anyone in the family.
            </p>
            <motion.button
              onClick={() => setShowUpload(true)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className="self-start rounded-full bg-[#46321d] text-[#f3eee5] px-6 py-3 text-sm font-medium shadow-[0_4px_12px_rgba(0,0,0,0.15)]"
            >
              Upload a Photograph
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Notice banner */}
      <AnimatePresence>
        {notice && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="max-w-7xl mx-auto px-6 md:px-10 mt-6"
          >
            <div className="rounded-xl bg-[#e6d3ad]/60 border border-[#c2985b]/40 px-5 py-3 text-sm text-[#46321d]">
              {notice}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Album tabs — split-row style: label left, tab rail right */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-16 pb-8 grid grid-cols-12 gap-6 items-start">
        <div className="col-span-12 md:col-span-3">
          <h2 className="font-['Cormorant_Garamond'] text-3xl font-semibold tracking-[-0.02em]">
            Albums
          </h2>
          <p className="text-sm text-[#46321d]/60 mt-2 leading-relaxed">
            Browse by collection or view everything at once.
          </p>
          <button
            onClick={() => setShowAlbumForm(true)}
            className="mt-4 text-sm underline decoration-[#c2985b] underline-offset-4 hover:text-[#c2985b] transition-colors"
          >
            + Create new album
          </button>
        </div>
        <div className="col-span-12 md:col-span-9">
          <div className="flex flex-wrap gap-3">
            {MOCK_ALBUMS.map((a) => (
              <button
                key={a.id}
                onClick={() => setActiveAlbum(a.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-colors ${
                  activeAlbum === a.id
                    ? 'bg-[#46321d] text-[#f3eee5] border-[#46321d]'
                    : 'bg-transparent text-[#46321d] border-[#c2985b]/40 hover:border-[#c2985b]'
                }`}
              >
                {a.name} <span className="opacity-60">({a.count})</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Photo mosaic grid — masonry-style via CSS columns */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24">
        <motion.div
          className="columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ staggerChildren: 0.06 }}
        >
          {filteredPhotos.map((photo, idx) => (
            <motion.div
              key={photo.id}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="mb-5 break-inside-avoid rounded-[20px] overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.15)] cursor-pointer group relative bg-white"
              onClick={() => openLightbox(idx)}
            >
              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              <div className="absolute top-3 left-3 bg-[#c2985b] text-white text-xs font-medium px-2.5 py-1 rounded-full">
                {photo.year}
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-transform duration-200">
                <p className="text-white text-sm leading-snug text-pretty">{photo.caption}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
        {filteredPhotos.length === 0 && (
          <p className="text-center text-[#46321d]/60 py-16">No photographs in this album yet.</p>
        )}
      </section>

      {/* Shared Gallery + AlbumList components — full-bleed tinted zone, typographic rhythm */}
      <section className="bg-[#e6d3ad]/30 border-y border-[#c2985b]/30 py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          >
            <h2 className="font-['Cormorant_Garamond'] text-4xl md:text-5xl font-bold tracking-[-0.02em] mb-4 text-balance">
              The Full Archive View
            </h2>
            <p className="text-[#46321d]/70 max-w-2xl leading-relaxed mb-12 text-pretty">
              A closer look at every album we&rsquo;ve organized, with room to keep growing as
              more photographs come in from cousins, aunts, and uncles near and far.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4">
              <AlbumList />
            </div>
            <div className="lg:col-span-8">
              <GalleryComp />
            </div>
          </div>
        </div>
      </section>

      {/* Editorial text block — curation note */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-24 grid grid-cols-12 gap-6 items-center">
        <motion.div
          className="col-span-12 md:col-span-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
        >
          <p className="font-['Cormorant_Garamond'] text-2xl md:text-3xl leading-relaxed text-[#46321d] font-semibold tracking-[-0.01em] text-pretty">
            Every photograph here tells a story. From candid moments at family suppers to formal portraits in sepia, 
            these images are threads in the larger tapestry of who we are. We preserve them not just as memories, 
            but as evidence of connection—proof that we belong to something larger than ourselves.
          </p>
        </motion.div>
      </section>

      {/* Features overview — how the archive works (inline form band) */}
      <section className="bg-[#e6d3ad]/20 border-y border-[#c2985b]/30 py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.h2
            className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-bold tracking-[-0.02em] mb-12 text-[#46321d]"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          >
            How It Works
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Organize', desc: 'Arrange photographs into thematic albums—weddings, reunions, heritage home, or any collection that matters.' },
              { step: '02', title: 'Preserve', desc: 'Upload new images from family members and add context: captions, dates, and the stories behind each photo.' },
              { step: '03', title: 'Connect', desc: 'Link photographs to people and events in the family tree, building a rich visual archive across generations.' },
            ].map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1], delay: idx * 0.06 }}
                className="flex flex-col gap-3"
              >
                <div className="font-['Cormorant_Garamond'] text-5xl font-bold text-[#c2985b] tracking-[-0.03em]">
                  {item.step}
                </div>
                <h3 className="font-['DM_Sans'] text-lg font-semibold text-[#46321d]">{item.title}</h3>
                <p className="text-[#46321d]/70 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stat band */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-24 grid grid-cols-2 md:grid-cols-4 gap-8">
        {[
          { n: '8', l: 'Photographs' },
          { n: '5', l: 'Albums' },
          { n: '75+', l: 'Years Spanned' },
          { n: '4', l: 'Generations Shown' },
        ].map((s, i) => (
          <motion.div
            key={s.l}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1], delay: i * 0.06 }}
          >
            <div className="font-['Cormorant_Garamond'] text-5xl md:text-6xl font-bold text-[#c2985b] tracking-[-0.03em] tabular-nums">
              {s.n}
            </div>
            <div className="text-xs uppercase tracking-[0.08em] text-[#46321d]/60 mt-2">{s.l}</div>
          </motion.div>
        ))}
      </section>

      <Footer />

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && filteredPhotos[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-6"
            onClick={closeLightbox}
            style={{ overscrollBehavior: 'contain' }}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/80 hover:text-white text-3xl leading-none"
              aria-label="Close"
            >
              &times;
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prevPhoto(); }}
              className="absolute left-4 md:left-10 text-white/70 hover:text-white text-4xl px-2"
              aria-label="Previous photo"
            >
              &#8249;
            </button>
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
              className="max-w-3xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filteredPhotos[lightboxIndex].src}
                alt={filteredPhotos[lightboxIndex].caption}
                className="w-full max-h-[75vh] object-contain rounded-lg"
              />
              <div className="mt-4 text-center text-white/90">
                <span className="text-[#c2985b] font-medium mr-2">{filteredPhotos[lightboxIndex].year}</span>
                {filteredPhotos[lightboxIndex].caption}
              </div>
            </motion.div>
            <button
              onClick={(e) => { e.stopPropagation(); nextPhoto(); }}
              className="absolute right-4 md:right-10 text-white/70 hover:text-white text-4xl px-2"
              aria-label="Next photo"
            >
              &#8250;
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upload modal (demo only, no backend) */}
      <AnimatePresence>
        {showUpload && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-6"
            onClick={() => setShowUpload(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="bg-[#f3eee5] rounded-[20px] max-w-lg w-full max-h-[85vh] overflow-y-auto p-2 shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
              onClick={(e) => e.stopPropagation()}
            >
              <PhotoUploadForm onUpload={handleLocalUpload} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Album form modal (demo only, no backend) */}
      <AnimatePresence>
        {showAlbumForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-6"
            onClick={() => setShowAlbumForm(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="bg-[#f3eee5] rounded-[20px] max-w-lg w-full max-h-[85vh] overflow-y-auto p-2 shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
              onClick={(e) => e.stopPropagation()}
            >
              <AlbumForm onSubmit={handleLocalAlbum} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
