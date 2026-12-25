import 'asharyu-design-token/index.css';
import './style.css';

const pages = [...document.querySelectorAll('[data-page]')];
const links = [...document.querySelectorAll('nav a')];
function route() {
  const name = location.hash.slice(1);
  if (name === 'main') return; // skip-link target, not page route
  const active = pages.some(page => page.dataset.page === name) ? name : 'docs';
  for (const page of pages) page.hidden = page.dataset.page !== active;
  for (const link of links) {
    if (link.hash === '#' + active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('hashchange', route);
route();

const theme = document.querySelector('#theme');
theme.addEventListener('click', () => {
  const dark = document.documentElement.dataset.theme !== 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  theme.setAttribute('aria-pressed', String(dark));
  theme.textContent = dark ? 'Light theme' : 'Dark theme';
});

document.querySelector('#practice').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#status').textContent = 'Demo entry recorded locally; no data sent.';
});
