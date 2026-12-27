/* lessons/31-khulasat-irab-al-ism.js
   Leçon 31 — خُلَاصَةُ إِعْرَابِ الِاسْمِ (livre p. 32 · PDF p. 57, sous la fin du chapitre du بَدَلٌ). Dernière leçon du parcours.
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre donne trois listes : sept places au رَفْعٌ, trois au جَرٌّ, et celles du نَصْبٌ.
   La méthode en trois questions, les phrases transformées, les mots figés et les sosies sont des ajouts, signalés à l'élève. */
(function(){
const L31 = { id:'l31', idx:30, title:{fr:'Le bilan du nom', ar:'خُلَاصَةُ إِعْرَابِ الِاسْمِ'}, titleAr:'خُلَاصَةُ إِعْرَابِ الِاسْمِ',
  labName:{fr:'L’atelier', ar:'الْمُخْتَبَرُ'},
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{m:0, k:0, w:0, x:0, n:0, bad:null, sk:{}, st:{}, la:{}} } };
const {Q, U, X, phrase, line, CARDS} = IRAB;

/* Raccourcis. R, N_, J_ : nom au رَفْعٌ, au نَصْبٌ, au جَرٌّ ; avec X à la fin : mot figé, en position.
   V verbe ; H autre particule ; HJ particule du جَرٌّ. */
const as = (c, o) => Object.assign({}, o, {c});
const V = o => as('fiil', o), O = o => as('reste', o), H = b => O(Q('harf', b)), HJ = b => as('hj', Q('harf', b));
const R = (r, g) => as('nmr', U(r,'raf',g)), RX = (r, b) => as('nmr', X(r,'raf',b));
const N_ = (r, g) => as('nmn', U(r,'nasb',g)), NX = (r, b) => as('nmn', X(r,'nasb',b));
const J_ = (r, g) => as('nmj', U(r,'jarr',g)), JX = (r, b) => as('nmj', X(r,'jarr',b));

/* ---------- 1. Carte ---------- */
L31.schema = {
  h1:{fr:'La carte : tous les états du nom', ar:'الْخَرِيطَةُ: إِعْرَابُ الِاسْمِ'},
  prof:{fr:'Dernière carte. Tu connais déjà chaque branche : elle te dit <b>où le nom peut se trouver</b>, et quel état il prend à cette place.',
        ar:'هَذِهِ آخِرُ خَرِيطَةٍ، وَفِيهَا كُلُّ <b>مَوَاضِعِ الِاسْمِ</b> الَّتِي دَرَسْتَهَا، مَعَ حُكْمِ كُلِّ مَوْضِعٍ.'}
};
L31.tree = N('إِعْرَابُ الِاسْمِ','les états du nom','ism',I('Un nom déclinable a trois états possibles. Le جَزْمٌ n’existe que pour le verbe.','لِلِاسْمِ ثَلَاثَةُ أَحْكَامٍ، وَلَا يَدْخُلُهُ الْجَزْمُ.'),null,[
  N('الرَّفْعُ','sept places','raf',I('Le sujet du verbe, les piliers de la phrase nominale, et ce qui les suit.','يُرْفَعُ الِاسْمُ فِي سَبْعَةِ مَوَاضِعَ.'),null,[
    N('الْفَاعِلُ','le sujet du verbe',null,I('Leçon 7.','الدَّرْسُ ٧.'),[['جَاءَ نَصْرُ اللَّهِ','110:1']]),
    N('نَائِبُ الْفَاعِلِ','son remplaçant',null,I('Leçon 8. Le verbe est passif.','الدَّرْسُ ٨، وَالْفِعْلُ مَبْنِيٌّ لِلْمَجْهُولِ.'),[['كُتِبَ عَلَيْكُمُ الصِّيَامُ','2:183']]),
    N('الْمُبْتَدَأُ','celui dont on parle',null,I('Leçon 9.','الدَّرْسُ ٩.'),[['اللَّهُ الصَّمَدُ','112:2']]),
    N('الْخَبَرُ','ce qu’on en dit',null,I('Leçon 9.','الدَّرْسُ ٩.'),[['وَاللَّهُ غَفُورٌ','2:218']]),
    N('اسْمُ كَانَ','le nom de كَانَ',null,I('Leçon 10. Celui de ses sœurs aussi.','الدَّرْسُ ١٠، وَكَذَلِكَ اسْمُ أَخَوَاتِهَا.'),[['وَكَانَ اللَّهُ غَفُورًا','4:96']]),
    N('خَبَرُ إِنَّ','ce qu’on dit après إِنَّ',null,I('Leçon 11. Pareil avec ses sœurs.','الدَّرْسُ ١١، وَكَذَلِكَ خَبَرُ أَخَوَاتِهَا.'),[['إِنَّ اللَّهَ غَفُورٌ','2:173']]),
    N('تَابِعُ الْمَرْفُوعِ','ce qui suit un رَفْعٌ',null,I('Leçons 24 à 27 : il copie l’état du mot qu’il suit.','الدُّرُوسُ ٢٤-٢٧.'),[['قُرْآنٌ مَجِيدٌ','85:21']])
  ]),
  N('النَّصْبُ','tout le reste','nasb',I('La famille la plus nombreuse : ce qui complète la phrase.','يُنْصَبُ الِاسْمُ فِي مَوَاضِعَ كَثِيرَةٍ.'),null,[
    N('الْمَفَاعِيلُ الْخَمْسَةُ','les cinq compléments',null,I('Cinq questions sur l’action.','تُكَمِّلُ مَعْنَى الْفِعْلِ.'),null,[
      N('بِهِ','qui, quoi ?',null,I('Leçon 13. Les deux compléments de ظَنَّ (leçon 12) en font partie.','الدَّرْسُ ١٣، وَمِنْهُ مَفْعُولَا «ظَنَّ».'),[['خَلَقْنَا الْإِنْسَانَ','90:4']]),
      N('فِيهِ','quand, où ?',null,I('Leçon 14.','الدَّرْسُ ١٤.'),[['قُمِ اللَّيْلَ','73:2']]),
      N('لَهُ','pourquoi ?',null,I('Leçon 15.','الدَّرْسُ ١٥.'),[['حَذَرَ الْمَوْتِ','2:19']]),
      N('مَعَهُ','à côté de quoi ?',null,I('Leçon 16. « J’ai marché le long du fleuve. »','الدَّرْسُ ١٦.'),[['سِرْتُ وَالنَّهْرَ',null]]),
      N('الْمُطْلَقُ','l’écho du verbe',null,I('Leçon 17.','الدَّرْسُ ١٧.'),[['وَسَلِّمُوا تَسْلِيمًا','33:56']])
    ]),
    N('خَبَرُ كَانَ','ce qu’on dit après كَانَ',null,I('Leçon 10.','الدَّرْسُ ١٠.'),[['وَكَانَ اللَّهُ غَفُورًا','4:96']]),
    N('اسْمُ إِنَّ','le nom de إِنَّ',null,I('Leçon 11.','الدَّرْسُ ١١.'),[['إِنَّ اللَّهَ غَفُورٌ','2:173']]),
    N('الْحَالُ','l’état du moment',null,I('Leçon 18.','الدَّرْسُ ١٨.'),[['وَتَرَكُوكَ قَائِمًا','62:11']]),
    N('التَّمْيِيزُ','le mot qui lève le flou',null,I('Leçon 19.','الدَّرْسُ ١٩.'),[['أَحَدَ عَشَرَ كَوْكَبًا','12:4']]),
    N('الْمُسْتَثْنَى','le mot mis à part',null,I('Leçon 20. Dans la plupart des cas seulement.','الدَّرْسُ ٢٠، فِي أَكْثَرِ أَحْوَالِهِ.'),[['فَسَجَدُوا إِلَّا إِبْلِيسَ','2:34']]),
    N('الْمُنَادَى','celui qu’on appelle',null,I('Leçon 21. Parfois figé, « en position de نَصْبٌ » : يَا نُوحُ.','الدَّرْسُ ٢١، وَقَدْ يَكُونُ مَبْنِيًّا فِي مَحَلِّ نَصْبٍ.'),[['يَا أَهْلَ الْكِتَابِ','3:64']]),
    N('تَابِعُ الْمَنْصُوبِ','ce qui suit un نَصْبٌ',null,I('Leçons 24 à 27.','الدُّرُوسُ ٢٤-٢٧.'),[['الصِّرَاطَ الْمُسْتَقِيمَ','1:6']])
  ]),
  N('الْجَرُّ','trois places','jarr',I('Regarde le mot juste avant.','يُجَرُّ الِاسْمُ فِي ثَلَاثَةِ مَوَاضِعَ.'),null,[
    N('بَعْدَ حَرْفِ الْجَرِّ','après une préposition',null,I('Leçon 22.','الدَّرْسُ ٢٢.'),[['فِي الْحُطَمَةِ','104:4']]),
    N('الْمُضَافُ إِلَيْهِ','second nom d’une annexion',null,I('Leçon 23.','الدَّرْسُ ٢٣.'),[['لَيْلَةُ الْقَدْرِ','97:3']]),
    N('تَابِعُ الْمَجْرُورِ','ce qui suit un جَرٌّ',null,I('Leçons 24 à 27.','الدُّرُوسُ ٢٤-٢٧.'),[['فِي عِيشَةٍ رَاضِيَةٍ','101:7']])
  ])
]);

/* ---------- 2. Le prof ---------- */
/* Phrase animée : [[mots, 'S:V', couleur, étiquette], …] ; la référence vient du premier groupe */
const SENT = (ws, tr) => `<div class="sentence" lang="ar" dir="rtl">${ws.map((w,i)=>`<span class="w ${w[2]}" style="--i:${i}"><span class="w-ar">${w[0]}</span><span class="w-tag">${w[3]}</span></span>`).join('')}</div>
  <p class="trans">${T(`« ${tr} » `,'')}${refTag(ws[0][1])}</p>`;
/* Fiche d'exemple : [couleur, [texte, 'S:V' ou null], étiquette arabe, {fr, ar}] */
const ROWS = rows => `<div class="glue">${rows.map((r,i)=>`<div class="card ${r[0]}" style="padding:10px 14px;border-inline-start:4px solid var(--c)">
    <div class="glue-row" style="border:0;padding:0;justify-content:space-between;background:none"><span class="glue-whole" style="--i:${i}">${r[1][0]}</span><span class="chip">${ar(r[2])}</span></div>
    <p class="small" style="margin:4px 0 0">${L(r[3])} ${refTag(r[1][1])}</p></div>`).join('')}</div>`;
const chip = c => `<span class="chip ${CATS[c].col}">${ar(CATS[c].sar||CATS[c].ar)}</span>`;
L31.prof = [
  () => `${K2()}
    <h1>${T('Un nom, trois fins','اسْمٌ وَاحِدٌ وَثَلَاثَةُ أَحْكَامٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('« Les gens », trois fois. Le mot ne change pas, sa <b>place</b> change. Et sa fin suit sa place.','الْكَلِمَةُ وَاحِدَةٌ، وَلَكِنَّ <b>مَوْقِعَهَا</b> يَخْتَلِفُ، فَيَخْتَلِفُ آخِرُهَا.')}</p>
    </div>
    ${CARDS([['النَّاسُ','99:6',R('fail','damma')],['النَّاسَ','110:2',N_('maf','fatha')],['النَّاسِ','114:1',J_('mdf','kasra')]])}
    <p class="small">${T(`Dans l’ordre : ${ar('يَصْدُرُ النَّاسُ')}, « les gens sortiront » ; ${ar('وَرَأَيْتَ النَّاسَ')}, « et que tu vois les gens » ; ${ar('بِرَبِّ النَّاسِ')}, « le Seigneur des gens ».`,'«يَصْدُرُ النَّاسُ»، وَ«وَرَأَيْتَ النَّاسَ»، وَ«بِرَبِّ النَّاسِ».')}</p>
    <div class="note">${T('Cette leçon ne contient aucune règle nouvelle. Elle range tout ce que tu as appris sur le nom, de la leçon 7 à la leçon 27.','لَا قَاعِدَةَ جَدِيدَةً هُنَا، بَلْ نَجْمَعُ مَا سَبَقَ مِنَ الدَّرْسِ ٧ إِلَى الدَّرْسِ ٢٧.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Le رَفْعٌ : sept places','الرَّفْعُ: سَبْعَةُ مَوَاضِعَ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Retiens-les par paires : <b>deux</b> avec le verbe, <b>deux</b> dans la phrase nominale, <b>deux</b> avec كَانَ et إِنَّ. Et un suiveur.','اِحْفَظْهَا أَزْوَاجًا: <b>اثْنَانِ</b> مَعَ الْفِعْلِ، وَ<b>اثْنَانِ</b> فِي الْجُمْلَةِ الِاسْمِيَّةِ، وَ<b>اثْنَانِ</b> مَعَ النَّوَاسِخِ، ثُمَّ التَّابِعُ.')}</p>
    </div>
    <p class="step-label">${T('Avec le verbe','مَعَ الْفِعْلِ')}</p>
    ${ROWS([['raf',['وَانْشَقَّ الْقَمَرُ','54:1'],'فَاعِلٌ',{fr:'« Et <b>la lune</b> s’est fendue. »',ar:'الْفِعْلُ مَبْنِيٌّ لِلْمَعْلُومِ.'}],
            ['raf',['وَخُلِقَ الْإِنْسَانُ ضَعِيفًا','4:28'],'نَائِبُ فَاعِلٍ',{fr:'« <b>L’homme</b> a été créé faible. »',ar:'الْفِعْلُ مَبْنِيٌّ لِلْمَجْهُولِ.'}]])}
    <p class="step-label">${T('Dans la phrase nominale','فِي الْجُمْلَةِ الِاسْمِيَّةِ')}</p>
    ${ROWS([['raf',['اللَّهُ خَالِقُ كُلِّ شَيْءٍ','39:62'],'مُبْتَدَأٌ وَخَبَرٌ',{fr:'« <b>Allah</b> est <b>le Créateur</b> de toute chose. » Deux piliers, deux ḍammas.',ar:'كِلَاهُمَا مَرْفُوعٌ.'}]])}
    <p class="step-label">${T('Avec كَانَ et إِنَّ','مَعَ كَانَ وَإِنَّ')}</p>
    ${ROWS([['raf',['وَكَانَ الْإِنْسَانُ عَجُولًا','17:11'],'اسْمُ كَانَ',{fr:'« <b>L’homme</b> est toujours pressé. » Le premier pilier garde son رَفْعٌ.',ar:'بَقِيَ الْأَوَّلُ مَرْفُوعًا.'}],
            ['raf',['إِنَّ بَطْشَ رَبِّكَ لَشَدِيدٌ','85:12'],'خَبَرُ إِنَّ',{fr:'« La poigne de ton Seigneur est <b>dure</b>, vraiment. » Cette fois, c’est le second.',ar:'بَقِيَ الثَّانِي مَرْفُوعًا.'}]])}
    <p class="step-label">${T('Le suiveur','التَّابِعُ')}</p>
    ${ROWS([['raf',['فِيهَا عَيْنٌ جَارِيَةٌ','88:12'],'نَعْتٌ',{fr:'« Il s’y trouve une source <b>qui coule</b>. » Il copie la ḍamma de عَيْنٌ.',ar:'تَبِعَ «عَيْنٌ» فِي الرَّفْعِ.'}]])}${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Le جَرٌّ : trois places','الْجَرُّ: ثَلَاثَةُ مَوَاضِعَ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('C’est l’état le plus facile à trouver : regarde <b>le mot juste avant</b>.','هُوَ أَسْهَلُهَا: اُنْظُرْ إِلَى <b>مَا قَبْلَ الِاسْمِ</b> مُبَاشَرَةً.')}</p>
    </div>
    ${ROWS([['jarr',['عَنِ النَّبَإِ الْعَظِيمِ','78:2'],'بَعْدَ حَرْفٍ',{fr:'« Au sujet de <b>la nouvelle</b> immense. » Une préposition le précède.',ar:'سَبَقَهُ حَرْفُ جَرٍّ.'}],
            ['jarr',['مَالِكِ يَوْمِ الدِّينِ','1:4'],'مُضَافٌ إِلَيْهِ',{fr:'« Maître <b>du Jour de la Rétribution</b>. » Deux annexions de suite.',ar:'إِضَافَتَانِ مُتَتَابِعَتَانِ.'}],
            ['jarr',['فَهُوَ فِي عِيشَةٍ رَاضِيَةٍ','101:7'],'تَابِعٌ',{fr:'« Il sera dans une vie <b>agréable</b>. » L’adjectif copie la kasra de عِيشَةٍ.',ar:'نَعْتٌ تَبِعَ مَنْعُوتَهُ.'}]])}
    <div class="note">${T(`${ar('بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ')} (1:1) réunit les trois : ${ar('اسْمِ')} suit ${ar('بِـ')}, le nom d’Allah le complète, et les deux mots suivants copient son état.`,'اِجْتَمَعَتِ الثَّلَاثَةُ فِي الْبَسْمَلَةِ: «اسْمِ» مَجْرُورٌ بِالْبَاءِ، وَلَفْظُ الْجَلَالَةِ مُضَافٌ إِلَيْهِ، وَمَا بَعْدَهُ تَابِعٌ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Le نَصْبٌ, d’abord les cinq','النَّصْبُ: الْمَفَاعِيلُ الْخَمْسَةُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Cinq noms répondent à cinq <b>questions sur l’action</b>. Pose la question au verbe, tu auras le rôle.','خَمْسَةُ أَسْمَاءٍ تُجِيبُ عَنْ خَمْسَةِ <b>أَسْئِلَةٍ عَنِ الْفِعْلِ</b>.')}</p>
    </div>
    ${ROWS([['nasb',['لَقَدْ خَلَقْنَا الْإِنْسَانَ','90:4'],'مَفْعُولٌ بِهِ',{fr:'<b>Qui, quoi ?</b> « Nous avons créé l’homme. »',ar:'مَاذَا وَقَعَ عَلَيْهِ الْفِعْلُ؟'}],
            ['nak',['دَعَوْتُ قَوْمِي لَيْلًا وَنَهَارًا','71:5'],'مَفْعُولٌ فِيهِ',{fr:'<b>Quand, où ?</b> « J’ai appelé mon peuple nuit et jour. »',ar:'مَتَى أَوْ أَيْنَ؟'}],
            ['zah',['خَرَجُوا مِنْ دِيَارِهِمْ وَهُمْ أُلُوفٌ حَذَرَ الْمَوْتِ','2:243'],'مَفْعُولٌ لَهُ',{fr:'<b>Pourquoi ?</b> « Ils sortirent de chez eux par milliers, par peur de la mort. »',ar:'لِمَاذَا؟'}],
            ['muq',['سِرْتُ وَالنَّهْرَ',null],'مَفْعُولٌ مَعَهُ',{fr:'<b>À côté de quoi ?</b> « J’ai marché le long du fleuve. »',ar:'مَعَ أَيِّ شَيْءٍ؟'}],
            ['far',['وَكَلَّمَ اللَّهُ مُوسَىٰ تَكْلِيمًا','4:164'],'مَفْعُولٌ مُطْلَقٌ',{fr:'<b>L’écho du verbe.</b> « Allah a réellement parlé à Moïse. »',ar:'مَصْدَرٌ مِنْ لَفْظِ الْفِعْلِ.'}]])}
    <div class="note">${T('Le compagnon de l’action est illustré par une phrase d’école : dans le Coran, les exemples de ce rôle sont discutés (leçon 16).','مِثَالُ الْمَفْعُولِ مَعَهُ مَصْنُوعٌ، لِأَنَّ شَوَاهِدَهُ فِي الْقُرْآنِ فِيهَا خِلَافٌ (الدَّرْسُ ١٦).')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Le نَصْبٌ, la suite','النَّصْبُ: بَقِيَّةُ الْمَوَاضِعِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Deux <b>piliers</b> que كَانَ ou إِنَّ a transformés, quatre noms qui <b>précisent</b>, et le suiveur.','<b>رُكْنَانِ</b> غَيَّرَهُمَا النَّاسِخُ، وَأَرْبَعَةُ أَسْمَاءٍ <b>تُكَمِّلُ</b> الْمَعْنَى، ثُمَّ التَّابِعُ.')}</p>
    </div>
    ${ROWS([['nasb',['وَكَانَ الْإِنْسَانُ عَجُولًا','17:11'],'خَبَرُ كَانَ',{fr:'« L’homme est toujours <b>pressé</b>. »',ar:'نُصِبَ الرُّكْنُ الثَّانِي.'}],
            ['nasb',['إِنَّ الْمُتَّقِينَ فِي جَنَّاتٍ وَعُيُونٍ','15:45'],'اسْمُ إِنَّ',{fr:'« <b>Les pieux</b> seront parmi des jardins et des sources. » Le signe est le ي.',ar:'نُصِبَ الرُّكْنُ الْأَوَّلُ بِالْيَاءِ.'}],
            ['nak',['فَخَرَجَ مِنْهَا خَائِفًا','28:21'],'حَالٌ',{fr:'<b>Dans quel état ?</b> « Il en sortit, craintif. »',ar:'كَيْفَ خَرَجَ؟'}],
            ['zah',['رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا','12:4'],'تَمْيِيزٌ',{fr:'<b>Onze quoi ?</b> « J’ai vu onze astres. »',ar:'أَحَدَ عَشَرَ مَاذَا؟'}],
            ['zah',['فَشَرِبُوا مِنْهُ إِلَّا قَلِيلًا مِنْهُمْ','2:249'],'مُسْتَثْنًى',{fr:'<b>Sauf qui ?</b> « Ils en burent, sauf un petit nombre d’entre eux. »',ar:'مَنِ الَّذِي أُخْرِجَ مِنَ الْحُكْمِ؟'}],
            ['mar',['قُلْ يَا أَهْلَ الْكِتَابِ','3:64'],'مُنَادًى',{fr:'<b>Qui appelle-t-on ?</b> « Dis : ô gens du Livre ! »',ar:'مَنِ الَّذِي نُودِيَ؟'}],
            ['nasb',['اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ','1:6'],'تَابِعٌ',{fr:'« Guide-nous sur le chemin <b>droit</b>. » Il copie la fatḥa.',ar:'نَعْتٌ لِمَنْصُوبٍ.'}]])}
    <div class="note">${T(`Deux nuances. Le mot mis à part n’est pas toujours au ${ar('نَصْبٌ')} : dans ${ar('مَا فَعَلُوهُ إِلَّا قَلِيلٌ مِنْهُمْ')} (4:66), la phrase est niée. Et l’appelé peut être figé : ${ar('يَا نُوحُ')} (11:46).`,'تَنْبِيهَانِ: لَا يُنْصَبُ الْمُسْتَثْنَى دَائِمًا، نَحْوُ «مَا فَعَلُوهُ إِلَّا قَلِيلٌ مِنْهُمْ». وَقَدْ يُبْنَى الْمُنَادَى، نَحْوُ «يَا نُوحُ».')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Une phrase, quatre habits','جُمْلَةٌ وَاحِدَةٌ فِي أَرْبَعِ صُوَرٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Deux mêmes piliers, « Allah » et « Pardonneur ». Regarde ce que fait <b>le mot placé devant</b>.','الرُّكْنَانِ هُمَا هُمَا، فَانْظُرْ إِلَى أَثَرِ <b>مَا دَخَلَ عَلَيْهِمَا</b>.')}</p>
    </div>
    ${SENT([['وَاللَّهُ','2:218','raf','مُبْتَدَأٌ'],['غَفُورٌ','2:218','raf','خَبَرٌ']],'Et Allah est Pardonneur…')}
    ${SENT([['وَكَانَ','4:96','oth','نَاسِخٌ'],['اللَّهُ','4:96','raf','اسْمُ كَانَ'],['غَفُورًا','4:96','nasb','خَبَرُ كَانَ']],'Et Allah est toujours Pardonneur…')}
    ${SENT([['إِنَّ','2:173','oth','نَاسِخٌ'],['اللَّهَ','2:173','nasb','اسْمُ إِنَّ'],['غَفُورٌ','2:173','raf','خَبَرُ إِنَّ']],'Certes, Allah est Pardonneur…')}
    ${SENT([['يَجِدِ','4:110','oth','نَاسِخٌ'],['اللَّهَ','4:110','nasb','مَفْعُولٌ أَوَّلُ'],['غَفُورًا','4:110','nasb','مَفْعُولٌ ثَانٍ']],'… il trouvera Allah Pardonneur…')}
    <div class="note">${T('Rien devant : deux رَفْعٌ. كَانَ change le second. إِنَّ change le premier. La famille de ظَنَّ change les deux. Le livre donne les listes ; ce tableau les rapproche.','بِلَا نَاسِخٍ: رَفْعَانِ. وَ«كَانَ» تَنْصِبُ الثَّانِيَ، وَ«إِنَّ» تَنْصِبُ الْأَوَّلَ، وَ«ظَنَّ» وَأَخَوَاتُهَا تَنْصِبُهُمَا.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('La fin ne dit pas tout','الْعَلَامَةُ وَحْدَهَا لَا تَكْفِي')}</h1>
    <div class="prof">${PROF()}
      <p>${T('La fatḥa n’est pas le seul signe du نَصْبٌ, et la kasra ne veut pas toujours dire جَرٌّ. Cherche d’abord <b>la place</b>, puis vérifie avec le signe.','حَدِّدِ <b>الْمَوْقِعَ</b> أَوَّلًا، ثُمَّ انْظُرْ إِلَى الْعَلَامَةِ.')}</p>
    </div>
    ${ROWS([['nasb',['إِنَّ الْحَسَنَاتِ يُذْهِبْنَ السَّيِّئَاتِ','11:114'],'نَصْبٌ بِالْكَسْرَةِ',{fr:'« Les bonnes actions effacent les mauvaises. » Deux kasras, deux نَصْبٌ : pluriels en ـَات.',ar:'جَمْعُ مُؤَنَّثٍ سَالِمٌ.'}],
            ['jarr',['وَعَهِدْنَا إِلَىٰ إِبْرَاهِيمَ','2:125'],'جَرٌّ بِالْفَتْحَةِ',{fr:'« Nous avons confié à Abraham… » Une fatḥa, mais إِلَىٰ est là : جَرٌّ.',ar:'مَمْنُوعٌ مِنَ الصَّرْفِ.'}],
            ['raf',['قَالَ أَبُوهُمْ','12:94'],'رَفْعٌ بِالْوَاوِ',{fr:'« Leur père dit… » Le و est le signe des cinq noms.',ar:'مِنَ الْأَسْمَاءِ الْخَمْسَةِ.'}],
            ['mab',['هَٰذَا يَوْمُ الْفَصْلِ','77:38'],'فِي مَحَلِّ رَفْعٍ',{fr:'« Voici le Jour de la Décision. » هَٰذَا est figé : on dit « en position de رَفْعٌ », comme مُبْتَدَأٌ.',ar:'اسْمُ الْإِشَارَةِ مَبْنِيٌّ، وَهُوَ مُبْتَدَأٌ.'}]])}
    <p class="step-label">${T('Même fin, deux rôles','عَلَامَةٌ وَاحِدَةٌ وَمَوْقِعَانِ')}</p>
    ${ROWS([['nasb',['وَجَعَلْنَا اللَّيْلَ لِبَاسًا','78:10'],'مَفْعُولٌ بِهِ',{fr:'« Nous avons fait <b>de la nuit</b> un vêtement. » On agit sur elle.',ar:'وَقَعَ عَلَيْهِ الْفِعْلُ.'}],
            ['nak',['قُمِ اللَّيْلَ إِلَّا قَلِيلًا','73:2'],'مَفْعُولٌ فِيهِ',{fr:'« Veille <b>la nuit</b>, sauf une petite partie. » Elle dit quand.',ar:'وَقَعَ فِيهِ الْفِعْلُ.'}]])}
    <div class="note">${T('Cet écran complète le livre, à partir des leçons 3, 5 et 14.','وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('La méthode en trois questions','الطَّرِيقَةُ فِي ثَلَاثَةِ أَسْئِلَةٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Devant n’importe quel nom, pose ces questions <b>dans cet ordre</b>. La première réponse « oui » te donne l’état.','أَمَامَ كُلِّ اسْمٍ اسْأَلْ هَذِهِ الْأَسْئِلَةَ <b>بِالتَّرْتِيبِ</b>، وَقِفْ عِنْدَ أَوَّلِ «نَعَمْ».')}</p>
    </div>
    <div class="card">
      <p style="margin:0 0 8px">${T('<b>1. Est-ce un suiveur ?</b> Adjectif, mot relié, renfort ou remplaçant : il copie l’état du mot d’avant.','<b>١. أَهُوَ تَابِعٌ؟</b> نَعْتٌ، أَوْ مَعْطُوفٌ، أَوْ تَوْكِيدٌ، أَوْ بَدَلٌ: فَلَهُ حُكْمُ مَتْبُوعِهِ.')}</p>
      <p style="margin:0 0 8px">${T('<b>2. Y a-t-il devant lui une préposition, ou un nom qu’il complète ?</b> C’est un جَرٌّ.','<b>٢. أَقَبْلَهُ حَرْفُ جَرٍّ أَوْ مُضَافٌ؟</b> فَهُوَ مَجْرُورٌ.')}</p>
      <p style="margin:0">${T('<b>3. Est-ce l’un des six autres رَفْعٌ ?</b> Sujet, remplaçant, مُبْتَدَأٌ, خَبَرٌ, nom de كَانَ, خَبَرٌ de إِنَّ. Sinon, c’est un نَصْبٌ : cherche à quelle question il répond.','<b>٣. أَهُوَ مِنَ الْمَرْفُوعَاتِ السِّتَّةِ؟</b> وَإِلَّا فَهُوَ مَنْصُوبٌ، فَابْحَثْ عَنْ مَوْقِعِهِ.')}</p>
    </div>
    <p class="step-label">${T('Essai sur un verset','تَطْبِيقٌ')}</p>
    ${CARDS([['نَصْرُ','110:1',R('fail','damma')],['اللَّهِ','110:1',J_('mdf','kasra')],['وَالْفَتْحُ','110:1',R('atf','damma')]])}
    <p class="small">${T(`${ar('إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ')}, « quand viennent le secours d’Allah et la victoire ». Un sujet, un complément du nom, un suiveur.`,'«إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ»: فَاعِلٌ، ثُمَّ مُضَافٌ إِلَيْهِ، ثُمَّ مَعْطُوفٌ.')}</p>
    <div class="note">${T('Cette méthode est un ajout au livre. Elle couvre les places étudiées dans ce parcours ; un livre plus avancé en ajoutera quelques autres.','هَذِهِ الطَّرِيقَةُ زِيَادَةٌ عَلَى الْكِتَابِ، وَهِيَ تَشْمَلُ الْمَوَاضِعَ الَّتِي دَرَسْتَهَا.')}</div>${REPLAY()}`
];

/* ---------- 3. Laboratoire ----------
   Atelier 1 : t = noms à analyser l'un après l'autre ; i place, e état, o rôles proposés (le bon en premier, mélangés par rot).
   Atelier 2, phrases d'école : a, z = avant et après le trou ; f = trois formes, g = la bonne ; o = rôles, le bon en premier.
   Atelier 3 : a, b = deux passages, n place du mot coloré, r son rôle ; o = rôles proposés pour les deux. */
const GUIDE = [
  {k:'tap', ref:'110:1', words:['إِذَا','جَاءَ','نَصْرُ','اللَّهِ','وَالْفَتْحُ'], t:[{i:2,e:'raf',o:['fail','naib','mubt','iskk']},{i:3,e:'jarr',o:['mdfi','zmaj','nat','matf']},{i:4,e:'raf',o:['matf','nat','khab','naib']}], fr:'« Quand viennent le secours d’Allah et la victoire. »', arr:'فَاعِلٌ، ثُمَّ مُضَافٌ إِلَيْهِ، ثُمَّ مَعْطُوفٌ عَلَى «نَصْرُ».'},
  {k:'tap', ref:'100:6', words:['إِنَّ','الْإِنْسَانَ','لِرَبِّهِ','لَكَنُودٌ'], t:[{i:1,e:'nasb',o:['isii','mafb','khk','mnd']},{i:2,e:'jarr',o:['zmaj','mdfi','nat','bdal']},{i:3,e:'raf',o:['khii','khab','fail','mubt']}], fr:'« L’homme est vraiment ingrat envers son Seigneur. » Les trois états dans un seul verset.', arr:'اِجْتَمَعَتِ الْأَحْكَامُ الثَّلَاثَةُ فِي آيَةٍ وَاحِدَةٍ.'},
  {k:'tap', ref:'4:96', words:['وَكَانَ','اللَّهُ','غَفُورًا','رَحِيمًا'], t:[{i:1,e:'raf',o:['iskk','fail','mubt','naib']},{i:2,e:'nasb',o:['khk','hal','mafb','tmy']}], fr:'« Et Allah est toujours Pardonneur, Miséricordieux. » رَحِيمًا est un second خَبَرٌ, ou un adjectif selon d’autres.', arr:'«رَحِيمًا» خَبَرٌ ثَانٍ، وَقِيلَ: نَعْتٌ.'},
  {k:'tap', ref:'4:164', words:['وَكَلَّمَ','اللَّهُ','مُوسَىٰ','تَكْلِيمًا'], t:[{i:1,e:'raf',o:['fail','naib','iskk','mubt']},{i:2,e:'nasb',o:['mafb','mnd','hal','mtl']},{i:3,e:'nasb',o:['mtl','mafb','hal','mfl']}], fr:'« Allah a réellement parlé à Moïse. » La fatḥa de مُوسَىٰ est supposée : c’est sa place qui te renseigne.', arr:'فَتْحَةُ «مُوسَىٰ» مُقَدَّرَةٌ، وَالْمَوْقِعُ هُوَ الدَّلِيلُ.'},
  {k:'tap', ref:'3:185', words:['كُلُّ','نَفْسٍ','ذَائِقَةُ','الْمَوْتِ'], t:[{i:0,e:'raf',o:['mubt','fail','khab','iskk']},{i:1,e:'jarr',o:['mdfi','zmaj','nat','tkd']},{i:2,e:'raf',o:['khab','khii','nat','fail']},{i:3,e:'jarr',o:['mdfi','zmaj','matf','nat']}], fr:'« Toute âme goûtera la mort. » Deux piliers, chacun avec son complément.', arr:'رُكْنَانِ، وَلِكُلٍّ مِنْهُمَا مُضَافٌ إِلَيْهِ.'},
  {k:'tap', ref:'7:142', words:['وَوَاعَدْنَا','مُوسَىٰ','ثَلَاثِينَ','لَيْلَةً'], t:[{i:1,e:'nasb',o:['mafb','mnd','hal','mffi']},{i:3,e:'nasb',o:['tmy','hal','mfl','mafb']}], fr:'« Nous avons fixé à Moïse trente nuits. » Trente quoi ? لَيْلَةً.', arr:'«لَيْلَةً» تُمَيِّزُ الْعَدَدَ.'},
  {k:'tap', ref:'1:6', words:['اهْدِنَا','الصِّرَاطَ','الْمُسْتَقِيمَ'], t:[{i:1,e:'nasb',o:['mafb','hal','mffi','mnd']},{i:2,e:'nasb',o:['nat','matf','tkd','hal']}], fr:'« Guide-nous sur le chemin droit. » Le complément, puis l’adjectif qui le copie.', arr:'مَفْعُولٌ بِهِ ثَانٍ، ثُمَّ نَعْتُهُ.'},
  {k:'tap', ref:'56:5', words:['وَبُسَّتِ','الْجِبَالُ','بَسًّا'], t:[{i:1,e:'raf',o:['naib','fail','mubt','iskk']},{i:2,e:'nasb',o:['mtl','hal','mafb','tmy']}], fr:'« Et que les montagnes seront réduites en miettes. » Verbe passif, puis son écho.', arr:'الْفِعْلُ مَبْنِيٌّ لِلْمَجْهُولِ، وَ«بَسًّا» مَصْدَرُهُ.'},
  {k:'tap', ref:'110:2', words:['وَرَأَيْتَ','النَّاسَ','يَدْخُلُونَ','فِي','دِينِ','اللَّهِ','أَفْوَاجًا'], t:[{i:1,e:'nasb',o:['mafb','mnd','isii','hal']},{i:4,e:'jarr',o:['zmaj','mdfi','nat','matf']},{i:5,e:'jarr',o:['mdfi','zmaj','nat','bdal']},{i:6,e:'nasb',o:['hal','mafb','mtl','tmy']}], fr:'« Et que tu vois les gens entrer en foule dans la religion d’Allah. » Quatre noms, quatre places.', arr:'أَرْبَعَةُ أَسْمَاءٍ فِي أَرْبَعَةِ مَوَاضِعَ.'}
];
const FORM = [
  {a:'حَضَرَ', z:'الدَّرْسَ', f:['أَخُوكَ','أَخَاكَ','أَخِيكَ'], g:0, e:'raf', o:['fail','mafb','mubt','naib'], go:'Ton frère a assisté au cours.', fr:'Il fait l’action. Pour les cinq noms, le رَفْعٌ se voit au و.', arr:'فَاعِلٌ مَرْفُوعٌ بِالْوَاوِ.'},
  {a:'إِنَّ', z:'فِي الْحَدِيقَةِ', f:['الْوَلَدُ','الْوَلَدَ','الْوَلَدِ'], g:1, e:'nasb', o:['isii','mafb','mubt','khk'], go:'L’enfant est bien dans le jardin.', fr:'إِنَّ met le premier pilier au نَصْبٌ.', arr:'«إِنَّ» تَنْصِبُ الْأَوَّلَ.'},
  {a:'كَانَ الْمُهَنْدِسُونَ', z:'', f:['مَشْغُولُونَ','مَشْغُولَانِ','مَشْغُولِينَ'], g:2, e:'nasb', o:['khk','khab','hal','nat'], go:'Les ingénieurs étaient occupés.', fr:'كَانَ met le second pilier au نَصْبٌ : le و du pluriel devient ي.', arr:'خَبَرُ «كَانَ» مَنْصُوبٌ بِالْيَاءِ.'},
  {a:'وَجَدْتُ مِفْتَاحَ', z:'', f:['الْجَارُ','الْجَارِ','الْجَارَ'], g:1, e:'jarr', o:['mdfi','zmaj','nat','mafb'], go:'J’ai trouvé la clé du voisin.', fr:'La clé de qui ? Second nom d’une annexion.', arr:'مُضَافٌ إِلَيْهِ.'},
  {a:'سَلَّمْتُ عَلَى', z:'', f:['الضَّيْفَانِ','الضُّيُوفُ','الضَّيْفَيْنِ'], g:2, e:'jarr', o:['zmaj','mdfi','mafb','matf'], go:'J’ai salué les deux invités.', fr:'Après عَلَى, le duel prend un ي.', arr:'مُثَنًّى مَجْرُورٌ بِالْيَاءِ.'},
  {a:'شَكَرَ الْمُدِيرُ', z:'', f:['الْمُوَظَّفَاتِ','الْمُوَظَّفَاتَ','الْمُوَظَّفَاتُ'], g:0, e:'nasb', o:['mafb','zmaj','mdfi','fail'], go:'Le directeur a remercié les employées.', fr:'Elles reçoivent l’action : نَصْبٌ. Mais un pluriel en ـَات le montre par une kasra.', arr:'مَفْعُولٌ بِهِ مَنْصُوبٌ بِالْكَسْرَةِ.'},
  {a:'فُتِحَ', z:'صَبَاحًا', f:['الْمَتْجَرَ','الْمَتْجَرُ','الْمَتْجَرِ'], g:1, e:'raf', o:['naib','fail','mafb','mubt'], go:'Le magasin a été ouvert le matin.', fr:'Verbe passif : on ne dit pas qui ouvre, le magasin prend la place du sujet.', arr:'نَائِبُ فَاعِلٍ، لِأَنَّ الْفِعْلَ مَبْنِيٌّ لِلْمَجْهُولِ.'},
  {a:'فِي الْحَافِلَةِ عِشْرُونَ', z:'', f:['رَاكِبٌ','رَاكِبٍ','رَاكِبًا'], g:2, e:'nasb', o:['tmy','hal','mafb','nat'], go:'Dans le bus, il y a vingt passagers.', fr:'Vingt quoi ? Le mot qui lève le flou est au singulier et au نَصْبٌ.', arr:'تَمْيِيزُ الْعَدَدِ مُفْرَدٌ مَنْصُوبٌ.'},
  {a:'وَصَلَ الْمُسَافِرُونَ إِلَّا', z:'', f:['وَاحِدًا','وَاحِدٌ','وَاحِدٍ'], g:0, e:'nasb', o:['mst','hal','tmy','bdal'], go:'Les voyageurs sont arrivés, sauf un.', fr:'Le groupe est nommé et la phrase n’est pas niée : le نَصْبٌ est obligatoire.', arr:'الِاسْتِثْنَاءُ تَامٌّ مُثْبَتٌ.'}
];
const DUO = [
  {a:{k:'tap', ref:'78:10', words:['وَجَعَلْنَا','اللَّيْلَ','لِبَاسًا'], n:1, r:'mafb'}, b:{k:'tap', ref:'73:2', words:['قُمِ','اللَّيْلَ','إِلَّا','قَلِيلًا'], n:1, r:'mffi'}, o:['mafb','mffi','mst','hal'], fr:'« Nous avons fait de la nuit un vêtement », puis « veille la nuit, sauf une petite partie ». La nuit subit l’action, puis elle dit quand.', arr:'وَقَعَ الْفِعْلُ عَلَى الْأَوَّلِ، وَوَقَعَ فِي الثَّانِي.'},
  {a:{k:'tap', ref:'99:3', words:['وَقَالَ','الْإِنْسَانُ','مَا','لَهَا'], n:1, r:'fail'}, b:{k:'tap', ref:'4:28', words:['وَخُلِقَ','الْإِنْسَانُ','ضَعِيفًا'], n:1, r:'naib'}, o:['naib','mubt','fail','iskk'], fr:'« Et l’homme dira : qu’a-t-elle ? », puis « l’homme a été créé faible ». Le second verbe est passif.', arr:'الْفِعْلُ الْأَوَّلُ مَعْلُومٌ، وَالثَّانِي مَجْهُولٌ.'},
  {a:{k:'tap', ref:'2:218', words:['وَاللَّهُ','غَفُورٌ'], n:1, r:'khab'}, b:{k:'tap', ref:'2:173', words:['إِنَّ','اللَّهَ','غَفُورٌ'], n:2, r:'khii'}, o:['khii','khab','nat','khk'], fr:'« Et Allah est Pardonneur », puis « certes, Allah est Pardonneur ». Même ḍamma, mais le second dépend de إِنَّ.', arr:'الثَّانِي خَبَرُ «إِنَّ».'},
  {a:{k:'tap', ref:'32:16', words:['يَدْعُونَ','رَبَّهُمْ','خَوْفًا','وَطَمَعًا'], n:1, r:'mafb'}, b:{k:'tap', ref:'2:201', words:['رَبَّنَا','آتِنَا','فِي','الدُّنْيَا','حَسَنَةً'], n:0, r:'mnd'}, o:['mfl','mnd','mafb','isii'], fr:'« Ils invoquent leur Seigneur, par crainte et par espoir », puis « notre Seigneur, donne-nous un bien ici-bas ». On L’invoque, puis on L’appelle.', arr:'الثَّانِي مُنَادًى حُذِفَ حَرْفُ نِدَائِهِ.'},
  {a:{k:'tap', ref:'2:8', words:['آمَنَّا','بِاللَّهِ'], n:1, r:'zmaj'}, b:{k:'tap', ref:'110:1', words:['جَاءَ','نَصْرُ','اللَّهِ'], n:2, r:'mdfi'}, o:['mdfi','nat','zmaj','matf'], fr:'« Nous croyons en Allah », puis « vient le secours d’Allah ». Deux kasras : une préposition, puis une annexion.', arr:'الْأَوَّلُ مَجْرُورٌ بِالْبَاءِ، وَالثَّانِي بِالْإِضَافَةِ.'},
  {a:{k:'tap', ref:'54:1', words:['وَانْشَقَّ','الْقَمَرُ'], n:1, r:'fail'}, b:{k:'tap', ref:'75:9', words:['وَجُمِعَ','الشَّمْسُ','وَالْقَمَرُ'], n:2, r:'matf'}, o:['matf','fail','naib','mubt'], fr:'« Et la lune s’est fendue », puis « et que le soleil et la lune seront réunis ». La seconde fois, elle est reliée au remplaçant du sujet.', arr:'الثَّانِي مَعْطُوفٌ عَلَى نَائِبِ الْفَاعِلِ.'},
  {a:{k:'tap', ref:'23:18', words:['وَأَنْزَلْنَا','مِنَ','السَّمَاءِ','مَاءً'], n:3, r:'mafb'}, b:{k:'tap', ref:'19:31', words:['مَا','دُمْتُ','حَيًّا'], n:2, r:'khk'}, o:['khk','hal','mafb','tmy'], fr:'« Nous avons fait descendre du ciel une eau », puis « tant que je serai vivant ». Deux mots différents, la même fin : دَامَ est une sœur de كَانَ.', arr:'الثَّانِي خَبَرُ «مَا دَامَ»، وَهِيَ مِنْ أَخَوَاتِ «كَانَ».'}
];
const STATES = SETS.fnetat;
/* Mélange fixe des rôles proposés, pour que le bon ne soit pas toujours en tête */
const rot = (o, k) => o.slice(k % o.length).concat(o.slice(0, k % o.length));
if (saved.lab31){ L31.ui.lab.sk = saved.lab31.sk || {}; L31.ui.lab.st = saved.lab31.st || {}; L31.ui.lab.la = saved.lab31.la || {}; }
const keep = d => { saved.lab31 = {sk:d.sk, st:d.st, la:d.la}; persist(); };
const picker = (n, cur, done, attr) => `<div class="word-pick small5" role="group">${[...Array(n).keys()].map(i=>`<button type="button" ${attr}="${i}" class="${i===cur?'on':''} ${done[i]?'found':''}" aria-label="${T('Passage','الْمَقْطَعُ')} ${AN(i+1)}">${AN(i+1)}</button>`).join('')}</div>`;
const count = (o, n) => `<p class="step-label">${T(`${Object.keys(o).length} / ${n} réussis`,`${AN(Object.keys(o).length)} / ${AN(n)}`)}</p>`;
const nextBtn = () => `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l31next="1">${T('Suivant','التَّالِي')}</button></div>`;
const optBtn = (id, a, fr, d) => `<button type="button" data-l31a="${id}" class="${d.bad===id?'wrong':''}"><span lang="ar">${a}</span>${fr?T(`<small>${fr}</small>`,''):''}</button>`;
const ask = (d, hint, q) => `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(hint)}` : L(q)}</p>`;
const msg = w => `<div class="lab-msg">${T(w.fr, w.arr)}</div>`;
const catBtns = (ks, d) => `<div class="signs ${ks.length===3?'':'c2'}" role="group">${ks.map(k=>optBtn(k, CATS[k].sar||CATS[k].ar, CATS[k].sfr||CATS[k].fr, d)).join('')}</div>`;
const HSTATE = {fr:'Regarde d’abord sa place : qu’y a-t-il juste avant lui ?', ar:'اُنْظُرْ إِلَى مَوْقِعِهَا: مَا الَّذِي قَبْلَهَا؟'};
const QROLE = {fr:'Quel est son rôle ?', ar:'وَمَا مَوْقِعُهَا؟'}, HROLE = {fr:'À quelle question répond-il ? Relis toute la phrase.', ar:'عَنْ أَيِّ سُؤَالٍ تُجِيبُ؟ أَعِدْ قِرَاءَةَ الْجُمْلَةِ.'};
/* Atelier 1 */
const steps1 = w => w.t.length * 2;
const labGuide = d => {
  const w = GUIDE[d.k], full = d.n===steps1(w), cur = full ? null : w.t[d.n>>1], role = d.n%2;
  const seen = w.t.filter((x,j)=>d.n>j*2);
  const cls = i => { const x = seen.find(y=>y.i===i); return x ? `on ${x.e}` : cur && cur.i===i ? 'on oth' : ''; };
  return `${picker(GUIDE.length, d.k, d.sk, 'data-l31k')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" disabled class="${cls(i)}">${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${w.t.map((x,j)=> d.n>j*2 ? `<div style="margin-top:6px">${ar(w.words[x.i])} ${chip(x.e)} ${d.n>j*2+1 ? `<span class="chip ${CATS[x.e].col}">${ar(CATS[x.o[0]].sar||CATS[x.o[0]].ar)}</span>` : ''}</div>` : '').join('')}
      ${full ? msg(w) : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, role?HROLE:HSTATE, role ? QROLE : {fr:`${ar(w.words[cur.i])} : quel est son état ?`, ar:`مَا حُكْمُ «${w.words[cur.i]}»؟`})}${role ? catBtns(rot(cur.o, d.k+(d.n>>1)+1), d) : catBtns(STATES, d)}`}
    ${count(d.sk, GUIDE.length)}`;
};
/* Atelier 2 */
const labForm = d => {
  const w = FORM[d.w], full = d.n===2;
  const slot = `<b class="${d.n>0?w.e:'oth'}" style="color:var(--c)">${d.n>0 ? w.f[w.g] : '…'}</b>`;
  return `${picker(FORM.length, d.w, d.st, 'data-l31w')}
    <div class="lab-tile small5" id="tile">
      <p class="lab-word" lang="ar" dir="rtl" style="font-size:26px;margin:0">${w.a} ${slot}${w.z ? ' '+w.z : ''}</p>
      <p class="small" style="margin:2px 0 0">${T(`« ${w.go} » `,'')}${refTag(null)}</p>
      ${full ? `<div style="margin-top:6px">${chip(w.e)} <span class="chip ${CATS[w.e].col}">${ar(CATS[w.o[0]].sar||CATS[w.o[0]].ar)}</span></div>${msg(w)}` : ''}
    </div>
    ${full ? nextBtn() : d.n===0 ? `${ask(d, {fr:'Qu’est-ce qui commande cette place : le verbe, une préposition, un nom, كَانَ ou إِنَّ ?', ar:'مَا الَّذِي يَعْمَلُ فِي هَذَا الْمَوْضِعِ؟'}, {fr:'Quelle forme va dans le trou ?', ar:'مَا الصُّورَةُ الصَّحِيحَةُ؟'})}<div class="signs" role="group">${w.f.map((x,i)=>optBtn(String(i), x, '', d)).join('')}</div>`
      : `${ask(d, HROLE, QROLE)}${catBtns(rot(w.o, d.w+1), d)}`}
    ${count(d.st, FORM.length)}`;
};
/* Atelier 3 */
const labDuo = d => {
  const w = DUO[d.x], full = d.n===2;
  const tile = (p, j) => { const known = d.n>j, on = known ? CATS[p.r].col : 'oth';
    return `<div class="tap-words enq">${p.words.map((x,i)=>`<button type="button" lang="ar" disabled class="${i===p.n?`on ${on}`:''}">${x}</button>`).join('')}</div>
      <div><b class="small">${AN(j+1)}.</b> ${refTag(p.ref)} ${known ? chip(p.r) : ''}</div>`; };
  return `${picker(DUO.length, d.x, d.la, 'data-l31x')}
    <div class="lab-tile small5" id="tile">${[w.a,w.b].map(tile).join('')}${full ? msg(w) : ''}</div>
    ${full ? nextBtn() : `${ask(d, HROLE, d.n===0 ? {fr:'Passage 1 : quel est le rôle du mot coloré ?', ar:'الْمَقْطَعُ ١: مَا مَوْقِعُ الْكَلِمَةِ الْمُلَوَّنَةِ؟'} : {fr:'Passage 2 : même fin. Et son rôle ?', ar:'الْمَقْطَعُ ٢: الْعَلَامَةُ نَفْسُهَا، فَمَا الْمَوْقِعُ؟'})}${catBtns(w.o, d)}`}
    ${count(d.la, DUO.length)}`;
};
const TABS = [
  {t:['Analyser','الْإِعْرَابُ'], h:['Analyse un verset','أَعْرِبِ الْآيَةَ'], p:['Un verset, nom après nom : d’abord son état, puis son rôle.','نَعْرِبُ الْأَسْمَاءَ وَاحِدًا وَاحِدًا: الْحُكْمُ، ثُمَّ الْمَوْقِعُ.'], f:labGuide},
  {t:['Compléter','الْإِكْمَالُ'], h:['Choisis la bonne fin','اِخْتَرِ الصُّورَةَ'], p:['Des phrases de tous les jours. Trouve la forme, puis dis pourquoi.','جُمَلٌ يَوْمِيَّةٌ: اِخْتَرِ الصُّورَةَ، ثُمَّ اذْكُرِ السَّبَبَ.'], f:labForm},
  {t:['Sosies','الْأَشْبَاهُ'], h:['Même fin, autre rôle','عَلَامَةٌ وَمَوْقِعَانِ'], p:['Deux mots qui finissent pareil, mais qui n’ont pas le même rôle.','كَلِمَتَانِ آخِرُهُمَا وَاحِدٌ، وَمَوْقِعُهُمَا مُخْتَلِفٌ.'], f:labDuo}
];
L31.renderLab = () => {
  const d = L31.ui.lab, t = TABS[d.m];
  return `
    <p class="kicker">${T('Étape 3 · Laboratoire du nom','الْخُطْوَةُ ٣ · مُخْتَبَرُ الِاسْمِ')}</p>
    <h1>${T(...t.h)}</h1>
    <div class="lab-tabs c3" role="group">${TABS.map((x,i)=>`<button type="button" class="ghost ${d.m===i?'on':''}" aria-pressed="${d.m===i}" data-l31m="${i}">${T(...x.t)}</button>`).join('')}</div>
    <div class="prof">${PROF()}<p>${T(...t.p)}</p></div>
    ${t.f(d)}`;
};
/* Réponse attendue à l'étape en cours */
const expected = d => {
  if (d.m===0){ const x = GUIDE[d.k].t[d.n>>1]; return x && (d.n%2 ? x.o[0] : x.e); }
  if (d.m===1) return [String(FORM[d.w].g), FORM[d.w].o[0]][d.n];
  return [DUO[d.x].a.r, DUO[d.x].b.r][d.n];
};
L31.onClick = e => {
  const d = L31.ui.lab, hit = k => { const b = e.target.closest(`[data-l31${k}]`); return b && b.dataset['l31'+k]; };
  const go = o => { Object.assign(d, {n:0, bad:null}, o); render(); return true; };
  const next = (n, cur, done) => { const left = [...Array(n).keys()].map(k=>(cur+1+k)%n); return left.find(k=>!done[k]) ?? left[0]; };
  const m = hit('m'), pk = hit('k'), pw = hit('w'), px = hit('x');
  if (m) return go({m:+m});
  if (pk) return go({k:+pk});
  if (pw) return go({w:+pw});
  if (px) return go({x:+px});
  if (hit('next')) return go([{k:next(GUIDE.length, d.k, d.sk)}, {w:next(FORM.length, d.w, d.st)}, {x:next(DUO.length, d.x, d.la)}][d.m]);
  const v = hit('a'); if (!v) return false;
  if (v === expected(d)){
    d.n++; d.bad = null;
    if (d.n === (d.m===0 ? steps1(GUIDE[d.k]) : 2)){ [d.sk, d.st, d.la][d.m][[d.k, d.w, d.x][d.m]] = 1; keep(d); }
  } else d.bad = v;
  render(true); return true;
};

