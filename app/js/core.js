/* js/core.js — Nahw Saghîr
   Outils partagés par toutes les leçons : langue (FR/عربي), mémoire locale, catégories
   grammaticales, références coraniques, et les moteurs communs (carte en arbre,
   explorateur de versets, exercices). Chargé en premier. Ses déclarations de haut
   niveau sont visibles des fichiers suivants (scripts classiques, même portée globale). */
const $ = s => document.querySelector(s);
const ar = (t, cls='') => `<span class="ar ${cls}" lang="ar" dir="rtl">${t}</span>`;

/* ---------- Mémoire locale (facultative) ---------- */
const KEY = 'nahw-app-v3';
let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch(e){ saved = {}; }
if (!saved.done) { try { const old = JSON.parse(localStorage.getItem('nahw-l1-v2')||'{}'); if (old && old.done && old.done.l1) saved.done = {l1:true}; if (old && old.lang) saved.lang = old.lang; } catch(e){} }
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch(e){} };
saved.done = saved.done || {}; saved.pos = saved.pos || {}; saved.best = saved.best || {}; saved.steps = saved.steps || {};
let LANG = saved.lang === 'ar' ? 'ar' : 'fr';
const T = (fr, a) => LANG === 'ar' ? a : fr;
const L = o => (o && typeof o === 'object') ? o[LANG] : o;
const AN = n => LANG==='ar' ? String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) : String(n);
const PROF = () => `<span class="prof-badge">${T('Le prof','الْأُسْتَاذُ')}</span>`;
const arWrap = s => s.replace(/([؀-ۿ][؀-ۿً-ْٰـ]*(?:\s[؀-ۿ][؀-ۿً-ْٰـ]*)*)/g, m => LANG==='ar'? m : ar(m));

/* ---------- Mise au propre du texte français ----------
   Un mot arabe posé tel quel dans une phrase française se mélange avec la ponctuation et les
   chiffres voisins (« أَلْ ? 2. » s'affiche dans le désordre). Après chaque affichage, on isole
   donc ces mots dans un <span class="ar" dir="rtl">, et on colle « : ? ! ; » au mot précédent. */
