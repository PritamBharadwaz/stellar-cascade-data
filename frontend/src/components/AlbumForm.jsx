import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FolderOpen, AlignLeft, Calendar, Tag, Check } from 'lucide-react';

const ACCENT = '#c2985b';
const PRIMARY = '#46321d';
const SECONDARY = '#e6d3ad';
const IVORY = '#f3eee5';

const emptyForm = {
  title: '',
  description: '',
  coverDate: '',
  category: '',
};

const CATEGORY_SUGGESTIONS = [
  'Old Family Photos',
  'Weddings',
  'Childhood',
  'Family Gatherings',
  'Festivals',
  'Vacations',
  'Family History',
];

export default function AlbumForm({ album = null, onSubmit }) {
  const isEdit = Boolean(album && (album.id || album.title));
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);
  const timerRef = useRef(null);

  // Modal trigger contract: open via `open:AlbumForm` window event.
  useEffect(() => {
    const handler = (e) => {
      const detail = e?.detail;
      if (detail && detail.album) {
        hydrate(detail.album);
      }
      setOpen(true);
    };
    window.addEventListener('open:AlbumForm', handler);
    return () => window.removeEventListener('open:AlbumForm', handler);
  }, []);

  const hydrate = (a) => {
    setForm({
      title: a?.title ?? '',
      description: a?.description ?? '',
      coverDate: a?.coverDate ?? a?.date ?? '',
      category: a?.category ?? '',
    });
    setErrors({});
    setSaved(false);
  };

  // When the album prop changes (parent-driven edit), hydrate the fields;
  // when it clears, reset to a blank form.
  useEffect(() => {
    if (album) hydrate(album);
    else {
      setForm(emptyForm);
      setErrors({});
      setSaved(false);
    }
  }, [album]);

  // Clean up any pending auto-close timer on unmount.
  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const heading = useMemo(
    () => (isEdit ? 'Edit Album' : 'New Album'),
    [isEdit]
  );

  const setField = (key) => (e) => {
    const value = e?.target ? e.target.value : e;
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.title.trim()) next.title = 'Every album needs a title.';
    else if (form.title.trim().length < 2) next.title = 'The title is a little short.';
    if (form.description && form.description.length > 400)
      next.description = 'Keep the description under 400 characters.';
    if (form.coverDate && Number.isNaN(Date.parse(form.coverDate)))
      next.coverDate = 'That date doesn’t look right.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const close = () => {
    setOpen(false);
    setSaved(false);
    setErrors({});
    if (!isEdit) setForm(emptyForm);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const payload = {
      ...(album?.id ? { id: album.id } : {}),
      title: form.title.trim(),
      description: form.description.trim(),
      coverDate: form.coverDate || null,
      category: form.category || null,
    };
    // Pure frontend behaviour — no backend is deployed yet. Hand the
    // validated album up to the parent and show a local confirmation.
    if (typeof onSubmit === 'function') onSubmit(payload);
    setSaved(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => close(), 900);
  };

  const inputBase =
    'w-full rounded-[0.75rem] border bg-white/70 px-4 py-3 text-[15px] font-[\'DM Sans\'] text-[#46321d] placeholder-[#46321d]/40 outline-none transition-colors duration-150 focus:border-[#c2985b]';
  const inputBorder = (hasError) =>
    hasError ? 'border-[#a4512f]' : 'border-[#e6d3ad]';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="album-form-overlay"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          role="dialog"
          aria-modal="true"
          aria-label={heading}
        >
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close"
            onClick={close}
            className="absolute inset-0 cursor-default bg-[#46321d]/45"
            style={{ overscrollBehavior: 'contain' }}
          />

          <motion.div
            key="album-form-panel"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="relative w-full max-w-lg overflow-hidden rounded-[20px] border border-[#e6d3ad] shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
            style={{
              backgroundColor: IVORY,
              backgroundImage:
                'repeating-linear-gradient(0deg, rgba(70,50,29,0.025) 0px, rgba(70,50,29,0.025) 1px, transparent 1px, transparent 5px)',
              overscrollBehavior: 'contain',
            }}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#e6d3ad] px-6 pb-5 pt-6 sm:px-8">
              <div>
                <p className="font-['DM Sans'] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#c2985b]">
                  {isEdit ? 'Family archive' : 'Add to the archive'}
                </p>
                <h2 className="mt-1 font-['Cormorant Garamond'] text-3xl font-bold leading-tight tracking-[-0.01em] text-[#46321d] text-balance">
                  {heading}
                </h2>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close album form"
                className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e6d3ad] text-[#46321d]/70 transition-colors duration-150 hover:bg-[#e6d3ad]/40 hover:text-[#46321d]"
                style={{ touchAction: 'manipulation' }}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            {saved ? (
              <div className="flex flex-col items-center px-8 py-12 text-center">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#c2985b]/15 text-[#c2985b]">
                  <Check className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mt-4 font-['Cormorant Garamond'] text-2xl font-bold text-[#46321d]">
                  {isEdit ? 'Album updated' : 'Album created'}
                </p>
                <p className="mt-1 max-w-xs font-['DM Sans'] text-sm leading-relaxed text-[#46321d]/70 text-pretty">
                  “{form.title.trim() || 'Untitled'}” has been saved to the family
                  archive.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="px-6 py-6 sm:px-8">
                <div className="space-y-5">
                  {/* Title */}
                  <div>
                    <label
                      htmlFor="album-title"
                      className="mb-1.5 flex items-center gap-2 font-['DM Sans'] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#46321d]/70"
                    >
                      <FolderOpen className="h-3.5 w-3.5 text-[#c2985b]" aria-hidden="true" />
                      Album title
                    </label>
                    <input
                      id="album-title"
                      type="text"
                      value={form.title}
                      onChange={setField('title')}
                      placeholder="e.g. Summer at the heritage house…"
                      className={`${inputBase} ${inputBorder(errors.title)}`}
                      autoFocus
                    />
                    {errors.title && (
                      <p className="mt-1.5 font-['DM Sans'] text-xs text-[#a4512f]">
                        {errors.title}
                      </p>
                    )}
                  </div>

                  {/* Description */}
                  <div>
                    <label
                      htmlFor="album-description"
                      className="mb-1.5 flex items-center gap-2 font-['DM Sans'] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#46321d]/70"
                    >
                      <AlignLeft className="h-3.5 w-3.5 text-[#c2985b]" aria-hidden="true" />
                      Description <span className="normal-case tracking-normal text-[#46321d]/40">(optional)</span>
                    </label>
                    <textarea
                      id="album-description"
                      rows={3}
                      value={form.description}
                      onChange={setField('description')}
                      placeholder="A few words about the memories gathered in this album…"
                      className={`${inputBase} ${inputBorder(errors.description)} resize-none leading-relaxed`}
                    />
                    {errors.description && (
                      <p className="mt-1.5 font-['DM Sans'] text-xs text-[#a4512f]">
                        {errors.description}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Date */}
                    <div>
                      <label
                        htmlFor="album-date"
                        className="mb-1.5 flex items-center gap-2 font-['DM Sans'] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#46321d]/70"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#c2985b]" aria-hidden="true" />
                        Date <span className="normal-case tracking-normal text-[#46321d]/40">(optional)</span>
                      </label>
                      <input
                        id="album-date"
                        type="date"
                        value={form.coverDate}
                        onChange={setField('coverDate')}
                        className={`${inputBase} ${inputBorder(errors.coverDate)}`}
                      />
                      {errors.coverDate && (
                        <p className="mt-1.5 font-['DM Sans'] text-xs text-[#a4512f]">
                          {errors.coverDate}
                        </p>
                      )}
                    </div>

                    {/* Category */}
                    <div>
                      <label
                        htmlFor="album-category"
                        className="mb-1.5 flex items-center gap-2 font-['DM Sans'] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#46321d]/70"
                      >
                        <Tag className="h-3.5 w-3.5 text-[#c2985b]" aria-hidden="true" />
                        Category <span className="normal-case tracking-normal text-[#46321d]/40">(optional)</span>
                      </label>
                      <input
                        id="album-category"
                        type="text"
                        list="album-category-suggestions"
                        value={form.category}
                        onChange={setField('category')}
                        placeholder="Weddings, Childhood…"
                        className={`${inputBase} ${inputBorder(false)}`}
                      />
                      <datalist id="album-category-suggestions">
                        {CATEGORY_SUGGESTIONS.map((c) => (
                          <option key={c} value={c} />
                        ))}
                      </datalist>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 flex items-center justify-end gap-3 border-t border-[#e6d3ad] pt-5">
                  <button
                    type="button"
                    onClick={close}
                    className="rounded-[0.75rem] border border-[#e6d3ad] bg-transparent px-6 py-2.5 font-['DM Sans'] text-sm font-semibold text-[#46321d] transition-colors duration-150 hover:bg-[#e6d3ad]/30"
                    style={{ touchAction: 'manipulation' }}
                  >
                    Cancel
                  </button>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="rounded-[0.75rem] px-8 py-2.5 font-['DM Sans'] text-sm font-semibold text-[#f3eee5] shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-[filter] duration-150 hover:brightness-105"
                    style={{ backgroundColor: PRIMARY, touchAction: 'manipulation' }}
                  >
                    {isEdit ? 'Save changes' : 'Create album'}
                  </motion.button>
                </div>
              </form>
            )}

            {/* Accent foot rule */}
            <div
              className="h-1 w-full"
              style={{ background: `linear-gradient(90deg, ${ACCENT}, ${SECONDARY})` }}
              aria-hidden="true"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
