// Documents interactifs de la leçon 1 : cartes, alliances, frises. Données des cartes : donnees.js
{
const $ = s => document.querySelector(s), el = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild; };
const CAMP = { a: 'Axe', l: 'Alliés', u: 'URSS', c: 'Chine', v: 'Régime de Vichy', n: 'Neutre' };
const drap = (k, w = 30) => `<svg class="dr" viewBox="0 0 30 20" width="${w}" height="${w / 1.5}" aria-hidden="true"><use href="#f-${k}"/></svg>`;

// Drapeaux et hachures, partagés par toute la page
const C = { a: '#125a4b', l: '#2563c4', u: '#de4b3b', c: '#e5b03f', v: '#8f7cc0' };
document.body.prepend(el(`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(DOC.fl).map(([k, [, s]]) => `<symbol id="f-${k}" viewBox="0 0 30 20">${s}</symbol>`).join('')}${Object.entries(C).map(([k, c]) => `<pattern id="h-${k}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="#fff"/><rect width="2.6" height="5" fill="${c}"/></pattern>`).join('')}</defs></svg>`));
document.querySelectorAll('[data-dr]').forEach(n => n.insertAdjacentHTML('afterbegin', drap(n.dataset.dr)));

// Lecteur : fait défiler un document. pas() avance et renvoie false à la fin
const lecteur = (box, delai, debut, pas, muet) => {
  const d = box.querySelector('.dates'), l = el('<div class="lect"><button class="lire" aria-label="Lire le document"><i></i></button></div>'), b = l.firstChild; let h;
  d.before(l); l.append(d);
  const stop = () => { clearTimeout(h); h = 0; box.classList.remove('joue'); b.setAttribute('aria-label', 'Lire le document'); muet?.setAttribute('aria-live', 'polite'); };
  const suite = () => h = setTimeout(() => pas() ? suite() : stop(), delai());
  b.onclick = () => { if (h) return stop(); box.classList.add('joue'); b.setAttribute('aria-label', 'Mettre en pause'); muet?.setAttribute('aria-live', 'off'); debut(); suite(); };
  d.addEventListener('click', stop); return stop;
};

// Deux niveaux de lecture : l'essentiel, ou l'essentiel et les compléments
document.querySelectorAll('.niveau button').forEach(b => b.onclick = () => {
  const on = b.dataset.n === '2'; document.body.classList.toggle('approfondi', on);
  document.querySelectorAll('.niveau button').forEach(x => x.setAttribute('aria-pressed', x.dataset.n === b.dataset.n));
});

// 1. Le monde à quatre dates
{
  const T = [
    ['10 septembre 1939', "L'Allemagne a envahi la Pologne. La France et le Royaume-Uni lui ont déclaré la guerre. En Asie, le Japon combat la Chine depuis 1937.", "L'URSS a signé un pacte avec l'Allemagne. L'Italie est son alliée, mais elle ne combat pas encore. Les États-Unis sont neutres."],
    ['1er septembre 1940', "L'Allemagne domine l'Europe de l'Ouest. La France est vaincue. Le Royaume-Uni continue la guerre avec son empire.", "L'Italie est entrée en guerre en juin 1940. Une partie de la France et de ses colonies obéit au régime de Vichy, une autre rejoint la France libre."],
    ['22 juin 1941', "L'Allemagne attaque l'URSS, malgré le pacte de 1939. L'URSS rejoint le camp des Alliés.", "Au printemps 1941, l'Allemagne a aussi envahi la Yougoslavie et la Grèce. Les États-Unis restent neutres, mais ils livrent des armes aux Alliés."],
    ['31 décembre 1941', "Le Japon a attaqué Pearl Harbor. Les États-Unis entrent en guerre. Les conflits d'Europe et d'Asie forment une seule guerre planétaire.", "Presque toute l'Amérique centrale suit les États-Unis. Seuls quelques États, comme la Suisse, la Suède, l'Espagne ou la Turquie, restent neutres."]];
  const box = $('#doc-monde'), svg = box.querySelector('svg'), info = box.querySelector('.info'), txt = box.querySelector('.txt'), bs = [...box.querySelectorAll('.dates button')];
  svg.innerHTML = DOC.monde.map(([n, c, d]) => `<path d="${d}" data-n="${n}"/>`).join('') + '<g class="noms">' + [['États-Unis', 205, 142], ['URSS', 660, 78], ['Chine', 700, 146], ['Japon', 838, 142], ['Allemagne', 520, 84], ['Royaume-Uni', 398, 90]].map(([n, x, y]) => `<text x="${x}" y="${y}">${n}</text>`).join('') + '</g>';
  const ps = [...svg.querySelectorAll('path')]; let k = 0;
  const dit = p => { const c = DOC.monde[ps.indexOf(p)][1].split(' ')[k]; info.innerHTML = `<i class="pt ${c[0]}"></i><b>${p.dataset.n}</b> : ${CAMP[c[0]]}${c[1] === 'k' ? ' (colonie ou territoire dépendant)' : c[1] === 'o' ? ' (territoire occupé)' : c[1] === 's' ? ' (État satellite)' : ''}`; };
  const vide = () => info.textContent = 'Survolez ou touchez un pays pour connaître son camp.';
  const va = i => { k = i; ps.forEach((p, j) => p.setAttribute('class', DOC.monde[j][1].split(' ')[i])); bs.forEach((b, j) => b.setAttribute('aria-pressed', j === i)); txt.innerHTML = `<b>${T[i][0]}</b> ${T[i][1]} <span class="plus">${T[i][2]}</span>`; vide(); };
  svg.addEventListener('pointerover', e => e.target.dataset?.n && dit(e.target)); svg.addEventListener('click', e => e.target.dataset?.n && dit(e.target)); svg.addEventListener('pointerleave', e => e.pointerType === 'mouse' && vide());
  bs.forEach((b, i) => b.onclick = () => va(i)); va(0);
  lecteur(box, () => document.body.classList.contains('approfondi') ? 9000 : 6500, () => k === 3 && va(0), () => { va(k + 1); return k < 3; });
}

// 3. Qui est en guerre, et quand ?
{
  const j = s => { const [a, m, d] = s.split('-').map(Number); return a + (m - 1) / 12 + (d - 1) / 365; }, A = 1937, Z = 1945.75, pc = v => (v - A) / (Z - A) * 100;
  const L = [
    ['Axe'], 
    ['de', 'Allemagne', [['1939-09-01', '1945-05-08', 'a']]],
    ['it', 'Italie', [['1940-06-10', '1943-09-08', 'a'], ['1943-10-13', '1945-05-08', 'l']], "Vaincue en 1943, l'Italie change de camp. Au nord, Mussolini continue la guerre avec l'Allemagne."],
    ['jp', 'Japon', [['1937-07-07', '1945-09-02', 'a']]],
    ['ro', 'Roumanie', [['1941-06-22', '1944-08-23', 'a'], ['1944-08-25', '1945-05-08', 'l']], 'La Roumanie change de camp en août 1944.'],
    ['Alliés'],
    ['cn', 'Chine', [['1937-07-07', '1945-09-02', 'c']]],
    ['pl', 'Pologne', [['1939-09-01', '1945-05-08', 'l']], 'Le pays est occupé, mais des Polonais combattent avec les Alliés.'],
    ['uk', 'Royaume-Uni et empire', [['1939-09-03', '1945-09-02', 'l']]],
    ['fr', 'France', [['1939-09-03', '1940-06-22', 'l']], "L'armistice est signé le 22 juin 1940."],
    ['ffl', 'France libre', [['1940-06-18', '1945-09-02', 'l']], 'Le général de Gaulle poursuit le combat depuis Londres.'],
    ['su', 'URSS', [['1939-09-17', '1939-10-06', 'x'], ['1939-11-30', '1940-03-13', 'x'], ['1941-06-22', '1945-09-02', 'u']], "En gris : l'URSS attaque la Pologne, puis la Finlande, pendant son pacte avec l'Allemagne."],
    ['us', 'États-Unis', [['1941-12-07', '1945-09-02', 'l']]]];
  const box = $('#doc-frise'), g = box.querySelector('.lignes'), r = box.querySelector('input'), out = box.querySelector('.qui'), da = box.querySelector('output');
  g.innerHTML = '<div class="ans"><span></span><div>' + Array.from({ length: 9 }, (_, i) => `<i style="left:${pc(1937 + i)}%">${1937 + i}</i>`).join('') + '</div></div>' + L.map(l => l.length === 1 ? `<h4>${l[0]}</h4>` : `<div class="li" data-k="${l[0]}"><span>${drap(l[0], 27)}${l[1]}</span><div>${l[2].map(([a, b, c]) => `<b class="${c}" style="left:${pc(j(a))}%;width:${pc(j(b)) - pc(j(a))}%"></b>`).join('')}</div></div>${l[3] ? `<p class="plus note">${l[3]}</p>` : ''}`).join('') + '<div class="cur" aria-hidden="true"><span></span><div><i></i></div></div>';
  const M = 'janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split(' ');
  const va = v => {
    v = +v; r.value = v; const an = 1937 + Math.floor((v + 6) / 12), mo = (v + 6) % 12, t = an + (mo + .55) / 12, nom = `${M[mo]} ${an}`;
    da.textContent = nom; r.setAttribute('aria-valuetext', nom); g.querySelector('.cur i').style.left = pc(t) + '%';
    const s = { a: [], l: [] };
    L.forEach(l => { if (l.length === 1) return; const x = l[2].find(([a, b]) => j(a) <= t && t <= j(b)); g.querySelector(`[data-k=${l[0]}]`).classList.toggle('off', !x); if (x && x[2] !== 'x') (x[2] === 'a' ? s.a : s.l).push(`<li>${drap(l[0], 24)}${l[1]}</li>`); });
    out.innerHTML = [['Camp de l\'Axe', s.a, 'a'], ['Camp des Alliés', s.l, 'l']].map(([n, x, c]) => `<div><b><i class="pt ${c}"></i>${n}</b><ul>${x.join('') || '<li>Aucun pays</li>'}</ul></div>`).join('');
    box.querySelectorAll('.dates button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === v));
  };
  const stop = lecteur(box, () => 350, () => +r.value >= 98 && va(-6), () => { va(+r.value + 1); return +r.value < 98; }, out);
  r.oninput = () => { stop(); va(r.value); }; box.querySelectorAll('.dates button').forEach(b => b.onclick = () => va(b.dataset.v)); va(27);
}

// 4 et 5. Cartes numérotées : chaque numéro ouvre son explication, sur le côté
for (const k of ['eu', 'as']) {
  const box = $('#doc-' + k), svg = box.querySelector('svg'), D = DOC[k], pan = box.querySelector('.panneau'), rs = [...pan.children]; let o = -1;
  svg.innerHTML = D.base.map(([, c, d]) => `<path class="${c[0]}${c[1] === 'k' ? 'k' : ''}" d="${d}"/>`).join('') + Object.entries(D.z).map(([n, d]) => `<path class="zone" data-z="${n}" d="${d}"/>`).join('') + '<g class="noms">' + Object.entries(D.lab).map(([n, [x, y]]) => `<text x="${x}" y="${y}">${n}</text>`).join('') + '</g>' + Object.entries(D.pin).map(([n, [x, y]]) => `<g class="pin" data-z="${n}" transform="translate(${x} ${y})" role="button" tabindex="0" aria-label="${n}, voir la réponse" aria-expanded="false"><circle r="24" fill="transparent"/><circle class="d" r="17"/><text y="6">${n}</text></g>`).join('');
  const va = n => { o = n; rs.forEach((r, i) => r.classList.toggle('on', i === n)); pan.classList.toggle('on', n >= 0); svg.querySelectorAll('[data-z]').forEach(e => { const y = +e.dataset.z === n + 1; e.classList.toggle('on', y); e.hasAttribute('role') && e.setAttribute('aria-expanded', y); }); };
  const x = el('<button class="fermer" aria-label="Masquer la réponse">×</button>'); pan.append(x);
  x.onclick = () => { const n = o + 1; va(-1); svg.querySelector(`.pin[data-z="${n}"]`).focus({ preventScroll: true }); };
  const clic = e => { const p = e.target.closest('[data-z]'); if (p) { const n = p.dataset.z - 1; va(n === o ? -1 : n); } };
  svg.addEventListener('click', clic); svg.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); clic(e); } });
  box.addEventListener('keydown', e => e.key === 'Escape' && o >= 0 && x.click());
}

