/* lessons/08-naib-al-fail.js
   Leçon 8 — نَائِبُ الْفَاعِلِ (livre p. 19 · PDF p. 31)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre donne : la définition, la forme passive du passé et du مُضَارِعٌ, le رَفْعٌ et les trois visages.
   Les verbes comme غِيضَ, le ت du féminin et la phrase nominale sont des compléments, annoncés à l'écran 7. */
(function(){
const L8 = { id:'l8', idx:7, title:{fr:'Le remplaçant du sujet', ar:'نَائِبُ الْفَاعِلِ'}, titleAr:'نَائِبُ الْفَاعِلِ',
  labName:{fr:'L’atelier', ar:'الْوَرْشَةُ'},
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{w:0, n:0, bad:null, st:{}} } };
const {Q, U, X, phrase, line, CARDS} = IRAB;

/* Raccourcis. Passif : VP passé, PP مُضَارِعٌ ; N نائب déclinable, NM figé, NP pronom collé.
   Actif : VA passé, PA مُضَارِعٌ, F et FP فاعل. MF complément du verbe, O tout autre mot, H particule. */
const as = (c, o) => Object.assign({}, o, {c});
const VP = b => as('vpas', Q('madip', b));
const PP = (g, s='raf') => as('vpas', U('mudp', s, g));
const VA = b => as('vact', Q('madi', b));
const PA = (g, s='raf') => as('vact', U('mud', s, g));
const N8 = g => as('nzah', U('naib', 'raf', g));
const NM = b => as('nzah', X('naib', 'raf', b));
const NP = b => as('nmut', X('naib', 'raf', b));
const F = g => as('fail', U('fail', 'raf', g));
const FP = b => as('fail', X('fail', 'raf', b));
const MF = g => as('mafb', U('maf', 'nasb', g));
const O = o => as('reste', o);
const H = b => O(Q('harf', b));
/* Notes « caché » : hidN = نائب فاعل caché, hidF = فاعل caché */
const hidN = (p, fr) => [`Son ${ar('نَائِبُ فَاعِلٍ')} est caché : ${ar(p)} (« ${fr} »).`, `وَنَائِبُ فَاعِلِهِ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «${p}».`];
const hidF = (p, fr) => [`Son ${ar('فَاعِلٌ')} est caché : ${ar(p)} (« ${fr} »).`, `وَفَاعِلُهُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «${p}».`];

/* ---------- 1. Carte ---------- */
L8.schema = {
  h1:{fr:'La carte : quand on ne dit pas qui agit', ar:'الْخَرِيطَةُ: الْفِعْلُ وَنَائِبُ فَاعِلِهِ'},
  prof:{fr:'« L’homme a été créé. » Personne ne nomme le Créateur, et pourtant la phrase est complète. On tait le الْفَاعِلُ, le verbe a changé de voyelles, et le complément a pris la place libre. Il s’appelle نَائِبُ الْفَاعِلِ, « le remplaçant du sujet ».',
        ar:'فِي «خُلِقَ الْإِنْسَانُ» حُذِفَ الْفَاعِلُ، وَتَغَيَّرَتْ حَرَكَاتُ الْفِعْلِ، وَقَامَ الْمَفْعُولُ بِهِ مَقَامَ الْفَاعِلِ، فَسُمِّيَ <b>نَائِبَ الْفَاعِلِ</b>.'}
};
L8.tree = N('فِعْلٌ + نَائِبُ فَاعِلٍ','verbe passif + remplaçant','',I('La seconde forme de la phrase verbale : on tait celui qui agit.','الصُّورَةُ الثَّانِيَةُ لِلْجُمْلَةِ الْفِعْلِيَّةِ.'),null,[
  N('الْفِعْلُ الْمَبْنِيُّ لِلْمَجْهُولِ','le verbe passif','nak',I('Deux voyelles suffisent : celle du début, et celle de l’avant-dernière lettre.','تَتَغَيَّرُ حَرَكَةُ أَوَّلِهِ وَحَرَكَةُ مَا قَبْلَ آخِرِهِ.'),null,[
    N('الْمَاضِي: ضَمٌّ ثُمَّ كَسْرٌ','passé : ḍamma puis kasra',null,I('Ḍamma sur la première lettre, kasra sur l’avant-dernière.','يُضَمُّ أَوَّلُهُ وَيُكْسَرُ مَا قَبْلَ آخِرِهِ.'),[['خُلِقَ','21:37'],['كُتِبَ','2:183']]),
    N('الْمُضَارِعُ: ضَمٌّ ثُمَّ فَتْحٌ','مُضَارِعٌ : ḍamma puis fatḥa',null,I('Ḍamma sur la première lettre, fatḥa sur l’avant-dernière.','يُضَمُّ أَوَّلُهُ وَيُفْتَحُ مَا قَبْلَ آخِرِهِ.'),[['يُعْرَفُ','55:41'],['يُولَدْ','112:3']])
  ]),
  N('نَائِبُ الْفَاعِلِ','le remplaçant','raf',I('C’était le complément du verbe actif. Il prend la place du sujet, qu’on ne nomme plus.','أَصْلُهُ مَفْعُولٌ بِهِ، ثُمَّ حُذِفَ الْفَاعِلُ فَنَابَ عَنْهُ.'),null,[
    N('السُّؤَالُ','la question clé',null,I('« Qui, ou quoi, a été… ? » : créé, écrit, récité…','مَا الَّذِي وَقَعَ عَلَيْهِ الْفِعْلُ؟'),[['وَقُضِيَ الْأَمْرُ','2:210']]),
    N('حُكْمُهُ: الرَّفْعُ','son état : رَفْعٌ',null,I('Il remplace le sujet, il prend donc son état.','يَأْخُذُ حُكْمَ الْفَاعِلِ.'),null,[
      N('مُعْرَبٌ: مَرْفُوعٌ','déclinable','mur',I('On nomme le signe, comme pour le الْفَاعِلُ.','وَتُذْكَرُ عَلَامَةُ رَفْعِهِ.'),[['الصِّيَامُ','2:183'],['الْمُجْرِمُونَ','55:41']]),
      N('مَبْنِيٌّ: فِي مَحَلِّ رَفْعٍ','figé','mab',I('Sa fin ne bouge pas : « en position de رَفْعٌ ».','لَا يَتَغَيَّرُ آخِرُهُ.'),[['مَا فِي الْقُبُورِ','100:9']])
    ]),
    N('ثَلَاثُ صُوَرٍ','ses trois visages',null,I('Les mêmes que ceux du الْفَاعِلُ.','كَصُوَرِ الْفَاعِلِ.'),null,[
      N('اسْمٌ ظَاهِرٌ','un nom visible',null,null,[['غُلِبَتِ الرُّومُ','30:2']]),
      N('ضَمِيرٌ مُتَّصِلٌ','un pronom collé','mar',I('Il est soudé à la fin du verbe : تُ، و، نَ…','يَتَّصِلُ بِآخِرِ الْفِعْلِ.'),[['وَأُمِرْتُ','39:12'],['قُتِلُوا','3:169']]),
      N('ضَمِيرٌ مُسْتَتِرٌ','un pronom caché','mab',I('Rien ne s’écrit, on le comprend : هُوَ، هِيَ، أَنَا…','لَا يُكْتَبُ، وَيُفْهَمُ مِنَ الْكَلَامِ.'),[['مِمَّ خُلِقَ','86:5'],['أُبْعَثُ','19:33']])
    ])
  ])
]);

/* ---------- 2. Le prof ---------- */
/* Phrase animée : [[mot, 'S:V', couleur, étiquette], …] ; la référence vient du premier mot */
const SENT = (ws, tr) => `<div class="sentence" lang="ar" dir="rtl">${ws.map((w,i)=>`<span class="w ${w[2]}" style="--i:${i}"><span class="w-ar">${w[0]}</span><span class="w-tag">${w[3]}</span></span>`).join('')}</div>
  <p class="trans">${T(`« ${tr} » `,'')}${refTag(ws[0][1])}</p>`;
/* Un verbe actif et son passif : [actif, 'S:V', passif, 'S:V', sens actif, sens passif] ; <b> = lettre dont la voyelle change */
const PAIRS = rows => `<div class="voix">${rows.map((r,i)=>`<div class="vx" style="--i:${i}">
    <div class="fiil"><span lang="ar">${r[0]}</span>${T(`<small>${r[4]}</small>`,'')}${refTag(r[1])}</div>
    <i aria-hidden="true">←</i>
    <div class="nak"><span lang="ar">${r[2]}</span>${T(`<small>${r[5]}</small>`,'')}${refTag(r[3])}</div></div>`).join('')}</div>`;
const FI = 'فِعْلٌ', FA = 'فَاعِلٌ', NA = 'نَائِبُ فَاعِلٍ', MA = 'مَفْعُولٌ بِهِ';
L8.prof = [
  () => `${K2()}
    <h1>${T('Le même homme, une autre voyelle','كَلِمَةٌ وَاحِدَةٌ وَحَرَكَتَانِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Lis ces deux versets l’un après l’autre. Le verbe est « créer », et l’homme est celui qu’on crée, les deux fois. Pourtant la fin du mot change.',
             'اقْرَأِ الْآيَتَيْنِ. الْإِنْسَانُ فِيهِمَا هُوَ الْمَخْلُوقُ، وَلَكِنَّ آخِرَ الْكَلِمَةِ تَغَيَّرَ.')}</p>
    </div>
    <p class="step-label">${T('1. Verbe actif : « Il a créé »','١. الْفِعْلُ مَبْنِيٌّ لِلْمَعْلُومِ')}</p>
    ${SENT([['خَلَقَ','96:2','fiil',FI+' + (هُوَ)'],['الْإِنْسَانَ','96:2','nasb',MA]],'Il a créé l’homme…')}
    <p class="step-label">${T('2. Verbe passif : « a été créé »','٢. الْفِعْلُ مَبْنِيٌّ لِلْمَجْهُولِ')}</p>
    ${SENT([['خُلِقَ','21:37','nak',FI],['الْإِنْسَانُ','21:37','raf',NA]],'L’homme a été créé…')}
    <div class="note">${T(`Dans la seconde phrase, on ne nomme pas celui qui agit. Sa place est libre, et un verbe ne reste jamais seul : le complément s’y installe. C’est le ${ar('نَائِبُ الْفَاعِلِ')}, « le remplaçant du sujet ».`,
                           'لَمَّا حُذِفَ الْفَاعِلُ قَامَ الْمَفْعُولُ بِهِ مَقَامَهُ، فَصَارَ نَائِبَ فَاعِلٍ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Trois choses changent','ثَلَاثَةُ تَغْيِيرَاتٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Pour passer de l’actif au passif, il se passe toujours les trois mêmes choses, dans cet ordre.','إِذَا بُنِيَ الْفِعْلُ لِلْمَجْهُولِ حَدَثَتْ ثَلَاثَةُ أُمُورٍ.')}</p>
    </div>
    ${SENT([['قَرَأْ','16:98','fiil',FI],['تَ','16:98','mar',FA],['الْقُرْآنَ','16:98','nasb',MA]],'(Quand) tu lis le Coran…')}
    <div class="card">
      <p style="margin:0 0 8px">${T(`<b>1. On ne nomme plus le ${ar('الْفَاعِلُ')}.</b> Ici le ${ar('تَ')}, « toi ».`,'<b>١. يُحْذَفُ الْفَاعِلُ</b>، وَهُوَ هُنَا التَّاءُ.')}</p>
      <p style="margin:0 0 8px">${T(`<b>2. Le verbe change de voyelles.</b> ${ar('قَرَأَ')} devient ${ar('قُرِئَ')}.`,'<b>٢. تَتَغَيَّرُ حَرَكَاتُ الْفِعْلِ</b>: قَرَأَ ثُمَّ قُرِئَ.')}</p>
      <p style="margin:0">${T(`<b>3. Le complément devient remplaçant.</b> Il quitte le ${ar('نَصْبٌ')} pour le ${ar('رَفْعٌ')}.`,'<b>٣. يَنُوبُ الْمَفْعُولُ بِهِ عَنِ الْفَاعِلِ</b>، فَيَصِيرُ مَرْفُوعًا.')}</p>
    </div>
    ${SENT([['قُرِئَ','7:204','nak',FI],['الْقُرْآنُ','7:204','raf',NA]],'(Quand) le Coran est récité…')}${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Le passé passif : ḍamma, puis kasra','بِنَاءُ الْمَاضِي لِلْمَجْهُولِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Au passé, mets une <b>ḍamma sur la première lettre</b> et une <b>kasra sur l’avant-dernière</b>. Les lettres restent, seules les voyelles bougent.`,
             'فِي الْمَاضِي <b>يُضَمُّ أَوَّلُهُ، وَيُكْسَرُ مَا قَبْلَ آخِرِهِ</b>.')}</p>
    </div>
    ${PAIRS([['خَلَقَ','96:2','<b>خُ</b><b>لِ</b>قَ','21:37','il a créé','il a été créé'],
             ['ضَرَبَ','16:112','<b>ضُ</b><b>رِ</b>بَ','22:73','il a proposé (un exemple)','a été proposé'],
             ['أَنْزَلَ','3:3','<b>أُ</b>نْ<b>زِ</b>لَتِ','3:65','Il a fait descendre','a été descendue']])}
    <div class="note">${T(`L’avant-dernière lettre se compte dans le verbe seul. Dans ${ar('أُنْزِلَتِ')}, le ${ar('ت')} final ne fait pas partie du verbe : il annonce un féminin, ${ar('التَّوْرَاةُ')}. L’avant-dernière lettre est donc le ${ar('ز')}.`,
                           'وَالْعِبْرَةُ بِآخِرِ الْفِعْلِ نَفْسِهِ، فَتَاءُ التَّأْنِيثِ فِي «أُنْزِلَتِ» لَيْسَتْ مِنْهُ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`Le ${ar('مُضَارِعٌ')} passif : ḍamma, puis fatḥa`,'بِنَاءُ الْمُضَارِعِ لِلْمَجْهُولِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Au ${ar('مُضَارِعٌ')}, la première lettre prend encore une <b>ḍamma</b>, mais l’avant-dernière prend une <b>fatḥa</b>.`,
             'وَفِي الْمُضَارِعِ <b>يُضَمُّ أَوَّلُهُ، وَيُفْتَحُ مَا قَبْلَ آخِرِهِ</b>.')}</p>
    </div>
    ${PAIRS([['يَقْبَلُ','42:25','<b>تُ</b>قْ<b>بَ</b>لَ','3:90','Il accepte','est accepté(e)'],
             ['يَخْلُقُونَ','16:20','<b>يُ</b>خْ<b>لَ</b>قُونَ','16:20','ils créent','ils sont créés'],
             ['يُطْعِمُ','6:14','<b>يُ</b>طْ<b>عَ</b>مُ','6:14','Il nourrit','Il est nourri']])}
    <div class="note">${T(`Regarde bien la dernière ligne : ${ar('وَهُوَ يُطْعِمُ وَلَا يُطْعَمُ')}. Les deux verbes commencent par une ḍamma. Seule l’avant-dernière voyelle les sépare : kasra, il nourrit ; fatḥa, il est nourri. <b>Vérifie donc toujours les deux voyelles.</b>`,
                           'فِي «وَهُوَ يُطْعِمُ وَلَا يُطْعَمُ» أَوَّلُ الْفِعْلَيْنِ مَضْمُومٌ، وَالْفَرْقُ فِيمَا قَبْلَ الْآخِرِ. فَانْظُرْ إِلَى الْحَرَكَتَيْنِ مَعًا.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`Son état : le ${ar('رَفْعٌ')} du sujet`,'حُكْمُهُ الرَّفْعُ كَالْفَاعِلِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Il prend la place du sujet, il prend donc son état. Déclinable, il est ${ar('مَرْفُوعٌ')} et tu nommes son signe. Figé, il est ${ar('فِي مَحَلِّ رَفْعٍ')}. Tu connais déjà ces formules : change seulement le premier pilier.`,
             'نَائِبُ الْفَاعِلِ إِنْ كَانَ مُعْرَبًا فَهُوَ مَرْفُوعٌ، وَإِنْ كَانَ مَبْنِيًّا فَهُوَ فِي مَحَلِّ رَفْعٍ.')}</p>
    </div>
    ${CARDS([['الصِّيَامُ','2:183',N8('damma')],['الْمُجْرِمُونَ','55:41',N8('waw')],['مَا','100:9',NM('suk')]])}
    <div class="note">${T(`Dans ${ar('كُتِبَ عَلَيْكُمُ الصِّيَامُ')}, « le jeûne vous a été prescrit », il n’est pas collé au verbe. Comme pour le sujet, fie-toi à la voyelle, pas à la place.`,
                           'وَقَدْ يُفْصَلُ بَيْنَهُ وَبَيْنَ الْفِعْلِ، كَمَا فِي «كُتِبَ عَلَيْكُمُ الصِّيَامُ».')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Les trois mêmes visages','لَهُ ثَلَاثُ صُوَرٍ أَيْضًا')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Un verbe actif a toujours un sujet ; un verbe passif a toujours un remplaçant. Cherche-le dans le même ordre qu’à la leçon 7 : un nom, puis un pronom collé, puis un pronom caché.`,
             'كَمَا أَنَّ لِكُلِّ فِعْلٍ مَعْلُومٍ فَاعِلًا، فَلِكُلِّ فِعْلٍ مَجْهُولٍ نَائِبُ فَاعِلٍ: ظَاهِرٌ أَوْ مُتَّصِلٌ أَوْ مُسْتَتِرٌ.')}</p>
    </div>
    <div class="glue">
      ${[['nzah','30:2',['غُلِبَتِ الرُّومُ','30:2'],{fr:'Un nom après le verbe : « les Romains ont été vaincus ».',ar:'اسْمٌ يُذْكَرُ بَعْدَ الْفِعْلِ.'}],
         ['nmut','98:5',['وَمَا أُمِرُوا','98:5'],{fr:'Un pronom soudé au verbe : و, « ils » (ont reçu l’ordre).',ar:'ضَمِيرٌ فِي آخِرِ الْفِعْلِ، وَهُوَ الْوَاوُ.'}],
         ['nmus','86:5',['مِمَّ خُلِقَ','86:5'],{fr:'Rien d’écrit : « de quoi il a été créé ». Le pronom caché est هُوَ.',ar:'لَا يُكْتَبُ، وَتَقْدِيرُهُ «هُوَ».'}]]
        .map((r,i)=>`<div class="card ${CATS[r[0]].col}" style="padding:10px 14px;border-inline-start:4px solid var(--c)">
          <div class="glue-row" style="border:0;padding:0;justify-content:space-between;background:none"><span class="glue-whole" style="--i:${i}">${r[2][0]}</span><span class="chip">${ar(CATS[r[0]].sar)}</span></div>
          <p class="small" style="margin:4px 0 0">${L(r[3])} ${refTag(r[1])}</p></div>`).join('')}
    </div>
    <div class="note">${T(`Un verset les réunit presque tous : ${ar('يَوْمَ وُلِدْتُ وَيَوْمَ أَمُوتُ وَيَوْمَ أُبْعَثُ حَيًّا')} (19:33). ${ar('وُلِدْتُ')} : pronom collé ${ar('تُ')}. ${ar('أُبْعَثُ')} : pronom caché ${ar('أَنَا')}. Et ${ar('أَمُوتُ')} ? Son début porte une fatḥa : il est actif.`,
                           'تَأَمَّلْ: «يَوْمَ وُلِدْتُ وَيَوْمَ أَمُوتُ وَيَوْمَ أُبْعَثُ حَيًّا»: نَائِبُ الْفَاعِلِ فِي «وُلِدْتُ» التَّاءُ، وَفِي «أُبْعَثُ» مُسْتَتِرٌ، وَأَمَّا «أَمُوتُ» فَمَبْنِيٌّ لِلْمَعْلُومِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Trois pièges du Coran','ثَلَاثَةُ تَنْبِيهَاتٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Trois compléments au livre, parce que tu les croiseras dès tes premières pages de lecture.','ثَلَاثَةُ أُمُورٍ زَائِدَةٌ عَلَى مَا فِي الْكِتَابِ، تَلْقَاهَا كَثِيرًا فِي الْقُرْآنِ.')}</p>
    </div>
    <p class="step-label">${T('1. Le nom placé avant le verbe','١. الِاسْمُ قَبْلَ الْفِعْلِ')}</p>
    ${SENT([['وَهُمْ','16:20','oth','مُبْتَدَأٌ'],['يُخْلَقُونَ','16:20','nak','فِعْلٌ + و']],'… alors qu’eux-mêmes sont créés.')}
    <p class="small muted">${T(`${ar('هُمْ')} est avant le verbe : il ouvre une phrase nominale. Le remplaçant est le ${ar('و')} de ${ar('يُخْلَقُونَ')}.`,'«هُمْ» مُبْتَدَأٌ، وَنَائِبُ الْفَاعِلِ وَاوُ الْجَمَاعَةِ.')}</p>
    <p class="step-label">${T(`2. Le ${ar('ت')} du féminin`,'٢. تَاءُ التَّأْنِيثِ')}</p>
    ${SENT([['كَيْفَ','88:17','oth','اسْمُ اسْتِفْهَامٍ'],['خُلِقَتْ','88:17','nak','فِعْلٌ + تْ + (هِيَ)']],'… comment ils (les chameaux) ont été créés ?')}
    <p class="small muted">${T(`Le ${ar('تْ')} est une particule, jamais un remplaçant. Le remplaçant est caché : ${ar('هِيَ')}.`,'التَّاءُ حَرْفٌ، وَنَائِبُ الْفَاعِلِ مُسْتَتِرٌ تَقْدِيرُهُ «هِيَ».')}</p>
    <p class="step-label">${T('3. Le verbe à lettre faible','٣. الْفِعْلُ الْمُعْتَلُّ الْوَسَطِ')}</p>
    ${SENT([['وَغِيضَ','11:44','nak',FI],['الْمَاءُ','11:44','raf',NA]],'Et l’eau fut absorbée.')}
    <p class="small muted">${T(`Quand le milieu du verbe est un alif au passé, le passif s’entend « î » : ${ar('غِيضَ')}, ou ${ar('قِيلَ')}, « il a été dit ». Tu n’entends plus la ḍamma, mais c’est bien un passif.`,'إِذَا كَانَ وَسَطُ الْمَاضِي أَلِفًا قُلِبَتْ يَاءً وَكُسِرَ مَا قَبْلَهَا، نَحْوُ «غِيضَ» وَ«قِيلَ».')}</p>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('La méthode : quatre gestes','الطَّرِيقَةُ: أَرْبَعُ خُطُوَاتٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Elle complète celle de la leçon 7. Tout se joue au premier geste.','وَهِيَ تَتِمَّةُ طَرِيقَةِ الدَّرْسِ السَّابِعِ:')}</p>
    </div>
    <div class="card">
      <p style="margin:0 0 8px">${T('<b>1. Lis les voyelles du verbe.</b> Ḍamma puis kasra au passé, ḍamma puis fatḥa au مُضَارِعٌ : il est passif.','<b>١. انْظُرْ إِلَى حَرَكَاتِ الْفِعْلِ:</b> أَمَعْلُومٌ هُوَ أَمْ مَجْهُولٌ؟')}</p>
      <p style="margin:0 0 8px">${T('<b>2. Demande : qui, ou quoi, a été… ?</b> Ne demande plus « qui a fait ? » : la phrase ne le dit pas.','<b>٢. اسْأَلْ: مَا الَّذِي وَقَعَ عَلَيْهِ الْفِعْلُ؟</b>')}</p>
      <p style="margin:0 0 8px">${T('<b>3. Vois-tu un nom ?</b> Sinon, un pronom collé. Sinon, il est caché.','<b>٣. اسْمٌ ظَاهِرٌ؟</b> وَإِلَّا فَضَمِيرٌ مُتَّصِلٌ، وَإِلَّا فَمُسْتَتِرٌ.')}</p>
      <p style="margin:0">${T(`<b>4. Dis sa formule.</b> ${ar('نَائِبُ فَاعِلٍ مَرْفُوعٌ، وَعَلَامَةُ رَفْعِهِ')}… ou ${ar('نَائِبُ فَاعِلٍ فِي مَحَلِّ رَفْعٍ')}…`,'<b>٤. أَعْرِبْهُ:</b> نَائِبُ فَاعِلٍ مَرْفُوعٌ وَعَلَامَةُ رَفْعِهِ... أَوْ: نَائِبُ فَاعِلٍ فِي مَحَلِّ رَفْعٍ...')}</p>
    </div>
    ${CARDS([['قُضِيَ','2:210',VP('fat')],['الْأَمْرُ','2:210',N8('damma')]])}${REPLAY()}`
];

/* ---------- 3. L'atelier : d'un verset actif à un verset passif ----------
   Les deux passages sont du Coran, avec le même verbe : on ne fabrique aucune phrase.
   v = place du verbe ; f = place du sujet, 'm' = pronom collé, 'x' = caché ; o = place du complément.
   to = passage passif (v, n : places du verbe et du remplaçant). vb et nm : réponses, la bonne en premier. */
const MAHALL = ['فِي مَحَلِّ رَفْعٍ','فِي مَحَلِّ نَصْبٍ','مَجْرُورٌ بِالْكَسْرَةِ'];
const LAB = [
  {k:'tap', ref:'96:2', words:['خَلَقَ','الْإِنْسَانَ'], v:0, f:'x', o:1, vb:['خُلِقَ','خَلِقَ','خُلَقَ'], nm:['الْإِنْسَانُ','الْإِنْسَانَ','الْإِنْسَانِ'],
   to:{k:'tap', ref:'21:37', words:['خُلِقَ','الْإِنْسَانُ'], v:0, n:1}, r:N8('damma'), fr:'« Il a créé l’homme » devient « l’homme a été créé ».'},
  {k:'tap', ref:'16:98', words:['فَإِذَا','قَرَأْتَ','الْقُرْآنَ'], v:1, f:'m', o:2, vb:['قُرِئَ','قَرَأَ','قُرَأَ'], nm:['الْقُرْآنُ','الْقُرْآنَ','الْقُرْآنِ'],
   to:{k:'tap', ref:'7:204', words:['وَإِذَا','قُرِئَ','الْقُرْآنُ'], v:1, n:2}, r:N8('damma'), fr:'« Quand tu lis le Coran » devient « quand le Coran est récité ». Le تَ, « toi », n’est plus nommé.'},
  {k:'tap', ref:'16:112', words:['وَضَرَبَ','اللَّهُ','مَثَلًا'], v:0, f:1, o:2, vb:['ضُرِبَ','ضَرَبَ','ضُرَبَ'], nm:['مَثَلٌ','مَثَلًا','مَثَلٍ'],
   to:{k:'tap', ref:'22:73', words:['ضُرِبَ','مَثَلٌ'], v:0, n:1}, r:N8('damma'), fr:'« Allah propose un exemple » devient « un exemple est proposé ». Le tanwîn reste, sa voyelle change.'},
  {k:'tap', ref:'28:44', words:['قَضَيْنَا','إِلَىٰ','مُوسَى','الْأَمْرَ'], v:0, f:'m', o:3, vb:['قُضِيَ','قَضَى','قُضَيَ'], nm:['الْأَمْرُ','الْأَمْرَ','الْأَمْرِ'],
   to:{k:'tap', ref:'2:210', words:['وَقُضِيَ','الْأَمْرُ'], v:0, n:1}, r:N8('damma'), fr:'نَا, « Nous », n’est plus nommé ; « l’affaire » prend la place du sujet.'},
  {k:'tap', ref:'3:3', words:['وَأَنْزَلَ','التَّوْرَاةَ'], v:0, f:'x', o:1, vb:['أُنْزِلَتِ','أَنْزَلَتِ','أُنْزَلَتِ'], nm:['التَّوْرَاةُ','التَّوْرَاةَ','التَّوْرَاةِ'],
   to:{k:'tap', ref:'3:65', words:['وَمَا','أُنْزِلَتِ','التَّوْرَاةُ'], v:1, n:2}, r:N8('damma'), fr:'Le remplaçant est féminin : le verbe prend un ت, exactement comme il le fait devant un sujet féminin.'},
  {k:'tap', ref:'54:11', words:['فَفَتَحْنَا','أَبْوَابَ','السَّمَاءِ'], v:0, f:'m', o:1, vb:['فُتِحَتْ','فَتَحَتْ','فُتَحَتْ'], nm:['أَبْوَابُهَا','أَبْوَابَهَا','أَبْوَابِهَا'],
   to:{k:'tap', ref:'39:71', words:['فُتِحَتْ','أَبْوَابُهَا'], v:0, n:1}, r:N8('damma'), fr:'Le mot est le même, « portes » ; dans le second verset, un pronom le complète : « ses portes ».'},
  {k:'tap', ref:'9:72', words:['وَعَدَ','اللَّهُ','الْمُؤْمِنِينَ'], v:0, f:1, o:2, vb:['وُعِدَ','وَعَدَ','وُعَدَ'], nm:['الْمُتَّقُونَ','الْمُتَّقِينَ'],
   to:{k:'tap', ref:'13:35', words:['وُعِدَ','الْمُتَّقُونَ'], v:0, n:1}, r:N8('waw'), fr:'Le second verset parle des « pieux ». Pluriel masculin régulier : le ي du نَصْبٌ laisse la place au و du رَفْعٌ.'},
  {k:'tap', ref:'42:25', words:['يَقْبَلُ','التَّوْبَةَ'], v:0, f:'x', o:1, vb:['تُقْبَلَ','تَقْبَلَ','تُقْبِلَ'], nm:['تَوْبَتُهُمْ','تَوْبَتَهُمْ','تَوْبَتِهِمْ'],
   to:{k:'tap', ref:'3:90', words:['لَنْ','تُقْبَلَ','تَوْبَتُهُمْ'], v:1, n:2}, r:N8('damma'), fr:'Un مُضَارِعٌ : ḍamma, puis fatḥa. La fatḥa finale du verbe vient de لَنْ, pas du passif.'},
  {k:'tap', ref:'28:59', words:['يَتْلُو','عَلَيْهِمْ','آيَاتِنَا'], v:0, f:'x', o:2, vb:['تُتْلَىٰ','تَتْلُو','تُتْلِي'], nm:['آيَاتُنَا','آيَاتِنَا'],
   to:{k:'tap', ref:'8:31', words:['تُتْلَىٰ','عَلَيْهِمْ','آيَاتُنَا'], v:0, n:2}, r:N8('damma'), fr:'Pluriel en ـَات : sa kasra était le signe du نَصْبٌ. Remplaçant, il prend la ḍamma.'},
  {k:'tap', ref:'4:48', words:['وَيَغْفِرُ','مَا','دُونَ','ذَٰلِكَ'], v:0, f:'x', o:1, vb:['يُغْفَرْ','يَغْفِرْ','يُغْفِرْ'], nm:MAHALL,
   to:{k:'tap', ref:'8:38', words:['يُغْفَرْ','لَهُمْ','مَا','قَدْ','سَلَفَ'], v:0, n:2}, r:NM('suk'), fr:'مَا, « ce que », est figé : rien ne change à l’œil, mais il est maintenant en position de رَفْعٌ.'}
];
const ASK = [
  {fr:'Geste 1 : qui agit ? Touche-le : la phrase passive ne le nommera plus. S’il n’est pas écrit à part, choisis un bouton.', ar:'الْخُطْوَةُ ١: أَيْنَ الْفَاعِلُ؟ الْمِسْهُ لِيُحْذَفَ، أَوِ اخْتَرْ زِرًّا.'},
  {fr:'Geste 2 : quelle est la forme passive du verbe ?', ar:'الْخُطْوَةُ ٢: كَيْفَ يُبْنَى الْفِعْلُ لِلْمَجْهُولِ؟'},
  {fr:'Geste 3 : le complément devient remplaçant. Quelle fin prend-il ?', ar:'الْخُطْوَةُ ٣: كَيْفَ يَصِيرُ آخِرُ نَائِبِ الْفَاعِلِ؟'},
  {fr:'Geste 3 : مَا devient remplaçant, et sa fin est figée. Que dis-tu de lui ?', ar:'الْخُطْوَةُ ٣: «مَا» نَائِبُ فَاعِلٍ مَبْنِيٌّ، فَمَا إِعْرَابُهُ؟'}];
const HINT = [
  {fr:'C’est la leçon 7 : un nom au رَفْعٌ, sinon un pronom à la fin du verbe, sinon il est caché.', ar:'اسْمٌ مَرْفُوعٌ، أَوْ ضَمِيرٌ فِي آخِرِ الْفِعْلِ، أَوْ مُسْتَتِرٌ.'},
  {fr:'Première lettre : ḍamma. Avant-dernière : kasra au passé, fatḥa au مُضَارِعٌ.', ar:'يُضَمُّ أَوَّلُهُ، وَيُكْسَرُ مَا قَبْلَ آخِرِ الْمَاضِي، وَيُفْتَحُ مَا قَبْلَ آخِرِ الْمُضَارِعِ.'},
  {fr:'Il remplace le sujet : il prend l’état du sujet.', ar:'يَأْخُذُ حُكْمَ الْفَاعِلِ.'}];
if (saved.lab8) L8.ui.lab.st = saved.lab8;
L8.renderLab = () => {
  const d = L8.ui.lab, w = LAB[d.w], full = d.n===3;
  const cls = i => i===w.v ? 'on fiil' : d.n>0 && i===w.f ? 'gone' : d.n>0 && i===w.o ? 'on nasb' : d.bad===String(i) ? 'wrong' : '';
  const btn = (v, a, f) => `<button type="button" data-l8a="${v}" class="${d.bad===String(v)?'wrong':''}"><span>${a}</span>${f?T(`<small>${f}</small>`,''):''}</button>`;
  /* Ordre décalé selon le passage, pour que la bonne réponse ne soit pas toujours à la même place */
  const turn = a => a.map((_,i)=>(i+d.w+d.n)%a.length).map(i=>btn('o'+i, a[i])).join('');
  const choices = d.n===0 ? btn('m','ضَمِيرٌ مُتَّصِلٌ','un pronom collé au verbe') + btn('x','ضَمِيرٌ مُسْتَتِرٌ','il est caché') : d.n===1 ? turn(w.vb) : d.n===2 ? turn(w.nm) : '';
  return `
    <p class="kicker">${T('Étape 3 · L’atelier','الْخُطْوَةُ ٣ · الْوَرْشَةُ')}</p>
    <h1>${T('De l’actif au passif','مِنَ الْمَعْلُومِ إِلَى الْمَجْهُولِ')}</h1>
    <div class="prof">${PROF()}<p>${T('Pars d’un verset actif et fais les trois gestes. Tu arriveras à un <b>autre verset</b>, où le même verbe est au passif.','ابْدَأْ بِآيَةٍ فِعْلُهَا مَعْلُومٌ، وَاعْمَلِ الْخُطُوَاتِ الثَّلَاثَ، تَصِلْ إِلَى <b>آيَةٍ أُخْرَى</b> فِيهَا الْفِعْلُ نَفْسُهُ مَجْهُولًا.')}</p></div>
    <div class="word-pick small5" role="group">${LAB.map((x,i)=>`<button type="button" data-l8w="${i}" class="${i===d.w?'on':''} ${d.st[i]?'found':''}" aria-label="${T('Passage','الْمَقْطَعُ')} ${AN(i+1)}">${AN(i+1)}</button>`).join('')}</div>
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((t,i)=>`<button type="button" lang="ar" data-l8t="${i}" class="${cls(i)}" ${d.n>0?'disabled':''}>${t}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${d.n>1 ? `<div class="vx-down" aria-hidden="true">↓</div>
      <div class="tap-words enq">${full ? w.to.words.map((t,i)=>`<button type="button" lang="ar" disabled class="${i===w.to.v?'on nak':i===w.to.n?'on raf':''}">${t}</button>`).join('')
        : `<button type="button" lang="ar" disabled class="on nak">${w.vb[0]}</button><button type="button" disabled class="todo">؟</button>`}</div>` : ''}
      ${full ? `<div>${refTag(w.to.ref)}</div><span class="formule" lang="ar" dir="rtl">${w.to.words[w.to.n]}: ${phrase(w.r)}</span>${T(`<div class="lab-msg">${w.fr}</div>`,'')}` : ''}
    </div>
    ${full ? `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l8next="1">${T('Passage suivant','الْمَقْطَعُ التَّالِي')}</button></div>`
      : `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(HINT[d.n])}` : L(ASK[d.n===2 && w.nm===MAHALL ? 3 : d.n])}</p>
    <div class="signs ${d.n===0||(d.n===2&&w.nm.length===2)?'c2':''}" role="group">${choices}</div>`}
    <p class="step-label">${T(`${Object.keys(d.st).length} / ${LAB.length} passages transformés`,`${AN(Object.keys(d.st).length)} / ${AN(LAB.length)}`)}</p>`;
};
L8.onClick = e => {
  const d = L8.ui.lab, w = LAB[d.w], go = i => { d.w = i; d.n = 0; d.bad = null; render(); return true; };
  const pick = e.target.closest('[data-l8w]'); if (pick) return go(+pick.dataset.l8w);
  if (e.target.closest('[data-l8next]')){
    const left = [...LAB.keys()].map(k=>(d.w+1+k)%LAB.length); return go(left.find(k=>!d.st[k]) ?? left[0]);
  }
  const word = e.target.closest('[data-l8t]'), choice = e.target.closest('[data-l8a]');
  if (!word && !choice) return false;
  const v = word ? word.dataset.l8t : choice.dataset.l8a;
  /* Toucher le verbe vaut « pronom collé au verbe » : le pronom est bien dans ce mot. */
  const good = d.n===0 ? v===String(w.f) || (w.f==='m' && v===String(w.v)) : v==='o0';
  if (good){
    d.n++; d.bad = null;
    if (d.n===3){ d.st[d.w] = 1; saved.lab8 = d.st; persist(); }
  } else d.bad = v;
  render(true); return true;
};

/* ---------- 4. Versets ---------- */
L8.exTitle = {fr:'Actif ou passif ?', ar:'مَعْلُومٌ أَمْ مَجْهُولٌ؟'};
L8.exProf = {fr:'Lis d’abord les voyelles de chaque verbe et décide : actif ou passif ? Puis cherche son sujet ou son remplaçant, et touche les mots pour vérifier. Violet : le verbe passif. Orange : le verbe actif. Bleu : le mot au رَفْعٌ, sujet ou remplaçant. Turquoise : le pronom remplaçant collé.',
             ar:'انْظُرْ إِلَى حَرَكَاتِ كُلِّ فِعْلٍ: أَمَعْلُومٌ هُوَ أَمْ مَجْهُولٌ؟ ثُمَّ ابْحَثْ عَنْ فَاعِلِهِ أَوْ نَائِبِ فَاعِلِهِ، وَالْمِسِ الْكَلِمَاتِ لِتَتَأَكَّدَ.'};
L8.exLegend = () => `<div class="legend">${['vpas','vact','nzah','nmut','fail','mafb','reste'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …]). */
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', note); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], x[2]));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
const TA = ['Il annonce un féminin ; ce n’est pas un pronom.','وَهِيَ تَاءُ التَّأْنِيثِ.'];
const TAK = ['Il annonce un féminin. Sa kasra ne sert qu’à la liaison.','وَهِيَ تَاءُ التَّأْنِيثِ، وَحُرِّكَتْ لِالْتِقَاءِ السَّاكِنَيْنِ.'];
const WAW = ['Il est à l’intérieur du verbe, avant le ن.','وَهِيَ وَاوُ الْجَمَاعَةِ.'];
L8.verses = [
  {ref:'4:28', tr:'Et l’homme a été créé faible.', words:[
    M('وَخُلِقَ', [['وَ',H('fat')],['خُلِقَ',VP('fat')]]),
    M('الْإِنْسَانُ', N8('damma'), ['Qui a été créé ? L’homme.','وَأَصْلُهُ مَفْعُولٌ بِهِ.']),
    M('ضَعِيفًا', O(U('hal','nasb','fatha')))]},
  {ref:'2:183', tr:'Le jeûne vous a été prescrit…', words:[
    M('كُتِبَ', VP('fat')),
    M('عَلَيْكُمُ', [['عَلَيْـ',H('suk')],['ـكُمُ',O(X('pron','jarr','suk')),['Sa ḍamma ne sert qu’à la liaison.','وَحُرِّكَتِ الْمِيمُ لِالْتِقَاءِ السَّاكِنَيْنِ.']]]),
    M('الصِّيَامُ', N8('damma'), ['Qu’est-ce qui a été prescrit ? Le jeûne, même s’il n’est pas collé au verbe.','وَقَدْ فُصِلَ عَنْ فِعْلِهِ.'])]},
  {ref:'99:1', tr:'Quand la terre sera secouée de son tremblement…', words:[
    M('إِذَا', O(X('zar','nasb','suk'))),
    M('زُلْزِلَتِ', [['زُلْزِلَـ',VP('fat')],['ـتِ',H('suk'),TAK]]),
    M('الْأَرْضُ', N8('damma')),
    M('زِلْزَالَهَا', [['زِلْزَالَـ',O(U('mtl','nasb','fatha'))],['ـهَا',O(X('mdf','jarr','suk'))]])]},
  {ref:'7:204', tr:'Et quand le Coran est récité, écoutez-le et gardez le silence…', words:[
    M('وَإِذَا', [['وَ',H('fat')],['إِذَا',O(X('zar','nasb','suk'))]]),
    M('قُرِئَ', VP('fat')),
    M('الْقُرْآنُ', N8('damma')),
    M('فَاسْتَمِعُوا', [['فَـ',H('fat')],['اسْتَمِعُـ',as('vact',Q('amr','nn'))],['ـوا',FP('suk')]]),
    M('لَهُ', [['لَـ',H('fat')],['ـهُ',O(X('pron','jarr','dam'))]]),
    M('وَأَنْصِتُوا', [['وَ',H('fat')],['أَنْصِتُـ',as('vact',Q('amr','nn'))],['ـوا',FP('suk')]])]},
  {ref:'112:3', tr:'Il n’a pas engendré et n’a pas été engendré.', words:[
    M('لَمْ', H('suk')),
    M('يَلِدْ', PA('sukun','jazm'), hidF('هُوَ','Lui')),
    M('وَلَمْ', [['وَ',H('fat')],['لَمْ',H('suk')]]),
    M('يُولَدْ', PP('sukun','jazm'), hidN('هُوَ','Lui'))]},
  {ref:'55:41', tr:'Les criminels seront reconnus à leurs marques…', words:[
    M('يُعْرَفُ', PP('damma')),
    M('الْمُجْرِمُونَ', N8('waw'), ['Pluriel masculin régulier. Le verbe, lui, reste au singulier.','لِأَنَّهُ جَمْعُ مُذَكَّرٍ سَالِمٌ.']),
    M('بِسِيمَاهُمْ', [['بِـ',H('kas')],['سِيمَا',O(U('majr','jarr','kasraq'))],['ـهُمْ',O(X('mdf','jarr','suk'))]])]},
  {ref:'86:5', tr:'Que l’homme regarde donc de quoi il a été créé.', words:[
    M('فَلْيَنْظُرِ', [['فَـ',H('fat')],['لْـ',H('suk'),['C’est le ل qui donne un ordre.','وَهِيَ لَامُ الْأَمْرِ.']],['يَنْظُرِ',PA('sukun','jazm'),['Sa kasra ne sert qu’à la liaison.','وَحُرِّكَ بِالْكَسْرِ لِالْتِقَاءِ السَّاكِنَيْنِ.']]]),
    M('الْإِنْسَانُ', F('damma'), ['Verbe actif : c’est lui qui regarde.','لِأَنَّ فِعْلَهُ مَعْلُومٌ.']),
    M('مِمَّ', [['مِـ',H('suk'),['C’est مِنْ, fondu dans le mot suivant.','وَأَصْلُهَا «مِنْ».']],['ـمَّ',O(X('majr','jarr','suk')),['C’est مَا, « quoi ? » ; son alif est tombé.','وَهِيَ «مَا» الِاسْتِفْهَامِيَّةُ، حُذِفَتْ أَلِفُهَا.']]]),
    M('خُلِقَ', VP('fat'), hidN('هُوَ','lui, l’homme'))]},
  {ref:'100:9', tr:'Ne sait-il donc pas ? Quand ce qui est dans les tombes sera bouleversé…', words:[
    M('أَفَلَا', [['أَ',H('fat')],['فَـ',H('fat')],['ـلَا',H('suk')]]),
    M('يَعْلَمُ', PA('damma'), hidF('هُوَ','lui')),
    M('إِذَا', O(X('zar','nasb','suk'))),
    M('بُعْثِرَ', VP('fat')),
    M('مَا', NM('suk'), ['C’est le relatif « ce qui ».','وَهُوَ اسْمٌ مَوْصُولٌ.']),
    M('فِي', H('suk')),
    M('الْقُبُورِ', O(U('majr','jarr','kasra')))]},
  {ref:'98:5', tr:'Il ne leur a été ordonné que d’adorer Allah…', words:[
    M('وَمَا', [['وَ',H('fat')],['مَا',H('suk'),['C’est la négation.','وَهِيَ نَافِيَةٌ.']]]),
    M('أُمِرُوا', [['أُمِرُـ',VP('dam')],['ـوا',NP('suk'),['Ils ont reçu l’ordre : ce sont eux les remplaçants.','وَهِيَ وَاوُ الْجَمَاعَةِ.']]]),
    M('إِلَّا', H('suk')),
    M('لِيَعْبُدُوا', [['لِـ',H('kas')],['يَعْبُدُ',PA('nonun','nasb')],['ـوا',FP('suk'),['Même و, mais le verbe est actif : il est فَاعِلٌ.','لِأَنَّ الْفِعْلَ مَعْلُومٌ.']]]),
    M('اللَّهَ', MF('fatha'))]},
  {ref:'16:20', tr:'… ils ne créent rien, alors qu’eux-mêmes sont créés.', words:[
    M('لَا', H('suk')),
    M('يَخْلُقُونَ', [['يَخْلُقُونَ',PA('nun')],['ـو',FP('suk'),WAW]]),
    M('شَيْئًا', MF('fatha')),
    M('وَهُمْ', [['وَ',H('fat')],['هُمْ',O(X('mub','raf','suk')),['Il est avant le verbe : ce n’est pas le remplaçant.','وَلَيْسَ نَائِبَ فَاعِلٍ لِأَنَّهُ قَبْلَ الْفِعْلِ.']]]),
    M('يُخْلَقُونَ', [['يُخْلَقُونَ',PP('nun')],['ـو',NP('suk'),WAW]])]},
  {ref:'6:14', tr:'… c’est Lui qui nourrit et Il n’est pas nourri.', words:[
    M('وَهُوَ', [['وَ',H('fat')],['هُوَ',O(X('mub','raf','fat'))]]),
    M('يُطْعِمُ', PA('damma'), ['Kasra avant la dernière lettre : il est actif, malgré sa ḍamma au début. '+hidF('هُوَ','Lui')[0], hidF('هُوَ','')[1]]),
    M('وَلَا', [['وَ',H('fat')],['لَا',H('suk')]]),
    M('يُطْعَمُ', PP('damma'), ['Fatḥa avant la dernière lettre : il est passif. '+hidN('هُوَ','Lui')[0], hidN('هُوَ','')[1]])]},
  {ref:'19:33', tr:'Et que la paix soit sur moi le jour où je suis né, le jour où je mourrai et le jour où je serai ressuscité vivant.', words:[
    M('وَالسَّلَامُ', [['وَ',H('fat')],['السَّلَامُ',O(U('mub','raf','damma'))]]),
    M('عَلَيَّ', [['عَلَيْـ',H('suk')],['ـيَ',O(X('pron','jarr','fat'))]]),
    M('يَوْمَ', O(U('zar','nasb','fatha'))),
    M('وُلِدْتُ', [['وُلِدْ',VP('suk')],['تُ',NP('dam'),['« Je » : celui qui est né.','وَهِيَ ضَمِيرُ الْمُتَكَلِّمِ.']]]),
    M('وَيَوْمَ', [['وَ',H('fat')],['يَوْمَ',O(U('atf','nasb','fatha')),['Relié au premier يَوْمَ, il en prend l’état. Lui aussi dit quand.','عَلَى «يَوْمَ» الْأَوَّلِ.']]]),
    M('أَمُوتُ', PA('damma'), hidF('أَنَا','moi')),
    M('وَيَوْمَ', [['وَ',H('fat')],['يَوْمَ',O(U('atf','nasb','fatha')),['Relié lui aussi au premier يَوْمَ.','عَلَى «يَوْمَ» الْأَوَّلِ أَيْضًا.']]]),
    M('أُبْعَثُ', PP('damma'), hidN('أَنَا','moi')),
    M('حَيًّا', O(U('hal','nasb','fatha')))]},
  {ref:'88:17', tr:'Ne regardent-ils donc pas les chameaux, comment ils ont été créés ?', words:[
    M('أَفَلَا', [['أَ',H('fat')],['فَـ',H('fat')],['ـلَا',H('suk')]]),
    M('يَنْظُرُونَ', [['يَنْظُرُونَ',PA('nun')],['ـو',FP('suk'),WAW]]),
    M('إِلَى', H('suk')),
    M('الْإِبِلِ', O(U('majr','jarr','kasra'))),
    M('كَيْفَ', O(X('hal','nasb','fat')), ['C’est le nom interrogatif « comment ? ».','وَهُوَ اسْمُ اسْتِفْهَامٍ.']),
    M('خُلِقَتْ', [['خُلِقَـ',VP('fat'),hidN('هِيَ','eux, les chameaux')],['ـتْ',H('suk'),TA]])]},
  {ref:'8:31', tr:'Et quand Nos versets leur sont récités…', words:[
    M('وَإِذَا', [['وَ',H('fat')],['إِذَا',O(X('zar','nasb','suk'))]]),
    M('تُتْلَىٰ', PP('dammaq')),
    M('عَلَيْهِمْ', [['عَلَيْـ',H('suk')],['ـهِمْ',O(X('pron','jarr','suk'))]]),
    M('آيَاتُنَا', [['آيَاتُـ',N8('damma'),['Qu’est-ce qui est récité ? Nos versets.','وَأَصْلُهُ مَفْعُولٌ بِهِ.']],['ـنَا',O(X('mdf','jarr','suk'))]])]},
  {ref:'11:44', tr:'Et l’eau fut absorbée, et l’ordre fut accompli.', words:[
    M('وَغِيضَ', [['وَ',H('fat')],['غِيضَ',VP('fat'),['Verbe à lettre faible au milieu : on entend « î » à la place de la ḍamma.','وَهُوَ مُعْتَلُّ الْوَسَطِ.']]]),
    M('الْمَاءُ', N8('damma')),
    M('وَقُضِيَ', [['وَ',H('fat')],['قُضِيَ',VP('fat')]]),
    M('الْأَمْرُ', N8('damma'))]}
];

