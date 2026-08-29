import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, ChevronDown, ChevronUp, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';

const GOLD = '#c2985b';
const BROWN = '#46321d';
const SAND = '#e6d3ad';
const IVORY = '#f3eee5';

function buildTree(people, relationships) {
  const peopleMap = new Map((people ?? []).map((p) => [p.id, { ...p, children: [], spouses: [], parents: [] }]));
  (relationships ?? []).forEach((rel) => {
    const a = peopleMap.get(rel.personAId ?? rel.person_a_id ?? rel.personA);
    const b = peopleMap.get(rel.personBId ?? rel.person_b_id ?? rel.personB);
    if (!a || !b) return;
    const type = (rel.type ?? '').toLowerCase();
    if (type === 'parent' || type === 'parent_of') {
      if (!a.children.find((c) => c.id === b.id)) a.children.push(b);
      if (!b.parents.find((p) => p.id === a.id)) b.parents.push(a);
    } else if (type === 'spouse' || type === 'partner' || type === 'married') {
      if (!a.spouses.find((s) => s.id === b.id)) a.spouses.push(b);
      if (!b.spouses.find((s) => s.id === a.id)) b.spouses.push(a);
    }
  });
  const roots = (people ?? [])
    .map((p) => peopleMap.get(p.id))
    .filter((p) => p && p.parents.length === 0);
  return { peopleMap, roots };
}