const AR_RUN = /[؀-ۿ]+(?:\s+[؀-ۿ]+)*/g;
const LATIN = /[A-Za-zÀ-ÿ]/;
const directText = el => [...el.childNodes].filter(n => n.nodeType===3).map(n => n.data).join('');
function tidyText(root){
  if (LANG !== 'fr') return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(n => {
    const el = n.parentElement;
    if (!el || el.closest('[lang="ar"],script,style')) return;
    const spaced = n.data.replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
    if (spaced !== n.data) n.data = spaced;
    if (n.data.search(AR_RUN) < 0) return;
    const inline = /^(B|EM|STRONG|SPAN|I)$/.test(el.tagName) && el.parentElement;
    if (!LATIN.test(directText(el)) && !(inline && LATIN.test(directText(inline)))) return;
    const frag = document.createDocumentFragment(); let at = 0;
    for (const m of n.data.matchAll(AR_RUN)){
      frag.append(n.data.slice(at, m.index));
      const s = document.createElement('span'); s.className = 'ar'; s.lang = 'ar'; s.dir = 'rtl'; s.textContent = m[0];
      frag.append(s); at = m.index + m[0].length;
    }
    frag.append(n.data.slice(at)); n.replaceWith(frag);
  });
}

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
  other:  {ar:'اسْمٌ',          fr:'Nom (vu plus tard)',  col:'oth'},
  murab:  {ar:'مُعْرَبٌ',        fr:'Déclinable',          col:'mur'},
  mabni:  {ar:'مَبْنِيٌّ',        fr:'Invariable (figé)',   col:'mab'},
  raf:    {ar:'رَفْعٌ',          fr:'Rafʿ',                col:'raf'},
  nasb:   {ar:'نَصْبٌ',          fr:'Naṣb',                col:'nasb'},
  jarr:   {ar:'جَرٌّ',           fr:'Jarr',                col:'jarr'},
  jazm:   {ar:'جَزْمٌ',          fr:'Jazm',                col:'jazm'},
  szah:   {ar:'أَصْلِيَّةٌ ظَاهِرَةٌ',  fr:'Signe originel, apparent', col:'zah'},
  smuq:   {ar:'أَصْلِيَّةٌ مُقَدَّرَةٌ', fr:'Signe originel, supposé',  col:'muq'},
  sfar:   {ar:'عَلَامَةٌ فَرْعِيَّةٌ',   fr:'Signe dérivé',             col:'far'},
  kqabl:  {ar:'قَبْلَ الْخَطِّ',        fr:'Avant la ligne : aucun état',    col:'oth'},
  kmurab: {ar:'بَعْدَ الْخَطِّ · مُعْرَبٌ', fr:'Après la ligne, déclinable', col:'mur'},
  kmabni: {ar:'بَعْدَ الْخَطِّ · مَبْنِيٌّ', fr:'Après la ligne, figé',       col:'mab'},
  fzah:   {ar:'فَاعِلٌ · اسْمٌ ظَاهِرٌ',  sar:'اسْمٌ ظَاهِرٌ',  fr:'Sujet · nom visible',  sfr:'Un nom visible',        col:'raf'},
  fmut:   {ar:'فَاعِلٌ · ضَمِيرٌ مُتَّصِلٌ', sar:'ضَمِيرٌ مُتَّصِلٌ', fr:'Sujet · pronom collé', sfr:'Un pronom collé au verbe', col:'mar'},
  fmus:   {ar:'فَاعِلٌ · ضَمِيرٌ مُسْتَتِرٌ', sar:'ضَمِيرٌ مُسْتَتِرٌ', fr:'Sujet · pronom caché', sfr:'Un pronom caché',       col:'mab'},
  vmus:   {ar:'فِعْلٌ فَاعِلُهُ مُسْتَتِرٌ',  fr:'Verbe au sujet caché',     col:'fiil'},
  fail:   {ar:'فَاعِلٌ',               fr:'Sujet du verbe',           col:'raf'},
  nfail:  {ar:'لَيْسَ فَاعِلًا',          fr:'Pas le sujet',             col:'oth'},
  vact:   {ar:'مَبْنِيٌّ لِلْمَعْلُومِ',   fr:'Verbe actif',              col:'fiil'},
  vpas:   {ar:'مَبْنِيٌّ لِلْمَجْهُولِ',   fr:'Verbe passif',             col:'nak'},
  naib:   {ar:'نَائِبُ فَاعِلٍ',         fr:'Remplaçant du sujet',      col:'raf'},
  mafb:   {ar:'مَفْعُولٌ بِهِ',          fr:'Complément du verbe',      col:'nasb'},
  nzah:   {ar:'نَائِبُ فَاعِلٍ · اسْمٌ ظَاهِرٌ',  sar:'اسْمٌ ظَاهِرٌ',  fr:'Remplaçant · nom visible',  sfr:'Un nom visible',        col:'raf'},
  nmut:   {ar:'نَائِبُ فَاعِلٍ · ضَمِيرٌ مُتَّصِلٌ', sar:'ضَمِيرٌ مُتَّصِلٌ', fr:'Remplaçant · pronom collé', sfr:'Un pronom collé au verbe', col:'mar'},
  nmus:   {ar:'نَائِبُ فَاعِلٍ · ضَمِيرٌ مُسْتَتِرٌ', sar:'ضَمِيرٌ مُسْتَتِرٌ', fr:'Remplaçant · pronom caché', sfr:'Un pronom caché',       col:'mab'},
  mubt:   {ar:'مُبْتَدَأٌ',             fr:'Celui dont on parle',      col:'raf'},
  khab:   {ar:'خَبَرٌ',                fr:'Ce qu’on en dit',          col:'mar'},
  khmuf:  {ar:'خَبَرٌ · مُفْرَدٌ',         sar:'مُفْرَدٌ',         fr:'Ce qu’on en dit · un nom',            sfr:'Un seul nom',         col:'mar'},
  khsh:   {ar:'خَبَرٌ · شِبْهُ جُمْلَةٍ',   sar:'شِبْهُ جُمْلَةٍ',   fr:'Ce qu’on en dit · quasi-phrase',      sfr:'Une quasi-phrase',    col:'mar'},
  khfi:   {ar:'خَبَرٌ · جُمْلَةٌ فِعْلِيَّةٌ', sar:'جُمْلَةٌ فِعْلِيَّةٌ', fr:'Ce qu’on en dit · phrase verbale',    sfr:'Une phrase verbale',  col:'mar'},
  khis:   {ar:'خَبَرٌ · جُمْلَةٌ اسْمِيَّةٌ', sar:'جُمْلَةٌ اسْمِيَّةٌ', fr:'Ce qu’on en dit · phrase nominale',   sfr:'Une phrase nominale', col:'mar'},
  kan:    {ar:'كَانَ أَوْ إِحْدَى أَخَوَاتِهَا', fr:'Verbe de la famille',    col:'fiil'},
  iskn:   {ar:'اسْمُهَا',              fr:'Son nom, celui dont on parle', col:'raf'},
  khkn:   {ar:'خَبَرُهَا',             fr:'Ce qu’on en dit',          col:'nasb'},
  kzah:   {ar:'اسْمُهَا · اسْمٌ ظَاهِرٌ',  sar:'اسْمٌ ظَاهِرٌ',  fr:'Son nom · visible',      sfr:'Un nom visible',        col:'raf'},
  kmut:   {ar:'اسْمُهَا · ضَمِيرٌ مُتَّصِلٌ', sar:'ضَمِيرٌ مُتَّصِلٌ', fr:'Son nom · pronom collé', sfr:'Un pronom collé au verbe', col:'mar'},
  kmus:   {ar:'اسْمُهَا · ضَمِيرٌ مُسْتَتِرٌ', sar:'ضَمِيرٌ مُسْتَتِرٌ', fr:'Son nom · pronom caché', sfr:'Un pronom caché',       col:'mab'},
  inr:    {ar:'إِنَّ أَوْ إِحْدَى أَخَوَاتِهَا', fr:'Particule de la famille', col:'harf'},
  isin:   {ar:'اسْمُهَا',              fr:'Son nom, celui dont on parle', col:'nasb'},
  khin:   {ar:'خَبَرُهَا',             fr:'Ce qu’on en dit',          col:'raf'},
  ptaw:   {ar:'التَّوْكِيدُ',            fr:'Affirmer avec force',      col:'harf'},
  ptas:   {ar:'التَّشْبِيهُ',            fr:'Comparer',                 col:'harf'},
  pist:   {ar:'الِاسْتِدْرَاكُ',         fr:'Corriger (mais)',          col:'harf'},
  ptam:   {ar:'التَّمَنِّي',            fr:'Souhaiter l’impossible',   col:'harf'},
  ptar:   {ar:'التَّرَجِّي وَالتَّوَقُّعُ', fr:'Espérer, s’attendre à',    col:'harf'},
  lact:   {ar:'تَعْمَلُ',               fr:'Elle agit',                col:'nasb'},
  lnac:   {ar:'لَا تَعْمَلُ',            fr:'Elle n’agit pas',          col:'oth'},
  znr:    {ar:'ظَنَّ أَوْ إِحْدَى أَخَوَاتِهَا', fr:'Verbe de la famille',    col:'fiil'},
  zm1:    {ar:'الْمَفْعُولُ بِهِ الْأَوَّلُ', fr:'1er complément, celui dont on parle', col:'nasb'},
  zm2:    {ar:'الْمَفْعُولُ بِهِ الثَّانِي', fr:'2e complément, ce qu’on en dit', col:'mar'},
  sdh:    {ar:'بِمَعْنَى «ظَنَّ»',       fr:'Penser, croire',           col:'fiil'},
  sil:    {ar:'بِمَعْنَى «عَلِمَ»',      fr:'Savoir, constater',        col:'raf'},
  ssy:    {ar:'بِمَعْنَى «صَيَّرَ»',     fr:'Transformer en',           col:'nak'},
  zoui:   {ar:'أَصْلُهُمَا مُبْتَدَأٌ وَخَبَرٌ', fr:'Oui, deux piliers',   col:'nasb'},
  znon:   {ar:'لَيْسَ مِنْ هَذَا الْبَابِ',  fr:'Non, hors de la famille',  col:'oth'},
  pl1:    {ar:'بَعْدَ الْفَاعِلِ',        fr:'Après le sujet',           col:'raf'},
  pl2:    {ar:'بَيْنَ الْفِعْلِ وَالْفَاعِلِ', fr:'Entre le verbe et le sujet', col:'nak'},
  pl3:    {ar:'قَبْلَ الْفِعْلِ',         fr:'Avant le verbe',           col:'mar'},
  sgf:    {ar:'الْفَتْحَةُ',             fr:'Une fatḥa',                col:'zah'},
  sgy:    {ar:'الْيَاءُ',               fr:'Un ي',                     col:'far'},
  sgk:    {ar:'الْكَسْرَةُ',             fr:'Une kasra',                col:'far'},
  sga:    {ar:'الْأَلِفُ',               fr:'Un alif',                  col:'far'},
  sgm:    {ar:'مَبْنِيٌّ فِي مَحَلِّ نَصْبٍ', fr:'Mot figé : aucun signe',   col:'mab'},
  zzam:   {ar:'ظَرْفُ زَمَانٍ',          fr:'Temps de l’action',        col:'nak'},
  zmak:   {ar:'ظَرْفُ مَكَانٍ',          fr:'Lieu de l’action',         col:'mar'},
  znul:   {ar:'لَيْسَ ظَرْفًا',           fr:'Ni l’un ni l’autre',       col:'oth'},
  zmaj:   {ar:'مَجْرُورٌ بِحَرْفِ الْجَرِّ',  fr:'Nom après une préposition', col:'jarr'},
  mfl:    {ar:'مَفْعُولٌ لَهُ',          fr:'Raison de l’action',       col:'zah'},
  lpou:   {ar:'دَافِعٌ إِلَى الْفِعْلِ', sar:'دَافِعٌ', fr:'Ce qui pousse à agir',     col:'nak'},
  lbut:   {ar:'غَايَةٌ مِنَ الْفِعْلِ', sar:'غَايَةٌ', fr:'Ce qu’on cherche à obtenir', col:'mar'},
  mfm:    {ar:'مَفْعُولٌ مَعَهُ',        fr:'Compagnon de l’action',    col:'muq'},
  mfmd:   {ar:'مَفْعُولٌ مَعَهُ، وَقِيلَ غَيْرُهُ', fr:'Compagnon, ou autre lecture', col:'far'},
  matf:   {ar:'مَعْطُوفٌ',             fr:'Mot relié',                col:'mar'},
  mtfa:   {ar:'مَعْطُوفٌ عَلَيْهِ',        fr:'Mot auquel on relie',      col:'ism'},
  hatf:   {ar:'حَرْفُ عَطْفٍ',          fr:'Particule qui relie',      col:'harf'},
  atjm:   {ar:'مُطْلَقُ الْجَمْعِ',       fr:'« Et » : les deux, sans ordre', col:'mar'},
  attq:   {ar:'التَّرْتِيبُ وَالتَّعْقِيبُ', fr:'« Puis », aussitôt',       col:'fiil'},
  attr:   {ar:'التَّرْتِيبُ مَعَ التَّرَاخِي', fr:'« Puis », plus tard',    col:'nak'},
  atch:   {ar:'أَحَدُ الشَّيْئَيْنِ',     fr:'« Ou » : l’un des deux',   col:'far'},
  tkd:    {ar:'تَوْكِيدٌ',              fr:'Mot qui renforce',         col:'mar'},
  mkd:    {ar:'مُؤَكَّدٌ',              fr:'Mot renforcé',             col:'ism'},
  tlaf:   {ar:'تَوْكِيدٌ لَفْظِيٌّ',       fr:'Renfort : on répète',      col:'nak'},
  tman:   {ar:'تَوْكِيدٌ مَعْنَوِيٌّ',      fr:'Renfort : l’un des sept mots', col:'mar'},
  tnon:   {ar:'لَيْسَ تَوْكِيدًا',        fr:'Pas un renfort',           col:'oth'},
  bdal:   {ar:'بَدَلٌ',                fr:'Mot visé, le remplaçant',  col:'mar'},
  mbdl:   {ar:'مُبْدَلٌ مِنْهُ',         fr:'Mot remplacé',             col:'ism'},
  bkul:   {ar:'بَدَلُ كُلٍّ مِنْ كُلٍّ',   fr:'C’est le même',            col:'nak'},
  bbad:   {ar:'بَدَلُ بَعْضٍ مِنْ كُلٍّ',  fr:'C’est un morceau',         col:'harf'},
  bish:   {ar:'بَدَلُ اشْتِمَالٍ',       fr:'C’est une chose liée',     col:'fiil'},
  bgal:   {ar:'بَدَلُ غَلَطٍ',           fr:'C’est une erreur corrigée', col:'oth'},
  npar:   {ar:'حَرْفُ نَصْبٍ',           fr:'Particule du نَصْبٌ',       col:'harf'},
  vnas:   {ar:'مُضَارِعٌ مَنْصُوبٌ',      fr:'Verbe au نَصْبٌ',           col:'nasb'},
  pan:    {ar:'أَنْ',                  fr:'« Que », « de »',          col:'harf'},
  plan:   {ar:'لَنْ',                  fr:'« Ne… pas », au futur',    col:'harf'},
  pkay:   {ar:'كَيْ',                  fr:'« Pour que »',             col:'harf'},
  phat:   {ar:'حَتَّى',                 fr:'« Jusqu’à ce que »',       col:'nak'},
  ltal:   {ar:'لَامُ التَّعْلِيلِ',        fr:'« Pour » : le but',        col:'mar'},
  ljuh:   {ar:'لَامُ الْجُحُودِ',         fr:'Négation renforcée',       col:'nak'},
  lamr:   {ar:'لَامُ الْأَمْرِ',          fr:'« Que… ! » : un ordre',    col:'jazm'},
  ljar:   {ar:'لَامُ الْجَرِّ',          fr:'« Pour », devant un nom',  col:'jarr'},
  fsab:   {ar:'فَاءُ السَّبَبِيَّةِ',      fr:'« Si bien que » : la conséquence', col:'nasb'},
  fnon:   {ar:'لَيْسَتْ سَبَبِيَّةً',     fr:'Un فَ ordinaire',           col:'oth'},
  nnon:   {ar:'حَذْفُ النُّونِ',         fr:'Le ن qui tombe',           col:'far'},
  jzpar:  {ar:'حَرْفُ جَزْمٍ',           fr:'Particule du جَزْمٌ',       col:'harf'},
  jzada:  {ar:'أَدَاةُ شَرْطٍ',          fr:'Outil de condition',       col:'nak'},
  vjaz:   {ar:'مُضَارِعٌ مَجْزُومٌ',      fr:'Verbe au جَزْمٌ',           col:'jazm'},
  fsh:    {ar:'فِعْلُ الشَّرْطِ',         fr:'La condition',             col:'fiil'},
  jsh:    {ar:'جَوَابُ الشَّرْطِ',        fr:'La réponse',               col:'mar'},
  jsuk:   {ar:'السُّكُونُ',              fr:'Un sukûn',                 col:'zah'},
  jill:   {ar:'حَذْفُ حَرْفِ الْعِلَّةِ',  fr:'La lettre faible qui tombe', col:'far'},
  jzm:    {ar:'مَبْنِيٌّ فِي مَحَلِّ جَزْمٍ', fr:'Mot figé : aucun signe', col:'mab'},
  lnah:   {ar:'لَا النَّاهِيَةُ',         fr:'Elle interdit',            col:'jazm'},
  lnaf:   {ar:'لَا النَّافِيَةُ',         fr:'Elle nie, elle informe',   col:'oth'},
  vraf:   {ar:'مُضَارِعٌ مَرْفُوعٌ',      fr:'Verbe au رَفْعٌ',           col:'raf'},
  rnun:   {ar:'ثُبُوتُ النُّونِ',        fr:'Le ن qui reste',           col:'far'},
  rfm:    {ar:'مَبْنِيٌّ فِي مَحَلِّ رَفْعٍ', fr:'Verbe figé : aucun signe', col:'mab'},
  nraf:   {ar:'نُونُ الرَّفْعِ',         fr:'Le signe du رَفْعٌ',        col:'far'},
  nnis:   {ar:'نُونُ النِّسْوَةِ',        fr:'« Elles » : le sujet',     col:'mab'},
  ntaw:   {ar:'نُونُ التَّوْكِيدِ',       fr:'Il insiste',               col:'nak'},
  anas:   {ar:'يَنْصِبُهُ',              fr:'Il le met au نَصْبٌ',       col:'nasb'},
  ajaz:   {ar:'يَجْزِمُهُ',              fr:'Il le met au جَزْمٌ',       col:'jazm'},
  anul:   {ar:'لَا يَعْمَلُ فِيهِ',       fr:'Il ne change pas sa fin',  col:'oth'},
  nmr:    {ar:'اِسْمٌ مَرْفُوعٌ',        fr:'Nom au رَفْعٌ',             col:'raf'},
  nmn:    {ar:'اِسْمٌ مَنْصُوبٌ',        fr:'Nom au نَصْبٌ',             col:'nasb'},
  nmj:    {ar:'اِسْمٌ مَجْرُورٌ',        fr:'Nom au جَرٌّ',              col:'jarr'},
  iskk:   {ar:'اسْمُ كَانَ أَوْ إِحْدَى أَخَوَاتِهَا', sar:'اسْمُ كَانَ وَأَخَوَاتِهَا', fr:'Nom de كَانَ ou d’une sœur', col:'raf'},
  isii:   {ar:'اسْمُ إِنَّ أَوْ إِحْدَى أَخَوَاتِهَا', sar:'اسْمُ إِنَّ وَأَخَوَاتِهَا', fr:'Nom de إِنَّ ou d’une sœur', col:'nasb'},
  khii:   {ar:'خَبَرُ إِنَّ أَوْ إِحْدَى أَخَوَاتِهَا', sar:'خَبَرُ إِنَّ وَأَخَوَاتِهَا', fr:'Ce qu’on dit du nom de إِنَّ ou d’une sœur', col:'raf'},
  mffi:   {ar:'مَفْعُولٌ فِيهِ',        fr:'Temps ou lieu de l’action', col:'nak'},
  mdfi:   {ar:'مُضَافٌ إِلَيْهِ',        fr:'Complément du nom',        col:'jarr'},
  klaf:   {ar:'لَمْ يَفْعَلِ الْفِعْلَ',   fr:'Il ne fait pas l’action',  col:'mar'},
  ksaf:   {ar:'فَعَلَهُ بِلَا قَصْدٍ',    fr:'Il la fait sans le vouloir', col:'nak'},
  watf:   {ar:'وَاوُ الْعَطْفِ',         fr:'« Et » : il relie',        col:'mar'},
  wmaa:   {ar:'وَاوُ الْمَعِيَّةِ',       fr:'« Avec » : il accompagne', col:'muq'},
  whal:   {ar:'وَاوُ الْحَالِ',          fr:'« Alors que » : il décrit', col:'nak'},
  wqas:   {ar:'وَاوُ الْقَسَمِ',         fr:'« Par… ! » : il jure',     col:'zah'},
  mtl:    {ar:'مَفْعُولٌ مُطْلَقٌ',       fr:'Écho du verbe',            col:'far'},
  mtaw:   {ar:'لِلتَّوْكِيدِ',           sar:'التَّوْكِيدُ', fr:'Il renforce le verbe',  col:'harf'},
  mnaw:   {ar:'لِبَيَانِ النَّوْعِ',      sar:'النَّوْعُ',    fr:'Il dit de quelle sorte', col:'nak'},
  mada:   {ar:'لِبَيَانِ الْعَدَدِ',      sar:'الْعَدَدُ',    fr:'Il dit combien de fois', col:'mar'},
  hal:    {ar:'حَالٌ',                 fr:'État au moment de l’action', col:'nak'},
  nat:    {ar:'نَعْتٌ',                fr:'Adjectif du nom',          col:'mar'},
  hmuf:   {ar:'حَالٌ · اسْمٌ مُفْرَدٌ',     sar:'اسْمٌ مُفْرَدٌ',     fr:'État · un seul mot',         sfr:'Un seul mot',         col:'nak'},
  hshi:   {ar:'حَالٌ · شِبْهُ جُمْلَةٍ',    sar:'شِبْهُ جُمْلَةٍ',    fr:'État · quasi-phrase',        sfr:'Une quasi-phrase',    col:'nak'},
  hfi:    {ar:'حَالٌ · جُمْلَةٌ فِعْلِيَّةٌ', sar:'جُمْلَةٌ فِعْلِيَّةٌ', fr:'État · phrase verbale',      sfr:'Une phrase verbale',  col:'nak'},
  his:    {ar:'حَالٌ · جُمْلَةٌ اسْمِيَّةٌ', sar:'جُمْلَةٌ اسْمِيَّةٌ', fr:'État · phrase nominale',     sfr:'Une phrase nominale', col:'nak'},
  nshi:   {ar:'نَعْتٌ · شِبْهُ جُمْلَةٍ',   sar:'شِبْهُ جُمْلَةٍ',    fr:'Adjectif · quasi-phrase',    sfr:'Une quasi-phrase',    col:'mar'},
  njum:   {ar:'نَعْتٌ · جُمْلَةٌ',         fr:'Adjectif · phrase',        col:'mar'},
  sazh:   {ar:'صَاحِبُ الْحَالِ · اسْمٌ ظَاهِرٌ',   sar:'اسْمٌ ظَاهِرٌ',   fr:'Porteur de l’état · nom visible', sfr:'Un nom visible',        col:'raf'},
  saba:   {ar:'صَاحِبُ الْحَالِ · ضَمِيرٌ بَارِزٌ', sar:'ضَمِيرٌ بَارِزٌ', fr:'Porteur de l’état · pronom écrit', sfr:'Un pronom écrit',       col:'raf'},
  samu:   {ar:'صَاحِبُ الْحَالِ · ضَمِيرٌ مُسْتَتِرٌ', sar:'ضَمِيرٌ مُسْتَتِرٌ', fr:'Porteur de l’état · pronom caché', sfr:'Un pronom caché',     col:'raf'},
  khk:    {ar:'خَبَرُ كَانَ أَوْ إِحْدَى أَخَوَاتِهَا', sar:'خَبَرُ كَانَ وَأَخَوَاتِهَا', fr:'Ce qu’on dit du nom de كَانَ ou d’une sœur', col:'nasb'},
  tmy:    {ar:'تَمْيِيزٌ',              fr:'Mot qui lève le flou',     col:'zah'},
  tmuf:   {ar:'تَمْيِيزُ مُفْرَدٍ',       fr:'Il précise un mot, « de… »', col:'zah'},
  tnis:   {ar:'تَمْيِيزُ نِسْبَةٍ',       fr:'Il précise un lien, « en… »', col:'muq'},
  mst:    {ar:'مُسْتَثْنًى',            sar:'مُسْتَثْنًى مَنْصُوبٌ', fr:'Mot mis à part',        sfr:'Mis à part, au نَصْبٌ', col:'zah'},
  bdl:    {ar:'بَدَلٌ',                fr:'Il suit le cas du groupe', col:'nak'},
  ada:    {ar:'أَدَاةُ الِاسْتِثْنَاءِ',   fr:'Outil, « sauf »',          col:'harf'},
  smth:   {ar:'تَامٌّ مُثْبَتٌ',         fr:'Groupe nommé, phrase affirmée', col:'zah'},
  smnf:   {ar:'تَامٌّ مَنْفِيٌّ',         fr:'Groupe nommé, phrase niée', col:'nak'},
  snaq:   {ar:'نَاقِصٌ',               fr:'Groupe absent',            col:'far'},
  rnas:   {ar:'النَّصْبُ وَاجِبٌ',       fr:'Le نَصْبٌ, toujours',      col:'zah'},
  rbad:   {ar:'بَدَلٌ أَوْ نَصْبٌ',       fr:'Le cas du groupe, ou نَصْبٌ', col:'nak'},
  rrol:   {ar:'بِحَسَبِ الْمَوْقِعِ',     fr:'Le rôle qui manque',       col:'far'},
  mnd:    {ar:'مُنَادًى',              fr:'Celui qu’on appelle',      col:'mar'},
  nid:    {ar:'حَرْفُ نِدَاءٍ',          fr:'Particule d’appel',        col:'harf'},
  mnbn:   {ar:'مُنَادًى مَبْنِيٌّ',       fr:'Appelé, fin figée',        col:'mab'},
  mnsb:   {ar:'مُنَادًى مَنْصُوبٌ',      fr:'Appelé, au نَصْبٌ',         col:'nasb'},
  msol:   {ar:'مُفْرَدٌ مُعَيَّنٌ',       fr:'Un mot seul, qui vise quelqu’un', col:'mab'},
  mann:   {ar:'مُضَافٌ',               fr:'Annexé à ce qui suit',     col:'nasb'},
  msha:   {ar:'شَبِيهٌ بِالْمُضَافِ',     fr:'Complété, sans annexion',  col:'nak'},
  mvag:   {ar:'نَكِرَةٌ غَيْرُ مَقْصُودَةٍ', fr:'Un mot seul, pour n’importe qui', col:'far'},
  rdam:   {ar:'الضَّمَّةُ',             fr:'Une ḍamma',                col:'raf'},
  rdmq:   {ar:'الضَّمَّةُ الْمُقَدَّرَةُ',  fr:'Une ḍamma supposée',       col:'muq'},
  ralf:   {ar:'الْأَلِفُ',               fr:'Un alif',                  col:'far'},
  rwaw:   {ar:'الْوَاوُ',               fr:'Un و',                     col:'far'},
  nsgq:   {ar:'الْفَتْحَةُ الْمُقَدَّرَةُ', fr:'Une fatḥa supposée',       col:'muq'},
  hj:     {ar:'حَرْفُ جَرٍّ',           fr:'Particule du جَرٌّ',         col:'harf'},
  hjq:    {ar:'حَرْفُ قَسَمٍ وَجَرٍّ',    fr:'Particule de serment',     col:'zah'},
  jpr:    {ar:'مَبْنِيٌّ فِي مَحَلِّ جَرٍّ', fr:'Mot figé, après une préposition', col:'mab'},
  jaut:   {ar:'حَرْفٌ آخَرُ',           fr:'Une autre particule',      col:'oth'},
  jkas:   {ar:'الْكَسْرَةُ',             fr:'Une kasra',                col:'zah'},
  jksq:   {ar:'الْكَسْرَةُ الْمُقَدَّرَةُ', fr:'Une kasra supposée',       col:'muq'},
  jya:    {ar:'الْيَاءُ',               fr:'Un ي',                     col:'far'},
  jfat:   {ar:'الْفَتْحَةُ',             fr:'Une fatḥa',                col:'far'},
  jmab:   {ar:'مَبْنِيٌّ فِي مَحَلِّ جَرٍّ', fr:'Mot figé : aucun signe',   col:'mab'},
  mdfa:   {ar:'مُضَافٌ',               fr:'Premier nom, annexé',      col:'nak'},
  gprp:   {ar:'مَجْرُورٌ بِالْحَرْفِ',    fr:'Après une préposition',    col:'mab'},
  gtan:   {ar:'التَّنْوِينُ',            fr:'Le tanwîn',                col:'mar'},
  gnmu:   {ar:'نُونُ الْمُثَنَّى',       fr:'Le ن du duel',             col:'far'},
  gnjm:   {ar:'نُونُ الْجَمْعِ',         fr:'Le ن du pluriel',          col:'nak'},
  glam:   {ar:'مَعْنَى اللَّامِ',        fr:'« À », « pour » : un lien', col:'jarr'},
  gmin:   {ar:'مَعْنَى «مِنْ»',         fr:'« En » : la matière',      col:'nak'},
  gfi:    {ar:'مَعْنَى «فِي»',          fr:'« Dans », « pendant »',    col:'mar'},
  mnt:    {ar:'مَنْعُوتٌ',              fr:'Nom décrit',               col:'ism'},
  nmuf:   {ar:'نَعْتٌ · اسْمٌ مُفْرَدٌ',     sar:'اسْمٌ مُفْرَدٌ',     fr:'Adjectif · un seul mot',     sfr:'Un seul mot',         col:'mar'},
  nfi:    {ar:'نَعْتٌ · جُمْلَةٌ فِعْلِيَّةٌ', sar:'جُمْلَةٌ فِعْلِيَّةٌ', fr:'Adjectif · phrase verbale',  sfr:'Une phrase verbale',  col:'mar'},
  nis:    {ar:'نَعْتٌ · جُمْلَةٌ اسْمِيَّةٌ', sar:'جُمْلَةٌ اسْمِيَّةٌ', fr:'Adjectif · phrase nominale', sfr:'Une phrase nominale', col:'mar'},
  reste:  {ar:'كَلِمَةٌ أُخْرَى',         fr:'Autre mot',                col:'oth'},
  none:   {ar:'لَا حُكْمَ لَهُ',  fr:'Aucun حُكْمٌ',         col:'oth'}
};
const catLabel = c => LANG==='ar' ? ar(CATS[c].ar) : `${CATS[c].fr.toLowerCase()} (${ar(CATS[c].ar)})`;
const SETS = {
  fam:['ism','madi','mudari','amr','harf'],
  nm:['nak','mar'],
  type:['damir','alam','ishara','mawsul','al','mudaf'],
  mm:['murab','mabni'],
  hukm:['raf','nasb','jarr','jazm','none'],
  alama:['szah','smuq','sfar'],
  khat:['kqabl','kmurab','kmabni'],
  fail:['fail','nfail'],
  fsorte:['fzah','fmut','fmus'],
  voix:['vact','vpas'],
  role:['fail','naib','mafb'],
  nsorte:['nzah','nmut','nmus'],
  nomv:['mubt','fail'],
  mk:['mubt','khab','reste'],
  khsorte:['khmuf','khsh','khfi','khis'],
  krole:['iskn','khkn','reste'],
  ksorte:['kzah','kmut','kmus'],
  inrole:['isin','khin','reste'],
  insens:['ptaw','ptas','pist','ptam','ptar'],
  lamal:['lact','lnac'],
  zrole:['fail','zm1','zm2','reste'],
  zsens:['sdh','sil','ssy'],
  zfam:['zoui','znon'],
  mbrole:['fail','mafb','naib','reste'],
  mplace:['pl1','pl2','pl3'],
  msign:['sgf','sgy','sgk','sga','sgm'],
  zsorte:['zzam','zmak','znul'],
  ztemps:['zzam','fail','mafb','zmaj'],
  zsign:['sgf','sgy','sgm'],
  lrole:['mfl','mafb','zzam','fail','zmaj'],
  lsens:['lpou','lbut'],
  wrole:['mfm','matf','mafb','mdfi'],
  wwaw:['watf','wmaa','whal','wqas'],
  wkind:['klaf','ksaf'],
  qrole:['mtl','mafb','mfl','naib','zmaj'],
  qben:['mtaw','mnaw','mada'],
  hn:['hal','nat'],
  hrole:['hal','nat','khk','mafb'],
  hsah:['sazh','saba','samu'],
  hform:['hmuf','hshi','hfi','his'],
  tms:['tmuf','tnis'],
  trole:['tmy','hal','mafb','mdfi'],
  torig:['fail','mafb','mubt'],
  stype:['smth','smnf','snaq'],
  srole:['mst','bdl','fail','mafb','khab'],
  nhk:['mnbn','mnsb'],
  nkind:['msol','mann','msha','mvag'],
  nrole:['mnd','fail','mafb','mubt'],
  nsign:['sgf','sgy','sga','nsgq'],
  nbuilt:['rdam','rdmq','ralf','rwaw'],
  jrole:['zmaj','mdfi','nat','matf'],
  jsign:['jkas','jksq','jya','jfat','jmab'],
  jwho:['hj','fiil','ism','jaut'],
  gduo:['mdfa','mdfi','nat','zmaj'],
  gsign:['jkas','jksq','jya','jfat','jmab'],
  gfall:['gtan','gnmu','gnjm'],
  getat:['raf','nasb','jarr'],
  gsens:['glam','gmin','gfi'],
  gpron:['mdfi','mafb','gprp'],
  natrole:['nat','khab','hal','mdfi'],
  natform:['nmuf','nshi','nfi','nis'],
  natetat:['raf','nasb','jarr'],
  atrole:['matf','fail','mafb','mdfi'],
  atsens:['atjm','attq','attr','atch'],
  atetat:['raf','nasb','jarr','jazm'],
  tkrole:['tkd','mubt','fail','mafb','zmaj'],
  tksort:['tlaf','tman','tnon'],
  tketat:['raf','nasb','jarr'],
  bdrole:['bdal','fail','mafb','zmaj','mdfi'],
  bdsuiv:['bdal','nat','matf','tkd'],
  bdsort:['bkul','bbad','bish'],
  bdetat:['raf','nasb','jarr','jazm'],
  nvetat:['raf','nasb','jazm'],
  nvsign:['sgf','nsgq','nnon','sgm'],
  nvlam:['ltal','ljuh','lamr','ljar'],
  nvfa:['fsab','fnon'],
  jzsign:['jsuk','jill','nnon','jzm'],
  jzla:['lnah','lnaf'],
  jzrole:['fsh','jsh','matf'],
  rfsign:['rdam','rdmq','rnun','rfm'],
  rfnun:['nraf','nnis','ntaw'],
  rftool:['anas','ajaz','anul'],
  fnetat:['raf','nasb','jarr'],
  fnpil:['mubt','khab','iskk','khk','isii','khii'],
  fnmaf:['mafb','mffi','mfl','mfm','mtl'],
  fnnas:['hal','tmy','mst','mnd']
};
const SET_PROMPT = {
  fam:{fr:'Quelle est la famille du mot souligné ?', ar:'مَا قِسْمُ الْكَلِمَةِ الْمُشَارِ إِلَيْهَا؟'},
  nm:{fr:'Le nom souligné est-il نَكِرَةٌ ou مَعْرِفَةٌ ?', ar:'هَلِ الِاسْمُ الْمُشَارُ إِلَيْهِ نَكِرَةٌ أَمْ مَعْرِفَةٌ؟'},
  type:{fr:'Quel type de مَعْرِفَةٌ est le mot souligné ?', ar:'مَا نَوْعُ الْمَعْرِفَةِ الْمُشَارِ إِلَيْهَا؟'},
  mm:{fr:'Le mot souligné est-il مُعْرَبٌ (sa fin change) ou مَبْنِيٌّ (sa fin est figée) ?', ar:'هَلِ الْكَلِمَةُ الْمُشَارُ إِلَيْهَا مُعْرَبَةٌ أَمْ مَبْنِيَّةٌ؟'},
  hukm:{fr:'Quel est le حُكْمٌ إِعْرَابِيٌّ du mot souligné ?', ar:'مَا الْحُكْمُ الْإِعْرَابِيُّ لِلْكَلِمَةِ الْمُشَارِ إِلَيْهَا؟'},
  alama:{fr:'Quelle sorte de signe porte le mot souligné ?', ar:'مَا نَوْعُ عَلَامَةِ الْإِعْرَابِ فِي الْكَلِمَةِ الْمُشَارِ إِلَيْهَا؟'},
  khat:{fr:'De quel côté de la ligne de l’iʿrâb se place le mot souligné ?', ar:'أَيْنَ تَقَعُ الْكَلِمَةُ الْمُشَارُ إِلَيْهَا مِنْ خَطِّ الْإِعْرَابِ؟'},
  fail:{fr:'Le mot souligné est-il le الْفَاعِلُ (le sujet du verbe) ?', ar:'هَلِ الْكَلِمَةُ الْمُشَارُ إِلَيْهَا فَاعِلٌ؟'},
  fsorte:{fr:'Où est le sujet du verbe souligné ?', ar:'مَا نَوْعُ فَاعِلِ الْفِعْلِ الْمُشَارِ إِلَيْهِ؟'},
  voix:{fr:'Le verbe souligné est-il actif ou passif ?', ar:'هَلِ الْفِعْلُ الْمُشَارُ إِلَيْهِ مَبْنِيٌّ لِلْمَعْلُومِ أَمْ لِلْمَجْهُولِ؟'},
  role:{fr:'Quel est le rôle du mot souligné ?', ar:'مَا مَوْقِعُ الْكَلِمَةِ الْمُشَارِ إِلَيْهَا؟'},
  nsorte:{fr:'Où est le نَائِبُ الْفَاعِلِ du verbe souligné ?', ar:'مَا نَوْعُ نَائِبِ فَاعِلِ الْفِعْلِ الْمُشَارِ إِلَيْهِ؟'},
  nomv:{fr:'Le nom souligné est-il مُبْتَدَأٌ ou فَاعِلٌ ?', ar:'هَلِ الِاسْمُ الْمُشَارُ إِلَيْهِ مُبْتَدَأٌ أَمْ فَاعِلٌ؟'},
  mk:{fr:'Le mot souligné est-il le مُبْتَدَأٌ, le خَبَرٌ, ou un autre mot ?', ar:'هَلِ الْكَلِمَةُ الْمُشَارُ إِلَيْهَا مُبْتَدَأٌ أَمْ خَبَرٌ أَمْ غَيْرُهُمَا؟'},
  khsorte:{fr:'Le passage souligné est le خَبَرٌ. Quelle forme a-t-il ?', ar:'مَا نَوْعُ الْخَبَرِ الْمُشَارِ إِلَيْهِ؟'},
  krole:{fr:'Dans cette phrase où entre كَانَ ou l’une de ses sœurs, quel est le rôle du mot souligné ?', ar:'دَخَلَتْ كَانَ أَوْ إِحْدَى أَخَوَاتِهَا، فَمَا مَوْقِعُ الْكَلِمَةِ الْمُشَارِ إِلَيْهَا؟'},
  ksorte:{fr:'Le verbe souligné est de la famille de كَانَ. Où est son nom, اسْمُهَا ?', ar:'مَا نَوْعُ اسْمِ الْفِعْلِ النَّاسِخِ الْمُشَارِ إِلَيْهِ؟'},
  inrole:{fr:'Dans cette phrase où entre إِنَّ ou l’une de ses sœurs, quel est le rôle du mot souligné ?', ar:'دَخَلَتْ إِنَّ أَوْ إِحْدَى أَخَوَاتِهَا، فَمَا مَوْقِعُ الْكَلِمَةِ الْمُشَارِ إِلَيْهَا؟'},
  insens:{fr:'Qu’ajoute au sens la particule soulignée ?', ar:'مَا مَعْنَى الْحَرْفِ النَّاسِخِ الْمُشَارِ إِلَيْهِ؟'},
  lamal:{fr:'La particule لَا soulignée agit-elle comme إِنَّ, en niant toute une catégorie ?', ar:'هَلْ تَعْمَلُ «لَا» الْمُشَارُ إِلَيْهَا عَمَلَ «إِنَّ»؟'},
  zrole:{fr:'Dans cette phrase où entre ظَنَّ ou l’une de ses sœurs, quel est le rôle du mot souligné ?', ar:'دَخَلَتْ ظَنَّ أَوْ إِحْدَى أَخَوَاتِهَا، فَمَا مَوْقِعُ الْكَلِمَةِ الْمُشَارِ إِلَيْهَا؟'},
  zsens:{fr:'Quel est ici le sens du verbe souligné ?', ar:'مَا مَعْنَى الْفِعْلِ الْمُشَارِ إِلَيْهِ هُنَا؟'},
  zfam:{fr:'Enlève le verbe souligné et son sujet. Reste-t-il une phrase nominale, avec ses deux piliers ?', ar:'اِحْذِفِ الْفِعْلَ الْمُشَارَ إِلَيْهِ وَفَاعِلَهُ: هَلْ يَبْقَى مُبْتَدَأٌ وَخَبَرٌ؟'},
  mbrole:{fr:'Quel est le rôle du mot souligné ?', ar:'مَا مَوْقِعُ الْكَلِمَةِ الْمُشَارِ إِلَيْهَا؟'},
  mplace:{fr:'Le mot souligné est مَفْعُولٌ بِهِ. Où est-il placé ?', ar:'الْكَلِمَةُ الْمُشَارُ إِلَيْهَا مَفْعُولٌ بِهِ، فَأَيْنَ مَكَانُهَا؟'},
  msign:{fr:'Le mot souligné est مَفْعُولٌ بِهِ. À quoi voit-on son نَصْبٌ ?', ar:'الْكَلِمَةُ الْمُشَارُ إِلَيْهَا مَفْعُولٌ بِهِ، فَمَا عَلَامَةُ نَصْبِهَا؟'},
  zsorte:{fr:'Le mot souligné est-il un ظَرْفٌ ? Si oui, de quelle sorte ?', ar:'هَلِ الْكَلِمَةُ الْمُشَارُ إِلَيْهَا ظَرْفُ زَمَانٍ أَمْ ظَرْفُ مَكَانٍ أَمْ غَيْرُهُمَا؟'},
  ztemps:{fr:'Le mot souligné parle de temps. Mais quel est son rôle ?', ar:'الْكَلِمَةُ الْمُشَارُ إِلَيْهَا اسْمُ زَمَانٍ، فَمَا مَوْقِعُهَا؟'},
  zsign:{fr:'Le mot souligné est مَفْعُولٌ فِيهِ. À quoi voit-on son نَصْبٌ ?', ar:'الْكَلِمَةُ الْمُشَارُ إِلَيْهَا مَفْعُولٌ فِيهِ، فَمَا عَلَامَةُ نَصْبِهَا؟'},
  lrole:{fr:'Quel est le rôle du mot souligné ?', ar:'مَا مَوْقِعُ الْكَلِمَةِ الْمُشَارِ إِلَيْهَا؟'},
  lsens:{fr:'Le mot souligné est مَفْعُولٌ لَهُ. Est-ce ce qui pousse à agir, ou le but recherché ?', ar:'الْكَلِمَةُ الْمُشَارُ إِلَيْهَا مَفْعُولٌ لَهُ، فَهَلْ هِيَ دَافِعٌ أَمْ غَايَةٌ؟'},
  wrole:{fr:'Quel est le rôle du mot souligné ?', ar:'مَا مَوْقِعُ الْكَلِمَةِ الْمُشَارِ إِلَيْهَا؟'},
  wwaw:{fr:'Que veut dire le وَ souligné ?', ar:'مَا نَوْعُ الْوَاوِ الْمُشَارِ إِلَيْهَا؟'},
  wkind:{fr:'Le mot souligné est مَفْعُولٌ مَعَهُ. Fait-il l’action, lui aussi ?', ar:'الْكَلِمَةُ الْمُشَارُ إِلَيْهَا مَفْعُولٌ مَعَهُ، فَهَلْ فَعَلَتِ الْفِعْلَ؟'},
  qrole:{fr:'Quel est le rôle du mot souligné ?', ar:'مَا مَوْقِعُ الْكَلِمَةِ الْمُشَارِ إِلَيْهَا؟'},
  qben:{fr:'Le mot souligné est مَفْعُولٌ مُطْلَقٌ. Que vient-il faire ?', ar:'الْكَلِمَةُ الْمُشَارُ إِلَيْهَا مَفْعُولٌ مُطْلَقٌ، فَمَا فَائِدَتُهَا؟'},
  hn:{fr:'Le passage souligné est-il un حَالٌ ou un نَعْتٌ ?', ar:'هَلِ الْمُشَارُ إِلَيْهِ حَالٌ أَمْ نَعْتٌ؟'},
  hrole:{fr:'Quel est le rôle du mot souligné ?', ar:'مَا مَوْقِعُ الْكَلِمَةِ الْمُشَارِ إِلَيْهَا؟'},
  hsah:{fr:'Le mot souligné est un حَالٌ. Qui est dans cet état ?', ar:'الْكَلِمَةُ الْمُشَارُ إِلَيْهَا حَالٌ، فَمَا نَوْعُ صَاحِبِهَا؟'},
  hform:{fr:'Le passage souligné est un حَالٌ. Quelle forme a-t-il ?', ar:'مَا نَوْعُ الْحَالِ الْمُشَارِ إِلَيْهَا؟'},
  tms:{fr:'Le mot souligné est un تَمْيِيزٌ. Que précise-t-il : un mot, ou un lien ?', ar:'الْكَلِمَةُ الْمُشَارُ إِلَيْهَا تَمْيِيزٌ، فَمَا نَوْعُهُ؟'},
  trole:{fr:'Quel est le rôle du mot souligné ?', ar:'مَا مَوْقِعُ الْكَلِمَةِ الْمُشَارِ إِلَيْهَا؟'},
  torig:{fr:'Le mot souligné est un تَمْيِيزٌ. Si on remet la phrase dans son ordre simple, quel rôle prend-il ?', ar:'الْكَلِمَةُ الْمُشَارُ إِلَيْهَا تَمْيِيزٌ، فَعَنْ أَيِّ شَيْءٍ حُوِّلَ؟'},
  stype:{fr:'Regarde avant إِلَّا. De quel cas s’agit-il ?', ar:'مَا نَوْعُ هَذَا الِاسْتِثْنَاءِ؟'},
  srole:{fr:'Quel est le rôle du mot souligné ?', ar:'مَا مَوْقِعُ الْكَلِمَةِ الْمُشَارِ إِلَيْهَا؟'},
  nhk:{fr:'Le mot souligné est appelé. Sa fin est-elle figée, ou au نَصْبٌ ?', ar:'هَلِ الْمُنَادَى الْمُشَارُ إِلَيْهِ مَبْنِيٌّ أَمْ مَنْصُوبٌ؟'},
  nkind:{fr:'Le mot souligné est appelé. De quelle sorte est-il ?', ar:'مَا نَوْعُ الْمُنَادَى الْمُشَارِ إِلَيْهِ؟'},
  nrole:{fr:'Quel est le rôle du mot souligné ?', ar:'مَا مَوْقِعُ الْكَلِمَةِ الْمُشَارِ إِلَيْهَا؟'},
  nsign:{fr:'Le mot souligné est un مُنَادًى au نَصْبٌ. À quoi le voit-on ?', ar:'الْكَلِمَةُ الْمُشَارُ إِلَيْهَا مُنَادًى مَنْصُوبٌ، فَمَا عَلَامَةُ نَصْبِهَا؟'},
  nbuilt:{fr:'Le mot souligné est un مُنَادًى figé sur le signe de son رَفْعٌ. Lequel ?', ar:'الْكَلِمَةُ الْمُشَارُ إِلَيْهَا مُنَادًى مَبْنِيٌّ عَلَى مَا يُرْفَعُ بِهِ، فَمَا هُوَ؟'},
  jrole:{fr:'Le mot souligné est au جَرٌّ. Pour quelle raison ?', ar:'الْكَلِمَةُ الْمُشَارُ إِلَيْهَا مَجْرُورَةٌ، فَمَا سَبَبُ جَرِّهَا؟'},
  jsign:{fr:'Le mot souligné suit une particule du جَرٌّ. À quoi voit-on son état ?', ar:'الْكَلِمَةُ الْمُشَارُ إِلَيْهَا بَعْدَ حَرْفِ جَرٍّ، فَمَا عَلَامَةُ جَرِّهَا؟'},
  jwho:{fr:'Qu’est-ce que le mot souligné ?', ar:'مَا نَوْعُ الْكَلِمَةِ الْمُشَارِ إِلَيْهَا؟'},
  gduo:{fr:'Que fait ici le mot souligné ?', ar:'مَا مَوْقِعُ الْكَلِمَةِ الْمُشَارِ إِلَيْهَا؟'},
  gsign:{fr:'Le mot souligné est un مُضَافٌ إِلَيْهِ. À quoi voit-on son جَرٌّ ?', ar:'الْكَلِمَةُ الْمُشَارُ إِلَيْهَا مُضَافٌ إِلَيْهِ، فَمَا عَلَامَةُ جَرِّهَا؟'},
  gfall:{fr:'Le mot souligné est le premier nom d’une annexion. Qu’a-t-il perdu ?', ar:'الْكَلِمَةُ الْمُشَارُ إِلَيْهَا مُضَافٌ، فَمَاذَا حُذِفَ مِنْهَا؟'},
  getat:{fr:'Le mot souligné est le premier nom d’une annexion. Quel est son état ?', ar:'الْكَلِمَةُ الْمُشَارُ إِلَيْهَا مُضَافٌ، فَمَا حُكْمُهَا الْإِعْرَابِيُّ؟'},
  gsens:{fr:'Quel petit mot devine-t-on devant le second nom, souligné ?', ar:'عَلَى أَيِّ مَعْنًى إِضَافَةُ مَا قَبْلَ الْكَلِمَةِ الْمُشَارِ إِلَيْهَا؟'},
  gpron:{fr:'Quel est le rôle du pronom souligné ?', ar:'مَا مَوْقِعُ الضَّمِيرِ الْمُشَارِ إِلَيْهِ؟'},
  natrole:{fr:'Quel est le rôle du mot souligné ?', ar:'مَا مَوْقِعُ الْكَلِمَةِ الْمُشَارِ إِلَيْهَا؟'},
  natform:{fr:'Le passage souligné est un نَعْتٌ. Quelle forme a-t-il ?', ar:'مَا نَوْعُ النَّعْتِ الْمُشَارِ إِلَيْهِ؟'},
  natetat:{fr:'Le mot souligné est un نَعْتٌ. Quel est son état ?', ar:'الْكَلِمَةُ الْمُشَارُ إِلَيْهَا نَعْتٌ، فَمَا حُكْمُهَا الْإِعْرَابِيُّ؟'},
  atrole:{fr:'Quel est le rôle du mot souligné ?', ar:'مَا مَوْقِعُ الْكَلِمَةِ الْمُشَارِ إِلَيْهَا؟'},
  atsens:{fr:'Que dit la particule soulignée ?', ar:'مَا مَعْنَى حَرْفِ الْعَطْفِ الْمُشَارِ إِلَيْهِ؟'},
  atetat:{fr:'Le mot souligné est un مَعْطُوفٌ. Quel est son état ?', ar:'الْكَلِمَةُ الْمُشَارُ إِلَيْهَا مَعْطُوفَةٌ، فَمَا حُكْمُهَا الْإِعْرَابِيُّ؟'},
  tkrole:{fr:'Quel est le rôle du mot souligné ?', ar:'مَا مَوْقِعُ الْكَلِمَةِ الْمُشَارِ إِلَيْهَا؟'},
  tksort:{fr:'Le mot souligné est-il un تَوْكِيدٌ ? De quelle sorte ?', ar:'هَلِ الْكَلِمَةُ الْمُشَارُ إِلَيْهَا تَوْكِيدٌ؟ وَمَا نَوْعُهُ؟'},
  tketat:{fr:'Le mot souligné est un تَوْكِيدٌ. Quel est son état ?', ar:'الْكَلِمَةُ الْمُشَارُ إِلَيْهَا تَوْكِيدٌ، فَمَا حُكْمُهَا الْإِعْرَابِيُّ؟'},
  bdrole:{fr:'Quel est le rôle du mot souligné ?', ar:'مَا مَوْقِعُ الْكَلِمَةِ الْمُشَارِ إِلَيْهَا؟'},
  bdsuiv:{fr:'Lequel des quatre suiveurs est le mot souligné ?', ar:'أَيُّ التَّوَابِعِ الْأَرْبَعَةِ هَذِهِ الْكَلِمَةُ؟'},
  bdsort:{fr:'Le passage souligné est un بَدَلٌ. De quelle sorte ?', ar:'الْمُشَارُ إِلَيْهِ بَدَلٌ، فَمَا نَوْعُهُ؟'},
  bdetat:{fr:'Le mot souligné est un بَدَلٌ. Quel est son état ?', ar:'الْكَلِمَةُ الْمُشَارُ إِلَيْهَا بَدَلٌ، فَمَا حُكْمُهَا الْإِعْرَابِيُّ؟'},
  nvetat:{fr:'Quel est l’état du verbe souligné ?', ar:'مَا الْحُكْمُ الْإِعْرَابِيُّ لِلْفِعْلِ الْمُشَارِ إِلَيْهِ؟'},
  nvsign:{fr:'Le verbe souligné est au نَصْبٌ. Quel est son signe ?', ar:'الْفِعْلُ الْمُشَارُ إِلَيْهِ فِي حَالَةِ نَصْبٍ، فَمَا عَلَامَتُهُ؟'},
  nvlam:{fr:'Quelle sorte de لِـ ouvre le mot souligné ?', ar:'مَا نَوْعُ اللَّامِ فِي الْكَلِمَةِ الْمُشَارِ إِلَيْهَا؟'},
  nvfa:{fr:'Le فَ du mot souligné est-il celui de la conséquence ?', ar:'هَلِ الْفَاءُ فِي الْكَلِمَةِ الْمُشَارِ إِلَيْهَا فَاءُ السَّبَبِيَّةِ؟'},
  jzsign:{fr:'Le verbe souligné est au جَزْمٌ. Quel est son signe ?', ar:'الْفِعْلُ الْمُشَارُ إِلَيْهِ فِي حَالَةِ جَزْمٍ، فَمَا عَلَامَتُهُ؟'},
  jzla:{fr:'Ce لَا interdit-il, ou nie-t-il ?', ar:'أَهَذِهِ «لَا» نَاهِيَةٌ أَمْ نَافِيَةٌ؟'},
  jzrole:{fr:'Quel est le rôle du verbe souligné dans la condition ?', ar:'مَا مَوْقِعُ الْفِعْلِ الْمُشَارِ إِلَيْهِ فِي جُمْلَةِ الشَّرْطِ؟'},
  rfsign:{fr:'Le verbe souligné est au رَفْعٌ, ou à sa place. Quel est son signe ?', ar:'الْفِعْلُ الْمُشَارُ إِلَيْهِ مَرْفُوعٌ أَوْ فِي مَحَلِّ رَفْعٍ، فَمَا عَلَامَتُهُ؟'},
  rfnun:{fr:'Quel est le ن qui termine le verbe souligné ?', ar:'مَا نَوْعُ النُّونِ فِي آخِرِ الْفِعْلِ الْمُشَارِ إِلَيْهِ؟'},
  rftool:{fr:'Que fait le mot souligné au verbe qui le suit ?', ar:'مَا أَثَرُ الْكَلِمَةِ الْمُشَارِ إِلَيْهَا فِي الْفِعْلِ بَعْدَهَا؟'},
  fnetat:{fr:'Quel est l’état du nom souligné ?', ar:'مَا الْحُكْمُ الْإِعْرَابِيُّ لِلِاسْمِ الْمُشَارِ إِلَيْهِ؟'},
  fnpil:{fr:'Le mot souligné est un pilier de la phrase nominale. Lequel ?', ar:'الْكَلِمَةُ الْمُشَارُ إِلَيْهَا رُكْنٌ فِي الْجُمْلَةِ الِاسْمِيَّةِ، فَمَا هُوَ؟'},
  fnmaf:{fr:'Lequel des cinq compléments est le mot souligné ?', ar:'أَيُّ الْمَفَاعِيلِ الْخَمْسَةِ هَذِهِ الْكَلِمَةُ؟'},
  fnnas:{fr:'Le mot souligné est au نَصْبٌ. Quel est son rôle ?', ar:'الْكَلِمَةُ الْمُشَارُ إِلَيْهَا مَنْصُوبَةٌ، فَمَا مَوْقِعُهَا؟'}
};

