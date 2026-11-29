/* ==========================================================
   Notre équipe — Blaise Robotics : ÉDITEUR DE LOGO
   Modèles de départ, fond (forme, dégradé, motif, bordure, anneau),
   calques (symboles, textes droits ou en arc, formes, dessin au crayon),
   déplacement à la souris, annuler / rétablir, export PNG et SVG
   (polices intégrées au fichier exporté).
   Rien à modifier ici.
   ========================================================== */
"use strict";
window.LOGO = (function(){

const SV = s => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s);
const E = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const r1 = v => Math.round(v * 10) / 10;
let idc = 0, lid = 0;
const nid = () => "L" + Date.now().toString(36) + (lid++);

const PAL = ["#FFFFFF","#E3EAF7","#8D99AE","#1B1B1E","#0B3C8C","#3FA7D6","#00838F","#5FA897","#2E933C","#A7C957",
             "#FFC914","#F18F01","#E65100","#D7263D","#C2185B","#E84A8A","#6A4C93","#8D5524"];

function gearPath(cx, cy, ro, ri, n){
  let d = "";
  for (let i = 0; i < n * 2; i++){
    const r = i % 2 ? ri : ro, a0 = i / (n * 2) * 2 * Math.PI - Math.PI / 2, a1 = (i + 1) / (n * 2) * 2 * Math.PI - Math.PI / 2, da = (a1 - a0) * .12;
    const p = a => `${r1(cx + r * Math.cos(a))} ${r1(cy + r * Math.sin(a))}`;
    d += (i ? "L" : "M") + p(a0 + da) + "L" + p(a1 - da);
  }
  return d + "Z";
}
function starPts(cx, cy, ro, ri, n = 5){ const p = []; for (let i = 0; i < n * 2; i++){ const r = i % 2 ? ri : ro, a = i * Math.PI / n - Math.PI / 2; p.push(`${r1(cx + r * Math.cos(a))},${r1(cy + r * Math.sin(a))}`); } return p.join(" "); }
function polyPts(cx, cy, rx, ry, n, rot = -Math.PI / 2){ const p = []; for (let i = 0; i < n; i++){ const a = rot + i * 2 * Math.PI / n; p.push(`${r1(cx + rx * Math.cos(a))},${r1(cy + ry * Math.sin(a))}`); } return p.join(" "); }
function shade(hex, k){
  const n = parseInt(String(hex).slice(1), 16); if (isNaN(n)) return hex;
  const f = v => Math.max(0, Math.min(255, Math.round(v * k))).toString(16).padStart(2, "0");
  return "#" + f(n >> 16) + f(n >> 8 & 255) + f(n & 255);
}
function lum(hex){ const n = parseInt(String(hex).slice(1), 16); if (isNaN(n)) return 1; return (.299 * (n >> 16) + .587 * (n >> 8 & 255) + .114 * (n & 255)) / 255; }

/* ---------------- symboles (dessinés dans un carré 100 × 100) ---------------- */
const CATS = ["Robotique", "Vitesse", "Combat", "Animaux", "Victoire", "Chez nous"];
const sword = c => `<polygon points="50,4 55,14 55,66 45,66 45,14" fill="${c}"/><rect x="34" y="64" width="32" height="7" rx="3" fill="${c}"/><rect x="46.5" y="71" width="7" height="15" fill="${c}"/><circle cx="50" cy="91" r="5" fill="${c}"/>`;
const SYMS = {
  robot:{ l:"Robot", cat:0, s:(c,b)=>`<rect x="46" y="12" width="8" height="16" fill="${c}"/><circle cx="50" cy="11" r="7" fill="${c}"/><rect x="20" y="28" width="60" height="48" rx="12" fill="${c}"/><circle cx="37" cy="50" r="8" fill="${b}"/><circle cx="63" cy="50" r="8" fill="${b}"/><rect x="36" y="63" width="28" height="6" rx="3" fill="${b}"/><rect x="9" y="42" width="11" height="20" rx="4" fill="${c}"/><rect x="80" y="42" width="11" height="20" rx="4" fill="${c}"/><rect x="30" y="80" width="40" height="10" rx="4" fill="${c}"/>` },
  mbot:{ l:"Ultrason", cat:0, s:(c,b)=>`<rect x="40" y="40" width="20" height="16" fill="${c}"/><circle cx="26" cy="48" r="22" fill="${c}"/><circle cx="74" cy="48" r="22" fill="${c}"/><circle cx="26" cy="48" r="13" fill="${b}"/><circle cx="74" cy="48" r="13" fill="${b}"/><circle cx="26" cy="48" r="6" fill="${c}"/><circle cx="74" cy="48" r="6" fill="${c}"/><rect x="18" y="76" width="64" height="8" rx="4" fill="${c}"/>` },
  bras:{ l:"Bras robot", cat:0, s:(c,b)=>`<rect x="14" y="82" width="46" height="12" rx="3" fill="${c}"/><path d="M33 78 L50 36 L60 40 L43 82Z" fill="${c}"/><path d="M53 33 L80 22 L84 31 L57 42Z" fill="${c}"/><path d="M79 14 L94 10 L94 17 L84 21Z M83 32 L95 37 L92 43 L80 37Z" fill="${c}"/><circle cx="38" cy="80" r="9" fill="${c}"/><circle cx="56" cy="38" r="8" fill="${c}"/><circle cx="38" cy="80" r="3.5" fill="${b}"/><circle cx="56" cy="38" r="3.5" fill="${b}"/>` },
  puce:{ l:"Puce", cat:0, s:(c,b)=>{ let p = ""; [32,44,56,68].forEach(v => { p += `<rect x="${v-3}" y="10" width="6" height="14" fill="${c}"/><rect x="${v-3}" y="76" width="6" height="14" fill="${c}"/><rect x="10" y="${v-3}" width="14" height="6" fill="${c}"/><rect x="76" y="${v-3}" width="14" height="6" fill="${c}"/>`; }); return p + `<rect x="24" y="24" width="52" height="52" rx="6" fill="${c}"/><rect x="36" y="36" width="28" height="28" rx="3" fill="${b}"/>`; } },
  engrenage:{ l:"Engrenage", cat:0, s:(c,b)=>`<path d="${gearPath(50,50,47,37,10)}" fill="${c}"/><circle cx="50" cy="50" r="15" fill="${b}"/>` },
  roue:{ l:"Roue", cat:0, s:(c,b)=>`<circle cx="50" cy="50" r="46" fill="${c}"/><circle cx="50" cy="50" r="32" fill="${b}"/><g stroke="${c}" stroke-width="7"><line x1="50" y1="18" x2="50" y2="82"/><line x1="18" y1="50" x2="82" y2="50"/><line x1="27" y1="27" x2="73" y2="73"/><line x1="73" y1="27" x2="27" y2="73"/></g><circle cx="50" cy="50" r="11" fill="${c}"/>` },
  code:{ l:"Code", cat:0, s:c=>`<g fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"><path d="M32 26 L10 50 L32 74"/><path d="M68 26 L90 50 L68 74"/><path d="M58 18 L42 82"/></g>` },
  onde:{ l:"Signal", cat:0, s:c=>`<circle cx="50" cy="80" r="8" fill="${c}"/><g fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"><path d="M32 64 A26 26 0 0 1 68 64"/><path d="M19 50 A44 44 0 0 1 81 50"/><path d="M6 36 A62 62 0 0 1 94 36"/></g>` },
  batterie:{ l:"Batterie", cat:0, s:(c,b)=>`<rect x="8" y="28" width="76" height="44" rx="8" fill="${c}"/><rect x="84" y="40" width="9" height="20" rx="2" fill="${c}"/><rect x="16" y="36" width="60" height="28" rx="4" fill="${b}"/><rect x="20" y="40" width="15" height="20" fill="${c}"/><rect x="39" y="40" width="15" height="20" fill="${c}"/><rect x="58" y="40" width="14" height="20" fill="${c}"/>` },
  atome:{ l:"Atome", cat:0, s:c=>`<g fill="none" stroke="${c}" stroke-width="6"><ellipse cx="50" cy="50" rx="44" ry="16"/><ellipse cx="50" cy="50" rx="44" ry="16" transform="rotate(60 50 50)"/><ellipse cx="50" cy="50" rx="44" ry="16" transform="rotate(-60 50 50)"/></g><circle cx="50" cy="50" r="9" fill="${c}"/>` },
  ampoule:{ l:"Idée", cat:0, s:(c,b)=>`<circle cx="50" cy="40" r="30" fill="${c}"/><path d="M36 60 h28 v12 h-28z" fill="${c}"/><rect x="38" y="76" width="24" height="6" rx="3" fill="${c}"/><rect x="42" y="85" width="16" height="6" rx="3" fill="${c}"/><path d="M42 60 L42 44 L50 50 L58 44 L58 60" fill="none" stroke="${b}" stroke-width="4" stroke-linejoin="round"/>` },
  manette:{ l:"Manette", cat:0, s:(c,b)=>`<path d="M22 30 H78 C92 30 98 48 96 66 C94 80 82 82 74 70 L66 60 H34 L26 70 C18 82 6 80 4 66 C2 48 8 30 22 30Z" fill="${c}"/><rect x="20" y="42" width="6" height="18" fill="${b}"/><rect x="14" y="48" width="18" height="6" fill="${b}"/><circle cx="72" cy="44" r="4" fill="${b}"/><circle cx="80" cy="52" r="4" fill="${b}"/><circle cx="64" cy="52" r="4" fill="${b}"/><circle cx="72" cy="60" r="4" fill="${b}"/>` },
  eclair:{ l:"Éclair", cat:1, s:c=>`<polygon points="60,4 18,56 46,56 36,96 82,40 54,40 68,4" fill="${c}"/>` },
  fusee:{ l:"Fusée", cat:1, s:(c,b)=>`<path d="M50 4 C68 18 72 44 66 70 H34 C28 44 32 18 50 4Z" fill="${c}"/><circle cx="50" cy="36" r="9" fill="${b}"/><path d="M34 50 L16 76 L34 72Z M66 50 L84 76 L66 72Z" fill="${c}"/><path d="M40 74 L50 96 L60 74Z" fill="${c}"/>` },
  flamme:{ l:"Flamme", cat:1, s:(c,b)=>`<path d="M50 4 C62 24 80 38 78 62 C76 82 62 96 50 96 C38 96 22 86 22 64 C22 46 34 36 40 20 C44 32 48 38 52 40 C56 30 54 18 50 4Z" fill="${c}"/><path d="M50 56 C58 64 62 70 60 80 C58 88 54 90 50 90 C44 90 40 86 40 78 C40 70 46 66 50 56Z" fill="${b}"/>` },
  fleche:{ l:"Flèche", cat:1, s:c=>`<path d="M44 20 L94 50 L44 80 L52 56 H14 V44 H52Z" fill="${c}"/><rect x="4" y="26" width="30" height="7" rx="3.5" fill="${c}"/><rect x="0" y="67" width="34" height="7" rx="3.5" fill="${c}"/>` },
  chrono:{ l:"Chrono", cat:1, s:(c,b)=>`<rect x="42" y="4" width="16" height="10" rx="3" fill="${c}"/><rect x="47" y="12" width="6" height="8" fill="${c}"/><circle cx="50" cy="57" r="38" fill="${c}"/><circle cx="50" cy="57" r="29" fill="${b}"/><path d="M50 57 V36 M50 57 L64 65" stroke="${c}" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="57" r="5" fill="${c}"/>` },
  drapeau:{ l:"Arrivée", cat:1, s:(c,b)=>{ let q = ""; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) q += `<rect x="${22 + i * 17}" y="${11 + j * 16}" width="17" height="16" fill="${b}"/>`; return `<rect x="12" y="6" width="8" height="90" rx="3" fill="${c}"/><rect x="21" y="10" width="70" height="50" fill="${c}"/>${q}<rect x="21" y="10" width="70" height="50" fill="none" stroke="${c}" stroke-width="3"/>`; } },
  aile:{ l:"Aile", cat:1, s:c=>`<path d="M6 72 C28 22 70 10 96 14 C82 24 78 30 62 34 C76 34 84 36 90 40 C74 48 64 50 50 50 C60 54 66 58 70 64 C52 70 32 74 6 72Z" fill="${c}"/>` },
  bouclier:{ l:"Bouclier", cat:2, s:(c,b)=>`<path d="M50 6 L88 18 V46 C88 72 70 88 50 96 C30 88 12 72 12 46 V18 Z" fill="${c}"/><path d="M50 22 L72 30 V48 C72 64 62 74 50 80 Z" fill="${b}"/>` },
  epees:{ l:"Épées", cat:2, s:c=>`<g transform="rotate(40 50 50)">${sword(c)}</g><g transform="rotate(-40 50 50)">${sword(c)}</g>` },
  griffe:{ l:"Griffes", cat:2, s:c=>`<g fill="${c}"><path d="M20 90 C30 60 50 30 78 8 C62 34 46 62 34 92Z"/><path d="M40 94 C50 66 66 40 92 22 C78 46 64 70 54 96Z"/><path d="M4 80 C12 54 28 30 52 10 C40 32 26 56 18 82Z"/></g>` },
  cible:{ l:"Cible", cat:2, s:(c,b)=>`<circle cx="50" cy="50" r="46" fill="${c}"/><circle cx="50" cy="50" r="34" fill="${b}"/><circle cx="50" cy="50" r="22" fill="${c}"/><circle cx="50" cy="50" r="10" fill="${b}"/>` },
  aimant:{ l:"Aimant", cat:2, s:(c,b)=>`<path d="M18 10 V52 A32 32 0 0 0 82 52 V10 H60 V52 A10 10 0 0 1 40 52 V10Z" fill="${c}"/><rect x="20" y="12" width="18" height="12" fill="${b}"/><rect x="62" y="12" width="18" height="12" fill="${b}"/>` },
  poing:{ l:"Poing", cat:2, s:(c,b)=>`<rect x="18" y="24" width="64" height="46" rx="14" fill="${c}"/><rect x="28" y="66" width="44" height="28" rx="6" fill="${c}"/><g stroke="${b}" stroke-width="3.5" stroke-linecap="round"><path d="M34 28 V48 M50 28 V48 M66 28 V48"/><path d="M22 54 H52"/></g>` },
  chat:{ l:"Lynx", cat:3, s:(c,b)=>`<path d="M14 10 L38 34 H62 L86 10 L88 56 C88 80 70 94 50 94 C30 94 12 80 12 56Z" fill="${c}"/><path d="M14 10 L12 1 M86 10 L88 1" stroke="${c}" stroke-width="4"/><path d="M28 52 L42 56 L28 62Z" fill="${b}"/><path d="M72 52 L58 56 L72 62Z" fill="${b}"/><path d="M44 70 H56 L50 77Z" fill="${b}"/><path d="M12 66 L30 70 M12 76 L30 74 M88 66 L70 70 M88 76 L70 74" stroke="${b}" stroke-width="2.5"/>` },
  loup:{ l:"Loup", cat:3, s:(c,b)=>`<path d="M12 4 L34 28 L50 24 L66 28 L88 4 L86 46 L70 66 L58 92 L50 96 L42 92 L30 66 L14 46Z" fill="${c}"/><path d="M28 44 L44 50 L32 54Z" fill="${b}"/><path d="M72 44 L56 50 L68 54Z" fill="${b}"/><path d="M44 80 L56 80 L50 88Z" fill="${b}"/>` },
  oiseau:{ l:"Faucon", cat:3, s:(c,b)=>`<path d="M4 38 C26 30 40 34 50 46 C58 30 74 20 96 22 C82 30 74 40 70 52 C64 70 50 80 34 92 C38 80 40 70 38 62 C28 62 16 52 4 38Z" fill="${c}"/><circle cx="76" cy="30" r="3.5" fill="${b}"/>` },
  requin:{ l:"Requin", cat:3, s:c=>`<path d="M30 70 C40 40 56 16 82 8 C72 30 72 50 78 70Z" fill="${c}"/><path d="M4 76 C16 68 26 68 36 76 C46 84 56 84 66 76 C76 68 86 68 96 76 V88 C86 80 76 80 66 88 C56 96 46 96 36 88 C26 80 16 80 4 88Z" fill="${c}"/>` },
  patte:{ l:"Patte", cat:3, s:c=>`<ellipse cx="50" cy="66" rx="24" ry="20" fill="${c}"/><ellipse cx="22" cy="40" rx="10" ry="13" fill="${c}"/><ellipse cx="40" cy="22" rx="10" ry="13" fill="${c}"/><ellipse cx="60" cy="22" rx="10" ry="13" fill="${c}"/><ellipse cx="78" cy="40" rx="10" ry="13" fill="${c}"/>` },
  scarabee:{ l:"Scarabée", cat:3, s:(c,b)=>`<g stroke="${c}" stroke-width="5" stroke-linecap="round"><path d="M26 44 L10 34 M24 60 L6 60 M26 76 L10 88 M74 44 L90 34 M76 60 L94 60 M74 76 L90 88 M44 12 L36 2 M56 12 L64 2"/></g><ellipse cx="50" cy="58" rx="26" ry="32" fill="${c}"/><circle cx="50" cy="22" r="12" fill="${c}"/><path d="M50 32 V88" stroke="${b}" stroke-width="3"/>` },
  trophee:{ l:"Trophée", cat:4, s:c=>`<path d="M28 10h44v26a22 22 0 0 1-44 0z" fill="${c}"/><path d="M28 18H14v6a16 16 0 0 0 16 16M72 18h14v6a16 16 0 0 1-16 16" fill="none" stroke="${c}" stroke-width="7"/><rect x="44" y="56" width="12" height="18" fill="${c}"/><rect x="28" y="74" width="44" height="14" rx="4" fill="${c}"/>` },
  couronne:{ l:"Couronne", cat:4, s:c=>`<polygon points="8,76 14,26 34,50 50,16 66,50 86,26 92,76" fill="${c}"/><rect x="8" y="80" width="84" height="12" rx="3" fill="${c}"/><circle cx="14" cy="24" r="5" fill="${c}"/><circle cx="50" cy="14" r="5" fill="${c}"/><circle cx="86" cy="24" r="5" fill="${c}"/>` },
  etoile:{ l:"Étoile", cat:4, s:c=>`<polygon points="${starPts(50,53,47,20)}" fill="${c}"/>` },
  eclat:{ l:"Éclat", cat:4, s:c=>`<polygon points="${starPts(50,50,48,32,12)}" fill="${c}"/>` },
  medaille:{ l:"Médaille", cat:4, s:(c,b)=>`<path d="M26 2 H44 L56 38 L44 44Z" fill="${c}"/><path d="M74 2 H56 L44 38 L56 44Z" fill="${c}"/><circle cx="50" cy="66" r="30" fill="${c}"/><circle cx="50" cy="66" r="21" fill="${b}"/><polygon points="${starPts(50,67,15,6.5)}" fill="${c}"/>` },
  coeur:{ l:"Cœur", cat:4, s:c=>`<path d="M50 88 C20 66 6 50 6 32 C6 16 18 8 30 8 C40 8 46 14 50 22 C54 14 60 8 70 8 C82 8 94 16 94 32 C94 50 80 66 50 88Z" fill="${c}"/>` },
  phare:{ l:"Phare", cat:5, s:(c,b)=>`<path d="M66 22 L98 10 V34Z M34 22 L2 10 V34Z" fill="${c}" opacity=".55"/><polygon points="38,30 62,30 68,90 32,90" fill="${c}"/><rect x="34" y="18" width="32" height="12" fill="${c}"/><path d="M42 8 h16 l4 10 h-24z" fill="${c}"/><polygon points="36.5,46 63.5,46 64.5,56 35.5,56" fill="${b}"/><polygon points="34.5,68 65.5,68 66.5,78 33.5,78" fill="${b}"/><rect x="24" y="90" width="52" height="6" rx="2" fill="${c}"/>` },
  vague:{ l:"Vague", cat:5, s:c=>`<path d="M4 64 C14 34 44 20 64 30 C80 38 82 58 68 62 C58 65 52 56 58 50 C40 46 26 60 24 80 H4Z" fill="${c}"/><path d="M4 84 C20 76 32 76 48 84 C64 92 80 92 96 84 V96 H4Z" fill="${c}"/>` },
  montagne:{ l:"Montagne", cat:5, s:(c,b)=>`<polygon points="2,90 36,30 54,58 68,40 98,90" fill="${c}"/><polygon points="36,30 46,48 40,44 32,52 28,44" fill="${b}"/><polygon points="68,40 76,54 70,51 64,56 61,52" fill="${b}"/>` },
  oeil:{ l:"Œil", cat:5, s:(c,b)=>`<path d="M4 50 C22 22 78 22 96 50 C78 78 22 78 4 50Z" fill="${c}"/><circle cx="50" cy="50" r="18" fill="${b}"/><circle cx="50" cy="50" r="9" fill="${c}"/>` },
  globe:{ l:"Planète", cat:5, s:(c,b)=>`<circle cx="50" cy="50" r="30" fill="${c}"/><ellipse cx="50" cy="50" rx="48" ry="14" fill="none" stroke="${c}" stroke-width="5" transform="rotate(-20 50 50)"/><path d="M34 40 Q50 32 64 40 M30 56 Q50 64 70 56" fill="none" stroke="${b}" stroke-width="3"/>` }
};

