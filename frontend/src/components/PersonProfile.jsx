import { motion } from 'framer-motion';
import {
  MapPin,
  Briefcase,
  GraduationCap,
  Calendar,
  Users,
  Heart,
  Baby,
  User,
  Phone,
  Mail,
  FileText,
  Image as ImageIcon,
  Clock,
} from 'lucide-react';

const IVORY = '#f3eee5';
const PRIMARY = '#46321d';
const ACCENT = '#c2985b';
const SECONDARY = '#e6d3ad';

function formatDate(value) {
  if (!value) return null;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

function initialsOf(name) {
  if (!name) return '?';
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

function groupRelationships(person, relationships) {
  const groups = { parents: [], spouses: [], children: [], siblings: [], other: [] };
  if (!person || !Array.isArray(relationships)) return groups;
  const pid = person.id ?? person._id;

  relationships.forEach((rel) => {
    if (!rel) return;
    const a = rel.personA ?? rel.person_a ?? rel.from ?? {};
    const b = rel.personB ?? rel.person_b ?? rel.to ?? {};
    const aId = a?.id ?? a?._id ?? rel.personAId ?? rel.person_a_id;
    const bId = b?.id ?? b?._id ?? rel.personBId ?? rel.person_b_id;
    const type = (rel.type ?? rel.relationshipType ?? '').toLowerCase();

    let other = null;
    if (String(aId) === String(pid)) other = b?.name ? b : null;
    else if (String(bId) === String(pid)) other = a?.name ? a : null;
    if (!other) return;

    if (type.includes('parent')) {
      if (String(aId) === String(pid)) groups.children.push(other);
      else groups.parents.push(other);
    } else if (type.includes('child')) {
      if (String(aId) === String(pid)) groups.parents.push(other);
      else groups.children.push(other);
    } else if (type.includes('spouse') || type.includes('husband') || type.includes('wife') || type.includes('married')) {
      groups.spouses.push(other);
    } else if (type.includes('sibling') || type.includes('brother') || type.includes('sister')) {
      groups.siblings.push(other);
    } else {
      groups.other.push(other);
    }
  });
  return groups;
}

function RelationChip({ person, icon: Icon = null }) {
  if (!person) return null;
  const chipPhoto = person.photo || person.photoUrl || null;
  return (
    <div className="flex items-center gap-2.5 rounded-full border border-[#d9c9a3] bg-white/60 py-1.5 pl-1.5 pr-4">
      {chipPhoto ? (
        <img
          src={chipPhoto}
          alt={person.name ?? 'Relative'}
          className="h-8 w-8 rounded-full object-cover"
        />
      ) : (
        <span
          className="flex h-8 w-8 items-center justify-center rounded-full font-['Cormorant_Garamond'] text-sm font-bold"
          style={{ backgroundColor: SECONDARY, color: PRIMARY }}
        >
          {initialsOf(person.name)}
        </span>
      )}
      <span className="font-['DM_Sans'] text-sm font-medium" style={{ color: PRIMARY }}>
        {person.name ?? 'Unknown'}
      </span>
      {Icon && <Icon className="h-3.5 w-3.5" style={{ color: ACCENT }} aria-hidden="true" />}
    </div>
  );
}

function RelationGroup({ title, icon: Icon = null, people }) {
  if (!people || people.length === 0) return null;
  return (
    <div>
      <div className="mb-2 flex items-center gap-2">
        {Icon && <Icon className="h-4 w-4" style={{ color: ACCENT }} aria-hidden="true" />}
        <h4
          className="font-['DM_Sans'] text-xs font-semibold uppercase"
          style={{ color: PRIMARY, letterSpacing: '0.08em' }}
        >
          {title}
        </h4>
      </div>
      <div className="flex flex-wrap gap-2">
        {people.map((p, i) => (
          <RelationChip key={p?.id ?? p?._id ?? i} person={p} />
        ))}
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon = null, label, value }) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-3">
      {Icon && <Icon className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT }} aria-hidden="true" />}
      <div className="min-w-0">
        <p
          className="font-['DM_Sans'] text-xs font-semibold uppercase"
          style={{ color: ACCENT, letterSpacing: '0.08em' }}
        >
          {label}
        </p>
        <p className="font-['DM_Sans'] text-sm leading-relaxed" style={{ color: PRIMARY }}>
          {value}
        </p>
      </div>
    </div>
  );
}

