(() => {
  const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
  const phang = s => s.toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const muc = $$('.gdmuc article').map(e => ({ e, chu: phang(e.textContent + ' ' + e.dataset.tim), ten: phang($('h3', e).textContent + ' ' + e.dataset.tim), link: $(`.gdluc a[href="#${e.id}"]`).parentNode }));
  const nhom = $$('.gdmuc > section').filter(s => $('article', s)), o = $('#tim'), ra = $('#timra');
  o.parentNode.hidden = false;
  if (matchMedia('(max-width: 60rem)').matches) $('.gdluc details').open = false;
  const loc = () => {
    const q = o.value.trim(), tu = phang(q).split(/\s+/).filter(Boolean);
    const hop = k => m => tu.every(t => m[k].includes(t));
    let co = tu.length ? muc.filter(hop('ten')) : muc; if (!co.length) co = muc.filter(hop('chu'));
    for (const m of muc) m.e.hidden = m.link.hidden = !co.includes(m);
    for (const s of nhom) { const het = !$('article:not([hidden])', s); s.hidden = het; $(`.gdluc a[href="#${s.id}"]`).parentNode.hidden = het; }
    ra.textContent = tu.length ? (co.length ? ra.dataset.co : ra.dataset.khong).replace('{n}', co.length).replace('{q}', q) : '';
  };
  o.addEventListener('input', loc);
  o.addEventListener('keydown', e => { if (e.key === 'Enter') { const d = muc.find(m => !m.e.hidden); if (d && o.value.trim()) d.e.scrollIntoView(); } });
  addEventListener('hashchange', () => { const e = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (e && e.hidden) { o.value = ''; loc(); e.scrollIntoView(); } });
  const thay = new Set(), sang = () => { const d = muc.find(m => thay.has(m.e)); for (const m of muc) { const a = $('a', m.link); if (m === d) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); } };
  const xem = new IntersectionObserver(ds => { for (const d of ds) d.isIntersecting ? thay.add(d.target) : thay.delete(d.target); sang(); }, { rootMargin: '-15% 0px -55% 0px' });
  for (const m of muc) xem.observe(m.e);
})();