/* ---------------- polices ---------------- */
const FONTS = [
  { id:"russo",    l:"E-sport",   fam:"Russo One",        g:"Russo One",        k:.66 },
  { id:"orbitron", l:"Futuriste", fam:"Orbitron",         g:"Orbitron:wght@800", w:800, k:.8 },
  { id:"bungee",   l:"Bloc",      fam:"Bungee",           g:"Bungee",           k:.76 },
  { id:"blackops", l:"Militaire", fam:"Black Ops One",    g:"Black Ops One",    k:.7 },
  { id:"audiowide",l:"Techno",    fam:"Audiowide",        g:"Audiowide",        k:.78 },
  { id:"pixel",    l:"Pixel",     fam:"Press Start 2P",   g:"Press Start 2P",   k:1.0 },
  { id:"marker",   l:"Feutre",    fam:"Permanent Marker", g:"Permanent Marker", k:.6 },
  { id:"righteous",l:"Rétro",     fam:"Righteous",        g:"Righteous",        k:.62 },
  { id:"bangers",  l:"BD",        fam:"Bangers",          g:"Bangers",          k:.48 },
  { id:"chakra",   l:"Robotique", fam:"Chakra Petch",     g:"Chakra Petch:wght@700", w:700, k:.6 },
  { id:"arial",    l:"Robuste",   fam:"Arial Black",      g:null, w:900, k:.72 },
  { id:"georgia",  l:"Élégante",  fam:"Georgia",          g:null, w:700, k:.58 }
];
const font = id => FONTS.find(f => f.id === id) || FONTS[0];
const fcss = F => `'${F.fam}', sans-serif`;

