'use strict';
const LUMIO_TT = window.trustedTypes ? trustedTypes.createPolicy('lumio', { createHTML: s => s }) : { createHTML: s => s };
function LUMIO_DAT(e, html) {
  const giu = e.contains(document.activeElement) && document.activeElement.dataset.a;
  e.innerHTML = LUMIO_TT.createHTML(html); for (const x of e.querySelectorAll('[data-css]')) x.style.cssText = x.dataset.css;
  for (const x of e.querySelectorAll('div[data-a]:not([tabindex])')) { x.tabIndex = 0; x.dataset.phim = 1; if (!x.hasAttribute('role')) x.setAttribute('role', 'button'); }
  if (giu) [...e.querySelectorAll('[data-a]')].find(x => x.dataset.a === giu)?.focus({ preventScroll: true });
}
addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset?.phim) { e.preventDefault(); e.target.click(); } });
const LUMIO_NN = new URLSearchParams(location.search).get('l') === 'en' ? 'en' : 'vi', LUMIO_T = (v, e) => LUMIO_NN === 'en' ? e : v;
document.documentElement.lang = LUMIO_NN;
for (const [k, lop] of [['khung', 'nhung'], ['anh', 'chup']]) if (new URLSearchParams(location.search).get(k)) document.documentElement.classList.add(lop);
function LUMIO_CO(san) { const f = () => { const k = san.parentElement, z = Math.min(k.clientWidth / 1280, k.clientHeight / 720); san.style.transform = `translate(${(k.clientWidth - 1280 * z) / 2}px, ${(k.clientHeight - 720 * z) / 2}px) scale(${z})`; }; new ResizeObserver(f).observe(san.parentElement); f(); }
function LUMIO_NHOM(ten, ds, dau, khi) { const g = document.createElement('div'); g.className = 'nhom'; g.setAttribute('role', 'group'); g.setAttribute('aria-label', ten); for (const [v, chu] of ds) { const b = document.createElement('button'); b.type = 'button'; b.textContent = chu; b.setAttribute('aria-pressed', v === dau); b.onclick = () => { for (const x of g.children) x.setAttribute('aria-pressed', x === b); khi(v); }; g.append(b); } document.getElementById('thanh').append(g); return g; }
function LUMIO_CHON(ten, ds, dau, khi) { const l = document.createElement('label'), s = document.createElement('select'); l.textContent = ten; for (const [v, chu] of ds) s.add(new Option(chu, v, v === dau, v === dau)); s.onchange = () => khi(s.value); l.append(s); document.getElementById('thanh').append(l); return s; }
for (const a of document.querySelectorAll('[data-en]')) if (LUMIO_NN === 'en') { a.textContent = a.dataset.en; if (a.dataset.enHref) a.href = a.dataset.enHref; }