const SURA = {1:'الْفَاتِحَة',2:'الْبَقَرَة',3:'آلِ عِمْرَان',4:'النِّسَاء',5:'الْمَائِدَة',6:'الْأَنْعَام',7:'الْأَعْرَاف',8:'الْأَنْفَال',9:'التَّوْبَة',10:'يُونُس',11:'هُود',12:'يُوسُف',13:'الرَّعْد',14:'إِبْرَاهِيم',15:'الْحِجْر',16:'النَّحْل',17:'الْإِسْرَاء',18:'الْكَهْف',19:'مَرْيَم',20:'طه',21:'الْأَنْبِيَاء',22:'الْحَجّ',23:'الْمُؤْمِنُون',24:'النُّور',25:'الْفُرْقَان',26:'الشُّعَرَاء',27:'النَّمْل',28:'الْقَصَص',29:'الْعَنْكَبُوت',30:'الرُّوم',31:'لُقْمَان',32:'السَّجْدَة',33:'الْأَحْزَاب',34:'سَبَإ',35:'فَاطِر',36:'يس',37:'الصَّافَّات',38:'ص',39:'الزُّمَر',40:'غَافِر',41:'فُصِّلَت',42:'الشُّورَى',43:'الزُّخْرُف',45:'الْجَاثِيَة',46:'الْأَحْقَاف',47:'مُحَمَّد',48:'الْفَتْح',49:'الْحُجُرَات',50:'ق',51:'الذَّارِيَات',52:'الطُّور',53:'النَّجْم',54:'الْقَمَر',55:'الرَّحْمَٰن',56:'الْوَاقِعَة',57:'الْحَدِيد',58:'الْمُجَادَلَة',59:'الْحَشْر',60:'الْمُمْتَحِنَة',61:'الصَّفّ',62:'الْجُمُعَة',63:'الْمُنَافِقُون',64:'التَّغَابُن',65:'الطَّلَاق',66:'التَّحْرِيم',67:'الْمُلْك',68:'الْقَلَم',69:'الْحَاقَّة',70:'الْمَعَارِج',71:'نُوح',72:'الْجِنّ',73:'الْمُزَّمِّل',74:'الْمُدَّثِّر',75:'الْقِيَامَة',76:'الْإِنْسَان',77:'الْمُرْسَلَات',78:'النَّبَأ',79:'النَّازِعَات',80:'عَبَسَ',81:'التَّكْوِير',82:'الِانْفِطَار',83:'الْمُطَفِّفِينَ',84:'الِانْشِقَاق',85:'الْبُرُوج',86:'الطَّارِق',87:'الْأَعْلَى',88:'الْغَاشِيَة',89:'الْفَجْر',90:'الْبَلَد',91:'الشَّمْس',92:'اللَّيْل',93:'الضُّحَى',94:'الشَّرْح',95:'التِّين',96:'الْعَلَق',97:'الْقَدْر',98:'الْبَيِّنَة',99:'الزَّلْزَلَة',100:'الْعَادِيَات',101:'الْقَارِعَة',102:'التَّكَاثُر',103:'الْعَصْر',104:'الْهُمَزَة',105:'الْفِيل',106:'قُرَيْش',107:'الْمَاعُون',108:'الْكَوْثَر',109:'الْكَافِرُون',110:'النَّصْر',111:'الْمَسَد',112:'الْإِخْلَاص',113:'الْفَلَق',114:'النَّاس'};
/* r = null : phrase d'école, signalée comme telle. */
const refTag = r => { if (!r) return `<span class="ref hc">${T('Hors Coran','مِثَالٌ مِنْ غَيْرِ الْقُرْآنِ')}</span>`; const [s,v] = r.split(':'); return `<span class="ref">${T(`Coran ${s}:${v}`, `${SURA[s]} · ${AN(v)}`)}</span>`; };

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
      ${kids ? `<span class="mm-badge">${open?'−':'+'+AN(kids.length)}</span>` : ''}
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
    <p class="kicker">${T('Étape 1 · La carte','الْخُطْوَةُ ١ · الْخَرِيطَةُ')}</p>
    <h1>${L(S.h1)}</h1>
    <div class="prof">${PROF()}<p>${L(S.prof)}</p></div>
    <div class="tree-bar">
      <button class="ghost" type="button" data-act="treeall">${T('Tout déplier','افْتَحِ الْكُلَّ')}</button>
      <button class="ghost" type="button" data-act="treenone">${T('Tout replier','أَغْلِقِ الْكُلَّ')}</button>
    </div>
    <div class="mm-wrap" id="treeWrap"><div class="mm" id="tree">${treeHtml(Ls, Ls.tree, 'r', 0, '')}</div></div>
    <div id="treePanel">${panelHtml(Ls)}</div>
    <p class="tap-hint"><i></i>${T('Touche une case pour faire pousser ses branches. L’arbre se réduit pour tenir dans l’écran ; s’il est encore trop large, fais-le glisser.','الْمِسْ خَانَةً لِتَنْمُوَ فُرُوعُهَا. تَصْغُرُ الشَّجَرَةُ لِتَتَّسِعَ لَهَا الشَّاشَةُ، فَإِنْ لَمْ تَتَّسِعْ فَاسْحَبْهَا.')}</p>`;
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
    /* Le verset reste tel quel : si les morceaux recollés ne redonnent pas le mot (« لِـ + اللَّهِ » pour لِلَّهِ,
       pronom contenu dans le verbe), on ne colore pas à l'intérieur ; l'analyse dessous montre les morceaux. */
    const bare = t => t.normalize('NFC').replace(/ـ/g, '');
    const whole = bare(w.parts.map(p=>p[0]).join('')) === bare(w.t);
    const inner = rev && whole ? w.parts.map(p=>`<span class="p ${CATS[p[1]].col}">${p[0]}</span>`).join('') : w.t;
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
    <p class="kicker">${T('Étape 4 · Exemples du Coran','الْخُطْوَةُ ٤ · أَمْثِلَةٌ قُرْآنِيَّةٌ')}</p>
    <h1>${L(Ls.exTitle)}</h1>
    <div class="prof">${PROF()}<p>${L(Ls.exProf)}</p></div>
    <div class="vnav">
      <button class="ghost" type="button" data-act="vprev" ${vi===0?'disabled':''}>${T('‹ Précédent','السَّابِقَةُ')}</button>
      <div class="vdots">${Ls.verses.map((_,i)=>`<button type="button" class="${i===vi?'on':''} ${ex.seen[i]?'seen':''}" data-v="${i}" aria-label="${i+1}"></button>`).join('')}</div>
      <button class="ghost" type="button" data-act="vnext" ${vi===Ls.verses.length-1?'disabled':''}>${T('Suivant ›','التَّالِيَةُ')}</button>
    </div>
    <div class="verse">
      <div class="verse-h"><span class="verse-name" lang="ar">${T(`Sourate ${SURA[s]}`,`سُورَةُ ${SURA[s]}`)}</span>${refTag(v.ref)}</div>
      <div class="ex-words">${v.lead?`<span class="muted ar" style="font-size:26px">${v.lead}</span>`:''}${v.words.map((w,wi)=>verseWordHtml(Ls,vi,wi,w)).join('')}</div>
      ${T(`<p class="ex-tr">« ${v.tr} » <span style="font-style:normal">(sens approché)</span></p>`,'')}
      <div id="why">${whyHtml(Ls,vi)}</div>
    </div>
    <div class="toolbar"><span class="small muted" id="exCount">${exCount(Ls)}</span><button class="ghost" type="button" data-act="revall">${T('Tout colorer','لَوِّنِ الْكُلَّ')}</button></div>
    ${Ls.exLegend ? Ls.exLegend() : ''}
    <p class="sources">${T('Sources : texte coranique de','الْمَصَادِرُ: نَصُّ الْقُرْآنِ مِنْ')} <a href="https://tanzil.net" target="_blank" rel="noopener">Tanzil</a> (${T('édition simple via','عَبْرَ')} <a href="https://alquran.cloud" target="_blank" rel="noopener">alquran.cloud</a>)${Ls.corpus===false?'':` · ${T('nature des mots vérifiée sur le','وَأَقْسَامُ الْكَلِمَاتِ مِنْ')} <a href="https://corpus.quran.com" target="_blank" rel="noopener">Quranic Arabic Corpus</a>`}.</p>`;
}