/* ---------------- fonds ---------------- */
const BGF = {
  aucun:{ l:"Aucun" },
  cercle:{ l:"Cercle", d:"M14 200 A186 186 0 1 0 386 200 A186 186 0 1 0 14 200Z" },
  carre:{ l:"Carré", d:"M78 14 H322 A64 64 0 0 1 386 78 V322 A64 64 0 0 1 322 386 H78 A64 64 0 0 1 14 322 V78 A64 64 0 0 1 78 14Z" },
  hexagone:{ l:"Hexagone", d:"M" + polyPts(200,200,190,190,6).replace(/ /g, " L") + "Z" },
  octogone:{ l:"Octogone", d:"M" + polyPts(200,200,190,190,8,-Math.PI / 2 + Math.PI / 8).replace(/ /g, " L") + "Z" },
  losange:{ l:"Losange", d:"M200 10 L390 200 L200 390 L10 200Z" },
  ecusson:{ l:"Écusson", d:"M200 12 L374 62 V190 C374 300 292 360 200 392 C108 360 26 300 26 190 V62 Z" },
  blason:{ l:"Blason", d:"M200 12 C262 40 322 40 382 28 C382 200 330 330 200 392 C70 330 18 200 18 28 C78 40 138 40 200 12Z" },
  engrenage:{ l:"Engrenage", d:"M44 200 A156 156 0 1 0 356 200 A156 156 0 1 0 44 200Z", outer:gearPath(200,200,196,168,14) }
};
const MOTIFS = { aucun:"Aucun", rayures:"Rayures", damier:"Damier", points:"Points", grille:"Grille", vagues:"Vagues", rayons:"Rayons", circuit:"Circuit" };
function motif(B, P){
  const c = B.motifC, id = P + "p", rect = `<rect width="400" height="400" fill="url(#${id})"/>`;
  const pat = (w, h, inner, extra = "") => ({ defs:`<pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse" ${extra}>${inner}</pattern>`, body:rect });
  switch (B.motif){
    case "rayures": return pat(28, 28, `<rect width="14" height="28" fill="${c}"/>`, 'patternTransform="rotate(45)"');
    case "damier":  return pat(40, 40, `<rect width="20" height="20" fill="${c}"/><rect x="20" y="20" width="20" height="20" fill="${c}"/>`);
    case "points":  return pat(22, 22, `<circle cx="11" cy="11" r="4.5" fill="${c}"/>`);
    case "grille":  return pat(25, 25, `<path d="M25 0 H0 V25" fill="none" stroke="${c}" stroke-width="2"/>`);
    case "vagues":  return pat(40, 20, `<path d="M0 10 Q10 0 20 10 T40 10" fill="none" stroke="${c}" stroke-width="3"/>`);
    case "circuit": return pat(60, 60, `<path d="M0 15 H22 L32 25 V60 M60 40 H42 L36 34 V0" fill="none" stroke="${c}" stroke-width="2.5"/><circle cx="22" cy="15" r="3.5" fill="${c}"/><circle cx="42" cy="40" r="3.5" fill="${c}"/>`);
    case "rayons": { let s = ""; for (let i = 0; i < 24; i += 2){ const a0 = i * Math.PI / 12, a1 = (i + 1) * Math.PI / 12; s += `<polygon points="200,200 ${r1(200 + 400 * Math.cos(a0))},${r1(200 + 400 * Math.sin(a0))} ${r1(200 + 400 * Math.cos(a1))},${r1(200 + 400 * Math.sin(a1))}" fill="${c}"/>`; } return { defs:"", body:s }; }
  }
  return { defs:"", body:"" };
}

/* ---------------- formes ---------------- */
const FORMES = { ruban:"Ruban", bande:"Bandeau", rect:"Rectangle", cercle:"Rond", anneau:"Anneau", etoile:"Étoile", eclat:"Éclat", losange:"Losange", triangle:"Triangle", hexa:"Hexagone", vitesse:"Vitesse" };
const NOH = ["etoile", "eclat"];   // formes sans réglage de hauteur
function formeSVG(l){
  const w = l.w, h = l.h, c = l.c, st = (l.sw > 0 && l.k !== "anneau" && l.k !== "vitesse") ? ` stroke="${l.sc}" stroke-width="${l.sw}" stroke-linejoin="round"` : "";
  switch (l.k){
    case "rect": return `<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${r1(Math.min(w, h) * .18)}" fill="${c}"${st}/>`;
    case "cercle": return `<ellipse rx="${w/2}" ry="${h/2}" fill="${c}"${st}/>`;
    case "anneau": return `<ellipse rx="${w/2}" ry="${h/2}" fill="none" stroke="${c}" stroke-width="${l.ep || 10}"/>`;
    case "etoile": return `<polygon points="${starPts(0, 0, w/2, w/4.4)}" fill="${c}"${st}/>`;
    case "eclat": return `<polygon points="${starPts(0, 0, w/2, w * .36, 14)}" fill="${c}"${st}/>`;
    case "losange": return `<polygon points="0,${-h/2} ${w/2},0 0,${h/2} ${-w/2},0" fill="${c}"${st}/>`;
    case "triangle": return `<polygon points="0,${-h/2} ${w/2},${h/2} ${-w/2},${h/2}" fill="${c}"${st}/>`;
    case "hexa": return `<polygon points="${polyPts(0, 0, w/2, h/2, 6, 0)}" fill="${c}"${st}/>`;
    case "bande": { const k = Math.min(h * .35, w / 4); return `<polygon points="${-w/2 + k},${-h/2} ${w/2},${-h/2} ${w/2 - k},${h/2} ${-w/2},${h/2}" fill="${c}"${st}/>`; }
    case "vitesse": { const bh = h / 5; return [1, .72, .45].map((k, i) => `<rect x="${r1(w/2 - w * k)}" y="${r1(-h/2 + i * 2 * bh)}" width="${r1(w * k)}" height="${r1(bh)}" rx="${r1(bh/2)}" fill="${c}"/>`).join(""); }
    case "ruban": {
      const a = -w/2, t = h * .35, d = shade(c, .72), dd = shade(c, .5);
      const tail = s => `<polygon points="${s*(a + h*.3)},${-h/2 + t} ${s*(a - h*.8)},${-h/2 + t} ${s*(a - h*.5)},${t} ${s*(a - h*.8)},${h/2 + t} ${s*(a + h*.3)},${h/2 + t}" fill="${d}"/>`;
      const fold = s => `<polygon points="${s*a},${h/2} ${s*(a + h*.3)},${h/2 + t} ${s*(a + h*.3)},${h/2}" fill="${dd}"/>`;
      return tail(1) + tail(-1) + fold(1) + fold(-1) + `<rect x="${a}" y="${-h/2}" width="${w}" height="${h}" fill="${c}"${st}/>`;
    }
  }
  return "";
}

