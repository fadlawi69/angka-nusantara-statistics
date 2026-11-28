// Angka Nusantara — main.js
// A tiny hash router: each page is a link, the URL names the page, and the
// back button works. No framework, no network — everything renders from the
// files beside this one.

import {
  developmentPage, economyPage, jobsPage, overviewPage, peoplePage, sourcesPage,
} from './views.js';

const ROUTES = {
  '/': { title: 'Overview', render: overviewPage },
  '/people': { title: 'People', render: peoplePage },
  '/economy': { title: 'Economy', render: economyPage },
  '/jobs': { title: 'Jobs & Welfare', render: jobsPage },
  '/development': { title: 'Human Development', render: developmentPage },
  '/sources': { title: 'Sources & Methods', render: sourcesPage },
};

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('nav.main-nav a')];

function currentPath() {
  const hash = window.location.hash.replace(/^#/, '');
  return ROUTES[hash] ? hash : '/';
}

function render() {
  const path = currentPath();
  const route = ROUTES[path];
  app.innerHTML = route.render();
  document.title = `Angka Nusantara — ${route.title}`;
  navLinks.forEach((a) => {
    const active = a.getAttribute('href') === `#${path}`;
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
