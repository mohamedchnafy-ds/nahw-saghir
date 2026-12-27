/* js/revision.js — Nahw Saghîr
   Accueil, sauvegarde de la série en cours et révision espacée des erreurs, toutes leçons
   confondues. Chargé après les leçons et avant app.js, qui appelle ces fonctions. */

/* ---------- Identité d'une question ----------
   Une empreinte de son contenu, et non son numéro : on peut ajouter ou déplacer des questions
   dans une leçon sans mélanger les erreurs déjà enregistrées. */
const qHash = s => { let h = 5381; for (let i=0;i<s.length;i++) h = (Math.imul(h, 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
function qKey(Ls, q){
  const s = [q.k, q.set, q.ref, q.pre, q.hl, q.q && q.q.fr, JSON.stringify(q.a)].join('|');
  return Ls.id + ':' + qHash(s);
}

/* ---------- Série en cours : elle survit à la fermeture de l'app ---------- */
saved.quiz = saved.quiz || {};
const quizSig = Ls => Ls.Q.map(q => qKey(Ls, q)).join();
function saveQuiz(Ls){ saved.quiz[Ls.id] = {sig: qHash(quizSig(Ls)), qz: Ls.ui.quiz}; persist(); }
function restoreQuiz(Ls){
  const s = saved.quiz[Ls.id];
  if (s && s.qz && s.sig === qHash(quizSig(Ls))) Ls.ui.quiz = s.qz;
}

/* ---------- Boîte à erreurs (système de Leitner) ----------
   saved.rev = { clé : {b: boîte, d: jour où la question revient} }.
   Une erreur entre en boîte 0, à revoir tout de suite. Chaque réussite l'espace (GAPS jours) ;
   après la dernière boîte elle est acquise et sort. Une nouvelle erreur la ramène en boîte 0. */
const GAPS = [1, 3, 7, 16];
const REVIEW_MAX = 15;
saved.rev = saved.rev || {};
const today = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
function addMistake(Ls, q){ saved.rev[qKey(Ls, q)] = {b:0, d:today()}; }
function reviewItems(){
  const all = {};
  LESSONS.forEach(Ls => Ls.Q.forEach(q => { all[qKey(Ls, q)] = {Ls, q}; }));
  return Object.keys(saved.rev).filter(k => all[k]).map(k => ({k, ...all[k], ...saved.rev[k]}));
}
const dueItems = () => reviewItems().filter(x => x.d <= today());

let review = null;   // {items, qz} : qz a la même forme que la série d'une leçon
function startReview(){
  const items = shuffle(dueItems()).slice(0, REVIEW_MAX);
  review = {items, total: items.length, missed: {},
    qz: {order: items.map((_, i) => i), opts: {}, i: 0, score: 0, answered: false, picked: null}};
}
function answerReview(v){
  const {items, qz} = review;
  if (qz.answered || qz.i >= items.length) return false;
  const it = items[qz.i];
  qz.picked = v; qz.answered = true;
  if (isRight(it.q, v)){
    // Réussie après une erreur dans la même séance : elle repart de la première boîte.
    const box = review.missed[it.k] ? 0 : it.b;
    if (!review.missed[it.k]) qz.score++;
    if (box >= GAPS.length) delete saved.rev[it.k];
    else saved.rev[it.k] = {b: box + 1, d: today() + GAPS[box]};
  } else {
    review.missed[it.k] = true;
    saved.rev[it.k] = {b: 0, d: today()};
    items.push(it); qz.order.push(items.length - 1);   // elle revient en fin de séance
  }
  persist(); return true;
}
function nextReview(){ const qz = review.qz; qz.i++; qz.answered = false; qz.picked = null; }

function renderReview(){
  if (!review) startReview();
  const {items, qz, total} = review;
  const head = `<p class="kicker">${T('Révision', 'الْمُرَاجَعَةُ')}</p>`;
  if (qz.i >= items.length){
    const left = dueItems().length;
    return `${head}<h1>${T('Révision terminée', 'اِنْتَهَتِ الْمُرَاجَعَةُ')}</h1>
      <div class="home-card">
        <p>${total ? T(`${qz.score} sur ${total} du premier coup. Les questions réussies reviendront dans quelques jours, de plus en plus espacées.`,
                       `${AN(qz.score)} مِنْ ${AN(total)} مِنْ أَوَّلِ مُحَاوَلَةٍ. سَتَعُودُ الْأَسْئِلَةُ بَعْدَ أَيَّامٍ.`)
                   : T('Rien à réviser aujourd’hui.', 'لَا شَيْءَ لِلْمُرَاجَعَةِ الْيَوْمَ.')}</p>
        ${left ? `<button class="btn" type="button" data-act="review">${T(`Continuer (${left})`, `تَابِعْ (${AN(left)})`)}</button>` : ''}
        <button class="btn ${left ? 'sec' : ''}" type="button" data-act="gohome">${T('Retour à l’accueil', 'الصَّفْحَةُ الرَّئِيسَةُ')}</button>
      </div>`;
  }
  const it = items[qz.i], n = items.length;
  return `${head}<h1>${T('Tes erreurs, une par une', 'أَخْطَاؤُكَ وَاحِدًا وَاحِدًا')}</h1>
    <div class="bar"><i style="width:${(qz.i / n) * 100}%"></i></div>
    <div class="q-card">
      <div class="q-n"><span>${T(`Question ${qz.i + 1} / ${n} · leçon ${it.Ls.idx + 1}`, `السُّؤَالُ ${AN(qz.i + 1)} / ${AN(n)} · الدَّرْسُ ${AN(it.Ls.idx + 1)}`)}</span>${refTag(it.q.ref)}</div>
      ${questionHtml(it.q, qz, T('Continuer', 'تَابِعْ'))}
    </div>`;
}

/* ---------- Accueil ---------- */
function renderHome(cur){
  const steps = saved.steps[cur.id] || {}, step = (saved.pos[cur.id] || {}).step || 0;
  const isNew = !Object.keys(saved.steps).length && !Object.keys(saved.done).length;
  const due = dueItems().length, waiting = reviewItems().length;
  const nDone = LESSONS.filter(l => saved.done[l.id]).length;
  const STEPS = [
    ['La carte : toute la leçon en un arbre à déplier.', 'الْخَرِيطَةُ: الدَّرْسُ كُلُّهُ فِي شَجَرَةٍ.'],
    ['Le prof : une idée par écran, avec des exemples.', 'الشَّرْحُ: فِكْرَةٌ فِي كُلِّ شَاشَةٍ.'],
    ['Le labo : tu manipules les mots toi-même.', 'الْمُخْتَبَرُ: تُجَرِّبُ بِنَفْسِكَ.'],
    ['Le Coran : des versets analysés mot par mot.', 'الْآيَاتُ: تَحْلِيلٌ كَلِمَةً كَلِمَةً.'],
    ['Les exercices, corrigés et expliqués.', 'التَّمَارِينُ مَعَ التَّصْحِيحِ وَالتَّعْلِيلِ.'],
    ['La fiche, à relire avant de continuer.', 'الْخُلَاصَةُ لِلْمُرَاجَعَةِ.']
  ];
  return `
    <h1>${isNew ? T('Apprends la grammaire arabe avec le Coran', 'تَعَلَّمِ النَّحْوَ بِأَمْثِلَةِ الْقُرْآنِ') : T('Bon retour', 'أَهْلًا بِعَوْدَتِكَ')}</h1>
    ${isNew ? `<p>${T('Pour débuter, il suffit de savoir lire l’arabe avec ses voyelles. Aucune connaissance en grammaire n’est demandée.', 'يَكْفِيكَ أَنْ تَقْرَأَ الْعَرَبِيَّةَ مَضْبُوطَةً بِالشَّكْلِ، وَلَا تَحْتَاجُ إِلَى مَعْرِفَةٍ سَابِقَةٍ بِالنَّحْوِ.')}</p>` : ''}
    <div class="home-card">
      <p class="kicker">${T(`Leçon ${cur.idx + 1}`, `الدَّرْسُ ${AN(cur.idx + 1)}`)}</p>
      <span class="ar t" lang="ar" dir="rtl">${cur.titleAr}</span>
      ${T(`<span class="muted">${cur.title.fr}</span>`, '')}
      <div class="home-bar" aria-hidden="true">${STEPS.map((_, i) => `<i class="${steps[i] || i < step ? 'on' : ''}"></i>`).join('')}</div>
      <button class="btn" type="button" data-act="resume">${isNew ? T('Commencer', 'ابْدَأْ') : T('Continuer la leçon', 'تَابِعِ الدَّرْسَ')}</button>
    </div>
    ${isNew ? '' : `<div class="home-card">
      <p class="kicker">${T('Réviser', 'الْمُرَاجَعَةُ')}</p>
      <p>${due ? T(`${due} question${due > 1 ? 's' : ''} à revoir aujourd’hui.`, `أَسْئِلَةُ الْيَوْمِ: ${AN(due)}`)
        : waiting ? T('Rien à revoir aujourd’hui. Tes erreurs reviendront au bon moment.', 'لَا شَيْءَ الْيَوْمَ. سَتَعُودُ أَخْطَاؤُكَ فِي وَقْتِهَا.')
        : T('Les questions que tu rates dans les exercices reviendront ici jusqu’à ce qu’elles soient acquises.', 'الْأَسْئِلَةُ الَّتِي تُخْطِئُ فِيهَا تَعُودُ هُنَا حَتَّى تُتْقِنَهَا.')}</p>
      ${due ? `<button class="btn" type="button" data-act="review">${T('Réviser maintenant', 'رَاجِعِ الْآنَ')}</button>` : ''}
    </div>`}
    ${isNew ? `<div class="home-card"><h2 style="margin-top:0">${T('Une leçon en six étapes', 'الدَّرْسُ فِي سِتِّ خُطُوَاتٍ')}</h2>
      <ol class="home-steps">${STEPS.map((s, i) => `<li><i>${AN(i + 1)}</i><span>${T(s[0], s[1])}</span></li>`).join('')}</ol></div>` : ''}
    <p class="sources">${T(`${nDone} leçon${nDone > 1 ? 's' : ''} terminée${nDone > 1 ? 's' : ''}. ${LESSONS.length < COURSE_FLAT.length ? `${LESSONS.length} leçons disponibles sur ${COURSE_FLAT.length} prévues.` : `Le parcours complet compte ${COURSE_FLAT.length} leçons.`}`, `الدُّرُوسُ الْمُكْتَمِلَةُ: ${AN(nDone)}. ${LESSONS.length < COURSE_FLAT.length ? `الْمُتَاحُ: ${AN(LESSONS.length)} مِنْ ${AN(COURSE_FLAT.length)}.` : `عَدَدُ الدُّرُوسِ: ${AN(COURSE_FLAT.length)}.`}`)}
      ${T('L’app suit le plan du livre النحو الصغير de Sulaymân al-‘Uyûnî, avec ses propres explications. Sans compte : ta progression reste sur cet appareil.', 'يَتْبَعُ التَّطْبِيقُ تَرْتِيبَ كِتَابِ «النَّحْوُ الصَّغِيرُ» لِسُلَيْمَانَ الْعُيُونِيِّ بِشَرْحٍ خَاصٍّ. بِلَا حِسَابٍ، وَتَقَدُّمُكَ مَحْفُوظٌ عَلَى هَذَا الْجِهَازِ.')}</p>`;
}
