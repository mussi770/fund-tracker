'use client';

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer
} from 'recharts';

export type Period = '1mo' | '6mo' | '1y' | '2y' | '5y';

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

interface Props {
  series: SeriesData[];
  period: Period;
  onPeriodChange: (p: Period) => void;
  normalized: boolean;
  onNormalizedChange: (v: boolean) => void;
  loading: boolean;
}

const PERIODS: { value: Period; label: string }[] = [
  { value: '1mo', label: 'חודש' },
  { value: '6mo', label: '6 חודשים' },
  { value: '1y', label: 'שנה' },
  { value: '2y', label: '2 שנים' },
  { value: '5y', label: '5 שנים' },
];

function mergeByDate(series: SeriesData[], normalized: boolean) {
  const dateMap = new Map<string, Record<string, number>>();

  series.forEach(s => {
    const base = s.data[0]?.close ?? 1;
    s.data.forEach(pt => {
      const entry = dateMap.get(pt.date) ?? {};
      entry[s.symbol] = normalized ? (pt.close / base) * 100 : pt.close;
      dateMap.set(pt.date, entry);
    });
  });

  return Array.from(dateMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, vals]) => ({ date, ...vals }));
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('he-IL', { day: '2-digit', month: '2-digit', year: '2-digit' });
}

function CustomTooltip({ active, payload, label, normalized }: {
  active?: boolean;
  payload?: Array<{ color: string; name: string; value: number }>;
  label?: string;
  normalized: boolean;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-3 text-right" dir="rtl">
      <p className="text-xs text-gray-500 mb-2">{label ? formatDate(label) : ''}</p>
      {payload.map(item => (
        <div key={item.name} className="flex items-center gap-2 text-sm">
          <span style={{ color: item.color }}>●</span>
          <span className="text-gray-600">{item.name}:</span>
          <span className="font-bold" style={{ color: item.color }}>
            {normalized
              ? `${item.value.toFixed(2)}`
              : item.value.toLocaleString('he-IL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
            }
            {normalized ? '' : ''}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function ComparisonChart({ series, period, onPeriodChange, normalized, onNormalizedChange, loading }: Props) {
  const merged = mergeByDate(series, normalized);

  const tickFormatter = (val: number) =>
    normalized ? val.toFixed(1) : val >= 1000
      ? `${(val / 1000).toFixed(0)}K`
      : val.toFixed(0);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4" dir="rtl">
      {/* Controls */}
      <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
        <div className="flex items-center gap-1.5">
          {PERIODS.map(p => (
            <button
              key={p.value}
              onClick={() => onPeriodChange(p.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                period === p.value
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => onNormalizedChange(true)}
            className={`px-3 py-1 rounded-md text-xs font-medium transition ${
              normalized ? 'bg-white shadow-sm text-gray-800' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            מנורמל (בסיס 100)
          </button>
          <button
            onClick={() => onNormalizedChange(false)}
            className={`px-3 py-1 rounded-md text-xs font-medium transition ${
              !normalized ? 'bg-white shadow-sm text-gray-800' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            מחיר מוחלט
          </button>
        </div>
      </div>

      {/* Chart */}
      {loading && (
        <div className="flex items-center justify-center h-64">
          <div className="flex flex-col items-center gap-3">
            <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full" />
            <p className="text-sm text-gray-400">טוען נתונים...</p>
          </div>
        </div>
      )}

      {!loading && series.length === 0 && (
        <div className="flex items-center justify-center h-64 text-gray-400">
          <div className="text-center">
            <p className="text-4xl mb-2">📈</p>
            <p className="text-sm">הוסף מדדים או קרנות כדי לראות את הגרף</p>
          </div>
        </div>
      )}

      {!loading && series.length > 0 && merged.length > 0 && (
        <ResponsiveContainer width="100%" height={380}>
          <LineChart data={merged} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              dataKey="date"
              tickFormatter={formatDate}
              tick={{ fontSize: 11, fill: '#9CA3AF' }}
              axisLine={false}
              tickLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              tickFormatter={tickFormatter}
              tick={{ fontSize: 11, fill: '#9CA3AF' }}
              axisLine={false}
              tickLine={false}
              width={55}
            />
            <Tooltip
              content={<CustomTooltip normalized={normalized} />}
            />
            <Legend
              formatter={(value) => {
                const s = series.find(s => s.symbol === value);
                return s ? s.hebrewName : value;
              }}
              wrapperStyle={{ fontSize: '12px', paddingTop: '12px', direction: 'rtl' }}
            />
            {series.map(s => (
              <Line
                key={s.symbol}
                type="monotone"
                dataKey={s.symbol}
                stroke={s.color}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, strokeWidth: 0 }}
                name={s.symbol}
                connectNulls
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      )}

      {normalized && series.length > 0 && (
        <p className="text-xs text-gray-400 text-center mt-2">
          גרף מנורמל — כל נייר ערך מתחיל מ-100 בתחילת התקופה
        </p>
      )}
    </div>
  );
}
