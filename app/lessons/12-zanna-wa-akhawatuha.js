/* lessons/12-zanna-wa-akhawatuha.js
   Leçon 12 — ظَنَّ وَأَخَوَاتُهَا (livre p. 22 · PDF p. 37, sous la partie sur لَا)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre donne : les trois sens et leurs verbes, l'effet (deux compléments au نَصْبٌ), l'analyse du verbe selon son temps,
   et la règle du sujet, que le verbe prend d'abord. Les formes et les signes des compléments, وَجَدَ, les verbes jumeaux
   à un seul complément et أَنَّ à la place des deux compléments sont des ajouts. */
(function(){
const L12 = { id:'l12', idx:11, title:{fr:'Zanna et ses sœurs', ar:'ظَنَّ وَأَخَوَاتُهَا'}, titleAr:'ظَنَّ وَأَخَوَاتُهَا',
  labName:{fr:'Zanna', ar:'دُخُولُ ظَنَّ'},
  corpus:false, // analyse pas encore comparée au Quranic Arabic Corpus
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{m:0, w:0, n:0, bad:null, st:{}, x:0, ok:false, la:{}} } };
const {Q, U, X, phrase, line, CARDS} = IRAB;

/* Raccourcis. ZV verbe de la famille ; FU, FX son sujet (nom déclinable, mot figé) ; M1, MX le premier complément ;
   M2 le second. O : tout autre mot ; H : particule ;
   K : mot qui appartient au second complément. */
const as = (c, o) => Object.assign({}, o, {c});
const ZV = o => as('znr', o);
const FU = g => as('fail', U('fail','raf',g)), FX = b => as('fail', X('fail','raf',b));
const M1 = g => as('zm1', U('maf1','nasb',g)), MX = b => as('zm1', X('maf1','nasb',b));
const M2 = g => as('zm2', U('maf2','nasb',g));
const O = o => as('reste', o), H = b => O(Q('harf', b)), K = o => as('zm2', o);

/* ---------- 1. Carte ---------- */
L12.schema = {
  h1:{fr:'La carte : un verbe change les deux piliers', ar:'الْخَرِيطَةُ: ظَنَّ وَأَخَوَاتُهَا'},
  prof:{fr:'كَانَ changeait le second pilier, إِنَّ le premier. Voici la dernière famille : des verbes comme « penser », « savoir » ou « transformer en », qui mettent les deux piliers au نَصْبٌ.',
        ar:'«كَانَ» تَنْصِبُ الثَّانِيَ، وَ«إِنَّ» تَنْصِبُ الْأَوَّلَ، وَ<b>«ظَنَّ»</b> وَأَخَوَاتُهَا تَنْصِبُ الرُّكْنَيْنِ مَعًا.'}
};
L12.tree = N('ظَنَّ وَأَخَوَاتُهَا','des verbes à deux compléments','',I('Beaucoup de verbes, rangés sous trois sens. Tous entrent sur une phrase nominale.','أَفْعَالٌ كَثِيرَةٌ تَدْخُلُ عَلَى الْمُبْتَدَإِ وَالْخَبَرِ، وَتَرْجِعُ إِلَى ثَلَاثَةِ مَعَانٍ.'),null,[
  N('عَمَلُهَا','leur effet','nasb',I('Les deux piliers deviennent deux compléments du verbe, tous deux au نَصْبٌ.','تَنْصِبُ الْمُبْتَدَأَ وَالْخَبَرَ مَفْعُولَيْنِ لَهَا.'),null,[
    N('الْمُبْتَدَأُ: مَفْعُولٌ بِهِ أَوَّلُ','l’ancien مُبْتَدَأٌ','nasb',I('Celui dont on parle devient le premier complément.','يَصِيرُ الْمُبْتَدَأُ مَفْعُولًا بِهِ أَوَّلَ.'),null,[
      N('اسْمٌ ظَاهِرٌ','un nom visible',null,null,[['وَمَا أَظُنُّ السَّاعَةَ قَائِمَةً','18:36']]),
      N('ضَمِيرٌ مُتَّصِلٌ','un pronom collé',null,null,[['وَتَحْسَبُهُمْ أَيْقَاظًا','18:18']])
    ]),
    N('الْخَبَرُ: مَفْعُولٌ بِهِ ثَانٍ','l’ancien خَبَرٌ','mar',I('Ce qu’on en dit devient le second complément. Il garde les formes de la leçon 9.','يَصِيرُ الْخَبَرُ مَفْعُولًا بِهِ ثَانِيًا، وَيَبْقَى عَلَى أَنْوَاعِهِ.'),null,[
      N('مُفْرَدٌ','un seul nom',null,null,[['وَجَعَلْنَا النَّهَارَ مَعَاشًا','78:11']]),
      N('شِبْهُ جُمْلَةٍ','une quasi-phrase',null,null,[['فَجَعَلَهُمْ كَعَصْفٍ مَأْكُولٍ','105:5']]),
      N('جُمْلَةٌ','une phrase entière',null,null,[['وَجَعَلْنَا الْأَنْهَارَ تَجْرِي مِنْ تَحْتِهِمْ','6:6']])
    ])
  ]),
  N('مَعَانِيهَا','leurs trois sens','fiil',I('L’effet est le même. On les range par leur sens.','عَمَلُهَا وَاحِدٌ، وَمَعَانِيهَا ثَلَاثَةٌ.'),null,[
    N('بِمَعْنَى «ظَنَّ»','penser, croire',null,null,null,[
      N('ظَنَّ','penser',null,null,[['وَمَا أَظُنُّ السَّاعَةَ قَائِمَةً','18:36']]),
      N('حَسِبَ','croire, prendre pour',null,null,[['تَحْسَبُهَا جَامِدَةً','27:88']]),
      N('خَالَ','s’imaginer',null,I('« Je me suis imaginé la porte ouverte ». Exemple hors Coran : ce verbe n’y figure pas.','مِثَالٌ مِنْ غَيْرِ الْقُرْآنِ، وَلَمْ يَرِدْ هَذَا الْفِعْلُ فِيهِ.'),[['خِلْتُ الْبَابَ مَفْتُوحًا']])
    ]),
    N('بِمَعْنَى «عَلِمَ»','savoir, constater',null,null,null,[
      N('عَلِمَ','savoir',null,null,[['عَلِمْتُمُوهُنَّ مُؤْمِنَاتٍ','60:10']]),
      N('رَأَى','voir par l’esprit',null,I('Pas avec les yeux : « juger, savoir ».','رُؤْيَةُ الْقَلْبِ لَا رُؤْيَةُ الْعَيْنِ.'),[['وَنَرَاهُ قَرِيبًا','70:7']]),
      N('عَدَّ','compter pour',null,null,[['نَعُدُّهُمْ مِنَ الْأَشْرَارِ','38:62']]),
      N('أَلْفَى','trouver',null,null,[['أَلْفَوْا آبَاءَهُمْ ضَالِّينَ','37:69']])
    ]),
    N('بِمَعْنَى «صَيَّرَ»','transformer en',null,null,null,[
      N('صَيَّرَ','rendre, transformer',null,I('« Le menuisier a transformé le bois en porte ». Exemple hors Coran : ce verbe n’y figure pas.','مِثَالٌ مِنْ غَيْرِ الْقُرْآنِ، وَلَمْ يَرِدْ هَذَا الْفِعْلُ فِيهِ.'),[['صَيَّرَ النَّجَّارُ الْخَشَبَ بَابًا']]),
      N('جَعَلَ','faire de',null,null,[['وَجَعَلَ الشَّمْسَ سِرَاجًا','71:16']]),
      N('اتَّخَذَ','prendre pour',null,null,[['وَاتَّخَذَ اللَّهُ إِبْرَاهِيمَ خَلِيلًا','4:125']]),
      N('تَخِذَ','prendre pour (rare)',null,I('« Je l’ai pris pour ami ». Même sens que اتَّخَذَ. Exemple hors Coran.','مِثْلُ «اتَّخَذَ» فِي الْمَعْنَى، وَالْمِثَالُ مِنْ غَيْرِ الْقُرْآنِ.'),[['تَخِذْتُهُ صَدِيقًا']])
    ])
  ]),
  N('إِعْرَابُهَا هِيَ','l’analyse du verbe','mab',I('Ce sont des verbes ordinaires : on les analyse selon leur temps.','تُعْرَبُ إِعْرَابَ الْأَفْعَالِ بِحَسَبِ زَمَنِهَا.'),null,[
    N('مَاضٍ','passé',null,null,[['وَجَعَلْنَا اللَّيْلَ لِبَاسًا','78:10']]),
    N('مُضَارِعٌ','inaccompli',null,null,[['يَحْسَبُهُ الظَّمْآنُ مَاءً','24:39']]),
    N('أَمْرٌ','impératif',null,null,[['فَاتَّخِذْهُ وَكِيلًا','73:9']])
  ]),
  N('فَاعِلُهَا أَوَّلًا','d’abord son sujet','raf',I('Le verbe prend son sujet, puis seulement ses deux compléments. C’est ce qui le sépare de كَانَ.','لَا تَدْخُلُ عَلَى الْمُبْتَدَإِ وَالْخَبَرِ إِلَّا بَعْدَ أَنْ تَأْخُذَ فَاعِلَهَا.'),null,[
    N('اسْمٌ ظَاهِرٌ','un nom visible',null,I('الْجَاهِلُ est le sujet.','الْفَاعِلُ: «الْجَاهِلُ».'),[['يَحْسَبُهُمُ الْجَاهِلُ أَغْنِيَاءَ','2:273']]),
    N('ضَمِيرٌ مُتَّصِلٌ','un pronom collé',null,I('ـنَا est le sujet.','الْفَاعِلُ: «نَا».'),[['وَجَعَلْنَا نَوْمَكُمْ سُبَاتًا','78:9']]),
    N('ضَمِيرٌ مُسْتَتِرٌ','un pronom caché',null,I('Le sujet est caché : هُوَ.','الْفَاعِلُ مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ».'),[['وَجَعَلَ الشَّمْسَ سِرَاجًا','71:16']])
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
/* Les verbes du livre, par sens : [couleur, sens fr, sens ar, verbes] */
const SENS = [['fiil','Penser, croire','بِمَعْنَى «ظَنَّ»',['ظَنَّ','حَسِبَ','خَالَ']],['raf','Savoir, constater','بِمَعْنَى «عَلِمَ»',['عَلِمَ','رَأَى','عَدَّ','أَلْفَى']],['nak','Transformer en','بِمَعْنَى «صَيَّرَ»',['صَيَّرَ','جَعَلَ','اتَّخَذَ','تَخِذَ']]];
const CHIPS = () => `<div class="card">${SENS.map((s,i)=>`<p style="margin:${i?'8px':'0'} 0 0"><b>${T(s[1],s[2])}</b><br>${s[3].map(v=>`<span class="chip ${s[0]}">${ar(v)}</span>`).join(' ')}</p>`).join('')}</div>`;
/* Les trois familles qui changent la phrase nominale : [mot, premier pilier, second pilier] */
const NAWASIKH = () => `<div class="naw">${[[T('Ce qui entre','النَّاسِخُ'),T('1er pilier','الرُّكْنُ الْأَوَّلُ'),T('2e pilier','الرُّكْنُ الثَّانِي')].map(x=>`<b>${x}</b>`),
    ...[['كَانَ','raf','nasb'],['إِنَّ','nasb','raf'],['ظَنَّ','nasb','nasb']].map(r=>[ar(r[0]), ...r.slice(1).map(k=>`<span class="chip ${k}">${ar(CATS[k].ar)}</span>`)])].map(row=>`<div>${row.map(x=>`<span>${x}</span>`).join('')}</div>`).join('')}</div>`;
const FN = 'فِعْلٌ وَفَاعِلٌ', P1 = 'مَفْعُولٌ أَوَّلُ', P2 = 'مَفْعُولٌ ثَانٍ';
L12.prof = [
  () => `${K2()}
    <h1>${T('Un verbe entre, tout change','دَخَلَ الْفِعْلُ فَتَغَيَّرَ الرُّكْنَانِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Tu connais bien ce début de phrase : il ouvrait déjà les leçons 10 et 11. Cette fois, c’est le verbe « trouver » qui vient devant. Compare les fins.','هَذِهِ الْجُمْلَةُ مَرَّتْ بِكَ فِي الدَّرْسَيْنِ الْمَاضِيَيْنِ، وَقَدْ دَخَلَ عَلَى كَلِمَاتِهَا هُنَا فِعْلٌ. قَارِنْ بَيْنَ الْأَوَاخِرِ.')}</p>
    </div>
    <p class="step-label">${T('1. La phrase d’origine','١. الْجُمْلَةُ الْأَصْلِيَّةُ')}</p>
    ${SENT([['وَاللَّهُ','2:218','raf','مُبْتَدَأٌ'],['غَفُورٌ','2:218','mar','خَبَرٌ']],'Et Allah est Pardonneur…')}
    <p class="step-label">${T('2. Après le verbe','٢. بَعْدَ دُخُولِ الْفِعْلِ')}</p>
    ${SENT([['يَجِدِ','4:110','fiil',FN],['اللَّهَ','4:110','nasb',P1],['غَفُورًا','4:110','mar',P2]],'… il trouvera Allah Pardonneur…')}
    <p class="step-label">${T('3. Les trois familles côte à côte','٣. النَّوَاسِخُ الثَّلَاثَةُ')}</p>
    ${NAWASIKH()}
    <div class="note">${T(`Avec ${ar('ظَنَّ')} et ses sœurs, les deux piliers passent au ${ar('نَصْبٌ')}. Le verbe ${ar('وَجَدَ')}, « trouver », n’est pas cité par le livre, qui précise que la liste est longue. Il a le sens de ${ar('أَلْفَى')}, que tu vas voir.`,'«ظَنَّ» وَأَخَوَاتُهَا تَنْصِبُ الرُّكْنَيْنِ. وَ«وَجَدَ» مِنْهَا، وَهُوَ بِمَعْنَى «أَلْفَى»، وَإِنْ لَمْ يَذْكُرْهُ الْكِتَابُ، فَهِيَ أَفْعَالٌ كَثِيرَةٌ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Un sujet, puis deux compléments','فَاعِلٌ ثُمَّ مَفْعُولَانِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`${ar('كَانَ')} avait un « nom ». Ici, le verbe est un verbe complet : il a un vrai sujet, ${ar('فَاعِلٌ')}. Il le prend d’abord. Ensuite seulement, il agit sur les deux piliers.`,'هَذِهِ أَفْعَالٌ تَامَّةٌ لَهَا فَاعِلٌ، فَتَأْخُذُ فَاعِلَهَا أَوَّلًا، ثُمَّ تَنْصِبُ الْمُبْتَدَأَ وَالْخَبَرَ.')}</p>
    </div>
    ${SENT([['وَاتَّخَذَ','4:125','fiil','فِعْلٌ'],['اللَّهُ','4:125','raf','فَاعِلٌ'],['إِبْرَاهِيمَ','4:125','nasb',P1],['خَلِيلًا','4:125','mar',P2]],'Et Allah a pris Abraham pour ami intime.')}
    ${CARDS([['اتَّخَذَ','4:125',ZV(Q('madi','fat'))],['اللَّهُ','4:125',FU('damma')],['إِبْرَاهِيمَ','4:125',M1('fatha')],['خَلِيلًا','4:125',M2('fatha')]])}
    <div class="note">${T(`Le ${ar('مُبْتَدَأٌ')} devient <b>${ar('مَفْعُولٌ بِهِ أَوَّلُ')}</b>, le premier complément. Le ${ar('خَبَرٌ')} devient <b>${ar('مَفْعُولٌ بِهِ ثَانٍ')}</b>, le second.`,'<b>الْمُبْتَدَأُ</b> يَصِيرُ مَفْعُولًا بِهِ أَوَّلَ، <b>وَالْخَبَرُ</b> يَصِيرُ مَفْعُولًا بِهِ ثَانِيًا.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Trois sens à reconnaître','ثَلَاثَةُ مَعَانٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Inutile d’apprendre une longue liste. Demande-toi ce que fait le sujet : il pense, il sait, ou il transforme ?','لَا تَحْفَظْ قَائِمَةً طَوِيلَةً، بَلِ اسْأَلْ: هَلِ الْفَاعِلُ يَظُنُّ، أَمْ يَعْلَمُ، أَمْ يُصَيِّرُ؟')}</p>
    </div>
    ${CHIPS()}
    ${ROWS([['fiil',['وَتَحْسَبُونَهُ هَيِّنًا','24:15'],'حَسِبَ',{fr:'Il pense, à tort ou à raison : « et vous le croyez sans gravité ».',ar:'بِمَعْنَى «ظَنَّ».'}],
            ['raf',['أَلْفَوْا آبَاءَهُمْ ضَالِّينَ','37:69'],'أَلْفَى',{fr:'Il sait, il constate : « ils ont trouvé leurs ancêtres égarés ».',ar:'بِمَعْنَى «عَلِمَ».'}],
            ['nak',['وَجَعَلْنَا اللَّيْلَ لِبَاسًا','78:10'],'جَعَلَ',{fr:'Il transforme, il fait d’une chose une autre : « et Nous avons fait de la nuit un vêtement ».',ar:'بِمَعْنَى «صَيَّرَ».'}]])}
    <p class="step-label">${T('Un même verbe, deux sens','فِعْلٌ وَاحِدٌ بِمَعْنَيَيْنِ')}</p>
    ${SENT([['يَرَوْنَهُ','70:6','fiil','يَظُنُّونَهُ'],['بَعِيدًا','70:6','mar',P2]],'Ils le voient lointain…')}
    ${SENT([['وَنَرَاهُ','70:7','raf','نَعْلَمُهُ'],['قَرِيبًا','70:7','mar',P2]],'… et Nous le savons proche.')}
    <div class="note">${T(`Il s’agit du jour du Jugement. Eux le <b>croient</b> lointain, Allah le <b>sait</b> proche. C’est la phrase qui donne le sens du verbe, et l’effet reste le même.`,'الْكَلَامُ عَنْ يَوْمِ الْقِيَامَةِ: هُمْ <b>يَظُنُّونَهُ</b> بَعِيدًا، وَاللَّهُ <b>يَعْلَمُهُ</b> قَرِيبًا. فَالسِّيَاقُ يُحَدِّدُ الْمَعْنَى، وَالْعَمَلُ وَاحِدٌ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Le verbe et son sujet','الْفِعْلُ وَفَاعِلُهُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Le verbe agit au passé, à l’inaccompli et à l’impératif. On l’analyse comme n’importe quel verbe de son temps.','تَعْمَلُ فِي الْمَاضِي وَالْمُضَارِعِ وَالْأَمْرِ، وَتُعْرَبُ إِعْرَابَهَا.')}</p>
    </div>
    ${CARDS([['جَعَلْـ','78:10',ZV(Q('madi','suk'))],['أَظُنُّ','18:36',ZV(U('mud','raf','damma'))],['اتَّخِذْ','73:9',ZV(Q('amr','suk'))]])}
    <p class="step-label">${T('Attention à l’ordre','تَنَبَّهْ لِلتَّرْتِيبِ')}</p>
    ${SENT([['يَحْسَبُـ','24:39','fiil','فِعْلٌ'],['ـهُ','24:39','nasb',P1],['الظَّمْآنُ','24:39','raf','فَاعِلٌ'],['مَاءً','24:39','mar',P2]],'… que l’assoiffé prend pour de l’eau…')}
    <div class="note">${T(`Le premier complément est un pronom : il se colle au verbe et passe devant le sujet. Pour trouver le sujet, cherche le nom au ${ar('رَفْعٌ')}, ici ${ar('الظَّمْآنُ')}. S’il n’y en a pas, le sujet est un pronom collé, comme dans ${ar('جَعَلْنَا')}, ou caché, comme dans ${ar('أَظُنُّ')}.`,'إِذَا كَانَ الْمَفْعُولُ الْأَوَّلُ ضَمِيرًا اتَّصَلَ بِالْفِعْلِ وَتَقَدَّمَ عَلَى الْفَاعِلِ الظَّاهِرِ. وَقَدْ يَكُونُ الْفَاعِلُ ضَمِيرًا مُتَّصِلًا كَمَا فِي «جَعَلْنَا»، أَوْ مُسْتَتِرًا كَمَا فِي «أَظُنُّ».')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Le second complément','الْمَفْعُولُ الثَّانِي')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`C’est l’ancien ${ar('خَبَرٌ')}. Il garde donc ses trois formes : un nom, une quasi-phrase ou une phrase. Seul le nom montre un signe du ${ar('نَصْبٌ')}.`,'أَصْلُهُ خَبَرٌ، فَيَكُونُ مُفْرَدًا أَوْ شِبْهَ جُمْلَةٍ أَوْ جُمْلَةً.')}</p>
    </div>
    <p class="step-label">${T('1. Un nom, avec le signe qui lui revient','١. مُفْرَدٌ، وَعَلَامَةُ نَصْبِهِ بِحَسَبِ نَوْعِهِ')}</p>
    ${ROWS([['mar',['وَمَا أَظُنُّ السَّاعَةَ قَائِمَةً','18:36'],'الْفَتْحَةُ',{fr:'La fatḥa, signe habituel : « et je ne pense pas que l’Heure ait lieu ».',ar:'وَهِيَ الْأَصْلُ.'}],
            ['mar',['أَلْفَوْا آبَاءَهُمْ ضَالِّينَ','37:69'],'الْيَاءُ',{fr:'Le ي, au pluriel masculin régulier.',ar:'لِأَنَّهُ جَمْعُ مُذَكَّرٍ سَالِمٌ.'}],
            ['mar',['عَلِمْتُمُوهُنَّ مُؤْمِنَاتٍ','60:10'],'الْكَسْرَةُ',{fr:'La kasra, au pluriel féminin régulier : « si vous les savez croyantes ».',ar:'لِأَنَّهُ جَمْعُ مُؤَنَّثٍ سَالِمٌ.'}]])}
    <p class="step-label">${T('2. Une quasi-phrase','٢. شِبْهُ جُمْلَةٍ')}</p>
    ${SENT([['أَفَنَجْعَلُ','68:35','fiil',FN],['الْمُسْلِمِينَ','68:35','nasb',P1],['كَالْمُجْرِمِينَ','68:35','mar',P2]],'Traiterons-Nous donc les soumis comme les criminels ?')}
    <p class="step-label">${T('3. Une phrase entière','٣. جُمْلَةٌ')}</p>
    ${SENT([['وَجَعَلْنَا','6:6','fiil',FN],['الْأَنْهَارَ','6:6','nasb',P1],['تَجْرِي مِنْ تَحْتِهِمْ','6:6','mar',P2]],'… et Nous avons fait couler les rivières à leurs pieds.')}
    <p class="small muted">${T(`Le second complément est ici la phrase ${ar('تَجْرِي مِنْ تَحْتِهِمْ')}, en position de ${ar('نَصْبٌ')}.`,'الْجُمْلَةُ الْفِعْلِيَّةُ فِي مَحَلِّ نَصْبٍ مَفْعُولٌ بِهِ ثَانٍ.')}</p>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Le test : enlève le verbe','الِاخْتِبَارُ: اِحْذِفِ الْفِعْلَ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Certains verbes ont un jumeau hors de la famille. Pour les distinguer, enlève le verbe et son sujet : il doit rester un مُبْتَدَأٌ et un خَبَرٌ, une phrase qui a du sens.','لِبَعْضِ هَذِهِ الْأَفْعَالِ مَعْنًى آخَرُ لَا تَدْخُلُ بِهِ فِي الْبَابِ. فَاحْذِفِ الْفِعْلَ وَفَاعِلَهُ، وَانْظُرْ: هَلْ يَبْقَى مُبْتَدَأٌ وَخَبَرٌ؟')}</p>
    </div>
    ${ROWS([['nasb',['وَجَعَلَ الشَّمْسَ سِرَاجًا','71:16'],'جَعَلَ = صَيَّرَ',{fr:'« Et Il a fait du soleil une lampe. » Il reste : le soleil est une lampe. Le test est réussi.',ar:'يَبْقَى: الشَّمْسُ سِرَاجٌ. فَهُوَ مِنَ الْبَابِ.'}],
            ['oth',['وَجَعَلَ الظُّلُمَاتِ وَالنُّورَ','6:1'],'جَعَلَ = خَلَقَ',{fr:'« Et Il a créé les ténèbres et la lumière. » Un seul complément, auquel un second nom est relié par وَ. Rien n’est dit des ténèbres.',ar:'لَهُ مَفْعُولٌ وَاحِدٌ، وَ«النُّورَ» مَعْطُوفٌ عَلَيْهِ.'}],
            ['oth',['رَأَىٰ كَوْكَبًا','6:76'],'رَأَى بِالْعَيْنِ',{fr:'« Il vit un astre. » C’est voir avec les yeux : un seul complément.',ar:'رُؤْيَةُ عَيْنٍ، فَلَهُ مَفْعُولٌ وَاحِدٌ.'}],
            ['oth',['وَآتَاهُ اللَّهُ الْمُلْكَ','2:251'],'آتَى',{fr:'« Et Allah lui donna la royauté. » Deux compléments, mais « lui est la royauté » n’a pas de sens : ce verbe n’est pas de la famille.',ar:'لَهُ مَفْعُولَانِ لَيْسَ أَصْلُهُمَا مُبْتَدَأً وَخَبَرًا.'}]])}
    <div class="note">${T(`Ce test n’est pas dans le livre, mais il découle de sa règle : ces verbes entrent sur un ${ar('مُبْتَدَأٌ')} et un ${ar('خَبَرٌ')}. La phrase qui reste est une reconstruction pour comprendre, jamais un verset.`,'هَذَا الِاخْتِبَارُ زِيَادَةٌ عَلَى الْكِتَابِ، وَهُوَ مَأْخُوذٌ مِنْ قَاعِدَتِهِ. وَالْجُمْلَةُ الْبَاقِيَةُ تَقْدِيرٌ لِلْفَهْمِ، وَلَيْسَتْ آيَةً.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`Quand ${ar('أَنَّ')} suit le verbe`,'إِذَا جَاءَتْ أَنَّ بَعْدَ الْفِعْلِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Dans le Coran, tu verras très souvent ${ar('ظَنَّ')} ou ${ar('حَسِبَ')} suivi de ${ar('أَنَّ')}. Où sont alors les deux compléments ?`,'يَكْثُرُ فِي الْقُرْآنِ مَجِيءُ «أَنَّ» بَعْدَ «ظَنَّ» وَ«حَسِبَ». فَأَيْنَ الْمَفْعُولَانِ؟')}</p>
    </div>
    ${SENT([['وَظَنَّ','75:28','fiil',FN],['أَنَّهُ الْفِرَاقُ','75:28','nasb','سَدَّ مَسَدَّ الْمَفْعُولَيْنِ']],'Et il comprend que c’est la séparation.')}
    ${SENT([['يَحْسَبُ','104:3','fiil',FN],['أَنَّ مَالَهُ أَخْلَدَهُ','104:3','nasb','سَدَّ مَسَدَّ الْمَفْعُولَيْنِ']],'Il pense que sa richesse l’a rendu immortel.')}
    <div class="card"><p style="margin:0">${T(`${ar('أَنَّ')} a déjà son nom et son ${ar('خَبَرٌ')} : les deux piliers sont à l’intérieur. Tout le bloc prend donc la place des deux compléments. On dit : ${ar('سَدَّ مَسَدَّ الْمَفْعُولَيْنِ')}.`,'فِي «أَنَّ» وَاسْمِهَا وَخَبَرِهَا رُكْنَا الْجُمْلَةِ، فَيَقُومُ هَذَا كُلُّهُ مَقَامَ الْمَفْعُولَيْنِ، وَنَقُولُ: سَدَّ مَسَدَّ الْمَفْعُولَيْنِ.')}</p></div>
    <div class="note">${T(`C’est un complément au livre. Remarque aussi le sens : en 75:28, il s’agit du mourant, et ${ar('ظَنَّ')} n’exprime plus un doute, il en est sûr.`,'هَذَا زِيَادَةٌ عَلَى الْكِتَابِ. وَ«ظَنَّ» فِي آيَةِ الْقِيَامَةِ بِمَعْنَى «أَيْقَنَ».')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('La méthode : quatre gestes','الطَّرِيقَةُ: أَرْبَعُ خُطُوَاتٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Dès que tu vois « penser », « savoir » ou « transformer en », fais ces quatre gestes.','إِذَا رَأَيْتَ فِعْلًا بِمَعْنَى «ظَنَّ» أَوْ «عَلِمَ» أَوْ «صَيَّرَ» فَاتَّبِعْ هَذِهِ الْخُطُوَاتِ:')}</p>
    </div>
    <div class="card">
      <p style="margin:0 0 8px">${T('<b>1. Analyse le verbe</b> selon son temps.','<b>١. أَعْرِبِ الْفِعْلَ</b> بِحَسَبِ زَمَنِهِ.')}</p>
      <p style="margin:0 0 8px">${T(`<b>2. Trouve son sujet :</b> un nom au ${ar('رَفْعٌ')}, un pronom collé ou un pronom caché.`,'<b>٢. اِبْحَثْ عَنْ فَاعِلِهِ:</b> اسْمٌ ظَاهِرٌ أَوْ ضَمِيرٌ مُتَّصِلٌ أَوْ مُسْتَتِرٌ.')}</p>
      <p style="margin:0 0 8px">${T(`<b>3. De qui parle-t-on ?</b> C’est ${ar('الْمَفْعُولُ الْأَوَّلُ')}. <b>Qu’en dit-on ?</b> C’est ${ar('الْمَفْعُولُ الثَّانِي')}.`,'<b>٣. عَمَّنْ نَتَحَدَّثُ؟</b> هُوَ الْمَفْعُولُ الْأَوَّلُ. <b>وَبِمَ أَخْبَرْنَا عَنْهُ؟</b> هُوَ الْمَفْعُولُ الثَّانِي.')}</p>
      <p style="margin:0">${T('<b>4. Vérifie en enlevant le verbe et son sujet.</b> Il doit rester une phrase nominale.','<b>٤. تَأَكَّدْ:</b> اِحْذِفِ الْفِعْلَ وَفَاعِلَهُ يَبْقَ مُبْتَدَأٌ وَخَبَرٌ.')}</p>
    </div>
    <p class="step-label">${T('Appliquée à un verset connu','تَطْبِيقٌ')}</p>
    ${CARDS([['جَعَلْـ','78:9',ZV(Q('madi','suk'))],['ـنَا','78:9',FX('suk')],['نَوْمَـ','78:9',M1('fatha')],['سُبَاتًا','78:9',M2('fatha')]])}
    <p class="small muted">${T('« Et Nous avons fait de votre sommeil un repos. » Vérification : votre sommeil est un repos.','وَالتَّقْدِيرُ: نَوْمُكُمْ سُبَاتٌ.')}</p>${REPLAY()}`
];

/* ---------- 3. Laboratoire ----------
   Atelier 1 : d'une phrase nominale à un verset où un verbe de la famille est entré. m = place du مُبْتَدَأٌ ;
   to.v = place du verbe, to.n = place du premier complément (absente si c'est un pronom collé au verbe), to.h = places du second ;
   nm, nh = formes proposées pour le premier puis le second, la bonne en premier ; a, b = analyses.
   Atelier 2 : [[texte, 'S:V'], sens ou « hors de la famille », {fr, ar}]. */
const LAB = [
  {k:'tap', ref:'2:218', words:['وَاللَّهُ','غَفُورٌ','رَحِيمٌ'], m:0, nm:['اللَّهَ','اللَّهُ','اللَّهِ'], nh:['غَفُورًا','غَفُورٌ','غَفُورٍ'],
   to:{k:'tap', ref:'4:110', words:['يَجِدِ','اللَّهَ','غَفُورًا','رَحِيمًا'], v:0, n:1, h:[2]}, a:M1('fatha'), b:M2('fatha'), fr:'« Et Allah est Pardonneur », puis « il trouvera Allah Pardonneur ». Les deux ḍammas sont devenues des fatḥas.'},
  {k:'tap', ref:'54:46', words:['السَّاعَةُ','مَوْعِدُهُمْ'], m:0, nm:['السَّاعَةَ','السَّاعَةُ','السَّاعَةِ'], nh:['قَائِمَةً','قَائِمَةٌ','قَائِمَةٍ'],
   to:{k:'tap', ref:'18:36', words:['وَمَا','أَظُنُّ','السَّاعَةَ','قَائِمَةً'], v:1, n:2, h:[3]}, a:M1('fatha'), b:M2('fatha'), fr:'« L’Heure est leur rendez-vous », puis « et je ne pense pas que l’Heure ait lieu ». Le sujet de أَظُنُّ est caché : أَنَا.'},
  {k:'tap', ref:'18:18', words:['وَهُمْ','رُقُودٌ'], m:0, nm:['تَحْسَبُهُمْ','تَحْسَبُ هُمْ','هُمْ تَحْسَبُ'], nh:['أَيْقَاظًا','أَيْقَاظٌ','أَيْقَاظٍ'],
   to:{k:'tap', ref:'18:18', words:['وَتَحْسَبُهُمْ','أَيْقَاظًا'], v:0, h:[1]}, a:MX('suk'), b:M2('fatha'), fr:'Les gens de la caverne, dans un même verset : « tu les croirais éveillés, alors qu’ils dorment ». Le pronom هُمْ se colle au verbe.'},
  {k:'tap', ref:'36:40', words:['اللَّيْلُ','سَابِقُ','النَّهَارِ'], m:0, nm:['اللَّيْلَ','اللَّيْلُ','اللَّيْلِ'], nh:['لِبَاسًا','لِبَاسٌ','لِبَاسٍ'],
   to:{k:'tap', ref:'78:10', words:['وَجَعَلْنَا','اللَّيْلَ','لِبَاسًا'], v:0, n:1, h:[2]}, a:M1('fatha'), b:M2('fatha'), fr:'« … ni la nuit ne devance le jour », puis « et Nous avons fait de la nuit un vêtement ». Le sujet est le pronom collé ـنَا.'},
  {k:'tap', ref:'55:5', words:['الشَّمْسُ','وَالْقَمَرُ','بِحُسْبَانٍ'], m:0, nm:['الشَّمْسَ','الشَّمْسُ','الشَّمْسِ'], nh:['ضِيَاءً','ضِيَاءٌ','ضِيَاءٍ'],
   to:{k:'tap', ref:'10:5', words:['جَعَلَ','الشَّمْسَ','ضِيَاءً'], v:0, n:1, h:[2]}, a:M1('fatha'), b:M2('fatha'), fr:'« Le soleil et la lune suivent un calcul précis », puis « Il a fait du soleil une clarté ». الْقَمَرُ était relié au premier pilier par وَ.'},
  {k:'tap', ref:'59:14', words:['وَقُلُوبُهُمْ','شَتَّىٰ'], m:0, nm:['قُلُوبَهُمْ','قُلُوبُهُمْ','قُلُوبِهِمْ'], nh:['قَاسِيَةً','قَاسِيَةٌ','قَاسِيَةٍ'],
   to:{k:'tap', ref:'5:13', words:['وَجَعَلْنَا','قُلُوبَهُمْ','قَاسِيَةً'], v:0, n:1, h:[2]}, a:M1('fatha'), b:M2('fatha'), fr:'« Et leurs cœurs sont divisés », puis « et Nous avons rendu leurs cœurs durs ». Regarde la lettre avant ـهُمْ.'},
  {k:'tap', ref:'73:18', words:['السَّمَاءُ','مُنْفَطِرٌ','بِهِ'], m:0, nm:['السَّمَاءَ','السَّمَاءُ','السَّمَاءِ'], nh:['سَقْفًا','سَقْفٌ','سَقْفٍ'],
   to:{k:'tap', ref:'21:32', words:['وَجَعَلْنَا','السَّمَاءَ','سَقْفًا','مَحْفُوظًا'], v:0, n:1, h:[2]}, a:M1('fatha'), b:M2('fatha'), fr:'« Le ciel se fendra à cause de lui », puis « et Nous avons fait du ciel un toit protégé ». مَحْفُوظًا décrit seulement سَقْفًا.'},
  {k:'tap', ref:'24:15', words:['وَهُوَ','عِنْدَ','اللَّهِ','عَظِيمٌ'], m:0, nm:['تَحْسَبُونَهُ','تَحْسَبُونَ هُوَ','هُوَ تَحْسَبُونَ'], nh:['هَيِّنًا','هَيِّنٌ','هَيِّنٍ'],
   to:{k:'tap', ref:'24:15', words:['وَتَحْسَبُونَهُ','هَيِّنًا'], v:0, h:[1]}, a:MX('dam'), b:M2('fatha'), fr:'Le même verset oppose les deux : « vous le croyez sans gravité, alors qu’il est immense auprès d’Allah ». Le sujet est le و, et هُوَ devient ـهُ.'},
  {k:'tap', ref:'60:10', words:['هُنَّ','حِلٌّ','لَهُمْ'], m:0, nm:['عَلِمْتُمُوهُنَّ','عَلِمْتُمْ هُنَّ','هُنَّ عَلِمْتُمْ'], nh:['مُؤْمِنَاتٍ','مُؤْمِنَاتٌ','مُؤْمِنَاتَ'],
   to:{k:'tap', ref:'60:10', words:['عَلِمْتُمُوهُنَّ','مُؤْمِنَاتٍ'], v:0, h:[1]}, a:MX('fat'), b:M2('kasra'), fr:'Le même verset : « elles ne leur sont pas permises » et « si vous les savez croyantes ». Au pluriel féminin régulier, la kasra est le signe du نَصْبٌ.'},
  {k:'tap', ref:'2:133', words:['وَنَحْنُ','لَهُ','مُسْلِمُونَ'], m:0, nm:['اجْعَلْنَا','اجْعَلْ نَحْنُ','نَحْنُ اجْعَلْ'], nh:['مُسْلِمَيْنِ','مُسْلِمَانِ'],
   to:{k:'tap', ref:'2:128', words:['وَاجْعَلْنَا','مُسْلِمَيْنِ','لَكَ'], v:0, h:[1]}, a:MX('suk'), b:M2('ya'), fr:'« Et nous Lui sommes soumis », puis « fais de nous deux des soumis à Toi ». Abraham et Ismaël sont deux : le ي est le signe du نَصْبٌ au duel. Attention, ـنَا est ici complément : le sujet du verbe, caché, est أَنْتَ.'}
];
const SORTE = ['sdh','sil','ssy','znon'];
const TEST = [
  [['وَجَعَلْنَا نَوْمَكُمْ سُبَاتًا','78:9'],'ssy',{fr:'« Et Nous avons fait de votre sommeil un repos. » Il reste : votre sommeil est un repos.',ar:'التَّقْدِيرُ: نَوْمُكُمْ سُبَاتٌ.'}],
  [['وَجَعَلَ الظُّلُمَاتِ وَالنُّورَ','6:1'],'znon',{fr:'« Et Il a créé les ténèbres et la lumière. » جَعَلَ veut dire « créer » : un seul complément, et وَ lui relie un autre nom.',ar:'«جَعَلَ» بِمَعْنَى «خَلَقَ»، فَلَهُ مَفْعُولٌ وَاحِدٌ.'}],
  [['حَسِبَتْهُ لُجَّةً','27:44'],'sdh',{fr:'« Elle le prit pour une nappe d’eau. » La reine de Saba se trompe sur le palais de Salomon. Il reste : c’est une nappe d’eau.',ar:'التَّقْدِيرُ: هُوَ لُجَّةٌ.'}],
  [['وَنَرَاهُ قَرِيبًا','70:7'],'sil',{fr:'« Et Nous le savons proche. » Il reste : il est proche.',ar:'التَّقْدِيرُ: هُوَ قَرِيبٌ.'}],
  [['وَآتَاهُ اللَّهُ الْمُلْكَ','2:251'],'znon',{fr:'« Et Allah lui donna la royauté. » « Lui est la royauté » n’a pas de sens : « donner » n’est pas de la famille.',ar:'الْمَفْعُولَانِ لَيْسَ أَصْلُهُمَا مُبْتَدَأً وَخَبَرًا.'}],
  [['فَجَعَلْنَاهُ هَبَاءً مَنْثُورًا','25:23'],'ssy',{fr:'« Et Nous en avons fait une poussière éparpillée. » Il reste : c’est une poussière.',ar:'التَّقْدِيرُ: هُوَ هَبَاءٌ.'}],
  [['رَأَىٰ كَوْكَبًا','6:76'],'znon',{fr:'« Il vit un astre. » Voir avec les yeux ne demande qu’un complément.',ar:'رُؤْيَةُ عَيْنٍ، فَلَهُ مَفْعُولٌ وَاحِدٌ.'}],
  [['عَلِمْتُمُوهُنَّ مُؤْمِنَاتٍ','60:10'],'sil',{fr:'« … vous les savez croyantes. » Il reste : elles sont croyantes.',ar:'التَّقْدِيرُ: هُنَّ مُؤْمِنَاتٌ.'}],
  [['حَسِبْتَهُمْ لُؤْلُؤًا مَنْثُورًا','76:19'],'sdh',{fr:'« … tu les prendrais pour des perles éparpillées. » Il reste : ils sont des perles.',ar:'التَّقْدِيرُ: هُمْ لُؤْلُؤٌ.'}],
  [['اتَّخَذَتْ بَيْتًا','29:41'],'znon',{fr:'« … (l’araignée) s’est donné une maison. » Un seul complément : rien n’est dit de cette maison.',ar:'لَهُ هُنَا مَفْعُولٌ وَاحِدٌ.'}]
];
const ASK = [
  {fr:'Geste 1 : un verbe de la famille va entrer. Quel mot deviendra le premier complément ? Touche-le.', ar:'الْخُطْوَةُ ١: سَيَدْخُلُ فِعْلٌ مِنْ هَذَا الْبَابِ، فَأَيُّ كَلِمَةٍ سَتَصِيرُ الْمَفْعُولَ الْأَوَّلَ؟'},
  {fr:'Geste 2 : quelle forme prend-il dans le verset d’arrivée ?', ar:'الْخُطْوَةُ ٢: كَيْفَ يَصِيرُ فِي الْآيَةِ الثَّانِيَةِ؟'},
  {fr:'Geste 3 : et le second complément, quelle fin prend-il ?', ar:'الْخُطْوَةُ ٣: وَكَيْفَ يَكُونُ الْمَفْعُولُ الثَّانِي؟'}];
const HINT = [
  {fr:'Le premier complément est l’ancien مُبْتَدَأٌ. De qui ou de quoi parle-t-on ?', ar:'الْمَفْعُولُ الْأَوَّلُ أَصْلُهُ مُبْتَدَأٌ. عَمَّنْ نَتَحَدَّثُ؟'},
  {fr:'Un nom passe au نَصْبٌ. Un pronom se colle au verbe.', ar:'الِاسْمُ يُنْصَبُ، وَالضَّمِيرُ يَتَّصِلُ بِالْفِعْلِ.'},
  {fr:'Avec cette famille, le second passe aussi au نَصْبٌ. Quel est son signe : fatḥa, ي ou kasra ?', ar:'الثَّانِي مَنْصُوبٌ أَيْضًا. فَمَا عَلَامَةُ نَصْبِهِ: الْفَتْحَةُ أَمِ الْيَاءُ أَمِ الْكَسْرَةُ؟'}];
if (saved.lab12){ L12.ui.lab.st = saved.lab12.st || {}; L12.ui.lab.la = saved.lab12.la || {}; }
const keep = d => { saved.lab12 = {st:d.st, la:d.la}; persist(); };
const picker = (n, cur, done, attr) => `<div class="word-pick small5" role="group">${[...Array(n).keys()].map(i=>`<button type="button" ${attr}="${i}" class="${i===cur?'on':''} ${done[i]?'found':''}" aria-label="${T('Passage','الْمَقْطَعُ')} ${AN(i+1)}">${AN(i+1)}</button>`).join('')}</div>`;
const count = (o, n) => `<p class="step-label">${T(`${Object.keys(o).length} / ${n} passages réussis`,`${AN(Object.keys(o).length)} / ${AN(n)}`)}</p>`;
const nextBtn = () => `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l12next="1">${T('Passage suivant','الْمَقْطَعُ التَّالِي')}</button></div>`;
const optBtn = (id, a, fr, d) => `<button type="button" data-l12a="${id}" class="${d.bad===id?'wrong':''}"><span lang="ar">${a}</span>${fr?T(`<small>${fr}</small>`,''):''}</button>`;
const ask = (d, hint, q) => `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(hint)}` : L(q)}</p>`;
const labZanna = d => {
  const w = LAB[d.w], t = w.to, full = d.n===3, at = t.n ?? t.v;
  /* hole : mot encore à trouver dans le verset d'arrivée ; ce qui le suit reste masqué */
  const hole = d.n===1 ? at : d.n===2 ? t.h[0] : t.words.length;
  const cls = i => d.n>0 && i===w.m ? 'on raf' : d.bad===String(i) ? 'wrong' : '';
  const clsTo = i => i===at ? 'on nasb' : i===t.v ? 'on fiil' : full && t.h.includes(i) ? 'on mar' : '';
  const forms = d.n===1 ? w.nm : w.nh;
  /* Ordre décalé selon le passage, pour que la bonne réponse ne soit pas toujours à la même place */
  const ends = () => forms.map((_,i)=>(i+d.w+d.n)%forms.length).map(i=>optBtn('o'+i, forms[i], '', d)).join('');
  return `${picker(LAB.length, d.w, d.st, 'data-l12w')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" data-l12t="${i}" class="${cls(i)}" ${d.n>0?'disabled':''}>${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${d.n>0 ? `<div class="vx-down" aria-hidden="true">↓</div>
      <div class="tap-words enq">${t.words.map((x,i)=>i>hole ? '' : i===hole ? '<button type="button" disabled class="todo">؟</button>' : `<button type="button" lang="ar" disabled class="${clsTo(i)}">${x}</button>`).join('')}</div>
      <div>${refTag(t.ref)}</div>` : ''}
      ${full ? `<span class="chip nasb">${ar(t.words[at])}</span><span class="formule" lang="ar" dir="rtl">${phrase(w.a)}</span>
      <span class="chip mar">${ar(t.h.map(i=>t.words[i]).join(' '))}</span><span class="formule" lang="ar" dir="rtl">${phrase(w.b)}</span>${T(`<div class="lab-msg">${w.fr}</div>`,'')}` : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT[d.n], ASK[d.n])}
    ${d.n>0 ? `<div class="signs ${forms.length===2?'c2':''}" role="group">${ends()}</div>` : ''}`}
    ${count(d.st, LAB.length)}`;
};
const labTest = d => {
  const [[t, ref], k, why] = TEST[d.x];
  return `${picker(TEST.length, d.x, d.la, 'data-l12x')}
    <div class="lab-tile small5" id="tile">
      <div class="lab-word" lang="ar" dir="rtl">${t}</div><div>${refTag(ref)}</div>
      ${d.ok ? `<span class="chip ${CATS[k].col}" style="margin-top:8px">${T(CATS[k].fr, CATS[k].ar)}</span><div class="lab-msg">${L(why)}</div>` : ''}
    </div>
    ${d.ok ? nextBtn() : `${ask(d, {fr:'Enlève le verbe et son sujet. Ce qui reste forme-t-il une phrase qui a du sens ?', ar:'اِحْذِفِ الْفِعْلَ وَفَاعِلَهُ: هَلْ يَبْقَى كَلَامٌ مُفِيدٌ؟'}, {fr:'Que fait le verbe dans ce passage ?', ar:'مَا مَعْنَى الْفِعْلِ هُنَا؟'})}
    <div class="signs c2" role="group">${SORTE.map(s=>optBtn(s, CATS[s].ar, CATS[s].fr.replace('Non, h','H'), d)).join('')}</div>`}
    ${count(d.la, TEST.length)}`;
};
L12.renderLab = () => {
  const d = L12.ui.lab;
  return `
    <p class="kicker">${T('Étape 3 · Avec zanna','الْخُطْوَةُ ٣ · دُخُولُ ظَنَّ')}</p>
    <h1>${d.m ? T('Enlève le verbe','اِحْذِفِ الْفِعْلَ') : T('Fais entrer le verbe','أَدْخِلِ الْفِعْلَ')}</h1>
    <div class="lab-tabs" role="group">${[T('Deux compléments','الْمَفْعُولَانِ'), T('Le test du sens','اخْتِبَارُ الْمَعْنَى')].map((x,i)=>`<button type="button" class="ghost ${d.m===i?'on':''}" aria-pressed="${d.m===i}" data-l12m="${i}">${x}</button>`).join('')}</div>
    <div class="prof">${PROF()}<p>${d.m ? T('Penser, savoir, transformer, ou aucun des trois ? Certains verbes sont des sosies : enlève-les pour le savoir.','هَلِ الْفِعْلُ بِمَعْنَى «ظَنَّ» أَمْ «عَلِمَ» أَمْ «صَيَّرَ»، أَمْ لَيْسَ مِنْ هَذَا الْبَابِ؟')
      : T('Pars d’une phrase nominale du Coran et fais les trois gestes. Tu arriveras à un <b>autre passage</b>, où un verbe de la famille est entré.','ابْدَأْ بِجُمْلَةٍ اسْمِيَّةٍ مِنَ الْقُرْآنِ، وَاعْمَلِ الْخُطُوَاتِ الثَّلَاثَ، تَصِلْ إِلَى <b>مَوْضِعٍ آخَرَ</b> دَخَلَ فِيهِ فِعْلٌ مِنْ هَذَا الْبَابِ.')}</p></div>
    ${d.m ? labTest(d) : labZanna(d)}`;
};
L12.onClick = e => {
  const d = L12.ui.lab, hit = k => { const b = e.target.closest(`[data-l12${k}]`); return b && b.dataset['l12'+k]; };
  const go = o => { Object.assign(d, {n:0, ok:false, bad:null}, o); render(); return true; };
  const next = (n, cur, done) => { const left = [...Array(n).keys()].map(k=>(cur+1+k)%n); return left.find(k=>!done[k]) ?? left[0]; };
  const m = hit('m'), pw = hit('w'), px = hit('x');
  if (m) return go({m:+m});
  if (pw) return go({w:+pw});
  if (px) return go({x:+px});
  if (hit('next')) return go(d.m ? {x:next(TEST.length, d.x, d.la)} : {w:next(LAB.length, d.w, d.st)});
  const v = hit('t') || hit('a'); if (!v) return false;
  if (d.m){
    if (v===TEST[d.x][1]){ d.ok = true; d.bad = null; d.la[d.x] = 1; keep(d); } else d.bad = v;
  } else if (d.n===0 ? +v===LAB[d.w].m : v==='o0'){
    d.n++; d.bad = null;
    if (d.n===3){ d.st[d.w] = 1; keep(d); }
  } else d.bad = v;
  render(true); return true;
};

/* ---------- 4. Versets ---------- */
L12.exTitle = {fr:'Le verbe, son sujet, ses deux compléments', ar:'الْفِعْلُ وَفَاعِلُهُ وَمَفْعُولَاهُ'};
L12.exProf = {fr:'Dans chaque verset, repère le verbe, puis son sujet, puis ses deux compléments. Touche ensuite les mots pour vérifier : chaque rôle a sa couleur, rappelée sous le verset. Le dernier verset est un sosie.',
              ar:'عَيِّنْ فِي كُلِّ آيَةٍ الْفِعْلَ، ثُمَّ فَاعِلَهُ، ثُمَّ مَفْعُولَيْهِ، وَالْمِسِ الْكَلِمَاتِ لِتَتَأَكَّدَ. وَالْآيَةُ الْأَخِيرَةُ لَيْسَتْ مِنْ هَذَا الْبَابِ.'};
L12.exLegend = () => `<div class="legend">${['znr','fail','zm1','zm2','reste'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …]) */
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', note); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], x[2]));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
const CACHE = (p, plus) => [`Son sujet est caché : ${p}.${plus?' '+plus[0]:''}`, `وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «${p}».${plus?' '+plus[1]:''}`];
L12.verses = [
  {ref:'4:125', tr:'Et Allah a pris Abraham pour ami intime.', words:[
    M('وَاتَّخَذَ', [['وَ',H('fat')],['اتَّخَذَ',ZV(Q('madi','fat')),['Ici : « faire de quelqu’un, prendre pour ».','وَهُوَ بِمَعْنَى «صَيَّرَ».']]]),
    M('اللَّهُ', FU('damma'), ['Le verbe prend d’abord son sujet.','وَقَدْ أَخَذَهُ الْفِعْلُ أَوَّلًا.']),
    M('إِبْرَاهِيمَ', M1('fatha'), ['C’est de lui qu’on parle.','وَأَصْلُهُ مُبْتَدَأٌ.']),
    M('خَلِيلًا', M2('fatha'), ['C’est ce qu’on dit d’Abraham.','وَأَصْلُهُ خَبَرٌ.'])]},
  {ref:'18:18', tr:'Et tu les croirais éveillés, alors qu’ils dorment.', words:[
    M('وَتَحْسَبُهُمْ', [['وَ',H('fat')],['تَحْسَبُ',ZV(U('mud','raf','damma')),CACHE('أَنْتَ')],['ـهُمْ',MX('suk')]]),
    M('أَيْقَاظًا', M2('fatha')),
    M('وَهُمْ', [['وَ',H('fat'),['« Alors que ».','وَهِيَ وَاوُ الْحَالِ.']],['هُمْ',O(X('mub','raf','suk')),['Ici, plus de verbe devant : c’est un simple مُبْتَدَأٌ.','وَلَمْ يَدْخُلْ عَلَيْهِ نَاسِخٌ.']]]),
    M('رُقُودٌ', O(U('khab','raf','damma')), ['Compare : رُقُودٌ est au رَفْعٌ, أَيْقَاظًا au نَصْبٌ.','وَقَارِنْهُ بِـ«أَيْقَاظًا» الْمَنْصُوبِ.'])]},
  {ref:'18:36', tr:'Et je ne pense pas que l’Heure ait lieu.', words:[
    M('وَمَا', [['وَ',H('fat')],['مَا',H('suk'),['Elle nie, sans rien changer aux fins.','وَهِيَ نَافِيَةٌ لَا عَمَلَ لَهَا هُنَا.']]]),
    M('أَظُنُّ', ZV(U('mud','raf','damma')), CACHE('أَنَا')),
    M('السَّاعَةَ', M1('fatha')),
    M('قَائِمَةً', M2('fatha'))]},
  {ref:'78:10', tr:'Et Nous avons fait de la nuit un vêtement.', words:[
    M('وَجَعَلْنَا', [['وَ',H('fat')],['جَعَلْـ',ZV(Q('madi','suk')),['Ici : « faire d’une chose une autre ».','وَهُوَ بِمَعْنَى «صَيَّرَ».']],['ـنَا',FX('suk')]]),
    M('اللَّيْلَ', M1('fatha')),
    M('لِبَاسًا', M2('fatha'), ['La nuit couvre comme un vêtement.','وَالتَّقْدِيرُ: اللَّيْلُ لِبَاسٌ.'])]},
  {ref:'70:6', tr:'Certes, ils le voient lointain.', words:[
    M('إِنَّهُمْ', [['إِنَّـ',H('fat'),['La particule de la leçon 11.','وَهُوَ حَرْفُ تَوْكِيدٍ.']],['ـهُمْ',O(X('inna','nasb','suk'))]]),
    M('يَرَوْنَهُ', [['يَرَوْنَ',ZV(U('mud','raf','nun')),['Voir par l’esprit : « ils le croient ».','وَهِيَ رُؤْيَةُ الْقَلْبِ، بِمَعْنَى «يَظُنُّونَ».']],['ـو',FX('suk'),['Il est à l’intérieur du verbe. Toute la phrase verbale est le خَبَرٌ de إِنَّ.','وَهِيَ وَاوُ الْجَمَاعَةِ، وَالْجُمْلَةُ الْفِعْلِيَّةُ فِي مَحَلِّ رَفْعٍ خَبَرُ «إِنَّ».']],['ـهُ',MX('dam')]]),
    M('بَعِيدًا', M2('fatha'))]},
  {ref:'70:7', tr:'Et Nous le savons proche.', words:[
    M('وَنَرَاهُ', [['وَ',H('fat')],['نَرَا',ZV(U('mud','raf','dammaq')),CACHE('نَحْنُ',['Ici, le verbe veut dire « savoir ».','وَالْفِعْلُ هُنَا بِمَعْنَى «نَعْلَمُ».'])],['هُ',MX('dam')]]),
    M('قَرِيبًا', M2('fatha'))]},
  {ref:'37:69', tr:'Certes, ils ont trouvé leurs ancêtres égarés.', words:[
    M('إِنَّهُمْ', [['إِنَّـ',H('fat')],['ـهُمْ',O(X('inna','nasb','suk'))]]),
    M('أَلْفَوْا', [['أَلْفَ',ZV(Q('madi','damq')),['La ḍamma est supposée sur l’alif de أَلْفَى, qui est tombé.','وَالضَّمُّ مُقَدَّرٌ عَلَى الْأَلِفِ الْمَحْذُوفَةِ.']],['وْا',FX('suk'),['« Ils ». Toute la phrase verbale est le خَبَرٌ de إِنَّ.','وَهِيَ وَاوُ الْجَمَاعَةِ، وَالْجُمْلَةُ الْفِعْلِيَّةُ فِي مَحَلِّ رَفْعٍ خَبَرُ «إِنَّ».']]]),
    M('آبَاءَهُمْ', [['آبَاءَ',M1('fatha')],['هُمْ',O(X('mdf','jarr','suk'))]]),
    M('ضَالِّينَ', M2('ya'), ['Pluriel masculin régulier : au رَفْعٌ, ce serait ضَالُّونَ.','لِأَنَّهُ جَمْعُ مُذَكَّرٍ سَالِمٌ.'])]},
  {ref:'24:39', tr:'… que l’assoiffé prend pour de l’eau…', words:[
    M('يَحْسَبُهُ', [['يَحْسَبُ',ZV(U('mud','raf','damma'))],['ـهُ',MX('dam'),['Le mirage. Collé au verbe, il passe devant le sujet.','وَقَدْ تَقَدَّمَ عَلَى الْفَاعِلِ لِأَنَّهُ ضَمِيرٌ مُتَّصِلٌ.']]]),
    M('الظَّمْآنُ', FU('damma'), ['C’est lui qui croit : le sujet, au رَفْعٌ.','وَهُوَ مُؤَخَّرٌ.']),
    M('مَاءً', M2('fatha'), ['Il croit que c’est de l’eau.','وَالتَّقْدِيرُ: هُوَ مَاءٌ.'])]},
  {ref:'73:9', tr:'… prends-Le donc pour protecteur.', words:[
    M('فَاتَّخِذْهُ', [['فَـ',H('fat')],['اتَّخِذْ',ZV(Q('amr','suk')),CACHE('أَنْتَ')],['هُ',MX('dam')]]),
    M('وَكِيلًا', M2('fatha'))]},
  {ref:'14:35', tr:'Seigneur, fais de cette cité un lieu sûr.', words:[
    M('رَبِّ', O(U('mnd','nasb','fathaq')), ['« Mon Seigneur » : on appelle, sans يَا. Le ي de « mon » est tombé, sa kasra reste. L’appel viendra à la leçon 21.','وَحُذِفَتْ يَاءُ الْمُتَكَلِّمِ، وَالْكَسْرَةُ دَلِيلٌ عَلَيْهَا.']),
    M('اجْعَلْ', ZV(Q('amr','suk')), CACHE('أَنْتَ',['Quand on s’adresse à Allah, on parle plutôt de demande que d’ordre.','وَهُوَ هُنَا لِلدُّعَاءِ.'])),
    M('هَٰذَا', MX('suk'), ['Un démonstratif : figé, sa fin ne montre rien.','وَهُوَ اسْمُ إِشَارَةٍ.']),
    M('الْبَلَدَ', O(U('bad','nasb','fatha')), ['Il précise هَٰذَا et prend son état.','مِنْ «هَٰذَا».']),
    M('آمِنًا', M2('fatha'), ['« Cette cité est sûre » : voilà ce qu’on en dit.','وَالتَّقْدِيرُ: هَذَا الْبَلَدُ آمِنٌ.'])]},
  {ref:'60:10', tr:'… si vous les savez croyantes…', words:[
    M('فَإِنْ', [['فَـ',H('fat')],['إِنْ',H('suk'),['« Si ».','وَهِيَ شَرْطِيَّةٌ.']]]),
    M('عَلِمْتُمُوهُنَّ', [['عَلِمْـ',ZV(Q('madi','suk'))],['ـتُمُو',FX('suk'),['C’est le pronom تُمْ. Le و n’est là que pour le relier au pronom suivant.','وَهُوَ الضَّمِيرُ «تُمْ»، وَالْوَاوُ لِلْإِشْبَاعِ.']],['هُنَّ',MX('fat')]]),
    M('مُؤْمِنَاتٍ', M2('kasra'), ['Pluriel féminin régulier : la kasra remplace la fatḥa.','لِأَنَّهُ جَمْعُ مُؤَنَّثٍ سَالِمٌ.'])]},
  {ref:'68:35', tr:'Traiterons-Nous donc les soumis comme les criminels ?', words:[
    M('أَفَنَجْعَلُ', [['أَ',H('fat'),['Elle interroge.','وَهِيَ لِلِاسْتِفْهَامِ.']],['فَـ',H('fat')],['نَجْعَلُ',ZV(U('mud','raf','damma')),CACHE('نَحْنُ')]]),
    M('الْمُسْلِمِينَ', M1('ya'), ['Pluriel masculin régulier : le ي est son signe du نَصْبٌ.','لِأَنَّهُ جَمْعُ مُذَكَّرٍ سَالِمٌ.']),
    M('كَالْمُجْرِمِينَ', [['كَـ',K(Q('harf','fat'))],['الْمُجْرِمِينَ',K(U('majr','jarr','ya')),['Avec la préposition, il forme le second complément : une quasi-phrase, en position de نَصْبٌ.','وَشِبْهُ الْجُمْلَةِ فِي مَحَلِّ نَصْبٍ مَفْعُولٌ بِهِ ثَانٍ.']]])]},
  {ref:'6:6', tr:'… et Nous avons fait couler les rivières à leurs pieds.', words:[
    M('وَجَعَلْنَا', [['وَ',H('fat')],['جَعَلْـ',ZV(Q('madi','suk'))],['ـنَا',FX('suk')]]),
    M('الْأَنْهَارَ', M1('fatha')),
    M('تَجْرِي', K(U('mud','raf','dammaq')), CACHE('هِيَ',['Cette phrase verbale est le second complément, en position de نَصْبٌ.','وَالْجُمْلَةُ الْفِعْلِيَّةُ فِي مَحَلِّ نَصْبٍ مَفْعُولٌ بِهِ ثَانٍ.'])),
    M('مِنْ', K(Q('harf','suk'))),
    M('تَحْتِهِمْ', [['تَحْتِـ',K(U('majr','jarr','kasra'))],['ـهِمْ',O(X('mdf','jarr','suk'))]])]},
  {ref:'75:28', tr:'Et il comprend que c’est la séparation.', words:[
    M('وَظَنَّ', [['وَ',H('fat')],['ظَنَّ',ZV(Q('madi','fat')),CACHE('هُوَ',['Le mourant n’a plus de doute : ici, le verbe veut dire « être sûr ».','وَ«ظَنَّ» هُنَا بِمَعْنَى «أَيْقَنَ».'])]]),
    M('أَنَّهُ', [['أَنَّـ',H('fat'),['Avec son nom et son خَبَرٌ, elle prend la place des deux compléments.','وَ«أَنَّ» مَعَ اسْمِهَا وَخَبَرِهَا سَدَّتْ مَسَدَّ الْمَفْعُولَيْنِ.']],['ـهُ',O({c:'reste', p:X('inna','nasb','dam').p.map(x=>x.replace('إِنَّ','أَنَّ')), fr:X('inna','nasb','dam').fr.replace('إِنَّ','أَنَّ')})]]),
    M('الْفِرَاقُ', O({c:'reste', p:U('khin','raf','damma').p.map(x=>x.replace('إِنَّ','أَنَّ')), fr:U('khin','raf','damma').fr.replace('إِنَّ','أَنَّ')}))]},
  {ref:'6:76', tr:'… il vit un astre.', words:[
    M('رَأَىٰ', O(Q('madi','fatq')), ['Il voit avec ses yeux : ce verbe n’est pas de la famille. Son sujet est caché : هُوَ, Abraham.','وَهِيَ رُؤْيَةُ الْعَيْنِ، فَلَيْسَ مِنْ هَذَا الْبَابِ. وَالْفَاعِلُ مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ».']),
    M('كَوْكَبًا', O(U('maf','nasb','fatha')), ['Le seul complément. On ne dit rien de l’astre : ni premier, ni second.','وَهُوَ مَفْعُولٌ وَاحِدٌ.'])]}
];

/* ---------- 5. Exercices ---------- */
const C12 = (set,ref,pre,hl,post,a,fr,arr) => ({k:'choice', set, ref, pre, hl, post, a, why:{fr,ar:arr}});
const T12 = (ref, words, a, qf, qa, wf, wa) => ({k:'tap', ref, words, a, q:{fr:qf, ar:qa}, why:{fr:wf, ar:wa}});
/* La bonne réponse en premier : l'ordre est mélangé à l'affichage. */
const S12 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w12 = t => `<span class="ar" lang="ar">${t}</span>`;
const TAP1 = ['Touche le <b>premier complément</b> du verbe.','الْمِسِ <b>الْمَفْعُولَ بِهِ الْأَوَّلَ</b>.'];
const TAP2 = ['Touche le <b>second complément</b> du verbe.','الْمِسِ <b>الْمَفْعُولَ بِهِ الثَّانِيَ</b>.'];
L12.Q = [
  C12('zrole','58:16','اتَّخَذُوا ','أَيْمَانَهُمْ',' جُنَّةً','zm1','« Ils ont fait de leurs serments un bouclier » : on parle de leurs serments.','مَفْعُولٌ بِهِ أَوَّلُ مَنْصُوبٌ.'),
  C12('zrole','71:16','وَجَعَلَ الشَّمْسَ ','سِرَاجًا','','zm2','« Et Il a fait du soleil une lampe » : voilà ce qu’on dit du soleil.','مَفْعُولٌ بِهِ ثَانٍ مَنْصُوبٌ.'),
  C12('zrole','2:273','يَحْسَبُهُمُ ','الْجَاهِلُ',' أَغْنِيَاءَ','fail','« L’ignorant les croit riches » : c’est lui qui croit. Le premier complément est le pronom ـهُمُ.','فَاعِلٌ مَرْفُوعٌ، وَالْمَفْعُولُ الْأَوَّلُ «هُمْ».'),
  C12('zrole','25:45','ثُمَّ جَعَلْنَا الشَّمْسَ عَلَيْهِ ','دَلِيلًا','','zm2','« Puis Nous avons fait du soleil son indicateur ». عَلَيْهِ s’est glissé entre les deux compléments.','مَفْعُولٌ بِهِ ثَانٍ، وَقَدْ فَصَلَ الْجَارُّ وَالْمَجْرُورُ.'),
  C12('zrole','21:32','وَجَعَلْنَا السَّمَاءَ سَقْفًا ','مَحْفُوظًا','','reste','Piège ! Il décrit سَقْفًا : « un toit protégé ». Le second complément est سَقْفًا.','نَعْتٌ لِـ«سَقْفًا»، وَهُوَ الْمَفْعُولُ الثَّانِي.'),
  C12('zrole','17:101','إِنِّي لَأَظُنُّكَ يَا مُوسَىٰ ','مَسْحُورًا','','zm2','« Je te crois ensorcelé, ô Moïse. » L’appel est au milieu ; le premier complément est le pronom ـكَ.','مَفْعُولٌ بِهِ ثَانٍ، وَالْأَوَّلُ الْكَافُ.'),
  C12('zrole','27:88','وَتَرَى الْجِبَالَ تَحْسَبُهَا ','جَامِدَةً','','zm2','« Et tu verras les montagnes, tu les croiras figées. » ـهَا est le premier complément.','مَفْعُولٌ بِهِ ثَانٍ، وَالْأَوَّلُ «هَا».'),
  C12('zrole','71:19','وَاللَّهُ جَعَلَ لَكُمُ ','الْأَرْضَ',' بِسَاطًا','zm1','« Et Allah a fait pour vous de la terre un tapis. » On parle de la terre.','مَفْعُولٌ بِهِ أَوَّلُ مَنْصُوبٌ.'),
  C12('zsens','27:44','فَلَمَّا رَأَتْهُ ','حَسِبَتْهُ',' لُجَّةً','sdh','« Quand elle le vit, elle le prit pour une nappe d’eau » : elle le croit, et se trompe.','ظَنَّتْهُ لُجَّةً.'),
  C12('zsens','24:11','لَا ','تَحْسَبُوهُ',' شَرًّا لَكُمْ','sdh','« Ne croyez pas que ce soit un mal pour vous. »','لَا تَظُنُّوهُ.'),
  C12('zsens','37:69','إِنَّهُمْ ','أَلْفَوْا',' آبَاءَهُمْ ضَالِّينَ','sil','« Ils ont trouvé leurs ancêtres égarés » : ils l’ont constaté.','«أَلْفَى» بِمَعْنَى «عَلِمَ» وَ«وَجَدَ».'),
  C12('zsens','60:10','فَإِنْ ','عَلِمْتُمُوهُنَّ',' مُؤْمِنَاتٍ','sil','« Si vous les savez croyantes. »','وَهُوَ مِنْ أَفْعَالِ الْعِلْمِ.'),
  C12('zsens','25:23','','فَجَعَلْنَاهُ',' هَبَاءً مَنْثُورًا','ssy','« Et Nous en avons fait une poussière éparpillée » : une chose en devient une autre.','صَيَّرْنَاهُ هَبَاءً.'),
  C12('zsens','4:125','','وَاتَّخَذَ',' اللَّهُ إِبْرَاهِيمَ خَلِيلًا','ssy','« Prendre pour ami », c’est faire de lui un ami.','«اتَّخَذَ» هُنَا بِمَعْنَى «صَيَّرَ».'),
  C12('zfam','6:1','','وَجَعَلَ',' الظُّلُمَاتِ وَالنُّورَ','znon','« Et Il a créé les ténèbres et la lumière » : un seul complément, et وَ lui relie un autre nom.','«جَعَلَ» بِمَعْنَى «خَلَقَ».'),
  C12('zfam','10:5','','جَعَلَ',' الشَّمْسَ ضِيَاءً','zoui','Il reste : le soleil est une clarté.','التَّقْدِيرُ: الشَّمْسُ ضِيَاءٌ.'),
  C12('zfam','2:251','','وَآتَاهُ',' اللَّهُ الْمُلْكَ','znon','« Et Allah lui donna la royauté. » Deux compléments, mais « lui est la royauté » ne veut rien dire.','الْمَفْعُولَانِ لَيْسَ أَصْلُهُمَا مُبْتَدَأً وَخَبَرًا.'),
  C12('zfam','105:5','','فَجَعَلَهُمْ',' كَعَصْفٍ مَأْكُولٍ','zoui','« Il les a rendus semblables à une paille mâchée. » Il reste : ils sont comme une paille mâchée.','التَّقْدِيرُ: هُمْ كَعَصْفٍ مَأْكُولٍ.'),
  C12('zfam','2:60','قَدْ ','عَلِمَ',' كُلُّ أُنَاسٍ مَشْرَبَهُمْ','znon','« Chaque groupe sut où boire » : ici, « connaître » n’a qu’un complément, مَشْرَبَهُمْ.','«عَلِمَ» هُنَا بِمَعْنَى «عَرَفَ»، فَلَهُ مَفْعُولٌ وَاحِدٌ.'),
  T12('78:6',['أَلَمْ','نَجْعَلِ','الْأَرْضَ','مِهَادًا'],2,...TAP1,'« N’avons-Nous pas fait de la terre une couche ? » La terre : c’est d’elle qu’on parle.','«الْأَرْضَ» مَفْعُولٌ بِهِ أَوَّلُ.'),
  T12('2:126',['رَبِّ','اجْعَلْ','هَٰذَا','بَلَدًا','آمِنًا'],2,...TAP1,'« Seigneur, fais de ce lieu une cité sûre. » هَٰذَا est figé, mais il tient la place du premier complément.','«هَٰذَا» فِي مَحَلِّ نَصْبٍ مَفْعُولٌ بِهِ أَوَّلُ.'),
  T12('21:72',['وَكُلًّا','جَعَلْنَا','صَالِحِينَ'],0,...TAP1,'« Et de chacun, Nous avons fait un homme de bien. » Le premier complément est passé devant le verbe : fie-toi aux fins, pas à l’ordre.','«كُلًّا» مَفْعُولٌ بِهِ أَوَّلُ مُقَدَّمٌ.'),
  T12('17:12',['وَجَعَلْنَا','اللَّيْلَ','وَالنَّهَارَ','آيَتَيْنِ'],3,...TAP2,'« Et Nous avons fait de la nuit et du jour deux signes. » وَالنَّهَارَ est seulement relié à اللَّيْلَ.','«آيَتَيْنِ» مَفْعُولٌ بِهِ ثَانٍ، وَعَلَامَةُ نَصْبِهِ الْيَاءُ.'),
  T12('2:273',['يَحْسَبُهُمُ','الْجَاهِلُ','أَغْنِيَاءَ','مِنَ','التَّعَفُّفِ'],2,...TAP2,'« L’ignorant les croit riches, à cause de leur retenue. » On les dit « riches ». Ce mot ne prend pas de tanwîn.','«أَغْنِيَاءَ» مَفْعُولٌ بِهِ ثَانٍ، وَهُوَ مَمْنُوعٌ مِنَ الصَّرْفِ.'),
  T12('24:39',['يَحْسَبُهُ','الظَّمْآنُ','مَاءً'],1,'Touche le <b>sujet</b> du verbe.','الْمِسِ <b>الْفَاعِلَ</b>.','« L’assoiffé le prend pour de l’eau. » Le seul nom au رَفْعٌ est le sujet.','«الظَّمْآنُ» فَاعِلٌ مَرْفُوعٌ.'),
  S12('37:69',`Quelle est la formule de ${w12('ضَالِّينَ')} dans ${w12('أَلْفَوْا آبَاءَهُمْ ضَالِّينَ')} ?`,'مَا إِعْرَابُ «ضَالِّينَ» فِي «أَلْفَوْا آبَاءَهُمْ ضَالِّينَ»؟',
    [[phrase(M2('ya')),'',''],[phrase(M2('fatha')),'',''],[phrase(U('mdf','jarr','ya')),'','']],'Au pluriel masculin régulier, le signe est le ي, pas la fatḥa du ن. Et il dit quelque chose des ancêtres : second complément.','لِأَنَّهُ جَمْعُ مُذَكَّرٍ سَالِمٌ.'),
  S12('18:18',`Quelle est la formule de ${w12('ـهُمْ')} dans ${w12('وَتَحْسَبُهُمْ أَيْقَاظًا')} ?`,'مَا إِعْرَابُ «هُمْ» فِي «وَتَحْسَبُهُمْ أَيْقَاظًا»؟',
    [[phrase(MX('suk')),'',''],[phrase(X('fail','raf','suk')),'',''],[phrase(X('mdf','jarr','suk')),'','']],'Le sujet est caché : أَنْتَ. Le pronom collé est celui dont on parle : premier complément.','وَالْفَاعِلُ مُسْتَتِرٌ تَقْدِيرُهُ «أَنْتَ».'),
  S12('78:6',`Quelle est la formule de ${w12('نَجْعَلِ')} dans ${w12('أَلَمْ نَجْعَلِ الْأَرْضَ مِهَادًا')} ?`,'مَا إِعْرَابُ «نَجْعَلِ» فِي «أَلَمْ نَجْعَلِ الْأَرْضَ مِهَادًا»؟',
    [[phrase(U('mud','jazm','sukun')),'',''],[phrase(U('mud','raf','damma')),'',''],[phrase(Q('madi','suk')),'','']],'Le verbe s’analyse selon son temps : مُضَارِعٌ après لَمْ, donc au جَزْمٌ. Sa kasra ne sert qu’à la liaison.','وَكُسِرَتِ اللَّامُ لِالْتِقَاءِ السَّاكِنَيْنِ.'),
  S12('73:9',`Quelle est la formule de ${w12('اتَّخِذْ')} dans ${w12('فَاتَّخِذْهُ وَكِيلًا')} ?`,'مَا إِعْرَابُ «اتَّخِذْ» فِي «فَاتَّخِذْهُ وَكِيلًا»؟',
    [[phrase(Q('amr','suk')),'',''],[phrase(Q('madi','fat')),'',''],[phrase(U('mud','jazm','sukun')),'','']],'« Prends-Le » : un impératif, figé sur le sukûn. Le verbe agit aussi à ce temps.','فِعْلُ أَمْرٍ، وَالْفَاعِلُ مُسْتَتِرٌ تَقْدِيرُهُ «أَنْتَ».'),
  S12('60:10',`Pourquoi ${w12('مُؤْمِنَاتٍ')} porte-t-il une kasra dans ${w12('عَلِمْتُمُوهُنَّ مُؤْمِنَاتٍ')} ?`,'لِمَاذَا كُسِرَ آخِرُ «مُؤْمِنَاتٍ» فِي «عَلِمْتُمُوهُنَّ مُؤْمِنَاتٍ»؟',
    [['مَنْصُوبٌ بِالْكَسْرَةِ','il est au نَصْبٌ : c’est le signe de ce pluriel',''],['مُضَافٌ إِلَيْهِ مَجْرُورٌ','il complète le pronom',''],['مَجْرُورٌ بِحَرْفِ جَرٍّ','une préposition le met au جَرٌّ','']],'Second complément, donc au نَصْبٌ. Au pluriel féminin régulier, la kasra remplace la fatḥa.','لِأَنَّهُ جَمْعُ مُؤَنَّثٍ سَالِمٌ.'),
  S12('6:6',`Quel est le second complément dans ${w12('وَجَعَلْنَا الْأَنْهَارَ تَجْرِي مِنْ تَحْتِهِمْ')} ?`,'أَيْنَ الْمَفْعُولُ الثَّانِي فِي «وَجَعَلْنَا الْأَنْهَارَ تَجْرِي مِنْ تَحْتِهِمْ»؟',
    [['جُمْلَةُ «تَجْرِي»','toute la phrase verbale',''],['«الْأَنْهَارَ»','le nom qui suit le verbe',''],['ضَمِيرُ «نَا»','le pronom collé au verbe','']],'الْأَنْهَارَ est le premier complément, ـنَا le sujet. Ce qu’on dit des rivières, c’est qu’elles coulent.','الْجُمْلَةُ الْفِعْلِيَّةُ فِي مَحَلِّ نَصْبٍ.'),
  S12('104:3',`Dans ${w12('يَحْسَبُ أَنَّ مَالَهُ أَخْلَدَهُ')}, où sont les deux compléments de ${w12('يَحْسَبُ')} ?`,'أَيْنَ مَفْعُولَا «يَحْسَبُ» فِي «يَحْسَبُ أَنَّ مَالَهُ أَخْلَدَهُ»؟',
    [['سَدَّتْ «أَنَّ» وَمَا بَعْدَهَا مَسَدَّهُمَا','أَنَّ et sa suite prennent leur place',''],['«مَالَهُ» وَهَاءُ «أَخْلَدَهُ»','مَالَهُ, puis le pronom final',''],['لَا مَفْعُولَ لَهُ هُنَا','le verbe n’en a pas ici','']],'مَالَهُ est le nom de أَنَّ, et أَخْلَدَهُ son خَبَرٌ. Tout le bloc tient lieu des deux compléments.','«مَالَهُ» اسْمُ «أَنَّ»، وَجُمْلَةُ «أَخْلَدَهُ» خَبَرُهَا.'),
  S12('108:1',`Dans ${w12('إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ')}, le verbe a deux compléments. Pourquoi n’est-il pas une sœur de ${w12('ظَنَّ')} ?`,'لِمَاذَا لَيْسَ «أَعْطَى» مِنْ أَخَوَاتِ «ظَنَّ» فِي «إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ»؟',
    [['لَيْسَ أَصْلُ مَفْعُولَيْهِ مُبْتَدَأً وَخَبَرًا','sans le verbe, il ne reste pas une phrase qui a du sens',''],['لِأَنَّهُ فِعْلٌ مَاضٍ','il est au passé',''],['لِأَنَّ مَفْعُولَهُ ضَمِيرٌ','son premier complément est un pronom','']],'« Tu es l’abondance » n’est pas le sens du verset : « donner » a deux compléments, mais ils ne forment pas une phrase nominale.','لَا يَصِحُّ أَنْ يُخْبَرَ بِـ«الْكَوْثَرِ» عَنِ الْكَافِ.'),
  S12('4:110',`Trois versets : ${w12('وَكَانَ اللَّهُ غَفُورًا')} (4:96), ${w12('إِنَّ اللَّهَ غَفُورٌ')} (2:173), ${w12('يَجِدِ اللَّهَ غَفُورًا')} (4:110). Dans lequel les deux piliers sont-ils au ${w12('نَصْبٌ')} ?`,'فِي أَيِّ آيَةٍ نُصِبَ الرُّكْنَانِ مَعًا؟',
    [['يَجِدِ اللَّهَ غَفُورًا','avec un verbe de la famille de ظَنَّ',''],['وَكَانَ اللَّهُ غَفُورًا','avec كَانَ',''],['إِنَّ اللَّهَ غَفُورٌ','avec إِنَّ','']],'كَانَ laisse le premier au رَفْعٌ, إِنَّ laisse le second au رَفْعٌ. Ici, les deux portent une fatḥa.','«كَانَ» تَنْصِبُ الثَّانِيَ، وَ«إِنَّ» تَنْصِبُ الْأَوَّلَ، وَ«ظَنَّ» وَأَخَوَاتُهَا تَنْصِبُهُمَا.')
];
L12.ui.quiz = newQuiz(L12.Q.length);

/* ---------- 6. Fiche ---------- */
L12.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="card"><p style="margin:0">${T(`<b>${ar('ظَنَّ وَأَخَوَاتُهَا')}</b> : des verbes qui prennent leur sujet, puis entrent sur une phrase nominale. Le ${ar('مُبْتَدَأٌ')} devient ${ar('مَفْعُولٌ بِهِ أَوَّلُ')}, le ${ar('خَبَرٌ')} devient ${ar('مَفْعُولٌ بِهِ ثَانٍ')}. Les deux sont au ${ar('نَصْبٌ')}.`,'<b>ظَنَّ وَأَخَوَاتُهَا</b>: أَفْعَالٌ تَأْخُذُ فَاعِلَهَا، ثُمَّ تَدْخُلُ عَلَى الْمُبْتَدَإِ وَالْخَبَرِ فَتَنْصِبُهُمَا: الْمُبْتَدَأُ مَفْعُولٌ بِهِ أَوَّلُ، وَالْخَبَرُ مَفْعُولٌ بِهِ ثَانٍ.')}</p></div>
  <p class="step-label">${T('Les verbes du livre, par sens','الْأَفْعَالُ وَمَعَانِيهَا')}</p>
  ${CHIPS()}
  <div class="tbl-wrap" style="margin-top:12px"><table>
    <thead><tr><th>${T('Le verbe','الْفِعْلُ')}</th><th>${T('1er complément','الْمَفْعُولُ الْأَوَّلُ')}</th><th>${T('2e complément','الْمَفْعُولُ الثَّانِي')}</th></tr></thead>
    <tbody>
      ${[['اتَّخَذَ','إِبْرَاهِيمَ','خَلِيلًا','4:125','un nom visible','un seul nom'],['تَحْسَبُهُمْ','هُمْ','أَيْقَاظًا','18:18','un pronom collé','un seul nom'],['أَلْفَوْا','آبَاءَهُمْ','ضَالِّينَ','37:69','un nom visible','signe : le ي'],['نَجْعَلُ','الْمُسْلِمِينَ','كَالْمُجْرِمِينَ','68:35','signe : le ي','une quasi-phrase'],['جَعَلْنَا','الْأَنْهَارَ','تَجْرِي مِنْ تَحْتِهِمْ','6:6','un nom visible','une phrase verbale']]
        .map(r=>`<tr class="fiil"><td class="fam">${ar(r[0])}<small>${AN(r[3])}</small></td><td>${ar(r[1])}${T(`<small>${r[4]}</small>`,'')}</td><td>${ar(r[2])}${T(`<small>${r[5]}</small>`,'')}</td></tr>`).join('')}
    </tbody>
  </table></div>
  <p class="step-label">${T('Le bilan du module : trois familles','النَّوَاسِخُ الثَّلَاثَةُ')}</p>
  ${NAWASIKH()}
  <div class="note">${T(`Trois pièges. <b>1.</b> Un même verbe peut sortir de la famille : ${ar('جَعَلَ')} « créer », ${ar('رَأَى')} avec les yeux. Enlève-le pour vérifier. <b>2.</b> Le pronom collé passe devant le sujet : ${ar('يَحْسَبُهُ الظَّمْآنُ مَاءً')}. <b>3.</b> Après le verbe, ${ar('أَنَّ')} et sa suite remplacent les deux compléments.`,
                         'اِنْتَبِهْ: <b>١.</b> قَدْ يَخْرُجُ الْفِعْلُ مِنَ الْبَابِ، كَـ«جَعَلَ» بِمَعْنَى «خَلَقَ» وَ«رَأَى» بِالْعَيْنِ. <b>٢.</b> الضَّمِيرُ الْمُتَّصِلُ يَتَقَدَّمُ عَلَى الْفَاعِلِ، كَمَا فِي «يَحْسَبُهُ الظَّمْآنُ مَاءً». <b>٣.</b> «أَنَّ» وَمَا بَعْدَهَا تَسُدُّ مَسَدَّ الْمَفْعُولَيْنِ.')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Quand un verbe de pensée, de savoir ou de transformation entre sur une phrase nominale, donne-lui son sujet, puis mets les deux piliers au نَصْبٌ : premier et second complément.',
        'إِذَا دَخَلَتْ ظَنَّ أَوْ إِحْدَى أَخَوَاتِهَا فَاذْكُرْ فَاعِلَهَا، ثُمَّ انْصِبِ الرُّكْنَيْنِ: الْأَوَّلُ مَفْعُولٌ أَوَّلُ، وَالثَّانِي مَفْعُولٌ ثَانٍ.')}
  </div>
  ${finishBlock(L12)}
  ${nextBlock(12)}`;

registerLesson(L12);
})();
