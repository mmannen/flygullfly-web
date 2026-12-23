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
