// Page views for China in Figures. All numbers come from data.js (verified
// NBS 2024 communiqué + World Bank WDI series); sources are named on the page.

import { YEARS, WB, NBS2024 as N, SECTORS2024, QUARTERS2024, CPI_CATEGORIES2024, MACRO_REGIONS2024, PROVINCES2024, SOURCES } from './data.js';
import { lineChart, barChart, donut, divergingBars, fmtInt, fmt1, fmtSigned } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const METRICS = {
  gdp: { label: 'GDP (US$ bn)', data: WB.gdpUsdBn, color: '#c8102e', fmt: (v) => fmtInt(v), note: 'Gross domestic product, current US$ billions.' },
  pc: { label: 'GDP per capita (US$)', data: WB.gdpPcUsd, color: '#1d4e89', fmt: (v) => fmtInt(v), note: 'GDP per capita, current US$.' },
  growth: { label: 'Real GDP growth (%)', data: WB.gdpGrowth, color: '#b8860b', fmt: (v) => fmt1(v), note: 'Annual real GDP growth, percent.' },
  pop: { label: 'Population (millions)', data: WB.populationM, color: '#2e7d32', fmt: (v) => fmt1(v), note: 'Total population, millions of people.' },
};

export function metricChart(key) {
  const m = METRICS[key];
  return lineChart({ labels: YEARS, values: m.data, color: m.color, fmt: m.fmt });
}

function kpi(label, value, unit, note, cls = '') {
  return `<div class="kpi ${cls}">
    <div class="k-label">${label}</div>
    <div class="k-value">${value}${unit ? ` <small>${unit}</small>` : ''}</div>
    <div class="k-note">${note}</div>
  </div>`;
}

function sectorDonut() {
  return donut({
    parts: SECTORS2024.map((s) => ({ label: s.name, value: s.sharePct, color: s.color })),
    centerTop: '¥134.91 tn',
    centerBottom: 'GDP · 2024',
  });
}

function sectorLegend() {
  return `<ul class="legend">${SECTORS2024.map((s) => `
    <li><span class="swatch" style="background:${s.color}"></span>
      <span><span class="l-name">${s.name}</span><span class="l-cn">${esc(s.cn)}</span></span>
      <span class="l-val"><b>${fmt1(s.sharePct)}%</b><br>¥${fmtInt(s.valueBn)} bn · ${fmtSigned(s.growthPct)}%</span>
    </li>`).join('')}</ul>`;
}

