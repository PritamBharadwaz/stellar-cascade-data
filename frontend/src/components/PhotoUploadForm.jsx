import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, Check, Image as ImageIcon, Calendar, Tag, Users } from 'lucide-react';

/**
 * PhotoUploadForm — upload photographs and associate them with albums and people.
 * Pure frontend behavior: validates client-side, previews the image, calls onUpload
 * with the composed payload, and shows a local success state. No network calls.
 */
export default function PhotoUploadForm({ onUpload, albumList = [], peopleList = [] }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [caption, setCaption] = useState('');
  const [dateTaken, setDateTaken] = useState('');
  const [albumId, setAlbumId] = useState('');
  const [selectedPeople, setSelectedPeople] = useState([]);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef(null);

  const albums = Array.isArray(albumList) ? albumList : [];
  const people = Array.isArray(peopleList) ? peopleList : [];

  function pickFile(f) {
    if (!f) return;
    if (!f.type?.startsWith('image/')) {
      setErrors((e) => ({ ...e, file: 'Please choose an image file (JPG, PNG, …)' }));
      return;
    }
    setErrors((e) => ({ ...e, file: undefined }));
    setFile(f);
    const reader = new FileReader();
    reader.onload = (ev) => setPreview(ev.target?.result ?? null);
    reader.readAsDataURL(f);
  }

  function togglePerson(id) {
    setSelectedPeople((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  }

  function validate() {
    const next = {};
    if (!file) next.file = 'A photograph is required.';
    if (!caption.trim()) next.caption = 'Please add a short caption.';
    if (!albumId) next.album = 'Choose an album for this photograph.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    const payload = {
      fileName: file?.name ?? '',
      preview,
      caption: caption.trim(),
      dateTaken: dateTaken || null,
      albumId,
      people: selectedPeople,
    };
    if (typeof onUpload === 'function') onUpload(payload);
    setSubmitted(true);
  }

  function reset() {
    setFile(null);
    setPreview(null);
    setCaption('');
    setDateTaken('');
    setAlbumId('');
    setSelectedPeople([]);
    setErrors({});
    setSubmitted(false);
  }

  const inputCls =
    'w-full rounded-[0.25rem] border border-[#c2985b]/40 bg-white/70 px-4 py-2.5 text-sm text-[#46321d] placeholder-[#46321d]/40 outline-none transition-colors duration-150 focus:border-[#c2985b] focus:ring-2 focus:ring-[#c2985b]/20';
  const labelCls =
    "mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-[#46321d]/70 font-['DM Sans']";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
      className="w-full rounded-[20px] bg-[#faf6ee] p-6 shadow-[0_4px_12px_rgba(0,0,0,0.15)] sm:p-8"
    >
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="flex flex-col items-center py-10 text-center"
          >
            <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#c2985b]/15 text-[#c2985b]">
              <Check size={26} strokeWidth={2.5} />
            </span>
            <h3 className="font-['Cormorant Garamond'] text-3xl font-bold tracking-[-0.01em] text-[#46321d] text-balance">
              Photograph added to the archive
            </h3>
            <p className="mt-2 max-w-md font-['DM Sans'] text-sm leading-relaxed text-[#46321d]/70 text-pretty">
              “{caption}” has been associated with{' '}
              {albums.find((a) => String(a?.id) === String(albumId))?.title ??
                albums.find((a) => String(a?.id) === String(albumId))?.name ??
                'the selected album'}
              {selectedPeople.length > 0
                ? ` and ${selectedPeople.length} family member${selectedPeople.length > 1 ? 's' : ''}`
                : ''}
              .
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-6 rounded-full bg-[#46321d] px-8 py-3 font-['DM Sans'] text-sm font-semibold text-[#faf6ee] transition-colors duration-150 hover:brightness-110 active:scale-95"
            >
              Upload another photograph
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            onSubmit={handleSubmit}
            noValidate
          >
            <h3 className="font-['Cormorant Garamond'] text-3xl font-bold tracking-[-0.01em] text-[#46321d] text-balance">
              Add a family photograph
            </h3>
            <p className="mt-1 font-['DM Sans'] text-sm leading-relaxed text-[#46321d]/70">
              Preserve a memory — upload an image and place it in an album with the people it
              belongs to.
            </p>

            {/* Drop zone */}
            <div className="mt-6">
              <span className={labelCls}>Photograph</span>
              <div
                role="button"
                tabIndex={0}
                onClick={() => inputRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click();
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragging(false);
                  pickFile(e.dataTransfer?.files?.[0]);
                }}
                className={`relative flex min-h-[10rem] cursor-pointer items-center justify-center overflow-hidden rounded-[1rem] border-2 border-dashed transition-colors duration-150 ${
                  dragging
                    ? 'border-[#c2985b] bg-[#e6d3ad]/30'
                    : errors.file
                      ? 'border-[#a33b2e]/60 bg-white/60'
                      : 'border-[#c2985b]/40 bg-white/60 hover:border-[#c2985b]/70 hover:bg-[#e6d3ad]/20'
                }`}
              >
                {preview ? (
                  <>
                    <img
                      src={preview}
                      alt="Selected photograph preview"
                      className="h-44 w-full object-cover"
                    />
                    <button
                      type="button"
                      aria-label="Remove selected photograph"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFile(null);
                        setPreview(null);
                      }}
                      className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#46321d]/85 text-[#faf6ee] transition-colors duration-150 hover:bg-[#46321d]"
                    >
                      <X size={15} />
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col items-center px-6 py-8 text-center">
                    <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#e6d3ad]/50 text-[#46321d]">
                      <ImageIcon size={20} />
                    </span>
                    <p className="font-['DM Sans'] text-sm font-medium text-[#46321d]">
                      Drag a photograph here, or click to browse
                    </p>
                    <p className="mt-1 font-['DM Sans'] text-xs text-[#46321d]/55">
                      JPG, PNG or WEBP — scans of old prints are welcome
                    </p>
                  </div>
                )}
              </div>
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => pickFile(e.target?.files?.[0])}
              />
              {errors.file && (
                <p className="mt-1.5 font-['DM Sans'] text-xs font-medium text-[#a33b2e]">
                  {errors.file}
                </p>
              )}
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {/* Caption */}
              <div className="sm:col-span-2">
                <label htmlFor="puf-caption" className={labelCls}>
                  Caption
                </label>
                <input
                  id="puf-caption"
                  type="text"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Grandmother’s 60th birthday, Silchar…"
                  className={inputCls}
                />
                {errors.caption && (
                  <p className="mt-1.5 font-['DM Sans'] text-xs font-medium text-[#a33b2e]">
                    {errors.caption}
                  </p>
                )}
              </div>

              {/* Date */}
              <div>
                <label htmlFor="puf-date" className={labelCls}>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={12} /> Date taken
                  </span>
                </label>
                <input
                  id="puf-date"
                  type="date"
                  value={dateTaken}
                  onChange={(e) => setDateTaken(e.target.value)}
                  className={inputCls}
                />
              </div>

              {/* Album */}
              <div>
                <label htmlFor="puf-album" className={labelCls}>
                  <span className="inline-flex items-center gap-1.5">
                    <Tag size={12} /> Album
                  </span>
                </label>
                <select
                  id="puf-album"
                  value={albumId}
                  onChange={(e) => setAlbumId(e.target.value)}
                  className={`${inputCls} appearance-none`}
                >
                  <option value="">Choose an album…</option>
                  {(albums ?? []).map((a) => (
                    <option key={a?.id ?? a?.title ?? a?.name} value={a?.id ?? ''}>
                      {a?.title ?? a?.name ?? 'Untitled album'}
                    </option>
                  ))}
                </select>
                {errors.album && (
                  <p className="mt-1.5 font-['DM Sans'] text-xs font-medium text-[#a33b2e]">
                    {errors.album}
                  </p>
                )}
              </div>
            </div>

            {/* People tagging */}
            {people.length > 0 && (
              <div className="mt-5">
                <span className={labelCls}>
                  <span className="inline-flex items-center gap-1.5">
                    <Users size={12} /> People in this photograph
                  </span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {(people ?? []).map((p) => {
                    const id = p?.id ?? p?.name;
                    const active = selectedPeople.includes(id);
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => togglePerson(id)}
                        aria-pressed={active}
                        className={`rounded-full border px-4 py-1.5 font-['DM Sans'] text-xs font-medium transition-colors duration-150 active:scale-95 ${
                          active
                            ? 'border-[#46321d] bg-[#46321d] text-[#faf6ee]'
                            : 'border-[#c2985b]/40 bg-white/60 text-[#46321d]/80 hover:border-[#c2985b] hover:bg-[#e6d3ad]/30'
                        }`}
                      >
                        {p?.name ?? 'Unknown'}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Submit */}
            <div className="mt-7 flex items-center justify-end gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#46321d] px-8 py-3 font-['DM Sans'] text-sm font-semibold text-[#faf6ee] shadow-[0_1px_3px_rgba(0,0,0,0.1)] transition-colors duration-150 hover:brightness-110 active:scale-95"
              >
                <Upload size={15} />
                Add to archive
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
