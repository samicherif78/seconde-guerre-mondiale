// Leçon 1 : reconstitutions animées (Blitzkrieg, Pearl Harbor, débarquement de Normandie), version simple
// Sert seulement quand la 3D (tactique3d.js) n'est pas disponible.
// Le temps T avance de 1 par étape : chaque image se déduit de T, donc tout peut être mis en pause ou rejoué.
if (!window.TAC3D) {
const AXE = '#4fe0b0', ALL = '#8fbcff', NUIT = '#0b1633', OR = '#ffc24d', calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
const fonds = {}, fond = n => fonds[n] ??= new Path2D(TAC[n]);
const borne = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), doux = x => (x = borne(x), x * x * (3 - 2 * x)), hasard = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5; return x - Math.floor(x); };
let c, T, U, px, petit, K = 1; // contexte, temps, millième de largeur de carte, pixel, petit écran

// Position et direction le long d'un trajet [[t, x, y], …]
const lieu = (k, t = T) => {
  if (t <= k[0][0]) return [k[0][1], k[0][2], k[1] ? Math.atan2(k[1][2] - k[0][2], k[1][1] - k[0][1]) : 0, 0];
  let i = 1; while (i < k.length && t > k[i][0]) i++;
  const fin = i >= k.length; if (fin) i = k.length - 1; const a = k[i - 1] || k[0], b = k[i], f = fin ? 1 : (t - a[0]) / (b[0] - a[0]);
  return [a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f, Math.atan2(b[2] - a[2], b[1] - a[1]), !fin];
};
const ici = (x, y, a, z, f) => { c.save(); c.translate(x, y); c.rotate(a); c.scale(z * U, z * U); f(); c.restore(); };
const poly = (...p) => { c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); };
const plein = (f, s = NUIT, l = .12) => { c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = l; c.lineJoin = 'round'; c.stroke(); } };

// Pictogrammes vus du ciel, tournés vers la droite, d'une longueur proche de 2
const P = {
  avion(f) { c.save(); c.translate(.35, .55); c.globalAlpha *= .3; P._av(); c.fillStyle = '#000'; c.fill(); c.restore(); P._av(); plein(f); c.beginPath(); c.arc(.35, 0, .11, 0, 7); c.fillStyle = NUIT; c.fill(); },
  _av() { poly(1.05, 0, .8, .14, .4, .16, .3, 1.15, -.02, 1.15, -.12, .15, -.65, .1, -.72, .45, -.92, .45, -.9, 0, -.92, -.45, -.72, -.45, -.65, -.1, -.12, -.15, -.02, -1.15, .3, -1.15, .4, -.16, .8, -.14); },
  char(f) { c.beginPath(); c.roundRect(-.9, -.62, 1.8, 1.24, .16); plein('#25324f'); c.beginPath(); c.roundRect(-.8, -.4, 1.65, .8, .12); plein(f); c.beginPath(); c.rect(.2, -.07, 1.15, .14); plein(f, NUIT, .08); c.beginPath(); c.arc(-.05, 0, .32, 0, 7); plein(f); },
  camion(f) { c.beginPath(); c.roundRect(-.9, -.36, 1.2, .72, .08); plein(f); c.beginPath(); c.roundRect(.36, -.32, .5, .64, .12); plein('#fff'); },
  fantassins(f) { [[.5, -.45], [.5, .45], [0, 0], [-.45, -.5], [-.45, .5], [.9, 0]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, .2, 0, 7); plein(f, NUIT, .08); }); },
  canon(f) { c.beginPath(); c.rect(0, -.1, 1.25, .2); plein(f, NUIT, .1); c.beginPath(); c.arc(-.1, 0, .5, 0, 7); plein(f); c.beginPath(); c.arc(-.1, 0, .16, 0, 7); c.fillStyle = NUIT; c.fill(); },
  bunker(f) { poly(-.75, -.75, .4, -.75, .8, 0, .4, .75, -.75, .75); plein('#c9cfdd'); c.beginPath(); c.rect(-.4, -.4, .7, .8); plein(f); },
  navire(f) { poly(1.5, 0, .8, .34, -1.2, .34, -1.4, 0, -1.2, -.34, .8, -.34); plein(f); [.55, -.7].forEach(x => { c.beginPath(); c.arc(x, 0, .17, 0, 7); c.fillStyle = NUIT; c.fill(); }); c.beginPath(); c.rect(-.35, -.16, .55, .32); c.fill(); },
  porteavions(f) { poly(1.5, -.2, 1.5, .3, -1.4, .38, -1.4, -.38, 1.1, -.38); plein(f); c.setLineDash([.25, .18]); c.beginPath(); c.moveTo(-1.2, 0); c.lineTo(1.3, 0); c.strokeStyle = NUIT; c.lineWidth = .09; c.stroke(); c.setLineDash([]); c.beginPath(); c.rect(.1, .16, .5, .2); c.fillStyle = NUIT; c.fill(); },
  peniche(f) { c.beginPath(); c.roundRect(-.8, -.38, 1.6, .76, .1); plein(f); [-.35, 0, .35].forEach(x => { c.beginPath(); c.arc(x, 0, .13, 0, 7); c.fillStyle = NUIT; c.fill(); }); },
  para(f) { c.beginPath(); c.arc(0, 0, .75, 0, 7); plein(f); for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(Math.cos(i * .785) * .75, Math.sin(i * .785) * .75); c.lineTo(-Math.cos(i * .785) * .75, -Math.sin(i * .785) * .75); c.strokeStyle = NUIT; c.lineWidth = .07; c.stroke(); } },
  pc(f) { c.beginPath(); c.rect(-.75, -.5, 1.5, 1); plein(f); c.fillStyle = NUIT; c.font = '700 .72px Figtree,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('PC', 0, .05); }
};
// Unité qui suit un trajet ; o : z taille, de/a présence, cap direction fixe, alpha
const unite = (type, camp, k, o = {}) => {
  if (T < (o.de ?? -1) || T > (o.a ?? 99)) return; const [x, y, a] = lieu(k);
  c.save(); c.globalAlpha = (o.alpha ?? 1) * borne((T - (o.de ?? -9)) * 12) * borne(((o.a ?? 99) - T) * 12);
  if (o.sillage && lieu(k)[3]) { c.strokeStyle = '#ffffff55'; c.lineWidth = 3 * U; c.beginPath(); c.moveTo(x - Math.cos(a) * 60 * U, y - Math.sin(a) * 60 * U); c.lineTo(x, y); c.stroke(); }
  ici(x, y, o.cap ?? a, (o.z ?? 20) * K, () => P[type](camp)); c.restore();
};
const boum = (x, y, t0, z = 34, d = .11) => {
  const a = (T - t0) / d; if (a < 0 || a > 1) return; const r = z * U; c.save();
  c.globalAlpha = 1 - a; const g = c.createRadialGradient(x, y, 0, x, y, r * (.4 + a)); g.addColorStop(0, '#fff'); g.addColorStop(.3, '#ffd36b'); g.addColorStop(.65, '#ff7a3a'); g.addColorStop(1, '#ff5a2a00');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r * (.4 + a), 0, 7); c.fill(); c.strokeStyle = '#ffe9b8'; c.lineWidth = 3 * U * (1 - a); c.beginPath(); c.arc(x, y, r * (.5 + 1.1 * a), 0, 7); c.stroke(); c.restore();
};
const fumee = (x, y, t0, z = 22, a = 99) => {
  if (T < t0 || T > a) return; c.save(); const v = borne((T - t0) * 5);
  for (let i = 0; i < 6; i++) { const f = (T * 5 + i / 6) % 1; c.globalAlpha = v * (1 - f) * .55; c.fillStyle = i % 3 ? '#1a1d29' : '#59607a'; c.beginPath(); c.arc(x + (f * 2.1 + hasard(i) * .3) * z * U, y - f * 1.7 * z * U, (.35 + f * .8) * z * U, 0, 7); c.fill(); }
  c.globalAlpha = v; c.fillStyle = '#ff8a3a'; c.beginPath(); c.arc(x, y, (.32 + .08 * Math.sin(T * 90)) * z * U, 0, 7); c.fill(); c.restore();
};
const tir = (x0, y0, x1, y1, t0, coul = '#ffe08a', d = .07) => { const a = (T - t0) / d; if (a < 0 || a > 1) return; const f = borne(a - .25), X = v => x0 + (x1 - x0) * v, Y = v => y0 + (y1 - y0) * v; c.strokeStyle = coul; c.lineWidth = 3.4 * U; c.lineCap = 'round'; c.beginPath(); c.moveTo(X(f), Y(f)); c.lineTo(X(a), Y(a)); c.stroke(); };
const ondes = (x, y) => { for (let i = 0; i < 3; i++) { const f = (T * 5 + i / 3) % 1; c.globalAlpha = 1 - f; c.strokeStyle = OR; c.lineWidth = 2.6 * U; c.beginPath(); c.arc(x, y, (12 + f * 50) * U, 0, 7); c.stroke(); } c.globalAlpha = 1; };
const mot = (x, y, s, o = {}) => {
  if (T < (o.de ?? -1) || T > (o.a ?? 99) || (o.sec && petit)) return; c.save(); c.globalAlpha = borne((T - (o.de ?? -9)) * 10);
  const h = Math.max((o.z ?? 24) * U, 12.5 * px); c.font = `600 ${h}px Figtree,"Segoe UI",sans-serif`; c.textAlign = o.al || 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  s.split('|').forEach((l, i) => { const Y = y + i * h * 1.12; c.lineWidth = h * .3; c.strokeStyle = '#0b1633d9'; c.strokeText(l, x, Y); c.fillStyle = o.c || '#fff'; c.fillText(l, x, Y); }); c.restore();
};
// Étiquette sur fond plein, pour nommer une arme
const etiq = (x, y, s, coul = OR, o = {}) => { if (T < (o.de ?? -1) || T > (o.a ?? 99)) return; c.save(); c.globalAlpha = borne((T - (o.de ?? -9)) * 10); const h = Math.max(25 * U, 12.5 * px); c.font = `600 ${h}px Figtree,"Segoe UI",sans-serif`; const w = c.measureText(s).width + h; c.fillStyle = coul; c.beginPath(); c.roundRect(x - w / 2, y - h * .8, w, h * 1.6, h * .8); c.fill(); c.fillStyle = NUIT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y + h * .04); c.restore(); };
const chemin = k => { c.beginPath(); k.forEach(p => c.lineTo(p[0], p[1])); };
const fleche = (pts, coul, t0, t1, l = 9) => { const v = doux((T - t0) / (t1 - t0)); if (v <= 0) return; const k = pts.map((p, i) => [i / (pts.length - 1), ...p]), n = 40, q = []; for (let i = 0; i <= n * v; i++) q.push(lieu(k, i / n)); if (q.length < 2) return; for (const [w, s] of [[l + 6, NUIT], [l, coul]]) { chemin(q); c.lineJoin = c.lineCap = 'round'; c.lineWidth = w * U; c.strokeStyle = s; c.stroke(); } const e = q.at(-1); ici(e[0], e[1], e[2], l * 2.1, () => { poly(1.1, 0, -.6, .95, -.6, -.95); plein(coul, NUIT, .16); }); };
const mer = (a = '#1a3a78', b = '#0f2350') => { const [x, y, w, h] = vue; const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(x - w * 2, y - h * 2, w * 5, h * 5); };
const terre = (n, f, s = '#dfe8ff') => { c.fillStyle = f; c.fill(fond(n), 'evenodd'); c.strokeStyle = s; c.lineWidth = 2 * U; c.lineJoin = 'round'; c.stroke(fond(n)); };
let vue;

