/* lessons/10-kana-wa-akhawatuha.js
   Leçon 10 — كَانَ وَأَخَوَاتُهَا (livre p. 21 · PDF p. 35, milieu de page)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre donne : les treize verbes, leur effet (nom au رَفْعٌ, خَبَرٌ au نَصْبٌ), et l'analyse du verbe lui-même
   selon son temps. Le sens des verbes, la place du nom, les formes du خَبَرٌ et l'écran 7 sont des compléments. */
(function(){
const L10 = { id:'l10', idx:9, title:{fr:'Kâna et ses sœurs', ar:'كَانَ وَأَخَوَاتُهَا'}, titleAr:'كَانَ وَأَخَوَاتُهَا',
  labName:{fr:'Avec kâna', ar:'دُخُولُ كَانَ'},
  corpus:false, // analyse pas encore comparée au Quranic Arabic Corpus
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{w:0, n:0, bad:null, st:{}} } };
const {Q, U, X, phrase, line, CARDS} = IRAB;

/* Raccourcis. NM nom déclinable du verbe, NX nom figé (pronom), KH son خَبَرٌ ; v : le verbe, si ce n'est pas كَانَ.
   VP, VM, VA : le verbe de la famille au passé, au مُضَارِعٌ, à l'impératif. O : tout autre mot ; H : particule. */
const as = (c, o) => Object.assign({}, o, {c});
const of = (o, v) => v ? Object.assign({}, o, {p:[o.p[0].replace('كَانَ', v), ...o.p.slice(1)], fr:o.fr.replace('كَانَ', v)}) : o;
const NM = (g, v) => of(as('iskn', U('ismk','raf',g)), v);
const NX = (b, v) => of(as('iskn', X('ismk','raf',b)), v);
const NH = (p, v) => of({c:'iskn', p:['اسْمُ كَانَ','ضَمِيرٌ مُسْتَتِرٌ',`تَقْدِيرُهُ «${p}»`], fr:`Nom de كَانَ : un pronom caché, ${p}.`}, v);
const KH = (g, v) => of(as('khkn', U('khbk','nasb',g)), v);
const VP = b => as('kan', Q('madik', b)), VA = b => as('kan', Q('amrk', b)), VM = (s, g) => as('kan', U('mudk', s, g));
const O = o => as('reste', o), H = b => O(Q('harf', b)), HK = b => as('khkn', Q('harf', b)), K = o => as('khkn', o);

/* ---------- 1. Carte ---------- */
L10.schema = {
  h1:{fr:'La carte : un verbe entre dans la phrase', ar:'الْخَرِيطَةُ: كَانَ وَأَخَوَاتُهَا'},
  prof:{fr:'Tu connais la phrase nominale et ses deux piliers au رَفْعٌ. Place كَانَ devant : le premier pilier garde son رَفْعٌ, le second passe au نَصْبٌ. Douze autres verbes agissent comme lui : on les appelle ses « sœurs ».',
        ar:'تَدْخُلُ <b>كَانَ</b> وَأَخَوَاتُهَا عَلَى الْمُبْتَدَإِ وَالْخَبَرِ، فَيَبْقَى الْأَوَّلُ مَرْفُوعًا، وَيَصِيرُ الثَّانِي مَنْصُوبًا.'}
};
L10.tree = N('كَانَ وَأَخَوَاتُهَا','treize verbes','',I('Ils entrent sur une phrase nominale et changent la fin de son second pilier.','أَفْعَالٌ تَدْخُلُ عَلَى الْجُمْلَةِ الِاسْمِيَّةِ فَتُغَيِّرُ إِعْرَابَهَا.'),null,[
  N('عَمَلُهَا','leur effet','raf',I('Chacun des deux piliers change de nom. Un seul change d’état : le second.','يَتَغَيَّرُ اسْمُ الرُّكْنَيْنِ، وَيَتَغَيَّرُ إِعْرَابُ الثَّانِي.'),null,[
    N('اسْمُهَا: مَرْفُوعٌ','l’ancien مُبْتَدَأٌ','raf',I('Il reste au رَفْعٌ. On l’appelle maintenant « le nom de كَانَ ».','كَانَ مُبْتَدَأً، وَيَبْقَى مَرْفُوعًا.'),null,[
      N('اسْمٌ ظَاهِرٌ','un nom visible',null,null,[['وَكَانَ اللَّهُ غَفُورًا','4:96']]),
      N('ضَمِيرٌ مُتَّصِلٌ','un pronom collé',null,null,[['لَيْسُوا سَوَاءً','3:113']]),
      N('ضَمِيرٌ مُسْتَتِرٌ','un pronom caché',null,null,[['إِنَّهُ كَانَ تَوَّابًا','110:3']])
    ]),
    N('خَبَرُهَا: مَنْصُوبٌ','l’ancien خَبَرٌ','nasb',I('Il passe au نَصْبٌ, ou en position de نَصْبٌ. Il garde les formes de la leçon 9.','كَانَ خَبَرَ الْمُبْتَدَإِ، فَصَارَ مَنْصُوبًا.'),null,[
      N('مُفْرَدٌ','un seul nom',null,null,[['مَا دُمْتُ حَيًّا','19:31']]),
      N('شِبْهُ جُمْلَةٍ','une quasi-phrase',null,null,[['وَتَكُونُ الْجِبَالُ كَالْعِهْنِ','101:5']]),
      N('جُمْلَةٌ','une phrase entière',null,null,[['وَكُنَّا نَخُوضُ','74:45']])
    ])
  ]),
  N('الْأَفْعَالُ الثَّلَاثَةَ عَشَرَ','les treize verbes','fiil',I('Le livre en donne la liste. Nous les rangeons ici par sens, pour les retenir.','رَتَّبْنَاهَا هُنَا بِحَسَبِ مَعْنَاهَا.'),null,[
    N('كَانَ','était',null,I('La mère de la famille, de loin la plus fréquente.','هِيَ أُمُّ الْبَابِ.'),[['كَانَ النَّاسُ أُمَّةً وَاحِدَةً','2:213']]),
    N('الْأَوْقَاتُ','selon l’heure',null,I('Matin, matinée, journée, soir, nuit. Souvent ils disent seulement « devenir » ou « rester ».','الصَّبَاحُ وَالضُّحَى وَالنَّهَارُ وَالْمَسَاءُ وَاللَّيْلُ.'),null,[
      N('أَصْبَحَ','au matin ; devenir',null,null,[['وَأَصْبَحَ فُؤَادُ أُمِّ مُوسَىٰ فَارِغًا','28:10']]),
      N('أَضْحَى','en matinée ; devenir',null,I('Pas d’exemple dans le Coran avec ce rôle.','لَمْ يَرِدْ فِي الْقُرْآنِ بِهَذَا الْعَمَلِ.')),
      N('ظَلَّ','le jour durant ; rester',null,null,[['ظَلَّ وَجْهُهُ مُسْوَدًّا','16:58']]),
      N('أَمْسَى','au soir ; devenir',null,I('Pas d’exemple dans le Coran avec ce rôle.','لَمْ يَرِدْ فِي الْقُرْآنِ بِهَذَا الْعَمَلِ.')),
      N('بَاتَ','passer la nuit',null,null,[['يَبِيتُونَ لِرَبِّهِمْ سُجَّدًا','25:64']])
    ]),
    N('صَارَ','devenir',null,I('Pas d’exemple dans le Coran avec ce rôle.','لَمْ يَرِدْ فِي الْقُرْآنِ بِهَذَا الْعَمَلِ.')),
    N('لَيْسَ','n’est pas',null,I('Il nie. Il n’existe qu’au passé, mais parle du présent.','فِعْلٌ مَاضٍ جَامِدٌ يُفِيدُ النَّفْيَ.'),[['لَسْتَ مُؤْمِنًا','4:94']]),
    N('الِاسْتِمْرَارُ','ne pas cesser',null,I('Quatre verbes de même sens. Une négation les précède.','أَرْبَعَةٌ يَسْبِقُهَا نَفْيٌ.'),null,[
      N('مَا زَالَ','ne pas cesser',null,null,[['وَلَا يَزَالُونَ مُخْتَلِفِينَ','11:118']]),
      N('مَا بَرِحَ','ne pas cesser',null,null,[['لَنْ نَبْرَحَ عَلَيْهِ عَاكِفِينَ','20:91']]),
      N('مَا فَتِئَ','ne pas cesser',null,I('Dans ce verset la négation n’est pas écrite, mais comprise.','وَالنَّفْيُ فِي الْآيَةِ مُقَدَّرٌ: لَا تَفْتَأُ.'),[['تَفْتَأُ تَذْكُرُ يُوسُفَ','12:85']]),
      N('مَا انْفَكَّ','ne pas cesser',null,I('Pas d’exemple dans le Coran sous cette forme de verbe.','لَمْ يَرِدْ فِعْلُهُ فِي الْقُرْآنِ.'))
    ]),
    N('مَا دَامَ','tant que',null,I('Ici مَا n’est pas une négation : il veut dire « tant que ».','«مَا» هُنَا مَصْدَرِيَّةٌ ظَرْفِيَّةٌ.'),[['مَا دُمْتُمْ حُرُمًا','5:96']])
  ]),
  N('إِعْرَابُهَا هِيَ','l’analyse du verbe','mab',I('Ce sont des verbes : on les analyse selon leur temps, comme les autres.','تُعْرَبُ إِعْرَابَ الْفِعْلِ.'),null,[
    N('مَاضٍ','passé',null,null,[['وَكَانَ اللَّهُ عَلِيمًا','4:17']]),
    N('مُضَارِعٌ','inaccompli',null,null,[['يَكُونُ النَّاسُ كَالْفَرَاشِ','101:4']]),
    N('أَمْرٌ','impératif',null,null,[['كُونُوا قَوَّامِينَ','4:135']])
  ])
]);

/* ---------- 2. Le prof ---------- */
/* Phrase animée : [[mots, 'S:V', couleur, étiquette], …] ; la référence vient du premier groupe */
const SENT = (ws, tr) => `<div class="sentence" lang="ar" dir="rtl">${ws.map((w,i)=>`<span class="w ${w[2]}" style="--i:${i}"><span class="w-ar">${w[0]}</span><span class="w-tag">${w[3]}</span></span>`).join('')}</div>
  <p class="trans">${T(`« ${tr} » `,'')}${refTag(ws[0][1])}</p>`;
/* Fiche d'exemple : [couleur, [texte, 'S:V'], étiquette arabe, {fr, ar}] */
const ROWS = rows => `<div class="glue">${rows.map((r,i)=>`<div class="card ${r[0]}" style="padding:10px 14px;border-inline-start:4px solid var(--c)">
    <div class="glue-row" style="border:0;padding:0;justify-content:space-between;background:none"><span class="glue-whole" style="--i:${i}">${r[1][0]}</span><span class="chip">${ar(r[2])}</span></div>
    <p class="small" style="margin:4px 0 0">${L(r[3])} ${refTag(r[1][1])}</p></div>`).join('')}</div>`;
/* Avant et après le verbe : [[texte, 'S:V'], [texte, 'S:V'], sens avant, sens après] */
const PAIRS = rows => `<div class="voix">${rows.map((r,i)=>`<div class="vx" style="--i:${i}">
    <div class="mar"><span lang="ar">${r[0][0]}</span>${T(`<small>${r[2]}</small>`,'')}${refTag(r[0][1])}</div>
    <i aria-hidden="true">←</i>
    <div class="nasb"><span lang="ar">${r[1][0]}</span>${T(`<small>${r[3]}</small>`,'')}${refTag(r[1][1])}</div></div>`).join('')}</div>`;
/* Les treize verbes : [verbe, sens] */
const VERBS = [['كَانَ','était'],['أَصْبَحَ','au matin ; devenir'],['أَضْحَى','en matinée ; devenir'],['ظَلَّ','le jour durant ; rester'],['أَمْسَى','au soir ; devenir'],['بَاتَ','passer la nuit'],['صَارَ','devenir'],['لَيْسَ','n’est pas'],
  ['مَا زَالَ','ne pas cesser'],['مَا انْفَكَّ','ne pas cesser'],['مَا فَتِئَ','ne pas cesser'],['مَا بَرِحَ','ne pas cesser'],['مَا دَامَ','tant que']];
const CHIPS = (a, b) => `<div class="tex" style="margin:8px 0 12px">${VERBS.slice(a,b).map(v=>`<span class="chip fiil">${ar(v[0])}${T(` <small>${v[1]}</small>`,'')}</span>`).join(' ')}</div>`;
const VB = 'فِعْلٌ نَاسِخٌ', IS = 'اسْمُهَا', KB = 'خَبَرُهَا';
L10.prof = [
  () => `${K2()}
    <h1>${T(`${ar('كَانَ')} entre, une fin change`,'دَخَلَتْ كَانَ فَتَغَيَّرَ الْآخِرُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Voici deux versets qui portent les mêmes mots. Dans le second, un verbe est venu se placer devant. Compare les fins.','فِي الْآيَتَيْنِ الْكَلِمَاتُ نَفْسُهَا، إِلَّا أَنَّ الثَّانِيَةَ دَخَلَتْ عَلَيْهَا «كَانَ». قَارِنْ بَيْنَ الْأَوَاخِرِ.')}</p>
    </div>
    <p class="step-label">${T('1. La phrase d’origine (leçon 9)','١. الْجُمْلَةُ الْأَصْلِيَّةُ')}</p>
    ${SENT([['وَاللَّهُ','2:218','raf','مُبْتَدَأٌ'],['غَفُورٌ','2:218','mar','خَبَرٌ']],'Et Allah est Pardonneur…')}
    <p class="step-label">${T(`2. Avec ${ar('كَانَ')}`,'٢. بَعْدَ دُخُولِ كَانَ')}</p>
    ${SENT([['وَكَانَ','4:96','fiil',VB],['اللَّهُ','4:96','raf',IS],['غَفُورًا','4:96','nasb',KB]],'Et Allah est Pardonneur…')}
    <div class="note">${T(`Le premier pilier n’a pas bougé : ḍamma avant, ḍamma après. Le second est passé de ${ar('غَفُورٌ')} à ${ar('غَفُورًا')} : du ${ar('رَفْعٌ')} au ${ar('نَصْبٌ')}. C’est toute la leçon.`,'بَقِيَ الْأَوَّلُ مَرْفُوعًا، وَصَارَ الثَّانِي مَنْصُوبًا: «غَفُورٌ» ← «غَفُورًا». وَهَذَا هُوَ الدَّرْسُ كُلُّهُ.')}</div>
    <p class="small muted">${T(`On traduit souvent ${ar('كَانَ')} par « était ». Mais quand on parle d’Allah, il ne veut pas dire que c’est fini : Il l’a toujours été et l’est toujours.`,'وَ«كَانَ» فِي صِفَاتِ اللَّهِ تُفِيدُ الدَّوَامَ، لَا الِانْقِطَاعَ.')}</p>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Deux piliers, deux nouveaux noms','اسْمُهَا وَخَبَرُهَا')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Un ${ar('مُبْتَدَأٌ')} n’a aucun mot qui agisse sur lui. Ici ${ar('كَانَ')} agit : il faut donc de nouveaux noms.`,'لَمْ يَعُدِ الِاسْمُ مُبْتَدَأً، لِأَنَّ «كَانَ» عَمِلَتْ فِيهِ، فَسُمِّيَ الرُّكْنَانِ بِاسْمَيْنِ جَدِيدَيْنِ.')}</p>
    </div>
    <div class="card">
      <p style="margin:0 0 8px">${T(`Le ${ar('مُبْتَدَأٌ')} devient <b>${ar('اسْمُ كَانَ')}</b>, « le nom de كَانَ ». Il est au ${ar('رَفْعٌ')}.`,'<b>الْمُبْتَدَأُ</b> يَصِيرُ <b>اسْمَ كَانَ</b>، وَهُوَ مَرْفُوعٌ.')}</p>
      <p style="margin:0">${T(`Le ${ar('خَبَرٌ')} devient <b>${ar('خَبَرُ كَانَ')}</b>. Il est au ${ar('نَصْبٌ')}.`,'<b>الْخَبَرُ</b> يَصِيرُ <b>خَبَرَ كَانَ</b>، وَهُوَ مَنْصُوبٌ.')}</p>
    </div>
    ${CARDS([['وَكَانَ','4:96',VP('fat')],['اللَّهُ','4:96',NM('damma')],['غَفُورًا','4:96',KH('fatha')]])}
    <div class="note">${T(`Pourquoi « incomplet », ${ar('نَاقِصٌ')} ? Dis « Allah était… » : on attend la suite. Ce verbe ne se contente pas d’un nom, il lui faut un ${ar('خَبَرٌ')} pour que le sens soit complet.`,'سُمِّيَ الْفِعْلُ <b>نَاقِصًا</b> لِأَنَّهُ لَا يَكْتَفِي بِمَرْفُوعِهِ، بَلْ يَحْتَاجُ إِلَى الْخَبَرِ لِيَتِمَّ الْمَعْنَى.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Les treize verbes de la famille','الْأَفْعَالُ الثَّلَاثَةَ عَشَرَ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`${ar('كَانَ')} a douze sœurs. Elles changent le sens, jamais la règle : nom au ${ar('رَفْعٌ')}, ${ar('خَبَرٌ')} au ${ar('نَصْبٌ')}.`,'لِـ«كَانَ» اثْنَتَا عَشْرَةَ أُخْتًا، يَخْتَلِفُ مَعْنَاهَا، وَعَمَلُهَا وَاحِدٌ.')}</p>
    </div>
    <p class="step-label">${T('Huit verbes agissent seuls','ثَمَانِيَةٌ تَعْمَلُ بِلَا شَرْطٍ')}</p>
    ${CHIPS(0,8)}
    <p class="step-label">${T(`Cinq verbes sont précédés de ${ar('مَا')}`,'خَمْسَةٌ تَسْبِقُهَا «مَا»')}</p>
    ${CHIPS(8,13)}
    ${ROWS([['fiil',['ظَلَّ وَجْهُهُ مُسْوَدًّا','16:58'],'ظَلَّ',{fr:'« Son visage reste assombri. »',ar:'«وَجْهُ» اسْمُهَا، وَ«مُسْوَدًّا» خَبَرُهَا.'}],
            ['fiil',['وَلَا يَزَالُونَ مُخْتَلِفِينَ','11:118'],'مَا زَالَ',{fr:'« Et ils ne cessent d’être en désaccord. » La négation peut être لَا ou لَنْ.',ar:'وَالنَّفْيُ يَكُونُ بِـ«مَا» وَ«لَا» وَ«لَنْ».'}],
            ['fiil',['مَا دُمْتُ حَيًّا','19:31'],'مَا دَامَ',{fr:'« Tant que je serai vivant. » Ici مَا ne nie pas.',ar:'أَيْ: مُدَّةَ حَيَاتِي، فَـ«مَا» هُنَا لَيْسَتْ لِلنَّفْيِ.'}]])}
    <p class="small muted">${T(`Le Coran n’emploie pas ${ar('أَضْحَى')}, ${ar('أَمْسَى')}, ${ar('صَارَ')} ni ${ar('مَا انْفَكَّ')} de cette façon. Apprends-les quand même : tu les liras ailleurs.`,'وَلَمْ يَرِدْ فِي الْقُرْآنِ «أَضْحَى» وَ«أَمْسَى» وَ«صَارَ» وَ«مَا انْفَكَّ» بِهَذَا الْعَمَلِ.')}</p>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Et le verbe lui-même ?','إِعْرَابُ الْفِعْلِ نَفْسِهِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`La règle ne vaut pas que pour ${ar('كَانَ')} au passé. ${ar('يَكُونُ')} et ${ar('كُنْ')} agissent de la même façon, et chacun s’analyse comme un verbe de son temps.`,'يَعْمَلُ الْمَاضِي وَالْمُضَارِعُ وَالْأَمْرُ الْعَمَلَ نَفْسَهُ، وَيُعْرَبُ كُلٌّ مِنْهَا إِعْرَابَ الْفِعْلِ.')}</p>
    </div>
    <p class="step-label">${T('Passé : « les gens formaient une seule communauté »','الْمَاضِي')}</p>
    ${CARDS([['كَانَ','2:213',VP('fat')]])}
    <p class="step-label">${T('Inaccompli : « le jour où les gens seront comme des papillons »','الْمُضَارِعُ')}</p>
    ${CARDS([['يَكُونُ','101:4',VM('raf','damma')]])}
    <p class="step-label">${T('Impératif : « ô feu, sois fraîcheur »','الْأَمْرُ')}</p>
    ${CARDS([['كُونِي','21:69',VA('nn')]])}
    <div class="note">${T(`${ar('لَيْسَ')} fait exception : il n’a que le passé. Pas de ${ar('مُضَارِعٌ')}, pas d’impératif. Et ${ar('مَا دَامَ')} s’emploie au passé.`,'وَ«لَيْسَ» لَا يَأْتِي مِنْهَا إِلَّا الْمَاضِي، وَكَذَلِكَ «مَا دَامَ» تُسْتَعْمَلُ بِصِيغَةِ الْمَاضِي.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Où se trouve son nom ?','أَيْنَ اسْمُهَا؟')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Tu as déjà cherché le sujet d’un verbe (leçon 7). Le nom de ${ar('كَانَ')} se cherche aux trois mêmes endroits.`,'اِبْحَثْ عَنِ اسْمِهَا كَمَا بَحَثْتَ عَنِ الْفَاعِلِ: هُوَ فِي أَحَدِ ثَلَاثَةِ مَوَاضِعَ.')}</p>
    </div>
    ${ROWS([['raf',['وَكَانَ أَبُوهُمَا صَالِحًا','18:82'],'اسْمٌ ظَاهِرٌ',{fr:'Un nom visible : « leur père était vertueux ». Son signe est le و.',ar:'اسْمُهَا «أَبُو»، مَرْفُوعٌ بِالْوَاوِ.'}],
            ['mar',['لَيْسُوا سَوَاءً','3:113'],'ضَمِيرٌ مُتَّصِلٌ',{fr:'Un pronom collé au verbe : « ils ne sont pas tous pareils ». C’est le و.',ar:'اسْمُهَا وَاوُ الْجَمَاعَةِ، فِي مَحَلِّ رَفْعٍ.'}],
            ['mab',['إِنَّهُ كَانَ تَوَّابًا','110:3'],'ضَمِيرٌ مُسْتَتِرٌ',{fr:'Un pronom caché : « Il est Celui qui accueille le repentir ». C’est هُوَ.',ar:'اسْمُهَا ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ».'}]])}
    <div class="note">${T(`Attention à la formule : dis <b>${ar('اسْمُ لَيْسَ')}</b>, et non ${ar('فَاعِلٌ')}. Même place, même état, mais un autre nom, parce que ce verbe attend aussi un ${ar('خَبَرٌ')}.`,'لَا تَقُلْ «فَاعِلٌ»، بَلْ قُلْ: اسْمُ «كَانَ» أَوِ اسْمُ «لَيْسَ».')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`Son ${ar('خَبَرٌ')} : le ${ar('نَصْبٌ')} sous tous ses signes`,'خَبَرُهَا وَعَلَامَاتُ نَصْبِهِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Le ${ar('نَصْبٌ')} ne se montre pas toujours par une fatḥa. Au duel et au pluriel masculin régulier, le signe est le ${ar('ي')}.`,'عَلَامَةُ النَّصْبِ الْفَتْحَةُ، وَهِيَ الْيَاءُ فِي الْمُثَنَّى وَجَمْعِ الْمُذَكَّرِ السَّالِمِ.')}</p>
    </div>
    ${PAIRS([[['وَأَنْتُمْ حُرُمٌ','5:1'],['مَا دُمْتُمْ حُرُمًا','5:96'],'vous êtes en état sacré','tant que vous êtes en état sacré'],
             [['هُمْ فِيهِ مُخْتَلِفُونَ','78:3'],['وَلَا يَزَالُونَ مُخْتَلِفِينَ','11:118'],'ils sont en désaccord','ils ne cessent d’être en désaccord']])}
    <p class="step-label">${T(`Quasi-phrase ou phrase : ${ar('فِي مَحَلِّ نَصْبٍ')}`,'شِبْهُ الْجُمْلَةِ وَالْجُمْلَةُ')}</p>
    ${SENT([['وَتَكُونُ','101:5','fiil',VB],['الْجِبَالُ','101:5','raf',IS],['كَالْعِهْنِ','101:5','nasb','خَبَرُهَا: شِبْهُ جُمْلَةٍ']],'Et les montagnes seront comme de la laine…')}
    ${SENT([['وَكُنَّا','74:45','fiil','فِعْلٌ + اسْمُهُ (نَا)'],['نَخُوضُ','74:45','nasb','خَبَرُهَا: جُمْلَةٌ فِعْلِيَّةٌ']],'Et nous bavardions…')}
    <p class="small muted">${T(`Dans ${ar('كُنَّا نَخُوضُ')}, le second verbe garde sa ḍamma : c’est la petite phrase entière, verbe et sujet caché, qui tient la place du ${ar('نَصْبٌ')}.`,'الْفِعْلُ «نَخُوضُ» مَرْفُوعٌ، وَالْجُمْلَةُ كُلُّهَا هِيَ الَّتِي فِي مَحَلِّ نَصْبٍ.')}</p>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Trois choses à savoir pour lire le Coran','ثَلَاثَةُ تَنْبِيهَاتٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Trois compléments au livre, que tu rencontreras très vite.','ثَلَاثَةُ أُمُورٍ زَائِدَةٌ عَلَى مَا فِي هَذَا الْبَابِ مِنَ الْكِتَابِ.')}</p>
    </div>
    <p class="step-label">${T(`1. Le ${ar('خَبَرٌ')} passe parfois avant le nom`,'١. قَدْ يَتَقَدَّمُ الْخَبَرُ عَلَى الِاسْمِ')}</p>
    ${SENT([['وَكَانَ','18:82','fiil',VB],['تَحْتَهُ','18:82','nasb','خَبَرُهَا مُقَدَّمٌ'],['كَنْزٌ','18:82','raf','اسْمُهَا مُؤَخَّرٌ']],'Et il y avait dessous un trésor…')}
    <p class="small muted">${T('Fie-toi aux fins, pas à l’ordre : le nom au رَفْعٌ est son nom, où qu’il soit.','اِعْتَمِدْ عَلَى الْإِعْرَابِ لَا عَلَى التَّرْتِيبِ.')}</p>
    <p class="step-label">${T(`2. Un ${ar('بِـ')} peut renforcer la négation de ${ar('لَيْسَ')}`,'٢. قَدْ تَدْخُلُ الْبَاءُ عَلَى خَبَرِ لَيْسَ')}</p>
    ${SENT([['أَلَيْسَ','95:8','fiil',VB],['اللَّهُ','95:8','raf',IS],['بِأَحْكَمِ','95:8','nasb',KB]],'Allah n’est-Il pas le plus sage (des juges) ?')}
    <p class="small muted">${T('À cause de بِـ, le mot porte une kasra. Il reste pourtant le خَبَرٌ, à une place de نَصْبٌ.','جُرَّ لَفْظُهُ بِالْبَاءِ الَّتِي لِلتَّوْكِيدِ، وَهُوَ مَنْصُوبٌ مَحَلًّا لِأَنَّهُ خَبَرُ «لَيْسَ».')}</p>
    <p class="step-label">${T('3. Le même verbe peut se suffire à lui-même','٣. قَدْ يَكُونُ الْفِعْلُ تَامًّا')}</p>
    ${SENT([['تَصِيرُ','42:53','fiil','فِعْلٌ تَامٌّ'],['الْأُمُورُ','42:53','raf','فَاعِلٌ']],'(C’est vers Allah que) toutes choses reviennent.')}
    <p class="small muted">${T('Ici le sens est complet avec le verbe et son nom : pas de خَبَرٌ, donc un simple فَاعِلٌ. On dit alors que le verbe est تَامٌّ, « complet ».','اِكْتَفَى الْفِعْلُ بِمَرْفُوعِهِ وَلَمْ يَحْتَجْ إِلَى خَبَرٍ، فَهُوَ تَامٌّ، وَ«الْأُمُورُ» فَاعِلُهُ.')}</p>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('La méthode : quatre gestes','الطَّرِيقَةُ: أَرْبَعُ خُطُوَاتٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Dès que tu reconnais un verbe de la famille, fais ces quatre gestes.','إِذَا رَأَيْتَ فِعْلًا مِنْ هَذَا الْبَابِ فَاتَّبِعْ هَذِهِ الْخُطُوَاتِ:')}</p>
    </div>
    <div class="card">
      <p style="margin:0 0 8px">${T('<b>1. Analyse le verbe.</b> Passé, مُضَارِعٌ ou impératif ?','<b>١. أَعْرِبِ الْفِعْلَ:</b> مَاضٍ أَمْ مُضَارِعٌ أَمْ أَمْرٌ؟')}</p>
      <p style="margin:0 0 8px">${T(`<b>2. Qui est, reste ou devient ?</b> C’est ${ar('اسْمُهَا')}, au ${ar('رَفْعٌ')} : un nom, un pronom collé ou un pronom caché.`,'<b>٢. اِبْحَثْ عَنِ اسْمِهَا الْمَرْفُوعِ:</b> ظَاهِرٌ أَوْ مُتَّصِلٌ أَوْ مُسْتَتِرٌ.')}</p>
      <p style="margin:0 0 8px">${T(`<b>3. Il est quoi ?</b> C’est ${ar('خَبَرُهَا')}, au ${ar('نَصْبٌ')}.`,'<b>٣. اِبْحَثْ عَمَّا أُخْبِرَ بِهِ عَنْهُ:</b> هُوَ خَبَرُهَا الْمَنْصُوبُ.')}</p>
      <p style="margin:0">${T('<b>4. Vérifie en retirant le verbe.</b> Il doit rester une phrase nominale, avec un مُبْتَدَأٌ et un خَبَرٌ.','<b>٤. تَأَكَّدْ:</b> اِحْذِفِ الْفِعْلَ يَبْقَ مُبْتَدَأٌ وَخَبَرٌ.')}</p>
    </div>
    ${CARDS([['وَأَصْبَحَ','28:10',VP('fat')],['فُؤَادُ','28:10',NM('damma','أَصْبَحَ')],['فَارِغًا','28:10',KH('fatha','أَصْبَحَ')]])}
    <p class="small muted">${T('« Et le cœur de la mère de Moïse devint vide. » Sans le verbe : son cœur (est) vide.','')}</p>${REPLAY()}`
];

/* ---------- 3. Faire entrer le verbe : d'un verset sans نَاسِخٌ à un verset avec ----------
   m, kh = places du مُبْتَدَأٌ et du خَبَرٌ ; to.v, to.h = places du verbe et de son خَبَرٌ ;
   nm = fins proposées, la bonne en premier ; s = sorte du nom ; to.n = sa place si c'est un nom visible ; a, b = analyses. */
const SORTS = ['kzah','kmut','kmus'];
const LAB = [
  {k:'tap', ref:'2:218', words:['وَاللَّهُ','غَفُورٌ','رَحِيمٌ'], m:0, kh:[1,2], nm:['غَفُورًا','غَفُورٌ','غَفُورٍ'], s:'kzah',
   to:{k:'tap', ref:'4:96', words:['وَكَانَ','اللَّهُ','غَفُورًا','رَحِيمًا'], v:0, n:1, h:2}, a:NM('damma'), b:KH('fatha'), fr:'رَحِيمٌ suit le même chemin : c’est un second خَبَرٌ, il devient رَحِيمًا.'},
  {k:'tap', ref:'39:60', words:['وُجُوهُهُمْ','مُسْوَدَّةٌ'], m:0, kh:[1], nm:['مُسْوَدًّا','مُسْوَدٌّ','مُسْوَدٍّ'], s:'kzah',
   to:{k:'tap', ref:'16:58', words:['ظَلَّ','وَجْهُهُ','مُسْوَدًّا'], v:0, n:1, h:2}, a:NM('damma','ظَلَّ'), b:KH('fatha','ظَلَّ'), fr:'« Leurs visages sont assombris », puis « son visage reste assombri ». Un seul visage : le خَبَرٌ est au masculin singulier.'},
  {k:'tap', ref:'5:1', words:['وَأَنْتُمْ','حُرُمٌ'], m:0, kh:[1], nm:['حُرُمًا','حُرُمٌ','حُرُمٍ'], s:'kmut',
   to:{k:'tap', ref:'5:96', words:['مَا','دُمْتُمْ','حُرُمًا'], v:1, h:2}, a:NX('suk','دَامَ'), b:KH('fatha','دَامَ'), fr:'« Vous êtes en état sacré », puis « tant que vous êtes en état sacré ». Le pronom séparé أَنْتُمْ devient ـتُمْ, collé au verbe.'},
  {k:'tap', ref:'2:284', words:['وَاللَّهُ','عَلَىٰ','كُلِّ','شَيْءٍ','قَدِيرٌ'], m:0, kh:[4], nm:['قَدِيرًا','قَدِيرٌ','قَدِيرٍ'], s:'kzah',
   to:{k:'tap', ref:'33:27', words:['وَكَانَ','اللَّهُ','عَلَىٰ','كُلِّ','شَيْءٍ','قَدِيرًا'], v:0, n:1, h:5}, a:NM('damma'), b:KH('fatha'), fr:'« Et Allah est capable de toute chose ». Le خَبَرٌ est loin, mais كَانَ l’atteint quand même.'},
  {k:'tap', ref:'78:3', words:['هُمْ','فِيهِ','مُخْتَلِفُونَ'], m:0, kh:[2], nm:['مُخْتَلِفِينَ','مُخْتَلِفُونَ'], s:'kmut',
   to:{k:'tap', ref:'11:118', words:['وَلَا','يَزَالُونَ','مُخْتَلِفِينَ'], v:1, h:2}, a:NX('suk','زَالَ'), b:KH('ya','زَالَ'), fr:'Pluriel masculin régulier : le و du رَفْعٌ laisse la place au ي du نَصْبٌ. Le nom est le و de يَزَالُونَ.'},
  {k:'tap', ref:'16:71', words:['فَهُمْ','فِيهِ','سَوَاءٌ'], m:0, kh:[2], nm:['سَوَاءً','سَوَاءٌ','سَوَاءٍ'], s:'kmut',
   to:{k:'tap', ref:'3:113', words:['لَيْسُوا','سَوَاءً'], v:0, h:1}, a:NX('suk','لَيْسَ'), b:KH('fatha','لَيْسَ'), fr:'« Ils y sont égaux », puis « ils ne sont pas tous pareils ».'},
  {k:'tap', ref:'2:187', words:['وَأَنْتُمْ','عَاكِفُونَ','فِي','الْمَسَاجِدِ'], m:0, kh:[1], nm:['عَاكِفِينَ','عَاكِفُونَ'], s:'kmus',
   to:{k:'tap', ref:'26:71', words:['فَنَظَلُّ','لَهَا','عَاكِفِينَ'], v:0, h:2}, a:NH('نَحْنُ','ظَلَّ'), b:KH('ya','ظَلَّ'), fr:'« Vous êtes en retraite dans les mosquées ». Le second verset rapporte la parole d’idolâtres : « et nous leur restons attachés ». Le نَ initial du verbe annonce نَحْنُ.'},
  {k:'tap', ref:'16:97', words:['وَهُوَ','مُؤْمِنٌ'], m:0, kh:[1], nm:['مُؤْمِنًا','مُؤْمِنٌ','مُؤْمِنٍ'], s:'kmut',
   to:{k:'tap', ref:'4:94', words:['لَسْتَ','مُؤْمِنًا'], v:0, h:1}, a:NX('fat','لَيْسَ'), b:KH('fatha','لَيْسَ'), fr:'« Et il est croyant », puis « tu n’es pas croyant », parole qu’Allah interdit de dire à celui qui salue. Le nom est تَ.'},
  {k:'tap', ref:'49:10', words:['إِنَّمَا','الْمُؤْمِنُونَ','إِخْوَةٌ'], m:1, kh:[2], nm:['إِخْوَانًا','إِخْوَانٌ','إِخْوَانٍ'], s:'kmut',
   to:{k:'tap', ref:'3:103', words:['فَأَصْبَحْتُمْ','بِنِعْمَتِهِ','إِخْوَانًا'], v:0, h:2}, a:NX('suk','أَصْبَحَ'), b:KH('fatha','أَصْبَحَ'), fr:'إِخْوَةٌ et إِخْوَانٌ sont deux pluriels de أَخٌ, « frère ». « Par Sa grâce, vous êtes devenus frères ».'},
  {k:'tap', ref:'16:113', words:['وَهُمْ','ظَالِمُونَ'], m:0, kh:[1], nm:['ظَالِمِينَ','ظَالِمُونَ'], s:'kmut',
   to:{k:'tap', ref:'8:54', words:['كَانُوا','ظَالِمِينَ'], v:0, h:1}, a:NX('suk'), b:KH('ya'), fr:'« Et ils étaient injustes ». هُمْ disparaît : le و collé à كَانُوا tient sa place.'}
];
const ASK = [
  {fr:'Geste 1 : un verbe de la famille va entrer. Quel mot va passer au نَصْبٌ ? Touche-le.', ar:'الْخُطْوَةُ ١: سَيَدْخُلُ فِعْلٌ نَاسِخٌ، فَأَيُّ كَلِمَةٍ سَتُنْصَبُ؟ الْمِسْهَا.'},
  {fr:'Geste 2 : comment finit-il dans le verset d’arrivée ?', ar:'الْخُطْوَةُ ٢: كَيْفَ يَصِيرُ الْخَبَرُ؟'},
  {fr:'Geste 3 : et le nom du verbe, où est-il dans ce second verset ?', ar:'الْخُطْوَةُ ٣: أَيْنَ اسْمُ الْفِعْلِ النَّاسِخِ فِي الْآيَةِ الثَّانِيَةِ؟'}];
const HINT = [
  {fr:'Le premier pilier garde son رَفْعٌ. Cherche ce qu’on dit de lui.', ar:'يَبْقَى الْمُبْتَدَأُ مَرْفُوعًا، فَابْحَثْ عَنِ الْخَبَرِ.'},
  {fr:'Il faut un signe du نَصْبٌ : la fatḥa, ou le ي au pluriel masculin régulier.', ar:'عَلَامَةُ النَّصْبِ الْفَتْحَةُ، أَوِ الْيَاءُ فِي جَمْعِ الْمُذَكَّرِ السَّالِمِ.'},
  {fr:'Un nom au رَفْعٌ après le verbe ? Sinon, un pronom à la fin du verbe ? Sinon, il est caché.', ar:'أَبَعْدَ الْفِعْلِ اسْمٌ مَرْفُوعٌ؟ أَمْ فِي آخِرِهِ ضَمِيرٌ؟ أَمْ هُوَ مُسْتَتِرٌ؟'}];
if (saved.lab10) L10.ui.lab.st = saved.lab10;
L10.renderLab = () => {
  const d = L10.ui.lab, w = LAB[d.w], t = w.to, full = d.n===3;
  const cls = i => d.n>0 && i===w.m ? 'on raf' : d.n>0 && w.kh.includes(i) ? 'on mar' : d.bad===String(i) ? 'wrong' : '';
  const clsTo = i => i===t.v ? 'on fiil' : i===t.h ? 'on nasb' : full && i===t.n ? 'on raf' : '';
  /* Ordre décalé selon le passage, pour que la bonne réponse ne soit pas toujours à la même place */
  const ends = w.nm.map((_,i)=>(i+d.w+1)%w.nm.length).map(i=>`<button type="button" data-l10a="o${i}" class="${d.bad==='o'+i?'wrong':''}"><span>${w.nm[i]}</span></button>`).join('');
  const sorts = SORTS.map(k=>`<button type="button" data-l10a="${k}" class="${d.bad===k?'wrong':''}"><span>${CATS[k].sar}</span>${T(`<small>${CATS[k].sfr}</small>`,'')}</button>`).join('');
  return `
    <p class="kicker">${T('Étape 3 · Avec kâna','الْخُطْوَةُ ٣ · دُخُولُ كَانَ')}</p>
    <h1>${T('Fais entrer le verbe','أَدْخِلِ الْفِعْلَ النَّاسِخَ')}</h1>
    <div class="prof">${PROF()}<p>${T('Pars d’une phrase nominale du Coran et fais les trois gestes. Tu arriveras à un <b>autre verset</b>, où un verbe de la famille est entré.','ابْدَأْ بِجُمْلَةٍ اسْمِيَّةٍ مِنَ الْقُرْآنِ، وَاعْمَلِ الْخُطُوَاتِ الثَّلَاثَ، تَصِلْ إِلَى <b>آيَةٍ أُخْرَى</b> دَخَلَ فِيهَا فِعْلٌ مِنْ هَذَا الْبَابِ.')}</p></div>
    <div class="word-pick small5" role="group">${LAB.map((x,i)=>`<button type="button" data-l10w="${i}" class="${i===d.w?'on':''} ${d.st[i]?'found':''}" aria-label="${T('Passage','الْمَقْطَعُ')} ${AN(i+1)}">${AN(i+1)}</button>`).join('')}</div>
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" data-l10t="${i}" class="${cls(i)}" ${d.n>0?'disabled':''}>${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${d.n>0 ? `<div class="vx-down" aria-hidden="true">↓</div>
      <div class="tap-words enq">${t.words.map((x,i)=>d.n===1 && i>=t.h ? (i===t.h ? '<button type="button" disabled class="todo">؟</button>' : '') : `<button type="button" lang="ar" disabled class="${clsTo(i)}">${x}</button>`).join('')}</div>
      <div>${refTag(t.ref)}</div>` : ''}
      ${full ? `<span class="chip raf">${ar(t.n===undefined ? t.words[t.v] : t.words[t.n])}</span><span class="formule" lang="ar" dir="rtl">${phrase(w.a)}</span>
      <span class="chip nasb">${ar(t.words[t.h])}</span><span class="formule" lang="ar" dir="rtl">${phrase(w.b)}</span>${T(`<div class="lab-msg">${w.fr}</div>`,'')}` : ''}
    </div>
    ${full ? `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l10next="1">${T('Passage suivant','الْمَقْطَعُ التَّالِي')}</button></div>`
      : `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(HINT[d.n])}` : L(ASK[d.n])}</p>
    ${d.n>0 ? `<div class="signs ${d.n===1&&w.nm.length===2?'c2':''}" role="group">${d.n===1 ? ends : sorts}</div>` : ''}`}
    <p class="step-label">${T(`${Object.keys(d.st).length} / ${LAB.length} passages transformés`,`${AN(Object.keys(d.st).length)} / ${AN(LAB.length)}`)}</p>`;
};
L10.onClick = e => {
  const d = L10.ui.lab, w = LAB[d.w], go = i => { d.w = i; d.n = 0; d.bad = null; render(); return true; };
  const pick = e.target.closest('[data-l10w]'); if (pick) return go(+pick.dataset.l10w);
  if (e.target.closest('[data-l10next]')){
    const left = [...LAB.keys()].map(k=>(d.w+1+k)%LAB.length); return go(left.find(k=>!d.st[k]) ?? left[0]);
  }
  const word = e.target.closest('[data-l10t]'), choice = e.target.closest('[data-l10a]');
  if (!word && !choice) return false;
  const v = word ? word.dataset.l10t : choice.dataset.l10a;
  const good = d.n===0 ? w.kh.includes(+v) : d.n===1 ? v==='o0' : v===w.s;
  if (good){
    d.n++; d.bad = null;
    if (d.n===3){ d.st[d.w] = 1; saved.lab10 = d.st; persist(); }
  } else d.bad = v;
  render(true); return true;
};

/* ---------- 4. Versets ---------- */
L10.exTitle = {fr:'Le verbe, son nom, son خَبَرٌ', ar:'الْفِعْلُ وَاسْمُهُ وَخَبَرُهُ'};
L10.exProf = {fr:'Dans chaque verset, repère le verbe de la famille, puis son nom, puis ce qu’on en dit. Touche ensuite les mots pour vérifier : chaque rôle a sa couleur, rappelée sous le verset.',
              ar:'عَيِّنْ فِي كُلِّ آيَةٍ الْفِعْلَ النَّاسِخَ، ثُمَّ اسْمَهُ، ثُمَّ خَبَرَهُ، وَالْمِسِ الْكَلِمَاتِ لِتَتَأَكَّدَ.'};
L10.exLegend = () => `<div class="legend">${['kan','iskn','khkn','reste'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …]). */
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', note); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], x[2]));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
const HID = p => [`Son nom est caché : ${p}.`, `وَاسْمُهُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «${p}».`];
const TA = ['Il annonce un féminin ; ce n’est pas un pronom.','وَهِيَ تَاءُ التَّأْنِيثِ.'];
L10.verses = [
  {ref:'4:96', tr:'Et Allah est Pardonneur, Miséricordieux.', words:[
    M('وَكَانَ', [['وَ',H('fat')],['كَانَ',VP('fat')]]),
    M('اللَّهُ', NM('damma'), ['Sans le verbe, ce serait le مُبْتَدَأٌ.','وَأَصْلُهُ مُبْتَدَأٌ.']),
    M('غَفُورًا', KH('fatha'), ['Sans le verbe, on dirait غَفُورٌ.','وَأَصْلُهُ خَبَرُ الْمُبْتَدَإِ.']),
    M('رَحِيمًا', KH('fatha'), ['C’est un second خَبَرٌ : on dit deux choses du même nom.','وَهُوَ خَبَرٌ ثَانٍ.'])]},
  {ref:'16:58', tr:'… son visage reste assombri, et il est rongé de chagrin.', words:[
    M('ظَلَّ', VP('fat')),
    M('وَجْهُهُ', [['وَجْهُـ',NM('damma','ظَلَّ')],['ـهُ',O(X('mdf','jarr','dam'))]]),
    M('مُسْوَدًّا', KH('fatha','ظَلَّ')),
    M('وَهُوَ', [['وَ',H('fat')],['هُوَ',O(X('mub','raf','fat')),['Nouvelle phrase, sans verbe devant : c’est un simple مُبْتَدَأٌ.','وَلَمْ يَدْخُلْ عَلَيْهِ نَاسِخٌ.']]]),
    M('كَظِيمٌ', O(U('khab','raf','damma')), ['Compare avec مُسْوَدًّا : ici rien n’agit, il garde son رَفْعٌ.','وَبَقِيَ مَرْفُوعًا لِأَنَّهُ لَمْ يَدْخُلْ عَلَيْهِ نَاسِخٌ.'])]},
  {ref:'28:10', tr:'Et le cœur de la mère de Moïse devint vide.', words:[
    M('وَأَصْبَحَ', [['وَ',H('fat')],['أَصْبَحَ',VP('fat')]]),
    M('فُؤَادُ', NM('damma','أَصْبَحَ')),
    M('أُمِّ', O(U('mdf','jarr','kasra')), ['Il complète فُؤَادُ : ce n’est pas encore l’information.','وَلَيْسَ هُوَ الْخَبَرَ.']),
    M('مُوسَىٰ', O(U('mdf','jarr','fathaq')), ['Nom sans tanwîn : la fatḥa remplace la kasra, et l’alif final la cache.','لِأَنَّهُ مَمْنُوعٌ مِنَ الصَّرْفِ.']),
    M('فَارِغًا', KH('fatha','أَصْبَحَ'), ['Voilà ce que devint son cœur.','وَبِهِ تَمَّ الْمَعْنَى.'])]},
  {ref:'19:31', tr:'… tant que je serai vivant.', words:[
    M('مَا', H('suk'), ['Elle veut dire « tant que ». Ce n’est pas une négation.','وَهِيَ مَصْدَرِيَّةٌ ظَرْفِيَّةٌ.']),
    M('دُمْتُ', [['دُمْـ',VP('suk')],['ـتُ',NX('dam','دَامَ'),['« Je » : c’est Jésus qui parle.','وَهِيَ تَاءُ الْمُتَكَلِّمِ.']]]),
    M('حَيًّا', KH('fatha','دَامَ'))]},
  {ref:'3:113', tr:'Ils ne sont pas tous pareils…', words:[
    M('لَيْسُوا', [['لَيْسُـ',VP('dam')],['ـوا',NX('suk','لَيْسَ'),['« Ils ». On ne dit pas فَاعِلٌ.','وَهِيَ وَاوُ الْجَمَاعَةِ.']]]),
    M('سَوَاءً', KH('fatha','لَيْسَ'))]},
  {ref:'110:3', tr:'Il est, certes, Celui qui accueille sans cesse le repentir.', words:[
    M('إِنَّهُ', [['إِنَّـ',H('fat')],['ـهُ',O(X('inna','nasb','dam')),['إِنَّ sera la leçon 11.','وَسَيَأْتِي بَابُ «إِنَّ».']]]),
    M('كَانَ', VP('fat'), HID('هُوَ')),
    M('تَوَّابًا', KH('fatha'))]},
  {ref:'78:20', tr:'Et les montagnes seront mises en marche et deviendront un mirage.', words:[
    M('وَسُيِّرَتِ', [['وَ',H('fat')],['سُيِّرَ',O(Q('madip','fat')),['Un verbe passif ordinaire (leçon 8) : il n’est pas de la famille.','وَلَيْسَ مِنْ هَذَا الْبَابِ.']],['تِ',H('suk'),['Il annonce un féminin. Sa kasra ne sert qu’à la liaison.','وَهِيَ تَاءُ التَّأْنِيثِ، وَحُرِّكَتْ لِالْتِقَاءِ السَّاكِنَيْنِ.']]]),
    M('الْجِبَالُ', O(U('naib','raf','damma'))),
    M('فَكَانَتْ', [['فَـ',H('fat')],['كَانَـ',VP('fat'),HID('هِيَ')],['ـتْ',H('suk'),TA]]),
    M('سَرَابًا', KH('fatha'))]},
  {ref:'11:118', tr:'Et ils ne cessent d’être en désaccord.', words:[
    M('وَلَا', [['وَ',H('fat')],['لَا',H('suk'),['La négation dont ce verbe a besoin.','وَهِيَ نَافِيَةٌ.']]]),
    M('يَزَالُونَ', [['يَزَالُونَ',VM('raf','nun')],['ـو',NX('suk','زَالَ'),['Il est à l’intérieur du verbe, avant le ن.','وَهِيَ وَاوُ الْجَمَاعَةِ.']]]),
    M('مُخْتَلِفِينَ', KH('ya','زَالَ'), ['Au رَفْعٌ, ce serait مُخْتَلِفُونَ.','لِأَنَّهُ جَمْعُ مُذَكَّرٍ سَالِمٌ.'])]},
  {ref:'18:80', tr:'… et ses deux parents étaient croyants.', words:[
    M('فَكَانَ', [['فَـ',H('fat')],['كَانَ',VP('fat')]]),
    M('أَبَوَاهُ', [['أَبَوَا',NM('alif'),['Duel : son ن est tombé devant le pronom.','لِأَنَّهُ مُثَنًّى، وَحُذِفَتِ النُّونُ لِلْإِضَافَةِ.']],['هُ',O(X('mdf','jarr','dam'))]]),
    M('مُؤْمِنَيْنِ', KH('ya'), ['Duel lui aussi : au رَفْعٌ, ce serait مُؤْمِنَانِ.','لِأَنَّهُ مُثَنًّى.'])]},
  {ref:'21:69', tr:'Ô feu, sois fraîcheur et paix pour Abraham !', words:[
    M('يَا', H('suk'), ['Elle sert à appeler.','وَهِيَ حَرْفُ نِدَاءٍ.']),
    M('نَارُ', O(X('mnd','nasb','dam')), ['L’appel sera la leçon 21.','وَسَيَأْتِي بَابُ الْمُنَادَى.']),
    M('كُونِي', [['كُونِـ',VA('nn')],['ـي',NX('suk'),['« Toi », au féminin : le feu, نَارٌ, est féminin en arabe.','وَهِيَ يَاءُ الْمُخَاطَبَةِ.']]]),
    M('بَرْدًا', KH('fatha')),
    M('وَسَلَامًا', [['وَ',H('fat')],['سَلَامًا',O(U('atf','nasb','fatha')),['Relié à بَرْدًا, il prend son état.','عَلَى «بَرْدًا».']]]),
    M('عَلَىٰ', H('suk')),
    M('إِبْرَاهِيمَ', O(U('majr','jarr','fatha')), ['Nom sans tanwîn : la fatḥa remplace la kasra.','لِأَنَّهُ مَمْنُوعٌ مِنَ الصَّرْفِ.'])]},
  {ref:'101:5', tr:'Et les montagnes seront comme de la laine cardée.', words:[
    M('وَتَكُونُ', [['وَ',H('fat')],['تَكُونُ',VM('raf','damma')]]),
    M('الْجِبَالُ', NM('damma')),
    M('كَالْعِهْنِ', [['كَـ',HK('fat')],['الْعِهْنِ',K(U('majr','jarr','kasra')),['Avec كَـ, il forme le خَبَرٌ : une quasi-phrase, en position de نَصْبٌ.','وَشِبْهُ الْجُمْلَةِ فِي مَحَلِّ نَصْبٍ خَبَرُ «تَكُونُ».']]]),
    M('الْمَنْفُوشِ', O(U('nat','jarr','kasra')), ['Il décrit la laine.','لِـ«الْعِهْنِ».'])]},
  {ref:'74:45', tr:'Et nous bavardions vainement avec ceux qui bavardaient.', words:[
    M('وَكُنَّا', [['وَ',H('fat')],['كُـ',VP('suk'),['C’est كُنْ : son ن se fond dans celui du pronom.','وَأَصْلُهُ «كُنْ»، أُدْغِمَتْ نُونُهُ فِي نُونِ الضَّمِيرِ.']],['ـنَّا',NX('suk'),['« Nous ».','وَهِيَ «نَا» الْمُتَكَلِّمِينَ.']]]),
    M('نَخُوضُ', K(U('mud','raf','damma')), ['Son sujet est caché : نَحْنُ. Verbe et sujet forment le خَبَرٌ : une phrase verbale, en position de نَصْبٌ.','وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «نَحْنُ»، وَالْجُمْلَةُ الْفِعْلِيَّةُ فِي مَحَلِّ نَصْبٍ خَبَرُ «كَانَ».']),
    M('مَعَ', O(U('zam','nasb','fatha'))),
    M('الْخَائِضِينَ', O(U('mdf','jarr','ya')))]},
  {ref:'18:82', tr:'… et il y avait dessous un trésor qui leur appartenait, et leur père était un homme vertueux.', words:[
    M('وَكَانَ', [['وَ',H('fat')],['كَانَ',VP('fat')]]),
    M('تَحْتَهُ', [['تَحْتَـ',K(U('zam','nasb','fatha')),['Quasi-phrase passée devant : c’est le خَبَرٌ.','وَشِبْهُ الْجُمْلَةِ فِي مَحَلِّ نَصْبٍ خَبَرُ «كَانَ» مُقَدَّمٌ.']],['ـهُ',K(X('mdf','jarr','dam'))]]),
    M('كَنْزٌ', NM('damma'), ['Il vient après son خَبَرٌ. Sa ḍamma le trahit.','وَهُوَ مُؤَخَّرٌ.']),
    M('لَهُمَا', [['لَـ',H('fat')],['ـهُمَا',O(X('pron','jarr','suk'))]]),
    M('وَكَانَ', [['وَ',H('fat')],['كَانَ',VP('fat'),['Une seconde phrase commence.','وَهِيَ جُمْلَةٌ ثَانِيَةٌ.']]]),
    M('أَبُوهُمَا', [['أَبُو',NM('waw'),['أَبٌ est l’un des cinq noms : son signe est le و.','لِأَنَّهُ مِنَ الْأَسْمَاءِ الْخَمْسَةِ.']],['هُمَا',O(X('mdf','jarr','suk'))]]),
    M('صَالِحًا', KH('fatha'))]},
  {ref:'95:8', tr:'Allah n’est-Il pas le plus sage des juges ?', words:[
    M('أَلَيْسَ', [['أَ',H('fat'),['Elle pose une question.','وَهِيَ لِلِاسْتِفْهَامِ.']],['لَيْسَ',VP('fat')]]),
    M('اللَّهُ', NM('damma','لَيْسَ')),
    M('بِأَحْكَمِ', [['بِـ',HK('kas'),['Elle renforce le sens ; on pourrait comprendre la phrase sans elle.','وَهِيَ زَائِدَةٌ لِلتَّوْكِيدِ.']],
      ['أَحْكَمِ',{c:'khkn', p:['خَبَرُ لَيْسَ','مَجْرُورٌ لَفْظًا','مَنْصُوبٌ مَحَلًّا'], fr:'Ce qu’on dit du nom de لَيْسَ : une kasra à l’oreille, à cause de بِـ, mais une place de نَصْبٌ.'}]]),
    M('الْحَاكِمِينَ', O(U('mdf','jarr','ya')))]},
  {ref:'112:4', tr:'Et nul n’est égal à Lui.', words:[
    M('وَلَمْ', [['وَ',H('fat')],['لَمْ',H('suk')]]),
    M('يَكُنْ', VM('jazm','sukun'), ['لَمْ le met au جَزْمٌ ; le و de يَكُونُ est tombé.','بَعْدَ «لَمْ»، وَحُذِفَتِ الْوَاوُ لِالْتِقَاءِ السَّاكِنَيْنِ.']),
    M('لَهُ', [['لَـ',H('fat')],['ـهُ',O(X('pron','jarr','dam')),['Ces deux mots complètent كُفُوًا : « égal à Lui ».','وَهُمَا مُتَعَلِّقَانِ بِـ«كُفُوًا».']]]),
    M('كُفُوًا', KH('fatha'), ['Il est au نَصْبٌ : c’est le خَبَرٌ, passé devant.','وَهُوَ مُقَدَّمٌ.']),
    M('أَحَدٌ', NM('damma'), ['Dernier mot du verset, et pourtant c’est le nom : lis sa ḍamma.','وَهُوَ مُؤَخَّرٌ.'])]}
];

