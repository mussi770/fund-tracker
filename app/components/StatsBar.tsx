'use client';

interface QuoteData {
  symbol: string;
  shortName?: string;
  changePercent?: number;
  price?: number;
  currency?: string;
}

interface Props {
  quotes: Record<string, QuoteData | null>;
  names: Record<string, string>;
  colors: Record<string, string>;
}

export default function StatsBar({ quotes, names, colors }: Props) {
  const entries = Object.entries(quotes)
    .filter(([, q]) => q?.changePercent !== undefined) as [string, QuoteData][];

  if (entries.length < 2) return null;

  const sorted = [...entries].sort(
    (a, b) => (b[1].changePercent ?? 0) - (a[1].changePercent ?? 0)
  );

  const best = sorted[0];
  const worst = sorted[sorted.length - 1];
  const spread = (best[1].changePercent ?? 0) - (worst[1].changePercent ?? 0);

  function formatPct(n?: number) {
    if (n === undefined) return '—';
    return `${n >= 0 ? '+' : ''}${n.toFixed(2)}%`;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" dir="rtl">
      <div className="bg-green-50 border border-green-100 rounded-2xl p-4 flex items-center gap-3">
        <span className="text-2xl">🏆</span>
        <div>
          <p className="text-xs text-green-600 font-medium">ביצועים הטובים ביותר</p>
          <p className="font-bold text-gray-800 text-sm" style={{ color: colors[best[0]] }}>
            {names[best[0]] || best[0]}
          </p>
          <p className="text-green-700 font-bold">{formatPct(best[1].changePercent)}</p>
        </div>
      </div>

      <div className="bg-red-50 border border-red-100 rounded-2xl p-4 flex items-center gap-3">
        <span className="text-2xl">📉</span>
        <div>
          <p className="text-xs text-red-600 font-medium">ביצועים הגרועים ביותר</p>
          <p className="font-bold text-gray-800 text-sm" style={{ color: colors[worst[0]] }}>
            {names[worst[0]] || worst[0]}
          </p>
          <p className="text-red-700 font-bold">{formatPct(worst[1].changePercent)}</p>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 flex items-center gap-3">
        <span className="text-2xl">↔️</span>
        <div>
          <p className="text-xs text-blue-600 font-medium">פיזור (Spread)</p>
          <p className="text-sm text-gray-500">
            מהטוב לרע ביותר
          </p>
          <p className="text-blue-700 font-bold">{spread.toFixed(2)}%</p>
        </div>
      </div>
    </div>
  );
}
