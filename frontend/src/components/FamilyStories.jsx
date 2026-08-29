import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, BookOpen, Calendar, User, X, ChevronDown } from 'lucide-react';

const EASE_OUT = [0.23, 1, 0.32, 1];

const emptyForm = { title: '', author: '', date: '', content: '' };

export default function FamilyStories({ stories, onAdd, onEdit, onDelete }) {
  const list = Array.isArray(stories) ? stories : [];
  const [expandedId, setExpandedId] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null); // story being edited or null
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  const sorted = useMemo(() => {
    return [...list].sort((a, b) => {
      const da = a?.date ? new Date(a.date).getTime() : 0;
      const db = b?.date ? new Date(b.date).getTime() : 0;
      return db - da;
    });
  }, [list]);

  const openAdd = () => {
    setEditing(null);
    setForm(emptyForm);
    setError('');
    setFormOpen(true);
  };

  const openEdit = (story) => {
    setEditing(story);
    setForm({
      title: story?.title ?? '',
      author: story?.author ?? '',
      date: story?.date ?? '',
      content: story?.content ?? '',
    });
    setError('');
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditing(null);
    setForm(emptyForm);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      setError('A title and the story itself are both required.');
      return;
    }
    const payload = {
      ...form,
      title: form.title.trim(),
      author: form.author.trim(),
      content: form.content.trim(),
      id: editing?.id,
    };
    if (editing) {
      onEdit?.(payload);
    } else {
      onAdd?.(payload);
    }
    closeForm();
  };

  const handleDelete = (story) => {
    onDelete?.(story);
    if (expandedId === story?.id) setExpandedId(null);
  };

  const formatDate = (d) => {
    if (!d) return 'Undated';
    const dt = new Date(d);
    if (Number.isNaN(dt.getTime())) return d;
    return dt.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const excerpt = (text, n = 220) => {
    const t = (text ?? '').trim();
    if (t.length <= n) return t;
    return t.slice(0, n).replace(/\s+\S*$/, '') + '…';
  };

  return (
    <section className="w-full bg-[#f3eee5] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Section header — asymmetric editorial composition */}
        <div className="grid grid-cols-12 gap-y-6 md:gap-x-8">
          <motion.div
            className="col-span-12 md:col-span-7"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
          >
            <p className="font-['DM Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#c2985b]">
              The Family Archive
            </p>
            <h2 className="mt-3 font-['Cormorant Garamond'] text-4xl font-bold leading-[1.08] tracking-[-0.02em] text-[#46321d] text-balance md:text-5xl">
              Stories Worth Keeping
            </h2>
          </motion.div>
          <motion.div
            className="col-span-12 md:col-span-4 md:col-start-9 md:pt-10"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: EASE_OUT, delay: 0.08 }}
          >
            <p className="max-w-md font-['DM Sans'] text-base leading-relaxed text-[#6b563e] text-pretty">
              Memories, anecdotes, and pieces of family history that live nowhere else — written down so they are not lost.
            </p>
            <button
              type="button"
              onClick={openAdd}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#46321d] px-8 py-3 font-['DM Sans'] text-sm font-semibold text-[#f3eee5] shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-colors duration-150 hover:bg-[#5a4228] active:scale-95"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add a Story
            </button>
          </motion.div>
        </div>

        <div className="mt-10 border-t border-[#d9c9a8]" />

        {/* Stories list */}
        {sorted.length === 0 ? (
          <motion.div
            className="mt-12 rounded-[20px] bg-[#faf6ec] p-10 text-center shadow-[0_1px_3px_rgba(0,0,0,0.1)]"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
          >
            <BookOpen className="mx-auto h-10 w-10 text-[#c2985b]" aria-hidden="true" />
            <h3 className="mt-4 font-['Cormorant Garamond'] text-2xl font-bold text-[#46321d]">
              No stories yet
            </h3>
            <p className="mx-auto mt-2 max-w-md font-['DM Sans'] text-sm leading-relaxed text-[#6b563e]">
              Every family has stories that deserve to be remembered. Add the first one — a memory, an anecdote, a piece of history.
            </p>
          </motion.div>
        ) : (
          <div className="mt-12 grid grid-cols-12 gap-6">
            {sorted.map((story, i) => {
              const isExpanded = expandedId === story?.id;
              const dominant = i % 3 === 0; // asymmetric 2:1 rhythm — every third story spans wider
              return (
                <motion.article
                  key={story?.id ?? i}
                  className={`col-span-12 ${dominant ? 'md:col-span-7' : 'md:col-span-5'} flex flex-col rounded-[20px] bg-[#faf6ec] p-7 shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)] md:p-8`}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, ease: EASE_OUT, delay: Math.min(i, 5) * 0.06 }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-center gap-x-4 gap-y-1 font-['DM Sans'] text-xs font-medium uppercase tracking-[0.08em] text-[#c2985b]">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {formatDate(story?.date)}
                        </span>
                        {story?.author ? (
                          <span className="inline-flex items-center gap-1.5 text-[#6b563e]">
                            <User className="h-3.5 w-3.5" aria-hidden="true" />
                            {story.author}
                          </span>
                        ) : null}
                      </p>
                      <h3 className="mt-3 font-['Cormorant Garamond'] text-2xl font-bold leading-snug tracking-[-0.01em] text-[#46321d] text-balance">
                        {story?.title ?? 'Untitled story'}
                      </h3>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(story)}
                        aria-label={`Edit “${story?.title ?? 'story'}”`}
                        className="rounded-full p-2 text-[#6b563e] transition-colors duration-150 hover:bg-[#e6d3ad]/40 hover:text-[#46321d]"
                      >
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(story)}
                        aria-label={`Delete “${story?.title ?? 'story'}”`}
                        className="rounded-full p-2 text-[#6b563e] transition-colors duration-150 hover:bg-[#e6d3ad]/40 hover:text-[#8a3b2a]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 border-l-2 border-[#c2985b]/60 pl-4">
                    <p className="whitespace-pre-line font-['DM Sans'] text-[15px] leading-relaxed text-[#5c4a35] text-pretty">
                      {isExpanded ? story?.content ?? '' : excerpt(story?.content)}
                    </p>
                  </div>

                  {(story?.content ?? '').length > 220 && (
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : story?.id)}
                      className="mt-4 inline-flex items-center gap-1.5 self-start font-['DM Sans'] text-sm font-semibold text-[#46321d] transition-colors duration-150 hover:text-[#c2985b]"
                    >
                      {isExpanded ? 'Show less' : 'Read the full story'}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  )}
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Add / Edit modal — pure frontend behavior, no network calls */}
      <AnimatePresence>
        {formOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#46321d]/50 p-4"
            style={{ overscrollBehavior: 'contain' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            transition={{ duration: 0.2 }}
            onClick={closeForm}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={editing ? 'Edit story' : 'Add a story'}
              className="w-full max-w-xl rounded-[20px] bg-[#faf6ec] p-8 shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98, transition: { duration: 0.15, ease: [0.32, 0, 0.67, 0] } }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-['Cormorant Garamond'] text-3xl font-bold tracking-[-0.02em] text-[#46321d]">
                  {editing ? 'Edit Story' : 'Add a Story'}
                </h3>
                <button
                  type="button"
                  onClick={closeForm}
                  aria-label="Close"
                  className="rounded-full p-2 text-[#6b563e] transition-colors duration-150 hover:bg-[#e6d3ad]/40 hover:text-[#46321d]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div>
                  <label htmlFor="story-title" className="block font-['DM Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#6b563e]">
                    Title
                  </label>
                  <input
                    id="story-title"
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                    placeholder="The winter the river froze…"
                    className="mt-2 w-full rounded-lg border border-[#d9c9a8] bg-[#f3eee5] px-4 py-2.5 font-['DM Sans'] text-sm text-[#46321d] outline-none transition-colors duration-150 placeholder:text-[#a08a6d] focus:border-[#c2985b]"
                  />
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="story-author" className="block font-['DM Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#6b563e]">
                      Author
                    </label>
                    <input
                      id="story-author"
                      type="text"
                      value={form.author}
                      onChange={(e) => setForm((f) => ({ ...f, author: e.target.value }))}
                      placeholder="Who is telling this story…"
                      className="mt-2 w-full rounded-lg border border-[#d9c9a8] bg-[#f3eee5] px-4 py-2.5 font-['DM Sans'] text-sm text-[#46321d] outline-none transition-colors duration-150 placeholder:text-[#a08a6d] focus:border-[#c2985b]"
                    />
                  </div>
                  <div>
                    <label htmlFor="story-date" className="block font-['DM Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#6b563e]">
                      Date
                    </label>
                    <input
                      id="story-date"
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                      className="mt-2 w-full rounded-lg border border-[#d9c9a8] bg-[#f3eee5] px-4 py-2.5 font-['DM Sans'] text-sm text-[#46321d] outline-none transition-colors duration-150 focus:border-[#c2985b]"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="story-content" className="block font-['DM Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#6b563e]">
                    The Story
                  </label>
                  <textarea
                    id="story-content"
                    rows={6}
                    value={form.content}
                    onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
                    placeholder="Write it the way you would tell it at the kitchen table…"
                    className="mt-2 w-full resize-y rounded-lg border border-[#d9c9a8] bg-[#f3eee5] px-4 py-2.5 font-['DM Sans'] text-sm leading-relaxed text-[#46321d] outline-none transition-colors duration-150 placeholder:text-[#a08a6d] focus:border-[#c2985b]"
                  />
                </div>

                {error && (
                  <p className="font-['DM Sans'] text-sm font-medium text-[#8a3b2a]">{error}</p>
                )}

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={closeForm}
                    className="rounded-lg border border-[#d9c9a8] bg-transparent px-6 py-2.5 font-['DM Sans'] text-sm font-semibold text-[#46321d] transition-colors duration-150 hover:bg-[#e6d3ad]/30"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-[#46321d] px-8 py-2.5 font-['DM Sans'] text-sm font-semibold text-[#f3eee5] shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-colors duration-150 hover:bg-[#5a4228] active:scale-95"
                  >
                    {editing ? 'Save Changes' : 'Add Story'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
