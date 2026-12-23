/* js/app.js — Nahw Saghîr
   Coquille de l'application : trois onglets (Leçon, Parcours, Réviser), la leçon en plein écran avec
   ses étapes, les réglages, la bascule de langue, et la délégation des clics vers les moteurs communs
   puis vers Ls.onClick de chaque leçon. Chargé en dernier, après toutes les leçons. */

let cur = LESSONS.find(l=>l.idx===saved.cur) || LESSONS[0];
const state = { sub: 0 };

/* Les étapes d'une leçon. « Le cours » n'existe que pour les leçons qui ont un fichier NN-cours.js. */
const stepsOf = Ls => [
  {id:'carte', name:{fr:'Carte',ar:'الْخَرِيطَةُ'}, subs:1, render:()=>renderSchema(Ls)},
  {id:'prof',  name:{fr:'Le prof',ar:'الشَّرْحُ'}, subs:Ls.prof.length, render:()=>Ls.prof[state.sub]()},
  COURS[Ls.id] && {id:'cours', name:{fr:'Le cours',ar:'الدَّرْسُ الْمُفَصَّلُ'}, subs:COURS[Ls.id].parts.length+1, render:()=>renderCours(Ls, state.sub)},
  {id:'labo',  name:Ls.labName||{fr:'Laboratoire',ar:'الْمُخْتَبَرُ'}, subs:1, render:Ls.renderLab},
  {id:'coran', name:{fr:'Coran',ar:'الْآيَاتُ'}, subs:1, render:()=>renderExplorer(Ls)},
  {id:'exos',  name:{fr:'Exercices',ar:'التَّمَارِينُ'}, subs:1, render:()=>renderQuiz(serieOf(Ls))},
  {id:'fiche', name:{fr:'Fiche',ar:'الْخُلَاصَةُ'}, subs:1, render:Ls.renderFiche}
].filter(Boolean);

/* Avant le cours complet, les étapes étaient enregistrées par numéro (0 à 5). */
(() => { const OLD = ['carte','prof','labo','coran','exos','fiche'];
  Object.values(saved.pos).forEach(p=>{ if (typeof p.step==='number') p.step = OLD[p.step] || 'carte'; });
  Object.values(saved.steps).forEach(d=>OLD.forEach((id,i)=>{ if (d[i]!==undefined){ d[id] = d[i]; delete d[i]; } })); })();
/* Où en est-on ? pos(Ls).step = identifiant de l'étape, .sub = écran dans l'étape */
const pos = l => saved.pos[l.id] || (saved.pos[l.id] = {step:'carte', sub:0});
const at = Ls => Math.max(0, stepsOf(Ls).findIndex(s=>s.id===pos(Ls).step));

/* =====================================================================
   ÉTAT D'UNE LEÇON
   ===================================================================== */
const isDone = Ls => !!saved.done[Ls.id];
const doneSteps = Ls => saved.steps[Ls.id] || {};
const isStarted = Ls => isDone(Ls) || Object.keys(doneSteps(Ls)).length > 0 || at(Ls) > 0 || pos(Ls).sub > 0;
/* 'done' : étape faite ; 'now' : celle où reprendre ; '' : à venir */
const stepStates = Ls => { const d = doneSteps(Ls), p = at(Ls);
  return stepsOf(Ls).map((s,i) => d[s.id] || (isDone(Ls) && s.id!=='cours') ? 'done' : i===p && !isDone(Ls) ? 'now' : ''); };
