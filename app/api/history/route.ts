import { NextRequest, NextResponse } from 'next/server';
import yahooFinance from 'yahoo-finance2';

export const runtime = 'nodejs';

type Period = '1mo' | '6mo' | '1y' | '2y' | '5y';

function getStartDate(period: Period): Date {
  const now = new Date();
  switch (period) {
    case '1mo': { const d = new Date(now); d.setMonth(d.getMonth() - 1); return d; }
    case '6mo': { const d = new Date(now); d.setMonth(d.getMonth() - 6); return d; }
    case '1y':  { const d = new Date(now); d.setFullYear(d.getFullYear() - 1); return d; }
    case '2y':  { const d = new Date(now); d.setFullYear(d.getFullYear() - 2); return d; }
    case '5y':  { const d = new Date(now); d.setFullYear(d.getFullYear() - 5); return d; }
  }
}

export async function GET(req: NextRequest) {
  const symbol = req.nextUrl.searchParams.get('symbol');
  const periodParam = (req.nextUrl.searchParams.get('period') || '1y') as Period;

  if (!symbol) {
    return NextResponse.json({ error: 'חסר פרמטר symbol' }, { status: 400 });
  }

  const validPeriods: Period[] = ['1mo', '6mo', '1y', '2y', '5y'];
  const period = validPeriods.includes(periodParam) ? periodParam : '1y';

  try {
    const startDate = getStartDate(period);
    const result = await yahooFinance.historical(
      symbol,
      {
        period1: startDate,
        period2: new Date(),
        interval: period === '1mo' ? '1d' : '1wk',
      },
      { fetchOptions: { next: { revalidate: 300 } } as RequestInit }
    );

    // result is typed as HistoricalHistoryResult which extends Array
    const rows = Array.isArray(result) ? result : [];
    const data = rows.map((row: { date: Date; open?: number; high?: number; low?: number; close?: number; volume?: number }) => ({
      date: row.date.toISOString().split('T')[0],
      open: row.open,
      high: row.high,
      low: row.low,
      close: row.close,
      volume: row.volume,
    }));

    return NextResponse.json({ symbol, period, data }, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=60',
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'שגיאה לא ידועה';
    console.error(`History error for ${symbol}:`, message);
    return NextResponse.json(
      { error: `לא ניתן לטעון היסטוריה עבור ${symbol}: ${message}` },
      { status: 502 }
    );
  }
}
