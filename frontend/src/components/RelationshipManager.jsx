import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X, Users, Heart, GitBranch, UserCheck } from 'lucide-react';

const RELATIONSHIP_TYPES = [
  { value: 'spouse', label: 'Spouse', icon: Heart },
  { value: 'parent', label: 'Parent → Child', icon: GitBranch },
  { value: 'child', label: 'Child → Parent', icon: GitBranch },
  { value: 'sibling', label: 'Sibling', icon: Users },
];

const TYPE_BADGE = {
  spouse: { label: 'Spouse', classes: 'bg-[#c2985b]/15 text-[#8a6a35] border-[#c2985b]/30' },
  parent: { label: 'Parent → Child', classes: 'bg-[#46321d]/8 text-[#46321d] border-[#46321d]/20' },
  child: { label: 'Child → Parent', classes: 'bg-[#46321d]/8 text-[#46321d] border-[#46321d]/20' },
  sibling: { label: 'Sibling', classes: 'bg-[#e6d3ad]/40 text-[#6b5230] border-[#e6d3ad]' },
};

function personName(people, id) {
  const p = (people ?? []).find((x) => String(x?.id) === String(id));
  if (!p) return 'Unknown';
  return p.fullName || p.name || `${p.firstName ?? ''} ${p.lastName ?? ''}`.trim() || 'Unnamed';
}

function relKey(rel, idx) {
  return rel?.id ?? `${rel?.personAId ?? rel?.personA}-${rel?.personBId ?? rel?.personB}-${rel?.type}-${idx}`;
}

