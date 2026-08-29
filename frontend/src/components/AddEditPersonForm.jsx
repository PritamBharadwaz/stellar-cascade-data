import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, User, Plus, Trash2, Check } from 'lucide-react';

const GENDERS = ['Female', 'Male', 'Other'];
const RELATION_TYPES = ['Spouse', 'Parent', 'Child', 'Sibling'];

const EMPTY_FORM = {
  fullName: '',
  nickname: '',
  gender: '',
  dateOfBirth: '',
  placeOfBirth: '',
  dateOfDeath: '',
  placeOfDeath: '',
  currentLocation: '',
  occupation: '',
  education: '',
  biography: '',
  contact: '',
  notes: '',
  photo: null,
};

const inputClass =
  'w-full rounded-lg border border-[#e6d3ad] bg-[#fdfaf3] px-4 py-2.5 text-sm text-[#46321d] placeholder-[#a08a6d] outline-none transition-colors duration-150 focus:border-[#c2985b] focus:bg-white font-[\'DM Sans\']';

const labelClass =
  'block text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-[#8a6f4d] mb-1.5 font-[\'DM Sans\']';

function Field({ label, children, className = '' }) {
  return (
    <div className={className}>
      <label className={labelClass}>{label}</label>
      {children}
    </div>
  );
}