export function overview() {
  return `
  <div class="page-head">
    <p class="eyebrow">People's Republic of China · 2024 in review</p>
    <h1>China's national statistics, in one place</h1>
    <p class="lede">The headline numbers of the world's second-largest economy — population, output, jobs, incomes, prices and trade — taken straight from official releases, with the source of every figure named on the page.</p>
  </div>

  <div class="kpis">
    ${kpi('Population · end-2024', '1,408.28', 'million', `<b class="down">−1.39 million</b> in 2024 · births 9.54 m, deaths 10.93 m`, 'red')}
    ${kpi('GDP · 2024', '¥134.91', 'trillion', `<b>+5.0%</b> real growth · US$18.73 tn at market rates`)}
    ${kpi('GDP per capita · 2024', '¥95,749', '', `<b>+5.1%</b> on 2023 · US$13,293 (World Bank)`)}
    ${kpi('Urbanisation · end-2024', '67.00', '%', `<b>+0.84 pp</b> in a year · 943.5 m urban residents`, 'gold')}
    ${kpi('Disposable income per capita', '¥41,314', '', `<b>+5.1%</b> in real terms · median ¥34,707`)}
    ${kpi('Goods trade · 2024', '¥43.85', 'trillion', `<b>+5.0%</b> · exports ¥25.45 tn, imports ¥18.39 tn`, 'red')}
  </div>

  <section class="panel">
    <h2>The economy since 2013</h2>
    <p class="panel-sub">Pick an indicator — the chart redraws from the same World Bank series.</p>
    <div class="seg-control" role="group" aria-label="Chart indicator" id="ov-seg">
      ${Object.entries(METRICS).map(([k, m], i) => `<button type="button" data-metric="${k}" aria-pressed="${i === 0}">${m.label}</button>`).join('')}
    </div>
    <div class="chart-wrap" id="ov-chart">${metricChart('gdp')}</div>
    <p class="src">Source: <b>World Bank, World Development Indicators</b> (2013–2024). NBS reports 2024 GDP growth as +5.0% and 2023 as +5.2% on its own vintage; the Bank's series is used here for a consistent 12-year run.</p>
  </section>

  <div class="cols">
    <section class="panel">
      <h2>What the economy is made of</h2>
      <p class="panel-sub">Shares of GDP by industry, 2024 — services now produce well over half of all output.</p>
      ${sectorDonut()}
      ${sectorLegend()}
      <p class="src">Source: <b>NBS, Statistical Communiqué 2024</b> — value added at current prices; growth at constant prices.</p>
    </section>
    <section class="panel">
      <h2>2024 at a glance</h2>
      <p class="panel-sub">The year's other headline figures.</p>
      <div class="stat-list" style="grid-template-columns:1fr">
        <div class="row"><span class="s-name">People in employment</span><span class="s-val">734.39 <small>million</small></span></div>
        <div class="row"><span class="s-name">New urban jobs created</span><span class="s-val">12.56 <small>million</small></span></div>
        <div class="row"><span class="s-name">Surveyed urban unemployment (avg)</span><span class="s-val">5.1<small>%</small></span></div>
        <div class="row"><span class="s-name">Consumer prices (CPI)</span><span class="s-val">+0.2<small>%</small></span></div>
        <div class="row"><span class="s-name">Retail sales of consumer goods</span><span class="s-val">¥48.79 <small>tn · +3.5%</small></span></div>
        <div class="row"><span class="s-name">Fixed-asset investment</span><span class="s-val">¥51.44 <small>tn · +3.2%</small></span></div>
        <div class="row"><span class="s-name">Grain output</span><span class="s-val">706.5 <small>Mt · +1.6%</small></span></div>
        <div class="row"><span class="s-name">Life expectancy at birth</span><span class="s-val">78.0 <small>years</small></span></div>
      </div>
      <p class="src">Sources: <b>NBS Communiqué 2024</b>; life expectancy: <b>World Bank WDI</b>.</p>
    </section>
  </div>

  <div class="callout"><p><strong>Dig deeper:</strong> <a href="#/economy">Economy</a> for growth and investment, <a href="#/people">People &amp; Jobs</a> for incomes and employment, <a href="#/prices">Prices</a> for inflation in detail, <a href="#/trade">Trade</a> for exports and imports, and <a href="#/regions">Regions</a> for all 31 provinces ranked.</p></div>`;
}

export function economy() {
  return `
  <div class="page-head">
    <p class="eyebrow">Economy · 经济</p>
    <h1>Output, growth and demand</h1>
    <p class="lede">China's GDP reached ¥134.91 trillion in 2024 (US$18.73 trillion), growing 5.0% in real terms. Industry and construction still account for more than a third of output, but services drive the total.</p>
  </div>

  <section class="panel">
    <h2>Real GDP growth, 2013–2024</h2>
    <p class="panel-sub">Annual growth at constant prices, percent. The 2020 pandemic dip and the 2021 rebound stand out against a gradual glide from near 8% to about 5%.</p>
    ${lineChart({ labels: YEARS, values: WB.gdpGrowth, color: '#b8860b', fmt: (v) => fmt1(v), unit: '%' })}
    <p class="src">Source: <b>World Bank WDI</b> (NY.GDP.MKTP.KD.ZG). NBS vintage: 2024 +5.0%, 2023 +5.2%.</p>
  </section>

  <div class="cols">
    <section class="panel">
      <h2>Growth through 2024</h2>
      <p class="panel-sub">Quarterly real GDP growth, year on year — the year ended stronger than it began.</p>
      ${barChart({ labels: QUARTERS2024.map((q) => q.q), values: QUARTERS2024.map((q) => q.pct), color: '#c8102e', fmt: (v) => fmt1(v), unit: '%', height: 240 })}
      <p class="src">Source: <b>NBS</b>, quarterly national accounts 2024.</p>
    </section>
    <section class="panel">
      <h2>Structure of GDP, 2024</h2>
      <p class="panel-sub">Value added by industry.</p>
      ${sectorDonut()}
      ${sectorLegend()}
      <p class="src">Source: <b>NBS, Statistical Communiqué 2024</b>.</p>
    </section>
  </div>

  <section class="panel">
    <h2>Demand side, 2024</h2>
    <p class="panel-sub">Investment, consumption and production — the year's growth engines and brakes.</p>
    <div class="stat-list">
      <div class="row"><span class="s-name">Fixed-asset investment</span><span class="s-val">¥51.44 tn <small>+3.2%</small></span></div>
      <div class="row"><span class="s-name">Investment excl. real estate</span><span class="s-val">+7.2%</span></div>
      <div class="row"><span class="s-name">Infrastructure investment</span><span class="s-val">+4.4%</span></div>
      <div class="row"><span class="s-name">Manufacturing investment</span><span class="s-val">+9.2%</span></div>
      <div class="row"><span class="s-name">Real-estate development investment</span><span class="s-val">−10.6%</span></div>
      <div class="row"><span class="s-name">Retail sales of consumer goods</span><span class="s-val">¥48.79 tn <small>+3.5%</small></span></div>
      <div class="row"><span class="s-name">Industrial value added</span><span class="s-val">+5.8%</span></div>
      <div class="row"><span class="s-name">Services value added</span><span class="s-val">+5.0%</span></div>
    </div>
    <p class="src">Source: <b>NBS, Statistical Communiqué 2024</b>.</p>
  </section>`;
}