/* ---------------- textes ---------------- */
function initiales(n){
  const skip = /^(les?|la|l'|team|the|de|des|du|et)$/i;
  const w = n.split(/[\s\-']+/).filter(x => x && !skip.test(x));
  return (w.length ? w : n.split(/\s+/)).map(x => x[0]).join("").toUpperCase().slice(0, 3);
}
function resolve(v){
  const nom = (typeof teamName === "function" && teamName()) || "Notre équipe";
  return String(v ?? "")
    .replace(/\{nom\}/g, nom)
    .replace(/\{init\}/g, initiales(nom))
    .replace(/\{devise\}/g, (typeof S !== "undefined" && S.devise && S.devise.trim()) || "Notre devise")
    .replace(/\{classe\}/g, (typeof S !== "undefined" && S.classe && S.classe.trim()) || "3e");
}
function textSVG(l, P){
  const F = font(l.f), txt = resolve(l.v) || " ", len = Math.max(1, [...txt].length), ls = l.ls || 0;
  const maxW = l.arc === "non" ? (l.w || 340) : (l.rad || 150) * 2.6;
  const fs = r1(Math.max(8, Math.min(l.s, (maxW - (len - 1) * ls) / (len * F.k))));
  const at = `font-family="${E(fcss(F))}" font-weight="${F.w || 400}" font-size="${fs}" fill="${l.c}" letter-spacing="${ls}"${l.it ? ' font-style="italic"' : ""}${l.sw > 0 ? ` stroke="${l.sc}" stroke-width="${l.sw}" stroke-linejoin="round" paint-order="stroke"` : ""} text-anchor="middle" dominant-baseline="central"`;
  if (l.arc === "non") return `<text x="0" y="0" ${at}>${E(txt)}</text>`;
  const r = l.rad || 150, pid = P + "t" + l.id;
  const d = l.arc === "haut" ? `M ${-r} 0 A ${r} ${r} 0 0 1 ${r} 0` : `M ${-r} 0 A ${r} ${r} 0 0 0 ${r} 0`;
  return `<path id="${pid}" d="${d}" fill="none"/><text ${at}><textPath href="#${pid}" xlink:href="#${pid}" startOffset="50%">${E(txt)}</textPath></text>`;
}

/* ---------------- rendu SVG complet ---------------- */
const autoBg = L => (L.bg.forme === "aucun" ? "#FFFFFF" : L.bg.fill);
function layerSVG(l, L, P){
  if (l.t === "trait") return `<g data-id="${l.id}" transform="translate(${r1(l.x)} ${r1(l.y)})"><path d="${l.d}" fill="none" stroke="transparent" stroke-width="${l.w + 14}" stroke-linecap="round" stroke-linejoin="round"/><path d="${l.d}" fill="none" stroke="${l.c}" stroke-width="${l.w}" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  let inner = "";
  if (l.t === "sym"){ const sy = SYMS[l.k] || SYMS.robot, k = l.s / 100; inner = `<g transform="scale(${(l.flip ? -1 : 1) * k} ${k}) translate(-50 -50)">${sy.s(l.c, l.c2 === "auto" ? autoBg(L) : l.c2)}</g>`; }
  else if (l.t === "txt") inner = textSVG(l, P);
  else if (l.t === "forme") inner = formeSVG(l);
  return `<g data-id="${l.id}" transform="translate(${r1(l.x)} ${r1(l.y)}) rotate(${l.r || 0})">${inner}</g>`;
}
function svg(L, o = {}){
  const P = "lg" + (++idc) + "_", B = L.bg, sh = BGF[B.forme];
  let defs = "", body = "";
  if (sh && sh.d){
    const fill = B.grad !== "aucun" ? `url(#${P}g)` : B.fill;
    if (B.grad === "lin") defs += `<linearGradient id="${P}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${B.fill2}"/><stop offset="1" stop-color="${B.fill}"/></linearGradient>`;
    if (B.grad === "rad") defs += `<radialGradient id="${P}g" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="${B.fill2}"/><stop offset="1" stop-color="${B.fill}"/></radialGradient>`;
    defs += `<clipPath id="${P}c"><path d="${sh.d}"/></clipPath>`;
    if (sh.outer) body += `<path d="${sh.outer}" fill="${B.bord}"/>`;
    body += `<path d="${sh.d}" fill="${fill}"/>`;
    if (B.motif !== "aucun"){ const m = motif(B, P); defs += m.defs; body += `<g clip-path="url(#${P}c)" opacity="${B.motifO}">${m.body}</g>`; }
    if (B.anneau) body += `<path d="${sh.d}" fill="none" stroke="${B.anneauC}" stroke-width="${r1(5 / B.anneauS)}" transform="translate(200 200) scale(${B.anneauS}) translate(-200 -200)"/>`;
    if (!sh.outer && B.bordW > 0) body += `<path d="${sh.d}" fill="none" stroke="${B.bord}" stroke-width="${B.bordW}" stroke-linejoin="round"/>`;
  }
  const lay = L.layers.map(l => layerSVG(l, L, P)).join("");
  const sz = o.size || 400;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 400 400" width="${sz}" height="${sz}"${o.cls ? ` class="${o.cls}"` : ""}><defs>${o.css ? `<style>${o.css}</style>` : ""}${defs}</defs>${body}${lay}</svg>`;
}

/* ---------------- polices intégrées à l'export ---------------- */
const fcache = {};
function blobToData(b){ return new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => ok(""); r.readAsDataURL(b); }); }
function embedFont(F){
  if (!F.g) return Promise.resolve("");
  return fcache[F.id] ||= (async () => {
    try{
      const css = await (await fetch("https://fonts.googleapis.com/css2?family=" + F.g.replace(/ /g, "+") + "&display=swap")).text();
      const blocks = css.split("/*");
      const blk = blocks.find(b => /^\s*latin\s*\*\//.test(b)) || css;
      const m = blk.match(/url\((https:[^)]+)\)/); if (!m) return "";
      const data = await blobToData(await (await fetch(m[1])).blob());
      return data ? `@font-face{font-family:'${F.fam}';font-weight:${F.w || 400};src:url(${data}) format('woff2');}` : "";
    }catch(e){ delete fcache[F.id]; return ""; }
  })();
}
async function fontCss(L){
  const used = [...new Set(L.layers.filter(l => l.t === "txt").map(l => l.f))].map(font);
  return (await Promise.all(used.map(embedFont))).join("");
}
async function exportSrc(L = S.logo, size = 800){
  if (L.useImg && L.img) return L.img;
  return SV(svg(L, { css:await fontCss(L), size }));
}
function loadImage(src){ return new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = src; }); }
async function png(size = 1000){
  const L = S.logo, img = await loadImage(await exportSrc(L, size));
  const cv = document.createElement("canvas"); cv.width = cv.height = size;
  const x = cv.getContext("2d");
  if (L.useImg && L.img){ x.fillStyle = "#fff"; x.fillRect(0, 0, size, size); const k = Math.min(size / img.width, size / img.height); x.drawImage(img, (size - img.width * k) / 2, (size - img.height * k) / 2, img.width * k, img.height * k); }
  else x.drawImage(img, 0, 0, size, size);
  return cv;
}