/* ---------- 5. Exercices ---------- */
const C8 = (set,ref,pre,hl,post,a,fr,arr) => ({k:'choice', set, ref, pre, hl, post, a, why:{fr,ar:arr}});
const T8 = (ref, words, a, qf, qa, wf, wa) => ({k:'tap', ref, words, a, q:{fr:qf, ar:qa}, why:{fr:wf, ar:wa}});
/* La bonne réponse en premier : l'ordre est mélangé à l'affichage. */
const S8 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w8 = t => `<span class="ar" lang="ar">${t}</span>`;
const TAPQ = ['Touche le <b>نَائِبُ الْفَاعِلِ</b>.','الْمِسْ <b>نَائِبَ الْفَاعِلِ</b>.'];
L8.Q = [
  C8('voix','96:2','','خَلَقَ',' الْإِنْسَانَ مِنْ عَلَقٍ','vact','Fatḥa sur la première lettre : « Il a créé ».','أَوَّلُهُ مَفْتُوحٌ.'),
  C8('voix','4:28','وَ','خُلِقَ',' الْإِنْسَانُ ضَعِيفًا','vpas','Ḍamma, puis kasra : « a été créé ».','ضُمَّ أَوَّلُهُ وَكُسِرَ مَا قَبْلَ آخِرِهِ.'),
  C8('voix','55:41','','يُعْرَفُ',' الْمُجْرِمُونَ بِسِيمَاهُمْ','vpas','مُضَارِعٌ : ḍamma, puis fatḥa. « Ils seront reconnus ».','ضُمَّ أَوَّلُهُ وَفُتِحَ مَا قَبْلَ آخِرِهِ.'),
  C8('voix','6:14','وَهُوَ ','يُطْعِمُ',' وَلَا يُطْعَمُ','vact','Piège ! La ḍamma du début ne suffit pas. Avant la dernière lettre, il y a une kasra : « Il nourrit ».','مَا قَبْلَ آخِرِهِ مَكْسُورٌ، فَهُوَ مَعْلُومٌ.'),
  C8('voix','9:111','فَيَقْتُلُونَ وَ','يُقْتَلُونَ','','vpas','« Ils tuent, et ils sont tués » : يَقْتُلُونَ est actif, يُقْتَلُونَ est passif.','ضُمَّ أَوَّلُهُ وَفُتِحَ مَا قَبْلَ آخِرِهِ.'),
  C8('voix','11:44','وَ','غِيضَ',' الْمَاءُ وَقُضِيَ الْأَمْرُ','vpas','Verbe à lettre faible au milieu : son passif s’entend « î ». « L’eau fut absorbée ».','مُعْتَلُّ الْوَسَطِ مَبْنِيٌّ لِلْمَجْهُولِ.'),
  C8('role','21:37','خُلِقَ ','الْإِنْسَانُ',' مِنْ عَجَلٍ','naib','Verbe passif, mot au رَفْعٌ : c’est le remplaçant.','لِأَنَّ الْفِعْلَ مَبْنِيٌّ لِلْمَجْهُولِ.'),
  C8('role','96:2','خَلَقَ ','الْإِنْسَانَ',' مِنْ عَلَقٍ','mafb','Verbe actif, et le mot porte une fatḥa : il reste complément.','مَفْعُولٌ بِهِ مَنْصُوبٌ.'),
  C8('role','99:3','وَقَالَ ','الْإِنْسَانُ',' مَا لَهَا','fail','Verbe actif : c’est l’homme qui parle.','فَاعِلٌ، لِأَنَّ الْفِعْلَ مَعْلُومٌ.'),
  C8('role','86:5','فَلْيَنْظُرِ ','الْإِنْسَانُ',' مِمَّ خُلِقَ','fail','Il est sujet de « regarder », verbe actif. خُلِقَ a son propre remplaçant, caché.','فَاعِلُ «يَنْظُرِ».'),
  C8('role','30:2','غُلِبَتِ ','الرُّومُ','','naib','« Les Romains ont été vaincus » : on ne dit pas ici par qui.','نَائِبُ فَاعِلٍ مَرْفُوعٌ.'),
  C8('role','2:183','كُتِبَ عَلَيْكُمُ ','الصِّيَامُ','','naib','Qu’est-ce qui a été prescrit ? Le jeûne. عَلَيْكُمُ s’est glissé entre les deux.','نَائِبُ فَاعِلٍ مَفْصُولٌ عَنْ فِعْلِهِ.'),
  C8('role','100:10','وَحُصِّلَ ','مَا',' فِي الصُّدُورِ','naib','« Ce qui est dans les poitrines sera dévoilé ». Mot figé : فِي مَحَلِّ رَفْعٍ.','اسْمٌ مَوْصُولٌ فِي مَحَلِّ رَفْعٍ.'),
  C8('role','98:5','وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا ','اللَّهَ','','mafb','« Adorer » est actif, son sujet est le و. La fatḥa montre le complément.','مَفْعُولٌ بِهِ لِلْفِعْلِ «يَعْبُدُوا».'),
  C8('role','16:98','فَإِذَا قَرَأْتَ ','الْقُرْآنَ','','mafb','« Quand tu lis » : le sujet est le تَ. Compare avec قُرِئَ الْقُرْآنُ (7:204).','مَفْعُولٌ بِهِ، وَالْفَاعِلُ التَّاءُ.'),
  C8('nsorte','26:90','وَ','أُزْلِفَتِ',' الْجَنَّةُ لِلْمُتَّقِينَ','nzah','Qu’est-ce qui a été rapproché ? الْجَنَّةُ, le Paradis, écrit juste après.','نَائِبُ الْفَاعِلِ «الْجَنَّةُ».'),
  C8('nsorte','39:12','وَ','أُمِرْتُ',' لِأَنْ أَكُونَ أَوَّلَ الْمُسْلِمِينَ','nmut','« J’ai reçu l’ordre » : le تُ.','نَائِبُ الْفَاعِلِ التَّاءُ.'),
  C8('nsorte','19:33','وَيَوْمَ ','أُبْعَثُ',' حَيًّا','nmus','Le أُ du début fait comprendre أَنَا, « moi ». حَيًّا est au نَصْبٌ, ce n’est donc pas lui.','تَقْدِيرُهُ «أَنَا».'),
  C8('nsorte','3:169','الَّذِينَ ','قُتِلُوا',' فِي سَبِيلِ اللَّهِ','nmut','Le و, « ils » : ceux qui ont été tués.','نَائِبُ الْفَاعِلِ وَاوُ الْجَمَاعَةِ.'),
  C8('nsorte','81:9','بِأَيِّ ذَنْبٍ ','قُتِلَتْ','','nmus','Piège ! Le تْ est une particule du féminin, pas un pronom. Le remplaçant est caché : هِيَ, la fillette enterrée vivante.','التَّاءُ حَرْفٌ، وَنَائِبُ الْفَاعِلِ تَقْدِيرُهُ «هِيَ».'),
  C8('nsorte','112:3','لَمْ يَلِدْ وَلَمْ ','يُولَدْ','','nmus','Aucun nom après, aucun pronom à la fin : le remplaçant caché est هُوَ, « Lui ».','تَقْدِيرُهُ «هُوَ».'),
  T8('8:2',['إِذَا','ذُكِرَ','اللَّهُ','وَجِلَتْ','قُلُوبُهُمْ'],2,...TAPQ,'« Quand Allah est mentionné » : ذُكِرَ est passif. قُلُوبُ est فَاعِلٌ : les cœurs frémissent, verbe actif.','«اللَّهُ» نَائِبُ فَاعِلِ «ذُكِرَ»، وَ«قُلُوبُ» فَاعِلُ «وَجِلَتْ».'),
  T8('69:14',['وَحُمِلَتِ','الْأَرْضُ','وَالْجِبَالُ'],1,...TAPQ,'Qu’est-ce qui sera soulevé ? La terre. Les montagnes lui sont coordonnées par وَ et prennent le même état.','«الْأَرْضُ» نَائِبُ فَاعِلٍ، وَ«الْجِبَالُ» مَعْطُوفٌ عَلَيْهِ.'),
  T8('86:9',['يَوْمَ','تُبْلَى','السَّرَائِرُ'],2,...TAPQ,'Qu’est-ce qui sera mis à l’épreuve ? Les secrets.','«السَّرَائِرُ» نَائِبُ فَاعِلٍ مَرْفُوعٌ بِالضَّمَّةِ.'),
  T8('28:78',['وَلَا','يُسْأَلُ','عَنْ','ذُنُوبِهِمُ','الْمُجْرِمُونَ'],4,...TAPQ,'Qui n’est pas interrogé ? Les criminels. Signe du رَفْعٌ : le و.','«الْمُجْرِمُونَ» مَرْفُوعٌ بِالْوَاوِ.'),
  T8('19:33',['يَوْمَ','وُلِدْتُ','وَيَوْمَ','أَمُوتُ','وَيَوْمَ','أُبْعَثُ','حَيًّا'],3,'Trois verbes. Touche le seul qui est <b>actif</b>.','فِي الْآيَةِ ثَلَاثَةُ أَفْعَالٍ. الْمِسِ الْمَبْنِيَّ <b>لِلْمَعْلُومِ</b>.','أَمُوتُ commence par une fatḥa. وُلِدْتُ et أُبْعَثُ commencent par une ḍamma et sont passifs.','«أَمُوتُ» مَفْتُوحُ الْأَوَّلِ.'),
  T8('21:23',['لَا','يُسْأَلُ','عَمَّا','يَفْعَلُ','وَهُمْ','يُسْأَلُونَ'],[1,5],'Deux verbes sont <b>passifs</b>. Touche l’un des deux.','فِي الْآيَةِ فِعْلَانِ <b>مَبْنِيَّانِ لِلْمَجْهُولِ</b>. الْمِسْ أَحَدَهُمَا.','يُسْأَلُ et يُسْأَلُونَ : ḍamma, puis fatḥa. يَفْعَلُ, « Il fait », est actif.','«يُسْأَلُ» وَ«يُسْأَلُونَ» مَجْهُولَانِ، وَ«يَفْعَلُ» مَعْلُومٌ.'),
  S8('21:37',`Quel est le passif de ${w8('خَلَقَ')} ?`,'كَيْفَ يُبْنَى «خَلَقَ» لِلْمَجْهُولِ؟',
    [['خُلِقَ','',''],['خُلَقَ','',''],['خَلِقَ','','']],'Passé : ḍamma sur la première lettre, kasra sur l’avant-dernière.','يُضَمُّ أَوَّلُهُ وَيُكْسَرُ مَا قَبْلَ آخِرِهِ.'),
  S8('55:41',`Quel est le passif de ${w8('يَعْرِفُ')} ?`,'كَيْفَ يُبْنَى «يَعْرِفُ» لِلْمَجْهُولِ؟',
    [['يُعْرَفُ','',''],['يُعْرِفُ','',''],['يَعْرَفُ','','']],'مُضَارِعٌ : ḍamma sur la première lettre, fatḥa sur l’avant-dernière.','يُضَمُّ أَوَّلُهُ وَيُفْتَحُ مَا قَبْلَ آخِرِهِ.'),
  S8('4:28',`Dans ${w8('وَخُلِقَ الْإِنْسَانُ')}, qu’est-ce qui n’est pas nommé ?`,'مَا الَّذِي حُذِفَ فِي «وَخُلِقَ الْإِنْسَانُ»؟',
    [['الْفَاعِلُ','le sujet, celui qui crée',''],['الْمَفْعُولُ بِهِ','le complément, celui qui est créé',''],['الْفِعْلُ','le verbe','']],'Le Créateur n’est pas nommé dans la phrase. L’ancien complément a pris la place du sujet.','حُذِفَ الْفَاعِلُ وَنَابَ عَنْهُ الْمَفْعُولُ بِهِ.'),
  S8('55:41',`Quelle est la formule de ${w8('الْمُجْرِمُونَ')} dans ${w8('يُعْرَفُ الْمُجْرِمُونَ')} ?`,'مَا إِعْرَابُ «الْمُجْرِمُونَ» فِي «يُعْرَفُ الْمُجْرِمُونَ»؟',
    [[phrase(N8('waw')),'',''],[phrase(F('waw')),'',''],[phrase(N8('damma')),'','']],'Verbe passif, donc نَائِبُ فَاعِلٍ. Pluriel masculin régulier, donc le و.','نَائِبُ فَاعِلٍ، وَهُوَ جَمْعُ مُذَكَّرٍ سَالِمٌ.'),
  S8('100:9',`Quelle est la formule de ${w8('مَا')} dans ${w8('بُعْثِرَ مَا فِي الْقُبُورِ')} ?`,'مَا إِعْرَابُ «مَا» فِي «بُعْثِرَ مَا فِي الْقُبُورِ»؟',
    [[phrase(NM('suk')),'',''],[phrase(X('maf','nasb','suk')),'',''],['حَرْفٌ، مَبْنِيٌّ عَلَى السُّكُونِ، لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ.','','']],'مَا est ici un nom, « ce qui ». Figé, il est en position de رَفْعٌ.','اسْمٌ مَوْصُولٌ مَبْنِيٌّ.'),
  S8('98:5',`Dans ${w8('أُمِرُوا')}, quelle est la formule du ${w8('و')} ?`,'مَا إِعْرَابُ الْوَاوِ فِي «أُمِرُوا»؟',
    [[phrase(NP('suk')),'',''],[phrase(FP('suk')),'',''],[phrase(X('maf','nasb','suk')),'','']],'Ils n’ordonnent pas, ils reçoivent l’ordre : le verbe est passif.','نَائِبُ فَاعِلٍ، لِأَنَّ الْفِعْلَ مَجْهُولٌ.'),
  S8('16:20',`Dans ${w8('وَهُمْ يُخْلَقُونَ')}, où est le ${w8('نَائِبُ الْفَاعِلِ')} ?`,'أَيْنَ نَائِبُ الْفَاعِلِ فِي «وَهُمْ يُخْلَقُونَ»؟',
    [['الْوَاوُ','le و du verbe',''],['هُمْ','le pronom placé avant',''],['ضَمِيرٌ مُسْتَتِرٌ','il est caché','']],'هُمْ est avant le verbe : il ouvre la phrase nominale. Le remplaçant vient toujours après son verbe.','«هُمْ» مُبْتَدَأٌ، وَنَائِبُ الْفَاعِلِ لَا يَتَقَدَّمُ عَلَى فِعْلِهِ.'),
  S8('88:18',`Dans ${w8('وَإِلَى السَّمَاءِ كَيْفَ رُفِعَتْ')}, quel est le ${w8('نَائِبُ الْفَاعِلِ')} ?`,'مَا نَائِبُ الْفَاعِلِ فِي «وَإِلَى السَّمَاءِ كَيْفَ رُفِعَتْ»؟',
    [['ضَمِيرٌ مُسْتَتِرٌ: هِيَ','un pronom caché, « elle »',''],['التَّاءُ','le ت du verbe',''],['السَّمَاءِ','le nom, « le ciel »','']],'السَّمَاءِ est au جَرٌّ, avant le verbe, et le ت est une particule. Le pronom caché هِيَ renvoie au ciel, féminin ici en arabe.','تَقْدِيرُهُ «هِيَ» يَعُودُ عَلَى السَّمَاءِ.')
];
L8.ui.quiz = newQuiz(L8.Q.length);