function statusOf(Ls){
  const best = saved.best[Ls.id], n = Ls.Q.length;
  if (isDone(Ls)) return best==null ? T('Terminée','مُكْتَمِلٌ') : T(`Terminée, ${best} sur ${n} aux exercices`,`مُكْتَمِلٌ، التَّمَارِينُ: ${AN(best)} مِنْ ${AN(n)}`);
  if (isStarted(Ls)) return T(`En cours, étape ${at(Ls)+1} sur ${stepsOf(Ls).length}`,`الْحَالِيُّ، الْخُطْوَةُ ${AN(at(Ls)+1)} مِنْ ${AN(stepsOf(Ls).length)}`);
  return T('Pas encore commencée','لَمْ يَبْدَأْ بَعْدُ');
}
/* Ce qu'on trouve dans chaque étape, compté dans la leçon elle-même. */
function stepHint(Ls, id){
  const words = Ls.verses.reduce((a,v)=>a+v.words.length,0), best = saved.best[Ls.id], n = Ls.Q.length;
  return {
    carte: () => T('Toute la leçon en un arbre','الدَّرْسُ كُلُّهُ فِي شَجَرَةٍ'),
    prof:  () => T(`${Ls.prof.length} écrans animés`,`الشَّاشَاتُ: ${AN(Ls.prof.length)}`),
    cours: () => T(`${COURS[Ls.id].parts.length} parties, d’après deux grammairiens`,`الْأَجْزَاءُ: ${AN(COURS[Ls.id].parts.length)}`),
    labo:  () => T('Tu manipules les mots toi-même','جَرِّبْ بِنَفْسِكَ'),
    coran: () => T(`${Ls.verses.length} versets, ${words} mots à découvrir`,`الْآيَاتُ: ${AN(Ls.verses.length)}، الْكَلِمَاتُ: ${AN(words)}`),
    exos:  () => best==null ? T(`${n} questions, par séries de ${SERIE}`,`الْأَسْئِلَةُ: ${AN(n)}`) : T(`${best} sur ${n} réussies`,`الصَّحِيحَةُ: ${AN(best)} مِنْ ${AN(n)}`),
    fiche: () => T('Le tableau à retenir','جَدْوَلُ الدَّرْسِ')
  }[id]();
}
const nextLesson = Ls => LESSONS.find(l=>l.idx===Ls.idx+1);

/* =====================================================================
   LES TROIS ONGLETS
   ===================================================================== */
const TABS = [
  {id:'lecon',    ico:'lecon',    name:{fr:'Leçon',ar:'الدَّرْسُ'},       title:{fr:'Ma leçon',ar:'دَرْسِي'},          over:'النَّحْوُ الصَّغِيرُ', render:tabLecon},
  {id:'parcours', ico:'parcours', name:{fr:'Parcours',ar:'الدُّرُوسُ'},   title:{fr:'Parcours',ar:'خُطَّةُ الدُّرُوسِ'}, over:'خُطَّةُ الدُّرُوسِ',   render:tabParcours},
  {id:'reviser',  ico:'reviser',  name:{fr:'Réviser',ar:'الْمُرَاجَعَةُ'}, title:{fr:'Réviser',ar:'الْمُرَاجَعَةُ'},     over:'الْمُرَاجَعَةُ',      render:tabReviser}
];
let view = 'lecon';          // un onglet, 'lesson' (leçon en plein écran) ou 'review' (révision des erreurs)
let review = null;           // la révision en cours
let lastTab = 'lecon';       // l'onglet où revenir en quittant la leçon
const tabScroll = {};        // et à quelle hauteur

function tabLecon(){
  const Ls = cur, st = stepStates(Ls), S = stepsOf(Ls), p = at(Ls), done = isDone(Ls), nx = nextLesson(Ls);
  const cta = done && nx && !isDone(nx) ? `<button class="strong" type="button" data-open="${nx.idx}">${ico('jouer')}${T('Passer à la leçon suivante','الدَّرْسُ التَّالِي')}</button>`
    : `<button class="strong" type="button" data-gostep="${S[done?0:p].id}">${ico('jouer')}${done ? T('Revoir la leçon','رَاجِعِ الدَّرْسَ') : isStarted(Ls) ? T(`Continuer : ${S[p].name.fr}`,`تَابِعْ: ${S[p].name.ar}`) : T('Commencer la leçon','ابْدَإِ الدَّرْسَ')}</button>`;
  return `<section class="hero">
      ${ring6(st, harakat(Ls.titleAr))}
      ${T(`<h2>${Ls.title.fr}</h2>`,'')}
      <p class="hero-s">${T(`Leçon ${Ls.idx+1} sur ${COURSE_FLAT.length}`,`الدَّرْسُ ${AN(Ls.idx+1)} مِنْ ${AN(COURSE_FLAT.length)}`)}</p>
      ${cta}
    </section>
    <h2 class="sec">${S.length===7 ? T('Les sept étapes','الْخُطُوَاتُ السَّبْعُ') : T('Les six étapes','الْخُطُوَاتُ السِّتُّ')}</h2>
    <ol class="steps">${S.map((s,i)=>`<li><button type="button" class="step ${st[i]}" data-gostep="${s.id}" ${st[i]==='now'?'aria-current="step"':''}>
      <span class="tile">${ico(s.id)}</span>
      <span class="step-t"><b>${L(s.name)}</b><small>${stepHint(Ls,s.id)}</small></span>
      ${st[i]==='done' ? `<span class="check" role="img" aria-label="${T('Étape faite','خُطْوَةٌ مُكْتَمِلَةٌ')}">${ico('fait')}</span>` : ico('suite','flip')}
    </button></li>`).join('')}</ol>`;
}

