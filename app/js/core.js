/* js/core.js — Nahw Saghîr
   Outils partagés par toutes les leçons : langue (FR/عربي), mémoire locale, catégories
   grammaticales, références coraniques, et les moteurs communs (carte en arbre,
   explorateur de versets, exercices). Chargé en premier. Ses déclarations de haut
   niveau sont visibles des fichiers suivants (scripts classiques, même portée globale). */
const $ = s => document.querySelector(s);
const ar = (t, cls='') => `<span class="ar ${cls}" lang="ar" dir="rtl">${t}</span>`;

/* ---------- Icônes (traits, 24 × 24) ---------- */
const ICONS = {
  carte:'<circle cx="19" cy="12" r="2.4"/><circle cx="5" cy="5.5" r="2.4"/><circle cx="5" cy="18.5" r="2.4"/><path d="M16.6 12H12M7.4 5.5H10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H7.4"/>',
  prof:'<path d="M20.5 11.6c0 4.1-3.8 7.4-8.5 7.4-1 0-2-.2-2.9-.4L4 20.5l1.4-3.9a6.900 6.900 0 0 1-1.900-5c0-4.100 3.800-7.400 8.500-7.400s8.500 3.300 8.500 7.400z"/><path d="M8.600 10h6.800M8.600 13.200h4.200"/>',
  labo:'<path d="M9.500 3.500h5M10.500 3.500v5.600L5 18.200a1.600 1.600 0 0 0 1.400 2.300h11.200a1.600 1.600 0 0 0 1.400-2.300L13.500 9.100V3.500"/><path d="M7.700 14.500h8.600"/>',
  coran:'<path d="M3 5.700c2.600-1.300 6-1.200 9 .7 3-1.900 6.400-2 9-.7v13c-2.600-1.300-6-1.200-9 .7-3-1.900-6.400-2-9-.7z"/><path d="M12 6.400v13"/>',
  exos:'<rect x="3.500" y="3.500" width="17" height="17" rx="5"/><path d="M8 12.300l2.800 2.800L16 9.500"/>',
  fiche:'<path d="M6 3.500h8.500L19 8v11a1.500 1.500 0 0 1-1.500 1.500h-11A1.500 1.500 0 0 1 5 19V4.500a1 1 0 0 1 1-1z"/><path d="M14 3.700V8.500h4.800M8.500 12.500h7M8.500 16h4.500"/>',
  lecon:'<path d="M4 5h16M4 5v11.500a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V5M12 17.500v2.500M8.500 20.500h7"/><path d="M8 9.500h8M8 13h5"/>',
  parcours:'<circle cx="6" cy="19" r="2.300"/><circle cx="18" cy="5" r="2.300"/><path d="M8.300 19H15a3.500 3.500 0 0 0 0-7H9a3.500 3.500 0 0 1 0-7h6.700"/>',
  reviser:'<path d="M4 12a8 8 0 0 1 13.700-5.600L20 8.500M20 4v4.500h-4.500M20 12a8 8 0 0 1-13.700 5.600L4 15.500M4 20v-4.500h4.500"/>',
  reglages:'<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.600"/><circle cx="8" cy="17" r="2.600"/>',
  plume:'<path d="M4 20c1-6.500 5-13.500 16-16-1 6-4 9.500-8.500 10.500L8 15M4 20l5-6.500"/>',
  croix:'<path d="M6 6l12 12M18 6L6 18"/>',
  retour:'<path d="M14.500 5.500L8 12l6.500 6.500"/>',
  suite:'<path d="M9.500 5.500L16 12l-6.500 6.500"/>',
  bas:'<path d="M6 9.500l6 6 6-6"/>',
  fait:'<path d="M5.500 12.500l4.300 4.300L18.500 8"/>',
  jouer:'<path d="M8 5.500v13l10.500-6.500z" fill="currentColor"/>'
};
const ico = (n, cls='') => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

/* Titre arabe dont les voyelles sont en or : la couleur est dans la police (tools/build_font.py). */
const harakat = t => `<span class="hk" lang="ar" dir="rtl">${t}</span>`;