/* --- Exercices --- */
const shuffle = a => { const b=a.slice(); for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];} return b; };
/* only : numéros des questions à reprendre (« refaire mes erreurs ») ; sinon toute la série. */
const newQuiz = (n, only) => ({ order: shuffle(only || [...Array(n).keys()]), partial: !!only, wrong:[], opts:{}, i:0, score:0, answered:false, picked:null, finished:false });
const isRight = (q, v) => Array.isArray(q.a) ? q.a.map(String).includes(String(v)) : String(q.a)===String(v);
function optCls(qz, q, o){
  if (!qz.answered) return '';
  if (isRight(q,o) && (!Array.isArray(q.a) || String(o)===String(qz.picked) || !isRight(q,qz.picked))) return 'right';
  if (String(o)===String(qz.picked)) return 'wrong';
  return '';
}
/* Ordre d'affichage des réponses : tiré au hasard une fois par question, puis stable. */
function optOrder(qz, q){
  const k = qz.order[qz.i];
  return qz.opts[k] || (qz.opts[k] = shuffle([...q.opts.keys()]));
}
/* Une question + sa correction. qz : état de la série ; nextLabel : texte du bouton après la réponse. */
function questionHtml(q, qz, nextLabel){
  let body = '';
  if (q.k==='choice'){
    const set = q.set || 'fam';
    body = `<p class="q-t">${L(SET_PROMPT[set])}</p>
      <div class="q-verse" lang="ar">${q.pre}<mark>${q.hl}</mark>${q.post||''}</div>
      <div class="opts ${SETS[set].length===2?'two':''}">${SETS[set].map(o=>{ const f=CATS[o];
        return `<button type="button" class="opt ${f.col} ${optCls(qz,q,o)}" data-ans="${o}" ${qz.answered?'disabled':''}>${T(`<span class="fr">${f.sfr||f.fr}</span>`,'')}<span class="ar" lang="ar">${f.sar||f.ar}</span></button>`; }).join('')}</div>`;
  } else if (q.k==='sign'){
    body = `<p class="q-t">${L(q.q)}</p>
      <div class="opts">${optOrder(qz,q).map(i=>{ const o=q.opts[i]; return `<button type="button" class="opt ${optCls(qz,q,i)}" data-ans="${i}" ${qz.answered?'disabled':''}>${T(o[1],o[2])?`<span class="fr">${T(o[1],o[2])}</span>`:''}<span class="ar" lang="ar" dir="rtl">${o[0]}</span></button>`; }).join('')}</div>`;
  } else {
    body = `<p class="q-t">${L(q.q)}</p>
      <div class="tap-words">${q.words.map((w,i)=>`<button type="button" class="${optCls(qz,q,i)}" data-ans="${i}" lang="ar" ${qz.answered?'disabled':''}>${w}</button>`).join('')}</div>`;
  }
  let fb = '';
  if (qz.answered){
    const good = isRight(q, qz.picked);
    fb = `<div class="fb ${good?'ok':'ko'}" role="status"><b>${good?T('Bien vu !','أَحْسَنْتَ!'):T('Pas tout à fait.','لَيْسَ تَمَامًا.')}</b>${L(q.why)}</div>
      <div class="row q-next"><button class="btn" type="button" data-act="qnext">${nextLabel}</button></div>`;
  }
  return body + fb;
}
function renderQuiz(Ls){
  const qz = Ls.ui.quiz;
  if (qz.finished) return renderScore(Ls);
  const q = Ls.Q[qz.order[qz.i]], n = qz.order.length;
  return `
    <p class="kicker">${T('Étape 5 · Exercices','الْخُطْوَةُ ٥ · التَّمَارِينُ')}</p>
    <h1>${T('À toi de jouer','دَوْرُكَ الْآنَ')}</h1>
    <div class="bar"><i style="width:${(qz.i/n)*100}%"></i></div>
    <div class="q-card">
      <div class="q-n"><span>${T(`Question ${qz.i+1} / ${n}`,`السُّؤَالُ ${AN(qz.i+1)} / ${AN(n)}`)} · ${T('score','النَّتِيجَةُ')} ${AN(qz.score)}</span>${refTag(q.ref)}</div>
      ${questionHtml(q, qz, qz.i<n-1?T('Question suivante','السُّؤَالُ التَّالِي'):T('Voir mon score','النَّتِيجَةُ'))}
    </div>`;
}
function renderScore(Ls){
  const qz = Ls.ui.quiz, n = qz.order.length, s = qz.score, pct = s/n, C = 2*Math.PI*62, best = saved.best[Ls.id];
  const msg = pct===1 ? T('Parfait. Leçon maîtrisée.','مُمْتَازٌ! أَتْقَنْتَ الدَّرْسَ.')
    : pct>=.75 ? T('Très bien. Relis la fiche pour les points manqués.','جَيِّدٌ جِدًّا. رَاجِعِ الْخُلَاصَةَ لِمَا فَاتَكَ.')
    : pct>=.5 ? T('Bon début. Repasse par le laboratoire, puis réessaie.','بِدَايَةٌ طَيِّبَةٌ. ارْجِعْ إِلَى الْمُخْتَبَرِ ثُمَّ أَعِدِ الْمُحَاوَلَةَ.')
    : T('Reprends l’explication du prof et les versets, puis recommence.','ارْجِعْ إِلَى الشَّرْحِ وَالْآيَاتِ ثُمَّ أَعِدْ.');
  return `
    <p class="kicker">${T('Étape 5 · Exercices','الْخُطْوَةُ ٥ · التَّمَارِينُ')}</p>
    <h1>${T('Ton résultat','نَتِيجَتُكَ')}</h1>
    <div class="card score">
      <svg class="ring" viewBox="0 0 150 150" aria-label="${s}/${n}">
        <circle class="bg" cx="75" cy="75" r="62"/>
        <circle class="fg" id="ringFg" cx="75" cy="75" r="62" stroke-dasharray="${C}" stroke-dashoffset="${C}" data-target="${C*(1-pct)}"/>
        <text x="75" y="75">${s}/${n}</text>
      </svg>
      <p style="margin:0 auto 4px">${msg}</p>
      ${best!=null && !qz.partial?`<p class="muted small" style="margin:0 auto">${T('Meilleur score','أَفْضَلُ نَتِيجَةٍ')} : ${best}/${n}</p>`:''}
      ${qz.wrong.length?`<p class="muted small" style="margin:6px auto 0">${T('Tes erreurs sont gardées : elles reviendront dans « Réviser », sur l’accueil.','أَخْطَاؤُكَ مَحْفُوظَةٌ، وَسَتَعُودُ فِي «الْمُرَاجَعَةِ» فِي الصَّفْحَةِ الرَّئِيسَةِ.')}</p>
      <div class="row"><button class="btn" type="button" data-act="qerrors">${T(`Refaire mes erreurs (${qz.wrong.length})`,`أَعِدْ أَخْطَائِي (${AN(qz.wrong.length)})`)}</button></div>`:''}
      <div class="row"><button class="btn sec" type="button" data-act="qrestart">${T('Nouvelle série (mélangée)','سِلْسِلَةٌ جَدِيدَةٌ')}</button><button class="btn" type="button" data-act="tofiche">${T('Voir la fiche','الْخُلَاصَةُ')}</button></div>
    </div>`;
}

