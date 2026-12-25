'use strict';
const SP = 1.328125, PI = Math.PI;
const kep = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), tr = (a, b, t) => a + (b - a) * t;
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const pha = (a, b, t) => '#' + rgb(a).map((v, i) => Math.round(tr(v, rgb(b)[i], kep(t))).toString(16).padStart(2, '0')).join('');
const hexSo = f => '#' + f.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
function duoiMau(V, k, b, t) { const g = V['_' + k], f = g && hexSo(g) === V[k] ? g : rgb(V[k]), d = rgb(b); V['_' + k] = f.map((v, i) => tr(v, d[i], t)); V[k] = hexSo(V['_' + k]); }
const mo = (h, a) => `rgba(${rgb(h)},${kep(a).toFixed(3)})`;
const ngau = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const doc = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const tron = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(r, .1)); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const hop = (c, x, y, w, h, r, f) => { c.beginPath(); c.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); if (f) { c.fillStyle = f; c.fill(); } };
const bau = (c, x, y, rx, ry, f) => { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 2 * PI); if (f) { c.fillStyle = f; c.fill(); } };
function luong(c, p, x0, y0, x1, y1, u, rong, mau, a, dai = .5, mu = 1, ho = 0) { for (const [r, k] of [[5, .05], [4.2, .06], [3.4, .07], [2.7, .09], [2, .11], [1.3, .14], [.7, .2]]) vet(c, p, x0, y0, x1, y1, u, rong * r, mau, a * k, dai, mu, ho); }
function vet(c, p, x0, y0, x1, y1, u, rong, mau, a, dai, mu, ho) {
  const s = tr(-.12, 1.14, u), bien = Math.sin(PI * kep(u) ** mu) ** 1.25, at = k => [tr(x0, x1, k), tr(y0, y1, k)], [ax, ay] = at(ho ? Math.max(0, s - dai) : s - dai), [bx, by] = at(ho ? Math.max(.001, s) : s);
  c.strokeStyle = doc(c, ax, ay, bx, by, [0, mo(mau, 0)], [.35, mo(mau, a * .3 * bien)], [.66, mo(mau, a * bien)], [1, mo(mau, 0)]);
  c.lineWidth = rong; c.lineCap = 'butt'; c.stroke(p);
}
function mayLoc(c, cx, day, H, V, o = {}) {
  const W = H * .52, ry = W * .15, dinh = day - H, x0 = cx - W / 2, x1 = cx + W / 2, on = V.on, mau = o.mau || '#C9CFD8', sang = o.sang;
  c.save();
  bau(c, cx, day - ry * .3, W * .82, ry * 1.5, tron(c, cx, day - ry * .3, W * .82, [0, sang ? 'rgba(60,50,30,.34)' : 'rgba(0,0,0,.62)'], [1, 'rgba(0,0,0,0)']));
  if (on > .02) bau(c, cx, day - H * .5, H * .8, H * .7, tron(c, cx, day - H * .5, H * .78, [0, sang ? `rgba(120,140,150,${.16 * on})` : `rgba(190,205,215,${.13 * on})`], [1, 'rgba(190,205,215,0)']));
  const muc = kep((V.nac - 1.5) / .8), toa = o.toa ?? .72, mbui = pha(sang ? '#7A6A52' : '#D9CDB8', mau, .7 * muc);
  if (V.bui > .2) for (let i = 0, n = Math.ceil(V.bui); i < n; i++) {
    const p = (V.pB * (.75 + .5 * ngau(i + 40)) + ngau(i)) % 1, ben = i % 2 ? 1 : -1, e = p * p * (3 - 2 * p);
    const sx = cx + ben * W * (.98 + toa * ngau(i + 9)), sy = day - H * (.06 + .74 * ngau(i + 21)), dx = cx + ben * W * .47, dy = day - H * (.14 + .24 * ngau(i + 33));
    const x = tr(sx, dx, e) , y = tr(sy, dy, e * e) + Math.sin(p * 7 + i) * H * .012, a = Math.min(1, p * 5, (1 - p) * 6) * Math.min(1, V.bui - i) * (.35 + .65 * on);
    bau(c, x, y, H * (.008 + .011 * ngau(i + 5)), H * (.008 + .011 * ngau(i + 5)), mo(mbui, a * .95));
  }
  if (V.gio > .01) for (let i = 0; i < 6; i++) {
    const k = (i - 2.5) / 2.5, bx = cx + k * W * .33, cao = H * (o.cao || .49) * (1 - .2 * Math.abs(k)), p = new Path2D(), lac = (i % 2 ? 1 : -1) * W * .085, xa = bx + k * W * .2 + lac, xb = bx + k * W * .56 - lac * .7;
    p.moveTo(bx, dinh + ry * .9); p.bezierCurveTo(bx, dinh - cao * .16, xa, dinh - cao * .24, xa, dinh - cao * .44); p.bezierCurveTo(xa, dinh - cao * .68, xb, dinh - cao * .72, xb, dinh - cao);
    for (const d of [0, .5]) luong(c, p, bx, dinh + ry, bx, dinh - cao, (V.pG + d + ngau(i) * .8) % 1, H * .026, sang ? '#2F9E90' : '#B4F0DC', 1.25 * Math.min(1, V.gio * 2.2) * on, .85, 1.6);
  }
  const than = new Path2D(), h2 = W * .47;
  than.moveTo(x0, dinh + ry); than.lineTo(cx - h2, day - ry); than.ellipse(cx, day - ry, h2, ry, 0, PI, 0, true); than.lineTo(x1, dinh + ry); than.ellipse(cx, dinh + ry, W / 2, ry, 0, 0, PI, true);
  c.fillStyle = doc(c, x0, 0, x1, 0, [0, '#7E8896'], [.1, '#B9C2CD'], [.34, '#F7F9FB'], [.58, '#E4E9EF'], [.86, '#A6B0BE'], [1, '#6F7987']); c.fill(than);
  c.fillStyle = doc(c, 0, dinh, 0, day, [0, 'rgba(20,24,32,0)'], [.55, 'rgba(20,24,32,.04)'], [1, 'rgba(20,24,32,.42)']); c.fill(than);
  c.lineCap = 'round'; c.lineWidth = Math.max(1.2, W * .02);
  const kh = H < 130 ? 7 : 11;
  for (let hang = 0; hang < 3; hang++) for (let i = -kh; i <= kh; i++) {
    const t = i / (kh + .7) * PI / 2, x = cx + Math.sin(t) * W * .475, y = dinh + H * (.5 + hang * .142) + Math.cos(t) * ry;
    c.strokeStyle = `rgba(38,46,58,${(.2 + .52 * Math.cos(t)).toFixed(2)})`; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + H * .092); c.stroke();
  }
  const yv = dinh + H * .33, vanh = (lw, a, b = .1) => { c.strokeStyle = mo(mau, a); c.lineWidth = lw; c.beginPath(); c.ellipse(cx, yv, W * .488, ry, 0, b, PI - b); c.stroke(); };
  c.lineCap = 'butt'; c.strokeStyle = 'rgba(38,46,58,.35)'; c.lineWidth = H * .03; c.beginPath(); c.ellipse(cx, yv, W * .49, ry, 0, .06, PI - .06); c.stroke();
  if (o.mau && on > .02) { vanh(H * .1, .16 * on, .34); vanh(H * .055, .3 * on, .2); vanh(H * .026, on); }
  bau(c, cx, dinh + ry, W / 2, ry, doc(c, x0, 0, x1, 0, [0, '#98A2AF'], [.4, '#FFFFFF'], [1, '#8D97A5']));
  bau(c, cx, dinh + ry * 1.06, W * .41, ry * .78, doc(c, 0, dinh, 0, dinh + ry * 2, [0, '#10141A'], [1, '#39424F']));
  c.strokeStyle = 'rgba(200,210,222,.32)'; c.lineWidth = Math.max(1, H * .007);
  for (const k of [.72, .44, .18]) { c.beginPath(); c.ellipse(cx, dinh + ry * 1.06, W * .41 * k, ry * .78 * k, 0, 0, 2 * PI); c.stroke(); }
  if (on < 1) { c.fillStyle = sang ? `rgba(233,229,220,${.42 * (1 - on)})` : `rgba(20,24,31,${.56 * (1 - on)})`; c.fill(than); bau(c, cx, dinh + ry, W / 2, ry, c.fillStyle); }
  c.restore();
}
function canhQuat(r) {
  const p = new Path2D();
  p.moveTo(r * .1, -r * .1); p.bezierCurveTo(r * .1, -r * .5, r * .16, -r * .92, r * .52, -r * .8); p.bezierCurveTo(r * .86, -r * .64, r * .6, -r * .18, r * .13, r * .06); p.closePath(); return p;
}
function quat(c, cx, cy, R, V, o = {}) {
  if (o.tran) return quatTran(c, cx, cy, R, V, o);
  const mau = o.mau, sang = o.sang, on = V.on, r = R * .92, nhanh = kep(V.gio);
  c.save();
  const kl = (x) => pha(x, sang ? '#D9D5CB' : '#1A1E25', .45 * (1 - on)); if (o.day && !o.tran) {
    bau(c, cx, o.day, R * .78, R * .13, tron(c, cx, o.day, R * .78, [0, sang ? 'rgba(60,50,30,.32)' : 'rgba(0,0,0,.6)'], [1, 'rgba(0,0,0,0)']));
    hop(c, cx - R * .055, cy + R * .9, R * .11, o.day - cy - R * .92, 4, doc(c, cx - R * .055, 0, cx + R * .055, 0, [0, kl('#7E8896')], [.4, kl('#F1F4F7')], [1, kl('#7E8896')]));
    bau(c, cx, o.day - R * .06, R * .46, R * .085, doc(c, cx - R * .46, 0, cx + R * .46, 0, [0, kl('#8993A1')], [.4, kl('#FFFFFF')], [1, kl('#7E8896')]));
  }
  if (on > .02) bau(c, cx, cy, R * 1.5, R * 1.5, tron(c, cx, cy, R * 1.5, [0, mo(mau, .26 * on)], [.6, mo(mau, .1 * on)], [1, mo(mau, 0)]));
  if (V.gio > .01 && o.gio !== 0) for (let i = 0; i < 6; i++) {
    const b = i % 2 ? 1 : -1, k = ((i >> 1) - 1) * .62, goc = .88 * Math.sqrt(1 - k * k), dai = R * (.8 * (o.gio || 1) + 1.1 - .16 * Math.abs(k) - goc), y = cy + k * R, x = cx + b * R * goc, q = new Path2D();
    q.moveTo(x, y); q.bezierCurveTo(x + b * dai * .35, y - R * .16, x + b * dai * .6, y + R * .18, x + b * dai, y + k * R * .18);
    luong(c, q, x, y, x + b * dai, y, (V.pG + ngau(i + 3)) % 1, R * .05, sang ? pha(mau, '#0E1014', .25) : pha(mau, '#FFFFFF', .45), 1.1 * on, .7, 1.8, 1);
  }
  bau(c, cx, cy, R, R, sang ? '#DCE3E8' : '#141920');
  bau(c, cx, cy, r, r, tron(c, cx, cy, r, [0, sang ? '#F4F7F9' : '#242C36'], [1, sang ? '#CBD5DC' : '#12171D']));
  const p = canhQuat(r), than = pha(sang ? '#8FA0AE' : '#C6D0DA', mau, .25 + .6 * on), ve = (goc, a) => { c.save(); c.translate(cx, cy); c.rotate(goc); c.globalAlpha = a;
    for (let i = 0; i < 5; i++) { c.fillStyle = doc(c, 0, -r * .1, r * .55, -r * .7, [0, pha(than, '#0E1014', .42)], [1, than]); c.fill(p); c.rotate(2 * PI / 5); } c.restore(); };
  if (nhanh > .3) { ve(V.goc - .32 * nhanh, .16); ve(V.goc - .16 * nhanh, .3); }
  ve(V.goc, tr(1, .74, nhanh) * tr(.5, 1, on));
  if (nhanh > .05) bau(c, cx, cy, r * .86, r * .86, mo(mau, .13 * nhanh));
  c.strokeStyle = sang ? 'rgba(50,66,80,.34)' : 'rgba(226,234,242,.26)'; c.lineWidth = Math.max(1, R * .012);
  c.beginPath(); for (let i = 0; i < 28; i++) { const g = i * PI / 14; c.moveTo(cx + Math.cos(g) * r * .24, cy + Math.sin(g) * r * .24); c.lineTo(cx + Math.cos(g + .16) * r, cy + Math.sin(g + .16) * r); } c.stroke();
  for (const k of [.52, .78]) { c.beginPath(); c.arc(cx, cy, r * k, 0, 2 * PI); c.stroke(); }
  c.lineWidth = R * .07; c.strokeStyle = doc(c, cx - R, cy - R, cx + R, cy + R, [0, '#FFFFFF'], [.5, '#AEB8C4'], [1, '#6F7987']); c.beginPath(); c.arc(cx, cy, R * .965, 0, 2 * PI); c.stroke();
  bau(c, cx, cy, r * .24, r * .24, tron(c, cx - r * .07, cy - r * .09, r * .3, [0, '#FFFFFF'], [.55, '#D3DAE2'], [1, '#8792A0']));
  bau(c, cx, cy, r * .07, r * .07, on > .5 ? mau : '#6B7482');
  if (on < 1) bau(c, cx, cy, R, R, sang ? `rgba(233,229,220,${.35 * (1 - on)})` : `rgba(20,24,31,${.42 * (1 - on)})`);
  c.restore();
}
const quangDet = (c, x, y, rx, ry, ...s) => { c.save(); c.translate(x, y); c.scale(1, ry / rx); bau(c, 0, 0, rx, rx, tron(c, 0, 0, rx, ...s)); c.restore(); };
function quatTran(c, cx, cy, R, V, o) {
  const { mau, sang } = o, on = V.on, g = kep(V.gio), kl = x => pha(x, sang ? '#D9D5CB' : '#1A1E25', .45 * (1 - on)), rx = R * 1.32;
  c.save(); if (on > .02) { c.save(); c.translate(cx, cy + R * .2); c.scale(1, .7); bau(c, 0, 0, R * 1.6, R * 1.6, tron(c, 0, 0, R * 1.6, [0, mo(mau, .24 * on)], [1, mo(mau, 0)])); c.restore(); }
  hop(c, cx - R * .035, o.can ? -4 : cy - R * 1.5, R * .07, o.can ? cy - R * .1 + 4 : R * 1.4, 2, kl('#9AA4B1'));
  const p = new Path2D(); p.roundRect(R * .16, -R * .13, rx - R * .16, R * .26, R * .12);
  const ve = (goc, a) => { c.save(); c.globalAlpha = a; c.translate(cx, cy); c.scale(1, .34); c.rotate(goc); for (let i = 0; i < 4; i++) { c.fillStyle = doc(c, 0, 0, rx, 0, [0, pha(pha(sang ? '#8FA0AE' : '#C6D0DA', mau, .25 + .6 * on), '#0E1014', .4)], [1, kl(pha(sang ? '#8FA0AE' : '#C6D0DA', mau, .25 + .6 * on))]); c.fill(p); c.rotate(PI / 2); } c.restore(); };
  if (g > .3) { ve(V.goc - .32 * g, .16); ve(V.goc - .16 * g, .3); } ve(V.goc, 1);
  bau(c, cx, cy + R * .02, R * .26, R * .17, doc(c, cx - R * .26, 0, cx + R * .26, 0, [0, kl('#7E8896')], [.4, kl('#FFFFFF')], [1, kl('#7E8896')])); bau(c, cx, cy + R * .09, R * .08, R * .05, on > .5 ? mau : '#6B7482');
  if (V.gio > .01) for (let i = 0; i < 5; i++) { const k = (i - 2) / 2, x = cx + k * R * .95, y = cy + R * .42, d = R * .85, q = new Path2D(); q.moveTo(x, y); q.bezierCurveTo(x + k * R * .1, y + d * .35, x + k * R * .3 + R * .07, y + d * .6, x + k * R * .26, y + d); luong(c, q, x, y, x, y + d, (V.pG + ngau(i + 3)) % 1, R * .045, sang ? pha(mau, '#0E1014', .25) : pha(mau, '#FFFFFF', .45), 1.1 * on, .7, 1.8, 1); }
  if (V.dq > .01) { const y = cy + R * .13, a = V.dq * tr(.35, 1, V.sq ?? 1), md = '#FFD08A'; quangDet(c, cx, y, R * 1.4, R * 1.05, [0, mo(md, .5 * a)], [.35, mo(md, .2 * a)], [.7, mo(md, .05 * a)], [1, mo(md, 0)]); bau(c, cx, y, R * .21, R * .1, mo(pha(md, '#FFFFFF', .55), Math.min(1, V.dq * 1.5))); }
  c.restore();
}
function dieuHoa(c, cx, y, W, V, o = {}) {
  const H = W * .29, x = cx - W / 2, mau = o.mau, sang = o.sang, on = V.on, dai = o.dai || W * .5;
  c.save();
  const khi = o.khi || mau, n = o.n ?? 9; if (on > .02 && o.quang !== 0) { c.save(); c.translate(cx, y + H + dai * .28); c.scale(1, dai * .68 / (W * .56)); bau(c, 0, 0, W * .56, W * .56, tron(c, 0, 0, W * .56, [0, mo(khi, .3 * on)], [.5, mo(khi, .12 * on)], [1, mo(khi, 0)])); c.restore(); }
  if (V.gio > .01) for (let i = 0; i < n; i++) {
    const k = n > 1 ? i / (n - 1) * 2 - 1 : 0, bx = cx + k * W * .37, d = dai * (1 - .16 * k * k), q = new Path2D();
    q.moveTo(bx, y + H * .97); q.bezierCurveTo(bx + k * W * .02, y + H + d * .36, bx + k * W * .14 + W * .035, y + H + d * .6, bx + k * W * .13, y + H + d);
    for (const s of [0, .5]) luong(c, q, bx, y + H, bx, y + H + d, (V.pG + s + ngau(i + 60)) % 1, W * .0145, sang ? pha(khi, '#0E1014', .18) : pha(khi, '#FFFFFF', .42), 1.05 * on, .62);
  }
  hop(c, x + W * .03, y + H * .22, W * .94, H * .92, H * .3, sang ? 'rgba(60,50,30,.16)' : 'rgba(0,0,0,.35)');
  c.beginPath(); c.roundRect(x, y, W, H, [H * .2, H * .2, H * .42, H * .42]);
  c.fillStyle = doc(c, 0, y, 0, y + H, [0, '#FFFFFF'], [.5, '#EEF1F5'], [.8, '#C6CED8'], [1, '#919CAA']); c.fill();
  c.fillStyle = doc(c, x, 0, x + W, 0, [0, 'rgba(60,70,84,.34)'], [.06, 'rgba(60,70,84,0)'], [.94, 'rgba(60,70,84,0)'], [1, 'rgba(60,70,84,.34)']); c.fill();
  c.strokeStyle = 'rgba(60,70,84,.26)'; c.lineWidth = Math.max(1, W * .004); c.beginPath(); c.moveTo(x + W * .035, y + H * .6); c.lineTo(x + W * .965, y + H * .6); c.stroke();
  const ys = y + H * .735, hs = H * .15; hop(c, x + W * .07, ys, W * .86, hs, hs / 2, '#1B2129');
  if (on > .02) hop(c, x + W * .07, ys, W * .86, hs, hs / 2, mo(mau, .5 * on));
  const mocanh = tr(.0, .9, on), hc = hs * tr(1, .42, mocanh);
  hop(c, x + W * .072, ys + hs * mocanh * .95, W * .856, hc, hc / 2, doc(c, 0, ys, 0, ys + hs * 1.6, [0, '#F4F6F9'], [1, '#A3ADBA']));
  bau(c, x + W * .92, y + H * .36, H * .045, H * .045, on > .5 ? mau : '#8A93A0');
  if (on < 1) { c.beginPath(); c.roundRect(x, y, W, H, [H * .2, H * .2, H * .42, H * .42]); c.fillStyle = sang ? `rgba(233,229,220,${.4 * (1 - on)})` : `rgba(20,24,31,${.5 * (1 - on)})`; c.fill(); }
  c.restore();
}
function den(c, cx, tren, day, V, o = {}) {
  if (o.hinh === 'tran') return denTran(c, cx, tren, day, V, o); if (o.hinh === 'day') return denDay(c, cx, tren, day, V, o);
  const h = day - tren, R = o.R || h * .3, y = tren + h * (o.cao || .26), b = V.sang, bat = V.on, mau = V.mau, sang = o.sang, yd = y + R * .72;
  c.save();
  if (bat > .004) {
    const a = tr(.3, 1, b) * bat, rx = R * (o.hep ? 1.1 : tr(1.3, 1.75, b)), cao = day - yd;
    bau(c, cx, yd, R * 2.4, R * 2.4, tron(c, cx, yd, R * 2.4, [0, mo(mau, .34 * a)], [.4, mo(mau, .13 * a)], [1, mo(mau, 0)]));
    c.save(); c.translate(cx, yd); c.scale(rx / cao, 1); bau(c, 0, 0, cao * 1.08, cao * 1.08, tron(c, 0, 0, cao * 1.08, [0, mo(mau, .66 * a)], [.45, mo(mau, .3 * a)], [1, mo(mau, 0)])); c.restore();
    c.save(); c.translate(cx, day - h * .05); c.scale(1, .13); bau(c, 0, 0, rx * 1.12, rx * 1.12, tron(c, 0, 0, rx * 1.12, [0, mo(pha(mau, '#FFFFFF', .3), .9 * a)], [.55, mo(mau, .42 * a)], [1, mo(mau, 0)])); c.restore();
  }
  c.strokeStyle = sang ? '#8B8577' : '#4A535F'; c.lineWidth = Math.max(1.5, R * .03); c.beginPath(); c.moveTo(cx, tren - 40); c.lineTo(cx, y - R * .4); c.stroke();
  hop(c, cx - R * .13, y - R * .5, R * .26, R * .24, R * .06, '#C99A4E');
  const chup = new Path2D(); chup.moveTo(cx - R, yd); chup.bezierCurveTo(cx - R, y - R * .06, cx - R * .5, y - R * .3, cx, y - R * .3); chup.bezierCurveTo(cx + R * .5, y - R * .3, cx + R, y - R * .06, cx + R, yd); chup.closePath();
  c.fillStyle = doc(c, cx - R, 0, cx + R, 0, [0, sang ? '#59616C' : '#1D232B'], [.3, sang ? '#A9B1BC' : '#6E7886'], [.46, sang ? '#C9D0D8' : '#8E98A5'], [1, sang ? '#4A525D' : '#171C23']); c.fill(chup);
  if (bat > .004) { c.fillStyle = doc(c, 0, y - R * .3, 0, yd, [0, mo(mau, 0)], [1, mo(mau, .5 * tr(.4, 1, b) * bat)]); c.fill(chup); }
  bau(c, cx, yd, R, R * .15, '#2A313B');
  bau(c, cx, yd, R * .93, R * .115, sang ? '#4C545F' : '#0D1116'); if (bat > .004) { c.globalAlpha *= bat; bau(c, cx, yd, R * .93, R * .115, tron(c, cx, yd, R * .93, [0, pha(mau, '#FFFFFF', .4 + .6 * b)], [.6, pha(mau, '#FFFFFF', .15 + .4 * b)], [1, pha(mau, '#0E1014', .3 - .3 * b)])); }
  c.restore();
}
function denTran(c, cx, tren, day, V, o) {
  const h = day - tren, R = (o.R || h * .3) * 1.12, y = tren + h * .2, b = V.sang, bat = V.on, mau = V.mau, s = o.sang, ry = R * .2, d = R * .24;
  c.save();
  if (bat > .004) { const a = tr(.3, 1, b) * bat, cao = day - y; quangDet(c, cx, y + d, R * 2.2, R * 1.5, [0, mo(mau, .4 * a)], [.45, mo(mau, .14 * a)], [.78, mo(mau, .03 * a)], [1, mo(mau, 0)]);
    c.save(); c.translate(cx, y + d); c.scale(R * 1.5 / cao, 1); bau(c, 0, 0, cao * 1.05, cao * 1.05, tron(c, 0, 0, cao * 1.05, [0, mo(mau, .5 * a)], [.5, mo(mau, .2 * a)], [1, mo(mau, 0)])); c.restore(); }
  c.fillStyle = doc(c, cx - R * 1.7, 0, cx + R * 1.7, 0, [0, s ? 'rgba(120,112,98,0)' : 'rgba(150,165,180,0)'], [.5, s ? 'rgba(120,112,98,.5)' : 'rgba(150,165,180,.4)'], [1, s ? 'rgba(120,112,98,0)' : 'rgba(150,165,180,0)']); c.fillRect(cx - R * 1.7, y - ry - 2, R * 3.4, 3);
  const than = new Path2D(); than.moveTo(cx - R, y); than.lineTo(cx - R * .97, y + d); than.ellipse(cx, y + d, R * .97, ry, 0, PI, 0, true); than.lineTo(cx + R, y); than.ellipse(cx, y, R, ry, 0, 0, PI, true); than.closePath();
  c.fillStyle = doc(c, cx - R, 0, cx + R, 0, [0, s ? '#8B94A0' : '#59626E'], [.35, s ? '#F4F6F8' : '#C9D1DA'], [1, s ? '#7C8592' : '#4A525D']); c.fill(than);
  bau(c, cx, y + d, R * .9, ry * .9, s ? '#E7EBEF' : '#39424F'); if (bat > .004) { c.globalAlpha *= bat; bau(c, cx, y + d, R * .9, ry * .9, tron(c, cx, y + d, R * .9, [0, pha(mau, '#FFFFFF', .4 + .6 * b)], [.7, pha(mau, '#FFFFFF', .2 + .4 * b)], [1, pha(mau, '#0E1014', .25 - .25 * b)])); }
  c.restore();
}
function denDay(c, cx, tren, day, V, o) {
  const h = day - tren, R = (o.R || h * .3) * (o.R ? 1.18 : 1.04), y = tren + h * (o.R ? .56 : .64), b = V.sang, bat = V.on, mau = V.mau, s = o.sang, a = tr(.3, 1, b) * bat;
  c.save(); const p = new Path2D(); p.moveTo(cx - R, y - R * .62); p.lineTo(cx - R, y - R * .1); p.quadraticCurveTo(cx - R, y, cx - R * .9, y); p.lineTo(cx + R * .9, y); p.quadraticCurveTo(cx + R, y, cx + R, y - R * .1); p.lineTo(cx + R, y - R * .62);
  if (bat > .004) { quangDet(c, cx, y - R * .1, R * 1.75, R * 1.35, [0, mo(mau, .5 * a)], [.5, mo(mau, .2 * a)], [.8, mo(mau, .05 * a)], [1, mo(mau, 0)]); }
  c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = s ? '#B9B2A4' : '#39424F'; c.lineWidth = R * .13; c.stroke(p);
  if (bat > .004) for (const [w, k] of [[.42, .12], [.27, .2], [.15, .9]]) { c.strokeStyle = mo(k > .5 ? pha(mau, '#FFFFFF', .25 + .45 * b) : mau, k * (k > .5 ? bat : a)); c.lineWidth = R * w; c.stroke(p); }
  c.lineCap = 'butt'; c.strokeStyle = s ? 'rgba(60,66,76,.45)' : 'rgba(14,16,20,.5)'; c.lineWidth = R * .035; for (const k of [-.72, -.43, -.14, .14, .43, .72]) { c.beginPath(); c.moveTo(cx + k * R, y - R * .06); c.lineTo(cx + k * R, y + R * .06); c.stroke(); }
  c.restore();
}
const DOI = [[.47, .12, 1.1, .3], [.6, .09, 1.7, 2.1], [.76, .07, 1.3, 4.4]];
function doi(w, h, [y, b, f, p], them = 0, dx = 0, d = 0) {
  const q = new Path2D(); q.moveTo(-d, h + 2);
  for (let i = 0; i <= 36; i++) { const x = -d + (w + 2 * d) * i / 36, u = (x + dx) / 529; q.lineTo(x, h * (y + them) + h * b * (Math.sin(u * f * 2 * PI + p) * .62 + Math.sin(u * f * 4.3 + p * 1.7) * .38)); }
  q.lineTo(w + d, h + 2); q.closePath(); return q;
}
function canhLoc(c, w, h, V, o) {
  const s = o.sang, on = V.on, biet = o.mau ? on : 0, mau = o.mau || '#8FA0AE', d = o.mau ? kep(V.nac / 5) : 0, tt = s ? '#C9CDD1' : '#1C232B', nn = k => pha(tt, k, biet);
  const tr1 = s ? '#9ED2EA' : '#1B5F83', tr2 = s ? '#E9F5F3' : '#74C3BE', suong = pha(s ? '#E8E2D6' : '#6B7178', mau, s ? .38 : .36);
  c.fillStyle = doc(c, 0, 0, 0, h * .8, [0, nn(pha(tr1, suong, d * .92))], [1, nn(pha(tr2, suong, d * .9))]); c.fillRect(0, 0, w, h);
  const mdoi = s ? ['#8DC1C4', '#5FA39B', '#2F7F72'] : ['#3E9A9C', '#24757A', '#12494F'];
  DOI.forEach((k, i) => { c.fillStyle = pha(pha(tt, s ? '#8E959C' : '#0B0F14', .12 + .14 * i), pha(mdoi[i], suong, kep(d * (1.25 - i * .3))), biet); if (i || biet > .02) { c.globalAlpha = i ? 1 : biet; c.fill(doi(w, h, k)); c.globalAlpha = 1; }
    c.fillStyle = doc(c, 0, h * (k[0] - .16), 0, h * (k[0] + .24), [0, mo(suong, 0)], [1, mo(suong, (.28 + .62 * d) * biet)]); if (i < 2) c.fillRect(0, h * (k[0] - .16), w, h * .5); });
  if (d * biet > .15) for (let i = 0; i < 4; i++) { const x = ((V.pS * (i % 2 ? .6 : 1) + i * .31) % 1.6 - .3) * w, y = h * (.42 + .13 * i), r = Math.max(w * .34, h * .5); c.save(); c.translate(x, y); c.scale(1, .3); bau(c, 0, 0, r, r, tron(c, 0, 0, r, [0, mo(suong, .62 * d * biet)], [1, mo(suong, 0)])); c.restore(); }
  if (o.mau) for (let i = 0, n = V.bui; i < n; i++) { const p = (V.pS * (1 + ngau(i)) + ngau(i + 7)) % 1; bau(c, p * w, h * (.08 + .8 * ngau(i + 3)) + Math.sin(p * 9 + i) * 8, 1.4 + 2.4 * ngau(i + 5), 1.4 + 2.4 * ngau(i + 5), mo(pha(s ? '#6B5B44' : '#EFE6D6', mau, .4), .62 * Math.min(1, n - i) * Math.min(1, p * 6, (1 - p) * 6))); }
  gioNgang(c, w, h, V, '#FFFFFF', .7, 3);
}
function canhDen(c, w, h, V, o) {
  const s = o.sang, b = V.sang * V.on, k = tr(0, 1, Math.min(1, b * 1.15 + (V.on > .5 ? .18 : 0) * V.on)), m = V.mau, dem1 = s ? '#C9CDD6' : '#0F1520', dem2 = s ? '#DFE1E6' : '#1B2433';
  c.fillStyle = doc(c, 0, 0, 0, h, [0, pha(dem1, pha(m, s ? '#FFFFFF' : '#2A1B12', s ? .3 : .5), k * .95)], [.7, pha(dem2, pha(m, '#FFFFFF', s ? .4 : .06), k * .92)], [1, pha(dem2, m, k * .8)]); c.fillRect(0, 0, w, h);
  if (k < .9) for (let i = 0; i < 26; i++) bau(c, w * ngau(i + 2), h * .58 * ngau(i + 30), 1 + ngau(i) * 1.3, 1 + ngau(i) * 1.3, mo(s ? '#7E8798' : '#DCE6F5', (.75 - k) * (.35 + .65 * ngau(i + 8))));
  const y = tr(h * .8, h * .2, V.on * tr(.2, 1, V.sang)), x = w * (o.mx || .72), r = Math.min(h * .15, 58);
  bau(c, x, y, r * 6, r * 6, tron(c, x, y, r * 6, [0, mo(pha(m, '#FFFFFF', .35), .85 * k)], [.3, mo(m, .42 * k)], [1, mo(m, 0)])); bau(c, x, y, r, r, mo(pha(m, '#FFFFFF', .72), kep(V.on * 1.4)));
  const dat = s ? '#A9AFBA' : '#0B1018', an = [.32, .2, .08];
  [[.6, .05, 1.2, 1], [.7, .05, 1.6, 3], [.82, .04, 1.1, 5]].forEach((q, i) => { c.fillStyle = pha(pha(dat, '#FFFFFF', s ? .24 - i * .1 : .07 - i * .03), m, an[i] * k * 1.4); c.fill(doi(w, h, q)); });
}
function canhQuatC(c, w, h, V, o) {
  const s = o.sang, on = V.on, m = o.mau, g = V.gio;
  c.fillStyle = doc(c, 0, 0, 0, h, [0, pha(s ? '#D5DDE2' : '#141B22', pha(m, s ? '#FFFFFF' : '#0E1014', s ? .45 : .56), on)], [1, pha(s ? '#E9ECEE' : '#1E2730', pha(m, s ? '#FFFFFF' : '#0E1014', s ? .72 : .3), on)]); c.fillRect(0, 0, w, h);
  gioNgang(c, w, h, V, s ? '#1E8E80' : '#D9FFF7', .85, 7);
  const n = Math.round(w / 15);
  for (let l = 0; l < 3; l++) { const goc = (.1 + .52 * g) * on * (.8 + .1 * l) + Math.sin(V.pC * 2 * PI * (1 + .22 * l) + l * 1.9) * (.03 + .13 * g) * on;
    c.save(); c.translate(0, h + 6); c.transform(1, 0, -goc * 1.15, 1, 0, 0); c.strokeStyle = pha(pha(s ? '#7C9A93' : '#26404a', m, on * (.2 + .22 * l)), s ? '#24584F' : '#0B1216', s ? .1 + .2 * l : .42 - .16 * l); c.lineWidth = 2.6 + l * .8; c.lineCap = 'round'; c.beginPath();
    for (let i = -4; i < n + 5; i++) { const x = (i + ngau(i + l * 50) * .9) * 15 + l * 5, cao = h * (.6 - .13 * l) * (.5 + .6 * ngau(i * 3 + l)); c.moveTo(x, 0); c.quadraticCurveTo(x - 2, -cao * .6, x + cao * .16, -cao); }
    c.stroke(); c.restore(); }
}
function canhDh(c, w, h, V, o) {
  const s = o.sang, on = V.on, m = o.mau, nen = s ? '#E4E7EB' : '#151B23', nen2 = s ? '#EFF1F3' : '#1D2530';
  c.fillStyle = doc(c, 0, 0, 0, h * .7, [0, pha(nen, pha(m, s ? '#FFFFFF' : '#0E1014', s ? .4 : .55), on)], [1, pha(nen2, pha(m, s ? '#FFFFFF' : '#0E1014', s ? .78 : .22), on)]); c.fillRect(0, 0, w, h);
  [[.46, .035, 1, 0], [.58, .04, 1.4, 2], [.73, .045, 1.1, 4]].forEach((q, i) => { const dx = Math.sin((V.pC * (i % 2 ? -1 : 1) + i * .3) * 2 * PI) * 26 * on;
    c.save(); c.translate(dx, 0); c.fillStyle = pha(pha(s ? '#C9D0D8' : '#26303B', m, on * (.72 - i * .1)), s ? '#FFFFFF' : '#0B1016', s ? .34 - .16 * i : .2 + .2 * i); c.fill(doi(w, h, q, 0, 0, 40)); c.restore(); });
  gioNgang(c, w, h, V, '#FFFFFF', .7, 4);
}
function gioNgang(c, w, h, V, mau, a, n) {
  if (V.gio > .01) for (let i = 0; i < n; i++) { const y = h * (.14 + .56 * (i + .5) / n), L = w * (.5 + .25 * ngau(i + 4)), x = w * (ngau(i + 11) * .55 - .02), q = new Path2D(), b = h * .045;
    q.moveTo(x - L * .64, y - b * .4); q.bezierCurveTo(x - L * .42, y + b * .2, x - L * .22, y + b * .73, x, y); q.bezierCurveTo(x + L * .3, y - b, x + L * .55, y + b, x + L, y - b * .4); luong(c, q, x, y, x + L, y, (V.pG * (.8 + .4 * ngau(i)) + ngau(i + 17)) % 1, 3.4, mau, a * Math.min(1, .35 + V.gio) * V.on, .6); }
}
const L_ = {
  tat: ['Tắt', 'Off'], bat: ['Bật', 'On'], mat: ['Không kết nối', 'Unavailable'], chuaro: ['Chưa rõ', 'Unknown'], chuaso: ['Chưa có số đo', 'No reading'], bui: ['Bụi mịn PM2.5', 'PM2.5'], buicuoi: ['Bụi mịn {0}, số cuối', 'PM2.5 {0}, last'],
  aq: [['Tốt', 'Trung bình', 'Kém', 'Xấu', 'Rất xấu', 'Nguy hại'], ['Good', 'Moderate', 'Poor', 'Bad', 'Very bad', 'Hazardous']],
  cap: ['Cấp {0}', 'Level {0}'], capn: ['Cấp {0}/{1}', 'Level {0}/{1}'], auto: ['Tự động', 'Auto'], ngu: ['Ngủ', 'Sleep'], thuong: ['Thường', 'Normal'], tunhien: ['Tự nhiên', 'Natural'], manh: ['Mạnh', 'Boost'],
  chedo: ['Chế độ', 'Mode'], tocdo: ['Tốc độ', 'Speed'], xoay: ['Xoay', 'Swing'], dungyen: ['Đứng yên', 'Fixed'], huonggio: ['Hướng gió', 'Airflow'], loc: ['Lõi lọc', 'Filter'], conlai: ['còn lại', 'left'], nhiet: ['Nhiệt độ', 'Temp'], am: ['Độ ẩm', 'Humidity'], khoa: ['Khóa trẻ em', 'Child lock'],
  sang: ['Độ sáng', 'Brightness'], trang: ['Màu trắng', 'White tone'], mau: ['Màu', 'Colour'], amap: ['Ấm', 'Warm'], vua: ['Vừa', 'Neutral'], lanhtr: ['Trắng', 'Cool'],
  phong: ['Phòng', 'Room'], dat: ['Đặt', 'Set'], ndat: ['Nhiệt độ đặt', 'Set temperature'], gio: ['Gió', 'Fan'], lanh: ['Lạnh', 'Cool'], kho: ['Khô', 'Dry'], quat: ['Quạt', 'Fan'], suoi: ['Sưởi', 'Heat'], danglanh: ['Đang làm lạnh', 'Cooling'], dangsuoi: ['Đang sưởi', 'Heating'], dangnghi: ['Đang nghỉ', 'Idle'], danghut: ['Đang hút ẩm', 'Drying'], dangquat: ['Đang quạt', 'Fan only'], dangxa: ['Đang xả băng', 'Defrosting'], dangam: ['Đang làm nóng máy', 'Preheating'], cdsuoi: ['Chế độ sưởi', 'Heat mode'], cdlanh: ['Chế độ lạnh', 'Cool mode'], heat_cool: ['Hai chiều', 'Dual'],
  dtat: ['Tắt', 'Off'], ddoc: ['Dọc', 'Vertical'], dngang: ['Ngang', 'Sideways'], dca: ['Cả hai', 'Both'], daogio: ['Đảo gió', 'Swing'], giutu: ['Giữ không dưới', 'Keep above'], giuden: ['Giữ không quá', 'Keep below'], giukhoang: ['Khoảng nhiệt độ giữ', 'Temperature range'], tu: ['Từ', 'From'], den: ['Đến', 'To'],
  denq: ['Đèn của quạt', 'Fan light'], denbat: ['Đèn bật', 'Light on'], chieu: ['Chiều quay', 'Rotation'], xuoi: ['Xuôi', 'Forward'], nguoc: ['Ngược', 'Reverse'], lenhcuoi: ['Theo lệnh cuối', 'Last command'], doanl: ['Máy không báo trạng thái', 'State not reported'],
  t_den5: ['Đèn kệ tivi', 'TV shelf strip'], t_den6: ['Đèn trần khách', 'Living ceiling light'], t_doan: ['Quạt điều khiển hồng ngoại', 'IR fan'],
  thap: ['Thấp', 'Low'], gvua: ['Vừa', 'Medium'], cao: ['Cao', 'High'], thaylo: ['Sắp phải thay lõi lọc', 'Replace filter soon'], them: ['Thêm', 'More'], mucsan: ['Mức sẵn', 'Presets'],
  t_loc: ['Máy lọc phòng khách', 'Living room purifier'], t_den: ['Đèn phòng khách', 'Living room light'], t_den2: ['Đèn bàn ăn', 'Dining pendant'], t_den4: ['Đèn phòng ngủ', 'Bedroom light'], t_quat3: ['Quạt phòng ngủ', 'Bedroom fan'], t_quat4: ['Quạt trần', 'Ceiling fan'], t_den3: ['Đèn bếp', 'Kitchen light'], t_quat: ['Quạt phòng khách', 'Living room fan'], t_dh: ['Điều hòa phòng ngủ', 'Bedroom AC'], t_quat2: ['Quạt bếp', 'Kitchen fan'], t_dh2: ['Điều hòa bếp', 'Kitchen AC'], t_loc2: ['Máy lọc phòng ngủ', 'Bedroom purifier'],
  ctn: ['Không khí trong phòng', 'Indoor air'], chuan: ['Mức đánh giá theo chuẩn Việt Nam cho không khí ngoài trời, chỉ để tham khảo.', 'Rated on the Vietnamese outdoor air scale, for reference only.'], hutvao: ['Hút bụi vào', 'Dust in'], thoira: ['Thổi khí sạch', 'Clean air out'], khac: ['Khác', 'Other'], daday: ['Bụi mịn trong phòng', 'Fine dust in this room'], dungtot: ['dùng tốt', 'in good shape'],
};
Object.assign(L_, {
  hieuung: ['Hiệu ứng', 'Effect'], khongco: ['Không', 'None'], daodoc: ['Đảo gió dọc', 'Vertical swing'], daongang: ['Đảo gió ngang', 'Horizontal swing'], amdat: ['Độ ẩm đặt', 'Target humidity'], sansan: ['Chế độ sẵn', 'Preset'], away: ['Vắng nhà', 'Away'], home: ['Ở nhà', 'Home'], boost: ['Tăng cường', 'Boost'], tietkiem: ['Tiết kiệm', 'Eco'], socuoi: ['{0} {1}, số cuối', '{0} {1}, last'],
});
let NN = 'vi';
const t_ = (k, ...a) => { let s = L_[k] ? L_[k][NN === 'en' ? 1 : 0] : k;
  a.forEach((v, i) => s = s.replace(`{${i}}`, v)); return s; };
