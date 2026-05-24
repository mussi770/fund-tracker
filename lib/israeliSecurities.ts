export interface Security {
  symbol: string;       // Yahoo Finance symbol
  hebrewName: string;
  englishName: string;
  niyarNumber?: string; // ני"ע number
  category: 'index' | 'bank' | 'real-estate' | 'telecom' | 'energy' | 'pharma' | 'tech' | 'etf' | 'insurance' | 'food' | 'industrial';
  currency: 'ILS' | 'USD';
}

export const ISRAELI_SECURITIES: Security[] = [
  // Indices
  { symbol: '^TA35', hebrewName: 'ת"א 35', englishName: 'Tel Aviv 35', category: 'index', currency: 'ILS' },
  { symbol: '^TA90', hebrewName: 'ת"א 90', englishName: 'Tel Aviv 90', category: 'index', currency: 'ILS' },
  { symbol: '^TA125', hebrewName: 'ת"א 125', englishName: 'Tel Aviv 125', category: 'index', currency: 'ILS' },
  { symbol: '^TAFIN', hebrewName: 'ת"א פיננסים', englishName: 'Tel Aviv Financials', category: 'index', currency: 'ILS' },
  { symbol: '^TAREAL', hebrewName: 'ת"א נדל"ן', englishName: 'Tel Aviv Real Estate', category: 'index', currency: 'ILS' },
  { symbol: '^TATECH', hebrewName: 'ת"א טכנולוגיה', englishName: 'Tel Aviv Technology', category: 'index', currency: 'ILS' },

  // Banks
  { symbol: 'LUMI.TA', hebrewName: 'בנק לאומי', englishName: 'Bank Leumi', niyarNumber: '604611', category: 'bank', currency: 'ILS' },
  { symbol: 'POLI.TA', hebrewName: 'בנק הפועלים', englishName: 'Bank Hapoalim', niyarNumber: '662577', category: 'bank', currency: 'ILS' },
  { symbol: 'MZTF.TA', hebrewName: 'מזרחי-טפחות', englishName: 'Mizrahi Tefahot Bank', niyarNumber: '695437', category: 'bank', currency: 'ILS' },
  { symbol: 'DSCT.TA', hebrewName: 'בנק דיסקונט', englishName: 'Bank Discount', niyarNumber: '622033', category: 'bank', currency: 'ILS' },
  { symbol: 'FIBI.TA', hebrewName: 'הבינלאומי', englishName: 'First International Bank', niyarNumber: '613370', category: 'bank', currency: 'ILS' },

  // Real Estate
  { symbol: 'AZRG.TA', hebrewName: 'אזריאלי', englishName: 'Azrieli Group', niyarNumber: '1101694', category: 'real-estate', currency: 'ILS' },
  { symbol: 'AMOT.TA', hebrewName: 'עמות', englishName: 'Amot Investments', niyarNumber: '911770', category: 'real-estate', currency: 'ILS' },
  { symbol: 'BIGA.TA', hebrewName: 'ביג', englishName: 'BIG Shopping Centers', niyarNumber: '1127150', category: 'real-estate', currency: 'ILS' },
  { symbol: 'ELCO.TA', hebrewName: 'אלקו', englishName: 'Elco Holdings', niyarNumber: '357010', category: 'real-estate', currency: 'ILS' },
  { symbol: 'GEV.TA', hebrewName: 'גב-ים', englishName: 'Gav-Yam', niyarNumber: '239018', category: 'real-estate', currency: 'ILS' },

  // Telecom & Tech
  { symbol: 'BEZQ.TA', hebrewName: 'בזק', englishName: 'Bezeq', niyarNumber: '431285', category: 'telecom', currency: 'ILS' },
  { symbol: 'CELLM.TA', hebrewName: 'סלקום', englishName: 'Cellcom', niyarNumber: '497256', category: 'telecom', currency: 'ILS' },
  { symbol: 'PTNR.TA', hebrewName: 'פרטנר', englishName: 'Partner Communications', niyarNumber: '465977', category: 'telecom', currency: 'ILS' },
  { symbol: 'NICE.TA', hebrewName: 'נייס', englishName: 'NICE Systems', niyarNumber: '575571', category: 'tech', currency: 'ILS' },
  { symbol: 'CHKP.TA', hebrewName: 'צ\'ק פוינט', englishName: 'Check Point Software', niyarNumber: '1082671', category: 'tech', currency: 'ILS' },

  // Energy & Chemicals
  { symbol: 'ICL.TA', hebrewName: 'כימיקלים לישראל', englishName: 'ICL Group', niyarNumber: '1221172', category: 'energy', currency: 'ILS' },
  { symbol: 'DLEKG.TA', hebrewName: 'דלק קבוצה', englishName: 'Delek Group', niyarNumber: '467312', category: 'energy', currency: 'ILS' },
  { symbol: 'ISRAS.TA', hebrewName: 'ישראמקו', englishName: 'Isramco', niyarNumber: '232504', category: 'energy', currency: 'ILS' },
  { symbol: 'NVPT.TA', hebrewName: 'נובה', englishName: 'Nova Measuring Instruments', niyarNumber: '1127903', category: 'tech', currency: 'ILS' },

  // Pharma & Healthcare
  { symbol: 'TEVA.TA', hebrewName: 'טבע', englishName: 'Teva Pharmaceutical', niyarNumber: '640267', category: 'pharma', currency: 'ILS' },
  { symbol: 'PMCN.TA', hebrewName: 'פריגו', englishName: 'Perrigo', category: 'pharma', currency: 'ILS' },

  // Insurance & Finance
  { symbol: 'MIGDL.TA', hebrewName: 'מגדל', englishName: 'Migdal Insurance', niyarNumber: '662569', category: 'insurance', currency: 'ILS' },
  { symbol: 'PHOE1.TA', hebrewName: 'הפניקס', englishName: 'Phoenix Holdings', niyarNumber: '619314', category: 'insurance', currency: 'ILS' },
  { symbol: 'IDBH.TA', hebrewName: 'אי.די.בי', englishName: 'IDB Holdings', category: 'industrial', currency: 'ILS' },

  // Food & Consumer
  { symbol: 'OSEM.TA', hebrewName: 'אסם', englishName: 'Osem Investments', niyarNumber: '311571', category: 'food', currency: 'ILS' },
  { symbol: 'SANO.TA', hebrewName: 'שנהב', englishName: 'Sano Bruno\'s Enterprises', category: 'food', currency: 'ILS' },
  { symbol: 'SUPER.TA', hebrewName: 'שופרסל', englishName: 'Shufersal', niyarNumber: '757229', category: 'food', currency: 'ILS' },

  // Israeli ETFs (קסם, מיטב, הראל)
  { symbol: '1159235.TA', hebrewName: 'קסם ת"א 35', englishName: 'Kesem TA-35 ETF', niyarNumber: '1159235', category: 'etf', currency: 'ILS' },
  { symbol: '1159250.TA', hebrewName: 'קסם ת"א 90', englishName: 'Kesem TA-90 ETF', niyarNumber: '1159250', category: 'etf', currency: 'ILS' },
  { symbol: '1159276.TA', hebrewName: 'קסם ת"א 125', englishName: 'Kesem TA-125 ETF', niyarNumber: '1159276', category: 'etf', currency: 'ILS' },
  { symbol: '5118317.TA', hebrewName: 'מיטב ת"א 35', englishName: 'Meitav TA-35 ETF', niyarNumber: '5118317', category: 'etf', currency: 'ILS' },
  { symbol: '5122897.TA', hebrewName: 'הראל ת"א 35', englishName: 'Harel TA-35 ETF', niyarNumber: '5122897', category: 'etf', currency: 'ILS' },
  { symbol: '1150184.TA', hebrewName: 'קסם S&P 500', englishName: 'Kesem S&P 500 ETF', niyarNumber: '1150184', category: 'etf', currency: 'ILS' },
  { symbol: '5120008.TA', hebrewName: 'מיטב S&P 500', englishName: 'Meitav S&P 500 ETF', niyarNumber: '5120008', category: 'etf', currency: 'ILS' },
];