/* Étoile à huit branches (deux carrés) : numéro de leçon. */
const star = (txt, cls='') => `<span class="star ${cls}"><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="10" y="10" width="28" height="28" rx="5"/><rect x="10" y="10" width="28" height="28" rx="5" transform="rotate(45 24 24)"/></svg><b>${txt}</b></span>`;

/* Anneau de six segments : les six étapes d'une leçon. st = tableau de 6 états ('done', 'now', ''). */
function ring6(st, inner){
  const R = 122, C = 130, gap = 7;
  const pt = a => { const r = (a-90)*Math.PI/180; return `${(C+R*Math.cos(r)).toFixed(2)} ${(C+R*Math.sin(r)).toFixed(2)}`; };
  return `<div class="ring6"><svg viewBox="0 0 260 260" aria-hidden="true">${st.map((s,i)=>`<path class="${s}" style="--i:${i}" pathLength="1" d="M${pt(i*60+gap/2)}A${R} ${R} 0 0 1 ${pt((i+1)*60-gap/2)}"/>`).join('')}</svg><div class="ring6-c">${inner}</div></div>`;
}
/* Petit anneau de score. */
function scoreRing(s, n, size=64){
  const r = 27, c = 2*Math.PI*r, p = s==null ? 0 : s/n;
  return `<span class="sring" style="--s:${size}px" role="img" aria-label="${s==null ? T('Pas encore de score','لَا نَتِيجَةَ بَعْدُ') : T(`Meilleur score : ${s} sur ${n}`,`أَفْضَلُ نَتِيجَةٍ: ${AN(s)} مِنْ ${AN(n)}`)}"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="${r}"/>${p?`<circle class="v" cx="32" cy="32" r="${r}" stroke-dasharray="${(c*p).toFixed(1)} ${c.toFixed(1)}"/>`:''}</svg><b>${s==null?'–':AN(s)}</b></span>`;
}

/* ---------- Mémoire locale (facultative) ---------- */
const KEY = 'nahw-app-v3';
let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch(e){ saved = {}; }
if (!saved.done) { try { const old = JSON.parse(localStorage.getItem('nahw-l1-v2')||'{}'); if (old && old.done && old.done.l1) saved.done = {l1:true}; if (old && old.lang) saved.lang = old.lang; } catch(e){} }
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch(e){} };
saved.done = saved.done || {}; saved.pos = saved.pos || {}; saved.best = saved.best || {}; saved.steps = saved.steps || {};
let LANG = saved.lang === 'ar' ? 'ar' : 'fr';
// Espaces insécables du français (« : », « ? », guillemets…), posées à l'affichage : rien à écrire dans les leçons.
const typo = s => typeof s === 'string' ? s.replace(/ (?=[:;!?»])/g, '\u00a0').replace(/« /g, '«\u00a0') : s;
const T = (fr, a) => LANG === 'ar' ? a : typo(fr);
const L = o => (o && typeof o === 'object') ? (LANG === 'ar' ? o.ar : typo(o.fr)) : o;
// Chiffres arabes en mode arabe. Le zéro arabe est un point (٠) : jamais de « · » à côté d'un chiffre, il se lirait ٢٠ au lieu de ٢.
const AN = n => LANG==='ar' ? String(n).replace(/ · /g, '، ').replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) : String(n);
// Référence courte « 96:1 » à la suite d'un mot cité, dans une pastille.
const rf = r => `<small class="rf">${AN(r)}</small>`;
const PROF = () => `<span class="prof-badge" role="img" aria-label="${T('Le prof','الْأُسْتَاذُ')}">${ico('plume')}</span>`;
const arWrap = s => s.replace(/([؀-ۿ][؀-ۿً-ْٰـ]*(?:\s[؀-ۿ][؀-ۿً-ْٰـ]*)*)/g, m => LANG==='ar'? m : ar(m));