export default function RelationshipManager({ relationships, people, onAdd, onEdit, onDelete }) {
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null); // relationship being edited
  const [personAId, setPersonAId] = useState('');
  const [personBId, setPersonBId] = useState('');
  const [type, setType] = useState('spouse');
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [confirmDelete, setConfirmDelete] = useState(null); // relationship pending delete

  const list = useMemo(() => {
    const all = relationships ?? [];
    if (filter === 'all') return all;
    if (filter === 'lineal') {
      return all.filter((r) => ['parent', 'child'].includes((r?.type ?? '').toLowerCase()));
    }
    return all.filter((r) => (r?.type ?? '').toLowerCase() === filter);
  }, [relationships, filter]);

  const peopleOptions = useMemo(() => (people ?? []), [people]);

  const resetForm = () => {
    setPersonAId('');
    setPersonBId('');
    setType('spouse');
    setError('');
    setEditing(null);
  };

  const openAdd = () => {
    resetForm();
    setFormOpen(true);
  };

  const openEdit = (rel) => {
    setEditing(rel);
    setPersonAId(String(rel?.personAId ?? rel?.personA ?? ''));
    setPersonBId(String(rel?.personBId ?? rel?.personB ?? ''));
    setType((rel?.type ?? 'spouse').toLowerCase());
    setError('');
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    resetForm();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!personAId || !personBId) {
      setError('Please select both family members.');
      return;
    }
    if (String(personAId) === String(personBId)) {
      setError('A relationship must connect two different people.');
      return;
    }
    const payload = {
      ...(editing?.id != null ? { id: editing.id } : {}),
      personAId,
      personBId,
      type,
    };
    if (editing) {
      onEdit?.(payload);
    } else {
      onAdd?.(payload);
    }
    closeForm();
  };

  const handleDelete = (rel) => {
    onDelete?.(rel?.id ?? rel);
    setConfirmDelete(null);
  };

  const counts = useMemo(() => {
    const all = relationships ?? [];
    return {
      all: all.length,
      spouse: all.filter((r) => (r?.type ?? '').toLowerCase() === 'spouse').length,
      lineal: all.filter((r) => ['parent', 'child'].includes((r?.type ?? '').toLowerCase())).length,
      sibling: all.filter((r) => (r?.type ?? '').toLowerCase() === 'sibling').length,
    };
  }, [relationships]);

  return (
    <section className="w-full">
      {/* Header row */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-['DM Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#c2985b]">
            Family Connections
          </p>
          <h2 className="mt-1 font-['Cormorant Garamond'] text-3xl font-bold tracking-[-0.02em] text-[#46321d] text-balance sm:text-4xl">
            Relationship Manager
          </h2>
          <p className="mt-2 max-w-xl font-['DM Sans'] text-sm leading-relaxed text-[#46321d]/70 text-pretty">
            Define how members of the family connect — spouses, parents, children and siblings. The family tree updates itself from these bonds.
          </p>
        </div>
        <motion.button
          type="button"
          onClick={openAdd}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="inline-flex items-center gap-2 rounded-xl bg-[#46321d] px-6 py-3 font-['DM Sans'] text-sm font-semibold text-[#f3eee5] shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-colors duration-150 hover:bg-[#5a4228] touch-manipulation"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Relationship
        </motion.button>
      </div>

      {/* Filter tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {[
          { key: 'all', label: 'All' },
          { key: 'spouse', label: 'Spouses' },
          { key: 'lineal', label: 'Parents & Children' },
          { key: 'sibling', label: 'Siblings' },
        ].map((tab) => {
          const active = filter === tab.key;
          const count = counts[tab.key] ?? 0;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`rounded-full border px-4 py-1.5 font-['DM Sans'] text-xs font-semibold tracking-wide transition-colors duration-150 touch-manipulation ${
                active
                  ? 'border-[#46321d] bg-[#46321d] text-[#f3eee5]'
                  : 'border-[#e6d3ad] bg-transparent text-[#46321d]/70 hover:border-[#c2985b] hover:text-[#46321d]'
              }`}
            >
              {tab.label}
              <span className={`ml-1.5 tabular-nums ${active ? 'text-[#e6d3ad]' : 'text-[#c2985b]'}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Relationship list */}
      <div className="mt-6 overflow-hidden rounded-[20px] border border-[#e6d3ad]/60 bg-white/70 shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
        {list.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <UserCheck className="h-10 w-10 text-[#c2985b]/50" aria-hidden="true" />
            <p className="mt-4 font-['Cormorant Garamond'] text-xl font-semibold text-[#46321d]">
              No relationships recorded yet
            </p>
            <p className="mt-1 max-w-sm font-['DM Sans'] text-sm text-[#46321d]/60">
              Begin by adding the first bond between two family members — the tree will grow from here.
            </p>
            <button
              type="button"
              onClick={openAdd}
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#46321d]/25 px-5 py-2.5 font-['DM Sans'] text-sm font-semibold text-[#46321d] transition-colors duration-150 hover:bg-[#46321d]/5 touch-manipulation"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add the first relationship
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-[#e6d3ad]/50">
            <AnimatePresence initial={false}>
              {list.map((rel, idx) => {
                const t = (rel?.type ?? '').toLowerCase();
                const badge = TYPE_BADGE[t] ?? TYPE_BADGE.parent;
                const aId = rel?.personAId ?? rel?.personA;
                const bId = rel?.personBId ?? rel?.personB;
                return (
                  <motion.li
                    key={relKey(rel, idx)}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                    className="flex flex-wrap items-center gap-3 px-5 py-4 transition-colors duration-150 hover:bg-[#f3eee5]/60 sm:px-6"
                  >
                    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="truncate font-['Cormorant Garamond'] text-lg font-semibold text-[#46321d]">
                        {personName(peopleOptions, aId)}
                      </span>
                      <span
                        className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 font-['DM Sans'] text-[11px] font-semibold uppercase tracking-[0.08em] ${badge.classes}`}
                      >
                        {badge.label}
                      </span>
                      <span className="truncate font-['Cormorant Garamond'] text-lg font-semibold text-[#46321d]">
                        {personName(peopleOptions, bId)}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(rel)}
                        aria-label={`Edit relationship between ${personName(peopleOptions, aId)} and ${personName(peopleOptions, bId)}`}
                        className="rounded-lg p-2 text-[#46321d]/60 transition-colors duration-150 hover:bg-[#46321d]/8 hover:text-[#46321d] touch-manipulation"
                      >
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(rel)}
                        aria-label={`Delete relationship between ${personName(peopleOptions, aId)} and ${personName(peopleOptions, bId)}`}
                        className="rounded-lg p-2 text-[#46321d]/60 transition-colors duration-150 hover:bg-[#8a2f21]/10 hover:text-[#8a2f21] touch-manipulation"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
        )}
      </div>

      {/* Add / Edit modal */}
      <AnimatePresence>
        {formOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#46321d]/40 p-4"
            style={{ overscrollBehavior: 'contain' }}
            onClick={closeForm}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-[20px] border border-[#e6d3ad]/70 bg-[#f3eee5] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.2)] sm:p-8"
              role="dialog"
              aria-modal="true"
              aria-label={editing ? 'Edit relationship' : 'Add relationship'}
            >
              <div className="flex items-start justify-between">
                <h3 className="font-['Cormorant Garamond'] text-2xl font-bold tracking-[-0.02em] text-[#46321d]">
                  {editing ? 'Edit Relationship' : 'Add Relationship'}
                </h3>
                <button
                  type="button"
                  onClick={closeForm}
                  aria-label="Close"
                  className="rounded-lg p-1.5 text-[#46321d]/60 transition-colors duration-150 hover:bg-[#46321d]/8 hover:text-[#46321d] touch-manipulation"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label htmlFor="rel-person-a" className="block font-['DM Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#46321d]/70">
                    First person
                  </label>
                  <select
                    id="rel-person-a"
                    value={personAId}
                    onChange={(e) => setPersonAId(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#e6d3ad] bg-white px-3.5 py-2.5 font-['DM Sans'] text-sm text-[#46321d] outline-none transition-colors duration-150 focus:border-[#c2985b]"
                  >
                    <option value="">Select a family member…</option>
                    {peopleOptions.map((p) => (
                      <option key={p?.id} value={p?.id}>
                        {p?.fullName || p?.name || `${p?.firstName ?? ''} ${p?.lastName ?? ''}`.trim() || 'Unnamed'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block font-['DM Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#46321d]/70">
                    Relationship
                  </span>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    {RELATIONSHIP_TYPES.map((rt) => {
                      const Icon = rt.icon;
                      const active = type === rt.value;
                      return (
                        <button
                          key={rt.value}
                          type="button"
                          onClick={() => setType(rt.value)}
                          className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 font-['DM Sans'] text-sm font-medium transition-colors duration-150 touch-manipulation ${
                            active
                              ? 'border-[#46321d] bg-[#46321d] text-[#f3eee5]'
                              : 'border-[#e6d3ad] bg-white text-[#46321d]/80 hover:border-[#c2985b]'
                          }`}
                        >
                          <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span className="truncate">{rt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="rel-person-b" className="block font-['DM Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#46321d]/70">
                    Second person
                  </label>
                  <select
                    id="rel-person-b"
                    value={personBId}
                    onChange={(e) => setPersonBId(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#e6d3ad] bg-white px-3.5 py-2.5 font-['DM Sans'] text-sm text-[#46321d] outline-none transition-colors duration-150 focus:border-[#c2985b]"
                  >
                    <option value="">Select a family member…</option>
                    {peopleOptions.map((p) => (
                      <option key={p?.id} value={p?.id}>
                        {p?.fullName || p?.name || `${p?.firstName ?? ''} ${p?.lastName ?? ''}`.trim() || 'Unnamed'}
                      </option>
                    ))}
                  </select>
                </div>

                {error && (
                  <p className="rounded-lg border border-[#8a2f21]/25 bg-[#8a2f21]/8 px-3 py-2 font-['DM Sans'] text-sm text-[#8a2f21]">
                    {error}
                  </p>
                )}

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={closeForm}
                    className="rounded-xl border border-[#46321d]/25 px-5 py-2.5 font-['DM Sans'] text-sm font-semibold text-[#46321d] transition-colors duration-150 hover:bg-[#46321d]/5 touch-manipulation"
                  >
                    Cancel
                  </button>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="rounded-xl bg-[#46321d] px-6 py-2.5 font-['DM Sans'] text-sm font-semibold text-[#f3eee5] shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-colors duration-150 hover:bg-[#5a4228] touch-manipulation"
                  >
                    {editing ? 'Save Changes' : 'Add Relationship'}
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete confirmation */}
      <AnimatePresence>
        {confirmDelete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#46321d]/40 p-4"
            style={{ overscrollBehavior: 'contain' }}
            onClick={() => setConfirmDelete(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-[20px] border border-[#e6d3ad]/70 bg-[#f3eee5] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
              role="alertdialog"
              aria-modal="true"
              aria-label="Confirm delete relationship"
            >
              <h3 className="font-['Cormorant Garamond'] text-xl font-bold text-[#46321d]">
                Remove this relationship?
              </h3>
              <p className="mt-2 font-['DM Sans'] text-sm leading-relaxed text-[#46321d]/70">
                The bond between{' '}
                <span className="font-semibold text-[#46321d]">
                  {personName(peopleOptions, confirmDelete?.personAId ?? confirmDelete?.personA)}
                </span>{' '}
                and{' '}
                <span className="font-semibold text-[#46321d]">
                  {personName(peopleOptions, confirmDelete?.personBId ?? confirmDelete?.personB)}
                </span>{' '}
                will be removed. The people themselves remain in the family.
              </p>
              <div className="mt-5 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setConfirmDelete(null)}
                  className="rounded-xl border border-[#46321d]/25 px-5 py-2.5 font-['DM Sans'] text-sm font-semibold text-[#46321d] transition-colors duration-150 hover:bg-[#46321d]/5 touch-manipulation"
                >
                  Keep
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(confirmDelete)}
                  className="rounded-xl bg-[#8a2f21] px-5 py-2.5 font-['DM Sans'] text-sm font-semibold text-[#f3eee5] transition-colors duration-150 hover:bg-[#a03a29] touch-manipulation"
                >
                  Remove
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
