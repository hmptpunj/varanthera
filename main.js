(() => {
const { teams, people, kegiatan } = window.KABINET, ORN = window.ORN;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const akar = document.documentElement, HP = akar.classList.contains('hp'), tegakMQ = matchMedia('(orientation: portrait)');
const nunggu = () => HP && tegakMQ.matches && !akar.classList.contains('tegak');
const halus = matchMedia('(hover: hover) and (pointer: fine)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const esc = (s) => s.replace(/&/g, '&amp;');
if (RM) document.documentElement.classList.add('rm');
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

/* ---------- huruf stiker ---------- */
function stiker(node, teks = node.dataset.stk) {
  const huruf = [...teks].map(c => c === ' ' ? ' ' : `<i>${esc(c)}</i>`).join('');
  node.innerHTML = `<span class="sr">${esc(teks)}</span><i class="b" aria-hidden="true">${huruf}</i><i class="f" aria-hidden="true">${huruf}</i>`;
  const b = $$('.b>i', node), f = $$('.f>i', node);
  node.huruf = b.map((x, i) => [x, f[i]]);
  return node;
}
const stk = (teks, cls = 'stk-hot') => `<span class="stk ${cls}" data-stk="${esc(teks)}"></span>`;

/* ---------- ornamen dari Figma ---------- */
// orn(nama, kiri%, atas%, lebar vw, warna, putar)
// coretan oranye dari Figma, jadi garis tengah supaya bisa digores dengan ujung bulat
const CORET = '<path d="M-200 360C-12 193 128 162 181 178C210 187 214 200 211 213C205 240 178 275 164 295C140 327 118 352 114 380C111 396 113 402 115 404C128 412 170 394 252 358L275 348C340 320 375 318 386 329C397 342 385 370 364 408C350 432 350 448 358 457C380 474 440 445 487 405" pathLength="1000" fill="none" stroke="currentColor" stroke-width="56" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1000 1200"/>';
const orn = (n, x, y, w, c, r = 0, cls = '') => `<svg class="orn ${cls}" viewBox="${ORN[n][0]}" aria-hidden="true" style="left:${x}%;top:${y}%;width:${w}vw;color:${c};rotate:${r}deg">${n === 'coret' ? CORET : `<path d="${ORN[n][1]}" fill="currentColor"/>`}</svg>`;
const PUTIH = '#fff', OREN = '#ff8a00', KUNING = '#ffd02e', BIRU = '#2e8fe0';
const HIAS = {
  hero: orn('pusar', -3, -6, 15, PUTIH) + orn('gelombang', 88, 70, 13, PUTIH, 14) + orn('coret', 76, -9, 30, OREN, 12) + orn('coret', -13, 62, 30, OREN, -8) + orn('pegas', 12, 40, 6.5, PUTIH, -8) + orn('pegas', 82, 36, 6.5, PUTIH, 10) + orn('bintang', 27, 17, 3, PUTIH, 0, 'kelip') + orn('bintang', 70, 24, 2.2, PUTIH, 0, 'kelip') + orn('bintang', 9, 27, 2, KUNING, 0, 'kelip') + orn('bintang', 91, 55, 2.8, KUNING, 0, 'kelip'),
  peta: orn('coret', -10, 8, 32, OREN, -6) + orn('coret', 80, 44, 30, OREN, 24) + orn('pusar', 84, 4, 10, BIRU) + orn('keriting', 3, 52, 9, BIRU) + orn('bintang', 24, 24, 2.6, OREN, 0, 'kelip') + orn('bintang', 74, 30, 2.2, BIRU, 0, 'kelip'),
  bpi: orn('gelombang', 90, 7, 13, PUTIH, 10) + orn('pusar', -4, 30, 15, PUTIH) + orn('bintang', 46, 5, 2.8, KUNING, 0, 'kelip') + orn('bintang', 12, 47, 2.4, PUTIH, 0, 'kelip') + orn('bintang', 84, 41, 3, KUNING, 0, 'kelip') + orn('keriting', 86, 55, 10, PUTIH, 16) + orn('lilit', 4, 72, 7, KUNING),
  intel: orn('coret', 72, 2, 34, OREN, 10) + orn('coret', -14, 17, 36, OREN, -14) + orn('tulis', 6, 6, 9, BIRU, -10) + orn('siput', 88, 34, 7, BIRU) + orn('bintang', 20, 22, 2.6, OREN, 0, 'kelip') + orn('hati', 5, 60, 5, OREN, -12) + orn('bintang', 90, 70, 3, BIRU, 0, 'kelip'),
  medinfo: orn('petir', 90, 6, 9, PUTIH) + orn('tulis', 44, 8, 8, KUNING, -6) + orn('siput', -2, 78, 10, PUTIH) + orn('bintang', 70, 12, 2.4, PUTIH, 0, 'kelip') + orn('bintang', 95, 60, 2.8, KUNING, 0, 'kelip'),
  kemas: orn('klip', 3, 4, 7, OREN, 10) + orn('tangga', 90, 9, 8, BIRU) + orn('centang', 1, 46, 6, BIRU, -8) + orn('coret', 82, 58, 30, KUNING, 14) + orn('tulis', 90, 84, 8, OREN),
  kewiru: orn('pusar', 88, 9, 13, PUTIH) + orn('zig', 3, 7, 11, '#b32100', -10) + orn('bintang', 47, 13, 3, PUTIH, 0, 'kelip') + orn('keriting', -1, 58, 9, PUTIH, -16) + orn('bintang', 94, 66, 3, PUTIH, 0, 'kelip'),
  mikat: orn('ayun', 30, 15, 6, KUNING, -8) + orn('gelombang', 90, 4, 11, OREN) + orn('bintang', 38, 5, 2.6, PUTIH, 0, 'kelip') + orn('bintang', 78, 12, 2, KUNING, 0, 'kelip'),
  keg: orn('coret', -12, 5, 34, OREN, -10) + orn('pusar', 86, 3, 11, BIRU) + orn('coret', 80, 72, 34, KUNING, 18) + orn('keriting', 2, 84, 9, BIRU),
  arah: orn('pusar', 86, 3, 14, '#37b3e5') + orn('coret', -14, 26, 30, OREN, -12) + orn('bintang', 80, 26, 2.6, KUNING, 0, 'kelip') + orn('pegas', 88, 38, 7, PUTIH) + orn('bintang', 8, 56, 2.4, PUTIH, 0, 'kelip'),
  kaki: orn('gelombang', 1, 12, 12, PUTIH, -6) + orn('coret', 80, 26, 30, OREN, 10) + orn('pusar', -4, 66, 13, PUTIH),
};

/* ---------- potongan yang dipakai ulang ---------- */
const FOTO = { sekben: 1.2354, intel: 1.3964, medinfo: 1.5776, kemas: 1.9068, kewiru: 1.3433, mikat: 1.5707 };
const pop = (k, alt) => `<figure class="pop" data-k="${k}" style="aspect-ratio:${FOTO[k]}"><div class="pop-bing"><img src="assets/tim/${k}-foto.webp" alt="" loading="lazy"></div><div class="pop-jendela"><img src="assets/tim/${k}-cut.webp" alt="Foto bersama ${esc(alt)}" loading="lazy"></div></figure>`;
const orang = (p, cls = '') => `<button type="button" class="orang ${cls}" data-id="${p.id}" aria-label="${p.name}, ${p.role}">
  <span class="orang-foto"><span class="orang-badan"><img class="pa" src="assets/orang/${p.id}-a.webp" alt="" loading="lazy" style="aspect-ratio:${p.ar}"><img class="pb" src="assets/orang/${p.id}-b.webp" alt="" loading="lazy" style="aspect-ratio:${p.br}"></span></span>
  <span class="orang-teks"><b>${p.name}</b><span>${p.role}</span><small>TPers ${p.year}</small></span></button>`;
const anggota = (id, div) => people.filter(p => p.dept === id && (div === undefined || p.div === div));
const par = (t) => t.desc.map(d => `<p>${esc(d)}</p>`).join('');
const semua = (l, cls) => l.map(p => orang(p, cls)).join('');

/* ---------- tiap tim punya alurnya sendiri ---------- */
const ALUR = {
  // BPI: tangga kepemimpinan, turun dari ketua ke sekretaris dan bendahara
  bpi: (t) => { const o = anggota('bpi'); return `
    <div class="bpi-buka"><div class="teks"><h2>${stk('BPI')}</h2><h3>${t.name}</h3>${par(t)}</div><div class="bpi-satu"><i class="lengkung"></i>${orang(o[0], 'ketua')}</div></div>
    <div class="bpi-tangga"><svg class="pita bpi-pita" aria-hidden="true"></svg>
      <div class="bpi-dua"><div class="pasang"><h4>Sekretaris</h4>${semua(o.slice(1, 3))}</div>${pop('sekben', 'Sekretaris dan Bendahara')}<div class="pasang"><h4>Bendahara</h4>${semua(o.slice(3, 5))}</div></div>
    </div>`; },
  // Intel: ngurus orang, jadi semua digantung sebagai kartu anggota
  intel: (t) => { const o = anggota('intel'), l = [o[1], o[2], o[0], ...o.slice(3)]; return `
    <div class="intel-buka"><h2>${stk('Intel')}</h2>${pop('intel', 'Departemen Internal')}</div>
    <div class="intel-teks"><h3>Departemen ${t.name}</h3>${par(t)}</div>
    <div class="gantung"><i class="kawat"></i>${l.map((p, i) => `<div class="tanda ${i > 4 ? 'bawah' : ''}" style="grid-column:${i > 4 ? (i - 5) * 2 + 2 : i * 2 + 1}/span 2;grid-row:${i > 4 ? 2 : 1}"><i class="tali"></i>${orang(p, p.role.startsWith('Kepala') ? 'utama' : '')}</div>`).join('')}</div>`; },
  // Medinfo: feed media sosial yang digeser ke samping
  medinfo: (t) => { const pos = (p) => `<article class="pos"><header><img src="assets/ornamen/logo.svg" alt=""><b>hmptpunj</b><span>${p.div || 'Medinfo'}</span></header>${orang(p)}<svg class="suka" viewBox="${ORN.hati[0]}" aria-hidden="true"><path d="${ORN.hati[1]}" fill="currentColor"/></svg></article>`;
    return `<div class="panggung"><div class="kotak"></div><div class="trek">
      <div class="med-buka"><div class="teks"><h2>${stk('Medinfo')}</h2><h3>${esc(t.name)}</h3>${par(t)}</div>${pop('medinfo', 'Departemen Media & Informasi')}</div>
      ${anggota('medinfo', '').map(pos).join('')}
      ${['Desain Kreatif', 'Sosial Publikasi'].map(d => `<h3 class="med-div"><span>Divisi</span>${d}</h3>${anggota('medinfo', d).map(pos).join('')}`).join('')}
    </div><div class="med-titik" aria-hidden="true">${anggota('medinfo').map(() => '<i></i>').join('')}</div></div>`; },
  // Kemas: map berkas yang saling menumpuk
  kemas: (t) => `
    <div class="map m0" style="--i:0"><div class="map-tab">Kemas</div><div class="map-isi map-satu"><div class="kertas"></div><div class="teks"><h2>${stk('Kemas')}</h2><h3>Departemen ${t.name}</h3>${par(t)}</div>${pop('kemas', 'Departemen Kemahasiswaan')}${orang(anggota('kemas', '')[0])}</div></div>
    ${['Keilmuan', 'Advokasi'].map((d, i) => `<div class="map m${i + 1}" style="--i:${i + 1}"><div class="map-tab">Divisi ${d}</div><div class="map-isi"><div class="kertas"></div><div class="jajar">${semua(anggota('kemas', d))}</div></div></div>`).join('')}<div class="map-akhir"></div>`,
  // Kewiru: deretan toko, pintunya digulung naik
  kewiru: (t) => { const toko = (n, l, c) => `<div class="toko ${c}"><h3 class="papan">${n}</h3><div class="tenda"></div><div class="etalase"><div class="jajar">${semua(l)}</div><div class="rolling"></div></div></div>`;
    return `<div class="pita-jalan" aria-hidden="true"><div>${`<span>Kewirausahaan</span><svg viewBox="${ORN.bintang[0]}"><path d="${ORN.bintang[1]}" fill="currentColor"/></svg><span>Promosi Kreatif</span><svg viewBox="${ORN.bintang[0]}"><path d="${ORN.bintang[1]}" fill="currentColor"/></svg><span>Perdagangan</span><svg viewBox="${ORN.bintang[0]}"><path d="${ORN.bintang[1]}" fill="currentColor"/></svg>`.repeat(4)}</div></div>
    <div class="kew-buka">${pop('kewiru', 'Departemen Kewirausahaan')}<div class="teks"><h2>${stk('Kewiru', 'stk-blue')}</h2><h3>Departemen ${t.name}</h3>${par(t)}</div></div>
    <div class="pasar">${toko('Kepala Departemen', anggota('kewiru', ''), 'satu')}${toko('Divisi Perdagangan', anggota('kewiru', 'Perdagangan'), 'empat')}${toko('Divisi Promosi Kreatif', anggota('kewiru', 'Promosi Kreatif'), 'lima')}</div>`; },
  // Mikat: panggung seni yang disapu bola jadi lapangan
  mikat: (t) => `
    <div class="mik-buka"><div class="teks"><h2>${stk('Mikat')}</h2><h3>Departemen ${esc(t.name)}</h3>${par(t)}</div>${pop('mikat', 'Departemen Minat & Bakat')}${semua(anggota('mikat', ''))}</div>
    <div class="mik-pin"><div class="panggung">
      <div class="seni"><i class="sorot"></i><i class="sorot"></i><i class="sorot"></i>${orn('ayun', 5, 18, 8, KUNING, -8) + orn('gelombang', 87, 16, 9, OREN)}<h3>${stk('Kesenian')}</h3><div class="jajar">${semua(anggota('mikat', 'Kesenian'))}</div></div>
      <div class="raga"><svg class="garis" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="7" opacity=".55"><path d="M60 130H1540V960H60ZM800 130V900"/><circle cx="800" cy="520" r="210"/><path d="M60 330H300V730H60M1540 330H1300V730H1540"/></g></svg><h3>${stk('Keolahragaan')}</h3><div class="jajar">${semua(anggota('mikat', 'Keolahragaan'))}</div>
        <img class="alat raket" src="assets/ornamen/raket.svg" alt=""><img class="alat kok" src="assets/ornamen/kok.svg" alt=""><img class="alat bola8" src="assets/ornamen/bola-8.svg" alt=""></div>
      <img class="bola" src="assets/ornamen/futsal.svg" alt=""></div></div>`,
};

const petaMap = $('#petaMap'), wadah = $('#teams'), tabs = $('#tabs');
teams.forEach(t => {
  petaMap.append(el(`<a class="simpul" href="#${t.id}" data-tim="${t.id}">
    <div class="simpul-foto"><div class="simpul-alas"></div><div class="simpul-jendela"><img src="assets/tim/${t.id}-mini.webp" alt="" loading="lazy"></div></div>
    ${stk(t.nick)}<b>${t.id === 'bpi' ? esc(t.name) : 'Departemen ' + esc(t.name)}</b><small>${t.divs.map(esc).join('<br>')}</small></a>`));
  tabs.append(el(`<a href="#${t.id}">${t.nick}</a>`));
  wadah.append(el(`<section class="tim t-${t.id}" id="${t.id}" data-tim="${t.id}" aria-label="${esc(t.name)}"><div class="latar" data-latar="${t.id}"></div>${ALUR[t.id](t)}</section>`));
});
$('#heroHias').innerHTML = HIAS.hero;
$$('[data-latar]').forEach(n => { n.innerHTML = '<div class="kotak"></div>' + HIAS[n.dataset.latar]; });

{ const m = $('.t-medinfo'); $('.panggung', m).prepend($('.latar', m)); $('.latar .kotak', m).remove(); }

/* kegiatan: dokumentasi asli dari Figma, sisanya poster */
const DOK = { pdo: ['pdo', 4256], nexus: ['stuban', 4255], esc: ['esc', 4255], pkkmb: ['pkkmb', 5471], tpc: ['tpc', 2850] };
const kg = (id) => kegiatan.find(k => k.id === id);
$('#kegIsi').innerHTML = Object.entries(DOK).map(([id, [f, w]]) => { const k = kg(id); return `<article class="dok"><div class="dok-layar"><img src="assets/dok/${f}.webp" alt="Dokumentasi ${esc(k.name)}" loading="lazy" style="aspect-ratio:${w}/760"></div><div class="dok-teks"><h3>${esc(k.name)}</h3><p>${esc(k.text)}</p></div></article>`; }).join('') +
  `<div class="poster-dua">${kegiatan.filter(k => !DOK[k.id]).map(k => `<article class="poster"><div class="poster-kertas"><img src="assets/kegiatan/${k.id}.webp" alt="Poster ${esc(k.name)}" loading="lazy"></div><div><h3>${esc(k.name)}</h3><p>${esc(k.text)}</p></div></article>`).join('')}</div>`;

const filoLogo = $('#filoLogo');
filoLogo.append($('#heroLogo').cloneNode(true)); filoLogo.firstChild.removeAttribute('id'); filoLogo.firstChild.setAttribute('class', '');
const visi = $('#visiText'); visi.innerHTML = visi.textContent.split(' ').map(w => `<span>${w}</span>`).join(' ');
$$('[data-stk]').forEach(n => stiker(n));

/* ---------- scroll halus ---------- */
let lenis = null;
if (!RM) {
  lenis = new Lenis({ lerp: 0.075, wheelMultiplier: 0.85, touchMultiplier: 1.4 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const pergi = (hash) => {
  const n = hash === '#top' ? 0 : $(hash); if (n === null) return;
  lenis ? lenis.scrollTo(n, { duration: 2.2, easing: t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2 }) : (n === 0 ? scrollTo(0, 0) : n.scrollIntoView());
};
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  e.preventDefault(); pergi(a.getAttribute('href')); history.replaceState(null, '', a.getAttribute('href'));
});
/* ---------- pita: satu titik lalu bercabang, digores mengikuti scroll ---------- */
// asal {x, y}, tujuan [{x, y}] urut dari kiri ke kanan, w = tebal goresan
function pita(svg, asal, tujuan, w) {
  const id = 'gp' + w, xs = tujuan.map(t => t.x);
  const L = tujuan.map(t => { const h = t.y - asal.y, k = Math.min(.64, .5 + Math.abs(t.x - asal.x) / h * .05);
    return `M${asal.x} ${asal.y}C${asal.x} ${asal.y + h * k} ${t.x} ${t.y - h * k} ${t.x} ${t.y}`; });
  svg.innerHTML = `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${Math.min(...xs)}" y1="0" x2="${Math.max(...xs)}" y2="0"><stop offset="0" stop-color="#ff3d00"/><stop offset=".5" stop-color="#ff9500"/><stop offset="1" stop-color="#ffc400"/></linearGradient></defs>` +
    L.map(d => `<path class="alir" d="${d}" pathLength="1000" fill="none" stroke="url(#${id})" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="1000 1200" stroke-dashoffset="${RM ? 0 : 1060}"/>`).join('');
  return $$('.alir', svg);
}

/* ---------- pembuka ---------- */
const crowd = $('#crowd');
const urut = [...people].sort((a, b) => (a.id.charCodeAt(1) * 7 + a.id.length * 13) % 17 - (b.id.charCodeAt(1) * 7 + b.id.length * 13) % 17);
{ const h = urut.findIndex(p => p.id === 'hafiz'); urut.push(...urut.splice(h, 1)); }
const kepala = urut.map(p => { const b = el(`<button type="button" tabindex="-1" data-id="${p.id}" aria-label="${p.name}"><img src="assets/orang/${p.id}-s.webp" alt="" decoding="async"></button>`); crowd.append(b); return b; });
const acak = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
let heroTL;
function pembuka() {
  if (RM) return;
  heroTL && (heroTL.scrollTrigger.kill(), heroTL.progress(0).kill());
  const ukurL = el('<i style="position:absolute;height:100lvh"></i>'); if (HP) document.body.append(ukurL);
  const vw = innerWidth, vh = Math.max($('.hero-stage').clientHeight, ukurL.offsetHeight), N = kepala.length; ukurL.remove();
  let best = null;
  for (let r = 3; r <= 8; r++) { const c = Math.ceil(N / r), jarak = vw / (c - .7), w = jarak * 1.62, h = w / .56, tot = h * (1 + .58 * (r - 1)); const d = Math.abs(tot - vh * .98); if (!best || d < best.d) best = { d, r, c, jarak, h }; }
  const { r, c, jarak, h } = best, atas = Math.max(vh * .1, vh * 1.04 - h * (1 + .58 * (r - 1)));
  const tl = heroTL = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: 1.1 } });
  // judul dan logo pecah: beragam
  const V = $('#heroTitle .stk-hot').huruf, K = $('#heroTitle .stk-blue').huruf;
  V.forEach((p, i) => tl.fromTo(p, { y: 0, x: 0, rotation: 0 }, { x: (i - 4.5) * vw * .07, y: -vh * (.75 + acak(i, 1) * .5), rotation: (acak(i, 2) - .5) * 90, ease: 'power2.in', duration: .3, immediateRender: false }, .03 + acak(i, 3) * .05));
  K.forEach((p, i) => tl.fromTo(p, { y: 0, x: 0, rotation: 0 }, { x: (i - 3) * vw * .09, y: -vh * .9, rotation: (acak(i, 4) - .5) * 120, ease: 'power2.in', duration: .26, immediateRender: false }, .02 + i * .006));
  tl.to('#heroTitle .plate', { y: vh * .7, rotation: 14, ease: 'power2.in', duration: .24 }, .03);
  $$('#heroLogo .piece').forEach((p, i) => { const a = i / 10 * Math.PI * 2 + .6; tl.fromTo(p, { x: 0, y: 0, rotation: 0 }, { immediateRender: false, x: Math.cos(a) * 1900, y: Math.sin(a) * 1500 - 700, rotation: (acak(i, 5) - .5) * 260, ease: 'power2.in', duration: .32 }, .05 + acak(i, 6) * .04); });
  tl.to('#hint', { opacity: 0, duration: .04 }, 0);
  tl.to('#heroRays', { rotation: 60, duration: 1 }, 0);
  // orang-orang berdatangan: satukan
  kepala.forEach((b, i) => {
    const row = Math.floor(i / c), isi = Math.min(c, N - row * c), k = i - row * c, w = h * people.find(p => p.id === b.dataset.id).ar;
    const x = vw / 2 + (k - (isi - 1) / 2 + (row % 2 ? .22 : -.22)) * jarak - w / 2, y = atas + row * h * .58 + (acak(i, 7) - .5) * h * .07;
    gsap.set(b, { width: w, height: h, zIndex: row + 1 });
    const sisi = acak(i, 8) * Math.PI * 2;
    tl.fromTo(b, { x: x + Math.cos(sisi) * vw * .95, y: vh * (1.08 + acak(i, 9) * .8) + h, rotation: (acak(i, 10) - .5) * 110, scale: .7 + acak(i, 11) * 1.1 }, { x, y, rotation: 0, scale: 1, ease: 'power3.out', duration: .4 }, .15 + row * .035 + acak(i, 12) * .13);
  });
  // slogan
  tl.fromTo('#crowdTint', { opacity: 0 }, { opacity: 1, duration: .1 }, .68);
  $$('#motto .stk').forEach((s, j) => s.huruf.forEach((p, i) => tl.fromTo(p, { yPercent: 160, rotation: (acak(i, 13 + j) - .5) * 70, scale: 0 }, { yPercent: 0, rotation: 0, scale: 1, ease: 'back.out(1.8)', duration: .1 }, .68 + j * .06 + i * .005)));
  tl.to(crowd, { scale: 1.07, transformOrigin: '50% 80%', duration: .3 }, .7);
  tl.to({}, { duration: .05 }, .95);
}
function sambutan() {
  if (RM || scrollY > 40) return;
  const g = gsap.timeline();
  $$('#heroLogo .piece').forEach((p, i) => { const a = i / 10 * Math.PI * 2; g.from(p, { x: Math.cos(a) * 760, y: Math.sin(a) * 640, rotation: (acak(i, 20) - .5) * 300, scale: .2, opacity: 0, duration: 1.7, ease: 'power4.out' }, i * .05); });
  const huruf = [...$('#heroTitle .stk-blue').huruf, ...$('#heroTitle .stk-hot').huruf];
  huruf.forEach((p, i) => g.from(p, { yPercent: 130, scale: 0, rotation: (acak(i, 21) - .5) * 50, duration: .9, ease: 'back.out(1.9)' }, .85 + i * .035));
  g.from('#heroTitle .plate', { yPercent: -100, opacity: 0, duration: .6, ease: 'back.out(1.6)' }, 1.7).from('#hint', { opacity: 0, duration: .5 }, 2.1);
  return g;
}

/* ---------- peta struktur ---------- */
let petaST;
function gambarPeta() {
  petaST && (petaST.scrollTrigger.kill(), petaST.kill());
  const svg = $('#petaPita'), k0 = petaMap.getBoundingClientRect(), S = $$('.simpul', petaMap);
  svg.removeAttribute('viewBox');
  const a = S[0].getBoundingClientRect(), ax = a.left - k0.left + a.width / 2, ay = a.bottom - k0.top + 14;
  const ps = pita(svg, { x: ax, y: ay }, S.slice(1).map(s => { const b = s.getBoundingClientRect(); return { x: b.left - k0.left + b.width / 2, y: b.top - k0.top + 64 }; }), 15);
  if (!RM) petaST = gsap.timeline({ scrollTrigger: { trigger: S[0], start: 'bottom 88%', end: 'bottom 22%', scrub: 1.2 } }).to(ps, { strokeDashoffset: 0, ease: 'none', duration: 1 });
}
if (!RM) $$('.simpul').forEach((s, i) => gsap.from([$('.simpul-jendela img', s)], { yPercent: 105, duration: 1.1, ease: 'power4.out', delay: i ? (i - 1) * .09 : 0, scrollTrigger: { trigger: s, start: 'top 78%' }, clearProps: 'transform' }));

/* ---------- gerak bersama: ornamen, foto yang keluar bingkai ---------- */
if (!RM) $$('.latar .orn').forEach((o, i) => {
  if (o.classList.contains('kelip')) return;
  const besar = o.style.width.replace('vw', '') > 20, st = { trigger: o, start: 'top bottom', end: 'bottom top', scrub: 1.2 };
  if (besar) gsap.fromTo($('path', o), { strokeDashoffset: parseFloat(o.style.left) > 50 ? -1060 : 1060 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { ...st, end: 'top 25%' } });
  else gsap.fromTo(o, { y: 70 + acak(i, 50) * 60, rotation: -22 }, { y: -70 - acak(i, 51) * 60, rotation: 22, ease: 'none', scrollTrigger: st });
});
const pops = $$('.pop').map(n => ({ n, bing: $('.pop-bing', n), foto: $('.pop-bing img', n), cut: $('.pop-jendela img', n) }));
if (!RM) pops.forEach(p => {
  const datar = p.n.closest('.trek'); // di feed Medinfo foto ikut geser ke samping, jadi pakai titik mulai panggungnya
  const tl = gsap.timeline({ scrollTrigger: { trigger: datar ? '.t-medinfo' : p.n, start: datar ? 'top 80%' : 'top 88%', end: datar ? 'top 5%' : 'top 30%', scrub: 1 } });
  tl.fromTo(p.bing, { clipPath: 'inset(60% 18% 0% 18% round 40px)' }, { clipPath: 'inset(-12% -10% -26% -10% round 28px)', ease: 'power2.out', duration: .7 }, 0).fromTo(p.n, { '--bayang': 0 }, { '--bayang': 1, duration: .4 }, .3)
    .fromTo(p.foto, { scale: 1.18 }, { scale: 1, duration: 1, ease: 'none' }, 0)
    .fromTo(p.cut, { yPercent: 70 }, { yPercent: 0, duration: .8, ease: 'power3.out' }, .2);
  p.st = ScrollTrigger.create({ trigger: p.n, start: 'top bottom', end: 'bottom top' });
});
const badan = (r) => $$('.orang-badan', r);
const naik = (r, st, o = {}) => gsap.fromTo(badan(r), { yPercent: 104, rotation: o.miring || 0 }, { yPercent: 0, rotation: 0, ease: 'power3.out', stagger: o.jeda ?? .12, scrollTrigger: { trigger: r, scrub: 1, ...st } });

/* ---------- gerak khas tiap tim ---------- */
let hidup = [];
const catat = (a) => { hidup.push(a); return a; };
let medTulis = null, kemasST = null, medST = null, mikST = null;
function gerakTim() {
  hidup.forEach(a => { a.scrollTrigger && a.scrollTrigger.kill(); a.kill && a.kill(); }); hidup = [];
  const vw = innerWidth, vh = innerHeight;

  // BPI: pita mengalir dari foto ketua, bercabang ke tiap pasangan
  { const w = $('.bpi-tangga'), k = w.getBoundingClientRect(), svg = $('.bpi-pita'), kot = (n) => { const r = n.getBoundingClientRect(); return { x: r.left - k.left + r.width / 2, y: r.top - k.top, b: r.bottom - k.top }; };
    const a = kot($('.bpi-satu')), L = $$('.bpi-dua h4').map(kot), m = kot($('.bpi-dua .pop'));
    svg.removeAttribute('viewBox');
    const ps = pita(svg, { x: a.x, y: a.b - 40 }, [{ x: L[0].x, y: L[0].y + 14 }, { x: m.x, y: m.y + (m.b - m.y) * .4 }, { x: L[1].x, y: L[1].y + 14 }], 18);
    if (!RM) {
      catat(gsap.timeline({ scrollTrigger: { trigger: w, start: 'top 92%', end: () => '+=' + (L[0].y + vh * .12), scrub: 1.2 } }).to(ps, { strokeDashoffset: 0, duration: 1, ease: 'none' }));
      catat(naik($('.bpi-satu'), { start: 'top 75%', end: 'top 15%' })); $$('.pasang').forEach(p => catat(naik(p, { start: 'top 80%', end: 'top 32%' })));
    } }
  if (RM) return;

  // Medinfo: feed digeser
  { const sec = $('.t-medinfo'), pg = $('.panggung', sec), trek = $('.trek', sec), pos = $$('.pos', sec), ttk = $$('.med-titik i', sec); gsap.set(trek, { x: 0 }); gsap.set(pos, { clearProps: 'transform' });
    const jarak = trek.scrollWidth - vw, xs = pos.map(p => p.offsetLeft + p.offsetWidth / 2);
    sec.style.height = pg.clientHeight + jarak * 1.05 + 'px';
    const tulis = (x) => { gsap.set(trek, { x: -x }); let di = -1, jd = 1e9;
      pos.forEach((p, i) => { const d = (xs[i] - x - vw / 2) / vw, a = clamp(Math.abs(d) * 1.7); p.style.transform = `perspective(1100px) rotateY(${clamp(d * -46, -26, 26).toFixed(2)}deg) scale(${(1.05 - a * .16).toFixed(3)})`; if (Math.abs(d) < jd) { jd = Math.abs(d); di = i; } });
      if (jd > .16) di = -1; pos.forEach((p, i) => p.classList.toggle('aktif', i === di)); ttk.forEach((p, i) => p.classList.toggle('on', i === di)); };
    const q = { x: 0 }; tulis(0);
    medST = ScrollTrigger.create({ trigger: sec, start: 'top top', end: 'bottom bottom', onUpdate: s => gsap.to(q, { x: s.progress * jarak, duration: .5, ease: 'power2.out', overwrite: true, onUpdate: () => tulis(q.x) }) }); medST.xs = xs; medST.jarak = jarak; hidup.push(medST); }

  // Kemas: map di bawah mengecil saat ditumpuk
  $$('.map').forEach((m, i, l) => { const lanjut = l[i + 1];
    if (i) catat(gsap.fromTo(badan(m), { yPercent: 100 }, { yPercent: 0, ease: 'back.out(1.2)', stagger: .1, scrollTrigger: { trigger: m, start: 'top 62%', end: 'top 14%', scrub: 1 } }));
    if (lanjut) catat(gsap.fromTo($('.map-isi', m), { scale: 1, rotation: 0 }, { scale: .955, rotation: i % 2 ? .8 : -.8, ease: 'none', scrollTrigger: { trigger: lanjut, start: 'top bottom', end: 'top 20%', scrub: true } }));
    if (i) catat(gsap.fromTo(m, { rotation: i % 2 ? 5 : -5 }, { rotation: 0, ease: 'none', scrollTrigger: { trigger: m, start: 'top bottom', end: 'top 25%', scrub: 1 } })); });
  catat(gsap.fromTo(badan($('.map')), { yPercent: 100 }, { yPercent: 0, ease: 'power3.out', scrollTrigger: { trigger: '.map', start: 'top 55%', end: 'top 15%', scrub: 1 } }));

  // Kewiru: pintu toko digulung
  { const j = $('.pita-jalan>div'); catat(gsap.fromTo(j, { x: 0 }, { x: -j.scrollWidth / 4 * 1.6, ease: 'none', scrollTrigger: { trigger: '.t-kewiru', start: 'top bottom', end: 'bottom top', scrub: .6 } })); }
  $$('.toko').forEach((t, i) => catat(gsap.timeline({ scrollTrigger: { trigger: t, start: 'top 72%', end: 'top 22%', scrub: 1 } })
    .fromTo($('.tenda', t), { scaleY: .25 }, { scaleY: 1, duration: .4, ease: 'back.out(2)' }, 0)
    .fromTo($('.rolling', t), { yPercent: 0 }, { yPercent: -100, duration: .8, ease: 'power1.inOut' }, .1)
    .fromTo(badan(t), { yPercent: 55 }, { yPercent: 0, duration: .5, stagger: .05, ease: 'back.out(1.6)' }, .4)));

  // Mikat: bola menyapu panggung jadi lapangan
  { const pin = $('.mik-pin'), bola = $('.bola', pin), raga = $('.raga', pin), bw = bola.offsetWidth, tulis = { x: 1.2 };
    const geser = () => { const px = tulis.x * vw; raga.style.clipPath = `inset(0 0 0 ${clamp(px, 0, vw)}px)`; bola.style.transform = `translate(${px - bw / 2}px,0) rotate(${(px / (bw * Math.PI) * 360).toFixed(1)}deg)`; }; geser();
    const tl = catat(gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: pin, start: 'top 55%', end: 'bottom bottom', scrub: 1 } }));
    tl.fromTo($$('.sorot', pin), { rotation: i => [38, -34, 26][i], opacity: 0 }, { rotation: i => [12, 0, -12][i], opacity: 1, duration: .2, ease: 'power1.out' }, 0)
      .fromTo(badan($('.seni', pin)), { yPercent: 104 }, { yPercent: 0, duration: .12, stagger: .022, ease: 'back.out(1.3)' }, .06)
      .fromTo(tulis, { x: 1.2 }, { x: -.2, duration: .32, onUpdate: geser, ease: 'power1.inOut' }, .4)
      .fromTo(badan(raga), { yPercent: 104, rotation: 8 }, { yPercent: 0, rotation: 0, duration: .16, stagger: -.03, ease: 'back.out(1.4)' }, .56)
      .fromTo($$('.alat', pin), { yPercent: -420, rotation: -200 }, { yPercent: 0, rotation: 0, duration: .22, stagger: .03, ease: 'bounce.out' }, .68)
      .to({}, { duration: .06 }, .94); mikST = tl.scrollTrigger; }

  // Kegiatan: gulungan dokumentasi berjalan ke samping
  $$('.dok').forEach((d, i) => { const g = $('img', d), l = $('.dok-layar', d), jauh = Math.min(g.offsetWidth - l.clientWidth, vw * 1.35);
    catat(gsap.fromTo(g, { x: i % 2 ? -jauh : 0 }, { x: i % 2 ? 0 : -jauh, ease: 'none', scrollTrigger: { trigger: d, start: 'top 85%', end: 'bottom 15%', scrub: 1 } })); });
}

