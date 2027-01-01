(() => {
  const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
  const bao = $('#baochep');
  for (const n of $$('.chep')) {
    const chu = n.textContent; n.hidden = false;
    n.addEventListener('click', async () => {
      const o = document.getElementById(n.dataset.chep); let duoc = true;
      try { await navigator.clipboard.writeText(o.textContent); } catch { duoc = false; getSelection().selectAllChildren(o); }
      n.textContent = duoc ? bao.dataset.xong : chu; bao.textContent = duoc ? bao.dataset.xong : bao.dataset.hong; bao.classList.toggle('hong', !duoc);
      setTimeout(() => { n.textContent = chu; bao.textContent = ''; }, 2500);
    });
  }
  for (const vi of $$('.skvi')) {
    const li = $$('li', vi), mo = l => li.forEach(x => { x.classList.toggle('chon', x === l); $('button', x).setAttribute('aria-pressed', x === l); });
    vi.classList.add('sd'); li.forEach(l => $('button', l).addEventListener('click', () => mo(l))); if (li[0]) mo(li[0]);
  }
})();