// US ETFs and Indices
export const US_SECURITIES: Security[] = [
  { symbol: 'SPY', hebrewName: 'S&P 500', englishName: 'SPDR S&P 500 ETF', category: 'index', currency: 'USD' },
  { symbol: 'QQQ', hebrewName: 'נאסד"ק 100', englishName: 'Invesco QQQ (Nasdaq 100)', category: 'index', currency: 'USD' },
  { symbol: 'DIA', hebrewName: 'דאו ג\'ונס', englishName: 'SPDR Dow Jones ETF', category: 'index', currency: 'USD' },
  { symbol: 'IWM', hebrewName: 'ראסל 2000', englishName: 'iShares Russell 2000 ETF', category: 'index', currency: 'USD' },
  { symbol: 'VTI', hebrewName: 'שוק US מלא', englishName: 'Vanguard Total Stock Market', category: 'index', currency: 'USD' },
  { symbol: 'GLD', hebrewName: 'זהב', englishName: 'SPDR Gold Shares', category: 'index', currency: 'USD' },
  { symbol: 'TLT', hebrewName: 'אג"ח ארה"ב', englishName: 'iShares 20+ Year Treasury', category: 'index', currency: 'USD' },
  { symbol: '^GSPC', hebrewName: 'S&P 500 מדד', englishName: 'S&P 500 Index', category: 'index', currency: 'USD' },
  { symbol: '^IXIC', hebrewName: 'נאסד"ק מדד', englishName: 'NASDAQ Composite', category: 'index', currency: 'USD' },
  { symbol: '^DJI', hebrewName: 'דאו ג\'ונס מדד', englishName: 'Dow Jones Industrial Average', category: 'index', currency: 'USD' },
  { symbol: 'AAPL', hebrewName: 'אפל', englishName: 'Apple Inc.', category: 'tech', currency: 'USD' },
  { symbol: 'MSFT', hebrewName: 'מיקרוסופט', englishName: 'Microsoft Corp.', category: 'tech', currency: 'USD' },
  { symbol: 'NVDA', hebrewName: 'אנבידיה', englishName: 'NVIDIA Corp.', category: 'tech', currency: 'USD' },
  { symbol: 'AMZN', hebrewName: 'אמזון', englishName: 'Amazon.com Inc.', category: 'tech', currency: 'USD' },
  { symbol: 'GOOGL', hebrewName: 'גוגל', englishName: 'Alphabet Inc.', category: 'tech', currency: 'USD' },
  { symbol: 'TSLA', hebrewName: 'טסלה', englishName: 'Tesla Inc.', category: 'tech', currency: 'USD' },
];

export const ALL_SECURITIES = [...ISRAELI_SECURITIES, ...US_SECURITIES];

export function findByNiyarNumber(niyarNum: string): Security | undefined {
  return ISRAELI_SECURITIES.find(s => s.niyarNumber === niyarNum);
}

export function searchSecurities(query: string): Security[] {
  const q = query.toLowerCase().trim();
  if (!q) return ALL_SECURITIES.slice(0, 20);

  // Check for ני"ע number match first
  const byNiyar = findByNiyarNumber(query);
  if (byNiyar) return [byNiyar];

  return ALL_SECURITIES.filter(s =>
    s.symbol.toLowerCase().includes(q) ||
    s.hebrewName.includes(query) ||
    s.englishName.toLowerCase().includes(q) ||
    (s.niyarNumber && s.niyarNumber.includes(q))
  ).slice(0, 15);
}
