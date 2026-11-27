// China in Figures — hash router. Every section is a real page reached by a link:
//   #/          overview      #/economy   economy
//   #/people    people & jobs #/prices    prices
//   #/trade     trade         #/regions   provinces & regions
//   #/sources   sources & method
// window.__shotReady flips true once a page is on screen, for screenshot tooling.

import { overview, economy, people, prices, trade, regions, sources, missing } from './views.js';
import { bindOverview, bindRegions } from './interactions.js';

const app = document.getElementById('app');

const ROUTES = {
  '': { view: overview, nav: 'overview', title: 'China in Figures — National Statistics Portal' },
  economy: { view: economy, nav: 'economy', title: 'Economy — GDP, growth & structure | China in Figures' },
  people: { view: people, nav: 'people', title: 'People & Jobs — population, employment & income | China in Figures' },
  prices: { view: prices, nav: 'prices', title: 'Prices — CPI & PPI | China in Figures' },
  trade: { view: trade, nav: 'trade', title: 'Trade — exports & imports | China in Figures' },
  regions: { view: regions, nav: 'regions', title: 'Regions — provincial GDP 2024 | China in Figures' },
  sources: { view: sources, nav: '', title: 'Sources & method | China in Figures' },
};

function render() {
  window.__shotReady = false;
  const key = location.hash.replace(/^#\/?/, '').split('?')[0];
  const route = ROUTES[key];
  document.querySelectorAll('.main-nav a').forEach((a) => {
    a.classList.toggle('active', route && a.dataset.nav === route.nav);
  });
  if (!route) {
    document.title = 'Not found | China in Figures';
    app.innerHTML = missing();
  } else {
    document.title = route.title;
    app.innerHTML = route.view();
    if (key === '') bindOverview();
    if (key === 'regions') bindRegions();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