const AQ = ['#4ADE80', '#F2D046', '#FF9F43', '#FF6B6B', '#B98AFF', '#C98A5A'], MOC = [0, 25, 50, 80, 150, 250, 400], MOC10 = [0, 50, 150, 250, 350, 420, 500];
const ct1 = r => r && { ...r, ct: 1 };
const dsHang = (l, ds, chon, a) => ds && ds.length > 1 ? ds.length > 6 ? { l: t_(l), t: 'chon', so: chon ? t_(chon) : t_('khongco'), ds, chon, k: a } : { l: t_(l), t: 'nut', ds: ds.map(k => ({ l: t_(k), on: k === chon, a: `${a}:${k}` })) } : null;
const mocCua = s => s.do === 'pm10' ? MOC10 : MOC, coNac = s => !s.do || s.do === 'pm10', DV = { pm10: ['PM10', 'µg/m³'], pm1: ['PM1', 'µg/m³'], aqi: ['AQI'] };
const nacBui = (p, M = MOC) => { let i = 0; while (i < 5 && p > M[i + 1]) i++; return i; }, viTri = (p, M = MOC) => { const i = nacBui(p, M); return kep((i + (p - M[i]) / (M[i + 1] - M[i])) / 6, 0, .995); };
const doC = (v, buoc = 1) => { if (v == null) return '–'; const n = buoc * 10 % 1 ? 2 : 1, r = +v.toFixed(n); return (r % 1 ? String(r) : r.toFixed(buoc < 1 ? 1 : 0)).replace('.', NN === 'vi' ? ',' : '.') + '°'; };
const bacK = k => k < 3500 ? 'amap' : k < 5000 ? 'vua' : 'lanhtr';
const mauK = k => k < 4000 ? pha('#FFB45C', '#FFE2B6', (k - 2700) / 1300) : pha('#FFE2B6', '#B9D2FF', (k - 4000) / 2500);
const MCD = { lanh: '#5AA9FF', suoi: '#FF8A4C', kho: '#3DD6C1', quat: '#A9BACB', auto: '#7CC4FF', heat_cool: '#7CC4FF' }, ICD = { heat_cool: 'ic_ui_auto', lanh: 'ic_ui_snow', suoi: 'ic_weather_sunny', kho: 'ic_sensor_humidity', quat: 'ic_dev_fan', auto: 'ic_ui_auto', ngu: 'ic_weather_night', thuong: 'ic_dev_fan', tunhien: 'ic_ui_leaf', manh: 'ic_ui_favorite' };
const TH = {
  toi: { the: '#1A1E25', vien: '#2A303A', chu: '#F2F4F7', phu: '#B9C1CC', nut: '#2B323D', nutv: '#3A4350', ranh: '#333B47', toi: '#14171C' },
  sang: { sang: 1, the: '#FBFAF7', vien: '#DDD7CC', chu: '#1A1E25', phu: '#4F5763', nut: '#E9E5DC', nutv: '#D3CCBE', ranh: '#D9D3C7', toi: '#14171C' },
};
const MAU = {
  loc: { loai: 'loc', ten: 't_loc', on: 1, pm: 12, cds: ['auto', 'ngu', 'manh'], cd: 'auto', nac: 4, cap: 2, loc: 62, nhiet: 27, am: 58, khoa: 0 },
  den: { loai: 'den', ten: 't_den', on: 1, sang: 80, k: 3000, coK: 1 },
  quat: { loai: 'quat', ten: 't_quat', on: 1, nac: 3, cap: 2, cds: ['thuong', 'tunhien', 'ngu'], cd: 'thuong', xoay: 1 },
  dh: { loai: 'dh', ten: 't_dh', on: 1, phong: 28, dat: 25, buoc: 1, tmin: 16, tmax: 30, cds: ['lanh', 'kho', 'quat', 'auto'], cd: 'lanh', viec: 'danglanh', gios: ['auto', 'thap', 'gvua', 'cao'], gio: 'auto', daos: ['dtat', 'ddoc', 'dngang', 'dca'], dao: 'ddoc' },
};
const TT = {
  bat: {}, tat: { on: 0 }, mat: { mat: 1 }, trong: { loc: { pm: null }, den: { sang: null }, quat: { cap: null }, dh: { phong: undefined, dat: null, viec: undefined, cd: 'quat' } },
  goc: { loc: { pm: undefined, nac: 0, loc: undefined, nhiet: undefined, am: undefined, khoa: undefined, cds: ['auto', 'ngu'] }, den: { sang: undefined, coK: 0, ten: 't_den3' }, quat: { nac: 0, cds: [], cd: undefined, xoay: undefined, ten: 't_quat2' }, dh: { phong: undefined, viec: undefined, cds: ['lanh'], gios: [], ten: 't_dh2' } },
  vua: { loc: { pm: 38 } }, kem: { loc: { pm: 66, cap: 3 } }, xau: { loc: { pm: 118, cap: 4, cd: 'manh' } }, ratxau: { loc: { pm: 190, cap: 4, cd: 'manh' } }, hai: { loc: { pm: 290, cap: 4, cd: 'manh' } }, loi: { loc: { loc: 6 } }, chibui: { loc: { nac: 0, loc: undefined, nhiet: undefined, am: undefined } },
  doan: { doan: 1 }, amgon: { dh: { gios: [], daos: undefined, amdat: 55, sans: ['home', 'away'], san: 'home', cds: ['lanh'] } }, quatden: { quat: { denq: 1, sangq: 70 } }, chieugon: { quat: { nac: 0, cds: [], cd: undefined, xoay: undefined, chieu: 0 } }, khoang: { dh: { cd: 'heat_cool', viec: 'danglanh', dat: undefined, thap: 20, cao: 25, cds: ['lanh', 'suoi', 'heat_cool', 'kho'] } }, khoangle: { dh: { cd: 'heat_cool', viec: undefined, dat: undefined, phong: undefined, thap: 20.5, cao: 25.5, buoc: .5, cds: ['lanh', 'suoi', 'heat_cool'] } }, qdencd: { quat: { tran: 1, ten: 't_quat4', nac: 0, cap: undefined, denq: 1, sangq: 70, chieu: 0, xoay: 1 } }, qden: { quat: { tran: 1, ten: 't_quat4', denq: 1, sangq: 70, chieu: 0, xoay: undefined } }, qdentat: { quat: { tran: 1, ten: 't_quat4', on: 0, denq: 1, sangq: 70, chieu: 0, xoay: undefined } }, qden0: { quat: { tran: 1, ten: 't_quat4', denq: 0, chieu: 1, xoay: undefined } }, pm10: { loc: { do: 'pm10', pm: 180, cap: 3 } }, pm1: { loc: { do: 'pm1', pm: 9 } }, aqi: { loc: { do: 'aqi', pm: 42 } }, dayduh: { dh: { gios: ['auto', 'thap', 'gvua', 'cao', 'Turbo', 'Quiet', 'Night'], gio: 'Quiet', daon: ['dtat', 'dngang'], daonc: 'dtat', amdat: 55, sans: ['home', 'away', 'boost', 'tietkiem', 'ngu', 'Comfort', 'Activity'], san: 'home' } }, hieu: { den: { coMau: 1, mauDen: '#A78BFA', k: null, sang: 60, hieus: ['khongco', 'Rainbow', 'Fire', 'Ocean', 'Party', 'Candle', 'Sunrise', 'Forest'], hieu: 'Ocean' } }, khoangd: { dh: { cd: 'heat_cool', viec: undefined, dat: 22, phong: 20, thap: 20, cao: 25, cds: ['lanh', 'suoi', 'heat_cool', 'kho'] } }, khoangsat: { dh: { cd: 'heat_cool', viec: undefined, dat: undefined, phong: 24, thap: 24, cao: 24.5, buoc: .5, cds: ['lanh', 'suoi', 'heat_cool'] } }, nhieu: { dh: { cds: ['lanh', 'suoi', 'kho', 'quat', 'auto', 'heat_cool'], gios: ['auto', 'thap', 'gvua', 'cao', 'turbo'] }, quat: { tran: 1, ten: 't_quat4', denq: 1, sangq: 70, chieu: 0, xoay: 1, cds: ['thuong', 'tunhien', 'ngu', 'eco', 'turbo'] } }, qdennull: { quat: { tran: 1, ten: 't_quat4', denq: 0, sangq: null, chieu: 0, xoay: undefined } }, hepk: { den: { kmin: 2200, kmax: 2700, k: 2400 } }, k4000: { den: { kmin: 2200, kmax: 4000, k: 4000 } }, oat: { den: { hinh: 'tran', ten: 't_den6' } }, day: { den: { hinh: 'day', ten: 't_den5', mauDen: '#A78BFA', coK: 0, coMau: 1, sang: 60 } },
  hong: { den: { ten: 't_den2', mauDen: '#F472B6', coK: 0, coMau: 1, sang: 40 } }, kho: { dh: { cd: 'kho', viec: undefined } }, nong: { dh: { phong: 33, dat: 24 } }, mau: { den: { ten: 't_den2', mauDen: '#A78BFA', coK: 0, coMau: 1, sang: 60 } }, trang: { den: { k: 6000, sang: 100 } }, mo: { den: { sang: 15, k: 2700 } }, manh: { quat: { cap: 3 } }, nhe: { quat: { cap: 1 } }, sau: { quat: { nac: 6, cap: 4, ten: 't_quat3' } }, tran: { quat: { tran: 1, ten: 't_quat4' } }, tay: { loc: { cd: null, cap: 3 } }, locnull: { loc: { loc: null } }, la: { loc: { cds: ['auto', 'Silent Night', 'eco', 'pollen', 'turbo'], cd: 'Silent Night' }, quat: { cds: ['Gió biển', 'eco'], cd: 'Gió biển' } }, khongro: { on: null }, ngu2: { den: { ten: 't_den4' } }, du: { den: { coMau: 1, mauDen: '#F472B6', k: null, sang: 70 } }, lamnong: { dh: { cd: 'suoi', viec: 'dangam', phong: 17, dat: 22, cds: ['lanh', 'suoi', 'auto'] } }, tusuoi: { dh: { cd: 'auto', viec: 'dangsuoi', phong: 17, dat: 22, gios: null } }, moc: { loc: { pm: 50, am: 58.37, loc: 61.74 } }, nac100: { quat: { nac: 100, cap: 62, ten: 't_quat3' } }, am: { dh: { dat: 16, phong: -5.5 } }, bon: { dh: { phong: undefined, viec: undefined, dat: 25.25, buoc: .25 } }, nua: { dh: { dat: 25.5, buoc: .5, phong: 28.4 } }, khongdat: { dh: { dat: undefined, phong: undefined, viec: undefined, cd: 'quat' } }, haichieu: { dh: { cd: 'heat_cool', viec: undefined, cds: ['lanh', 'suoi', 'heat_cool', 'kho'] } }, le: { dh: { dat: 27.5, buoc: .5, phong: 28.4 } }, doF: { dh: { dat: 77, tmin: 60, tmax: 86, phong: 100.4 } }, lech: { dh: { dat: 30.5, buoc: .5, phong: 12.5 } }, hutam: { dh: { cd: 'kho', viec: 'danghut' } }, qngu: { quat: { cd: 'ngu', cap: null } }, suoi: { dh: { cd: 'suoi', phong: 18, dat: 23, viec: 'dangsuoi', cds: ['lanh', 'suoi', 'kho', 'auto'] } }, nghi: { dh: { phong: 25, viec: 'dangnghi' } },
};
const mau_ = (loai, tt = 'bat') => { const s = { ...MAU[loai] }; for (const x of tt.split('.')) { const d = TT[x]; if (!d) throw Error('tình huống ' + x); Object.assign(s, 'loc den quat dh'.split(' ').some(k => k in d && typeof d[k] === 'object') ? d[loai] : d); } return s; };
function dich(s) {
  const on = s.on && !s.mat ? 1 : 0, pm = s.pm == null ? null : Math.round(s.pm), tl = s.nac ? (s.cap == null ? .4 : s.cap / s.nac) : .45;
  if (s.loai === 'loc') return { on, pm: pm ?? 0, nac: pm == null || !coNac(s) ? 0 : viTri(pm, mocCua(s)) * 6 - .5, bui: pm == null || !coNac(s) ? 0 : on * tr(2, 30, viTri(pm, mocCua(s))), gio: on * tr(.3, 1, tl) };
  if (s.loai === 'den') return { on, sang: s.sang == null ? (s.sang === null ? .3 : .85) : s.sang / 100, cm: s.mauDen || mauK(s.k || 3000) };
  if (s.loai === 'quat') return { on, gio: on * tl, dq: s.denq && !s.mat ? 1 : 0, sq: (s.sangq ?? 100) / 100 };
  return { on, gio: on * ({ thap: .35, gvua: .6, cao: 1 }[s.gio] || .55) * (/^dang(nghi|am)$/.test(s.viec) ? .35 : 1), dat: s.dat ?? 0, ben: (s.phong ?? 0) >= (s.dat ?? 0) ? 1 : -1 };
}
const TAU = { on: .09, sang: .09, pm: .22, nac: .22, bui: .35, gio: .45, dat: .06, ben: .06, dq: .09, sq: .09 };
const moV = (s, pg = 0) => ({ ...dich(s), mau: dich(s).cm, maq: AQ[nacBui(Math.round(s.pm ?? 0), mocCua(s))], co: s.pm != null, cd: s.dat != null, cs: s.sang != null, pG: .37 + pg, pB: .2 + pg, pS: .3 + pg, pC: .13 + pg, goc: .35 + pg });
function buoc(V, s, dt) {
  const d = dich(s), co = s.pm != null, cd = s.dat != null; if (co && !V.co) Object.assign(V, { pm: d.pm, nac: d.nac, maq: AQ[nacBui(d.pm, mocCua(s))] }); if (cd && !V.cd) V.dat = d.dat, V.ben = d.ben; if (s.sang != null && !V.cs) V.sang = d.sang; V.co = co; V.cd = cd; V.cs = s.sang != null;
  if (s.loai === 'loc') duoiMau(V, 'maq', AQ[nacBui(Math.round(V.pm), mocCua(s))], 1 - Math.exp(-dt / .12));
  for (const k in d) if (k !== 'cm') V[k] += (d[k] - V[k]) * (1 - Math.exp(-dt / (k === 'gio' && d.gio < V.gio ? .8 : TAU[k])));
  if (d.cm) duoiMau(V, 'mau', d.cm, 1 - Math.exp(-dt / .1));
  const g = V.gio, lt = s.loai === 'loc';
  V.pG += dt * (lt ? tr(.16, .62, g) : s.loai === 'dh' ? tr(.18, .5, g) : tr(.25, .95, g)) * (g > .01); V.pB += dt * tr(.1, .34, g) * V.on; V.pS += dt * tr(.014, .05, g) * (V.on > .01); V.pC += dt * (V.on > .01) * (s.loai === 'quat' ? tr(.1, .5, g) : tr(.03, .07, g)); V.goc += dt * g * 2 * PI * 1.55;
}
const capT = s => s.nac > 10 ? Math.round(s.cap / s.nac * 100) + '%' : t_('cap', s.cap);
const trangMuc = s => [['amap', 2700], ['vua', 4000], ['lanhtr', 6000]].map(([k, v]) => [k, kep(v, s.kmin || 2000, s.kmax || 6500), v]).filter(([, a, v]) => Math.abs(a - v) <= 400);
function moHinh(s, V) {
  s = { ...s }; for (const k of ['am', 'loc']) if (s[k] != null) s[k] = Math.round(s[k]);
  const m = { loai: s.loai, ten: t_(s.ten), v: s.mat ? 0 : V.on, on: !!s.on && !s.mat, mat: s.mat, ro: s.on == null && !s.mat, hang: [], tin: [] }, nut = (ds, chon, a) => ds.map((k, i) => ({ l: t_(k), ic: ICD[k], on: k === chon, a: `${a}:${k}` }));
  const cd = s.cds && s.cds.length > 1 ? { l: t_('chedo'), t: 'nut', ds: nut(s.cds, s.cd, 'cd') } : null, nac = s.nac ? { l: t_('tocdo'), t: 'nac', n: s.nac, cap: s.on ? s.cap || 0 : 0, cu: s.cap || 0, so: s.on && s.cap ? (s.nac > 10 ? capT(s) : `${s.cap}/${s.nac}`) : '–' } : null;
  if (s.loai === 'loc') {
    const co = s.pm != null, nc = co && coNac(s), i = nc ? nacBui(Math.round(V.pm), mocCua(s)) : 0; m.moc = mocCua(s); m.mau = nc ? V.maq : '#7CC9E8'; m.mauN = AQ[i]; m.coMau = nc; m.khongNac = !coNac(s);
    m.dem = [s.cd && t_(s.cd), s.nac && s.cap != null && s.on ? capT(s) : null].filter(Boolean).join(' · ');
    if (s.pm !== undefined) Object.assign(m, { nhan: t_('bui'), so: co ? String(Math.round(V.pm)) : '–', dv: co ? DV[s.do] || ['PM2.5', 'µg/m³'] : '', loi: nc ? t_('aq')[i] : '', cuoi: co && !s.on ? s.do ? t_('socuoi', DV[s.do][0], Math.round(s.pm)) : t_('buicuoi', Math.round(s.pm)) : '' }); else Object.assign(m, { chu: s.cd ? t_(s.cd) : t_('bat') });
    m.phu = s.pm === null ? t_('chuaso') : s.pm === undefined ? (s.nac && s.cap ? capT(s) : t_('bat')) : m.dem; m.ngan = s.cd ? t_(s.cd) : ''; m.nac = i; m.capn = s.nac && s.cap != null ? capT(s) : m.ngan; m.hang = [cd, nac].filter(Boolean);
    const het = s.loc != null && s.loc <= 10; if (s.loc !== undefined) m.tin.push({ ic: 'ic_dev_filter', so: s.loc === null ? '–' : s.loc + '%', l: t_('loc'), can: het }); if (s.nhiet != null) m.tin.push({ ic: 'ic_sensor_temperature', so: doC(s.nhiet), l: t_('nhiet') }); if (s.am != null) m.tin.push({ ic: 'ic_sensor_humidity', so: s.am + '%', l: t_('am') });
    if (het && s.on) m.canh = t_('thaylo');
    if (nac) m.cong = 'nac';
  } else if (s.loai === 'den') {
    m.mau = V.mau; if (s.sang !== undefined) { Object.assign(m, { so: s.sang === null ? '–' : String(Math.round(V.sang * 100)), dv: s.sang === null ? '' : '%', nhan: t_('sang'), cong: 'sang' }); m.hang.push({ l: t_('sang'), t: 'truot', v: s.sang === null ? 0 : V.sang * V.on, a: 'sang' }); } else m.chu = t_('bat');
    m.phu = s.sang === null ? t_('chuaso') : s.sang === undefined ? '' : s.mauDen ? t_('mau') : s.coK && s.k != null ? `${t_(bacK(s.k))} · ${s.k} K` : t_('bat');
    if (s.sang !== undefined) m.san = { l: t_('mucsan'), t: 'nut', ds: [10, 30, 60, 100].map(v => ({ l: v + '%', on: s.on && Math.abs(v - s.sang) < 5, a: 'sang:' + v })) }; const hu = dsHang('hieuung', s.hieus, s.hieu, 'hieu'); if (hu) m.hieu = hu;
    if (s.coK && trangMuc(s).length > 1) m.hang.push({ l: t_('trang'), t: 'nut', ds: trangMuc(s).map(([k, v]) => ({ l: t_(k), cham: mauK(v), on: !s.mauDen && s.k != null && bacK(s.k) === k, a: 'k:' + v })) });
    if (s.coMau) m.hang.push({ l: t_('mau'), t: 'mau', ds: ['#FFB45C', '#F472B6', '#A78BFA', '#5AA9FF'].map(x => ({ m: x, on: x === s.mauDen, a: 'mau:' + x })) });
    if (s.sang != null) m.hang.push(m.san);
  } else if (s.loai === 'quat') {
    m.mau = '#3DD6C1'; m.tran = s.tran; if (s.nac && s.cap != null) Object.assign(m, { so: s.nac > 10 ? String(Math.round(s.cap / s.nac * 100)) : String(s.cap), dv: s.nac > 10 ? '%' : '/' + s.nac, nhan: t_('tocdo') }); else if (s.nac && !(s.cd && s.cd !== 'thuong')) Object.assign(m, { so: '–', nhan: t_('tocdo') }); else m.chu = s.cd ? t_(s.cd) : t_('bat');
    m.phu = s.nac && s.cap == null && m.so ? t_('chuaso') : [m.so && s.cd && t_(s.cd), s.xoay ? t_('xoay') : null].filter(Boolean).join(' · '); if (nac) m.cong = 'nac'; m.hang = [nac, cd].filter(Boolean);
    if (s.denq != null) { m.denq = 1; m.hang.splice(nac ? 1 : 0, 0, { l: t_('denq'), t: 'denq', on: !!s.denq, v: s.sangq === undefined ? null : (s.sangq || 0) / 100 });   if (s.denq) m.phu = [m.phu, t_('denbat')].filter(Boolean).join(' · '); }
    if (s.xoay != null) m.hang.push({ l: t_('huonggio'), t: 'nut', ds: [{ l: t_('xoay'), ic: 'ic_ui_swing', on: !!s.xoay, a: 'xoay:1' }, { l: t_('dungyen'), ic: 'ic_ui_pause', on: !s.xoay, a: 'xoay:0' }] });
    if (s.chieu != null) m.hang.push({ l: t_('chieu'), t: 'nut', ct: 2, ds: ['xuoi', 'nguoc'].map((k, i) => ({ l: t_(k), on: s.chieu === i, a: 'chieu:' + i })) });
  } else {
    const viec = { danglanh: 'lanh', dangsuoi: 'suoi', dangam: 'suoi', danghut: 'kho' }[s.viec]; m.mau = MCD[viec || s.cd] || '#7CC4FF';
    const p = s.phong != null, d = s.dat != null, bt = s.buoc || 1, kh2 = s.thap != null && s.cao != null, sd = kh2 ? doC(s.thap, bt).replace('°', '') + '–' + doC(s.cao, bt) : d ? doC(Math.abs(V.dat - s.dat) < .03 ? s.dat : Math.round(V.dat / bt) * bt, bt) : '–', lam = viec && s.viec !== 'dangam'; m.icd = ICD[viec || s.cd];
    Object.assign(m, { khi: lam ? m.mau : pha('#A9BACB', m.mau, s.viec ? 0 : .3), quang: lam ? 1 : 0, luong: /^dang(nghi|am)$/.test(s.viec) ? 4 : lam ? 9 : 6 }); if (!p && s.dat === undefined && !kh2) m.chu = t_(s.cd); else Object.assign(m, { so: p ? doC(s.phong) : sd, nhan: p ? t_('phong') : kh2 ? '' : t_('dat'), datn: sd, coPhong: p });
    m.phu = s.viec ? t_(s.viec) : s.cd === 'lanh' ? t_('cdlanh') : s.cd === 'suoi' ? t_('cdsuoi') : t_(s.cd); if (m.chu) m.phu = t_('bat'); m.dat = kh2 ? { l: t_('giukhoang'), t: 'pm2', tu: doC(s.thap, bt), den: doC(s.cao, bt) } : s.dat === undefined ? null : { l: t_('ndat'), t: 'pm', so: sd, kh: !d }; m.hang = [m.dat, cd, s.gios && s.gios.length > 1 && { l: t_('gio'), t: 'nut', ds: s.gios.map(k => ({ l: t_(k), on: k === s.gio, a: 'gio:' + k })) }, s.daos && s.daos.length > 1 && { l: t_(s.daon?.length > 1 ? 'daodoc' : 'daogio'), t: 'nut', ct: 2, ds: s.daos.map(k => ({ l: t_(k), on: k === s.dao, a: 'dao:' + k })) }, ct1(dsHang('daongang', s.daon, s.daonc, 'daonc')), s.amdat != null && { l: t_('amdat'), t: 'pm1', ct: 1, d: 'A', so: s.amdat + '%' }, ct1(dsHang('sansan', s.sans, s.san, 'san'))].filter(Boolean); m.cong = s.dat !== undefined || kh2 ? 'dat' : null; m.congKh = !d || kh2; m.cap = p && d && !kh2 ? [s.phong, V.dat, V.ben] : null;   m.tran = 0; if (kh2) { m.khoang = p ? [s.phong, s.thap, s.cao] : null; if (p) { m.phuN = m.phu; m.phu += ' · ' + sd; } }
  }
  m.phu2 = cd ? { ic: s.cd ? ICD[s.cd] : 'ic_ui_auto', l: s.cd ? t_(s.cd) : t_('chedo'), a: 'cdke' } : null;
  m.nut = s.loai === 'loc' ? '#7CC9E8' : m.mau; m.hinh = s.hinh; m.doan = !!s.doan && !s.mat;
  if (!m.on || s.mat) { m.chu = s.mat ? t_('mat') : m.ro ? t_('chuaro') : t_('tat'); m.so = null; m.loi = ''; m.phu = s.mat || m.ro ? '' : m.cuoi || (s.loai === 'dh' && s.phong != null ? `${t_('phong')} ${doC(s.phong)}` : s.denq && !s.mat ? t_('denbat') : ''); m.canh = ''; m.phuN = null; }
  if (m.doan) { m.phu = [t_('lenhcuoi'), s.denq && t_('denbat')].filter(Boolean).join(' · '); m.phuN = null; m.cong = null; m.phu2 = { t: 'bt' }; m.bt = { t: 'nut', ds: [{ l: t_('bat'), a: 'bat' }, { l: t_('tat'), a: 'tat' }] }; }
  if (s.mat) { m.hang = []; m.tin = []; m.san = m.phu2 = m.cong = m.dat = m.khoang = null; }
  m.phuN ??= m.phu;
  m.icm = { loc: 'ic_dev_purifier_on', den: m.hinh === 'day' ? 'ic_dev_led_strip_on' : m.hinh === 'tran' ? 'ic_dev_light_ceiling_on' : 'ic_dev_bulb_on', quat: m.tran ? 'ic_dev_ceiling_fan' : 'ic_dev_fan', dh: 'ic_dev_ac_on' }[m.loai]; return m;
}
let NK = null;
const ghi = o => { if (NK) NK.push(o); };
const font = (sp, w = 400) => `${w} ${sp * SP}px L`;
function T(c, s, x, y, sp, mau, { w = 400, al = 'left', max = 1e9, min = 12, nen, soi = 1 } = {}) {
  if (!s) return 0; let z = sp; c.font = font(z, w); while (z > min && c.measureText(s).width > max) c.font = font(z = Math.max(min, z - 1), w);
  let u = s; while (c.measureText(u).width > max + .5 && u.length > 2) u = u.replace(/…?$/, '').slice(0, -1).trimEnd() + '…';
  c.textAlign = al; c.textBaseline = 'alphabetic'; const l = c.measureText(u).width, X = al === 'left' ? x : al === 'right' ? x - l : x - l / 2;
  if (NK && soi) { const k = c.getTransform(), b = c.measureText(u); let da; try { da = c.getImageData(k.e + X, k.f + y - b.actualBoundingBoxAscent, Math.max(1, l), Math.max(1, b.actualBoundingBoxAscent + b.actualBoundingBoxDescent)).data; } catch (e) { } ghi({ k: 'chu', s: u, goc: s, cat: u !== s, sp: z, w, mau, x: X + k.e, y: k.f + y - b.actualBoundingBoxAscent, r: l, h: b.actualBoundingBoxAscent + b.actualBoundingBoxDescent, tp: da && tuongPhan(da, mau) }); }
  c.fillStyle = mau; c.fillText(u, x, y); return l;
}
const sangTD = (r, g, b) => { const f = v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
function tuongPhan(d, m) { const a = sangTD(...rgb(m)), q = []; for (let i = 0; i < d.length; i += 4 * 7) { const b = sangTD(d[i], d[i + 1], d[i + 2]); q.push((Math.max(a, b) + .05) / (Math.min(a, b) + .05)); } q.sort((x, y) => x - y); return q[Math.floor(q.length * .04)] || 0; }
const soMau = (c, s) => { c.font = font(100, 300); return [...'0123456789'].map(d => s[0] + s.slice(1).replace(/\d/g, d)).map(u => [c.measureText(u).width, u]).sort((a, b) => b[0] - a[0])[0][1]; };
function So(c, so, dv, x, y, sp, mau, phu, max = 1e9) {
  const le = /^(-?\d+)([.,]\d+)°$/.exec(so); if (le) so = le[1] + '°'; const mau0 = soMau(c, so), rongLe = z => (c.font = font(z * .42), c.measureText(',0').width);
  const hai = Array.isArray(dv), z2 = hai ? 15 : z => Math.max(15, z * .3); let z = sp; const s2 = () => hai ? 15 : z2(z), r = (s = mau0) => { c.font = font(z, 300); const a = le ? Math.max(c.measureText(s).width, c.measureText(s.slice(0, -1)).width + rongLe(z)) : c.measureText(s).width; c.font = font(s2(), 400); return a + (dv ? Math.max(...[].concat(dv).map(t => c.measureText(t).width)) + z * .1 + 4 : 0); };
  while (z > (so.length > 7 ? 24 : 30) && r() > max) z -= 2; const w = r(so); let l; if (le) { const a = T(c, le[1], x, y, z, mau, { w: 300 }); l = Math.max(a + T(c, '°', x + a, y, z, mau, { w: 300 }), a + T(c, le[2], x + a, y, z * .42, mau, { max: rongLe(z) + 1, min: 12 })); } else l = T(c, so, x, y, z, mau, { w: 300 }); [].concat(dv || []).reverse().forEach((t, i) => T(c, t, x + l + z * .1 + 4, y - i * 24, s2(), phu)); return w; }
const ICO = {"ic_dev_ac_on": [["M5 4.5L19 4.5A2.5 2.5 0 0 1 21.5 7L21.5 12A2.5 2.5 0 0 1 19 14.5L5 14.5A2.5 2.5 0 0 1 2.5 12L2.5 7A2.5 2.5 0 0 1 5 4.5Z", 0], ["M5.5 11.5L18.5 11.5", 0], ["M18.98 8A1.38 1.38 0 0 1 16.23 8A1.38 1.38 0 0 1 18.98 8Z", 1], ["M8 16.5C8.9 17.62 8.9 17.62 8 18.75C7.1 19.88 7.1 19.88 8 21", 0], ["M12 16.5C12.9 17.62 12.9 17.62 12 18.75C11.1 19.88 11.1 19.88 12 21", 0], ["M16 16.5C16.9 17.62 16.9 17.62 16 18.75C15.1 19.88 15.1 19.88 16 21", 0]], "ic_dev_bulb_on": [["M9 17L9 15.8C9 14 6 12.2 6 9A6 6 0 0 1 18 9C18 12.2 15 14 15 15.8L15 17", 0], ["M9 17L15 17", 0], ["M10 20.5L14 20.5", 0], ["M10.2 13.5L12 10.5L13.8 13.5", 0], ["M2.6 9L4.2 9", 0], ["M19.8 9L21.4 9", 0], ["M4.3 3.6L5.4 4.7", 0], ["M19.7 3.6L18.6 4.7", 0]], "ic_dev_ceiling_fan": [["M12 2.5L12 6", 0], ["M9.5 6L14.5 6L14.5 7.5A2.5 2.5 0 0 1 9.5 7.5Z", 0], ["M9.5 8C6.6 7.6 3.8 7.9 2.5 9C3.8 10.3 6.8 10.4 9.7 9.4", 0], ["M14.5 8C17.4 7.6 20.2 7.9 21.5 9C20.2 10.3 17.2 10.4 14.3 9.4", 0], ["M14 12.2A2 2 0 0 1 12 14.2A2 2 0 0 1 10 12.2", 0], ["M10 12.2L14 12.2", 0], ["M8 15.5L7 17.5", 0], ["M16 15.5L17 17.5", 0], ["M12 16.5L12 18.8", 0]], "ic_dev_fan": [["M19 9.5A7 7 0 0 1 5 9.5A7 7 0 0 1 19 9.5Z", 0], ["M13.4 9.5A1.4 1.4 0 0 1 10.6 9.5A1.4 1.4 0 0 1 13.4 9.5Z", 0], ["M12.39 8.05C10.66 6.76 10.66 4.07 12.68 3.88C14.76 3.82 14.84 6.64 13.47 8.65", 0], ["M13.06 10.56C15.04 9.71 17.37 11.06 16.53 12.89C15.54 14.73 13.06 13.39 12 11.2", 0], ["M10.55 9.89C10.3 12.03 7.97 13.38 6.8 11.72C5.7 9.95 8.1 8.47 10.53 8.65", 0], ["M12 16.5L12 20.5", 0], ["M7.5 20.8L16.5 20.8", 0]], "ic_dev_filter": [["M6.5 5.5C6.5 4.1 9 3 12 3C15 3 17.500 4.1 17.500 5.500L17.500 18.500C17.500 19.900 15 21 12 21C9 21 6.500 19.900 6.500 18.500Z", 0], ["M6.500 5.500C6.500 6.900 9 8 12 8C15 8 17.500 6.900 17.500 5.500", 0], ["M9.500 11L9.500 17.500", 0], ["M12 11.300L12 17.800", 0], ["M14.500 11L14.500 17.500", 0]], "ic_dev_led_strip_on": [["M5.5 9L18.5 9A3 3 0 0 1 21.5 12L21.5 12A3 3 0 0 1 18.5 15L5.5 15A3 3 0 0 1 2.5 12L2.5 12A3 3 0 0 1 5.5 9Z", 0], ["M7.88 12A1.38 1.38 0 0 1 5.12 12A1.38 1.38 0 0 1 7.88 12Z", 1], ["M11.57 12A1.38 1.38 0 0 1 8.82 12A1.38 1.38 0 0 1 11.57 12Z", 1], ["M15.18 12A1.38 1.38 0 0 1 12.43 12A1.38 1.38 0 0 1 15.18 12Z", 1], ["M18.88 12A1.38 1.38 0 0 1 16.12 12A1.38 1.38 0 0 1 18.88 12Z", 1], ["M6.5 3.5L6.5 5.8", 0], ["M12 3.5L12 5.8", 0], ["M17.5 3.5L17.5 5.8", 0], ["M6.5 18.2L6.5 20.5", 0], ["M12 18.2L12 20.5", 0], ["M17.5 18.2L17.5 20.5", 0]], "ic_dev_light_ceiling_on": [["M12 2.5L12 5.5", 0], ["M4.5 13L4.5 13A7.5 7.5 0 0 1 12 5.5A7.5 7.5 0 0 1 19.5 13Z", 0], ["M14.2 13A2.2 2.2 0 0 1 12 15.2A2.2 2.2 0 0 1 9.8 13", 0], ["M12 17.6L12 20.5", 0], ["M7.6 16.6L5.9 18.9", 0], ["M16.4 16.6L18.1 18.9", 0]], "ic_dev_purifier_on": [["M9.5 2.5L14.5 2.5A3.5 3.5 0 0 1 18 6L18 18A3.5 3.5 0 0 1 14.5 21.5L9.5 21.5A3.5 3.5 0 0 1 6 18L6 6A3.5 3.5 0 0 1 9.5 2.5Z", 0], ["M15 8.5A3 3 0 0 1 9 8.5A3 3 0 0 1 15 8.5Z", 0], ["M9 14.5L15 14.5", 0], ["M9 17.5L15 17.5", 0], ["M12 8.5C12 7 13.2 6.6 14 7.2", 0], ["M12 8.5C12 10 10.8 10.4 10 9.8", 0]], "ic_sensor_humidity": [["M12 2.8C14.32 6.85 18.62 10.6 18.62 14.58A6.62 6.62 0 0 1 5.38 14.58C5.38 10.6 9.68 6.85 12 2.8Z", 0], ["M11.69 18.19A3.6 3.6 0 0 1 8.62 15.83", 0]], "ic_sensor_motion_detected": [["M16.3 4.3A1.8 1.8 0 0 1 12.7 4.3A1.8 1.8 0 0 1 16.3 4.3Z", 0], ["M13.6 8.2L11.2 13.6", 0], ["M11.2 13.6L13.8 16.6L13.3 21", 0], ["M11.2 13.6L9.4 17.2L6.3 18.8", 0], ["M8.2 11.2L10.4 8.7L13.6 8.2L15.6 11L18 11.8", 0], ["M2.5 9.5L5.5 9.5", 0], ["M2.5 13.5L6 13.5", 0]], "ic_sensor_temperature": [["M9.75 13.6L9.75 5.25L9.75 5.25A2.25 2.25 0 0 1 12 3A2.25 2.25 0 0 1 14.25 5.25L14.25 13.6L14.29 13.56A4.05 4.05 0 0 1 12 20.95A4.05 4.05 0 0 1 9.71 13.56", 0], ["M12 9L12 15", 0], ["M13.78 16.9A1.77 1.77 0 0 1 10.22 16.9A1.77 1.77 0 0 1 13.78 16.9Z", 1], ["M16.5 6L18.5 6", 0], ["M16.5 9.5L18.5 9.5", 0]], "ic_sys_brightness": [["M15.6 12A3.6 3.6 0 0 1 8.4 12A3.6 3.6 0 0 1 15.6 12Z", 0], ["M18.6 12L20.6 12", 0], ["M16.67 16.67L18.08 18.08", 0], ["M12 18.6L12 20.6", 0], ["M7.33 16.67L5.92 18.08", 0], ["M5.4 12L3.4 12", 0], ["M7.33 7.33L5.92 5.92", 0], ["M12 5.4L12 3.4", 0], ["M16.67 7.33L18.08 5.92", 0]], "ic_sys_info": [["M21 12A9 9 0 0 1 3 12A9 9 0 0 1 21 12Z", 0], ["M12 11L12 16.5", 0], ["M13.43 7.8A1.43 1.43 0 0 1 10.57 7.8A1.43 1.43 0 0 1 13.43 7.8Z", 1]], "ic_sys_language": [["M21 12A9 9 0 0 1 3 12A9 9 0 0 1 21 12Z", 0], ["M12 3C14.21 3 16 7.03 16 12C16 16.97 14.21 21 12 21C9.79 21 8 16.97 8 12C8 7.03 9.79 3 12 3", 0], ["M3 12L21 12", 0], ["M4.5 7.5L19.5 7.5", 0], ["M4.5 16.5L19.5 16.5", 0]], "ic_sys_link_off": [["M8 12 L5 15 A3 3 0 0 0 9 19.5 L12 16.5", 0], ["M12 7.5 L15 4.5 A3 3 0 0 1 19 9 L16 12", 0], ["M7 6 L8.5 8 M15.5 16 L17 18", 0]], "ic_sys_lock": [["M7.5 10.5L16.5 10.5A3 3 0 0 1 19.5 13.5L19.5 18.5A3 3 0 0 1 16.5 21.5L7.5 21.5A3 3 0 0 1 4.5 18.5L4.5 13.5A3 3 0 0 1 7.5 10.5Z", 0], ["M8 10.5L8 7L8 7A4 4 0 0 1 12 3A4 4 0 0 1 16 7L16 10.5", 0], ["M13.38 15.2A1.38 1.38 0 0 1 10.62 15.2A1.38 1.38 0 0 1 13.38 15.2Z", 1], ["M12 15.6L12 17.6", 0]], "ic_sys_power": [["M16.59 5.95A8 8 0 0 1 12 20.5A8 8 0 0 1 7.41 5.95", 0], ["M12 3L12 11", 0]], "ic_sys_sound": [["M4 9L4 15", 0], ["M8 6L8 18", 0], ["M12 3L12 21", 0], ["M16 7.5L16 16.5", 0], ["M20 10L20 14", 0]], "ic_ui_add": [["M12 4.5L12 19.5", 0], ["M4.5 12L19.5 12", 0]], "ic_ui_auto": [["M21 12A9 9 0 0 1 3 12A9 9 0 0 1 21 12Z", 0], ["M8.5 16.5 L12 7.5 L15.5 16.5 M9.7 13.5 H14.3", 0]], "ic_ui_check": [["M4.5 12.5L9.5 17.5L19.5 6.5", 0]], "ic_ui_chevron_left": [["M15 18.5L8.5 12L15 5.5", 0]], "ic_ui_chevron_right": [["M9 5.5L15.5 12L9 18.5", 0]], "ic_ui_favorite": [["M11.17 4.93A0.9 0.9 0 0 1 12.83 4.93L14.47 8.77A0.5 0.5 0 0 0 14.88 9.07L19.04 9.44A0.9 0.9 0 0 1 19.55 11.02L16.41 13.76A0.5 0.5 0 0 0 16.25 14.25L17.18 18.32A0.9 0.9 0 0 1 15.84 19.29L12.26 17.15A0.5 0.5 0 0 0 11.74 17.15L8.16 19.29A0.9 0.9 0 0 1 6.82 18.32L7.75 14.25A0.5 0.5 0 0 0 7.59 13.76L4.45 11.02A0.9 0.9 0 0 1 4.96 9.44L9.12 9.07A0.5 0.5 0 0 0 9.53 8.77Z", 0]], "ic_ui_grid": [["M5 3L8.5 3A2 2 0 0 1 10.5 5L10.5 8.5A2 2 0 0 1 8.5 10.5L5 10.5A2 2 0 0 1 3 8.5L3 5A2 2 0 0 1 5 3Z", 0], ["M15.5 3L19 3A2 2 0 0 1 21 5L21 8.5A2 2 0 0 1 19 10.5L15.5 10.5A2 2 0 0 1 13.5 8.5L13.5 5A2 2 0 0 1 15.5 3Z", 0], ["M5 13.5L8.5 13.5A2 2 0 0 1 10.5 15.5L10.5 19A2 2 0 0 1 8.5 21L5 21A2 2 0 0 1 3 19L3 15.5A2 2 0 0 1 5 13.5Z", 0], ["M15.5 13.5L19 13.5A2 2 0 0 1 21 15.5L21 19A2 2 0 0 1 19 21L15.5 21A2 2 0 0 1 13.5 19L13.5 15.5A2 2 0 0 1 15.5 13.5Z", 0]], "ic_ui_leaf": [["M5 19C4 11 9 5 20 4.500C20.500 14 15.500 20 8.500 18.500", 0], ["M4 21C6 16 9.500 12.500 14 10.500", 0]], "ic_ui_minus": [["M4.5 12L19.5 12", 0]], "ic_ui_pause": [["M9 5L9 19", 0], ["M15 5L15 19", 0]], "ic_ui_snow": [["M12 3L12 12", 0], ["M9.5 4.5L12 7L14.5 4.5", 0], ["M19.79 7.5L12 12", 0], ["M17.25 6.08L16.33 9.5L19.75 10.42", 0], ["M19.79 16.5L12 12", 0], ["M19.75 13.58L16.33 14.5L17.25 17.92", 0], ["M12 21L12 12", 0], ["M14.5 19.5L12 17L9.5 19.5", 0], ["M4.21 16.5L12 12", 0], ["M6.75 17.92L7.67 14.5L4.25 13.58", 0], ["M4.21 7.5L12 12", 0], ["M4.25 10.42L7.67 9.5L6.75 6.08", 0]], "ic_ui_swing": [["M4.5 10 A7.8 7.8 0 0 1 19.5 10 M4.6 6.5 L4.5 10 L8 9.5", 0], ["M19.4 6.5 L19.5 10 L16 9.5 M12 12 V20 M12 12 L7.5 19 M12 12 L16.5 19", 0]], "ic_ui_warning": [["M10.25 6.12A2 2 0 0 1 13.75 6.12L19.84 17.02A2 2 0 0 1 18.09 20L5.91 20A2 2 0 0 1 4.16 17.02Z", 0], ["M12 9.5L12 13.5", 0], ["M13.43 16.6A1.43 1.43 0 0 1 10.57 16.6A1.43 1.43 0 0 1 13.43 16.6Z", 1]], "ic_weather_night": [["M10.54 5.01A8 8 0 1 0 18.77 14.89A6.6 6.6 0 0 1 10.54 5.01Z", 0], ["M18.5 2.7Q19 5 21.3 5.5Q19 6 18.5 8.3Q18 6 15.7 5.5Q18 5 18.5 2.7Z", 0]], "ic_weather_sunny": [["M16.2 12A4.2 4.2 0 0 1 7.8 12A4.2 4.2 0 0 1 16.2 12Z", 0], ["M19.2 12L21.5 12", 0], ["M17.09 17.09L18.72 18.72", 0], ["M12 19.2L12 21.5", 0], ["M6.91 17.09L5.28 18.72", 0], ["M4.8 12L2.5 12", 0], ["M6.91 6.91L5.28 5.28", 0], ["M12 4.8L12 2.5", 0], ["M17.09 6.91L18.72 5.28", 0]]};
function icon(c, k, x, y, z, mau, net = 1.75) { const d = ICO[k]; if (!d) throw Error('icon ' + k); c.save(); c.translate(x, y); c.scale(z / 24, z / 24); c.lineWidth = net; c.lineCap = c.lineJoin = 'round'; for (const [p, f] of d) { const q = new Path2D(p); if (f) { c.fillStyle = mau; c.fill(q); } else { c.strokeStyle = mau; c.stroke(q); } } c.restore(); }
const chuTren = (f, th) => { const l = sangTD(...rgb(f)); return (l + .05) / .058 > 1.05 / (l + .05) ? th.toi : '#FFFFFF'; };
let CHAM = [];
const cham = (c, x, y, w, h, a, o = {}) => { const k = c.getTransform(), v = { x: x + k.e, y: y + k.f, w, h, a, ...o }; CHAM.push(v); ghi({ k: 'cham', ...v }); };
const VN = [0, 0, 112, 106];
function nguon(c, x, y, d, m, th, may) {
  if (m.doan) { bau(c, x + d / 2, y + d / 2, d / 2 - 1, d / 2 - 1, th.nut); c.setLineDash([5, 7]); c.strokeStyle = th.phu; c.lineWidth = 2; c.stroke(); c.setLineDash([]); icon(c, m.icm, x + d * .2, y + d * .2, d * .6, m.on ? th.chu : th.phu, 2); return; }
  if (m.mat) { icon(c, 'ic_sys_link_off', x + d * .22, y + d * .22, d * .56, th.phu); return; }
  bau(c, x + d / 2, y + d / 2, d / 2, d / 2, pha(th.nut, m.nut, m.v ?? 1)); if (!m.on) { c.strokeStyle = th.phu; c.lineWidth = 2; c.stroke(); }
  icon(c, may ? m.icm : 'ic_sys_power', x + d * (may ? .2 : .24), y + d * (may ? .2 : .24), d * (may ? .6 : .52), m.on ? th.toi : th.chu, 2); cham(c, ...VN, 'nguon');
}
function nut(c, x, y, w, h, o, m, th) {
  const on = o.on && m.on, f = o.on ? pha(th.nut, m.loai === 'den' ? pha(m.nut, '#FFFFFF', .12) : m.nut, m.v ?? 1) : th.nut, ch = on ? chuTren(f, th) : th.chu;
  hop(c, x, y, w, h, 26, f); if (!on) { c.strokeStyle = th.nutv; c.lineWidth = 1.5; c.stroke(); } if (o.kh) c.globalAlpha = .45;
  const doc1 = o.doc, tl = o.l && (c.font = font(15, 500), c.measureText(o.l).width);
  if (o.l && (o.ic || o.cham) && !doc1 && tl + 48 < w - 16) { const X = x + (w - tl - 40) / 2; o.ic ? icon(c, o.ic, X - 2, y + h / 2 - 16, 32, ch) : bau(c, X + 13, y + h / 2, 12, 12, o.cham); T(c, o.l, X + 40, y + h / 2 + 7, 15, ch, { w: 500 }); }
  else if (o.l && o.ic && doc1) { const z = h > 100 ? 40 : 30; icon(c, o.ic, x + w / 2 - z / 2, y + h / 2 - (h > 100 ? 38 : 33), z, ch); T(c, o.l, x + w / 2, y + h / 2 + (h > 100 ? 32 : 26), tl > w - 4 ? 13 : 15, ch, { w: 500, al: 'center', max: w - 4, min: 13 }); }
  else if (o.l && (c.font = font(13, 500), c.measureText(o.l).width > w - 6) && /\s/.test(o.l)) { const tu = o.l.split(/\s+/), g = tu.map((_, i) => i).slice(1).sort((a, b) => Math.abs(tu.slice(0, a).join(' ').length - o.l.length / 2) - Math.abs(tu.slice(0, b).join(' ').length - o.l.length / 2))[0]; [tu.slice(0, g), tu.slice(g)].forEach((t, i) => T(c, t.join(' '), x + w / 2, y + h / 2 - 5 + i * 22, 13, ch, { w: 500, al: 'center', max: w - 6, min: 13 })); }
  else if (o.l) T(c, o.l, x + w / 2, y + h / 2 + 7, tl > w - 6 ? 13 : 15, ch, { w: 500, al: 'center', max: w - 6, min: 13 });
  else icon(c, o.ic, x + w / 2 - 18, y + h / 2 - 18, 36, ch, 2);
  c.globalAlpha = 1; if (!o.kh) cham(c, ...(Array.isArray(o.cham) ? o.cham : [x, y, w, h]), o.a);
}
function hang(c, x, y, w, r, m, th) {
  if (r.t === 'nac' && (w + 8) / r.n - 8 < 75) return hang(c, x, y, w, { ...r, t: 'pm' }, m, th);
  const g = r.t === 'nac' && r.n > 5 ? 8 : 12, h = 75, bo = (c.font = font(15, 500), r.ds && r.ds.some(d => d.ic && c.measureText(d.l).width + 48 >= (w - g * (Math.min(r.ds.length, 4) - 1)) / Math.min(r.ds.length, 4) - 16));
  if (r.t === 'nut') { let ds = r.ds; const toi = Math.max(2, Math.min(4, Math.floor((w + g) / 100))); if (ds.length > toi && !r.het) { const i = ds.findIndex(d => d.on); ds = ds.slice(0, toi - 1); if (i >= toi - 1) ds[toi - 2] = r.ds[i]; ds = [...ds, { l: t_('them'), a: 'chitiet' }]; } const cot = r.het && ds.length > 4 ? 3 : ds.length, b = (w - g * (cot - 1)) / cot; ds.forEach((d, i) => nut(c, x + i % cot * (b + g), y + Math.floor(i / cot) * (h + g), b, h, bo ? { ...d, doc: 1 } : d, m, th)); }
  else if (r.t === 'nac') { const b = (w - g * (r.n - 1)) / r.n; for (let i = 1; i <= r.n; i++) { const X = x + (i - 1) * (b + g), H = tr(34, h, r.n > 1 ? (i - 1) / (r.n - 1) : 1), on = i <= r.cap && m.on, f = pha(th.nut, i === r.cu ? m.nut : pha(m.nut, th.the, .3), m.v ?? 1); hop(c, X, y + h - H, b, H, 17, i <= r.cu ? f : th.nut); if (!on) { c.strokeStyle = th.nutv; c.lineWidth = 1.5; c.stroke(); } T(c, String(i), X + b / 2, y + h - 11, 15, on ? chuTren(f, th) : th.chu, { w: 500, al: 'center' }); cham(c, X, y, b, h, 'nac:' + i); } }
  else if (r.t === 'truot') { const v = kep(r.v, 0, 1); hop(c, x, y, w, h, 26, th.nut); c.strokeStyle = th.nutv; c.lineWidth = 1.5; c.stroke(); if (v > 0) { const W = Math.max(52, w * v); hop(c, x, y, W, h, 26, doc(c, x, 0, x + w, 0, [0, pha(m.mau, '#0E1014', .45)], [1, pha(m.mau, '#FFFFFF', .2)])); hop(c, x + W - 17, y + 20, 6, h - 40, 3, th.toi); } icon(c, 'ic_sys_brightness', x + 18, y + 20, 35, v > .14 ? th.toi : th.chu, 2); cham(c, x, y, w, h, 'keo:' + r.a, { keo: 1 }); }
  else if (r.t === 'pm') { nut(c, x, y, 92, h, { ic: 'ic_ui_minus', a: 'tru', kh: r.kh }, m, th); nut(c, x + w - 92, y, 92, h, { ic: 'ic_ui_add', a: 'cong', kh: r.kh }, m, th); if (r.ngan) { c.font = font(28, 400); const a = c.measureText(r.so).width; c.font = font(15); const b = c.measureText(t_('dat')).width, X = x + w / 2 - (a + b + 10) / 2; T(c, t_('dat'), X, y + 50, 15, th.phu); T(c, r.so, X + b + 10, y + 50, 28, th.chu); } else T(c, r.so, x + w / 2, y + 54, 36, th.chu, { w: 300, al: 'center' }); }
  else if (r.t === 'pm2') { const b = (w - 12) / 2; [['tu', 'T'], ['den', 'C']].forEach(([k, d], i) => { const X = x + i * (b + 12); nut(c, X, y, 75, h, { ic: 'ic_ui_minus', a: 'tru' + d }, m, th); nut(c, X + b - 75, y, 75, h, { ic: 'ic_ui_add', a: 'cong' + d }, m, th); T(c, t_(k), X + b / 2, y + 24, 13, th.phu, { al: 'center' }); T(c, r[k], X + b / 2, y + 57, 20, th.chu, { al: 'center', max: b - 154, min: 15 }); }); }
  else if (r.t === 'chon') { hop(c, x, y, w, h, 26, th.nut); c.strokeStyle = th.nutv; c.lineWidth = 1.5; c.stroke(); T(c, r.so, x + 26, y + 46, 15, th.chu, { w: 500, max: w - 90, min: 13 }); icon(c, 'ic_ui_chevron_right', x + w - 56, y + 20, 36, th.phu, 2); cham(c, x, y, w, h, 'ds:' + r.k); }
  else if (r.t === 'pm1') { nut(c, x, y, 92, h, { ic: 'ic_ui_minus', a: 'tru' + r.d }, m, th); nut(c, x + w - 92, y, 92, h, { ic: 'ic_ui_add', a: 'cong' + r.d }, m, th); T(c, r.so, x + w / 2, y + 54, 36, th.chu, { w: 300, al: 'center' }); }
  else if (r.t === 'denq') { const co = r.v != null, W0 = co ? 112 : w, mq = { ...m, on: true, mat: 0, v: 1, nut: '#FFC36B', mau: '#FFC36B', loai: 'quat' }; nut(c, x, y, W0, h, { l: r.on ? t_('bat') : t_('tat'), ic: 'ic_dev_bulb_on', doc: co, on: r.on, a: 'denq' }, mq, th); if (co) hang(c, x + W0 + 12, y, w - W0 - 12, { t: 'truot', v: r.on ? r.v : 0, a: 'sangq' }, mq, th); }
  else if (r.t === 'k') { const v = kep((r.k - r.lo) / (r.hi - r.lo), 0, 1), X = x + 26 + v * (w - 52); hop(c, x, y, w, h, 26, doc(c, x, 0, x + w, 0, [0, mauK(Math.max(2000, r.lo))], [.5, mauK((r.lo + r.hi) / 2)], [1, mauK(r.hi)])); if (r.on) { hop(c, X - 17, y + 6, 34, h - 12, 17, th.toi); hop(c, X - 13, y + 10, 26, h - 20, 13, '#FFFFFF'); } if (!r.on || v > .24) T(c, t_('amap'), x + 22, y + 46, 15, '#14171C', { w: 500 }); if (!r.on || v < .76) T(c, t_('lanhtr'), x + w - 22, y + 46, 15, '#14171C', { w: 500, al: 'right' }); cham(c, x, y, w, h, 'keo:k', { keo: 1, lo: r.lo, hi: r.hi }); }
  else if (r.t === 'mau') { const b = (w - g * (r.ds.length - 1)) / r.ds.length; r.ds.forEach((d, i) => { const X = x + i * (b + g); hop(c, X, y, b, h, 26, d.m); if (d.on) { c.strokeStyle = th.chu; c.lineWidth = 4; hop(c, X + 5, y + 5, b - 10, h - 10, 21); c.strokeStyle = th.toi; c.stroke(); } cham(c, X, y, b, h, d.a); }); }
  else if (r.t === 'tin') { const b = w / r.ds.length; r.ds.forEach((d, i) => tin(c, x + i * b, y, b - 4, d, th)); }
}
function tin(c, x, y, w, d, th) { icon(c, d.ic, x, y + 18, 38, d.can ? (th.sang ? '#8A3D00' : '#FFB548') : th.phu, 1.6); T(c, d.so, x + 45, y + 36, 20, d.can ? (th.sang ? '#8A3D00' : '#FFB548') : th.chu, { w: 500, max: w - 45 }); T(c, d.l, x + 45, y + 62, 13, d.can ? (th.sang ? '#8A3D00' : '#FFB548') : th.phu, { max: w - 45 }); }
const nhanLoi = (c, s, x, y, mau, al = 'left') => { c.font = font(15, 500); const w = c.measureText(s).width + 28; hop(c, al === 'right' ? x - w : x, y, w, 36, 18, mau); T(c, s, (al === 'right' ? x - w : x) + 14, y + 25, 15, '#14171C', { w: 500 }); return w; };
function thang(c, x, y, w, h, m, V, th, chu) {
  if (!m.so && !m.coMau || m.mat || m.khongNac) return;
  const g = 5, b = (w - g * 5) / 6, so = m.so && m.coMau; for (let i = 0; i < 6; i++) { const on = so && i === m.nac; hop(c, x + i * (b + g), y, b, h, h / 2, so ? (on ? AQ[i] : pha(AQ[i], th.the, th.sang ? .5 : .62)) : th.ranh); if (chu) T(c, t_('aq')[i], x + i * (b + g) + b / 2, y + h + 27, 13, on ? th.chu : th.phu, { al: 'center', w: on ? 500 : 400, max: b + 2 }); }
  if (so) { const i = m.nac, X = x + i * (b + g) + kep(viTri(V.pm, m.moc) * 6 - i, .08, .92) * b; bau(c, X, y + h / 2, h * .5 + 6, h * .5 + 6, th.the); bau(c, X, y + h / 2, h * .5 + 2, h * .5 + 2, th.chu); }
}
function thuoc(c, x, y, w, m, th, nh = 1) {
  if (m.khoang) { const [p, a, b] = m.khoang, lo = Math.min(p, a) - 3, hi = Math.max(p, b) + 3, X = v => x + (v - lo) / (hi - lo) * w, bv = [1, 2, 5, 10].find(k => w / (hi - lo) * k >= 9) || 20;
    for (let v = lo; v <= hi; v += bv) { const t = v >= a && v <= b; hop(c, X(v) - 2, y - (t ? 15 : 9), 4, t ? 30 : 18, 2, t && m.on ? m.mau : th.ranh); } const trong = p >= a && p <= b, gm = (X(a) + X(b)) / 2, nr = Math.max(X(b) - X(a), trong ? 36 : 18) / 2, xa = gm - nr, xb = gm + nr, xp = trong ? kep(X(p), xa + 18, xb - 18) : p < a ? Math.min(X(p), xa - 18) : Math.max(X(p), xb + 18);
    for (const v of [xa, xb]) hop(c, v - 5, y - 21, 10, 42, 5, th.chu); hop(c, xp - 7, y - 23, 14, 46, 7, th.the); c.strokeStyle = th.chu; c.lineWidth = 3; c.stroke();
    if (nh) { T(c, t_('phong'), xp, y - 34, 13, th.phu, { al: 'center' }); T(c, m.datn, gm, y + 46, 13, th.phu, { al: 'center' }); } return; }
  if (!m.cap) return; const [p, d, ben] = m.cap, lo = Math.min(p, d) - 4, hi = Math.max(p, d) + 4, X = v => x + (v - lo) / (hi - lo) * w; buocV = [1, 2, 5, 10].find(b => w / (hi - lo) * b >= 9) || 20; c.lineCap = 'round';
  const g = (X(p) + X(d)) / 2, D = X(p) - X(d), k = tr(Math.min(D, -17), Math.max(D, 17), (ben + 1) / 2) / 2, xp = g + k, xd = g - k;
  for (let v = lo; v <= hi; v += buocV) { const t = v >= Math.min(p, d) && v <= Math.max(p, d); hop(c, X(v) - 2, y - (t ? 15 : 9), 4, t ? 30 : 18, 2, t && m.on ? m.mau : th.ranh); }
  hop(c, xp - 6, y - 21, 12, 42, 6, th.the); c.strokeStyle = th.chu; c.lineWidth = 3; c.stroke(); hop(c, xd - 7, y - 23, 14, 46, 7, th.chu);
  if (nh) { T(c, t_('phong'), xp, y - 34, 13, th.phu, { al: 'center' }); T(c, t_('dat'), xd, y + 46, 13, th.phu, { al: 'center' }); }
}
function doNho(c, x, y, w, h, m, V, s, th) {
  if (m.loai === 'loc') return thang(c, x, y, w, h, m, V, th); if (m.loai === 'dh') return;
  if (m.loai === 'den') { if (s.sang === undefined || s.mat) return; hop(c, x, y, w, h, h / 2, th.ranh); if (s.sang !== null && V.sang * V.on > .01) hop(c, x, y, Math.max(h, w * V.sang * V.on), h, h / 2, m.mau); return; }
  if (s.nac && !s.mat) { const g = 5, b = (w - g * (s.nac - 1)) / s.nac; if (b < 8) { hop(c, x, y, w, h, h / 2, th.ranh); if (m.on && s.cap) hop(c, x, y, Math.max(h, w * s.cap / s.nac), h, h / 2, m.mau); return; } for (let i = 0; i < s.nac; i++) hop(c, x + i * (b + g), y, b, h, h / 2, m.on && i < s.cap ? m.mau : th.ranh); }
}
function vat(c, x, y, w, h, m, V, th, them) {
  const o = { hinh: m.hinh, mau: m.mau, sang: th.sang, khi: m.khi, quang: m.quang, n: m.luong, tran: m.tran, ...them }, cx = x + w / 2;
  if (m.loai === 'loc') { mayLoc(c, cx, y + h * .955, Math.min(h * .64, w * .86), V, o); }
  else if (m.loai === 'quat') { const R = Math.min(h * .37, w * .33); quat(c, cx, y + h * .43, m.tran ? R * .82 : R, V, { ...o, day: y + h * .955 }); }
  else if (m.loai === 'dh') { const W = Math.min(w * .94, h * 1.5); dieuHoa(c, cx, y + h * .16, W, V, { ...o, dai: o.dai || h * .8 - W * .29 }); }
  else den(c, cx, y, y + h * .97, V, { ...o, R: Math.min(h * .27, w * .32) });
}
const ngoai = { loc: 1, den: 1, quat: 1, dh: 1 };
const haiDong = (c, s, sp, max) => { c.font = font(sp, 500); if (c.measureText(s).width <= max) return [s]; const t = s.split(' '); let i = t.length - 1; while (i > 1 && c.measureText(t.slice(0, i).join(' ')).width > max) i--; return [t.slice(0, i).join(' '), t.slice(i).join(' ')]; };
const CO = { '1x1': [255, 212], '2x1': [529, 212], '2x2': [529, 442], '4x2': [1077, 442], '1x2': [255, 442], '3x1': [803, 212], '4x1': [1077, 212], '3x2': [803, 442], '2x3': [529, 672], '3x3': [803, 672], '4x3': [718, 448] }, PHONG = { '4x3': 1.5 };
const lopCua = (w, h) => w < 480 ? '1x1' : h < 400 ? '2x1' : w > 1000 ? '4x2' : '2x2';
function the(c, x, y, kieu, co, s, V, th0) {
  const [w, h] = CO[co], lop = lopCua(w, h), dy = lop === '1x1' ? h - 212 : 0, th = TH[th0 || 'toi'], m = moHinh(s, V), A = kieu === 'A', B = kieu === 'B', C = kieu === 'C'; c.save(); c.translate(x, y); ghi({ k: 'the', x, y, w, h, ten: `${s.loai}-${kieu}-${co}` });
  hop(c, 0, 0, w, h, 34, th.the); c.save(); c.clip(); cham(c, 0, 0, w, h, 'mo', { nen: 1 });
  const rong = lop === '4x2', cao = h > 300, phai = rong ? 664 : w;
  let tc = th;
  if (C && !s.mat) {
    const o = { mau: m.loai === 'loc' && !m.coMau ? null : m.mau, sang: th.sang, mx: rong ? .82 : lop === '2x1' ? .685 : lop === '1x1' ? .77 : .87 }; const cw = rong ? 640 : w; c.save(); c.beginPath(); c.rect(0, 0, cw, h); c.clip(); ({ loc: canhLoc, den: canhDen, quat: canhQuatC, dh: canhDh })[m.loai](c, cw, h, V, o); c.restore();
    const n = th.sang ? pha('#FBFAF7', m.mau, m.on ? .06 : 0) : pha('#0B0F14', m.mau, m.on ? .1 : 0);
    if (lop === '1x1') { c.fillStyle = doc(c, 0, 0, 0, h, [0, mo(n, 0)], [.34, mo(n, .06)], [.56, mo(n, .66)], [1, mo(n, .84)]); c.fillRect(0, 0, w, h); } else if (!cao) { c.fillStyle = doc(c, 0, 0, 440, 0, [0, mo(n, .84)], [.5, mo(n, .76)], [.72, mo(n, .5)], [1, mo(n, 0)]); c.fillRect(0, 0, w, h); } else { c.fillStyle = doc(c, 0, 0, 520, 0, [0, mo(n, .8)], [.5, mo(n, .62)], [.68, mo(n, .46)], [1, mo(n, 0)]); c.fillRect(0, 0, rong ? 640 : w, h); if (!rong && (w > 529 || h > 442)) { const z = h > 600 ? 450 : 330; c.fillStyle = doc(c, 0, h - z, 0, h, [0, mo(n, 0)], [.5, mo(n, .5)], [1, mo(n, .6)]); c.fillRect(0, h - z, w, z); } }
    tc = rong ? { ...th, phu: th.sang ? '#39414D' : '#DDE3EA' } : { ...th, phu: th.sang ? '#39414D' : '#DDE3EA', nut: th.sang ? '#FFFFFF' : '#2A323D', nutv: th.sang ? '#CFC8BA' : '#4A5563' };
  } else if (m.on && B) { const g = tron(c, w * .08, 0, w * .8, [0, mo(m.nut, th.sang ? .2 : .15)], [1, mo(m.nut, 0)]); c.fillStyle = g; c.fillRect(0, 0, w, h); }
  if (A && s.mat) c.globalAlpha = .5;
  if (lop === '1x1' && m.doan) {
    if (C) { c.fillStyle = mo(th.sang ? '#FBFAF7' : '#0B0F14', .62); c.fillRect(0, 0, w, h); } nguon(c, 16, 16, 66, m, tc, 1); const td = haiDong(c, m.ten, 15, 145); td.forEach((t, i) => T(c, t, 96, (td.length > 1 ? 32 : 44) + i * 24, 15, tc.phu, { w: 500, max: 145, min: 13 })); T(c, m.chu && !m.on ? m.chu : m.so ? m.so + (typeof m.dv === 'string' ? m.dv : '') : t_('bat'), 96, td.length > 1 ? 92 : 80, 22, tc.chu, { max: 145, min: 15 });
    m.bt.ds.forEach((d, i) => nut(c, 16 + i * 117, 121 + dy, 106, 75, d, m, tc));
  } else if (lop === '1x1') {
    if (A) { const dai1 = m.chu && m.chu.length > 4 ? 104 : 128; m.loai === 'loc' ? dy ? vat(c, 40, 92, 176, dai1 + 88, m, V, th, { toa: .22 }) : vat(c, 132, 4, 124, dai1, m, V, th, { toa: .22 }) : m.loai === 'dh' ? dy ? vat(c, 14, 100, 228, 190, m, V, th) : vat(c, 86, 6, 156, 128, m, V, th, { dai: 38 }) : dy ? vat(c, 30, m.loai === 'den' && m.hinh !== 'day' ? 0 : 88, 196, m.loai === 'den' && m.hinh !== 'day' ? 300 : 210, m, V, th) : vat(c, m.loai === 'den' ? 106 : 104, m.loai === 'den' ? 0 : 6, 146, dai1 + (m.loai === 'den' ? 12 : 8), m, V, th, { hep: 1, gio: .5 }); c.globalAlpha = 1; nguon(c, 16, 16, 66, m, tc); }
    else { nguon(c, 16, 16, 66, m, tc, 1); if (B && m.on) { if (m.loi) nhanLoi(c, m.loi, 239, 30, m.mauN, 'right'); else T(c, m.loai === 'dh' ? m.nhan : m.loai === 'den' ? '' : m.phu.split(' · ')[0], s.denq ? 191 : 239, 55, 15, tc.phu, { al: 'right', max: s.denq ? 90 : 145 }); if (m.loai === 'dh' && m.icd) icon(c, m.icd, 239 - (c.font = font(15), c.measureText(m.nhan || '').width) - (m.nhan ? 36 : 28), 34, 28, m.mau, 2); } if (C && m.loi) nhanLoi(c, m.loi, 239, 30, m.mauN, 'right'); if (s.denq && !s.mat) { bau(c, 219, 49, 20, 20, th.sang ? '#FFFFFF' : '#141A22'); icon(c, 'ic_dev_bulb_on', 205, 35, 28, th.sang ? '#8A5200' : '#FFC36B', 2); } }
    const yb = (B ? 148 : 156) + dy; if (m.so) { if (m.loai === 'dh' && !B) { const l = So(c, m.so, '', 20, yb, 48, tc.chu, tc.phu, m.nhan ? 143 : 215); T(c, m.nhan, 26 + l, yb, 15, tc.phu); if (m.icd && m.nhan) icon(c, m.icd, 25 + l, yb - 50, 28, th.sang ? pha(m.mau, '#0E1014', .35) : m.mau, 2); } else So(c, m.so, m.loai === 'loc' ? s.do && s.pm != null ? DV[s.do][0] : '' : m.dv, 20, yb, A ? 48 : 52, tc.chu, tc.phu, 215); } else T(c, m.chu, 20, yb, m.mat ? 20 : 30, tc.chu, { w: m.mat ? 500 : 300, max: 215, min: 17 });
    if (B) doNho(c, 20, 162 + dy, 215, 7, m, V, s, th); T(c, m.ten, 20, 194 + dy, 15, tc.phu, { w: 500, max: 218, min: 13 });
    if (B && dy > 160 && !s.mat) icon(c, m.icm, w / 2 - 76, 9 + dy / 2, 152, pha(th.the, m.on ? m.nut : th.phu, m.on ? .5 : .25), 1.1);
    if (A && s.denq && !m.tran && !s.mat) { bau(c, 219, 144 + dy, 20, 20, th.sang ? '#FFFFFF' : '#141A22'); icon(c, 'ic_dev_bulb_on', 205, 130 + dy, 28, th.sang ? '#8A5200' : '#FFC36B', 2); }
  } else if (lop === '2x1') {
    const co2 = m.cong || m.phu2, nx = w - 16 - 92, tx = A ? 214 : 20, tm = (co2 ? nx : w - 4) - tx - 14;
    if (A) { m.loai === 'dh' ? vat(c, 12, 66, 190, 142, m, V, th) : m.hinh === 'day' ? vat(c, 34, 40, 176, 156, m, V, th) : vat(c, 44, m.loai === 'den' ? 0 : 8, 166, 196, m, V, th, { toa: .3 }); c.globalAlpha = 1; nguon(c, 16, 16, 66, m, tc); T(c, m.ten, tx, 42, 15, tc.phu, { w: 500, max: tm, min: 13 }); }
    else { nguon(c, 16, 16, 66, m, tc, 1); T(c, m.ten, 98, B ? 41 : 56, 15, B ? tc.chu : tc.phu, { w: 500, max: (co2 ? nx : w) - 112, min: 13 }); if (B) T(c, m.phuN, 98, 72, 15, tc.phu, { max: (co2 ? nx : w) - 112 }); }
    const yb = A ? 124 : B ? 162 : 157; let rs1 = 0, so = A ? (m.loai === 'dh' ? 50 : 60) : B ? 62 : 58;
    if (m.so) { const l = So(c, m.so, m.loai === 'dh' ? '' : m.dv, tx, yb, so, tc.chu, tc.phu, m.loai === 'dh' && !B && m.nhan ? tm - 76 : tm); rs1 = l; if (m.loai === 'dh') T(c, m.nhan, tx + (B ? 4 : l + 10), B ? 194 : yb, 15, tc.phu); if (m.loi && !A) nhanLoi(c, m.loi, Math.max(tx + l + 16, 0), yb - 34, m.mauN); } else T(c, m.chu, tx, yb, m.mat ? 24 : 40, tc.chu, { w: m.mat ? 500 : 300, max: tm, min: 20 });
    if (A) { if (m.loi) { const r = nhanLoi(c, m.loi, tx, m.doan ? 135 : 146, m.mauN); m.doan ? T(c, m.phu, tx, 195, 15, tc.phu, { max: tm }) : T(c, m.capn, tx + r + 10, 171, 15, tc.phu, { max: tm - r }); } else T(c, m.phuN, tx, 172, 15, tc.phu, { max: tm }); } else { if (B) { doNho(c, 20, 182, (co2 ? nx : w) - 44, 10, m, V, s, th); if (m.loai === 'dh' && (m.cap || m.khoang) && m.on) { const X = Math.max(200, tx + rs1 + 38); thuoc(c, X, 138, nx - 36 - X, m, th); } } else T(c, m.phuN, 20, 188, 15, tc.phu, { max: (co2 ? nx : w) - 40 }); }
    if (m.cong) { nut(c, nx, 16, 92, 75, { ic: 'ic_ui_add', a: 'cong', kh: m.congKh, cham: [nx - 6, 0, 114, 105] }, m, tc); nut(c, nx, 121, 92, 75, { ic: 'ic_ui_minus', a: 'tru', kh: m.congKh, cham: [nx - 6, 107, 114, 105] }, m, tc); if (m.loai === 'dh' && m.coPhong && C) hop(c, nx - 2, 94, 96, 26, 13, th.sang ? '#FBFAF7' : '#141A22'); if (m.loai === 'dh' && m.coPhong) T(c, m.datn.length > 6 ? m.datn : `${t_('dat')} ${m.datn}`, nx + 46, 113, 15, tc.chu, { w: 500, al: 'center', max: 98 }); } else if (m.bt) m.bt.ds.forEach((d, i) => nut(c, nx, 16 + i * 105, 92, 75, { ...d, cham: [nx - 6, i ? 107 : 0, 114, 105] }, m, tc)); else if (m.phu2) nut(c, nx, 16, 92, 180, { ...m.phu2, on: 1, doc: 1 }, m, tc);
  } else {
    const du = rong ? 0 : w - 529, rs = rong ? [] : chonHang(m, kieu, h > 600 ? 3 : 2), ba = h > 600, caoR = r => 87 + (ba && r.l ? 28 : 0), day = rong ? h : h - 16 - rs.reduce((a, r) => a + caoR(r), 0) + 12 - (rs.length ? 14 : 0), VX = rong ? 640 : w;
    if (A) { const f = rong ? (m.loai === 'dh' ? [290, 4, 356, 434] : [250, 4, 400, 434]) : m.loai === 'dh' ? [w - 276 - du * .75, 10, 268 + du * .5, day - 4] : [w - 292 - du * .75, m.loai === 'den' ? 0 : 4, 286 + du * .5, day - 4]; vat(c, ...f, m, V, th, { toa: rong ? .42 : .28 }); c.globalAlpha = 1; nguon(c, 18, 18, 66, m, tc); }
    else nguon(c, 18, 18, 66, m, tc, C || (m.loai === 'dh' && (m.cap || m.khoang) && !rong));
    const tm = A ? (rong ? 270 : 236 + du * .25) : VX - 44; let yb;
    if (A) { T(c, m.ten, 22, day < 300 ? 114 : 112, 15, tc.phu, { w: 500, max: tm - 4, min: 13 }); yb = rong ? 262 : Math.min(day - 46, 230); }
    else { T(c, m.ten, 98, 60, 20, tc.chu, { w: 500, max: VX - 120, min: 15 }); yb = rong ? 236 : Math.min(day - 44, B ? 200 : 214); }
    const to = B && !rong && day > 300 && m.loai !== 'loc', sz = rong ? 104 : day < 300 ? (A ? 64 : B ? 84 : 70) : to ? 118 : A ? 86 : 92; if (to) yb = 232; if (!B && !rong && day < 300) yb = day - 50;
    if (m.so) { const l = So(c, m.so, m.loai === 'dh' ? [m.nhan] : m.dv, 20, yb, sz, tc.chu, C ? tc.chu : tc.phu, B && m.loai === 'dh' && (m.cap || m.khoang) && !rong ? 268 : tm); if (B && m.loai === 'dh' && (m.cap || m.khoang)) rong ? thuoc(c, 40, 356, 560, m, th) : thuoc(c, 20 + l + 46, yb - 38, VX - l - 110, m, th); } else T(c, m.chu, 22, yb, m.mat ? 26 : 60, tc.chu, { w: m.mat ? 500 : 300, max: tm, min: 20 });
    let yl = yb + 20; if (m.loi) { nhanLoi(c, m.loi, 22, yl, m.mauN); if (!A || m.doan && !rong && day <= yl + 64) { const X = 22 + (c.font = font(15, 500), c.measureText(m.loi).width) + (A ? 38 : 44); T(c, m.phu, X, yl + 25, 15, tc.phu, { max: A ? 282 + du * .25 - X : 300 }); } yl += 62; } else yl += 25; if (!m.loi || A) { if (rong || day > yl + 2) T(c, m.phu, 24, yl, 15, tc.phu, { max: tm }); }
    if (B && !rong && day >= 300 && m.loai === 'loc' && !s.mat && m.so) doNho(c, 24, day - 40, w - 48, 14, m, V, s, th);
    if (B && (rong || !(m.loai === 'dh' && (m.cap || m.khoang))) && !s.mat) icon(c, m.icm, VX - 184, rong ? 104 : 92, 152, pha(th.the, m.on ? m.nut : th.phu, m.on ? .5 : .25), 1.1);
    if (rong && B) { if (m.loai === 'loc' && s.pm !== undefined && !s.mat) thang(c, 24, 350, 580, 16, m, V, th, 1); else doNho(c, 24, 350, 580, 16, m, V, s, th); }
    if (m.canh) { const y = rong ? (B ? 330 : 410) : 0; if (y) { icon(c, 'ic_ui_warning', 22, y - 26, 34, th.sang ? '#8A3D00' : '#FFB548'); T(c, m.canh, 64, y, 15, tc.chu, { max: 240 }); } }
    if (rong) { const ds0 = m.hang.filter(r => r.ct !== 1).flatMap(r => r.t === 'pm2' ? [{ l: t_('giutu'), t: 'pm1', d: 'T', so: r.tu }, { l: t_('giuden'), t: 'pm1', d: 'C', so: r.den }] : [r]), R = [...(m.bt ? [{ ...m.bt, l: t_('doanl') }] : []), ...ds0].slice(0, m.tin.length ? 2 : 3); if (m.tin.length) R.push({ t: 'tin', ds: m.tin }); const H = R.reduce((a, r) => a + 75 + (r.l ? 28 : 0), 0) + (R.length - 1) * 20; let Y = (h - H) / 2; for (const r of R) { if (r.l) { T(c, r.l, phai + 4, Y + 16, 15, tc.phu); Y += 28; } hang(c, phai, Y, w - phai - 22, r, m, tc); Y += 95; } }
    else { let Y = h - 4 - rs.reduce((a, r) => a + caoR(r), 0); for (const r of rs) { const l = caoR(r) - 87; if (l) T(c, r.l, 20, Y + 16, 15, tc.phu, { max: w - 40 }); hang(c, 16, Y + l, w - 32, r, m, tc); Y += l + 87; } }
  }
  c.restore(); c.strokeStyle = m.on && !C ? pha(th.vien, m.mau, .5) : th.vien; c.lineWidth = 1.6; hop(c, .8, .8, w - 1.6, h - 1.6, 33.2); c.stroke(); c.restore(); return m;
}
function chonHang(m, kieu, n = 2) {
  m = { ...m, hang: m.hang.filter(r => !r.ct) };
  if (n === 3) return [m.bt && { ...m.bt, l: t_('doanl') }, ...m.hang, m.tin.length && { t: 'tin', ds: m.tin }].filter(Boolean).slice(0, 3);
  if (m.bt) return [m.bt, ...chonHang({ ...m, bt: null }, kieu)].slice(0, 2);
  if (m.denq) return [m.hang.find(r => r.t === 'nac') || m.hang.find(r => r.t !== 'denq'), m.hang.find(r => r.t === 'denq')].filter(Boolean);
  if (m.loai === 'dh') return [m.dat && { ...m.dat, ngan: 1 }, m.hang.find(r => r.t === 'nut')].filter(Boolean);
  if (m.loai === 'den') return m.hang.filter(r => r.t === 'truot');
  if (m.loai === 'quat') return [m.hang.find(r => r.t === 'nac') || m.hang[0]].filter(Boolean); return m.hang.slice(0, 1);
}
const buocToi = (v, b, d, lo, hi) => kep(d > 0 ? (Math.floor(v / b) + 1) * b : (Math.ceil(v / b) - 1) * b, lo, hi);
const viecDh = s => { if (s.loai === 'dh' && s.phong != null) s.viec = s.on ? { lanh: 'danglanh', suoi: 'dangsuoi' }[s.cd] : undefined; };
function lam(s, a, v) {
  const [k, x] = a.split(':'); if (k === 'nguon') { s.on = s.on ? 0 : 1; viecDh(s); return; } if (k === 'bat' || k === 'tat') { s.on = k === 'bat' ? 1 : 0; viecDh(s); return; } if (k === 'denq') { s.denq = s.denq ? 0 : 1; return; } if (k === 'sangq') { s.denq = 1; s.sangq = Math.round(kep(v, .01, 1) * 100); return; } if (!s.on && !/^(chitiet|mo|khoa|chieu|xoay|dao|daonc|gio|congA|truA|ds)$/.test(k)) { s.on = 1; viecDh(s); }
  const b = k === 'cong' ? 1 : k === 'tru' ? -1 : 0; if (b) { if (s.loai === 'den') s.sang = buocToi(s.sang || 0, 10, b, 1, 100); else if (s.loai === 'dh') s.dat = kep(s.dat + b * (s.buoc || 1), s.tmin ?? 16, s.tmax ?? 30); else { s.cap = buocToi(s.cap || 0, s.nac > 10 ? Math.round(s.nac / 10) : 1, b, 1, s.nac); if (s.loai === 'loc') s.cd = undefined; } }
  if (k === 'nac') { s.cap = +x; if (s.loai === 'loc') s.cd = undefined; } if (k === 'cd') { s.cd = x; if (s.loai === 'loc') s.cap = { auto: s.pm > 80 ? 4 : s.pm > 50 ? 3 : 2, ngu: 1, manh: 4 }[x] ?? s.cap; if (s.loai === 'dh') s.viec = { lanh: 'danglanh', suoi: 'dangsuoi' }[x]; } if (k === 'cdke') lam(s, 'cd:' + s.cds[(s.cds.indexOf(s.cd) + 1) % s.cds.length]);
  const bt = s.buoc || 1, d2 = { congT: ['thap', 1], truT: ['thap', -1], congC: ['cao', 1], truC: ['cao', -1] }[k]; if (d2) s[d2[0]] = d2[0] === 'thap' ? kep(s.thap + d2[1] * bt, s.tmin ?? 16, s.cao - bt) : kep(s.cao + d2[1] * bt, s.thap + bt, s.tmax ?? 30);
  if (k === 'congA' || k === 'truA') s.amdat = buocToi(s.amdat, 5, k === 'congA' ? 1 : -1, 30, 80); if (k === 'daonc' || k === 'san' || k === 'hieu') s[k] = x;
  if (k === 'dao') s.dao = x; if (k === 'chieu') s.chieu = +x; if (k === 'sang') s.sang = +x; if (k === 'keo') { if (x === 'k') { s.k = kep(Math.round(v / 100) * 100, s.kmin || 2000, s.kmax || 6500); s.mauDen = undefined; } else s.sang = Math.round(kep(v, .01, 1) * 100); } if (k === 'k') { s.k = +x; s.mauDen = undefined; } if (k === 'mau') { s.mauDen = x; s.k = null; } if (k === 'xoay') s.xoay = +x; if (k === 'gio') s.gio = x; if (k === 'khoa') s.khoa = s.khoa ? 0 : 1;
}
function chiTiet(c, s, V, thN) {
  s = { ...s, loc: s.loc == null ? s.loc : Math.round(s.loc) }; const th = TH[thN || 'toi'], m = moHinh(s, V), W = 1280, H = 720; c.save(); ghi({ k: 'the', x: 0, y: 0, w: W, h: H, ten: 'chi-tiet' });
  c.fillStyle = th.sang ? '#F1EDE4' : '#0E1014'; c.fillRect(0, 0, W, H);
  const mau = m.mau; if (V.on > .01) { c.globalAlpha = V.on; c.fillStyle = tron(c, 470, 330, 560, [0, th.sang ? 'rgba(255,255,255,.75)' : 'rgba(150,170,185,.2)'], [1, th.sang ? 'rgba(255,255,255,0)' : 'rgba(150,170,185,0)']); c.fillRect(0, 0, 780, H); c.globalAlpha = 1; }
  if (m.loai === 'loc' || m.loai === 'quat' && !m.tran) { c.fillStyle = doc(c, 0, 566, 0, H, [0, mo(th.sang ? '#CFC7B6' : '#20262F', .9)], [1, mo(th.sang ? '#E6E0D3' : '#12161C', .4)]); bau(c, s.mat ? 640 : m.loai === 'quat' ? 540 : 470, 640, 290, 56); c.fill(); }
  c.globalAlpha = s.mat ? .5 : 1; const o1 = { mau, sang: th.sang, toa: .5, cao: .72, khi: m.khi, quang: m.quang, n: m.luong, hinh: m.hinh }, cx = s.mat ? 640 : 540;
  if (m.loai === 'loc') mayLoc(c, s.mat ? 640 : 470, 646, 356, V, o1); else if (m.loai === 'quat') m.tran ? quatTran(c, cx, 330, 160, V, { ...o1, can: 1 }) : quat(c, cx, 330, 168, V, { ...o1, day: 646 }); else if (m.loai === 'dh') dieuHoa(c, cx, s.mat ? 260 : 330, 380, V, { ...o1, dai: 200 }); else den(c, cx, 0, 640, V, { ...o1, R: 128, cao: .4 }); c.globalAlpha = 1;
  nut(c, 24, 20, 75, 75, { ic: 'ic_ui_chevron_left', a: 'dong', cham: [0, 0, 118, 110] }, { ...m, on: 1 }, th); T(c, m.ten, 122, 68, 22, th.chu, { w: 500, max: 420 });
  if (m.so) { const l = So(c, m.so, m.loai === 'dh' ? [m.nhan] : m.dv, 34, 262, 118, th.chu, th.phu, 330); if (m.loi) nhanLoi(c, m.loi, 40, 288, m.mauN); else T(c, m.phu, 40, 304, 15, th.phu, { max: 330 }); if (m.on && (m.cap || m.khoang)) thuoc(c, 60, 622, 640, m, th); } else if (s.mat) T(c, m.chu, 640, 200, 36, th.chu, { w: 500, al: 'center' }); else { T(c, m.chu, 36, 236, 56, th.chu, { w: 300, max: 320, min: 22 }); T(c, m.phu, 40, 282, 15, th.phu, { max: 300 }); }
  if (m.coMau && m.on) {
    const y0 = 352, b = 45, X = 40; for (let i = 0; i < 6; i++) { const y = y0 + (5 - i) * b, on = i === m.nac; hop(c, X, y, 12, b - 6, 6, on ? AQ[i] : pha(AQ[i], th.sang ? '#F1EDE4' : '#0E1014', .6)); T(c, t_('aq')[i], X + 40, y + 27, 15, on ? th.chu : th.phu, { w: on ? 500 : 400, max: 130 }); }
    const p = m.nac + kep(viTri(V.pm, m.moc) * 6 - m.nac, .08, .92), y = y0 + 6 * b - 6 - p * b + 3; bau(c, X + 6, y, 14, 14, th.sang ? '#F1EDE4' : '#0E1014'); bau(c, X + 6, y, 10, 10, th.chu);
  }
  if (m.coMau && m.on) T(c, t_('chuan'), 40, 692, 13, th.phu, { max: 720 });
  const x = 800, w = 456, lo = s.kmin || 2000, hi = s.kmax || 6500, R = m.hang.filter(r => r.l !== t_('trang')).map(r => { if (r.t !== 'nut' || r.ds.length <= 6) return { ...r, het: 1 }; const kh = r.ds.map(d => d.a.split(':')), i = r.ds.findIndex(d => d.on); return { l: r.l, t: 'chon', so: i < 0 ? '–' : r.ds[i].l, ds: kh.map(k => k[1]), chon: i < 0 ? null : kh[i][1], k: kh[0][0] }; }); if (m.loai === 'den' && s.coK && hi > lo && !s.mat) R.splice(R.findIndex(r => r.t === 'truot') + 1, 0, { l: t_('trang'), t: 'k', k: s.k ?? lo, on: s.k != null && !s.mauDen, lo, hi }); if (m.hieu) R.splice(R.findLastIndex(r => r.t !== 'nut') + 1, 0, { ...m.hieu, het: 1 }); if (m.bt) R.unshift({ ...m.bt, l: t_('doanl') }); if (s.loc != null && !s.mat) R.push({ t: 'loi' }); const ds = m.tin.filter(d => s.loc == null || d.ic !== 'ic_dev_filter'); if (ds.length) R.push({ t: 'tin', ds }); if (s.khoa != null && !s.mat) R.push({ t: 'khoa' });
  if (s.mat) { c.restore(); return m; }
  hop(c, 776, 0, 520, H, 0, th.sang ? '#FBFAF7' : '#151920'); c.fillStyle = th.vien; c.fillRect(776, 0, 1.5, H);
  const mds = V.ds && R.find(r => r.k === V.ds); if (mds) { danhSach(c, mds, V, th, m); c.restore(); return m; }
  if (!m.bt) { const f = pha(th.nut, m.loai === 'den' ? pha(m.nut, '#FFFFFF', .12) : m.nut, m.v); hop(c, x, 24, w, 84, 28, f); if (!m.on) { c.strokeStyle = th.nutv; c.lineWidth = 1.5; c.stroke(); } const k = m.on ? chuTren(f, th) : th.chu; icon(c, 'ic_sys_power', x + 26, 46, 40, k, 2); T(c, m.ro ? t_('chuaro') : m.on ? t_('bat') : t_('tat'), x + 86, 74, 20, k, { w: 500 }); const dem = m.loai === 'loc' ? m.dem ?? (m.so ? m.phu : '') : ''; if (m.on && dem) T(c, dem, x + w - 26, 74, 15, k, { al: 'right', max: 240 }); cham(c, x, 24, w, 84, 'nguon', {}); }
  const cao = r => (r.t === 'nut' && r.ds.length > 4 ? 191 : r.t === 'loi' ? 112 : r.t === 'khoa' ? 75 : r.t === 'tin' ? 70 : 104), tong = R.reduce((a, r) => a + cao(r), 0), y0 = m.bt ? 28 : 132, cho = H - 24 - y0, cuon = Math.max(0, tong + 12 * (R.length - 1) - cho), khe = cuon ? 12 : R.length > 1 ? Math.min(30, (cho - tong) / (R.length - 1)) : 0, lan = V.cuon = kep(V.cuon || 0, 0, cuon), n0 = NK && NK.length, c0 = CHAM.length; let y = y0 - lan;
  if (cuon) { c.save(); c.beginPath(); c.rect(778, y0 - 8, 502, H); c.clip(); }
  for (const r of R) {
    if (r.t === 'loi') { const yv = y + 4, thieu = s.loc <= 10, mx = thieu ? (th.sang ? '#8A3D00' : '#FFB548') : th.chu; loiLoc(c, x + 44, yv, 84, 98, s.loc / 100, thieu ? '#FF9F43' : '#3DD6C1', th); T(c, t_('loc'), x + 112, yv + 30, 15, th.phu); T(c, s.loc + '%', x + 112, yv + 72, 28, mx, { w: 400 }); T(c, thieu ? t_('thaylo') : t_('conlai'), x + 112 + (c.font = font(28), c.measureText(s.loc + '%').width) + 14, yv + 72, 15, thieu ? mx : th.phu, { max: 240 }); }
    else if (r.t === 'khoa') { icon(c, 'ic_sys_lock', x + 4, y + 18, 40, th.phu); T(c, t_('khoa'), x + 60, y + 46, 15, th.chu, { w: 500 }); const k = !!s.khoa, bx = x + w - 96; hop(c, bx, y + 12, 96, 52, 26, k ? m.nut : th.nut); if (!k) { c.strokeStyle = th.phu; c.lineWidth = 2; c.stroke(); } bau(c, bx + (k ? 70 : 26), y + 38, 19, 19, k ? th.toi : th.phu); cham(c, x, y, w, 75, 'khoa'); }
    else { if (r.l) T(c, r.l, x + 4, y + 16, 15, th.phu); hang(c, x, y + (r.l ? 29 : 0), w, r, m, th); }
    y += cao(r) + khe;
  }
  if (cuon) { c.restore(); const ro = z => z.y >= y0 - 8 && z.y + z.h <= H; CHAM = CHAM.filter((z, i) => i < c0 || ro(z)); if (NK) NK.splice(n0, 1e9, ...NK.slice(n0).filter(ro));
    const n = th.sang ? '#FBFAF7' : '#151920'; if (lan < cuon) { c.fillStyle = doc(c, 0, H - 72, 0, H, [0, mo(n, 0)], [1, n]); c.fillRect(778, H - 72, 502, 72); } hop(c, 1266, y0 + lan / (cho + cuon) * cho, 6, cho * cho / (cho + cuon), 3, th.nutv); }
  c.restore(); return m;
}
function danhSach(c, r, V, th, m) {
  nut(c, 800, 24, 75, 75, { ic: 'ic_ui_chevron_left', a: 'dsdong' }, { ...m, on: 1 }, th); T(c, r.l, 896, 70, 20, th.chu, { w: 500, max: 350 });
  const cuon = Math.max(0, r.ds.length * 80 + 8 - 604); V.cuon ??= kep(r.ds.indexOf(r.chon) * 80 - 264, 0, cuon);   const lan = V.cuon = kep(V.cuon || 0, 0, cuon), n0 = NK && NK.length, c0 = CHAM.length; c.save(); c.beginPath(); c.rect(778, 112, 502, 608); c.clip();
  r.ds.forEach((k, i) => { const y = 116 + i * 80 - lan, on = k === r.chon; if (on) hop(c, 800, y, 456, 75, 26, th.nut); T(c, t_(k), 826, y + 46, 15, th.chu, { w: on ? 500 : 400, max: 350, min: 13 }); if (on) icon(c, 'ic_ui_check', 1200, y + 20, 34, m.nut === '#1A1E25' ? th.chu : m.nut, 2.4); cham(c, 800, y, 456, 75, r.k + ':' + k); });
  c.restore(); const ro = z => z.y >= 110 && z.y + z.h <= 720; CHAM = CHAM.filter((z, i) => i < c0 || ro(z)); if (NK) NK.splice(n0, 1e9, ...NK.slice(n0).filter(ro));
  if (cuon) { const n = th.sang ? '#FBFAF7' : '#151920'; if (lan < cuon) { c.fillStyle = doc(c, 0, 648, 0, 720, [0, mo(n, 0)], [1, n]); c.fillRect(778, 648, 502, 72); } hop(c, 1266, 116 + lan / (604 + cuon) * 604, 6, 604 * 604 / (604 + cuon), 3, th.nutv); }
}
function loiLoc(c, cx, y, w, h, con, mau, th) {
  const ry = w * .15, x = cx - w / 2, p = new Path2D(); p.moveTo(x, y + ry); p.lineTo(x, y + h - ry); p.ellipse(cx, y + h - ry, w / 2, ry, 0, PI, 0, true); p.lineTo(x + w, y + ry); p.ellipse(cx, y + ry, w / 2, ry, 0, 0, PI, false);
  c.fillStyle = th.sang ? '#D6D0C3' : '#39424F'; c.fill(p); const yy = y + ry + (h - 2 * ry) * (1 - con), q = new Path2D(); q.moveTo(x, yy); q.lineTo(x, y + h - ry); q.ellipse(cx, y + h - ry, w / 2, ry, 0, PI, 0, true); q.lineTo(x + w, yy); q.ellipse(cx, yy, w / 2, ry, 0, 0, PI, false);
  c.fillStyle = doc(c, x, 0, x + w, 0, [0, pha(mau, '#0E1014', .4)], [.4, mau], [1, pha(mau, '#0E1014', .5)]); c.fill(q);
  c.lineWidth = 2; for (let i = -7; i <= 7; i++) { const t = i / 7.6 * PI / 2, X = cx + Math.sin(t) * w / 2, d = Math.cos(t) * ry; c.strokeStyle = `rgba(10,14,20,${(.12 + .3 * Math.cos(t)).toFixed(2)})`; c.beginPath(); c.moveTo(X, y + ry + d); c.lineTo(X, y + h - ry + d); c.stroke(); }
  bau(c, cx, y + ry, w / 2, ry, th.sang ? '#F4F1EA' : '#AEB7C3'); bau(c, cx, y + ry, w * .3, ry * .6, '#1B2129');
}
const KIEU = { A: ['A · Hiện vật', 'Nhìn hình là biết máy đang làm gì'], B: ['B · Số lớn', 'Đọc được từ cuối phòng'], C: ['C · Khung cảnh', 'Mỗi thẻ là một ô cửa sổ'] };
const TEN = { loc: 'Máy lọc không khí', den: 'Đèn', quat: 'Quạt', dh: 'Điều hòa' };
const PHU = { loc: [['vua', '38 µg/m³'], ['kem', '66 µg/m³'], ['xau', '118 µg/m³'], ['hai', '290 µg/m³']], den: [['mo', 'Sáng 15%'], ['trang', 'Ánh trắng'], ['mau', 'Đèn màu'], ['hong', 'Đèn màu khác']], quat: [['nhe', 'Cấp 1'], ['manh', 'Cấp 3'], ['qngu', 'Theo chế độ'], ['tran', 'Quạt trần']], dh: [['suoi', 'Sưởi'], ['nghi', 'Đang nghỉ'], ['kho', 'Khô'], ['nong', 'Phòng rất nóng']] };
const mot = (c, x, y, k, loai, co, tt, th) => { const s = mau_(loai, tt); the(c, x, y, k, co, s, moV(s, ngau(x + y) * .3), th); };
function khoi(c, x, y, k, loai, th) {
  T(c, KIEU[k][0], x, y + 34, 26, '#FFB547', { w: 500, soi: 0 }); T(c, KIEU[k][1], x, y + 72, 17, '#C9CFD8', { soi: 0 }); y += 96;
  mot(c, x, y, k, loai, '4x2', 'bat', th); mot(c, x, y + 460, k, loai, '2x2', 'bat', th); mot(c, x + 548, y + 460, k, loai, '2x1', 'bat', th); mot(c, x + 548, y + 690, k, loai, '1x1', 'bat', th); mot(c, x + 822, y + 690, k, loai, '1x1', 'tat', th); y += 920;
  for (const h of [PHU[loai], [['goc', 'Máy đơn giản nhất'], ['goc.tat', 'Đơn giản, tắt'], ['trong', 'Chưa có số'], ['mat', 'Mất kết nối']]]) { h.forEach(([tt, l], i) => { T(c, l, x + i * 274 + 4, y + 18, 13, '#A9B1BD', { soi: 0 }); mot(c, x + i * 274, y + 28, k, loai, '1x1', tt, th); }); y += 256; }
}
function bang(loai, doc1) { const n = 'ABC', W = doc1 ? 1157 : 40 + 3 * 1077 + 2 * 50 + 40, H = doc1 ? 130 + 3 * 1580 : 130 + 1560, c = vai(W, H); c.fillStyle = '#0E1014'; c.fillRect(0, 0, W, H); T(c, TEN[loai], 40, 78, 38, '#F2F4F7', { w: 500, soi: 0 }); T(c, 'Cùng một dữ liệu, ba cách vẽ. Số là số mẫu.', 40, 112, 15, '#A9B1BD', { soi: 0 });
  for (let i = 0; i < 3; i++) khoi(c, doc1 ? 40 : 40 + i * 1127, 140 + (doc1 ? i * 1580 : 0), n[i], loai, 'toi'); }
function bangNha(th = 'toi') { const c = vai(1360, 3 * 850 + 30); c.fillStyle = '#0E1014'; c.fillRect(0, 0, 1360, 2600); 'ABC'.split('').forEach((k, i) => { const y = 24 + i * 850; T(c, KIEU[k][0], 40, y + 36, 28, '#FFB547', { w: 500, soi: 0 }); T(c, KIEU[k][1], 40, y + 74, 17, '#C9CFD8', { soi: 0 }); c.save(); c.translate(40, y + 94); c.beginPath(); c.roundRect(0, 0, 1280, 720, 18); c.clip(); veNha(c, nhaMoi(), k, th); c.restore(); }); }
function bangSang() { const c = vai(3 * 547 + 60, 4 * 460 + 110); c.fillStyle = '#E6E1D6'; c.fillRect(0, 0, 9999, 9999); 'ABC'.split('').forEach((k, i) => { T(c, KIEU[k][0], 40 + i * 547, 62, 24, '#1A1E25', { w: 500, soi: 0 }); 'loc dh quat den'.split(' ').forEach((l, j) => mot(c, 40 + i * 547, 90 + j * 460, k, l, '2x2', 'bat', 'sang')); }); }
const doan = (t, ...d) => { for (let i = 1; i < d.length; i++) if (t < d[i][0]) return tr(d[i - 1][1], d[i][1], kep((t - d[i - 1][0]) / (d[i][0] - d[i - 1][0]))); return d[d.length - 1][1]; };
const PHIM = {
  'may-loc': { dai: 15, moi: () => { const s = mau_('loc'); return { s, V: moV(s) }; }, buoc(o, t, dt) { const s = o.s; s.pm = Math.round(doan(t, [0, 12], [2, 12], [5, 118], [7, 118], [10, 12])); s.cap = s.pm > 80 ? 4 : s.pm > 50 ? 3 : 2; s.on = t < 11.6 || t > 13 ? 1 : 0; buoc(o.V, s, dt); }, ve(c, o, t) { chiTiet(c, o.s, o.V, 'toi'); ngon(c, 1150, 66, t, 11.45); ngon(c, 1150, 66, t, 12.85); } },
  'ba-kieu': { dai: 18, moi: () => ({ ds: nhaMoi() }), buoc(o, t, dt) { const u = t % 6; for (const x of o.ds) { const s = x.s; if (s.loai === 'loc') { s.pm = Math.round(doan(u, [0, 12], [.8, 12], [2.2, 118], [3.4, 118], [5, 12])); s.cap = s.pm > 80 ? 4 : s.pm > 50 ? 3 : 2; } if (x === o.ds[3]) s.cap = u > 1.5 && u < 4 ? 3 : 1; if (x === o.ds[2]) s.sang = Math.round(doan(u, [0, 80], [2.6, 80], [3.4, 20], [4.4, 20], [5.2, 80])); if (x === o.ds[6]) s.on = u > 2 && u < 4.8 ? 1 : 0; buoc(x.V, s, dt); } }, ve(c, o, t) { const k = 'ABC'[Math.min(2, Math.floor(t / 6))]; veNha(c, o.ds, k, 'toi'); } },
};
function ngon(c, x, y, t, t0) { const u = (t - t0) / .5; if (u < 0 || u > 1) return; bau(c, x, y, 20 + 26 * u, 20 + 26 * u, `rgba(255,255,255,${(.5 * (1 - u)).toFixed(2)})`); }
function quay(ten, tu, den, fps = 30) { const p = PHIM[ten], o = p.moi(), c = vai(1280, 720), kq = []; for (let i = 0; i < den; i++) { p.buoc(o, i / fps, 1 / fps); if (i >= tu) { p.ve(c, o, i / fps); kq.push(c.canvas.toDataURL('image/jpeg', .92).slice(23)); } } c.canvas.remove(); const e = document.createElement('pre'); e.id = 'kq'; e.textContent = kq.join('\n'); document.body.append(e); }
function chayThu() {
  let k = 'A', th = 'toi', ds = nhaMoi(), mo = null, dong = 0, vao = 0, truoc = 0, bui = 12, keo = null, giam = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const c = vai(1280, 720), e = c.canvas; e.id = 'san'; LUMIO_CO(e); e.setAttribute('role', 'application'); e.tabIndex = 0; e.setAttribute('aria-label', LUMIO_T('Sáu thẻ thiết bị mẫu, chạm và kéo được. Bàn phím: mũi tên để chọn nút, Enter để bấm, dấu cộng và trừ để kéo thanh, Esc để đóng', 'Six sample device cards you can tap and drag. Keyboard: arrow keys pick a button, Enter presses it, plus and minus move a slider, Esc closes'));
  LUMIO_NHOM(LUMIO_T('Kiểu', 'Style'), [['A', LUMIO_T('Hiện vật', 'Object')], ['B', LUMIO_T('Số lớn', 'Big number')], ['C', LUMIO_T('Khung cảnh', 'Scene')]], k, v => k = v); LUMIO_NHOM(LUMIO_T('Nền', 'Background'), [['toi', LUMIO_T('Tối', 'Dark')], ['sang', LUMIO_T('Sáng', 'Light')]], th, v => th = v);
  const nhan = document.createElement('label'), r = document.createElement('input'); nhan.append(LUMIO_T('Bụi mịn', 'Fine dust'), r); r.type = 'range'; r.min = 3; r.max = 320; r.value = 12; r.oninput = () => { for (const t of ds) if (t.s.loai === 'loc') { t.s.pm = +r.value; if (t.s.cd === 'auto') t.s.cap = t.s.pm > 80 ? 4 : t.s.pm > 50 ? 3 : 2; } }; document.getElementById('thanh').append(nhan);
  const vt = ev => { const q = e.getBoundingClientRect(); return [(ev.clientX - q.left) * 1280 / q.width, (ev.clientY - q.top) * 720 / q.height]; };
  const trung = ([x, y]) => [...CHAM].reverse().find(z => x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h);
  let tay = null, o = -1; const bam = z => { if (z.a === 'dong') { dong = 1; return; } if (z.a === 'mo' || z.a === 'chitiet') { if (!mo) { mo = z.t; mo.V.cuon = 0; mo.V.ds = ''; vao = 0; dong = 0; } return; } const V = z.t.V; if (z.a === 'dsdong') { V.ds = ''; V.cuon = V.cuon0; return; } if (z.a.startsWith('ds:')) { if (mo) { V.ds = z.a.slice(3); V.cuon0 = V.cuon || 0; V.cuon = null; } else { mo = z.t; vao = 0; dong = 0; } return; } lam(z.t.s, z.a); if (V.ds) { V.ds = ''; V.cuon = V.cuon0; } };
  e.onpointerdown = ev => { o = -1; const p = vt(ev), z = trung(p); if (z?.keo) { keo = z; e.setPointerCapture(ev.pointerId); keoToi(z, p[0]); return; } if (mo && ev.pointerType !== 'mouse') { tay = { z, y: p[1], y0: p[1], di: 0 }; e.setPointerCapture(ev.pointerId); return; } if (z) bam(z); };
  e.onpointermove = ev => { const p = vt(ev); if (keo) keoToi(keo, p[0]); else if (tay && mo) { if (Math.abs(p[1] - tay.y0) > 14) tay.di = 1; if (tay.di) mo.V.cuon = kep((mo.V.cuon || 0) + tay.y - p[1], 0, 900); tay.y = p[1]; } };
  e.onpointerup = () => { if (tay && !tay.di && tay.z) bam(tay.z); keo = tay = null; }; e.onpointercancel = () => keo = tay = null;
  e.onkeydown = ev => { if (ev.altKey || ev.ctrlKey || ev.metaKey) return; const n = CHAM.length, z = CHAM[o], b = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[ev.key]; if (b) o = o < 0 ? (b > 0 ? 0 : n - 1) : (o + b + n) % n; else if ((ev.key === '+' || ev.key === '=' || ev.key === '-') && z?.keo) { const s = z.t.s, u = z.a === 'keo:k' ? (s.k - z.lo) / (z.hi - z.lo) : (z.a === 'keo:sangq' ? s.sangq : s.sang) / 100; keoToi(z, z.x + z.w * kep((u || 0) + (ev.key === '-' ? -.1 : .1), .01, 1)); } else if ((ev.key === 'Enter' || ev.key === ' ') && z && !z.keo) { bam(z); if (z.a === 'mo' || z.a === 'chitiet' || z.a === 'dong') o = 0; } else if (ev.key === 'Escape' && mo) { dong = 1; o = -1; } else return; ev.preventDefault(); };
  const keoToi = (z, X) => { const { s, V } = z.t, u = (X - z.x) / z.w; if (z.a === 'keo:k') { lam(s, 'keo:k', z.lo + kep((X - z.x - 26) / (z.w - 52)) * (z.hi - z.lo)); V.mau = mauK(s.k); } else if (z.a === 'keo:sangq') { lam(s, 'sangq', u); V.sq = s.sangq / 100; } else { lam(s, 'keo', u); V.sang = s.sang / 100; } }; e.onwheel = ev => { if (mo) { mo.V.cuon = kep((mo.V.cuon || 0) + ev.deltaY, 0, 900); ev.preventDefault(); } };
  const khung = now => { const dt = Math.min(.05, (now - truoc) / 1000 || 0); truoc = now; CHAM = [];
    for (const t of ds) { buoc(t.V, t.s, giam ? 1 : dt); if (giam) Object.assign(t.V, { pG: .37, pB: .2, pS: .3, pC: .13, goc: .35 }); }
    c.clearRect(0, 0, 1280, 720); if (mo) vao = kep(vao + (giam ? 9 : dt / (dong ? .25 : .32)) * (dong ? -1 : 1)); if (mo && dong && vao <= 0) { mo = null; dong = 0; } if (mo) { const z = 1 - (1 - vao) ** 3; CHAM = []; c.save(); if (z < 1) { veNha(c, ds, k, th); c.globalAlpha = z; c.translate(640, 360); c.scale(.92 + .08 * z, .92 + .08 * z); c.translate(-640, -360); CHAM = []; const g = c.globalAlpha; const o = lop(); o.clearRect(0, 0, 1280, 720); chiTiet(o, mo.s, mo.V, th); c.globalAlpha = g; c.drawImage(o.canvas, 0, 0); } else chiTiet(c, mo.s, mo.V, th); c.restore(); CHAM.forEach(z => z.t = mo); }
    else { nenApp(c, th); if (AR) c.drawImage(AR, 0, 0); for (const t of ds) { const n = CHAM.length; the(c, t.x, t.y, k, t.co, t.s, t.V, th); for (let i = n; i < CHAM.length; i++) CHAM[i].t = t; } }
    if (o >= 0 && document.activeElement === e) { const z = CHAM[o = Math.min(o, CHAM.length - 1)]; if (z) { c.strokeStyle = '#FFB547'; c.lineWidth = 5; c.beginPath(); c.roundRect(z.x - 3, z.y - 3, z.w + 6, z.h + 6, 24); c.stroke(); } }
    requestAnimationFrame(khung); };
  let L; const lop = () => L || (L = Object.assign(document.createElement('canvas'), { width: 1280, height: 720 }).getContext('2d')); requestAnimationFrame(khung);
}
Object.assign(L_, {
  kieuht: ['Kiểu hiển thị', 'Display style'], coth: ['Cỡ {0}', 'Size {0}'], thungay: ['Thẻ đổi thử ngay, kèm số thật của máy.', 'The card previews live with real readings.'], theonha: ['Theo cả nhà', 'Same as home'],
  k_A: ['Hiện vật', 'Object'], k_B: ['Số lớn', 'Big number'], k_C: ['Khung cảnh', 'Scene'], chocanha: ['Dùng kiểu này cho cả nhà', 'Use this style everywhere'], giunguyen: ['Thẻ đã chọn riêng giữ nguyên', 'Cards with their own style stay'],
  huy: ['Hủy', 'Cancel'], xong: ['Xong', 'Done'], caidat: ['Cài đặt panel', 'Panel settings'], manhinh: ['Màn hình', 'Display'], bocuc: ['Bố cục', 'Layout'], cambien: ['Cảm biến chuyển động', 'Motion sensor'], amthanh: ['Âm thanh', 'Sound'], ngonngu: ['Ngôn ngữ', 'Language'], mancho: ['Màn hình chờ', 'Screensaver'],
  kieuthe: ['Kiểu thẻ thiết bị', 'Device card style'], kieuthe2: ['Đèn, quạt, điều hòa, máy lọc. Muốn đổi riêng một thẻ: giữ thẻ, chọn Sửa.', 'Lights, fans, ACs, purifiers. To change one card, hold it and tap Edit.'],
  rieng: ['{0} thẻ đang có kiểu riêng', '{0} cards have their own style'], rieng1: ['1 thẻ đang có kiểu riêng', '1 card has its own style'], hoive: ['Đưa {0} thẻ về kiểu chung?', 'Reset {0} cards to the home style?'], hoive1: ['Đưa 1 thẻ về kiểu chung?', 'Reset 1 card to the home style?'], hoive2: ['Kiểu đã chọn riêng cho các thẻ này sẽ mất.', 'The styles picked for these cards will be lost.'], hoive21: ['Kiểu đã chọn riêng cho thẻ này sẽ mất.', 'The style picked for this card will be lost.'], duave: ['Đưa về', 'Reset'],
  hinhquat: ['Hình quạt', 'Fan shape'], hinhquat2: ['Chọn hình giống quạt thật của bạn.', 'Pick the shape that matches your fan.'], h_dung: ['Quạt đứng', 'Stand fan'], h_qtran: ['Quạt trần', 'Ceiling fan'], hinhden: ['Hình đèn', 'Light shape'], hinhden2: ['Chọn hình giống đèn thật của bạn.', 'Pick the shape that matches your light.'], tuchon: ['Tự chọn', 'Automatic'], h_tha: ['Đèn thả', 'Pendant'], h_tran: ['Áp trần', 'Ceiling'], h_day: ['Đèn dây', 'Strip'], vechung: ['Đưa về kiểu chung', 'Reset to home style'], giamcd: ['Giảm chuyển động', 'Reduce motion'], giamcd2: ['Hình đứng yên, số vẫn cập nhật', 'Pictures stay still, readings keep updating'], tamdung: ['Hoạt ảnh đang tạm dừng để máy chạy mượt', 'Animation is paused to keep the panel smooth'],
});
const NHAN = ['#FFB547', '#FF8438'], nhanMau = (c, x, y, w, h) => doc(c, x, y, x + w, y + h, [0, NHAN[0]], [1, NHAN[1]]);
let NHO; const nho1 = (k, s, z) => {
  NHO ||= document.createElement('canvas'); NHO.width = Math.round(255 * z); NHO.height = Math.round(212 * z); const g = NHO.getContext('2d'); g.scale(z, z); const nk = NK, ch = CHAM; NK = null; s = { ...s, doan: 0, mat: 0, on: 1 }; the(g, 0, 0, k, '1x1', s, moV(s), 'toi'); NK = nk; CHAM = ch; return NHO; };
const congTac = (c, x, y, on) => { hop(c, x, y, 81, 47, 24, on ? nhanMau(c, x, y, 81, 47) : '#343C48'); bau(c, x + (on ? 57 : 24), y + 23.5, 18, 18, on ? '#1A1206' : '#C9CFD8'); };
const nutChu = (c, x, y, w, h, l, a, chinh) => { hop(c, x, y, w, h, h / 2, chinh ? nhanMau(c, x, y, w, h) : '#363D48'); T(c, l, x + w / 2, y + h / 2 + 7, 15, chinh ? '#1A1206' : '#F2F4F7', { w: 500, al: 'center', max: w - 24 }); cham(c, x, y, w, h, a); };
function oChon(c, x, y, w, h, z, k, s, l, l2, on, a) { hop(c, x, y, w, h, 28, '#FFFFFF14'); const g = nho1(k, s, z); c.drawImage(g, x + (w - g.width) / 2, y + 12); const yb = y + 12 + g.height; T(c, l, x + w / 2, yb + (l2 ? 24 : 31), 15, '#F2F4F7', { w: 500, al: 'center', max: w - 16 }); if (l2) T(c, l2, x + w / 2, yb + 44, 13, '#C9CFD8', { al: 'center', max: w - 16 });
  if (on) { c.strokeStyle = NHAN[0]; c.lineWidth = 5; hop(c, x + 2.5, y + 2.5, w - 5, h - 5, 26); c.stroke(); bau(c, x + w - 30, y + 30, 18, 18, NHAN[0]); icon(c, 'ic_ui_check', x + w - 42, y + 18, 24, '#1A1206', 2.4); } cham(c, x, y, w, h, a); }
function hopChon(c, { s, co = '2x2', chon = '', nha = 'A', ca = 0, hinh, an = '' }) {
  if (!'ABC'.includes(chon)) chon = '';
  ghi({ k: 'the', x: 0, y: 0, w: 1280, h: 720, ten: 'hop-chon' }); veNha(c, nhaMoi(), nha, 'toi'); c.fillStyle = 'rgba(10,12,16,.72)'; c.fillRect(138, 0, 1142, 720); if (NK) NK.splice(NK.findIndex(k => k.ten === 'hop-chon') + 1); CHAM = [];
  const [w, h] = CO[co], k = chon || nha, z = Math.min(1, 529 / w), nk = NK; NK = null; c.save(); c.translate(X0, Y0); c.scale(z, z); const s1 = !hinh ? s : s.loai === 'quat' ? { ...s, tran: +(hinh === 'qtran') } : { ...s, hinh }; the(c, 0, 0, hinh == null ? k : 'A', co, s1, moV(s1), 'toi'); c.restore(); NK = nk; CHAM = []; c.strokeStyle = NHAN[0]; c.lineWidth = 5; hop(c, X0 - 4, Y0 - 4, w * z + 8, h * z + 8, 38); c.stroke();
  hop(c, 714, 19, 529, 671, 34, doc(c, 0, 19, 0, 690, [0, '#262D38'], [1, '#171B22'])); c.strokeStyle = '#FFFFFF1A'; c.lineWidth = 1.5; c.stroke();
  T(c, t_(hinh == null ? 'kieuht' : s.loai === 'quat' ? 'hinhquat' : 'hinhden'), 744, 74, 22, '#F2F4F7', { w: 500 }); T(c, t_('coth', co.replace('x', '×')), 1213, 72, 15, '#C9CFD8', { al: 'right' }); T(c, t_(hinh == null ? 'thungay' : s.loai === 'quat' ? 'hinhquat2' : 'hinhden2'), 744, 107, 14, '#C9CFD8', { max: 470 });
  if (hinh != null && s.loai === 'quat') [['', t_('tuchon'), t_(s.tran ? 'h_qtran' : 'h_dung')], ['dung', t_('h_dung')], ['qtran', t_('h_qtran')]].forEach(([v, l, l2], i) => oChon(c, 742 + i % 2 * 241, 134 + (i >> 1) * 178, 232, 168, .45, 'A', { ...s, tran: v ? +(v === 'qtran') : s.tran }, l, l2, v === hinh, 'hinh:' + v));
  else if (hinh != null) [['', t_('tuchon'), t_('h_' + (s.hinh || 'tha'))], ['tha', t_('h_tha')], ['tran', t_('h_tran')], ['day', t_('h_day')]].forEach(([v, l, l2], i) => oChon(c, 742 + i % 2 * 241, 134 + (i >> 1) * 178, 232, 168, .45, 'A', { ...s, hinh: v || s.hinh }, l, l2, v === hinh, 'hinh:' + v));
  else [['', t_('theonha'), t_('k_' + nha)], ['A', t_('k_A')], ['B', t_('k_B')], ['C', t_('k_C')]].filter(([v]) => !v || !an.includes(v)).forEach(([v, l, l2], i) => oChon(c, 742 + i % 2 * 241, 134 + (i >> 1) * 178, 232, 168, .45, v || nha, s, l, l2, v === chon, 'kieu:' + v));
  if (chon && hinh == null) { T(c, t_('chocanha'), 746, 530, 15, '#F2F4F7', { w: 500, max: 370 }); T(c, t_('giunguyen'), 746, 555, 13, '#C9CFD8', { max: 370 }); congTac(c, 1132, 512, ca); cham(c, 742, 498, 473, 75, 'canha'); }
  nutChu(c, 742, 590, 230, 75, t_('huy'), 'huy'); nutChu(c, 986, 590, 229, 75, t_('xong'), 'xong', 1);
}
function caiDat(c, { nha = 'A', rieng = 2, giam = 0, yeu = 0, hoi = 0 }) {
  ghi({ k: 'the', x: 0, y: 0, w: 1280, h: 720, ten: 'cai-dat' }); nenApp(c, 'toi'); bau(c, 68, 68, 37, 37, '#FFFFFF24'); icon(c, 'ic_ui_chevron_left', 48, 48, 40, '#F2F4F7', 2); T(c, t_('caidat'), 128, 78, 24, '#F2F4F7', { w: 500 });
  [['ic_sys_brightness', 'manhinh'], ['ic_ui_grid', 'bocuc'], ['ic_sensor_motion_detected', 'cambien'], ['ic_sys_sound', 'amthanh'], ['ic_sys_language', 'ngonngu'], ['ic_weather_night', 'mancho']].forEach(([ic, l], i) => { const y = 138 + i * 90; if (!i) hop(c, 31, y, 363, 81, 28, nhanMau(c, 31, y, 363, 81)); icon(c, ic, 54, y + 24, 33, i ? '#9AA3B0' : '#1A1206'); T(c, t_(l), 106, y + 47, 15, i ? '#F2F4F7' : '#1A1206', { max: 280, w: i ? 400 : 500 }); });
  hop(c, 425, 138, 817, 551, 34, '#171C24EE'); T(c, t_('kieuthe'), 456, 188, 20, '#F2F4F7', { w: 500 }); T(c, t_('kieuthe2'), 456, 217, 13, '#C9CFD8', { max: 755 });
  const s = mau_('loc'); ['A', 'B', 'C'].forEach((k, i) => oChon(c, 456 + i * 256, 236, 243, 196, .6, k, s, t_('k_' + k), '', k === nha, 'nha:' + k));
  let y = 440; const dong = () => { c.fillStyle = '#FFFFFF14'; c.fillRect(456, y, 755, 1.5); };
  if (rieng) { T(c, t_(rieng === 1 ? 'rieng1' : 'rieng', rieng), 456, y + 47, 15, '#F2F4F7', { max: 430 }); nutChu(c, 931, y + 6, 280, 75, t_('vechung'), 'vechung'); y += 90; dong(); }
  T(c, t_('giamcd'), 456, y + 38, 15, '#F2F4F7', { w: 500 }); T(c, t_('giamcd2'), 456, y + 63, 13, '#C9CFD8', { max: 600 }); congTac(c, 1130, y + 20, giam); cham(c, 456, y + 4, 755, 80, 'giam'); y += 90;
  if (yeu && !giam) { dong(); icon(c, 'ic_sys_info', 456, y + 14, 30, '#FFB548', 2); T(c, t_('tamdung'), 496, y + 36, 14, '#F2F4F7', { max: 700 }); }
  if (hoi) { const x = 340, Y = 224, w = 600; c.fillStyle = 'rgba(10,12,16,.72)'; c.fillRect(0, 0, 1280, 720); if (NK) NK.length = 0; CHAM = []; ghi({ k: 'the', x, y: Y, w, h: 272, ten: 'hoi-ve-chung' }); hop(c, x, Y, w, 272, 34, doc(c, 0, Y, 0, Y + 272, [0, '#262D38'], [1, '#171B22']));
    const m1 = rieng === 1 ? '1' : ''; T(c, t_('hoive' + m1, rieng), 640, Y + 66, 22, '#F2F4F7', { w: 500, al: 'center', max: 540 }); T(c, t_('hoive2' + m1), 640, Y + 110, 15, '#C9CFD8', { al: 'center', max: 540 }); nutChu(c, x + 28, Y + 169, 266, 75, t_('huy'), 'huy'); nutChu(c, x + 306, Y + 169, 266, 75, t_('duave'), 'duave', 1); }
}
const TRON = ['A', 'C', 'B', 'A', 'C', 'B', 'A'], TRON2 = ['C', 'A', 'A', 'C', 'B', 'C', 'B'];
const nhaTron = d => nhaMoi().map((t, i) => ({ ...t, k: d[i] }));
const q = new URLSearchParams(location.search), NEN = { toi: '#0E1014', sang: '#E6E1D6' };
function vai(w, h) { const e = document.createElement('canvas'); e.width = w; e.height = h; document.getElementById('khung').append(e); return e.getContext('2d', { willReadFrequently: true }); }
function nenApp(c, th) { if (th === 'sang') { c.fillStyle = doc(c, 0, 0, 1280, 720, [0, '#EFEAE0'], [1, '#DAD5CA']); c.fillRect(0, 0, 1280, 720); return; }
  c.fillStyle = doc(c, 0, 0, 0, 720, [0, '#11141A'], [1, '#0C0E12']); c.fillRect(0, 0, 1280, 720); c.fillStyle = tron(c, 102, 756, 704, [0, 'rgba(255,132,55,.27)'], [1, 'rgba(255,132,55,0)']); c.fillRect(0, 0, 1280, 720); c.fillStyle = tron(c, 1216, -72, 576, [0, 'rgba(255,181,71,.14)'], [1, 'rgba(255,181,71,0)']); c.fillRect(0, 0, 1280, 720); }
const X0 = 166, Y0 = 19, NHA = [['loc', '', '2x2', 0, 0], ['dh', '', '2x1', 2, 0], ['den', '', '1x1', 2, 1], ['quat', '', '1x1', 3, 1], ['quat', 'sau', '2x1', 0, 2], ['den', 'mau', '1x1', 2, 2], ['den', 'goc.tat', '1x1', 3, 2]];
const nhaMoi = () => NHA.map(([l, tt, co, x, y], i) => { const s = mau_(l, tt || 'bat'); return { s, V: moV(s, i * .13), co, x: X0 + x * 274, y: Y0 + y * 230 }; });
let AR; const ar = () => new Promise(r => {  AR = new Image; AR.onload = r; AR.onerror = () => { AR = null; r(); }; AR.src = `/demo/the-thiet-bi/thanh-ben-${LUMIO_NN}.jpg`; });
function veNha(c, ds, k, th) { nenApp(c, th); if (AR) c.drawImage(AR, 0, 0); for (const t of ds) the(c, t.x, t.y, t.k || k, t.co, t.s, t.V, th); }
function tam(ds, cot, khe) {
  const o = ds.split(',').map(d => { const [a, tt, th, l] = d.split('~'), [loai, k, co] = a.split('-'); return { loai, k, co, tt: tt || 'bat', th: th || 'toi', l: l || 'vi', z: PHONG[co] || 1, w: CO[co][0] * (PHONG[co] || 1), h: CO[co][1] * (PHONG[co] || 1) }; });
  let x = 0, y = 0, hh = 0, W = 0; o.forEach((d, i) => { if (i && i % cot === 0) { x = 0; y += hh + khe; hh = 0; } d.x = x; d.y = y; x += d.w + khe; hh = Math.max(hh, d.h); W = Math.max(W, x - khe); });
  const c = vai(W, y + hh); c.fillStyle = NEN[o[0].th]; c.fillRect(0, 0, W, y + hh); for (const d of o) { NN = d.l; const s = mau_(d.loai, d.tt); c.save(); c.translate(d.x, d.y); c.scale(d.z, d.z); the(c, 0, 0, d.k, d.co, s, moV(s), d.th); c.restore(); } return c; }
NN = LUMIO_NN; Promise.all([300, 400, 500].map(w => document.fonts.load(w + ' 20px L'))).catch(() => {}).then(ar).then(chayThu);