/* ---------- 5. Exercices ---------- */
const C10 = (set,ref,pre,hl,post,a,fr,arr) => ({k:'choice', set, ref, pre, hl, post, a, why:{fr,ar:arr}});
const T10 = (ref, words, a, qf, qa, wf, wa) => ({k:'tap', ref, words, a, q:{fr:qf, ar:qa}, why:{fr:wf, ar:wa}});
/* La bonne réponse en premier : l'ordre est mélangé à l'affichage. */
const S10 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w10 = t => `<span class="ar" lang="ar">${t}</span>`;
const TAPI = ['Touche le <b>nom</b> du verbe, اسْمُهَا.','الْمِسِ <b>اسْمَ</b> الْفِعْلِ النَّاسِخِ.'];
const TAPK = ['Touche le <b>خَبَرٌ</b> du verbe, خَبَرُهَا.','الْمِسْ <b>خَبَرَ</b> الْفِعْلِ النَّاسِخِ.'];
L10.Q = [
  C10('krole','4:17','وَكَانَ ','اللَّهُ',' عَلِيمًا حَكِيمًا','iskn','Il porte une ḍamma, et c’est de Lui qu’on parle.','اسْمُ «كَانَ» مَرْفُوعٌ.'),
  C10('krole','73:14','وَكَانَتِ الْجِبَالُ ','كَثِيبًا',' مَهِيلًا','khkn','« Et les montagnes seront un tas de sable » : voilà ce qu’on en dit, au نَصْبٌ.','خَبَرُ «كَانَ» مَنْصُوبٌ.'),
  C10('krole','19:28','مَا كَانَ ','أَبُوكِ',' امْرَأَ سَوْءٍ','iskn','« Ton père n’était pas un homme mauvais ». Son signe du رَفْعٌ est le و.','اسْمُ «كَانَ» مَرْفُوعٌ بِالْوَاوِ.'),
  C10('krole','28:10','وَأَصْبَحَ فُؤَادُ ','أُمِّ',' مُوسَىٰ فَارِغًا','reste','Piège ! Il est au جَرٌّ : il complète فُؤَادُ, le vrai nom de أَصْبَحَ.','مُضَافٌ إِلَيْهِ، وَاسْمُ «أَصْبَحَ»: «فُؤَادُ».'),
  C10('krole','67:30','إِنْ أَصْبَحَ مَاؤُكُمْ ','غَوْرًا','','khkn','« Si votre eau se retrouvait au fond de la terre ». On dit cela de l’eau, au نَصْبٌ.','خَبَرُ «أَصْبَحَ» مَنْصُوبٌ.'),
  C10('krole','26:4','فَظَلَّتْ ','أَعْنَاقُهُمْ',' لَهَا خَاضِعِينَ','iskn','« Et leurs nuques resteraient courbées devant lui » : on parle des nuques.','اسْمُ «ظَلَّ» مَرْفُوعٌ بِالضَّمَّةِ.'),
  C10('krole','2:213','كَانَ النَّاسُ ','أُمَّةً',' وَاحِدَةً','khkn','« Les gens formaient une seule communauté ».','خَبَرُ «كَانَ» مَنْصُوبٌ.'),
  C10('krole','2:213','كَانَ النَّاسُ أُمَّةً ','وَاحِدَةً','','reste','Piège ! Il est bien au نَصْبٌ, mais il décrit أُمَّةً, le vrai خَبَرٌ : il suit son état.','نَعْتٌ لِـ«أُمَّةً».'),
  C10('krole','88:6','لَيْسَ لَهُمْ ','طَعَامٌ',' إِلَّا مِنْ ضَرِيعٍ','iskn','La quasi-phrase لَهُمْ est passée devant. Le mot à la ḍamma est le nom de لَيْسَ.','اسْمُ «لَيْسَ» مُؤَخَّرٌ.'),
  C10('krole','112:4','وَلَمْ يَكُنْ لَهُ كُفُوًا ','أَحَدٌ','','iskn','Il est le dernier, mais il porte la ḍamma. كُفُوًا, au نَصْبٌ, est le خَبَرٌ.','اسْمُ «يَكُنْ» مُؤَخَّرٌ.'),
  C10('ksorte','3:36','وَ','لَيْسَ',' الذَّكَرُ كَالْأُنْثَىٰ','kzah','Le nom est écrit après le verbe : الذَّكَرُ, avec sa ḍamma.','اسْمُهَا «الذَّكَرُ».'),
  C10('ksorte','2:143','وَ','يَكُونَ',' الرَّسُولُ عَلَيْكُمْ شَهِيدًا','kzah','Le nom est الرَّسُولُ, et le خَبَرٌ شَهِيدًا.','اسْمُهَا «الرَّسُولُ».'),
  C10('ksorte','56:7','وَ','كُنْتُمْ',' أَزْوَاجًا ثَلَاثَةً','kmut','« Et vous serez trois groupes » : le nom est ـتُمْ, « vous ».','اسْمُهَا «تُمْ».'),
  C10('ksorte','25:64','وَالَّذِينَ ','يَبِيتُونَ',' لِرَبِّهِمْ سُجَّدًا وَقِيَامًا','kmut','« Ceux qui passent la nuit prosternés et debout devant leur Seigneur » : le nom est le و.','اسْمُهَا وَاوُ الْجَمَاعَةِ.'),
  C10('ksorte','4:135','يَا أَيُّهَا الَّذِينَ آمَنُوا ','كُونُوا',' قَوَّامِينَ بِالْقِسْطِ','kmut','À l’impératif aussi, le و collé est le nom : « soyez, vous… ».','اسْمُهَا وَاوُ الْجَمَاعَةِ.'),
  C10('ksorte','78:21','إِنَّ جَهَنَّمَ ','كَانَتْ',' مِرْصَادًا','kmus','Piège ! Le ت annonce seulement un féminin. Le nom est caché : هِيَ, qui renvoie à جَهَنَّمَ.','التَّاءُ لِلتَّأْنِيثِ، وَاسْمُهَا مُسْتَتِرٌ: هِيَ.'),
  C10('ksorte','19:4','وَلَمْ ','أَكُنْ',' بِدُعَائِكَ رَبِّ شَقِيًّا','kmus','Le أَ du début annonce « je » : le nom caché est أَنَا.','اسْمُهَا مُسْتَتِرٌ: أَنَا.'),
  C10('ksorte','39:66','وَ','كُنْ',' مِنَ الشَّاكِرِينَ','kmus','« Et sois du nombre des reconnaissants » : le nom caché est أَنْتَ.','اسْمُهَا مُسْتَتِرٌ: أَنْتَ.'),
  C10('khsorte','61:14','فَأَصْبَحُوا ','ظَاهِرِينَ','','khmuf','Un pluriel, mais un seul nom et pas une phrase : خَبَرٌ مُفْرَدٌ, au نَصْبٌ par le ي.','اسْمٌ مَنْصُوبٌ بِالْيَاءِ.'),
  C10('khsorte','5:24','مَا دَامُوا ','فِيهَا','','khsh','« Tant qu’ils y sont » : préposition et pronom, en position de نَصْبٌ.','جَارٌّ وَمَجْرُورٌ فِي مَحَلِّ نَصْبٍ.'),
  C10('khsorte','9:119','وَكُونُوا ','مَعَ الصَّادِقِينَ','','khsh','« Et soyez avec les véridiques » : مَعَ est un ظَرْفٌ.','ظَرْفٌ وَمُضَافٌ إِلَيْهِ.'),
  C10('khsorte','19:55','وَكَانَ ','يَأْمُرُ أَهْلَهُ',' بِالصَّلَاةِ وَالزَّكَاةِ','khfi','« Et il ordonnait aux siens la prière » : verbe, sujet caché et complément.','جُمْلَةٌ فِعْلِيَّةٌ فِي مَحَلِّ نَصْبٍ.'),
  T10('26:71',['قَالُوا','نَعْبُدُ','أَصْنَامًا','فَنَظَلُّ','لَهَا','عَاكِفِينَ'],3,'Trois verbes ici. Touche celui qui est de la famille de كَانَ.','الْمِسِ الْفِعْلَ الَّذِي هُوَ مِنْ أَخَوَاتِ «كَانَ».','نَظَلُّ vient de ظَلَّ, « rester ». أَصْنَامًا est le complément du verbe نَعْبُدُ ; عَاكِفِينَ est le خَبَرٌ de نَظَلُّ.','«نَظَلُّ» مُضَارِعُ «ظَلَّ».'),
  T10('78:19',['وَفُتِحَتِ','السَّمَاءُ','فَكَانَتْ','أَبْوَابًا'],3,...TAPK,'« Et le ciel sera ouvert et deviendra des portes ».','«أَبْوَابًا» خَبَرُ «كَانَ» مَنْصُوبٌ.'),
  T10('20:91',['لَنْ','نَبْرَحَ','عَلَيْهِ','عَاكِفِينَ'],3,...TAPK,'« Nous ne cesserons pas d’y être attachés », disent ceux qui adoraient le veau. عَلَيْهِ complète seulement عَاكِفِينَ.','«عَاكِفِينَ» خَبَرُ «نَبْرَحَ» مَنْصُوبٌ بِالْيَاءِ.'),
  T10('19:28',['وَمَا','كَانَتْ','أُمُّكِ','بَغِيًّا'],2,...TAPI,'« Et ta mère n’était pas une femme de mauvaise vie ». أُمُّ porte la ḍamma.','«أُمُّ» اسْمُ «كَانَ» مَرْفُوعٌ.'),
  T10('18:79',['وَكَانَ','وَرَاءَهُمْ','مَلِكٌ'],2,...TAPI,'« Et il y avait derrière eux un roi ». Le ظَرْفٌ est passé devant ; le nom porte la ḍamma.','«مَلِكٌ» اسْمُ «كَانَ» مُؤَخَّرٌ.'),
  T10('30:47',['وَكَانَ','حَقًّا','عَلَيْنَا','نَصْرُ','الْمُؤْمِنِينَ'],3,...TAPI,'« Et c’était pour Nous un devoir de secourir les croyants ». حَقًّا, au نَصْبٌ, est le خَبَرٌ passé devant.','«نَصْرُ» اسْمُ «كَانَ» مُؤَخَّرٌ، وَ«حَقًّا» خَبَرُهَا.'),
  S10('28:10',`Quelle est la formule de ${w10('فَارِغًا')} dans ${w10('وَأَصْبَحَ فُؤَادُ أُمِّ مُوسَىٰ فَارِغًا')} ?`,'مَا إِعْرَابُ «فَارِغًا» فِي «وَأَصْبَحَ فُؤَادُ أُمِّ مُوسَىٰ فَارِغًا»؟',
    [[phrase(KH('fatha','أَصْبَحَ')),'',''],[phrase(NM('damma','أَصْبَحَ')),'',''],[phrase(U('maf','nasb','fatha')),'','']],'أَصْبَحَ n’a pas de complément comme un verbe d’action : ce qui est au نَصْبٌ est son خَبَرٌ.','خَبَرُ «أَصْبَحَ» مَنْصُوبٌ.'),
  S10('3:113',`Quelle est la formule du ${w10('و')} dans ${w10('لَيْسُوا سَوَاءً')} ?`,'مَا إِعْرَابُ الْوَاوِ فِي «لَيْسُوا سَوَاءً»؟',
    [[phrase(NX('suk','لَيْسَ')),'',''],[phrase(X('fail','raf','suk')),'',''],[phrase(X('maf','nasb','suk')),'','']],'Même place et même état que le sujet, mais avec un verbe de la famille on dit : اسْمُ لَيْسَ.','اسْمُ «لَيْسَ»، وَلَا نَقُولُ: فَاعِلٌ.'),
  S10('21:69',`Quelle est la formule de ${w10('كُونِـ')} dans ${w10('يَا نَارُ كُونِي بَرْدًا')} ?`,'مَا إِعْرَابُ فِعْلِ «كُونِي» فِي «يَا نَارُ كُونِي بَرْدًا»؟',
    [[phrase(VA('nn')),'',''],[phrase(VP('fat')),'',''],[phrase(VM('raf','nun')),'','']],'C’est un ordre adressé au feu : impératif. Devant le ي, il est figé sur la chute du ن.','فِعْلُ أَمْرٍ نَاقِصٌ.'),
  S10('18:80',`Dans ${w10('فَكَانَ أَبَوَاهُ مُؤْمِنَيْنِ')}, quel est le signe du ${w10('نَصْبٌ')} de ${w10('مُؤْمِنَيْنِ')} ?`,'مَا عَلَامَةُ نَصْبِ «مُؤْمِنَيْنِ» فِي «فَكَانَ أَبَوَاهُ مُؤْمِنَيْنِ»؟',
    [['الْيَاءُ','le ي',''],['الْفَتْحَةُ','la fatḥa',''],['الْكَسْرَةُ','la kasra','']],'C’est un duel. La kasra du ن n’est pas un signe.','لِأَنَّهُ مُثَنًّى.'),
  S10('19:31',`Que veut dire ${w10('مَا')} dans ${w10('مَا دُمْتُ حَيًّا')} ?`,'مَا مَعْنَى «مَا» فِي «مَا دُمْتُ حَيًّا»؟',
    [['مُدَّةَ دَوَامِي حَيًّا','« tant que »',''],['لِلنَّفْيِ','« ne… pas »',''],['لِلِاسْتِفْهَامِ','« quoi ? »','']],'Avec دَامَ, مَا mesure une durée. Avec زَالَ, بَرِحَ, فَتِئَ et انْفَكَّ, c’est une négation.','هِيَ مَصْدَرِيَّةٌ ظَرْفِيَّةٌ.'),
  S10('95:8',`Dans ${w10('أَلَيْسَ اللَّهُ بِأَحْكَمِ الْحَاكِمِينَ')}, quel est le ${w10('خَبَرٌ')} de ${w10('لَيْسَ')} ?`,'مَا خَبَرُ «لَيْسَ» فِي «أَلَيْسَ اللَّهُ بِأَحْكَمِ الْحَاكِمِينَ»؟',
    [['أَحْكَمِ','le mot après بِـ',''],['اللَّهُ','le mot après le verbe',''],['الْحَاكِمِينَ','le dernier mot','']],'Sa kasra vient du بِـ qui renforce la phrase. Sa place reste celle du خَبَرٌ, donc du نَصْبٌ.','مَجْرُورٌ لَفْظًا، مَنْصُوبٌ مَحَلًّا.'),
  S10('42:53',`Dans ${w10('إِلَى اللَّهِ تَصِيرُ الْأُمُورُ')}, « toutes choses reviennent à Allah », que dire de ${w10('الْأُمُورُ')} ?`,'مَا إِعْرَابُ «الْأُمُورُ» فِي «إِلَى اللَّهِ تَصِيرُ الْأُمُورُ»؟',
    [['فَاعِلٌ','sujet : le verbe est ici complet',''],['خَبَرُ تَصِيرُ','le خَبَرٌ du verbe',''],['مُبْتَدَأٌ','un nom sur lequel rien n’agit','']],'Le sens est complet sans خَبَرٌ : le verbe est تَامٌّ, et son nom au رَفْعٌ est un فَاعِلٌ.','لِأَنَّ الْفِعْلَ هُنَا تَامٌّ.')
];
L10.ui.quiz = newQuiz(L10.Q.length);