/* ---------- 1. La Blitzkrieg (schéma de principe) ---------- */
const percee = [[2.15, 900, 500], [2.6, 700, 500], [3, 560, 500], [3.7, 330, 500], [4, 270, 480], [4.35, 235, 300], [4.7, 330, 130], [4.95, 600, 95]];
const blitz = () => {
  const [vx, vy, vw, vh] = vue; c.fillStyle = '#2c4f8f'; c.fillRect(vx - vw, vy - vh, vw * 3, vh * 3);
  // champs et bois, pour donner l'échelle
  for (let i = 0; i < 46; i++) { const x = -250 + hasard(i) * 2000, y = -250 + hasard(i + 60) * 1500; c.save(); c.translate(x, y); c.rotate(hasard(i + 9) * .5 - .25); c.fillStyle = i % 3 ? '#ffffff0d' : '#0b16331f'; c.beginPath(); c.roundRect(-70, -45, 140 + hasard(i + 3) * 90, 90, 10); c.fill(); c.restore(); }
  // zone allemande : à l'est du front, puis le couloir ouvert par les chars
  const tr = []; if (T > 2.15) for (let t = 2.15; t <= Math.min(T, 4.95); t += .02) tr.push(lieu(percee, t));
  const est = d => { c.beginPath(); c.rect(820 - d, -900, 3000, 2900); }, larg = 90 + 90 * doux((T - 2.2) / 1.4);
  c.lineJoin = c.lineCap = 'round'; est(5); c.fillStyle = '#fff'; c.fill(); if (tr.length > 1) { chemin([[900, 500], ...tr]); c.lineWidth = larg + 10; c.strokeStyle = '#fff'; c.stroke(); }
  est(0); c.fillStyle = '#1d6f5c'; c.fill(); if (tr.length > 1) { chemin([[900, 500], ...tr]); c.lineWidth = larg; c.strokeStyle = '#1d6f5c'; c.stroke(); }
  // routes et pont de l'arrière français
  c.strokeStyle = '#ffffff40'; c.lineWidth = 7; chemin([[60, 500], [820, 500]]); c.stroke(); chemin([[210, -200], [210, 1200]]); c.stroke();
  // Français étirés le long du front
  const pris = T > 4.7;
  [60, 190, 320, 640, 770, 900].forEach((y, i) => { unite('bunker', ALL, [[0, 775, y]], { z: 21, cap: 0 }); unite('fantassins', ALL, [[0, 715, y - 30]], { z: 19, cap: 0 }); if (i % 2) unite('char', ALL, [[0, 655, y + 25]], { z: 20, cap: 0 }); });
  unite('bunker', ALL, [[0, 775, 455]], { z: 21, cap: 0, a: 2.3 }); unite('bunker', ALL, [[0, 775, 545]], { z: 21, cap: 0, a: 2.35 }); unite('fantassins', ALL, [[2.2, 710, 500], [2.5, 600, 640]], { z: 19, cap: 0 });
  unite('canon', ALL, [[0, 560, 400]], { z: 22, cap: 0, a: 1.62 }); unite('canon', ALL, [[0, 560, 600]], { z: 22, cap: 0, a: 1.72 });
  unite('pc', ALL, [[0, 330, 380]], { z: 26, cap: 0, a: 1.82 }); fumee(330, 380, 1.8, 24, 3.2); fumee(560, 400, 1.6, 20, 3); fumee(560, 600, 1.7, 20, 3); fumee(210, 640, 1.9, 24, 4);
  mot(330, 330, 'Poste de commandement', { a: 1.8, z: 20, sec: 1 }); mot(560, 665, 'Artillerie', { a: 1.6, z: 20, sec: 1 });
  // Allemands
  const gauche = Math.PI;
  [[1010, 455], [1010, 545], [1090, 420], [1090, 500], [1090, 580], [1170, 455], [1170, 545]].forEach(([x, y], i) => {
    const d = i * .06, dy = (y - 500) * .5, dep = [1250 + (i % 3) * 70, 40 + i * 150];
    const k = [[.15, ...dep], [.85, x, y], [2.05, x, y]]; percee.forEach(([t, a, b]) => { const q = lieu(percee, t - d); k.push([t + .001 * i + .02, q[0] + (t > 4 ? dy * .5 : 0), q[1] + (t > 4 ? 0 : dy * 1.05)]); });
    unite('char', AXE, k, { z: 23, cap: T < .85 ? undefined : T < 2.1 ? gauche : undefined });
  });
  [60, 220, 780, 940].forEach(y => unite('fantassins', AXE, [[0, 890, y]], { z: 19, cap: gauche }));
  [380, 620].forEach(y => { unite('canon', AXE, [[0, 1240, y]], { z: 24, cap: gauche }); [2.02, 2.12, 2.22, 2.32].forEach((t, j) => { tir(1200, y, 790, y + 20 * j - 30, t); boum(790, y + 20 * j - 30, t + .07, 26); }); });
  // l'infanterie motorisée passe par la brèche et garde les flancs
  for (let i = 0; i < 10; i++) { const h = i % 2 ? 1 : -1, x = 700 - 42 * i, t = 3.05 + i * .06; unite('camion', AXE, [[1, 1370 + i * 62, 500], [t, 1000 + i * 12, 500], [t + .42, x + 40, 500], [t + .5, x, 500 + h * 52]], { z: 19, cap: T < t ? gauche : undefined }); if (T > t + .5) unite('fantassins', AXE, [[t + .5, x, 500 + h * 52], [t + .62, x - 4, 500 + h * 82]], { z: 15, cap: h * 1.57, de: t + .5 }); }
  // aviation d'assaut
  const pique = (t, x, y, i) => { unite('avion', AXE, [[t - .32, 1650, y - 130 + i * 20], [t, x + 20, y], [t + .3, x - 260, y - 420]], { z: 33, de: t - .32, a: t + .28 }); boum(x, y, t, 46); };
  [[1.35, 770, 455], [1.42, 775, 545], [1.6, 560, 400], [1.7, 560, 600], [1.8, 330, 380], [1.88, 210, 640], [2.22, 740, 470], [2.42, 640, 540], [2.62, 560, 450], [2.8, 470, 520], [3.35, 330, 440], [3.6, 210, 520]].forEach(([t, x, y], i) => pique(t, x, y, i % 4));
  [2.3, 2.38, 2.5, 2.58, 2.72].forEach((t, i) => { const q = lieu(percee, t); tir(q[0], q[1], q[0] - 120, q[1] + (i % 2 ? 50 : -50), t); boum(q[0] - 120, q[1] + (i % 2 ? 50 : -50), t + .06, 24); });
  if (T > 2.3 && T < 3.9) { const q = lieu(percee); ondes(q[0] + 60, q[1]); }
  mot(1120, 30, 'ALLEMANDS', { c: AXE, z: 30 }); mot(460, 30, 'FRANÇAIS ET ALLIÉS', { c: ALL, z: 30, a: 4 });
};
const legendesArmes = d => { const q = lieu(percee); etiq(q[0] - 40, q[1] - 105, 'Chars', OR, { de: d }); etiq(1010, 610, 'Infanterie motorisée', OR, { de: d }); etiq(1240, 320, 'Artillerie', OR, { de: d }); etiq(560, 260, 'Aviation', OR, { de: d }); etiq(q[0] + 80, q[1] + 105, 'Radio', OR, { de: d }); };
const B = { id: 'blitz', nom: 'La Blitzkrieg : comment ça marche', alt: 'Schéma animé vu du ciel : les Allemands à droite, les Français et leurs alliés à gauche.', dur: 8500, K: [1.25, 1.25, 1.1, 1.2, 1.25, 1.2],
  pas: [
    ['Le face-à-face', 'Tout sur un point', "Les Alliés s'étirent le long du front. Les Allemands regroupent leurs chars.", 'Ils cherchent un point faible.', 'Comment chaque camp place-t-il ses chars ?'],
    ["L'aviation", "L'aviation frappe", "Les avions bombardent les défenses, l'artillerie et le poste de commandement.", 'Le Stuka attaque en piqué.', 'Que visent les avions ? Pourquoi ?'],
    ['La percée', 'Les chars percent', "Chars, avions et artillerie attaquent en même temps, au même endroit.", 'La radio coordonne les armes.', 'Quelles armes agissent en même temps ?'],
    ["L'exploitation", "L'infanterie motorisée suit", 'Elle passe par la brèche et tient les côtés.', "Les chars foncent vers l'arrière sans attendre.", 'À quoi servent les camions ?'],
    ["L'encerclement", 'La nasse se referme', 'Les chars passent derrière les Alliés, qui sont coupés de leurs renforts.', 'En mai 1940, les Alliés sont ainsi encerclés dans le Nord, à Dunkerque.', 'Que deviennent les troupes du nord ?'],
    ['Ensemble', 'La guerre éclair', 'Avions, chars, artillerie et infanterie motorisée agissent ensemble, vite et sur un seul point.', 'La France demande un armistice, signé le 22 juin 1940, six semaines après le 10 mai.', 'Nommer les armes, puis expliquer leur rôle.']],
  cams: [[-20, 0, 1500, 960], [80, 0, 1400, 900], [330, 160, 1030, 660], [150, 110, 1200, 770], [60, -20, 1300, 830], [150, 110, 1200, 770]],
  dess(i) {
    if (i < 5) { blitz(); if (i === 0) { etiq(1090, 670, 'Chars regroupés', OR, { de: .85 }); etiq(560, 930, 'Troupes dispersées', OR, { de: .5 }); } if (i === 1) etiq(1000, 250, 'Avions', OR, { de: 1.2, a: 1.9 }); if (i === 2) legendesArmes(2.3); if (i === 3) { etiq(620, 620, 'Infanterie motorisée', OR, { de: 3.5 }); } if (i === 4) { c.save(); c.globalAlpha = borne((T - 4.75) * 8); c.setLineDash([16, 12]); c.lineWidth = 6; c.strokeStyle = '#fff'; c.beginPath(); c.ellipse(610, 270, 190, 105, 0, 0, 7); c.stroke(); c.restore(); etiq(560, 385, 'Alliés encerclés', '#fff', { de: 4.78 }); } }
    else { const t = T; T = 2.1 + (t - 5) * 1.75; blitz(); legendesArmes(2.3); T = t; }
  } };