/* ---------- Catégories (toutes leçons) ---------- */
const CATS = {
  ism:    {ar:'اِسْمٌ',         fr:'Nom',                 col:'ism'},
  fiil:   {ar:'فِعْلٌ',         fr:'Verbe',               col:'fiil'},
  madi:   {ar:'فِعْلٌ مَاضٍ',    fr:'Verbe au passé',      col:'fiil'},
  mudari: {ar:'فِعْلٌ مُضَارِعٌ', fr:'Verbe inaccompli',    col:'fiil'},
  amr:    {ar:'فِعْلُ أَمْرٍ',   fr:'Verbe à l’impératif', col:'fiil'},
  harf:   {ar:'حَرْفٌ',         fr:'Particule',           col:'harf'},
  nak:    {ar:'نَكِرَةٌ',        fr:'Indéfini',            col:'nak'},
  mar:    {ar:'مَعْرِفَةٌ',      fr:'Défini',              col:'mar'},
  damir:  {ar:'مَعْرِفَةٌ · ضَمِيرٌ',        sar:'ضَمِيرٌ',            fr:'Défini · pronom',          sfr:'Pronom',            col:'mar'},
  alam:   {ar:'مَعْرِفَةٌ · عَلَمٌ',         sar:'عَلَمٌ',             fr:'Défini · nom propre',      sfr:'Nom propre',        col:'mar'},
  ishara: {ar:'مَعْرِفَةٌ · اسْمُ إِشَارَةٍ', sar:'اسْمُ إِشَارَةٍ',     fr:'Défini · démonstratif',    sfr:'Démonstratif',      col:'mar'},
  mawsul: {ar:'مَعْرِفَةٌ · اسْمٌ مَوْصُولٌ', sar:'اسْمٌ مَوْصُولٌ',     fr:'Défini · relatif',         sfr:'Relatif',           col:'mar'},
  al:     {ar:'مَعْرِفَةٌ · مُعَرَّفٌ بِأَلْ', sar:'الْمُعَرَّفُ بِأَلْ', fr:'Défini · par أَلْ',        sfr:'Défini par أَلْ',    col:'mar'},
  mudaf:  {ar:'مَعْرِفَةٌ · مُضَافٌ إِلَى مَعْرِفَةٍ', sar:'الْمُضَافُ إِلَى مَعْرِفَةٍ', fr:'Défini · annexé à un défini', sfr:'Annexé à un défini', col:'mar'},
  xfiil:  {ar:'فِعْلٌ',         fr:'Verbe (pas un nom)',  col:'oth'},
  xharf:  {ar:'حَرْفٌ',         fr:'Particule (pas un nom)', col:'oth'},
  other:  {ar:'اسْمٌ',          fr:'Nom (vu plus tard)',  col:'oth'}
};
const catLabel = c => LANG==='ar' ? ar(CATS[c].ar) : `${CATS[c].fr.toLowerCase()} (${ar(CATS[c].ar)})`;
const SETS = {
  fam:['ism','madi','mudari','amr','harf'],
  nm:['nak','mar'],
  type:['damir','alam','ishara','mawsul','al','mudaf']
};
const SET_PROMPT = {
  fam:{fr:'Quelle est la famille du mot souligné ?', ar:'مَا قِسْمُ الْكَلِمَةِ الْمُشَارِ إِلَيْهَا؟'},
  nm:{fr:'Le nom souligné est-il نَكِرَةٌ ou مَعْرِفَةٌ ?', ar:'هَلِ الِاسْمُ الْمُشَارُ إِلَيْهِ نَكِرَةٌ أَمْ مَعْرِفَةٌ؟'},
  type:{fr:'Quel type de مَعْرِفَةٌ est le mot souligné ?', ar:'مَا نَوْعُ الْمَعْرِفَةِ الْمُشَارِ إِلَيْهَا؟'}
};

const SURA = {1:'الْفَاتِحَة',2:'الْبَقَرَة',5:'الْمَائِدَة',11:'هُود',12:'يُوسُف',19:'مَرْيَم',20:'طه',48:'الْفَتْح',53:'النَّجْم',73:'الْمُزَّمِّل',81:'التَّكْوِير',82:'الِانْفِطَار',94:'الشَّرْح',96:'الْعَلَق',97:'الْقَدْر',103:'الْعَصْر',105:'الْفِيل',108:'الْكَوْثَر',110:'النَّصْر',112:'الْإِخْلَاص',113:'الْفَلَق'};
const refTag = r => { const [s,v] = r.split(':'); return `<span class="ref">${T(`Coran ${s}:${v}`, `${SURA[s]}: ${AN(v)}`)}</span>`; };