/* ---------------- état ---------------- */
const BG0 = () => ({ forme:"cercle", fill:"#0B3C8C", fill2:"#3FA7D6", grad:"aucun", motif:"aucun", motifC:"#FFFFFF", motifO:.15, bord:"#FFC914", bordW:12, anneau:false, anneauC:"#FFFFFF", anneauS:.72 });
const sym = (k, x, y, s, c, o = {}) => ({ id:nid(), t:"sym", k, x, y, s, c, c2:"auto", r:0, flip:false, ...o });
const txt = (v, x, y, s, f, c, o = {}) => ({ id:nid(), t:"txt", v, x, y, s, f, c, sc:"#1B1B1E", sw:0, ls:0, it:false, arc:"non", rad:150, w:330, r:0, ...o });
const frm = (k, x, y, w, h, c, o = {}) => ({ id:nid(), t:"forme", k, x, y, w, h, c, sc:"#1B1B1E", sw:0, ep:10, r:0, ...o });
const TPL = [
  { id:"badge", l:"Badge rond", make:() => ({ bg:{ ...BG0(), anneau:true, anneauC:"#FFC914", anneauS:.7 }, layers:[
      sym("robot", 200, 196, 150, "#FFC914"),
      txt("{nom}", 200, 200, 34, "russo", "#FFFFFF", { arc:"haut", rad:158, ls:1 }),
      txt("BLAISE ROBOTICS", 200, 200, 22, "chakra", "#FFC914", { arc:"bas", rad:158, ls:3 }),
      frm("etoile", 46, 200, 22, 22, "#FFC914"), frm("etoile", 354, 200, 22, 22, "#FFC914") ] }) },
  { id:"ecusson", l:"Écusson sportif", make:() => ({ bg:{ ...BG0(), forme:"ecusson", fill:"#C62828", bord:"#1B1B1E", bordW:10, motif:"rayures", motifO:.12 }, layers:[
      sym("eclair", 200, 150, 170, "#FFC914"),
      frm("ruban", 200, 288, 290, 62, "#1B1B1E"),
      txt("{nom}", 200, 288, 34, "bungee", "#FFFFFF", { w:270 }) ] }) },
  { id:"esport", l:"E-sport", make:() => ({ bg:{ ...BG0(), forme:"hexagone", fill:"#1B1B1E", fill2:"#6A4C93", grad:"rad", bord:"#3FA7D6", bordW:10 }, layers:[
      sym("chat", 200, 168, 190, "#3FA7D6", { c2:"#1B1B1E" }),
      txt("{nom}", 200, 318, 46, "russo", "#FFFFFF", { sc:"#6A4C93", sw:8, w:310 }) ] }) },
  { id:"vitesse", l:"Vitesse", make:() => ({ bg:{ ...BG0(), forme:"carre", fill:"#D7263D", fill2:"#F18F01", grad:"lin", bord:"#1B1B1E", bordW:10, motif:"rayons", motifO:.14 }, layers:[
      frm("vitesse", 112, 176, 140, 70, "#FFFFFF"),
      sym("fusee", 250, 168, 160, "#FFFFFF", { r:45, c2:"#E65100" }),
      txt("{nom}", 200, 322, 44, "bungee", "#FFFFFF", { it:true, sc:"#1B1B1E", sw:6, w:330 }) ] }) },
  { id:"monogramme", l:"Monogramme", make:() => ({ bg:{ ...BG0(), fill:"#FFFFFF", bord:"#0B3C8C", bordW:14, anneau:true, anneauC:"#0B3C8C", anneauS:.66 }, layers:[
      txt("{init}", 200, 196, 140, "blackops", "#0B3C8C", { w:220 }),
      txt("{nom}", 200, 200, 28, "chakra", "#0B3C8C", { arc:"bas", rad:150, ls:2 }),
      sym("engrenage", 200, 58, 44, "#0B3C8C") ] }) },
  { id:"sumo", l:"SUMO", make:() => ({ bg:{ ...BG0(), forme:"engrenage", fill:"#FFFFFF", bord:"#1B1B1E", motif:"points", motifC:"#1B1B1E", motifO:.08 }, layers:[
      sym("poing", 200, 168, 150, "#1B1B1E", { c2:"#FFFFFF" }),
      frm("bande", 200, 290, 260, 56, "#D7263D"),
      txt("{nom}", 200, 291, 32, "russo", "#FFFFFF", { w:230 }) ] }) },
  { id:"pixel", l:"Rétro pixel", make:() => ({ bg:{ ...BG0(), forme:"carre", fill:"#1B1B1E", bord:"#3FA7D6", bordW:8, motif:"grille", motifC:"#3FA7D6", motifO:.25 }, layers:[
      sym("manette", 200, 165, 190, "#FFC914", { c2:"#1B1B1E" }),
      txt("{nom}", 200, 318, 24, "pixel", "#3FA7D6", { w:330 }) ] }) },
  { id:"mini", l:"Minimaliste", make:() => ({ bg:{ ...BG0(), forme:"aucun" }, layers:[
      sym("engrenage", 200, 150, 200, "#0B3C8C"),
      sym("eclair", 200, 150, 74, "#FFC914"),
      txt("{nom}", 200, 318, 48, "orbitron", "#0B3C8C", { w:380 }) ] }) },
  { id:"nature", l:"Chez nous", make:() => ({ bg:{ ...BG0(), forme:"blason", fill:"#00838F", fill2:"#3FA7D6", grad:"lin", bord:"#FFFFFF", bordW:10, motif:"vagues", motifO:.18 }, layers:[
      sym("phare", 200, 150, 170, "#FFFFFF", { c2:"#00838F" }),
      txt("{nom}", 200, 292, 38, "righteous", "#FFFFFF", { w:300, sc:"#0B3C8C", sw:5 }) ] }) },
  { id:"vide", l:"Page blanche", make:() => ({ bg:{ ...BG0(), forme:"aucun" }, layers:[] }) }
];
function blank(){ const t = TPL[0].make(); return { v:2, bg:t.bg, layers:t.layers, img:null, useImg:false, ok:false }; }
/* reprise d'un logo créé avec la première version de l'appli */
function migrate(o){
  if (!o) return blank();
  if (o.v === 2 && o.bg && Array.isArray(o.layers)) return { ...blank(), ...o, bg:{ ...BG0(), ...o.bg } };
  const forme = BGF[o.forme] ? o.forme : "cercle", c1 = o.c1 || "#0B3C8C", c2 = o.c2 || "#FFC914";
  const L = { v:2, bg:{ ...BG0(), forme, fill:c1, bord:c2, bordW:14 }, layers:[], img:o.img || null, useImg:!!o.useImg, ok:!!o.ok };
  const hasP = o.picto && o.picto !== "aucun" && SYMS[o.picto], hasT = o.texte && o.texte !== "aucun";
  const fmap = ["arial", "chakra", "righteous", "georgia"];
  if (hasP) L.layers.push(sym(o.picto, 200, hasT ? 147 : 200, hasT ? 170 : 240, c2));
  if (hasT) L.layers.push(txt(o.texte === "init" ? "{init}" : "{nom}", 200, hasP ? 290 : 200, hasP ? 60 : 110, fmap[o.police || 0] || "arial", c2, { w:290 }));
  return L;
}

/* ================= interface ================= */
let tab = "modeles", sel = null, pencil = false, penC = "#FFFFFF", penW = 8, cat = 0;
let hist = [], fut = [], lastKey = "", lastT = 0;
let root = null;
const L = () => S.logo;
const selL = () => L().layers.find(l => l.id === sel);
const $r = q => root && root.querySelector(q);
const strip = o => { const { img, useImg, ok, ...rest } = o; return JSON.stringify(rest); };
function snap(key = ""){
  const now = Date.now();
  if (key && key === lastKey && now - lastT < 1200){ lastT = now; return; }
  hist.push(strip(L())); if (hist.length > 80) hist.shift(); fut = []; lastKey = key; lastT = now;
}
function restore(json){ const o = JSON.parse(json), cur = L(); S.logo = { ...o, img:cur.img, useImg:cur.useImg, ok:false }; if (!selL()) sel = null; }
function persist(){ L().ok = false; if (typeof refresh === "function") refresh(); else save(); }
function change(key, fn){ snap(key); fn(); persist(); renderStage(); }

function contrast(){ const B = L().bg; if (B.forme === "aucun") return "#0B3C8C"; return lum(B.fill) < .55 ? "#FFFFFF" : "#1B1B1E"; }
function addLayer(l){ snap(); L().layers.push(l); sel = l.id; tab = "element"; persist(); renderAll(); }
const ADD_TXT = {
  nom:   () => txt("{nom}", 200, 320, 44, "russo", contrast(), { w:320 }),
  init:  () => txt("{init}", 200, 200, 120, "blackops", contrast(), { w:240 }),
  devise:() => txt("{devise}", 200, 352, 20, "chakra", contrast(), { w:300, it:true }),
  libre: () => txt("Texte", 200, 200, 40, "russo", contrast()),
  arcH:  () => txt("{nom}", 200, 200, 32, "russo", contrast(), { arc:"haut", rad:150, ls:1 }),
  arcB:  () => txt("BLAISE ROBOTICS", 200, 200, 22, "chakra", contrast(), { arc:"bas", rad:150, ls:3 })
};

function mount(el){
  root = el;
  if (!L().layers.length && tab === "modeles") tab = "modeles";
  el.innerHTML = `
  <div class="intro">
    <h2>5. Le logo</h2>
    <p class="lead">Partez d'un modèle, puis personnalisez tout : le fond, les symboles, les textes, les formes… Cliquez sur un élément du logo pour le modifier, faites-le glisser pour le déplacer.</p>
    <div class="tips">
      <div class="tip"><b>🤔 Posez-vous les questions</b>Quel symbole fait penser à notre nom ? Quelles couleurs nous représentent ? Le logo reste-t-il lisible en tout petit ?</div>
      <div class="tip"><b>📋 Le règlement</b>Le logo doit être <span class="kw">en lien avec le concours</span>.</div>
      <div class="tip"><b>🎨 Conseil de designer</b>2 ou 3 couleurs bien contrastées, un symbole principal, un texte court : un logo simple, c'est un logo efficace.</div>
    </div>
  </div>
  <div class="lg-wrap">
    <div class="lg-left">
      <div class="lg-tools" id="lgTools"></div>
      <div class="lg-stage" id="lgStage" tabindex="0" aria-label="Logo : cliquez sur un élément pour le sélectionner, flèches pour le déplacer, Suppr pour l'effacer"></div>
      <p class="muted small" style="margin:6px 0 0">🖱 Glisser = déplacer · ⌨ flèches = ajuster (Maj = plus vite) · Suppr = effacer · Ctrl+Z = annuler</p>
      <div class="lg-mini" id="lgMini"></div>
      <div class="row" style="margin-top:12px" id="lgFoot"></div>
    </div>
    <div class="panel lg-right">
      <div class="lg-tabs" id="lgTabs"></div>
      <div id="lgPanel"></div>
    </div>
  </div>`;
  bind(el);
  renderAll();
}
function renderAll(){ renderStage(); renderTools(); renderTabs(); renderPanel(); }

