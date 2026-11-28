// Angka Nusantara — data.js
// Every figure on this site comes from BPS — Statistics Indonesia (Badan Pusat
// Statistik), Indonesia's national statistics office. Each entry carries its
// source and reference period so a reader can trace it back to the official
// release. Figures are reproduced as published; rounding is BPS's own.

export const SOURCES = {
  census2020: 'BPS · Population Census 2020',
  projection2025: 'BPS · Population projection, mid-2025',
  nationalAccounts: 'BPS · National accounts (GDP)',
  prices: 'BPS · Consumer price statistics',
  trade: 'BPS · Foreign trade statistics',
  sakernas: 'BPS · National Labour Force Survey (Sakernas)',
  susenas: 'BPS · National Socio-Economic Survey (Susenas)',
  ipm: 'BPS · Human Development Index (IPM)',
};

export const HEADLINES = [
  {
    label: 'Population',
    value: '284,438,800',
    note: 'people, mid-2025 estimate — up 1.01% on mid-2024',
    source: SOURCES.projection2025,
    route: '#/people',
  },
  {
    label: 'Economic growth',
    value: '5.11%',
    note: 'GDP growth in 2025, back above the 5% mark',
    source: SOURCES.nationalAccounts,
    route: '#/economy',
  },
  {
    label: 'Inflation',
    value: '2.86%',
    note: 'year on year, October 2025 — inside the target band',
    source: SOURCES.prices,
    route: '#/economy',
  },
  {
    label: 'Poverty rate',
    value: '8.25%',
    note: 'September 2025 — the lowest in the series shown here',
    source: SOURCES.susenas,
    route: '#/jobs',
  },
];

// Population by census year, millions of people.
export const CENSUS_SERIES = [
  { year: 1961, millions: 97.08 },
  { year: 1971, millions: 119.2 },
  { year: 1980, millions: 147.5 },
  { year: 1990, millions: 179.4 },
  { year: 2000, millions: 206.3 },
  { year: 2010, millions: 237.6 },
  { year: 2020, millions: 270.2 },
];

// Age structure, Census 2020 (percent of population). Rounded to whole people
// out of 100 for the waffle: 23 + 71 + 6 = 100.
export const AGE_STRUCTURE = [
  { group: 'Aged 0–14', pct: 23.3, dots: 23, cls: 'age-young' },
  { group: 'Aged 15–64 (working age)', pct: 70.72, dots: 71, cls: 'age-work' },
  { group: 'Aged 65 and over', pct: 5.95, dots: 6, cls: 'age-old' },
];

export const PEOPLE_FACTS = [
  { label: 'Living in urban areas', value: '56.6%', source: SOURCES.census2020 },
  { label: 'Living on Java', value: '56.1%', source: SOURCES.census2020 },
  { label: 'Sex ratio', value: '102', note: 'men per 100 women', source: SOURCES.census2020 },
  { label: 'Census 2020 count', value: '270.20M', source: SOURCES.census2020 },
];

// Most populous provinces, Census 2020, millions.
export const TOP_PROVINCES = [
  { name: 'West Java', millions: 48.27 },
  { name: 'East Java', millions: 40.67 },
  { name: 'Central Java', millions: 36.52 },
  { name: 'North Sumatra', millions: 14.8 },
  { name: 'Banten', millions: 11.9 },
];

export const GDP = {
  level2024: 'Rp22,139.0 trillion',
  level2025: 'Rp23,821.1 trillion',
  perCapita2024: 'Rp78.6M · US$4,960.3',
  perCapita2025: 'Rp83.7M · US$5,083.4',
  source: SOURCES.nationalAccounts,
};

// Annual real GDP growth, percent.
export const GDP_GROWTH = [
  { year: 2019, pct: 5.02 },
  { year: 2020, pct: -2.07 },
  { year: 2021, pct: 3.7 },
  { year: 2022, pct: 5.31 },
  { year: 2023, pct: 5.05 },
  { year: 2024, pct: 5.03 },
  { year: 2025, pct: 5.11 },
];

