import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pencil, Trash2, Images, Calendar, X } from 'lucide-react';

import albumFallback1 from '../assets/old_family_photo_album_black_and_white.jpg';
import albumFallback2 from '../assets/family_gathering_warm_light.jpg';
import albumFallback3 from '../assets/wedding_vintage_photograph.jpg';
import albumFallback4 from '../assets/family_reunion_outdoor.jpg';

const FALLBACK_COVERS = [albumFallback1, albumFallback2, albumFallback3, albumFallback4];

function formatDate(value) {
  if (!value) return null;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'long' });
}

function AlbumCard({ album, index, onEdit, onAskDelete }) {
  const title = album?.title ?? album?.name ?? 'Untitled Album';
  const description = album?.description ?? '';
  const photoCount = album?.photoCount ?? album?.photo_count ?? (Array.isArray(album?.photos) ? album.photos.length : null);
  const cover = album?.coverPhoto ?? album?.cover_photo ?? album?.coverUrl ?? FALLBACK_COVERS[index % FALLBACK_COVERS.length];
  const dateLabel = formatDate(album?.createdAt ?? album?.created_at ?? album?.date);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1], delay: Math.min(index, 5) * 0.06 }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col overflow-hidden rounded-[20px] bg-white shadow-[0_1px_3px_rgba(70,50,29,0.08),0_8px_24px_rgba(70,50,29,0.08)] transition-shadow duration-200 hover:shadow-[0_4px_12px_rgba(70,50,29,0.14),0_16px_40px_rgba(70,50,29,0.14)]"
    >
      {/* Cover */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#e6d3ad]/40">
        <img
          src={cover}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#46321d]/55 via-transparent to-transparent" />

        {photoCount != null && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#f3eee5]/95 px-3 py-1 font-['DM_Sans'] text-xs font-medium tracking-wide text-[#46321d]">
            <Images className="h-3.5 w-3.5" aria-hidden="true" />
            {photoCount} {photoCount === 1 ? 'photo' : 'photos'}
          </span>
        )}

        {/* Manage actions — visible on hover / focus */}
        {(onEdit || onAskDelete) && (
          <div className="absolute right-3 top-3 flex gap-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
            {onEdit && (
              <button
                type="button"
                onClick={() => onEdit(album)}
                aria-label={`Edit ${title}`}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f3eee5]/95 text-[#46321d] shadow-sm transition-colors duration-150 hover:bg-[#c2985b] hover:text-white active:scale-95"
              >
                <Pencil className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            {onAskDelete && (
              <button
                type="button"
                onClick={() => onAskDelete(album)}
                aria-label={`Delete ${title}`}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f3eee5]/95 text-[#46321d] shadow-sm transition-colors duration-150 hover:bg-[#9c3d2e] hover:text-white active:scale-95"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-2 p-6">
        <h3 className="font-['Cormorant_Garamond'] text-2xl font-bold leading-tight tracking-[-0.01em] text-[#46321d] text-balance">
          {title}
        </h3>
        {description && (
          <p className="font-['DM_Sans'] text-sm leading-relaxed text-[#46321d]/70 line-clamp-2 text-pretty">
            {description}
          </p>
        )}
        {dateLabel && (
          <p className="mt-auto inline-flex items-center gap-1.5 pt-1 font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.08em] text-[#c2985b]">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            {dateLabel}
          </p>
        )}
      </div>
    </motion.article>
  );
}

export default function AlbumList({ albums, onEdit, onDelete }) {
  const [pendingDelete, setPendingDelete] = useState(null);

  const list = Array.isArray(albums) ? albums : [];
  const canManage = typeof onEdit === 'function' || typeof onDelete === 'function';

  const handleAskDelete = (album) => {
    if (typeof onDelete !== 'function') return;
    setPendingDelete(album);
  };

  const handleConfirmDelete = () => {
    if (pendingDelete && typeof onDelete === 'function') {
      onDelete(pendingDelete);
    }
    setPendingDelete(null);
  };

  const pendingTitle = pendingDelete?.title ?? pendingDelete?.name ?? 'this album';

  return (
    <section aria-label="Family albums" className="w-full">
      {list.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-[20px] border border-dashed border-[#c2985b]/50 bg-[#e6d3ad]/20 px-8 py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e6d3ad]/60 text-[#46321d]">
            <Images className="h-6 w-6" aria-hidden="true" />
          </span>
          <h3 className="font-['Cormorant_Garamond'] text-2xl font-bold text-[#46321d]">
            No albums yet
          </h3>
          <p className="max-w-md font-['DM_Sans'] text-sm leading-relaxed text-[#46321d]/70">
            The family albums will appear here once they’re created — gatherings, weddings,
            childhood, and the photographs that keep our history close.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {list.map((album, index) => (
            <AlbumCard
              key={album?.id ?? album?._id ?? index}
              album={album}
              index={index}
              onEdit={typeof onEdit === 'function' ? onEdit : null}
              onAskDelete={canManage ? handleAskDelete : null}
            />
          ))}
        </div>
      )}

      {/* Delete confirmation */}
      <AnimatePresence>
        {pendingDelete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#46321d]/50 p-4"
            style={{ overscrollBehavior: 'contain' }}
            onClick={() => setPendingDelete(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Delete album confirmation"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="w-full max-w-md rounded-[20px] bg-[#f3eee5] p-8 shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-['Cormorant_Garamond'] text-2xl font-bold leading-tight text-[#46321d]">
                  Delete “{pendingTitle}”?
                </h3>
                <button
                  type="button"
                  onClick={() => setPendingDelete(null)}
                  aria-label="Cancel"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#46321d]/60 transition-colors duration-150 hover:bg-[#e6d3ad]/60 hover:text-[#46321d] active:scale-95"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-3 font-['DM_Sans'] text-sm leading-relaxed text-[#46321d]/70">
                This will remove the album from the family archive. The photographs themselves
                will remain in the gallery.
              </p>
              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setPendingDelete(null)}
                  className="rounded-full border border-[#c2985b]/60 bg-transparent px-6 py-2.5 font-['DM_Sans'] text-sm font-semibold text-[#46321d] transition-colors duration-150 hover:bg-[#c2985b]/10 active:scale-95"
                >
                  Keep album
                </button>
                <button
                  type="button"
                  onClick={handleConfirmDelete}
                  className="rounded-full bg-[#9c3d2e] px-6 py-2.5 font-['DM_Sans'] text-sm font-semibold text-[#f3eee5] transition-colors duration-150 hover:brightness-105 active:scale-95"
                >
                  Delete album
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
