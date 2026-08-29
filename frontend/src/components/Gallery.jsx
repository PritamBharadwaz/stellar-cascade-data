import { useMemo, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, ChevronLeft, ChevronRight, Images, Calendar } from 'lucide-react';

import imgGathering from '../assets/family_gathering_warm_light.jpg';
import imgReunion from '../assets/family_reunion_outdoor.jpg';
import imgGrandparents from '../assets/grandparents_portrait_sepia.jpg';
import imgHouse from '../assets/heritage_house_exterior.jpg';
import imgAlbumBW from '../assets/old_family_photo_album_black_and_white.jpg';
import imgLetters from '../assets/old_letters_and_documents.jpg';
import imgVintagePortrait from '../assets/vintage_family_portrait.jpg';
import imgWedding from '../assets/wedding_vintage_photograph.jpg';

const FALLBACK_PHOTOS = [
  { id: 'f1', url: imgGathering, caption: 'Sunday dinner at the family home', date: '1987', album: 'Family Gatherings' },
  { id: 'f2', url: imgReunion, caption: 'Summer reunion in the garden', date: '1994', album: 'Family Gatherings' },
  { id: 'f3', url: imgGrandparents, caption: 'Grandparents’ portrait, studio sitting', date: '1958', album: 'Old Family Photos' },
  { id: 'f4', url: imgHouse, caption: 'The old family house, front gate', date: '1963', album: 'Family History' },
  { id: 'f5', url: imgAlbumBW, caption: 'Pages from the black-and-white album', date: '1949', album: 'Old Family Photos' },
  { id: 'f6', url: imgLetters, caption: 'Letters and documents from the archive', date: '1941', album: 'Family History' },
  { id: 'f7', url: imgVintagePortrait, caption: 'A vintage family portrait', date: '1952', album: 'Old Family Photos' },
  { id: 'f8', url: imgWedding, caption: 'The wedding photograph', date: '1975', album: 'Weddings' },
];

const ALL_ALBUMS = 'All Photographs';

