(() => {
  const hop = document.querySelector('.vo3d'); if (!hop) return;
  const cv = hop.querySelector('canvas'), keo = hop.querySelector('.votach input'), ds = [...hop.querySelectorAll('.vobuoc li')], giam = matchMedia('(prefers-reduced-motion: reduce)');
  const BO = [['khung-truoc', 1, 0], ['thanh-hoi', 2, -25], ['phim-1', 3, -42], ['phim-2', 3, -42], ['phim-3', 3, -42], ['khung-ep', 4, -58], ['nap-lung', 5, -80], ['de-tuong', 6, -115], ['hop-nguon', 6, -140]];
  const GOC = [[-.55, .24, -8, 80], [-.5, .24, -8, 80], [2.6, .32, -14, 50, -28, 20], [2.6, .32, -20, 50, -28, 20], [2.6, .32, -22, 52, -28, 20], [2.55, .3, -30, 92], [-.95, .22, 0, 92], [-.75, .25, -4, 86]];
  const S = { buoc: 0, tach: 0, t: 1, yaw: -.55, pitch: .24, z: -8, r: 80, x: 0, y: 0, dich: null, de: 'de-am-vuong' }, DE = {};
  let gl, ct, man, kinh, dem = 0;
  const nhan = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
  const doi = (x, y, z) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
  const quayY = a => { const c = Math.cos(a), s = Math.sin(a); return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]; }, quayX = a => { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]; };
  const V = `#version 300 es
in vec3 p; in vec3 n; in vec2 u; uniform mat4 mv, pr; out vec3 vn; out vec2 vu;
void main() { vn = mat3(mv) * n; vu = u; gl_Position = pr * mv * vec4(p, 1.); }`;
  const F = `#version 300 es
precision highp float; in vec3 vn; in vec2 vu; uniform vec3 mau; uniform float noi, kieu, duc; uniform sampler2D anh; out vec4 o;
void main() {
  if (kieu > 1.5) { o = vec4(mau, duc); return; }
  if (kieu > .5) { if (!gl_FrontFacing) { o = vec4(.12, .13, .15, 1.); return; } vec2 q = (vu - .5) * vec2(137.2 / 121.8, 76.6 / 68.5) + .5; vec3 c = vec3(.035, .04, .05); if (q.x > 0. && q.x < 1. && q.y > 0. && q.y < 1.) c = texture(anh, vec2(q.x, 1. - q.y)).rgb; o = vec4(c + .05 * smoothstep(.55, .9, vu.x + vu.y - .75), 1.); return; }
  vec3 n = normalize(vn); if (!gl_FrontFacing) n = -n;
  float a = .4 + .5 * max(dot(n, normalize(vec3(-.25, .5, .85))), 0.) + .16 * max(dot(n, normalize(vec3(.8, .1, .4))), 0.);
  vec3 c = mix(mau, vec3(1., .66, .22), noi) * a + pow(max(dot(n, normalize(vec3(-.3, .55, 1.))), 0.), 40.) * .1;
  o = vec4(pow(c, vec3(.92)), duc);
}`;
  function dungHinh(P, I) {
    const nt = I.length / 3, N = new Float32Array(nt * 3), D = new Float32Array(nt), dau = new Uint32Array(P.length / 3 + 1);
    for (let t = 0; t < nt; t++) {
      const [a, b, c] = [I[t * 3] * 3, I[t * 3 + 1] * 3, I[t * 3 + 2] * 3], x1 = P[b] - P[a], y1 = P[b + 1] - P[a + 1], z1 = P[b + 2] - P[a + 2], x2 = P[c] - P[a], y2 = P[c + 1] - P[a + 1], z2 = P[c + 2] - P[a + 2];
      const x = y1 * z2 - z1 * y2, y = z1 * x2 - x1 * z2, z = x1 * y2 - y1 * x2, d = Math.hypot(x, y, z) || 1; N[t * 3] = x / d; N[t * 3 + 1] = y / d; N[t * 3 + 2] = z / d; D[t] = d;
      for (let k = 0; k < 3; k++) dau[I[t * 3 + k] + 1]++;
    }
    for (let i = 1; i < dau.length; i++) dau[i] += dau[i - 1];
    const cho = dau.slice(), ke = new Uint32Array(nt * 3); for (let i = 0; i < I.length; i++) ke[cho[I[i]]++] = i / 3 | 0;
    const ra = new Float32Array(nt * 18), canh = new Map(), net = [];
    for (let i = 0; i < I.length; i++) {
      const t = i / 3 | 0, v = I[i]; let x = 0, y = 0, z = 0;
      for (let q = dau[v]; q < dau[v + 1]; q++) { const f = ke[q]; if (N[f * 3] * N[t * 3] + N[f * 3 + 1] * N[t * 3 + 1] + N[f * 3 + 2] * N[t * 3 + 2] > .77) { x += N[f * 3] * D[f]; y += N[f * 3 + 1] * D[f]; z += N[f * 3 + 2] * D[f]; } }
      const d = Math.hypot(x, y, z) || 1; ra.set([P[v * 3], P[v * 3 + 1], P[v * 3 + 2], x / d, y / d, z / d], i * 6);
      const w = I[t * 3 + (i + 1) % 3], k = v < w ? v * 65536 + w : w * 65536 + v, cu = canh.get(k);
      if (cu === undefined) canh.set(k, t); else if (N[cu * 3] * N[t * 3] + N[cu * 3 + 1] * N[t * 3 + 1] + N[cu * 3 + 2] * N[t * 3 + 2] < .72) net.push(P[v * 3], P[v * 3 + 1], P[v * 3 + 2], P[w * 3], P[w * 3 + 1], P[w * 3 + 2]);
    }
    return [ra, new Float32Array(net)];
  }
  const nap = (d, buoc, ...cot) => { const a = gl.createVertexArray(); gl.bindVertexArray(a); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); let o = 0; for (const [ten, n] of cot) { const i = gl.getAttribLocation(ct, ten); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, buoc * 4, o * 4); o += n; } return [a, d.length / buoc]; };
  const doc = async u => { const r = await fetch(u); if (!r.ok) throw Error('glb ' + r.status); const b = await r.arrayBuffer(), n = new DataView(b).getUint32(12, true), j = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 20, n)));
    const lay = i => { const a = j.accessors[i], v = j.bufferViews[a.bufferView]; return new { 5122: Int16Array, 5123: Uint16Array }[a.componentType](b, 28 + n + v.byteOffset, a.count * { VEC3: 3, SCALAR: 1 }[a.type]); };
    return (ten, x) => { const nd = j.nodes.find(q => q.name === ten), pr = j.meshes[nd.mesh].primitives[0], P = Float32Array.from(lay(pr.attributes.POSITION), v => v * nd.scale[0] * 1000), [h, l] = dungHinh(P, lay(pr.indices)); x.hinh = nap(h, 6, ['p', 3], ['n', 3]); x.net = nap(l, 3, ['p', 3]); return new Promise(r => setTimeout(r)); }; };
  async function mo() {
    gl = cv.getContext('webgl2', { antialias: true, alpha: true }); if (!gl) throw Error('không có WebGL2');
    const vo = await doc(hop.dataset.glb);
    ct = gl.createProgram(); for (const [k, m] of [[gl.VERTEX_SHADER, V], [gl.FRAGMENT_SHADER, F]]) { const s = gl.createShader(k); gl.shaderSource(s, m); gl.compileShader(s); gl.attachShader(ct, s); } gl.linkProgram(ct); if (!gl.getProgramParameter(ct, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(ct)); gl.useProgram(ct);
    for (const x of BO) await vo(x[0], x);
    const [X, Y, Z] = [68.6, 38.3, -.15]; kinh = nap(new Float32Array([[-X, -Y, 0, 0], [X, -Y, 1, 0], [X, Y, 1, 1], [-X, -Y, 0, 0], [X, Y, 1, 1], [-X, Y, 0, 1]].flatMap(([x, y, u, v]) => [x, y, Z, 0, 0, 1, u, v])), 8, ['p', 3], ['n', 3], ['u', 2]);
    const im = new Image(); im.src = hop.dataset.man; await im.decode(); gl.bindTexture(gl.TEXTURE_2D, man = gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1, 1); hop.classList.add('co3d'); dieuKhien(); new ResizeObserver(ve).observe(cv);
    const de = await doc(hop.dataset.de); for (const ten of ['de-am-vuong', 'de-am-chu-nhat']) { const x = {}; await de(ten, x); DE[ten] = x; } hop.classList.add('cohop'); ve();
  }
  function cho(buoc, bung) {
    const em = x => 1 - (1 - x) ** 3, t = S.t;
    if (!S.buoc) return [0, bung * S.tach];
    if (buoc > S.buoc) return null;
    if (buoc === 6) return [0, S.buoc === 6 ? (bung === -140 ? -45 * (1 - em(t)) : 0) : 0];
    if (S.buoc === 6) return [0, 55];
    if (S.buoc === 7) return t < .6 ? [5.6, 55 * (1 - em(t / .6))] : [5.6 * (1 - em((t - .6) / .4)), 0];
    return [0, buoc === S.buoc ? Math.min(bung, -30) * (buoc > 1) * (1 - em(t)) : 0];
  }
  function ve() {
    if (dem) return; dem = requestAnimationFrame(now => { dem = 0; const w = Math.round(cv.clientWidth * Math.min(2, devicePixelRatio)), h = Math.round(cv.clientHeight * Math.min(2, devicePixelRatio)); if (!w || !h) return; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      const dt = Math.min(.05, (now - (ve.cu || now)) / 1000); ve.cu = now; let con = false;
      if (S.t < 1) { S.t = giam.matches ? 1 : Math.min(1, S.t + dt / (S.buoc === 7 ? 1.7 : 1)); con = true; }
      if (S.dich) { const k = giam.matches ? 1 : 1 - Math.exp(-dt * 6); let xa = 0; for (const x of ['yaw', 'pitch', 'z', 'r', 'x', 'y']) { const d = S.dich[x] - S[x]; S[x] += d * k; xa = Math.max(xa, Math.abs(d) / (x.length > 1 ? 1 : 60)); } if (xa < .002) S.dich = null; else con = true; }
      const ti = w / h, f = 1 / Math.tan(.26), xa = S.r / Math.sin(.26) / Math.min(1, ti * .98), g = 20, c = xa * 2 + 400;
      const pr = [f / ti, 0, 0, 0, 0, f, 0, 0, 0, 0, (c + g) / (g - c), -1, 0, 0, 2 * c * g / (g - c), 0], nhin = nhan(nhan(doi(0, 0, -xa), quayX(S.pitch)), nhan(quayY(S.yaw), doi(-S.x, -S.y, -S.z))), U = n => gl.getUniformLocation(ct, n);
      gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniformMatrix4fv(U('pr'), false, pr); gl.uniform1f(U('duc'), 1);
      for (const x of BO) { const v = cho(x[1], x[2]); if (!v) continue; const noi = S.buoc && x[1] === S.buoc && S.buoc < 7 ? 1 : 0, m = nhan(nhin, doi(v[0], 0, v[1])); gl.uniformMatrix4fv(U('mv'), false, m); gl.uniform1f(U('noi'), noi); gl.uniform1f(U('kieu'), 0); gl.uniform3fv(U('mau'), [.93, .93, .92]); gl.bindVertexArray(x.hinh[0]); gl.drawArrays(gl.TRIANGLES, 0, x.hinh[1]); gl.uniform1f(U('kieu'), 2); gl.uniform3fv(U('mau'), noi ? [.5, .29, .05] : [.5, .5, .5]); gl.bindVertexArray(x.net[0]); gl.drawArrays(gl.LINES, 0, x.net[1]); if (x[0] === 'khung-truoc') { gl.uniform1f(U('kieu'), 1); gl.bindVertexArray(kinh[0]); gl.drawArrays(gl.TRIANGLES, 0, 6); } }
      const d = S.buoc > 5 && DE[S.de];
      if (d) { gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.uniformMatrix4fv(U('mv'), false, nhin); gl.uniform1f(U('noi'), 0); gl.uniform3fv(U('mau'), [.45, .72, .78]); gl.uniform1f(U('kieu'), 0); gl.uniform1f(U('duc'), .2); gl.bindVertexArray(d.hinh[0]); gl.drawArrays(gl.TRIANGLES, 0, d.hinh[1]); gl.uniform1f(U('kieu'), 2); gl.uniform1f(U('duc'), .75); gl.bindVertexArray(d.net[0]); gl.drawArrays(gl.LINES, 0, d.net[1]); gl.depthMask(true); gl.disable(gl.BLEND); }
      if (con) ve(); else ve.cu = 0; });
  }
  const nhinToi = ([yaw, pitch, z, r, x = 0, y = 0]) => { S.dich = { yaw: S.yaw + ((yaw - S.yaw + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI, pitch, z, r, x, y }; ve(); };
  const chon = n => { S.buoc = n; S.t = n > 1 ? 0 : 1; S.tach = 0; keo.value = 0; ds.forEach((li, i) => li.firstChild.setAttribute('aria-pressed', i + 1 === n)); nhinToi(GOC[n]); };
  function dieuKhien() {
    ds.forEach((li, i) => { li.className = 'bam'; const b = document.createElement('button'); b.type = 'button'; b.append(...li.childNodes); b.setAttribute('aria-pressed', false); b.onclick = () => chon(i + 1); li.append(b); });
    keo.oninput = () => { const v = +keo.value; if (S.buoc) chon(0); keo.value = v; S.tach = v / 100; nhinToi([-.55 - .55 * S.tach, .24 + .06 * S.tach, -8 - 62 * S.tach, 80 + 30 * S.tach]); };
    hop.querySelectorAll('.vode button').forEach((b, i, tat) => b.onclick = () => { S.de = b.dataset.de; tat.forEach(q => q.setAttribute('aria-pressed', q === b)); chon(6); nhinToi([2.6, .25, -4, 98]); });
    const quay = (x, y) => { S.dich = null; S.yaw += x; S.pitch = Math.max(-1.2, Math.min(1.2, S.pitch + y)); ve(); };
    let cu = null; cv.onpointerdown = e => { if (!e.isPrimary) return; cu = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); }; cv.onpointermove = e => { if (!cu || !e.isPrimary) return; quay((e.clientX - cu[0]) * .008, e.pointerType === 'mouse' ? (e.clientY - cu[1]) * .006 : 0); cu = [e.clientX, e.clientY]; }; cv.onpointerup = cv.onpointercancel = () => cu = null;
    cv.onkeydown = e => { if (e.altKey || e.ctrlKey || e.metaKey) return; const k = { ArrowLeft: [-.15, 0], ArrowRight: [.15, 0], ArrowUp: [0, -.12], ArrowDown: [0, .12] }[e.key]; if (k) { quay(...k); e.preventDefault(); } };
    hop.querySelectorAll('[data-quay]').forEach(b => b.onclick = () => nhinToi([(S.dich?.yaw ?? S.yaw) + +b.dataset.quay, S.pitch, S.z, S.r, S.x, S.y]));
    cv.addEventListener('webglcontextlost', () => { hop.classList.remove('co3d', 'cohop'); ds.forEach(li => { li.firstChild.disabled = true; li.firstChild.setAttribute('aria-pressed', false); }); }); window.lumioVo = { S, chon, keo: v => { keo.value = v; keo.oninput(); }, xong: () => { S.t = 1; if (S.dich) Object.assign(S, S.dich); S.dich = null; ve(); } };
  }
  const xem = new IntersectionObserver(e => { if (!e.some(x => x.isIntersecting)) return; xem.disconnect(); mo().catch(l => { hop.dataset.loi = l.message; }); }, { rootMargin: '400px' }); xem.observe(hop);
})();
