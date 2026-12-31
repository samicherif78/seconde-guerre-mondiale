// Cartes animées des parties A, B et C. Données : films-donnees.js
{
// Étape : [date courte, titre, n° d'état de la carte, flèches, lieux, essentiel, complément, options]
const S = {
nazis: ['E', "Les conquêtes de l'Allemagne et de l'Italie", [
 ['Sept. 1939', 'La Pologne écrasée', 0, 'a_pol_n a_pol_s a_pol_u', 'Varsovie', "L'Allemagne envahit la Pologne en cinq semaines. C'est la première guerre éclair.", "Le 17 septembre, l'URSS envahit l'est du pays, comme prévu dans le pacte."],
 ['Avril 1940', 'Vers le nord', 1, 'x_oslo x_nor', 'Oslo', "L'Allemagne attaque le Danemark et la Norvège.", "Elle veut protéger la route du fer suédois et obtenir des bases sur l'Atlantique."],
 ['Mai-juin 1940', 'La France vaincue', 2, 'a_sichel a_pb a_rot', 'Paris', "Les chars allemands percent le front. La France est battue en six semaines.", "L'attaque par les Ardennes surprend les Alliés et encercle leurs meilleures armées."],
 ['Été-automne 1940', "L'Italie entre en guerre", 3, 'x_blitz x_egy x_bal', 'Londres Athènes', "Mussolini attaque l'Égypte et la Grèce pour dominer la Méditerranée. Le Royaume-Uni résiste aux bombardements allemands.", "L'armée italienne échoue en Grèce et en Afrique. Hitler doit venir à son secours."],
 ['Printemps 1941', 'Balkans et Libye', 4, 'a_marita_y a_marita_g a_rommel', 'Athènes', "L'Allemagne envahit la Yougoslavie et la Grèce. Rommel débarque en Libye pour aider l'Italie.", "En Crète, les parachutistes allemands gagnent, mais avec de très lourdes pertes."],
 ['Juin-déc. 1941', "L'assaut contre l'URSS", 5, 'a_barb_n a_barb_c a_barb_s a_typhon', 'Moscou Kiev', "Plus de trois millions de soldats envahissent l'URSS. L'armée allemande échoue devant Moscou.", "Hitler veut conquérir un « espace vital ». C'est une guerre d'anéantissement contre les Juifs, les Slaves et les communistes."],
 ['Été-automne 1942', "L'Europe dominée", 6, 'a_bleu_v a_bleu_c x_alam', 'Stalingrad El-Alamein', "L'Axe domine l'Europe, de l'Atlantique à la Volga. Il menace le pétrole du Caucase et le canal de Suez.", "Les pays occupés sont pillés. Leurs habitants doivent travailler pour l'Allemagne."],
 ['Hiver 1942-1943', 'Le tournant de Stalingrad', 7, 'a_uran_n a_uran_s', 'Stalingrad', "L'URSS contre-attaque et encercle l'armée allemande. Celle-ci capitule le 2 février 1943.", "Pour la première fois, une grande armée allemande se rend. À partir de là, l'Axe recule."]]],
japon: ['J', 'Les conquêtes du Japon', [
 ['1931', 'La Mandchourie', 0, 'x_man', 'Pékin', "Le Japon envahit la Mandchourie, riche en charbon et en fer.", "Il y installe un État à ses ordres, le Mandchoukouo."],
 ['1937-1939', "L'invasion de la Chine", 1, 'x_chn x_chs', 'Pékin Nankin', "Le Japon attaque la Chine et occupe ses grandes villes. À Nankin, il massacre la population.", "La Chine ne se rend pas. Une grande partie de l'armée japonaise y reste bloquée."],
 ['1940-1941', "L'Indochine", 2, 'x_ind x_ins', 'Hanoï', "Le Japon s'installe en Indochine française. Les États-Unis cessent de lui vendre du pétrole.", "Le Japon choisit alors de prendre lui-même le pétrole des Indes néerlandaises."],
 ['7 déc. 1941', 'Pearl Harbor', 3, 'a_pearl a_phil', 'Pearl~Harbor Manille', "Des avions lancés de porte-avions détruisent une partie de la flotte américaine. Les États-Unis entrent en guerre.", "Les porte-avions américains, absents du port, ne sont pas touchés."],
 ['Janv.-mai 1942', "La ruée vers le sud", 4, 'a_kota a_inde_n a_birm a_phil', 'Singapour Manille Rangoon', "En cinq mois, le Japon prend la Malaisie, les Philippines, les Indes néerlandaises et la Birmanie.", "Il obtient le pétrole, le caoutchouc et l'étain. Il dit libérer l'Asie, mais il l'exploite."],
 ['Juin 1942', 'Midway, le coup d\'arrêt', 5, 'x_mid', 'Midway', "Le Japon domine l'Asie du Sud-Est et l'ouest du Pacifique. À Midway, il perd quatre porte-avions.", "Cette bataille aéronavale est un tournant : le Japon passe à une stratégie défensive.", { perim: 1 }]]],
europe: ['E', "La reconquête de l'Europe", [
 ['Nov. 1942', "L'Afrique du Nord", 8, 'a_torch a_alam', 'Alger El-Alamein', "Les Britanniques gagnent à El-Alamein. Les Américains et les Britanniques débarquent au Maroc et en Algérie.", "Prise entre deux fronts, l'armée de l'Axe capitule en Tunisie en mai 1943."],
 ['Été 1943', "L'Italie", 9, 'a_husky a_salerne', 'Rome', "Les Alliés débarquent en Sicile. Mussolini est renversé et l'Italie signe l'armistice.", "L'armée allemande occupe alors l'Italie. Les combats y durent jusqu'en 1945."],
 ['Automne 1943', "L'Armée rouge avance", 10, 'a_dniepr', 'Koursk Kiev', "Après sa victoire à Koursk, l'URSS reprend l'Ukraine.", "C'est à l'Est que l'armée allemande subit la plus grande partie de ses pertes."],
 ['Juin 1944', "L'étau", 11, 'a_over a_bagr', 'Normandie Varsovie', "Les Alliés attaquent des deux côtés. Ils débarquent en Normandie le 6 juin. L'URSS lance une grande offensive à l'Est.", "Le Reich doit se battre à l'Ouest, à l'Est et en Italie en même temps."],
 ['Août-sept. 1944', 'La France libérée', 12, 'a_cobra a_dragoon a_iassy', 'Paris', "Les Alliés débarquent aussi en Provence. Paris est libéré le 25 août.", "La Résistance et l'armée de la France libre participent aux combats."],
 ['1945', 'La chute du Reich', 13, 'a_vistule a_rhin a_berlin', 'Berlin', "L'Armée rouge prend Berlin. L'Allemagne capitule le 8 mai 1945.", "En avançant, les Alliés découvrent les camps nazis. Auschwitz est libéré le 27 janvier 1945 par les Soviétiques."]]],
pacifique: ['J', 'La reconquête du Pacifique', [
 ['Août 1942', 'Guadalcanal', 6, 'a_guad', 'Guadalcanal', "Les Américains lancent leur première grande offensive terrestre dans le Pacifique.", "Les combats durent six mois. Le Japon évacue l'île en février 1943.", { v: [130, 196, 720, 504] }],
 ['1943-1944', "D'île en île", 7, 'a_gilbert a_ng', 'Saipan', "Les Américains reprennent les îles une par une. Ils contournent les plus défendues.", "On parle de « saut de mouton ». Depuis Saipan, les bombardiers peuvent atteindre le Japon."],
 ['Oct. 1944', 'Les Philippines', 8, 'a_leyte', 'Leyte Manille', "Les Américains débarquent aux Philippines. La flotte japonaise est presque détruite.", "Le Japon utilise pour la première fois des avions-suicides, les kamikazes."],
 ['1945', 'Aux portes du Japon', 9, 'x_iwo a_okinawa a_birm45', 'Iwo~Jima Okinawa', "Les îles d'Iwo Jima et d'Okinawa sont prises après des combats très meurtriers.", "Les villes japonaises sont détruites par les bombardements. À Tokyo, en mars, il y a environ 100 000 morts."],
 ['Août 1945', 'La bombe atomique', 10, 'x_bom a_mand', 'Hiroshima Nagasaki', "Deux bombes atomiques détruisent Hiroshima et Nagasaki. Le Japon capitule.", "Le 8 août, l'URSS déclare la guerre au Japon et envahit la Mandchourie."]]],
atlantique: ['T', "La bataille de l'Atlantique", [
 ['1940-1941', 'Ravitailler le Royaume-Uni', 0, '', 'Halifax Liverpool Brest', "Le Royaume-Uni a besoin de nourriture, de pétrole et d'armes. Les navires voyagent en convois. Les sous-marins allemands les attaquent.", "Depuis les ports français occupés, les sous-marins atteignent vite l'océan.", { r: 'r_hx r_sl', z: 'z2' }],
 ['Début 1942', 'Près des côtes américaines', 1, '', 'New~York Mourmansk', "Les sous-marins allemands coulent des centaines de navires près des États-Unis.", "D'autres convois livrent des armes à l'URSS par l'océan Arctique.", { r: 'r_hx r_arct', z: 'z4' }],
 ['Mai 1943', 'Le tournant', 2, '', 'Halifax Liverpool Reykjavik', "Les Alliés gagnent grâce aux avions, au radar et aux navires d'escorte. L'Allemagne retire ses sous-marins de l'Atlantique Nord.", "Les Alliés savent aussi lire une partie des messages secrets allemands, codés par la machine Enigma.", { r: 'r_hx', z: 'z5', air: 1 }],
 ['1943-1944', 'La route de la victoire', 3, '', 'New~York Liverpool', "Soldats, chars et avions américains traversent l'océan. Le débarquement de Normandie devient possible.", "Les États-Unis produisent les navires plus vite que l'Allemagne ne les coule.", { r: 'r_hx r_ug r_arct' }]]]};
const calme = matchMedia('(prefers-reduced-motion:reduce)').matches, N = 'http://www.w3.org/2000/svg';
document.querySelectorAll('[data-film]').forEach(box => {
  const [m, titre, E] = S[box.dataset.film], D = FILM[m], id = box.dataset.film;
  box.className = 'film'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Carte animée : ' + titre);
  const pat = ['a', 'l', 'u'].map(k => `<pattern id="p-${id}-${k}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" class="fd ${k}"/><rect width="2.6" height="6" class="f ${k}"/></pattern>`).join('');
  box.innerHTML = `<div class="scene"><svg viewBox="0 0 ${D.w} ${D.h}" role="img" aria-label="${titre}. Le texte de chaque étape décrit la carte."><defs>${pat}</defs><g class="terres">${D.g.map(([, d]) => `<path d="${d}"/>`).join('')}</g><g class="zones"></g><g class="pays">${D.n.map(([t, x, y]) => `<text class="${/OCÉAN/.test(t) ? 'mer' : ''}" x="${x}" y="${y}">${t}</text>`).join('')}</g><g class="fl"></g><g class="lieux"></g></svg><div class="cote"><span class="film-t">${titre}</span><div class="texte" aria-live="polite"></div></div></div>
<div class="regie"><button class="lire" aria-label="Lire l'animation"><i></i></button><div class="etapes">${E.map(e => `<button><i></i><span>${e[0]}</span></button>`).join('')}</div></div>`;
  const q = s => box.querySelector(s), svg = q('svg'), ter = [...box.querySelectorAll('.terres path')], fl = q('.fl'), li = q('.lieux'), zo = q('.zones'), tx = q('.texte'), eb = [...box.querySelectorAll('.etapes button')], lire = q('.lire');
  let k = 0, joue = false, h, V = [0, 0, D.w, D.h], ech = 1, entier = false, vu = false, anim;
  // Zoom sur l'action : la carte se cadre sur les flèches, les zones et les lieux de l'étape
  const zoom = true; box.classList.toggle('zoom', zoom);
  const cadre = (e, o) => {
    const P = e[4].split(' ').filter(Boolean).map(x => D.p[x.replace('~', ' ')]).filter(c => c[1] > 0);
    [...e[3].split(' ').filter(Boolean).map(x => D.a[x][1]), o.z && D.z[o.z]].filter(Boolean).forEach(d => { const n = d.match(/-?[\d.]+/g).map(Number); for (let i = 0; i < n.length; i += 2) P.push([n[i], n[i + 1]]); });
    const X = P.map(c => c[0]), Y = P.map(c => c[1]), x0 = Math.min(...X) - 70, x1 = Math.max(...X) + 110, y0 = Math.min(...Y) - 60, y1 = Math.max(...Y) + 60;
    const w = o.perim ? D.w : Math.min(D.w, Math.max(D.w * .5, x1 - x0, (y1 - y0) * D.w / D.h)), hh = w * D.h / D.w, b = (v, m) => Math.max(0, Math.min(m, v));
    return [b((x0 + x1 - w) / 2, D.w - w), b((y0 + y1 - hh) / 2, D.h - hh), w, hh];
  };
  const vers = v => {
    cancelAnimationFrame(anim); const a = V.slice(), t0 = performance.now();
    const f = t => { const u = calme ? 1 : Math.min(1, Math.max(0, (t - t0) / 900)), g = u * u * (3 - 2 * u); V = a.map((c, i) => c + (v[i] - c) * g); svg.setAttribute('viewBox', V.map(c => c.toFixed(1)).join(' ')); if (u < 1) anim = requestAnimationFrame(f); };
    f(t0);
  };
  const fleche = ([c, d], i, vieux) => {
    const g = document.createElementNS(N, 'g'); g.setAttribute('class', `fleche ${c}${vieux ? ' vieux' : ''}`); fl.append(g);
    g.innerHTML = `<path class="b" d="${d}"/><path class="t" d="${d}"/>`; const p = g.lastChild, L = p.getTotalLength(), a = p.getPointAtLength(L), b = p.getPointAtLength(Math.max(0, L - 9)), r = Math.atan2(a.y - b.y, a.x - b.x) * 57.296;
    g.insertAdjacentHTML('beforeend', `<path class="p" d="M-10,-11L13,0L-10,11L-5,0Z" transform="translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${zoom ? (ech * 1.45).toFixed(2) : 1})"/>`);
    if (!vieux && !calme) { const o = { duration: 1100, delay: 250 + i * 350, easing: 'ease-in-out', fill: 'backwards' }; g.style.setProperty('--l', L); [g.children[0], p].forEach(x => { x.style.strokeDasharray = L + ' ' + L; x.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], o); }); g.children[2].animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, delay: 1150 + i * 350, fill: 'backwards' }); }
  };
  // La réponse reste cachée tant que la classe cherche ; le lecteur, lui, la montre
  const dit = () => {
    const e = E[k];
    tx.innerHTML = `<p class="date">${e[0]}</p>` + (vu ? `<p class="gros">${e[1]}</p><p>${e[5]} <span class="plus">${e[6]}</span></p>` : `<p class="demande">${/^(nazis|japon)$/.test(id) ? 'Qui attaque ? Où ? Dans quel but ?' : 'Que se passe-t-il ? Où ? Pourquoi est-ce important ?'}</p><button class="rvoir">Voir la réponse</button>`);
    const b = q('.rvoir'); if (b) b.onclick = () => { vu = true; dit(); tx.tabIndex = -1; tx.focus({ preventScroll: true }); };
  };
  const va = n => {
    k = n; const e = E[n], o = e[7] || {}, v = zoom && !entier ? o.v || cadre(e, o) : [0, 0, D.w, D.h]; ech = (v[2] / D.w) ** .7; svg.style.setProperty('--s', ech); if (zoom) vers(v);
    ter.forEach((p, i) => { const c = D.g[i][0].split(' ')[e[2]]; p.setAttribute('class', 'f ' + c[0] + (c[1] || '')); p.style.fill = c[1] === 'o' ? `url(#p-${id}-${c[0] === 'v' ? 'a' : c[0]})` : ''; });
    fl.replaceChildren(); if (n) E[n - 1][3].split(' ').filter(x => x && !e[3].includes(x)).forEach(x => fleche(D.a[x], 0, true)); e[3].split(' ').filter(Boolean).forEach((x, i) => fleche(D.a[x], i));
    const vus = []; li.innerHTML = e[4].split(' ').filter(Boolean).map(x => { const t = x.replace('~', ' '), [X, Y] = D.p[t], K = zoom ? ech * 1.4 : 1, g = X > v[0] + v[2] - 150 * K || vus.some(u => Math.abs(u[0] - X) < 150 * K && Math.abs(u[1] - Y) < 26 * K); vus.push([X, Y, g]); return `<g transform="translate(${X} ${Y}) scale(${K.toFixed(2)})"><circle class="onde" r="8"/><circle r="6"/><text x="${g ? -13 : 13}" y="6" text-anchor="${g ? 'end' : 'start'}">${t}</text></g>`; }).join('');
    box.querySelectorAll('.pays text').forEach((n, i) => {
      const [t, x, y] = D.n[i], K = zoom ? ech * 1.4 : 1, l = t.length * 6.2 * K, bord = x - l < v[0] || x + l > v[0] + v[2] || y - 16 * K < v[1] || y + 5 * K > v[1] + v[3];
      n.style.display = bord && zoom || vus.some(u => Math.abs(u[1] - y) < 30 * K && (u[2] ? x < u[0] + 60 * K && x > u[0] - 230 * K : x > u[0] - 80 * K && x < u[0] + 230 * K)) ? 'none' : '';
    });
    zo.innerHTML = (o.air ? `<path class="air" d="${D.air}"/>` : '') + (o.z ? `<path class="uboot" d="${D.z[o.z]}"/>` : '') + (o.r || '').split(' ').filter(Boolean).map(r => `<path class="route" d="${D.r[r]}"/>`).join('') + (o.perim ? `<path class="perim" d="${D.perim}"/>` : '');
    dit();
    eb.forEach((b, i) => { b.className = i < n ? 'vu' : i === n ? 'ici' : ''; i === n ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
  };
  const stop = () => { joue = false; clearTimeout(h); box.classList.remove('joue'); lire.setAttribute('aria-label', "Lire l'animation"); };
  const suite = () => { h = setTimeout(() => { if (k < E.length - 1) { va(k + 1); suite(); } else stop(); }, document.body.classList.contains('approfondi') ? 9000 : 6500); };
  lire.onclick = () => { if (joue) return stop(); joue = true; box.classList.add('joue'); lire.setAttribute('aria-label', 'Mettre en pause'); vu = true; va(k === E.length - 1 ? 0 : k); suite(); };
  eb.forEach((b, i) => b.onclick = () => { stop(); vu = false; va(i); });
  box.addEventListener('film-stop', stop);
  if (zoom) {
    const b = document.createElement('button'); b.className = 'outil vue'; b.textContent = 'Carte entière'; b.setAttribute('aria-pressed', 'false'); q('.regie').append(b);
    b.onclick = () => { entier = !entier; b.setAttribute('aria-pressed', entier); va(k); };
  }
  va(0);
});
// Choix du théâtre dans la partie C
document.querySelectorAll('.theatres').forEach(t => { const bs = [...t.querySelectorAll('button')]; bs.forEach(b => b.onclick = () => bs.forEach(x => { const on = x === b, f = document.getElementById(x.dataset.v); x.setAttribute('aria-pressed', on); f.hidden = !on; f.firstElementChild.dispatchEvent(new Event('film-stop')); })); bs[0].click(); });