/* =====================================================================
   MOTEURS PARTAGÉS : schéma, versets, exercices
   ===================================================================== */
/* --- Carte dépliable (arbre) --- */
const N = (label, fl, col, info, ex, kids) => ({label, fl, col, info, ex, kids});
const I = (fr, a) => ({fr, ar:a});
function countLeaves(n){ return n.kids && n.kids.length ? n.kids.reduce((a,k)=>a+countLeaves(k),0) : 1; }
function allPaths(n, p, out){ if ((n.kids&&n.kids.length) || n.info || n.ex) out[p]=true; (n.kids||[]).forEach((k,i)=>allPaths(k,p+'.'+i,out)); return out; }
function exChips(n){ return n.ex ? `<span class="mm-ex">${n.ex.map(e=>`<span lang="ar">${e[0]}${e[1]?`<small>${AN(e[1])}</small>`:''}</span>`).join('')}</span>` : ''; }
function treeHtml(Ls, n, p, depth, col){
  const c = n.col || col || '';
  const open = !!Ls.ui.open[p], sel = Ls.ui.sel === p;
  const kids = n.kids && n.kids.length ? n.kids : null;
  const box = `<button type="button" class="mm-box ${sel?'sel':''}" data-tn="${p}" ${kids?`aria-expanded="${open}"`:''}>
      <span class="mm-l" lang="ar">${n.label}</span>
      ${n.fl && LANG==='fr' ? `<span class="mm-fr">${n.fl}</span>` : ''}
      ${kids ? `<span class="mm-badge"><bdi dir="ltr">${open?'−':'+'+AN(kids.length)}</bdi></span>` : ''}
      ${!kids ? exChips(n) : ''}
    </button>`;
  const fresh = Ls.ui.fresh === p;
  return `<div class="mm-node d${depth} ${c}">${box}${open && kids ? `<div class="mm-kids ${fresh?'fresh':''}">${kids.map((k,i)=>`<div class="mm-kid" style="--i:${i}">${treeHtml(Ls,k,p+'.'+i,depth+1,c)}</div>`).join('')}</div>` : ''}</div>`;
}
function nodeAt(Ls, p){ let n = Ls.tree, col = n.col||''; p.split('.').slice(1).forEach(i=>{ n = n.kids[+i]; col = n.col || col; }); return {n, col}; }
function panelHtml(Ls){
  const {n, col} = nodeAt(Ls, Ls.ui.sel);
  const kids = n.kids && n.kids.length;
  return `<div class="mm-panel ${col}">
    <h3 lang="ar" dir="rtl">${n.label}</h3>
    ${n.fl && LANG==='fr' ? `<p class="pfr">${n.fl}</p>` : ''}
    ${n.info ? `<p>${arWrap(L(n.info))}</p>` : ''}
    ${n.ex ? `<div class="tex">${n.ex.map(e=>`<span class="chip ${col}">${ar(e[0])}${e[1]?` <small>${AN(e[1])}</small>`:''}</span>`).join('')}</div>` : ''}
    ${kids ? `<p class="small muted" style="margin:6px 0 0">${Ls.ui.open[Ls.ui.sel] ? T('Touche encore cette case pour replier sa branche.','الْمِسْهَا مَرَّةً أُخْرَى لِإِغْلَاقِ فَرْعِهَا.') : T(`Touche la case pour voir ses ${kids} branches.`,'الْمِسِ الْخَانَةَ لِتَرَى فُرُوعَهَا.')}</p>` : ''}
  </div>`;
}
function renderSchema(Ls){
  const S = Ls.schema;
  return `
    <h1>${L(S.h1)}</h1>
    <div class="prof">${PROF()}<p>${L(S.prof)}</p></div>
    <div class="tree-bar">
      <button class="ghost" type="button" data-act="treeall">${T('Tout déplier','افْتَحِ الْكُلَّ')}</button>
      <button class="ghost" type="button" data-act="treenone">${T('Tout replier','أَغْلِقِ الْكُلَّ')}</button>
    </div>
    <div class="mm-wrap" id="treeWrap"><div class="mm" id="tree">${treeHtml(Ls, Ls.tree, 'r', 0, '')}</div></div>
    <div id="treePanel">${panelHtml(Ls)}</div>
    <p class="tap-hint">${T('L’arbre se réduit pour tenir dans l’écran ; s’il est encore trop large, fais-le glisser.','تَصْغُرُ الشَّجَرَةُ لِتَتَّسِعَ لَهَا الشَّاشَةُ، فَإِنْ لَمْ تَتَّسِعْ فَاسْحَبْهَا.')}</p>`;
}
function fitTree(){
  const wrap = $('#treeWrap'), t = $('#tree'); if (!wrap || !t) return;
  t.style.zoom = '';
  const cs = getComputedStyle(wrap);
  const avail = wrap.clientWidth - (parseFloat(cs.paddingLeft)||0) - (parseFloat(cs.paddingRight)||0);
  const need = t.scrollWidth || t.getBoundingClientRect().width;
  if (!avail || !need) return;
  let z = Math.min(1, avail / need);
  if (z < 0.62) z = 0.62;
  if (z < 0.999) t.style.zoom = z.toFixed(3);
}
function redrawTree(Ls){
  const t = $('#tree'); if (!t) return;
  const fresh = Ls.ui.fresh;
  t.innerHTML = treeHtml(Ls, Ls.tree, 'r', 0, '');
  Ls.ui.fresh = null;
  fitTree(); setTimeout(fitTree, 750);
  const pnl = $('#treePanel'); if (pnl) pnl.innerHTML = panelHtml(Ls);
  const target = fresh ? document.querySelector(`[data-tn="${fresh}"]`)?.parentElement.querySelector('.mm-kids') : null;
  if (target && target.scrollIntoView) { try { target.scrollIntoView({block:'nearest', inline:'nearest', behavior:'smooth'}); } catch(e){} }
}

