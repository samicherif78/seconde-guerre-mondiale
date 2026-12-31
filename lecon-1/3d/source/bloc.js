/* Petit atelier de modelage : chaque objet est une seule géométrie colorée, en mètres, avant vers +z */
import * as T from 'three';
const memo = {}; export const rvb = h => memo[h] || (memo[h] = (c => [c.r, c.g, c.b])(new T.Color(h)));
export const PI = Math.PI, h1 = n => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
const E = new T.Euler(), Q = new T.Quaternion(), V = new T.Vector3(), S1 = new T.Vector3(1, 1, 1);
export class Bloc {
  constructor() { this.p = []; this.n = []; this.c = []; this.helices = []; this.base = new T.Matrix4(); this.sym = false; }
  geo(g, col, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sc) {
    if (g.index) g = g.toNonIndexed(); else g = g.clone();
    g.applyMatrix4(new T.Matrix4().compose(V.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), sc ? new T.Vector3(...sc) : S1)); g.applyMatrix4(this.base);
    const P = g.attributes.position.array, N = g.attributes.normal.array;
    for (let i = 0; i < P.length; i += 9) {
      const cx = (P[i] + P[i + 3] + P[i + 6]) / 3, cy = (P[i + 1] + P[i + 4] + P[i + 7]) / 3, cz = (P[i + 2] + P[i + 5] + P[i + 8]) / 3, k = rvb(typeof col === 'function' ? col(cx, cy, cz, (N[i] + N[i + 3] + N[i + 6]) / 3, (N[i + 1] + N[i + 4] + N[i + 7]) / 3, (N[i + 2] + N[i + 5] + N[i + 8]) / 3) : col);
      for (let j = 0; j < 9; j++) { this.p.push(P[i + j]); this.n.push(N[i + j]); } this.c.push(...k, ...k, ...k);
    } return this;
  }
  b(col, w, h, d, x = 0, y = 0, z = 0, rx, ry, rz) { return this.geo(new T.BoxGeometry(w, h, d), col, x, y, z, rx, ry, rz); }
  /* boîte symétrique : à droite et à gauche */
  b2(col, w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) { this.b(col, w, h, d, x, y, z, rx, ry, rz); return this.b(col, w, h, d, -x, y, z, rx, -ry, -rz); }
  cy(col, r1, r2, h, x = 0, y = 0, z = 0, rx, ry, rz, n = 14) { return this.geo(new T.CylinderGeometry(r1, r2, h, n), col, x, y, z, rx, ry, rz); }
  sp(col, r, x, y, z, sx = 1, sy = 1, sz = 1, a = 12, b = 9, demi) { return this.geo(new T.SphereGeometry(r, a, b, 0, 2 * PI, 0, demi ? PI / 2 : PI), col, x, y, z, 0, 0, 0, [sx, sy, sz]); }
  /* barre ronde d'un point à un autre */
  bar(col, r1, r2, a, b, n = 6) { const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A), g = new T.CylinderGeometry(r2, r1, d.length(), n); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize())); return this.geo(g, col, ...A.add(B).multiplyScalar(.5).toArray()); }
  /* peau tendue sur des anneaux [[x,y,z],…] */
  peau(R, col, bouts = true, ouvert = false) {
    const m = R[0].length, P = [], I = [], mo = R.flat().reduce((s, q) => s.map((v, k) => v + q[k]), [0, 0, 0]).map(v => v / (m * R.length)); R.forEach(r => r.forEach(q => P.push(...q)));
    for (let i = 0; i < R.length - 1; i++) for (let j = 0; j < m - (ouvert ? 1 : 0); j++) { const a = i * m + j, b = i * m + (j + 1) % m, c = a + m, d = b + m; I.push(a, b, d, a, d, c); }
    let v = 0; for (let i = 0; i < I.length; i += 3) { const q = k => [0, 1, 2].map(n => P[I[i + k] * 3 + n] - mo[n]), [a, b, c] = [q(0), q(1), q(2)]; v += a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]); }
    if (v < 0) for (let i = 0; i < I.length; i += 3) [I[i], I[i + 1]] = [I[i + 1], I[i]];
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); this.geo(g, col);
    if (bouts) for (const r of [R[0], R[R.length - 1]]) this.poly(r, col); return this;
  }
  poly(r, col) { const o = r.reduce((s, q) => [s[0] + q[0] / r.length, s[1] + q[1] / r.length, s[2] + q[2] / r.length], [0, 0, 0]), P = []; r.forEach((q, i) => P.push(...o, ...q, ...r[(i + 1) % r.length])); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); return this.geo(g, col); }
  /* fuselage : sections [z, y, rayon x, rayon y, carrure] */
  fus(S, col, n = 20, x0 = 0) { return this.peau(S.map(([z, y, rx, ry, e = 2]) => Array.from({ length: n }, (_, k) => { const a = (k + .5) / n * 2 * PI, c = Math.cos(a), s = Math.sin(a), f = v => Math.sign(v) * Math.abs(v) ** (2 / e); return [x0 + rx * f(c), y + ry * f(s), z]; })), col); }
  /* voilure : sections [x, y, bord d'attaque z, corde, épaisseur], symétrique */
  aile(S, col, seul) {
    const f = [[0, 0], [.05, .5], [.2, .95], [.4, 1], [.7, .55], [1, .04]], an = ([x, y, z, c, e], s) => [...f.map(([u, v]) => [x * s, y + v * e * .62, z - u * c]), ...f.slice(1, 5).reverse().map(([u, v]) => [x * s, y - v * e * .38, z - u * c])];
    const D = []; for (let i = 0; i < S.length - 1; i++) { const n = Math.max(1, Math.round(Math.abs(S[i + 1][0] - S[i][0]) / 1.1)); for (let k = 0; k < n; k++) D.push(S[i].map((v, j) => v + (S[i + 1][j] - v) * k / n)); } D.push(S[S.length - 1]);
    this.peau(D.map(q => an(q, 1)), col); if (!seul) this.peau(D.map(q => an(q, -1)), col); return this;
  }
  derive(S, col) { const f = [[0, 0], [.2, 1], [.5, .9], [1, .05]]; return this.peau(S.map(([y, z, c, e]) => [...f.map(([u, v]) => [v * e / 2, y, z - u * c]), ...f.slice(1, 3).reverse().map(([u, v]) => [-v * e / 2, y, z - u * c])]), col); }
  plat(pts, col, x, y, z, rx, ry, rz) { const g = new T.ShapeGeometry(new T.Shape(pts.map(p => new T.Vector2(...p)))); return this.geo(g, col, x, y, z, rx, ry, rz); }
  rond(col, r, x, y, z, rx, ry, rz, n = 24) { return this.geo(new T.CircleGeometry(r, n), col, x, y, z, rx, ry, rz); }
  /* insignes posés à plat (sur l'aile) ou de côté (sur le fuselage) */
  insigne(t, r, x, y, z, cote) {
    const R = cote ? [0, cote * PI / 2, 0] : [-PI / 2, 0, 0], pose = e => cote ? [x + cote * e, y, z] : [x, y + e, z], cr = (l, e) => [[-e, -l], [e, -l], [e, -e], [l, -e], [l, e], [e, e], [e, l], [-e, l], [-e, e], [-l, e], [-l, -e], [-e, -e]];
    if (t === 'de') { this.plat(cr(r, r * .42), '#ffffff', ...pose(.02), ...R); this.plat(cr(r, r * .22), '#0d0f12', ...pose(.045), ...R); }
    if (t === 'jp') { this.rond('#ffffff', r * 1.1, ...pose(.02), ...R); this.rond('#d8101f', r, ...pose(.045), ...R); }
    if (t === 'gb' || t === 'fr') { const k = t === 'gb' ? ['#1f3f9a', '#ffffff', '#c8202c'] : ['#c8202c', '#ffffff', '#2450b8']; k.forEach((c, i) => this.rond(c, r * (1 - i * .33), ...pose(.02 + i * .02), ...R)); }
    if (t === 'us' || t === 'us41') { this.rond('#17336f', r, ...pose(.02), ...R); this.plat(Array.from({ length: 10 }, (_, i) => { const a = i * PI / 5 + PI / 2, q = i % 2 ? r * .39 : r * .97; return [Math.cos(a) * q, Math.sin(a) * q]; }), '#ffffff', ...pose(.045), ...R); if (t === 'us41') this.rond('#cf2030', r * .3, ...pose(.07), ...R); } return this;
  }
  helice(x, y, z, r) { this.helices.push([x, y, z, r]); return this; }
  fin() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); g.computeBoundingSphere(); g.helices = this.helices; return g; }
}