// December year-on-year inflation, percent.
export const INFLATION_DEC = [
  { year: 2020, pct: 1.68 },
  { year: 2021, pct: 1.87 },
  { year: 2022, pct: 5.51 },
  { year: 2023, pct: 2.61 },
  { year: 2024, pct: 1.57 },
];

export const ECONOMY_FACTS = [
  { label: 'Inflation, Oct 2025', value: '2.86% y/y', note: '0.28% month on month · 2.10% year to date', source: SOURCES.prices },
  { label: 'Exports, Jan–Sep 2025', value: 'US$209.81B', note: 'up 8.14% year on year', source: SOURCES.trade },
  { label: 'Exports, Sep 2025', value: 'US$24.68B', note: 'imports US$20.34B the same month', source: SOURCES.trade },
  { label: "Farmers' terms of trade, Oct 2025", value: '124.33', note: 'index; above 100 means farm prices outran farm costs', source: SOURCES.prices },
];

export const LABOUR = {
  tptFeb2025: '4.76%',
  tptNov2025: '4.74%',
  employedNov2025: '147.91M',
  labourForceNov2025: '155.27M',
  participationNov2025: '70.95%',
  wageFeb2025: 'Rp3.09M / month',
  source: SOURCES.sakernas,
};

// Poverty rate, percent of population below the national poverty line.
export const POVERTY_TREND = [
  { period: 'Mar 2021', pct: 10.14 },
  { period: 'Mar 2022', pct: 9.54 },
  { period: 'Mar 2023', pct: 9.36 },
  { period: 'Sep 2024', pct: 8.57 },
  { period: 'Mar 2025', pct: 8.47 },
  { period: 'Sep 2025', pct: 8.25 },
];

export const WELFARE_FACTS = [
  { label: 'People in poverty, Sep 2025', value: '23.36M', note: '8.25% of the population', source: SOURCES.susenas },
  { label: 'Poverty line, Mar 2025', value: 'Rp609,160', note: 'per person per month', source: SOURCES.susenas },
  { label: 'Poverty, urban vs rural (Mar 2025)', value: '6.73% / 11.03%', source: SOURCES.susenas },
  { label: 'Extreme poverty, Mar 2025', value: '0.85%', source: SOURCES.susenas },
  { label: 'Gini ratio', value: '0.375 → 0.363', note: 'Mar 2025 → Sep 2025; lower means more equal spending', source: SOURCES.susenas },
];