/* ---------- 6. Fiche ---------- */
L10.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="card"><p style="margin:0">${T(`<b>${ar('كَانَ وَأَخَوَاتُهَا')}</b> : treize verbes qui entrent sur la phrase nominale. Le ${ar('مُبْتَدَأٌ')} reste au ${ar('رَفْعٌ')} et devient leur nom ; le ${ar('خَبَرٌ')} passe au ${ar('نَصْبٌ')} et devient leur ${ar('خَبَرٌ')}.`,'<b>كَانَ وَأَخَوَاتُهَا</b>: ثَلَاثَةَ عَشَرَ فِعْلًا تَدْخُلُ عَلَى الْجُمْلَةِ الِاسْمِيَّةِ، فَالْمُبْتَدَأُ اسْمُهَا الْمَرْفُوعُ، وَالْخَبَرُ خَبَرُهَا الْمَنْصُوبُ.')}</p></div>
  <div class="tbl-wrap" style="margin-top:12px"><table>
    <thead><tr><th>${T('Le verbe','الْفِعْلُ')}</th><th>${T('Son nom','اسْمُهُ')}</th><th>${T('Son خَبَرٌ','خَبَرُهُ')}</th></tr></thead>
    <tbody>
      ${[['وَكَانَ','اللَّهُ','غَفُورًا','4:96','un nom visible','un seul nom'],['لَيْسُوا','الْوَاوُ','سَوَاءً','3:113','un pronom collé','un seul nom'],['كَانَ','(هُوَ)','تَوَّابًا','110:3','un pronom caché','un seul nom'],['وَتَكُونُ','الْجِبَالُ','كَالْعِهْنِ','101:5','un nom visible','une quasi-phrase'],['وَكُنَّا','نَا','نَخُوضُ','74:45','un pronom collé','une phrase verbale']]
        .map(r=>`<tr class="fiil"><td class="fam">${ar(r[0])}<small>${AN(r[3])}</small></td><td>${ar(r[1])}${T(`<small>${r[4]}</small>`,'')}</td><td>${ar(r[2])}${T(`<small>${r[5]}</small>`,'')}</td></tr>`).join('')}
    </tbody>
  </table></div>
  <p class="step-label">${T('Huit verbes agissent seuls','ثَمَانِيَةٌ تَعْمَلُ بِلَا شَرْطٍ')}</p>
  ${CHIPS(0,8)}
  <p class="step-label">${T(`Quatre après une négation, et ${ar('مَا دَامَ')}, « tant que »`,'أَرْبَعَةٌ بَعْدَ نَفْيٍ، وَ«مَا دَامَ»')}</p>
  ${CHIPS(8,13)}
  <div class="note">${T(`Trois pièges. <b>1.</b> Dis ${ar('اسْمُ كَانَ')}, pas ${ar('فَاعِلٌ')}. <b>2.</b> Le ${ar('تْ')} de ${ar('كَانَتْ')} n’est pas le nom : il annonce un féminin. <b>3.</b> Le ${ar('خَبَرٌ')} peut passer devant : lis les fins, comme dans ${ar('وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ')}.`,
                         'اِنْتَبِهْ: <b>١.</b> قُلِ «اسْمُ كَانَ» لَا «فَاعِلٌ». <b>٢.</b> التَّاءُ فِي «كَانَتْ» لِلتَّأْنِيثِ، وَلَيْسَتِ اسْمَهَا. <b>٣.</b> قَدْ يَتَقَدَّمُ الْخَبَرُ، كَمَا فِي «وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ».')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Quand كَانَ ou l’une de ses sœurs entre, laisse le premier pilier au رَفْعٌ, mets le second au نَصْبٌ, et appelle-les « son nom » et « son خَبَرٌ ».',
        'إِذَا دَخَلَتْ كَانَ أَوْ إِحْدَى أَخَوَاتِهَا فَارْفَعِ الْأَوَّلَ وَسَمِّهِ اسْمَهَا، وَانْصِبِ الثَّانِيَ وَسَمِّهِ خَبَرَهَا.')}
  </div>
  ${finishBlock(L10)}
  ${nextBlock(10)}`;

registerLesson(L10);
})();