function renderStage(){
  const st = $r("#lgStage"); if (!st) return;
  const Lg = L();
  if (Lg.useImg && Lg.img){ st.innerHTML = `<img src="${Lg.img}" alt="Notre logo dessiné" style="width:100%;height:100%;object-fit:contain">`; }
  else st.innerHTML = svg(Lg, { cls:"lg-svg" }) + `<div class="lg-sel"></div><div class="lg-guide v"></div><div class="lg-guide h"></div>`;
  st.classList.toggle("pencil", pencil);
  placeSel(); renderMini(); renderFoot();
}
function placeSel(){
  const st = $r("#lgStage"), box = $r(".lg-sel"); if (!st || !box) return;
  const g = sel && st.querySelector(`[data-id="${sel}"]`);
  if (!g){ box.style.display = "none"; return; }
  const r = g.getBoundingClientRect(), s = st.getBoundingClientRect();
  Object.assign(box.style, { display:"block", left:(r.left - s.left - 5) + "px", top:(r.top - s.top - 5) + "px", width:(r.width + 10) + "px", height:(r.height + 10) + "px" });
}
function renderMini(){
  const m = $r("#lgMini"); if (!m) return;
  const Lg = L(), one = sz => Lg.useImg && Lg.img ? `<img src="${Lg.img}" width="${sz}" height="${sz}" style="object-fit:contain" alt="">` : svg(Lg, { size:sz });
  m.innerHTML = `<span class="muted small">Lisible en petit ?</span>${one(96)}${one(48)}${one(24)}`;
}
function renderFoot(){
  const f = $r("#lgFoot"); if (!f) return;
  f.innerHTML = `<button class="btn ${L().ok ? "ghost" : ""}" data-la="ok">${L().ok ? "✓ Logo validé" : "✓ Valider ce logo"}</button>
    <button class="btn ghost" data-la="png" title="Image à fond transparent">⬇ PNG</button>
    <button class="btn ghost" data-la="svgdl" title="Image vectorielle, pour Impress ou Canva">⬇ SVG</button>`;
}
function renderTools(){
  const t = $r("#lgTools"); if (!t) return;
  t.innerHTML = `<button class="btn sm ghost" data-la="undo" ${hist.length ? "" : "disabled"} title="Annuler (Ctrl+Z)">↶ Annuler</button>
    <button class="btn sm ghost" data-la="redo" ${fut.length ? "" : "disabled"} title="Rétablir">↷ Rétablir</button>
    <button class="btn sm ${pencil ? "" : "ghost"}" data-la="pencil" aria-pressed="${pencil}">✏️ Crayon</button>
    ${pencil ? `<span class="lg-pen">${["#FFFFFF","#1B1B1E","#0B3C8C","#FFC914","#D7263D","#2E933C"].map(c => `<button class="lg-dot" style="background:${c}" data-la="penC" data-v="${c}" aria-pressed="${penC === c}" title="${c}"></button>`).join("")}
      <input type="range" min="2" max="30" value="${penW}" data-la-pen aria-label="Épaisseur du crayon" style="width:80px"></span>` : ""}
    <button class="btn sm danger" data-la="clear" style="margin-left:auto" title="Tout effacer">🗑 Tout effacer</button>`;
}
const TABS = [["modeles","🧩 Modèles"],["fond","🎨 Fond"],["ajouter","➕ Ajouter"],["element","✏️ Élément"],["calques","📚 Calques"],["dessin","🖼 Logo dessiné"]];
function renderTabs(){
  const t = $r("#lgTabs"); if (!t) return;
  t.innerHTML = TABS.map(([k, l]) => `<button data-la="tab" data-v="${k}" ${tab === k ? 'aria-current="page"' : ""}>${l}</button>`).join("");
}

/* ---------- petits composants ---------- */
const symIcon = (k, c = "#0B3C8C", b = "#FFFFFF") => `<svg viewBox="0 0 100 100">${SYMS[k].s(c, b)}</svg>`;
function colorRow(lbl, s, k, v, extra = ""){
  return `<div class="lg-row"><label>${lbl}</label><div class="lg-sw">${extra}${PAL.map(c => `<button style="background:${c}" data-la="set" data-s="${s}" data-k="${k}" data-v="${c}" aria-pressed="${v === c}" title="${c}"></button>`).join("")}<input type="color" value="${/^#[0-9a-f]{6}$/i.test(v) ? v : "#ffffff"}" data-li data-s="${s}" data-k="${k}" title="Autre couleur"></div></div>`;
}
function range(lbl, s, k, v, min, max, step = 1, unit = ""){
  return `<div class="lg-row"><label>${lbl}</label><div class="lg-rg"><input type="range" min="${min}" max="${max}" step="${step}" value="${v}" data-li data-s="${s}" data-k="${k}"><span class="val">${v}${unit}</span></div></div>`;
}
function choice(lbl, s, k, v, opts){
  return `<div class="lg-row"><label>${lbl}</label><div class="lg-ch">${opts.map(([val, l]) => `<button data-la="set" data-s="${s}" data-k="${k}" data-v="${val}" aria-pressed="${String(v) === String(val)}">${l}</button>`).join("")}</div></div>`;
}