/* ---------- Gabarits communs aux leçons ---------- */
const K2 = () => `<p class="kicker">${T('Étape 2 · Le prof explique','الْخُطْوَةُ ٢ · الشَّرْحُ')}</p>`;
const REPLAY = () => `<div class="center" style="margin-top:12px"><button class="ghost" type="button" data-act="replay">${T('Rejouer l’animation','إِعَادَةُ الْحَرَكَةِ')}</button></div>`;
/* Code visuel des trois familles : bloc (اسم), flèche (فعل), anneau (حرف). Styles : .sg, .sig, .sig-legend (app.css). */
const SIG_LEGEND = () => `<div class="sig-legend">
  <div><i class="sg ism" aria-hidden="true"></i>${ar('اِسْمٌ')}<span>${T('bloc plein, immobile : un être, une chose','كُتْلَةٌ ثَابِتَةٌ: ذَاتٌ أَوْ شَيْءٌ')}</span></div>
  <div><i class="sg fiil" aria-hidden="true"></i>${ar('فِعْلٌ')}<span>${T('flèche qui avance : une action dans le temps','سَهْمٌ يَتَقَدَّمُ: حَدَثٌ فِي زَمَنٍ')}</span></div>
  <div><i class="sg harf" aria-hidden="true"></i>${ar('حَرْفٌ')}<span>${T('anneau creux qui pulse : il relie','حَلْقَةٌ مُفَرَّغَةٌ: تَرْبِطُ غَيْرَهَا')}</span></div>
</div>`;