/* ---------- benda gantung berayun mengikuti kecepatan scroll ---------- */
if (!RM) [['.gantung', '.tanda'], ['.poster-dua', '.poster-kertas']].forEach(([induk, isi]) => {
  const P = $$(isi).map((n, i) => ({ n, a: 0, v: 0, k: .016 + i % 4 * .003, m: n.classList.contains('bawah') ? .32 : 1 })); let aktif = false;
  P.forEach(p => p.n.addEventListener('pointerenter', e => { p.v += (e.movementX > 0 ? -1 : 1) * .55 * p.m; }));
  ScrollTrigger.create({ trigger: induk, start: 'top bottom', end: 'bottom top', onToggle: s => { aktif = s.isActive; } });
  gsap.ticker.add(() => { if (!aktif) return; const dorong = clamp((lenis.velocity || 0) * .008, -.4, .4);
    P.forEach((p, i) => { p.v += (i % 2 ? -1 : 1) * dorong * .4 * p.m - p.a * p.k; p.v *= .955; p.a = clamp(p.a + p.v, -8 * p.m, 8 * p.m); p.n.style.transform = `rotate(${p.a.toFixed(3)}deg)`; }); });
});

// keyboard: bawa pengurus yang difokus ke layar
document.addEventListener('focusin', e => {
  const n = e.target.closest?.('.orang'); if (!n || !n.matches(':focus-visible') || RM) return;
  const pos = n.closest('.pos'), ke = (st, p) => lenis.scrollTo(st.start + p * (st.end - st.start), { duration: .8 });
  if (pos) { $('.t-medinfo .panggung').scrollLeft = 0; ke(medST, clamp((medST.xs[$$('.pos').indexOf(pos)] - innerWidth / 2) / medST.jarak)); }
  else if (n.closest('.seni')) ke(mikST, .34); else if (n.closest('.raga')) ke(mikST, .97);
  else { const m = n.closest('.map'); if (m) lenis.scrollTo(m.offsetTop + m.parentNode.offsetTop - 84, { duration: .8 }); }
});

