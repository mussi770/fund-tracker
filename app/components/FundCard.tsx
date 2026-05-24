'use client';

interface QuoteData {
  symbol: string;
  shortName?: string;
  price?: number;
  change?: number;
  changePercent?: number;
  currency?: string;
  fiftyTwoWeekHigh?: number;
  fiftyTwoWeekLow?: number;
  volume?: number;
}

interface Props {
  symbol: string;
  hebrewName: string;
  quote: QuoteData | null;
  loading: boolean;
  error?: string;
  color: string;
  onRemove: () => void;
}

const COLORS = [
  '#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6',
  '#06B6D4', '#EC4899', '#14B8A6', '#F97316', '#84CC16',
];

export { COLORS };

function formatNumber(n: number, currency?: string): string {
  const formatted = n.toLocaleString('he-IL', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return currency === 'USD' ? `$${formatted}` : `₪${formatted}`;
}

function formatVolume(v?: number): string {
  if (!v) return '—';
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}M`;
  if (v >= 1_000) return `${(v / 1_000).toFixed(0)}K`;
  return v.toString();
}

export default function FundCard({ symbol, hebrewName, quote, loading, error, color, onRemove }: Props) {
  const isPositive = (quote?.changePercent ?? 0) >= 0;

  return (
    <div
      className="relative bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex flex-col gap-2 transition hover:shadow-md"
      style={{ borderTop: `4px solid ${color}` }}
      dir="rtl"
    >
      <button
        onClick={onRemove}
        className="absolute top-2 left-2 text-gray-300 hover:text-red-400 transition text-lg leading-none"
        title="הסר"
        aria-label="הסר"
      >
        ×
      </button>

      <div className="flex items-start justify-between">
        <div>
          <p className="font-bold text-gray-800 text-sm leading-tight">{hebrewName}</p>
          <p className="text-xs text-gray-400 font-mono mt-0.5">{symbol}</p>
        </div>
        <div
          className="w-3 h-3 rounded-full mt-1 flex-shrink-0"
          style={{ backgroundColor: color }}
        />
      </div>

      {loading && (
        <div className="flex items-center gap-2 mt-1">
          <div className="animate-pulse flex gap-2">
            <div className="h-7 w-20 bg-gray-200 rounded" />
            <div className="h-7 w-16 bg-gray-200 rounded" />
          </div>
        </div>
      )}

      {error && !loading && (
        <p className="text-xs text-red-500 mt-1">{error}</p>
      )}

      {!loading && !error && quote && (
        <>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-bold text-gray-900">
              {quote.price !== undefined ? formatNumber(quote.price, quote.currency) : '—'}
            </span>
            <span
              className={`text-sm font-semibold px-2 py-0.5 rounded-full ${
                isPositive
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {isPositive ? '▲' : '▼'}{' '}
              {quote.changePercent !== undefined
                ? `${Math.abs(quote.changePercent).toFixed(2)}%`
                : '—'}
            </span>
          </div>

          <div className="flex gap-4 text-xs text-gray-500 mt-1">
            <span>
              שינוי:{' '}
              <span className={isPositive ? 'text-green-600' : 'text-red-600'}>
                {quote.change !== undefined
                  ? (isPositive ? '+' : '') + formatNumber(quote.change, quote.currency)
                  : '—'}
              </span>
            </span>
            <span>מחזור: {formatVolume(quote.volume)}</span>
          </div>

          {(quote.fiftyTwoWeekHigh || quote.fiftyTwoWeekLow) && (
            <div className="text-xs text-gray-400 border-t border-gray-50 pt-2">
              52 שבועות:{' '}
              <span className="text-gray-600">
                {quote.fiftyTwoWeekLow !== undefined ? formatNumber(quote.fiftyTwoWeekLow, quote.currency) : '—'}
                {' — '}
                {quote.fiftyTwoWeekHigh !== undefined ? formatNumber(quote.fiftyTwoWeekHigh, quote.currency) : '—'}
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
}