export function people() {
  return `
  <div class="page-head">
    <p class="eyebrow">People &amp; Jobs · 人口与就业</p>
    <h1>1.41 billion people, 734 million jobs</h1>
    <p class="lede">China's population peaked in 2021 and is now edging down, while urbanisation keeps climbing. Incomes rose again in 2024, faster in the countryside than in the cities.</p>
  </div>

  <div class="kpis">
    ${kpi('Population · end-2024', '1,408.28', 'million', `<b class="down">−1.39 million</b> in the year · natural growth −0.99‰`, 'red')}
    ${kpi('Urban share of population', '67.00', '%', `943.5 m urban · 464.8 m rural residents`)}
    ${kpi('People in employment', '734.39', 'million', `urban employment 473.45 m (64.5% of all jobs)`, 'gold')}
  </div>

  <section class="panel">
    <h2>Population, 2013–2024</h2>
    <p class="panel-sub">Total population in millions. Growth stalled after 2021 as deaths began to outnumber births.</p>
    ${lineChart({ labels: YEARS, values: WB.populationM, color: '#2e7d32', fmt: (v) => fmtInt(v) })}
    <p class="src">Source: <b>World Bank WDI</b> (SP.POP.TOTL). NBS end-2024 count: 1,408.28 million.</p>
  </section>

  <div class="cols-even">
    <section class="panel">
      <h2>Who the population is, end-2024</h2>
      <p class="panel-sub">Composition from the NBS communiqué.</p>
      <div class="stat-list" style="grid-template-columns:1fr">
        <div class="row"><span class="s-name">Men / women</span><span class="s-val">51.1% <small>/ 48.9%</small></span></div>
        <div class="row"><span class="s-name">Aged 16–59 (working age)</span><span class="s-val">857.98 m <small>· 60.9%</small></span></div>
        <div class="row"><span class="s-name">Aged 60 and over</span><span class="s-val">310.31 m <small>· 22.0%</small></span></div>
        <div class="row"><span class="s-name">Aged 65 and over</span><span class="s-val">220.23 m <small>· 15.6%</small></span></div>
        <div class="row"><span class="s-name">Births in 2024</span><span class="s-val">9.54 m <small>· 6.77‰</small></span></div>
        <div class="row"><span class="s-name">Deaths in 2024</span><span class="s-val">10.93 m <small>· 7.76‰</small></span></div>
        <div class="row"><span class="s-name">Life expectancy at birth</span><span class="s-val">78.0 <small>years (World Bank)</small></span></div>
      </div>
      <p class="src">Source: <b>NBS, Statistical Communiqué 2024</b>, Table 1.</p>
    </section>
    <section class="panel">
      <h2>Jobs, 2024</h2>
      <p class="panel-sub">Employment held steady; the surveyed jobless rate averaged 5.1%.</p>
      <div class="stat-list" style="grid-template-columns:1fr">
        <div class="row"><span class="s-name">Total employment</span><span class="s-val">734.39 m</span></div>
        <div class="row"><span class="s-name">Urban employment</span><span class="s-val">473.45 m <small>· 64.5%</small></span></div>
        <div class="row"><span class="s-name">New urban jobs</span><span class="s-val">12.56 m</span></div>
        <div class="row"><span class="s-name">Surveyed urban unemployment (avg)</span><span class="s-val">5.1%</span></div>
        <div class="row"><span class="s-name">Migrant workers</span><span class="s-val">299.73 m <small>· +0.7%</small></span></div>
      </div>
      <p class="src">Source: <b>NBS, Statistical Communiqué 2024</b>.</p>
    </section>
  </div>

  <section class="panel">
    <h2>Household income, 2024</h2>
    <p class="panel-sub">Per-capita disposable income in yuan. The five bars on the right split all households into equal fifths, from the lowest-income 20% to the highest.</p>
    <div class="cols-even">
      <div>
        ${barChart({ labels: ['Urban', 'National', 'Rural'], values: [N.urbanIncomeCny, N.disposableIncomeCny, N.ruralIncomeCny], color: '#1d4e89', fmt: (v) => fmtInt(v), height: 230 })}
        <p class="src">Urban ¥54,188 (+4.6% nominal) · national ¥41,314 · rural ¥23,119 (+6.6%). Median national income ¥34,707.</p>
      </div>
      <div>
        ${barChart({ labels: ['Lowest', 'Lower-mid', 'Middle', 'Upper-mid', 'Highest'], values: N.incomeQuintilesCny, color: '#c8102e', fmt: (v) => fmtInt(v), height: 230 })}
        <p class="src">Income fifths: ¥9,542 → ¥98,809. Average consumption spending was ¥28,227 per person; the Engel coefficient (food share of spending) was 29.8%.</p>
      </div>
    </div>
    <p class="src">Source: <b>NBS, Statistical Communiqué 2024</b> — household survey, nominal terms unless stated.</p>
  </section>`;
}

