/* lessons/11-inna-wa-akhawatuha.js
   Leçon 11 — إِنَّ وَأَخَوَاتُهَا · لَا النَّافِيَةُ لِلْجِنْسِ (livre p. 21-22 · PDF p. 35, bas de page, et p. 37, haut de page)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre donne : les six particules et leur sens, leur effet (nom au نَصْبٌ, خَبَرٌ au رَفْعٌ), leur analyse comme particules,
   puis لَا qui nie toute une catégorie : même effet, nom sans tanwîn, et ses conditions.
   Les signes du نَصْبٌ, l'ordre, le لَـ de renfort, إِنَّمَا et لَٰكِنْ sont des compléments. */
(function(){
const L11 = { id:'l11', idx:10, title:{fr:'Inna et ses sœurs', ar:'إِنَّ وَأَخَوَاتُهَا'}, titleAr:'إِنَّ وَأَخَوَاتُهَا',
  labName:{fr:'Avec inna', ar:'دُخُولُ إِنَّ'},
  corpus:false, // analyse pas encore comparée au Quranic Arabic Corpus
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{m:0, w:0, n:0, bad:null, st:{}, x:0, ok:false, la:{}} } };
const {Q, U, X, phrase, line, CARDS} = IRAB;

/* Raccourcis. HI la particule de la famille ; NM son nom déclinable, NX son nom figé (pronom), KH son خَبَرٌ d'un seul nom,
   KS et KV son خَبَرٌ quasi-phrase ou phrase verbale ; v : la particule, si ce n'est pas إِنَّ. NL le nom de لَا.
   O : tout autre mot ; H : autre particule ; K : mot qui appartient au خَبَرٌ. */
const as = (c, o) => Object.assign({}, o, {c});
const of = (o, v) => v ? Object.assign({}, o, {p:[o.p[0].replace('إِنَّ', v), ...o.p.slice(1)], fr:o.fr.replace('إِنَّ', v)}) : o;
const HI = as('inr', Q('harf','fat')), HL = as('inr', Q('harf','suk'));
const NM = (g, v) => of(as('isin', U('inna','nasb',g)), v);
const NX = (b, v) => of(as('isin', X('inna','nasb',b)), v);
const NL = as('isin', X('ismla','nasb','fat'));
const KH = (g, v) => of(as('khin', U('khin','raf',g)), v);
const KS = v => of({c:'khin', p:['خَبَرُ إِنَّ','شِبْهُ جُمْلَةٍ','فِي مَحَلِّ رَفْعٍ'], fr:'Ce qu’on dit du nom de إِنَّ : une quasi-phrase, en position de رَفْعٌ.'}, v);
const KV = v => of({c:'khin', p:['خَبَرُ إِنَّ','جُمْلَةٌ فِعْلِيَّةٌ','فِي مَحَلِّ رَفْعٍ'], fr:'Ce qu’on dit du nom de إِنَّ : une phrase verbale, en position de رَفْعٌ.'}, v);
const O = o => as('reste', o), H = b => O(Q('harf', b)), K = o => as('khin', o), HK = b => K(Q('harf', b));

/* ---------- 1. Carte ---------- */
L11.schema = {
  h1:{fr:'La carte : l’effet inverse de kâna', ar:'الْخَرِيطَةُ: إِنَّ وَأَخَوَاتُهَا'},
  prof:{fr:'كَانَ laissait le premier pilier au رَفْعٌ et changeait le second. إِنَّ fait l’inverse : elle change le premier et laisse le second au رَفْعٌ. Cinq autres particules agissent comme elle, et parfois aussi لَا.',
        ar:'<b>إِنَّ</b> وَأَخَوَاتُهَا عَكْسُ «كَانَ»: تَنْصِبُ الْأَوَّلَ، وَيَبْقَى الثَّانِي مَرْفُوعًا. وَتَعْمَلُ عَمَلَهَا «لَا» النَّافِيَةُ لِلْجِنْسِ.'}
};
L11.tree = N('إِنَّ وَأَخَوَاتُهَا','six particules, et لَا','',I('Elles entrent sur une phrase nominale et changent la fin de son premier pilier.','حُرُوفٌ تَدْخُلُ عَلَى الْجُمْلَةِ الِاسْمِيَّةِ فَتُغَيِّرُ إِعْرَابَهَا.'),null,[
  N('عَمَلُهَا','leur effet','nasb',I('Chacun des deux piliers change de nom. Un seul change d’état : le premier.','يَتَغَيَّرُ اسْمُ الرُّكْنَيْنِ، وَيَتَغَيَّرُ إِعْرَابُ الْأَوَّلِ.'),null,[
    N('اسْمُهَا: مَنْصُوبٌ','l’ancien مُبْتَدَأٌ','nasb',I('Il passe au نَصْبٌ. On l’appelle « le nom de إِنَّ ».','كَانَ مُبْتَدَأً، فَصَارَ مَنْصُوبًا.'),null,[
      N('اسْمٌ ظَاهِرٌ','un nom visible',null,null,[['إِنَّ السَّاعَةَ آتِيَةٌ','20:15']]),
      N('ضَمِيرٌ مُتَّصِلٌ','un pronom collé',null,null,[['إِنَّكَ مَيِّتٌ','39:30']])
    ]),
    N('خَبَرُهَا: مَرْفُوعٌ','l’ancien خَبَرٌ','raf',I('Il reste au رَفْعٌ, ou en position de رَفْعٌ. Il garde les formes de la leçon 9.','كَانَ خَبَرَ الْمُبْتَدَإِ، وَيَبْقَى مَرْفُوعًا.'),null,[
      N('مُفْرَدٌ','un seul nom',null,null,[['إِنَّ اللَّهَ غَفُورٌ','2:173']]),
      N('شِبْهُ جُمْلَةٍ','une quasi-phrase',null,null,[['إِنَّ الْأَبْرَارَ لَفِي نَعِيمٍ','82:13']]),
      N('جُمْلَةٌ','une phrase entière',null,null,[['لَيْتَ قَوْمِي يَعْلَمُونَ','36:26']])
    ])
  ]),
  N('الْحُرُوفُ السِّتَّةُ','les six particules','harf',I('Même effet pour les six. Seul le sens change.','عَمَلُهَا وَاحِدٌ، وَمَعَانِيهَا مُخْتَلِفَةٌ.'),null,[
    N('التَّوْكِيدُ','affirmer avec force',null,null,null,[
      N('إِنَّ','certes',null,I('Elle ouvre la phrase.','تَأْتِي فِي أَوَّلِ الْكَلَامِ.'),[['إِنَّ رَبَّكَ لَبِالْمِرْصَادِ','89:14']]),
      N('أَنَّ','que',null,I('Elle relie la phrase à ce qui précède.','تَصِلُ مَا بَعْدَهَا بِمَا قَبْلَهَا.'),[['وَاعْلَمُوا أَنَّ اللَّهَ غَفُورٌ حَلِيمٌ','2:235']])
    ]),
    N('كَأَنَّ: لِلتَّشْبِيهِ','comme si',null,I('Elle compare.','تُشَبِّهُ شَيْئًا بِشَيْءٍ.'),[['كَأَنَّهُمْ جَرَادٌ مُنْتَشِرٌ','54:7']]),
    N('لَٰكِنَّ: لِلِاسْتِدْرَاكِ','mais',null,I('Elle corrige ce que la phrase d’avant pouvait laisser croire.','تُزِيلُ مَا قَدْ يُتَوَهَّمُ مِنَ الْكَلَامِ السَّابِقِ.'),[['وَلَٰكِنَّ أَكْثَرَهُمْ لَا يَعْلَمُونَ','6:37']]),
    N('لَيْتَ: لِلتَّمَنِّي','si seulement',null,I('Un souhait impossible ou très difficile.','طَلَبُ مَا لَا يُمْكِنُ أَوْ مَا يَعْسُرُ.'),[['يَا لَيْتَنَا نُرَدُّ','6:27']]),
    N('لَعَلَّ: لِلتَّرَجِّي وَالتَّوَقُّعِ','peut-être',null,I('Une chose possible : on l’espère, ou on s’y attend.','فِي الْأَمْرِ الْمُمْكِنِ.'),[['لَعَلَّ السَّاعَةَ قَرِيبٌ','42:17']])
  ]),
  N('إِعْرَابُهَا هِيَ','l’analyse de la particule','mab',I('Ce sont des particules : figées sur la fatḥa, sans aucun état.','تُعْرَبُ إِعْرَابَ الْحُرُوفِ: مَبْنِيَّةٌ عَلَى الْفَتْحِ لَا مَحَلَّ لَهَا.')),
  N('لَا النَّافِيَةُ لِلْجِنْسِ','لَا qui nie toute la catégorie','muq',I('« Il n’y a aucun… ». Elle agit comme إِنَّ, mais son nom ne porte jamais de tanwîn.','تَعْمَلُ عَمَلَ «إِنَّ»، وَاسْمُهَا بِلَا تَنْوِينٍ.'),null,[
    N('عَمَلُهَا','son effet',null,null,[['لَا إِكْرَاهَ فِي الدِّينِ','2:256']]),
    N('شُرُوطُهَا','ses conditions',null,I('S’il en manque une, elle nie toujours, mais elle n’agit plus ainsi.','إِذَا فُقِدَ شَرْطٌ لَمْ تَعْمَلْ هَذَا الْعَمَلَ.'),null,[
      N('اسْمُهَا وَخَبَرُهَا نَكِرَتَانِ','tous deux indéfinis',null,I('Ici le nom est défini : لَا n’agit pas.','«الشَّمْسُ» مَعْرِفَةٌ، فَلَمْ تَعْمَلْ.'),[['لَا الشَّمْسُ يَنْبَغِي لَهَا','36:40']]),
      N('مُتَّصِلَةٌ بِاسْمِهَا','collée à son nom',null,I('Ici فِيهَا les sépare : لَا n’agit pas.','فَصَلَتْ «فِيهَا» بَيْنَهُمَا، فَلَمْ تَعْمَلْ.'),[['لَا فِيهَا غَوْلٌ','37:47']]),
      N('لَا يَسْبِقُهَا حَرْفُ جَرٍّ','sans préposition devant',null,I('« Il voyagea sans provision » : après بِـ, le nom est au جَرٌّ. Exemple hors Coran.','مِثَالٌ مِنْ غَيْرِ الْقُرْآنِ.'),[['سَافَرَ بِلَا زَادٍ']]),
      N('غَيْرُ مُكَرَّرَةٍ','non répétée',null,I('Répétée, elle peut cesser d’agir, comme ici.','إِذَا تَكَرَّرَتْ جَازَ أَلَّا تَعْمَلَ.'),[['لَا لَغْوٌ فِيهَا وَلَا تَأْثِيمٌ','52:23']])
    ])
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
/* Les six particules : [particule, sens fr, sens ar] */
const PARTS = [['إِنَّ','certes','التَّوْكِيدُ'],['أَنَّ','que','التَّوْكِيدُ'],['كَأَنَّ','comme si','التَّشْبِيهُ'],['لَٰكِنَّ','mais','الِاسْتِدْرَاكُ'],['لَيْتَ','si seulement','التَّمَنِّي'],['لَعَلَّ','peut-être','التَّرَجِّي وَالتَّوَقُّعُ']];
const CHIPS = () => `<div class="tex" style="margin:8px 0 12px">${PARTS.map(v=>`<span class="chip harf">${ar(v[0])} <small>${T(v[1], v[2])}</small></span>`).join(' ')}</div>`;
const HB = 'حَرْفٌ نَاسِخٌ', IS = 'اسْمُهَا', KB = 'خَبَرُهَا';
L11.prof = [
  () => `${K2()}
    <h1>${T(`${ar('إِنَّ')} entre, le début change`,'دَخَلَتْ إِنَّ فَتَغَيَّرَ الْأَوَّلُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Reprenons le verset qui ouvrait la leçon 10. Cette fois, c’est une particule qui vient se placer devant. Compare les fins.','هَذِهِ آيَةُ الدَّرْسِ الْمَاضِي، وَقَدْ دَخَلَ عَلَى كَلِمَاتِهَا هُنَا حَرْفٌ. قَارِنْ بَيْنَ الْأَوَاخِرِ.')}</p>
    </div>
    <p class="step-label">${T('1. La phrase d’origine','١. الْجُمْلَةُ الْأَصْلِيَّةُ')}</p>
    ${SENT([['وَاللَّهُ','2:218','raf','مُبْتَدَأٌ'],['غَفُورٌ','2:218','mar','خَبَرٌ']],'Et Allah est Pardonneur…')}
    <p class="step-label">${T(`2. Avec ${ar('إِنَّ')}`,'٢. بَعْدَ دُخُولِ إِنَّ')}</p>
    ${SENT([['إِنَّ','2:173','harf',HB],['اللَّهَ','2:173','nasb',IS],['غَفُورٌ','2:173','raf',KB]],'Certes, Allah est Pardonneur…')}
    <p class="step-label">${T(`3. Pour comparer, avec ${ar('كَانَ')}`,'٣. وَقَارِنْ بِـ«كَانَ»')}</p>
    ${SENT([['وَكَانَ','4:96','fiil','فِعْلٌ نَاسِخٌ'],['اللَّهُ','4:96','raf',IS],['غَفُورًا','4:96','nasb',KB]],'Et Allah est Pardonneur…')}
    <div class="note">${T(`Avec ${ar('إِنَّ')}, le premier passe au ${ar('نَصْبٌ')} et le second garde son ${ar('رَفْعٌ')}. Avec ${ar('كَانَ')}, c’est le contraire. Retiens l’une, tu as l’autre.`,'«إِنَّ» تَنْصِبُ الْأَوَّلَ وَيَبْقَى الثَّانِي مَرْفُوعًا، وَ«كَانَ» بِالْعَكْسِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Les nouveaux noms des deux piliers','اسْمُهَا وَخَبَرُهَا')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Comme avec ${ar('كَانَ')}, les deux piliers changent de nom, parce qu’un mot agit maintenant sur eux.`,'تَغَيَّرَ اسْمُ الرُّكْنَيْنِ كَمَا تَغَيَّرَ مَعَ «كَانَ»، لِأَنَّ حَرْفًا عَمِلَ فِيهِمَا.')}</p>
    </div>
    <div class="card">
      <p style="margin:0 0 8px">${T(`Le ${ar('مُبْتَدَأٌ')} devient <b>${ar('اسْمُ إِنَّ')}</b>, « le nom de إِنَّ ». Il est au ${ar('نَصْبٌ')}.`,'<b>الْمُبْتَدَأُ</b> يَصِيرُ <b>اسْمَ إِنَّ</b>، وَهُوَ مَنْصُوبٌ.')}</p>
      <p style="margin:0">${T(`Le ${ar('خَبَرٌ')} devient <b>${ar('خَبَرُ إِنَّ')}</b>. Il est au ${ar('رَفْعٌ')}.`,'<b>الْخَبَرُ</b> يَصِيرُ <b>خَبَرَ إِنَّ</b>، وَهُوَ مَرْفُوعٌ.')}</p>
    </div>
    ${CARDS([['إِنَّ','2:173',HI],['اللَّهَ','2:173',NM('fatha')],['غَفُورٌ','2:173',KH('damma')]])}
    <div class="note">${T(`${ar('كَانَ')} est un verbe : on l’analyse selon son temps. ${ar('إِنَّ')} est une particule : son analyse est toujours la même, figée sur la fatḥa et sans aucun état. Cela vaut pour les six.`,'«كَانَ» فِعْلٌ يُعْرَبُ بِحَسَبِ زَمَنِهِ، وَ«إِنَّ» حَرْفٌ مَبْنِيٌّ عَلَى الْفَتْحِ لَا مَحَلَّ لَهُ، وَكَذَلِكَ أَخَوَاتُهَا.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Six particules, cinq sens','سِتَّةُ أَحْرُفٍ وَمَعَانِيهَا')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Toutes ont le même effet. Pour les distinguer, demande-toi ce que chacune ajoute au sens.','عَمَلُهَا وَاحِدٌ، وَيَتَمَيَّزُ كُلُّ حَرْفٍ بِمَعْنَاهُ.')}</p>
    </div>
    ${ROWS([['harf',['إِنَّ السَّاعَةَ آتِيَةٌ','20:15'],'إِنَّ',{fr:'Affirmer avec force : « certes, l’Heure va venir ».',ar:'لِلتَّوْكِيدِ.'}],
            ['harf',['بِأَنَّ رَبَّكَ أَوْحَىٰ لَهَا','99:5'],'أَنَّ',{fr:'Affirmer aussi, mais à l’intérieur d’une phrase : « parce que ton Seigneur le lui aura inspiré ».',ar:'لِلتَّوْكِيدِ أَيْضًا، وَتَتَّصِلُ بِمَا قَبْلَهَا.'}],
            ['harf',['كَأَنَّهُنَّ بَيْضٌ مَكْنُونٌ','37:49'],'كَأَنَّ',{fr:'Comparer : « comme si elles étaient des œufs bien préservés ».',ar:'لِلتَّشْبِيهِ.'}],
            ['harf',['وَلَٰكِنَّ عَذَابَ اللَّهِ شَدِيدٌ','22:2'],'لَٰكِنَّ',{fr:'Corriger une fausse idée : ils semblent ivres et ne le sont pas, « mais le châtiment d’Allah est dur ».',ar:'لِلِاسْتِدْرَاكِ: لَيْسُوا سُكَارَى كَمَا يُظَنُّ.'}],
            ['harf',['يَا لَيْتَنِي كُنْتُ تُرَابًا','78:40'],'لَيْتَ',{fr:'Souhaiter l’impossible : « si seulement j’étais poussière ! »',ar:'لِلتَّمَنِّي، وَهُوَ هُنَا مُسْتَحِيلٌ.'}],
            ['harf',['لَعَلَّهُ يَزَّكَّىٰ','80:3'],'لَعَلَّ',{fr:'Espérer le possible : « peut-être se purifiera-t-il ».',ar:'لِلتَّرَجِّي، وَهُوَ فِي الْمُمْكِنِ.'}]])}
    <div class="note">${T(`${ar('لَعَلَّ')} sert aussi à dire qu’on s’attend à une chose, même redoutée : ${ar('لَعَلَّ السَّاعَةَ قَرِيبٌ')}, « peut-être l’Heure est-elle proche » (42:17).`,'وَتَأْتِي «لَعَلَّ» لِلتَّوَقُّعِ أَيْضًا، كَمَا فِي «لَعَلَّ السَّاعَةَ قَرِيبٌ».')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`Son nom : le ${ar('نَصْبٌ')} sous tous ses signes`,'اسْمُهَا وَعَلَامَاتُ نَصْبِهِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Le nom de ${ar('إِنَّ')} n’a pas toujours une fatḥa. Reprends les signes de la leçon 5.`,'عَلَامَةُ نَصْبِ اسْمِهَا الْفَتْحَةُ، أَوْ مَا يَنُوبُ عَنْهَا.')}</p>
    </div>
    ${ROWS([['nasb',['إِنَّ الْإِنْسَانَ لَيَطْغَىٰ','96:6'],'الْفَتْحَةُ',{fr:'La fatḥa, signe habituel : « certes, l’homme dépasse les limites ».',ar:'وَهِيَ الْأَصْلُ.'}],
            ['nasb',['إِنَّ أَبَانَا لَفِي ضَلَالٍ مُبِينٍ','12:8'],'الْأَلِفُ',{fr:'L’alif, pour les cinq noms. « Notre père est dans une erreur évidente », disent les frères de Joseph.',ar:'لِأَنَّ «أَبَا» مِنَ الْأَسْمَاءِ الْخَمْسَةِ.'}],
            ['nasb',['إِنَّ الْمُتَّقِينَ فِي جَنَّاتٍ وَعُيُونٍ','51:15'],'الْيَاءُ',{fr:'Le ي, au pluriel masculin régulier : « certes, les pieux sont parmi jardins et sources ».',ar:'لِأَنَّهُ جَمْعُ مُذَكَّرٍ سَالِمٌ.'}],
            ['nasb',['إِنَّ الْحَسَنَاتِ يُذْهِبْنَ السَّيِّئَاتِ','11:114'],'الْكَسْرَةُ',{fr:'La kasra, au pluriel féminin régulier : « certes, les bonnes actions effacent les mauvaises ».',ar:'لِأَنَّهُ جَمْعُ مُؤَنَّثٍ سَالِمٌ.'}]])}
    <p class="step-label">${T('Ou un pronom collé à la particule','أَوْ ضَمِيرٌ مُتَّصِلٌ بِهَا')}</p>
    ${CARDS([['كَأَنَّهُمْ','63:4',NX('suk','كَأَنَّ')]])}
    <div class="note">${T(`Le nom de ${ar('إِنَّ')} n’est jamais caché dans la particule. Un verbe comme ${ar('كَانَ')} peut cacher un pronom ; une particule, non. Et dans ${ar('إِنَّا')}, il y a bien un pronom : ${ar('إِنَّ')} + ${ar('نَا')}, avec un ن en moins.`,'لَا يَسْتَتِرُ اسْمُ «إِنَّ» فِيهَا، لِأَنَّهَا حَرْفٌ. وَأَصْلُ «إِنَّا»: «إِنَّنَا»، فَحُذِفَتْ نُونٌ لِلتَّخْفِيفِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`Son ${ar('خَبَرٌ')} : trois formes et deux surprises`,'خَبَرُهَا')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Il garde les formes de la leçon 9 : un nom, une quasi-phrase ou une phrase. Le nom porte le signe du ${ar('رَفْعٌ')} ; les deux autres sont en position de ${ar('رَفْعٌ')}.`,'يَكُونُ مُفْرَدًا أَوْ شِبْهَ جُمْلَةٍ أَوْ جُمْلَةً، كَمَا سَبَقَ فِي خَبَرِ الْمُبْتَدَإِ.')}</p>
    </div>
    ${SENT([['وَلَٰكِنَّ','5:81','harf',HB],['كَثِيرًا','5:81','nasb',IS],['مِنْهُمْ','5:81','oth','نَعْتٌ'],['فَاسِقُونَ','5:81','raf',KB]],'… mais beaucoup d’entre eux sont pervers.')}
    ${SENT([['يَا لَيْتَ','36:26','harf',HB],['قَوْمِي','36:26','nasb',IS],['يَعْلَمُونَ','36:26','raf','خَبَرُهَا: جُمْلَةٌ فِعْلِيَّةٌ']],'Si seulement mon peuple savait !')}
    <p class="step-label">${T(`1. Un ${ar('لَـ')} peut renforcer l’affirmation`,'١. قَدْ تَدْخُلُ لَامُ التَّوْكِيدِ')}</p>
    ${SENT([['إِنَّ','103:2','harf',HB],['الْإِنْسَانَ','103:2','nasb',IS],['لَفِي خُسْرٍ','103:2','raf','خَبَرُهَا: شِبْهُ جُمْلَةٍ']],'Certes, l’homme est en perdition.')}
    <p class="small muted">${T(`Ce ${ar('لَـ')} ne change la fin d’aucun mot. Ce n’est pas la préposition ${ar('لِـ')}.`,'هَذِهِ اللَّامُ لِلتَّوْكِيدِ، لَا تَعْمَلُ شَيْئًا، وَلَيْسَتْ حَرْفَ جَرٍّ.')}</p>
    <p class="step-label">${T(`2. Une quasi-phrase peut passer devant le nom`,'٢. قَدْ يَتَقَدَّمُ الْخَبَرُ إِذَا كَانَ شِبْهَ جُمْلَةٍ')}</p>
    ${SENT([['إِنَّ','94:6','harf',HB],['مَعَ الْعُسْرِ','94:6','raf','خَبَرُهَا مُقَدَّمٌ'],['يُسْرًا','94:6','nasb','اسْمُهَا مُؤَخَّرٌ']],'Certes, avec la difficulté vient une facilité.')}
    <p class="small muted">${T(`Le dernier mot est au ${ar('نَصْبٌ')} : c’est lui, le nom de ${ar('إِنَّ')}. Fie-toi aux fins, pas à l’ordre.`,'«يُسْرًا» مَنْصُوبٌ، فَهُوَ اسْمُ «إِنَّ» وَإِنْ تَأَخَّرَ.')}</p>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`${ar('لَا')} qui nie toute la catégorie`,'لَا النَّافِيَةُ لِلْجِنْسِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Parfois, la particule ${ar('لَا')} agit comme ${ar('إِنَّ')}. Elle ne nie alors pas une chose précise, mais tout ce qui porte ce nom : « il n’y a aucun… ».`,'تَعْمَلُ «لَا» عَمَلَ «إِنَّ» إِذَا نَفَتِ الْجِنْسَ كُلَّهُ، أَيْ كُلَّ مَا يَشْمَلُهُ الِاسْمُ.')}</p>
    </div>
    ${SENT([['لَا','2:256','harf','نَافِيَةٌ لِلْجِنْسِ'],['إِكْرَاهَ','2:256','nasb',IS],['فِي الدِّينِ','2:256','raf','خَبَرُهَا: شِبْهُ جُمْلَةٍ']],'Nulle contrainte en religion.')}
    <p class="step-label">${T('Une différence : pas de tanwîn','اسْمُهَا لَا يُنَوَّنُ')}</p>
    ${CARDS([['لَا','2:256',HL],['إِكْرَاهَ','2:256',NL],['فِي الدِّينِ','2:256',KS('لَا')]])}
    <p class="small muted">${T(`On dit ${ar('إِكْرَاهَ')}, jamais ${ar('إِكْرَاهًا')}. Comme cette fatḥa ne reçoit pas de tanwîn, on analyse ici le nom comme figé sur la fatḥa, à une place de ${ar('نَصْبٌ')}.`,'نَقُولُ «إِكْرَاهَ» لَا «إِكْرَاهًا»، فَهُوَ مَبْنِيٌّ عَلَى الْفَتْحِ فِي مَحَلِّ نَصْبٍ.')}</p>
    <p class="step-label">${T(`Le ${ar('خَبَرٌ')} est souvent sous-entendu`,'وَيَكْثُرُ حَذْفُ خَبَرِهَا')}</p>
    ${SENT([['لَا','47:19','harf','نَافِيَةٌ لِلْجِنْسِ'],['إِلَٰهَ','47:19','nasb',IS],['إِلَّا اللَّهُ','47:19','oth','اسْتِثْنَاءٌ']],'Nulle divinité, sauf Allah.')}
    <div class="note">${T(`La parole la plus connue de l’islam contient cette ${ar('لَا')}. Son ${ar('خَبَرٌ')} n’est pas écrit ; on le comprend ainsi : aucune divinité <b>n’est en droit d’être adorée</b>, sauf Allah. Le mot après ${ar('إِلَّا')} viendra à la leçon 20.`,'خَبَرُ «لَا» هُنَا مَحْذُوفٌ تَقْدِيرُهُ «حَقٌّ»، أَيْ: لَا مَعْبُودَ بِحَقٍّ إِلَّا اللَّهُ. وَسَيَأْتِي بَابُ الْمُسْتَثْنَى.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`Quand ${ar('لَا')} agit-elle ainsi ?`,'شُرُوطُ عَمَلِ لَا')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Il faut quatre conditions. Voici trois versets où il en manque une, et où ${ar('لَا')} laisse le nom au ${ar('رَفْعٌ')}.`,'لِعَمَلِهَا أَرْبَعَةُ شُرُوطٍ. وَهَذِهِ آيَاتٌ فُقِدَ فِي كُلٍّ مِنْهَا شَرْطٌ، فَلَمْ تَعْمَلْ.')}</p>
    </div>
    <div class="card">
      <p style="margin:0 0 8px">${T(`<b>1.</b> Son nom et son ${ar('خَبَرٌ')} sont indéfinis.`,'<b>١.</b> أَنْ يَكُونَ اسْمُهَا وَخَبَرُهَا نَكِرَتَيْنِ.')}</p>
      <p style="margin:0 0 8px">${T('<b>2.</b> Rien ne la sépare de son nom.','<b>٢.</b> أَلَّا يَفْصِلَ بَيْنَهَا وَبَيْنَ اسْمِهَا فَاصِلٌ.')}</p>
      <p style="margin:0 0 8px">${T('<b>3.</b> Aucune préposition ne la précède.','<b>٣.</b> أَلَّا يَدْخُلَ عَلَيْهَا حَرْفُ جَرٍّ.')}</p>
      <p style="margin:0">${T('<b>4.</b> Elle n’est pas répétée.','<b>٤.</b> أَلَّا تَكُونَ مُكَرَّرَةً.')}</p>
    </div>
    <p class="step-label">${T('Trois contre-exemples','ثَلَاثُ آيَاتٍ لَمْ تَعْمَلْ فِيهَا')}</p>
    ${ROWS([['oth',['لَا الشَّمْسُ يَنْبَغِي لَهَا','36:40'],'مَعْرِفَةٌ',{fr:'Condition 1 : le nom est défini par أَلْ. « Ni le soleil ne peut (rattraper la lune)… »',ar:'الِاسْمُ مَعْرِفَةٌ.'}],
            ['oth',['لَا فِيهَا غَوْلٌ','37:47'],'فَاصِلٌ',{fr:'Condition 2 : فِيهَا les sépare. « Il n’y a en elle aucun mal. »',ar:'فَصَلَ الْجَارُّ وَالْمَجْرُورُ.'}],
            ['oth',['لَا لَغْوٌ فِيهَا وَلَا تَأْثِيمٌ','52:23'],'مُكَرَّرَةٌ',{fr:'Condition 4 : لَا … وَلَا. « Ni parole vaine ni péché. »',ar:'تَكَرَّرَتْ «لَا».'}]])}
    <p class="small muted">${T(`Pour la condition 3, un exemple hors Coran : ${ar('سَافَرَ بِلَا زَادٍ')}, « il voyagea sans provision ». C’est ${ar('بِـ')} qui agit.`,'وَمِثَالُ الثَّالِثِ مِنْ غَيْرِ الْقُرْآنِ: «سَافَرَ بِلَا زَادٍ»، فَالْعَمَلُ لِلْبَاءِ.')}</p>
    <div class="note">${T(`Répétée, elle <b>peut</b> cesser d’agir, ce n’est pas obligé. Dans ${ar('فَلَا رَفَثَ وَلَا فُسُوقَ وَلَا جِدَالَ فِي الْحَجِّ')} (2:197), elle agit trois fois. Regarde la fin du nom : fatḥa sans tanwîn, elle agit.`,'وَإِذَا تَكَرَّرَتْ جَازَ إِعْمَالُهَا أَيْضًا، كَمَا فِي «فَلَا رَفَثَ وَلَا فُسُوقَ وَلَا جِدَالَ فِي الْحَجِّ».')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('La méthode : quatre gestes','الطَّرِيقَةُ: أَرْبَعُ خُطُوَاتٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Dès que tu reconnais une particule de la famille, fais ces quatre gestes.','إِذَا رَأَيْتَ حَرْفًا مِنْ هَذَا الْبَابِ فَاتَّبِعْ هَذِهِ الْخُطُوَاتِ:')}</p>
    </div>
    <div class="card">
      <p style="margin:0 0 8px">${T(`<b>1. Analyse la particule</b> et dis son sens. Un ${ar('مَا')} collé à elle ? Alors elle n’agit plus.`,'<b>١. أَعْرِبِ الْحَرْفَ</b> وَاذْكُرْ مَعْنَاهُ، وَانْظُرْ: هَلِ اتَّصَلَتْ بِهِ «مَا»؟')}</p>
      <p style="margin:0 0 8px">${T(`<b>2. Un pronom est-il collé à elle ?</b> C’est ${ar('اسْمُهَا')}. Sinon, cherche le nom au ${ar('نَصْبٌ')}.`,'<b>٢. اِبْحَثْ عَنِ اسْمِهَا الْمَنْصُوبِ:</b> ضَمِيرٌ مُتَّصِلٌ بِهَا، أَوِ اسْمٌ ظَاهِرٌ بَعْدَهَا.')}</p>
      <p style="margin:0 0 8px">${T(`<b>3. Qu’en dit-on ?</b> C’est ${ar('خَبَرُهَا')}, au ${ar('رَفْعٌ')}.`,'<b>٣. اِبْحَثْ عَمَّا أُخْبِرَ بِهِ عَنْهُ:</b> هُوَ خَبَرُهَا الْمَرْفُوعُ.')}</p>
      <p style="margin:0">${T('<b>4. Vérifie en retirant la particule.</b> Il doit rester une phrase nominale.','<b>٤. تَأَكَّدْ:</b> اِحْذِفِ الْحَرْفَ يَبْقَ مُبْتَدَأٌ وَخَبَرٌ.')}</p>
    </div>
    <p class="step-label">${T('Deux sosies qui n’agissent pas (complément au livre)','شَبِيهَانِ لَا يَعْمَلَانِ')}</p>
    ${ROWS([['oth',['إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ','49:10'],'إِنَّمَا',{fr:'Un مَا collé à إِنَّ bloque son effet : le nom reste au رَفْعٌ. « Les croyants ne sont que des frères. »',ar:'كَفَّتْهَا «مَا» عَنِ الْعَمَلِ، فَـ«الْمُؤْمِنُونَ» مُبْتَدَأٌ.'}],
            ['oth',['لَٰكِنِ الظَّالِمُونَ الْيَوْمَ فِي ضَلَالٍ مُبِينٍ','19:38'],'لَٰكِنْ',{fr:'Sans chadda, لَٰكِنْ n’agit pas. Sa kasra ne sert qu’à la liaison. « Mais les injustes sont aujourd’hui dans une erreur évidente. »',ar:'«لَٰكِنْ» بِلَا تَشْدِيدٍ لَا تَعْمَلُ، وَكُسِرَتْ نُونُهَا لِالْتِقَاءِ السَّاكِنَيْنِ.'}]])}${REPLAY()}`
];

/* ---------- 3. Laboratoire ----------
   Atelier 1 : d'un verset sans نَاسِخٌ à un verset avec. m = place du مُبْتَدَأٌ ; to.v = place de la particule,
   to.n = place de son nom (absente si c'est un pronom collé), to.h = places du خَبَرٌ ;
   nm = formes proposées, la bonne en premier ; s = sens de la particule ; a, b = analyses.
   Atelier 2 : [[texte, 'S:V'], ce qui suit لَا, {fr, ar}]. */
const SENS = ['ptaw','ptas','pist','ptam','ptar'];
const LAB = [
  {k:'tap', ref:'2:218', words:['وَاللَّهُ','غَفُورٌ','رَحِيمٌ'], m:0, nm:['اللَّهَ','اللَّهُ','اللَّهِ'], s:'ptaw',
   to:{k:'tap', ref:'2:173', words:['إِنَّ','اللَّهَ','غَفُورٌ','رَحِيمٌ'], v:0, n:1, h:[2,3]}, a:NM('fatha'), b:KH('damma'), fr:'غَفُورٌ et رَحِيمٌ n’ont pas bougé : deux خَبَرٌ, toujours au رَفْعٌ.'},
  {k:'tap', ref:'57:16', words:['وَكَثِيرٌ','مِنْهُمْ','فَاسِقُونَ'], m:0, nm:['كَثِيرًا','كَثِيرٌ','كَثِيرٍ'], s:'pist',
   to:{k:'tap', ref:'5:81', words:['وَلَٰكِنَّ','كَثِيرًا','مِنْهُمْ','فَاسِقُونَ'], v:0, n:1, h:[3]}, a:NM('fatha','لَٰكِنَّ'), b:KH('waw','لَٰكِنَّ'), fr:'« Et beaucoup d’entre eux sont pervers », puis « mais beaucoup… ». فَاسِقُونَ garde son و.'},
  {k:'tap', ref:'54:46', words:['السَّاعَةُ','مَوْعِدُهُمْ'], m:0, nm:['السَّاعَةَ','السَّاعَةُ','السَّاعَةِ'], s:'ptar',
   to:{k:'tap', ref:'42:17', words:['لَعَلَّ','السَّاعَةَ','قَرِيبٌ'], v:0, n:1, h:[2]}, a:NM('fatha','لَعَلَّ'), b:KH('damma','لَعَلَّ'), fr:'« L’Heure est leur rendez-vous », puis « peut-être l’Heure est-elle proche ».'},
  {k:'tap', ref:'28:23', words:['وَأَبُونَا','شَيْخٌ','كَبِيرٌ'], m:0, nm:['أَبَانَا','أَبُونَا','أَبِينَا'], s:'ptaw',
   to:{k:'tap', ref:'12:8', words:['إِنَّ','أَبَانَا','لَفِي','ضَلَالٍ','مُبِينٍ'], v:0, n:1, h:[2,3]}, a:NM('alif'), b:KS(), fr:'أَبٌ est l’un des cinq noms : و au رَفْعٌ, alif au نَصْبٌ. Les filles de Madyan, puis les frères de Joseph, parlent de leur père.'},
  {k:'tap', ref:'63:4', words:['هُمُ','الْعَدُوُّ'], m:0, nm:['كَأَنَّهُمْ','كَأَنَّ هُمْ','هُمْ كَأَنَّ'], s:'ptas',
   to:{k:'tap', ref:'63:4', words:['كَأَنَّهُمْ','خُشُبٌ','مُسَنَّدَةٌ'], v:0, h:[1]}, a:NX('suk','كَأَنَّ'), b:KH('damma','كَأَنَّ'), fr:'Le même verset : « ce sont eux, l’ennemi » et « on dirait des poutres adossées ». Le pronom séparé هُمْ vient se coller à la particule.'},
  {k:'tap', ref:'2:254', words:['وَالْكَافِرُونَ','هُمُ','الظَّالِمُونَ'], m:0, nm:['الْكَافِرِينَ','الْكَافِرُونَ'], s:'ptaw',
   to:{k:'tap', ref:'4:101', words:['إِنَّ','الْكَافِرِينَ','كَانُوا','لَكُمْ','عَدُوًّا','مُبِينًا'], v:0, n:1, h:[2,3,4,5]}, a:NM('ya'), b:KV(), fr:'Pluriel masculin régulier : و au رَفْعٌ, ي au نَصْبٌ. Le خَبَرٌ est toute une phrase, qui commence par كَانُوا : « … sont pour vous un ennemi déclaré ».'},
  {k:'tap', ref:'39:67', words:['وَالسَّمَاوَاتُ','مَطْوِيَّاتٌ','بِيَمِينِهِ'], m:0, nm:['السَّمَاوَاتِ','السَّمَاوَاتَ','السَّمَاوَاتُ'], s:'ptaw',
   to:{k:'tap', ref:'21:30', words:['أَنَّ','السَّمَاوَاتِ','وَالْأَرْضَ','كَانَتَا','رَتْقًا'], v:0, n:1, h:[3,4]}, a:NM('kasra','أَنَّ'), b:KV('أَنَّ'), fr:'Pluriel féminin régulier : la kasra est son signe du نَصْبٌ. La preuve juste après : وَالْأَرْضَ, relié à lui, porte une fatḥa. « … que les cieux et la terre formaient une masse compacte ».'},
  {k:'tap', ref:'5:103', words:['وَأَكْثَرُهُمْ','لَا','يَعْقِلُونَ'], m:0, nm:['أَكْثَرَهُمْ','أَكْثَرُهُمْ','أَكْثَرِهِمْ'], s:'pist',
   to:{k:'tap', ref:'6:37', words:['وَلَٰكِنَّ','أَكْثَرَهُمْ','لَا','يَعْلَمُونَ'], v:0, n:1, h:[2,3]}, a:NM('fatha','لَٰكِنَّ'), b:KV('لَٰكِنَّ'), fr:'« Et la plupart d’entre eux ne raisonnent pas », puis « mais la plupart d’entre eux ne savent pas ». Regarde la lettre avant ـهُمْ.'},
  {k:'tap', ref:'12:8', words:['وَنَحْنُ','عُصْبَةٌ'], m:0, nm:['لَيْتَنَا','لَيْتَ نَحْنُ','نَحْنُ لَيْتَ'], s:'ptam',
   to:{k:'tap', ref:'6:27', words:['يَا','لَيْتَنَا','نُرَدُّ'], v:1, h:[2]}, a:NX('suk','لَيْتَ'), b:KV('لَيْتَ'), fr:'« Et nous sommes un groupe solide », puis « si seulement on nous ramenait ! ». نَحْنُ devient ـنَا, collé à la particule.'},
  {k:'tap', ref:'96:3', words:['وَرَبُّكَ','الْأَكْرَمُ'], m:0, nm:['رَبَّكَ','رَبُّكَ','رَبِّكَ'], s:'ptaw',
   to:{k:'tap', ref:'99:5', words:['بِأَنَّ','رَبَّكَ','أَوْحَىٰ','لَهَا'], v:0, n:1, h:[2,3]}, a:NM('fatha','أَنَّ'), b:KV('أَنَّ'), fr:'« Et ton Seigneur est le plus généreux », puis « parce que ton Seigneur le lui aura inspiré ». La préposition بِـ porte sur toute la suite : elle ne change pas la fin de رَبَّكَ.'}
];
const SUITE = {nu:['نَكِرَةٌ بِلَا تَنْوِينٍ','indéfini, sans tanwîn'], tn:['نَكِرَةٌ مُنَوَّنَةٌ','indéfini, avec tanwîn'], df:['مَعْرِفَةٌ','un mot défini'], jr:['جَارٌّ وَمَجْرُورٌ','une préposition']};
const LAA = [
  [['لَا رَيْبَ فِيهِ','2:2'],'nu',{fr:'« Aucun doute à son sujet ». رَيْبَ est son nom, فِيهِ son خَبَرٌ.',ar:'«رَيْبَ» اسْمُهَا، وَ«فِيهِ» خَبَرُهَا.'}],
  [['لَا فِيهَا غَوْلٌ','37:47'],'jr',{fr:'« Il n’y a en elle aucun mal ». فِيهَا sépare لَا de غَوْلٌ, qui redevient un simple مُبْتَدَأٌ.',ar:'فَصَلَتْ «فِيهَا»، فَـ«غَوْلٌ» مُبْتَدَأٌ مُؤَخَّرٌ.'}],
  [['لَا تَثْرِيبَ عَلَيْكُمُ','12:92'],'nu',{fr:'« Aucun reproche ne vous sera fait », dit Joseph à ses frères.',ar:'«تَثْرِيبَ» اسْمُهَا، وَ«عَلَيْكُمْ» خَبَرُهَا.'}],
  [['لَا بَيْعٌ فِيهِ وَلَا خُلَّةٌ','2:254'],'tn',{fr:'« Un jour sans commerce ni amitié ». لَا est répétée, et les noms sont au رَفْعٌ.',ar:'تَكَرَّرَتْ «لَا» فَلَمْ تَعْمَلْ.'}],
  [['لَا الشَّمْسُ يَنْبَغِي لَهَا','36:40'],'df',{fr:'« Ni le soleil ne peut… ». Le nom porte أَلْ : لَا ne peut pas nier toute une catégorie.',ar:'«الشَّمْسُ» مَعْرِفَةٌ.'}],
  [['فَلَا غَالِبَ لَكُمْ','3:160'],'nu',{fr:'« Nul ne pourra vous vaincre ». غَالِبَ est son nom, لَكُمْ son خَبَرٌ.',ar:'«غَالِبَ» اسْمُهَا، وَ«لَكُمْ» خَبَرُهَا.'}],
  [['لَا هُنَّ حِلٌّ لَهُمْ','60:10'],'df',{fr:'« Elles ne leur sont pas permises ». Un pronom est toujours défini.',ar:'«هُنَّ» ضَمِيرٌ، وَالضَّمِيرُ مَعْرِفَةٌ.'}],
  [['لَا عِلْمَ لَنَا','2:32'],'nu',{fr:'« Nous n’avons aucun savoir », disent les anges.',ar:'«عِلْمَ» اسْمُهَا، وَ«لَنَا» خَبَرُهَا.'}]
];
const ASK = [
  {fr:'Geste 1 : une particule de la famille va entrer. Quel mot va passer au نَصْبٌ ? Touche-le.', ar:'الْخُطْوَةُ ١: سَيَدْخُلُ حَرْفٌ نَاسِخٌ، فَأَيُّ كَلِمَةٍ سَتُنْصَبُ؟ الْمِسْهَا.'},
  {fr:'Geste 2 : quelle forme prend-il dans le verset d’arrivée ?', ar:'الْخُطْوَةُ ٢: كَيْفَ يَصِيرُ فِي الْآيَةِ الثَّانِيَةِ؟'},
  {fr:'Geste 3 : qu’ajoute la particule au sens ?', ar:'الْخُطْوَةُ ٣: مَا مَعْنَى الْحَرْفِ؟'}];
const HINT = [
  {fr:'Avec إِنَّ, c’est le premier pilier qui change. De qui ou de quoi parle-t-on ?', ar:'الَّذِي يَتَغَيَّرُ هُوَ الْمُبْتَدَأُ. عَمَّنْ نَتَحَدَّثُ؟'},
  {fr:'Un nom prend son signe du نَصْبٌ (fatḥa, alif, ي ou kasra). Un pronom se colle à la particule.', ar:'لِلِاسْمِ عَلَامَةُ نَصْبِهِ: الْفَتْحَةُ أَوِ الْأَلِفُ أَوِ الْيَاءُ أَوِ الْكَسْرَةُ، وَالضَّمِيرُ يَتَّصِلُ بِالْحَرْفِ.'},
  {fr:'إِنَّ et أَنَّ affirment, كَأَنَّ compare, لَٰكِنَّ corrige, لَيْتَ souhaite, لَعَلَّ espère ou s’attend.', ar:'تَذَكَّرْ مَعَانِيَ الْحُرُوفِ السِّتَّةِ.'}];
if (saved.lab11){ L11.ui.lab.st = saved.lab11.st || {}; L11.ui.lab.la = saved.lab11.la || {}; }
const keep = d => { saved.lab11 = {st:d.st, la:d.la}; persist(); };
const picker = (n, cur, done, attr) => `<div class="word-pick small5" role="group">${[...Array(n).keys()].map(i=>`<button type="button" ${attr}="${i}" class="${i===cur?'on':''} ${done[i]?'found':''}" aria-label="${T('Passage','الْمَقْطَعُ')} ${AN(i+1)}">${AN(i+1)}</button>`).join('')}</div>`;
const count = (o, n) => `<p class="step-label">${T(`${Object.keys(o).length} / ${n} passages réussis`,`${AN(Object.keys(o).length)} / ${AN(n)}`)}</p>`;
const nextBtn = () => `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l11next="1">${T('Passage suivant','الْمَقْطَعُ التَّالِي')}</button></div>`;
const optBtn = (id, a, fr, d) => `<button type="button" data-l11a="${id}" class="${d.bad===id?'wrong':''}"><span lang="ar">${a}</span>${fr?T(`<small>${fr}</small>`,''):''}</button>`;
const ask = (d, hint, q) => `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(hint)}` : L(q)}</p>`;
const labInna = d => {
  const w = LAB[d.w], t = w.to, full = d.n===3, at = t.n ?? t.v;
  const cls = i => d.n>0 && i===w.m ? 'on raf' : d.bad===String(i) ? 'wrong' : '';
  const clsTo = i => i===at ? 'on nasb' : i===t.v ? 'on harf' : full && t.h.includes(i) ? 'on raf' : '';
  /* Ordre décalé selon le passage, pour que la bonne réponse ne soit pas toujours à la même place */
  const ends = w.nm.map((_,i)=>(i+d.w+1)%w.nm.length).map(i=>optBtn('o'+i, w.nm[i], '', d)).join('');
  return `${picker(LAB.length, d.w, d.st, 'data-l11w')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" data-l11t="${i}" class="${cls(i)}" ${d.n>0?'disabled':''}>${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${d.n>0 ? `<div class="vx-down" aria-hidden="true">↓</div>
      <div class="tap-words enq">${t.words.map((x,i)=>d.n===1 && i>=at ? (i===at ? '<button type="button" disabled class="todo">؟</button>' : '') : `<button type="button" lang="ar" disabled class="${clsTo(i)}">${x}</button>`).join('')}</div>
      <div>${refTag(t.ref)}</div>` : ''}
      ${full ? `<span class="chip nasb">${ar(t.words[at])}</span><span class="formule" lang="ar" dir="rtl">${phrase(w.a)}</span>
      <span class="chip raf">${ar(t.h.map(i=>t.words[i]).join(' '))}</span><span class="formule" lang="ar" dir="rtl">${phrase(w.b)}</span>${T(`<div class="lab-msg">${w.fr}</div>`,'')}` : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT[d.n], ASK[d.n])}
    ${d.n>0 ? `<div class="signs ${d.n===1&&w.nm.length===2?'c2':''}" role="group">${d.n===1 ? ends : SENS.map(k=>optBtn(k, CATS[k].ar, CATS[k].fr, d)).join('')}</div>` : ''}`}
    ${count(d.st, LAB.length)}`;
};
const labLa = d => {
  const [[t, ref], k, why] = LAA[d.x], acts = k==='nu';
  return `${picker(LAA.length, d.x, d.la, 'data-l11x')}
    <div class="lab-tile small5" id="tile">
      <div class="lab-word" lang="ar" dir="rtl">${t}</div><div>${refTag(ref)}</div>
      ${d.ok ? `<span class="chip ${acts?'nasb':'oth'}" style="margin-top:8px">${acts ? T('Elle agit comme إِنَّ','تَعْمَلُ عَمَلَ «إِنَّ»') : T('Elle n’agit pas','لَا تَعْمَلُ')}</span><div class="lab-msg">${L(why)}</div>` : ''}
    </div>
    ${d.ok ? nextBtn() : `${ask(d, {fr:'Regarde le mot juste après لَا : porte-t-il أَلْ, un tanwîn, ou une simple fatḥa ?', ar:'انْظُرْ إِلَى الْكَلِمَةِ بَعْدَ «لَا» وَإِلَى آخِرِهَا.'}, {fr:'Que trouves-tu juste après لَا ?', ar:'مَاذَا بَعْدَ «لَا» مُبَاشَرَةً؟'})}
    <div class="signs c2" role="group">${Object.keys(SUITE).map(s=>optBtn(s, SUITE[s][0], SUITE[s][1], d)).join('')}</div>`}
    ${count(d.la, LAA.length)}`;
};
L11.renderLab = () => {
  const d = L11.ui.lab;
  return `
    <p class="kicker">${T('Étape 3 · Avec inna','الْخُطْوَةُ ٣ · دُخُولُ إِنَّ')}</p>
    <h1>${d.m ? T(`${ar('لَا')} agit, ou pas ?`,'هَلْ تَعْمَلُ لَا؟') : T('Fais entrer la particule','أَدْخِلِ الْحَرْفَ النَّاسِخَ')}</h1>
    <div class="lab-tabs" role="group">${[T(`${ar('إِنَّ')} et ses sœurs`,'إِنَّ وَأَخَوَاتُهَا'), T(`Le test de ${ar('لَا')}`,'اخْتِبَارُ لَا')].map((x,i)=>`<button type="button" class="ghost ${d.m===i?'on':''}" aria-pressed="${d.m===i}" data-l11m="${i}">${x}</button>`).join('')}</div>
    <div class="prof">${PROF()}<p>${d.m ? T('Un seul coup d’œil suffit : regarde ce qui vient juste après لَا, et tu sauras si elle agit comme إِنَّ.','انْظُرْ إِلَى مَا بَعْدَ «لَا» مُبَاشَرَةً تَعْرِفْ: أَتَعْمَلُ عَمَلَ «إِنَّ» أَمْ لَا.')
      : T('Pars d’une phrase nominale du Coran et fais les trois gestes. Tu arriveras à un <b>autre passage</b>, où une particule de la famille est entrée.','ابْدَأْ بِجُمْلَةٍ اسْمِيَّةٍ مِنَ الْقُرْآنِ، وَاعْمَلِ الْخُطُوَاتِ الثَّلَاثَ، تَصِلْ إِلَى <b>مَوْضِعٍ آخَرَ</b> دَخَلَ فِيهِ حَرْفٌ مِنْ هَذَا الْبَابِ.')}</p></div>
    ${d.m ? labLa(d) : labInna(d)}`;
};
L11.onClick = e => {
  const d = L11.ui.lab, hit = k => { const b = e.target.closest(`[data-l11${k}]`); return b && b.dataset['l11'+k]; };
  const go = o => { Object.assign(d, {n:0, ok:false, bad:null}, o); render(); return true; };
  const next = (n, cur, done) => { const left = [...Array(n).keys()].map(k=>(cur+1+k)%n); return left.find(k=>!done[k]) ?? left[0]; };
  const m = hit('m'), pw = hit('w'), px = hit('x');
  if (m) return go({m:+m});
  if (pw) return go({w:+pw});
  if (px) return go({x:+px});
  if (hit('next')) return go(d.m ? {x:next(LAA.length, d.x, d.la)} : {w:next(LAB.length, d.w, d.st)});
  const v = hit('t') || hit('a'); if (!v) return false;
  if (d.m){
    if (v===LAA[d.x][1]){ d.ok = true; d.bad = null; d.la[d.x] = 1; keep(d); } else d.bad = v;
  } else {
    const w = LAB[d.w];
    if (d.n===0 ? +v===w.m : d.n===1 ? v==='o0' : v===w.s){
      d.n++; d.bad = null;
      if (d.n===3){ d.st[d.w] = 1; keep(d); }
    } else d.bad = v;
  }
  render(true); return true;
};

/* ---------- 4. Versets ---------- */
L11.exTitle = {fr:'La particule, son nom, son خَبَرٌ', ar:'الْحَرْفُ وَاسْمُهُ وَخَبَرُهُ'};
L11.exProf = {fr:'Dans chaque verset, repère la particule, puis son nom, puis ce qu’on en dit. Touche ensuite les mots pour vérifier : chaque rôle a sa couleur, rappelée sous le verset.',
              ar:'عَيِّنْ فِي كُلِّ آيَةٍ الْحَرْفَ النَّاسِخَ، ثُمَّ اسْمَهُ، ثُمَّ خَبَرَهُ، وَالْمِسِ الْكَلِمَاتِ لِتَتَأَكَّدَ.'};
L11.exLegend = () => `<div class="legend">${['inr','isin','khin','reste'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …]). */
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', note); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], x[2]));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
const SHN = v => ['Avec la préposition, il forme le خَبَرٌ : une quasi-phrase, en position de رَفْعٌ.', `وَشِبْهُ الْجُمْلَةِ فِي مَحَلِّ رَفْعٍ خَبَرُ «${v||'إِنَّ'}».`];
const LAM = ['Il renforce l’affirmation et ne change aucune fin.','وَهِيَ لَامُ التَّوْكِيدِ.'];
L11.verses = [
  {ref:'2:173', tr:'Certes, Allah est Pardonneur, Miséricordieux.', words:[
    M('إِنَّ', HI, ['Elle affirme avec force.','وَهُوَ لِلتَّوْكِيدِ.']),
    M('اللَّهَ', NM('fatha'), ['Sans la particule, on dirait اللَّهُ.','وَأَصْلُهُ مُبْتَدَأٌ.']),
    M('غَفُورٌ', KH('damma'), ['Il garde le رَفْعٌ qu’il avait comme خَبَرٌ du مُبْتَدَأٌ.','وَأَصْلُهُ خَبَرُ الْمُبْتَدَإِ.']),
    M('رَحِيمٌ', KH('damma'), ['C’est un second خَبَرٌ.','وَهُوَ خَبَرٌ ثَانٍ.'])]},
  {ref:'103:2', tr:'Certes, l’homme est en perdition.', words:[
    M('إِنَّ', HI),
    M('الْإِنْسَانَ', NM('fatha')),
    M('لَفِي', [['لَـ',H('fat'),LAM],['فِي',HK('suk')]]),
    M('خُسْرٍ', K(U('majr','jarr','kasra')), SHN())]},
  {ref:'94:6', tr:'Certes, avec la difficulté vient une facilité.', words:[
    M('إِنَّ', HI),
    M('مَعَ', K(U('zam','nasb','fatha')), ['Quasi-phrase passée devant : c’est le خَبَرٌ. Son نَصْبٌ est celui d’un ظَرْفٌ, pas celui du nom de إِنَّ.','وَشِبْهُ الْجُمْلَةِ فِي مَحَلِّ رَفْعٍ خَبَرُ «إِنَّ» مُقَدَّمٌ.']),
    M('الْعُسْرِ', K(U('mdf','jarr','kasra'))),
    M('يُسْرًا', NM('fatha'), ['Il vient en dernier, et c’est pourtant le nom de إِنَّ.','وَهُوَ مُؤَخَّرٌ.'])]},
  {ref:'12:8', tr:'Certes, notre père est dans une erreur évidente.', words:[
    M('إِنَّ', HI),
    M('أَبَانَا', [['أَبَا',NM('alif'),['L’un des cinq noms : son signe du نَصْبٌ est l’alif.','لِأَنَّهُ مِنَ الْأَسْمَاءِ الْخَمْسَةِ.']],['نَا',O(X('mdf','jarr','suk'))]]),
    M('لَفِي', [['لَـ',H('fat'),LAM],['فِي',HK('suk')]]),
    M('ضَلَالٍ', K(U('majr','jarr','kasra')), SHN()),
    M('مُبِينٍ', O(U('nat','jarr','kasra')), ['Il décrit ضَلَالٍ.','لِـ«ضَلَالٍ».'])]},
  {ref:'4:145', tr:'Certes, les hypocrites seront au plus bas degré du Feu.', words:[
    M('إِنَّ', HI),
    M('الْمُنَافِقِينَ', NM('ya'), ['Au رَفْعٌ, ce serait الْمُنَافِقُونَ.','لِأَنَّهُ جَمْعُ مُذَكَّرٍ سَالِمٌ.']),
    M('فِي', HK('suk')),
    M('الدَّرْكِ', K(U('majr','jarr','kasra')), SHN()),
    M('الْأَسْفَلِ', O(U('nat','jarr','kasra')), ['Il décrit الدَّرْكِ.','لِـ«الدَّرْكِ».']),
    M('مِنَ', H('suk'), ['Sa fatḥa ne sert qu’à la liaison.','وَحُرِّكَتِ النُّونُ لِالْتِقَاءِ السَّاكِنَيْنِ.']),
    M('النَّارِ', O(U('majr','jarr','kasra')))]},
  {ref:'11:114', tr:'Certes, les bonnes actions effacent les mauvaises.', words:[
    M('إِنَّ', HI),
    M('الْحَسَنَاتِ', NM('kasra'), ['Pluriel féminin régulier : au نَصْبٌ, il porte une kasra.','لِأَنَّهُ جَمْعُ مُؤَنَّثٍ سَالِمٌ.']),
    M('يُذْهِبْنَ', [['يُذْهِبْـ',{c:'khin', p:['فِعْلٌ مُضَارِعٌ','مَبْنِيٌّ عَلَى السُّكُونِ','لِاتِّصَالِهِ بِنُونِ النِّسْوَةِ'], fr:'Verbe مُضَارِعٌ, figé sur le sukûn à cause du ن du féminin pluriel.'}],
      ['ـنَ',K(X('fail','raf','fat')),['Verbe et sujet forment le خَبَرٌ : une phrase verbale, en position de رَفْعٌ.','وَالْجُمْلَةُ الْفِعْلِيَّةُ فِي مَحَلِّ رَفْعٍ خَبَرُ «إِنَّ».']]]),
    M('السَّيِّئَاتِ', O(U('maf','nasb','kasra')), ['Même pluriel, même kasra pour le نَصْبٌ.','لِأَنَّهُ جَمْعُ مُؤَنَّثٍ سَالِمٌ.'])]},
  {ref:'108:1', tr:'Certes, Nous t’avons donné l’abondance.', words:[
    M('إِنَّا', [['إِ',HI,['C’est إِنَّ + نَا : trois ن se suivent, et l’un d’eux est tombé.','وَأَصْلُهُ «إِنَّنَا»، فَحُذِفَتْ نُونٌ لِلتَّخْفِيفِ.']],['نَّا',NX('suk'),['« Nous ».','وَهُوَ الضَّمِيرُ «نَا».']]]),
    M('أَعْطَيْنَاكَ', [['أَعْطَيْـ',K(Q('madi','suk'))],['ـنَا',K(X('fail','raf','suk')),['Verbe et sujet : le خَبَرٌ est une phrase verbale, en position de رَفْعٌ.','وَالْجُمْلَةُ الْفِعْلِيَّةُ فِي مَحَلِّ رَفْعٍ خَبَرُ «إِنَّ».']],['ـكَ',O(X('maf','nasb','fat')),['Celui qui reçoit.','وَهُوَ الْمَفْعُولُ الْأَوَّلُ.']]]),
    M('الْكَوْثَرَ', O(U('maf','nasb','fatha')), ['Ce qui est donné : un second complément.','وَهُوَ الْمَفْعُولُ الثَّانِي.'])]},
  {ref:'104:3', tr:'Il pense que sa richesse l’a rendu immortel.', words:[
    M('يَحْسَبُ', O(U('mud','raf','damma')), ['Son sujet est caché : هُوَ.','وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ».']),
    M('أَنَّ', HI, ['« Que » : elle relie la suite au verbe « il pense ».','وَهُوَ لِلتَّوْكِيدِ.']),
    M('مَالَهُ', [['مَالَـ',NM('fatha','أَنَّ')],['ـهُ',O(X('mdf','jarr','dam'))]]),
    M('أَخْلَدَهُ', [['أَخْلَدَ',K(Q('madi','fat')),['Son sujet est caché : هُوَ, la richesse. Cette phrase verbale est le خَبَرٌ, en position de رَفْعٌ.','وَالْفَاعِلُ مُسْتَتِرٌ، وَالْجُمْلَةُ الْفِعْلِيَّةُ فِي مَحَلِّ رَفْعٍ خَبَرُ «أَنَّ».']],['هُ',O(X('maf','nasb','dam'))]])]},
  {ref:'63:4', tr:'… on dirait des poutres adossées.', words:[
    M('كَأَنَّهُمْ', [['كَأَنَّـ',HI,['Elle compare : « comme si ».','وَهُوَ لِلتَّشْبِيهِ.']],['ـهُمْ',NX('suk','كَأَنَّ')]]),
    M('خُشُبٌ', KH('damma','كَأَنَّ')),
    M('مُسَنَّدَةٌ', O(U('nat','raf','damma')), ['Il décrit خُشُبٌ et prend son état.','لِـ«خُشُبٌ».'])]},
  {ref:'5:81', tr:'… mais beaucoup d’entre eux sont pervers.', words:[
    M('وَلَٰكِنَّ', [['وَ',H('fat')],['لَٰكِنَّ',HI,['Elle corrige ce qui précède : « mais ».','وَهُوَ لِلِاسْتِدْرَاكِ.']]]),
    M('كَثِيرًا', NM('fatha','لَٰكِنَّ')),
    M('مِنْهُمْ', [['مِنْـ',H('suk')],['ـهُمْ',O(X('pron','jarr','suk')),['« D’entre eux » : ces deux mots précisent كَثِيرًا. Ce n’est pas encore l’information.','وَشِبْهُ الْجُمْلَةِ نَعْتٌ لِـ«كَثِيرًا»، وَلَيْسَ هُوَ الْخَبَرَ.']]]),
    M('فَاسِقُونَ', KH('waw','لَٰكِنَّ'), ['Pluriel masculin régulier : le و montre le رَفْعٌ.','لِأَنَّهُ جَمْعُ مُذَكَّرٍ سَالِمٌ.'])]},
  {ref:'36:26', tr:'Il dit : “Si seulement mon peuple savait !”', words:[
    M('قَالَ', O(Q('madi','fat'))),
    M('يَا', H('suk'), ['Personne n’est appelé ici : elle attire seulement l’attention.','وَهُوَ هُنَا لِلتَّنْبِيهِ.']),
    M('لَيْتَ', HI, ['Un souhait : cet homme est mort, il ne peut plus prévenir les siens.','وَهُوَ لِلتَّمَنِّي.']),
    M('قَوْمِي', [['قَوْمِـ',NM('fathaq','لَيْتَ'),['La fatḥa ne se prononce pas, à cause du ي de « mon ».','مَنَعَ مِنْ ظُهُورِهَا اشْتِغَالُ الْمَحَلِّ بِحَرَكَةِ الْمُنَاسَبَةِ.']],['ـي',O(X('mdf','jarr','suk'))]]),
    M('يَعْلَمُونَ', [['يَعْلَمُونَ',K(U('mud','raf','nun'))],['ـو',K(X('fail','raf','suk')),['Il est à l’intérieur du verbe. Verbe et sujet forment le خَبَرٌ, en position de رَفْعٌ.','وَهِيَ وَاوُ الْجَمَاعَةِ، وَالْجُمْلَةُ الْفِعْلِيَّةُ فِي مَحَلِّ رَفْعٍ خَبَرُ «لَيْتَ».']]])]},
  {ref:'42:17', tr:'Et qu’en sais-tu ? Peut-être l’Heure est-elle proche.', words:[
    M('لَعَلَّ', HI, ['On s’attend à une chose possible.','وَهُوَ هُنَا لِلتَّوَقُّعِ.']),
    M('السَّاعَةَ', NM('fatha','لَعَلَّ')),
    M('قَرِيبٌ', KH('damma','لَعَلَّ'), ['Il reste au masculin, ce que l’arabe admet pour ce mot.','وَجَاءَ مُذَكَّرًا، وَهُوَ جَائِزٌ فِي هَذَا اللَّفْظِ.'])]},
  {ref:'2:256', tr:'Nulle contrainte en religion.', words:[
    M('لَا', HL, ['Elle nie toute contrainte, sans exception.','وَهِيَ النَّافِيَةُ لِلْجِنْسِ.']),
    M('إِكْرَاهَ', NL, ['Indéfini, collé à لَا, et sans tanwîn.','وَلَا يُنَوَّنُ.']),
    M('فِي', HK('suk')),
    M('الدِّينِ', K(U('majr','jarr','kasra')), SHN('لَا'))]},
  {ref:'3:160', tr:'Si Allah vous secourt, nul ne pourra vous vaincre.', words:[
    M('إِنْ', H('suk'), ['Attention : إِنْ, « si », n’est pas إِنَّ. Pas de chadda, et un verbe la suit.','وَهِيَ شَرْطِيَّةٌ، وَلَيْسَتْ «إِنَّ».']),
    M('يَنْصُرْكُمُ', [['يَنْصُرْ',O(U('mud','jazm','sukun'))],['كُمُ',O(X('maf','nasb','suk')),['Sa ḍamma ne sert qu’à la liaison.','وَضُمَّتِ الْمِيمُ لِالْتِقَاءِ السَّاكِنَيْنِ.']]]),
    M('اللَّهُ', O(U('fail','raf','damma'))),
    M('فَلَا', [['فَـ',H('fat')],['لَا',HL,['« Nul… » : elle nie toute la catégorie.','وَهِيَ النَّافِيَةُ لِلْجِنْسِ.']]]),
    M('غَالِبَ', NL),
    M('لَكُمْ', [['لَـ',HK('fat')],['ـكُمْ',K(X('pron','jarr','suk')),SHN('لَا')]])]},
  {ref:'37:47', tr:'Il n’y a en elle aucun mal…', words:[
    M('لَا', H('suk'), ['Elle nie, mais n’agit pas : le mot suivant n’est pas son nom.','وَهِيَ نَافِيَةٌ لَا عَمَلَ لَهَا هُنَا.']),
    M('فِيهَا', [['فِيـ',H('suk')],['ـهَا',O(X('pron','jarr','suk')),['Cette quasi-phrase sépare لَا du nom. C’est le خَبَرٌ, passé devant.','وَشِبْهُ الْجُمْلَةِ فِي مَحَلِّ رَفْعٍ خَبَرٌ مُقَدَّمٌ.']]]),
    M('غَوْلٌ', O(U('mubm','raf','damma')), ['Une ḍamma et un tanwîn : la preuve que لَا n’a pas agi.','وَلَمْ تَعْمَلْ فِيهِ «لَا» لِوُجُودِ الْفَاصِلِ.'])]}
];

/* ---------- 5. Exercices ---------- */
const C11 = (set,ref,pre,hl,post,a,fr,arr) => ({k:'choice', set, ref, pre, hl, post, a, why:{fr,ar:arr}});
const T11 = (ref, words, a, qf, qa, wf, wa) => ({k:'tap', ref, words, a, q:{fr:qf, ar:qa}, why:{fr:wf, ar:wa}});
/* La bonne réponse en premier : l'ordre est mélangé à l'affichage. */
const S11 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w11 = t => `<span class="ar" lang="ar">${t}</span>`;
const TAPI = ['Touche le <b>nom</b> de la particule, اسْمُهَا.','الْمِسِ <b>اسْمَ</b> الْحَرْفِ النَّاسِخِ.'];
const TAPK = ['Touche le <b>خَبَرٌ</b> de la particule, خَبَرُهَا.','الْمِسْ <b>خَبَرَ</b> الْحَرْفِ النَّاسِخِ.'];
L11.Q = [
  C11('inrole','22:2','وَلَٰكِنَّ ','عَذَابَ',' اللَّهِ شَدِيدٌ','isin','« Mais le châtiment d’Allah est dur » : on parle du châtiment, au نَصْبٌ.','اسْمُ «لَٰكِنَّ» مَنْصُوبٌ.'),
  C11('inrole','100:6','إِنَّ ','الْإِنْسَانَ',' لِرَبِّهِ لَكَنُودٌ','isin','« Certes, l’homme est ingrat envers son Seigneur » : on parle de l’homme.','اسْمُ «إِنَّ» مَنْصُوبٌ.'),
  C11('inrole','100:8','وَإِنَّهُ لِحُبِّ الْخَيْرِ ','لَشَدِيدٌ','','khin','« Et il est ardent dans l’amour des biens ». Le لَـ renforce ; le mot est au رَفْعٌ.','خَبَرُ «إِنَّ» مَرْفُوعٌ، وَاللَّامُ لِلتَّوْكِيدِ.'),
  C11('inrole','85:12','إِنَّ بَطْشَ ','رَبِّكَ',' لَشَدِيدٌ','reste','Piège ! Il est au جَرٌّ : il complète بَطْشَ, le vrai nom de إِنَّ.','مُضَافٌ إِلَيْهِ، وَاسْمُ «إِنَّ»: «بَطْشَ».'),
  C11('inrole','69:7','كَأَنَّهُمْ ','أَعْجَازُ',' نَخْلٍ خَاوِيَةٍ','khin','« On dirait des troncs de palmiers évidés ». Le nom est le pronom ـهُمْ.','خَبَرُ «كَأَنَّ» مَرْفُوعٌ، وَاسْمُهَا «هُمْ».'),
  C11('inrole','20:15','إِنَّ السَّاعَةَ ','آتِيَةٌ','','khin','« Certes, l’Heure va venir » : voilà ce qu’on en dit, au رَفْعٌ.','خَبَرُ «إِنَّ» مَرْفُوعٌ.'),
  C11('inrole','78:31','إِنَّ لِلْمُتَّقِينَ ','مَفَازًا','','isin','La quasi-phrase لِلْمُتَّقِينَ est passée devant. Le mot au نَصْبٌ est le nom de إِنَّ.','اسْمُ «إِنَّ» مُؤَخَّرٌ مَنْصُوبٌ.'),
  C11('inrole','88:25','إِنَّ إِلَيْنَا ','إِيَابَهُمْ','','isin','« Certes, c’est vers Nous qu’est leur retour ». إِلَيْنَا est le خَبَرٌ, passé devant.','اسْمُ «إِنَّ» مُؤَخَّرٌ مَنْصُوبٌ.'),
  C11('inrole','78:17','إِنَّ يَوْمَ الْفَصْلِ كَانَ ','مِيقَاتًا','','reste','Piège ! Son نَصْبٌ vient de كَانَ : c’est خَبَرُ كَانَ. Le nom de إِنَّ est يَوْمَ, et son خَبَرٌ toute la phrase de كَانَ.','خَبَرُ «كَانَ»، وَاسْمُ «إِنَّ»: «يَوْمَ».'),
  C11('insens','24:35','الزُّجَاجَةُ ','كَأَنَّهَا',' كَوْكَبٌ دُرِّيٌّ','ptas','Le verre est comparé à un astre brillant.','شَبَّهَتِ الزُّجَاجَةَ بِالْكَوْكَبِ.'),
  C11('insens','89:24','يَا ','لَيْتَنِي',' قَدَّمْتُ لِحَيَاتِي','ptam','« Si seulement j’avais préparé ma vie (future) ! » Il est trop tard : souhait impossible.','تَمَنٍّ لِمَا فَاتَ.'),
  C11('insens','80:3','وَمَا يُدْرِيكَ ','لَعَلَّهُ',' يَزَّكَّىٰ','ptar','« Peut-être se purifiera-t-il » : une chose possible, qu’on espère.','تَرَجٍّ لِأَمْرٍ مُمْكِنٍ.'),
  C11('insens','2:102','وَمَا كَفَرَ سُلَيْمَانُ ','وَلَٰكِنَّ',' الشَّيَاطِينَ كَفَرُوا','pist','« Salomon n’a pas mécru, mais ce sont les diables qui ont mécru » : on corrige une fausse idée.','اسْتِدْرَاكٌ بَعْدَ النَّفْيِ.'),
  C11('insens','2:235','وَاعْلَمُوا ','أَنَّ',' اللَّهَ غَفُورٌ حَلِيمٌ','ptaw','« Et sachez qu’Allah est Pardonneur, Indulgent ». أَنَّ affirme, à l’intérieur de la phrase.','حَرْفُ تَوْكِيدٍ.'),
  C11('khsorte','39:30','إِنَّكَ ','مَيِّتٌ','','khmuf','« Certes, tu mourras » : un seul nom, au رَفْعٌ.','اسْمٌ مَرْفُوعٌ.'),
  C11('khsorte','82:14','وَإِنَّ الْفُجَّارَ ','لَفِي جَحِيمٍ','','khsh','Une préposition et son nom, renforcés par لَـ.','جَارٌّ وَمَجْرُورٌ فِي مَحَلِّ رَفْعٍ.'),
  C11('khsorte','8:46','إِنَّ اللَّهَ ','مَعَ الصَّابِرِينَ','','khsh','« Certes, Allah est avec les endurants » : مَعَ est un ظَرْفٌ.','ظَرْفٌ وَمُضَافٌ إِلَيْهِ.'),
  C11('khsorte','8:17','وَلَٰكِنَّ اللَّهَ ','قَتَلَهُمْ','','khfi','« Mais c’est Allah qui les a tués » : un verbe, son sujet caché et un complément.','جُمْلَةٌ فِعْلِيَّةٌ فِي مَحَلِّ رَفْعٍ.'),
  C11('khsorte','98:7','إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ ','أُولَٰئِكَ هُمْ خَيْرُ الْبَرِيَّةِ','','khis','« … ceux-là sont les meilleurs des créatures ». La petite phrase commence par un nom, أُولَٰئِكَ.','جُمْلَةٌ اسْمِيَّةٌ فِي مَحَلِّ رَفْعٍ.'),
  C11('lamal','26:50','قَالُوا ','لَا',' ضَيْرَ','lact','« Aucun mal ! » ضَيْرَ : indéfini, fatḥa sans tanwîn. Le خَبَرٌ est sous-entendu.','«ضَيْرَ» اسْمُهَا، وَخَبَرُهَا مَحْذُوفٌ.'),
  C11('lamal','9:40','إِذْ يَقُولُ لِصَاحِبِهِ ','لَا',' تَحْزَنْ','lnac','« Ne t’attriste pas » : un verbe la suit. Cette لَا interdit et met le verbe au جَزْمٌ.','«لَا» النَّاهِيَةُ تَجْزِمُ الْمُضَارِعَ.'),
  C11('lamal','10:62','أَلَا إِنَّ أَوْلِيَاءَ اللَّهِ ','لَا',' خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ','lnac','خَوْفٌ porte une ḍamma et un tanwîn : لَا, répétée, n’a pas agi.','«خَوْفٌ» مَرْفُوعٌ مُنَوَّنٌ، وَ«لَا» مُكَرَّرَةٌ.'),
  T11('83:18',['كَلَّا','إِنَّ','كِتَابَ','الْأَبْرَارِ','لَفِي','عِلِّيِّينَ'],2,...TAPI,'« Certes, le livre des pieux est dans les hauteurs ». الْأَبْرَارِ, au جَرٌّ, complète كِتَابَ.','«كِتَابَ» اسْمُ «إِنَّ» مَنْصُوبٌ.'),
  T11('31:7',['كَأَنَّ','فِي','أُذُنَيْهِ','وَقْرًا'],3,...TAPI,'« Comme s’il y avait dans ses oreilles une surdité ». La quasi-phrase est passée devant ; le nom est au نَصْبٌ.','«وَقْرًا» اسْمُ «كَأَنَّ» مُؤَخَّرٌ.'),
  T11('11:75',['إِنَّ','إِبْرَاهِيمَ','لَحَلِيمٌ'],2,...TAPK,'« Certes, Abraham était indulgent ». Le لَـ renforce, il ne change pas la fin.','«حَلِيمٌ» خَبَرُ «إِنَّ» مَرْفُوعٌ.'),
  T11('104:8',['إِنَّهَا','عَلَيْهِمْ','مُؤْصَدَةٌ'],2,...TAPK,'« Il (le Feu) sera refermé sur eux ». عَلَيْهِمْ complète seulement مُؤْصَدَةٌ.','«مُؤْصَدَةٌ» خَبَرُ «إِنَّ» مَرْفُوعٌ.'),
  T11('21:94',['فَلَا','كُفْرَانَ','لِسَعْيِهِ'],1,'Touche le <b>nom</b> de لَا.','الْمِسِ <b>اسْمَ</b> «لَا».','« Son effort ne sera pas méconnu ». كُفْرَانَ : indéfini, collé à لَا, sans tanwîn.','«كُفْرَانَ» اسْمُ «لَا» مَبْنِيٌّ عَلَى الْفَتْحِ.'),
  S11('12:8',`Quelle est la formule de ${w11('أَبَا')} dans ${w11('إِنَّ أَبَانَا لَفِي ضَلَالٍ مُبِينٍ')} ?`,'مَا إِعْرَابُ «أَبَا» فِي «إِنَّ أَبَانَا لَفِي ضَلَالٍ مُبِينٍ»؟',
    [[phrase(NM('alif')),'',''],[phrase(NM('fatha')),'',''],[phrase(KH('waw')),'','']],'Les cinq noms prennent l’alif au نَصْبٌ. Au رَفْعٌ, ce serait أَبُونَا.','لِأَنَّهُ مِنَ الْأَسْمَاءِ الْخَمْسَةِ.'),
  S11('36:26',`Quelle est la formule de ${w11('لَيْتَ')} dans ${w11('يَا لَيْتَ قَوْمِي يَعْلَمُونَ')} ?`,'مَا إِعْرَابُ «لَيْتَ» فِي «يَا لَيْتَ قَوْمِي يَعْلَمُونَ»؟',
    [[phrase(HI),'',''],[phrase(Q('madi','fat')),'',''],[phrase(U('mub','raf','damma')),'','']],'Elle ressemble à لَيْسَ, mais لَيْسَ est un verbe et لَيْتَ une particule.','«لَيْتَ» حَرْفٌ، وَ«لَيْسَ» فِعْلٌ.'),
  S11('2:256',`Quelle est la formule de ${w11('إِكْرَاهَ')} dans ${w11('لَا إِكْرَاهَ فِي الدِّينِ')} ?`,'مَا إِعْرَابُ «إِكْرَاهَ» فِي «لَا إِكْرَاهَ فِي الدِّينِ»؟',
    [[phrase(NL),'',''],[phrase(U('mub','raf','damma')),'',''],[phrase(U('maf','nasb','fatha')),'','']],'Il est le nom de لَا, qui nie toute la catégorie. Pas de verbe ici, donc pas de complément du verbe.','اسْمُ «لَا» النَّافِيَةِ لِلْجِنْسِ.'),
  S11('11:114',`Pourquoi ${w11('الْحَسَنَاتِ')} porte-t-il une kasra dans ${w11('إِنَّ الْحَسَنَاتِ يُذْهِبْنَ السَّيِّئَاتِ')} ?`,'لِمَاذَا كُسِرَ آخِرُ «الْحَسَنَاتِ» فِي «إِنَّ الْحَسَنَاتِ يُذْهِبْنَ السَّيِّئَاتِ»؟',
    [['مَنْصُوبٌ بِالْكَسْرَةِ','il est au نَصْبٌ : c’est le signe de ce pluriel',''],['مَجْرُورٌ بِـ«إِنَّ»','إِنَّ le met au جَرٌّ',''],['مُضَافٌ إِلَيْهِ','il complète un nom','']],'Au pluriel féminin régulier, la kasra remplace la fatḥa.','لِأَنَّهُ جَمْعُ مُؤَنَّثٍ سَالِمٌ.'),
  S11('49:10',`Dans ${w11('إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ')}, pourquoi dit-on ${w11('الْمُؤْمِنُونَ')} et non ${w11('الْمُؤْمِنِينَ')} ?`,'لِمَاذَا رُفِعَ «الْمُؤْمِنُونَ» فِي «إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ»؟',
    [['كَفَّتْ «مَا» «إِنَّ» عَنِ الْعَمَلِ','مَا bloque l’effet de إِنَّ',''],['لِأَنَّهُ خَبَرُ «إِنَّ»','il est le خَبَرٌ de إِنَّ',''],['لِأَنَّهُ فَاعِلٌ','il est sujet d’un verbe','']],'Avec مَا collé, إِنَّ n’agit plus : الْمُؤْمِنُونَ est un simple مُبْتَدَأٌ.','«الْمُؤْمِنُونَ» مُبْتَدَأٌ، وَ«إِخْوَةٌ» خَبَرُهُ.'),
  S11('37:47',`Pourquoi ${w11('لَا')} n’agit-elle pas dans ${w11('لَا فِيهَا غَوْلٌ')} ?`,'لِمَاذَا لَمْ تَعْمَلْ «لَا» فِي «لَا فِيهَا غَوْلٌ»؟',
    [['لِوُجُودِ فَاصِلٍ','un mot la sépare du nom',''],['لِأَنَّ الِاسْمَ مَعْرِفَةٌ','le nom est défini',''],['لِدُخُولِ حَرْفِ جَرٍّ عَلَيْهَا','une préposition la précède','']],'فِيهَا vient entre لَا et غَوْلٌ. Le nom, lui, est bien indéfini.','فَصَلَتْ «فِيهَا» بَيْنَ «لَا» وَ«غَوْلٌ».'),
  S11('8:17',`Au verset 4:17, on lit ${w11('وَكَانَ اللَّهُ عَلِيمًا')}. Au verset 8:17, on lit ${w11('إِنَّ اللَّهَ سَمِيعٌ عَلِيمٌ')}. Pourquoi ${w11('عَلِيمٌ')} est-il au ${w11('رَفْعٌ')} dans le second verset ?`,'فِي الْآيَةِ ٤:١٧ «وَكَانَ اللَّهُ عَلِيمًا»، وَفِي ٨:١٧ «إِنَّ اللَّهَ سَمِيعٌ عَلِيمٌ». لِمَاذَا رُفِعَ «عَلِيمٌ» فِي الثَّانِيَةِ؟',
    [['خَبَرُ «إِنَّ» مَرْفُوعٌ','avec إِنَّ, le خَبَرٌ reste au رَفْعٌ',''],['اسْمُ «إِنَّ» مَرْفُوعٌ','c’est le nom de إِنَّ',''],['«إِنَّ» لَا تَعْمَلُ هُنَا','إِنَّ n’agit pas ici','']],'إِنَّ fait l’inverse de كَانَ : le nom au نَصْبٌ, ici اللَّهَ, et le خَبَرٌ au رَفْعٌ.','«إِنَّ» عَكْسُ «كَانَ».')
];
L11.ui.quiz = newQuiz(L11.Q.length);

/* ---------- 6. Fiche ---------- */
L11.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="card"><p style="margin:0">${T(`<b>${ar('إِنَّ وَأَخَوَاتُهَا')}</b> : six particules qui entrent sur la phrase nominale. Le ${ar('مُبْتَدَأٌ')} passe au ${ar('نَصْبٌ')} et devient leur nom ; le ${ar('خَبَرٌ')} reste au ${ar('رَفْعٌ')} et devient leur ${ar('خَبَرٌ')}. C’est l’inverse de ${ar('كَانَ')}.`,'<b>إِنَّ وَأَخَوَاتُهَا</b>: سِتَّةُ أَحْرُفٍ تَدْخُلُ عَلَى الْجُمْلَةِ الِاسْمِيَّةِ، فَالْمُبْتَدَأُ اسْمُهَا الْمَنْصُوبُ، وَالْخَبَرُ خَبَرُهَا الْمَرْفُوعُ، بِعَكْسِ «كَانَ».')}</p></div>
  <p class="step-label">${T('Les six et leur sens','الْحُرُوفُ وَمَعَانِيهَا')}</p>
  ${CHIPS()}
  <div class="tbl-wrap" style="margin-top:12px"><table>
    <thead><tr><th>${T('La particule','الْحَرْفُ')}</th><th>${T('Son nom','اسْمُهُ')}</th><th>${T('Son خَبَرٌ','خَبَرُهُ')}</th></tr></thead>
    <tbody>
      ${[['إِنَّ','اللَّهَ','غَفُورٌ','2:173','un nom visible','un seul nom'],['كَأَنَّهُمْ','هُمْ','خُشُبٌ','63:4','un pronom collé','un seul nom'],['إِنَّ','يُسْرًا','مَعَ الْعُسْرِ','94:6','placé après','une quasi-phrase'],['لَيْتَ','قَوْمِي','يَعْلَمُونَ','36:26','un nom visible','une phrase verbale'],['لَا','إِكْرَاهَ','فِي الدِّينِ','2:256','sans tanwîn','une quasi-phrase']]
        .map(r=>`<tr class="harf"><td class="fam">${ar(r[0])}<small>${AN(r[3])}</small></td><td>${ar(r[1])}${T(`<small>${r[4]}</small>`,'')}</td><td>${ar(r[2])}${T(`<small>${r[5]}</small>`,'')}</td></tr>`).join('')}
    </tbody>
  </table></div>
  <p class="step-label">${T(`${ar('لَا')} qui nie toute la catégorie`,'لَا النَّافِيَةُ لِلْجِنْسِ')}</p>
  <div class="card"><p style="margin:0">${T(`Elle agit comme ${ar('إِنَّ')}, et son nom n’a pas de tanwîn. Quatre conditions : nom et ${ar('خَبَرٌ')} indéfinis, rien entre elle et son nom, pas de préposition devant elle, pas de répétition.`,'تَعْمَلُ عَمَلَ «إِنَّ» وَلَا يُنَوَّنُ اسْمُهَا، بِأَرْبَعَةِ شُرُوطٍ: أَنْ يَكُونَ اسْمُهَا وَخَبَرُهَا نَكِرَتَيْنِ، وَأَلَّا يُفْصَلَ بَيْنَهَا وَبَيْنَ اسْمِهَا، وَأَلَّا يَسْبِقَهَا حَرْفُ جَرٍّ، وَأَلَّا تَتَكَرَّرَ.')}</p></div>
  <div class="note">${T(`Trois pièges. <b>1.</b> ${ar('إِنَّمَا')} n’agit pas. <b>2.</b> Le nom peut venir en dernier : lis les fins, comme dans ${ar('إِنَّ مَعَ الْعُسْرِ يُسْرًا')}. <b>3.</b> Le nom peut porter une kasra et être au ${ar('نَصْبٌ')} : ${ar('إِنَّ الْحَسَنَاتِ')}.`,
                         'اِنْتَبِهْ: <b>١.</b> «إِنَّمَا» لَا تَعْمَلُ. <b>٢.</b> قَدْ يَتَأَخَّرُ الِاسْمُ، كَمَا فِي «إِنَّ مَعَ الْعُسْرِ يُسْرًا». <b>٣.</b> قَدْ يُنْصَبُ الِاسْمُ بِالْكَسْرَةِ، كَمَا فِي «إِنَّ الْحَسَنَاتِ».')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Quand إِنَّ ou l’une de ses sœurs entre, mets le premier pilier au نَصْبٌ, laisse le second au رَفْعٌ, et appelle-les « son nom » et « son خَبَرٌ ».',
        'إِذَا دَخَلَتْ إِنَّ أَوْ إِحْدَى أَخَوَاتِهَا فَانْصِبِ الْأَوَّلَ وَسَمِّهِ اسْمَهَا، وَارْفَعِ الثَّانِيَ وَسَمِّهِ خَبَرَهَا.')}
  </div>
  ${finishBlock(L11)}
  ${nextBlock(11)}`;

registerLesson(L11);
})();
