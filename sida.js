// Visar ett språk i taget: det i adressen (#sv eller #en), annars webbläsarens. Utan skript visas båda.
const root = document.documentElement;
function showLanguage() {
  const wanted = location.hash.slice(1) || navigator.language;
  root.lang = root.dataset.lang = wanted.startsWith('sv') ? 'sv' : 'en';
  const page = document.getElementById(root.lang);
  if (page) document.title = page.dataset.title;
  for (const link of document.querySelectorAll('.languages a'))
    link.setAttribute('aria-current', String(link.lang === root.lang));
}
showLanguage(); // före första bilden, så att inte båda språken hinner synas
addEventListener('DOMContentLoaded', showLanguage);
addEventListener('hashchange', showLanguage);

// Flikarna byter bara innehållet i kortet, så att bakgrunden inte laddas om. Går det inte öppnas sidan som vanligt.
let shown = location.pathname;
async function showPage(url) {
  try {
    const answer = await fetch(url);
    if (!answer.ok) throw new Error(answer.status);
    const next = new DOMParser().parseFromString(await answer.text(), 'text/html');
    document.querySelector('main').replaceChildren(...next.querySelector('main').children);
    shown = new URL(url).pathname;
    return true;
  } catch {
    return false;
  }
}
// ramen runt det valda syns bara för den som använder tangentbordet
addEventListener('keydown', () => root.classList.add('keys'));
addEventListener('pointerdown', () => root.classList.remove('keys'));

// så långt rullar man innan kortet är uppe (--start - --dock i stil.css)
const px = (selector, property) => parseFloat(getComputedStyle(document.querySelector(selector))[property]);
const cardTop = () => px('main', 'paddingTop') - px('.tabs', 'top');
addEventListener('scroll', () => root.classList.toggle('docked', scrollY >= cardTop() - 1), { passive: true });
// Den nya texten läses från början om kortet redan är uppe. Annars ligger allt kvar: kortet flyttas bara när man rullar själv.
const toStartOfText = () => scrollY > cardTop() && scrollTo({ top: cardTop(), behavior: 'instant' });
history.scrollRestoration = 'manual'; // inte heller när man går bakåt mellan flikarna
addEventListener('click', async (event) => {
  const link = event.target.closest?.('.tabs a, .languages a');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  if (link.closest('.languages')) {
    history.replaceState(null, '', link.hash);
    return showLanguage();
  }
  if (new URL(link.href).pathname !== shown) {
    if (!(await showPage(link.href))) return location.assign(link.href);
    history.pushState(null, '', link.href);
    showLanguage();
    document.querySelector(`#${root.lang} [aria-current="page"]`).focus({ preventScroll: true });
    toStartOfText();
  }
});
addEventListener('popstate', async () => {
  if (location.pathname !== shown && !(await showPage(location.href))) location.reload();
  showLanguage();
  toStartOfText();
});
