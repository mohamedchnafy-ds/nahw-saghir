/* lessons/13-al-maful-bih.js
   Leçon 13 — الْمَفْعُولُ بِهِ (livre p. 23 · PDF p. 39)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre donne : les trois groupes de compléments, les cinq مَفَاعِيلُ et leur état (نَصْبٌ, ou position de نَصْبٌ pour un mot figé),
   la définition du مَفْعُولٌ بِهِ, la question qui le trouve, et quatre exemples (ي, pronom collé, fatḥa, alif).
   La place du complément, le pronom نَا et les sosies sont des ajouts. */
(function(){
const L13 = { id:'l13', idx:12, title:{fr:'Le complément du verbe', ar:'الْمَفْعُولُ بِهِ'}, titleAr:'الْمَفْعُولُ بِهِ',
  labName:{fr:'Enquête', ar:'الْبَحْثُ عَنْهُ'},
  corpus:false, // analyse pas encore comparée au Quranic Arabic Corpus
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{m:0, w:0, n:0, bad:null, st:{}, x:0, la:{}} } };
const {Q, U, X, phrase, line, CARDS} = IRAB;

/* Raccourcis. V verbe ; FU, FX son sujet (nom déclinable, mot figé) ; MU, MX son complément ; O : tout autre mot ; H : particule. */
const as = (c, o) => Object.assign({}, o, {c});
const V = o => as('fiil', o);
const FU = g => as('fail', U('fail','raf',g)), FX = b => as('fail', X('fail','raf',b));
const MU = g => as('mafb', U('maf','nasb',g)), MX = b => as('mafb', X('maf','nasb',b));
const O = o => as('reste', o), H = b => O(Q('harf', b));

/* ---------- 1. Carte ---------- */
L13.schema = {
  h1:{fr:'La carte : sur qui tombe l’action ?', ar:'الْخَرِيطَةُ: الْمَفْعُولُ بِهِ'},
  prof:{fr:'Tu connais les piliers de la phrase. Voici ce qui la complète. On commence par le complément le plus fréquent : celui sur qui, ou sur quoi, tombe l’action du verbe.',
        ar:'عَرَفْتَ أَرْكَانَ الْجُمْلَةِ، وَهَذِهِ مُكَمِّلَاتُهَا. وَأَوَّلُهَا <b>الْمَفْعُولُ بِهِ</b>: الَّذِي وَقَعَ عَلَيْهِ الْفِعْلُ.'}
};
L13.tree = N('الْمَفْعُولُ بِهِ','le complément du verbe','nasb',I('Le nom qui montre sur qui, ou sur quoi, l’action est tombée.','اسْمٌ يَدُلُّ عَلَى مَنْ وَقَعَ عَلَيْهِ الْفِعْلُ أَوْ مَا وَقَعَ عَلَيْهِ.'),null,[
  N('كَيْفَ نَعْرِفُهُ؟','comment le trouver','fiil',I('Pose la question : sur qui, ou sur quoi, l’action est-elle tombée ?','نَسْأَلُ: عَلَى مَنْ وَقَعَ الْفِعْلُ؟ أَوْ عَلَى مَاذَا وَقَعَ؟'),null,[
    N('عَلَى مَنْ؟','sur qui ?',null,I('Qui a été créé ? L’homme.','مَنِ الْمَخْلُوقُ؟ الْإِنْسَانُ.'),[['خَلَقَ الْإِنْسَانَ مِنْ عَلَقٍ','96:2']]),
    N('عَلَى مَاذَا؟','sur quoi ?',null,I('Qu’a-t-il amassé ? Une fortune.','مَا الَّذِي جَمَعَهُ؟ الْمَالُ.'),[['جَمَعَ مَالًا','104:2']])
  ]),
  N('حُكْمُهُ: النَّصْبُ','son état : le نَصْبٌ','nasb',I('Toujours. Si sa fin peut changer, elle le montre ; si elle est figée, il occupe seulement la place.','حُكْمُهُ النَّصْبُ دَائِمًا، لَفْظًا أَوْ مَحَلًّا.'),null,[
    N('مُعْرَبٌ: مَنْصُوبٌ','sa fin le montre','mur',I('Le signe dépend du genre de nom : c’est la leçon 5.','تَخْتَلِفُ الْعَلَامَةُ بِحَسَبِ نَوْعِ الِاسْمِ.'),null,[
      N('الْفَتْحَةُ','la fatḥa',null,I('Le signe normal.','وَهِيَ الْأَصْلُ.'),[['وَيُطْعِمُونَ الطَّعَامَ','76:8']]),
      N('الْفَتْحَةُ الْمُقَدَّرَةُ','la fatḥa supposée',null,I('Le nom finit par un alif : la fatḥa ne s’entend pas.','لِأَنَّ آخِرَهُ أَلِفٌ.'),[['فَأَلْقَىٰ مُوسَىٰ عَصَاهُ','26:45']]),
      N('الْيَاءُ','le ي',null,I('Pour le duel et le pluriel masculin régulier.','فِي الْمُثَنَّى وَجَمْعِ الْمُذَكَّرِ السَّالِمِ.'),[['يُحِبُّ الْمُحْسِنِينَ','3:134'],['مَرَجَ الْبَحْرَيْنِ','55:19']]),
      N('الْكَسْرَةُ','la kasra',null,I('Pour le pluriel féminin régulier.','فِي جَمْعِ الْمُؤَنَّثِ السَّالِمِ.'),[['خَلَقَ اللَّهُ السَّمَاوَاتِ','29:44']]),
      N('الْأَلِفُ','l’alif',null,I('Pour les cinq noms, comme « père » et « frère ».','فِي الْأَسْمَاءِ الْخَمْسَةِ.'),[['آوَىٰ إِلَيْهِ أَخَاهُ','12:69']])
    ]),
    N('مَبْنِيٌّ: فِي مَحَلِّ نَصْبٍ','sa fin est figée','mab',I('Il est à la place d’un mot au نَصْبٌ, sans que sa fin le montre.','لَا يَظْهَرُ النَّصْبُ عَلَى آخِرِهِ.'),null,[
      N('ضَمِيرٌ مُتَّصِلٌ','un pronom collé',null,null,[['فَأَكَلَهُ الذِّئْبُ','12:17']]),
      N('ضَمِيرٌ مُنْفَصِلٌ','un pronom séparé',null,null,[['إِيَّاكَ نَعْبُدُ','1:5']]),
      N('اسْمُ إِشَارَةٍ','un démonstratif',null,null,[['أَنْزَلْنَا هَٰذَا الْقُرْآنَ','59:21']]),
      N('اسْمٌ مَوْصُولٌ','un relatif',null,null,[['لَا أَعْبُدُ مَا تَعْبُدُونَ','109:2']])
    ])
  ]),
  N('مَكَانُهُ','sa place','mar',I('Il peut bouger. Sa fin permet de le reconnaître partout. Complément au livre.','قَدْ يَتَقَدَّمُ وَيَتَأَخَّرُ، وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.'),null,[
    N('بَعْدَ الْفَاعِلِ','après le sujet',null,I('L’ordre habituel.','وَهُوَ الْأَصْلُ.'),[['وَوَرِثَ سُلَيْمَانُ دَاوُودَ','27:16']]),
    N('بَيْنَ الْفِعْلِ وَالْفَاعِلِ','avant le sujet',null,I('Le sujet vient en dernier.','يَتَأَخَّرُ الْفَاعِلُ.'),[['وَلَقَدْ جَاءَ آلَ فِرْعَوْنَ النُّذُرُ','54:41']]),
    N('قَبْلَ الْفِعْلِ','avant le verbe',null,I('Le complément ouvre la phrase.','يَتَقَدَّمُ الْمَفْعُولُ عَلَى الْفِعْلِ.'),[['وَثِيَابَكَ فَطَهِّرْ','74:4']])
  ]),
  N('إِخْوَتُهُ','sa famille','nak',I('Il est le premier des cinq مَفَاعِيلُ, tous au نَصْبٌ. Les quatre autres viennent dans les leçons 14 à 17.','هُوَ أَوَّلُ الْمَفَاعِيلِ الْخَمْسَةِ، وَكُلُّهَا حُكْمُهَا النَّصْبُ.'),null,[
    N('الْمَفْعُولُ فِيهِ','quand ? où ?'), N('الْمَفْعُولُ لَهُ','pourquoi ?'), N('الْمَفْعُولُ مَعَهُ','avec qui ? avec quoi ?'), N('الْمَفْعُولُ الْمُطْلَقُ','l’action répétée en nom')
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
/* Les compléments de la phrase : [couleur, sens fr, nom ar, contenu] */
const GROUPES = [['nasb','tous au نَصْبٌ','مَنْصُوبَاتٌ',['الْمَفَاعِيلُ الْخَمْسَةُ','الْحَالُ','التَّمْيِيزُ','الْمُسْتَثْنَى','الْمُنَادَى']],
  ['jarr','tous au جَرٌّ','مَجْرُورَاتٌ',['الْمَجْرُورُ بِالْحَرْفِ','الْمَجْرُورُ بِالْإِضَافَةِ']],
  ['nak','ils suivent le mot d’avant','تَوَابِعُ',['النَّعْتُ','الْمَعْطُوفُ','التَّوْكِيدُ','الْبَدَلُ']]];
const CHIPS = () => `<div class="card">${GROUPES.map((s,i)=>`<p style="margin:${i?'8px':'0'} 0 0"><b>${T(`${ar(s[2])} : ${s[1]}`,s[2])}</b><br>${s[3].map(v=>`<span class="chip ${s[0]}">${ar(v)}</span>`).join(' ')}</p>`).join('')}</div>`;
const MAFAIL = () => `<div class="naw">${[['بِهِ','Sur qui ? Sur quoi ?','عَلَى مَنْ؟ عَلَى مَاذَا؟'],['فِيهِ','Quand ? Où ?','مَتَى؟ أَيْنَ؟'],['لَهُ','Pourquoi ?','لِمَاذَا؟'],['مَعَهُ','Avec qui ? Avec quoi ?','مَعَ مَنْ؟ مَعَ مَاذَا؟'],['الْمُطْلَقُ','L’action, redite par un nom','مَصْدَرُ الْفِعْلِ']]
  .map((r,i)=>`<div style="grid-template-columns:1fr 1.3fr"><span class="chip ${i?'oth':'nasb'}">${ar('الْمَفْعُولُ '+r[0])}</span><span class="small">${T(r[1],r[2])}</span></div>`).join('')}</div>`;
const FI = 'فِعْلٌ', FN = 'فِعْلٌ وَفَاعِلٌ', FA = 'فَاعِلٌ', MA = 'مَفْعُولٌ بِهِ';
L13.prof = [
  () => `${K2()}
    <h1>${T('Sur qui tombe l’action ?','عَلَى مَنْ وَقَعَ الْفِعْلُ؟')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Un verbe et son sujet suffisent parfois. Mais souvent, on attend une suite : « David tua… ». Qui donc ?','قَدْ يَكْفِي الْفِعْلُ وَالْفَاعِلُ. وَلَكِنَّكَ إِذَا سَمِعْتَ «قَتَلَ دَاوُودُ» سَأَلْتَ: مَنْ؟')}</p>
    </div>
    ${SENT([['وَقَتَلَ','2:251','fiil',FI],['دَاوُودُ','2:251','raf',FA],['جَالُوتَ','2:251','nasb',MA]],'Et David tua Goliath.')}
    <div class="card" style="margin-bottom:12px"><p style="margin:0">${T(`L’action part de David et tombe sur Goliath. ${ar('جَالُوتَ')} est le <b>${ar('مَفْعُولٌ بِهِ')}</b> : <b>le nom qui montre sur qui, ou sur quoi, l’action est tombée</b>.`,'صَدَرَ الْفِعْلُ مِنْ دَاوُودَ وَوَقَعَ عَلَى جَالُوتَ. فَـ«جَالُوتَ» <b>مَفْعُولٌ بِهِ</b>، وَهُوَ <b>الِاسْمُ الَّذِي يَدُلُّ عَلَى مَنْ وَقَعَ عَلَيْهِ الْفِعْلُ أَوْ مَا وَقَعَ عَلَيْهِ</b>.')}</p></div>
    ${SENT([['جَمَعَ','104:2','fiil',FI],['مَالًا','104:2','nasb',MA]],'… il a amassé une fortune.')}
    <div class="note">${T('La question à poser : <b>sur qui, ou sur quoi, l’action est-elle tombée ?</b> « Tomber » est une image. On la pose aussi avec « aimer », « adorer » ou « entendre » : aimer qui ? entendre quoi ?','وَالسُّؤَالُ: <b>عَلَى مَنْ وَقَعَ الْفِعْلُ؟ أَوْ عَلَى مَاذَا وَقَعَ؟</b> وَمِثْلُهُ أَنْ نَقُولَ: أَحَبَّ مَنْ؟ وَسَمِعَ مَاذَا؟')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Un nouveau module','الْمُكَمِّلَاتُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Jusqu’ici, tu as appris les piliers : le verbe et son sujet, puis les deux piliers de la phrase nominale. Tout le reste complète la phrase, et se range en trois groupes.','عَرَفْتَ أَرْكَانَ الْجُمْلَتَيْنِ. وَمَا زَادَ عَلَيْهَا فَهُوَ مُكَمِّلٌ، وَالْمُكَمِّلَاتُ ثَلَاثَةُ أَقْسَامٍ:')}</p>
    </div>
    ${CHIPS()}
    <p class="step-label">${T(`Dans le premier groupe : les cinq ${ar('مَفَاعِيلُ')}`,'الْمَفَاعِيلُ خَمْسَةٌ')}</p>
    ${MAFAIL()}
    <div class="note">${T(`Ces cinq-là ont le même état : le ${ar('نَصْبٌ')}. Ce qui les distingue, c’est la question à laquelle ils répondent. Aujourd’hui, le premier seulement.`,'حُكْمُهَا جَمِيعًا النَّصْبُ، وَإِنَّمَا يُمَيِّزُهَا السُّؤَالُ. وَدَرْسُ الْيَوْمِ أَوَّلُهَا.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`Toujours au ${ar('نَصْبٌ')}`,'حُكْمُهُ النَّصْبُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Son état ne change jamais. Son signe, lui, dépend du genre de nom : ce sont les signes de la leçon 5.','حُكْمُهُ وَاحِدٌ، وَعَلَامَاتُهُ تَخْتَلِفُ بِحَسَبِ نَوْعِ الِاسْمِ، كَمَا مَرَّ فِي الدَّرْسِ الْخَامِسِ.')}</p>
    </div>
    ${ROWS([['zah',['وَيُطْعِمُونَ الطَّعَامَ','76:8'],'الْفَتْحَةُ',{fr:'Le signe normal : « et ils donnent la nourriture ».',ar:'وَهِيَ الْأَصْلُ.'}],
            ['far',['وَاللَّهُ يُحِبُّ الْمُحْسِنِينَ','3:134'],'الْيَاءُ',{fr:'Pluriel masculin régulier : « et Allah aime les bienfaisants ».',ar:'لِأَنَّهُ جَمْعُ مُذَكَّرٍ سَالِمٌ.'}],
            ['far',['مَرَجَ الْبَحْرَيْنِ','55:19'],'الْيَاءُ',{fr:'Duel : « Il a laissé aller les deux mers ».',ar:'لِأَنَّهُ مُثَنًّى.'}],
            ['far',['يُذْهِبْنَ السَّيِّئَاتِ','11:114'],'الْكَسْرَةُ',{fr:'Pluriel féminin régulier : « (les bonnes actions) effacent les mauvaises ».',ar:'لِأَنَّهُ جَمْعُ مُؤَنَّثٍ سَالِمٌ.'}],
            ['far',['وَنَحْفَظُ أَخَانَا','12:65'],'الْأَلِفُ',{fr:'L’un des cinq noms : « et nous protégerons notre frère ».',ar:'لِأَنَّهُ مِنَ الْأَسْمَاءِ الْخَمْسَةِ.'}],
            ['muq',['فَأَلْقَىٰ مُوسَىٰ عَصَاهُ','26:45'],'الْفَتْحَةُ الْمُقَدَّرَةُ',{fr:'Un alif final : la fatḥa est supposée. « Alors Moïse jeta son bâton. »',ar:'مَنَعَ مِنْ ظُهُورِهَا التَّعَذُّرُ.'}]])}
    <div class="note">${T(`Ne cherche donc pas seulement une fatḥa. Dans ${ar('السَّيِّئَاتِ')}, la kasra est bien le signe du ${ar('نَصْبٌ')}.`,'فَلَا تَبْحَثْ عَنِ الْفَتْحَةِ وَحْدَهَا: الْكَسْرَةُ فِي «السَّيِّئَاتِ» عَلَامَةُ نَصْبٍ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Quand sa fin est figée','إِذَا كَانَ مَبْنِيًّا')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Un mot figé ne montre rien. On dit alors qu’il est ${ar('فِي مَحَلِّ نَصْبٍ')}, à la place d’un mot au ${ar('نَصْبٌ')}. La question, elle, reste la même.`,'الْمَبْنِيُّ لَا يَتَغَيَّرُ آخِرُهُ، فَنَقُولُ: <b>فِي مَحَلِّ نَصْبٍ</b>. وَالسُّؤَالُ لَا يَتَغَيَّرُ.')}</p>
    </div>
    ${ROWS([['mab',['فَأَكَلَهُ الذِّئْبُ','12:17'],'ضَمِيرٌ مُتَّصِلٌ',{fr:'« … et le loup l’a mangé. » Mangé qui ? « Le », ـهُ, collé au verbe.',ar:'أَكَلَ مَنْ؟ الْجَوَابُ: الْهَاءُ.'}],
            ['mab',['إِيَّاكَ نَعْبُدُ','1:5'],'ضَمِيرٌ مُنْفَصِلٌ',{fr:'« C’est Toi que nous adorons. » Adorer qui ? إِيَّاكَ, « Toi ».',ar:'نَعْبُدُ مَنْ؟ الْجَوَابُ: «إِيَّاكَ».'}],
            ['mab',['أَنْزَلْنَا هَٰذَا الْقُرْآنَ','59:21'],'اسْمُ إِشَارَةٍ',{fr:'« … Nous avions fait descendre ce Coran… » Descendre quoi ? هَٰذَا, « ceci ». الْقُرْآنَ le précise ensuite.',ar:'أَنْزَلْنَا مَاذَا؟ الْجَوَابُ: «هَٰذَا»، وَ«الْقُرْآنَ» بَدَلٌ مِنْهُ.'}],
            ['mab',['لَا أَعْبُدُ مَا تَعْبُدُونَ','109:2'],'اسْمٌ مَوْصُولٌ',{fr:'« Je n’adore pas ce que vous adorez. » Adorer quoi ? مَا, « ce que ».',ar:'لَا أَعْبُدُ مَاذَا؟ الْجَوَابُ: «مَا».'}]])}
    ${CARDS([['ـهُ','12:17',MX('dam')],['مَا','109:2',MX('suk')]])}${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Le pronom collé : sujet ou complément ?','الضَّمِيرُ الْمُتَّصِلُ: فَاعِلٌ أَمْ مَفْعُولٌ؟')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Collés à un verbe actif, ${ar('ـنِي')} (moi), ${ar('ـكَ')} (toi) et ${ar('ـهُ')} (lui) sont toujours compléments. Un seul pronom peut jouer les deux rôles : ${ar('ـنَا')}. Regarde la lettre juste avant.`,'يَاءُ الْمُتَكَلِّمِ وَالْكَافُ وَالْهَاءُ إِذَا اتَّصَلَتْ بِفِعْلٍ مَبْنِيٍّ لِلْمَعْلُومِ كَانَتْ مَفْعُولًا بِهِ. أَمَّا «نَا» فَتَكُونُ فَاعِلًا وَتَكُونُ مَفْعُولًا، فَانْظُرْ إِلَى الْحَرْفِ قَبْلَهَا.')}</p>
    </div>
    <p class="step-label">${T('1. Un sukûn avant : « nous » agit','١. قَبْلَهَا سُكُونٌ: فَاعِلٌ')}</p>
    ${SENT([['بَعَثْـ','16:36','fiil',FI],['ـنَا','16:36','raf',FA]],'… Nous avons envoyé…')}
    <p class="step-label">${T('2. Une fatḥa avant : « nous » reçoit','٢. قَبْلَهَا فَتْحَةٌ: مَفْعُولٌ بِهِ')}</p>
    ${SENT([['بَعَثَـ','36:52','fiil',FI],['ـنَا','36:52','nasb',MA]],'… (qui) nous a réveillés…')}
    ${CARDS([['ـنَا','16:36',FX('suk')],['ـنَا','36:52',MX('suk')]])}
    <div class="note">${T(`Ce repère vaut pour un verbe au passé comme celui-ci. Dans le doute, reviens à la question : qui agit, et sur qui tombe l’action ? Avec « moi », un ${ar('ن')} s’intercale pour protéger la fin du verbe : ${ar('خَلَقَنِي')} (26:78). Le complément est le ${ar('ي')} seul.`,'هَذِهِ الْعَلَامَةُ فِي الْمَاضِي الصَّحِيحِ الْآخِرِ، فَإِنْ شَكَكْتَ فَارْجِعْ إِلَى السُّؤَالِ. وَالنُّونُ فِي «خَلَقَنِي» لِلْوِقَايَةِ، وَالْمَفْعُولُ بِهِ الْيَاءُ وَحْدَهَا.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Il change de place','مَكَانُهُ فِي الْجُمْلَةِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('En français, l’ordre des mots dit qui fait quoi. En arabe, c’est la fin des mots. Le complément peut donc se déplacer sans qu’on le confonde avec le sujet.','الْعَلَامَةُ تُبَيِّنُ الْفَاعِلَ مِنَ الْمَفْعُولِ، فَجَازَ أَنْ يَتَقَدَّمَ الْمَفْعُولُ بِهِ وَيَتَأَخَّرَ.')}</p>
    </div>
    <p class="step-label">${T('1. Après le sujet : l’ordre habituel','١. بَعْدَ الْفَاعِلِ: وَهُوَ الْأَصْلُ')}</p>
    ${SENT([['وَوَرِثَ','27:16','fiil',FI],['سُلَيْمَانُ','27:16','raf',FA],['دَاوُودَ','27:16','nasb',MA]],'Et Salomon hérita de David.')}
    <p class="step-label">${T('2. Entre le verbe et le sujet','٢. بَيْنَ الْفِعْلِ وَالْفَاعِلِ')}</p>
    ${SENT([['ابْتَلَىٰ','2:124','fiil',FI],['إِبْرَاهِيمَ','2:124','nasb',MA],['رَبُّهُ','2:124','raf',FA]],'… son Seigneur éprouva Abraham…')}
    ${SENT([['يَخْشَى','35:28','fiil',FI],['اللَّهَ','35:28','nasb',MA],['مِنْ عِبَادِهِ','35:28','oth','جَارٌّ وَمَجْرُورٌ'],['الْعُلَمَاءُ','35:28','raf',FA]],'… (seuls) les savants, parmi Ses serviteurs, craignent Allah…')}
    <p class="step-label">${T('3. Avant le verbe','٣. قَبْلَ الْفِعْلِ')}</p>
    ${SENT([['بَلِ','39:66','oth','حَرْفٌ'],['اللَّهَ','39:66','nasb',MA],['فَاعْبُدْ','39:66','fiil',FN]],'C’est Allah, plutôt, que tu dois adorer…')}
    <div class="note">${T(`Placé devant, il est mis en valeur : « c’est Lui, et Lui seul ». C’est aussi le sens de ${ar('إِيَّاكَ نَعْبُدُ')}. Cet écran complète le livre. Par respect, quand le complément est le nom d’Allah, beaucoup de professeurs disent ${ar('مَنْصُوبٌ عَلَى التَّعْظِيمِ')}, « au نَصْبٌ par vénération » : l’analyse est la même.`,'وَتَقْدِيمُهُ يُفِيدُ الِاخْتِصَاصَ، كَمَا فِي «إِيَّاكَ نَعْبُدُ». وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ. وَمِنَ الْأَدَبِ أَنْ يُقَالَ فِي اسْمِ الْجَلَالَةِ: <b>مَنْصُوبٌ عَلَى التَّعْظِيمِ</b>، وَالْإِعْرَابُ وَاحِدٌ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Quatre sosies','أَرْبَعَةُ أَشْبَاهٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Un nom au ${ar('نَصْبٌ')} n’est pas toujours un ${ar('مَفْعُولٌ بِهِ')}. Et celui qui reçoit l’action n’est pas toujours au ${ar('نَصْبٌ')}. Il faut le sens et la fin, ensemble.`,'لَيْسَ كُلُّ مَنْصُوبٍ مَفْعُولًا بِهِ. فَانْظُرْ إِلَى الْمَعْنَى وَالْعَلَامَةِ مَعًا.')}</p>
    </div>
    ${ROWS([['raf',['وَخُلِقَ الْإِنْسَانُ ضَعِيفًا','4:28'],'نَائِبُ فَاعِلٍ',{fr:'« Et l’homme a été créé faible. » Le verbe est passif : l’homme prend la place du sujet, au رَفْعٌ. C’est la leçon 8.',ar:'الْفِعْلُ مَبْنِيٌّ لِلْمَجْهُولِ، فَـ«الْإِنْسَانُ» نَائِبُ فَاعِلٍ مَرْفُوعٌ.'}],
            ['oth',['وَجَاءُوا أَبَاهُمْ عِشَاءً يَبْكُونَ','12:16'],'ظَرْفُ زَمَانٍ',{fr:'« Et ils vinrent à leur père, le soir, en pleurant. » أَبَاهُمْ est le complément. عِشَاءً répond à « quand ? » : ce sera la leçon 14.',ar:'«أَبَاهُمْ» مَفْعُولٌ بِهِ، وَ«عِشَاءً» جَوَابُ «مَتَى؟».'}],
            ['oth',['وَكَانَ اللَّهُ غَفُورًا','4:96'],'خَبَرُ كَانَ',{fr:'« Et Allah est Pardonneur. » Aucune action ne tombe : c’est ce qu’on dit du nom de كَانَ (leçon 10).',ar:'«غَفُورًا» خَبَرُ «كَانَ»، وَلَيْسَ مَفْعُولًا بِهِ.'}],
            ['oth',['جَاءَ الْحَقُّ وَزَهَقَ الْبَاطِلُ','17:81'],'لَا مَفْعُولَ بِهِ',{fr:'« La vérité est venue et le faux a disparu. » Ces deux verbes se contentent de leur sujet : ne cherche pas de complément.',ar:'اكْتَفَى كُلُّ فِعْلٍ بِفَاعِلِهِ.'}]])}
    <div class="note">${T(`À l’inverse, certains verbes en ont deux : ${ar('ظَنَّ')} et ses sœurs (leçon 12), ou « donner », comme ${ar('إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ')} (108:1). Chacun des deux est ${ar('مَفْعُولٌ بِهِ')}.`,'وَبَعْضُ الْأَفْعَالِ يَنْصِبُ مَفْعُولَيْنِ، كَأَخَوَاتِ «ظَنَّ»، وَ«أَعْطَى» فِي «إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ».')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('La méthode : trois questions','الطَّرِيقَةُ: ثَلَاثَةُ أَسْئِلَةٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Dans l’ordre, toujours. Si tu sautes la deuxième, tu prendras le complément pour le sujet.','اِلْتَزِمْ هَذَا التَّرْتِيبَ، حَتَّى لَا يَلْتَبِسَ عَلَيْكَ الْفَاعِلُ بِالْمَفْعُولِ.')}</p>
    </div>
    <div class="card">
      <p style="margin:0 0 8px">${T('<b>1. Quelle est l’action ?</b> Trouve le verbe.','<b>١. مَا الْفِعْلُ؟</b>')}</p>
      <p style="margin:0 0 8px">${T(`<b>2. Qui agit ?</b> Un nom au ${ar('رَفْعٌ')}, un pronom collé ou un pronom caché.`,'<b>٢. مَنِ الْفَاعِلُ؟</b> اسْمٌ ظَاهِرٌ أَوْ ضَمِيرٌ مُتَّصِلٌ أَوْ مُسْتَتِرٌ.')}</p>
      <p style="margin:0">${T(`<b>3. Sur qui, ou sur quoi, tombe l’action ?</b> C’est le ${ar('مَفْعُولٌ بِهِ')}. Donne son signe, ou dis ${ar('فِي مَحَلِّ نَصْبٍ')} s’il est figé.`,'<b>٣. عَلَى مَنْ وَقَعَ الْفِعْلُ؟ أَوْ عَلَى مَاذَا؟</b> هُوَ الْمَفْعُولُ بِهِ، فَاذْكُرْ عَلَامَةَ نَصْبِهِ، أَوْ قُلْ: «فِي مَحَلِّ نَصْبٍ» إِنْ كَانَ مَبْنِيًّا.')}</p>
    </div>
    <p class="step-label">${T('Appliquée à un verset connu','تَطْبِيقٌ')}</p>
    ${CARDS([['خَلَقْـ','90:4',V(Q('madi','suk'))],['ـنَا','90:4',FX('suk')],['الْإِنْسَانَ','90:4',MU('fatha')]])}
    <p class="small muted">${T('« Nous avons créé l’homme dans la peine. » L’action : créer. Qui agit ? Nous. Qui est créé ? L’homme.','مَنِ الْمَخْلُوقُ؟ الْإِنْسَانُ.')}</p>${REPLAY()}`
];

/* ---------- 3. Laboratoire ----------
   Atelier 1, trois touches : v = place du verbe ; f = place du sujet, ou 'c' (collé au verbe), 'x' (caché) ;
   o = place du complément (celle du verbe si c'est un pronom collé) ; a = son analyse.
   Atelier 2 : un nom au رَفْعٌ (m) devient complément dans un autre passage (to.n) ; forms = formes proposées, la bonne en premier ; g = signe. */
const LAB = [
  {k:'tap', ref:'2:251', words:['وَقَتَلَ','دَاوُودُ','جَالُوتَ'], v:0, f:1, o:2, a:MU('fatha'), fr:'« Et David tua Goliath. » L’ordre habituel : verbe, sujet, complément.', arr:'وَهَذَا هُوَ الْأَصْلُ: فِعْلٌ فَفَاعِلٌ فَمَفْعُولٌ.'},
  {k:'tap', ref:'104:2', words:['الَّذِي','جَمَعَ','مَالًا'], v:1, f:'x', o:2, a:MU('fatha'), fr:'« Celui qui a amassé une fortune. » Le sujet est caché : هُوَ. Le nom qui suit le verbe n’est donc pas forcément le sujet.', arr:'الْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ».'},
  {k:'tap', ref:'90:4', words:['لَقَدْ','خَلَقْنَا','الْإِنْسَانَ','فِي','كَبَدٍ'], v:1, f:'c', o:2, a:MU('fatha'), fr:'« Nous avons créé l’homme dans la peine. » Le sujet est ـنَا.', arr:'الْفَاعِلُ «نَا».'},
  {k:'tap', ref:'2:124', words:['ابْتَلَىٰ','إِبْرَاهِيمَ','رَبُّهُ'], v:0, f:2, o:1, a:MU('fatha'), fr:'« Son Seigneur éprouva Abraham. » Le complément est passé devant le sujet.', arr:'تَقَدَّمَ الْمَفْعُولُ بِهِ عَلَى الْفَاعِلِ.'},
  {k:'tap', ref:'12:17', words:['فَأَكَلَهُ','الذِّئْبُ'], v:0, f:1, o:0, a:MX('dam'), fr:'« Et le loup l’a mangé. » Le complément est le pronom ـهُ, collé au verbe : Joseph.', arr:'الْمَفْعُولُ بِهِ الْهَاءُ الْمُتَّصِلَةُ بِالْفِعْلِ.'},
  {k:'tap', ref:'54:41', words:['وَلَقَدْ','جَاءَ','آلَ','فِرْعَوْنَ','النُّذُرُ'], v:1, f:4, o:2, a:MU('fatha'), fr:'« Et les avertissements vinrent aux gens de Pharaon. » Le sujet est tout à la fin. فِرْعَوْنَ complète seulement آلَ.', arr:'«النُّذُرُ» فَاعِلٌ مُؤَخَّرٌ، وَ«فِرْعَوْنَ» مُضَافٌ إِلَيْهِ.'},
  {k:'tap', ref:'74:4', words:['وَثِيَابَكَ','فَطَهِّرْ'], v:1, f:'x', o:0, a:MU('fatha'), fr:'« Et tes vêtements, purifie-les. » Le sujet caché est أَنْتَ. Le complément ouvre la phrase.', arr:'الْفَاعِلُ مُسْتَتِرٌ تَقْدِيرُهُ «أَنْتَ»، وَالْمَفْعُولُ مُقَدَّمٌ.'},
  {k:'tap', ref:'11:114', words:['إِنَّ','الْحَسَنَاتِ','يُذْهِبْنَ','السَّيِّئَاتِ'], v:2, f:'c', o:3, a:MU('kasra'), fr:'« Les bonnes actions effacent les mauvaises. » الْحَسَنَاتِ est le nom de إِنَّ ; le sujet du verbe est le ـنَ collé, « elles ».', arr:'الْفَاعِلُ نُونُ النِّسْوَةِ، وَ«الْحَسَنَاتِ» اسْمُ «إِنَّ».'},
  {k:'tap', ref:'36:52', words:['مَنْ','بَعَثَنَا','مِنْ','مَرْقَدِنَا'], v:1, f:'x', o:1, a:MX('suk'), fr:'« Qui nous a réveillés de là où nous dormions ? » Une fatḥa précède ـنَا : il est complément. Le sujet caché, هُوَ, renvoie à مَنْ.', arr:'«نَا» مَفْعُولٌ بِهِ لِأَنَّ قَبْلَهَا فَتْحَةً، وَالْفَاعِلُ مُسْتَتِرٌ يَعُودُ عَلَى «مَنْ».'},
  {k:'tap', ref:'26:45', words:['فَأَلْقَىٰ','مُوسَىٰ','عَصَاهُ'], v:0, f:1, o:2, a:MU('fathaq'), fr:'« Alors Moïse jeta son bâton. » Aucune des deux fins ne s’entend : c’est le sens qui décide.', arr:'الْعَلَامَتَانِ مُقَدَّرَتَانِ، وَالْمَعْنَى يُبَيِّنُ الْفَاعِلَ مِنَ الْمَفْعُولِ.'}
];
const FORM = [
  {k:'tap', ref:'99:3', words:['وَقَالَ','الْإِنْسَانُ'], m:1, forms:['الْإِنْسَانَ','الْإِنْسَانُ','الْإِنْسَانِ'], g:'sgf', to:{k:'tap', ref:'90:4', words:['خَلَقْنَا','الْإِنْسَانَ','فِي','كَبَدٍ'], n:1}, fr:'« Et l’homme dira », puis « Nous avons créé l’homme dans la peine ».', arr:'نُصِبَ بِالْفَتْحَةِ لِأَنَّهُ مُفْرَدٌ.'},
  {k:'tap', ref:'9:32', words:['كَرِهَ','الْكَافِرُونَ'], m:1, forms:['الْكَافِرِينَ','الْكَافِرُونَ'], g:'sgy', to:{k:'tap', ref:'3:32', words:['لَا','يُحِبُّ','الْكَافِرِينَ'], n:2}, fr:'« … même si les mécréants détestent cela », puis « (Allah) n’aime pas les mécréants ». Pluriel masculin régulier : و devient ي.', arr:'لِأَنَّهُ جَمْعُ مُذَكَّرٍ سَالِمٌ.'},
  {k:'tap', ref:'35:12', words:['وَمَا','يَسْتَوِي','الْبَحْرَانِ'], m:2, forms:['الْبَحْرَيْنِ','الْبَحْرَانِ'], g:'sgy', to:{k:'tap', ref:'55:19', words:['مَرَجَ','الْبَحْرَيْنِ'], n:1}, fr:'« Et les deux mers ne sont pas pareilles », puis « Il a laissé aller les deux mers ». Duel : l’alif devient ي.', arr:'لِأَنَّهُ مُثَنًّى.'},
  {k:'tap', ref:'11:10', words:['ذَهَبَ','السَّيِّئَاتُ','عَنِّي'], m:1, forms:['السَّيِّئَاتِ','السَّيِّئَاتَ','السَّيِّئَاتُ'], g:'sgk', to:{k:'tap', ref:'11:114', words:['يُذْهِبْنَ','السَّيِّئَاتِ'], n:1}, fr:'Dans la même sourate : « les malheurs se sont éloignés de moi », puis « (les bonnes actions) effacent les mauvaises ». Pluriel féminin régulier : la kasra remplace la fatḥa.', arr:'لِأَنَّهُ جَمْعُ مُؤَنَّثٍ سَالِمٌ.'},
  {k:'tap', ref:'12:94', words:['قَالَ','أَبُوهُمْ'], m:1, forms:['أَبَاهُمْ','أَبُوهُمْ','أَبِيهِمْ'], g:'sga', to:{k:'tap', ref:'12:16', words:['وَجَاءُوا','أَبَاهُمْ','عِشَاءً'], n:1}, fr:'Jacob, dans la même sourate : « leur père dit », puis « et ils vinrent à leur père, le soir ». L’un des cinq noms : و devient alif.', arr:'لِأَنَّهُ مِنَ الْأَسْمَاءِ الْخَمْسَةِ.'},
  {k:'tap', ref:'107:6', words:['هُمْ','يُرَاءُونَ'], m:0, forms:['أَطْعَمَهُمْ','أَطْعَمَ هُمْ','هُمْ أَطْعَمَ'], g:'sgm', to:{k:'tap', ref:'106:4', words:['الَّذِي','أَطْعَمَهُمْ','مِنْ','جُوعٍ'], n:1}, fr:'« Ils se donnent en spectacle », puis « Celui qui les a nourris contre la faim ». Complément, le pronom se colle au verbe. Il est figé.', arr:'اِتَّصَلَ الضَّمِيرُ بِالْفِعْلِ، وَهُوَ مَبْنِيٌّ.'},
  {k:'tap', ref:'4:78', words:['يُدْرِكْكُمُ','الْمَوْتُ'], m:1, forms:['الْمَوْتَ','الْمَوْتُ','الْمَوْتِ'], g:'sgf', to:{k:'tap', ref:'67:2', words:['الَّذِي','خَلَقَ','الْمَوْتَ','وَالْحَيَاةَ'], n:2}, fr:'« La mort vous atteindra », puis « Celui qui a créé la mort et la vie ».', arr:'نُصِبَ بِالْفَتْحَةِ.'},
  {k:'tap', ref:'17:44', words:['تُسَبِّحُ','لَهُ','السَّمَاوَاتُ'], m:2, forms:['السَّمَاوَاتِ','السَّمَاوَاتَ','السَّمَاوَاتُ'], g:'sgk', to:{k:'tap', ref:'29:44', words:['خَلَقَ','اللَّهُ','السَّمَاوَاتِ'], n:2}, fr:'« Les cieux Le glorifient », puis « Allah a créé les cieux ».', arr:'لِأَنَّهُ جَمْعٌ بِأَلِفٍ وَتَاءٍ.'},
  {k:'tap', ref:'26:106', words:['قَالَ','لَهُمْ','أَخُوهُمْ','نُوحٌ'], m:2, forms:['أَخَاهُ','أَخُوهُ','أَخِيهِ'], g:'sga', to:{k:'tap', ref:'12:69', words:['آوَىٰ','إِلَيْهِ','أَخَاهُ'], n:2}, fr:'« Leur frère Noé leur dit », puis « il prit son frère auprès de lui ». Compare la lettre qui suit le خ.', arr:'لِأَنَّهُ مِنَ الْأَسْمَاءِ الْخَمْسَةِ.'},
  {k:'tap', ref:'12:19', words:['هَٰذَا','غُلَامٌ'], m:0, forms:['هَٰذَا','هَٰذِهِ','هَٰؤُلَاءِ'], g:'sgm', to:{k:'tap', ref:'59:21', words:['أَنْزَلْنَا','هَٰذَا','الْقُرْآنَ'], n:1}, fr:'« Voici un garçon », puis « Nous avions fait descendre ce Coran ». هَٰذَا est figé : il ne bouge pas, seule sa place compte.', arr:'لَمْ يَتَغَيَّرْ لِأَنَّهُ مَبْنِيٌّ.'}
];
const ASK = [
  {fr:'Question 1 : quelle est l’action ? Touche le verbe.', ar:'السُّؤَالُ ١: مَا الْفِعْلُ؟ الْمِسْهُ.'},
  {fr:'Question 2 : qui agit ? Touche le sujet, ou choisis en dessous.', ar:'السُّؤَالُ ٢: مَنِ الْفَاعِلُ؟ الْمِسْهُ، أَوِ اخْتَرْ مِمَّا تَحْتَ.'},
  {fr:'Question 3 : sur qui, ou sur quoi, tombe l’action ? Si c’est un pronom collé au verbe, touche le verbe.', ar:'السُّؤَالُ ٣: عَلَى مَنْ وَقَعَ الْفِعْلُ أَوْ عَلَى مَاذَا؟ إِنْ كَانَ ضَمِيرًا مُتَّصِلًا فَالْمِسِ الْفِعْلَ.'}];
const HINT = [
  {fr:'Cherche le mot qui raconte une action dans le temps.', ar:'اِبْحَثْ عَنْ كَلِمَةٍ تَدُلُّ عَلَى حَدَثٍ فِي زَمَنٍ.'},
  {fr:'Cherche un nom au رَفْعٌ. S’il n’y en a pas, regarde la fin du verbe, puis pense au pronom caché.', ar:'اِبْحَثْ عَنِ اسْمٍ مَرْفُوعٍ، ثُمَّ عَنْ ضَمِيرٍ مُتَّصِلٍ، ثُمَّ قَدِّرِ الْمُسْتَتِرَ.'},
  {fr:'Pose la question avec le verbe : créer qui ? amasser quoi ?', ar:'اِسْأَلْ بِالْفِعْلِ نَفْسِهِ: خَلَقَ مَنْ؟ جَمَعَ مَاذَا؟'}];
const ASK2 = [
  {fr:'Le mot coloré devient complément. Quelle forme prend-il ?', ar:'الْكَلِمَةُ الْمُلَوَّنَةُ سَتَصِيرُ مَفْعُولًا بِهِ. فَكَيْفَ تَصِيرُ؟'},
  {fr:'À quoi voit-on son نَصْبٌ ?', ar:'مَا عَلَامَةُ نَصْبِهَا؟'}];
const HINT2 = [
  {fr:'Un nom passe au نَصْبٌ avec le signe de son genre. Un pronom se colle au verbe.', ar:'الِاسْمُ يُنْصَبُ بِعَلَامَةِ نَوْعِهِ، وَالضَّمِيرُ يَتَّصِلُ بِالْفِعْلِ.'},
  {fr:'Quel genre de mot est-ce : un singulier, un duel, un pluriel, l’un des cinq noms, un mot figé ?', ar:'مَا نَوْعُ الْكَلِمَةِ: مُفْرَدٌ أَمْ مُثَنًّى أَمْ جَمْعٌ أَمْ مِنَ الْأَسْمَاءِ الْخَمْسَةِ أَمْ مَبْنِيَّةٌ؟'}];
if (saved.lab13){ L13.ui.lab.st = saved.lab13.st || {}; L13.ui.lab.la = saved.lab13.la || {}; }
const keep = d => { saved.lab13 = {st:d.st, la:d.la}; persist(); };
const picker = (n, cur, done, attr) => `<div class="word-pick small5" role="group">${[...Array(n).keys()].map(i=>`<button type="button" ${attr}="${i}" class="${i===cur?'on':''} ${done[i]?'found':''}" aria-label="${T('Passage','الْمَقْطَعُ')} ${AN(i+1)}">${AN(i+1)}</button>`).join('')}</div>`;
const count = (o, n) => `<p class="step-label">${T(`${Object.keys(o).length} / ${n} passages réussis`,`${AN(Object.keys(o).length)} / ${AN(n)}`)}</p>`;
const nextBtn = () => `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l13next="1">${T('Passage suivant','الْمَقْطَعُ التَّالِي')}</button></div>`;
const optBtn = (id, a, fr, d) => `<button type="button" data-l13a="${id}" class="${d.bad===id?'wrong':''}"><span lang="ar">${a}</span>${fr?T(`<small>${fr}</small>`,''):''}</button>`;
const ask = (d, hint, q) => `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(hint)}` : L(q)}</p>`;
const msg = w => `<div class="lab-msg">${T(w.fr, w.arr)}</div>`;
/* Où se trouve le complément, d'après la place des trois mots ; rien à dire si le sujet est caché et que l'ordre est normal */
const place = w => w.o < w.v ? 'pl3' : w.f === 'x' ? null : typeof w.f === 'number' && w.o < w.f ? 'pl2' : 'pl1';
const labFind = d => {
  const w = LAB[d.w], full = d.n===3;
  const cls = i => full && i===w.o ? 'on nasb' : d.n>1 && i===w.f ? 'on raf' : d.n>0 && i===w.v ? 'on fiil' : d.bad===String(i) ? 'wrong' : '';
  const suj = d.n>1 && typeof w.f !== 'number' ? `<div style="margin-top:6px"><span class="chip raf">${T(`sujet : ${w.f==='c'?'un pronom collé au verbe':'un pronom caché'}`, w.f==='c'?'الْفَاعِلُ: ضَمِيرٌ مُتَّصِلٌ':'الْفَاعِلُ: ضَمِيرٌ مُسْتَتِرٌ')}</span></div>` : '';
  return `${picker(LAB.length, d.w, d.st, 'data-l13w')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" data-l13t="${i}" class="${cls(i)}" ${full?'disabled':''}>${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>${suj}
      ${full ? `${place(w) ? `<div style="margin-top:6px"><span class="chip ${CATS[place(w)].col}">${T(CATS[place(w)].fr, CATS[place(w)].ar)}</span></div>` : ''}<span class="formule" lang="ar" dir="rtl">${phrase(w.a)}</span>${msg(w)}` : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT[d.n], ASK[d.n])}
    ${d.n===1 ? `<div class="signs c2" role="group">${optBtn('c','ضَمِيرٌ مُتَّصِلٌ','un pronom collé au verbe',d)}${optBtn('x','ضَمِيرٌ مُسْتَتِرٌ','un pronom caché',d)}</div>` : ''}`}
    ${count(d.st, LAB.length)}`;
};
const labForm = d => {
  const w = FORM[d.x], t = w.to, full = d.n===2;
  /* Ordre décalé selon le passage, pour que la bonne réponse ne soit pas toujours à la même place */
  const forms = () => w.forms.map((_,i)=>(i+d.x+1)%w.forms.length).map(i=>optBtn('o'+i, w.forms[i], '', d)).join('');
  return `${picker(FORM.length, d.x, d.la, 'data-l13x')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" disabled class="${i===w.m?'on raf':''}">${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      <div class="vx-down" aria-hidden="true">↓</div>
      <div class="tap-words enq">${t.words.map((x,i)=>i===t.n && d.n===0 ? '<button type="button" disabled class="todo">؟</button>' : `<button type="button" lang="ar" disabled class="${i===t.n?'on nasb':''}">${x}</button>`).join('')}</div>
      <div>${refTag(t.ref)}</div>
      ${full ? `<div style="margin-top:6px"><span class="chip ${CATS[w.g].col}">${T(CATS[w.g].fr, CATS[w.g].ar)}</span></div>${msg(w)}` : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT2[d.n], ASK2[d.n])}
    <div class="signs ${d.n===0 && w.forms.length===2?'c2':''}" role="group">${d.n===0 ? forms() : SETS.msign.map(s=>optBtn(s, CATS[s].ar, CATS[s].fr, d)).join('')}</div>`}
    ${count(d.la, FORM.length)}`;
};
L13.renderLab = () => {
  const d = L13.ui.lab;
  return `
    <p class="kicker">${T('Étape 3 · Enquête','الْخُطْوَةُ ٣ · الْبَحْثُ عَنِ الْمَفْعُولِ بِهِ')}</p>
    <h1>${d.m ? T('Du sujet au complément','مِنَ الرَّفْعِ إِلَى النَّصْبِ') : T('Trouve le complément','أَيْنَ الْمَفْعُولُ بِهِ؟')}</h1>
    <div class="lab-tabs" role="group">${[T('Le trouver','الْبَحْثُ عَنْهُ'), T('Changer sa fin','عَلَامَةُ نَصْبِهِ')].map((x,i)=>`<button type="button" class="ghost ${d.m===i?'on':''}" aria-pressed="${d.m===i}" data-l13m="${i}">${x}</button>`).join('')}</div>
    <div class="prof">${PROF()}<p>${d.m ? T('Un même nom, ou un même pronom, dans deux passages du Coran. D’abord au رَفْعٌ, puis complément du verbe. Que devient sa fin ?','كَلِمَةٌ وَاحِدَةٌ فِي مَوْضِعَيْنِ مِنَ الْقُرْآنِ: مَرْفُوعَةٌ، ثُمَّ مَفْعُولٌ بِهِ. فَكَيْفَ يَتَغَيَّرُ آخِرُهَا؟')
      : T('Pose les trois questions dans l’ordre : l’action, celui qui agit, celui qui la reçoit. Le complément n’est pas toujours là où tu l’attends.','اِسْأَلِ الْأَسْئِلَةَ الثَّلَاثَةَ بِالتَّرْتِيبِ: مَا الْفِعْلُ؟ مَنِ الْفَاعِلُ؟ عَلَى مَنْ وَقَعَ الْفِعْلُ؟')}</p></div>
    ${d.m ? labForm(d) : labFind(d)}`;
};
L13.onClick = e => {
  const d = L13.ui.lab, hit = k => { const b = e.target.closest(`[data-l13${k}]`); return b && b.dataset['l13'+k]; };
  const go = o => { Object.assign(d, {n:0, bad:null}, o); render(); return true; };
  const next = (n, cur, done) => { const left = [...Array(n).keys()].map(k=>(cur+1+k)%n); return left.find(k=>!done[k]) ?? left[0]; };
  const m = hit('m'), pw = hit('w'), px = hit('x');
  if (m) return go({m:+m});
  if (pw) return go({w:+pw});
  if (px) return go({x:+px});
  if (hit('next')) return go(d.m ? {x:next(FORM.length, d.x, d.la)} : {w:next(LAB.length, d.w, d.st)});
  const v = hit('t') || hit('a'); if (!v) return false;
  const w = d.m ? FORM[d.x] : LAB[d.w];
  /* Toucher le verbe vaut « collé au verbe » quand le sujet y est attaché. */
  const good = d.m ? v===['o0', w.g][d.n] : d.n===1 ? v===String(w.f) || (w.f==='c' && v===String(w.v)) : v===String(d.n===0 ? w.v : w.o);
  if (good){
    d.n++; d.bad = null;
    if (!d.m && d.n===3){ d.st[d.w] = 1; keep(d); }
    if (d.m && d.n===2){ d.la[d.x] = 1; keep(d); }
  } else d.bad = v;
  render(true); return true;
};

/* ---------- 4. Versets ---------- */
L13.exTitle = {fr:'L’action, son auteur, celui qui la reçoit', ar:'الْفِعْلُ وَالْفَاعِلُ وَالْمَفْعُولُ بِهِ'};
L13.exProf = {fr:'Dans chaque verset, pose les trois questions avant de toucher les mots. Chaque rôle a sa couleur, rappelée sous le verset.',
              ar:'اِسْأَلِ الْأَسْئِلَةَ الثَّلَاثَةَ فِي كُلِّ آيَةٍ، ثُمَّ الْمِسِ الْكَلِمَاتِ لِتَتَأَكَّدَ.'};
L13.exLegend = () => `<div class="legend">${['fiil','fail','mafb','reste'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …]) */
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', note); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], x[2]));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
const CACHE = (p, plus) => [`Son sujet est caché : ${p}.${plus?' '+plus[0]:''}`, `وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «${p}».${plus?' '+plus[1]:''}`];
const QAD = ['Devant un verbe au passé, elle confirme.','وَهُوَ حَرْفُ تَحْقِيقٍ.'], LAM = ['Elle renforce l’affirmation.','وَهِيَ وَاقِعَةٌ فِي جَوَابِ قَسَمٍ مُقَدَّرٍ.'];
L13.verses = [
  {ref:'27:16', tr:'Et Salomon hérita de David.', words:[
    M('وَوَرِثَ', [['وَ',H('fat')],['وَرِثَ',V(Q('madi','fat'))]]),
    M('سُلَيْمَانُ', FU('damma'), ['Qui hérite ? Salomon.','وَهُوَ الْوَارِثُ.']),
    M('دَاوُودَ', MU('fatha'), ['Hériter de qui ? De David. Le français dit « de », l’arabe se passe de préposition.','وَهُوَ الْمَوْرُوثُ.'])]},
  {ref:'99:2', tr:'Et la terre fera sortir ses fardeaux.', words:[
    M('وَأَخْرَجَتِ', [['وَ',H('fat')],['أَخْرَجَ',V(Q('madi','fat')),['Un passé, pour un événement à venir et certain.','وَهُوَ مَاضٍ فِي اللَّفْظِ، مُسْتَقْبَلٌ فِي الْمَعْنَى.']],['تِ',H('suk'),['La marque du féminin, pas un pronom. Sa kasra ne sert qu’à la liaison.','وَهِيَ تَاءُ التَّأْنِيثِ، وَكُسِرَتْ لِالْتِقَاءِ السَّاكِنَيْنِ.']]]),
    M('الْأَرْضُ', FU('damma')),
    M('أَثْقَالَهَا', [['أَثْقَالَ',MU('fatha'),['Faire sortir quoi ? Ses fardeaux.','وَهِيَ الْمُخْرَجَةُ.']],['هَا',O(X('mdf','jarr','suk'))]])]},
  {ref:'90:4', tr:'Nous avons créé l’homme dans la peine.', words:[
    M('لَقَدْ', [['لَـ',H('fat'),LAM],['قَدْ',H('suk'),QAD]]),
    M('خَلَقْنَا', [['خَلَقْـ',V(Q('madi','suk'))],['ـنَا',FX('suk'),['Un sukûn le précède : il est sujet.','وَقَبْلَهُ سُكُونٌ.']]]),
    M('الْإِنْسَانَ', MU('fatha'), ['Créer qui ? L’homme.','وَهُوَ الْمَخْلُوقُ.']),
    M('فِي', H('suk')),
    M('كَبَدٍ', O(U('majr','jarr','kasra')))]},
  {ref:'3:134', tr:'Et Allah aime les bienfaisants.', words:[
    M('وَاللَّهُ', [['وَ',H('fat')],['اللَّهُ',O(U('mub','raf','damma')),['Il est placé avant le verbe : c’est un مُبْتَدَأٌ, pas un فَاعِلٌ.','وَالْجُمْلَةُ الْفِعْلِيَّةُ بَعْدَهُ خَبَرُهُ.']]]),
    M('يُحِبُّ', V(U('mud','raf','damma')), CACHE('هُوَ')),
    M('الْمُحْسِنِينَ', MU('ya'), ['Aimer qui ? Les bienfaisants. Au رَفْعٌ, ce serait الْمُحْسِنُونَ.','لِأَنَّهُ جَمْعُ مُذَكَّرٍ سَالِمٌ.'])]},
  {ref:'11:114', tr:'Certes, les bonnes actions effacent les mauvaises.', words:[
    M('إِنَّ', H('fat')),
    M('الْحَسَنَاتِ', O(U('inna','nasb','kasra')), ['Le nom de إِنَّ est aussi au نَصْبٌ, mais aucune action ne tombe sur lui : il n’est pas complément du verbe.','وَلَيْسَ مَفْعُولًا بِهِ.']),
    M('يُذْهِبْنَ', [['يُذْهِبْـ',V(X('mud','raf','suk')),['Figé, à cause du ن qui le suit (leçon 3).','لِاتِّصَالِهِ بِنُونِ النِّسْوَةِ.']],['ـنَ',FX('fat'),['« Elles » : les bonnes actions.','وَهِيَ نُونُ النِّسْوَةِ.']]]),
    M('السَّيِّئَاتِ', MU('kasra'), ['Effacer quoi ? Les mauvaises actions. La kasra remplace la fatḥa.','لِأَنَّهُ جَمْعُ مُؤَنَّثٍ سَالِمٌ.'])]},
  {ref:'55:19', tr:'Il a laissé aller les deux mers, qui se rencontrent.', words:[
    M('مَرَجَ', V(Q('madi','fat')), CACHE('هُوَ')),
    M('الْبَحْرَيْنِ', MU('ya'), ['Un duel. Au رَفْعٌ, ce serait الْبَحْرَانِ (35:12).','لِأَنَّهُ مُثَنًّى.']),
    M('يَلْتَقِيَانِ', [['يَلْتَقِيَانِ',V(U('mud','raf','nun'))],['ـا',FX('suk'),['« Elles deux ». Il est à l’intérieur du verbe. Ce verbe n’a pas de complément.','وَهِيَ أَلِفُ الِاثْنَيْنِ، وَلَيْسَ لِلْفِعْلِ مَفْعُولٌ بِهِ.']]])]},
  {ref:'12:16', tr:'Et ils vinrent à leur père, le soir, en pleurant.', words:[
    M('وَجَاءُوا', [['وَ',H('fat')],['جَاءُ',V(Q('madi','dam'))],['وا',FX('suk'),['Les frères de Joseph.','وَهِيَ وَاوُ الْجَمَاعَةِ.']]]),
    M('أَبَاهُمْ', [['أَبَا',MU('alif'),['Le français dit « venir à ». En arabe, ce verbe peut prendre un complément direct.','لِأَنَّهُ مِنَ الْأَسْمَاءِ الْخَمْسَةِ.']],['هُمْ',O(X('mdf','jarr','suk'))]]),
    M('عِشَاءً', O(U('zar','nasb','fatha')), ['Il répond à « quand ? », pas à « sur qui ? ». Rendez-vous à la leçon 14.','وَهُوَ جَوَابُ «مَتَى؟».']),
    M('يَبْكُونَ', [['يَبْكُونَ',V(U('mud','raf','nun'))],['ـو',FX('suk'),['Il est à l’intérieur du verbe.','وَهِيَ وَاوُ الْجَمَاعَةِ.']]])]},
  {ref:'26:45', tr:'Alors Moïse jeta son bâton.', words:[
    M('فَأَلْقَىٰ', [['فَـ',H('fat')],['أَلْقَىٰ',V(Q('madi','fatq'))]]),
    M('مُوسَىٰ', FU('dammaq'), ['C’est lui qui jette.','مَنَعَ مِنْ ظُهُورِهَا التَّعَذُّرُ.']),
    M('عَصَاهُ', [['عَصَا',MU('fathaq'),['Jeter quoi ? Son bâton. L’alif final empêche d’entendre la fatḥa.','مَنَعَ مِنْ ظُهُورِهَا التَّعَذُّرُ.']],['هُ',O(X('mdf','jarr','dam'))]])]},
  {ref:'12:17', tr:'… et le loup l’a mangé.', words:[
    M('فَأَكَلَهُ', [['فَـ',H('fat')],['أَكَلَ',V(Q('madi','fat'))],['ـهُ',MX('dam'),['Mangé qui ? « Le » : Joseph, selon ses frères.','وَقَدْ تَقَدَّمَ عَلَى الْفَاعِلِ لِأَنَّهُ ضَمِيرٌ مُتَّصِلٌ.']]]),
    M('الذِّئْبُ', FU('damma'), ['Il vient après le complément, mais il est au رَفْعٌ : c’est lui qui agit.','وَهُوَ مُؤَخَّرٌ.'])]},
  {ref:'54:41', tr:'Et les avertissements vinrent aux gens de Pharaon.', words:[
    M('وَلَقَدْ', [['وَ',H('fat')],['لَـ',H('fat'),LAM],['قَدْ',H('suk'),QAD]]),
    M('جَاءَ', V(Q('madi','fat'))),
    M('آلَ', MU('fatha'), ['Il précède le sujet. Sa fatḥa l’annonce.','وَهُوَ مُقَدَّمٌ عَلَى الْفَاعِلِ.']),
    M('فِرْعَوْنَ', O(U('mdf','jarr','fatha')), ['Un nom sans tanwîn : au جَرٌّ, il prend une fatḥa. Ce n’est pas un signe de نَصْبٌ.','لِأَنَّهُ مَمْنُوعٌ مِنَ الصَّرْفِ.']),
    M('النُّذُرُ', FU('damma'), ['Qu’est-ce qui est venu ? Les avertissements.','وَهُوَ مُؤَخَّرٌ.'])]},
  {ref:'74:4', tr:'Et tes vêtements, purifie-les.', words:[
    M('وَثِيَابَكَ', [['وَ',H('fat')],['ثِيَابَ',MU('fatha'),['Purifier quoi ? Tes vêtements. Il est passé avant le verbe.','وَهُوَ مُقَدَّمٌ عَلَى الْفِعْلِ.']],['كَ',O(X('mdf','jarr','fat'))]]),
    M('فَطَهِّرْ', [['فَـ',H('fat')],['طَهِّرْ',V(Q('amr','suk')),CACHE('أَنْتَ')]])]},
  {ref:'6:41', tr:'C’est plutôt Lui que vous invoquez.', words:[
    M('بَلْ', H('suk')),
    M('إِيَّاهُ', MX('dam'), ['Invoquer qui ? Lui. Placé avant le verbe, le pronom ne peut pas s’y coller : il prend sa forme séparée.','وَهُوَ ضَمِيرٌ مُنْفَصِلٌ مُقَدَّمٌ.']),
    M('تَدْعُونَ', [['تَدْعُونَ',V(U('mud','raf','nun'))],['ـو',FX('suk'),['Il est à l’intérieur du verbe.','وَهِيَ وَاوُ الْجَمَاعَةِ.']]])]},
  {ref:'109:2', tr:'Je n’adore pas ce que vous adorez.', words:[
    M('لَا', H('suk'), ['Même nié, le verbe garde son complément.','وَهِيَ نَافِيَةٌ.']),
    M('أَعْبُدُ', V(U('mud','raf','damma')), CACHE('أَنَا')),
    M('مَا', MX('suk'), ['Adorer quoi ? « Ce que… ». Un relatif, figé.','وَهُوَ اسْمٌ مَوْصُولٌ.']),
    M('تَعْبُدُونَ', [['تَعْبُدُونَ',V(U('mud','raf','nun')),['Son complément est sous-entendu : « ce que vous adorez ».','وَالْمَفْعُولُ بِهِ مَحْذُوفٌ، وَالتَّقْدِيرُ: تَعْبُدُونَهُ.']],['ـو',FX('suk'),['Il est à l’intérieur du verbe.','وَهِيَ وَاوُ الْجَمَاعَةِ.']]])]},
  {ref:'59:21', tr:'Si Nous avions fait descendre ce Coran sur une montagne…', words:[
    M('لَوْ', H('suk')),
    M('أَنْزَلْنَا', [['أَنْزَلْـ',V(Q('madi','suk'))],['ـنَا',FX('suk')]]),
    M('هَٰذَا', MX('suk'), ['Faire descendre quoi ? « Ceci ». Un démonstratif, figé.','وَهُوَ اسْمُ إِشَارَةٍ.']),
    M('الْقُرْآنَ', O(U('bad','nasb','fatha')), ['Il précise هَٰذَا et prend son état : sa fatḥa montre le نَصْبٌ que هَٰذَا ne peut pas montrer.','مِنْ «هَٰذَا».']),
    M('عَلَىٰ', H('suk')),
    M('جَبَلٍ', O(U('majr','jarr','kasra')))]}
];

/* ---------- 5. Exercices ---------- */
const C13 = (set,ref,pre,hl,post,a,fr,arr) => ({k:'choice', set, ref, pre, hl, post, a, why:{fr,ar:arr}});
const T13 = (ref, words, a, qf, qa, wf, wa) => ({k:'tap', ref, words, a, q:{fr:qf, ar:qa}, why:{fr:wf, ar:wa}});
/* La bonne réponse en premier : l'ordre est mélangé à l'affichage. */
const S13 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w13 = t => `<span class="ar" lang="ar">${t}</span>`;
const TAPM = ['Touche le <b>مَفْعُولٌ بِهِ</b>.','الْمِسِ <b>الْمَفْعُولَ بِهِ</b>.'];
L13.Q = [
  C13('mbrole','94:4','وَرَفَعْنَا لَكَ ','ذِكْرَكَ','','mafb','« Et Nous avons élevé pour toi ta renommée. » Élever quoi ? Ta renommée. Le sujet est ـنَا.','مَفْعُولٌ بِهِ مَنْصُوبٌ، وَالْفَاعِلُ «نَا».'),
  C13('mbrole','107:2','فَذَٰلِكَ الَّذِي يَدُعُّ ','الْيَتِيمَ','','mafb','« C’est celui qui repousse l’orphelin. » Le sujet est caché, l’orphelin subit l’action.','مَفْعُولٌ بِهِ، وَالْفَاعِلُ مُسْتَتِرٌ.'),
  C13('mbrole','27:16','وَوَرِثَ ','سُلَيْمَانُ',' دَاوُودَ','fail','« Et Salomon hérita de David. » Salomon hérite : il est sujet, au رَفْعٌ.','فَاعِلٌ مَرْفُوعٌ.'),
  C13('mbrole','105:3','وَأَرْسَلَ عَلَيْهِمْ ','طَيْرًا',' أَبَابِيلَ','mafb','« Et Il envoya sur eux des oiseaux par volées. » Envoyer quoi ? Des oiseaux. عَلَيْهِمْ s’est glissé avant.','مَفْعُولٌ بِهِ مَنْصُوبٌ.'),
  C13('mbrole','4:28','وَخُلِقَ ','الْإِنْسَانُ',' ضَعِيفًا','naib','Piège ! L’homme reçoit bien l’action, mais le verbe est passif et le nom est au رَفْعٌ.','الْفِعْلُ مَبْنِيٌّ لِلْمَجْهُولِ.'),
  C13('mbrole','12:16','وَجَاءُوا أَبَاهُمْ ','عِشَاءً',' يَبْكُونَ','reste','« … le soir… » : il répond à « quand ? ». Le complément est أَبَاهُمْ.','ظَرْفُ زَمَانٍ، وَالْمَفْعُولُ بِهِ «أَبَاهُمْ».'),
  C13('mbrole','99:2','وَأَخْرَجَتِ ','الْأَرْضُ',' أَثْقَالَهَا','fail','C’est la terre qui fait sortir ses fardeaux : sa ḍamma le montre.','فَاعِلٌ مَرْفُوعٌ.'),
  C13('mbrole','4:96','وَكَانَ اللَّهُ ','غَفُورًا',' رَحِيمًا','reste','Au نَصْبٌ, mais aucune action ne tombe sur lui : c’est le خَبَرٌ de كَانَ.','خَبَرُ «كَانَ» مَنْصُوبٌ.'),
  C13('mbrole','39:66','بَلِ ','اللَّهَ',' فَاعْبُدْ','mafb','Adorer qui ? Allah. Son nom est placé devant pour insister : Lui seul. Par respect, on dit مَنْصُوبٌ عَلَى التَّعْظِيمِ.','مَفْعُولٌ بِهِ مُقَدَّمٌ، مَنْصُوبٌ عَلَى التَّعْظِيمِ.'),
  C13('mbrole','17:81','وَقُلْ جَاءَ ','الْحَقُّ',' وَزَهَقَ الْبَاطِلُ','fail','« La vérité est venue. » Elle fait l’action de venir ; ce verbe n’a pas de complément ici.','فَاعِلٌ مَرْفُوعٌ.'),
  C13('mplace','29:44','خَلَقَ اللَّهُ ','السَّمَاوَاتِ',' وَالْأَرْضَ بِالْحَقِّ','pl1','Verbe, sujet, complément : l’ordre habituel.','عَلَى الْأَصْلِ.'),
  C13('mplace','54:41','وَلَقَدْ جَاءَ ','آلَ',' فِرْعَوْنَ النُّذُرُ','pl2','Le sujet, النُّذُرُ, arrive à la fin.','«النُّذُرُ» فَاعِلٌ مُؤَخَّرٌ.'),
  C13('mplace','93:9','فَأَمَّا ','الْيَتِيمَ',' فَلَا تَقْهَرْ','pl3','« L’orphelin, donc, ne l’opprime pas. » Le verbe est تَقْهَرْ, à la fin.','مُقَدَّمٌ عَلَى الْفِعْلِ «تَقْهَرْ».'),
  C13('mplace','35:28','إِنَّمَا يَخْشَى ','اللَّهَ',' مِنْ عِبَادِهِ الْعُلَمَاءُ','pl2','Ce sont les savants qui craignent : الْعُلَمَاءُ, au رَفْعٌ, vient en dernier.','«الْعُلَمَاءُ» فَاعِلٌ مُؤَخَّرٌ.'),
  C13('mplace','2:87','فَفَرِيقًا كَذَّبْتُمْ وَ','فَرِيقًا',' تَقْتُلُونَ','pl3','« … et vous en tuez d’autres. » Le complément est passé devant تَقْتُلُونَ.','مُقَدَّمٌ عَلَى الْفِعْلِ «تَقْتُلُونَ».'),
  C13('msign','3:134','وَاللَّهُ يُحِبُّ ','الْمُحْسِنِينَ','','sgy','Pluriel masculin régulier. La fatḥa du ن n’est pas un signe : elle ne change jamais.','لِأَنَّهُ جَمْعُ مُذَكَّرٍ سَالِمٌ.'),
  C13('msign','11:114','إِنَّ الْحَسَنَاتِ يُذْهِبْنَ ','السَّيِّئَاتِ','','sgk','Pluriel féminin régulier : au نَصْبٌ, il prend une kasra.','لِأَنَّهُ جَمْعُ مُؤَنَّثٍ سَالِمٌ.'),
  C13('msign','12:69','آوَىٰ إِلَيْهِ ','أَخَاهُ','','sga','« Il prit son frère auprès de lui. » « Frère » est l’un des cinq noms.','لِأَنَّهُ مِنَ الْأَسْمَاءِ الْخَمْسَةِ.'),
  C13('msign','55:19','مَرَجَ ','الْبَحْرَيْنِ',' يَلْتَقِيَانِ','sgy','« Les deux mers » : un duel, avec un ي au نَصْبٌ.','لِأَنَّهُ مُثَنًّى.'),
  C13('msign','76:8','وَيُطْعِمُونَ ','الطَّعَامَ',' عَلَىٰ حُبِّهِ','sgf','Un singulier ordinaire : la fatḥa, signe normal.','وَهِيَ الْعَلَامَةُ الْأَصْلِيَّةُ.'),
  C13('msign','59:21','لَوْ أَنْزَلْنَا ','هَٰذَا',' الْقُرْآنَ عَلَىٰ جَبَلٍ','sgm','Un démonstratif singulier est figé : on parle de sa place, pas de sa fin.','مَبْنِيٌّ عَلَى السُّكُونِ.'),
  C13('msign','1:5','','إِيَّاكَ',' نَعْبُدُ','sgm','Un pronom est toujours figé. Sa fatḥa finale n’est pas un signe de نَصْبٌ.','ضَمِيرٌ مُنْفَصِلٌ مَبْنِيٌّ.'),
  T13('2:124',['وَإِذِ','ابْتَلَىٰ','إِبْرَاهِيمَ','رَبُّهُ','بِكَلِمَاتٍ'],2,...TAPM,'« Et quand son Seigneur éprouva Abraham par des paroles. » Abraham est éprouvé ; رَبُّ, au رَفْعٌ, est le sujet.','«إِبْرَاهِيمَ» مَفْعُولٌ بِهِ مُقَدَّمٌ عَلَى الْفَاعِلِ.'),
  T13('74:5',['وَالرُّجْزَ','فَاهْجُرْ'],0,...TAPM,'« Et la souillure, écarte-t’en. » Fuir quoi ? La souillure. Il est placé avant le verbe.','«الرُّجْزَ» مَفْعُولٌ بِهِ مُقَدَّمٌ.'),
  T13('106:3',['فَلْيَعْبُدُوا','رَبَّ','هَٰذَا','الْبَيْتِ'],1,...TAPM,'« Qu’ils adorent donc le Seigneur de cette Maison. » هَٰذَا complète رَبَّ, il n’est pas le complément du verbe.','«رَبَّ» مَفْعُولٌ بِهِ، وَ«هَٰذَا» مُضَافٌ إِلَيْهِ.'),
  T13('74:31',['وَمَا','يَعْلَمُ','جُنُودَ','رَبِّكَ','إِلَّا','هُوَ'],2,...TAPM,'« Et nul ne connaît les armées de ton Seigneur, à part Lui. » Connaître quoi ? Les armées. Le sujet est هُوَ, à la fin.','«جُنُودَ» مَفْعُولٌ بِهِ، وَ«هُوَ» فَاعِلٌ.'),
  T13('12:17',['فَأَكَلَهُ','الذِّئْبُ'],0,'Touche le mot où se cache le <b>مَفْعُولٌ بِهِ</b>.','الْمِسِ الْكَلِمَةَ الَّتِي فِيهَا <b>الْمَفْعُولُ بِهِ</b>.','C’est le pronom ـهُ, collé au verbe. Le loup, au رَفْعٌ, est celui qui mange.','الْهَاءُ مَفْعُولٌ بِهِ، وَ«الذِّئْبُ» فَاعِلٌ.'),
  T13('17:26',['وَآتِ','ذَا','الْقُرْبَىٰ','حَقَّهُ'],1,'Ce verbe a deux compléments. Touche le <b>premier</b> : celui à qui l’on donne.','لِلْفِعْلِ مَفْعُولَانِ. الْمِسِ <b>الْأَوَّلَ</b>.','« Et donne au proche parent son droit. » ذَا est l’un des cinq noms, son alif est le signe du نَصْبٌ. حَقَّ est le second complément.','«ذَا» مَفْعُولٌ بِهِ أَوَّلُ، وَعَلَامَةُ نَصْبِهِ الْأَلِفُ.'),
  S13('96:2',`Dans ${w13('خَلَقَ الْإِنْسَانَ')}, quelle question fait trouver le ${w13('مَفْعُولٌ بِهِ')} ?`,'أَيُّ سُؤَالٍ يَدُلُّ عَلَى الْمَفْعُولِ بِهِ فِي «خَلَقَ الْإِنْسَانَ»؟',
    [['عَلَى مَنْ وَقَعَ الْفِعْلُ؟','sur qui l’action est-elle tombée ?',''],['مَنْ فَعَلَ الْفِعْلَ؟','qui a fait l’action ?',''],['مَتَى وَقَعَ الْفِعْلُ؟','quand l’action a-t-elle eu lieu ?','']],'« Qui a fait l’action ? » mène au sujet, « quand ? » au مَفْعُولٌ فِيهِ de la leçon 14.','«مَنْ فَعَلَ؟» لِلْفَاعِلِ، وَ«مَتَى؟» لِلْمَفْعُولِ فِيهِ.'),
  S13('26:45',`Quelle est la formule de ${w13('عَصَا')} dans ${w13('فَأَلْقَىٰ مُوسَىٰ عَصَاهُ')} ?`,'مَا إِعْرَابُ «عَصَا» فِي «فَأَلْقَىٰ مُوسَىٰ عَصَاهُ»؟',
    [[phrase(MU('fathaq')),'',''],[phrase(MU('alif')),'',''],[phrase(FU('dammaq')),'','']],'Moïse jette, le bâton est jeté. Cet alif appartient au mot, ce n’est pas le signe des cinq noms : la fatḥa est supposée.','الْأَلِفُ مِنْ أَصْلِ الْكَلِمَةِ، وَالْفَتْحَةُ مُقَدَّرَةٌ عَلَيْهَا.'),
  S13('36:52',`Quelle est la formule de ${w13('ـنَا')} dans ${w13('مَنْ بَعَثَنَا')} ?`,'مَا إِعْرَابُ «نَا» فِي «مَنْ بَعَثَنَا»؟',
    [[phrase(MX('suk')),'',''],[phrase(FX('suk')),'',''],[phrase(X('mdf','jarr','suk')),'','']],'« Qui nous a réveillés ? » Une fatḥa avant ـنَا : « nous » reçoit l’action. Compare avec بَعَثْنَا (16:36), « Nous avons envoyé ».','قَبْلَهَا فَتْحَةٌ، بِخِلَافِ «بَعَثْنَا».'),
  S13('16:36',`Quel est le ${w13('مَفْعُولٌ بِهِ')} dans ${w13('وَلَقَدْ بَعَثْنَا فِي كُلِّ أُمَّةٍ رَسُولًا')} ?`,'أَيْنَ الْمَفْعُولُ بِهِ فِي «وَلَقَدْ بَعَثْنَا فِي كُلِّ أُمَّةٍ رَسُولًا»؟',
    [['رَسُولًا','le dernier mot',''],['ـنَا','le pronom collé au verbe',''],['أُمَّةٍ','le mot avant le dernier','']],'« Nous avons envoyé dans chaque communauté un messager. » Envoyer qui ? Un messager. ـنَا, après un sukûn, est le sujet.','«نَا» فَاعِلٌ، وَ«أُمَّةٍ» مُضَافٌ إِلَيْهِ.'),
  S13('26:78',`Dans ${w13('الَّذِي خَلَقَنِي')}, quel est exactement le ${w13('مَفْعُولٌ بِهِ')} ?`,'أَيْنَ الْمَفْعُولُ بِهِ فِي «الَّذِي خَلَقَنِي»؟',
    [['الْيَاءُ وَحْدَهَا','le ي, « moi »',''],['النُّونُ وَالْيَاءُ','les deux lettres نِي',''],['ضَمِيرٌ مُسْتَتِرٌ','un pronom caché','']],'Le ن ne fait que protéger la fatḥa du verbe devant le ي. Le pronom caché, هُوَ, est le sujet.','النُّونُ لِلْوِقَايَةِ، وَالْفَاعِلُ مُسْتَتِرٌ.')
];
L13.ui.quiz = newQuiz(L13.Q.length);

/* ---------- 6. Fiche ---------- */
L13.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="card"><p style="margin:0">${T(`<b>${ar('الْمَفْعُولُ بِهِ')}</b> : le nom qui montre sur qui, ou sur quoi, l’action est tombée. Il est toujours au ${ar('نَصْبٌ')} ; s’il est figé, on dit ${ar('فِي مَحَلِّ نَصْبٍ')}.`,'<b>الْمَفْعُولُ بِهِ</b>: اسْمٌ يَدُلُّ عَلَى مَنْ وَقَعَ عَلَيْهِ الْفِعْلُ أَوْ مَا وَقَعَ عَلَيْهِ. وَحُكْمُهُ النَّصْبُ، فَإِنْ كَانَ مَبْنِيًّا فَهُوَ فِي مَحَلِّ نَصْبٍ.')}</p></div>
  <div class="tbl-wrap" style="margin-top:12px"><table>
    <thead><tr><th>${T('Son signe','الْعَلَامَةُ')}</th><th>${T('Pour quel mot','نَوْعُ الِاسْمِ')}</th><th>${T('Exemple','الْمِثَالُ')}</th></tr></thead>
    <tbody>
      ${[['الْفَتْحَةُ','le cas normal','الْأَصْلُ',['خَلَقْنَا الْإِنْسَانَ','90:4']],['الْيَاءُ','duel et pluriel masculin régulier','الْمُثَنَّى وَجَمْعُ الْمُذَكَّرِ السَّالِمُ',['يُحِبُّ الْمُحْسِنِينَ','3:134']],['الْكَسْرَةُ','pluriel féminin régulier','جَمْعُ الْمُؤَنَّثِ السَّالِمُ',['يُذْهِبْنَ السَّيِّئَاتِ','11:114']],['الْأَلِفُ','les cinq noms','الْأَسْمَاءُ الْخَمْسَةُ',['وَجَاءُوا أَبَاهُمْ','12:16']],['فِي مَحَلِّ نَصْبٍ','mots figés : pronoms, هَٰذَا, مَا','الْمَبْنِيَّاتُ',['إِيَّاكَ نَعْبُدُ','1:5']]]
        .map(r=>`<tr class="nasb"><td class="fam">${ar(r[0])}</td><td>${T(arWrap(r[1]),r[2])}</td><td>${ar(r[3][0])} <small>${AN(r[3][1])}</small></td></tr>`).join('')}
    </tbody>
  </table></div>
  <p class="step-label">${T('Ses trois places','مَكَانُهُ')}</p>
  ${ROWS([['raf',['وَوَرِثَ سُلَيْمَانُ دَاوُودَ','27:16'],'بَعْدَ الْفَاعِلِ',{fr:'L’ordre habituel.',ar:'وَهُوَ الْأَصْلُ.'}],
          ['nak',['ابْتَلَىٰ إِبْرَاهِيمَ رَبُّهُ','2:124'],'قَبْلَ الْفَاعِلِ',{fr:'Le sujet vient en dernier.',ar:'تَأَخَّرَ الْفَاعِلُ.'}],
          ['mar',['وَثِيَابَكَ فَطَهِّرْ','74:4'],'قَبْلَ الْفِعْلِ',{fr:'Le complément ouvre la phrase.',ar:'تَقَدَّمَ الْمَفْعُولُ بِهِ.'}]])}
  <div class="note">${T(`Trois pièges. <b>1.</b> Le nom juste après le verbe n’est pas toujours le sujet : regarde sa fin. <b>2.</b> ${ar('ـنَا')} est sujet dans ${ar('بَعَثْنَا')}, complément dans ${ar('بَعَثَنَا')}. <b>3.</b> Avec un verbe passif, celui qui reçoit l’action est au ${ar('رَفْعٌ')} : c’est le ${ar('نَائِبُ الْفَاعِلِ')}.`,
                         'اِنْتَبِهْ: <b>١.</b> لَيْسَ كُلُّ اسْمٍ بَعْدَ الْفِعْلِ فَاعِلًا، فَانْظُرْ إِلَى آخِرِهِ. <b>٢.</b> «نَا» فَاعِلٌ فِي «بَعَثْنَا»، وَمَفْعُولٌ بِهِ فِي «بَعَثَنَا». <b>٣.</b> إِذَا بُنِيَ الْفِعْلُ لِلْمَجْهُولِ فَالِاسْمُ نَائِبُ فَاعِلٍ مَرْفُوعٌ.')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Trouve le verbe, puis celui qui agit, puis demande : sur qui, ou sur quoi, tombe l’action ? La réponse est au نَصْبٌ.',
        'اِبْحَثْ عَنِ الْفِعْلِ، ثُمَّ عَنِ الْفَاعِلِ، ثُمَّ اسْأَلْ: عَلَى مَنْ وَقَعَ الْفِعْلُ أَوْ عَلَى مَاذَا؟ فَالْجَوَابُ مَفْعُولٌ بِهِ مَنْصُوبٌ.')}
  </div>
  ${finishBlock(L13)}
  ${nextBlock(13)}`;

registerLesson(L13);
})();