function PersonNode({ person, depth, expandedIds, onToggle, onSelect, selectedId }) {
  const hasChildren = person.children.length > 0;
  const isExpanded = expandedIds.has(person.id);
  const isSelected = selectedId === person.id;
  const initial = (person.name ?? '?').trim().charAt(0).toUpperCase();
  const birthYear = person.dateOfBirth ?? person.date_of_birth ?? person.birthYear ?? null;
  const year = birthYear ? String(birthYear).slice(0, 4) : null;

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-start gap-3">
        <motion.button
          type="button"
          onClick={() => onSelect(person)}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          className={`group relative flex w-36 flex-col items-center rounded-[20px] border px-3 pb-3 pt-4 text-center transition-colors duration-150 ${
            isSelected
              ? 'border-[#c2985b] bg-[#fbf7ee]'
              : 'border-[#e6d3ad] bg-white hover:border-[#c2985b]'
          }`}
          style={{ boxShadow: isSelected ? '0 8px 24px rgba(70,50,29,0.18)' : '0 4px 12px rgba(70,50,29,0.10)' }}
        >
          <span
            className="mb-2 flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border-2 border-[#e6d3ad] bg-[#f3eee5] font-['Cormorant_Garamond'] text-xl font-bold text-[#46321d]"
          >
            {person.photo ?? person.photoUrl ?? person.avatar ? (
              <img
                src={person.photo ?? person.photoUrl ?? person.avatar}
                alt={person.name ?? 'Family member'}
                className="h-full w-full object-cover"
              />
            ) : (
              initial
            )}
          </span>
          <span className="line-clamp-2 font-['Cormorant_Garamond'] text-base font-bold leading-tight text-[#46321d]">
            {person.name ?? 'Unknown'}
          </span>
          {year && (
            <span className="mt-1 font-['DM_Sans'] text-[11px] font-medium uppercase tracking-[0.08em] text-[#8a6f4d]">
              b. {year}
            </span>
          )}
        </motion.button>

        {(person.spouses ?? []).map((spouse) => (
          <div key={spouse.id} className="flex items-center gap-3">
            <span className="mt-8 h-px w-6 bg-[#c2985b]" aria-hidden="true" />
            <motion.button
              type="button"
              onClick={() => onSelect(spouse)}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className={`flex w-32 flex-col items-center rounded-[20px] border px-3 pb-3 pt-4 text-center transition-colors duration-150 ${
                selectedId === spouse.id
                  ? 'border-[#c2985b] bg-[#fbf7ee]'
                  : 'border-dashed border-[#e6d3ad] bg-white hover:border-[#c2985b]'
              }`}
              style={{ boxShadow: '0 4px 12px rgba(70,50,29,0.08)' }}
            >
              <span className="mb-2 flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border-2 border-[#e6d3ad] bg-[#f3eee5] font-['Cormorant_Garamond'] text-lg font-bold text-[#46321d]">
                {spouse.photo ?? spouse.photoUrl ?? spouse.avatar ? (
                  <img
                    src={spouse.photo ?? spouse.photoUrl ?? spouse.avatar}
                    alt={spouse.name ?? 'Spouse'}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  (spouse.name ?? '?').trim().charAt(0).toUpperCase()
                )}
              </span>
              <span className="line-clamp-2 font-['Cormorant_Garamond'] text-sm font-bold leading-tight text-[#46321d]">
                {spouse.name ?? 'Unknown'}
              </span>
              <span className="mt-1 font-['DM_Sans'] text-[10px] font-medium uppercase tracking-[0.08em] text-[#8a6f4d]">
                Spouse
              </span>
            </motion.button>
          </div>
        ))}
      </div>

      {hasChildren && (
        <button
          type="button"
          onClick={() => onToggle(person.id)}
          className="mt-2 flex items-center gap-1 rounded-full border border-[#e6d3ad] bg-white px-3 py-1 font-['DM_Sans'] text-[11px] font-medium uppercase tracking-[0.08em] text-[#8a6f4d] transition-colors duration-150 hover:border-[#c2985b] hover:text-[#46321d]"
        >
          {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          {person.children.length} {person.children.length === 1 ? 'child' : 'children'}
        </button>
      )}

      <AnimatePresence initial={false}>
        {hasChildren && isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="flex flex-col items-center"
          >
            <span className="mt-1 h-5 w-px bg-[#c2985b]" aria-hidden="true" />
            <div className="relative flex items-start gap-6 pt-4">
              {person.children.length > 1 && (
                <span
                  className="absolute top-0 h-px bg-[#c2985b]"
                  style={{ left: '4rem', right: '4rem' }}
                  aria-hidden="true"
                />
              )}
              {person.children.map((child) => (
                <div key={child.id} className="flex flex-col items-center">
                  <span className="mb-1 h-4 w-px bg-[#c2985b]" aria-hidden="true" />
                  <PersonNode
                    person={child}
                    depth={depth + 1}
                    expandedIds={expandedIds}
                    onToggle={onToggle}
                    onSelect={onSelect}
                    selectedId={selectedId}
                  />
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FamilyTree({ people, relationships }) {
  const [expandedIds, setExpandedIds] = useState(() => new Set((people ?? []).slice(0, 3).map((p) => p.id)));
  const [selected, setSelected] = useState(null);
  const [zoom, setZoom] = useState(1);

  const { roots } = useMemo(() => buildTree(people, relationships), [people, relationships]);

  const toggle = (id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = () => setExpandedIds(new Set((people ?? []).map((p) => p.id)));
  const collapseAll = () => setExpandedIds(new Set());
  const zoomIn = () => setZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)));
  const zoomOut = () => setZoom((z) => Math.max(0.5, +(z - 0.15).toFixed(2)));
  const resetView = () => {
    setZoom(1);
    setExpandedIds(new Set((people ?? []).slice(0, 3).map((p) => p.id)));
    setSelected(null);
  };

  const list = people ?? [];
  const isEmpty = list.length === 0;

  return (
    <section className="w-full rounded-[20px] border border-[#e6d3ad] bg-[#fbf7ee] p-6 md:p-8" style={{ boxShadow: '0 8px 24px rgba(70,50,29,0.10)' }}>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-1 font-['DM_Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#c2985b]">
            Heritage Map
          </p>
          <h2 className="font-['Cormorant_Garamond'] text-3xl font-bold tracking-[-0.02em] text-[#46321d] md:text-4xl">
            The Family Tree
          </h2>
          <p className="mt-2 max-w-xl font-['DM_Sans'] text-sm leading-relaxed text-[#6f5a41]">
            Trace the connections across generations. Select any member to preview their place in the family, and expand branches to reveal descendants.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={zoomOut}
            aria-label="Zoom out"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e6d3ad] bg-white text-[#46321d] transition-colors duration-150 hover:border-[#c2985b]"
          >
            <ZoomOut size={15} />
          </button>
          <span className="w-12 text-center font-['DM_Sans'] text-xs font-medium text-[#8a6f4d]">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={zoomIn}
            aria-label="Zoom in"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e6d3ad] bg-white text-[#46321d] transition-colors duration-150 hover:border-[#c2985b]"
          >
            <ZoomIn size={15} />
          </button>
          <button
            type="button"
            onClick={resetView}
            aria-label="Reset view"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e6d3ad] bg-white text-[#46321d] transition-colors duration-150 hover:border-[#c2985b]"
          >
            <Maximize2 size={15} />
          </button>
          <button
            type="button"
            onClick={expandAll}
            className="ml-1 rounded-full bg-[#46321d] px-4 py-2 font-['DM_Sans'] text-xs font-semibold text-[#f3eee5] transition-colors duration-150 hover:brightness-110 active:scale-95"
          >
            Expand all
          </button>
          <button
            type="button"
            onClick={collapseAll}
            className="rounded-full border border-[#46321d] bg-transparent px-4 py-2 font-['DM_Sans'] text-xs font-semibold text-[#46321d] transition-colors duration-150 hover:bg-[#46321d]/10 active:scale-95"
          >
            Collapse
          </button>
        </div>
      </div>

      {isEmpty ? (
        <div className="flex flex-col items-center justify-center rounded-[20px] border border-dashed border-[#e6d3ad] bg-white/60 px-6 py-16 text-center">
          <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#f3eee5] text-[#c2985b]">
            <Users size={24} />
          </span>
          <h3 className="font-['Cormorant_Garamond'] text-2xl font-bold text-[#46321d]">
            The tree is waiting to grow
          </h3>
          <p className="mt-2 max-w-sm font-['DM_Sans'] text-sm leading-relaxed text-[#6f5a41]">
            Once family members are added, their connections will bloom here across the generations.
          </p>
        </div>
      ) : (
        <div className="overflow-auto rounded-[20px] border border-[#e6d3ad] bg-[#f3eee5] p-6" style={{ maxHeight: '70vh' }}>
          <div
            className="flex min-w-max items-start justify-center gap-12 transition-transform duration-200"
            style={{ transform: `scale(${zoom})`, transformOrigin: 'top center' }}
          >
            {roots.map((root) => (
              <PersonNode
                key={root.id}
                person={root}
                depth={0}
                expandedIds={expandedIds}
                onToggle={toggle}
                onSelect={setSelected}
                selectedId={selected?.id}
              />
            ))}
          </div>
        </div>
      )}

      <AnimatePresence>
        {selected && (
          <motion.aside
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="mt-6 flex flex-wrap items-center gap-4 rounded-[20px] border border-[#e6d3ad] bg-white p-5"
            style={{ boxShadow: '0 4px 12px rgba(70,50,29,0.10)' }}
          >
            <span className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border-2 border-[#c2985b] bg-[#f3eee5] font-['Cormorant_Garamond'] text-2xl font-bold text-[#46321d]">
              {selected.photo ?? selected.photoUrl ?? selected.avatar ? (
                <img
                  src={selected.photo ?? selected.photoUrl ?? selected.avatar}
                  alt={selected.name ?? 'Selected family member'}
                  className="h-full w-full object-cover"
                />
              ) : (
                (selected.name ?? '?').trim().charAt(0).toUpperCase()
              )}
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="truncate font-['Cormorant_Garamond'] text-xl font-bold text-[#46321d]">
                {selected.name ?? 'Unknown'}
              </h3>
              <p className="font-['DM_Sans'] text-sm text-[#6f5a41]">
                {selected.occupation ?? selected.birthPlace ?? selected.birth_place ?? 'Family member'}
                {(selected.dateOfBirth ?? selected.date_of_birth) &&
                  ` · b. ${String(selected.dateOfBirth ?? selected.date_of_birth).slice(0, 4)}`}
              </p>
            </div>
            <div className="flex items-center gap-4 font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.08em] text-[#8a6f4d]">
              <span>{(selected.children ?? []).length} children</span>
              <span>{(selected.spouses ?? []).length} spouse{(selected.spouses ?? []).length === 1 ? '' : 's'}</span>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </section>
  );
}