export default function AddEditPersonForm({ person, onSubmit, peopleList = [], mode = 'add' }) {
  const isEdit = mode === 'edit' || !!person;
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [relationships, setRelationships] = useState([]);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef(null);

  const others = useMemo(
    () => (peopleList ?? []).filter((p) => p && p.id !== person?.id),
    [peopleList, person?.id]
  );

  useEffect(() => {
    const handler = () => {
      setForm({
        ...EMPTY_FORM,
        fullName: person?.fullName ?? person?.name ?? '',
        nickname: person?.nickname ?? '',
        gender: person?.gender ?? '',
        dateOfBirth: person?.dateOfBirth ?? '',
        placeOfBirth: person?.placeOfBirth ?? person?.birthPlace ?? '',
        dateOfDeath: person?.dateOfDeath ?? '',
        placeOfDeath: person?.placeOfDeath ?? '',
        currentLocation: person?.currentLocation ?? '',
        occupation: person?.occupation ?? '',
        education: person?.education ?? '',
        biography: person?.biography ?? person?.about ?? '',
        contact: person?.contact ?? '',
        notes: person?.notes ?? '',
        photo: person?.photo ?? null,
      });
      setRelationships(
        Array.isArray(person?.relationships)
          ? person.relationships.map((r) => ({ personId: r?.personId ?? '', type: r?.type ?? 'Spouse' }))
          : []
      );
      setPhotoPreview(person?.photo ?? null);
      setErrors({});
      setSubmitted(false);
      setOpen(true);
    };
    window.addEventListener('open:AddEditPersonForm', handler);
    return () => window.removeEventListener('open:AddEditPersonForm', handler);
  }, [person]);

  const set = (key) => (e) => {
    const value = e?.target ? e.target.value : e;
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const handlePhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setPhotoPreview(reader.result);
      setForm((f) => ({ ...f, photo: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const addRelationship = () =>
    setRelationships((r) => [...r, { personId: '', type: 'Spouse' }]);

  const updateRelationship = (i, key, value) =>
    setRelationships((r) => r.map((rel, idx) => (idx === i ? { ...rel, [key]: value } : rel)));

  const removeRelationship = (i) => setRelationships((r) => r.filter((_, idx) => idx !== i));

  const validate = () => {
    const er = {};
    if (!form.fullName.trim()) er.fullName = 'Full name is required';
    if (form.dateOfDeath && form.dateOfBirth && form.dateOfDeath < form.dateOfBirth)
      er.dateOfDeath = 'Date of death cannot precede birth';
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const payload = {
      ...(person ?? {}),
      ...form,
      relationships: relationships.filter((r) => r.personId),
    };
    onSubmit?.(payload);
    setSubmitted(true);
    setTimeout(() => setOpen(false), 900);
  };

  const close = () => setOpen(false);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#46321d]/45 p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={close}
          style={{ overscrollBehavior: 'contain' }}
        >
          <motion.div
            className="relative w-full max-w-3xl rounded-[20px] bg-[#f3eee5] shadow-[0_8px_24px_rgba(0,0,0,0.2)] my-auto"
            initial={{ opacity: 0, y: 32, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-[#e6d3ad] px-6 sm:px-10 pt-8 pb-6">
              <div>
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-[#c2985b] font-['DM Sans'] mb-2">
                  {isEdit ? 'Family Archive' : 'New Entry'}
                </p>
                <h2 className="font-['Cormorant Garamond'] text-3xl sm:text-4xl font-bold text-[#46321d] tracking-[-0.02em] text-balance">
                  {isEdit ? 'Edit Family Member' : 'Add a Family Member'}
                </h2>
                <p className="mt-2 text-sm text-[#8a6f4d] font-['DM Sans'] leading-relaxed max-w-md">
                  {isEdit
                    ? 'Update the details, photograph and relationships for this person.'
                    : 'Preserve someone new in the family archive — their story begins here.'}
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="rounded-full p-2 text-[#8a6f4d] transition-colors duration-150 hover:bg-[#e6d3ad]/50 hover:text-[#46321d]"
              >
                <X size={20} />
              </button>
            </div>

            {/* Success banner */}
            <AnimatePresence>
              {submitted && (
                <motion.div
                  className="mx-6 sm:mx-10 mt-6 flex items-center gap-2 rounded-lg border border-[#c2985b]/40 bg-[#c2985b]/10 px-4 py-3 text-sm font-medium text-[#46321d] font-['DM Sans']"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Check size={16} className="text-[#c2985b]" />
                  {isEdit ? 'Changes saved.' : 'Family member added to the archive.'}
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="px-6 sm:px-10 py-8 space-y-10">
              {/* Photograph */}
              <section>
                <h3 className="font-['Cormorant Garamond'] text-xl font-bold text-[#46321d] mb-4">
                  Photograph
                </h3>
                <div className="flex items-center gap-5">
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-dashed border-[#c2985b]/60 bg-[#fdfaf3] transition-colors duration-150 hover:border-[#c2985b] hover:bg-[#e6d3ad]/30"
                    aria-label="Upload photograph"
                  >
                    {photoPreview ? (
                      <img src={photoPreview} alt="Portrait preview" className="h-full w-full object-cover" />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center text-[#c2985b]">
                        <User size={28} />
                      </span>
                    )}
                  </button>
                  <div>
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      className="inline-flex items-center gap-2 rounded-full border border-[#c2985b] px-5 py-2 text-sm font-semibold text-[#46321d] transition-colors duration-150 hover:bg-[#c2985b]/10 active:scale-95 font-['DM Sans']"
                    >
                      <Upload size={15} />
                      {photoPreview ? 'Change photograph' : 'Upload photograph'}
                    </button>
                    <p className="mt-2 text-xs text-[#8a6f4d] font-['DM Sans']">
                      A portrait works best — it appears in the family tree and profile.
                    </p>
                  </div>
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
                </div>
              </section>

              {/* Identity */}
              <section>
                <h3 className="font-['Cormorant Garamond'] text-xl font-bold text-[#46321d] mb-4">
                  Identity
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">
                  <Field label="Full name *">
                    <input
                      className={inputClass}
                      value={form.fullName}
                      onChange={set('fullName')}
                      placeholder="e.g. Kamala Devi Sharma"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-[#a33b2e] font-['DM Sans']">{errors.fullName}</p>
                    )}
                  </Field>
                  <Field label="Nickname">
                    <input className={inputClass} value={form.nickname} onChange={set('nickname')} placeholder="What the family calls them" />
                  </Field>
                  <Field label="Gender">
                    <select className={inputClass} value={form.gender} onChange={set('gender')}>
                      <option value="">Select…</option>
                      {GENDERS.map((g) => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Occupation">
                    <input className={inputClass} value={form.occupation} onChange={set('occupation')} placeholder="e.g. Schoolteacher" />
                  </Field>
                  <Field label="Education" className="sm:col-span-2">
                    <input className={inputClass} value={form.education} onChange={set('education')} placeholder="e.g. B.A. Literature, Gauhati University" />
                  </Field>
                </div>
              </section>

              {/* Life dates & places */}
              <section>
                <h3 className="font-['Cormorant Garamond'] text-xl font-bold text-[#46321d] mb-4">
                  Life &amp; Places
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">
                  <Field label="Date of birth">
                    <input type="date" className={inputClass} value={form.dateOfBirth} onChange={set('dateOfBirth')} />
                  </Field>
                  <Field label="Place of birth">
                    <input className={inputClass} value={form.placeOfBirth} onChange={set('placeOfBirth')} placeholder="e.g. Silchar, Assam" />
                  </Field>
                  <Field label="Date of death (optional)">
                    <input type="date" className={inputClass} value={form.dateOfDeath} onChange={set('dateOfDeath')} />
                    {errors.dateOfDeath && (
                      <p className="mt-1 text-xs text-[#a33b2e] font-['DM Sans']">{errors.dateOfDeath}</p>
                    )}
                  </Field>
                  <Field label="Place of death (optional)">
                    <input className={inputClass} value={form.placeOfDeath} onChange={set('placeOfDeath')} placeholder="Leave blank if living" />
                  </Field>
                  <Field label="Current location" className="sm:col-span-2">
                    <input className={inputClass} value={form.currentLocation} onChange={set('currentLocation')} placeholder="e.g. Guwahati, Assam" />
                  </Field>
                </div>
              </section>

              {/* Relationships */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-['Cormorant Garamond'] text-xl font-bold text-[#46321d]">
                    Relationships
                  </h3>
                  <button
                    type="button"
                    onClick={addRelationship}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#c2985b] px-4 py-1.5 text-xs font-semibold text-[#46321d] transition-colors duration-150 hover:bg-[#c2985b]/10 active:scale-95 font-['DM Sans']"
                  >
                    <Plus size={14} />
                    Add relationship
                  </button>
                </div>
                {relationships.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-[#e6d3ad] bg-[#fdfaf3] px-4 py-5 text-sm text-[#8a6f4d] font-['DM Sans'] leading-relaxed">
                    No relationships defined yet. Link this person to parents, a spouse, children or siblings so they appear in the right place on the family tree.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {relationships.map((rel, i) => (
                      <motion.div
                        key={i}
                        className="flex flex-col sm:flex-row gap-3 sm:items-center rounded-lg border border-[#e6d3ad] bg-[#fdfaf3] p-3"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                      >
                        <select
                          className={`${inputClass} sm:w-40`}
                          value={rel.type}
                          onChange={(e) => updateRelationship(i, 'type', e.target.value)}
                          aria-label="Relationship type"
                        >
                          {RELATION_TYPES.map((t) => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                        <select
                          className={`${inputClass} flex-1`}
                          value={rel.personId}
                          onChange={(e) => updateRelationship(i, 'personId', e.target.value)}
                          aria-label="Related person"
                        >
                          <option value="">Choose a family member…</option>
                          {others.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.fullName ?? p.name ?? 'Unnamed'}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => removeRelationship(i)}
                          aria-label="Remove relationship"
                          className="self-end sm:self-auto rounded-full p-2 text-[#8a6f4d] transition-colors duration-150 hover:bg-[#a33b2e]/10 hover:text-[#a33b2e]"
                        >
                          <Trash2 size={16} />
                        </button>
                      </motion.div>
                    ))}
                  </div>
                )}
              </section>

              {/* Story & notes */}
              <section>
                <h3 className="font-['Cormorant Garamond'] text-xl font-bold text-[#46321d] mb-4">
                  Story &amp; Notes
                </h3>
                <div className="space-y-4">
                  <Field label="Biography">
                    <textarea
                      rows={4}
                      className={`${inputClass} resize-y leading-relaxed`}
                      value={form.biography}
                      onChange={set('biography')}
                      placeholder="A few paragraphs about their life, character, and what the family remembers…"
                    />
                  </Field>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">
                    <Field label="Contact (optional, family-only)">
                      <input className={inputClass} value={form.contact} onChange={set('contact')} placeholder="Phone or email" />
                    </Field>
                    <Field label="Notes">
                      <input className={inputClass} value={form.notes} onChange={set('notes')} placeholder="Anything else worth recording" />
                    </Field>
                  </div>
                </div>
              </section>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 border-t border-[#e6d3ad] pt-6 pb-2">
                <button
                  type="button"
                  onClick={close}
                  className="rounded-full px-6 py-3 text-sm font-semibold text-[#8a6f4d] transition-colors duration-150 hover:bg-[#e6d3ad]/40 hover:text-[#46321d] font-['DM Sans']"
                >
                  Cancel
                </button>
                <motion.button
                  type="submit"
                  className="rounded-full bg-[#46321d] px-8 py-3 text-sm font-semibold text-[#f3eee5] shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-colors duration-150 hover:bg-[#5a4228] font-['DM Sans']"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                >
                  {isEdit ? 'Save changes' : 'Add to the family'}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