// Human Development Index (IPM), 0–100 scale.
export const HDI_TREND = [
  { year: 2020, value: 72.81 },
  { year: 2022, value: 73.77 },
  { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
  { year: 2025, value: 75.9 },
];

export const HDI_COMPONENTS = [
  { label: 'Life expectancy at birth, 2025', value: '74.47 years', source: SOURCES.ipm },
  { label: 'Expected years of schooling, 2025', value: '13.30 years', source: SOURCES.ipm },
  { label: 'Mean years of schooling, 2025', value: '9.07 years', source: SOURCES.ipm },
  { label: 'Adjusted real expenditure per capita, 2025', value: 'Rp12.802M / year', source: SOURCES.ipm },
];

// Full figure register for the Sources & Methods page:
// [figure, value, source, reference period]
export const REGISTER = [
  ['Population, mid-2025 estimate', '284,438,800 (+1.01% y/y)', SOURCES.projection2025, 'Mid-2025'],
  ['Population, Census 2020', '270.20 million', SOURCES.census2020, 'Sep 2020'],
  ['Population, Census 1961', '97.08 million', SOURCES.census2020, '1961'],
  ['Age 0–14 share', '≈23.3%', SOURCES.census2020, '2020'],
  ['Age 15–64 share', '70.72%', SOURCES.census2020, '2020'],
  ['Age 65+ share', '5.95%', SOURCES.census2020, '2020'],
  ['Urban population share', '56.6%', SOURCES.census2020, '2020'],
  ['Java population share', '56.1%', SOURCES.census2020, '2020'],
  ['Sex ratio', '102 men per 100 women', SOURCES.census2020, '2020'],
  ['West Java population', '48.27 million', SOURCES.census2020, '2020'],
  ['East Java population', '40.67 million', SOURCES.census2020, '2020'],
  ['Central Java population', '36.52 million', SOURCES.census2020, '2020'],
  ['North Sumatra population', '14.80 million', SOURCES.census2020, '2020'],
  ['Banten population', '11.90 million', SOURCES.census2020, '2020'],
  ['GDP at current prices, 2024', 'Rp22,139.0 trillion', SOURCES.nationalAccounts, '2024'],
  ['GDP at current prices, 2025', 'Rp23,821.1 trillion', SOURCES.nationalAccounts, '2025'],
  ['GDP per capita, 2024', 'Rp78.6M (US$4,960.3)', SOURCES.nationalAccounts, '2024'],
  ['GDP per capita, 2025', 'Rp83.7M (US$5,083.4)', SOURCES.nationalAccounts, '2025'],
  ['GDP growth, 2019–2025', '5.02 · −2.07 · 3.70 · 5.31 · 5.05 · 5.03 · 5.11%', SOURCES.nationalAccounts, '2019–2025'],
  ['Inflation, Dec y/y 2020–2024', '1.68 · 1.87 · 5.51 · 2.61 · 1.57%', SOURCES.prices, 'Dec 2020–2024'],
  ['Inflation, Oct 2025', '2.86% y/y · 0.28% m/m · 2.10% ytd', SOURCES.prices, 'Oct 2025'],
  ['Exports, Jan–Sep 2025', 'US$209.81B (+8.14% y/y)', SOURCES.trade, 'Jan–Sep 2025'],
  ['Exports / imports, Sep 2025', 'US$24.68B / US$20.34B', SOURCES.trade, 'Sep 2025'],
  ["Farmers' terms of trade (NTP), Oct 2025", '124.33', SOURCES.prices, 'Oct 2025'],
  ['Open unemployment rate (TPT)', '4.76% (Feb 2025) · 4.74% (Nov 2025)', SOURCES.sakernas, '2025'],
  ['Employed persons, Nov 2025', '147.91 million', SOURCES.sakernas, 'Nov 2025'],
  ['Labour force, Nov 2025', '155.27 million', SOURCES.sakernas, 'Nov 2025'],
  ['Labour force participation, Nov 2025', '70.95%', SOURCES.sakernas, 'Nov 2025'],
  ['Average monthly wage, Feb 2025', 'Rp3.09 million', SOURCES.sakernas, 'Feb 2025'],
  ['Poverty rate trend', '10.14 (Mar 2021) → 8.25% (Sep 2025)', SOURCES.susenas, '2021–2025'],
  ['People in poverty, Sep 2025', '23.36 million', SOURCES.susenas, 'Sep 2025'],
  ['Poverty line, Mar 2025', 'Rp609,160 / person / month', SOURCES.susenas, 'Mar 2025'],
  ['Poverty, urban / rural, Mar 2025', '6.73% / 11.03%', SOURCES.susenas, 'Mar 2025'],
  ['Extreme poverty, Mar 2025', '0.85%', SOURCES.susenas, 'Mar 2025'],
  ['Gini ratio', '0.375 (Mar 2025) · 0.363 (Sep 2025)', SOURCES.susenas, '2025'],
  ['Human Development Index', '72.81 (2020) → 75.90 (2025)', SOURCES.ipm, '2020–2025'],
  ['Life expectancy, 2025', '74.47 years', SOURCES.ipm, '2025'],
  ['Expected schooling, 2025', '13.30 years', SOURCES.ipm, '2025'],
  ['Mean schooling, 2025', '9.07 years', SOURCES.ipm, '2025'],
  ['Adjusted real expenditure, 2025', 'Rp12.802M / person / year', SOURCES.ipm, '2025'],
];
