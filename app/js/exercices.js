/* js/exercices.js — Nahw Saghîr
   Les exercices d'une leçon, par séries courtes qu'on peut quitter et reprendre, et la révision des questions
   ratées, toutes leçons confondues. Chargé après core.js, avant les leçons.

   Une question est reconnue par une clé tirée de son contenu : en ajouter ou en déplacer dans une leçon
   ne mélange pas les réponses déjà données.
     saved.ans[leçon][clé]  1 = réussie la dernière fois, 0 = ratée
     saved.best[leçon]      le plus grand nombre de questions réussies
     saved.quiz[leçon]      la série en cours, reprise telle quelle au retour
     saved.rev[clé]         {n, due} : question à revoir, son palier et sa date (AAAA-MM-JJ) */
const SERIE = 10;                 // questions par série
const PALIERS = [1, 3, 7, 21];    // jours avant de revoir une question ; réussie au dernier palier, elle est acquise

const QMAP = {};                  // clé → {Ls, q}
function hash(s){ let h = 5381; for (let i=0;i<s.length;i++) h = ((h*33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); }
function indexQuestions(Ls){
  Ls.keys = Ls.Q.map(q=>{ const k = Ls.id + ':' + hash([q.k, q.set||'', q.ref, q.pre||'', q.hl||'', (q.words||[]).join(' '), q.q ? q.q.fr : ''].join('|')); QMAP[k] = {Ls, q}; return k; });
}

/* ---------- Dates locales ---------- */
const isoDay = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const today = () => isoDay(new Date());
const inDays = n => { const d = new Date(); d.setHours(12,0,0,0); d.setDate(d.getDate()+n); return isoDay(d); };
const daysUntil = iso => Math.round((new Date(iso+'T12:00') - new Date(today()+'T12:00')) / 864e5);

/* ---------- Séries ---------- */
const shuffle = a => { const b=a.slice(); for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];} return b; };
const isRight = (q, v) => Array.isArray(q.a) ? q.a.map(String).includes(String(v)) : String(q.a)===String(v);
const newSerie = (keys, review=false) => ({keys, review, i:0, score:0, answered:false, picked:null, finished:false});
const answers = Ls => saved.ans[Ls.id] || (saved.ans[Ls.id] = {});
const unseen = Ls => Ls.keys.filter(k=>answers(Ls)[k]===undefined);
const succeeded = Ls => Ls.keys.filter(k=>answers(Ls)[k]===1).length;
/* Une nouvelle série : d'abord les questions jamais vues, puis les ratées, puis les autres. */
function startSerie(Ls){
  const a = answers(Ls), rank = k => a[k]===undefined ? 0 : a[k]===0 ? 1 : 2;
  const keys = shuffle(Ls.keys).sort((x,y)=>rank(x)-rank(y)).slice(0, SERIE);
  return saved.quiz[Ls.id] = newSerie(shuffle(keys));
}
function serieOf(Ls){
  const s = saved.quiz[Ls.id];
  return s && Array.isArray(s.keys) && s.keys.length && s.keys.every(k=>QMAP[k]) ? s : startSerie(Ls);
}

/* ---------- Révision des questions ratées ---------- */
const revKeys = () => Object.keys(saved.rev).filter(k=>QMAP[k]).sort((a,b)=>saved.rev[a].due.localeCompare(saved.rev[b].due));
const dueKeys = () => revKeys().filter(k=>saved.rev[k].due <= today());
const startReview = () => { const due = dueKeys(); return Object.assign(newSerie(shuffle((due.length ? due : revKeys()).slice(0, SERIE)), true), {early: !due.length}); };

function answerQuestion(s, v){
  const k = s.keys[s.i], {Ls, q} = QMAP[k], good = isRight(q, v), r = saved.rev[k];
  s.picked = v; s.answered = true; if (good) s.score++;
  answers(Ls)[k] = good ? 1 : 0;
  saved.best[Ls.id] = Math.max(saved.best[Ls.id] || 0, succeeded(Ls));
  if (!good) saved.rev[k] = {n:0, due:inDays(PALIERS[0])};
  else if (r && r.due <= today()){            // revue en avance : simple entraînement, la date ne bouge pas
    if (r.n+1 >= PALIERS.length) delete saved.rev[k];
    else saved.rev[k] = {n:r.n+1, due:inDays(PALIERS[r.n+1])};
  }
}