/* ---------- 2. Pearl Harbor ---------- */
const rangee = [['Nevada', 232, -238], ['Arizona', 186, -200], ['Tennessee', 145, -167], ['Maryland', 100, -131], ['California', 5, -55], ['West Virginia', 156, -153], ['Oklahoma', 111, -117]], capR = Math.atan2(-54, 67);
const navireR = (n, x, y, o = {}) => { const coule = { Arizona: 3.62, 'West Virginia': 3.5, Oklahoma: 3.42, California: 3.75 }[n]; ici(x, y, o.cap ?? capR, 23, () => P.navire(coule && T > coule + .08 ? '#6b7690' : ALL)); };
const nevada = [[4.15, 232, -238], [4.3, 215, -170], [4.5, 90, -45], [4.68, -40, 45], [4.8, -100, 78]];
const port = i => {
  mer('#1d4287', '#16336c'); terre('port', '#3f6396', '#e9f0ff'); mot(60, -240, 'Île Ford', { z: 25 });
  rangee.forEach(([n, x, y]) => n === 'Nevada' ? 0 : navireR(n, x, y)); const nv = lieu(nevada); navireR('Nevada', nv[0], nv[1], { cap: T > 4.15 ? nv[2] : capR + Math.PI });
  navireR('Pennsylvania', 20, 62, { cap: 1.05 });
  if (i === 3 || i === 5) { mot(130, -92, 'Oklahoma', { z: 22, sec: 1, al: 'left' }); mot(176, -130, 'West Virginia', { z: 22, sec: 1, al: 'left' }); mot(208, -178, 'Arizona', { z: 24, al: 'left' }); mot(24, -34, 'California', { z: 22, sec: 1, al: 'left' }); mot(60, 84, 'Pennsylvania', { z: 22, sec: 1, al: 'left' }); }
  if (i === 3) {
    etiq(450, -80, 'Avions torpilleurs', OR, { de: 3.12, a: 3.6 }); etiq(330, -300, 'Rangée des cuirassés', '#fff', { de: 3.05 });
    [[3.24, 'Oklahoma'], [3.32, 'West Virginia'], [3.36, 'Oklahoma'], [3.44, 'West Virginia'], [3.62, 'California']].forEach(([t, n], j) => { const [, x, y] = rangee.find(r => r[0] === n), ax = x + 230, ay = y + 165; unite('avion', AXE, [[t - .2, ax + 230, ay + 150], [t, x + 110, y + 85], [t + .28, x - 420, y - 330]], { z: 25, de: t - .2, a: t + .26 }); const f = (T - t) / .12; if (f > 0 && f < 1) { const X = x + 110 - 100 * f, Y = y + 85 - 78 * f; c.strokeStyle = '#ffffffcc'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x + 110, y + 85); c.lineTo(X, Y); c.stroke(); c.fillStyle = OR; c.beginPath(); c.arc(X, Y, 4, 0, 7); c.fill(); } boum(x + 6, y + 6, t + .12, 42); });
    [0, 1, 2, 3, 4].forEach(j => unite('avion', AXE, [[3.34, -210 - j % 2 * 34, 130 + j * 26 - 40], [3.58, 186 - j % 2 * 34, -200 + j * 26 - 40], [3.86, 640, -590]], { z: 21, de: 3.34, a: 3.82 })); boum(186, -200, 3.6, 120, .22); boum(145, -167, 3.64, 40);
  }
  fumee(111, -117, 3.4, 17); fumee(156, -153, 3.5, 20); fumee(186, -200, 3.64, 40); fumee(5, -55, 3.78, 18);
  if (i === 4) { [[4.35, 190, -110], [4.5, 90, -45], [4.6, 25, 0], [4.7, -50, 52], [4.42, 20, 62]].forEach(([t, x, y], j) => { unite('avion', AXE, [[t - .22, x + 420, y - 260 + j * 20], [t, x + 14, y], [t + .25, x - 420, y + 120]], { z: 25, de: t - .22, a: t + .24 }); boum(x, y, t, 44); }); fumee(nv[0], nv[1], 4.5, 20); etiq(nv[0] - 10, nv[1] + 48, 'Nevada', '#fff', { de: 4.15 }); [[4.55, 330, 190], [4.62, 380, 215], [4.68, 300, 230]].forEach(([t, x, y]) => { boum(x, y, t, 44); fumee(x, y, t, 20); }); mot(345, 262, "Base aérienne|d'Hickam", { z: 21, sec: 1 }); }
  if (i === 5) { fumee(-100, 78, 5, 18); mot(-135, 118, 'Nevada (échoué)', { z: 19, sec: 1 }); [['Arizona', 186, -200], ['', 156, -153], ['', 111, -117], ['', 5, -55]].forEach(([, x, y], j) => { c.save(); c.globalAlpha = borne((T - 5.15 - j * .08) * 9); c.strokeStyle = '#ff6b57'; c.lineWidth = 5; c.beginPath(); c.moveTo(x - 9, y - 9); c.lineTo(x + 9, y + 9); c.moveTo(x + 9, y - 9); c.lineTo(x - 9, y + 9); c.stroke(); c.restore(); }); etiq(330, -300, '4 cuirassés coulés', '#fff', { de: 5.45 }); }
};
const bases = [['Wheeler', -69, -6, 0], ['Kaneohe', 432, 60, 0], ['Ewa', -84, 320, 0], ['Hickam', 93, 290, 0]];
const oahu = i => {
  mer(); terre('oahu', '#3f6fb8'); mot(20, i === 1 ? -120 : -170, 'OAHU', { z: 32, c: '#dbe8ff' });
  [[-190, -860], [-90, -875], [10, -860], [-190, -735], [-90, -750], [10, -735]].forEach(([x, y]) => unite('porteavions', AXE, [[1, x, y], [3, x, y + 26]], { z: 26, cap: 1.57 })); mot(90, -800, 'Six porte-avions|japonais', { c: AXE, z: 26, al: 'left' });
  ici(74, 246, 0, 16, () => { c.beginPath(); c.arc(0, 0, .8, 0, 7); plein(OR); }); mot(74, 206, 'Pearl Harbor', { z: 25, c: OR });
  for (let j = 0; j < 12; j++) { const x = -215 + j % 4 * 88 + (j > 3 && j < 8 ? 40 : 0), y = -Math.floor(j / 4) * 78, b = bases[j % 4], dx = (j % 3 - 1) * 16; unite('avion', AXE, [[1.08 + j * .012, x, -660], [1.4 + j * .012, x, -500 + y * .9], [2.05, x + 30, -190 + y], [2.4 + (j % 5) * .05, b[1] + dx, b[2] - 24], [2.72 + (j % 5) * .05, b[1] + (j % 2 ? 260 : -260), b[2] + 330]], { z: 27, de: 1.08 + j * .012, a: 2.95 }); }
  if (i === 1) { etiq(-14, -330, 'Radar', '#fff'); ici(-14, -415, 0, 9, () => { c.beginPath(); c.arc(0, 0, 1, 0, 7); plein('#fff'); }); if (T > 1.4) ondes(-14, -415); }
  if (i === 2) bases.forEach(([n, x, y], j) => { mot(x, y + 34, n, { z: 21 }); [0, .07, .16, .24].forEach((d, k) => boum(x + (hasard(j * 4 + k) - .5) * 44, y + (hasard(j * 7 + k) - .5) * 26, 2.42 + d + j * .03, 40)); fumee(x, y, 2.5 + j * .03, 20); });
  if (i === 1) etiq(330, -480, 'Première vague', OR, { de: 1.4 }); if (i === 2) etiq(-420, 120, 'Aérodromes visés', OR, { de: 2.4 });
};
const pacifique = () => {
  mer(); terre('pacifique', '#4a5b80', '#8ea3cc'); const k = [[0, -181, -99], [.3, -90, -92], [.65, 70, -70], [.95, 250, 85]];
  c.setLineDash([9, 8]); c.lineWidth = 2.4; c.strokeStyle = '#ffffff70'; chemin(k.map(p => [p[1], p[2]])); c.stroke(); c.setLineDash([]);
  const q = lieu(k); c.beginPath(); k.filter(p => p[0] < T).forEach(p => c.lineTo(p[1], p[2])); c.lineTo(q[0], q[1]); c.lineWidth = 5; c.strokeStyle = AXE; c.stroke();
  [[0, 0], [-16, -9], [-16, 9]].forEach(([a, b]) => { const s = Math.sin(q[2]), o = Math.cos(q[2]); ici(q[0] + a * o - b * s, q[1] + a * s + b * o, q[2], 17, () => P.porteavions(AXE)); });
  ici(262, 137, 0, 9, () => { c.beginPath(); c.arc(0, 0, 1, 0, 7); plein(OR); }); mot(262, 166, 'Pearl Harbor|(Hawaï)', { z: 25, c: OR }); mot(-262, -5, 'JAPON', { z: 27, c: AXE }); mot(-20, 60, 'OCÉAN PACIFIQUE', { z: 24, c: '#a9bfe8' }); mot(-160, -130, 'Départ', { z: 22 });
};
const H = { id: 'pearl', nom: "L'attaque de Pearl Harbor", alt: "Cartes animées de l'attaque japonaise du 7 décembre 1941 : traversée du Pacifique, île d'Oahu, puis rade de Pearl Harbor.", dur: 9000,
  pas: [
    ['26 nov. 1941', 'Une flotte en secret', "Six porte-avions japonais traversent le Pacifique sans être repérés.", 'La flotte passe par le nord, loin des routes maritimes.', "D'où vient la flotte ? Où va-t-elle ?"],
    ['7 déc., à l’aube', 'Les avions décollent', 'La première vague part vers Oahu.', "Un radar américain la détecte, mais l'alerte n'est pas donnée.", "Quelle arme permet d'attaquer de si loin ?"],
    ['7 h 48', 'Les aérodromes', 'Les Japonais détruisent les avions américains au sol.', "Ils prennent ainsi la maîtrise du ciel.", 'Pourquoi viser d’abord les aérodromes ?'],
    ['Vers 8 h', 'Les cuirassés', 'Torpilles et bombes frappent les cuirassés à quai. L’Arizona explose.', "Près de la moitié des morts sont à bord de l'Arizona.", 'Quelles armes frappent les navires ?'],
    ['Vers 9 h', 'La seconde vague', '171 avions attaquent à leur tour. Le Nevada tente de sortir, puis s’échoue.', 'La base aérienne d’Hickam est aussi touchée.', 'Que tente de faire le Nevada ?'],
    ['Le bilan', 'Un choc, pas une victoire décisive', '2 403 Américains sont tués, 4 cuirassés coulés. Le 8 décembre, les États-Unis entrent en guerre.', 'Les 8 cuirassés sont touchés, mais les porte-avions américains, absents, sont intacts.', "Quelles sont les conséquences de l'attaque ?"]],
  cams: [[-420, -235, 830, 535], [-690, -930, 1330, 870], [-660, -420, 1300, 850], [-160, -420, 760, 490], [-280, -340, 860, 560], [-280, -400, 860, 560]], fonds: [0, 1, 1, 2, 2, 2],
  dess(i) { i === 0 ? pacifique() : i < 3 ? oahu(i) : port(i); } };