/* ---------- 4. Versets ---------- */
L31.exTitle = {fr:'Chaque nom à sa place', ar:'مَوَاضِعُ الِاسْمِ فِي الْآيَاتِ'};
L31.exProf = {fr:'Quinze passages, toutes les places du nom. Avant de toucher un mot, dis à voix haute son état et son rôle, puis vérifie.',
              ar:'خَمْسَةَ عَشَرَ مَقْطَعًا فِيهَا مَوَاضِعُ الِاسْمِ. أَعْرِبِ الْكَلِمَةَ بِصَوْتِكَ قَبْلَ أَنْ تَلْمِسَهَا، ثُمَّ تَأَكَّدْ.'};
L31.corpus = false; /* analyse comparée surtout aux livres d'iʿrâb : voir docs/sources.md */
L31.exLegend = () => `<div class="legend">${['nmr','nmn','nmj','fiil','hj','reste'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …]) */
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', note); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], x[2]));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
const HF = (w, fr) => [`Son sujet est caché : ${w}, « ${fr} ».`, `وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «${w}».`];
const ET = ['Il relie.','وَهِيَ عَاطِفَةٌ.'], LIEN = ['Il enchaîne avec ce qui précède.','وَهِيَ عَاطِفَةٌ أَوِ اسْتِئْنَافِيَّةٌ.'];
const FEM = ['La marque du féminin, pas un pronom. Sa kasra ne sert qu’à la liaison.','وَهِيَ تَاءُ التَّأْنِيثِ، وَالْكَسْرَةُ لِالْتِقَاءِ السَّاكِنَيْنِ.'];
const DIPT = ['Jamais de tanwîn : c’est un nom propre étranger.','وَهُوَ مَمْنُوعٌ مِنَ الصَّرْفِ.'];
const DIX = as('reste', {p:['الْجُزْءُ الثَّانِي مِنَ الْعَدَدِ','مَبْنِيٌّ عَلَى الْفَتْحِ','لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ'], fr:'Seconde moitié du nombre, figée sur la fatḥa, aucun état.'});
L31.verses = [
  {ref:'24:35', tr:'Allah est la lumière des cieux et de la terre…', words:[
    M('اللَّهُ', R('mub','damma')),
    M('نُورُ', R('khab','damma'), ['Pas de tanwîn : le mot suivant le complète.','وَهُوَ مُضَافٌ.']),
    M('السَّمَاوَاتِ', J_('mdf','kasra')),
    M('وَالْأَرْضِ', [['وَ',H('fat'),ET],['الْأَرْضِ',J_('atf','kasra'),['Il copie l’état de السَّمَاوَاتِ.','عَلَى «السَّمَاوَاتِ».']]])]},
  {ref:'40:28', tr:'Un homme croyant, de la famille de Pharaon, dit…', words:[
    M('وَقَالَ', [['وَ',H('fat'),LIEN],['قَالَ',V(Q('madi','fat'))]]),
    M('رَجُلٌ', R('fail','damma')),
    M('مُؤْمِنٌ', R('nat','damma'), ['Il copie رَجُلٌ : même état, indéfini lui aussi.','لِـ«رَجُلٌ».']),
    M('مِنْ', HJ('suk')),
    M('آلِ', J_('majr','kasra'), ['Avec مِنْ, il décrit encore رَجُلٌ. Certains le rattachent au verbe suivant, يَكْتُمُ, « il cachait ».','وَشِبْهُ الْجُمْلَةِ نَعْتٌ ثَانٍ، وَقِيلَ: مُتَعَلِّقٌ بِـ«يَكْتُمُ».']),
    M('فِرْعَوْنَ', J_('mdf','fatha'), DIPT)]},
  {ref:'56:5', tr:'… et que les montagnes seront réduites en miettes.', words:[
    M('وَبُسَّتِ', [['وَ',H('fat'),ET],['بُسَّ',V(Q('madip','fat'))],['تِ',H('suk'),FEM]]),
    M('الْجِبَالُ', R('naib','damma'), ['Le verbe est passif : on ne dit pas qui agit.','لِأَنَّ الْفِعْلَ مَبْنِيٌّ لِلْمَجْهُولِ.']),
    M('بَسًّا', N_('mtl','fatha'), ['L’écho de بُسَّتْ : il renforce le verbe.','وَهُوَ مُؤَكِّدٌ لِلْفِعْلِ.'])]},
  {ref:'33:40', tr:'Muḥammad n’est le père d’aucun de vos hommes…', words:[
    M('مَا', H('suk'), ['Elle nie.','وَهِيَ نَافِيَةٌ.']),
    M('كَانَ', V(Q('madik','fat'))),
    M('مُحَمَّدٌ', R('ismk','damma')),
    M('أَبَا', N_('khbk','alif'), ['L’un des cinq noms : son نَصْبٌ se voit à l’alif.','لِأَنَّهُ مِنَ الْأَسْمَاءِ الْخَمْسَةِ.']),
    M('أَحَدٍ', J_('mdf','kasra')),
    M('مِنْ', HJ('suk')),
    M('رِجَالِكُمْ', [['رِجَالِ',J_('majr','kasra')],['كُمْ',JX('mdf','suk')]])]},
  {ref:'16:120', tr:'Abraham était un guide exemplaire…', words:[
    M('إِنَّ', H('fat'), ['Elle met le premier pilier au نَصْبٌ.','وَهِيَ لِلتَّوْكِيدِ وَالنَّصْبِ.']),
    M('إِبْرَاهِيمَ', N_('inna','fatha'), DIPT),
    M('كَانَ', V(Q('madik','fat')), ['Son nom est caché : هُوَ. La petite phrase est le خَبَرٌ de إِنَّ.','وَاسْمُهَا مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ»، وَالْجُمْلَةُ خَبَرُ «إِنَّ».']),
    M('أُمَّةً', N_('khbk','fatha'))]},
  {ref:'71:19', tr:'Allah a fait pour vous de la terre un tapis.', words:[
    M('وَاللَّهُ', [['وَ',H('fat'),LIEN],['اللَّهُ',R('mub','damma')]]),
    M('جَعَلَ', V(Q('madi','fat')), ['Son sujet est caché : هُوَ. Avec lui, il forme le خَبَرٌ.','وَالْفَاعِلُ مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ»، وَالْجُمْلَةُ خَبَرٌ.']),
    M('لَكُمُ', [['لَ',HJ('fat')],['كُمُ',JX('pron','suk'),['La ḍamma ne sert qu’à la liaison.','وَالضَّمَّةُ لِالْتِقَاءِ السَّاكِنَيْنِ.']]]),
    M('الْأَرْضَ', N_('maf1','fatha')),
    M('بِسَاطًا', N_('maf2','fatha'), ['جَعَلَ veut dire ici « transformer en » : deux compléments (leçon 12).','لِأَنَّ «جَعَلَ» بِمَعْنَى «صَيَّرَ».'])]},
  {ref:'17:12', tr:'Nous avons fait de la nuit et du jour deux signes…', words:[
    M('وَجَعَلْنَا', [['وَ',H('fat'),LIEN],['جَعَلْ',V(Q('madi','suk'))],['نَا',RX('fail','suk')]]),
    M('اللَّيْلَ', N_('maf1','fatha'), ['Il parle de temps, mais il ne dit pas quand : on agit sur lui.','وَلَيْسَ ظَرْفًا.']),
    M('وَالنَّهَارَ', [['وَ',H('fat'),ET],['النَّهَارَ',N_('atf','fatha')]]),
    M('آيَتَيْنِ', N_('maf2','ya'), ['Un duel.','لِأَنَّهُ مُثَنًّى.'])]},
  {ref:'2:63', tr:'… et Nous avons élevé le Mont au-dessus de vous…', words:[
    M('وَرَفَعْنَا', [['وَ',H('fat'),['Il relie. Selon d’autres, il décrit : « alors que ».','وَهِيَ عَاطِفَةٌ، وَقِيلَ: حَالِيَّةٌ.']],['رَفَعْ',V(Q('madi','suk'))],['نَا',RX('fail','suk')]]),
    M('فَوْقَكُمُ', [['فَوْقَ',N_('zam','fatha')],['كُمُ',JX('mdf','suk'),['La ḍamma ne sert qu’à la liaison.','وَالضَّمَّةُ لِالْتِقَاءِ السَّاكِنَيْنِ.']]]),
    M('الطُّورَ', N_('maf','fatha'))]},
  {ref:'2:207', tr:'Il y a parmi les gens celui qui se dévoue tout entier, pour rechercher l’agrément d’Allah…', words:[
    M('وَمِنَ', [['وَ',H('fat'),LIEN],['مِنَ',HJ('suk'),['Sa fatḥa ne sert qu’à la liaison.','وَالْفَتْحَةُ لِالْتِقَاءِ السَّاكِنَيْنِ.']]]),
    M('النَّاسِ', J_('majr','kasra'), ['Avec مِنْ, il forme le خَبَرٌ, placé devant.','وَشِبْهُ الْجُمْلَةِ خَبَرٌ مُقَدَّمٌ.']),
    M('مَنْ', RX('mubm','suk'), ['« Celui qui » : un nom figé.','وَهُوَ اسْمٌ مَوْصُولٌ.']),
    M('يَشْرِي', V(U('mud','raf','dammaq')), HF('هُوَ','il')),
    M('نَفْسَهُ', [['نَفْسَ',N_('maf','fatha')],['هُ',JX('mdf','dam')]]),
    M('ابْتِغَاءَ', N_('mfl','fatha'), ['Pourquoi le fait-il ? Pour cela.','لِأَنَّهُ يُبَيِّنُ سَبَبَ الْفِعْلِ.']),
    M('مَرْضَاتِ', J_('mdf','kasra')),
    M('اللَّهِ', J_('mdf','kasra'))]},
  {ref:'19:12', tr:'Ô Jean, tiens fermement le Livre…', words:[
    M('يَا', H('suk'), ['Elle appelle.','وَهِيَ لِلنِّدَاءِ.']),
    M('يَحْيَىٰ', NX('mnd','damq'), ['Un nom propre seul : il est figé. L’alif cache la ḍamma.','لِأَنَّهُ عَلَمٌ مُفْرَدٌ.']),
    M('خُذِ', V(Q('amr','suk')), ['Sa kasra ne sert qu’à la liaison. Son sujet est caché : أَنْتَ.','وَالْكَسْرَةُ لِالْتِقَاءِ السَّاكِنَيْنِ، وَالْفَاعِلُ مُسْتَتِرٌ تَقْدِيرُهُ «أَنْتَ».']),
    M('الْكِتَابَ', N_('maf','fatha')),
    M('بِقُوَّةٍ', [['بِ',HJ('kas')],['قُوَّةٍ',J_('majr','kasra')]])]},
  {ref:'2:60', tr:'… douze sources en jaillirent…', words:[
    M('فَانْفَجَرَتْ', [['فَ',H('fat'),ET],['انْفَجَرَ',V(Q('madi','fat'))],['تْ',H('suk'),['La marque du féminin, pas un pronom.','وَهِيَ تَاءُ التَّأْنِيثِ.']]]),
    M('مِنْهُ', [['مِنْ',HJ('suk')],['هُ',JX('pron','dam')]]),
    M('اثْنَتَا عَشْرَةَ', [['اثْنَتَا',R('fail','alif'),['Il se décline comme un duel.','وَهُوَ مُلْحَقٌ بِالْمُثَنَّى.']],['عَشْرَةَ',DIX]]),
    M('عَيْنًا', N_('tmy','fatha'), ['Douze quoi ? Des sources.','وَهُوَ يُمَيِّزُ الْعَدَدَ.'])]},
  {ref:'28:21', tr:'Il en sortit, craintif, aux aguets…', words:[
    M('فَخَرَجَ', [['فَ',H('fat'),LIEN],['خَرَجَ',V(Q('madi','fat')),HF('هُوَ','il')]]),
    M('مِنْهَا', [['مِنْ',HJ('suk')],['هَا',JX('pron','suk')]]),
    M('خَائِفًا', N_('hal','fatha'), ['Dans quel état sortit-il ?','وَصَاحِبُهَا الْفَاعِلُ الْمُسْتَتِرُ.']),
    M('يَتَرَقَّبُ', V(U('mud','raf','damma')), ['Avec son sujet caché, هُوَ, il forme un second حَالٌ : une phrase à la place d’un nom. Certains y voient un بَدَلٌ du premier.','وَفَاعِلُهُ مُسْتَتِرٌ، وَالْجُمْلَةُ حَالٌ ثَانِيَةٌ، وَقِيلَ: بَدَلٌ مِنَ الْأُولَى.'])]},
  {ref:'2:249', tr:'… ils en burent, sauf un petit nombre d’entre eux…', words:[
    M('فَشَرِبُوا', [['فَ',H('fat'),LIEN],['شَرِبُ',V(Q('madi','dam'))],['وا',RX('fail','suk')]]),
    M('مِنْهُ', [['مِنْ',HJ('suk')],['هُ',JX('pron','dam')]]),
    M('إِلَّا', H('suk'), ['L’outil qui met à part.','وَهُوَ لِلِاسْتِثْنَاءِ.']),
    M('قَلِيلًا', N_('mst','fatha'), ['Le groupe est nommé, la phrase n’est pas niée : نَصْبٌ obligatoire.','وَالِاسْتِثْنَاءُ تَامٌّ مُثْبَتٌ.']),
    M('مِنْهُمْ', [['مِنْ',HJ('suk')],['هُمْ',JX('pron','suk')]])]},
  {ref:'2:133', tr:'… Nous adorerons ton Dieu et le Dieu de tes pères, Abraham…', words:[
    M('نَعْبُدُ', V(U('mud','raf','damma')), HF('نَحْنُ','nous')),
    M('إِلَٰهَكَ', [['إِلَٰهَ',N_('maf','fatha')],['كَ',JX('mdf','fat')]]),
    M('وَإِلَٰهَ', [['وَ',H('fat'),ET],['إِلَٰهَ',N_('atf','fatha')]]),
    M('آبَائِكَ', [['آبَائِ',J_('mdf','kasra')],['كَ',JX('mdf','fat')]]),
    M('إِبْرَاهِيمَ', J_('bad','fatha'), ['Il fait partie de « tes pères » et copie leur جَرٌّ. Le verset nomme ensuite Ismaël et Isaac. Jamais de tanwîn, d’où la fatḥa.','مِنْ «آبَاءِ»، وَهُوَ مَمْنُوعٌ مِنَ الصَّرْفِ.'])]},
  {ref:'38:73', tr:'Les anges se prosternèrent, tous sans exception.', words:[
    M('فَسَجَدَ', [['فَ',H('fat'),LIEN],['سَجَدَ',V(Q('madi','fat'))]]),
    M('الْمَلَائِكَةُ', R('fail','damma')),
    M('كُلُّهُمْ', [['كُلُّ',R('tkd','damma'),['Il renforce الْمَلَائِكَةُ et copie son état.','لِـ«الْمَلَائِكَةُ».']],['هُمْ',JX('mdf','suk')]]),
    M('أَجْمَعُونَ', R('tkd','waw'), ['Un second renfort. Son رَفْعٌ se voit au و.','وَهُوَ تَوْكِيدٌ ثَانٍ.'])]}
];

/* ---------- 5. Exercices ---------- */
const C31 = (set,ref,pre,hl,post,a,fr,arr) => ({k:'choice', set, ref, pre, hl, post, a, why:{fr,ar:arr}});
const T31 = (ref, words, a, qf, qa, wf, wa) => ({k:'tap', ref, words, a, q:{fr:qf, ar:qa}, why:{fr:wf, ar:wa}});
/* La bonne réponse en premier : l'ordre est mélangé à l'affichage. */
const S31 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w31 = t => `<span class="ar" lang="ar" dir="rtl">${t}</span>`;
L31.Q = [
  C31('fnetat','62:5','كَمَثَلِ الْحِمَارِ يَحْمِلُ ','أَسْفَارًا','','nasb','« … comme l’âne qui porte des livres. » Il porte quoi ? C’est un مَفْعُولٌ بِهِ.','مَفْعُولٌ بِهِ مَنْصُوبٌ.'),
  C31('fnetat','12:94','قَالَ ','أَبُوهُمْ',' إِنِّي لَأَجِدُ رِيحَ يُوسُفَ','raf','« Leur père dit : je sens l’odeur de Joseph. » C’est lui qui parle : sujet, avec un و.','فَاعِلٌ مَرْفُوعٌ بِالْوَاوِ.'),
  C31('fnetat','5:27','وَاتْلُ عَلَيْهِمْ نَبَأَ ','ابْنَيْ',' آدَمَ بِالْحَقِّ','jarr','« Récite-leur l’histoire des deux fils d’Adam. » L’histoire de qui ? مُضَافٌ إِلَيْهِ, un duel par le ي.','مُضَافٌ إِلَيْهِ مَجْرُورٌ بِالْيَاءِ.'),
  C31('fnetat','2:125','وَعَهِدْنَا إِلَىٰ ','إِبْرَاهِيمَ',' وَإِسْمَاعِيلَ','jarr','Piège ! « Nous avons confié à Abraham et à Ismaël… » Après إِلَىٰ, c’est un جَرٌّ, même avec une fatḥa.','مَجْرُورٌ بِالْفَتْحَةِ لِأَنَّهُ مَمْنُوعٌ مِنَ الصَّرْفِ.'),
  C31('fnetat','11:114','إِنَّ ','الْحَسَنَاتِ',' يُذْهِبْنَ السَّيِّئَاتِ','nasb','Piège ! « Les bonnes actions effacent les mauvaises. » Nom de إِنَّ : le نَصْبٌ d’un pluriel en ـَات se voit à la kasra.','اسْمُ «إِنَّ» مَنْصُوبٌ بِالْكَسْرَةِ.'),
  C31('fnetat','15:45','إِنَّ ','الْمُتَّقِينَ',' فِي جَنَّاتٍ وَعُيُونٍ','nasb','« Les pieux seront parmi des jardins et des sources. » Le ي peut dire نَصْبٌ ou جَرٌّ : ici, c’est إِنَّ qui commande.','اسْمُ «إِنَّ» مَنْصُوبٌ بِالْيَاءِ.'),
  C31('fnetat','111:2','مَا أَغْنَىٰ عَنْهُ ','مَالُهُ',' وَمَا كَسَبَ','raf','« Sa fortune ne lui a servi à rien, ni ce qu’il a acquis. » Elle est le sujet, placé après عَنْهُ.','فَاعِلٌ مَرْفُوعٌ.'),
  C31('fnpil','39:62','اللَّهُ ','خَالِقُ',' كُلِّ شَيْءٍ','khab','« Allah est le Créateur de toute chose. » Aucun mot devant la phrase : deux piliers simples.','خَبَرُ الْمُبْتَدَإِ.'),
  C31('fnpil','64:15','إِنَّمَا ','أَمْوَالُكُمْ',' وَأَوْلَادُكُمْ فِتْنَةٌ','mubt','Piège ! « Vos biens et vos enfants ne sont qu’une épreuve. » Le مَا collé empêche إِنَّ d’agir : le premier pilier reste au رَفْعٌ.','«مَا» كَفَّتْ «إِنَّ» عَنِ الْعَمَلِ.'),
  C31('fnpil','4:17','وَكَانَ ','اللَّهُ',' عَلِيمًا حَكِيمًا','iskk','« Et Allah est Savant et Sage. » كَانَ garde le premier pilier au رَفْعٌ.','اسْمُ «كَانَ» مَرْفُوعٌ.'),
  C31('fnpil','12:7','لَقَدْ كَانَ فِي يُوسُفَ وَإِخْوَتِهِ ','آيَاتٌ',' لِلسَّائِلِينَ','iskk','Piège ! « Il y avait en Joseph et ses frères des signes pour ceux qui interrogent. » Il vient en dernier, mais la ḍamma le trahit : son خَبَرٌ est passé devant.','اسْمُ «كَانَ» مُؤَخَّرٌ.'),
  C31('fnpil','17:11','وَكَانَ الْإِنْسَانُ ','عَجُولًا','','khk','« L’homme est toujours pressé. » Ce qu’on dit de lui, après كَانَ : نَصْبٌ.','خَبَرُ «كَانَ» مَنْصُوبٌ.'),
  C31('fnpil','88:25','إِنَّ إِلَيْنَا ','إِيَابَهُمْ','','isii','« C’est vers Nous qu’est leur retour. » Il est après son خَبَرٌ, mais la fatḥa dit que إِنَّ agit sur lui.','اسْمُ «إِنَّ» مُؤَخَّرٌ.'),
  C31('fnpil','85:12','إِنَّ بَطْشَ رَبِّكَ ','لَشَدِيدٌ','','khii','« La poigne de ton Seigneur est dure, vraiment. » إِنَّ laisse le second pilier au رَفْعٌ.','خَبَرُ «إِنَّ» مَرْفُوعٌ.'),
  C31('role','2:124','وَإِذِ ابْتَلَىٰ إِبْرَاهِيمَ ','رَبُّهُ',' بِكَلِمَاتٍ','fail','Piège ! « Et quand son Seigneur éprouva Abraham par des paroles… » Il vient après le complément, mais c’est Lui qui éprouve.','فَاعِلٌ مُؤَخَّرٌ.'),
  C31('role','39:69','وَوُضِعَ ','الْكِتَابُ','','naib','« Et le Livre sera posé. » Verbe passif.','الْفِعْلُ مَبْنِيٌّ لِلْمَجْهُولِ.'),
  C31('fnmaf','33:41','اذْكُرُوا اللَّهَ ','ذِكْرًا',' كَثِيرًا','mtl','« Évoquez Allah d’une évocation abondante. » Même racine que le verbe : son écho.','مَصْدَرٌ مِنْ لَفْظِ الْفِعْلِ.'),
  C31('fnmaf','76:25','وَاذْكُرِ اسْمَ رَبِّكَ ','بُكْرَةً',' وَأَصِيلًا','mffi','« Et évoque le nom de ton Seigneur matin et soir. » Il dit quand.','ظَرْفُ زَمَانٍ.'),
  C31('fnmaf','76:7','يُوفُونَ بِالنَّذْرِ وَيَخَافُونَ ','يَوْمًا','','mafb','Piège ! « Ils tiennent leur vœu et craignent un Jour… » Ils ne craignent pas ce jour-là : c’est le Jour lui-même qu’ils craignent.','وَقَعَ عَلَيْهِ الْخَوْفُ، فَلَيْسَ ظَرْفًا.'),
  C31('fnmaf','2:243','خَرَجُوا مِنْ دِيَارِهِمْ وَهُمْ أُلُوفٌ ','حَذَرَ',' الْمَوْتِ','mfl','« Ils sortirent de chez eux par milliers, par peur de la mort. » Pourquoi sont-ils sortis ?','يُبَيِّنُ سَبَبَ الْخُرُوجِ.'),
  C31('fnmaf',null,'جَلَسْتُ ','وَالنَّافِذَةَ','','mfm','« Je me suis assis près de la fenêtre. » La fenêtre ne s’assoit pas : le وَ veut dire « avec ».','الْوَاوُ بِمَعْنَى «مَعَ».'),
  C31('fnnas','7:150','وَلَمَّا رَجَعَ مُوسَىٰ إِلَىٰ قَوْمِهِ ','غَضْبَانَ',' أَسِفًا','hal','« Quand Moïse revint vers son peuple, en colère et affligé… » Dans quel état revint-il ?','يُبَيِّنُ هَيْئَةَ مُوسَى.'),
  C31('fnnas','18:103','هَلْ نُنَبِّئُكُمْ بِالْأَخْسَرِينَ ','أَعْمَالًا','','tmy','« Voulez-vous que Nous vous disions qui perd le plus, en actions ? » Perdants en quoi ?','يُزِيلُ إِبْهَامَ النِّسْبَةِ.'),
  C31('fnnas','7:11','فَسَجَدُوا إِلَّا ','إِبْلِيسَ',' لَمْ يَكُنْ مِنَ السَّاجِدِينَ','mst','« Ils se prosternèrent, sauf Iblîs, qui ne fut pas de ceux qui se prosternèrent. » Il vient après إِلَّا.','مُسْتَثْنًى بِـ«إِلَّا».'),
  C31('fnnas','3:64','قُلْ يَا ','أَهْلَ',' الْكِتَابِ تَعَالَوْا','mnd','« Dis : ô gens du Livre, venez… » On les appelle.','مُنَادًى مُضَافٌ.'),
  C31('jrole','113:3','وَمِنْ شَرِّ ','غَاسِقٍ',' إِذَا وَقَبَ','mdfi','« … contre le mal d’une obscurité quand elle s’étend. » مِنْ commande شَرِّ ; le mal de quoi ? غَاسِقٍ.','«شَرِّ» مُضَافٌ، وَ«غَاسِقٍ» مُضَافٌ إِلَيْهِ.'),
  C31('jrole','101:7','فَهُوَ فِي عِيشَةٍ ','رَاضِيَةٍ','','nat','« Il sera dans une vie agréable. » Quelle vie ? Il copie عِيشَةٍ.','نَعْتٌ لِـ«عِيشَةٍ».'),
  C31('bdsuiv','15:30','فَسَجَدَ الْمَلَائِكَةُ ','كُلُّهُمْ',' أَجْمَعُونَ','tkd','« Les anges se prosternèrent, tous sans exception. » Il renforce الْمَلَائِكَةُ.','تَوْكِيدٌ لِـ«الْمَلَائِكَةُ».'),
  C31('bdsuiv','7:65','وَإِلَىٰ عَادٍ أَخَاهُمْ ','هُودًا','','bdal','« Et aux ʿÂd, Nous avons envoyé leur frère, Hûd. » « Leur frère » et Hûd sont la même personne. Un livre admet aussi le nom de عَطْفُ بَيَانٍ, très proche.','بَدَلٌ مِنْ «أَخَاهُمْ»، وَأَجَازَ بَعْضُهُمْ عَطْفَ الْبَيَانِ.'),
  T31('11:45',['وَنَادَىٰ','نُوحٌ','رَبَّهُ'],1,'Touche le nom au <b>رَفْعٌ</b>.','الْمِسِ الِاسْمَ <b>الْمَرْفُوعَ</b>.','« Et Noé appela son Seigneur. » C’est lui qui appelle : sujet.','«نُوحٌ» فَاعِلٌ، وَ«رَبَّ» مَفْعُولٌ بِهِ.'),
  T31('77:38',['هَٰذَا','يَوْمُ','الْفَصْلِ'],0,'Touche le nom <b>figé</b>, en position de رَفْعٌ.','الْمِسِ الِاسْمَ <b>الْمَبْنِيَّ</b> فِي مَحَلِّ رَفْعٍ.','« Voici le Jour de la Décision. » Un démonstratif : c’est le مُبْتَدَأٌ.','اسْمُ إِشَارَةٍ مَبْنِيٌّ، وَهُوَ مُبْتَدَأٌ.'),
  S31(null,'Combien de places donnent le رَفْعٌ au nom ?','فِي كَمْ مَوْضِعٍ يُرْفَعُ الِاسْمُ؟',
    [['سَبْعَةٌ','sept',''],['ثَلَاثَةٌ','trois',''],['خَمْسَةٌ','cinq','']],'Sujet, remplaçant, مُبْتَدَأٌ, خَبَرٌ, nom de كَانَ, خَبَرٌ de إِنَّ, et le suiveur. Trois, c’est pour le جَرٌّ.','وَأَمَّا الْجَرُّ فَفِي ثَلَاثَةٍ.'),
  S31(null,'Lequel de ces rôles n’est <b>jamais</b> au نَصْبٌ ?','أَيُّ هَذِهِ لَا يَكُونُ مَنْصُوبًا <b>أَبَدًا</b>؟',
    [['نَائِبُ الْفَاعِلِ','',''],['النَّعْتُ','',''],['الْمُنَادَى','',''],['الْحَالُ','','']],'Le remplaçant du sujet prend le رَفْعٌ du sujet. Le نَعْتٌ peut être au نَصْبٌ : il copie.','نَائِبُ الْفَاعِلِ مَرْفُوعٌ، وَالنَّعْتُ يَتْبَعُ مَنْعُوتَهُ.'),
  S31(null,`Ajoute ${w31('إِنَّ')} devant ${w31('الْمُعَلِّمُونَ حَاضِرُونَ')}, « les enseignants sont présents ».`,'أَدْخِلْ «إِنَّ» عَلَى: «الْمُعَلِّمُونَ حَاضِرُونَ».',
    [['إِنَّ الْمُعَلِّمِينَ حَاضِرُونَ','',''],['إِنَّ الْمُعَلِّمُونَ حَاضِرِينَ','',''],['إِنَّ الْمُعَلِّمِينَ حَاضِرِينَ','','']],'إِنَّ met le premier au نَصْبٌ (ي) et laisse le second au رَفْعٌ (و). La deuxième réponse irait avec كَانَ.','«إِنَّ» تَنْصِبُ الِاسْمَ وَتَرْفَعُ الْخَبَرَ.')
];
L31.ui.quiz = newQuiz(L31.Q.length);

/* ---------- 6. Fiche ---------- */
const FT = (head, rows) => `<div class="tbl-wrap"><table>
    <thead><tr>${head.map(h=>`<th>${T(...h)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(r=>`<tr class="${r[0]}"><td class="fam">${ar(r[1])}</td><td>${T(r[2],r[3])}</td><td>${ar(r[4][0])} ${r[4][1] ? `<small>${AN(r[4][1])}</small>` : refTag(null)}</td></tr>`).join('')}</tbody>
  </table></div>`;
const HP = [['Place','الْمَوْضِعُ'],['Repère','كَيْفَ أَعْرِفُهُ؟'],['Exemple','الْمِثَالُ']];
L31.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('Tout le nom sur une page','إِعْرَابُ الِاسْمِ فِي صَفْحَةٍ')}</h1>
  <div class="card"><p style="margin:0">${T(`<b>Le nom est au ${ar('رَفْعٌ')} dans sept places, au ${ar('جَرٌّ')} dans trois.</b> Ailleurs, il est au ${ar('نَصْبٌ')}. S’il est figé, on dit « en position de ».`,'<b>يُرْفَعُ الِاسْمُ فِي سَبْعَةِ مَوَاضِعَ، وَيُجَرُّ فِي ثَلَاثَةٍ</b>، وَيُنْصَبُ فِيمَا سِوَى ذَلِكَ. فَإِنْ كَانَ مَبْنِيًّا قُلْنَا: «فِي مَحَلِّ».')}</p></div>
  <p class="step-label">${T('Le رَفْعٌ','الْمَرْفُوعَاتُ')}</p>
  ${FT(HP,[
    ['raf','الْفَاعِلُ، نَائِبُهُ','avec le verbe : qui fait, qui subit','مَعَ الْفِعْلِ',['وَخُلِقَ الْإِنْسَانُ','4:28']],
    ['raf','الْمُبْتَدَأُ، الْخَبَرُ','les deux piliers, sans rien devant','بِلَا نَاسِخٍ',['وَاللَّهُ غَفُورٌ','2:218']],
    ['raf','اسْمُ كَانَ','le premier pilier après كَانَ','الْأَوَّلُ بَعْدَ «كَانَ»',['وَكَانَ اللَّهُ','4:96']],
    ['raf','خَبَرُ إِنَّ','le second pilier après إِنَّ','الثَّانِي بَعْدَ «إِنَّ»',['إِنَّ اللَّهَ غَفُورٌ','2:173']]])}
  <p class="step-label">${T('Le جَرٌّ','الْمَجْرُورَاتُ')}</p>
  ${FT(HP,[
    ['jarr','بَعْدَ حَرْفِ الْجَرِّ',`après ${ar('مِنْ، فِي، بِـ، لِـ')}…`,'بَعْدَ «مِنْ» وَ«فِي» وَأَخَوَاتِهِمَا',['فِي الْحُطَمَةِ','104:4']],
    ['jarr','الْمُضَافُ إِلَيْهِ','il complète le nom d’avant','يُكَمِّلُ الِاسْمَ قَبْلَهُ',['لَيْلَةُ الْقَدْرِ','97:3']]])}
  <p class="step-label">${T('Le نَصْبٌ : les cinq compléments','الْمَنْصُوبَاتُ: الْمَفَاعِيلُ')}</p>
  ${FT(HP,[
    ['nasb','الْمَفْعُولُ بِهِ','qui, quoi ?','وَقَعَ عَلَيْهِ الْفِعْلُ',['خَلَقْنَا الْإِنْسَانَ','90:4']],
    ['nasb','الْمَفْعُولُ فِيهِ','quand, où ?','مَتَى؟ أَيْنَ؟',['قُمِ اللَّيْلَ','73:2']],
    ['nasb','الْمَفْعُولُ لَهُ','pourquoi ?','لِمَاذَا؟',['حَذَرَ الْمَوْتِ','2:243']],
    ['nasb','الْمَفْعُولُ مَعَهُ','à côté de quoi ?','مَعَ أَيِّ شَيْءٍ؟',['سِرْتُ وَالنَّهْرَ',null]],
    ['nasb','الْمَفْعُولُ الْمُطْلَقُ','l’écho du verbe','مَصْدَرُ الْفِعْلِ',['وَكَلَّمَ اللَّهُ مُوسَىٰ تَكْلِيمًا','4:164']]])}
  <p class="step-label">${T('Le نَصْبٌ : les autres','الْمَنْصُوبَاتُ: الْبَقِيَّةُ')}</p>
  ${FT(HP,[
    ['nasb','خَبَرُ كَانَ، اسْمُ إِنَّ','le pilier que le petit mot a changé','الرُّكْنُ الَّذِي غَيَّرَهُ النَّاسِخُ',['وَكَانَ اللَّهُ غَفُورًا','4:96']],
    ['nasb','الْحَالُ','dans quel état ?','كَيْفَ؟',['فَخَرَجَ مِنْهَا خَائِفًا','28:21']],
    ['nasb','التَّمْيِيزُ','onze quoi ? mieux en quoi ?','يُزِيلُ الْإِبْهَامَ',['أَحَدَ عَشَرَ كَوْكَبًا','12:4']],
    ['nasb','الْمُسْتَثْنَى','sauf qui ? (le plus souvent)','فِي أَكْثَرِ أَحْوَالِهِ',['فَسَجَدُوا إِلَّا إِبْلِيسَ','2:34']],
    ['nasb','الْمُنَادَى','qui appelle-t-on ?','بَعْدَ «يَا»',['يَا أَهْلَ الْكِتَابِ','3:64']]])}
  <div class="note">${T(`<b>Le suiveur</b> (${ar('التَّابِعُ')}) complète chacune des trois listes : adjectif, mot relié, renfort ou remplaçant, il copie l’état du mot qu’il suit. <b>Le verbe</b> a son propre bilan, sur la fiche de la leçon 30.`,
                         '<b>التَّابِعُ</b> يُكَمِّلُ الْقَوَائِمَ الثَّلَاثَ: النَّعْتُ وَالْمَعْطُوفُ وَالتَّوْكِيدُ وَالْبَدَلُ لَهَا حُكْمُ مَتْبُوعِهَا. وَخُلَاصَةُ <b>الْمُضَارِعِ</b> فِي الدَّرْسِ ٣٠.')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Est-ce un suiveur ? Il copie. Dépend-il d’une préposition ou d’un nom ? جَرٌّ. Est-ce un sujet ou un pilier resté intact ? رَفْعٌ. Sinon, نَصْبٌ.',
        'إِنْ كَانَ تَابِعًا فَلَهُ حُكْمُ مَتْبُوعِهِ، وَإِنْ سَبَقَهُ جَارٌّ أَوْ مُضَافٌ فَهُوَ مَجْرُورٌ، وَإِنْ كَانَ مِنَ الْمَرْفُوعَاتِ رُفِعَ، وَإِلَّا نُصِبَ.')}
  </div>
  ${finishBlock(L31)}
  ${nextBlock(31)}`;

registerLesson(L31);
})();
