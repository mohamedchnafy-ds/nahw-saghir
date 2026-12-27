/* lessons/22-al-majrur-bi-harf.js
   Leçon 22 — الْمَجْرُورُ بِحَرْفِ الْجَرِّ (livre p. 29 · PDF p. 51, moitié basse)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre donne : les deux sortes de noms au جَرٌّ, la définition, la liste des particules (dont celles du serment
   et de l'exception), et des exemples. Le sens des particules, les signes du جَرٌّ, les mots figés, les sosies,
   la particule « en plus » et les mots qui suivent le مَجْرُورٌ sont des ajouts, signalés à l'élève. */
(function(){
const L22 = { id:'l22', idx:21, title:{fr:'Dans, vers, par…', ar:'الْمَجْرُورُ بِالْحَرْفِ'}, titleAr:'الْمَجْرُورُ بِحَرْفِ الْجَرِّ',
  labName:{fr:'Relier', ar:'الْمُخْتَبَرُ'},
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{m:0, k:0, w:0, x:0, n:0, bad:null, sk:{}, st:{}, la:{}} } };
const {Q, U, X, phrase, line, CARDS} = IRAB;

/* Raccourcis. V verbe ; FX, FU son sujet (pronom, nom) ; MX, MU son complément ;
   MJ le nom au جَرٌّ après une particule, PR et MF le pronom et le mot figé à cette place ;
   J : particule du جَرٌّ ; S : particule de serment ; H : autre particule ; O : tout autre mot. */
const as = (c, o) => Object.assign({}, o, {c});
const V = o => as('fiil', o);
const FX = b => as('fail', X('fail','raf',b)), FU = g => as('fail', U('fail','raf',g));
const MU = g => as('mafb', U('maf','nasb',g)), MX = b => as('mafb', X('maf','nasb',b));
const MJ = g => as('zmaj', U('majr','jarr',g)), PR = b => as('jpr', X('pron','jarr',b)), MF = b => as('jpr', X('majr','jarr',b));
const J = b => as('hj', Q('harf', b)), S = as('hjq', Q('harf','fat'));
const O = o => as('reste', o), H = b => O(Q('harf', b));
const MDF = g => as('mdfi', U('mdf','jarr',g)), MDX = b => as('mdfi', X('mdf','jarr',b));
const NT = g => as('nat', U('nat','jarr',g)), AT = g => as('matf', U('atf','jarr',g));

/* ---------- 1. Carte ---------- */
L22.schema = {
  h1:{fr:'La carte : après une préposition', ar:'الْخَرِيطَةُ: الْمَجْرُورُ بِحَرْفِ الْجَرِّ'},
  prof:{fr:'Nouvelle famille : les noms au جَرٌّ. Ils n’ont que deux raisons d’y être : une <b>particule</b> juste avant eux (cette leçon), ou une <b>annexion</b> (la suivante).',
        ar:'نَبْدَأُ بَابَ الْمَجْرُورَاتِ، وَهِيَ نَوْعَانِ: مَجْرُورٌ <b>بِحَرْفِ جَرٍّ</b>، وَمَجْرُورٌ <b>بِالْإِضَافَةِ</b>.'}
};
L22.tree = N('الْمَجْرُورُ بِحَرْفِ الْجَرِّ','le nom après une préposition','jarr',I('Le nom placé juste après une particule du جَرٌّ : « dans… », « vers… », « par… ».','اسْمٌ يَقَعُ بَعْدَ حَرْفِ جَرٍّ.'),null,[
  N('حُرُوفُ الْجَرِّ','les particules','harf',I('Peu nombreuses, mais partout. Certaines sont des mots séparés, d’autres une seule lettre collée au nom.','حُرُوفٌ قَلِيلَةٌ كَثِيرَةُ الِاسْتِعْمَالِ، بَعْضُهَا مُتَّصِلٌ وَبَعْضُهَا مُنْفَصِلٌ.'),null,[
    N('مُنْفَصِلَةٌ','mots séparés',null,I('مِنْ, إِلَى, عَنْ, عَلَى, فِي et حَتَّى.','«مِنْ» وَ«إِلَى» وَ«عَنْ» وَ«عَلَى» وَ«فِي» وَ«حَتَّى».'),[['فِي جَنَّةٍ','88:10']]),
    N('مُتَّصِلَةٌ','une lettre collée',null,I('لِـ (pour, à), بِـ (par, avec), كَـ (comme).','اللَّامُ وَالْبَاءُ وَالْكَافُ.'),[['بِرَبِّ النَّاسِ','114:1']]),
    N('نَادِرَةٌ','plus rares',null,I('رُبَّ (« plus d’un »), مُذْ et مُنْذُ (« depuis »).','«رُبَّ» وَ«مُذْ» وَ«مُنْذُ».'))
  ]),
  N('حُرُوفُ الْقَسَمِ','le serment','zah',I('Jurer par quelqu’un ou par quelque chose : trois lettres collées au nom, qui est au جَرٌّ.','ثَلَاثَةٌ: الْبَاءُ وَالْوَاوُ وَالتَّاءُ، وَالِاسْمُ بَعْدَهَا مَجْرُورٌ.'),null,[
    N('الْوَاوُ','la plus fréquente',null,I('Elle ouvre beaucoup de sourates.','وَهِيَ كَثِيرَةٌ فِي أَوَائِلِ السُّوَرِ.'),[['وَالتِّينِ','95:1']]),
    N('التَّاءُ','avec le nom d’Allah',null,I('On ne la trouve guère qu’avec le nom d’Allah.','تَدْخُلُ عَلَى لَفْظِ الْجَلَالَةِ.'),[['تَاللَّهِ','12:91']]),
    N('الْبَاءُ','par…',null,I('C’est le بِـ que tu connais, employé pour jurer.','هِيَ بَاءُ الْجَرِّ مُسْتَعْمَلَةً فِي الْقَسَمِ.'),[['فَبِعِزَّتِكَ','38:82']])
  ]),
  N('حُرُوفُ الِاسْتِثْنَاءِ','sauf…','nak',I('عَدَا, خَلَا et حَاشَا. Tu les as vues à la leçon 20 : prises comme particules, elles mettent le nom au جَرٌّ.','«عَدَا» وَ«خَلَا» وَ«حَاشَا» إِذَا كَانَتْ حُرُوفًا، وَقَدْ سَبَقَتْ فِي الدَّرْسِ الْعِشْرِينَ.')),
  N('بِمَ يُجَرُّ؟','à quoi le voit-on ?','jarr',I('Une kasra le plus souvent. Sinon : un ي, une fatḥa, ou rien du tout si le mot est figé.','بِالْكَسْرَةِ غَالِبًا، أَوْ بِالْيَاءِ، أَوْ بِالْفَتْحَةِ، وَالْمَبْنِيُّ فِي مَحَلِّ جَرٍّ.'),null,[
    N('الْكَسْرَةُ','la kasra','zah',I('Elle s’entend, ou elle est supposée sur un alif final : هُدًى.','ظَاهِرَةٌ أَوْ مُقَدَّرَةٌ.'),[['مِنْ جُوعٍ','106:4']]),
    N('الْيَاءُ','le ي','far',I('Duel, pluriel en ـُونَ, et les cinq noms (père, frère…).','فِي الْمُثَنَّى، وَجَمْعِ الْمُذَكَّرِ السَّالِمِ، وَالْأَسْمَاءِ الْخَمْسَةِ.'),[['إِلَىٰ أَبِيهِمْ','12:63']]),
    N('الْفَتْحَةُ','la fatḥa','far',I('Pour les noms sans tanwîn, comme beaucoup de noms propres.','فِي الْمَمْنُوعِ مِنَ الصَّرْفِ.'),[['عَلَىٰ إِبْرَاهِيمَ','37:109']]),
    N('فِي مَحَلِّ جَرٍّ','mot figé','mab',I('Un pronom, هَٰذَا, الَّذِي… : la fin ne bouge pas, mais la place est celle d’un جَرٌّ.','الضَّمِيرُ وَاسْمُ الْإِشَارَةِ وَالِاسْمُ الْمَوْصُولُ.'),[['وَعَلَيْهَا','23:22']])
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
const HJ = 'حَرْفُ جَرٍّ', MJR = 'مَجْرُورٌ';
L22.prof = [
  () => `${K2()}
    <h1>${T('Un petit mot qui commande','حَرْفٌ صَغِيرٌ يَجُرُّ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('« Dans », « vers », « par » : en français, ces petits mots ne changent rien au nom. En arabe, si ! Le nom qui les suit passe au جَرٌّ.','«فِي» وَ«إِلَى» وَ«بِـ» حُرُوفٌ صَغِيرَةٌ، لَكِنَّهَا تَعْمَلُ: الِاسْمُ بَعْدَهَا <b>مَجْرُورٌ</b>.')}</p>
    </div>
    ${SENT([['فَاسْعَوْا','62:9','fiil','فِعْلٌ'],['إِلَىٰ','62:9','harf',HJ],['ذِكْرِ اللَّهِ','62:9','jarr',MJR]],'Accourez au rappel d’Allah…')}
    <p class="step-label">${T('Le même mot, trois états','كَلِمَةٌ وَاحِدَةٌ، ثَلَاثَةُ أَحْكَامٍ')}</p>
    ${ROWS([['raf',['إِذَا زُلْزِلَتِ الْأَرْضُ','99:1'],'مَرْفُوعٌ',{fr:'« Quand la terre sera secouée. » Remplaçant du sujet : ḍamma.',ar:'نَائِبُ فَاعِلٍ.'}],
            ['nasb',['جَعَلَ لَكُمُ الْأَرْضَ فِرَاشًا','2:22'],'مَنْصُوبٌ',{fr:'« Il a fait pour vous de la terre une couche. » Complément du verbe : fatḥa.',ar:'مَفْعُولٌ بِهِ.'}],
            ['jarr',['إِنِّي جَاعِلٌ فِي الْأَرْضِ خَلِيفَةً','2:30'],'مَجْرُورٌ',{fr:'« Je vais établir sur la terre un calife. » Après فِي : kasra.',ar:'مَجْرُورٌ بِـ«فِي».'}]])}
    <div class="note">${T('La particule, elle, ne reçoit aucun état : elle est avant la ligne (leçon 6).','وَالْحَرْفُ نَفْسُهُ مَبْنِيٌّ لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Qui sont ces particules ?','مَا حُرُوفُ الْجَرِّ؟')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Regarde d’abord comment elles s’écrivent. Les unes sont des mots à part. Les autres sont une seule lettre, <b>collée</b> au nom : ce sont elles qu’on oublie !','بَعْضُهَا كَلِمَةٌ مُنْفَصِلَةٌ، وَبَعْضُهَا حَرْفٌ وَاحِدٌ <b>مُتَّصِلٌ</b> بِالِاسْمِ، فَانْتَبِهْ لَهُ.')}</p>
    </div>
    <div class="card harf"><p style="margin:0 0 8px">${T('<b>Séparées :</b> مِنْ (de), إِلَى (vers), عَنْ (au sujet de), عَلَى (sur), فِي (dans), حَتَّى (jusqu’à).','<b>مُنْفَصِلَةٌ:</b> مِنْ، إِلَى، عَنْ، عَلَى، فِي، حَتَّى.')}</p>
      <p style="margin:0 0 8px">${T('<b>Collées :</b> لِـ (pour, à), بِـ (par, avec), كَـ (comme).','<b>مُتَّصِلَةٌ:</b> اللَّامُ، وَالْبَاءُ، وَالْكَافُ.')}</p>
      <p style="margin:0">${T('<b>Plus rares :</b> رُبَّ (plus d’un), مُذْ et مُنْذُ (depuis).','<b>أَقَلُّ اسْتِعْمَالًا:</b> رُبَّ، مُذْ، مُنْذُ.')}</p></div>
    <p class="step-label">${T('Décolle la lettre','اِفْصِلِ الْحَرْفَ')}</p>
    ${ROWS([['harf',['بِاسْمِ رَبِّكَ','96:1'],'بِـ + اسْمِ',{fr:'« Au nom de ton Seigneur. »',ar:'مَجْرُورٌ بِالْبَاءِ.'}],
            ['harf',['لِلرِّجَالِ نَصِيبٌ','4:7'],'لِـ + الرِّجَالِ',{fr:'« Aux hommes, une part. » Avec لِـ, l’alif de أَلْ ne s’écrit plus.',ar:'تُحْذَفُ أَلِفُ «أَلْ» بَعْدَ اللَّامِ.'}],
            ['harf',['كَالْعِهْنِ الْمَنْفُوشِ','101:5'],'كَـ + الْعِهْنِ',{fr:'« Comme de la laine cardée. »',ar:'مَجْرُورٌ بِالْكَافِ.'}]])}
    ${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Chacune a son sens','لِكُلِّ حَرْفٍ مَعْنًى')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Le جَرٌّ est toujours le même. Ce qui change, c’est le sens. Suis le Voyage nocturne : un départ, une arrivée.','الْجَرُّ وَاحِدٌ، وَالْمَعْنَى يَخْتَلِفُ. اُنْظُرْ إِلَى رِحْلَةِ الْإِسْرَاءِ: بِدَايَةٌ وَنِهَايَةٌ.')}</p>
    </div>
    ${SENT([['مِنَ','17:1','harf','الِابْتِدَاءُ'],['الْمَسْجِدِ الْحَرَامِ','17:1','jarr',MJR],['إِلَى','17:1','harf','الِانْتِهَاءُ'],['الْمَسْجِدِ الْأَقْصَى','17:1','jarr',MJR]],'De la Mosquée sacrée à la Mosquée la plus éloignée…')}
    ${ROWS([['harf',['عَنِ النَّبَإِ الْعَظِيمِ','78:2'],'عَنْ',{fr:'« Au sujet de la grande nouvelle. »',ar:'يَتَسَاءَلُونَ عَنْهُ.'}],
            ['harf',['وَعَلَى الْفُلْكِ تُحْمَلُونَ','23:22'],'عَلَى',{fr:'« Et sur les navires vous êtes portés. »',ar:'لِلِاسْتِعْلَاءِ.'}],
            ['harf',['الْحَمْدُ لِلَّهِ','1:2'],'لِـ',{fr:'« La louange est à Allah. »',ar:'لِلِاخْتِصَاصِ وَالِاسْتِحْقَاقِ.'}],
            ['harf',['حَتَّىٰ مَطْلَعِ الْفَجْرِ','97:5'],'حَتَّى',{fr:'« Jusqu’au lever de l’aube. »',ar:'لِانْتِهَاءِ الْغَايَةِ.'}]])}
    <div class="note">${T('Une particule a souvent plusieurs sens, et le contexte décide. Ici, je te donne le plus courant. Cet écran complète le livre.','وَلِلْحَرْفِ الْوَاحِدِ مَعَانٍ كَثِيرَةٌ يُبَيِّنُهَا السِّيَاقُ. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('À quoi le voit-on ?','عَلَامَاتُ الْجَرِّ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('La kasra, presque toujours. Mais tu connais les exceptions depuis la leçon 5 : la particule reste la même, le nom choisit son signe.','الْكَسْرَةُ هِيَ الْأَصْلُ، وَتَنُوبُ عَنْهَا الْيَاءُ أَوِ الْفَتْحَةُ كَمَا عَرَفْتَ فِي الدَّرْسِ الْخَامِسِ.')}</p>
    </div>
    ${ROWS([['zah',['قُلْ أَعُوذُ بِرَبِّ النَّاسِ','114:1'],'الْكَسْرَةُ',{fr:'« Dis : je cherche refuge auprès du Seigneur des gens. »',ar:'كَسْرَةٌ ظَاهِرَةٌ.'}],
            ['muq',['عَلَىٰ هُدًى مِنْ رَبِّهِمْ','2:5'],'الْكَسْرَةُ الْمُقَدَّرَةُ',{fr:'« Sur une guidée de leur Seigneur. » هُدًى finit par un alif : la kasra est supposée.',ar:'«هُدًى» اسْمٌ مَقْصُورٌ.'}],
            ['far',['وَمَوْعِظَةٌ لِلْمُتَّقِينَ','3:138'],'الْيَاءُ',{fr:'« … et une exhortation pour les pieux. » Pluriel en ـُونَ : le و devient ي.',ar:'جَمْعُ مُذَكَّرٍ سَالِمٌ.'}],
            ['far',['رَجَعُوا إِلَىٰ أَبِيهِمْ','12:63'],'الْيَاءُ',{fr:'« Ils revinrent à leur père. » أَبٌ est l’un des cinq noms.',ar:'مِنَ الْأَسْمَاءِ الْخَمْسَةِ.'}],
            ['far',['سَلَامٌ عَلَىٰ إِبْرَاهِيمَ','37:109'],'الْفَتْحَةُ',{fr:'« Paix sur Abraham ! » Un nom sans tanwîn : la fatḥa remplace la kasra.',ar:'مَمْنُوعٌ مِنَ الصَّرْفِ.'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`<b>Attention :</b> avec ${ar('أَلْ')}, ou annexé, le nom sans tanwîn retrouve sa kasra : ${ar('عَاكِفُونَ فِي الْمَسَاجِدِ')} (2:187).`,'<b>اِنْتَبِهْ:</b> إِذَا دَخَلَتْ «أَلْ» عَلَى الْمَمْنُوعِ مِنَ الصَّرْفِ أَوْ أُضِيفَ جُرَّ بِالْكَسْرَةِ: «فِي الْمَسَاجِدِ».')}</p></div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Et si le mot est figé ?','إِذَا كَانَ الِاسْمُ مَبْنِيًّا')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Un pronom, « ce », « celui qui » : ces mots ne changent jamais de fin. On dit alors qu’ils sont <b>en place de جَرٌّ</b>. Le livre cite ce verset : regarde les deux عَلَى.','الضَّمِيرُ وَنَحْوُهُ لَا يَتَغَيَّرُ آخِرُهُ، فَنَقُولُ: <b>فِي مَحَلِّ جَرٍّ</b>. وَفِي الْآيَةِ «عَلَى» مَرَّتَيْنِ.')}</p>
    </div>
    ${SENT([['وَعَلَيْهَا','23:22','mab','فِي مَحَلِّ جَرٍّ'],['وَعَلَى الْفُلْكِ','23:22','jarr',MJR],['تُحْمَلُونَ','23:22','fiil','فِعْلٌ']],'Sur elles et sur les navires, vous êtes portés.')}
    ${CARDS([['ـهَا','23:22',PR('suk')],['الْفُلْكِ','23:22',MJ('kasra')]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`<b>Devant un pronom, la particule s’adapte.</b> ${ar('إِلَى')} et ${ar('عَلَى')} : l’alif devient un ي, ${ar('إِلَيْكَ')}, ${ar('عَلَيْهَا')}. Et ${ar('لِـ')} prend une fatḥa : ${ar('لَكُمْ')}, ${ar('لَهُ')}, sauf dans ${ar('لِي')}.`,'<b>قَبْلَ الضَّمِيرِ</b> تَنْقَلِبُ أَلِفُ «إِلَى» وَ«عَلَى» يَاءً: «إِلَيْكَ»، «عَلَيْهَا»، وَتُفْتَحُ اللَّامُ: «لَكُمْ»، «لَهُ»، إِلَّا فِي «لِي».')}</p></div>
    <div class="note">${T(`Deux mots peuvent se souder : ${ar('عَمَّ')} (78:1), « sur quoi ? », c’est ${ar('عَنْ')} + ${ar('مَا')}. Cet encadré et le précédent complètent le livre.`,'وَقَدْ تُدْغَمُ الْكَلِمَتَانِ: «عَمَّ» (النَّبَأ ١) أَصْلُهَا «عَنْ» + «مَا». وَهَذَا وَمَا قَبْلَهُ زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Trois lettres pour jurer','حُرُوفُ الْقَسَمِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('« Par le figuier et l’olivier ! » Tant de sourates s’ouvrent ainsi. Le premier وَ jure ; le second veut simplement dire « et ».','كَمْ سُورَةٍ تَبْدَأُ بِالْقَسَمِ! الْوَاوُ الْأُولَى لِلْقَسَمِ، وَالثَّانِيَةُ لِلْعَطْفِ.')}</p>
    </div>
    ${SENT([['وَ','95:1','zah','قَسَمٌ'],['التِّينِ','95:1','jarr',MJR],['وَ','95:1','oth','عَطْفٌ'],['الزَّيْتُونِ','95:1','mar','مَعْطُوفٌ']],'Par le figuier et l’olivier !')}
    ${ROWS([['zah',['تَاللَّهِ لَقَدْ آثَرَكَ اللَّهُ عَلَيْنَا','12:91'],'التَّاءُ',{fr:'« Par Allah ! Allah t’a préféré à nous. » Elle va avec le nom d’Allah.',ar:'تَدْخُلُ عَلَى لَفْظِ الْجَلَالَةِ.'}],
            ['zah',['فَبِعِزَّتِكَ','38:82'],'الْبَاءُ',{fr:'« Par Ta puissance ! » C’est le بِـ ordinaire, employé pour jurer.',ar:'بَاءُ الْقَسَمِ.'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`<b>Écoute la fin du mot.</b> ${ar('وَاللَّهِ رَبِّنَا')} (6:23), avec une kasra : « par Allah ! » ${ar('وَاللَّهُ مِنْ وَرَائِهِمْ مُحِيطٌ')} (85:20), avec une ḍamma : « et Allah… ». Une voyelle change tout.`,'<b>اِسْمَعْ آخِرَ الِاسْمِ:</b> «وَاللَّهِ رَبِّنَا» (الْأَنْعَام ٢٣) قَسَمٌ، وَ«وَاللَّهُ مِنْ وَرَائِهِمْ مُحِيطٌ» (الْبُرُوج ٢٠) لَيْسَ قَسَمًا.')}</p></div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Les rares et les sosies','النَّادِرُ وَالشَّبِيهُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Quelques particules ne se rencontrent guère dans le Coran avec un nom au جَرٌّ. Voici des phrases d’école pour les reconnaître ailleurs.','هَذِهِ حُرُوفٌ لَا نُمَثِّلُ لَهَا بِآيَةٍ، فَهَذِهِ جُمَلٌ تَعْلِيمِيَّةٌ.')}</p>
    </div>
    ${ROWS([['harf',['رُبَّ كِتَابٍ غَيَّرَ حَيَاةً',null],'رُبَّ',{fr:'« Plus d’un livre a changé une vie. » Après رُبَّ : un nom indéfini.',ar:'يَأْتِي بَعْدَهَا اسْمٌ نَكِرَةٌ.'}],
            ['harf',['مَا رَأَيْتُهُ مُنْذُ يَوْمِ الْجُمُعَةِ',null],'مُنْذُ',{fr:'« Je ne l’ai pas vu depuis vendredi. » مُنْذُ et مُذْ vont avec le temps.',ar:'«مُنْذُ» وَ«مُذْ» لِلزَّمَانِ.'}],
            ['nak',['وَصَلَ الضُّيُوفُ عَدَا خَالِدٍ',null],'عَدَا',{fr:'« Les invités sont arrivés, sauf Khâlid. » Ou عَدَا خَالِدًا, si on en fait un verbe (leçon 20).',ar:'وَيَجُوزُ «عَدَا خَالِدًا» عَلَى أَنَّهَا فِعْلٌ.'}]])}
    <p class="step-label">${T('Trois sosies','ثَلَاثَةٌ تُشْبِهُ حُرُوفَ الْجَرِّ')}</p>
    ${ROWS([['fiil',['إِنَّ فِرْعَوْنَ عَلَا فِي الْأَرْضِ','28:4'],'فِعْلٌ',{fr:'« Pharaon se montra hautain sur la terre. » عَلَا est un verbe ; la particule s’écrit عَلَى.',ar:'«عَلَا» فِعْلٌ مَاضٍ.'}],
            ['ism',['قَدْ أَفْلَحَ مَنْ زَكَّاهَا','91:9'],'اسْمٌ',{fr:'« A réussi celui qui la purifie. » مَنْ, avec une fatḥa : « celui qui ». C’est un nom.',ar:'«مَنْ» اسْمٌ مَوْصُولٌ.'}],
            ['oth',['وَلَلْآخِرَةُ خَيْرٌ لَكَ','93:4'],'لِلتَّوْكِيدِ',{fr:'« L’au-delà est vraiment meilleur pour toi. » لَـ renforce la phrase ; le nom garde sa ḍamma.',ar:'اللَّامُ لِلتَّوْكِيدِ، فَبَقِيَ الِاسْمُ مَرْفُوعًا.'}]])}
    <div class="note">${T('Les sosies complètent le livre.','وَالْكَلَامُ عَلَى الشَّبِيهِ زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Un seul mot, puis la méthode','كَلِمَةٌ وَاحِدَةٌ، ثُمَّ الطَّرِيقَةُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Dans un groupe, plusieurs mots portent une kasra. Mais la particule n’en commande qu’<b>un</b> : celui qui la suit. Les autres ont leur propre raison.','قَدْ تَتَوَالَى الْكَسَرَاتُ، لَكِنَّ حَرْفَ الْجَرِّ يَجُرُّ اسْمًا <b>وَاحِدًا</b>، وَلِمَا بَعْدَهُ سَبَبٌ آخَرُ.')}</p>
    </div>
    ${SENT([['بِسْمِ','1:1','jarr','حَرْفٌ + مَجْرُورٌ'],['اللَّهِ','1:1','mar','مُضَافٌ إِلَيْهِ'],['الرَّحْمَٰنِ','1:1','nak','نَعْتٌ'],['الرَّحِيمِ','1:1','nak','نَعْتٌ']],'Au nom d’Allah, le Tout Miséricordieux, le Très Miséricordieux.')}
    <div class="card" style="margin-top:12px">
      <p style="margin:0 0 8px">${T('<b>1. Trouve la particule.</b> Pense aux lettres collées : بِـ, لِـ, كَـ, et وَ ou تَ du serment.','<b>١. عَيِّنْ حَرْفَ الْجَرِّ</b>، وَلَا تَنْسَ الْحُرُوفَ الْمُتَّصِلَةَ.')}</p>
      <p style="margin:0 0 8px">${T('<b>2. Prends le nom juste après.</b> C’est lui, le مَجْرُورٌ.','<b>٢. خُذِ الِاسْمَ الَّذِي بَعْدَهُ</b>، فَهُوَ الْمَجْرُورُ.')}</p>
      <p style="margin:0">${T('<b>3. Cherche son signe.</b> Kasra, ي ou fatḥa. S’il est figé : « en place de جَرٌّ ».','<b>٣. بَيِّنْ عَلَامَتَهُ</b>: الْكَسْرَةُ أَوِ الْيَاءُ أَوِ الْفَتْحَةُ، وَالْمَبْنِيُّ فِي مَحَلِّ جَرٍّ.')}</p>
    </div>
    <div class="note">${T(`<b>Pour aller plus loin.</b> Parfois la particule est « en plus » : ${ar('زَائِدٌ')}. Elle renforce la phrase, et le nom garde son vrai rôle. Dans ${ar('مَا جَاءَنَا مِنْ بَشِيرٍ')} (5:19), « aucun annonciateur ne nous est venu », ${ar('بَشِيرٍ')} porte une kasra, mais il reste le sujet du verbe. Ajout au livre.`,'<b>لِلِاسْتِزَادَةِ:</b> قَدْ يَكُونُ حَرْفُ الْجَرِّ زَائِدًا لِلتَّوْكِيدِ، فَفِي «مَا جَاءَنَا مِنْ بَشِيرٍ» (الْمَائِدَة ١٩): «بَشِيرٍ» مَجْرُورٌ لَفْظًا، مَرْفُوعٌ مَحَلًّا، فَاعِلٌ. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`
];

/* ---------- 3. Laboratoire ----------
   Atelier 1 (phrases d'école) : pre = début ; b = le nom au رَفْعٌ ; p = la bonne particule ; o4 = particules proposées ;
     o = [groupe juste, deux erreurs] ; s = signe du جَرٌّ.
   Atelier 2 : h = place du nom au جَرٌّ ; s = son signe.
   Atelier 3 : h = place du mot étudié ; q = la lettre ou le mot visé ; s = sa vraie nature. */
const PART = {min:['مِنْ','de, depuis'], ila:['إِلَى','vers'], an:['عَنْ','au sujet de'], ala:['عَلَى','sur'], fi:['فِي','dans'], li:['لِـ','pour, à'], bi:['بِـ','avec, par'], ka:['كَـ','comme'], hat:['حَتَّى','jusqu’à']};
const BUILD = [
  {go:['Le livre est dans le sac.','الْكِتَابُ دَاخِلَ الْحَقِيبَةِ'], pre:'الْكِتَابُ', b:'الْحَقِيبَةُ', p:'fi', o4:['fi','an','ka','hat'], o:['فِي الْحَقِيبَةِ','فِي الْحَقِيبَةُ','فِي الْحَقِيبَةَ'], s:'jkas', fr:'فِي, « dans », puis une kasra : le cas le plus simple.', arr:'مَجْرُورٌ بِـ«فِي»، وَعَلَامَةُ جَرِّهِ الْكَسْرَةُ.'},
  {go:['J’ai écrit avec le stylo.','الْقَلَمُ أَدَاةُ الْكِتَابَةِ'], pre:'كَتَبْتُ', b:'الْقَلَمُ', p:'bi', o4:['ka','ila','bi','hat'], o:['بِالْقَلَمِ','بِالْقَلَمُ','بِالْقَلَمَ'], s:'jkas', fr:'بِـ se colle au nom : c’est l’outil.', arr:'الْبَاءُ لِلِاسْتِعَانَةِ، وَهِيَ مُتَّصِلَةٌ بِالِاسْمِ.'},
  {go:['J’ai voyagé jusqu’à La Mecque : c’était ma destination.','مَكَّةُ نِهَايَةُ السَّفَرِ'], pre:'سَافَرْتُ', b:'مَكَّةُ', p:'ila', o4:['min','ila','ka','an'], o:['إِلَى مَكَّةَ','إِلَى مَكَّةِ','إِلَى مَكَّةُ'], s:'jfat', fr:'مَكَّةُ n’a jamais de tanwîn : la fatḥa remplace la kasra.', arr:'مَمْنُوعٌ مِنَ الصَّرْفِ، يُجَرُّ بِالْفَتْحَةِ.'},
  {go:['J’ai demandé des nouvelles des voyageurs.','الْمُسَافِرُونَ مَوْضُوعُ السُّؤَالِ'], pre:'سَأَلْتُ', b:'الْمُسَافِرُونَ', p:'an', o4:['fi','hat','ka','an'], o:['عَنِ الْمُسَافِرِينَ','عَنِ الْمُسَافِرُونَ','عَنِ الْمُسَافِرُونِ'], s:'jya', fr:'Pluriel en ـُونَ : le و devient ي. Et عَنْ prend une kasra de liaison.', arr:'جَمْعُ مُذَكَّرٍ سَالِمٌ يُجَرُّ بِالْيَاءِ.'},
  {go:['Zayd est comme un lion.','زَيْدٌ يُشْبِهُ الْأَسَدَ'], pre:'زَيْدٌ', b:'الْأَسَدُ', p:'ka', o4:['ka','fi','hat','an'], o:['كَالْأَسَدِ','كَالْأَسَدُ','كَالْأَسَدَ'], s:'jkas', fr:'كَـ compare, et se colle au nom.', arr:'الْكَافُ لِلتَّشْبِيهِ.'},
  {go:['Je compte sur ton père.','أَبُوكَ هُوَ مَنْ أَثِقُ بِعَوْنِهِ'], pre:'أَعْتَمِدُ', b:'أَبُوكَ', p:'ala', o4:['hat','min','ala','ka'], o:['عَلَى أَبِيكَ','عَلَى أَبُوكَ','عَلَى أَبَاكَ'], s:'jya', fr:'أَبٌ est l’un des cinq noms : و, ا, puis ي au جَرٌّ.', arr:'مِنَ الْأَسْمَاءِ الْخَمْسَةِ، يُجَرُّ بِالْيَاءِ.'},
  {go:['Le prix est pour les deux gagnants.','الْفَائِزَانِ يَمْلِكَانِ الْجَائِزَةَ'], pre:'الْجَائِزَةُ', b:'الْفَائِزَانِ', p:'li', o4:['ka','li','hat','an'], o:['لِلْفَائِزَيْنِ','لِلْفَائِزَانِ','لِلْفَائِزُونَ'], s:'jya', fr:'Un duel : l’alif devient ي. Et لِـ fait disparaître l’alif de أَلْ à l’écrit.', arr:'مُثَنًّى يُجَرُّ بِالْيَاءِ.'},
  {go:['J’ai veillé jusqu’à l’aube.','الْفَجْرُ نِهَايَةُ السَّهَرِ'], pre:'سَهِرْتُ', b:'الْفَجْرُ', p:'hat', o4:['an','ka','ala','hat'], o:['حَتَّى الْفَجْرِ','حَتَّى الْفَجْرُ','حَتَّى الْفَجْرَ'], s:'jkas', fr:'حَتَّى marque la limite, comme dans حَتَّىٰ مَطْلَعِ الْفَجْرِ (97:5).', arr:'«حَتَّى» لِانْتِهَاءِ الْغَايَةِ.'},
  {go:['Je suis sorti de l’hôpital.','الْمُسْتَشْفَى مَكَانُ الْخُرُوجِ'], pre:'خَرَجْتُ', b:'الْمُسْتَشْفَى', p:'min', o4:['ka','min','hat','ala'], o:['مِنَ الْمُسْتَشْفَى','مِنَ الْمُسْتَشْفِي','مِنَ الْمُسْتَشْفِ'], s:'jksq', fr:'Rien ne bouge à l’oreille : la kasra est supposée sur l’alif.', arr:'الْكَسْرَةُ مُقَدَّرَةٌ عَلَى الْأَلِفِ.'}
];
const LAB = [
  {k:'tap', ref:'113:1', words:['قُلْ','أَعُوذُ','بِرَبِّ','الْفَلَقِ'], h:2, s:'jkas', fr:'« Dis : je cherche refuge auprès du Seigneur de l’aube. » بِـ est collé à رَبِّ. الْفَلَقِ est au جَرٌّ par annexion.', arr:'«رَبِّ» مَجْرُورٌ بِالْبَاءِ، وَ«الْفَلَقِ» مُضَافٌ إِلَيْهِ.'},
  {k:'tap', ref:'88:20', words:['وَإِلَى','الْأَرْضِ','كَيْفَ','سُطِحَتْ'], h:1, s:'jkas', fr:'« … et vers la terre, comment elle a été étendue ? » Le وَ relie ; c’est إِلَى qui commande.', arr:'مَجْرُورٌ بِـ«إِلَى».'},
  {k:'tap', ref:'79:17', words:['اذْهَبْ','إِلَىٰ','فِرْعَوْنَ','إِنَّهُ','طَغَىٰ'], h:2, s:'jfat', fr:'« Va vers Pharaon : il a dépassé les bornes. » Un nom propre sans tanwîn : fatḥa.', arr:'مَمْنُوعٌ مِنَ الصَّرْفِ.'},
  {k:'tap', ref:'83:1', words:['وَيْلٌ','لِلْمُطَفِّفِينَ'], h:1, s:'jya', fr:'« Malheur aux fraudeurs ! » لِـ + الْمُطَفِّفِينَ : un pluriel, donc le ي.', arr:'جَمْعُ مُذَكَّرٍ سَالِمٌ مَجْرُورٌ بِاللَّامِ.'},
  {k:'tap', ref:'41:17', words:['فَاسْتَحَبُّوا','الْعَمَىٰ','عَلَى','الْهُدَىٰ'], h:3, s:'jksq', fr:'« Ils préférèrent l’aveuglement à la guidée. » Deux mots en alif : الْعَمَىٰ est complément du verbe, الْهُدَىٰ suit عَلَى.', arr:'«الْهُدَى» مَجْرُورٌ بِـ«عَلَى»، وَ«الْعَمَى» مَفْعُولٌ بِهِ.'},
  {k:'tap', ref:'19:42', words:['إِذْ','قَالَ','لِأَبِيهِ'], h:2, s:'jya', fr:'« Quand il dit à son père… » لِـ est collé, et أَبٌ est l’un des cinq noms : ي.', arr:'«أَبِي» مِنَ الْأَسْمَاءِ الْخَمْسَةِ، مَجْرُورٌ بِالْيَاءِ.'},
  {k:'tap', ref:'11:113', words:['وَلَا','تَرْكَنُوا','إِلَى','الَّذِينَ','ظَلَمُوا'], h:3, s:'jmab', fr:'« Ne vous appuyez pas sur ceux qui sont injustes. » الَّذِينَ ne change jamais de fin : en place de جَرٌّ.', arr:'اسْمٌ مَوْصُولٌ مَبْنِيٌّ فِي مَحَلِّ جَرٍّ.'},
  {k:'tap', ref:'101:5', words:['وَتَكُونُ','الْجِبَالُ','كَالْعِهْنِ','الْمَنْفُوشِ'], h:2, s:'jkas', fr:'« Les montagnes seront comme de la laine cardée. » كَـ commande الْعِهْنِ ; الْمَنْفُوشِ est son adjectif.', arr:'«الْعِهْنِ» مَجْرُورٌ بِالْكَافِ، وَ«الْمَنْفُوشِ» نَعْتٌ.'},
  {k:'tap', ref:'41:9', words:['خَلَقَ','الْأَرْضَ','فِي','يَوْمَيْنِ'], h:3, s:'jya', fr:'« Il a créé la terre en deux jours. » Un duel : يَوْمَانِ devient يَوْمَيْنِ.', arr:'مُثَنًّى مَجْرُورٌ بِالْيَاءِ.'}
];
const SOS = [
  {k:'tap', ref:'114:4', words:['مِنْ','شَرِّ','الْوَسْوَاسِ'], h:0, q:'مِنْ', s:'hj', fr:'« Contre le mal du tentateur… » مِنْ, avec une kasra : la particule. شَرِّ est au جَرٌّ.', arr:'حَرْفُ جَرٍّ، وَ«شَرِّ» مَجْرُورٌ بِهِ.'},
  {k:'tap', ref:'91:9', words:['قَدْ','أَفْلَحَ','مَنْ','زَكَّاهَا'], h:2, q:'مَنْ', s:'ism', fr:'« A réussi celui qui la purifie. » Avec une fatḥa, « celui qui » : un nom, et ici le sujet.', arr:'اسْمٌ مَوْصُولٌ، وَهُوَ فَاعِلُ «أَفْلَحَ».'},
  {k:'tap', ref:'28:4', words:['إِنَّ','فِرْعَوْنَ','عَلَا','فِي','الْأَرْضِ'], h:2, q:'عَلَا', s:'fiil', fr:'« Pharaon se montra hautain… » Écrit avec un ا : c’est un verbe, « s’élever ». La particule s’écrit عَلَى.', arr:'فِعْلٌ مَاضٍ، وَفَاعِلُهُ ضَمِيرٌ مُسْتَتِرٌ.'},
  {k:'tap', ref:'85:1', words:['وَالسَّمَاءِ','ذَاتِ','الْبُرُوجِ'], h:0, q:'وَ', s:'hj', fr:'« Par le ciel aux constellations ! » Le وَ du serment est une particule du جَرٌّ : السَّمَاءِ porte une kasra.', arr:'وَاوُ الْقَسَمِ حَرْفُ جَرٍّ.'},
  {k:'tap', ref:'85:20', words:['وَاللَّهُ','مِنْ','وَرَائِهِمْ','مُحِيطٌ'], h:0, q:'وَ', s:'jaut', fr:'« Et Allah les cerne de toutes parts. » Une ḍamma : pas de serment. Ce وَ relie deux phrases.', arr:'لَيْسَتْ وَاوَ قَسَمٍ، فَالِاسْمُ بَعْدَهَا مَرْفُوعٌ.'},
  {k:'tap', ref:'3:164', words:['لَقَدْ','مَنَّ','اللَّهُ','عَلَى','الْمُؤْمِنِينَ'], h:1, q:'مَنَّ', s:'fiil', fr:'« Allah a comblé les croyants d’un bienfait. » مَنَّ, avec une chadda : un verbe, dont Allah est le sujet.', arr:'فِعْلٌ مَاضٍ، وَلَفْظُ الْجَلَالَةِ فَاعِلُهُ.'},
  {k:'tap', ref:'93:4', words:['وَلَلْآخِرَةُ','خَيْرٌ','لَكَ'], h:0, q:'لَـ', s:'jaut', fr:'« L’au-delà est vraiment meilleur pour toi. » Une ḍamma : ce لَـ renforce. En revanche, dans لَكَ, c’est bien la particule du جَرٌّ.', arr:'لَامُ التَّوْكِيدِ، وَأَمَّا لَامُ «لَكَ» فَحَرْفُ جَرٍّ.'},
  {k:'tap', ref:'2:284', words:['لِلَّهِ','مَا','فِي','السَّمَاوَاتِ'], h:0, q:'لِـ', s:'hj', fr:'« À Allah appartient ce qui est dans les cieux. » لِـ avec une kasra, et le nom d’Allah au جَرٌّ.', arr:'اللَّامُ حَرْفُ جَرٍّ.'},
  {k:'tap', ref:'96:8', words:['إِنَّ','إِلَىٰ','رَبِّكَ','الرُّجْعَىٰ'], h:2, q:'ـكَ', s:'ism', fr:'« C’est vers ton Seigneur qu’est le retour. » Collé à la <b>fin</b> du mot, ـكَ veut dire « ton » : un pronom, donc un nom. La particule كَـ se colle au début.', arr:'ضَمِيرٌ مُتَّصِلٌ، وَأَمَّا كَافُ التَّشْبِيهِ فَفِي أَوَّلِ الْكَلِمَةِ.'}
];
const LSETS = [['jkas','jksq','jya','jfat','jmab'], ['hj','fiil','ism','jaut']];
const ASK1 = [
  {fr:'Quelle particule relie les deux ?', ar:'أَيُّ حَرْفٍ يُنَاسِبُ الْمَعْنَى؟'},
  {fr:'Bien choisi ! Maintenant, quelle fin pour le nom ?', ar:'أَحْسَنْتَ! فَكَيْفَ تَنْطِقُ الِاسْمَ بَعْدَهُ؟'}];
const HINT1 = [
  {fr:'Relis la phrase à dire : quel petit mot français fait le lien ?', ar:'اِقْرَأِ الْمَطْلُوبَ مَرَّةً أُخْرَى، وَابْحَثْ عَنِ الْمَعْنَى.'},
  {fr:'Après la particule : جَرٌّ. Ce nom est-il un duel, un pluriel en ـُونَ, un des cinq noms, un nom sans tanwîn ?', ar:'الِاسْمُ مَجْرُورٌ. فَهَلْ هُوَ مُثَنًّى أَمْ جَمْعُ مُذَكَّرٍ سَالِمٌ أَمْ مِنَ الْأَسْمَاءِ الْخَمْسَةِ أَمْ مَمْنُوعٌ مِنَ الصَّرْفِ؟'}];
const ASK2 = [
  {fr:'Question 1 : touche le nom commandé par la particule. Si elle est collée, touche le mot entier.', ar:'السُّؤَالُ ١: الْمِسِ الْمَجْرُورَ بِحَرْفِ الْجَرِّ.'},
  {fr:'Question 2 : à quoi voit-on son جَرٌّ ?', ar:'السُّؤَالُ ٢: مَا عَلَامَةُ جَرِّهِ؟'}];
const HINT2 = [
  {fr:'Trouve d’abord la particule, séparée ou collée. Le nom vient juste après.', ar:'اِبْحَثْ عَنْ حَرْفِ الْجَرِّ أَوَّلًا، مُنْفَصِلًا أَوْ مُتَّصِلًا.'},
  {fr:'Regarde sa fin, puis demande-toi : duel, pluriel, l’un des cinq noms, nom sans tanwîn, mot figé ?', ar:'اُنْظُرْ إِلَى آخِرِهِ، ثُمَّ إِلَى نَوْعِهِ.'}];
const HINT3 = {fr:'Regarde la voyelle, l’orthographe, et surtout le mot suivant : est-ce un nom au جَرٌّ ?', ar:'اُنْظُرْ إِلَى الْحَرَكَةِ وَالرَّسْمِ، وَإِلَى مَا بَعْدَهُ: هَلْ هُوَ اسْمٌ مَجْرُورٌ؟'};
if (saved.lab22){ L22.ui.lab.sk = saved.lab22.sk || {}; L22.ui.lab.st = saved.lab22.st || {}; L22.ui.lab.la = saved.lab22.la || {}; }
const keep = d => { saved.lab22 = {sk:d.sk, st:d.st, la:d.la}; persist(); };
const picker = (n, cur, done, attr) => `<div class="word-pick small5" role="group">${[...Array(n).keys()].map(i=>`<button type="button" ${attr}="${i}" class="${i===cur?'on':''} ${done[i]?'found':''}" aria-label="${T('Passage','الْمَقْطَعُ')} ${AN(i+1)}">${AN(i+1)}</button>`).join('')}</div>`;
const count = (o, n) => `<p class="step-label">${T(`${Object.keys(o).length} / ${n} réussis`,`${AN(Object.keys(o).length)} / ${AN(n)}`)}</p>`;
const nextBtn = () => `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l22next="1">${T('Suivant','التَّالِي')}</button></div>`;
const optBtn = (id, a, fr, d) => `<button type="button" data-l22a="${id}" class="${d.bad===id?'wrong':''}"><span lang="ar">${a}</span>${fr?T(`<small>${fr}</small>`,''):''}</button>`;
const ask = (d, hint, q) => `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(hint)}` : L(q)}</p>`;
const msg = w => `<div class="lab-msg">${T(w.fr, w.arr)}</div>`;
const signs = (n, html) => `<div class="signs ${n===3?'':'c2'}" role="group">${html}</div>`;
const catBtns = (ks, d) => signs(ks.length, ks.map(k=>optBtn(k, CATS[k].sar||CATS[k].ar, CATS[k].sfr||CATS[k].fr, d)).join(''));
/* Ordre des trois fins proposées : décalé selon la phrase, pour que la bonne ne soit pas toujours à la même place. */
const turn = x => [0,1,2].map(i => (i + x) % 3);
const chip = k => `<div style="margin-top:6px"><span class="chip ${CATS[k].col}">${ar(CATS[k].ar)}</span></div>`;
const labBuild = d => {
  const w = BUILD[d.k], full = d.n===2, c = CATS[w.s];
  return `${picker(BUILD.length, d.k, d.sk, 'data-l22k')}
    <p class="step-label">${T('La phrase à dire','الْمَعْنَى الْمَطْلُوبُ')}</p>
    <div class="card" style="text-align:center"><p style="margin:0">${T(`<b>« ${w.go[0]} »</b>`, w.go[1])}</p></div>
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq"><button type="button" lang="ar" disabled>${w.pre}</button>${full ? `<button type="button" lang="ar" disabled class="on ${c.col}">${w.o[0]}</button>`
        : `<button type="button" lang="ar" disabled class="${d.n?'on harf':''}">${d.n ? PART[w.p][0] : '…'}</button><button type="button" lang="ar" disabled>${w.b}</button>`}</div>
      <div>${refTag(null)}</div>
      ${full ? chip(w.s) + msg(w) : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT1[d.n], ASK1[d.n])}${d.n===0 ? signs(4, w.o4.map(p=>optBtn('p'+p, PART[p][0], PART[p][1], d)).join('')) : signs(3, turn(d.k+1).map(i=>optBtn('o'+i, w.o[i], '', d)).join(''))}`}
    ${count(d.sk, BUILD.length)}`;
};
const labFind = d => {
  const w = LAB[d.w], full = d.n===2, c = CATS[w.s];
  const cls = i => d.n>0 && i===w.h ? `on ${full?c.col:'jarr'}` : d.bad===String(i) ? 'wrong' : '';
  return `${picker(LAB.length, d.w, d.st, 'data-l22w')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" data-l22t="${i}" class="${cls(i)}" ${d.n>0?'disabled':''}>${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${full ? chip(w.s) + msg(w) : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT2[d.n], ASK2[d.n])}${d.n===1 ? catBtns(LSETS[0], d) : ''}`}
    ${count(d.st, LAB.length)}`;
};
const labTwin = d => {
  const w = SOS[d.x], full = d.n===1, c = CATS[w.s];
  return `${picker(SOS.length, d.x, d.la, 'data-l22x')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" disabled class="${i===w.h?`on ${full?c.col:'mar'}`:''}">${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${full ? chip(w.s) + msg(w) : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT3, {fr:`Dans le mot coloré, qu’est-ce que ${ar(w.q)} ?`, ar:`مَا نَوْعُ «${w.q}» فِي الْكَلِمَةِ الْمُلَوَّنَةِ؟`})}${catBtns(LSETS[1], d)}`}
    ${count(d.la, SOS.length)}`;
};
const TABS = [
  {t:['Construire','الْبِنَاءُ'], h:['Relie les deux mots','اِرْبِطْ بَيْنَ الْكَلِمَتَيْنِ'], p:['Choisis la particule qui donne le bon sens, puis la fin du nom. La particule change, le جَرٌّ reste.','اِخْتَرِ الْحَرْفَ الْمُنَاسِبَ لِلْمَعْنَى، ثُمَّ اضْبِطِ الِاسْمَ بَعْدَهُ.'], f:labBuild},
  {t:['Trouver','الْبَحْثُ'], h:['Qui est commandé ?','أَيْنَ الْمَجْرُورُ؟'], p:['Trouve le nom que la particule met au جَرٌّ, puis dis à quoi on le voit.','عَيِّنِ الْمَجْرُورَ بِحَرْفِ الْجَرِّ، ثُمَّ بَيِّنْ عَلَامَتَهُ.'], f:labFind},
  {t:['Les sosies','الشَّبِيهُ'], h:['Vraie particule ?','أَهُوَ حَرْفُ جَرٍّ؟'], p:['Certains mots ressemblent à une particule du جَرٌّ. Démasque-les : la voyelle et le mot suivant te renseignent.','بَعْضُ الْكَلِمَاتِ تُشْبِهُ حُرُوفَ الْجَرِّ، فَانْظُرْ إِلَى الْحَرَكَةِ وَإِلَى مَا بَعْدَهَا.'], f:labTwin}
];
L22.renderLab = () => {
  const d = L22.ui.lab, t = TABS[d.m];
  return `
    <p class="kicker">${T('Étape 3 · Laboratoire des particules','الْخُطْوَةُ ٣ · مُخْتَبَرُ حُرُوفِ الْجَرِّ')}</p>
    <h1>${T(...t.h)}</h1>
    <div class="lab-tabs c3" role="group">${TABS.map((x,i)=>`<button type="button" class="ghost ${d.m===i?'on':''}" aria-pressed="${d.m===i}" data-l22m="${i}">${T(...x.t)}</button>`).join('')}</div>
    <div class="prof">${PROF()}<p>${T(...t.p)}</p></div>
    ${t.f(d)}`;
};
L22.onClick = e => {
  const d = L22.ui.lab, hit = k => { const b = e.target.closest(`[data-l22${k}]`); return b && b.dataset['l22'+k]; };
  const go = o => { Object.assign(d, {n:0, bad:null}, o); render(); return true; };
  const next = (n, cur, done) => { const left = [...Array(n).keys()].map(k=>(cur+1+k)%n); return left.find(k=>!done[k]) ?? left[0]; };
  const m = hit('m'), pk = hit('k'), pw = hit('w'), px = hit('x');
  if (m) return go({m:+m});
  if (pk) return go({k:+pk});
  if (pw) return go({w:+pw});
  if (px) return go({x:+px});
  if (hit('next')) return go([{k:next(BUILD.length, d.k, d.sk)}, {w:next(LAB.length, d.w, d.st)}, {x:next(SOS.length, d.x, d.la)}][d.m]);
  const v = hit('t') || hit('a'); if (!v) return false;
  const steps = d.m===0 ? ['p'+BUILD[d.k].p, 'o0'] : d.m===1 ? [String(LAB[d.w].h), LAB[d.w].s] : [SOS[d.x].s];
  if (v === steps[d.n]){
    d.n++; d.bad = null;
    if (d.n===steps.length){ [d.sk, d.st, d.la][d.m][[d.k, d.w, d.x][d.m]] = 1; keep(d); }
  } else d.bad = v;
  render(true); return true;
};

/* ---------- 4. Versets ---------- */
L22.exTitle = {fr:'Les particules dans le Coran', ar:'حُرُوفُ الْجَرِّ فِي الْآيَاتِ'};
L22.exProf = {fr:'Repère chaque particule, puis le nom qu’elle commande. Les mots dorés cachent souvent une lettre collée. Le dernier verset contient une particule « en plus ».',
              ar:'عَيِّنْ كُلَّ حَرْفِ جَرٍّ، ثُمَّ الِاسْمَ الْمَجْرُورَ بِهِ. وَفِي الْآيَةِ الْأَخِيرَةِ حَرْفٌ زَائِدٌ.'};
L22.exLegend = () => `<div class="legend">${['hj','hjq','zmaj','jpr','mdfi','nat','matf','fiil','reste'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …]) */
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', note); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], x[2]));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
const LUI = ['Son sujet est caché : هُوَ.','وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ».'];
const PRON2 = ['Devant un pronom, l’alif de عَلَى devient un ي.','وَقُلِبَتْ أَلِفُهُ يَاءً قَبْلَ الضَّمِيرِ.'];
const LIAIS = v => [`La ${v==='fat'?'fatḥa':'kasra'} finale ne sert qu’à la liaison.`,'وَحُرِّكَ لِالْتِقَاءِ السَّاكِنَيْنِ.'];
const SANS = ['Il n’a jamais de tanwîn : la fatḥa remplace la kasra.','لِأَنَّهُ مَمْنُوعٌ مِنَ الصَّرْفِ.'];
const ALIF = ['L’alif final cache la voyelle.','وَهُوَ اسْمٌ مَقْصُورٌ.'];
L22.verses = [
  {ref:'1:1', tr:'Au nom d’Allah, le Tout Miséricordieux, le Très Miséricordieux.', words:[
    M('بِسْمِ', [['بِـ',J('kas')],['اسْمِ',MJ('kasra'),['Son alif ne s’écrit pas dans cette formule.','وَحُذِفَتْ أَلِفُهُ فِي الرَّسْمِ.']]]),
    M('اللَّهِ', MDF('kasra')),
    M('الرَّحْمَٰنِ', NT('kasra')),
    M('الرَّحِيمِ', NT('kasra'))]},
  {ref:'23:22', tr:'Sur elles (les bêtes) et sur les navires, vous êtes portés.', words:[
    M('وَعَلَيْهَا', [['وَ',H('fat')],['عَلَيْـ',J('suk'),PRON2],['ـهَا',PR('suk')]]),
    M('وَعَلَى', [['وَ',H('fat')],['عَلَى',J('suk')]]),
    M('الْفُلْكِ', MJ('kasra')),
    M('تُحْمَلُونَ', V(U('mudp','raf','nun')), ['Le و, « vous », est son نَائِبُ فَاعِلٍ.','وَالْوَاوُ نَائِبُ فَاعِلٍ.'])]},
  {ref:'17:1', tr:'… qui fit voyager de nuit Son serviteur, de la Mosquée sacrée à la Mosquée la plus éloignée…', words:[
    M('أَسْرَىٰ', V(Q('madi','fatq')), LUI),
    M('بِعَبْدِهِ', [['بِـ',J('kas'),['Avec ce verbe, il veut dire « faire voyager quelqu’un ».','وَهِيَ لِلتَّعْدِيَةِ.']],['عَبْدِ',MJ('kasra')],['هِ',MDX('kas')]]),
    M('لَيْلًا', O(U('zar','nasb','fatha'))),
    M('مِنَ', J('suk'), LIAIS('fat')),
    M('الْمَسْجِدِ', MJ('kasra'), ['Le point de départ.','وَهُوَ بِدَايَةُ الرِّحْلَةِ.']),
    M('الْحَرَامِ', NT('kasra')),
    M('إِلَى', J('suk')),
    M('الْمَسْجِدِ', MJ('kasra'), ['Le point d’arrivée.','وَهُوَ نِهَايَةُ الرِّحْلَةِ.']),
    M('الْأَقْصَى', NT('kasraq'), ALIF)]},
  {ref:'106:4', tr:'… Celui qui les a nourris contre la faim et rassurés contre la peur.', words:[
    M('الَّذِي', O(X('nat','nasb','suk')), ['Il décrit رَبَّ, au verset précédent. Un livre dit بَدَلٌ.','وَهُوَ نَعْتٌ لِـ«رَبَّ» فِي الْآيَةِ السَّابِقَةِ، وَقِيلَ: بَدَلٌ.']),
    M('أَطْعَمَهُمْ', [['أَطْعَمَ',V(Q('madi','fat')),LUI],['هُمْ',MX('suk')]]),
    M('مِنْ', J('suk')),
    M('جُوعٍ', MJ('kasra')),
    M('وَآمَنَهُمْ', [['وَ',H('fat')],['آمَنَ',V(Q('madi','fat')),LUI],['هُمْ',MX('suk')]]),
    M('مِنْ', J('suk')),
    M('خَوْفٍ', MJ('kasra'))]},
  {ref:'78:1', tr:'Sur quoi s’interrogent-ils ?', words:[
    M('عَمَّ', [['عَنْ',J('suk'),['Son ن s’est fondu dans le م.','وَأُدْغِمَتِ النُّونُ فِي الْمِيمِ.']],['مَا',MF('suk'),['Un nom qui interroge : « quoi ? ». Après une particule du جَرٌّ, son alif tombe.','وَهُوَ اسْمُ اسْتِفْهَامٍ، وَحُذِفَتْ أَلِفُهُ بَعْدَ حَرْفِ الْجَرِّ.']]]),
    M('يَتَسَاءَلُونَ', V(U('mud','raf','nun')), ['Le و, « ils », est son sujet.','وَالْوَاوُ فَاعِلٌ.'])]},
  {ref:'78:2', tr:'Au sujet de la grande nouvelle…', words:[
    M('عَنِ', J('suk'), LIAIS('kas')),
    M('النَّبَإِ', MJ('kasra')),
    M('الْعَظِيمِ', NT('kasra'), ['La particule ne le touche pas : il suit النَّبَإِ.','وَهُوَ تَابِعٌ لِـ«النَّبَإِ».'])]},
  {ref:'3:138', tr:'Ceci est un exposé clair pour les gens, une guidée et une exhortation pour les pieux.', words:[
    M('هَٰذَا', O(X('mub','raf','suk'))),
    M('بَيَانٌ', O(U('khab','raf','damma'))),
    M('لِلنَّاسِ', [['لِـ',J('kas')],['النَّاسِ',MJ('kasra')]]),
    M('وَهُدًى', [['وَ',H('fat')],['هُدًى',as('matf',U('atf','raf','dammaq')),ALIF]]),
    M('وَمَوْعِظَةٌ', [['وَ',H('fat')],['مَوْعِظَةٌ',as('matf',U('atf','raf','damma'))]]),
    M('لِلْمُتَّقِينَ', [['لِـ',J('kas')],['الْمُتَّقِينَ',MJ('ya'),['Un pluriel en ـُونَ.','وَهُوَ جَمْعُ مُذَكَّرٍ سَالِمٌ.']]])]},
  {ref:'12:63', tr:'… (quand) ils revinrent à leur père…', words:[
    M('رَجَعُوا', [['رَجَعُ',V(Q('madi','dam'))],['وا',FX('suk')]]),
    M('إِلَىٰ', J('suk')),
    M('أَبِيهِمْ', [['أَبِي',MJ('ya'),['L’un des cinq noms : أَبُو, أَبَا, أَبِي.','وَهُوَ مِنَ الْأَسْمَاءِ الْخَمْسَةِ.']],['هِمْ',MDX('suk')]])]},
  {ref:'37:109', tr:'Paix sur Abraham !', words:[
    M('سَلَامٌ', O(U('mub','raf','damma'))),
    M('عَلَىٰ', J('suk')),
    M('إِبْرَاهِيمَ', MJ('fatha'), ['Il n’a jamais de tanwîn : la fatḥa remplace la kasra. Avec عَلَىٰ, il forme le خَبَرٌ.','لِأَنَّهُ مَمْنُوعٌ مِنَ الصَّرْفِ. وَشِبْهُ الْجُمْلَةِ خَبَرٌ.'])]},
  {ref:'2:5', tr:'Ceux-là sont sur une guidée de leur Seigneur…', words:[
    M('أُولَٰئِكَ', O(X('mub','raf','kas')), ['Le ـكَ final n’est pas un pronom ici : il s’adresse à l’auditeur.','وَالْكَافُ لِلْخِطَابِ.']),
    M('عَلَىٰ', J('suk')),
    M('هُدًى', MJ('kasraq'), ALIF),
    M('مِنْ', J('suk')),
    M('رَبِّهِمْ', [['رَبِّ',MJ('kasra')],['هِمْ',MDX('suk')]])]},
  {ref:'55:46', tr:'Pour celui qui craint le moment où il se tiendra devant son Seigneur, il y a deux jardins.', words:[
    M('وَلِمَنْ', [['وَ',H('fat')],['لِـ',J('kas')],['مَنْ',MF('suk'),['« Celui qui » : un nom figé. Avec لِـ, il forme le خَبَرٌ, placé en tête.','وَهُوَ اسْمٌ مَوْصُولٌ، وَشِبْهُ الْجُمْلَةِ خَبَرٌ مُقَدَّمٌ.']]]),
    M('خَافَ', V(Q('madi','fat')), LUI),
    M('مَقَامَ', MU('fatha')),
    M('رَبِّهِ', [['رَبِّ',MDF('kasra')],['هِ',MDX('kas')]]),
    M('جَنَّتَانِ', O(U('mubm','raf','alif')))]},
  {ref:'105:5', tr:'Il les rendit semblables à de la paille mangée.', words:[
    M('فَجَعَلَهُمْ', [['فَ',H('fat')],['جَعَلَ',V(Q('madi','fat')),LUI],['هُمْ',as('mafb',X('maf1','nasb','suk'))]]),
    M('كَعَصْفٍ', [['كَـ',J('fat'),['D’autres livres y voient un nom, « semblable à », second complément du verbe.','وَقِيلَ: الْكَافُ اسْمٌ بِمَعْنَى «مِثْلِ»، مَفْعُولٌ بِهِ ثَانٍ.']],['عَصْفٍ',MJ('kasra')]]),
    M('مَأْكُولٍ', NT('kasra'))]},
  {ref:'97:5', tr:'Elle est paix, jusqu’au lever de l’aube.', words:[
    M('سَلَامٌ', O({p:['خَبَرٌ مُقَدَّمٌ','مَرْفُوعٌ','وَعَلَامَةُ رَفْعِهِ الضَّمَّةُ'], fr:'Ce qu’on dit du مُبْتَدَأٌ, placé en tête, au رَفْعٌ, signe : la ḍamma.'})),
    M('هِيَ', O(X('mubm','raf','fat'))),
    M('حَتَّىٰ', J('suk')),
    M('مَطْلَعِ', MJ('kasra')),
    M('الْفَجْرِ', MDF('kasra'), ['Annexé à مَطْلَعِ : la particule ne commande que le premier mot.','وَالْحَرْفُ لَا يَجُرُّ إِلَّا «مَطْلَعِ».'])]},
  {ref:'95:1', tr:'Par le figuier et l’olivier !', words:[
    M('وَالتِّينِ', [['وَ',S,['On jure : rien avant lui, et un nom au جَرٌّ après lui.','وَهُوَ حَرْفُ قَسَمٍ.']],['التِّينِ',MJ('kasra')]]),
    M('وَالزَّيْتُونِ', [['وَ',H('fat'),['Celui-ci veut dire « et ».','وَهُوَ حَرْفُ عَطْفٍ.']],['الزَّيْتُونِ',AT('kasra')]])]},
  {ref:'12:91', tr:'Par Allah ! Allah t’a vraiment préféré à nous…', words:[
    M('تَاللَّهِ', [['تَ',S,['La lettre du serment qui va avec le nom d’Allah.','وَهُوَ حَرْفُ قَسَمٍ.']],['اللَّهِ',MJ('kasra')]]),
    M('لَقَدْ', [['لَـ',H('fat'),['Il ouvre la réponse au serment.','وَهِيَ وَاقِعَةٌ فِي جَوَابِ الْقَسَمِ.']],['قَدْ',H('suk')]]),
    M('آثَرَكَ', [['آثَرَ',V(Q('madi','fat'))],['كَ',MX('fat')]]),
    M('اللَّهُ', FU('damma'), ['Le même nom, mais avec une ḍamma : ici, il est le sujet.','وَهُوَ هُنَا فَاعِلٌ.']),
    M('عَلَيْنَا', [['عَلَيْـ',J('suk'),PRON2],['ـنَا',PR('suk')]])]},
  {ref:'88:22', tr:'Tu n’as pas de pouvoir absolu sur eux.', words:[
    M('لَسْتَ', [['لَسْـ',V(Q('madik','suk')),['Une sœur de كَانَ.','وَهُوَ مِنْ أَخَوَاتِ كَانَ.']],['ـتَ',O({p:['اسْمُ لَيْسَ','فِي مَحَلِّ رَفْعٍ','مَبْنِيٌّ عَلَى الْفَتْحِ'], fr:'Nom de لَيْسَ, en position de رَفْعٌ, figé sur la fatḥa.'})]]),
    M('عَلَيْهِمْ', [['عَلَيْـ',J('suk'),PRON2],['ـهِمْ',PR('suk')]]),
    M('بِمُصَيْطِرٍ', [['بِـ',J('kas'),['Il est « en plus » : il renforce la négation.','وَهُوَ زَائِدٌ لِلتَّوْكِيدِ.']],['مُصَيْطِرٍ',O({p:['خَبَرُ لَيْسَ','مَجْرُورٌ لَفْظًا بِالْبَاءِ الزَّائِدَةِ','مَنْصُوبٌ مَحَلًّا'], fr:'Ce qu’on dit du nom de لَيْسَ : une kasra à l’oreille, mais la place d’un نَصْبٌ.'})]])]}
];

/* ---------- 5. Exercices ---------- */
const C22 = (set,ref,pre,hl,post,a,fr,arr) => ({k:'choice', set, ref, pre, hl, post, a, why:{fr,ar:arr}});
const T22 = (ref, words, a, qf, qa, wf, wa) => ({k:'tap', ref, words, a, q:{fr:qf, ar:qa}, why:{fr:wf, ar:wa}});
/* La bonne réponse en premier : l'ordre est mélangé à l'affichage. */
const S22 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w22 = t => `<span class="ar" lang="ar" dir="rtl">${t}</span>`;
const TAPJ = ['Touche le nom mis au جَرٌّ par une <b>particule</b> (le mot entier, si elle est collée).','الْمِسِ الِاسْمَ الْمَجْرُورَ <b>بِحَرْفِ الْجَرِّ</b>.'];
L22.Q = [
  C22('jrole','2:30','إِنِّي جَاعِلٌ فِي ','الْأَرْضِ',' خَلِيفَةً','zmaj','« Je vais établir sur la terre un calife. » Juste après فِي.','مَجْرُورٌ بِـ«فِي».'),
  C22('jrole','97:1','إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ ','الْقَدْرِ','','mdfi','« Nous l’avons fait descendre en la Nuit du Destin. » فِي commande لَيْلَةِ. الْقَدْرِ dit « la nuit de quoi » : annexion.','الْمَجْرُورُ بِـ«فِي» هُوَ «لَيْلَةِ»، وَ«الْقَدْرِ» مُضَافٌ إِلَيْهِ.'),
  C22('jrole','88:10','فِي جَنَّةٍ ','عَالِيَةٍ','','nat','« Dans un jardin élevé. » فِي commande جَنَّةٍ ; عَالِيَةٍ décrit ce jardin et le suit.','نَعْتٌ لِـ«جَنَّةٍ».'),
  C22('jrole','111:5','فِي جِيدِهَا حَبْلٌ مِنْ ','مَسَدٍ','','zmaj','« À son cou, une corde de fibres. » Juste après مِنْ.','مَجْرُورٌ بِـ«مِنْ».'),
  C22('jrole','113:3','وَمِنْ شَرِّ ','غَاسِقٍ',' إِذَا وَقَبَ','mdfi','« Contre le mal d’une obscurité quand elle s’étend. » مِنْ commande شَرِّ ; « le mal de quoi ? » غَاسِقٍ.','«شَرِّ» مَجْرُورٌ بِـ«مِنْ»، وَ«غَاسِقٍ» مُضَافٌ إِلَيْهِ.'),
  C22('jrole','95:1','وَالتِّينِ وَ','الزَّيْتُونِ','','matf','« Par le figuier et l’olivier ! » Le premier وَ jure, le second relie : الزَّيْتُونِ suit التِّينِ.','مَعْطُوفٌ عَلَى «التِّينِ».'),
  C22('jrole','104:9','فِي عَمَدٍ ','مُمَدَّدَةٍ','','nat','« Dans des colonnes étendues. » L’adjectif suit عَمَدٍ, lui-même commandé par فِي.','نَعْتٌ لِـ«عَمَدٍ».'),
  C22('jrole','106:2','رِحْلَةَ الشِّتَاءِ وَ','الصَّيْفِ','','matf','« Le voyage d’hiver et d’été. » Aucune particule du جَرٌّ ici : الشِّتَاءِ est annexé, et الصَّيْفِ le suit par « et ».','مَعْطُوفٌ عَلَى «الشِّتَاءِ»، وَهُوَ مُضَافٌ إِلَيْهِ.'),
  C22('jsign','33:43','وَكَانَ بِ','الْمُؤْمِنِينَ',' رَحِيمًا','jya','« Il est miséricordieux envers les croyants. » Pluriel en ـُونَ : au جَرٌّ, le ي.','جَمْعُ مُذَكَّرٍ سَالِمٌ مَجْرُورٌ بِالْيَاءِ.'),
  C22('jsign','12:21','وَقَالَ الَّذِي اشْتَرَاهُ مِنْ ','مِصْرَ','','jfat','« Celui qui l’acheta, en Égypte, dit… » Un nom de pays sans tanwîn : fatḥa.','مَمْنُوعٌ مِنَ الصَّرْفِ.'),
  C22('jsign','2:187','وَأَنْتُمْ عَاكِفُونَ فِي ','الْمَسَاجِدِ','','jkas','« … alors que vous êtes en retraite dans les mosquées. » مَسَاجِدُ n’a pas de tanwîn, mais أَلْ lui rend la kasra.','دَخَلَتْ عَلَيْهِ «أَلْ» فَجُرَّ بِالْكَسْرَةِ.'),
  C22('jsign','93:4','وَلَلْآخِرَةُ خَيْرٌ لَكَ مِنَ ','الْأُولَىٰ','','jksq','« L’au-delà est meilleur pour toi que la vie première. » L’alif final cache la kasra.','اسْمٌ مَقْصُورٌ، فَالْكَسْرَةُ مُقَدَّرَةٌ.'),
  C22('jsign','12:81','ارْجِعُوا إِلَىٰ ','أَبِيكُمْ','','jya','« Retournez à votre père. » أَبٌ est l’un des cinq noms : ي au جَرٌّ.','مِنَ الْأَسْمَاءِ الْخَمْسَةِ.'),
  C22('jsign','18:82','وَأَمَّا الْجِدَارُ فَكَانَ لِ','غُلَامَيْنِ',' يَتِيمَيْنِ','jya','« Quant au mur, il appartenait à deux garçons orphelins. » Un duel : ي.','مُثَنًّى مَجْرُورٌ بِالْيَاءِ.'),
  C22('jsign','3:96','إِنَّ أَوَّلَ بَيْتٍ وُضِعَ لِلنَّاسِ لَلَّذِي بِ','بَكَّةَ','','jfat','« La première Maison établie pour les gens est celle de Bakka. » Nom de lieu sans tanwîn : fatḥa.','مَمْنُوعٌ مِنَ الصَّرْفِ.'),
  C22('jsign','17:9','إِنَّ هَٰذَا الْقُرْآنَ يَهْدِي ','لِلَّتِي',' هِيَ أَقْوَمُ','jmab','« Ce Coran guide vers ce qui est le plus droit. » لِـ + الَّتِي : ce nom ne change jamais de fin.','«الَّتِي» اسْمٌ مَوْصُولٌ مَبْنِيٌّ فِي مَحَلِّ جَرٍّ.'),
  C22('jsign','84:9','وَيَنْقَلِبُ إِلَىٰ ','أَهْلِهِ',' مَسْرُورًا','jkas','« Il retournera joyeux vers les siens. » La kasra est sur le ل, avant le pronom.','الْكَسْرَةُ ظَاهِرَةٌ عَلَى اللَّامِ قَبْلَ الضَّمِيرِ.'),
  C22('jwho','28:82','لَوْلَا أَنْ ','مَنَّ',' اللَّهُ عَلَيْنَا','fiil','« Si Allah ne nous avait pas fait grâce… » Une chadda : c’est un verbe, et اللَّهُ est son sujet.','فِعْلٌ مَاضٍ، وَلَفْظُ الْجَلَالَةِ فَاعِلُهُ.'),
  C22('jwho','87:14','قَدْ أَفْلَحَ ','مَنْ',' تَزَكَّىٰ','ism','« A réussi celui qui se purifie. » مَنْ veut dire « celui qui » : un nom. Un verbe le suit.','اسْمٌ مَوْصُولٌ.'),
  C22('jwho','94:8','وَ','إِلَىٰ',' رَبِّكَ فَارْغَبْ','hj','« Et vers ton Seigneur, dirige ton désir. » رَبِّ porte sa kasra.','حَرْفُ جَرٍّ، وَ«رَبِّ» مَجْرُورٌ بِهِ.'),
  C22('wwaw','92:1','','وَ','اللَّيْلِ إِذَا يَغْشَىٰ','wqas','« Par la nuit quand elle enveloppe ! » Le mot ouvre la sourate, et le nom est au جَرٌّ.','حَرْفُ قَسَمٍ وَجَرٍّ.'),
  C22('wwaw','91:1','وَالشَّمْسِ ','وَ','ضُحَاهَا','watf','« Par le soleil et sa clarté ! » Le premier وَ jure ; celui-ci relie.','حَرْفُ عَطْفٍ.'),
  C22('wwaw','6:23','ثُمَّ لَمْ تَكُنْ فِتْنَتُهُمْ إِلَّا أَنْ قَالُوا ','وَ','اللَّهِ رَبِّنَا مَا كُنَّا مُشْرِكِينَ','wqas','« … ils ne diront que : par Allah, notre Seigneur, nous n’étions pas des associateurs ! » La kasra du nom d’Allah signale le serment.','حَرْفُ قَسَمٍ، وَلَفْظُ الْجَلَالَةِ مَجْرُورٌ بِهِ.'),
  T22('101:4',['يَوْمَ','يَكُونُ','النَّاسُ','كَالْفَرَاشِ','الْمَبْثُوثِ'],3,...TAPJ,'« Le jour où les gens seront comme des papillons éparpillés. » كَـ est collé à الْفَرَاشِ ; الْمَبْثُوثِ est son adjectif.','«الْفَرَاشِ» مَجْرُورٌ بِالْكَافِ، وَ«الْمَبْثُوثِ» نَعْتٌ.'),
  T22('100:6',['إِنَّ','الْإِنْسَانَ','لِرَبِّهِ','لَكَنُودٌ'],2,...TAPJ,'« L’être humain est vraiment ingrat envers son Seigneur. » لِـ avec une kasra commande رَبِّ. Le لَـ de لَكَنُودٌ renforce : le nom reste au رَفْعٌ.','«رَبِّ» مَجْرُورٌ بِاللَّامِ، وَأَمَّا لَامُ «لَكَنُودٌ» فَلِلتَّوْكِيدِ.'),
  T22('17:1',['لَيْلًا','مِنَ','الْمَسْجِدِ','الْحَرَامِ'],2,...TAPJ,'« De nuit, de la Mosquée sacrée… » مِنَ commande الْمَسْجِدِ ; الْحَرَامِ est son adjectif.','«الْمَسْجِدِ» مَجْرُورٌ بِـ«مِنْ»، وَ«الْحَرَامِ» نَعْتٌ.'),
  S22('78:1',`${w22('عَمَّ')} (« sur quoi ? ») cache deux mots. Lesquels ?`,'مَا أَصْلُ «عَمَّ»؟',
    [['عَنْ + مَا','une particule et un nom qui interroge',''],['عَلَى + مَنْ','« sur » et « qui »',''],['عَمٌّ','un seul mot, « oncle »','']],'« Sur quoi s’interrogent-ils ? » Le ن s’est fondu dans le م, et l’alif de مَا est tombé.','أُدْغِمَتِ النُّونُ فِي الْمِيمِ، وَحُذِفَتْ أَلِفُ «مَا».'),
  S22('12:91',`Dans ${w22('تَاللَّهِ لَقَدْ آثَرَكَ اللَّهُ عَلَيْنَا')}, le nom d’Allah apparaît deux fois. Pourquoi deux voyelles différentes ?`,'لِمَاذَا اخْتَلَفَتْ حَرَكَةُ لَفْظِ الْجَلَالَةِ فِي «تَاللَّهِ لَقَدْ آثَرَكَ اللَّهُ عَلَيْنَا»؟',
    [['مَجْرُورٌ بِالتَّاءِ، ثُمَّ فَاعِلٌ','après une particule de serment, puis sujet',''],['فَاعِلٌ، ثُمَّ مَجْرُورٌ','sujet, puis après une particule',''],['مُضَافٌ إِلَيْهِ، ثُمَّ مُبْتَدَأٌ','annexé, puis début de phrase','']],'« Par Allah ! Allah t’a préféré à nous. » تَ du serment met le premier au جَرٌّ. Le second fait l’action : رَفْعٌ.','الْأَوَّلُ مَجْرُورٌ بِتَاءِ الْقَسَمِ، وَالثَّانِي فَاعِلُ «آثَرَ».'),
  S22('38:82',`Dans ${w22('فَبِعِزَّتِكَ لَأُغْوِيَنَّهُمْ أَجْمَعِينَ')}, que fait le ${w22('بِـ')} ?`,'مَا مَعْنَى الْبَاءِ فِي «فَبِعِزَّتِكَ لَأُغْوِيَنَّهُمْ أَجْمَعِينَ»؟',
    [['لِلْقَسَمِ','il jure : « par… ! »',''],['لِلْعَطْفِ','il relie : « et »',''],['لِلتَّشْبِيهِ','il compare : « comme »','']],'« Par Ta puissance, je les égarerai tous ! » Iblîs jure. وَ, تَ et بِـ : les trois lettres du serment.','الْبَاءُ حَرْفُ قَسَمٍ وَجَرٍّ.'),
  S22('5:19',`Dans ${w22('مَا جَاءَنَا مِنْ بَشِيرٍ')}, la particule ${w22('مِنْ')} est « en plus ». Quel est le vrai rôle de ${w22('بَشِيرٍ')} ?`,'«مِنْ» زَائِدَةٌ فِي «مَا جَاءَنَا مِنْ بَشِيرٍ»، فَمَا مَوْقِعُ «بَشِيرٍ»؟',
    [['فَاعِلٌ','sujet du verbe',''],['مَفْعُولٌ بِهِ','complément du verbe',''],['مُبْتَدَأٌ','début de phrase nominale','']],'« Aucun annonciateur ne nous est venu. » Qui n’est pas venu ? Lui. La kasra vient de مِنْ, mais la place est celle d’un رَفْعٌ.','مَجْرُورٌ لَفْظًا، مَرْفُوعٌ مَحَلًّا، فَاعِلُ «جَاءَ».'),
  S22('97:5',`Dans ${w22('حَتَّىٰ مَطْلَعِ الْفَجْرِ')}, pourquoi la kasra de ${w22('مَطْلَعِ')} ?`,'لِمَاذَا جُرَّ «مَطْلَعِ» فِي «حَتَّىٰ مَطْلَعِ الْفَجْرِ»؟',
    [['مَجْرُورٌ بِـ«حَتَّى»','il suit la particule حَتَّى',''],['مُضَافٌ إِلَيْهِ','il est annexé à un autre nom',''],['نَعْتٌ','il décrit un autre nom','']],'« Jusqu’au lever de l’aube. » حَتَّى est une particule du جَرٌّ. C’est الْفَجْرِ qui est annexé.','«حَتَّى» حَرْفُ جَرٍّ، وَ«الْفَجْرِ» مُضَافٌ إِلَيْهِ.'),
  S22(null,`Complète la phrase d’école : ${w22('سَلَّمْتُ عَلَى …')} (« J’ai salué les enseignants »).`,'أَكْمِلْ: «سَلَّمْتُ عَلَى …».',
    [['الْمُعَلِّمِينَ','',''],['الْمُعَلِّمُونَ','',''],['الْمُعَلِّمُونِ','','']],'Après عَلَى : جَرٌّ. Un pluriel en ـُونَ le montre par le ي.','جَمْعُ مُذَكَّرٍ سَالِمٌ يُجَرُّ بِالْيَاءِ.'),
  S22(null,`« Je ne l’ai pas vu depuis vendredi. » Complète : ${w22('مَا رَأَيْتُهُ مُنْذُ … الْجُمُعَةِ')}.`,'أَكْمِلْ: «مَا رَأَيْتُهُ مُنْذُ … الْجُمُعَةِ».',
    [['يَوْمِ','',''],['يَوْمُ','',''],['يَوْمٍ','','']],'مُنْذُ est ici une particule du جَرٌّ : kasra. Et pas de tanwîn, car يَوْمِ est annexé à الْجُمُعَةِ.','مَجْرُورٌ بِـ«مُنْذُ»، وَهُوَ مُضَافٌ فَلَا يُنَوَّنُ.')
];
L22.ui.quiz = newQuiz(L22.Q.length);

/* ---------- 6. Fiche ---------- */
L22.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="card"><p style="margin:0">${T('<b>Le nom placé juste après une particule du جَرٌّ est مَجْرُورٌ.</b> S’il est figé, il est « en place de جَرٌّ ».','<b>الْمَجْرُورُ بِحَرْفِ الْجَرِّ</b>: اسْمٌ يَقَعُ بَعْدَ حَرْفِ جَرٍّ، فَإِنْ كَانَ مَبْنِيًّا فَهُوَ فِي مَحَلِّ جَرٍّ.')}</p></div>
  <p class="step-label">${T('Les particules','الْحُرُوفُ')}</p>
  <div class="card"><p style="margin:0 0 6px">${T('<b>Courantes :</b> مِنْ, إِلَى, عَنْ, عَلَى, فِي, حَتَّى, et collées : لِـ, بِـ, كَـ.','<b>الْمَشْهُورَةُ:</b> مِنْ، إِلَى، عَنْ، عَلَى، فِي، حَتَّى، وَاللَّامُ، وَالْبَاءُ، وَالْكَافُ.')}</p>
    <p style="margin:0 0 6px">${T('<b>Serment :</b> وَ, تَ, بِـ.','<b>الْقَسَمُ:</b> الْوَاوُ، وَالتَّاءُ، وَالْبَاءُ.')}</p>
    <p style="margin:0">${T('<b>Plus rares :</b> رُبَّ, مُذْ, مُنْذُ, et pour « sauf » : عَدَا, خَلَا, حَاشَا.','<b>الْأَقَلُّ:</b> رُبَّ، مُذْ، مُنْذُ، وَفِي الِاسْتِثْنَاءِ: عَدَا، خَلَا، حَاشَا.')}</p></div>
  <div class="tbl-wrap" style="margin-top:12px"><table>
    <thead><tr><th>${T('Signe','الْعَلَامَةُ')}</th><th>${T('Quels noms ?','فِي أَيِّ الْأَسْمَاءِ؟')}</th><th>${T('Exemple','الْمِثَالُ')}</th></tr></thead>
    <tbody>
      ${[['zah','الْكَسْرَةُ','la plupart des noms','أَكْثَرُ الْأَسْمَاءِ',['مِنْ جُوعٍ','106:4']],['muq','الْكَسْرَةُ الْمُقَدَّرَةُ','les noms finis par un alif','الِاسْمُ الْمَقْصُورُ',['عَلَىٰ هُدًى','2:5']],['far','الْيَاءُ','duel, pluriel en ـُونَ, les cinq noms','الْمُثَنَّى، وَجَمْعُ الْمُذَكَّرِ السَّالِمُ، وَالْأَسْمَاءُ الْخَمْسَةُ',['لِلْمُتَّقِينَ','3:138']],['far','الْفَتْحَةُ','les noms sans tanwîn','الْمَمْنُوعُ مِنَ الصَّرْفِ',['عَلَىٰ إِبْرَاهِيمَ','37:109']],['mab','فِي مَحَلِّ جَرٍّ','les mots figés','الْأَسْمَاءُ الْمَبْنِيَّةُ',['وَعَلَيْهَا','23:22']]]
        .map(r=>`<tr class="${r[0]}"><td class="fam">${ar(r[1])}</td><td>${T(r[2],r[3])}</td><td>${ar(r[4][0])} <small>${AN(r[4][1])}</small></td></tr>`).join('')}
    </tbody>
  </table></div>
  <div class="note">${T(`Trois pièges. <b>1.</b> La particule ne commande qu’un mot : dans ${ar('عَنِ النَّبَإِ الْعَظِيمِ')} (78:2), ${ar('الْعَظِيمِ')} est un adjectif. <b>2.</b> ${ar('وَ')} ne jure que si le nom est au ${ar('جَرٌّ')} et que le sens est « par… ! ». <b>3.</b> Les sosies : ${ar('مَنْ')}, ${ar('مَنَّ')}, ${ar('عَلَا')}, et le ${ar('لَـ')} qui renforce.`,
                         'اِنْتَبِهْ: <b>١.</b> الْحَرْفُ يَجُرُّ اسْمًا وَاحِدًا، فَـ«الْعَظِيمِ» فِي «عَنِ النَّبَإِ الْعَظِيمِ» نَعْتٌ. <b>٢.</b> لَيْسَتْ كُلُّ وَاوٍ لِلْقَسَمِ. <b>٣.</b> «مَنْ» وَ«مَنَّ» وَ«عَلَا» وَلَامُ التَّوْكِيدِ لَيْسَتْ حُرُوفَ جَرٍّ.')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Trouve la particule, même collée ; le nom juste après est au جَرٌّ : cherche sa kasra, son ي, sa fatḥa, ou dis « en place de جَرٌّ ».',
        'عَيِّنْ حَرْفَ الْجَرِّ وَلَوْ كَانَ مُتَّصِلًا، فَالِاسْمُ بَعْدَهُ مَجْرُورٌ: بِالْكَسْرَةِ أَوِ الْيَاءِ أَوِ الْفَتْحَةِ، أَوْ فِي مَحَلِّ جَرٍّ.')}
  </div>
  ${finishBlock(L22)}
  ${nextBlock(22)}`;

registerLesson(L22);
})();
