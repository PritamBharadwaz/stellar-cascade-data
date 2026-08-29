import { useState, useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';

/**
 * SearchBar — helps users locate people in the family quickly.
 * Editorial heritage styling: ivory surface, warm brown text, gold accent.
 * Pure frontend behavior — calls onSearch(query) prop; no network calls.
 */
export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);

  const submit = (value) => {
    const trimmed = (value ?? '').trim();
    if (typeof onSearch === 'function') onSearch(trimmed);
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    // Live search as the user types
    if (typeof onSearch === 'function') onSearch(value.trim());
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    submit(query);
  };

  const clear = () => {
    setQuery('');
    if (typeof onSearch === 'function') onSearch('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') clear();
  };

  // Keyboard shortcut: "/" focuses the search field
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label="Search family members"
      className="w-full max-w-2xl"
    >
      <div
        className={`
          relative flex items-center gap-3
          rounded-full border bg-white/80
          px-5 py-3.5
          shadow-[0_1px_3px_rgba(70,50,29,0.08)]
          transition-[border-color,box-shadow,background-color] duration-200
          ${focused
            ? 'border-[#c2985b] bg-white shadow-[0_4px_16px_rgba(70,50,29,0.12)]'
            : 'border-[#e6d3ad]'}
        `}
      >
        <Search
          className={`h-5 w-5 shrink-0 transition-colors duration-150 ${focused ? 'text-[#c2985b]' : 'text-[#46321d]/50'}`}
          aria-hidden="true"
        />

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Search by name, nickname, occupation, or place…"
          aria-label="Search family members"
          className="
            min-w-0 flex-1 bg-transparent
            font-['DM_Sans'] text-base text-[#46321d]
            placeholder:text-[#46321d]/40
            outline-none
          "
        />

        {query && (
          <button
            type="button"
            onClick={clear}
            aria-label="Clear search"
            className="
              shrink-0 rounded-full p-1
              text-[#46321d]/50 transition-colors duration-150
              hover:bg-[#e6d3ad]/40 hover:text-[#46321d]
            "
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}

        <button
          type="submit"
          className="
            shrink-0 rounded-full
            bg-[#46321d] px-6 py-2
            font-['DM_Sans'] text-sm font-semibold tracking-wide text-[#f3eee5]
            transition-[background-color,transform] duration-150
            hover:bg-[#5a4228] active:scale-95
          "
        >
          Search
        </button>
      </div>

      <p className="mt-2.5 pl-6 font-['DM_Sans'] text-xs tracking-wide text-[#46321d]/45">
        Try a name like “Ramesh”, a place, or an occupation — press <kbd className="rounded border border-[#e6d3ad] bg-white/70 px-1.5 py-0.5 font-sans text-[10px] text-[#46321d]/60">/</kbd> to jump here
      </p>
    </form>
  );
}