export function prices() {
  return `
  <div class="page-head">
    <p class="eyebrow">Prices · 价格</p>
    <h1>Inflation close to zero</h1>
    <p class="lede">Consumer prices rose just 0.2% in 2024 — back to the near-zero readings of 2023 — while factory-gate prices fell 2.2%.</p>
  </div>

  <div class="kpis">
    ${kpi('CPI · 2024', '+0.2', '%', `core CPI (ex food &amp; energy) +0.5%`, 'red')}
    ${kpi('Producer prices (PPI) · 2024', '−2.2', '%', `factory-gate prices fell year on year`)}
    ${kpi('CPI · December 2024', '+0.1', '%', `year on year · flat month on month`, 'gold')}
  </div>

  <section class="panel">
    <h2>Consumer-price inflation, 2013–2024</h2>
    <p class="panel-sub">Annual CPI change, percent. Inflation ran at 2–3% in the late 2010s and has faded since 2023.</p>
    ${lineChart({ labels: YEARS, values: WB.cpi, color: '#c8102e', fmt: (v) => fmt1(v), unit: '%' })}
    <p class="src">Source: <b>World Bank WDI</b> (FP.CPI.TOTL.ZG); 2024 value matches the NBS figure of +0.2%.</p>
  </section>

  <section class="panel">
    <h2>Where prices moved in 2024</h2>
    <p class="panel-sub">CPI change by category, percent. Services and clothing rose; transport and communication got cheaper.</p>
    ${divergingBars({ rows: CPI_CATEGORIES2024 })}
    <p class="src">Source: <b>NBS, Statistical Communiqué 2024</b>. Inside food: fresh vegetables +5.0%, pork +7.7%, fresh fruit −3.5%.</p>
  </section>`;
}

