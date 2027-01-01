(() => {
  const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
  const hop = $('.skchon'), khoi = $$('.skkhoi'), chon = { ai: 'claude', may: 'win' };
  const ve = () => khoi.forEach(k => k.hidden = !k.dataset.ai.split(' ').includes(chon.ai) || !!k.dataset.may && k.dataset.may !== chon.may);
  for (const nhom of $$('[data-chon]', hop)) for (const b of $$('button', nhom)) b.addEventListener('click', () => {
    $$('button', nhom).forEach(x => x.setAttribute('aria-pressed', x === b)); chon[nhom.dataset.chon] = b.dataset.v;
    if (nhom.dataset.chon === 'ai') $('[data-chon=may]', hop).hidden = b.dataset.v === 'khac';
    ve();
  });
  const may = /Mac|iPhone|iPad/.test(navigator.userAgent) ? 'mac' : /Linux|X11/.test(navigator.userAgent) && !/Android/.test(navigator.userAgent) ? 'linux' : '';
  hop.hidden = false; if (may) $(`[data-ten=${may}]`, hop).click(); ve();
  const chat = $('.skhop'), nutChat = $$('[data-xem]', chat), xem = v => { nutChat.forEach(b => b.setAttribute('aria-pressed', b.dataset.xem === v)); $$('.skchat', chat).forEach(c => c.hidden = c.dataset.chat !== v); };
  nutChat.forEach(b => b.addEventListener('click', () => xem(b.dataset.xem))); xem('dau'); $('.bokieu', chat).hidden = false;
  const thu = $('.skthu'), the = $$('.skthe', thu), go = $('.skgo', thu), dem = $('.skdem', thu), loi = $('.skloi', thu), c = thu.dataset;
  const so = () => the.filter(t => t.dataset.chon === 'co').length;
  const lai = () => { const n = so(); dem.textContent = c.dem.replace('{y}', n).replace('{l}', the.filter(t => !t.dataset.chon).length); go.textContent = n ? c.sua.replace('{n}', n) : c.khong; };
  const dat = (t, v) => { t.dataset.chon = v; for (const k of ['co', 'thoi']) $('.' + k, t).setAttribute('aria-pressed', k === v); lai(); };
  for (const t of the) for (const k of ['co', 'thoi']) $('.' + k, t).addEventListener('click', () => { dat(t, k); loi.textContent = loi.dataset[k]; });
  $('.skan', thu).addEventListener('click', () => { the.filter(t => t.dataset.an && !t.dataset.chon).forEach(t => dat(t, 'co')); loi.textContent = loi.dataset.an; });
  go.addEventListener('click', () => { const n = so(); loi.textContent = n ? loi.dataset.sua.replace('{n}', n) : loi.dataset.khong; });
  loi.textContent = loi.dataset.dau; lai(); thu.hidden = false;
})();