function renderPanel(){
  const p = $r("#lgPanel"); if (!p) return;
  const Lg = L(), B = Lg.bg;
  if (tab === "modeles"){
    p.innerHTML = `<p class="muted small">Choisissez un point de départ. Tout reste modifiable ensuite (le nom de l'équipe s'écrit tout seul).</p>
      <div class="lg-tpl">${TPL.map(t => { const m = t.make(); return `<button data-la="tpl" data-v="${t.id}">${svg({ bg:m.bg, layers:m.layers }, { size:110 })}<span>${t.l}</span></button>`; }).join("")}</div>`;
  }
  else if (tab === "fond"){
    const sh = BGF[B.forme];
    p.innerHTML = `
      <h4>Forme du fond</h4>
      <div class="lg-gal">${Object.entries(BGF).map(([k, f]) => `<button data-la="set" data-s="b" data-k="forme" data-v="${k}" aria-pressed="${B.forme === k}"><svg viewBox="0 0 400 400">${f.outer ? `<path d="${f.outer}" fill="#0B3C8C"/>` : ""}${f.d ? `<path d="${f.d}" fill="#E3EAF7" stroke="#0B3C8C" stroke-width="${f.outer ? 0 : 22}"/>` : `<path d="M60 60 L340 340 M340 60 L60 340" stroke="#BF2D38" stroke-width="22"/>`}</svg>${f.l}</button>`).join("")}</div>
      ${sh && sh.d ? `
      <h4>Couleurs</h4>
      ${colorRow("Couleur du fond", "b", "fill", B.fill)}
      ${choice("Dégradé", "b", "grad", B.grad, [["aucun","Aucun"],["lin","Haut → bas"],["rad","Rayonnant"]])}
      ${B.grad !== "aucun" ? colorRow("2ᵉ couleur", "b", "fill2", B.fill2) : ""}
      <h4>Motif</h4>
      <div class="lg-gal sm">${Object.entries(MOTIFS).map(([k, l]) => `<button data-la="set" data-s="b" data-k="motif" data-v="${k}" aria-pressed="${B.motif === k}">${k === "aucun" ? "" : svg({ bg:{ ...B, forme:"carre", grad:"aucun", fill:"#E3EAF7", motif:k, motifC:"#0B3C8C", motifO:.6, bordW:0, anneau:false }, layers:[] }, { size:34 })}${l}</button>`).join("")}</div>
      ${B.motif !== "aucun" ? colorRow("Couleur du motif", "b", "motifC", B.motifC) + range("Intensité", "b", "motifO", B.motifO, .04, .7, .02) : ""}
      <h4>${sh.outer ? "Dents de l'engrenage" : "Bordure"}</h4>
      ${colorRow(sh.outer ? "Couleur des dents" : "Couleur de la bordure", "b", "bord", B.bord)}
      ${sh.outer ? "" : range("Épaisseur", "b", "bordW", B.bordW, 0, 30)}
      <h4>Anneau intérieur</h4>
      <label class="ck"><input type="checkbox" data-li data-s="b" data-k="anneau" ${B.anneau ? "checked" : ""}> Ajouter un anneau à l'intérieur du fond</label>
      ${B.anneau ? colorRow("Couleur de l'anneau", "b", "anneauC", B.anneauC) + range("Taille", "b", "anneauS", B.anneauS, .45, .95, .01) : ""}` : `<p class="muted small" style="margin-top:10px">Sans fond, le logo est transparent : seuls les éléments ajoutés sont visibles.</p>`}`;
  }
  else if (tab === "ajouter"){
    p.innerHTML = `
      <h4>Textes</h4>
      <div class="lg-ch">${[["nom","Nom de l'équipe"],["init","Initiales"],["devise","Devise"],["arcH","Nom en arc ⌒"],["arcB","Texte en arc ⌣"],["libre","Texte libre"]].map(([k, l]) => `<button data-la="addTxt" data-v="${k}">＋ ${l}</button>`).join("")}</div>
      <h4>Symboles</h4>
      <div class="lg-ch">${CATS.map((c, i) => `<button data-la="cat" data-v="${i}" aria-pressed="${cat === i}">${c}</button>`).join("")}</div>
      <div class="lg-gal" style="margin-top:8px">${Object.entries(SYMS).filter(([, s]) => s.cat === cat).map(([k, s]) => `<button data-la="addSym" data-v="${k}">${symIcon(k)}${s.l}</button>`).join("")}</div>
      <h4>Formes</h4>
      <p class="muted small">Un ruban ou un bandeau derrière le nom, des étoiles, des traits de vitesse…</p>
      <div class="lg-gal">${Object.entries(FORMES).map(([k, l]) => `<button data-la="addForme" data-v="${k}"><svg viewBox="-60 -60 120 120">${formeSVG({ k, w:k === "ruban" ? 70 : 100, h:k === "ruban" ? 28 : k === "bande" || k === "vitesse" ? 50 : 100, c:"#0B3C8C", sw:0, ep:10 })}</svg>${l}</button>`).join("")}</div>`;
  }
  else if (tab === "element") p.innerHTML = elementPanel();
  else if (tab === "calques"){
    const ls = [...Lg.layers].reverse();
    p.innerHTML = `<p class="muted small">Le premier de la liste est devant les autres. Cliquez pour sélectionner.</p>
      ${ls.length ? `<ul class="lg-layers">${ls.map(l => `<li class="${l.id === sel ? "on" : ""}"><button class="nm" data-la="sel" data-v="${l.id}">${layerIcon(l)} ${E(layerName(l))}</button><button data-la="zup" data-v="${l.id}" title="Vers l'avant">▲</button><button data-la="zdown" data-v="${l.id}" title="Vers l'arrière">▼</button><button data-la="delId" data-v="${l.id}" title="Supprimer">🗑</button></li>`).join("")}</ul>` : `<p class="muted">Aucun élément : ajoutez-en dans l'onglet « ➕ Ajouter ».</p>`}`;
  }
  else if (tab === "dessin"){
    p.innerHTML = `<p>Vous avez dessiné votre logo sur papier ou avec un autre logiciel ? Importez-le ou photographiez-le : il remplacera le logo composé ici.</p>
      <div class="row"><label class="btn sm ghost">🖼 Importer une image<input type="file" accept="image/*" hidden data-lfile></label><button class="btn sm ghost" data-la="cam">📷 Photographier un dessin</button></div>
      ${Lg.img ? `<div style="margin-top:12px; display:flex; gap:14px; align-items:center"><img src="${Lg.img}" alt="" style="width:120px; height:120px; object-fit:contain; border:1px solid var(--line); border-radius:10px; background:#fff">
        <div><label class="ck"><input type="radio" name="lgsrc" data-la="useImg" data-v="1" ${Lg.useImg ? "checked" : ""}> Utiliser notre logo dessiné</label>
        <label class="ck"><input type="radio" name="lgsrc" data-la="useImg" data-v="0" ${!Lg.useImg ? "checked" : ""}> Utiliser le logo composé ici</label></div></div>` : ""}`;
  }
}
const layerIcon = l => l.t === "sym" ? `<span class="ic">${symIcon(l.k, "#0B3C8C")}</span>` : l.t === "txt" ? `<span class="ic t">T</span>` : l.t === "trait" ? `<span class="ic t">✏️</span>` : `<span class="ic"><svg viewBox="-60 -60 120 120">${formeSVG({ ...l, w:100, h:l.k === "ruban" ? 30 : 60, sw:0 })}</svg></span>`;
const layerName = l => l.t === "sym" ? (SYMS[l.k]?.l || "Symbole") : l.t === "txt" ? `« ${resolve(l.v).slice(0, 22)} »${l.arc !== "non" ? " (arc)" : ""}` : l.t === "trait" ? "Dessin au crayon" : (FORMES[l.k] || "Forme");

function elementPanel(){
  const l = selL();
  if (!l) return `<p class="muted">Cliquez sur un élément du logo pour le sélectionner, ou ajoutez-en un dans l'onglet « ➕ Ajouter ».</p>`;
  const head = `<div class="lg-elhead"><b>${layerIcon(l)} ${E(layerName(l))}</b>
    <div class="lg-ch"><button data-la="dup">⧉ Dupliquer</button><button data-la="zup" data-v="${l.id}">▲ Devant</button><button data-la="zdown" data-v="${l.id}">▼ Derrière</button>${l.t !== "trait" ? `<button data-la="cx">↔ Centrer</button><button data-la="cy">↕ Centrer</button>` : ""}<button data-la="delId" data-v="${l.id}" class="dz">🗑 Supprimer</button></div></div>`;
  let h = "";
  if (l.t === "sym"){
    h = `<h4>Symbole</h4><div class="lg-gal xs">${Object.entries(SYMS).map(([k, s]) => `<button data-la="set" data-s="l" data-k="k" data-v="${k}" aria-pressed="${l.k === k}" title="${s.l}">${symIcon(k)}</button>`).join("")}</div>
      ${colorRow("Couleur", "l", "c", l.c)}
      ${colorRow("Couleur des détails", "l", "c2", l.c2, `<button class="auto" data-la="set" data-s="l" data-k="c2" data-v="auto" aria-pressed="${l.c2 === "auto"}" title="Comme le fond">auto</button>`)}
      ${range("Taille", "l", "s", l.s, 20, 400)}
      ${range("Rotation", "l", "r", l.r, -180, 180, 1, "°")}
      <label class="ck"><input type="checkbox" data-li data-s="l" data-k="flip" ${l.flip ? "checked" : ""}> Retourner (effet miroir)</label>`;
  } else if (l.t === "txt"){
    h = `<h4>Texte</h4>
      <input type="text" value="${E(l.v)}" maxlength="40" data-li data-s="l" data-k="v" aria-label="Texte">
      <div class="lg-ch" style="margin-top:6px">${[["{nom}","Nom"],["{init}","Initiales"],["{devise}","Devise"],["{classe}","Classe"]].map(([t, n]) => `<button data-la="tok" data-v="${t}" title="Insérer ${t}">＋ ${n}</button>`).join("")}</div>
      <p class="muted small" style="margin:4px 0 0">{nom}, {init}, {devise} et {classe} sont remplacés automatiquement.</p>
      <h4>Police</h4>
      <div class="lg-fonts">${FONTS.map(F => `<button data-la="set" data-s="l" data-k="f" data-v="${F.id}" aria-pressed="${l.f === F.id}" style="font-family:${E(fcss(F))}; font-weight:${F.w || 400}">${F.l}</button>`).join("")}</div>
      ${range("Taille", "l", "s", l.s, 10, 180)}
      ${choice("Disposition", "l", "arc", l.arc, [["non","Droit"],["haut","Arc ⌒"],["bas","Arc ⌣"]])}
      ${l.arc === "non" ? range("Largeur max.", "l", "w", l.w, 60, 400) : range("Rayon de l'arc", "l", "rad", l.rad, 50, 200)}
      ${colorRow("Couleur", "l", "c", l.c)}
      ${range("Contour", "l", "sw", l.sw, 0, 16)}
      ${l.sw > 0 ? colorRow("Couleur du contour", "l", "sc", l.sc) : ""}
      ${range("Espacement", "l", "ls", l.ls, -2, 20)}
      ${range("Rotation", "l", "r", l.r, -180, 180, 1, "°")}
      <label class="ck"><input type="checkbox" data-li data-s="l" data-k="it" ${l.it ? "checked" : ""}> Italique (effet vitesse)</label>`;
  } else if (l.t === "forme"){
    h = `<h4>Forme</h4>
      <div class="lg-ch">${Object.entries(FORMES).map(([k, n]) => `<button data-la="set" data-s="l" data-k="k" data-v="${k}" aria-pressed="${l.k === k}">${n}</button>`).join("")}</div>
      ${colorRow("Couleur", "l", "c", l.c)}
      ${range("Largeur", "l", "w", l.w, 10, 400)}
      ${NOH.includes(l.k) ? "" : range("Hauteur", "l", "h", l.h, 6, 400)}
      ${l.k === "anneau" ? range("Épaisseur", "l", "ep", l.ep, 2, 40) : l.k === "vitesse" ? "" : range("Contour", "l", "sw", l.sw, 0, 16) + (l.sw > 0 ? colorRow("Couleur du contour", "l", "sc", l.sc) : "")}
      ${range("Rotation", "l", "r", l.r, -180, 180, 1, "°")}`;
  } else if (l.t === "trait"){
    h = `${colorRow("Couleur", "l", "c", l.c)}${range("Épaisseur", "l", "w", l.w, 2, 30)}`;
  }
  return head + h;
}

