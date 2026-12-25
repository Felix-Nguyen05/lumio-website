(() => {
  const khung = document.querySelector('.thukhung'), ds = [...document.querySelectorAll('.thuds a')], rong = matchMedia('(min-width: 60rem)');
  if (!khung) return;
  const anh = khung.querySelector('img'), nut = khung.querySelector('.nut');
  const chon = a => { ds.forEach(x => x === a ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current')); anh.alt = `${khung.dataset.xem}: ${a.querySelector('b').textContent}`; anh.src = anh.src.replace(/thu-.*?-(vi|en)\.jpg/, `thu-${a.dataset.anh}-$1.jpg`); nut.href = a.href; };
  const chay = () => { const f = document.createElement('iframe'); f.src = nut.href + '&khung=1'; f.title = khung.dataset.chay + ': ' + ds.find(x => x.href === nut.href).querySelector('b').textContent; khung.querySelector('iframe')?.remove(); khung.append(f); khung.classList.add('chay'); };
  chon(ds[0]);
  ds.forEach(a => a.addEventListener('click', e => { if (!rong.matches || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); chon(a); if (khung.classList.contains('chay')) chay(); }));
  nut.addEventListener('click', e => { if (!rong.matches || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); chay(); khung.querySelector('iframe').focus(); });
})();