export default function Gallery({ albums, photos, onUpload, onFilter }) {
  const [activeAlbum, setActiveAlbum] = useState(ALL_ALBUMS);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const albumNames = useMemo(() => {
    const fromProps = (albums ?? [])
      .map((a) => (typeof a === 'string' ? a : a?.name))
      .filter(Boolean);
    const fromPhotos = (photos ?? []).map((p) => p?.album).filter(Boolean);
    const merged = fromProps.length > 0 ? fromProps : fromPhotos;
    return [ALL_ALBUMS, ...Array.from(new Set(merged))];
  }, [albums, photos]);

  const allPhotos = useMemo(() => {
    const list = (photos ?? []).length > 0 ? photos : FALLBACK_PHOTOS;
    return list.map((p, i) => ({
      id: p?.id ?? `photo-${i}`,
      url: p?.url ?? p?.src ?? FALLBACK_PHOTOS[i % FALLBACK_PHOTOS.length].url,
      caption: p?.caption ?? p?.title ?? 'Untitled photograph',
      date: p?.date ?? p?.year ?? '',
      album: p?.album ?? p?.albumName ?? 'Old Family Photos',
    }));
  }, [photos]);

  const visiblePhotos = useMemo(() => {
    if (activeAlbum === ALL_ALBUMS) return allPhotos;
    return allPhotos.filter((p) => p.album === activeAlbum);
  }, [allPhotos, activeAlbum]);

  const handleFilter = useCallback(
    (name) => {
      setActiveAlbum(name);
      setLightboxIndex(null);
      if (typeof onFilter === 'function') onFilter(name === ALL_ALBUMS ? null : name);
    },
    [onFilter]
  );

  const handleUploadClick = useCallback(() => {
    if (typeof onUpload === 'function') onUpload();
  }, [onUpload]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const stepLightbox = useCallback(
    (dir) => {
      setLightboxIndex((idx) => {
        if (idx === null) return idx;
        const len = visiblePhotos.length;
        if (len === 0) return null;
        return (idx + dir + len) % len;
      });
    },
    [visiblePhotos.length]
  );

  const active = lightboxIndex !== null ? visiblePhotos[lightboxIndex] : null;

  return (
    <section className="w-full bg-[#f3eee5] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header row — asymmetric offset */}
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-7">
            <p className="font-['DM Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#c2985b]">
              The Family Archive
            </p>
            <h2 className="mt-3 text-balance font-['Cormorant Garamond'] text-4xl font-bold leading-[1.1] tracking-[-0.02em] text-[#46321d] md:text-5xl">
              Photographs &amp; Albums
            </h2>
          </div>
          <div className="col-span-12 md:col-span-4 md:col-start-9 md:self-end">
            <p className="max-w-sm font-['DM Sans'] text-base leading-relaxed text-[#6b543d]">
              Every picture we have kept — gatherings, weddings, portraits and
              quiet everyday moments — gathered in one place.
            </p>
            {typeof onUpload === 'function' && (
              <button
                type="button"
                onClick={handleUploadClick}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#46321d] px-8 py-3 font-['DM Sans'] text-sm font-semibold text-[#f3eee5] shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-colors duration-150 hover:bg-[#5a4227] active:scale-95"
              >
                <Upload className="h-4 w-4" aria-hidden="true" />
                Upload Photographs
              </button>
            )}
          </div>
        </div>

        {/* Album filter rail */}
        <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-[#d8c9a8] pt-6">
          {(albumNames ?? []).map((name) => {
            const isActive = name === activeAlbum;
            return (
              <button
                key={name}
                type="button"
                onClick={() => handleFilter(name)}
                className={`rounded-full border px-4 py-1.5 font-['DM Sans'] text-xs font-semibold uppercase tracking-[0.08em] transition-colors duration-150 ${
                  isActive
                    ? 'border-[#46321d] bg-[#46321d] text-[#f3eee5]'
                    : 'border-[#d8c9a8] bg-transparent text-[#6b543d] hover:border-[#c2985b] hover:text-[#46321d]'
                }`}
              >
                {name}
              </button>
            );
          })}
        </div>

        {/* Mosaic grid — asymmetric, no uniform 3-col */}
        {visiblePhotos.length === 0 ? (
          <div className="mt-12 flex flex-col items-center rounded-[20px] border border-[#d8c9a8] bg-[#faf6ec] px-8 py-16 text-center shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
            <Images className="h-8 w-8 text-[#c2985b]" aria-hidden="true" />
            <p className="mt-4 font-['Cormorant Garamond'] text-2xl font-bold text-[#46321d]">
              No photographs here yet
            </p>
            <p className="mt-2 max-w-md font-['DM Sans'] text-sm leading-relaxed text-[#6b543d]">
              This album is waiting for its first memories. Upload a photograph
              to begin filling it.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:grid-rows-2 md:gap-5">
            <AnimatePresence mode="popLayout">
              {(visiblePhotos ?? []).map((photo, i) => {
                const isFeature = i === 0;
                const isTall = i === 3;
                return (
                  <motion.button
                    layout
                    key={photo.id}
                    type="button"
                    onClick={() => setLightboxIndex(i)}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(i, 5) * 0.06,
                      ease: [0.23, 1, 0.32, 1],
                    }}
                    whileHover={{ y: -4 }}
                    className={`group relative overflow-hidden rounded-[20px] bg-[#e6d3ad] text-left shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-shadow duration-150 hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)] ${
                      isFeature
                        ? 'col-span-2 row-span-2 aspect-[4/3] md:aspect-auto'
                        : isTall
                          ? 'aspect-[3/4] md:row-span-2 md:aspect-auto'
                          : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={photo.url}
                      alt={photo.caption}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#46321d]/80 via-[#46321d]/10 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                    <div className="absolute inset-x-0 bottom-0 translate-y-2 p-4 opacity-0 transition-[transform,opacity] duration-200 group-hover:translate-y-0 group-hover:opacity-100">
                      <p className="truncate font-['Cormorant Garamond'] text-lg font-bold leading-snug text-[#f3eee5]">
                        {photo.caption}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1.5 font-['DM Sans'] text-xs font-medium uppercase tracking-[0.08em] text-[#e6d3ad]">
                        {photo.date && (
                          <>
                            <Calendar className="h-3 w-3" aria-hidden="true" />
                            {photo.date}
                            <span aria-hidden="true">·</span>
                          </>
                        )}
                        {photo.album}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.33, 1, 0.68, 1] }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2b1f12]/90 p-4 md:p-10"
            style={{ overscrollBehavior: 'contain' }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={active.caption}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close viewer"
              className="absolute right-5 top-5 rounded-full border border-[#e6d3ad]/40 p-2 text-[#f3eee5] transition-colors duration-150 hover:bg-[#f3eee5]/10"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {visiblePhotos.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous photograph"
                  onClick={(e) => {
                    e.stopPropagation();
                    stepLightbox(-1);
                  }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-[#e6d3ad]/40 p-2.5 text-[#f3eee5] transition-colors duration-150 hover:bg-[#f3eee5]/10 md:left-8"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next photograph"
                  onClick={(e) => {
                    e.stopPropagation();
                    stepLightbox(1);
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-[#e6d3ad]/40 p-2.5 text-[#f3eee5] transition-colors duration-150 hover:bg-[#f3eee5]/10 md:right-8"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}

            <motion.figure
              key={active.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
              className="max-h-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={active.url}
                alt={active.caption}
                className="max-h-[75vh] w-auto rounded-[20px] object-contain shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
              />
              <figcaption className="mt-4 text-center">
                <p className="font-['Cormorant Garamond'] text-xl font-bold text-[#f3eee5]">
                  {active.caption}
                </p>
                <p className="mt-1 font-['DM Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#c2985b]">
                  {active.date ? `${active.date} · ` : ''}
                  {active.album}
                </p>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
