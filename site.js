const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
  nav.classList.toggle('open', open);
}
const small = window.matchMedia('(max-width:55rem)');
function resize(){
  menu.hidden = !small.matches;
  nav.classList.toggle('collapsible', small.matches);
  toggleMenu(false);
}
resize();
small.addEventListener('change', resize);
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => toggleMenu(false));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { toggleMenu(false); menu.focus(); }
});
const form = document.getElementById('filters');
if (form) {
  const query = document.getElementById('query');
  const year = document.getElementById('year');
  const hits = document.getElementById('hits');
  const sections = [...document.querySelectorAll('.pubyear')];
  const fold = s => s.toLowerCase().replace(/[-‐‑–—]/g,' ').trim();
  const codes = new Set();
  for (const node of document.querySelectorAll('.meta span')) {
    for (const code of node.textContent.match(/\b[A-Z][A-Z0-9]{1,8}\b/g) || []) codes.add(fold(code));
  }
  const papers = sections.map(section => [...section.querySelectorAll('.entry')].map(el =>
    ({ el, venue: fold(el.querySelector('.meta span').textContent).split(/[^a-z0-9]+/), label: fold([...el.querySelectorAll('h3,.orig,.authors,.meta span')].map(node => node.textContent).join(' ') + ' ' + section.dataset.year) })));
  function search(){
    const words = fold(query.value).split(/\s+/);
    let count = 0;
    sections.forEach((section,i) => {
      let matches = 0;
      for (const paper of papers[i]){
        paper.el.hidden = (year.value !== '' && section.dataset.year !== year.value) || !words.every(word => codes.has(word) ? paper.venue.includes(word) : paper.label.includes(word));
        if (!paper.el.hidden) matches++;
      }
      section.hidden = !matches;
      count += matches;
    });
    hits.textContent = count ? count + (count===1 ? ' publication' : ' publications') : 'No matches. Try a different term or clear the filters.';
  }
  form.hidden = false;
  form.addEventListener('submit',e => { e.preventDefault(); search(); });
  query.addEventListener('input',search);
  year.addEventListener('change',search);
  form.addEventListener('reset',()=> { requestAnimationFrame(search); query.focus(); });
  window.addEventListener('pageshow',search);
  search();
}