function tabParcours(){
  const total = COURSE_FLAT.length, n = LESSONS.filter(isDone).length;
  let g = -1;
  const mods = COURSE.map(([t,ls],mi)=>{
    let open = false;
    const rows = ls.map(l=>{ g++; const Ls = LESSONS.find(x=>x.idx===g);
      if (!Ls) return `<li class="les"><span class="les-n">${star(AN(g+1),'soon')}</span><span class="les-t"><span class="ar" lang="ar" dir="rtl">${l}</span></span></li>`;
      open = true;
      return `<li><button type="button" class="les open" data-open="${g}"><span class="les-n">${star(isDone(Ls)?ico('fait'):AN(g+1), isDone(Ls)?'done':Ls===cur?'now':'')}</span>
        <span class="les-t">${T(`<b>${Ls.title.fr}</b>`,`<b class="ar">${Ls.titleAr}</b>`)}<small>${statusOf(Ls)}</small></span>${T(`<span class="ar gold" lang="ar" dir="rtl">${l}</span>`,'')}</button></li>`; }).join('');
    const count = T(`${ls.length} leçons`,`الدُّرُوسُ: ${AN(ls.length)}`);
    return `<details class="mod" ${open?'open':''}><summary><span class="mod-t">${T(`<b>${MODULES_FR[mi]}</b>`,`<b class="ar">${t}</b>`)}<small>${open ? count : `${count}${T(', bientôt','، قَرِيبًا')}`}</small></span>${T(`<span class="ar gold" lang="ar" dir="rtl">${t}</span>`,'')}${ico('bas')}</summary><ol>${rows}</ol></details>`;
  }).join('');
  return `<div class="prog"><p>${T(`<b>${n}</b> ${n>1?'leçons terminées':'leçon terminée'} sur ${total}`,`الدُّرُوسُ الْمُكْتَمِلَةُ: <b>${AN(n)}</b> مِنْ ${AN(total)}`)}</p><div class="bar"><i style="width:${n/total*100}%"></i></div></div>${mods}`;
}

function tabReviser(){
  return `${reviewCard()}
    <h2 class="sec">${T('Par leçon','حَسَبَ الدَّرْسِ')}</h2>
    ${LESSONS.map(Ls=>`<section class="rev"><div class="rev-h"><div>${T(`<span class="ar gold" lang="ar" dir="rtl">${Ls.titleAr}</span><h2>${Ls.title.fr}</h2>`,`<h2>${Ls.titleAr}</h2>`)}<small>${statusOf(Ls)}</small></div>${scoreRing(saved.best[Ls.id], Ls.Q.length)}</div>
      <div class="rev-b">${stepsOf(Ls).filter(x=>['cours','coran','exos','fiche'].includes(x.id)).reverse().map(x=>`<button type="button" data-review="${Ls.idx}:${x.id}">${ico(x.id)}${x.id==='coran' ? T('Versets','الْآيَاتُ') : L(x.name)}</button>`).join('')}</div></section>`).join('')}`;
}

/* =====================================================================
   AFFICHAGE
   ===================================================================== */