/* ---------- 6. Fiche ---------- */
L8.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="card"><p style="margin:0">${T(`<b>${ar('نَائِبُ الْفَاعِلِ')}</b> : l’ancien complément, qui prend la place du sujet quand on tait celui-ci et que le verbe passe au passif. Il est toujours au ${ar('رَفْعٌ')}.`,
    '<b>نَائِبُ الْفَاعِلِ</b>: اسْمٌ مَرْفُوعٌ أَصْلُهُ مَفْعُولٌ بِهِ، حُذِفَ فَاعِلُهُ وَبُنِيَ فِعْلُهُ لِلْمَجْهُولِ.')}</p></div>
  <div class="tbl-wrap" style="margin-top:12px"><table>
    <thead><tr><th>${T('Le verbe','الْفِعْلُ')}</th><th>${T('Ses deux voyelles','حَرَكَتَاهُ')}</th><th>${T('Dans le Coran','مِنَ الْقُرْآنِ')}</th></tr></thead>
    <tbody>
      ${[['الْمَاضِي','au passé','ضَمُّ أَوَّلِهِ وَكَسْرُ مَا قَبْلَ آخِرِهِ','ḍamma, puis kasra',['خُلِقَ الْإِنْسَانُ','21:37']],
         ['الْمُضَارِعُ','au مُضَارِعٌ','ضَمُّ أَوَّلِهِ وَفَتْحُ مَا قَبْلَ آخِرِهِ','ḍamma, puis fatḥa',['يُعْرَفُ الْمُجْرِمُونَ','55:41']]]
        .map(r=>`<tr class="nak"><td class="fam">${ar(r[0])}${T(`<small>${r[1]}</small>`,'')}</td><td>${ar(r[2])}${T(`<small>${r[3]}</small>`,'')}</td><td>${ar(r[4][0])}<small>${AN(r[4][1])}</small></td></tr>`).join('')}
    </tbody>
  </table></div>
  <div class="tbl-wrap" style="margin-top:12px"><table>
    <thead><tr><th>${T('Le remplaçant est…','نَائِبُ الْفَاعِلِ')}</th><th>${T('Sa formule','إِعْرَابُهُ')}</th><th>${T('Dans le Coran','مِنَ الْقُرْآنِ')}</th></tr></thead>
    <tbody>
      ${[['raf','اسْمٌ مُعْرَبٌ','un nom déclinable','نَائِبُ فَاعِلٍ، مَرْفُوعٌ، وَعَلَامَةُ رَفْعِهِ …',['كُتِبَ عَلَيْكُمُ الصِّيَامُ','2:183']],
         ['raf','اسْمٌ مَبْنِيٌّ','un nom figé','نَائِبُ فَاعِلٍ، فِي مَحَلِّ رَفْعٍ، مَبْنِيٌّ عَلَى …',['بُعْثِرَ مَا فِي الْقُبُورِ','100:9']],
         ['mar','ضَمِيرٌ مُتَّصِلٌ','un pronom collé','نَائِبُ فَاعِلٍ، فِي مَحَلِّ رَفْعٍ، مَبْنِيٌّ عَلَى …',['وَمَا أُمِرُوا','98:5']],
         ['mab','ضَمِيرٌ مُسْتَتِرٌ','un pronom caché','ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ» أَوْ «هِيَ» …',['مِمَّ خُلِقَ','86:5']]]
        .map(r=>`<tr class="${r[0]}"><td class="fam">${ar(r[1])}${T(`<small>${r[2]}</small>`,'')}</td><td>${ar(r[3])}</td><td>${ar(r[4][0])}<small>${AN(r[4][1])}</small></td></tr>`).join('')}
    </tbody>
  </table></div>
  <div class="note">${T(`Trois pièges. <b>1.</b> Une ḍamma au début ne suffit pas : ${ar('يُطْعِمُ')} est actif, ${ar('يُطْعَمُ')} est passif. <b>2.</b> Le ${ar('تْ')} du féminin n’est pas un remplaçant. <b>3.</b> Un nom placé avant le verbe non plus.`,
                         'اِنْتَبِهْ: <b>١.</b> ضَمُّ الْأَوَّلِ وَحْدَهُ لَا يَكْفِي: «يُطْعِمُ» مَعْلُومٌ وَ«يُطْعَمُ» مَجْهُولٌ. <b>٢.</b> تَاءُ التَّأْنِيثِ حَرْفٌ لَا نَائِبُ فَاعِلٍ. <b>٣.</b> لَا يَتَقَدَّمُ نَائِبُ الْفَاعِلِ عَلَى فِعْلِهِ.')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Lis les deux voyelles du verbe ; s’il est passif, demande « qui, ou quoi, a été… ? », et mets la réponse au رَفْعٌ.',
        'انْظُرْ إِلَى حَرَكَتَيِ الْفِعْلِ، فَإِنْ كَانَ مَجْهُولًا فَاسْأَلْ: مَا الَّذِي وَقَعَ عَلَيْهِ الْفِعْلُ؟ فَالْجَوَابُ نَائِبُ الْفَاعِلِ، وَهُوَ مَرْفُوعٌ.')}
  </div>
  ${finishBlock(L8)}
  ${nextBlock(8)}`;

registerLesson(L8);
})();