export function trade() {
  return `
  <div class="page-head">
    <p class="eyebrow">Trade · 对外贸易</p>
    <h1>The world's largest goods trader</h1>
    <p class="lede">Goods trade reached ¥43.85 trillion in 2024, up 5.0%. Exports grew about three times as fast as imports (+7.1% vs +2.3%), widening the surplus to ¥7.06 trillion.</p>
  </div>

  <section class="panel">
    <h2>Exports vs imports, 2024</h2>
    <p class="panel-sub">Goods trade in trillion yuan, customs basis.</p>
    <div class="split">
      <div class="side"><div class="s-label">Exports 出口</div><div class="s-value">¥25.45 tn</div><div class="k-note"><b>+7.1%</b> on 2023</div></div>
      <div class="vs">VS</div>
      <div class="side"><div class="s-label">Imports 进口</div><div class="s-value">¥18.39 tn</div><div class="k-note"><b>+2.3%</b> on 2023</div></div>
    </div>
    <div style="margin-top:14px">
      ${barChart({ labels: ['Total trade', 'Exports', 'Imports', 'Surplus'], values: [N.tradeTotalCnyBn, N.exportsCnyBn, N.importsCnyBn, N.tradeSurplusCnyBn], color: '#1d4e89', fmt: (v) => fmtInt(v), height: 230 })}
    </div>
    <p class="src">Values in ¥ billions as charted. Source: <b>General Administration of Customs via NBS, Statistical Communiqué 2024</b>. Surplus = exports − imports.</p>
  </section>

  <div class="cols-even">
    <section class="panel">
      <h2>What China sells</h2>
      <div class="stat-list" style="grid-template-columns:1fr">
        <div class="row"><span class="s-name">Machinery &amp; electronics share of exports</span><span class="s-val">59.4%</span></div>
        <div class="row"><span class="s-name">Growth of machinery &amp; electronics exports</span><span class="s-val">+8.7%</span></div>
        <div class="row"><span class="s-name">Trade with Belt &amp; Road partners</span><span class="s-val">50.3% <small>of total</small></span></div>
        <div class="row"><span class="s-name">Growth of Belt &amp; Road trade</span><span class="s-val">+6.4%</span></div>
      </div>
      <p class="src">Source: <b>NBS, Statistical Communiqué 2024</b>.</p>
    </section>
    <section class="panel">
      <h2>December 2024 snapshot</h2>
      <div class="stat-list" style="grid-template-columns:1fr">
        <div class="row"><span class="s-name">Total trade in December</span><span class="s-val">¥4.07 tn <small>+6.8%</small></span></div>
        <div class="row"><span class="s-name">Exports in December</span><span class="s-val">¥2.41 tn <small>+10.9%</small></span></div>
        <div class="row"><span class="s-name">Imports in December</span><span class="s-val">¥1.66 tn <small>+1.3%</small></span></div>
      </div>
      <p class="src">Source: <b>NBS / Customs</b>, December 2024 monthly release.</p>
    </section>
  </div>`;
}

export function provinceRows(list) {
  return list.map((p, i) => `<tr>
    <td class="rank">${i + 1}</td>
    <td><span class="pname">${esc(p.name)}</span><span class="pcn">${esc(p.cn)}</span></td>
    <td>${esc(p.region)}</td>
    <td><span class="gbar" style="width:${Math.max(4, Math.round((p.gdp / 141634) * 110))}px"></span>${fmtInt(p.gdp)}</td>
    <td class="pos">${fmtSigned(p.growth)}%</td>
  </tr>`).join('');
}