function applyMode(){
  const m = saved.mode || 'nuit', day = m==='jour' || (m==='auto' && !matchMedia('(prefers-color-scheme: dark)').matches);
  if (day) document.documentElement.dataset.mode = 'jour'; else delete document.documentElement.dataset.mode;
  document.documentElement.style.setProperty('--as', saved.arSize || 1);
  const tc = $('meta[name="theme-color"]'); if (tc) tc.content = day ? '#F4F4F2' : '#0A0A0A';
}
function label(el, text, icon){ el.innerHTML = icon; el.setAttribute('aria-label', text); }
function applyLang(){
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG==='ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('l-ar', LANG==='ar');
  label($('#langBtn'), LANG==='ar' ? 'Passer en français' : 'التَّحْوِيلُ إِلَى الْعَرَبِيَّةِ', LANG==='ar' ? 'Fr' : 'ع');
  label($('#mapBtn'), T('Quitter la leçon','الْخُرُوجُ مِنَ الدَّرْسِ'), ico('croix'));
  label($('#setBtn'), T('Réglages','الْإِعْدَادَاتُ'), ico('reglages'));
  label($('#prevBtn'), T('Retour','رُجُوعٌ'), ico('retour','flip'));
  $('#tabs').setAttribute('aria-label', T('Sections','الْأَقْسَامُ'));
  if (!$('#tabs').children.length) $('#tabs').innerHTML = '<span class="tab-ink"></span>' + TABS.map(t=>`<button type="button" data-tab="${t.id}"><i>${ico(t.ico)}</i><span></span>${t.id==='reviser'?'<em id="due"></em>':''}</button>`).join('');
  TABS.forEach(t=>{ $(`#tabs [data-tab="${t.id}"] span`).textContent = L(t.name); });
}
/* fresh : nouvel écran, on joue l'entrée. Sinon (réponse, essai au labo…) l'écran ne rejoue rien. */
function render(fresh){
  applyLang();
  document.body.dataset.view = isTab() ? 'tab' : view;
  if (fresh) stopAudio();
  if (view==='lesson') renderLesson(fresh); else if (view==='review') renderReview(fresh); else renderTab(fresh);
  markPlaying(); persist();
}
const isTab = () => TABS.some(t=>t.id===view);
function renderTab(fresh){
  const i = TABS.findIndex(t=>t.id===view), t = TABS[i];
  $('#topTitle').innerHTML = `${T(`<span class="ar gold" lang="ar" dir="rtl">${t.over}</span>`,'')}<h1>${L(t.title)}</h1>`;
  $('#main').innerHTML = `<div class="stage ${fresh?'fresh':''}">${t.render()}</div>`;
  $('#tabs').style.setProperty('--i', i);
  TABS.forEach(x=>{ const b = $(`#tabs [data-tab="${x.id}"]`); if (x===t) b.setAttribute('aria-current','page'); else b.removeAttribute('aria-current'); });
  const due = dueKeys().length; $('#due').textContent = due ? AN(due) : '';
}
/* La révision : les mêmes exercices, sans les étapes d'une leçon autour. */
function renderReview(fresh){
  $('#main').innerHTML = `<div class="stage ${fresh?'fresh':''}">${renderQuiz(review)}</div>`;
  $('#stepper').innerHTML = `<span class="solo">${T('Révision','الْمُرَاجَعَةُ')}</span>`;
  $('#subDots').innerHTML = '';
  $('#nextBtn').classList.remove('soft'); $('#nextBtn').textContent = T('Terminer','إِنْهَاءٌ');
  $('#feedback').innerHTML = quizFeedback(review); $('#cap').hidden = !review.finished;
  afterRender();
}
function renderLesson(fresh){
  const S = stepsOf(cur), i0 = at(cur), step = S[i0], p = pos(cur);
  if (state.sub >= step.subs) state.sub = 0;
  p.step = step.id; p.sub = state.sub;
  $('#main').innerHTML = `<div class="stage ${fresh?'fresh':''}">${step.render()}</div>`;
  labelTables();
  const st = stepStates(cur);
  $('#stepper').innerHTML = S.map((s,i)=>`<button type="button" class="seg ${st[i]==='done'?'done':''} ${i===i0?'cur':''}" data-step="${s.id}" aria-label="${L(s.name)}" ${i===i0?'aria-current="step"':''}><i></i></button>`).join('') + `<span aria-hidden="true">${L(step.name)}</span>`;
  $('#stepper').style.setProperty('--n', S.length);

  // barre du bas : retour, position dans l'étape, et la seule action forte de l'écran
  const n = step.subs, last = i0===S.length-1, qz = serieOf(cur), inQuiz = step.id==='exos' && !qz.finished;
  $('#subDots').innerHTML = n>8 ? (state.sub ? `<span>${AN(state.sub)} / ${AN(n-1)}</span>` : '') : n>1 ? Array.from({length:n},(_,i)=>`<i class="${i===state.sub?'on':''}"></i>`).join('') : '';
  $('#prevBtn').disabled = i0===0 && state.sub===0;
  $('#nextBtn').classList.toggle('soft', inQuiz);
  $('#nextBtn').textContent = last ? (!isDone(cur) ? T('Terminer la leçon','أَتِمَّ الدَّرْسَ') : nextLesson(cur) ? T('Leçon suivante','الدَّرْسُ التَّالِي') : T('Revenir à mes leçons','الْعَوْدَةُ إِلَى الدُّرُوسِ'))
    : inQuiz ? T('Passer à la fiche','إِلَى الْخُلَاصَةِ')
    : step.id==='cours' && !state.sub ? T('Commencer le cours','ابْدَإِ الدَّرْسَ') : state.sub < n-1 ? T('Suivant','التَّالِي') : `${T('Suite','التَّالِي')}${T(' : ',': ')}${L(S[i0+1].name)}`;
  const fb = step.id==='exos' ? quizFeedback(qz) : '';
  $('#feedback').innerHTML = fb; $('#cap').hidden = !!fb;
  afterRender();
}
function afterRender(){
  wrapArabic(); fitTree(); fitDock();
  const ring = $('#ringFg'); if (ring) requestAnimationFrame(()=>requestAnimationFrame(()=>{ ring.style.strokeDashoffset = ring.dataset.target; }));
}
/* Sur téléphone, une ligne de tableau devient une carte : chaque case porte le titre de sa colonne. */
function labelTables(){
  document.querySelectorAll('#main table').forEach(t=>{ const h = [...t.querySelectorAll('th')].map(x=>x.textContent);
    t.querySelectorAll('tbody tr').forEach(r=>[...r.children].forEach((d,i)=>{ d.dataset.l = h[i] || ''; })); });
}
/* Un mot arabe écrit nu dans une phrase française prend la police et la taille des autres mots arabes. */
function wrapArabic(){
  if (LANG==='ar') return;
  document.querySelectorAll('#main,#feedback').forEach(root=>{
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), todo = [];
    while (w.nextNode()){ const n = w.currentNode; if (/[\u0621-\u064A]/.test(n.data) && !/^"?Amiri/.test(getComputedStyle(n.parentElement).fontFamily)) todo.push(n); }
    todo.forEach(n=>{ const x = document.createElement('span'); x.innerHTML = arWrap(n.data.replace(/&/g,'&amp;').replace(/</g,'&lt;')); n.replaceWith(...x.childNodes); });
  });
}
/* La page garde toujours la place de la barre du bas, même quand la correction la fait grandir. */
function fitDock(){ document.documentElement.style.setProperty('--dock', $('#dock').offsetHeight + 'px'); }

/* =====================================================================
   NAVIGATION
   ===================================================================== */
const top0 = () => window.scrollTo(0,0);
try { history.scrollRestoration = 'manual'; } catch(e){}   // c'est tabScroll qui ramène à la bonne hauteur
function showTab(id, y=0){ view = lastTab = id; render(true); window.scrollTo(0,y); }
/* Une seule entrée d'historique pour la leçon : le geste « retour » du téléphone la quitte. */
function enter(to){
  if (isTab()){ tabScroll[view] = window.scrollY; lastTab = view;
    try { history[history.state && history.state.nahw ? 'replaceState' : 'pushState']({nahw:'lesson'},''); } catch(e){} }
  view = to; render(true); top0();
}
function leave(){
  if (isTab()) return;
  try { if (history.state && history.state.nahw) history.replaceState({nahw:'tab'},''); } catch(e){}
  showTab(lastTab, tabScroll[lastTab]||0);
}
window.addEventListener('popstate', ()=>{ if (!isTab()) showTab(lastTab, tabScroll[lastTab]||0); });

/* Sans étape : on reprend où on en était. Avec : on y va, au même écran si c'est l'étape en cours. */
function openLesson(i, step){
  cur = LESSONS.find(l=>l.idx===i) || cur; saved.cur = cur.idx;
  const p = pos(cur); state.sub = step==null || step===p.step ? p.sub||0 : 0;
  if (step!=null) p.step = step;
  if (p.step==='exos' && serieOf(cur).finished) startSerie(cur);
  enter('lesson');
}
function go(id, sub=0){
  const S = stepsOf(cur), p = pos(cur), from = at(cur), to = S.findIndex(s=>s.id===id);
  if (to > from){ (saved.steps[cur.id] = saved.steps[cur.id] || {})[S[from].id] = true; }
  p.step = id; state.sub = sub; render(true); top0();
}
function next(){
  if (view==='review'){ leave(); return; }
  const S = stepsOf(cur), i = at(cur), s = S[i];
  if (s.id==='cours' && state.sub) (saved.read[cur.id] = saved.read[cur.id] || {})[state.sub] = 1;
  if (state.sub < s.subs-1){ state.sub++; render(true); top0(); return; }
  if (i < S.length-1){ go(S[i+1].id); return; }
  if (!isDone(cur)) finish();
  else if (nextLesson(cur)) openLesson(cur.idx+1, 'carte');
  else leave();
}
function prev(){
  if (view==='review') return;
  const S = stepsOf(cur), i = at(cur);
  if (state.sub > 0){ state.sub--; render(true); top0(); }
  else if (i > 0) go(S[i-1].id, S[i-1].subs-1);
}

/* ---------- Feuilles ---------- */
function openDialog(cls, html, onClick){
  const d = document.createElement('dialog'); d.className = cls; d.innerHTML = html;
  d.addEventListener('click', e=>{ if (e.target===d || e.target.closest('[data-close]')) d.close(); else onClick(e, d); });
  d.addEventListener('close', ()=>d.remove());
  document.body.appendChild(d); d.showModal(); return d;
}
function finish(){
  const Ls = cur, nx = nextLesson(Ls), best = saved.best[Ls.id];
  saved.done[Ls.id] = true; saved.steps[Ls.id] = Object.fromEntries(stepsOf(Ls).map(s=>[s.id,true])); persist(); render();
  openDialog('fin', `<div class="fin-in">
      ${ring6(stepsOf(Ls).map(()=>'done'), harakat(Ls.titleAr))}
      <h2>${T('Leçon terminée','أَتْمَمْتَ الدَّرْسَ')}</h2>
      <p>${best==null ? T('Pense à faire les exercices pour vérifier que tout est clair.','لَا تَنْسَ التَّمَارِينَ لِتَخْتَبِرَ فَهْمَكَ.') : T(`Ton meilleur score aux exercices : ${best} sur ${Ls.Q.length}.`,`أَفْضَلُ نَتِيجَةٍ فِي التَّمَارِينِ: ${AN(best)} مِنْ ${AN(Ls.Q.length)}.`)}</p>
      <button class="strong" type="button" data-fin="next">${nx ? T('Leçon suivante','الدَّرْسُ التَّالِي') : T('Revenir à mes leçons','الْعَوْدَةُ إِلَى الدُّرُوسِ')}</button>
      <button class="link" type="button" data-close>${T('Relire la fiche','رَاجِعِ الْخُلَاصَةَ')}</button>
    </div>`, (e,d)=>{ if (!e.target.closest('[data-fin]')) return; d.close(); if (nx) openLesson(nx.idx, 'carte'); else leave(); });
}
function openSettings(){
  const html = () => { const m = saved.mode || 'nuit';
    return `<div class="sheet-in"><div class="sheet-h"><h2>${T('Réglages','الْإِعْدَادَاتُ')}</h2><button class="round" type="button" data-close aria-label="${T('Fermer','إِغْلَاقٌ')}">${ico('croix')}</button></div>
      <h3>${T('Apparence','الْمَظْهَرُ')}</h3>
      <div class="modes">${[['nuit',{fr:'Nuit',ar:'لَيْلِيٌّ'}],['jour',{fr:'Jour',ar:'نَهَارِيٌّ'}],['auto',{fr:'Auto',ar:'تِلْقَائِيٌّ'}]].map(([k,nm])=>`<button type="button" data-mode-set="${k}" aria-pressed="${m===k}"><span class="mode-p ${k}"><i lang="ar">نَحْوُ</i></span>${L(nm)}</button>`).join('')}</div>
      <p class="muted small">${T('Auto suit le mode sombre du téléphone.','الْمَظْهَرُ التِّلْقَائِيُّ يَتْبَعُ إِعْدَادَ الْهَاتِفِ.')}</p>
      <h3>${T('Taille du texte arabe','حَجْمُ النَّصِّ الْعَرَبِيِّ')}</h3>
      <div class="segc three">${[[1,'Normale','عَادِيٌّ'],[1.15,'Grande','كَبِيرٌ'],[1.3,'Très grande','كَبِيرٌ جِدًّا']].map(([k,f,a])=>`<button type="button" data-size-set="${k}" aria-label="${T(f,a)}" aria-pressed="${(saved.arSize||1)===k}"><i class="ar" lang="ar" style="font-size:${Math.round(22*k)}px">رَبِّ</i></button>`).join('')}</div>
      <h3>${T('Langue','اللُّغَةُ')}</h3>
      <div class="segc">${[['fr','Français'],['ar','الْعَرَبِيَّةُ']].map(([k,nm])=>`<button type="button" data-lang-set="${k}" lang="${k}" aria-pressed="${LANG===k}">${nm}</button>`).join('')}</div></div>`; };
  openDialog('sheet', html(), (e,d)=>{
    const m = e.target.closest('[data-mode-set]'), l = e.target.closest('[data-lang-set]'), z = e.target.closest('[data-size-set]');
    if (m){ saved.mode = m.dataset.modeSet; applyMode(); } else if (z){ saved.arSize = +z.dataset.sizeSet; applyMode(); fitTree(); } else if (l) setLang(l.dataset.langSet); else return;
    persist(); d.innerHTML = html();
  });
}
function setLang(l){ LANG = l; saved.lang = l; persist(); render(); }

/* =====================================================================
   CLICS
   ===================================================================== */
$('#nextBtn').addEventListener('click', next);
$('#prevBtn').addEventListener('click', prev);
$('#mapBtn').addEventListener('click', leave);
$('#setBtn').addEventListener('click', openSettings);
$('#langBtn').addEventListener('click', ()=>setLang(LANG==='ar' ? 'fr' : 'ar'));
$('#stepper').addEventListener('click', e=>{ const b=e.target.closest('[data-step]'); if (b) go(b.dataset.step); });
$('#tabs').addEventListener('click', e=>{ const b=e.target.closest('[data-tab]'); if (b) showTab(b.dataset.tab); });

function onTab(e){
  if (e.target.closest('[data-act="review"]')){ review = startReview(); enter('review'); return; }
  const o = e.target.closest('[data-open]'); if (o){ openLesson(+o.dataset.open); return; }
  const g = e.target.closest('[data-gostep]'); if (g){ openLesson(cur.idx, g.dataset.gostep); return; }
  const r = e.target.closest('[data-review]'); if (r){ const [i,s] = r.dataset.review.split(':'); openLesson(+i, s); }
}
/* Les clics d'une série, en leçon comme en révision. Renvoie true si le clic est traité. */
function onQuiz(e, s){
  const act = e.target.closest('[data-act]')?.dataset.act, ans = e.target.closest('[data-ans]');
  if (act==='qnext'){
    if (s.i < s.keys.length-1){ s.i++; s.answered = false; s.picked = null; } else s.finished = true;
    render(true); top0(); return true;
  }
  if (ans && !s.answered && !s.finished){
    answerQuestion(s, ans.dataset.ans); render();
    $('.stage .right')?.scrollIntoView({block:'nearest', behavior:'smooth'}); return true;
  }
}
function onLesson(e){
  const Ls = cur, ex = Ls.ui.ex;
  const actEl = e.target.closest('[data-act]'), act = actEl?.dataset.act;
  if (act==='replay'){ render(); return; }
  if (act==='vprev'){ showVerse(ex.v-1); return; }
  if (act==='vnext'){ showVerse(ex.v+1); return; }
  if (act==='revall'){ Ls.verses[ex.v].words.forEach((_,wi)=>ex.rev[ex.v+'-'+wi]=true); render(); return; }
  if (pos(Ls).step==='exos' && onQuiz(e, serieOf(Ls))) return;
  const ch = e.target.closest('[data-part]'); if (ch){ state.sub = +ch.dataset.part; render(true); top0(); return; }
  if (act==='qrestart'){ startSerie(Ls); render(true); top0(); return; }
  if (act==='golesson'){ openLesson(+actEl.dataset.l); return; }

  const vd = e.target.closest('[data-v]'); if (vd){ showVerse(+vd.dataset.v); return; }
  if (act==='treeall'){ Ls.ui.open = allPaths(Ls.tree,'r',{}); Ls.ui.fresh = null; redrawTree(Ls); return; }
  if (act==='treenone'){ Ls.ui.open = {r:true}; Ls.ui.sel = 'r'; redrawTree(Ls); return; }
  const tn = e.target.closest('[data-tn]');
  if (tn){ const p = tn.dataset.tn; const node = p.split('.').slice(1).reduce((n,i)=>n.kids[+i], Ls.tree);
    const hasKids = node.kids && node.kids.length;
    if (hasKids){
      if (Ls.ui.open[p] && Ls.ui.sel === p){ Object.keys(Ls.ui.open).forEach(k=>{ if (k===p || k.startsWith(p+'.')) delete Ls.ui.open[k]; }); }
      else if (!Ls.ui.open[p]){ Ls.ui.open[p] = true; Ls.ui.fresh = p; }
    }
    Ls.ui.sel = p; redrawTree(Ls); return; }
  const exw = e.target.closest('[data-ex]');
  if (exw){
    const k = exw.dataset.ex, [vi,wi] = k.split('-').map(Number);
    ex.rev[k] = true; ex.open[vi] = wi;
    exw.outerHTML = verseWordHtml(Ls,vi,wi,Ls.verses[vi].words[wi]);
    const nb = document.querySelector(`[data-ex="${k}"]`); if (nb) nb.classList.add('flash');
    $('#why').innerHTML = whyHtml(Ls,vi); $('#exCount').innerHTML = exCount(Ls); return;
  }
  if (Ls.onClick) Ls.onClick(e);
}
function showVerse(i){
  const ex = cur.ui.ex, v = Math.max(0, Math.min(cur.verses.length-1, i));
  if (v!==ex.v) stopAudio();
  ex.v = v; ex.seen[v] = true; render();
}
function onMain(e){
  if (view==='lesson'){ onLesson(e); wrapArabic(); } else if (view==='review') onQuiz(e, review); else onTab(e);
}
$('#main').addEventListener('click', onMain);
$('#feedback').addEventListener('click', onMain);

/* ---------- Glisser du doigt ----------
   D'un écran au suivant ; dans l'étape Coran, d'un verset au suivant. Jamais dans les exercices, ni pour
   terminer une leçon, ni sur l'arbre (il se fait glisser lui-même), ni depuis le bord (geste retour du téléphone). */
let drag = null;
const swipe = dir => {                       // dir : 1 = avancer, -1 = reculer. Renvoie l'action, ou rien.
  const s = pos(cur).step, ex = cur.ui.ex;
  if (view!=='lesson' || s==='exos') return;
  if (s==='coran') return ex.v+dir >= 0 && ex.v+dir < cur.verses.length ? ()=>showVerse(ex.v+dir) : undefined;
  if (dir>0) return s!=='fiche' ? next : undefined;
  return at(cur)>0 || state.sub>0 ? prev : undefined;
};
$('#main').addEventListener('touchstart', e=>{
  const t = e.touches[0]; drag = null;
  if (view!=='lesson' || e.touches.length>1 || t.clientX<24 || t.clientX>innerWidth-24 || e.target.closest('.mm-wrap')) return;
  drag = {x:t.clientX, y:t.clientY, dx:0, on:false, el:$('.stage')};
}, {passive:true});
$('#main').addEventListener('touchmove', e=>{
  if (!drag) return;
  const t = e.touches[0], dx = t.clientX-drag.x, dy = t.clientY-drag.y;
  if (!drag.on){ if (Math.abs(dy)>10 && Math.abs(dy)>Math.abs(dx)){ drag = null; return; } if (Math.abs(dx)<14 || Math.abs(dx)<1.4*Math.abs(dy)) return; drag.on = true; }
  e.preventDefault(); drag.dx = dx;
  const can = swipe((dx<0) === (LANG!=='ar') ? 1 : -1);
  drag.el.style.transform = `translateX(${dx*(can?.45:.12)}px)`; drag.el.style.opacity = can ? 1-Math.min(.5, Math.abs(dx)/500) : 1;
}, {passive:false});
const dragEnd = e=>{
  if (!drag) return; const d = drag; drag = null; if (!d.on) return;
  const act = e.type==='touchend' && Math.abs(d.dx)>64 && swipe((d.dx<0) === (LANG!=='ar') ? 1 : -1);
  if (act) act(); else { d.el.style.transition = 'transform .3s var(--glide),opacity .3s'; d.el.style.transform = ''; d.el.style.opacity = ''; }
};
$('#main').addEventListener('touchend', dragEnd);
$('#main').addEventListener('touchcancel', dragEnd);

window.addEventListener('resize', ()=>{ fitTree(); fitDock(); });
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyMode);
try { document.fonts && document.fonts.ready.then(()=>{ fitTree(); fitDock(); }); } catch(e){}
applyMode();
render(true);