/* --- Explorateur de versets --- */
const W = (t,c,fr,a,parts) => ({t,c,why:{fr,ar:a},parts});
function verseWordHtml(Ls, vi, wi, w){
  const k = vi+'-'+wi, rev = Ls.ui.ex.rev[k];
  if (w.c==='multi'){
    const inner = rev ? w.parts.map(p=>`<span class="p ${CATS[p[1]].col}">${p[0]}</span>`).join('') : w.t;
    return `<button type="button" class="ex-w multi ${rev?'rev':''}" data-ex="${k}" lang="ar">${inner}</button>`;
  }
  return `<button type="button" class="ex-w ${CATS[w.c].col} ${rev?'rev':''}" data-ex="${k}" lang="ar">${w.t}</button>`;
}
function whyHtml(Ls, vi){
  const wi = Ls.ui.ex.open[vi]; if (wi===undefined) return '';
  const w = Ls.verses[vi].words[wi];
  if (w.c==='multi'){
    const n = w.parts.length;
    return `<div class="ex-why" style="--cb:var(--gold-bg)"><span class="w-head" lang="ar" dir="rtl">${w.t}</span> = ${T(`${n} mots`, n===2?'كَلِمَتَانِ':`${AN(n)} كَلِمَاتٍ`)}
      <div class="parts">${w.parts.map(p=>`<div><span class="chip ${CATS[p[1]].col}">${ar(p[0])}</span> ${catLabel(p[1])}</div>`).join('')}</div>
      <p style="margin:8px 0 0">${L(w.why)}</p></div>`;
  }
  const f = CATS[w.c];
  return `<div class="ex-why ${f.col}"><span class="w-head" lang="ar" dir="rtl" style="color:var(--c)">${w.t}</span> → ${catLabel(w.c)}. ${L(w.why)}</div>`;
}
function exCount(Ls){
  const total = Ls.verses.reduce((a,s)=>a+s.words.length,0);
  const n = Object.keys(Ls.ui.ex.rev).length;
  return T(`${n} / ${total} mots découverts`, `${AN(n)} / ${AN(total)} كَلِمَةً`);
}
function renderExplorer(Ls){
  const ex = Ls.ui.ex, vi = ex.v, v = Ls.verses[vi], s = v.ref.split(':')[0];
  return `
    <h1>${L(Ls.exTitle)}</h1>
    <div class="prof">${PROF()}<p>${L(Ls.exProf)}</p></div>
    <div class="vnav">
      <button class="round" type="button" data-act="vprev" aria-label="${T('Verset précédent','السَّابِقَةُ')}" ${vi===0?'disabled':''}>${ico('retour','flip')}</button>
      <div class="vpos"><span>${T(`Verset ${vi+1} sur ${Ls.verses.length}`,`الْآيَةُ ${AN(vi+1)} مِنْ ${AN(Ls.verses.length)}`)}</span>
      <div class="vdots">${Ls.verses.map((_,i)=>`<button type="button" class="${i===vi?'on':''} ${ex.seen[i]?'seen':''}" data-v="${i}" aria-label="${T('Verset','الْآيَةُ')} ${AN(i+1)}"><i></i></button>`).join('')}</div></div>
      <button class="round" type="button" data-act="vnext" aria-label="${T('Verset suivant','التَّالِيَةُ')}" ${vi===Ls.verses.length-1?'disabled':''}>${ico('suite','flip')}</button>
    </div>
    <div class="verse">
      <div class="verse-h"><span class="verse-name" lang="ar" dir="rtl">سُورَةُ ${SURA[s]}</span></div>
      <div class="ex-words">${v.lead?`<span class="lead ar">${v.lead}</span>`:''}${v.words.map((w,wi)=>verseWordHtml(Ls,vi,wi,w)).join('')}</div>
      <p class="ex-tr">${T(`« ${v.tr} » <small>(sens approché)</small>`,'')} ${refTag(v.ref)}</p>
      <div id="why">${whyHtml(Ls,vi)}</div>
    </div>
    <div class="toolbar"><span class="small muted" id="exCount">${exCount(Ls)}</span><button class="ghost" type="button" data-act="revall">${T('Tout colorer','لَوِّنِ الْكُلَّ')}</button></div>
    ${Ls.exLegend ? Ls.exLegend() : ''}
    <p class="sources">${T('Sources : texte coranique de','الْمَصَادِرُ: نَصُّ الْقُرْآنِ مِنْ')} <a href="https://tanzil.net" target="_blank" rel="noopener">Tanzil</a> (${T('édition simple via','عَبْرَ')} <a href="https://alquran.cloud" target="_blank" rel="noopener">alquran.cloud</a>) · ${T('nature des mots vérifiée sur le','وَأَقْسَامُ الْكَلِمَاتِ مِنْ')} <a href="https://corpus.quran.com" target="_blank" rel="noopener">Quranic Arabic Corpus</a>.</p>`;
}