/* ---------- header: penanda yang mengejar kursor, foto yang mengintip ---------- */
const bar = $('#bar'), menu = $$('nav', bar), intip = $('#barIntip'), kaca = $('.intip-kaca', intip);
const tautan = $$('nav a', bar);
const HALAMAN = {
  struktur: ['Lihat susunan kabinet', `<svg class="intip-cabang" viewBox="0 0 230 130" aria-hidden="true">${[25, 70, 115, 160, 205].map(x => `<path d="M115 14C115 74 ${x} 50 ${x} 108" pathLength="100"/>`).join('')}</svg>`],
  kegiatan: ['Acara yang kami jalankan', ['eduphonic', 'tpc', 'nexus'].map(k => `<img class="intip-poster" src="assets/kegiatan/${k}.webp" alt="">`).join('')],
  arah: ['Visi, misi, dan arti logo', '<img class="intip-logo" src="assets/ornamen/logo.svg" alt="">'],
};
tautan.forEach(a => {
  const id = a.hash.slice(1), t = teams.find(t => t.id === id), teks = a.textContent;
  // huruf dipisah supaya bisa meloncat satu-satu, pembaca layar tetap membaca kata utuh
  a.setAttribute('aria-label', teks);
  a.innerHTML = `<span aria-hidden="true">${[...teks].map((h, i) => `<i style="--i:${i}">${h === ' ' ? '&nbsp;' : esc(h)}</i>`).join('')}</span>`;
  const [ket, isi] = t ? [`${t.name}, ${people.filter(p => p.dept === id).length} orang`, `<img class="intip-tim" src="assets/tim/${id}-mini.webp" alt="">`] : HALAMAN[id];
  kaca.append(el(`<div class="intip-isi" data-ke="${id}"${t ? ` data-tim="${id}"` : ''}><div class="intip-gambar">${isi}</div><b>${esc(ket)}</b></div>`));
});
let aktif = null, dilihat = null, tutup;
function geser(a, kursor) {
  tautan.forEach(n => { n.classList.toggle('di', n === a); n.classList.toggle('lompat', !!kursor && n === a); });
  menu.forEach(m => {
    const t = $('.bar-tanda', m), sini = !!a && m.contains(a), sudah = t.classList.contains('ada');
    t.classList.toggle('ada', sini);
    if (!sini) return;
    t.dataset.ke = a.hash.slice(1);
    const ke = { x: a.offsetLeft, width: a.offsetWidth };
    if (RM || !sudah) { gsap.killTweensOf(t); gsap.set(t, ke); } else gsap.to(t, { ...ke, duration: .55, ease: 'back.out(1.7)', overwrite: true });
  });
}
function lihat(a) {
  clearTimeout(tutup); geser(a, true);
  const r = a.getBoundingClientRect(), w = intip.offsetWidth, x = Math.max(14, Math.min(document.documentElement.clientWidth - w - 20, r.left + r.width / 2 - w / 2)), buka = intip.classList.contains('buka');
  const dari = dilihat ? tautan.indexOf(dilihat) : 0, ke = tautan.indexOf(a);
  $$('.intip-isi', intip).forEach((n, i) => { n.classList.toggle('on', i === ke); });
  if (buka && !RM) { gsap.to(intip, { x, duration: .6, ease: 'power3.out', overwrite: true }); if (dari !== ke) gsap.fromTo(kaca, { rotation: ke > dari ? -7 : 7 }, { rotation: 0, duration: .9, ease: 'elastic.out(1,.5)', overwrite: true }); }
  else gsap.set(intip, { x });
  intip.classList.add('buka'); dilihat = a;
}
function lepas() { clearTimeout(tutup); tutup = setTimeout(() => { intip.classList.remove('buka'); geser(aktif); }, 90); }
tautan.forEach(a => {
  a.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') lihat(a); });
  a.addEventListener('focus', () => { if (a.matches(':focus-visible')) lihat(a); });
  a.addEventListener('blur', lepas);
  a.addEventListener('click', () => { clearTimeout(tutup); intip.classList.remove('buka'); });
});
menu.forEach(m => m.addEventListener('pointerleave', lepas));

