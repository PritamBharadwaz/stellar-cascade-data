import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays, MapPin, Users, X, Check } from 'lucide-react';

const EVENT_TYPES = [
  'Birth',
  'Marriage',
  'Death',
  'Graduation',
  'Achievement',
  'Relocation',
  'Milestone',
  'Family Gathering',
  'Other',
];

const EMPTY_FORM = {
  title: '',
  type: 'Milestone',
  date: '',
  location: '',
  description: '',
  personIds: [],
};

export default function LifeEventForm({ event = null, onSubmit, personList = [] }) {
  const isEditing = Boolean(event?.id);
  const people = useMemo(() => (Array.isArray(personList) ? personList : []), [personList]);

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (event) {
      setForm({
        title: event.title ?? '',
        type: event.type ?? 'Milestone',
        date: event.date ?? '',
        location: event.location ?? '',
        description: event.description ?? '',
        personIds: Array.isArray(event.personIds)
          ? event.personIds
          : event.personId
            ? [event.personId]
            : [],
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
    setSubmitted(false);
  }, [event]);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    setSubmitted(false);
  };

  const togglePerson = (id) => {
    setForm((prev) => {
      const has = prev.personIds.includes(id);
      return {
        ...prev,
        personIds: has ? prev.personIds.filter((p) => p !== id) : [...prev.personIds, id],
      };
    });
    setSubmitted(false);
  };

  const validate = () => {
    const next = {};
    if (!form.title.trim()) next.title = 'A title is required.';
    if (!form.date) next.date = 'A date is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const payload = {
      ...(event?.id ? { id: event.id } : {}),
      title: form.title.trim(),
      type: form.type,
      date: form.date,
      location: form.location.trim(),
      description: form.description.trim(),
      personIds: form.personIds,
    };
    if (typeof onSubmit === 'function') onSubmit(payload);
    setSubmitted(true);
    if (!isEditing) setForm(EMPTY_FORM);
  };

  const inputBase =
    "w-full rounded-lg border border-[#e6d3ad] bg-[#fdfaf3] px-4 py-2.5 font-['DM_Sans'] text-sm text-[#46321d] placeholder:text-[#a68b6b] outline-none transition-colors duration-150 focus:border-[#c2985b] focus:ring-2 focus:ring-[#c2985b]/25";
  const labelBase =
    "mb-1.5 block font-['DM_Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#8a6f4d]";

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
      className="w-full rounded-[20px] bg-[#fbf7ee] p-6 shadow-[0_4px_12px_rgba(0,0,0,0.15)] sm:p-8"
    >
      <header className="mb-6 border-b border-[#e6d3ad] pb-4">
        <p className="font-['DM_Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#c2985b]">
          {isEditing ? 'Edit Life Event' : 'Record a Life Event'}
        </p>
        <h2 className="mt-1 font-['Cormorant_Garamond'] text-3xl font-bold leading-tight tracking-[-0.01em] text-[#46321d] text-balance">
          {isEditing ? `Update “${event?.title ?? 'event'}”` : 'Add a moment to the family timeline'}
        </h2>
        <p className="mt-2 max-w-prose font-['DM_Sans'] text-sm leading-relaxed text-[#8a6f4d] text-pretty">
          Births, marriages, graduations and the quiet milestones in between — each one becomes part
          of the family’s shared history.
        </p>
      </header>

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Title */}
          <div className="sm:col-span-2">
            <label htmlFor="le-title" className={labelBase}>
              Event title
            </label>
            <input
              id="le-title"
              type="text"
              value={form.title}
              onChange={(e) => setField('title', e.target.value)}
              placeholder="e.g. Asha & Rohan’s wedding…"
              className={inputBase}
            />
            {errors.title && (
              <p className="mt-1.5 font-['DM_Sans'] text-xs text-[#a4442e]">{errors.title}</p>
            )}
          </div>

          {/* Type */}
          <div>
            <label htmlFor="le-type" className={labelBase}>
              Event type
            </label>
            <select
              id="le-type"
              value={form.type}
              onChange={(e) => setField('type', e.target.value)}
              className={inputBase}
            >
              {EVENT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div>
            <label htmlFor="le-date" className={labelBase}>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                Date
              </span>
            </label>
            <input
              id="le-date"
              type="date"
              value={form.date}
              onChange={(e) => setField('date', e.target.value)}
              className={inputBase}
            />
            {errors.date && (
              <p className="mt-1.5 font-['DM_Sans'] text-xs text-[#a4442e]">{errors.date}</p>
            )}
          </div>

          {/* Location */}
          <div className="sm:col-span-2">
            <label htmlFor="le-location" className={labelBase}>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Location <span className="normal-case tracking-normal text-[#a68b6b]">(optional)</span>
              </span>
            </label>
            <input
              id="le-location"
              type="text"
              value={form.location}
              onChange={(e) => setField('location', e.target.value)}
              placeholder="e.g. Silchar, Assam…"
              className={inputBase}
            />
          </div>

          {/* Description */}
          <div className="sm:col-span-2">
            <label htmlFor="le-description" className={labelBase}>
              Notes <span className="normal-case tracking-normal text-[#a68b6b]">(optional)</span>
            </label>
            <textarea
              id="le-description"
              rows={3}
              value={form.description}
              onChange={(e) => setField('description', e.target.value)}
              placeholder="A sentence or two about why this moment matters…"
              className={`${inputBase} resize-y`}
            />
          </div>

          {/* People */}
          <div className="sm:col-span-2">
            <span className={labelBase}>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                Family members involved
              </span>
            </span>
            {people.length === 0 ? (
              <p className="rounded-lg border border-dashed border-[#e6d3ad] bg-[#fdfaf3] px-4 py-3 font-['DM_Sans'] text-sm text-[#8a6f4d]">
                No family members available to tag yet.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {people.map((p) => {
                  const id = p?.id ?? p?._id ?? p?.name;
                  const name = p?.name ?? p?.fullName ?? 'Unnamed';
                  const active = form.personIds.includes(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => togglePerson(id)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-['DM_Sans'] text-sm transition-colors duration-150 ${
                        active
                          ? 'border-[#46321d] bg-[#46321d] text-[#fbf7ee]'
                          : 'border-[#e6d3ad] bg-[#fdfaf3] text-[#46321d] hover:border-[#c2985b] hover:bg-[#c2985b]/10'
                      }`}
                    >
                      {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                      {name}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[#e6d3ad] pt-5">
          <motion.button
            type="submit"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="rounded-lg bg-[#46321d] px-8 py-3 font-['DM_Sans'] text-sm font-semibold text-[#fbf7ee] shadow-[0_1px_3px_rgba(0,0,0,0.1)] transition-colors duration-150 hover:bg-[#5a4228]"
          >
            {isEditing ? 'Save changes' : 'Add to timeline'}
          </motion.button>
          <AnimatePresence>
            {submitted && (
              <motion.p
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: [0.33, 1, 0.68, 1] }}
                className="inline-flex items-center gap-1.5 font-['DM_Sans'] text-sm font-medium text-[#5f7a3d]"
                role="status"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                {isEditing ? 'Event updated.' : 'Event added to the timeline.'}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </form>
    </motion.section>
  );
}
