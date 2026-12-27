/* lessons/09-al-mubtada-wal-khabar.js
   Leçon 9 — الْمُبْتَدَأُ وَالْخَبَرُ (livre p. 20-21 · PDF p. 33 et 35, haut de page)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre donne : la phrase nominale et ses deux formes (d'origine, modifiée par un نَاسِخٌ), les deux
   définitions, le رَفْعٌ (déclinable ou figé), et les trois formes du خَبَرٌ.
   Le خَبَرٌ placé en tête, le خَبَرٌ éloigné et le pronom de liaison sont des compléments, annoncés à l'écran 7. */
(function(){
const L9 = { id:'l9', idx:8, title:{fr:'La phrase nominale', ar:'الْمُبْتَدَأُ وَالْخَبَرُ'}, titleAr:'الْمُبْتَدَأُ وَالْخَبَرُ',
  labName:{fr:'Les piliers', ar:'الرُّكْنَانِ'},
  corpus:false, // analyse pas encore comparée au Quranic Arabic Corpus
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{w:0, n:0, bad:null, st:{}} } };
const {Q, U, X, phrase, line, CARDS} = IRAB;

/* Raccourcis. MB مُبْتَدَأٌ déclinable, MX figé, MR placé après son خَبَرٌ ; KB خَبَرٌ d'un mot déclinable, KX figé.
   KIND : le خَبَرٌ fait de plusieurs mots, analysé en bloc. O : tout autre mot ; H : particule. */
const as = (c, o) => Object.assign({}, o, {c});
const MB = g => as('mubt', U('mub', 'raf', g));
const MX = b => as('mubt', X('mub', 'raf', b));
const MR = g => as('mubt', U('mubm', 'raf', g));
const KB = g => as('khmuf', U('khab', 'raf', g));
const KX = b => as('khmuf', X('khab', 'raf', b));
const GROUP = (c, a, fr) => ({c, p:['خَبَرٌ', a, 'فِي مَحَلِّ رَفْعٍ'], fr:`Ce qu’on dit du مُبْتَدَأٌ : ${fr}, en position de رَفْعٌ.`});
const KIND = {
  khsh: GROUP('khsh', 'شِبْهُ جُمْلَةٍ', 'une quasi-phrase'),
  khfi: GROUP('khfi', 'جُمْلَةٌ فِعْلِيَّةٌ', 'une phrase verbale'),
  khis: GROUP('khis', 'جُمْلَةٌ اسْمِيَّةٌ', 'une phrase nominale')
};
const O = o => as('reste', o);
const H = b => O(Q('harf', b));
const SH = o => as('khsh', o), VF = o => as('khfi', o), IS = o => as('khis', o);
/* Note posée sur le mot qui ferme le خَبَرٌ : elle dit ce que forme l'ensemble. */
const ALL = {
  khsh: ['Avec le mot d’avant, il forme le خَبَرٌ : une quasi-phrase.', 'وَشِبْهُ الْجُمْلَةِ فِي مَحَلِّ رَفْعٍ خَبَرٌ.'],
  khfi: p => [`Son sujet est caché : ${p}. Verbe et sujet forment le خَبَرٌ : une phrase verbale.`, `وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «${p}»، وَالْجُمْلَةُ الْفِعْلِيَّةُ فِي مَحَلِّ رَفْعٍ خَبَرٌ.`],
  khfw: ['C’est le sujet du verbe. Verbe et sujet forment le خَبَرٌ : une phrase verbale.', 'وَالْجُمْلَةُ الْفِعْلِيَّةُ فِي مَحَلِّ رَفْعٍ خَبَرٌ.']
};

/* ---------- 1. Carte ---------- */
L9.schema = {
  h1:{fr:'La carte : une phrase, deux piliers', ar:'الْخَرِيطَةُ: الْجُمْلَةُ الِاسْمِيَّةُ وَرُكْنَاهَا'},
  prof:{fr:'« Allah est Celui dont tous ont besoin. » En arabe : deux noms, اللَّهُ الصَّمَدُ, et aucun verbe « être ». La phrase s’ouvre par un nom, le الْمُبْتَدَأُ, puis le الْخَبَرُ nous apprend quelque chose sur lui. Les deux sont au رَفْعٌ.',
        ar:'الْجُمْلَةُ الِاسْمِيَّةُ تَبْدَأُ بِاسْمٍ، وَلَهَا رُكْنَانِ: <b>الْمُبْتَدَأُ</b>، وَ<b>الْخَبَرُ</b> الَّذِي يُتِمُّ مَعْنَاهُ، وَهُمَا مَرْفُوعَانِ.'}
};
L9.tree = N('الْجُمْلَةُ الِاسْمِيَّةُ','la phrase nominale','',I('Elle commence par un nom. Sous sa forme d’origine, elle a deux piliers, tous deux au رَفْعٌ.','تَبْدَأُ بِاسْمٍ، وَأَصْلُهَا مُبْتَدَأٌ وَخَبَرٌ مَرْفُوعَانِ.'),null,[
  N('الْمُبْتَدَأُ','celui dont on parle','raf',I('Toujours un nom, et aucun mot placé avant lui n’agit sur sa fin.','اسْمٌ لَمْ يَتَقَدَّمْهُ عَامِلٌ لَفْظِيٌّ.'),null,[
    N('مُعْرَبٌ: مَرْفُوعٌ','déclinable','mur',I('On nomme le signe : ḍamma, و, alif…','وَتُذْكَرُ عَلَامَةُ رَفْعِهِ.'),[['الْحَمْدُ لِلَّهِ','1:2'],['وَالْمُؤْمِنُونَ','9:71']]),
    N('مَبْنِيٌّ: فِي مَحَلِّ رَفْعٍ','figé','mab',I('Pronom, démonstratif, relatif : « en position de رَفْعٌ ».','لَا يَتَغَيَّرُ آخِرُهُ.'),[['أَنَا يُوسُفُ','12:90'],['وَالَّذِينَ كَفَرُوا','2:257']])
  ]),
  N('الْخَبَرُ','ce qu’on en dit','mar',I('Il complète le sens. Lui aussi est au رَفْعٌ, ou en position de رَفْعٌ. Il prend trois formes.','هُوَ مَا أُخْبِرَ بِهِ عَنِ الْمُبْتَدَإِ، وَلَهُ ثَلَاثُ صُوَرٍ.'),null,[
    N('مُفْرَدٌ','un seul nom',null,I('مُفْرَدٌ veut dire ici : pas une phrase. Le mot peut être au duel ou au pluriel.','أَيْ لَيْسَ جُمْلَةً وَلَا شِبْهَ جُمْلَةٍ.'),[['اللَّهُ الصَّمَدُ','112:2'],['الطَّلَاقُ مَرَّتَانِ','2:229']]),
    N('شِبْهُ جُمْلَةٍ','une quasi-phrase',null,I('Deux sortes : une préposition avec son nom, ou un mot de lieu ou de temps.','جَارٌّ وَمَجْرُورٌ، أَوْ ظَرْفٌ.'),null,[
      N('جَارٌّ وَمَجْرُورٌ','préposition + nom',null,null,[['الْحَمْدُ لِلَّهِ','1:2']]),
      N('ظَرْفٌ','lieu ou temps',null,null,[['الرَّكْبُ أَسْفَلَ','8:42']])
    ]),
    N('جُمْلَةٌ','une phrase entière',null,I('Une petite phrase, posée dans la grande, joue le rôle du خَبَرٌ.','جُمْلَةٌ صُغْرَى تَقَعُ خَبَرًا.'),null,[
      N('فِعْلِيَّةٌ','verbale',null,null,[['وَالشَّمْسُ تَجْرِي','36:38']]),
      N('اسْمِيَّةٌ','nominale',null,null,[['مَأْوَاهُمْ جَهَنَّمُ','4:121']])
    ])
  ]),
  N('النَّوَاسِخُ','les mots qui la modifient','far',I('Trois familles entrent sur la phrase nominale et changent ses fins. Elles auront chacune leur leçon.','ثَلَاثَةُ أَبْوَابٍ تَدْخُلُ عَلَى الْمُبْتَدَإِ وَالْخَبَرِ، وَلِكُلِّ بَابٍ دَرْسُهُ.'),null,[
    N('كَانَ وَأَخَوَاتُهَا','leçon 10',null,I('Le premier reste au رَفْعٌ, le second passe au نَصْبٌ.','تَرْفَعُ الْأَوَّلَ وَتَنْصِبُ الثَّانِيَ.'),[['وَكَانَ اللَّهُ غَفُورًا','4:96']]),
    N('إِنَّ وَأَخَوَاتُهَا','leçon 11',null,I('L’inverse : le premier passe au نَصْبٌ, le second reste au رَفْعٌ.','تَنْصِبُ الْأَوَّلَ وَتَرْفَعُ الثَّانِيَ.'),[['إِنَّ اللَّهَ غَفُورٌ','2:173']]),
    N('ظَنَّ وَأَخَوَاتُهَا','leçon 12',null,I('Les deux passent au نَصْبٌ.','تَنْصِبُ الِاثْنَيْنِ.'),[['أَظُنُّ السَّاعَةَ قَائِمَةً','18:36']])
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
const MU = 'مُبْتَدَأٌ', KH = 'خَبَرٌ';
L9.prof = [
  () => `${K2()}
    <h1>${T('Par quoi commence la phrase ?','بِمَ تَبْدَأُ الْجُمْلَةُ؟')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Regarde ces deux versets : les mêmes mots, « Allah » et « a créé », dans un ordre différent. La phrase change de famille.','الْكَلِمَتَانِ فِي الْآيَتَيْنِ وَاحِدَةٌ، وَلَكِنَّ التَّرْتِيبَ مُخْتَلِفٌ، فَاخْتَلَفَ نَوْعُ الْجُمْلَةِ.')}</p>
    </div>
    <p class="step-label">${T('1. Un verbe d’abord : phrase verbale (leçon 7)','١. تَبْدَأُ بِفِعْلٍ: جُمْلَةٌ فِعْلِيَّةٌ')}</p>
    ${SENT([['خَلَقَ','29:44','fiil','فِعْلٌ'],['اللَّهُ','29:44','ism','اسْمٌ']],'Allah a créé (les cieux et la terre)…')}
    <p class="step-label">${T('2. Un nom d’abord : phrase nominale','٢. تَبْدَأُ بِاسْمٍ: جُمْلَةٌ اسْمِيَّةٌ')}</p>
    ${SENT([['وَاللَّهُ','24:45','ism','اسْمٌ'],['خَلَقَ','24:45','fiil','فِعْلٌ']],'Et Allah a créé (tout être vivant à partir d’eau)…')}
    <div class="note">${T(`Le ${ar('وَ')} du début ne compte pas : il relie la phrase à ce qui précède. Le premier vrai mot est un nom, c’est donc une <b>${ar('جُمْلَةٌ اسْمِيَّةٌ')}</b>.`,
                           'الْوَاوُ فِي أَوَّلِهَا حَرْفٌ يَرْبِطُهَا بِمَا قَبْلَهَا، وَأَوَّلُ الْجُمْلَةِ اسْمٌ، فَهِيَ <b>جُمْلَةٌ اسْمِيَّةٌ</b>.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Deux piliers, deux questions','رُكْنَانِ وَسُؤَالَانِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Une phrase nominale tient sur deux piliers. Trouve-les avec deux questions : <b>de qui, ou de quoi, parle-t-on ?</b> Puis : <b>qu’est-ce qu’on en dit ?</b>','لِلْجُمْلَةِ الِاسْمِيَّةِ رُكْنَانِ: <b>عَمَّنْ نَتَحَدَّثُ؟</b> ثُمَّ: <b>بِمَ أَخْبَرْنَا عَنْهُ؟</b>')}</p>
    </div>
    ${SENT([['مُحَمَّدٌ','48:29','raf',MU],['رَسُولُ','48:29','mar',KH],['اللَّهِ','48:29','oth','مُضَافٌ إِلَيْهِ']],'Muhammad est le messager d’Allah…')}
    <div class="card">
      <p style="margin:0 0 8px">${T(`<b>De qui parle-t-on ?</b> De ${ar('مُحَمَّدٌ')} : c’est le ${ar('مُبْتَدَأٌ')}, le mot par lequel on commence.`,'<b>عَمَّنْ نَتَحَدَّثُ؟</b> عَنْ «مُحَمَّدٌ»، فَهُوَ الْمُبْتَدَأُ.')}</p>
      <p style="margin:0">${T(`<b>Qu’en dit-on ?</b> Qu’il est ${ar('رَسُولُ')} : c’est le ${ar('خَبَرٌ')}, « la nouvelle » qu’on annonce.`,'<b>بِمَ أَخْبَرْنَا عَنْهُ؟</b> بِأَنَّهُ «رَسُولُ اللَّهِ»، فَـ«رَسُولُ» هُوَ الْخَبَرُ.')}</p>
    </div>
    <div class="note">${T('Le verbe « être » n’est pas écrit : l’arabe n’en a pas besoin ici. Quand ta traduction réclame « est » ou « sont », tu passes souvent du premier pilier au second.','لَا تَحْتَاجُ الْعَرَبِيَّةُ هُنَا إِلَى فِعْلٍ يَرْبِطُ الْمُبْتَدَأَ بِالْخَبَرِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`Rien n’agit sur le ${ar('مُبْتَدَأٌ')}`,'لَا يَسْبِقُهُ عَامِلٌ لَفْظِيٌّ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Un nom n’est ${ar('مُبْتَدَأٌ')} que si aucun mot placé avant lui n’agit sur sa fin. Voici la phrase d’origine, puis ce qui lui arrive quand un tel mot, un ${ar('نَاسِخٌ')}, vient se placer devant.`,
             'الْمُبْتَدَأُ اسْمٌ لَمْ يَعْمَلْ فِيهِ لَفْظٌ قَبْلَهُ. فَإِذَا دَخَلَ عَلَيْهِ <b>نَاسِخٌ</b> تَغَيَّرَ اسْمُهُ وَتَغَيَّرَ الْإِعْرَابُ.')}</p>
    </div>
    ${SENT([['وَاللَّهُ','2:218','raf',MU],['غَفُورٌ','2:218','mar',KH]],'Et Allah est Pardonneur…')}
    ${ROWS([['fiil',['وَكَانَ اللَّهُ غَفُورًا','4:96'],'كَانَ',{fr:'Le second passe au نَصْبٌ : غَفُورًا.',ar:'رَفَعَتِ الْأَوَّلَ، وَنَصَبَتِ الثَّانِيَ.'}],
            ['harf',['إِنَّ اللَّهَ غَفُورٌ','2:173'],'إِنَّ',{fr:'Le premier passe au نَصْبٌ : اللَّهَ.',ar:'نَصَبَتِ الْأَوَّلَ، وَرَفَعَتِ الثَّانِيَ.'}],
            ['nasb',['أَظُنُّ السَّاعَةَ قَائِمَةً','18:36'],'ظَنَّ',{fr:'Les deux passent au نَصْبٌ. C’est la parole d’un homme qui doutait de l’Heure.',ar:'نَصَبَتِ الِاثْنَيْنِ، وَهُوَ قَوْلُ رَجُلٍ يَشُكُّ فِي السَّاعَةِ.'}]])}
    <div class="note">${T('Ces trois familles sont les leçons 10, 11 et 12. Pour l’instant, retiens le réflexe : <b>regarde ce qui précède le nom.</b> Un simple وَ ou فَ, lui, n’agit pas.','هَذِهِ دُرُوسُنَا الثَّلَاثَةُ الْقَادِمَةُ. وَأَمَّا الْوَاوُ وَالْفَاءُ فَلَا تَعْمَلَانِ فِي الْمُبْتَدَإِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`Leur état : ${ar('رَفْعٌ')} pour les deux`,'حُكْمُهُمَا الرَّفْعُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Déclinables, ils sont ${ar('مَرْفُوعَانِ')} et tu nommes leur signe. Figés, ils sont ${ar('فِي مَحَلِّ رَفْعٍ')}. Les formules sont celles que tu connais, seul le premier pilier de l’analyse change.`,
             'إِنْ كَانَا مُعْرَبَيْنِ فَهُمَا مَرْفُوعَانِ، وَإِنْ كَانَا مَبْنِيَّيْنِ فَهُمَا فِي مَحَلِّ رَفْعٍ.')}</p>
    </div>
    <p class="step-label">${T('Les deux déclinables','مُعْرَبَانِ')}</p>
    ${CARDS([['اللَّهُ','112:2',MB('damma')],['الصَّمَدُ','112:2',KB('damma')]])}
    <p class="step-label">${T('Les deux figés : « C’est lui qui… »','مَبْنِيَّانِ')}</p>
    ${CARDS([['فَذَٰلِكَ','107:2',MX('suk')],['الَّذِي','107:2',KX('suk')]])}
    <p class="small muted">${T(`Dans ${ar('ذَٰلِكَ')}, le démonstratif est ${ar('ذَا')}, qui finit par un sukûn ; ${ar('لِ')} et ${ar('كَ')} lui sont seulement ajoutés.`,'اسْمُ الْإِشَارَةِ «ذَا»، وَاللَّامُ لِلْبُعْدِ، وَالْكَافُ لِلْخِطَابِ.')}</p>
    <div class="note">${T(`Ils peuvent aussi se mélanger. Dans ${ar('أَنَا يُوسُفُ')} (12:90), ${ar('أَنَا')} est figé, ${ar('يُوسُفُ')} porte sa ḍamma.`,'وَقَدْ يَكُونُ أَحَدُهُمَا مَبْنِيًّا وَالْآخَرُ مُعْرَبًا، كَمَا فِي «أَنَا يُوسُفُ».')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`Le ${ar('خَبَرٌ')} : un nom, ou une quasi-phrase`,'الْخَبَرُ: مُفْرَدٌ أَوْ شِبْهُ جُمْلَةٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Le ${ar('مُبْتَدَأٌ')} est toujours un nom. Le ${ar('خَبَرٌ')}, lui, a <b>trois formes</b>. Voici les deux premières.`,'الْمُبْتَدَأُ لَا يَكُونُ إِلَّا اسْمًا، وَأَمَّا الْخَبَرُ فَلَهُ <b>ثَلَاثُ صُوَرٍ</b>. وَهَذِهِ الْأُولَى وَالثَّانِيَةُ.')}</p>
    </div>
    <p class="step-label">${T(`1. ${ar('مُفْرَدٌ')} : un seul nom`,'١. الْمُفْرَدُ')}</p>
    ${ROWS([['mar',['الطَّلَاقُ مَرَّتَانِ','2:229'],'مَرَّتَانِ',{fr:'« Le divorce, c’est deux fois. » Le signe du رَفْعٌ est l’alif.',ar:'خَبَرٌ مَرْفُوعٌ، وَعَلَامَةُ رَفْعِهِ الْأَلِفُ.'}]])}
    <div class="note">${T(`Attention au mot ${ar('مُفْرَدٌ')}. D’habitude il veut dire « singulier ». Ici il veut dire <b>« pas une phrase »</b> : ${ar('مَرَّتَانِ')} est un duel, et pourtant c’est un ${ar('خَبَرٌ مُفْرَدٌ')}.`,'الْمُفْرَدُ هُنَا مَا لَيْسَ جُمْلَةً وَلَا شِبْهَ جُمْلَةٍ، فَالْمُثَنَّى «مَرَّتَانِ» خَبَرٌ مُفْرَدٌ.')}</div>
    <p class="step-label">${T(`2. ${ar('شِبْهُ جُمْلَةٍ')} : une quasi-phrase`,'٢. شِبْهُ الْجُمْلَةِ')}</p>
    ${ROWS([['mar',['الْحَمْدُ لِلَّهِ','1:2'],'جَارٌّ وَمَجْرُورٌ',{fr:'Préposition et nom : « la louange est à Allah ».',ar:'اللَّامُ وَالِاسْمُ الْمَجْرُورُ بَعْدَهَا.'}],
            ['mar',['وَالرَّكْبُ أَسْفَلَ','8:42'],'ظَرْفٌ',{fr:'Un mot de lieu : « la caravane était plus bas (que vous) ». Il garde sa fatḥa.',ar:'ظَرْفُ مَكَانٍ مَنْصُوبٌ.'}]])}
    <p class="small muted">${T(`Tu ne verras pas de ḍamma sur une quasi-phrase : c’est l’ensemble qui est ${ar('فِي مَحَلِّ رَفْعٍ')}.`,'وَشِبْهُ الْجُمْلَةِ كُلُّهُ فِي مَحَلِّ رَفْعٍ.')}</p>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`Le ${ar('خَبَرٌ')} peut être une phrase`,'الْخَبَرُ جُمْلَةٌ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Troisième forme : ce qu’on dit du premier mot est <b>une petite phrase entière</b>, posée dans la grande. Elle est verbale ou nominale.','الصُّورَةُ الثَّالِثَةُ: أَنْ يَكُونَ الْخَبَرُ <b>جُمْلَةً</b>، فِعْلِيَّةً أَوِ اسْمِيَّةً.')}</p>
    </div>
    <p class="step-label">${T('Une phrase verbale','جُمْلَةٌ فِعْلِيَّةٌ')}</p>
    ${SENT([['وَالشَّمْسُ','36:38','raf',MU],['تَجْرِي','36:38','mar','خَبَرٌ: فِعْلٌ + (هِيَ)']],'Et le soleil court…')}
    <p class="step-label">${T('Une phrase nominale','جُمْلَةٌ اسْمِيَّةٌ')}</p>
    ${SENT([['أُولَٰئِكَ','4:121','raf',MU],['مَأْوَاهُمْ جَهَنَّمُ','4:121','mar','خَبَرٌ: مُبْتَدَأٌ + خَبَرٌ']],'Ceux-là, leur refuge est l’Enfer…')}
    <div class="note">${T(`Dans le second verset, la petite phrase a <b>ses propres piliers</b> : ${ar('مَأْوَا')} est son ${ar('مُبْتَدَأٌ')}, ${ar('جَهَنَّمُ')} son ${ar('خَبَرٌ')}. L’ensemble est le ${ar('خَبَرٌ')} de ${ar('أُولَٰئِكَ')}, ${ar('فِي مَحَلِّ رَفْعٍ')}.`,
                           'فِي الْآيَةِ الثَّانِيَةِ: «مَأْوَا» مُبْتَدَأٌ ثَانٍ، وَ«جَهَنَّمُ» خَبَرُهُ، وَالْجُمْلَةُ مِنْهُمَا فِي مَحَلِّ رَفْعٍ خَبَرُ «أُولَٰئِكَ».')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Trois choses à savoir pour lire le Coran','ثَلَاثَةُ تَنْبِيهَاتٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Trois compléments au livre : sans eux, beaucoup de versets te résisteraient.','ثَلَاثَةُ أُمُورٍ زَائِدَةٌ عَلَى مَا فِي هَذَا الْبَابِ مِنَ الْكِتَابِ، تَلْقَاهَا كَثِيرًا فِي الْقُرْآنِ.')}</p>
    </div>
    <p class="step-label">${T(`1. Le ${ar('خَبَرٌ')} passe parfois devant`,'١. قَدْ يَتَقَدَّمُ الْخَبَرُ')}</p>
    ${SENT([['فِيهَا','88:12','mar','خَبَرٌ مُقَدَّمٌ'],['عَيْنٌ','88:12','raf','مُبْتَدَأٌ مُؤَخَّرٌ'],['جَارِيَةٌ','88:12','oth','نَعْتٌ']],'Là se trouve une source qui coule.')}
    <p class="small muted">${T('Si la phrase s’ouvre par une quasi-phrase, cherche plus loin un nom au رَفْعٌ : c’est lui le مُبْتَدَأٌ.','إِذَا بَدَأَتِ الْجُمْلَةُ بِشِبْهِ جُمْلَةٍ فَابْحَثْ بَعْدَهَا عَنِ اسْمٍ مَرْفُوعٍ.')}</p>
    <p class="step-label">${T(`2. Le ${ar('خَبَرٌ')} n’est pas toujours le mot suivant`,'٢. قَدْ يُفْصَلُ بَيْنَهُمَا')}</p>
    ${SENT([['وَاللَّهُ','85:20','raf',MU],['مِنْ وَرَائِهِمْ','85:20','oth','جَارٌّ وَمَجْرُورٌ'],['مُحِيطٌ','85:20','mar',KH]],'Et Allah, de toutes parts, les cerne.')}
    <p class="small muted">${T('Lis jusqu’au mot qui complète vraiment le sens. Ici, l’information est مُحِيطٌ, « Il cerne ».','اقْرَأْ حَتَّى يَتِمَّ الْمَعْنَى، وَالَّذِي أَتَمَّهُ هُنَا «مُحِيطٌ».')}</p>
    <p class="step-label">${T('3. La petite phrase est reliée par un pronom','٣. فِي جُمْلَةِ الْخَبَرِ ضَمِيرٌ يَرْبِطُهَا')}</p>
    ${SENT([['أُولَٰئِكَ','4:121','raf',MU],['مَأْوَاهُمْ','4:121','mar','هُمْ ← أُولَٰئِكَ']],'Ceux-là, leur refuge…')}
    <p class="small muted">${T(`Le ${ar('هُمْ')} de ${ar('مَأْوَاهُمْ')} renvoie à ${ar('أُولَٰئِكَ')}. Dans ${ar('وَالشَّمْسُ تَجْرِي')}, c’est le pronom caché ${ar('هِيَ')}. Ce lien te confirme que tu as trouvé le bon premier pilier.`,'«هُمْ» يَعُودُ عَلَى «أُولَٰئِكَ»، وَفِي «وَالشَّمْسُ تَجْرِي» الرَّابِطُ ضَمِيرٌ مُسْتَتِرٌ «هِيَ».')}</p>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('La méthode : quatre gestes','الطَّرِيقَةُ: أَرْبَعُ خُطُوَاتٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Devant une phrase, fais toujours ces quatre gestes, dans cet ordre.','اِتَّبِعْ هَذِهِ الْخُطُوَاتِ مُرَتَّبَةً:')}</p>
    </div>
    <div class="card">
      <p style="margin:0 0 8px">${T(`<b>1. Regarde le début.</b> Un verbe : leçons 7 et 8. Un nom, sans ${ar('نَاسِخٌ')} devant : c’est notre leçon.`,'<b>١. انْظُرْ إِلَى أَوَّلِ الْجُمْلَةِ:</b> أَفِعْلٌ هُوَ أَمِ اسْمٌ؟ وَهَلْ قَبْلَهُ نَاسِخٌ؟')}</p>
      <p style="margin:0 0 8px">${T(`<b>2. De qui parle-t-on ?</b> C’est le ${ar('مُبْتَدَأٌ')}, un nom au ${ar('رَفْعٌ')}.`,'<b>٢. عَمَّنْ نَتَحَدَّثُ؟</b> هُوَ الْمُبْتَدَأُ.')}</p>
      <p style="margin:0 0 8px">${T(`<b>3. Qu’en dit-on ?</b> C’est le ${ar('خَبَرٌ')}. Un nom, une quasi-phrase ou une phrase ?`,'<b>٣. بِمَ أَخْبَرْنَا عَنْهُ؟</b> هُوَ الْخَبَرُ: مُفْرَدٌ، أَوْ شِبْهُ جُمْلَةٍ، أَوْ جُمْلَةٌ.')}</p>
      <p style="margin:0">${T(`<b>4. Dis les deux formules.</b> Déclinable : ${ar('مَرْفُوعٌ')} et son signe. Figé, quasi-phrase ou phrase : ${ar('فِي مَحَلِّ رَفْعٍ')}.`,'<b>٤. أَعْرِبْهُمَا:</b> الْمُعْرَبُ مَرْفُوعٌ، وَالْمَبْنِيُّ وَشِبْهُ الْجُمْلَةِ وَالْجُمْلَةُ فِي مَحَلِّ رَفْعٍ.')}</p>
    </div>
    ${CARDS([['وَاللَّهُ','2:216',MB('damma')],['يَعْلَمُ','2:216',KIND.khfi]])}${REPLAY()}`
];

/* ---------- 3. Les deux piliers : trouver le مُبْتَدَأٌ, le خَبَرٌ, puis la forme du خَبَرٌ ----------
   m = place du مُبْتَدَأٌ ; k = places du خَبَرٌ ; m2 = مُبْتَدَأٌ de la petite phrase ; a, b = leurs analyses. */
const SORTS = ['khmuf','khsh','khfi','khis'];
const LAB = [
  {k:'tap', ref:'24:35', words:['اللَّهُ','نُورُ','السَّمَاوَاتِ','وَالْأَرْضِ'], m:0, kh:[1], a:MB('damma'), b:KB('damma'), fr:'« Allah est la lumière des cieux et de la terre ». السَّمَاوَاتِ complète le nom نُورُ : il est au جَرٌّ, ce n’est pas le خَبَرٌ.'},
  {k:'tap', ref:'55:5', words:['الشَّمْسُ','وَالْقَمَرُ','بِحُسْبَانٍ'], m:0, kh:[2], a:MB('damma'), b:KIND.khsh, fr:'« Le soleil et la lune suivent un calcul précis ». الْقَمَرُ est coordonné au premier nom par وَ.'},
  {k:'tap', ref:'39:23', words:['اللَّهُ','نَزَّلَ','أَحْسَنَ','الْحَدِيثِ'], m:0, kh:[1,2,3], a:MB('damma'), b:KIND.khfi, fr:'« Allah a fait descendre la plus belle des paroles ». Le sujet du verbe est caché, هُوَ : il renvoie au premier mot.'},
  {k:'tap', ref:'3:185', words:['كُلُّ','نَفْسٍ','ذَائِقَةُ','الْمَوْتِ'], m:0, kh:[2], a:MB('damma'), b:KB('damma'), fr:'« Toute âme goûte la mort ». Deux noms suivis chacun de leur complément : repère les deux ḍammas.'},
  {k:'tap', ref:'4:121', words:['أُولَٰئِكَ','مَأْوَاهُمْ','جَهَنَّمُ'], m:0, m2:1, kh:[1,2], a:MX('kas'), b:KIND.khis, fr:'« Ceux-là, leur refuge est l’Enfer ». Le pronom هُمْ relie la petite phrase au premier mot.'},
  {k:'tap', ref:'57:4', words:['وَهُوَ','مَعَكُمْ'], m:0, kh:[1], a:MX('fat'), b:KIND.khsh, fr:'« Et Il est avec vous ». مَعَ est un ظَرْفٌ : avec son complément, il forme une quasi-phrase.'},
  {k:'tap', ref:'18:46', words:['الْمَالُ','وَالْبَنُونَ','زِينَةُ','الْحَيَاةِ','الدُّنْيَا'], m:0, kh:[2], a:MB('damma'), b:KB('damma'), fr:'« Les biens et les enfants sont la parure de la vie d’ici-bas ». الْبَنُونَ est coordonné au premier nom.'},
  {k:'tap', ref:'2:228', words:['وَالْمُطَلَّقَاتُ','يَتَرَبَّصْنَ','بِأَنْفُسِهِنَّ'], m:0, kh:[1,2], a:MB('damma'), b:KIND.khfi, fr:'« Les femmes divorcées observent un délai ». Le sujet du verbe est le نَ collé à la fin : il renvoie au premier mot.'},
  {k:'tap', ref:'51:22', words:['وَفِي','السَّمَاءِ','رِزْقُكُمْ'], m:2, kh:[0,1], a:MR('damma'), b:KIND.khsh, fr:'« Et dans le ciel se trouve votre subsistance ». Le خَبَرٌ est passé devant ; le nom au رَفْعٌ vient après.'},
  {k:'tap', ref:'85:20', words:['وَاللَّهُ','مِنْ','وَرَائِهِمْ','مُحِيطٌ'], m:0, kh:[3], a:MB('damma'), b:KB('damma'), fr:'« Et Allah, de toutes parts, les cerne ». La quasi-phrase est au milieu, mais l’information est مُحِيطٌ.'},
  {k:'tap', ref:'8:73', words:['وَالَّذِينَ','كَفَرُوا','بَعْضُهُمْ','أَوْلِيَاءُ','بَعْضٍ'], m:0, m2:2, kh:[2,3,4], a:MX('fat'), b:KIND.khis, fr:'« Ceux qui ont mécru sont alliés les uns des autres ». كَفَرُوا complète le relatif الَّذِينَ ; le خَبَرٌ commence après.'},
  {k:'tap', ref:'6:59', words:['وَعِنْدَهُ','مَفَاتِحُ','الْغَيْبِ'], m:1, kh:[0], a:MR('damma'), b:KIND.khsh, fr:'« C’est auprès de Lui que sont les clés de l’invisible ». عِنْدَ est un ظَرْفٌ, placé devant.'}
];
const ASK = [
  {fr:'Geste 1 : de qui, ou de quoi, parle-t-on ? Touche le مُبْتَدَأٌ.', ar:'الْخُطْوَةُ ١: الْمِسِ الْمُبْتَدَأَ.'},
  {fr:'Geste 2 : qu’en dit-on ? Touche le premier mot du خَبَرٌ.', ar:'الْخُطْوَةُ ٢: الْمِسْ أَوَّلَ الْخَبَرِ.'},
  {fr:'Geste 3 : quelle forme a ce خَبَرٌ ?', ar:'الْخُطْوَةُ ٣: مَا نَوْعُ هَذَا الْخَبَرِ؟'}];
const HINT = [
  {fr:'Cherche un nom au رَفْعٌ, sans préposition ni nom qui le tienne. Une quasi-phrase peut être passée devant lui.', ar:'ابْحَثْ عَنِ اسْمٍ مَرْفُوعٍ، وَقَدْ يَتَقَدَّمُ عَلَيْهِ شِبْهُ الْجُمْلَةِ.'},
  {fr:'Lequel de ces mots complète le sens ? Un nom au جَرٌّ complète seulement son voisin.', ar:'مَا الَّذِي أَتَمَّ الْمَعْنَى؟'},
  {fr:'Un nom seul au رَفْعٌ ? Une préposition ou un mot de lieu ? Un verbe ? Ou deux nouveaux piliers ?', ar:'أَهُوَ اسْمٌ مَرْفُوعٌ، أَمْ جَارٌّ أَوْ ظَرْفٌ، أَمْ فِعْلٌ، أَمْ مُبْتَدَأٌ وَخَبَرٌ؟'}];
const HINT2 = {fr:'C’est bien un مُبْتَدَأٌ, mais celui de la petite phrase. Cherche celui de la grande : le tout premier.', ar:'هَذَا مُبْتَدَأُ الْجُمْلَةِ الصُّغْرَى، فَابْحَثْ عَنْ مُبْتَدَإِ الْجُمْلَةِ الْكُبْرَى.'};
if (saved.lab9) L9.ui.lab.st = saved.lab9;
L9.renderLab = () => {
  const d = L9.ui.lab, w = LAB[d.w], full = d.n===3;
  const cls = i => d.n>0 && i===w.m ? 'on raf' : d.n>1 && w.kh.includes(i) ? 'on mar' : d.bad===String(i) ? 'wrong' : '';
  const hint = d.n===0 && w.m2!==undefined && d.bad===String(w.m2) ? HINT2 : HINT[d.n];
  return `
    <p class="kicker">${T('Étape 3 · Les deux piliers','الْخُطْوَةُ ٣ · الرُّكْنَانِ')}</p>
    <h1>${T('Trouve les deux piliers','أَيْنَ الرُّكْنَانِ؟')}</h1>
    <div class="prof">${PROF()}<p>${T('Chaque passage est une phrase nominale. Trouve de qui on parle, ce qu’on en dit, puis la forme du خَبَرٌ.','كُلُّ مَقْطَعٍ جُمْلَةٌ اسْمِيَّةٌ. عَيِّنِ الْمُبْتَدَأَ، ثُمَّ الْخَبَرَ، ثُمَّ نَوْعَ الْخَبَرِ.')}</p></div>
    <div class="word-pick small5" role="group">${LAB.map((x,i)=>`<button type="button" data-l9w="${i}" class="${i===d.w?'on':''} ${d.st[i]?'found':''}" aria-label="${T('Passage','الْمَقْطَعُ')} ${AN(i+1)}">${AN(i+1)}</button>`).join('')}</div>
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((t,i)=>`<button type="button" lang="ar" data-l9t="${i}" class="${cls(i)}" ${d.n>1?'disabled':''}>${t}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${full ? `<span class="chip raf">${ar(w.words[w.m])}</span><span class="formule" lang="ar" dir="rtl">${phrase(w.a)}</span>
      <span class="chip mar">${ar((w.b.c==='khmuf' ? [w.kh[0]] : w.kh).map(i=>w.words[i]).join(' '))}</span><span class="formule" lang="ar" dir="rtl">${phrase(w.b)}</span>${T(`<div class="lab-msg">${w.fr}</div>`,'')}` : ''}
    </div>
    ${full ? `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l9next="1">${T('Passage suivant','الْمَقْطَعُ التَّالِي')}</button></div>`
      : `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(hint)}` : L(ASK[d.n])}</p>
    ${d.n===2 ? `<div class="signs c2" role="group">${SORTS.map(k=>`<button type="button" data-l9a="${k}" class="${d.bad===k?'wrong':''}"><span>${CATS[k].sar}</span>${T(`<small>${CATS[k].sfr}</small>`,'')}</button>`).join('')}</div>` : ''}`}
    <p class="step-label">${T(`${Object.keys(d.st).length} / ${LAB.length} passages résolus`,`${AN(Object.keys(d.st).length)} / ${AN(LAB.length)}`)}</p>`;
};
L9.onClick = e => {
  const d = L9.ui.lab, w = LAB[d.w], go = i => { d.w = i; d.n = 0; d.bad = null; render(); return true; };
  const pick = e.target.closest('[data-l9w]'); if (pick) return go(+pick.dataset.l9w);
  if (e.target.closest('[data-l9next]')){
    const left = [...LAB.keys()].map(k=>(d.w+1+k)%LAB.length); return go(left.find(k=>!d.st[k]) ?? left[0]);
  }
  const word = e.target.closest('[data-l9t]'), choice = e.target.closest('[data-l9a]');
  if (!word && !choice) return false;
  const v = word ? word.dataset.l9t : choice.dataset.l9a;
  if (word && d.n===1 && +v===w.m) return true;   // le مُبْتَدَأٌ déjà trouvé : rien à corriger
  /* Tout mot du groupe est accepté : l'élève a bien vu où se trouve le خَبَرٌ. */
  const good = d.n===0 ? +v===w.m : d.n===1 ? w.kh.includes(+v) : v===w.b.c;
  if (good){
    d.n++; d.bad = null;
    if (d.n===3){ d.st[d.w] = 1; saved.lab9 = d.st; persist(); }
  } else d.bad = v;
  render(true); return true;
};

/* ---------- 4. Versets ---------- */
L9.exTitle = {fr:'Repère les deux piliers', ar:'عَيِّنِ الْمُبْتَدَأَ وَالْخَبَرَ'};
L9.exProf = {fr:'Pour chaque verset, demande-toi de qui on parle, puis ce qu’on en dit. Touche ensuite les mots pour vérifier. Bleu : le مُبْتَدَأٌ. Turquoise : le خَبَرٌ, qu’il tienne en un mot ou en plusieurs.',
             ar:'اسْأَلْ فِي كُلِّ آيَةٍ: عَمَّنْ نَتَحَدَّثُ؟ وَبِمَ أَخْبَرْنَا عَنْهُ؟ ثُمَّ الْمِسِ الْكَلِمَاتِ لِتَتَأَكَّدَ.'};
L9.exLegend = () => `<div class="legend">${['mubt','khab','reste'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …]). */
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', note); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], x[2]));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
const LIA = ['Sa ḍamma ne sert qu’à la liaison.','وَحُرِّكَتِ الْمِيمُ لِالْتِقَاءِ السَّاكِنَيْنِ.'];
L9.verses = [
  {ref:'112:2', tr:'Allah est Celui dont tous ont besoin.', words:[
    M('اللَّهُ', MB('damma'), ['De qui parle-t-on ? D’Allah.','وَهُوَ أَوَّلُ الْجُمْلَةِ.']),
    M('الصَّمَدُ', KB('damma'), ['Qu’en dit-on ? Que toute créature a besoin de Lui.','وَبِهِ تَمَّ الْمَعْنَى.'])]},
  {ref:'48:29', tr:'Muhammad est le messager d’Allah…', words:[
    M('مُحَمَّدٌ', MB('damma')),
    M('رَسُولُ', KB('damma'), ['Pas de tanwîn, car un complément le suit.','وَهُوَ مُضَافٌ.']),
    M('اللَّهِ', O(U('mdf','jarr','kasra')))]},
  {ref:'97:3', tr:'La nuit du Destin est meilleure que mille mois.', words:[
    M('لَيْلَةُ', MB('damma')),
    M('الْقَدْرِ', O(U('mdf','jarr','kasra')), ['Il complète لَيْلَةُ : ce n’est pas encore l’information.','وَلَيْسَ هُوَ الْخَبَرَ.']),
    M('خَيْرٌ', KB('damma'), ['Voilà ce qu’on dit de cette nuit.','وَبِهِ تَمَّ الْمَعْنَى.']),
    M('مِنْ', H('suk')),
    M('أَلْفِ', O(U('majr','jarr','kasra'))),
    M('شَهْرٍ', O(U('mdf','jarr','kasra')))]},
  {ref:'12:90', tr:'Je suis Joseph, et voici mon frère.', words:[
    M('أَنَا', MX('suk')),
    M('يُوسُفُ', KB('damma')),
    M('وَهَٰذَا', [['وَ',H('fat')],['هَٰذَا',MX('suk'),['Une seconde phrase nominale commence.','وَهُوَ أَوَّلُ جُمْلَةٍ ثَانِيَةٍ.']]]),
    M('أَخِي', [['أَخِـ',KB('dammaq'),['La ḍamma ne se prononce pas, à cause du ي de « mon ».','مَنَعَ مِنْ ظُهُورِهَا اشْتِغَالُ الْمَحَلِّ بِحَرَكَةِ الْمُنَاسَبَةِ.']],['ـي',O(X('mdf','jarr','suk'))]])]},
  {ref:'107:2', tr:'C’est bien lui qui repousse l’orphelin.', words:[
    M('فَذَٰلِكَ', [['فَـ',H('fat')],['ذَٰلِكَ',MX('suk'),['On parle ici de ذَا ; لِ et كَ lui sont seulement ajoutés.','أَيْ «ذَا»، وَاللَّامُ لِلْبُعْدِ وَالْكَافُ لِلْخِطَابِ.']]]),
    M('الَّذِي', KX('suk'), ['Figé lui aussi : aucun des deux piliers ne montre de ḍamma.','وَهُوَ اسْمٌ مَوْصُولٌ.']),
    M('يَدُعُّ', O(U('mud','raf','damma')), ['Ce verbe complète le relatif الَّذِي.','وَالْجُمْلَةُ صِلَةُ الْمَوْصُولِ.']),
    M('الْيَتِيمَ', O(U('maf','nasb','fatha')))]},
  {ref:'2:229', tr:'Le divorce est permis deux fois…', words:[
    M('الطَّلَاقُ', MB('damma')),
    M('مَرَّتَانِ', KB('alif'), ['C’est un duel, et pourtant un خَبَرٌ مُفْرَدٌ : un nom, pas une phrase.','لِأَنَّهُ مُثَنًّى.'])]},
  {ref:'1:2', tr:'La louange est à Allah, Seigneur des mondes.', words:[
    M('الْحَمْدُ', MB('damma')),
    M('لِلَّهِ', [['لِ',SH(Q('harf','kas'))],['لَّهِ',SH(U('majr','jarr','kasra')),ALL.khsh]]),
    M('رَبِّ', O(U('nat','jarr','kasra'))),
    M('الْعَالَمِينَ', O(U('mdf','jarr','ya')))]},
  {ref:'8:42', tr:'… et la caravane était plus bas que vous.', words:[
    M('وَالرَّكْبُ', [['وَ',H('fat')],['الرَّكْبُ',MB('damma')]]),
    M('أَسْفَلَ', SH(U('zam','nasb','fatha')), ['Le mot de lieu garde son نَصْبٌ ; la quasi-phrase, elle, tient la place du خَبَرٌ.','وَشِبْهُ الْجُمْلَةِ فِي مَحَلِّ رَفْعٍ خَبَرٌ.']),
    M('مِنْكُمْ', [['مِنْـ',H('suk')],['ـكُمْ',O(X('pron','jarr','suk'))]])]},
  {ref:'36:38', tr:'Et le soleil court vers un terme qui lui est fixé.', words:[
    M('وَالشَّمْسُ', [['وَ',H('fat')],['الشَّمْسُ',MB('damma')]]),
    M('تَجْرِي', VF(U('mud','raf','dammaq')), ALL.khfi('هِيَ')),
    M('لِمُسْتَقَرٍّ', [['لِـ',H('kas')],['مُسْتَقَرٍّ',O(U('majr','jarr','kasra'))]]),
    M('لَهَا', [['لَـ',H('fat')],['ـهَا',O(X('pron','jarr','suk'))]])]},
  {ref:'2:216', tr:'Et Allah sait, alors que vous ne savez pas.', words:[
    M('وَاللَّهُ', [['وَ',H('fat')],['اللَّهُ',MB('damma')]]),
    M('يَعْلَمُ', VF(U('mud','raf','damma')), ALL.khfi('هُوَ')),
    M('وَأَنْتُمْ', [['وَ',H('fat')],['أَنْتُمْ',MX('suk'),['Second مُبْتَدَأٌ, dans une seconde phrase.','وَهُوَ أَوَّلُ جُمْلَةٍ ثَانِيَةٍ.']]]),
    M('لَا', VF(Q('harf','suk')), ['La négation ouvre la phrase verbale.','وَهِيَ نَافِيَةٌ.']),
    M('تَعْلَمُونَ', [['تَعْلَمُونَ',VF(U('mud','raf','nun'))],['ـو',VF(X('fail','raf','suk')),ALL.khfw]])]},
  {ref:'55:6', tr:'Et l’herbe et les arbres se prosternent.', words:[
    M('وَالنَّجْمُ', [['وَ',H('fat')],['النَّجْمُ',MB('damma')]]),
    M('وَالشَّجَرُ', [['وَ',H('fat')],['الشَّجَرُ',O(U('atf','raf','damma')),['Relié au premier nom, il prend son état.','عَلَى «النَّجْمُ».']]]),
    M('يَسْجُدَانِ', [['يَسْجُدَانِ',VF(U('mud','raf','nun'))],['ـا',VF(X('fail','raf','suk')),['« Tous deux » : l’alif renvoie aux deux noms. '+ALL.khfw[0],'وَهِيَ أَلِفُ الِاثْنَيْنِ، '+ALL.khfw[1]]]])]},
  {ref:'9:71', tr:'Les croyants et les croyantes sont alliés les uns des autres.', words:[
    M('وَالْمُؤْمِنُونَ', [['وَ',H('fat')],['الْمُؤْمِنُونَ',MB('waw')]]),
    M('وَالْمُؤْمِنَاتُ', [['وَ',H('fat')],['الْمُؤْمِنَاتُ',O(U('atf','raf','damma'))]]),
    M('بَعْضُهُمْ', [['بَعْضُـ',IS(U('mub2','raf','damma')),['Il ouvre une petite phrase nominale.','وَهُوَ أَوَّلُ الْجُمْلَةِ الصُّغْرَى.']],['ـهُمْ',IS(X('mdf','jarr','suk')),['Ce pronom relie la petite phrase aux croyants.','وَهُوَ الرَّابِطُ.']]]),
    M('أَوْلِيَاءُ', IS(U('khab2','raf','damma')), ['La petite phrase entière est le خَبَرٌ de الْمُؤْمِنُونَ.','وَالْجُمْلَةُ الِاسْمِيَّةُ فِي مَحَلِّ رَفْعٍ خَبَرُ الْمُبْتَدَإِ الْأَوَّلِ.']),
    M('بَعْضٍ', IS(U('mdf','jarr','kasra')))]},
  {ref:'2:257', tr:'Et ceux qui ont mécru ont pour alliés les fausses divinités.', words:[
    M('وَالَّذِينَ', [['وَ',H('fat')],['الَّذِينَ',MX('fat')]]),
    M('كَفَرُوا', [['كَفَرُ',O(Q('madi','dam'))],['وا',O(X('fail','raf','suk')),['Verbe et sujet complètent le relatif, ce n’est pas encore le خَبَرٌ.','وَالْجُمْلَةُ صِلَةُ الْمَوْصُولِ.']]]),
    M('أَوْلِيَاؤُهُمُ', [['أَوْلِيَاؤُ',IS(U('mub2','raf','damma'))],['هُمُ',IS(X('mdf','jarr','suk')),['Il relie la petite phrase à الَّذِينَ. '+LIA[0],'وَهُوَ الرَّابِطُ، '+LIA[1]]]]),
    M('الطَّاغُوتُ', IS(U('khab2','raf','damma')), ['La petite phrase entière est le خَبَرٌ de الَّذِينَ.','وَالْجُمْلَةُ الِاسْمِيَّةُ فِي مَحَلِّ رَفْعٍ خَبَرُ الْمُبْتَدَإِ الْأَوَّلِ.'])]},
  {ref:'88:12', tr:'Là se trouve une source qui coule.', words:[
    M('فِيهَا', [['فِيـ',SH(Q('harf','suk'))],['ـهَا',SH(X('pron','jarr','suk')),['Avec فِي, il forme le خَبَرٌ : une quasi-phrase, passée devant.','وَشِبْهُ الْجُمْلَةِ فِي مَحَلِّ رَفْعٍ خَبَرٌ مُقَدَّمٌ.']]]),
    M('عَيْنٌ', MR('damma'), ['Le nom au رَفْعٌ vient après : c’est de cette source qu’on parle.','وَقَدْ تَقَدَّمَ عَلَيْهِ خَبَرُهُ.']),
    M('جَارِيَةٌ', O(U('nat','raf','damma')), ['Il décrit la source.','لِـ«عَيْنٌ».'])]},
  {ref:'109:6', tr:'À vous votre religion, et à moi ma religion.', words:[
    M('لَكُمْ', [['لَـ',SH(Q('harf','fat'))],['ـكُمْ',SH(X('pron','jarr','suk')),['Quasi-phrase passée devant : c’est le خَبَرٌ.','وَشِبْهُ الْجُمْلَةِ فِي مَحَلِّ رَفْعٍ خَبَرٌ مُقَدَّمٌ.']]]),
    M('دِينُكُمْ', [['دِينُـ',MR('damma')],['ـكُمْ',O(X('mdf','jarr','suk'))]]),
    M('وَلِيَ', [['وَ',H('fat')],['لِـ',SH(Q('harf','kas'))],['ـيَ',SH(X('pron','jarr','fat')),['Même construction : le خَبَرٌ d’abord.','وَشِبْهُ الْجُمْلَةِ فِي مَحَلِّ رَفْعٍ خَبَرٌ مُقَدَّمٌ.']]]),
    M('دِينِ', MR('dammaq'), ['C’est دِينِي, « ma religion » : le ي n’est pas écrit, et sa kasra cache la ḍamma.','وَأَصْلُهُ «دِينِي»، حُذِفَتِ الْيَاءُ وَبَقِيَتِ الْكَسْرَةُ دَلِيلًا عَلَيْهَا.'])]}
];

/* ---------- 5. Exercices ---------- */
const C9 = (set,ref,pre,hl,post,a,fr,arr) => ({k:'choice', set, ref, pre, hl, post, a, why:{fr,ar:arr}});
const T9 = (ref, words, a, qf, qa, wf, wa) => ({k:'tap', ref, words, a, q:{fr:qf, ar:qa}, why:{fr:wf, ar:wa}});
/* La bonne réponse en premier : l'ordre est mélangé à l'affichage. */
const S9 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w9 = t => `<span class="ar" lang="ar">${t}</span>`;
const TAPM = ['Touche le <b>مُبْتَدَأٌ</b>.','الْمِسِ <b>الْمُبْتَدَأَ</b>.'];
const TAPK = ['Touche le <b>خَبَرٌ</b>.','الْمِسِ <b>الْخَبَرَ</b>.'];
L9.Q = [
  C9('nomv','29:44','خَلَقَ ','اللَّهُ',' السَّمَاوَاتِ وَالْأَرْضَ بِالْحَقِّ','fail','Le verbe vient d’abord : le nom qui le suit est son sujet.','لِأَنَّ الْفِعْلَ قَبْلَهُ.'),
  C9('nomv','24:45','وَ','اللَّهُ',' خَلَقَ كُلَّ دَابَّةٍ مِنْ مَاءٍ','mubt','Le nom vient d’abord. La phrase verbale qui suit est son خَبَرٌ.','لِأَنَّهُ أَوَّلُ الْجُمْلَةِ، وَالْجُمْلَةُ الْفِعْلِيَّةُ خَبَرُهُ.'),
  C9('nomv','3:18','شَهِدَ ','اللَّهُ',' أَنَّهُ لَا إِلَٰهَ إِلَّا هُوَ','fail','شَهِدَ est un verbe : phrase verbale.','فَاعِلُ «شَهِدَ».'),
  C9('nomv','63:1','وَ','اللَّهُ',' يَشْهَدُ إِنَّ الْمُنَافِقِينَ لَكَاذِبُونَ','mubt','Le وَ n’agit pas. Le nom ouvre la phrase, et le sujet de يَشْهَدُ est caché.','مُبْتَدَأٌ، وَفَاعِلُ «يَشْهَدُ» مُسْتَتِرٌ.'),
  C9('mk','97:3','لَيْلَةُ الْقَدْرِ ','خَيْرٌ',' مِنْ أَلْفِ شَهْرٍ','khab','Que dit-on de cette nuit ? Qu’elle est meilleure.','بِهِ تَمَّ الْمَعْنَى.'),
  C9('mk','87:17','وَ','الْآخِرَةُ',' خَيْرٌ وَأَبْقَىٰ','mubt','On parle de la vie dernière ; خَيْرٌ, « meilleure », est l’information.','مُبْتَدَأٌ مَرْفُوعٌ بِالضَّمَّةِ.'),
  C9('mk','24:35','اللَّهُ نُورُ ','السَّمَاوَاتِ',' وَالْأَرْضِ','reste','Piège ! Il est au جَرٌّ : il complète نُورُ, et c’est نُورُ le خَبَرٌ.','مُضَافٌ إِلَيْهِ، وَالْخَبَرُ «نُورُ».'),
  C9('mk','33:6','وَأَزْوَاجُهُ ','أُمَّهَاتُهُمْ','','khab','« Ses épouses sont leurs mères » : voilà ce qu’on dit d’elles.','خَبَرٌ مَرْفُوعٌ بِالضَّمَّةِ.'),
  C9('mk','36:63','','هَٰذِهِ',' جَهَنَّمُ الَّتِي كُنْتُمْ تُوعَدُونَ','mubt','Un démonstratif ouvre la phrase. Figé, il est فِي مَحَلِّ رَفْعٍ.','اسْمُ إِشَارَةٍ فِي مَحَلِّ رَفْعٍ.'),
  C9('mk','49:10','إِنَّمَا ','الْمُؤْمِنُونَ',' إِخْوَةٌ','mubt','Le مَا collé à إِنَّ l’empêche d’agir : le nom reste au رَفْعٌ, signe و.','«مَا» كَفَّتْ «إِنَّ» عَنِ الْعَمَلِ.'),
  C9('mk','88:13','فِيهَا ','سُرُرٌ',' مَرْفُوعَةٌ','mubt','« Là se trouvent des lits élevés ». La quasi-phrase est passée devant.','مُبْتَدَأٌ مُؤَخَّرٌ.'),
  C9('khsorte','18:46','الْمَالُ وَالْبَنُونَ ','زِينَةُ',' الْحَيَاةِ الدُّنْيَا','khmuf','Un nom au رَفْعٌ : خَبَرٌ مُفْرَدٌ.','اسْمٌ مَرْفُوعٌ.'),
  C9('khsorte','49:10','إِنَّمَا الْمُؤْمِنُونَ ','إِخْوَةٌ','','khmuf','Piège ! C’est un pluriel, « des frères », mais مُفْرَدٌ veut dire ici « pas une phrase ».','جَمْعٌ، وَلَكِنَّهُ لَيْسَ جُمْلَةً وَلَا شِبْهَ جُمْلَةٍ.'),
  C9('khsorte','55:5','الشَّمْسُ وَالْقَمَرُ ','بِحُسْبَانٍ','','khsh','بِ est une préposition : avec son nom, elle forme une quasi-phrase.','جَارٌّ وَمَجْرُورٌ.'),
  C9('khsorte','8:66','وَاللَّهُ ','مَعَ الصَّابِرِينَ','','khsh','مَعَ, « avec », est un ظَرْفٌ : quasi-phrase.','ظَرْفٌ وَمُضَافٌ إِلَيْهِ.'),
  C9('khsorte','30:11','اللَّهُ ','يَبْدَأُ الْخَلْقَ','','khfi','Un verbe, son sujet caché هُوَ et son complément : une phrase verbale.','فِعْلٌ وَفَاعِلٌ مُسْتَتِرٌ وَمَفْعُولٌ بِهِ.'),
  C9('khsorte','16:20','وَهُمْ ','يُخْلَقُونَ','','khfi','Un verbe passif et son remplaçant, le و : c’est aussi une phrase verbale.','فِعْلٌ وَنَائِبُ فَاعِلٍ.'),
  C9('khsorte','3:136','أُولَٰئِكَ ','جَزَاؤُهُمْ مَغْفِرَةٌ',' مِنْ رَبِّهِمْ','khis','« Leur récompense est un pardon » : une petite phrase avec ses deux piliers.','مُبْتَدَأٌ ثَانٍ وَخَبَرُهُ.'),
  C9('khsorte','2:257','وَالَّذِينَ كَفَرُوا ','أَوْلِيَاؤُهُمُ الطَّاغُوتُ','','khis','أَوْلِيَاءُ et الطَّاغُوتُ sont les deux piliers de la petite phrase.','مُبْتَدَأٌ ثَانٍ وَخَبَرُهُ.'),
  C9('khsorte','109:6','','لَكُمْ',' دِينُكُمْ وَلِيَ دِينِ','khsh','Préposition et pronom, passés devant le مُبْتَدَأٌ.','جَارٌّ وَمَجْرُورٌ، خَبَرٌ مُقَدَّمٌ.'),
  T9('18:46',['الْمَالُ','وَالْبَنُونَ','زِينَةُ','الْحَيَاةِ','الدُّنْيَا'],0,...TAPM,'On parle des biens. الْبَنُونَ, « les enfants », lui est coordonné par وَ.','«الْمَالُ» مُبْتَدَأٌ، وَ«الْبَنُونَ» مَعْطُوفٌ عَلَيْهِ.'),
  T9('2:115',['وَلِلَّهِ','الْمَشْرِقُ','وَالْمَغْرِبُ'],1,...TAPM,'« À Allah appartiennent l’Orient et l’Occident ». لِلَّهِ est au جَرٌّ : c’est le خَبَرٌ, passé devant.','«الْمَشْرِقُ» مُبْتَدَأٌ مُؤَخَّرٌ.'),
  T9('2:216',['وَاللَّهُ','يَعْلَمُ','وَأَنْتُمْ','لَا','تَعْلَمُونَ'],[0,2],'Deux phrases, donc deux <b>مُبْتَدَأٌ</b>. Touche l’un des deux.','فِي الْآيَةِ <b>مُبْتَدَآنِ</b>. الْمِسْ أَحَدَهُمَا.','اللَّهُ et أَنْتُمْ ouvrent chacun une phrase ; le خَبَرٌ est chaque fois une phrase verbale.','«اللَّهُ» وَ«أَنْتُمْ»، وَخَبَرُ كُلٍّ مِنْهُمَا جُمْلَةٌ فِعْلِيَّةٌ.'),
  T9('3:185',['كُلُّ','نَفْسٍ','ذَائِقَةُ','الْمَوْتِ'],2,...TAPK,'Que dit-on de toute âme ? Qu’elle goûtera la mort. نَفْسٍ est au جَرٌّ, il complète كُلُّ.','«ذَائِقَةُ» خَبَرٌ مَرْفُوعٌ بِالضَّمَّةِ.'),
  T9('2:25',['وَهُمْ','فِيهَا','خَالِدُونَ'],2,...TAPK,'« Ils y demeureront éternellement » : l’information est خَالِدُونَ, au رَفْعٌ par le و. فِيهَا précise seulement le lieu.','«خَالِدُونَ» خَبَرٌ مَرْفُوعٌ بِالْوَاوِ.'),
  T9('82:19',['وَالْأَمْرُ','يَوْمَئِذٍ','لِلَّهِ'],2,...TAPK,'« Ce jour-là, le commandement est à Allah ». يَوْمَئِذٍ dit seulement quand.','«لِلَّهِ» شِبْهُ جُمْلَةٍ فِي مَحَلِّ رَفْعٍ خَبَرٌ.'),
  T9('39:67',['وَالسَّمَاوَاتُ','مَطْوِيَّاتٌ','بِيَمِينِهِ'],1,...TAPK,'« Et les cieux seront pliés dans Sa main droite » : le nom au رَفْعٌ est l’information.','«مَطْوِيَّاتٌ» خَبَرٌ مَرْفُوعٌ بِالضَّمَّةِ.'),
  S9('48:29',`Quelle est la formule de ${w9('رَسُولُ')} dans ${w9('مُحَمَّدٌ رَسُولُ اللَّهِ')} ?`,'مَا إِعْرَابُ «رَسُولُ» فِي «مُحَمَّدٌ رَسُولُ اللَّهِ»؟',
    [[phrase(KB('damma')),'',''],[phrase(MB('damma')),'',''],[phrase(U('mdf','jarr','kasra')),'','']],'Il apporte l’information sur مُحَمَّدٌ, et il porte une ḍamma.','خَبَرٌ مَرْفُوعٌ.'),
  S9('12:90',`Quelle est la formule de ${w9('أَنَا')} dans ${w9('أَنَا يُوسُفُ')} ?`,'مَا إِعْرَابُ «أَنَا» فِي «أَنَا يُوسُفُ»؟',
    [[phrase(MX('suk')),'',''],[phrase(MB('damma')),'',''],[phrase(X('fail','raf','suk')),'','']],'Un pronom est figé : en position de رَفْعٌ, sans signe. Il n’y a pas de verbe, donc pas de فَاعِلٌ.','ضَمِيرٌ مَبْنِيٌّ فِي مَحَلِّ رَفْعٍ.'),
  S9('2:229',`Dans ${w9('الطَّلَاقُ مَرَّتَانِ')}, quel est le signe du ${w9('رَفْعٌ')} de ${w9('مَرَّتَانِ')} ?`,'مَا عَلَامَةُ رَفْعِ «مَرَّتَانِ»؟',
    [['الْأَلِفُ','l’alif',''],['الضَّمَّةُ','la ḍamma',''],['الْكَسْرَةُ','la kasra','']],'Un duel se met au رَفْعٌ par l’alif. La kasra du ن n’est pas un signe.','لِأَنَّهُ مُثَنًّى.'),
  S9('4:96',`Dans ${w9('وَكَانَ اللَّهُ غَفُورًا رَحِيمًا')}, pourquoi ${w9('غَفُورًا')} n’est-il plus au ${w9('رَفْعٌ')} ?`,'لِمَاذَا نُصِبَ «غَفُورًا» فِي «وَكَانَ اللَّهُ غَفُورًا رَحِيمًا»؟',
    [['دَخَلَتْ «كَانَ»','كَانَ est entré sur la phrase',''],['«غَفُورًا» مُضَافٌ إِلَيْهِ','c’est un complément du nom',''],['«غَفُورًا» مَبْنِيٌّ','c’est un mot figé','']],'Compare avec وَاللَّهُ غَفُورٌ رَحِيمٌ (2:218). كَانَ met le second pilier au نَصْبٌ.','«كَانَ» تَنْصِبُ الْخَبَرَ.'),
  S9('2:173',`Dans ${w9('إِنَّ اللَّهَ غَفُورٌ رَحِيمٌ')}, pourquoi ${w9('اللَّهَ')} n’est-il pas appelé ${w9('مُبْتَدَأٌ')} ?`,'لِمَاذَا لَا نَقُولُ عَنْ «اللَّهَ» فِي «إِنَّ اللَّهَ غَفُورٌ رَحِيمٌ»: مُبْتَدَأٌ؟',
    [['سَبَقَهُ عَامِلٌ: إِنَّ','un mot placé avant agit sur lui',''],['لِأَنَّهُ مَبْنِيٌّ','parce qu’il est figé',''],['لِأَنَّهُ فَاعِلٌ','parce qu’il est sujet d’un verbe','']],'Le مُبْتَدَأٌ n’a aucun mot qui agisse sur lui. Ici إِنَّ le met au نَصْبٌ : on l’appelle اسْمُ إِنَّ.','هُوَ اسْمُ «إِنَّ» مَنْصُوبٌ.'),
  S9('24:45',`Dans ${w9('وَاللَّهُ خَلَقَ كُلَّ دَابَّةٍ')}, où est le ${w9('فَاعِلٌ')} de ${w9('خَلَقَ')} ?`,'أَيْنَ فَاعِلُ «خَلَقَ» فِي «وَاللَّهُ خَلَقَ كُلَّ دَابَّةٍ»؟',
    [['ضَمِيرٌ مُسْتَتِرٌ: هُوَ','un pronom caché, « Il »',''],['اللَّهُ','le nom placé avant',''],['كُلَّ','le mot placé après','']],'Le sujet ne passe jamais avant son verbe. Le nom de tête est مُبْتَدَأٌ, et هُوَ renvoie à lui.','تَقْدِيرُهُ «هُوَ»، وَالِاسْمُ قَبْلَ الْفِعْلِ مُبْتَدَأٌ.'),
  S9('4:121',`Dans ${w9('أُولَٰئِكَ مَأْوَاهُمْ جَهَنَّمُ')}, quel est le ${w9('خَبَرٌ')} de ${w9('أُولَٰئِكَ')} ?`,'مَا خَبَرُ «أُولَٰئِكَ» فِي «أُولَٰئِكَ مَأْوَاهُمْ جَهَنَّمُ»؟',
    [['الْجُمْلَةُ: مَأْوَاهُمْ جَهَنَّمُ','la petite phrase entière',''],['مَأْوَاهُمْ','le deuxième mot seul',''],['جَهَنَّمُ','le dernier mot seul','']],'جَهَنَّمُ est le خَبَرٌ de مَأْوَاهُمْ. Ensemble, ils sont le خَبَرٌ de أُولَٰئِكَ.','«جَهَنَّمُ» خَبَرُ «مَأْوَاهُمْ»، وَالْجُمْلَةُ خَبَرُ «أُولَٰئِكَ».')
];
L9.ui.quiz = newQuiz(L9.Q.length);

/* ---------- 6. Fiche ---------- */
L9.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="card"><p style="margin:0 0 8px">${T(`<b>${ar('الْمُبْتَدَأُ')}</b> : le nom dont on parle. Aucun mot placé avant lui n’agit sur sa fin.`,'<b>الْمُبْتَدَأُ</b>: اسْمٌ مَرْفُوعٌ لَمْ يَتَقَدَّمْهُ عَامِلٌ لَفْظِيٌّ.')}</p>
    <p style="margin:0">${T(`<b>${ar('الْخَبَرُ')}</b> : ce qu’on en dit, et qui complète le sens. Les deux sont au ${ar('رَفْعٌ')}.`,'<b>الْخَبَرُ</b>: مَا أُخْبِرَ بِهِ عَنِ الْمُبْتَدَإِ فَتَمَّ بِهِ الْمَعْنَى، وَحُكْمُهُ الرَّفْعُ.')}</p></div>
  <div class="tbl-wrap" style="margin-top:12px"><table>
    <thead><tr><th>${T('Le خَبَرٌ est…','الْخَبَرُ')}</th><th>${T('Sa formule','إِعْرَابُهُ')}</th><th>${T('Dans le Coran','مِنَ الْقُرْآنِ')}</th></tr></thead>
    <tbody>
      ${[['مُفْرَدٌ','un nom, même au duel ou au pluriel','خَبَرٌ، مَرْفُوعٌ، وَعَلَامَةُ رَفْعِهِ …',['اللَّهُ الصَّمَدُ','112:2']],
         ['شِبْهُ جُمْلَةٍ','préposition + nom, ou mot de lieu ou de temps',phrase(KIND.khsh),['الْحَمْدُ لِلَّهِ','1:2']],
         ['جُمْلَةٌ فِعْلِيَّةٌ','une phrase verbale',phrase(KIND.khfi),['وَاللَّهُ يَعْلَمُ','2:216']],
         ['جُمْلَةٌ اسْمِيَّةٌ','une phrase nominale',phrase(KIND.khis),['أُولَٰئِكَ مَأْوَاهُمْ جَهَنَّمُ','4:121']]]
        .map(r=>`<tr class="mar"><td class="fam">${ar(r[0])}${T(`<small>${r[1]}</small>`,'')}</td><td>${ar(r[2])}</td><td>${ar(r[3][0])}<small>${AN(r[3][1])}</small></td></tr>`).join('')}
    </tbody>
  </table></div>
  <div class="tbl-wrap" style="margin-top:12px"><table>
    <thead><tr><th>${T('Devant la phrase','النَّاسِخُ')}</th><th>${T('Ce qui change','عَمَلُهُ')}</th><th>${T('Dans le Coran','مِنَ الْقُرْآنِ')}</th></tr></thead>
    <tbody>
      ${[['raf','لَا نَاسِخَ','rien','رَفْعٌ + رَفْعٌ',['وَاللَّهُ غَفُورٌ','2:218']],
         ['fiil','كَانَ','leçon 10','رَفْعٌ + نَصْبٌ',['وَكَانَ اللَّهُ غَفُورًا','4:96']],
         ['harf','إِنَّ','leçon 11','نَصْبٌ + رَفْعٌ',['إِنَّ اللَّهَ غَفُورٌ','2:173']],
         ['nasb','ظَنَّ','leçon 12','نَصْبٌ + نَصْبٌ',['أَظُنُّ السَّاعَةَ قَائِمَةً','18:36']]]
        .map(r=>`<tr class="${r[0]}"><td class="fam">${ar(r[1])}${T(`<small>${r[2]}</small>`,'')}</td><td>${ar(r[3])}</td><td>${ar(r[4][0])}<small>${AN(r[4][1])}</small></td></tr>`).join('')}
    </tbody>
  </table></div>
  <div class="note">${T(`Trois pièges. <b>1.</b> Dans ${ar('وَاللَّهُ خَلَقَ')}, le nom n’est pas ${ar('فَاعِلٌ')} : il est avant le verbe. <b>2.</b> ${ar('خَبَرٌ مُفْرَدٌ')} ne veut pas dire « singulier ». <b>3.</b> Si la phrase s’ouvre par une quasi-phrase, le ${ar('مُبْتَدَأٌ')} est souvent plus loin.`,
                         'اِنْتَبِهْ: <b>١.</b> الِاسْمُ قَبْلَ الْفِعْلِ مُبْتَدَأٌ لَا فَاعِلٌ. <b>٢.</b> الْخَبَرُ الْمُفْرَدُ قَدْ يَكُونُ مُثَنًّى أَوْ جَمْعًا. <b>٣.</b> قَدْ يَتَقَدَّمُ الْخَبَرُ إِذَا كَانَ شِبْهَ جُمْلَةٍ.')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Si un nom ouvre la phrase et que rien n’agit sur lui, demande « de qui parle-t-on ? », puis « qu’en dit-on ? », et mets les deux réponses au رَفْعٌ.',
        'إِذَا بَدَأَتِ الْجُمْلَةُ بِاسْمٍ لَمْ يَعْمَلْ فِيهِ شَيْءٌ قَبْلَهُ فَاسْأَلْ: عَمَّنْ نَتَحَدَّثُ؟ وَبِمَ أَخْبَرْنَا عَنْهُ؟ فَهُمَا الْمُبْتَدَأُ وَالْخَبَرُ، وَهُمَا مَرْفُوعَانِ.')}
  </div>
  ${finishBlock(L9)}
  ${nextBlock(9)}`;

registerLesson(L9);
})();
