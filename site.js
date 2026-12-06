(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const euros = (n) => n.toFixed(2).replace('.', ',').replace(',00', '') + ' €';
  const NS = 'http://www.w3.org/2000/svg';

  // ---------- Données ----------
  const FONDS = { blanc: '#fbfaf7', rose: '#f5cfd6', bleu: '#cfe1ef', noir: '#2b2a2e', gris: '#d9d6d2', sauge: '#c9d8c5', transparent: '#e9f1f0' };
  const ENCRES = { or: '#c39a4c', noir: '#232023', blanc: '#ffffff', rose: '#e48aa4', marine: '#2b3d68', renard: '#cf6a3d' };
  const POLICES = [
    { n: 1, f: "'Great Vibes', cursive", t: 1.25 },
    { n: 2, f: "'Dancing Script', cursive", t: 1 },
    { n: 3, f: "'Caveat', cursive", t: 1.05 },
    { n: 4, f: "'Pacifico', cursive", t: .85 },
    { n: 5, f: "'Fredoka', sans-serif", t: .9, w: 600 },
  ];
  const ICONES = {
    body: 'M8 3c1 1.5 2.3 2 4 2s3-.5 4-2l3 2 2 4-2.5 1.5L17 9v8c0 1.7-1.2 3-2.5 3.5L14 22h-4l-.5-1.5C8.2 20 7 18.7 7 17V9l-1.5 1.5L3 9l2-4z',
    tee: 'M8 3l-5 3 2 4 3-1v12h8V9l3 1 2-4-5-3c-.5 1.5-2 2.5-4 2.5S8.5 4.5 8 3z',
    cadre: 'M4 3h16v18H4zM7 6h10v12H7z',
    pc: 'M12 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM12 8v2M12 10a6 6 0 1 1 0 12 6 6 0 0 1 0-12z',
    tetine: 'M3 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M8 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M13 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M18 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
    minky: 'M4 5h16v14H4zM8 9h.01M12 9h.01M16 9h.01M8 13h.01M12 13h.01M16 13h.01',
    tenue: 'M12 6a2 2 0 1 1 2-2M12 6v2L3 14h18l-9-6',
    '3d': 'M12 2l9 5v10l-9 5-9-5V7zM12 12l9-5M12 12v10M12 12L3 7',
  };
  const ARTICLES = [
    { id: 'body', nom: 'Body bébé', court: 'Body', prix: 12, fonds: ['blanc', 'rose', 'bleu'], deux: true, detail: '0 à 3 mois' },
    { id: 'tee', nom: 'Tee-shirt', court: 'Tee-shirt', prix: 15, fonds: ['blanc', 'noir', 'gris', 'rose', 'bleu'], deux: true },
    { id: 'cadre', nom: 'Cadre personnalisé', court: 'Cadre', prix: 15, fonds: [], deux: true, detail: 'prénoms et date' },
    { id: 'pc', nom: 'Porte-clés', court: 'Porte-clés', prix: 5, fonds: ['transparent', 'blanc', 'rose', 'sauge'], deux: false },
    { id: 'tetine', nom: 'Attache tétine', court: 'Attache tétine', prix: 15, fonds: ['rose', 'bleu', 'sauge', 'blanc'], deux: false, max: 10, couleurFond: 'Couleur des perles' },
    { id: 'minky', nom: 'Couverture minky', court: 'Minky', prix: 20, fonds: ['rose', 'blanc', 'bleu'], deux: true },
    { id: 'tenue', nom: 'Tenue naissance', court: 'Tenue naissance', prix: 25, fonds: ['blanc'], deux: true, detail: '5 pièces, 0 à 3 mois' },
    { id: '3d', nom: 'Impression 3D sur mesure', court: 'Impression 3D', prix: null, fonds: [], deux: false },
  ];
  const STOCK = [
    { id: 'pc-message', nom: 'Porte-clés à message', prix: 5, photo: 'porte-cles-messages', desc: 'Acrylique transparent, lettrage noir.', choix: ['Big Boss', 'Bourré de talent', 'Boulot ? Apéro !', 'Cœur avec les doigts'] },
    { id: 'pc-3d', nom: 'Porte-clés imprimé 3D', prix: 5, photo: 'porte-cles-renard', desc: 'Imprimé à l’atelier, mousqueton argenté.', choix: ['Renard', 'Feuille de monstera', 'Patte'] },
    { id: 'fleur', nom: 'Fleur imprimée 3D', prix: 3, photo: 'bar-fleurs', pos: '78% 22%', desc: 'À l’unité, pour composer votre bouquet.', choix: ['Tulipe', 'Rose'] },
    { id: 'vase', nom: 'Vase imprimé 3D', prix: 8, photo: 'bar-fleurs', pos: '40% 75%', desc: 'Pour accueillir vos fleurs imprimées.', choix: ['Blanc', 'Jaune', 'Orange'] },
  ];
  const ENVOI = 4.9, ENVOI_OFFERT = 40;

  // ---------- Configurateur ----------
  const etat = { article: 'body', police: 1, fond: 'blanc', encre: 'or' };
  const form = $('.config');
  const svg = $('.apercu-svg');
  const art = () => ARTICLES.find((a) => a.id === etat.article);

  $('.articles').innerHTML = ARTICLES.map((a) => `
    <button type="button" class="article" role="radio" aria-checked="false" data-id="${a.id}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONES[a.id]}"/></svg>
      ${a.court}<small>${a.prix ? 'dès ' + a.prix + ' €' : 'sur devis'}</small>
    </button>`).join('');
  $('.polices').innerHTML = POLICES.map((p) => `
    <button type="button" class="police" role="radio" aria-checked="false" data-n="${p.n}" style="font-family:${p.f};font-weight:${p.w || 400}">Léonie</button>`).join('');
  const pastilles = (ou, liste, table) => {
    $(`.pastilles[data-pour="${ou}"]`).innerHTML = liste.map((c) => `<button type="button" class="pastille" role="radio" aria-checked="false" aria-label="${c}" title="${c}" data-c="${c}" style="--c:${table[c]}"></button>`).join('');
  };
  pastilles('encre', Object.keys(ENCRES), ENCRES);

  function choisirArticle(id) {
    etat.article = id;
    const a = art();
    if (a.fonds.length && !a.fonds.includes(etat.fond)) etat.fond = a.fonds[0];
    pastilles('fond', a.fonds, FONDS);
    $('.couleurs-article').hidden = !a.fonds.length;
    $('.couleurs-article .mini-titre').textContent = a.couleurFond || 'Couleur de l’article';
    $('.ligne2').hidden = !a.deux;
    const t = form.texte;
    t.maxLength = a.max || 28;
    if (t.value.length > t.maxLength) t.value = t.value.slice(0, t.maxLength);
    $('.aide-texte').textContent = a.id === 'tetine' ? 'le prénom, 10 lettres maximum' : a.id === '3d' ? 'facultatif : un prénom sur le socle' : 'un prénom, un mot, une phrase courte';
    majChoix();
    dessiner();
  }
  function majChoix() {
    $$('.article').forEach((b) => b.setAttribute('aria-checked', b.dataset.id === etat.article));
    $$('.police').forEach((b) => b.setAttribute('aria-checked', +b.dataset.n === etat.police));
    $$('.pastilles[data-pour="fond"] .pastille').forEach((b) => b.setAttribute('aria-checked', b.dataset.c === etat.fond));
    $$('.pastilles[data-pour="encre"] .pastille').forEach((b) => b.setAttribute('aria-checked', b.dataset.c === etat.encre));
    const a = art();
    $('.apercu-nom').textContent = a.nom;
    $('.apercu-prix').textContent = a.prix ? 'dès ' + a.prix + ' €' : 'sur devis';
  }

  // ---------- Dessin de l'aperçu ----------
  const el = (tag, attrs = {}, parent = svg) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    parent.appendChild(n);
    return n;
  };
  function texte(contenu, x, y, largeur, taille, parent = svg) {
    if (!contenu) return;
    const p = POLICES.find((q) => q.n === etat.police);
    const t = el('text', { x, y, 'text-anchor': 'middle', 'dominant-baseline': 'middle', fill: ENCRES[etat.encre], 'font-family': p.f, 'font-weight': p.w || 400, 'font-size': taille * p.t }, parent);
    t.textContent = contenu;
    if (etat.encre === 'blanc' && ['blanc', 'transparent'].includes(etat.fond) && etat.article !== 'cadre') t.setAttribute('stroke', 'rgba(0,0,0,.18)');
    let fs = taille * p.t;
    try {
      while (t.getComputedTextLength() > largeur && fs > 9) { fs -= 1; t.setAttribute('font-size', fs); }
    } catch (e) { /* rendu hors écran */ }
    return t;
  }
  const contour = '#5b2840';
  function dessiner() {
    svg.innerHTML = '';
    const a = art();
    const l1 = form.texte.value.trim();
    const l2 = a.deux ? form.texte2.value.trim() : '';
    const fond = FONDS[etat.fond] || '#fff';
    const ombre = el('ellipse', { cx: 150, cy: 272, rx: 95, ry: 9, fill: 'rgba(91,40,64,.10)' });
    if (a.id === 'tee') {
      el('path', { d: 'M95 58l30-12q25 18 50 0l30 12 45 35-22 33-23-13v142H95V113l-23 13-22-33z', fill: fond, stroke: contour, 'stroke-width': 2, 'stroke-linejoin': 'round' });
      el('path', { d: 'M125 46q25 22 50 0', fill: 'none', stroke: contour, 'stroke-width': 2 });
      texte(l1, 150, l2 ? 135 : 150, 96, 34);
      texte(l2, 150, 172, 96, 16);
    } else if (a.id === 'body' || a.id === 'tenue') {
      el('path', { d: 'M112 52q38 22 76 0l25 15 27 36-22 21-18-13v88q0 25-20 40l-15 22h-30l-15-22q-20-15-20-40v-88l-18 13-22-21 27-36z', fill: fond, stroke: contour, 'stroke-width': 2, 'stroke-linejoin': 'round' });
      el('path', { d: 'M112 52q38 30 76 0', fill: 'none', stroke: contour, 'stroke-width': 2 });
      [[140, 254], [160, 254]].forEach(([x, y]) => el('circle', { cx: x, cy: y, r: 3, fill: contour, opacity: .5 }));
      if (a.id === 'tenue') {
        el('path', { d: 'M150 18v14M150 18a8 8 0 1 1 8-8', fill: 'none', stroke: '#b98b5e', 'stroke-width': 2.5, 'stroke-linecap': 'round' });
        el('path', { d: 'M112 52l38-20 38 20', fill: 'none', stroke: '#b98b5e', 'stroke-width': 2.5 });
      }
      texte(l1, 150, l2 ? 138 : 150, 86, 32);
      texte(l2, 150, 174, 86, 15);
    } else if (a.id === 'cadre') {
      ombre.setAttribute('cy', 268);
      el('rect', { x: 58, y: 34, width: 184, height: 228, rx: 4, fill: '#d8b48a', stroke: '#a77f55', 'stroke-width': 2 });
      el('rect', { x: 72, y: 48, width: 156, height: 200, fill: '#fffdf9' });
      el('circle', { cx: 140, cy: 92, r: 12, fill: 'none', stroke: '#c39a4c', 'stroke-width': 2.5 });
      el('circle', { cx: 158, cy: 92, r: 12, fill: 'none', stroke: '#c39a4c', 'stroke-width': 2.5 });
      texte(l1, 150, 145, 136, 30);
      texte(l2, 150, 188, 136, 18);
      el('path', { d: 'M150 226c-6-6-12-3-12 2 0 5 7 9 12 13 5-4 12-8 12-13 0-5-6-8-12-2z', fill: '#e05a5a' });
    } else if (a.id === 'pc') {
      el('circle', { cx: 150, cy: 44, r: 20, fill: 'none', stroke: '#9a9aa2', 'stroke-width': 5 });
      el('path', { d: 'M150 64v18', stroke: '#9a9aa2', 'stroke-width': 4 });
      el('circle', { cx: 150, cy: 170, r: 92, fill: fond, 'fill-opacity': etat.fond === 'transparent' ? .75 : 1, stroke: etat.fond === 'transparent' ? '#b9cfcc' : contour, 'stroke-width': 2 });
      el('circle', { cx: 150, cy: 92, r: 6, fill: '#fbf4ee', stroke: contour, 'stroke-width': 1.5 });
      texte(l1, 150, 172, 150, 36);
    } else if (a.id === 'tetine') {
      el('rect', { x: 14, y: 132, width: 40, height: 30, rx: 8, fill: '#d8b48a', stroke: '#a77f55', 'stroke-width': 2 });
      el('path', { d: 'M54 147q96 30 220-6', fill: 'none', stroke: '#c7b8b0', 'stroke-width': 2 });
      const lettres = [...(l1 || 'Léonie').toUpperCase()].slice(0, 10);
      const perles = ['o', 'o', ...lettres, 'o', 'o'];
      const n = perles.length, x0 = 70, x1 = 272, pas = (x1 - x0) / Math.max(n - 1, 1);
      const r = Math.min(13, pas / 2 + 1);
      perles.forEach((p, i) => {
        const x = x0 + i * pas, tt = (x - 54) / 220, y = 147 + 2 * tt * (1 - tt) * 30 - 6 * tt * tt;
        if (p === 'o') el('circle', { cx: x, cy: y, r, fill: fond, stroke: 'rgba(0,0,0,.12)' });
        else {
          el('rect', { x: x - r, y: y - r, width: r * 2, height: r * 2, rx: 4, fill: '#fff', stroke: 'rgba(0,0,0,.15)' });
          const t = el('text', { x, y: y + 1, 'text-anchor': 'middle', 'dominant-baseline': 'middle', fill: ENCRES[etat.encre] === '#ffffff' ? '#232023' : ENCRES[etat.encre], 'font-family': "'Fredoka', sans-serif", 'font-weight': 600, 'font-size': r * 1.2 });
          t.textContent = p;
        }
      });
      el('circle', { cx: 284, cy: 140, r: 10, fill: 'none', stroke: '#c7b8b0', 'stroke-width': 3 });
    } else if (a.id === 'minky') {
      const motif = el('pattern', { id: 'pois', width: 14, height: 14, patternUnits: 'userSpaceOnUse' }, el('defs'));
      el('circle', { cx: 7, cy: 7, r: 3, fill: 'rgba(0,0,0,.07)' }, motif);
      el('rect', { x: 44, y: 52, width: 212, height: 196, rx: 24, fill: fond, stroke: contour, 'stroke-width': 2 });
      el('rect', { x: 44, y: 52, width: 212, height: 196, rx: 24, fill: 'url(#pois)' });
      el('rect', { x: 54, y: 62, width: 192, height: 176, rx: 18, fill: 'none', stroke: 'rgba(91,40,64,.25)', 'stroke-dasharray': '4 5' });
      texte(l1, 150, l2 ? 138 : 150, 168, 40);
      texte(l2, 150, 182, 168, 18);
    } else {
      // Impression 3D : renard sur socle
      ombre.setAttribute('cy', 268);
      const f = (pts, c) => el('polygon', { points: pts, fill: c, stroke: '#fff', 'stroke-width': .6, 'stroke-linejoin': 'round' });
      f('92,40 128,98 104,112', '#b9532c'); f('208,40 172,98 196,112', '#b9532c');
      f('100,58 118,96 106,104', '#f3d1bf'); f('200,58 182,96 194,104', '#f3d1bf');
      f('104,112 128,98 150,104', '#e07a45'); f('196,112 172,98 150,104', '#d86d3a');
      f('104,112 150,104 120,150', '#cf6a3d'); f('196,112 150,104 180,150', '#c45f33');
      f('120,150 150,104 150,166', '#e98a52'); f('180,150 150,104 150,166', '#dc7a44');
      f('104,112 120,150 96,150', '#fbefe6'); f('196,112 180,150 204,150', '#f3e2d6');
      f('96,150 120,150 150,196', '#ffffff'); f('204,150 180,150 150,196', '#f5ebe3');
      f('120,150 150,166 150,196', '#f7ede6'); f('180,150 150,166 150,196', '#efe3da');
      f('142,186 158,186 150,198', '#2f2128');
      el('circle', { cx: 128, cy: 132, r: 4, fill: '#2f2128' }); el('circle', { cx: 172, cy: 132, r: 4, fill: '#2f2128' });
      el('path', { d: 'M86 212h128l10 40H76z', fill: '#e9dfd7', stroke: '#c9b8ad', 'stroke-width': 1.5, 'stroke-linejoin': 'round' });
      el('rect', { x: 76, y: 250, width: 148, height: 8, rx: 2, fill: '#d6c7bc' });
      if (l1) texte(l1, 150, 232, 118, 22);
    }
  }

  // ---------- Événements du configurateur ----------
  $('.articles').addEventListener('click', (e) => { const b = e.target.closest('.article'); if (b) choisirArticle(b.dataset.id); });
  $('.polices').addEventListener('click', (e) => { const b = e.target.closest('.police'); if (b) { etat.police = +b.dataset.n; majChoix(); dessiner(); } });
  $('.bloc-couleurs').addEventListener('click', (e) => {
    const b = e.target.closest('.pastille'); if (!b) return;
    etat[b.parentElement.dataset.pour] = b.dataset.c; majChoix(); dessiner();
  });
  form.texte.addEventListener('input', () => {
    const v = form.texte.value || 'Léonie';
    $$('.police').forEach((b) => { b.textContent = v.slice(0, 12); });
    dessiner();
  });
  form.texte2.addEventListener('input', dessiner);
  form.photo.addEventListener('change', () => {
    const f = form.photo.files[0], vue = $('.depot-vue');
    if (!f) { vue.hidden = true; return; }
    vue.src = URL.createObjectURL(f); vue.alt = 'Image ajoutée : ' + f.name; vue.hidden = false;
    $('.depot-zone b').textContent = f.name.length > 30 ? f.name.slice(0, 27) + '…' : f.name;
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const alerte = $('.config .alerte'), a = art();
    let msg = '';
    if (!form.nom.value.trim()) msg = 'Indiquez votre nom pour que l’on puisse vous répondre.';
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.value.trim())) msg = 'Indiquez une adresse e-mail valide : c’est là que vous recevrez le devis.';
    else if (a.id !== '3d' && !form.texte.value.trim()) msg = 'Écrivez le texte à personnaliser.';
    else if (a.id === '3d' && !form.precisions.value.trim() && !form.photo.files.length) msg = 'Décrivez votre idée ou ajoutez une image pour l’impression 3D.';
    alerte.textContent = msg; alerte.hidden = !msg;
    if (msg) return;
    ouvrirFenetre('Sur le vrai site, votre demande (article, texte, police, couleurs et image) arriverait directement chez Secrets de Foxy, par e-mail et sur le téléphone. Vous recevriez ensuite votre devis par e-mail.');
  });
  $$('[data-article]').forEach((b) => b.addEventListener('click', (e) => {
    e.preventDefault();
    choisirArticle(b.dataset.article);
    $('#atelier').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }));

  choisirArticle('body');
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(dessiner);

  // ---------- Boutique ----------
  $('#grille').innerHTML = STOCK.map((p) => `
    <article class="produit" data-id="${p.id}">
      <img src="photos/${p.photo}-720.webp" alt="${p.nom}" loading="lazy" ${p.pos ? `style="object-position:${p.pos}"` : ''}>
      <div class="produit-corps">
        <h3>${p.nom}</h3>
        <p>${p.desc}</p>
        <select aria-label="Choix pour ${p.nom}">${p.choix.map((c) => `<option>${c}</option>`).join('')}</select>
        <div class="produit-bas"><span class="prix">${euros(p.prix)}</span><button class="btn plein ajouter" type="button">Ajouter</button></div>
      </div>
    </article>`).join('');

  const CLE = 'foxy-panier-1';
  let panier = [];
  try { panier = JSON.parse(localStorage.getItem(CLE)) || []; } catch (e) { panier = []; }
  const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(panier)); } catch (e) { /* privé */ } };

  $('#grille').addEventListener('click', (e) => {
    const b = e.target.closest('.ajouter'); if (!b) return;
    const carte = b.closest('.produit'), p = STOCK.find((x) => x.id === carte.dataset.id), choix = $('select', carte).value;
    const ligne = panier.find((l) => l.id === p.id && l.choix === choix);
    if (ligne) ligne.q++; else panier.push({ id: p.id, choix, q: 1 });
    sauver(); rendrePanier(); toast(p.nom + ' ajouté au panier');
  });

  const tiroir = $('.tiroir'), voile = $('.voile'), cmd = $('.commande');
  const ouvrir = () => { tiroir.classList.add('ouvert'); tiroir.setAttribute('aria-hidden', 'false'); voile.hidden = false; $('.fermer').focus(); };
  const fermer = () => { tiroir.classList.remove('ouvert'); tiroir.setAttribute('aria-hidden', 'true'); voile.hidden = true; };
  $('.btn-panier').addEventListener('click', ouvrir);
  $('.fermer').addEventListener('click', fermer);
  voile.addEventListener('click', fermer);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { fermer(); $('.fenetre').hidden = true; } });

  function totaux() {
    const articles = panier.reduce((s, l) => s + STOCK.find((p) => p.id === l.id).prix * l.q, 0);
    const envoi = cmd.mode.value === 'envoi';
    const livraison = envoi ? (articles >= ENVOI_OFFERT ? 0 : ENVOI) : 0;
    return { articles, livraison, total: articles + livraison };
  }
  function rendrePanier() {
    const n = panier.reduce((s, l) => s + l.q, 0);
    $('.compte').textContent = n; $('.compte').hidden = !n;
    $('.lignes').innerHTML = panier.map((l, i) => {
      const p = STOCK.find((x) => x.id === l.id);
      return `<li class="art"><img src="photos/${p.photo}-720.webp" alt="" ${p.pos ? `style="object-position:${p.pos}"` : ''}><div><b>${p.nom}</b><small>${l.choix} · ${euros(p.prix)}</small></div>
        <div class="qte-btns"><button type="button" data-i="${i}" data-d="-1" aria-label="Retirer un">−</button><span>${l.q}</span><button type="button" data-i="${i}" data-d="1" aria-label="Ajouter un">+</button></div></li>`;
    }).join('');
    $('.vide').hidden = !!n; cmd.hidden = !n;
    const t = totaux();
    $('.t-articles').textContent = euros(t.articles);
    $('.t-livraison').textContent = t.livraison ? euros(t.livraison) : 'Gratuit';
    $('.t-total').textContent = euros(t.total);
  }
  $('.lignes').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-i]'); if (!b) return;
    const l = panier[+b.dataset.i]; l.q += +b.dataset.d;
    if (l.q < 1) panier.splice(+b.dataset.i, 1);
    sauver(); rendrePanier();
  });
  cmd.addEventListener('change', (e) => {
    if (e.target.name === 'mode') { $('.si-envoi').hidden = cmd.mode.value !== 'envoi'; rendrePanier(); }
  });
  cmd.addEventListener('submit', (e) => {
    e.preventDefault();
    const alerte = $('.commande .alerte');
    let msg = '';
    if (!cmd.nom.value.trim()) msg = 'Indiquez votre nom.';
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cmd.email.value.trim())) msg = 'Indiquez une adresse e-mail valide pour recevoir la confirmation.';
    else if (cmd.mode.value === 'envoi' && cmd.adresse.value.trim().length < 8) msg = 'Indiquez l’adresse complète pour l’envoi.';
    alerte.textContent = msg; alerte.hidden = !msg;
    if (msg) return;
    ouvrirFenetre('Sur le vrai site, votre client paierait ici par carte, puis vous recevriez la commande par e-mail et sur votre téléphone.');
  });

  // ---------- Fenêtre et toast ----------
  function ouvrirFenetre(txt) { $('.fenetre-texte').textContent = txt; $('.fenetre').hidden = false; $('.fenetre button').focus(); }
  $('.fenetre button').addEventListener('click', () => { $('.fenetre').hidden = true; });
  $('.fenetre').addEventListener('click', (e) => { if (e.target.classList.contains('fenetre')) e.currentTarget.hidden = true; });
  let minuteur;
  function toast(t) { const el2 = $('.toast'); el2.textContent = t; el2.classList.add('vu'); clearTimeout(minuteur); minuteur = setTimeout(() => el2.classList.remove('vu'), 2200); }

  rendrePanier();

  // ---------- Défilement des photos du haut de page ----------
  const vues = $$('.defile img'), legende = $('.hero-photo figcaption');
  let iv = 0;
  if (vues.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(() => {
      if (document.hidden) return;
      vues[iv].classList.remove('vue');
      iv = (iv + 1) % vues.length;
      vues[iv].classList.add('vue');
      legende.classList.add('change');
      setTimeout(() => { legende.textContent = vues[iv].dataset.legende; legende.classList.remove('change'); }, 350);
    }, 2000);
    setTimeout(() => vues.forEach((v) => { v.loading = 'eager'; }), 1200);
  }
})();