// bagian yang sedang dibaca
[...$$('.tim'), ...['#struktur', '#kegiatan', '#arah'].map(s => $(s))].forEach(t => ScrollTrigger.create({ trigger: t, start: 'top 50%', end: 'bottom 50%', refreshPriority: -1, onToggle: s => {
  const a = tautan.find(a => a.hash === '#' + t.id);
  if (s.isActive) { aktif = a; a.setAttribute('aria-current', 'true'); } else { a.removeAttribute('aria-current'); if (aktif === a) aktif = null; }
  if (!intip.classList.contains('buka')) geser(aktif);
} }));

// melayang di paling atas, menempel dan menampilkan sejauh mana halaman dibaca setelah digulir
const jalan = $('#barJalan');
const kakiIsi = $('.kaki-isi');
let siap = false, diBawah = false, dekat = false, kunci = 0, simpan;
const tampil = () => { clearTimeout(simpan); bar.classList.add('tampil'); };
const sembunyi = jeda => { clearTimeout(simpan); simpan = setTimeout(() => { bar.classList.remove('tampil'); lepas(); }, jeda); };
// setelah halaman selesai digulir, menu dipanggil dengan kursor di tepi atas layar
addEventListener('pointermove', e => {
  if (e.pointerType === 'touch') return;
  const d = e.clientY < 90;
  if (!d) kunci = 0;
  if (siap && d && performance.now() > kunci) tampil(); else if (dekat && !d) sembunyi(700);
  dekat = d;
}, { passive: true });
document.documentElement.addEventListener('pointerleave', e => { if (e.pointerType === 'touch') return; dekat = false; if (bar.classList.contains('tampil')) sembunyi(700); });
bar.addEventListener('click', e => { if (e.target.closest('a')) { kunci = performance.now() + (HP ? 2800 : 1500); sembunyi(260); } });
// di HP tidak ada kursor: menu dipanggil dengan mengetuk tepi atas atau menggulir balik ke atas
let lalu = 0, naikan = 0;
if (HP) document.addEventListener('click', e => { if (siap && e.clientY < 110 && !e.target.closest('a,button,dialog,.lagu')) { tampil(); sembunyi(3200); } });
const balik = () => { const d = scrollY - lalu; lalu = scrollY; naikan = d < 0 ? naikan - d : 0; if (siap && !diBawah && naikan > 140 && performance.now() > kunci) { tampil(); sembunyi(2600); } };
const ukur = () => {
  if (nunggu()) return;
  const b = scrollY > 50 && kakiIsi.getBoundingClientRect().bottom <= innerHeight + 40;
  if (b && !diBawah) { siap = true; tampil(); if (!dekat) sembunyi(3200); }
  diBawah = b; if (HP) balik();
  bar.classList.toggle('tempel', scrollY > 50); jalan.style.transform = `translateX(${(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) - 1) * 100}%)`; };
