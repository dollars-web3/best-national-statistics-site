// China in Figures — verified data only.
// Headline 2024 figures: National Bureau of Statistics of China (NBS),
// "Statistical Communiqué of the People's Republic of China on the 2024
// National Economic and Social Development" (published 28 Feb 2025).
// Time series 2013–2024: World Bank, World Development Indicators (WDI),
// retrieved November 2026. Provincial GDP 2024: provincial statistics
// bureaus via NBS regional releases (preliminary, current prices).
// Anything that could not be verified against one of these sources is
// deliberately left out.

export const YEARS = [2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// ---- World Bank WDI series (2013–2024) ----
export const WB = {
  // GDP, current US$ billions (NY.GDP.MKTP.CD)
  gdpUsdBn: [9743.1, 10674.5, 11280.8, 11456.0, 12537.6, 14147.8, 14560.2, 14996.4, 18201.7, 18316.8, 18270.4, 18729.7],
  // GDP per capita, current US$ (NY.GDP.PCAP.CD)
  gdpPcUsd: [7147, 7781, 8175, 8255, 8980, 10086, 10343, 10627, 12887, 12971, 12951, 13293],
  // Real GDP growth, % (NY.GDP.MKTP.KD.ZG)
  gdpGrowth: [7.78, 7.46, 6.98, 6.77, 6.89, 6.76, 6.07, 2.34, 8.57, 3.13, 5.42, 4.96],
  // Total population, millions (SP.POP.TOTL)
  populationM: [1363.2, 1371.9, 1379.9, 1387.8, 1396.2, 1402.8, 1407.7, 1411.1, 1412.4, 1412.2, 1410.7, 1409.0],
  // CPI inflation, annual % (FP.CPI.TOTL.ZG)
  cpi: [2.62, 1.92, 1.44, 2.0, 1.59, 2.07, 2.9, 2.42, 0.98, 1.97, 0.23, 0.22],
  // Life expectancy at birth, years (SP.DYN.LE00.IN)
  lifeExp: [76.45, 76.71, 76.97, 77.21, 77.23, 77.71, 77.94, 78.02, 78.12, 78.2, 77.95, 78.02],
};

// ---- NBS 2024 headline indicators (Statistical Communiqué 2024) ----
export const NBS2024 = {
  gdpCnyBn: 134908.4, // ¥ billion (1,349,084 亿元)
  gdpGrowthPct: 5.0,
  gdpPerCapitaCny: 95749,
  populationM: 1408.28,
  populationChangeM: -1.39,
  urbanPopulationM: 943.5,
  ruralPopulationM: 464.78,
  urbanizationPct: 67.0,
  urbanizationDeltaPp: 0.84,
  birthsM: 9.54,
  birthRatePermille: 6.77,
  deathsM: 10.93,
  deathRatePermille: 7.76,
  naturalGrowthPermille: -0.99,
  malePct: 51.1,
  femalePct: 48.9,
  age16to59Pct: 60.9,
  age60plusPct: 22.0,
  age65plusPct: 15.6,
  employedM: 734.39,
  urbanEmployedM: 473.45,
  urbanEmployedSharePct: 64.5,
  newUrbanJobsM: 12.56,
  surveyedUnemploymentPct: 5.1,
  migrantWorkersM: 299.73,
  disposableIncomeCny: 41314,
  disposableIncomeRealGrowthPct: 5.1,
  urbanIncomeCny: 54188,
  ruralIncomeCny: 23119,
  medianIncomeCny: 34707,
  consumptionExpenditureCny: 28227,
  engelPct: 29.8,
  incomeQuintilesCny: [9542, 21608, 33925, 53359, 98809],
  cpiPct: 0.2,
  coreCpiPct: 0.5,
  ppiPct: -2.2,
  retailSalesCnyBn: 48789.5,
  retailGrowthPct: 3.5,
  faiCnyBn: 51437.4,
  faiGrowthPct: 3.2,
  faiExRealEstatePct: 7.2,
  infraInvestmentPct: 4.4,
  manufacturingInvestmentPct: 9.2,
  realEstateInvestmentPct: -10.6,
  industryVaGrowthPct: 5.8,
  servicesVaGrowthPct: 5.0,
  grainOutputMt: 706.5,
  grainGrowthPct: 1.6,
  tradeTotalCnyBn: 43846.8,
  tradeGrowthPct: 5.0,
  exportsCnyBn: 25454.5,
  exportsGrowthPct: 7.1,
  importsCnyBn: 18392.3,
  importsGrowthPct: 2.3,
  tradeSurplusCnyBn: 7062.2, // exports − imports
  briTradeSharePct: 50.3,
  briTradeGrowthPct: 6.4,
  machineryExportSharePct: 59.4,
  machineryExportGrowthPct: 8.7,
};

// GDP by sector, 2024 (NBS): value added ¥ billion, share of GDP, real growth %
export const SECTORS2024 = [
  { name: 'Primary industry', cn: '第一产业 · farming, forestry & fishing', valueBn: 9141.4, sharePct: 6.8, growthPct: 3.5, color: '#5b8c5a' },
  { name: 'Secondary industry', cn: '第二产业 · industry & construction', valueBn: 49208.7, sharePct: 36.5, growthPct: 5.3, color: '#c8102e' },
  { name: 'Tertiary industry', cn: '第三产业 · services', valueBn: 76558.3, sharePct: 56.7, growthPct: 5.0, color: '#1d4e89' },
];

// Quarterly real GDP growth 2024, % year on year (NBS)
export const QUARTERS2024 = [
  { q: 'Q1', pct: 5.3 },
  { q: 'Q2', pct: 4.7 },
  { q: 'Q3', pct: 4.6 },
  { q: 'Q4', pct: 5.4 },
];

// CPI by category, 2024 change % (NBS)
export const CPI_CATEGORIES2024 = [
  { name: 'Other goods & services', pct: 3.8 },
  { name: 'Education, culture & recreation', pct: 1.5 },
  { name: 'Clothing', pct: 1.4 },
  { name: 'Health care', pct: 1.3 },
  { name: 'Household goods & services', pct: 0.5 },
  { name: 'Housing', pct: 0.1 },
  { name: 'Food, tobacco & alcohol', pct: -0.1 },
  { name: 'Transport & communication', pct: -1.9 },
];

// Four macro-regions, 2024 GDP ¥ billion and real growth % (NBS)
export const MACRO_REGIONS2024 = [
  { name: 'East', cn: '东部', gdpBn: 70235.6, growthPct: 5.0 },
  { name: 'Central', cn: '中部', gdpBn: 28715.6, growthPct: 5.0 },
  { name: 'West', cn: '西部', gdpBn: 28735.0, growthPct: 5.2 },
  { name: 'Northeast', cn: '东北', gdpBn: 6345.1, growthPct: 4.4 },
];

// Provincial GDP 2024 in ¥100 million units and real growth %.
// Source: provincial statistics bureaus, preliminary current-price figures.
export const PROVINCES2024 = [
  { name: 'Guangdong', cn: '广东', region: 'East', gdp: 141634, growth: 3.5 },
  { name: 'Jiangsu', cn: '江苏', region: 'East', gdp: 137008, growth: 5.8 },
  { name: 'Shandong', cn: '山东', region: 'East', gdp: 98566, growth: 5.7 },
  { name: 'Zhejiang', cn: '浙江', region: 'East', gdp: 90131, growth: 5.5 },
  { name: 'Sichuan', cn: '四川', region: 'West', gdp: 64697, growth: 5.7 },
  { name: 'Henan', cn: '河南', region: 'Central', gdp: 63590, growth: 5.1 },
  { name: 'Hubei', cn: '湖北', region: 'Central', gdp: 60013, growth: 5.8 },
  { name: 'Fujian', cn: '福建', region: 'East', gdp: 57761, growth: 5.5 },
  { name: 'Shanghai', cn: '上海', region: 'East', gdp: 53927, growth: 5.0 },
  { name: 'Hunan', cn: '湖南', region: 'Central', gdp: 53231, growth: 4.8 },
  { name: 'Anhui', cn: '安徽', region: 'Central', gdp: 50625, growth: 5.8 },
  { name: 'Beijing', cn: '北京', region: 'East', gdp: 49843, growth: 5.2 },
  { name: 'Hebei', cn: '河北', region: 'East', gdp: 47527, growth: 5.4 },
  { name: 'Shaanxi', cn: '陕西', region: 'West', gdp: 35539, growth: 5.3 },
  { name: 'Jiangxi', cn: '江西', region: 'Central', gdp: 34203, growth: 5.1 },
  { name: 'Liaoning', cn: '辽宁', region: 'Northeast', gdp: 32613, growth: 5.1 },
  { name: 'Chongqing', cn: '重庆', region: 'West', gdp: 32193, growth: 5.7 },
  { name: 'Yunnan', cn: '云南', region: 'West', gdp: 31534, growth: 3.3 },
  { name: 'Guangxi', cn: '广西', region: 'West', gdp: 28649, growth: 4.2 },
  { name: 'Inner Mongolia', cn: '内蒙古', region: 'West', gdp: 26315, growth: 5.8 },
  { name: 'Shanxi', cn: '山西', region: 'Central', gdp: 25495, growth: 2.3 },
  { name: 'Guizhou', cn: '贵州', region: 'West', gdp: 22667, growth: 5.3 },
  { name: 'Xinjiang', cn: '新疆', region: 'West', gdp: 20534, growth: 6.1 },
  { name: 'Tianjin', cn: '天津', region: 'East', gdp: 18024, growth: 5.1 },
  { name: 'Heilongjiang', cn: '黑龙江', region: 'Northeast', gdp: 16477, growth: 3.2 },
  { name: 'Jilin', cn: '吉林', region: 'Northeast', gdp: 14361, growth: 4.3 },
  { name: 'Gansu', cn: '甘肃', region: 'West', gdp: 13003, growth: 5.8 },
  { name: 'Hainan', cn: '海南', region: 'East', gdp: 7936, growth: 3.7 },
  { name: 'Ningxia', cn: '宁夏', region: 'West', gdp: 5503, growth: 5.4 },
  { name: 'Qinghai', cn: '青海', region: 'West', gdp: 3951, growth: 2.7 },
  { name: 'Tibet', cn: '西藏', region: 'West', gdp: 2765, growth: 6.3 },
];

export const SOURCES = [
  { name: 'National Bureau of Statistics of China — Statistical Communiqué on the 2024 National Economic and Social Development', note: 'All 2024 headline figures and sector, price, trade and regional data (published 28 Feb 2025).' },
  { name: 'World Bank — World Development Indicators', note: 'Annual series 2013–2024: GDP (current US$), GDP per capita, real growth, population, CPI inflation, life expectancy (retrieved Nov 2026).' },
  { name: 'Provincial statistics bureaus (via NBS regional releases)', note: 'Provincial GDP 2024 — preliminary figures at current prices; growth at constant prices.' },
];
