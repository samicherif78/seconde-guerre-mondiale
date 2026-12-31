/* Lecteur des reconstitutions 3D : un seul moteur pour toute la page, une scène active à la fois */
import * as T from 'three'; import { Plateau, borne, doux, mix, PI } from './moteur.js'; import { FILMS, MONDES } from './scenes.js';
const calme = matchMedia('(prefers-reduced-motion:reduce)').matches; let R = null, plateau, cam, soleil, ciel, actif = null; const mondes = {}, CH = 34 * PI / 180;
function moteur() {
  if (R) return true; try { const c = document.createElement('canvas'), g = c.getContext('webgl2', { antialias: true, powerPreference: 'high-performance', alpha: false, failIfMajorPerformanceCaveat: false }); if (!g) return false; const u = g.getExtension('WEBGL_debug_renderer_info'); if (!/[?&]3d/.test(location.search) && !window.T3D_FICHIERS && u && /swiftshader|llvmpipe|basic render|softpipe/i.test(g.getParameter(u.UNMASKED_RENDERER_WEBGL))) return false; R = new T.WebGLRenderer({ canvas: c, context: g, antialias: true }); } catch { return false; }
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.toneMapping = T.NeutralToneMapping; plateau = new Plateau(); cam = new T.PerspectiveCamera(34, 1, .1, 900); soleil = new T.DirectionalLight('#fff2dc', 3.1); soleil.castShadow = true; soleil.shadow.mapSize.set(2048, 2048); ciel = new T.HemisphereLight('#dcebff', '#97886a', 1.75); plateau.g.add(soleil, soleil.target, ciel); return true;
}
const leMonde = n => mondes[n] ||= MONDES[n](), AMB = { jour: ['#fff2dc', 3.1, '#dcebff', '#97886a', 1.75, 1], aube: ['#ffd2a0', 2.7, '#cfdcf5', '#8d8272', 1.55, 1], nuit: ['#b4ccff', 1.6, '#8ea6de', '#525c7c', 1.35, .5] };
/* garder en mémoire les seules cartes de la reconstitution active */
const range = S => { const g = new Set(S.pas.map(p => p.m)); for (const n in mondes) if (!g.has(n) && mondes[n].H) { mondes[n].scene.remove(plateau.g); mondes[n].jette(); } };