addEventListener('scroll', ukur, { passive: true }); addEventListener('resize', () => { ukur(); setTimeout(() => geser(aktif), 300); }); ukur();

/* muat semua foto di belakang layar supaya lompat antar tim tidak kosong */
addEventListener('load', () => setTimeout(() => $$('img[loading=lazy]').forEach(i => { i.loading = 'eager'; }), 1200));

/* ---------- visi dan arti logo ---------- */
if (RM) $$('span', visi).forEach(s => { s.style.opacity = 1; });
else gsap.to($$('span', visi), { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: visi, start: 'top 78%', end: 'bottom 45%', scrub: .8 } });
const fb = $$('#filoItems button');
const nyala = (i) => { filoLogo.dataset.on = fb[i].dataset.for; fb.forEach((b, j) => { b.classList.toggle('on', i === j); b.setAttribute('aria-pressed', i === j); }); };
nyala(0);
let filoST = null;
if (!RM) filoST = ScrollTrigger.create({ trigger: '#filo', start: 'top top', end: 'bottom bottom', refreshPriority: -2, onUpdate: s => nyala(Math.min(2, Math.floor(s.progress * 3))) });
fb.forEach((b, i) => { b.onclick = () => { filoST && lenis ? lenis.scrollTo(filoST.start + (i + .5) / 3 * (filoST.end - filoST.start), { duration: 1 }) : nyala(i); }; });

