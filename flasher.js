(() => {
  const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
  const chon = $('.flvochon'), vo = $$('.flvo'), dung = $('.dung', chon); let dang = 'v91', yen = matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const i of $$('.flvo img')) i.dataset.chay = i.getAttribute('src');
  const ve = () => {
    for (const v of vo) v.hidden = v.dataset.v !== dang;
    for (const b of $$('[data-v]', chon)) b.setAttribute('aria-pressed', b.dataset.v === dang);
    for (const i of $$('.flvo img')) { const s = yen ? i.dataset.dung : i.dataset.chay; if (i.getAttribute('src') !== s) i.src = s; }
    dung.textContent = yen ? dung.dataset.chay : dung.dataset.dung;
  };
  for (const b of $$('[data-v]', chon)) b.addEventListener('click', () => { dang = b.dataset.v; ve(); });
  dung.addEventListener('click', () => { yen = !yen; $$('.flvo source').forEach(s => s.remove()); ve(); });
  $('.flluu').classList.add('coso'); chon.hidden = false; ve();
  const k = $('.flkiem'), kq = $('.flkq', k), o = $('input', k);
  if (!crypto.subtle) return;
  $('.flchon', k).hidden = false;
  o.addEventListener('change', async () => {
    const t = o.files[0]; if (!t) return;
    const bao = (v, l) => { kq.textContent = l; kq.dataset.kq = v; };
    bao('', kq.dataset.dang);
    try {
      let dung = t.size === +k.dataset.co;
      if (dung) dung = [...new Uint8Array(await crypto.subtle.digest('SHA-256', await t.arrayBuffer()))].map(b => b.toString(16).padStart(2, '0')).join('') === k.dataset.sha;
      bao(dung ? 'dung' : 'sai', dung ? kq.dataset.dung : kq.dataset.sai);
    } catch { bao('sai', kq.dataset.hong); }
    o.value = '';
  });
})();