/* ---------- Affichage ---------- */
function optCls(s, q, o){
  if (!s.answered) return '';
  if (isRight(q,o) && (!Array.isArray(q.a) || String(o)===String(s.picked) || !isRight(q,s.picked))) return 'right';
  return String(o)===String(s.picked) ? 'wrong' : '';
}
function renderQuiz(s){
  if (s.finished) return renderScore(s);
  const {q} = QMAP[s.keys[s.i]], n = s.keys.length, off = s.answered ? 'disabled' : '';
  let body = '';
  if (q.k==='choice'){
    const set = q.set || 'fam';
    body = `<p class="q-t">${L(SET_PROMPT[set])}</p>
      <div class="q-verse" lang="ar">${q.pre}<mark>${q.hl}</mark>${q.post||''}</div>
      <div class="opts ${set==='nm'?'two':''}">${SETS[set].map(o=>{ const f=CATS[o];
        return `<button type="button" class="opt ${f.col} ${optCls(s,q,o)}" data-ans="${o}" ${off}>${T(`<span class="fr">${f.sfr||f.fr}</span>`,'')}<span class="ar" lang="ar">${f.sar||f.ar}</span></button>`; }).join('')}</div>`;
  } else if (q.k==='sign'){
    body = `<p class="q-t">${L(q.q)}</p>
      <div class="opts">${q.opts.map((o,i)=>`<button type="button" class="opt ${optCls(s,q,i)}" data-ans="${i}" ${off}><span class="fr">${T(o[1],o[2])}</span><span class="ar" lang="ar">${o[0]}</span></button>`).join('')}</div>`;
  } else {
    body = `<p class="q-t">${L(q.q)}</p>
      <div class="tap-words">${q.words.map((w,i)=>`<button type="button" class="${optCls(s,q,i)}" data-ans="${i}" lang="ar" ${off}>${w}</button>`).join('')}</div>`;
  }
  return `
    <div class="q-top"><span>${T(`Question ${s.i+1} sur ${n}`,`السُّؤَالُ ${AN(s.i+1)} مِنْ ${AN(n)}`)}</span><span>${T(s.score>1?`${s.score} bonnes réponses`:`${s.score} bonne réponse`,`النَّتِيجَةُ ${AN(s.score)}`)}</span></div>
    <div class="bar"><i style="width:${(s.i/n)*100}%"></i></div>
    <div class="q-card">${body}<p class="q-ref">${refTag(q.ref)}</p></div>`;
}
/* Correction d'une question, affichée dans la barre du bas, sous le pouce. */
function quizFeedback(s){
  if (s.finished || !s.answered) return '';
  const {q} = QMAP[s.keys[s.i]], good = isRight(q, s.picked);
  return `<div class="fb ${good?'ok':'ko'}" role="status"><b>${ico(good?'fait':'croix')}${good?T('Bien vu !','أَحْسَنْتَ!'):T('Pas tout à fait.','لَيْسَ تَمَامًا.')}</b><p>${L(q.why)}</p>
    <button class="strong" type="button" data-act="qnext">${s.i<s.keys.length-1?T('Question suivante','السُّؤَالُ التَّالِي'):T('Voir mon score','النَّتِيجَةُ')}</button></div>`;
}
function renderScore(s){
  const n = s.keys.length, ko = n - s.score, pct = s.score/n, C = 2*Math.PI*62;
  const msg = pct===1 ? T('Aucune erreur. Bravo !','بِلَا خَطَإٍ. أَحْسَنْتَ!')
    : pct>=.75 ? T('Très bien.','جَيِّدٌ جِدًّا.')
    : pct>=.5 ? T('Bon début.','بِدَايَةٌ طَيِّبَةٌ.')
    : s.review ? T('Ça va venir.','سَيَأْتِي بِالتَّكْرَارِ.') : T('Reprends l’explication du prof, puis recommence.','ارْجِعْ إِلَى الشَّرْحِ ثُمَّ أَعِدْ.');
  const back = ko ? T(ko>1?`Les ${ko} questions ratées reviendront demain dans Réviser.`:'La question ratée reviendra demain dans Réviser.','مَا أَخْطَأْتَ فِيهِ يَعُودُ غَدًا فِي الْمُرَاجَعَةِ.')
    : s.review && !s.early ? T('Ces questions reviendront de plus en plus tard.','تَعُودُ هَذِهِ الْأَسْئِلَةُ بَعْدَ مُدَّةٍ أَطْوَلَ.') : '';
  let more = '';
  if (!s.review){
    const Ls = QMAP[s.keys[0]].Ls, left = unseen(Ls).length;
    more = `<p class="muted small">${T(`Dans cette leçon : ${succeeded(Ls)} sur ${Ls.Q.length} réussies.`,`فِي هَذَا الدَّرْسِ: ${AN(succeeded(Ls))} مِنْ ${AN(Ls.Q.length)}.`)}</p>
      <button class="btn" type="button" data-act="qrestart">${ico('reviser')}${left ? T(`Série suivante, ${left} à découvrir`,`السِّلْسِلَةُ التَّالِيَةُ، بَقِيَ ${AN(left)}`) : T('Refaire une série','سِلْسِلَةٌ جَدِيدَةٌ')}</button>`;
  }
  return `
    <h1>${s.review ? T('Révision terminée','انْتَهَتِ الْمُرَاجَعَةُ') : T('Ton résultat','نَتِيجَتُكَ')}</h1>
    <div class="card score">
      <svg class="ring" viewBox="0 0 150 150" role="img" aria-label="${T(`${s.score} sur ${n}`,`${AN(s.score)} مِنْ ${AN(n)}`)}">
        <circle class="bg" cx="75" cy="75" r="62"/>
        <circle class="fg" id="ringFg" cx="75" cy="75" r="62" stroke-dasharray="${C}" stroke-dashoffset="${C}" data-target="${C*(1-pct)}"/>
        <text x="75" y="68">${AN(s.score)}</text><text class="on" x="75" y="98">${T(`sur ${n}`,`مِنْ ${AN(n)}`)}</text>
      </svg>
      <p class="score-msg">${msg}</p>
      ${back ? `<p>${back}</p>` : ''}
      ${more}
    </div>`;
}
/* Carte en tête de l'onglet Réviser. */
function reviewCard(){
  const due = dueKeys().length, all = revKeys();
  if (!all.length) return `<section class="due is-empty"><h2>${T('Tes erreurs reviendront ici','أَخْطَاؤُكَ تَعُودُ هُنَا')}</h2><p>${T('Quand tu rates une question, elle t’est reposée le lendemain, puis après 3, 7 et 21 jours, jusqu’à ce qu’elle soit acquise.','السُّؤَالُ الَّذِي تُخْطِئُ فِيهِ يَعُودُ غَدًا، ثُمَّ بَعْدَ أَيَّامٍ، حَتَّى تُتْقِنَهُ.')}</p></section>`;
  if (due) return `<section class="due"><p class="due-n"><b>${AN(due)}</b>${T(due>1?'questions à revoir aujourd’hui':'question à revoir aujourd’hui','لِلْمُرَاجَعَةِ الْيَوْمَ')}</p>
    <button class="strong" type="button" data-act="review">${ico('jouer')}${T('Réviser maintenant','رَاجِعِ الْآنَ')}</button></section>`;
  const d = daysUntil(saved.rev[all[0]].due);
  const when = d<=1 ? T('demain','غَدًا') : T(`dans ${d} jours`, d===2 ? 'بَعْدَ يَوْمَيْنِ' : d<=10 ? `بَعْدَ ${AN(d)} أَيَّامٍ` : `بَعْدَ ${AN(d)} يَوْمًا`);
  return `<section class="due is-empty"><h2>${T('Rien à revoir aujourd’hui','لَا شَيْءَ لِلْمُرَاجَعَةِ الْيَوْمَ')}</h2><p>${T(`Prochaine révision ${when}. En tout, ${all.length} ${all.length>1?'questions':'question'} à consolider.`,`الْمُرَاجَعَةُ الْقَادِمَةُ ${when}.`)}</p>
    <button class="btn" type="button" data-act="review">${ico('reviser')}${T('M’entraîner quand même','تَدَرَّبِ الْآنَ')}</button></section>`;
}