/* ---------- 3. Le débarquement de Normandie ---------- */
const plages = [['UTAH', -332, 162, -300, 100, 'Américains'], ['OMAHA', -157, 207, -148, 125, 'Américains'], ['GOLD', 26, 229, 26, 150, 'Britanniques'], ['JUNO', 105, 240, 108, 160, 'Canadiens'], ['SWORD', 178, 270, 196, 190, 'Britanniques']];
const cote = [[-352, 118], [-318, 188]], ouest = [[-352, 118], [-322, 180]], omaha = [[-190, 197], [-125, 218]], est = [[-10, 229], [40, 231], [105, 240], [150, 255], [195, 274]];
const tetes = (l, tout) => { c.save(); c.clip(fond('manche'), 'evenodd'); c.lineJoin = c.lineCap = 'round'; const S = tout ? [[...ouest, [-285, 212], [-240, 190], ...omaha, [-60, 226], ...est]] : [ouest, omaha, est.slice(0, 3), est.slice(3)]; for (const [w, f] of [[8, '#fff'], [0, '#3f7ee0']]) S.forEach(s => { chemin(s); c.lineWidth = l * 2 + w; c.strokeStyle = f; c.stroke(); }); c.restore(); };
const manche = i => {
  mer('#1a3a78', '#122a5c'); terre('manche', '#1d6f5c'); c.save(); poly(-3000, -3000, 1250, -3000, 1200, -1260, 1050, -1100, 900, -650, -3000, -650); c.clip(); terre('manche', '#3f7ee0'); c.restore();
  if (i === 5) { tetes(5 + 25 * doux((T - 5.05) / .7)); } if (i === 6) tetes(30 + 62 * doux((T - 6.05) / .7), T > 6.25);
  if (i > 3 || i === 3) c.stroke(fond('manche'));
  if (i === 0) {
    mot(-240, -1150, 'ANGLETERRE', { z: 28, c: '#dbe8ff' }); mot(140, 470, 'FRANCE OCCUPÉE', { z: 28, c: AXE }); mot(560, -560, 'La Manche', { z: 23, c: '#a9bfe8' });
    plages.forEach((p, j) => { const dep = [-620 + j * 190, -1010 + Math.abs(j - 1) * 60]; c.setLineDash([22, 18]); c.lineWidth = 6; c.strokeStyle = '#ffffff66'; chemin([dep, [-175 + j * 18, -860], [p[3] * .8, -300], [p[3], p[4] - 30]]); c.stroke(); c.setLineDash([]); for (let k = 0; k < 3; k++) unite('navire', ALL, [[.03 + k * .1, ...dep], [.3 + k * .1, -175 + j * 18, -860], [.62 + k * .1, p[3] * .8, -300], [.76 + k * .1, p[3], p[4] - 60 - k * 110]], { z: 12, de: .02 + k * .1 }); }); mot(-300, 330, 'Normandie', { z: 26 });
    return;
  }
  [['Caen', 134, 385], ['Bayeux', -58, 300], ['Cherbourg', -595, -30]].forEach(([n, x, y]) => { if (n === 'Cherbourg' && i > 1) return; c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 5 * U, 0, 7); c.fill(); mot(x + 10 * U, y + 4, n, { z: 21, al: 'left', sec: n !== 'Caen' }); });
  // défenses allemandes
  [[-345, 130], [-312, 192], [-225, 190], [-185, 208], [-150, 217], [-118, 226], [-40, 236], [15, 238], [60, 243], [100, 249], [135, 258], [185, 283], [230, 296]].forEach(([x, y], j) => unite('bunker', AXE, [[0, x, y]], { z: 12, cap: -1.57, a: i > 4 ? j === 6 ? 6.2 : 5.02 + (j % 4) * .1 : 99 }));
  if (i < 6 && i > 0) { unite('char', AXE, i === 5 ? [[5.3, 150, 420], [5.62, 143, 300], [5.72, 143, 268], [5.95, 146, 330]] : [[0, 150, 430]], { z: 21, cap: i === 5 ? undefined : -1.57 }); unite('char', AXE, i === 5 ? [[5.33, 175, 435], [5.65, 150, 325], [5.72, 150, 300], [5.95, 160, 355]] : [[0, 178, 445]], { z: 21, cap: i === 5 ? undefined : -1.57 }); }
  // parachutistes
  const saut = [[-418, 171], [-395, 140], [-430, 205], [-385, 215], [-445, 150], [-372, 178], [-405, 232], [215, 320], [238, 300], [230, 345], [255, 325], [262, 352]];
  if (i === 1) { for (let k = 0; k < 6; k++) { unite('avion', ALL, [[1.05 + k * .05, -840, 60 + k * 32], [1.62 + k * .05, 150, 120 + k * 36]], { z: 25, de: 1.05 + k * .05, a: 1.5 + k * .04 }); unite('avion', ALL, [[1.1 + k * .05, 330 + k * 10, -230], [1.7 + k * .05, 180 + k * 26, 560]], { z: 25, de: 1.1 + k * .05, a: 1.75 }); }
    saut.forEach(([x, y], j) => { const t = 1.28 + hasard(j) * .22, f = borne((T - t) / .4); if (f > 0) ici(x + (1 - f) * 16, y - (1 - f) * 20, 0, 26 - 11 * f, () => P.para('#fff')); }); etiq(-420, 285, 'Parachutistes américains', '#fff', { de: 1.6 }); etiq(235, 485, 'Parachutistes britanniques', '#fff', { de: 1.7 }); }
  else saut.forEach(([x, y]) => ici(x, y, 0, 17, () => P.fantassins(ALL)));
  // flotte et bombardement
  plages.forEach((p, j) => { [[-34, -52], [8, -78], [48, -50]].forEach(([a, b], k) => { const x = p[3] + a * .8, y = p[4] + b + (j > 1 ? -12 : 0); if (i > 1 && (k !== 1 || i === 2)) unite('navire', ALL, [[0, x, y]], { z: 14, cap: k % 2 ? 0 : 3.14 }); if (i === 2) for (let n = 0; n < 4; n++) { const t = 2.12 + n * .17 + k * .05 + j * .013, X = p[1] + (hasard(n * 5 + k + j) - .5) * 60, Y = p[2] + 8 + hasard(n + k * 3) * 24; tir(x, y, X, Y, t); boum(X, Y, t + .07, 30); } }); });
  if (i === 2) { for (let k = 0; k < 8; k++) unite('avion', ALL, [[2.08 + k * .07, -420 + k * 88, -260], [2.5 + k * .07, -330 + k * 78, 240], [2.7 + k * .07, -250 + k * 70, 520]], { z: 25, de: 2.08 + k * .07, a: 2.72 + k * .03 }); etiq(-20, 20, 'Navires de guerre', OR, { de: 2.2 }); etiq(-60, 380, "Mur de l'Atlantique", AXE, { de: 2.05 }); }
  if (i === 3) { plages.forEach((p, j) => { const t0 = j < 2 ? 3.08 : 3.3; for (let k = 0; k < 8; k++) { const dx = (k % 4 - 1.5) * 13, r = Math.floor(k / 4) * .22; unite('peniche', ALL, [[t0 + r, p[3] + dx, p[4]], [t0 + r + .34, p[1] + dx * (j ? 1 : .4), p[2] - 9 + dx * (j ? .25 : 1.4)]], { z: 12, de: t0 + r, sillage: 1, cap: undefined }); if (T > t0 + r + .34) unite('fantassins', ALL, [[t0 + r + .34, p[1] + dx, p[2] - 4], [t0 + r + .55, p[1] + dx - (j ? 0 : 20), p[2] + 14]], { z: 11, de: t0 + r + .34 }); } [0, 1, 2, 3].forEach(k => boum(p[1] + (hasard(j * 9 + k) - .5) * 60, p[2] - 4, t0 + .3 + k * .12, j === 1 ? 32 : 20)); }); }
  if (i > 2 && i !== 6) plages.forEach(([n, x, y, a, b, q], j) => { const Y = b - 108 - (j % 2 ? 34 : 0); mot(a, Y, n, { z: 27, c: OR }); mot(a, Y + 24, q, { z: 18, sec: 1 }); });
  if (i === 5) { etiq(170, 446, 'Contre-attaque des blindés', AXE, { de: 5.4 }); mot(-157, 262, 'Omaha : pertes lourdes', { z: 21, de: 5.2, sec: 1 }); }
  if (i === 6) { for (let k = 0; k < 9; k++) { const t = 6.15 + k * .09; unite('navire', ALL, [[t, -10 + k * 14, -60], [t + .3, -20 + k * 7, 185]], { z: 14, de: t }); unite(k % 2 ? 'char' : 'camion', ALL, [[t + .2, -12, 226], [t + .5, -120 + k * 28, 268 + (k % 3) * 18]], { z: 16, de: t + .2 }); } c.lineWidth = 7 * U; c.strokeStyle = '#fff'; c.globalAlpha = borne((T - 6.1) * 6); c.beginPath(); c.arc(-14, 224, 27, 3.3, 6.1); c.stroke(); c.globalAlpha = 1; etiq(-14, 158, 'Port artificiel', OR, { de: 6.2 }); etiq(-130, 410, 'Une seule tête de pont', '#fff', { de: 6.6 }); }
};
// Vue de profil : l'assaut à Omaha
const plage = t => {
  const sol = x => x < 330 ? 505 : x < 700 ? 505 - (x - 330) * .16 : x < 735 ? 446 - (x - 700) * .5 : x < 800 ? 428 : 428 - 190 * doux((x - 800) / 130), g = c.createLinearGradient(0, 0, 0, 480); g.addColorStop(0, '#3b568f'); g.addColorStop(.6, '#8a98bd'); g.addColorStop(1, '#d9c3a8'); c.fillStyle = g; c.fillRect(-900, -900, 2900, 2600);
  [[-150, 400], [20, 392], [190, 402], [330, 394]].forEach(([x, y], j) => { c.fillStyle = '#4b5c82'; c.beginPath(); [[-46, 0], [-40, 12], [44, 12], [54, 0], [20, 0], [18, -14], [6, -14], [4, -28], [-4, -28], [-6, -12], [-22, -12], [-24, 0]].forEach(([a, b]) => c.lineTo(x + a, y + b)); c.fill(); for (let n = 0; n < 4; n++) { const s = 4.06 + j * .05 + n * .22; tir(x + 20, y - 14, 830 + hasard(j + n) * 120, 210 + hasard(n * 3 + j) * 60, s, '#fff0b8', .09); boum(860 + hasard(j + n * 2) * 120, 235, s + .09, 34); } });
  // falaise et plage
  c.beginPath(); c.moveTo(-900, 1400); c.lineTo(-900, 760); for (let x = 330; x <= 1000; x += 5) c.lineTo(x, sol(x)); c.lineTo(1900, 238); c.lineTo(1900, 1400); c.closePath(); const s = c.createLinearGradient(300, 0, 960, 0); s.addColorStop(0, '#b99b6d'); s.addColorStop(.75, '#d9bd8b'); s.addColorStop(.8, '#7f8f5d'); s.addColorStop(1, '#5f7a4c'); c.fillStyle = s; c.fill();
  c.fillStyle = '#8d8778'; for (let k = 0; k < 26; k++) { c.beginPath(); c.arc(702 + k * 1.7, 446 - k * .7 + hasard(k) * 6, 5, 0, 7); c.fill(); }
  // blockhaus
  c.fillStyle = '#aab0bd'; c.strokeStyle = NUIT; c.lineWidth = 3; c.beginPath(); c.roundRect(912, 204, 92, 46, 6); c.fill(); c.stroke(); c.fillStyle = NUIT; c.fillRect(912, 218, 38, 9);
  c.strokeStyle = '#2b2f3f'; c.lineWidth = 2; for (let k = 0; k < 7; k++) { c.beginPath(); c.arc(748 + k * 9, 421, 8, 0, 7); c.stroke(); }
  // obstacles
  [385, 445, 505, 565].forEach((x, k) => { const y = sol(x); c.strokeStyle = '#3a3f52'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); if (k % 2) { c.moveTo(x - 17, y + 2); c.lineTo(x + 17, y - 28); c.moveTo(x + 17, y + 2); c.lineTo(x - 17, y - 28); c.moveTo(x, y + 2); c.lineTo(x, y - 34); } else { c.moveTo(x + 20, y + 2); c.lineTo(x - 14, y - 38); } c.stroke(); if (!(k % 2)) { c.fillStyle = '#a03a3a'; c.beginPath(); c.arc(x - 15, y - 41, 8, 0, 7); c.fill(); } });
  // soldats : ils débarquent, s'abritent derrière les galets, puis montent
  const homme = (x, y, couche, n) => { c.save(); c.translate(x, y); c.scale(1.35, 1.35); if (couche) c.rotate(-1.35); const m = couche ? 0 : Math.sin(T * 220 + n) * 5; c.strokeStyle = '#26314f'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -13); c.lineTo(-m, 0); c.moveTo(0, -13); c.lineTo(m, 0); c.moveTo(0, -13); c.lineTo(2, -25); c.moveTo(1, -22); c.lineTo(12, -19); c.stroke(); c.fillStyle = '#4a86ea'; c.beginPath(); c.arc(3, -30, 5.5, 0, 7); c.fill(); c.restore(); };
  for (let k = 0; k < 15; k++) { const b = k % 3, d = .24 + b * .07 + Math.floor(k / 3) * .02, f = (t - d) / .36, x1 = 690 - (k % 5) * 13 - b * 3, x0 = 350 - b * 155; if (f <= 0) continue; const m = (t - .72 - k * .008) / .22; const x = m > 0 && k % 3 ? x1 + (905 - k * 5 - x1) * borne(m) : x0 + (x1 - x0) * borne(f); homme(x, Math.min(sol(x), 505), f >= 1 && !(m > 0 && k % 3), k * 2); }
  // mer et péniches
  [0, 1, 2].forEach(b => { const x = -260 - b * 170 + (545 + b * 15) * doux((t - b * .05) / .28), y = 474 + b * 6 + Math.sin(T * 40 + b) * 3, r = doux((t - .24 - b * .06) / .05); c.save(); c.translate(x, y); c.fillStyle = '#7f8ba6'; c.strokeStyle = NUIT; c.lineWidth = 3; c.beginPath(); c.moveTo(-74, -22); c.lineTo(52, -22); c.lineTo(66, 26); c.lineTo(-62, 26); c.closePath(); c.fill(); c.stroke(); c.save(); c.translate(64, 24); c.rotate(r * 1.65 - .28); c.lineWidth = 7; c.strokeStyle = '#c3cbdc'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -46); c.stroke(); c.restore(); if (r < .5) for (let n = 0; n < 5; n++) { c.fillStyle = '#4a86ea'; c.beginPath(); c.arc(-48 + n * 21, -26, 6, 0, 7); c.fill(); } c.restore(); });
  c.fillStyle = '#21488fe6'; c.beginPath(); c.moveTo(-900, 762); c.lineTo(-900, 492); for (let x = -900; x <= 392; x += 14) c.lineTo(x, 493 + Math.sin(x * .05 + T * 34) * 4 + Math.max(0, x - 330) * .1); c.lineTo(400, 500); c.lineTo(330, 507); c.lineTo(-900, 762); c.fill();
  // tirs du blockhaus jusqu'à ce qu'il soit pris
  if (t > .22 && t < .9) for (let k = 0; k < 24; k++) tir(912, 222, 420 + hasard(k) * 280, 440 + hasard(k + 40) * 55, 4.22 + k * .027, '#ffcf5a', .035); [.3, .4, .5, .6].forEach((d, k) => boum(430 + k * 70, 480 - k * 8, 4 + d, 48)); boum(915, 222, 4.9, 60); fumee(940, 210, 4.91, 34);
  etiq(215, 610, 'Péniches de débarquement', ALL, { de: 4.1 }); etiq(505, 548, 'Obstacles et mines', '#fff', { de: 4.12 }); etiq(725, 495, 'Galets', '#fff', { de: 4.3 }); etiq(745, 372, 'Barbelés', '#fff', { de: 4.2 }); etiq(915, 165, 'Blockhaus allemand', AXE, { de: 4.08 }); etiq(100, 340, 'Flotte alliée', ALL, { de: 4.06 });
};
const N = { id: 'normandie', nom: 'Le débarquement de Normandie', alt: 'Cartes animées et vue de profil du débarquement allié du 6 juin 1944 en Normandie.', dur: 9000, K: [1.5, 1.35, 1.45, 1.5, 1, 1.45, 1.4],
  pas: [
    ['5 juin 1944', 'La flotte traverse', "Près de 7 000 navires quittent l'Angleterre pour la Normandie.", 'Les Allemands attendent plutôt une attaque dans le Pas-de-Calais.', "D'où part la flotte ? Où va-t-elle ?"],
    ['La nuit', 'Les parachutistes', 'Ils sautent derrière les plages, aux deux extrémités.', 'Environ 24 000 hommes arrivent par les airs. Ils prennent des ponts et des routes.', 'Pourquoi sauter derrière les plages ?'],
    ["À l'aube", 'Le bombardement', "Navires et avions frappent le mur de l'Atlantique.", 'À Omaha, les nuages gênent les avions : les défenses restent presque intactes.', 'Que veulent détruire les Alliés ?'],
    ['6 h 30', 'Cinq plages', 'Les troupes débarquent à Utah et Omaha, puis à Gold, Juno et Sword.', 'Américains à l’ouest, Britanniques et Canadiens à l’est.', 'Quels pays débarquent ? Sur quelles plages ?'],
    ['Omaha', 'Sur la plage', 'Les soldats avancent à découvert, sous le feu des blockhaus.', "C'est la plage où les pertes sont les plus lourdes.", 'Quels obstacles les soldats rencontrent-ils ?'],
    ['Le soir', 'Un succès fragile', 'Près de 160 000 hommes ont traversé. Plus de 4 400 Alliés sont morts.', 'Vers 16 h, des chars allemands contre-attaquent entre Juno et Sword, sans succès.', 'Les plages sont-elles toutes reliées ?'],
    ['12 juin', 'Un second front', 'Les cinq plages sont reliées. Hommes et chars arrivent en masse.', "Un port artificiel est construit à Arromanches. L'Allemagne se bat désormais à l'ouest et à l'est.", "Qu'est-ce que cela change pour l'Allemagne ?"]],
  cams: [[-1450, -1250, 2850, 1840], [-640, -160, 1080, 700], [-480, -150, 860, 560], [-480, -90, 830, 535], [20, 60, 1060, 600], [-480, -90, 830, 580], [-480, -60, 830, 580]], fonds: [0, 0, 0, 0, 1, 0, 0],
  dess(i, t) { i === 4 ? plage(t) : manche(i); } };

