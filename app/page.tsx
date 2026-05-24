'use client';

import { useState, useEffect, useCallback } from 'react';
import SearchBox from './components/SearchBox';
import FundCard, { COLORS } from './components/FundCard';
import ComparisonChart, { Period } from './components/ComparisonChart';
import StatsBar from './components/StatsBar';

interface QuoteData {
  symbol: string;
  shortName?: string;
  price?: number;
  change?: number;
  changePercent?: number;
  currency?: string;
  volume?: number;
  fiftyTwoWeekHigh?: number;
  fiftyTwoWeekLow?: number;
  error?: string;
}

interface HistoryPoint {
  date: string;
  close: number;
}

interface SeriesData {
  symbol: string;
  hebrewName: string;
  color: string;
  data: HistoryPoint[];
}

const DEFAULT_SYMBOLS = [
  { symbol: '^TA35', name: 'ת"א 35' },
  { symbol: 'SPY', name: 'S&P 500' },
];

export default function HomePage() {
  const [watchlist, setWatchlist] = useState<{ symbol: string; name: string }[]>(DEFAULT_SYMBOLS);
  const [quotes, setQuotes] = useState<Record<string, QuoteData | null>>({});
  const [histories, setHistories] = useState<Record<string, HistoryPoint[]>>({});
  const [quoteLoading, setQuoteLoading] = useState<Record<string, boolean>>({});
  const [historyLoading, setHistoryLoading] = useState(false);
  const [period, setPeriod] = useState<Period>('1y');
  const [normalized, setNormalized] = useState(true);

  const loadQuote = useCallback(async (symbol: string) => {
    setQuoteLoading(prev => ({ ...prev, [symbol]: true }));
    try {
      const res = await fetch(`/api/quote?symbol=${encodeURIComponent(symbol)}`);
      const data = await res.json();
      setQuotes(prev => ({ ...prev, [symbol]: data }));
    } catch {
      setQuotes(prev => ({ ...prev, [symbol]: { symbol, error: 'שגיאה בטעינת נתונים' } }));
    } finally {
      setQuoteLoading(prev => ({ ...prev, [symbol]: false }));
    }
  }, []);

  const loadHistory = useCallback(async (symbol: string, p: Period) => {
    try {
      const res = await fetch(`/api/history?symbol=${encodeURIComponent(symbol)}&period=${p}`);
      const data = await res.json();
      if (data.data) {
        setHistories(prev => ({ ...prev, [`${symbol}_${p}`]: data.data }));
      }
    } catch {
      // silently fail for history
    }
  }, []);

  useEffect(() => {
    watchlist.forEach(item => {
      if (!quotes[item.symbol]) {
        loadQuote(item.symbol);
      }
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [watchlist]);

  useEffect(() => {
    setHistoryLoading(true);
    const promises = watchlist.map(item => loadHistory(item.symbol, period));
    Promise.all(promises).finally(() => setHistoryLoading(false));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [watchlist, period]);

  function addSymbol(symbol: string, name: string) {
    setWatchlist(prev => {
      if (prev.find(p => p.symbol === symbol)) return prev;
      return [...prev, { symbol, name }];
    });
  }

  function removeSymbol(symbol: string) {
    setWatchlist(prev => prev.filter(p => p.symbol !== symbol));
    setQuotes(prev => { const n = { ...prev }; delete n[symbol]; return n; });
  }

  function refreshAll() {
    watchlist.forEach(item => loadQuote(item.symbol));
  }

  const colorMap: Record<string, string> = {};
  watchlist.forEach((item, idx) => {
    colorMap[item.symbol] = COLORS[idx % COLORS.length];
  });

  const nameMap: Record<string, string> = {};
  watchlist.forEach(item => { nameMap[item.symbol] = item.name; });

  const chartSeries: SeriesData[] = watchlist
    .map(item => ({
      symbol: item.symbol,
      hebrewName: item.name,
      color: colorMap[item.symbol],
      data: histories[`${item.symbol}_${period}`] || [],
    }))
    .filter(s => s.data.length > 0);

  return (
    <main className="min-h-screen bg-gray-50" dir="rtl">
      <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📊</span>
            <div>
              <h1 className="font-bold text-gray-800 text-lg leading-tight">מעקב מדדים</h1>
              <p className="text-xs text-gray-400">בורסה תל אביב ושווקים עולמיים</p>
            </div>
          </div>
          <SearchBox
            onAdd={addSymbol}
            existingSymbols={watchlist.map(w => w.symbol)}
          />
          <button
            onClick={refreshAll}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-100 transition"
            title="רענן נתונים"
          >
            <span>🔄</span>
            <span className="hidden sm:inline">רענן</span>
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        <StatsBar quotes={quotes} names={nameMap} colors={colorMap} />

        {watchlist.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {watchlist.map(item => (
              <FundCard
                key={item.symbol}
                symbol={item.symbol}
                hebrewName={item.name}
                quote={quotes[item.symbol] ?? null}
                loading={quoteLoading[item.symbol] ?? false}
                error={quotes[item.symbol]?.error}
                color={colorMap[item.symbol]}
                onRemove={() => removeSymbol(item.symbol)}
              />
            ))}
          </div>
        )}

        <ComparisonChart
          series={chartSeries}
          period={period}
          onPeriodChange={setPeriod}
          normalized={normalized}
          onNormalizedChange={setNormalized}
          loading={historyLoading}
        />

        {watchlist.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <span className="text-6xl mb-4">🔍</span>
            <h2 className="text-xl font-bold text-gray-700 mb-2">אין מדדים לעקוב</h2>
            <p className="text-gray-400 text-sm max-w-sm">
              השתמש בחיפוש למעלה כדי להוסיף מדדים, קרנות מחקות, מניות ישראליות או אמריקאיות
            </p>
          </div>
        )}

        <footer className="text-center text-xs text-gray-300 pb-4 pt-2">
          נתונים מ-Yahoo Finance • מתעדכן כל 5 דקות • לא ייעוץ השקעות
        </footer>
      </div>
    </main>
  );
}
