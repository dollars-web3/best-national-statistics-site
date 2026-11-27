// Interactive controls: the overview chart switcher and the provinces table.

import { PROVINCES2024 } from './data.js';
import { metricChart, provinceRows } from './views.js';

// Overview: segmented control redraws the headline chart from WB series.
export function bindOverview() {
  const seg = document.getElementById('ov-seg');
  const chart = document.getElementById('ov-chart');
  if (!seg || !chart) return;
  seg.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-metric]');
    if (!btn) return;
    seg.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    chart.innerHTML = metricChart(btn.dataset.metric);
  });
}

// Regions: region chips + sort select + search box all drive one table.
export function bindRegions() {
  const chips = document.getElementById('rg-chips');
  const sortSel = document.getElementById('rg-sort');
  const search = document.getElementById('rg-search');
  const body = document.getElementById('rg-body');
  const count = document.getElementById('rg-count');
  if (!chips || !sortSel || !search || !body) return;

  const state = { region: 'All', sort: 'gdp-desc', query: '' };

  function apply() {
    let list = PROVINCES2024.filter((p) => state.region === 'All' || p.region === state.region);
    const q = state.query.trim().toLowerCase();
    if (q) list = list.filter((p) => p.name.toLowerCase().includes(q) || p.cn.includes(state.query.trim()));
    const by = {
      'gdp-desc': (a, b) => b.gdp - a.gdp,
      'gdp-asc': (a, b) => a.gdp - b.gdp,
      'growth-desc': (a, b) => b.growth - a.growth,
      'growth-asc': (a, b) => a.growth - b.growth,
      name: (a, b) => a.name.localeCompare(b.name),
    }[state.sort];
    list = [...list].sort(by);
    body.innerHTML = list.length
      ? provinceRows(list)
      : `<tr><td colspan="5" style="text-align:left">No province matches — clear the search or pick another region.</td></tr>`;
    if (count) count.textContent = `Showing ${list.length} of ${PROVINCES2024.length} provinces`;
  }

  chips.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-region]');
    if (!btn) return;
    chips.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    state.region = btn.dataset.region;
    apply();
  });
  sortSel.addEventListener('change', () => { state.sort = sortSel.value; apply(); });
  search.addEventListener('input', () => { state.query = search.value; apply(); });
  apply();
}
