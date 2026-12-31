// Commun à toutes les leçons : vidéos, diaporamas, agrandissement des images
{
document.querySelectorAll('.v').forEach(b => b.onclick = () => {
  const f = document.createElement('iframe');
  f.src = b.dataset.embed; f.title = b.getAttribute('aria-label').replace('Lire la vidéo', 'Vidéo');
  f.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture'; f.allowFullscreen = true;
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  b.replaceWith(f); f.focus();
});

document.querySelectorAll('.show').forEach(s => {
  const t = s.querySelector('.track'), figs = [...t.children], th = s.querySelector('.thumbs'), c = s.querySelector('.count');
  let i = 0;
  const go = k => t.scrollTo({ left: ((k + figs.length) % figs.length) * t.clientWidth, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  const mark = () => {
    i = Math.round(t.scrollLeft / t.clientWidth) || 0;
    c.textContent = `${i + 1} / ${figs.length}`;
    [...th.children].forEach((b, k) => b.setAttribute('aria-current', k === i));
    const b = th.children[i]; th.scrollLeft = b.offsetLeft - th.offsetLeft - th.clientWidth / 2 + b.offsetWidth / 2;
  };
  figs.forEach((f, k) => {
    const m = f.querySelector('img'), b = document.createElement('button'), v = document.createElement('img');
    v.src = m.getAttribute('src'); v.alt = ''; v.loading = 'lazy'; b.append(v); b.setAttribute('aria-label', 'Afficher : ' + m.alt); b.onclick = () => go(k); th.append(b);
  });
  s.querySelector('.prev').onclick = () => go(i - 1);
  s.querySelector('.next').onclick = () => go(i + 1);
  t.addEventListener('scroll', mark, { passive: true });
  mark();
});

// Menu : signale la partie en cours de lecture
const liens = [...document.querySelectorAll('nav a')], cibles = liens.map(a => document.querySelector(a.hash));
if (liens.length) {
  const suivre = () => {
    let k = -1; cibles.forEach((c, i) => { if (c.getBoundingClientRect().top < 140) k = i; });
    liens.forEach((a, i) => i === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  };
  addEventListener('scroll', suivre, { passive: true }); suivre();
}

const z = [...document.querySelectorAll('.z')];
if (z.length) {
  document.body.insertAdjacentHTML('beforeend', '<dialog aria-label="Image agrandie"><img alt=""><div class="bar"><p></p><button>Précédente</button><button>Suivante</button><button>Fermer</button></div></dialog>');
  const d = document.querySelector('dialog'), im = d.querySelector('img'), p = d.querySelector('p'), [a, n, x] = d.querySelectorAll('button');
  let i = 0;
  const show = k => { i = (k + z.length) % z.length; const s = z[i].firstElementChild; im.src = s.src; im.alt = p.textContent = s.alt; };
  z.forEach((b, k) => b.onclick = () => { show(k); d.showModal(); });
  a.onclick = () => show(i - 1); n.onclick = () => show(i + 1); x.onclick = im.onclick = () => d.close();
  d.onkeydown = e => { if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); };
}

// Plein écran, pour projeter un document ou une carte animée
if (document.fullscreenEnabled) {
  const el = h => { const t = document.createElement('template'); t.innerHTML = h; return t.content.firstChild; };
  const pose = (box, ou) => {
    const b = el('<button class="outil pe"><i aria-hidden="true"></i><span>Plein écran</span></button>'); ou.append(b);
    b.onclick = () => document.fullscreenElement ? document.exitFullscreen() : box.requestFullscreen();
    box.addEventListener('fullscreenchange', () => b.lastChild.textContent = document.fullscreenElement === box ? 'Quitter le plein écran' : 'Plein écran');
  };
  document.querySelectorAll('.projection .task,.projection blockquote').forEach(d => pose(d, d));
  document.querySelectorAll('.projection .show').forEach(d => pose(d, d.querySelector('.ctl')));
  document.querySelectorAll('.doc.large,.exo,.redige').forEach(d => { let o = d.querySelector('.outils'); if (!o) { o = el('<div class="outils"></div>'); d.querySelector('h3').after(o); } pose(d, o); });
  document.querySelectorAll('[data-film],[data-tac]').forEach(f => { pose(f, f.querySelector('.regie')); const c = (f.dataset.tac ? f.nextElementSibling : f.closest('section').querySelector('.film-cle')).cloneNode(true); f.querySelector('.cote').append(c); });
}
}