export default function PersonProfile({ person, relationships, photos, events }) {
  if (!person) {
    return (
      <section className="mx-auto max-w-5xl px-6 py-24 text-center" style={{ backgroundColor: IVORY }}>
        <p className="font-['Cormorant_Garamond'] text-3xl font-semibold" style={{ color: PRIMARY }}>
          No family member selected.
        </p>
        <p className="mt-2 font-['DM_Sans'] text-base" style={{ color: '#7a6248' }}>
          Choose someone from the family tree or people directory to view their story.
        </p>
      </section>
    );
  }

  const name = person.name ?? person.fullName ?? 'Unnamed';
  const born = formatDate(person.dateOfBirth ?? person.birthDate ?? person.dob);
  const died = formatDate(person.dateOfDeath ?? person.deathDate ?? person.dod);
  const life = born ? `${born}${died ? ` — ${died}` : ''}` : died ? `Died ${died}` : null;
  const groups = groupRelationships(person, relationships);
  const personPhotos = (photos ?? []).filter(Boolean);
  const personEvents = (events ?? [])
    .filter(Boolean)
    .slice()
    .sort((a, b) => new Date(a?.date ?? a?.eventDate ?? 0) - new Date(b?.date ?? b?.eventDate ?? 0));

  const hasFamily =
    groups.parents.length + groups.spouses.length + groups.children.length + groups.siblings.length + groups.other.length > 0;

  return (
    <article className="w-full" style={{ backgroundColor: IVORY }}>
      {/* Profile header — asymmetric editorial composition */}
      <motion.header
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
        className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 pb-16 pt-10 md:grid-cols-12 md:gap-8"
      >
        <div className="md:col-span-4 md:col-start-1">
          {person.photo || person.photoUrl ? (
            <img
              src={person.photo ?? person.photoUrl}
              alt={name}
              className="aspect-[4/5] w-full rounded-[20px] object-cover"
              style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.2)' }}
            />
          ) : (
            <div
              className="flex aspect-[4/5] w-full items-center justify-center rounded-[20px]"
              style={{ backgroundColor: SECONDARY, boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }}
            >
              <span className="font-['Cormorant_Garamond'] text-7xl font-bold" style={{ color: PRIMARY }}>
                {initialsOf(name)}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center md:col-span-7 md:col-start-6">
          {person.nickname && (
            <p
              className="mb-3 font-['DM_Sans'] text-xs font-semibold uppercase"
              style={{ color: ACCENT, letterSpacing: '0.08em' }}
            >
              Known as “{person.nickname}”
            </p>
          )}
          <h1
            className="text-balance font-['Cormorant_Garamond'] text-5xl font-bold leading-[1.05] md:text-6xl"
            style={{ color: PRIMARY, letterSpacing: '-0.02em' }}
          >
            {name}
          </h1>
          {life && (
            <p className="mt-4 flex items-center gap-2 font-['DM_Sans'] text-base" style={{ color: '#7a6248' }}>
              <Calendar className="h-4 w-4" style={{ color: ACCENT }} aria-hidden="true" />
              {life}
            </p>
          )}
          <div className="mt-6 h-px w-24" style={{ backgroundColor: ACCENT }} />
          {person.biography && (
            <p className="mt-6 max-w-prose text-pretty font-['DM_Sans'] text-base leading-relaxed" style={{ color: '#5c4630' }}>
              {person.biography}
            </p>
          )}
        </div>
      </motion.header>

      {/* Details + family — asymmetric 2:1 */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
        className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 pb-16 md:grid-cols-3"
      >
        <div
          className="rounded-[20px] bg-white/70 p-8 md:col-span-2"
          style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
        >
          <h2 className="font-['Cormorant_Garamond'] text-3xl font-bold" style={{ color: PRIMARY, letterSpacing: '-0.01em' }}>
            Details
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <InfoRow icon={MapPin} label="Birthplace" value={person.birthPlace ?? person.placeOfBirth} />
            <InfoRow icon={MapPin} label="Current location" value={person.location ?? person.currentLocation} />
            <InfoRow icon={Briefcase} label="Occupation" value={person.occupation} />
            <InfoRow icon={GraduationCap} label="Education" value={person.education} />
            <InfoRow icon={Phone} label="Phone" value={person.phone ?? person.contact?.phone} />
            <InfoRow icon={Mail} label="Email" value={person.email ?? person.contact?.email} />
            <InfoRow icon={FileText} label="Notes" value={person.notes} />
          </div>
          {!person.birthPlace && !person.placeOfBirth && !person.occupation && !person.education && !person.location && !person.currentLocation && !person.notes && (
            <p className="mt-6 font-['DM_Sans'] text-sm italic" style={{ color: '#7a6248' }}>
              Few details have been recorded yet — the family archive grows one memory at a time.
            </p>
          )}
        </div>

        <div
          className="rounded-[20px] p-8"
          style={{ backgroundColor: SECONDARY, boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
        >
          <h2 className="font-['Cormorant_Garamond'] text-3xl font-bold" style={{ color: PRIMARY, letterSpacing: '-0.01em' }}>
            Family
          </h2>
          <div className="mt-6 flex flex-col gap-6">
            <RelationGroup title="Parents" icon={Users} people={groups.parents} />
            <RelationGroup title="Spouse" icon={Heart} people={groups.spouses} />
            <RelationGroup title="Children" icon={Baby} people={groups.children} />
            <RelationGroup title="Siblings" icon={User} people={groups.siblings} />
            <RelationGroup title="Relatives" icon={Users} people={groups.other} />
            {!hasFamily && (
              <p className="font-['DM_Sans'] text-sm italic" style={{ color: '#7a6248' }}>
                No relationships recorded yet.
              </p>
            )}
          </div>
        </div>
      </motion.section>

      {/* Life timeline */}
      {personEvents.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="mx-auto max-w-6xl px-6 pb-16"
        >
          <div className="mb-8 flex items-center gap-3">
            <Clock className="h-5 w-5" style={{ color: ACCENT }} aria-hidden="true" />
            <h2 className="font-['Cormorant_Garamond'] text-3xl font-bold" style={{ color: PRIMARY, letterSpacing: '-0.01em' }}>
              Life Timeline
            </h2>
          </div>
          <ol className="relative ml-3 border-l-2" style={{ borderColor: SECONDARY }}>
            {personEvents.map((ev, i) => {
              const when = formatDate(ev?.date ?? ev?.eventDate);
              return (
                <motion.li
                  key={ev?.id ?? ev?._id ?? i}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: Math.min(i, 6) * 0.06, ease: [0.23, 1, 0.32, 1] }}
                  className="relative mb-8 ml-6 last:mb-0"
                >
                  <span
                    className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2"
                    style={{ backgroundColor: ACCENT, borderColor: IVORY }}
                  />
                  {when && (
                    <p
                      className="font-['DM_Sans'] text-xs font-semibold uppercase"
                      style={{ color: ACCENT, letterSpacing: '0.08em' }}
                    >
                      {when}
                    </p>
                  )}
                  <p className="mt-1 font-['Cormorant_Garamond'] text-xl font-semibold" style={{ color: PRIMARY }}>
                    {ev?.title ?? ev?.type ?? 'Life event'}
                  </p>
                  {ev?.description && (
                    <p className="mt-1 max-w-prose font-['DM_Sans'] text-sm leading-relaxed" style={{ color: '#5c4630' }}>
                      {ev.description}
                    </p>
                  )}
                </motion.li>
              );
            })}
          </ol>
        </motion.section>
      )}

      {/* Photographs */}
      {personPhotos.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="mx-auto max-w-6xl px-6 pb-20"
        >
          <div className="mb-8 flex items-center gap-3">
            <ImageIcon className="h-5 w-5" style={{ color: ACCENT }} aria-hidden="true" />
            <h2 className="font-['Cormorant_Garamond'] text-3xl font-bold" style={{ color: PRIMARY, letterSpacing: '-0.01em' }}>
              Photographs
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {personPhotos.map((ph, i) => {
              const src = ph?.url ?? ph?.src ?? ph?.photoUrl;
              if (!src) return null;
              return (
                <motion.figure
                  key={ph?.id ?? ph?._id ?? i}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                  className={`overflow-hidden rounded-[20px] ${i === 0 ? 'col-span-2 row-span-2' : ''}`}
                  style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.12)' }}
                >
                  <img
                    src={src}
                    alt={ph?.caption ?? `${name} photograph`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  {ph?.caption && (
                    <figcaption className="bg-white/80 px-3 py-2 font-['DM_Sans'] text-xs" style={{ color: '#5c4630' }}>
                      {ph.caption}
                    </figcaption>
                  )}
                </motion.figure>
              );
            })}
          </div>
        </motion.section>
      )}
    </article>
  );
}