/* ---------- kartu pengurus ---------- */
const kartu = $('#kartu'); let kini = 0;
function isiKartu(i, arah = 1) {
  kini = (i + people.length) % people.length; const p = people[kini], t = teams.find(t => t.id === p.dept);
  $('#kartuNama').innerHTML = p.name.split(' ').reduce((r, w) => { const l = r.at(-1); l && (l + ' ' + w).length <= 11 ? r[r.length - 1] = l + ' ' + w : r.push(w); return r; }, []).map(w => stk(w)).join('');
  $$('#kartuNama .stk').forEach(n => stiker(n));
  $('#kartuTh').textContent = 'TPers ' + p.year;
  $('#kartuTim').textContent = t.id === 'bpi' ? t.name : (p.div && p.div !== 'Staf' ? `${t.name}, Divisi ${p.div}` : `Departemen ${t.name}`);
  $('#kartuRole').textContent = p.role;
  const A = $('#kartuA'), B = $('#kartuB'); A.src = `assets/orang/${p.id}-a.webp`; B.src = `assets/orang/${p.id}-b.webp`; A.alt = 'Foto ' + p.name;
  const kw = kartu.clientWidth, kh = kartu.clientHeight, batas = 620;
  A.style.height = Math.min(kh * .98, batas, kw * .42 / p.ar) + 'px'; B.style.height = Math.min(kh * .56, kw * .27 / p.br) + 'px'; kartu.dataset.tim = p.dept;
  if (RM) return;
  gsap.fromTo(A, { xPercent: 40 * arah, rotation: 8 * arah, opacity: 0 }, { xPercent: 0, rotation: 0, opacity: 1, duration: .8, ease: 'power4.out' });
  gsap.fromTo(B, { yPercent: 100 }, { yPercent: 0, duration: .8, ease: 'back.out(1.3)', delay: .12 });
  $$('#kartuNama .stk').forEach((s, j) => gsap.from(s, { yPercent: 60, scale: .4, opacity: 0, duration: .5, ease: 'back.out(1.8)', delay: .1 + j * .07 }));
}
document.addEventListener('click', e => { const o = e.target.closest('button[data-id]'); if (!o) return; kartu.showModal(); isiKartu(people.findIndex(p => p.id === o.dataset.id)); lenis && lenis.stop(); });
kartu.addEventListener('close', () => lenis && lenis.start());
kartu.addEventListener('click', e => { if (e.target === kartu) kartu.close(); });
kartu.addEventListener('keydown', e => { if (e.key === 'ArrowRight') isiKartu(kini + 1); if (e.key === 'ArrowLeft') isiKartu(kini - 1, -1); });
$('#kartuX').onclick = () => kartu.close(); $('#kartuNext').onclick = () => isiKartu(kini + 1); $('#kartuPrev').onclick = () => isiKartu(kini - 1, -1);