/* --- Exercices --- */
const shuffle = a => { const b=a.slice(); for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];} return b; };
const newQuiz = n => ({ order: shuffle([...Array(n).keys()]), i:0, score:0, answered:false, picked:null, finished:false });
const isRight = (q, v) => Array.isArray(q.a) ? q.a.map(String).includes(String(v)) : String(q.a)===String(v);
function optCls(qz, q, o){
  if (!qz.answered) return '';
  if (isRight(q,o) && (!Array.isArray(q.a) || String(o)===String(qz.picked) || !isRight(q,qz.picked))) return 'right';
  if (String(o)===String(qz.picked)) return 'wrong';
  return '';
}
function renderQuiz(Ls){
  const qz = Ls.ui.quiz, QQ = Ls.Q;
  if (qz.finished) return renderScore(Ls);
  const q = QQ[qz.order[qz.i]], n = QQ.length;
  let body = '';
  if (q.k==='choice'){
    const set = q.set || 'fam';
    body = `<p class="q-t">${L(SET_PROMPT[set])}</p>
      <div class="q-verse" lang="ar">${q.pre}<mark>${q.hl}</mark>${q.post||''}</div>
      <div class="opts ${set==='nm'?'two':''}">${SETS[set].map(o=>{ const f=CATS[o];
        return `<button type="button" class="opt ${f.col} ${optCls(qz,q,o)}" data-ans="${o}" ${qz.answered?'disabled':''}>${T(`<span class="fr">${f.sfr||f.fr}</span>`,'')}<span class="ar" lang="ar">${f.sar||f.ar}</span></button>`; }).join('')}</div>`;
  } else if (q.k==='sign'){
    body = `<p class="q-t">${L(q.q)}</p>
      <div class="opts">${q.opts.map((o,i)=>`<button type="button" class="opt ${optCls(qz,q,i)}" data-ans="${i}" ${qz.answered?'disabled':''}><span class="fr">${T(o[1],o[2])}</span><span class="ar" lang="ar">${o[0]}</span></button>`).join('')}</div>`;
  } else {
    body = `<p class="q-t">${L(q.q)}</p>
      <div class="tap-words">${q.words.map((w,i)=>`<button type="button" class="${optCls(qz,q,i)}" data-ans="${i}" lang="ar" ${qz.answered?'disabled':''}>${w}</button>`).join('')}</div>`;
  }
  return `
    <div class="q-top"><span>${T(`Question ${qz.i+1} sur ${n}`,`السُّؤَالُ ${AN(qz.i+1)} مِنْ ${AN(n)}`)}</span><span>${T(qz.score>1?`${qz.score} bonnes réponses`:`${qz.score} bonne réponse`,`النَّتِيجَةُ ${AN(qz.score)}`)}</span></div>
    <div class="bar"><i style="width:${(qz.i/n)*100}%"></i></div>
    <div class="q-card">${body}<p class="q-ref">${refTag(q.ref)}</p></div>`;
}
/* Correction d'une question, affichée dans la barre du bas, sous le pouce. */
function quizFeedback(Ls){
  const qz = Ls.ui.quiz; if (qz.finished || !qz.answered) return '';
  const q = Ls.Q[qz.order[qz.i]], good = isRight(q, qz.picked);
  return `<div class="fb ${good?'ok':'ko'}" role="status"><b>${ico(good?'fait':'croix')}${good?T('Bien vu !','أَحْسَنْتَ!'):T('Pas tout à fait.','لَيْسَ تَمَامًا.')}</b><p>${L(q.why)}</p>
    <button class="strong" type="button" data-act="qnext">${qz.i<Ls.Q.length-1?T('Question suivante','السُّؤَالُ التَّالِي'):T('Voir mon score','النَّتِيجَةُ')}</button></div>`;
}
function renderScore(Ls){
  const qz = Ls.ui.quiz, n = Ls.Q.length, s = qz.score, pct = s/n, C = 2*Math.PI*62, best = saved.best[Ls.id];
  const msg = pct===1 ? T('Parfait. Leçon maîtrisée.','مُمْتَازٌ! أَتْقَنْتَ الدَّرْسَ.')
    : pct>=.75 ? T('Très bien. Relis la fiche pour les points manqués.','جَيِّدٌ جِدًّا. رَاجِعِ الْخُلَاصَةَ لِمَا فَاتَكَ.')
    : pct>=.5 ? T('Bon début. Repasse par le laboratoire, puis réessaie.','بِدَايَةٌ طَيِّبَةٌ. ارْجِعْ إِلَى الْمُخْتَبَرِ ثُمَّ أَعِدِ الْمُحَاوَلَةَ.')
    : T('Reprends l’explication du prof et les versets, puis recommence.','ارْجِعْ إِلَى الشَّرْحِ وَالْآيَاتِ ثُمَّ أَعِدْ.');
  return `
    <h1>${T('Ton résultat','نَتِيجَتُكَ')}</h1>
    <div class="card score">
      <svg class="ring" viewBox="0 0 150 150" aria-label="${s}/${n}">
        <circle class="bg" cx="75" cy="75" r="62"/>
        <circle class="fg" id="ringFg" cx="75" cy="75" r="62" stroke-dasharray="${C}" stroke-dashoffset="${C}" data-target="${C*(1-pct)}"/>
        <text x="75" y="75">${AN(s)}</text>
      </svg>
      <p class="score-msg">${msg}</p>
      ${best!=null?`<p class="muted small">${T(`${s} sur ${n}. Meilleur score : ${best}.`,`${AN(s)} مِنْ ${AN(n)}. أَفْضَلُ نَتِيجَةٍ: ${AN(best)}.`)}</p>`:''}
      <div class="row"><button class="btn" type="button" data-act="qrestart">${ico('reviser')}${T('Refaire une série mélangée','سِلْسِلَةٌ جَدِيدَةٌ')}</button></div>
    </div>`;
}