// Réponses cachées : la classe cherche, puis une touche dévoile
for (const id of ['doc-enjeux', 'doc-camps']) {
  const box = $('#' + id), cs = [...box.querySelectorAll('.cache')];
  const tout = el('<button class="outil tout">Tout afficher</button>');
  const maj = () => tout.textContent = cs.every(c => c.classList.contains('vu')) ? 'Tout masquer' : 'Tout afficher';
  cs.forEach(c => {
    const court = c.tagName === 'SPAN', r = document.createElement(court ? 'span' : 'div'), b = el(`<button>${court ? '?<span class="sr"> Voir le nom du pays</span>' : 'Voir la réponse'}</button>`);
    r.className = 'r'; r.tabIndex = -1; r.append(...c.childNodes); c.append(r, b);
    b.onclick = () => { c.classList.add('vu'); r.focus({ preventScroll: true }); maj(); };
  });
  tout.onclick = () => { const v = tout.textContent === 'Tout afficher'; cs.forEach(c => c.classList.toggle('vu', v)); maj(); };
  box.querySelector('h3').after(el('<div class="outils"></div>')); box.querySelector('.outils').append(tout);
}

// Frise des grandes étapes
{
  const E = [ // date, position, durée, théâtre, rang, côté, titre, phase, essentiel, complément
    ['7 juillet 1937', 1937.51, 0, 0, 0, 'd', 'Invasion de la Chine', 0, 'Le Japon envahit la Chine. La guerre commence en Asie, deux ans avant l\'Europe.', 'Le Japon veut dominer l\'Asie et contrôler ses matières premières.'],
    ['Décembre 1937', 1937.95, 0, 0, 1, 'd', 'Massacre de Nankin', 0, 'L\'armée japonaise tue en masse des civils et des prisonniers chinois.', 'Les massacres et les viols durent plusieurs semaines.'],
    ['1er septembre 1939', 1939.67, 0, 2, 0, 'g', 'Invasion de la Pologne', 1, 'L\'Allemagne envahit la Pologne. La guerre commence en Europe.', 'Le 3 septembre, la France et le Royaume-Uni déclarent la guerre à l\'Allemagne. Le 17, l\'URSS envahit à son tour l\'est de la Pologne.'],
    ['10 mai 1940', 1940.36, 0, 2, 1, 'g', 'Attaque contre la France', 1, 'L\'Allemagne attaque à l\'ouest. C\'est la guerre éclair (Blitzkrieg) : la France est vaincue en six semaines.', 'Les chars et l\'aviation percent le front à Sedan. L\'armistice est signé le 22 juin 1940.'],
    ['22 juin 1941', 1941.47, 0, 2, 0, 'g', 'Attaque contre l\'URSS', 1, 'L\'Allemagne envahit l\'URSS. C\'est une guerre de conquête et d\'anéantissement.', 'Hitler rompt le pacte de 1939. Derrière le front, les nazis assassinent en masse les Juifs.'],
    ['7 décembre 1941', 1941.93, 0, 0, 0, 'g', 'Pearl Harbor', 1, 'Le Japon attaque la flotte américaine à Hawaï. Les États-Unis entrent en guerre aux côtés des Alliés.', 'L\'attaque est lancée par des avions partis de porte-avions.'],
    ['Juin 1942', 1942.43, 0, 0, 1, 'd', 'Midway', 2, 'Les Américains gagnent une grande bataille aéronavale dans le Pacifique.', 'Le Japon perd quatre porte-avions. Il passe peu à peu à une stratégie défensive.'],
    ['23 octobre - 4 novembre 1942', 1942.82, 0, 1, 0, 'g', 'El-Alamein', 2, 'En Égypte, les Britanniques battent les armées allemande et italienne.', 'L\'Axe ne peut plus atteindre le canal de Suez.'],
    ['8 novembre 1942', 1942.86, 0, 1, 1, 'd', 'Débarquement en Afrique du Nord', 2, 'Américains et Britanniques débarquent au Maroc et en Algérie.', 'L\'Allemagne riposte en occupant le sud de la France.'],
    ['Septembre 1942 - 2 février 1943', 1943.09, .39, 2, 0, 'd', 'Stalingrad', 2, 'L\'armée allemande est encerclée et capitule. C\'est le tournant de la guerre à l\'Est.', 'La contre-attaque soviétique commence le 19 novembre 1942. Ensuite, l\'Armée rouge avance vers l\'Allemagne.'],
    ['6 juin 1944', 1944.43, 0, 2, 1, 'g', 'Débarquement de Normandie', 3, 'Les Alliés débarquent en France pour libérer l\'Europe de l\'Ouest et vaincre l\'Allemagne.', 'Le même mois, à l\'Est, une immense offensive soviétique écrase l\'armée allemande en Biélorussie.'],
    ['20 octobre 1944', 1944.8, 0, 0, 2, 'g', 'Débarquement aux Philippines', 3, 'Les Américains reconquièrent le Pacifique île après île.', 'La flotte japonaise est presque détruite pendant la bataille du golfe de Leyte.'],
    ['8 mai 1945', 1945.35, 0, 2, 2, 'g', 'Capitulation de l\'Allemagne', 3, 'L\'Allemagne capitule. La guerre est finie en Europe.', 'L\'Armée rouge a pris Berlin le 2 mai. Hitler s\'est suicidé le 30 avril.'],
    ['6 et 9 août 1945', 1945.6, 0, 0, 0, 'g', 'Hiroshima et Nagasaki', 3, 'Les États-Unis lancent deux bombes atomiques sur le Japon.', 'Le 8 août, l\'URSS déclare aussi la guerre au Japon.'],
    ['2 septembre 1945', 1945.67, 0, 0, 1, 'g', 'Capitulation du Japon', 3, 'Le Japon signe sa capitulation. La Seconde Guerre mondiale est terminée.', 'Le Japon avait annoncé sa reddition le 15 août.']];
  const P = [['La marche à la guerre', '1937-1939', 1937, 1939.67], ['Les victoires de l\'Axe', '1939-1942', 1939.67, 1942.42], ['Le tournant', '1942-1943', 1942.42, 1943.12], ['Les victoires des Alliés', '1943-1945', 1943.12, 1945.75]];
  const TH = ['Asie-Pacifique', 'Méditerranée', 'Europe'], box = $('#doc-chrono'), z = box.querySelector('.piste'), f = box.querySelector('.fiche'), x = v => (v - 1937) / 8.75 * 100;
  z.innerHTML = '<div class="phases">' + P.map((p, i) => `<span class="p${i}" style="left:${x(p[2])}%;width:${x(p[3]) - x(p[2])}%">${i === 2 ? p[0] : `${p[0]}<small>${p[1]}</small>`}</span>`).join('') + '</div><div class="axe">' + Array.from({ length: 9 }, (_, i) => `<i style="left:${x(1937 + i)}%">${1937 + i}</i>`).join('') + '</div>' + TH.map((t, k) => `<div class="voie v${k}"><h4>${t}</h4>${E.map((e, i) => e[3] === k ? `${e[2] ? `<i class="duree p${e[7]}" style="left:${x(e[1] - e[2])}%;width:${x(e[1]) - x(e[1] - e[2])}%;top:${e[4] * 36 + 30}px"></i>` : ''}<button class="p${e[7]} ${e[5]}" data-i="${i}" style="${e[5] === 'd' ? `left:calc(${x(e[1])}% - 14px)` : `right:calc(${100 - x(e[1])}% - 14px)`};top:${e[4] * 36 + 16}px"><b>${i + 1}</b><span>${e[6]}</span></button>` : '').join('')}</div>`).join('');
  const bt = [...z.querySelectorAll('button')].sort((a, b) => a.dataset.i - b.dataset.i), w = box.querySelector('.cadre'); let c = 0, th = -1, cache = false;
  const va = (i, bouge) => {
    c = i; const e = E[i]; bt.forEach((b, k) => { b.setAttribute('aria-pressed', k === i); cache ? b.setAttribute('aria-label', `${k + 1}, titre masqué`) : b.removeAttribute('aria-label'); });
    f.innerHTML = cache && !f.dataset.vu ? `<b class="n p${e[7]}">${i + 1}</b><div><h4>Événement ${i + 1} : ${e[0]}</h4><p>Quel est cet événement ? Dans quelle partie du plan le placer ?</p><button class="voir">Voir la réponse</button></div>` : `<b class="n p${e[7]}">${i + 1}</b><div><h4>${e[6]}</h4><p class="quand">${e[0]} · ${TH[e[3]]}</p><p>${e[8]} <span class="plus">${e[9]}</span></p></div>`;
    f.querySelector('.voir')?.addEventListener('click', () => { f.dataset.vu = 1; va(c); box.querySelector('.suiv').focus({ preventScroll: true }); delete f.dataset.vu; });
    if (bouge) { const b = bt[i], a = b.getBoundingClientRect(), q = w.getBoundingClientRect(); w.scrollLeft += a.left + a.width / 2 - q.left - q.width / 2; }
  };
  const ok = i => th < 0 || E[i][3] === th, pas = s => { let i = c; do i = (i + s + E.length) % E.length; while (!ok(i)); va(i, true); };
  bt.forEach((b, i) => b.onclick = () => va(i)); box.querySelector('.prec').onclick = () => pas(-1); box.querySelector('.suiv').onclick = () => pas(1);
  box.querySelectorAll('.filtre button').forEach(b => b.onclick = () => { th = +b.dataset.t; box.querySelectorAll('.filtre button').forEach(o => o.setAttribute('aria-pressed', o === b)); [...z.querySelectorAll('.voie')].forEach((v, k) => v.hidden = th >= 0 && k !== th); if (!ok(c)) pas(1); });
  const q = box.querySelector('.titres'); q.onclick = () => { cache = !cache; q.setAttribute('aria-pressed', cache); box.classList.toggle('masque', cache); va(c); };
  va(0);
  new ResizeObserver(() => z.style.zoom = Math.max(1, w.clientWidth / 1040)).observe(w);
}
}