export function lancer() {
  if ((location.protocol === 'file:' && !window.T3D_FICHIERS) || !moteur()) return false;
  document.querySelectorAll('[data-tac]').forEach(box => {
    const S = FILMS[box.dataset.tac], n = S.pas.length; let k = 0, t = 0, joue = false, suite = false, vu = false, avant = 0, raf = 0, M = null, vol = null, libre = false, qual = 1, lent = [], attente = 0, vis = false; const P = new Map(), E = { x: 0, z: 0, d: 60, a: 0, i: 1 };
    box.className = 'film tac tac3'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', S.nom);
    box.innerHTML = `<div class="scene"><div class="ecran" tabindex="0" role="application" aria-label="${S.alt} Flèches du clavier pour tourner, plus et moins pour approcher."><canvas></canvas><div class="etqs"></div><p class="charge" role="status">Chargement de la carte en relief…</p><div class="vues" role="group" aria-label="Point de vue"><button data-v="ciel">Vue du ciel</button><button data-v="oblique">Vue oblique</button><button data-v="sol">Au ras du sol</button></div><div class="zooms"><button data-z="+" aria-label="Approcher">+</button><button data-z="-" aria-label="Éloigner">−</button></div><button class="recentre" hidden>Recentrer</button><span class="aide">Glisser pour tourner la carte</span></div><div class="cote"><span class="film-t">${S.nom}</span><div class="texte" aria-live="polite"></div></div></div><div class="regie"><button class="lire" aria-label="Lire l'animation"><i></i></button><div class="etapes">${S.pas.map(p => `<button><i></i><span>${p.t[0]}</span></button>`).join('')}</div><button class="outil revoir">Revoir l'étape</button></div>`;
    const q = s => box.querySelector(s), ec = q('.ecran'), cv = q('canvas'), g2 = cv.getContext('2d'), et = q('.etqs'), bs = [...box.querySelectorAll('.etapes button')], EQ = new Map();
    /* caméra */
    const chemin = () => { const c = S.pas[k].cam(M); let j = 0; while (j < c.length - 2 && t > c[j + 1][0]) j++; const a = c[j], b = c[j + 1], f = doux((t - a[0]) / (b[0] - a[0])); return { x: mix(a[1], b[1], f), z: mix(a[2], b[2], f), d: mix(a[3], b[3], f), a: mix(a[4], b[4], f), i: mix(a[5], b[5], f) }; };
    const lim = () => { const D = M.D / 2 - 2; E.x = borne(E.x, -48, 48); E.z = borne(E.z, -D, D); E.d = borne(E.d, M.o.fondu ? 5 : 12, M.o.b && M.D > 80 ? 190 : 120); E.i = borne(E.i, .1, 1.5); };
    const prend = () => { vol = null; if (!libre) { libre = true; q('.recentre').hidden = false; } q('.aide').hidden = true; };
    const vole = (b, dur = 900) => { if (calme) { Object.assign(E, b); return dessine(); } vol = { o: { ...E }, b, t: performance.now(), dur }; boucle(); };
    const etiquettes = (w, h) => {
      const L = plateau.etq, pris = [], v = new T.Vector3(), vues = new Set(); L.sort((a, b) => b.gros - a.gros); for (const b of [q('.vues'), q('.zooms'), q('.recentre'), q('.aide')]) if (b && b.offsetWidth) { const x = b.classList.contains('zooms') ? w - 14 - b.offsetWidth / 2 : b.offsetLeft + b.offsetWidth / 2, y = b.classList.contains('zooms') ? h / 2 + b.offsetHeight / 2 : b.offsetTop + b.offsetHeight; pris.push([x, y + 10, b.offsetWidth / 2, b.offsetHeight + 12]); }
      for (const e of L) { let o = EQ.get(e.id); if (!o) { o = document.createElement('span'); et.append(o); EQ.set(e.id, o); o.tx = ''; } if (o.tx !== e.txt + e.camp + e.gros) { o.textContent = e.txt; o.className = 'etq ' + e.camp + (e.gros ? ' gd' : ''); o.tx = e.txt + e.camp + e.gros; o.l = o.offsetWidth; o.h = o.offsetHeight; } vues.add(e.id);
        v.set(e.x, e.y, e.z).project(cam); let X = (v.x + 1) * w / 2, Y = (1 - v.y) * h / 2; const l = (o.l || (o.l = o.offsetWidth)) / 2 + 5, H = (o.h || (o.h = o.offsetHeight)) + 14; let ok = v.z < 1 && v.z > -1 && X > -l * .5 && X < w + l * .5 && Y > 0 && Y < h + 10; X = borne(X, l, w - l); if (Y - H < 4) Y = H + 4; const heurte = (x, y) => pris.some(p => Math.abs(p[0] - x) < p[2] + l && y - H < p[1] && y > p[1] - p[3]); if (ok && heurte(X, Y)) { ok = false; for (const [dx, dy] of [[0, -H], [0, H], [-l, 0], [l, 0], [0, -2 * H], [0, 2 * H], [-l, -H], [-1.6 * l, 0]]) if (Y + dy - H > 4 && Y + dy < h - 8 && X + dx - l >= 0 && X + dx + l <= w && !heurte(X + dx, Y + dy)) { X += dx; Y += dy; ok = true; break; } }
        o.style.visibility = ok ? 'visible' : 'hidden'; if (ok) { pris.push([X, Y, l, H]); o.style.transform = `translate(-50%,-100%) translate(${X.toFixed(1)}px,${(Y - 9).toFixed(1)}px)`; } }
      EQ.forEach((o, id) => { if (!vues.has(id)) o.style.visibility = 'hidden'; });
    };
    function dessine() {
      const w = ec.clientWidth, h = ec.clientHeight, p = S.pas[k]; if (!w || !h || !M?.H) return; const dpr = Math.min(devicePixelRatio || 1, 2) * (joue || vol || P.size ? qual : 1), W = Math.round(w * dpr), H = Math.round(h * dpr); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } const z = R.getSize(new T.Vector2()); if (z.x !== W || z.y !== H) R.setSize(W, H, false);
      if (!libre && !vol) Object.assign(E, chemin()); if (vol) { const f = doux((performance.now() - vol.t) / vol.dur); for (const c in vol.b) E[c] = mix(vol.o[c], vol.b[c], f); if (f >= 1) vol = null; } lim();
      const s = t * p.d, A = AMB[p.nuit ? 'nuit' : p.aube ? 'aube' : 'jour'], ar = w / h, ech = ar < 1.35 ? 1.35 / ar : 1, d = E.d * ech; soleil.color.set(A[0]); soleil.intensity = A[1]; ciel.color.set(A[2]); ciel.groundColor.set(A[3]); ciel.intensity = A[4]; plateau.bouf.material.uniforms.uJ.value = A[5];
      if (plateau.g.parent !== M.scene) M.scene.add(plateau.g); plateau.debut(M, s); p.n(t, s, plateau, M); M.unif.uT.value = s + k * 20;
      const cle = plateau.peint?.[0] || ''; if (M.cle !== cle) { M.cle = cle; const g = M.pinceau; g.clearRect(0, 0, M.calque.width, M.calque.height); if (cle) plateau.peint[1](g); M.ct.needsUpdate = true; }
      const y0 = Math.max(M.alt(E.x, E.z), M.niveau || 0), cx = E.x + Math.sin(E.a) * Math.cos(E.i) * d, cz = E.z + Math.cos(E.a) * Math.cos(E.i) * d; cam.aspect = ar; cam.near = d * .03; cam.far = d * 5 + 160; cam.position.set(cx, Math.max(y0 + Math.sin(E.i) * d, Math.max(M.alt(cx, cz), M.niveau || 0) + .35), cz); cam.lookAt(E.x, y0 + d * .012, E.z); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); M.dome.position.copy(cam.position);
      const o = Math.min(62, d * (.62 + .5 * (1 - Math.sin(E.i)))), sh = soleil.shadow, pas = o * 2 / 2048 * 8, tx = Math.round(E.x / pas) * pas, tz = Math.round(E.z / pas) * pas; soleil.target.position.set(tx, y0, tz); soleil.position.set(tx - o * 1.1, y0 + o * (p.aube ? .75 : 1.5), tz + o * .75); const c = sh.camera; c.left = c.bottom = -o; c.right = c.top = o; c.near = .1; c.far = o * 5; c.updateProjectionMatrix(); sh.normalBias = o / 2048 * 2.2; sh.bias = -.0004;
      plateau.fin(cam); R.render(M.scene, cam); g2.drawImage(R.domElement, 0, 0); etiquettes(w, h); bs[k].firstChild.style.setProperty('--p', t); box.dataset.t = (k + t).toFixed(2);
    }
    const prepare = async i => { const m = leMonde(S.pas[i].m); if (!m.H) await m.charge(R); return m; };
    const image = async () => { const a = ++attente, m = leMonde(S.pas[k].m); if (!m.H) { box.classList.add('attend'); try { await prepare(k); } catch { q('.charge').textContent = "La carte n'a pas pu être chargée. Vérifier la connexion, puis recliquer sur l'étape."; return false; } if (a !== attente) return false; } box.classList.remove('attend'); M = m; dessine(); return true; };
    const dire = () => {
      const p = S.pas[k].t; q('.texte').innerHTML = `<p class="date">${p[0]}</p>` + (vu ? `<p class="gros">${p[1]}</p><p>${p[2]} <span class="plus">${p[3]}</span></p>` : `<p class="demande">${p[4]}</p><button class="rvoir">Voir la réponse</button>`);
      const b = q('.rvoir'); if (b) b.onclick = () => { vu = true; dire(); const z = q('.texte'); z.tabIndex = -1; z.focus({ preventScroll: true }); };
      bs.forEach((b, i) => { b.className = i < k ? 'vu' : i === k ? 'ici' : ''; b.setAttribute('aria-current', i === k ? 'step' : 'false'); b.setAttribute('aria-label', S.pas[i].t[0]); });
    };
    const etat = () => { box.classList.toggle('joue', joue); q('.lire').setAttribute('aria-label', joue ? "Mettre en pause l'animation" : "Lire l'animation"); };
    const stop = () => { const j = joue; joue = false; etat(); if (j && qual < 1 && !raf) boucle(); };
    const tic = m => { raf = 0; const dt = Math.max(0, m - avant); avant = m; if (joue) { t += Math.min(250, dt) / (S.pas[k].d * 1000); if (t >= 1) { t = 1; if (!suite || k === n - 1) stop(); else { dessine(); return enchaine(); } } if (dt < 2000) lent.push(dt); if (lent.length > 14) { const m_ = [...lent].sort((a, b) => a - b)[7]; if (m_ > 42) { if (qual > .75) qual -= .2; else if (soleil.castShadow) soleil.castShadow = false; else if (qual > .5) qual -= .1; } lent = []; } } dessine(); if (joue || vol) { relance = 1; boucle(); relance = 0; } };
    let relance = 0; const boucle = () => { if (!raf) { if (!relance) avant = performance.now(); raf = requestAnimationFrame(tic); } };
    const prend_ = () => { if (actif && actif !== stop) actif(); actif = stop; range(S); };
    const marche = async () => { prend_(); joue = true; etat(); const ok = await image(); if (!ok) { if (box.classList.contains('attend')) stop(); return; } if (joue) boucle(); if (k + 1 < n) prepare(k + 1).catch(() => { }); };
    const aller = i => { const avantM = S.pas[k].m; k = i; t = 0; if (S.pas[i].m !== avantM || !libre) recentre(false); dire(); };
    const enchaine = () => { aller(k + 1); marche(); };
    function recentre(anime = true) { libre = false; q('.recentre').hidden = true; if (anime && M?.H) { const b = chemin(); b.a = E.a + Math.atan2(Math.sin(b.a - E.a), Math.cos(b.a - E.a)); vole(b); } else vol = null; }
    const montrer = i => { stop(); vu = false; suite = false; libre = false; aller(i); if (calme) { t = .8; prend_(); image(); } else marche(); };
    bs.forEach((b, i) => b.onclick = () => montrer(i));
    q('.revoir').onclick = () => { const v = vu; montrer(k); vu = v; dire(); };
    q('.lire').onclick = () => { if (joue) return stop(); suite = true; vu = true; if (t >= 1) aller(k === n - 1 ? 0 : k + 1); else dire(); marche(); };
    /* mains sur la carte */
    let ecart = null; const agit = f => { if (!M?.H) return; prend(); f(); lim(); if (!joue) boucle(); }, glisse = (dx, dy) => { const f = E.d * .61 / ec.clientHeight; E.x -= (Math.cos(E.a) * dx + Math.sin(E.a) * dy) * f; E.z -= (-Math.sin(E.a) * dx + Math.cos(E.a) * dy) * f; };
    ec.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; if (!M?.H) return image(); P.set(e.pointerId, [e.clientX, e.clientY]); if (e.pointerType !== 'touch') ec.setPointerCapture(e.pointerId); ecart = null; }); ec.addEventListener('contextmenu', e => e.preventDefault());
    ec.addEventListener('pointermove', e => { const p = P.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; if (!dx && !dy) return; P.set(e.pointerId, [e.clientX, e.clientY]); agit(() => { if (P.size === 2) { const [a, b] = [...P.values()], D = Math.hypot(a[0] - b[0], a[1] - b[1]); if (ecart) E.d *= ecart / D; ecart = D; glisse(dx / 2, dy / 2); } else if (e.buttons === 2 || e.shiftKey) glisse(dx, dy); else { E.a -= dx * .005; E.i += dy * .004; } }); });
    for (const v of ['pointerup', 'pointercancel']) ec.addEventListener(v, e => { P.delete(e.pointerId); ecart = null; if (qual < 1) boucle(); });
    ec.addEventListener('wheel', e => { if (!(document.fullscreenElement === box || ec.contains(document.activeElement) || document.activeElement === ec)) return; e.preventDefault(); agit(() => E.d *= Math.exp(Math.sign(e.deltaY) * Math.min(120, Math.abs(e.deltaY)) * .0013)); }, { passive: false });
    ec.addEventListener('keydown', e => { if (e.target !== ec) return; const f = { ArrowLeft: () => E.a -= .15, ArrowRight: () => E.a += .15, ArrowUp: () => E.i += .1, ArrowDown: () => E.i -= .1, '+': () => E.d *= .82, '=': () => E.d *= .82, '-': () => E.d *= 1.22 }[e.key]; if (f) { e.preventDefault(); e.stopPropagation(); agit(f); } });
    box.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { if (!M?.H) return; prend(); const d = E.d * (b.dataset.z === '+' ? .72 : 1.38); vole({ d: borne(d, M.o.fondu ? 5 : 12, 190) }, 350); });
    box.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { if (!M?.H) return; prend(); const v = b.dataset.v, d = M.o.fondu ? [46, 26, 12] : [M.D > 80 ? 150 : 84, 56, 24]; vole(v === 'ciel' ? { a: Math.round(E.a / (2 * PI)) * 2 * PI, i: 1.5, d: d[0] } : v === 'oblique' ? { i: .72, d: d[1] } : { i: .2, d: d[2] }); });
    q('.recentre').onclick = () => { recentre(); q('.vues button').focus({ preventScroll: true }); };
    new IntersectionObserver(e => { vis = e[0].isIntersecting; if (!vis) stop(); }).observe(box);
    /* première image : seulement quand le lecteur approche */
    const guet = new IntersectionObserver(e => { if (!e[0].isIntersecting) return; guet.disconnect(); t = .62; image(); }, { rootMargin: '500px' }); guet.observe(box);
    new ResizeObserver(() => { EQ.forEach(o => o.l = o.h = 0); if (M?.H && !raf) { if (actif && actif !== stop && !vis) return; dessine(); } }).observe(ec); document.fonts?.ready.then(() => { EQ.forEach(o => o.l = o.h = 0); if (M?.H && !raf) dessine(); });
    box.film3 = { va: (i, x, v) => { stop(); libre = false; k = i; t = x; vu = !!v; dire(); return image(); }, vue: o => { libre = true; Object.assign(E, o); dessine(); }, E, info: () => ({ ...R.info.render, qual }) }; dire(); etat();
  });
  R.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); actif?.(); document.querySelectorAll('.tac3').forEach(b => { b.classList.add('attend'); b.querySelector('.charge').textContent = 'La carte 3D s’est arrêtée. Recharger la page.'; }); }); return true;
}
window.TAC3D = lancer();