export function regions() {
  const top10 = [...PROVINCES2024].sort((a, b) => b.gdp - a.gdp).slice(0, 10);
  return `
  <div class="page-head">
    <p class="eyebrow">Regions · 区域与省份</p>
    <h1>Provinces: two economies above ¥13 trillion</h1>
    <p class="lede">Guangdong and Jiangsu each produce more than most countries. Filter by macro-region, sort the table, or search — every control works on the full set of 31 provincial-level units.</p>
  </div>

  <section class="panel">
    <h2>The four macro-regions, 2024</h2>
    <p class="panel-sub">GDP and real growth by NBS macro-region.</p>
    <div class="stat-list">
      ${MACRO_REGIONS2024.map((r) => `<div class="row"><span class="s-name">${r.name} ${esc(r.cn)}</span><span class="s-val">¥${fmt1(r.gdpBn / 1000)} tn <small>${fmtSigned(r.growthPct)}%</small></span></div>`).join('')}
      <div class="row"><span class="s-name">Yangtze River Delta 长三角</span><span class="s-val">¥33.17 tn <small>+5.5%</small></span></div>
      <div class="row"><span class="s-name">Beijing–Tianjin–Hebei 京津冀</span><span class="s-val">¥11.54 tn <small>+5.2%</small></span></div>
    </div>
    <p class="src">Source: <b>NBS, Statistical Communiqué 2024</b>.</p>
  </section>

  <section class="panel">
    <h2>Top 10 provinces by GDP, 2024</h2>
    <p class="panel-sub">GDP in ¥100 million units, current prices.</p>
    ${barChart({ labels: top10.map((p) => p.name), values: top10.map((p) => p.gdp), color: '#c8102e', fmt: (v) => fmtInt(v), height: 240 })}
    <p class="src">Source: <b>provincial statistics bureaus</b>, preliminary 2024 figures.</p>
  </section>

  <section class="panel">
    <h2>All 31 provinces, ranked</h2>
    <p class="panel-sub">GDP at current prices (¥100 m); growth at constant prices. Use the controls to re-rank.</p>
    <div class="toolbar">
      <div class="chips" role="group" aria-label="Region filter" id="rg-chips">
        ${['All', 'East', 'Central', 'West', 'Northeast'].map((r, i) => `<button type="button" class="chip" data-region="${r}" aria-pressed="${i === 0}">${r}</button>`).join('')}
      </div>
      <label>Sort by
        <select id="rg-sort">
          <option value="gdp-desc">GDP, high to low</option>
          <option value="gdp-asc">GDP, low to high</option>
          <option value="growth-desc">Growth, high to low</option>
          <option value="growth-asc">Growth, low to high</option>
          <option value="name">Name A–Z</option>
        </select>
      </label>
      <input type="search" id="rg-search" placeholder="Search province…" aria-label="Search province">
      <span class="count-note" id="rg-count" aria-live="polite"></span>
    </div>
    <table class="data">
      <thead><tr><th>#</th><th>Province</th><th>Region</th><th>GDP (¥100 m)</th><th>Growth</th></tr></thead>
      <tbody id="rg-body">${provinceRows([...PROVINCES2024].sort((a, b) => b.gdp - a.gdp))}</tbody>
    </table>
    <p class="src">Source: <b>provincial statistics bureaus</b> (preliminary 2024). Hong Kong, Macao and Taiwan are not part of this mainland table.</p>
  </section>`;
}

export function sources() {
  return `
  <div class="page-head">
    <p class="eyebrow">About the data</p>
    <h1>Sources &amp; method</h1>
    <p class="lede">Every figure on this site traces to one of the releases below. Where two official vintages differ slightly (for example, World Bank and NBS growth rates), the page says which one a chart uses.</p>
  </div>
  <section class="panel">
    <h2>Sources</h2>
    <div class="stat-list" style="grid-template-columns:1fr">
      ${SOURCES.map((s) => `<div class="row" style="display:block">
        <div class="s-name" style="font-weight:700;color:var(--ink)">${esc(s.name)}</div>
        <div style="font-size:13.5px;color:var(--muted)">${esc(s.note)}</div>
      </div>`).join('')}
    </div>
    <h2 style="margin-top:20px">Method notes</h2>
    <p>Headline 2024 values are the NBS preliminary figures published in January–February 2025. Yuan amounts are shown in billions (¥ bn) or trillions (¥ tn); provincial GDP uses the Chinese statistical unit of ¥100 million （亿元） as published. Growth rates are at constant prices unless a figure is explicitly labelled nominal. The trade surplus is exports minus imports on a customs basis. Figures that could not be verified against these sources — sub-annual provincial detail, city-level data, monthly series — are simply not shown.</p>
    <p class="src">China in Figures is an independent presentation of public statistics, not an official NBS website.</p>
  </section>`;
}

export function missing() {
  return `<div class="page-head"><h1>Page not found</h1>
  <p class="lede">That address does not match a section. Try the <a href="#/">overview</a> or pick a section above.</p></div>`;
}