// Rédaction guidée : les mots du vocabulaire se cochent, le texte reste sur l'appareil de l'élève
const net = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, ' '), cle = 'lecon1-redaction';
let memo = {}; try { memo = JSON.parse(localStorage.getItem(cle)) || {}; } catch {}
const zones = [...document.querySelectorAll('.redige textarea')], bilan = document.querySelector('#bilan');
const maj = () => {
  if (!bilan) return; const g = {}; zones.forEach(z => z.value.trim() && (g[z.dataset.p] ??= []).push(z.value.trim()));
  bilan.replaceChildren(...['intro', 'A', 'B', 'C', 'conclusion'].filter(x => g[x]).map(x => { const p = document.createElement('p'); p.textContent = g[x].join(' '); return p; }));
  if (!bilan.children.length) bilan.innerHTML = '<p class="vide">Le texte apparaîtra ici au fur et à mesure.</p>';
};
zones.forEach(z => {
  z.value = memo[z.id] || ''; const ms = [...z.closest('.q').querySelectorAll('.mots li')];
  const voir = () => { const t = net(z.value); ms.forEach(m => m.classList.toggle('ok', m.dataset.m.split('|').some(x => t.includes(net(x))))); maj(); };
  z.oninput = () => { memo[z.id] = z.value; try { localStorage.setItem(cle, JSON.stringify(memo)); } catch {} voir(); };
  z.closest('.q').querySelector('.amorce')?.addEventListener('click', e => { if (!z.value.includes(e.currentTarget.dataset.a)) { z.value = e.currentTarget.dataset.a + ' ' + z.value; z.oninput(); } z.focus(); z.setSelectionRange(z.value.length, z.value.length); });
  voir();
});
const cop = document.querySelector('.copier'); if (cop) cop.onclick = async () => { const t = [...bilan.querySelectorAll('p:not(.vide)')].map(p => p.textContent).join('\n\n'), dit = document.querySelector('.copie'); if (!t) return dit.textContent = "Rien à copier pour l'instant."; try { await navigator.clipboard.writeText(t); dit.textContent = 'Texte copié.'; } catch { const s = getSelection(); s.selectAllChildren(bilan); dit.textContent = 'Texte sélectionné : faites Ctrl+C pour le copier.'; } };
}

// Plein écran, pour projeter un document ou une carte animée
if (document.fullscreenEnabled) {
  const el = h => { const t = document.createElement('template'); t.innerHTML = h; return t.content.firstChild; };
  const pose = (box, ou) => {
    const b = el('<button class="outil pe"><i aria-hidden="true"></i><span>Plein écran</span></button>'); ou.append(b);
    b.onclick = () => document.fullscreenElement ? document.exitFullscreen() : box.requestFullscreen();
    box.addEventListener('fullscreenchange', () => b.lastChild.textContent = document.fullscreenElement === box ? 'Quitter le plein écran' : 'Plein écran');
  };
  document.querySelectorAll('.show').forEach(d => pose(d, d.querySelector('.ctl')));
  document.querySelectorAll('.doc.large,.exo,.redige').forEach(d => { let o = d.querySelector('.outils'); if (!o) { o = el('<div class="outils"></div>'); d.querySelector('h3').after(o); } pose(d, o); });
  document.querySelectorAll('[data-film]').forEach(f => { pose(f, f.querySelector('.regie')); const c = f.closest('section').querySelector('.film-cle').cloneNode(true); f.querySelector('.cote').append(c); });
}