/* ---------- Gabarits communs aux leçons ---------- */
const REPLAY = () => `<div class="center replay"><button class="ghost" type="button" data-act="replay">${ico('reviser')}${T('Rejouer l’animation','إِعَادَةُ الْحَرَكَةِ')}</button></div>`;

/* ---------- Programme du livre (31 leçons) et registre des leçons construites ---------- */
const COURSE = [
  ['الْكَلِمَةُ',['أَنْوَاعُ الْكَلِمَةِ','النَّكِرَةُ وَالْمَعْرِفَةُ','الْمُعْرَبُ وَالْمَبْنِيُّ','الْأَحْكَامُ الْإِعْرَابِيَّةُ','عَلَامَاتُ الْإِعْرَابِ','خَطُّ الْإِعْرَابِ']],
  ['الْجُمْلَةُ الْفِعْلِيَّةُ',['الْفَاعِلُ','نَائِبُ الْفَاعِلِ']],
  ['الْجُمْلَةُ الِاسْمِيَّةُ',['الْمُبْتَدَأُ وَالْخَبَرُ','كَانَ وَأَخَوَاتُهَا','إِنَّ وَأَخَوَاتُهَا · لَا النَّافِيَةُ','ظَنَّ وَأَخَوَاتُهَا']],
  ['الْمَنْصُوبَاتُ',['الْمَفْعُولُ بِهِ','الْمَفْعُولُ فِيهِ','الْمَفْعُولُ لَهُ','الْمَفْعُولُ مَعَهُ','الْمَفْعُولُ الْمُطْلَقُ','الْحَالُ','التَّمْيِيزُ','الْمُسْتَثْنَى','الْمُنَادَى']],
  ['الْمَجْرُورَاتُ',['الْمَجْرُورُ بِحَرْفِ الْجَرِّ','الْمَجْرُورُ بِالْإِضَافَةِ']],
  ['التَّوَابِعُ',['النَّعْتُ','الْمَعْطُوفُ','التَّوْكِيدُ','الْبَدَلُ']],
  ['إِعْرَابُ الْمُضَارِعِ',['نَصْبُ الْمُضَارِعِ','جَزْمُ الْمُضَارِعِ','رَفْعُ الْمُضَارِعِ','خُلَاصَةُ إِعْرَابِ الِاسْمِ']]
];
/* Nom français des modules, dans l'ordre de COURSE. */
const MODULES_FR = ['Le mot','La phrase verbale','La phrase nominale','Les noms à l’accusatif','Les noms au génitif','Les mots qui s’accordent','Le verbe inaccompli'];
const COURSE_FLAT = COURSE.flatMap(([, ls]) => ls);
const LESSONS = [];
function registerLesson(Ls){ LESSONS.push(Ls); LESSONS.sort((a,b)=>a.idx-b.idx); }
/* Fin de fiche. « Terminer la leçon » est le bouton de la barre du bas (app.js). */
function finishBlock(Ls){
  return saved.done[Ls.id] ? `<p class="done-badge">${ico('fait')}${T('Leçon terminée','أَتْمَمْتَ الدَّرْسَ')}</p>` : '';
}
function nextBlock(nextIdx){
  const name = COURSE_FLAT[nextIdx]; if (!name) return '';
  const avail = LESSONS.find(l=>l.idx===nextIdx);
  const txt = `<span class="next-t"><small>${T('Leçon suivante','الدَّرْسُ التَّالِي')}</small><span class="ar" lang="ar" dir="rtl">${name}</span></span>`;
  return avail ? `<button class="next" type="button" data-act="golesson" data-l="${nextIdx}">${txt}${ico('suite','flip')}</button>`
    : `<div class="next is-soon">${txt}<span class="muted small">${T('Bientôt','قَرِيبًا')}</span></div>`;
}
