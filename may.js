(() => {
  const $ = (s, g = document) => g.querySelector(s), $$ = (s, g = document) => [...g.querySelectorAll(s)];
  const ma = document.documentElement.lang, T = (vi, en) => ma === 'en' ? en : vi, im = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const anh = ten => `/anh/${ten}-${ma}.webp`, tai = new Map();
  const taiTruoc = url => { if (!tai.has(url)) tai.set(url, new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = url; })); return tai.get(url); };
  const khiThay = (e, lam, le = '0px') => { const o = new IntersectionObserver(ds => { if (ds.some(d => d.isIntersecting)) { o.disconnect(); lam(); } }, { rootMargin: le }); o.observe(e); };
  const may = $('.may');
  if (may) {
    const kinh = $('.kinh', may), khoi = $('.khoi', may), nhanh = $('.nhanh', may), lop = new Map([['nha', $('.nha', may)]]);
    const ve = k => [T('Quay lại', 'Go back'), 20, 20, 96, 96, k];
    const mic = [T('Hỏi trợ lý', 'Ask the assistant'), 14, 506, 108, 108, 'nghe'], banh = [T('Mở Cài đặt', 'Open Settings'), 24, 618, 88, 88, 'caidat'];
    const trangChu = [T('Về Trang chủ', 'Go to Home'), 14, 90, 108, 84, 'nha'], phong = [T('Sang trang Phòng khách', 'Go to the Living room page'), 14, 200, 108, 84, 'phong'];
    const den = y => [T('Mở đèn trần', 'Open the ceiling light'), 290, y, 280, 205, 'den'], lanh = (y, h) => [T('Mở điều hòa', 'Open the air conditioner'), 714, y, 529, h, 'dieu-hoa'];
    const cot = (...ds) => [ve('nha')].concat(ds.map(([ten, y, toi]) => [ten, 31, y, 363, 75, toi]));
    const G = { gd: T('Giao diện', 'Look'), mh: T('Màn hình', 'Display'), at: T('Âm thanh', 'Sound'), kn: T('Kết nối', 'Connections'), tb: T('Thiết bị trong nhà', 'Home devices'), ht: T('Hệ thống', 'System'), mc: T('Máy và cập nhật', 'Panel and updates') }, dong = T('Đóng nhóm, xem cả bảy nhóm', 'Close the group and see all seven');
    const nhomGd = bo => cot(...[[dong, 138, 'cd'], [T('Màn chính', 'Main screen'), 213, 'caidat'], [T('Chữ', 'Text'), 363, 'cd-chu'], [T('Thẻ thiết bị', 'Device cards'), 438, 'cd-the'], [G.mh, 526, 'cd-man-hinh'], [G.at, 606, 'cd-am-thanh']].filter(z => z[2] !== bo));
    const nhomMh = bo => cot(...[[G.gd, 136, 'caidat'], [dong, 218, 'cd'], [T('Màn hình chờ', 'Screensaver'), 368, 'cd-man-hinh'], [T('Ban đêm và tắt màn', 'Night and screen off'), 443, 'cd-dem'], [T('Đèn ngủ và báo thức', 'Night light and alarm'), 518, 'cd-den-ngu']].filter(z => z[2] !== bo));
    const MAN = {
      nha: ['m-nha', T('màn chính, đèn trần đang sáng', 'home screen, ceiling light on'), 'nha', [[T('Tắt đèn trần', 'Turn off the ceiling light'), 166, 479, 108, 211, 'nha-tat', 1], den(482), lanh(19, 441), phong, mic, banh]],
      'nha-tat': ['m-nha-tat', T('màn chính, đèn trần đã tắt', 'home screen, ceiling light off'), 'nha', [[T('Bật đèn trần', 'Turn on the ceiling light'), 166, 479, 108, 211, 'nha', 1], lanh(19, 441), phong, mic, banh]],
      den: ['m-den', T('đèn trần', 'ceiling light'), 'nha', [ve('nha')]],
      'dieu-hoa': ['m-dieu-hoa', T('điều hòa', 'air conditioner'), 'nha', [ve('nha')]],
      phong: ['m-phong', T('trang Phòng khách', 'Living room page'), 'nha', [trangChu, den(6), lanh(6, 454), mic, banh]],
      canh: ['m-canh', T('sáu ngữ cảnh', 'six scenes'), 'canh', [[T('Chạy ngữ cảnh Đi ngủ', 'Run the Good night scene'), 714, 249, 529, 211, 'nha-tat', 1], [T('Chạy ngữ cảnh Về nhà', 'Run the Arrive home scene'), 166, 19, 529, 211, 'nha'], mic, banh]],
      the: ['m-the', T('thẻ đồng hồ, lịch âm và ngày lễ', 'clock, lunar and holiday cards'), 'the', [[T('Xem thêm thẻ ngày giờ', 'See more date cards'), 714, 19, 529, 441, 'the-2', 1], trangChu, mic, banh]],
      'the-2': ['m-the-2', T('lịch tháng và đếm ngày lễ', 'month calendar and holiday countdowns'), 'the', [[T('Về các thẻ trước', 'Back to the first cards'), 166, 19, 529, 441, 'the', 1], trangChu, mic, banh]],
      keo: ['m-keo', T('bảng kéo xuống', 'pull-down panel'), 'keo', [[T('Sửa bảng kéo xuống', 'Edit the pull-down panel'), 372, 22, 88, 88, 'keo-sua', 1], [T('Xem điện năng', 'See energy use'), 1070, 472, 180, 128, 'nang-luong'], [T('Đóng bảng', 'Close the panel'), 520, 602, 240, 110, 'nha']]],
      'keo-sua': ['m-keo-sua', T('đang sửa bảng kéo xuống', 'editing the pull-down panel'), 'keo', [[T('Xong', 'Done'), 1152, 18, 104, 96, 'keo', 1]]],
      'nang-luong': ['m-nang-luong', T('điện năng', 'energy'), 'keo', [ve('keo')]],
      nghe: ['m-nghe', T('trợ lý đang nghe', 'assistant listening'), 'nghe', [], 'nghi'],
      nghi: ['m-nghi', T('trợ lý đang xử lý', 'assistant thinking'), 'nghe', [], 'tra-loi'],
      'tra-loi': ['m-tra-loi', T('trợ lý trả lời: đã tắt đèn trần', 'assistant answers: the ceiling light is off'), 'nghe', [[T('Đóng trợ lý', 'Close the assistant'), 952, 308, 104, 104, 'nha-tat', 1]]],
      cd: ['m-cd', T('Cài đặt, bảy nhóm', 'Settings, seven groups'), 'caidat', cot([G.gd, 138, 'caidat'], [G.mh, 218, 'cd-man-hinh'], [G.at, 298, 'cd-am-thanh'], [G.kn, 378, 'cd-ket-noi'], [G.tb, 458, 'cd-dien'], [G.ht, 538, 'cd-he-thong'], [G.mc, 618, 'cd-cap-nhat'])],
      caidat: ['m-cd-giao-dien', T('Cài đặt, Màn chính', 'Settings, Main screen'), 'caidat', nhomGd('caidat')],
      'cd-chu': ['m-cd-chu', T('Cài đặt, Chữ', 'Settings, Text'), 'caidat', nhomGd('cd-chu')],
      'cd-the': ['m-cd-the', T('Cài đặt, Thẻ thiết bị', 'Settings, Device cards'), 'caidat', nhomGd('cd-the')],
      'cd-man-hinh': ['m-cd-man-hinh', T('Cài đặt, Màn hình chờ', 'Settings, Screensaver'), 'caidat', nhomMh('cd-man-hinh')],
      'cd-dem': ['m-cd-dem', T('Cài đặt, Ban đêm và tắt màn', 'Settings, Night and screen off'), 'caidat', nhomMh('cd-dem')],
      'cd-den-ngu': ['m-cd-den-ngu', T('Cài đặt, Đèn ngủ và báo thức', 'Settings, Night light and alarm'), 'caidat', nhomMh('cd-den-ngu')],
      'cd-am-thanh': ['m-cd-am-thanh', T('Cài đặt, Âm lượng và tiếng', 'Settings, Volume and sounds'), 'caidat', cot([G.gd, 136, 'caidat'], [G.mh, 216, 'cd-man-hinh'], [dong, 296, 'cd'])],
      'cd-ket-noi': ['m-cd-ket-noi', T('Cài đặt, Wi-Fi và Home Assistant', 'Settings, Wi-Fi and Home Assistant'), 'caidat', cot([G.gd, 136, 'caidat'], [G.mh, 218, 'cd-man-hinh'], [G.at, 298, 'cd-am-thanh'], [dong, 379, 'cd'], [G.tb, 617, 'cd-dien'])],
      'cd-dien': ['m-cd-dien', T('Cài đặt, Điện mặt trời', 'Settings, Solar power'), 'caidat', cot([G.mh, 172, 'cd-man-hinh'], [G.at, 252, 'cd-am-thanh'], [G.kn, 332, 'cd-ket-noi'], [dong, 412, 'cd'])],
      'cd-he-thong': ['m-cd-he-thong', T('Cài đặt, Ngôn ngữ', 'Settings, Language'), 'caidat', cot([G.kn, 177, 'cd-ket-noi'], [G.tb, 257, 'cd-dien'], [dong, 337, 'cd'], [T('Khởi động và sao lưu', 'Restart and backup'), 637, 'cd-khoi-dong'])],
      'cd-khoi-dong': ['m-cd-khoi-dong', T('Cài đặt, Khởi động và sao lưu', 'Settings, Restart and backup'), 'caidat', cot([G.kn, 177, 'cd-ket-noi'], [G.tb, 257, 'cd-dien'], [dong, 337, 'cd'], [T('Ngôn ngữ', 'Language'), 412, 'cd-he-thong'])],
      'cd-cap-nhat': ['m-cd-cap-nhat', T('Cài đặt, Cập nhật', 'Settings, Updates'), 'caidat', cot([G.kn, 172, 'cd-ket-noi'], [G.tb, 252, 'cd-dien'], [G.ht, 332, 'cd-he-thong'], [dong, 412, 'cd'])]
    }, KEO = new Set(['keo', 'keo-sua']);
    let dang = 'nha', hen = 0, luot = 0;
    $$('input, .cham, .den', may).forEach(e => e.remove());
    may.classList.add('sd');
    const bao = document.createElement('p'); bao.className = 'an'; bao.setAttribute('role', 'status'); may.append(bao);
    const layAnh = k => {
      if (!lop.has(k)) { const i = document.createElement('img'); i.width = 1280; i.height = KEO.has(k) ? 646 : 720; i.alt = ''; i.src = anh(MAN[k][0]); i.className = KEO.has(k) ? 'tam' : 'man'; khoi.before(i); lop.set(k, i); }
      return lop.get(k);
    };
    const mo = async (k, bangTay) => {
      const n = ++luot, coTieu = kinh.contains(document.activeElement); clearTimeout(hen);
      const i = layAnh(k); await (i.decode ? i.decode().catch(() => {}) : 0); if (n !== luot) return;
      if (KEO.has(k)) void i.offsetWidth;
      const nen = !KEO.has(k) ? k : KEO.has(dang) ? [...lop.keys()].find(t => !KEO.has(t) && lop.get(t).classList.contains('hien')) || 'nha' : dang === 'nang-luong' ? 'nha' : dang;
      lop.forEach((e, t) => e.classList.toggle('hien', t === k || t === nen)); dang = k;
      $$('button', kinh).forEach(b => b.remove());
      MAN[k][3].forEach(([ten, x, y, w, h, toi, goi]) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = goi ? 'cham goi' : 'cham'; b.setAttribute('aria-label', ten);
        b.style.left = x / 12.8 + '%'; b.style.top = y / 7.2 + '%'; b.style.width = w / 12.8 + '%'; b.style.height = h / 7.2 + '%';
        b.addEventListener('click', () => mo(toi, 1)); kinh.append(b); taiTruoc(anh(MAN[toi][0]));
      });
      if (coTieu) $('button', kinh)?.focus({ preventScroll: true });
      if (bangTay || MAN[k][2] === 'nghe') bao.textContent = T('Đang xem: ', 'Now showing: ') + MAN[k][1];
      $$('button', nhanh).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.man === MAN[k][2])));
      if (MAN[k][4]) { taiTruoc(anh(MAN[MAN[k][4]][0])); hen = setTimeout(() => mo(MAN[k][4]), 1700); }
    };
    const batMay = k => { may.classList.add('mo-roi'); return mo(k, 1); };
    const bat = document.createElement('button'); bat.type = 'button'; bat.className = 'cham bat'; bat.setAttribute('aria-label', T('Mở giao diện Lumio', 'Open the Lumio interface')); bat.addEventListener('click', () => batMay('nha')); kinh.append(bat);
    lop.get('nha').classList.add('man'); nhanh.hidden = false;
    $$('button', nhanh).forEach(b => b.addEventListener('click', () => batMay(b.dataset.man)));
  }
  const moi = $('.moi');
  if (moi && 'IntersectionObserver' in window) {
    const chuong = $$('.chuong > li', moi), lop = $$('.lop', moi), nut = $('.dung', moi), san = $('.sanmay', moi);
    let dang = -1;
    const taiLop = i => lop[i] && $$('img', lop[i]).forEach(a => taiTruoc(a.getAttribute('src')));
    const dien = i => {
      if (i === dang) return;
      const cu = lop[dang]; lop.forEach(e => e.classList.remove('dang', 'cu')); cu?.classList.add('cu'); lop[i].classList.add('dang');
      chuong.forEach((e, k) => k === i ? e.setAttribute('aria-current', 'true') : e.removeAttribute('aria-current')); dang = i; taiLop(i + 1);
    };
    moi.classList.add('sd'); dien(0);
    khiThay(san, () => taiLop(0), '400px');
    khiThay(san, () => setTimeout(() => moi.classList.add('mo-roi'), im ? 0 : 900), '-25% 0px');
    const hep = matchMedia('(max-width: 60rem)'); let o;
    const theo = () => { o?.disconnect(); o = new IntersectionObserver(ds => ds.forEach(d => { if (d.isIntersecting) dien(chuong.indexOf(d.target)); }), { rootMargin: hep.matches ? '-68% 0px -30% 0px' : '-52% 0px -46% 0px' }); chuong.forEach(e => o.observe(e)); };
    theo(); hep.addEventListener('change', theo);
    if (!im) { nut.hidden = false; nut.addEventListener('click', () => { const d = moi.classList.toggle('dunghinh'); nut.textContent = d ? nut.dataset.chay : nut.dataset.dung; }); }
  }
  const bo = $('.bosuu');
  if (bo) {
    const hinh = $('.boanh', bo), ds = $$('.bods a', bo), kieu = $$('[data-kieu]', bo), nut = $('.dung', bo); let b = 'tet', k = 'cho', luot = 0, chay = !im;
    const ve = async () => {
      const n = ++luot, a = ds.find(x => x.dataset.bo === b), dung = anh(`bo-${b}-${k}`), dong = k === 'cho' && chay ? anh(`canh-dong-${b}`) : '';
      bo.dataset.bo = b; ds.forEach(x => x === a ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'));
      kieu.forEach(x => x.setAttribute('aria-pressed', String(x.dataset.kieu === k))); nut.hidden = im || k !== 'cho';
      await taiTruoc(dung); if (n !== luot) return;
      hinh.src = dung; hinh.alt = `${kieu.find(x => x.dataset.kieu === k).textContent}: ${$('b', a).textContent}`;
      if (dong) { await taiTruoc(dong); if (n === luot) hinh.src = dong; }
    };
    bo.classList.add('sd'); $('.bokieu', bo).hidden = false;
    ds.forEach(a => a.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); b = a.dataset.bo; ve(); if (hinh.getBoundingClientRect().top < 0) hinh.closest('.vien').scrollIntoView({ block: 'start', behavior: im ? 'auto' : 'smooth' }); }));
    kieu.forEach(x => x.addEventListener('click', () => { k = x.dataset.kieu; ve(); }));
    nut.addEventListener('click', () => { chay = !chay; nut.textContent = chay ? nut.dataset.dung : nut.dataset.chay; ve(); });
    khiThay(hinh, () => { ve(); setTimeout(() => bo.classList.add('mo-roi'), im ? 0 : 900); }, '-20% 0px');
  }
})();
