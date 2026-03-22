import { useState, useRef, useEffect } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import type { CountryData } from '../data';

interface SearchableSelectProps {
  options: CountryData[];
  value: string;
  onChange: (value: string) => void;
  icon: React.ReactNode;
  id?: string;
  ariaLabel?: string;
}

export function SearchableSelect({ options, value, onChange, icon, id, ariaLabel }: SearchableSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const wrapperRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.id === value);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredOptions = options.filter(opt =>
    opt.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative" ref={wrapperRef} id={id}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={ariaLabel || "Select a country"}
        className="w-full bg-[#1a1a1a] border border-neutral-800 hover:border-neutral-700 focus:border-neutral-500 rounded-xl px-4 py-3 text-left flex justify-between items-center transition-colors duration-200"
      >
        <span className="flex items-center gap-2 text-neutral-100">
          {selectedOption ? (
            <>
              <span>{selectedOption.flag}</span>
              <span>{selectedOption.name}</span>
            </>
          ) : (
            'Select...'
          )}
        </span>
        <div className="flex items-center gap-2 text-neutral-500">
          {icon}
          <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </div>
      </button>

      {isOpen && (
        <div 
          className="absolute z-50 top-full mt-2 left-0 w-full bg-[#111] border border-neutral-800 rounded-xl shadow-2xl overflow-hidden focus-within:ring-1 focus-within:ring-neutral-700"
          role="listbox"
          aria-label="Country options"
        >
          <div className="flex items-center px-4 py-3 border-b border-neutral-800 bg-[#1a1a1a]">
            <Search className="w-4 h-4 text-neutral-500 mr-2 shrink-0" aria-hidden="true" />
            <input
              type="text"
              autoFocus
              placeholder="Search destination..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search destination"
              className="w-full bg-transparent text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none"
            />
          </div>
          <div className="max-h-64 overflow-y-auto custom-scrollbar">
            {filteredOptions.length === 0 ? (
              <div className="px-4 py-3 text-sm text-neutral-500 text-center">No countries found</div>
            ) : (
              filteredOptions.map((opt) => (
                <button
                  key={opt.id}
                  role="option"
                  aria-selected={opt.id === value}
                  onClick={() => {
                    onChange(opt.id);
                    setIsOpen(false);
                    setSearchTerm('');
                  }}
                  className={`w-full text-left px-4 py-3 text-sm flex items-center gap-2 transition-colors ${
                    opt.id === value ? 'bg-neutral-800 text-white font-medium' : 'text-neutral-300 hover:bg-[#1a1a1a]'
                  }`}
                >
                  <span>{opt.flag}</span>
                  <span>{opt.name}</span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