/* ---------- kedalaman mengikuti kursor ---------- */
if (halus && !RM) addEventListener('pointermove', e => {
  const mx = e.clientX / innerWidth - .5, my = e.clientY / innerHeight - .5;
  pops.forEach(p => { if (p.st && p.st.isActive) { gsap.to(p.cut, { x: mx * 16, duration: 1.1, overwrite: 'auto' }); gsap.to(p.foto, { x: -mx * 14, duration: 1.1, overwrite: 'auto' }); } });
  if (scrollY < innerHeight * .5) { gsap.to('#heroTitle', { x: mx * 26, y: my * 12, duration: 1.2 }); gsap.to('#heroLogo', { rotation: mx * 7, transformOrigin: '50% 90%', duration: 1.4 }); }
}, { passive: true });

/* ---------- susun ulang saat ukuran berubah ---------- */
function susun() {
  pembuka(); gambarPeta();
  gerakTim();
  ScrollTrigger.sort((a, b) => (a.trigger.getBoundingClientRect().top - b.trigger.getBoundingClientRect().top));
  ScrollTrigger.refresh();
}
let tinggi = 0, jeda, sudahMulai = false, beku = false, simpanY = 0;
const layarPenuh = () => { const n = el('<i style="position:absolute;height:100vh"></i>'); document.body.append(n); const t = n.offsetHeight; n.remove(); return t; }; // tidak ikut berubah saat bilah alamat sembunyi
const susunLagi = () => { tinggi = layarPenuh(); susun(); };
function mulai() {
  sudahMulai = true; susunLagi();
  const g = sambutan(); if (g) { const akhir = () => { if (scrollY > 60) { g.progress(1); removeEventListener('scroll', akhir); } }; addEventListener('scroll', akhir, { passive: true }); }
  if (location.hash.length > 1 && $(location.hash)) setTimeout(() => pergi(location.hash), 300);
}
addEventListener('resize', () => {
  // di HP bilah alamat yang muncul dan hilang juga dihitung resize, jadi yang itu diabaikan
  if (HP && (!sudahMulai || nunggu() || Math.abs(layarPenuh() - tinggi) < 3)) return;
  clearTimeout(jeda); jeda = setTimeout(susunLagi, 220);
});

