'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { searchSecurities, ALL_SECURITIES, Security } from '@/lib/israeliSecurities';

interface Props {
  onAdd: (symbol: string, name: string) => void;
  existingSymbols: string[];
}

export default function SearchBox({ onAdd, existingSymbols }: Props) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Security[]>([]);
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const search = useCallback((q: string) => {
    if (!q.trim()) {
      setResults(ALL_SECURITIES.slice(0, 20));
    } else {
      setResults(searchSecurities(q));
    }
    setHighlighted(0);
  }, []);

  useEffect(() => {
    search(query);
  }, [query, search]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        dropdownRef.current && !dropdownRef.current.contains(e.target as Node) &&
        inputRef.current && !inputRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  function handleSelect(sec: Security) {
    if (!existingSymbols.includes(sec.symbol)) {
      onAdd(sec.symbol, sec.hebrewName);
    }
    setQuery('');
    setOpen(false);
  }

  function handleFreeText() {
    const sym = query.trim().toUpperCase();
    if (sym && !existingSymbols.includes(sym)) {
      onAdd(sym, sym);
    }
    setQuery('');
    setOpen(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (!open) return;
    if (e.key === 'ArrowDown') {
      setHighlighted(h => Math.min(h + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      setHighlighted(h => Math.max(h - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (results[highlighted]) {
        handleSelect(results[highlighted]);
      } else {
        handleFreeText();
      }
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  }

  const categoryColors: Record<string, string> = {
    index: 'bg-blue-100 text-blue-700',
    bank: 'bg-green-100 text-green-700',
    'real-estate': 'bg-yellow-100 text-yellow-700',
    telecom: 'bg-purple-100 text-purple-700',
    tech: 'bg-indigo-100 text-indigo-700',
    energy: 'bg-orange-100 text-orange-700',
    pharma: 'bg-pink-100 text-pink-700',
    insurance: 'bg-teal-100 text-teal-700',
    food: 'bg-lime-100 text-lime-700',
    industrial: 'bg-gray-100 text-gray-700',
    etf: 'bg-cyan-100 text-cyan-700',
  };

  const categoryLabels: Record<string, string> = {
    index: 'מדד', bank: 'בנק', 'real-estate': 'נדל"ן', telecom: 'תקשורת',
    tech: 'טכנולוגיה', energy: 'אנרגיה', pharma: 'פארמה',
    insurance: 'ביטוח', food: 'מזון', industrial: 'תעשייה', etf: 'תעודת סל',
  };

  return (
    <div className="relative w-full max-w-md" dir="rtl">
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={e => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="חפש מדד, קרן, מניה או הכנס סימבול..."
          className="w-full px-4 py-3 pr-10 rounded-xl border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm placeholder-gray-400 transition"
        />
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
          🔍
        </span>
      </div>

      {open && (
        <div
          ref={dropdownRef}
          className="absolute top-full mt-1 w-full bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden"
          style={{ maxHeight: '340px', overflowY: 'auto' }}
        >
          {results.length === 0 && (
            <div className="px-4 py-3 text-sm text-gray-500 flex items-center gap-2">
              <span>לא נמצאו תוצאות.</span>
              {query.trim() && (
                <button
                  onClick={handleFreeText}
                  className="text-blue-600 underline hover:text-blue-800 font-medium"
                >
                  {`הוסף "${query.toUpperCase()}" ישירות`}
                </button>
              )}
            </div>
          )}

          {query.trim() && results.length > 0 && !results.find(r => r.symbol.toUpperCase() === query.toUpperCase()) && (
            <div className="border-b border-gray-100">
              <button
                onClick={handleFreeText}
                className="w-full px-4 py-2.5 text-right text-sm hover:bg-blue-50 flex items-center gap-2 transition"
              >
                <span className="text-blue-600 font-mono font-bold">{query.toUpperCase()}</span>
                <span className="text-gray-400 text-xs">הוסף סימבול מותאם אישית</span>
              </button>
            </div>
          )}

          {results.map((sec, idx) => {
            const isAdded = existingSymbols.includes(sec.symbol);
            return (
              <button
                key={sec.symbol}
                onClick={() => !isAdded && handleSelect(sec)}
                className={`w-full px-4 py-2.5 text-right flex items-center justify-between transition ${
                  idx === highlighted ? 'bg-blue-50' : 'hover:bg-gray-50'
                } ${isAdded ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className="flex flex-col items-start">
                  <span className="font-medium text-gray-800 text-sm">{sec.hebrewName}</span>
                  <span className="text-xs text-gray-400 font-mono">{sec.symbol}</span>
                </div>
                <div className="flex items-center gap-2">
                  {sec.niyarNumber && (
                    <span className="text-xs text-gray-400">{`ני"ע ${sec.niyarNumber}`}</span>
                  )}
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${categoryColors[sec.category]}`}>
                    {categoryLabels[sec.category]}
                  </span>
                  {isAdded && <span className="text-xs text-gray-400">✓ נוסף</span>}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