/* ---------- Lecteur commun ---------- */
document.querySelectorAll('[data-tac]').forEach(box => {
  const S = { blitz: B, pearl: H, normandie: N }[box.dataset.tac], n = S.pas.length; let k = 0, t = 0, joue = false, suite = false, vu = false, avant = 0, raf;
  box.className = 'film tac'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', S.nom);
  box.innerHTML = `<div class="scene"><div class="ecran"><canvas role="img"></canvas></div><div class="cote"><span class="film-t">${S.nom}</span><div class="texte" aria-live="polite"></div></div></div><div class="regie"><button class="lire" aria-label="Lire l'animation"><i></i></button><div class="etapes">${S.pas.map(p => `<button><i></i><span>${p[0]}</span></button>`).join('')}</div><button class="outil revoir">Revoir l'étape</button></div>`;
  const q = s => box.querySelector(s), cv = q('canvas'), bs = [...box.querySelectorAll('.etapes button')], x = cv.getContext('2d'); cv.setAttribute('aria-label', S.alt);
  const image = () => {
    const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; const d = Math.min(2, devicePixelRatio || 1); if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
    const F = S.fonds || [], a = S.cams[k], b = k && F[k] === F[k - 1] ? S.cams[k - 1] : a, e = doux(t / .16), m = a.map((v, i) => b[i] + (v - b[i]) * e), E = Math.min(w / m[2], h / m[3]);
    vue = [m[0] - (w / E - m[2]) / 2, m[1] - (h / E - m[3]) / 2, w / E, h / E]; c = x; T = k + Math.min(t, .9999); U = m[2] / 1000; px = 1 / E; petit = w < 560;
    c.setTransform(d * E, 0, 0, d * E, -vue[0] * d * E, -vue[1] * d * E); c.globalAlpha = 1; K = S.K?.[k] ?? 1; S.dess(k, T - k);
    bs[k].firstChild.style.setProperty('--p', t); box.dataset.t = (k + t).toFixed(2);
  };
  const dire = () => {
    const p = S.pas[k]; q('.texte').innerHTML = `<p class="date">${p[0]}</p>` + (vu ? `<p class="gros">${p[1]}</p><p>${p[2]} <span class="plus">${p[3]}</span></p>` : `<p class="demande">${p[4]}</p><button class="rvoir">Voir la réponse</button>`);
    const b = q('.rvoir'); if (b) b.onclick = () => { vu = true; dire(); const z = q('.texte'); z.tabIndex = -1; z.focus({ preventScroll: true }); };
    bs.forEach((b, i) => { b.className = i < k ? 'vu' : i === k ? 'ici' : ''; b.setAttribute('aria-current', i === k ? 'step' : 'false'); b.setAttribute('aria-label', p && S.pas[i][0]); });
  };
  const etat = () => { box.classList.toggle('joue', joue); q('.lire').setAttribute('aria-label', joue ? "Mettre en pause l'animation" : "Lire l'animation"); };
  const stop = () => { joue = false; cancelAnimationFrame(raf); etat(); };
  const tic = m => { t += Math.min(80, m - avant) / S.dur; avant = m; if (t >= 1) { t = 1; image(); if (!suite || k === n - 1) return stop(); aller(k + 1); } image(); raf = requestAnimationFrame(tic); };
  const marche = () => { cancelAnimationFrame(raf); joue = true; etat(); avant = performance.now(); raf = requestAnimationFrame(tic); };
  const aller = i => { k = i; t = 0; dire(); };
  const montrer = i => { stop(); vu = false; suite = false; aller(i); if (calme) { t = .8; image(); } else { image(); marche(); } };
  bs.forEach((b, i) => b.onclick = () => montrer(i));
  q('.revoir').onclick = () => { const v = vu; montrer(k); vu = v; dire(); };
  q('.lire').onclick = () => { if (joue) return stop(); suite = true; vu = true; if (t >= 1 && !(k === n - 1)) aller(k + 1); else if (t >= 1) aller(0); else dire(); marche(); };
  new IntersectionObserver(e => e[0].isIntersecting || stop()).observe(box);
  new ResizeObserver(image).observe(cv); document.fonts?.ready.then(image);
  dire(); t = .5; image(); // une image d'attente parlante
});
}