/* ---------- événements ---------- */
function parseV(el){ return el.type === "checkbox" ? el.checked : (el.type === "range" || el.type === "number") ? +el.value : el.value; }
function target(s){ return s === "l" ? selL() : s === "b" ? L().bg : L(); }
const NUM = new Set(["s","r","w","h","sw","ls","rad","ep","bordW","motifO","anneauS"]);
function bind(el){
  el.addEventListener("click", e => {
    const b = e.target.closest("[data-la]"); if (!b || !el.contains(b)) return;
    if (b.type !== "radio") e.preventDefault();
    act(b.dataset.la, b);
  });
  el.addEventListener("input", e => {
    const t = e.target;
    if (t.matches("[data-la-pen]")){ penW = +t.value; return; }
    if (!t.matches("[data-li]")) return;
    const o = target(t.dataset.s); if (!o) return;
    const k = t.dataset.k, v = parseV(t);
    change((t.dataset.s) + k + (sel || ""), () => { o[k] = v; });
    const val = t.parentElement.querySelector(".val"); if (val) val.textContent = v + (k === "r" ? "°" : "");
    if (t.type === "checkbox" || t.type === "color") renderPanel();
  });
  el.addEventListener("change", e => {
    const t = e.target;
    if (t.matches("[data-lfile]")){ const f = t.files[0]; if (f) fileToData(f, "fit").then(d => setPhoto({ type:"logo" }, d)); return; }
    if (t.matches('[data-li][data-k="sw"]')) renderPanel();
    if (t.matches("[data-li]")) renderTabs();
  });
  const st = $r("#lgStage");
  st.addEventListener("pointerdown", down);
  st.addEventListener("pointermove", move);
  st.addEventListener("pointerup", up);
  st.addEventListener("pointercancel", up);
  st.addEventListener("keydown", key);
  window.addEventListener("resize", placeSel);
}
function svgPt(e){
  const s = $r(".lg-svg"); if (!s) return { x:0, y:0 };
  const p = s.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
  return p.matrixTransform(s.getScreenCTM().inverse());
}
let drag = null;
function down(e){
  if (L().useImg && L().img) return;
  const st = $r("#lgStage"); st.focus({ preventScroll:true });
  const p = svgPt(e);
  if (pencil){
    snap();
    const l = { id:nid(), t:"trait", x:0, y:0, d:`M${r1(p.x)} ${r1(p.y)}`, c:penC, w:penW, last:p };
    L().layers.push(l); drag = { pen:l }; st.setPointerCapture(e.pointerId); renderStage(); return;
  }
  const g = e.target.closest("[data-id]");
  if (!g){ if (sel){ sel = null; placeSel(); if (tab === "element") renderPanel(); } return; }
  const l = L().layers.find(x => x.id === g.dataset.id); if (!l) return;
  const changed = sel !== l.id; sel = l.id;
  drag = { l, p0:p, x0:l.x, y0:l.y, moved:false };
  st.setPointerCapture(e.pointerId);
  if (changed || tab !== "element"){ tab = "element"; renderTabs(); renderPanel(); }
  placeSel();
}
function move(e){
  if (!drag) return;
  const p = svgPt(e);
  if (drag.pen){
    const l = drag.pen, q = l.last;
    if (Math.hypot(p.x - q.x, p.y - q.y) < 2) return;
    l.d += ` L${r1(p.x)} ${r1(p.y)}`; l.last = p; renderStage(); return;
  }
  const dx = p.x - drag.p0.x, dy = p.y - drag.p0.y;
  if (!drag.moved && Math.hypot(dx, dy) < 2) return;
  if (!drag.moved){ snap(); drag.moved = true; }
  let x = drag.x0 + dx, y = drag.y0 + dy;
  const snapX = drag.l.t !== "trait" && Math.abs(x - 200) < 6, snapY = drag.l.t !== "trait" && Math.abs(y - 200) < 6;
  if (snapX) x = 200; if (snapY) y = 200;
  drag.l.x = r1(x); drag.l.y = r1(y);
  renderStage();
  $r(".lg-guide.v")?.classList.toggle("on", snapX);
  $r(".lg-guide.h")?.classList.toggle("on", snapY);
}
function up(){
  if (!drag) return;
  if (drag.pen){ delete drag.pen.last; persist(); }
  else if (drag.moved) persist();
  drag = null;
  $r(".lg-guide.v")?.classList.remove("on"); $r(".lg-guide.h")?.classList.remove("on");
  renderStage(); renderTools();
}
function key(e){
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z"){ e.preventDefault(); act(e.shiftKey ? "redo" : "undo"); return; }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y"){ e.preventDefault(); act("redo"); return; }
  const l = selL(); if (!l) return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "d"){ e.preventDefault(); act("dup"); return; }
  const k = e.shiftKey ? 10 : 2, mv = { ArrowLeft:[-k,0], ArrowRight:[k,0], ArrowUp:[0,-k], ArrowDown:[0,k] }[e.key];
  if (mv){ e.preventDefault(); change("key" + l.id, () => { l.x = r1(l.x + mv[0]); l.y = r1(l.y + mv[1]); }); return; }
  if (e.key === "Delete" || e.key === "Backspace"){ e.preventDefault(); act("delId", { dataset:{ v:l.id } }); }
}
function zmove(id, d){
  const a = L().layers, i = a.findIndex(x => x.id === id), j = i + d;
  if (i < 0 || j < 0 || j >= a.length) return;
  snap(); [a[i], a[j]] = [a[j], a[i]]; persist(); renderAll();
}
async function act(a, b){
  const v = b?.dataset?.v, Lg = L();
  switch (a){
    case "tab": tab = v; renderTabs(); renderPanel(); break;
    case "cat": cat = +v; renderPanel(); break;
    case "tpl": {
      const t = TPL.find(x => x.id === v); if (!t) return;
      if (Lg.layers.length && !confirm(`Remplacer le logo actuel par le modèle « ${t.l} » ?\n(Le bouton « ↶ Annuler » permet de revenir en arrière.)`)) return;
      snap(); const m = t.make(); Lg.bg = m.bg; Lg.layers = m.layers; Lg.useImg = false; sel = null; persist(); renderAll(); break;
    }
    case "addTxt": addLayer(ADD_TXT[v]()); break;
    case "addSym": addLayer(sym(v, 200, 200, 140, contrast())); break;
    case "addForme": {
      const sz = { ruban:[300,60], bande:[280,56], vitesse:[150,70], etoile:[50,50], eclat:[120,120], anneau:[300,300], rect:[200,80], cercle:[120,120] }[v] || [120,120];
      const back = v === "ruban" || v === "bande" || v === "anneau";   // placées derrière les autres éléments
      const l = frm(v, 200, v === "ruban" || v === "bande" ? 300 : 200, sz[0], sz[1], v === "anneau" ? contrast() : (Lg.bg.forme === "aucun" ? "#FFC914" : Lg.bg.bord));
      snap(); if (back) Lg.layers.unshift(l); else Lg.layers.push(l);
      sel = l.id; tab = "element"; persist(); renderAll();
      break;
    }
    case "sel": sel = v; tab = "element"; renderAll(); break;
    case "set": {
      const o = target(b.dataset.s); if (!o) return;
      const k = b.dataset.k; snap();
      o[k] = NUM.has(k) ? +v : v;
      if (k === "forme" && v !== "aucun" && b.dataset.s === "b" && Lg.useImg) Lg.useImg = false;
      persist(); renderStage(); renderPanel(); break;
    }
    case "tok": { const l = selL(); if (!l) return; snap(); l.v = (l.v === "Texte" ? "" : l.v) + v; persist(); renderStage(); renderPanel(); break; }
    case "dup": { const l = selL(); if (!l) return; snap(); const c = { ...JSON.parse(JSON.stringify(l)), id:nid(), x:l.x + 16, y:l.y + 16 }; Lg.layers.splice(Lg.layers.indexOf(l) + 1, 0, c); sel = c.id; persist(); renderAll(); break; }
    case "delId": { snap(); Lg.layers = Lg.layers.filter(x => x.id !== v); if (sel === v) sel = null; persist(); renderAll(); break; }
    case "zup": zmove(v, 1); break;
    case "zdown": zmove(v, -1); break;
    case "cx": { const l = selL(); if (l) change("", () => { l.x = 200; }); break; }
    case "cy": { const l = selL(); if (l) change("", () => { l.y = 200; }); break; }
    case "undo": if (hist.length){ fut.push(strip(Lg)); restore(hist.pop()); lastKey = ""; persist(); renderAll(); } break;
    case "redo": if (fut.length){ hist.push(strip(Lg)); restore(fut.pop()); lastKey = ""; persist(); renderAll(); } break;
    case "pencil": pencil = !pencil; if (pencil){ sel = null; penC = contrast(); } renderStage(); renderTools(); break;
    case "penC": penC = v; renderTools(); break;
    case "clear": if (Lg.layers.length && confirm("Effacer tous les éléments du logo ? (« ↶ Annuler » permet de revenir en arrière)")){ snap(); Lg.layers = []; sel = null; persist(); renderAll(); } break;
    case "ok": Lg.ok = !Lg.ok; if (typeof refresh === "function") refresh(); renderFoot(); break;
    case "png": dlCanvas(await png(1000), `logo-${slug(teamName())}.png`); break;
    case "svgdl": { const s = await exportSrc(Lg, 800); if (Lg.useImg && Lg.img){ dlCanvas(await png(1000), `logo-${slug(teamName())}.png`); } else dlBlob(new Blob([decodeURIComponent(s.split(",")[1])], { type:"image/svg+xml" }), `logo-${slug(teamName())}.svg`); break; }
    case "cam": openCam({ type:"logo" }, "Photographier le dessin du logo"); break;
    case "useImg": Lg.useImg = v === "1" && !!Lg.img; Lg.ok = false; persist(); renderAll(); break;
  }
}

return { blank, migrate, svg, exportSrc, png, mount, initiales, SYMS, FONTS };
})();