/* ---------- Fabrique d'analyses (leçon 6 et suivantes) ----------
   Chaque analyse a trois piliers. Avant la ligne : Q(type, construction).
   Après la ligne : U(rôle, état, signe) pour un mot déclinable, X(rôle, état, construction) pour un mot figé. */
const IRAB = (() => {
  const BIN = {suk:['السُّكُونِ','le sukûn'], fat:['الْفَتْحِ','la fatḥa'], dam:['الضَّمِّ','la ḍamma'], damq:['الضَّمِّ الْمُقَدَّرِ','la ḍamma supposée'], kas:['الْكَسْرِ','la kasra'], fatq:['الْفَتْحِ الْمُقَدَّرِ','la fatḥa supposée'], nn:['حَذْفِ النُّونِ','la chute du ن'], ill:['حَذْفِ حَرْفِ الْعِلَّةِ','la chute de la lettre faible'], alif:['الْأَلِفِ','l’alif'], waw:['الْوَاوِ','le و'], fat2:['فَتْحِ الْجُزْأَيْنِ','la fatḥa de ses deux moitiés']};
  const SGN = {damma:['الضَّمَّةُ','la ḍamma'], dammaq:['الضَّمَّةُ الْمُقَدَّرَةُ','la ḍamma supposée'], fatha:['الْفَتْحَةُ','la fatḥa'], fathaq:['الْفَتْحَةُ الْمُقَدَّرَةُ','la fatḥa supposée'], kasra:['الْكَسْرَةُ','la kasra'], kasraq:['الْكَسْرَةُ الْمُقَدَّرَةُ','la kasra supposée'], sukun:['السُّكُونُ','le sukûn'],
    waw:['الْوَاوُ','le و'], alif:['الْأَلِفُ','l’alif'], ya:['الْيَاءُ','le ي'], nun:['ثُبُوتُ النُّونِ','le ن qui reste'], nonun:['حَذْفُ النُّونِ','le ن qui tombe'], noill:['حَذْفُ حَرْفِ الْعِلَّةِ','la lettre faible qui tombe']};
  const ST = {raf:['مَرْفُوعٌ','رَفْعِهِ','رَفْعٍ'], nasb:['مَنْصُوبٌ','نَصْبِهِ','نَصْبٍ'], jarr:['مَجْرُورٌ','جَرِّهِ','جَرٍّ'], jazm:['مَجْزُومٌ','جَزْمِهِ','جَزْمٍ']};
  const TYP = {harf:['حَرْفٌ','particule'], madi:['فِعْلٌ مَاضٍ','verbe au passé'], madip:['فِعْلٌ مَاضٍ مَبْنِيٌّ لِلْمَجْهُولِ','verbe au passé, passif'], amr:['فِعْلُ أَمْرٍ','verbe à l’impératif'],
    madik:['فِعْلٌ مَاضٍ نَاقِصٌ','verbe au passé, incomplet'], amrk:['فِعْلُ أَمْرٍ نَاقِصٌ','verbe à l’impératif, incomplet']};
  const ROLE = {mady:['فِعْلٌ مَاضٍ','verbe au passé'], mud:['فِعْلٌ مُضَارِعٌ','verbe مُضَارِعٌ'], mudp:['فِعْلٌ مُضَارِعٌ مَبْنِيٌّ لِلْمَجْهُولِ','verbe مُضَارِعٌ passif'], mub:['مُبْتَدَأٌ','mot qui ouvre la phrase nominale'], mubm:['مُبْتَدَأٌ مُؤَخَّرٌ','nom dont on parle, placé après son خَبَرٌ'], mub2:['مُبْتَدَأٌ ثَانٍ','nom qui ouvre la petite phrase'], khab:['خَبَرٌ','ce qu’on dit du مُبْتَدَأٌ'], khab2:['خَبَرُ الْمُبْتَدَإِ الثَّانِي','ce qu’on dit du second مُبْتَدَأٌ'], mudk:['فِعْلٌ مُضَارِعٌ نَاقِصٌ','verbe مُضَارِعٌ incomplet'], ismk:['اسْمُ كَانَ','nom de كَانَ'], khbk:['خَبَرُ كَانَ','ce qu’on dit du nom de كَانَ'], khbr:['خَبَرُ «نَبْرَحَ»','ce qu’on dit de « nous »'], islt:['اسْمُ لَيْتَ','nom de لَيْتَ'], mnd:['مُنَادًى','nom de celui qu’on appelle'], fail:['فَاعِلٌ','sujet du verbe'], naib:['نَائِبُ فَاعِلٍ','remplaçant du sujet'], maf:['مَفْعُولٌ بِهِ','complément du verbe'], maf1:['مَفْعُولٌ بِهِ أَوَّلُ','premier complément du verbe'], maf2:['مَفْعُولٌ بِهِ ثَانٍ','second complément du verbe'],
    majr:['اسْمٌ','nom après une préposition'], pron:['ضَمِيرٌ','pronom après une préposition'], mdf:['مُضَافٌ إِلَيْهِ','complément du nom'], inna:['اسْمُ إِنَّ','nom de إِنَّ'], ismn:['اسْمُ أَنَّ','nom de أَنَّ'], khin:['خَبَرُ إِنَّ','ce qu’on dit du nom de إِنَّ'], ismla:['اسْمُ لَا','nom de لَا'], nat:['نَعْتٌ','qualificatif'], atf:['مَعْطُوفٌ','coordonné'], bad:['بَدَلٌ','mot qui précise le précédent'], zar:['ظَرْفُ زَمَانٍ','indication de temps'], zam:['ظَرْفُ مَكَانٍ','indication de lieu'], mfl:['مَفْعُولٌ لَهُ','raison de l’action'], mfm:['مَفْعُولٌ مَعَهُ','compagnon de l’action'], tkd:['تَوْكِيدٌ','mot qui renforce le précédent'], mtl:['مَفْعُولٌ مُطْلَقٌ','nom d’action tiré du verbe'], hal:['حَالٌ','état au moment de l’action'], tmy:['تَمْيِيزٌ','mot qui lève le flou'], mst:['مُسْتَثْنًى','mot mis à part'], bdm:['بَدَلٌ','mot qui suit le cas du groupe']};
  const MAJ = s => s.charAt(0).toUpperCase() + s.slice(1);
  const Q = (t, b) => ({c:'kqabl', p:[TYP[t][0], `مَبْنِيٌّ عَلَى ${BIN[b][0]}`, 'لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ'], fr:`${MAJ(TYP[t][1])}, ${t==='harf'?'figée':'figé'} sur ${BIN[b][1]}, aucun état.`});
  const byPrep = r => r==='majr' || r==='pron' ? ' بِحَرْفِ الْجَرِّ' : '';
  const U = (r, s, g) => ({c:'kmurab', p:[ROLE[r][0], ST[s][0] + byPrep(r), `وَعَلَامَةُ ${ST[s][1]} ${SGN[g][0]}`], fr:`${MAJ(ROLE[r][1])}, au ${CATS[s].ar}, signe : ${SGN[g][1]}.`});
  const X = (r, s, b) => ({c:'kmabni', p:[ROLE[r][0], `فِي مَحَلِّ ${ST[s][2]}` + byPrep(r), `مَبْنِيٌّ عَلَى ${BIN[b][0]}`], fr:`${MAJ(ROLE[r][1])}, en position de ${CATS[s].ar}, figé sur ${BIN[b][1]}.`});
  const phrase = o => o.p.join('، ').replace(/^اسْمٌ، /, 'اسْمٌ ') + '.';
  /* Explication d'un mot : phrase française, puis formule arabe */
  const line = (o, w, note) => ({fr:`${w?`<b lang="ar" class="ar">${w}</b> : `:''}${o.fr}${note?' '+note[0]:''}<span class="formule" lang="ar" dir="rtl">${phrase(o)}</span>`, ar:`${w?`<b>${w}</b>: `:''}${phrase(o)}${note?' '+note[1]:''}`});
  /* Une analyse en trois piliers : [mot, 'S:V', analyse] */
  const CARD = (r, i) => `<div class="irab ${CATS[r[2].c].col}" style="--i:${i}"><div class="iw"><span lang="ar">${r[0]}</span>${refTag(r[1])}</div>
    <div class="pil">${r[2].p.map((x,j)=>`<span lang="ar"><i>${AN(j+1)}</i>${x}</span>`).join('')}</div>${T(`<p>${r[2].fr}</p>`,'')}</div>`;
  const CARDS = rows => `<div class="irabs">${rows.map(CARD).join('')}</div>`;
  return {BIN, SGN, ST, TYP, ROLE, Q, U, X, phrase, line, CARDS};
})();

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
const COURSE_FLAT = COURSE.flatMap(([, ls]) => ls);
const LESSONS = [];
function registerLesson(Ls){ LESSONS.push(Ls); LESSONS.sort((a,b)=>a.idx-b.idx); }
function finishBlock(Ls){
  return `<div class="row" style="margin-top:16px">${saved.done[Ls.id] ? `<span class="done-badge">${T('Leçon terminée','أَتْمَمْتَ الدَّرْسَ')}</span>` : `<button class="btn" type="button" data-act="finish">${T('Marquer la leçon comme terminée','أَتْمَمْتُ الدَّرْسَ')}</button>`}</div>`;
}
/* Après la dernière leçon : fin du parcours, et la première leçon encore à terminer s'il y en a une. */
function endBlock(idx){
  const left = LESSONS.filter(l => l.idx!==idx && !saved.done[l.id]), all = COURSE_FLAT.length;
  const fini = !left.length && LESSONS.some(l => l.idx===idx && saved.done[l.id]);
  return `<div class="next">
    <div><p class="kicker">${T('Fin du parcours','نِهَايَةُ الدُّرُوسِ')}</p>${fini
      ? T(`Tu as terminé les ${all} leçons. Pour garder tes acquis, reviens faire tes révisions.`,`أَتْمَمْتَ الدُّرُوسَ كُلَّهَا (${AN(all)}). وَلِتَثْبِيتِهَا عُدْ إِلَى الْمُرَاجَعَةِ.`)
      : T(`C’est la dernière leçon.${left.length ? ` Il t’en reste ${left.length} autre${left.length>1?'s':''} à terminer.` : ' Marque-la comme terminée pour boucler le parcours.'}`,`هَذَا آخِرُ الدُّرُوسِ.${left.length ? ` وَبَقِيَ عَلَيْكَ مِنْ غَيْرِهِ: ${AN(left.length)}.` : ''}`)}</div>
    ${left.length ? `<button class="btn" type="button" style="white-space:nowrap" data-act="golesson" data-l="${left[0].idx}">${T(`Leçon ${left[0].idx+1}`,`الدَّرْسُ ${AN(left[0].idx+1)}`)}</button>`
      : `<button class="btn" type="button" data-act="gohome">${T('Accueil','الرَّئِيسَةُ')}</button>`}
  </div>`;
}
function nextBlock(nextIdx){
  if (nextIdx >= COURSE_FLAT.length) return endBlock(nextIdx-1);
  const name = COURSE_FLAT[nextIdx] || '';
  const avail = LESSONS.find(l=>l.idx===nextIdx);
  return `<div class="next">
    <div><p class="kicker">${T('Leçon suivante','الدَّرْسُ التَّالِي')}</p><span class="ar" lang="ar" dir="rtl">${name}</span>${avail?T(` <span class="muted small">${avail.title.fr.toLowerCase()}</span>`,''):''}</div>
    ${avail ? `<button class="btn" type="button" data-act="golesson" data-l="${nextIdx}">${T('Commencer','ابْدَأْ')}</button>` : `<span class="muted small">${T('bientôt','قَرِيبًا')}</span>`}
  </div>`;
}
