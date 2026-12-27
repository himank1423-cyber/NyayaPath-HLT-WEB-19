import { useState, useRef, useEffect, useMemo } from 'react';
import { Search, ChevronDown, X, MapPin } from 'lucide-react';

export function DistrictSearchSelect({
  districts,
  value,
  onChange,
  lang,
  id = 'district-select',
  label,
  placeholder,
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlighted, setHighlighted] = useState(0);
  const wrapperRef = useRef(null);
  const inputRef = useRef(null);

  const selected = useMemo(
    () => districts.find((d) => d.id === value) ?? null,
    [districts, value]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return districts;
    return districts.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.nameHi.includes(query.trim()) ||
        d.division.toLowerCase().includes(q)
    );
  }, [districts, query]);

  useEffect(() => {
    const onOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  useEffect(() => {
    setHighlighted(0);
  }, [query, open]);

  const selectDistrict = (d) => {
    onChange(d.id);
    setQuery('');
    setOpen(false);
  };

  const clearSelection = () => {
    onChange('');
    setQuery('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (!open && (e.key === 'ArrowDown' || e.key === 'Enter')) {
      setOpen(true);
      return;
    }
    if (!open) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlighted((h) => Math.min(h + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlighted((h) => Math.max(h - 1, 0));
    } else if (e.key === 'Enter' && filtered[highlighted]) {
      e.preventDefault();
      selectDistrict(filtered[highlighted]);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  const displayText = selected
    ? `${lang === 'hi' ? selected.nameHi : selected.name} (${selected.division})`
    : '';

  return (
    <div ref={wrapperRef} className="relative w-full">
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-bold text-[var(--np-primary-deep)] mb-2"
        >
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        <Search
          className="w-4 h-4 text-[var(--np-muted)] absolute left-3.5 pointer-events-none"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          id={id}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-autocomplete="list"
          aria-controls={`${id}-listbox`}
          autoComplete="off"
          value={open ? query : displayText}
          placeholder={
            placeholder ??
            (lang === 'hi'
              ? '55 जिलों में खोजें...'
              : 'Search 55 MP districts...')
          }
          onFocus={() => {
            setOpen(true);
            setQuery('');
          }}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!open) setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          className="w-full min-h-[50px] pl-10 pr-16 py-2.5 rounded-xl border-[1.5px] border-[var(--np-border)] bg-white text-[var(--np-ink)] placeholder:text-[var(--np-muted)] text-[0.96875rem] focus:border-[var(--np-primary)] transition-colors"
        />

        <div className="absolute right-2 flex items-center gap-1">
          {value && (
            <button
              type="button"
              onClick={clearSelection}
              aria-label={lang === 'hi' ? 'जिला चयन हटाएँ' : 'Clear selected district'}
              className="p-1.5 rounded text-[var(--np-muted)] hover:text-[var(--np-primary-deep)] hover:bg-[var(--np-bg)] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={lang === 'hi' ? 'जिला सूची खोलें' : 'Toggle district list'}
            className="p-1.5 rounded text-[var(--np-muted)] hover:text-[var(--np-primary-deep)] hover:bg-[var(--np-bg)] cursor-pointer"
          >
            <ChevronDown
              className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {open && (
        <ul
          id={`${id}-listbox`}
          role="listbox"
          className="absolute z-30 mt-1.5 w-full max-h-72 overflow-y-auto rounded-xl border border-[var(--np-border)] bg-white shadow-[0_16px_38px_-14px_rgba(23,59,67,0.2)] divide-y divide-[var(--np-bg-soft)]/60"
        >
          <li className="px-3.5 py-2 text-xs font-medium text-[var(--np-muted)] bg-[var(--np-bg)] sticky top-0">
            {lang === 'hi'
              ? `${filtered.length} जिले मिले (कुल ${districts.length})`
              : `Showing ${filtered.length} of ${districts.length} Madhya Pradesh districts`}
          </li>
          {filtered.length === 0 ? (
            <li className="px-4 py-4 text-sm text-[var(--np-muted)]">
              {lang === 'hi'
                ? 'कोई जिला नहीं मिला। अंग्रेज़ी या हिंदी में खोजकर देखें।'
                : 'No district found. Try searching in English or Hindi.'}
            </li>
          ) : (
            filtered.map((d, idx) => {
              const isSelected = d.id === value;
              const isActive = idx === highlighted;
              return (
                <li
                  key={d.id}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlighted(idx)}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    selectDistrict(d);
                  }}
                  className={`flex items-center justify-between gap-2 px-3.5 py-2.5 cursor-pointer text-[0.9375rem] ${
                    isActive
                      ? 'bg-[var(--np-primary-soft)] text-[var(--np-primary-deep)]'
                      : isSelected
                        ? 'bg-[var(--np-bg)] font-semibold text-[var(--np-primary-deep)]'
                        : 'text-[var(--np-ink)]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <MapPin className="w-3.5 h-3.5 text-[var(--np-teal)] shrink-0" aria-hidden="true" />
                    <span className="truncate font-medium">
                      {lang === 'hi' ? `${d.nameHi} — ${d.name}` : d.name}
                    </span>
                  </span>
                  <span className="text-xs text-[var(--np-muted)] shrink-0">
                    {d.division}
                  </span>
                </li>
              );
            })
          )}
        </ul>
      )}
    </div>
  );
}