/* ---------- HP tegak: ajakan memutar layar ---------- */
if (HP) {
  const iphone = /iPhone|iPod/.test(navigator.userAgent);
  const bisa = !!(akar.requestFullscreen && screen.orientation && screen.orientation.lock);
  const putar = el(`<div class="putar" role="dialog" aria-modal="true" aria-label="Putar HP kamu">
    <div class="rays"></div><div class="kotak"></div>
    <div class="hias">${orn('pusar', -9, 3, 34, PUTIH) + orn('coret', 58, -3, 62, OREN, 12) + orn('coret', -44, 78, 62, OREN, -8) + orn('gelombang', 86, 86, 24, PUTIH, 14) + orn('bintang', 12, 30, 7, PUTIH, 0, 'kelip') + orn('bintang', 80, 34, 6, KUNING, 0, 'kelip')}</div>
    <div class="putar-hp" aria-hidden="true"><div><img src="assets/ornamen/logo.svg" alt=""></div></div>
    <h2>${stk('Putar')}${stk('HP kamu')}</h2>
    <p>Web ini dibuat melebar, jadi lebih enak dilihat miring.</p>
    ${bisa ? '<button class="putar-tombol" type="button">Putar layarnya</button>' : ''}
    <p class="putar-bantu">Nggak mau muter? ${iphone ? 'Matiin kunci rotasi di Pusat Kontrol' : 'Nyalain putar otomatis di panel atas HP'}, atau buka link ini di ${iphone ? 'Safari' : 'Chrome'}.</p>
    <button class="putar-lewat" type="button">Tetap buka tegak</button>
  </div>`);
  $$('[data-stk]', putar).forEach(n => stiker(n));
  document.body.append(putar);

  const atur = () => {
    const on = nunggu();
    [...document.body.children].forEach(n => { if (n !== putar) n.inert = on; });
    if (on) { beku = true; if (kartu.open) kartu.close(); setTimeout(() => { if (nunggu() && lenis) lenis.stop(); }, 60); return; }
    // tunggu sampai ukuran layar yang baru benar-benar terpasang
    setTimeout(() => {
      if (nunggu()) return;
      lenis && lenis.start();
      if (!sudahMulai) mulai();
      else if (beku) { susunLagi(); lenis ? lenis.scrollTo(simpanY, { immediate: true, force: true }) : scrollTo(0, simpanY); }
      beku = false;
    }, 260);
  };
  addEventListener('scroll', () => { if (!beku && !nunggu()) simpanY = scrollY; }, { passive: true });
  tegakMQ.addEventListener('change', atur);
  $('.putar-lewat', putar).onclick = () => { akar.classList.add('tegak'); atur(); };
  if (bisa) $('.putar-tombol', putar).onclick = async () => {
    setTimeout(() => putar.classList.toggle('manual', nunggu()), 1800); // tidak ada reaksi dari HP-nya, sorot cara manual
    try { if (!document.fullscreenElement) await akar.requestFullscreen({ navigationUI: 'hide' }); await screen.orientation.lock('landscape'); }
    catch { putar.classList.add('manual'); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); }
  };
  if (nunggu()) atur();
}
document.fonts.load('40px "Luckiest Guy"').finally(() => { if (!nunggu() && !sudahMulai) mulai(); });
window.__k = { get lenis() { return lenis; } };
})();

/* ---------- lagu pengiring: pemutar resmi YouTube dari channel Hindia ---------- */
{
  const $ = (q, n = document) => n.querySelector(q);
  const el = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
  const VIDEO = 'C2AFd1PLsF8', KERAS = 55;
  const lagu = el(`<aside class="lagu" aria-label="Lagu pengiring">
    <button class="lagu-tombol" type="button" title="Lagu pengiring"><i class="lagu-piring" aria-hidden="true"></i><span>Nyalain lagunya</span></button>
    <div class="lagu-kartu"><div class="lagu-layar"><div id="laguVideo"></div></div>
      <div class="lagu-baris"><i class="lagu-piring" aria-hidden="true"></i><p><b>Berdansalah, Karir Ini Tak Ada Artinya</b>Hindia</p><button class="lagu-henti" type="button" aria-label="Matikan lagu"></button></div></div>
  </aside>`);
  document.body.append(lagu);
  const tombol = $('.lagu-tombol', lagu), tulisan = $('span', tombol);
  let pemutar = null, siap = false, mau = false, ditolak = false, gagal = false, naik;
  let lipat;
  const tutup = jeda => { clearTimeout(lipat); lipat = setTimeout(() => { if (mau) { lagu.classList.add('kecil'); tombol.setAttribute('aria-label', 'Lagu sedang diputar, buka pemutar'); } }, jeda); };
  const buka = () => { clearTimeout(lipat); lagu.classList.remove('kecil'); tombol.setAttribute('aria-label', tulisan.textContent); };
  const tanda = () => { lagu.classList.toggle('main', mau); if (!mau) buka(); };
  const pelanKeras = () => { // volume naik perlahan supaya tidak mengagetkan
    clearInterval(naik); let v = 0; pemutar.setVolume(0);
    naik = setInterval(() => { v += 3; pemutar.setVolume(Math.min(v, KERAS)); if (v >= KERAS) clearInterval(naik); }, 90);
  };
  const rusak = () => { gagal = true; mau = false; tanda(); tulisan.textContent = 'Buka lagunya di YouTube'; };
  function muat() {
    window.onYouTubeIframeAPIReady = () => {
      pemutar = new YT.Player('laguVideo', {
        width: 232, height: 200, videoId: VIDEO, host: 'https://www.youtube-nocookie.com',
        playerVars: { autoplay: 1, controls: 0, rel: 0, playsinline: 1, disablekb: 1, origin: location.origin },
        events: {
          onReady: () => { siap = true; pemutar.getIframe().title = 'Video lirik Berdansalah, Karir Ini Tak Ada Artinya oleh Hindia'; if (mau) { pelanKeras(); pemutar.playVideo(); } else pemutar.pauseVideo(); },
          onStateChange: e => { if (e.data === YT.PlayerState.PLAYING && !lagu.classList.contains('kecil')) tutup(3000); if (e.data === YT.PlayerState.ENDED && mau) { pemutar.seekTo(0); pemutar.playVideo(); } },
          onAutoplayBlocked: () => { if (document.documentElement.classList.contains('hp')) return; /* di HP kartunya tetap terbuka supaya videonya bisa dipencet */ mau = false; tanda(); },
          onError: rusak,
        },
      });
    };
    const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = rusak; document.head.append(s);
  }
  function mulai() {
    if (mau || gagal) return;
    mau = true; tulisan.textContent = 'Putar lagi lagunya'; tanda();
    if (siap) { pelanKeras(); pemutar.playVideo(); } else if (!pemutar && !window.onYouTubeIframeAPIReady) muat();
  }
  function henti() { mau = false; ditolak = true; tanda(); clearInterval(naik); if (siap) pemutar.pauseVideo(); }
  tombol.addEventListener('click', () => { if (gagal) open('https://www.youtube.com/watch?v=' + VIDEO, '_blank', 'noopener'); else if (mau) { buka(); if (jalan()) tutup(3500); } else mulai(); });
  const jalan = () => mau && siap && pemutar.getPlayerState() === 1; // selama iklan kartunya tetap terbuka
  tombol.addEventListener('pointerleave', () => { if (jalan()) tutup(900); });
  $('.lagu-kartu', lagu).addEventListener('pointerenter', () => clearTimeout(lipat));
  // piringan kecil membuka kartunya lagi saat kursor benar-benar digerakkan ke situ
  tombol.addEventListener('pointermove', e => { if (mau && (e.movementX || e.movementY)) buka(); });
  $('.lagu-kartu', lagu).addEventListener('pointerleave', () => { if (jalan()) tutup(700); });
  $('.lagu-henti', lagu).addEventListener('click', henti);
  // peramban baru mengizinkan suara setelah ada klik atau tombol keyboard, sesudah itu scroll langsung ditemani lagu
  const boleh = () => !navigator.userActivation || navigator.userActivation.hasBeenActive;
  const temani = () => { if (!ditolak && !mau && scrollY > 40 && boleh()) mulai(); };
  addEventListener('scroll', temani, { passive: true });
  ['click', 'keyup'].forEach(j => addEventListener(j, e => { if (!lagu.contains(e.target)) temani(); }));
  // berhenti sebentar kalau pindah tab
  document.addEventListener('visibilitychange', () => { if (siap && mau) document.hidden ? pemutar.pauseVideo() : pemutar.playVideo(); });
}
