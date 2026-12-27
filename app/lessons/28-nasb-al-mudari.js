/* lessons/28-nasb-al-mudari.js
   Leçon 28 — نَصْبُ الْمُضَارِعِ (livre p. 33 · PDF p. 59, avec le court paragraphe qui ouvre la quatrième partie)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre donne : les trois états du مُضَارِعٌ et la liste des dix particules du نَصْبٌ.
   Le sens de chacune, leurs conditions, أَنْ sous-entendue, les sosies et les versets discutés sont des ajouts, signalés à
   l'élève ; les signes reprennent la leçon 5. */
(function(){
const L28 = { id:'l28', idx:27, title:{fr:'Le verbe au نَصْبٌ', ar:'نَصْبُ الْمُضَارِعِ'}, titleAr:'نَصْبُ الْمُضَارِعِ',
  labName:{fr:'L’atelier', ar:'الْمُخْتَبَرُ'},
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{m:0, k:0, w:0, x:0, n:0, bad:null, sk:{}, st:{}, la:{}} } };
const {Q, U, X, phrase, line, CARDS} = IRAB;

/* Raccourcis. P particule du نَصْبٌ ; VN verbe au نَصْبٌ ; V autre verbe ; FX son sujet, MX son complément (pronoms) ;
   J particule du جَرٌّ ; MJ, PR : nom, pronom après elle ; MD, MDX : nom, pronom second d'une annexion ; H autre particule ; O autre mot. */
const as = (c, o) => Object.assign({}, o, {c});
const V = o => as('fiil', o), VN = (g, r='mud') => as('vnas', U(r,'nasb',g));
const FX = b => as('fail', X('fail','raf',b)), MX = b => as('mafb', X('maf','nasb',b));
const O = o => as('reste', o), H = b => O(Q('harf', b)), P = b => as('npar', Q('harf', b));
const J = b => as('hj', Q('harf', b)), MJ = g => O(U('majr','jarr',g)), PR = b => O(X('pron','jarr',b));
const MD = g => O(U('mdf','jarr',g)), MDX = b => O(X('mdf','jarr',b));

/* ---------- 1. Carte ---------- */
L28.schema = {
  h1:{fr:'La carte : le verbe au نَصْبٌ', ar:'الْخَرِيطَةُ: نَصْبُ الْمُضَارِعِ'},
  prof:{fr:'Dernier module : le verbe <b>مُضَارِعٌ</b>. Dix petites particules le mettent au <b>نَصْبٌ</b>. Apprends-les par groupes, avec leur sens.',
        ar:'<b>يُنْصَبُ الْمُضَارِعُ</b> إِذَا سَبَقَهُ أَحَدُ عَشَرَةِ أَحْرُفٍ. احْفَظْهَا مَجْمُوعَاتٍ بِمَعَانِيهَا.'}
};
L28.tree = N('نَصْبُ الْمُضَارِعِ','le verbe au نَصْبٌ','nasb',I('Une particule du نَصْبٌ passe devant : la fin du verbe change.','يُنْصَبُ إِذَا سُبِقَ بِنَاصِبٍ.'),null,[
  N('أَنْ وَأَخَوَاتُهَا','quatre petits mots','harf',I('Des mots séparés, faciles à voir devant le verbe.','أَرْبَعَةُ أَحْرُفٍ مُنْفَصِلَةٌ.'),null,[
    N('أَنْ','que, de',null,I('Avec son verbe, elle vaut un nom : « alléger », « le fait d’alléger ».','هِيَ وَالْفِعْلُ بَعْدَهَا فِي مَعْنَى الْمَصْدَرِ.'),[['أَنْ يُخَفِّفَ','4:28']]),
    N('لَنْ','ne… pas, au futur',null,I('Elle nie l’avenir : « ils ne créeront pas ».','تَنْفِي الْمُسْتَقْبَلَ.'),[['لَنْ يَخْلُقُوا','22:73']]),
    N('كَيْ','pour que',null,I('Elle annonce le but.','تُفِيدُ التَّعْلِيلَ.'),[['كَيْ تَقَرَّ','20:40']]),
    N('إِذَنْ','alors, dans ce cas',null,I('Elle répond à quelqu’un. Exemple à l’écran 2 du prof : aucun verset ne la montre avec un نَصْبٌ dans la lecture que nous suivons.','حَرْفُ جَوَابٍ، وَلَمْ تَنْصِبْ فِي الْقُرْآنِ عَلَى قِرَاءَةِ حَفْصٍ.'),null)
  ]),
  N('اللَّامَانِ','deux لِـ','mar',I('Collés au verbe. Ce qui précède les distingue.','يَلْتَصِقَانِ بِالْفِعْلِ، وَيُمَيِّزُهُمَا مَا قَبْلَهُمَا.'),null,[
    N('لَامُ التَّعْلِيلِ','pour, afin de',null,I('Le but de l’action.','تُبَيِّنُ الْغَرَضَ مِنَ الْفِعْلِ.'),[['لِنُخْرِجَ بِهِ','78:15']]),
    N('لَامُ الْجُحُودِ','négation renforcée',null,I('Seulement après مَا كَانَ ou لَمْ يَكُنْ.','تَأْتِي بَعْدَ «مَا كَانَ» أَوْ «لَمْ يَكُنْ».'),[['لِيُعَذِّبَهُمْ','8:33']])
  ]),
  N('حَتَّى وَأَوْ','une limite','nak',I('L’action dure jusqu’à une limite.','تَدُلَّانِ عَلَى غَايَةٍ.'),null,[
    N('حَتَّى','jusqu’à ce que',null,I('Devant un verbe : نَصْبٌ. Devant un nom : جَرٌّ (leçon 22).','يُنْصَبُ الْفِعْلُ بَعْدَهَا، وَيُجَرُّ الِاسْمُ.'),[['حَتَّىٰ يَرْجِعَ','20:91']]),
    N('أَوْ','jusqu’à ce que, sauf si',null,I('Quand on peut la remplacer par إِلَى أَنْ ou إِلَّا أَنْ. Exemples à l’écran 4 du prof.','إِذَا كَانَتْ بِمَعْنَى «إِلَى أَنْ» أَوْ «إِلَّا أَنْ».'),null)
  ]),
  N('الْفَاءُ وَالْوَاوُ','deux lettres collées','fiil',I('Il faut avant elles une négation ou une demande.','يَسْبِقُهُمَا نَفْيٌ أَوْ طَلَبٌ.'),null,[
    N('فَاءُ السَّبَبِيَّةِ','si bien que',null,I('Ce qui suit est la conséquence de ce qui précède.','مَا قَبْلَهَا سَبَبٌ لِمَا بَعْدَهَا.'),[['فَأَفُوزَ فَوْزًا','4:73']]),
    N('وَاوُ الْمَعِيَّةِ','et, en même temps',null,I('Elle veut dire « avec » : les deux actions vont ensemble.','بِمَعْنَى «مَعَ».'),[['وَلَا نُكَذِّبَ','6:27']])
  ]),
  N('الْعَلَامَةُ','le signe','zah',I('Déjà vu à la leçon 5 : regarde la fin du verbe.','اُنْظُرْ إِلَى آخِرِ الْفِعْلِ.'),null,[
    N('الْفَتْحَةُ','une fatḥa',null,I('Le signe ordinaire. Sur و et ي, elle s’entend aussi.','ظَاهِرَةٌ، وَلَوْ عَلَى الْوَاوِ وَالْيَاءِ.'),[['لَنْ نَدْعُوَ','18:14']]),
    N('الْفَتْحَةُ الْمُقَدَّرَةُ','une fatḥa supposée',null,I('Le verbe finit par un alif : elle ne s’entend pas.','عَلَى الْأَلِفِ لِلتَّعَذُّرِ.'),[['لِتَرْضَىٰ','20:84']]),
    N('حَذْفُ النُّونِ','le ن qui tombe',null,I('Pour les verbes en ـُونَ, ـَانِ, ـِينَ.','فِي الْأَفْعَالِ الْخَمْسَةِ.'),[['لَنْ تَنَالُوا','3:92']])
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
L28.prof = [
  () => `${K2()}
    <h1>${T('Un petit mot, et la fin change','مَتَى يُنْصَبُ الْمُضَارِعُ؟')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Regarde deux verbes du même verset. Rien devant يُرِيدُ : ḍamma, il est au رَفْعٌ. Devant يُخَفِّفَ, il y a <b>أَنْ</b> : fatḥa, il est au <b>نَصْبٌ</b>.','«يُرِيدُ» لَمْ يَسْبِقْهُ شَيْءٌ فَهُوَ مَرْفُوعٌ، وَ«يُخَفِّفَ» سَبَقَتْهُ <b>أَنْ</b> فَهُوَ <b>مَنْصُوبٌ</b>.')}</p>
    </div>
    ${SENT([['يُرِيدُ','4:28','raf','مَرْفُوعٌ'],['اللَّهُ','4:28','oth','فَاعِلٌ'],['أَنْ','4:28','harf','نَاصِبٌ'],['يُخَفِّفَ','4:28','nasb','مَنْصُوبٌ'],['عَنْكُمْ','4:28','oth','جَارٌّ وَمَجْرُورٌ']],'Allah veut alléger vos charges')}
    <p class="step-label">${T('Les trois états du مُضَارِعٌ','أَحْكَامُ الْمُضَارِعِ الثَّلَاثَةُ')}</p>
    <div class="card">
      <p style="margin:0 0 8px">${T(`<b>Une particule du ${ar('نَصْبٌ')} devant lui :</b> il est au ${ar('نَصْبٌ')}. C’est la leçon du jour.`,'<b>إِذَا سَبَقَهُ نَاصِبٌ</b> فَهُوَ مَنْصُوبٌ، وَهَذَا دَرْسُ الْيَوْمِ.')}</p>
      <p style="margin:0 0 8px">${T(`<b>Un outil du ${ar('جَزْمٌ')} devant lui :</b> il est au ${ar('جَزْمٌ')} (leçon 29).`,'<b>إِذَا سَبَقَهُ جَازِمٌ</b> فَهُوَ مَجْزُومٌ (الدَّرْسُ ٢٩).')}</p>
      <p style="margin:0">${T(`<b>Ni l’un ni l’autre :</b> il est au ${ar('رَفْعٌ')} (leçon 30).`,'<b>إِذَا لَمْ يَسْبِقْهُ أَحَدُهُمَا</b> فَهُوَ مَرْفُوعٌ (الدَّرْسُ ٣٠).')}</p>
    </div>
    <div class="note">${T('Les particules du نَصْبٌ sont <b>dix</b>. Quatre mots séparés, deux لِـ, une limite avec حَتَّى et أَوْ, puis فَ et وَ. Un groupe par écran.','النَّوَاصِبُ <b>عَشَرَةٌ</b>: أَنْ، وَلَنْ، وَكَيْ، وَإِذَنْ، وَاللَّامَانِ، وَحَتَّى، وَأَوْ، وَالْفَاءُ، وَالْوَاوُ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`${ar('أَنْ')}, ${ar('لَنْ')}, ${ar('كَيْ')}, ${ar('إِذَنْ')}`,'أَنْ، وَلَنْ، وَكَيْ، وَإِذَنْ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Quatre mots séparés, posés juste avant le verbe. Ce sont les plus faciles à repérer : apprends leur sens, et tu as la moitié du travail.','أَرْبَعَةُ أَحْرُفٍ مُنْفَصِلَةٌ قَبْلَ الْفِعْلِ، وَلِكُلٍّ مِنْهَا مَعْنًى.')}</p>
    </div>
    ${ROWS([['harf',['وَأَنْ تَصُومُوا خَيْرٌ لَكُمْ','2:184'],'أَنْ',{fr:'« <b>Jeûner</b> est meilleur pour vous. » أَنْ et son verbe valent un nom : « votre jeûne ».',ar:'أَيْ: صِيَامُكُمْ خَيْرٌ لَكُمْ.'}],
            ['fiil',['لَنْ يَخْلُقُوا ذُبَابًا','22:73'],'لَنْ',{fr:'« Ils <b>ne créeront pas</b> une mouche. » Négation tournée vers l’avenir.',ar:'نَفْيٌ لِلْمُسْتَقْبَلِ.'}],
            ['mar',['كَيْ نُسَبِّحَكَ كَثِيرًا','20:33'],'كَيْ',{fr:'« <b>Afin que</b> nous Te glorifiions beaucoup. » Le but.',ar:'بَيَانٌ لِلْغَرَضِ.'}],
            ['nak',['إِذَنْ أُكْرِمَكَ',null],'إِذَنْ',{fr:'Un ami te dit : « Je te rendrai visite demain. » Tu réponds : « <b>Alors</b>, je te recevrai bien. »',ar:'تَقُولُهُ لِمَنْ قَالَ: «سَأَزُورُكَ غَدًا».'}]])}
    <p class="step-label">${T('Elles se cachent parfois dans un mot','قَدْ تُكْتَبُ مُتَّصِلَةً')}</p>
    <div class="card"><p style="margin:0">${T(`${ar('أَلَّنْ = أَنْ + لَنْ')} (75:3). ${ar('لِكَيْلَا = لِـ + كَيْ + لَا')} (57:23). Le petit ${ar('لَا')} qui nie n’empêche rien : le verbe reste au ${ar('نَصْبٌ')}.`,'«أَلَّنْ» = أَنْ + لَنْ (٧٥:٣)، وَ«لِكَيْلَا» = لِـ + كَيْ + لَا (٥٧:٢٣). وَ«لَا» النَّافِيَةُ لَا تَمْنَعُ النَّصْبَ.')}</p></div>
    <div class="note">${T('إِذَنْ n’agit que si elle ouvre la réponse, touche le verbe et parle de l’avenir. En 17:76, elle n’ouvre pas la phrase : وَإِذًا لَا يَلْبَثُونَ reste au رَفْعٌ. Ces conditions complètent le livre.','لَا تَنْصِبُ «إِذَنْ» إِلَّا إِذَا تَصَدَّرَتْ، وَاتَّصَلَتْ بِالْفِعْلِ، وَكَانَ لِلْمُسْتَقْبَلِ. وَمِنْ إِهْمَالِهَا: «وَإِذًا لَا يَلْبَثُونَ» (١٧:٧٦). وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`Deux ${ar('لِـ')} qui se ressemblent`,'لَامُ التَّعْلِيلِ وَلَامُ الْجُحُودِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Même lettre, même kasra, même نَصْبٌ. Pour les distinguer, regarde <b>avant</b> : y a-t-il مَا كَانَ ou لَمْ يَكُنْ ?','اللَّفْظُ وَاحِدٌ وَالْعَمَلُ وَاحِدٌ، فَانْظُرْ إِلَى <b>مَا قَبْلَهَا</b>: أَفِيهِ «مَا كَانَ» أَوْ «لَمْ يَكُنْ»؟')}</p>
    </div>
    <p class="step-label">${T(`${ar('لَامُ التَّعْلِيلِ')} : pour, afin de`,'لَامُ التَّعْلِيلِ: تُبَيِّنُ الْغَرَضَ')}</p>
    ${ROWS([['mar',['لِنُخْرِجَ بِهِ حَبًّا وَنَبَاتًا','78:15'],'لِمَاذَا؟',{fr:'Verset 14 : « Nous avons fait descendre l’eau ». Pourquoi ? « <b>Pour</b> en faire sortir grains et plantes. »',ar:'جَوَابُ: لِمَاذَا أَنْزَلَ اللَّهُ الْمَاءَ؟'}],
            ['mar',['لِتُخْرِجَ النَّاسَ مِنَ الظُّلُمَاتِ إِلَى النُّورِ','14:1'],'لِمَاذَا؟',{fr:'« … un Livre, <b>pour</b> que tu fasses sortir les gens des ténèbres vers la lumière. »',ar:'الْغَرَضُ مِنْ إِنْزَالِ الْكِتَابِ.'}]])}
    <p class="step-label">${T(`${ar('لَامُ الْجُحُودِ')} : la négation renforcée`,'لَامُ الْجُحُودِ: تُقَوِّي النَّفْيَ')}</p>
    ${ROWS([['nak',['وَمَا كَانَ اللَّهُ لِيُعَذِّبَهُمْ وَأَنْتَ فِيهِمْ','8:33'],'مَا كَانَ … لِـ',{fr:'« Allah <b>n’allait pas</b> les châtier alors que tu es parmi eux. » Pas un but : une chose exclue.',ar:'سَبَقَهَا «مَا كَانَ»، فَهِيَ لِلْجُحُودِ.'}],
            ['nak',['لَمْ يَكُنِ اللَّهُ لِيَغْفِرَ لَهُمْ','4:137'],'لَمْ يَكُنْ … لِـ',{fr:'« Allah <b>n’est pas près</b> de leur pardonner. »',ar:'سَبَقَهَا «لَمْ يَكُنْ».'}]])}
    <div class="note">${T('جُحُودٌ veut dire « nier ». Le test : si « dans le but de » convient, c’est التَّعْلِيلُ.','الْجُحُودُ: النَّفْيُ. فَإِنْ صَحَّ مَكَانَهَا «مِنْ أَجْلِ» فَهِيَ لِلتَّعْلِيلِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`${ar('حَتَّى')} et ${ar('أَوْ')} : une limite`,'حَتَّى، وَ«أَوْ»')}</h1>
    <div class="prof">${PROF()}
      <p>${T('« Nous resterons… jusqu’à ce que Moïse revienne. » Son retour est la <b>limite</b>. Après حَتَّى, le verbe qui parle de l’avenir est au نَصْبٌ.','رُجُوعُ مُوسَى <b>غَايَةٌ</b> لِبَقَائِهِمْ. وَالْمُضَارِعُ بَعْدَ «حَتَّى» مَنْصُوبٌ إِذَا كَانَ لِلْمُسْتَقْبَلِ.')}</p>
    </div>
    ${ROWS([['nak',['لَنْ نَبْرَحَ عَلَيْهِ عَاكِفِينَ حَتَّىٰ يَرْجِعَ إِلَيْنَا مُوسَىٰ','20:91'],'إِلَى أَنْ',{fr:'« Nous ne cesserons pas de lui être attachés, <b>jusqu’à ce que</b> Moïse revienne vers nous. » Deux particules, deux نَصْبٌ : لَنْ, puis حَتَّى.',ar:'فِيهِ نَاصِبَانِ: «لَنْ» وَ«حَتَّى».'}],
            ['nak',['حَتَّىٰ يَتَبَيَّنَ لَكُمُ الْخَيْطُ الْأَبْيَضُ','2:187'],'إِلَى أَنْ',{fr:'« Mangez et buvez, <b>jusqu’à ce que</b> le fil blanc se distingue pour vous. »',ar:'غَايَةُ الْأَكْلِ وَالشُّرْبِ.'}]])}
    <p class="step-label">${T('Un أَوْ particulier','«أَوِ» النَّاصِبَةُ')}</p>
    ${ROWS([['oth',['سَأَنْتَظِرُكَ أَوْ تَعُودَ',null],'إِلَى أَنْ',{fr:'« Je t’attendrai <b>jusqu’à ce que</b> tu reviennes. »',ar:'أَيْ: إِلَى أَنْ تَعُودَ.'}],
            ['oth',['لَنْ أُسَامِحَكَ أَوْ تَعْتَذِرَ',null],'إِلَّا أَنْ',{fr:'« Je ne te pardonnerai pas, <b>sauf si</b> tu t’excuses. »',ar:'أَيْ: إِلَّا أَنْ تَعْتَذِرَ.'}]])}
    <div class="note">${T('Le أَوْ courant, « ou bien », n’a aucun effet : le verbe garde l’état du précédent (leçon 25). Pour ce أَوْ particulier, nous n’avons pas trouvé de verset que tous analysent ainsi : les deux phrases sont écrites pour l’app.','أَمَّا «أَوِ» الْعَاطِفَةُ فَالْفِعْلُ بَعْدَهَا يَتْبَعُ مَا قَبْلَهُ. وَلَمْ نَجِدْ لِلنَّاصِبَةِ آيَةً مُتَّفَقًا عَلَيْهَا، فَالْمِثَالَانِ مِنْ عِنْدِنَا.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`${ar('فَـ')} et ${ar('وَ')} : la conséquence, l’ensemble`,'فَاءُ السَّبَبِيَّةِ وَوَاوُ الْمَعِيَّةِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('D’ordinaire, فَ et وَ relient seulement. Ils donnent le نَصْبٌ à deux conditions : un <b>sens</b> précis, et <b>avant eux</b> une négation ou une demande.','الْأَصْلُ فِيهِمَا الْعَطْفُ. وَيُنْصَبُ الْفِعْلُ بَعْدَهُمَا بِشَرْطَيْنِ: <b>الْمَعْنَى</b>، وَأَنْ <b>يَسْبِقَهُمَا نَفْيٌ أَوْ طَلَبٌ</b>.')}</p>
    </div>
    <p class="step-label">${T(`${ar('فَاءُ السَّبَبِيَّةِ')} : si bien que`,'فَاءُ السَّبَبِيَّةِ: مَا قَبْلَهَا سَبَبٌ لِمَا بَعْدَهَا')}</p>
    ${ROWS([['nasb',['لَا يُقْضَىٰ عَلَيْهِمْ فَيَمُوتُوا','35:36'],'بَعْدَ نَفْيٍ',{fr:'« On n’en finit pas avec eux, <b>ce qui les ferait</b> mourir. »',ar:'سَبَقَهَا نَفْيٌ.'}],
            ['nasb',['وَلَا تَطْغَوْا فِيهِ فَيَحِلَّ عَلَيْكُمْ غَضَبِي','20:81'],'بَعْدَ نَهْيٍ',{fr:'« Ne dépassez pas les limites, <b>sinon</b> Ma colère s’abattrait sur vous. »',ar:'سَبَقَهَا نَهْيٌ.'}],
            ['nasb',['فَهَلْ لَنَا مِنْ شُفَعَاءَ فَيَشْفَعُوا لَنَا','7:53'],'بَعْدَ سُؤَالٍ',{fr:'« Avons-nous des intercesseurs, <b>qui</b> intercéderaient pour nous ? »',ar:'سَبَقَهَا اسْتِفْهَامٌ.'}],
            ['nasb',['يَا لَيْتَنِي كُنْتُ مَعَهُمْ فَأَفُوزَ فَوْزًا عَظِيمًا','4:73'],'بَعْدَ تَمَنٍّ',{fr:'« Si seulement j’avais été avec eux : j’<b>aurais</b> obtenu un grand succès ! »',ar:'سَبَقَهَا تَمَنٍّ.'}]])}
    <p class="step-label">${T(`${ar('وَاوُ الْمَعِيَّةِ')} : et, en même temps`,'وَاوُ الْمَعِيَّةِ: بِمَعْنَى «مَعَ»')}</p>
    ${ROWS([['muq',['يَا لَيْتَنَا نُرَدُّ وَلَا نُكَذِّبَ','6:27'],'بَعْدَ تَمَنٍّ',{fr:'« Si seulement on nous ramenait, <b>sans</b> que nous démentions… » Ils souhaitent les deux ensemble.',ar:'تَمَنَّوُا الْأَمْرَيْنِ مَعًا.'}]])}
    <div class="note">${T('Une demande, c’est un ordre, une interdiction, une question, un souhait. En 6:27, d’autres lectures portent une ḍamma. Le sens et les conditions complètent le livre.','الطَّلَبُ: أَمْرٌ وَنَهْيٌ وَاسْتِفْهَامٌ وَتَمَنٍّ وَنَحْوُهَا. وَقُرِئَ «نُكَذِّبُ» بِالرَّفْعِ. وَالْمَعَانِي وَالشُّرُوطُ زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Quel signe à la fin ?','عَلَامَةُ نَصْبِ الْمُضَارِعِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('L’état est toujours le même, le نَصْبٌ. Son signe dépend de <b>la fin du verbe</b>, comme à la leçon 5.','الْحُكْمُ وَاحِدٌ، وَالْعَلَامَةُ بِحَسَبِ <b>آخِرِ الْفِعْلِ</b>، كَمَا مَرَّ فِي الدَّرْسِ الْخَامِسِ.')}</p>
    </div>
    ${ROWS([['zah',['لَنْ نَدْعُوَ مِنْ دُونِهِ إِلَٰهًا','18:14'],'الْفَتْحَةُ',{fr:'« Nous n’invoquerons pas de dieu en dehors de Lui. » La fatḥa s’entend, même sur un و ou un ي final.',ar:'تَظْهَرُ الْفَتْحَةُ حَتَّى عَلَى الْوَاوِ وَالْيَاءِ.'}],
            ['muq',['وَعَجِلْتُ إِلَيْكَ رَبِّ لِتَرْضَىٰ','20:84'],'الْفَتْحَةُ الْمُقَدَّرَةُ',{fr:'« Je me suis hâté vers Toi, Seigneur, pour que Tu sois satisfait. » L’alif final ne porte aucune voyelle : la fatḥa est supposée.',ar:'لِأَنَّ آخِرَهُ أَلِفٌ.'}],
            ['far',['لَنْ تَنَالُوا الْبِرَّ حَتَّىٰ تُنْفِقُوا مِمَّا تُحِبُّونَ','3:92'],'حَذْفُ النُّونِ',{fr:'« Vous n’atteindrez pas la bonté pieuse tant que vous ne dépenserez pas de ce que vous aimez. » Le ن est tombé deux fois. Il reste dans تُحِبُّونَ, au رَفْعٌ.',ar:'حُذِفَتِ النُّونُ مِنَ الْأَوَّلَيْنِ، وَثَبَتَتْ فِي «تُحِبُّونَ» لِأَنَّهُ مَرْفُوعٌ.'}],
            ['mab',['أَنْ يَكْتُمْنَ مَا خَلَقَ اللَّهُ','2:228'],'مَبْنِيٌّ',{fr:'« … qu’elles cachent ce qu’Allah a créé. » Avec le ن du féminin pluriel, le verbe est figé : on dit « en position de نَصْبٌ ». Ce ن ne tombe jamais.',ar:'اتَّصَلَتْ بِهِ نُونُ النِّسْوَةِ، فَهُوَ مَبْنِيٌّ فِي مَحَلِّ نَصْبٍ.'}]])}
    <p class="step-label">${T('Deux verbes pour une seule particule','قَدْ يُعْطَفُ عَلَى الْمَنْصُوبِ')}</p>
    ${ROWS([['nasb',['وَنَذْكُرَكَ كَثِيرًا','20:34'],'مَعْطُوفٌ',{fr:'« … et que nous T’évoquions beaucoup. » Où est la particule ? Au verset 33 : كَيْ. Le وَ relie, et le second verbe copie le نَصْبٌ (leçon 25).',ar:'مَعْطُوفٌ عَلَى «نُسَبِّحَ» الْمَنْصُوبِ بِـ«كَيْ» فِي الْآيَةِ قَبْلَهَا.'}]])}${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Attention aux sosies','أَشْبَاهُ النَّوَاصِبِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('La même lettre peut jouer un autre rôle. Ne regarde pas seulement la particule : cherche son <b>sens</b>, puis vérifie la <b>fin du verbe</b>.','قَدْ يَتَّفِقُ اللَّفْظُ وَيَخْتَلِفُ الْعَمَلُ، فَانْظُرْ إِلَى <b>الْمَعْنَى</b> وَإِلَى <b>آخِرِ الْفِعْلِ</b>.')}</p>
    </div>
    ${ROWS([['jazm',['لِيُنْفِقْ ذُو سَعَةٍ مِنْ سَعَتِهِ','65:7'],'لَامُ الْأَمْرِ',{fr:'« <b>Que</b> celui qui a des moyens dépense ! » Un ordre : جَزْمٌ, avec un sukûn.',ar:'لِلْأَمْرِ، وَالْفِعْلُ مَجْزُومٌ.'}],
            ['raf',['عَلِمَ أَنْ سَيَكُونُ مِنْكُمْ مَرْضَىٰ','73:20'],'أَنْ = أَنَّ',{fr:'« Il sait <b>qu’</b>il y aura parmi vous des malades. » Après « savoir », c’est أَنَّ, allégée (leçon 11). Le verbe reste au رَفْعٌ.',ar:'هِيَ الْمُخَفَّفَةُ مِنَ الثَّقِيلَةِ، وَالْفِعْلُ مَرْفُوعٌ.'}],
            ['raf',['وَلَا يُؤْذَنُ لَهُمْ فَيَعْتَذِرُونَ','77:36'],'لَيْسَتْ سَبَبِيَّةً',{fr:'« On ne leur donne pas la permission, <b>et</b> ils ne s’excusent pas. » Le ن est là : رَفْعٌ. Compare avec فَيَمُوتُوا (35:36).',ar:'لَوْ كَانَتْ سَبَبِيَّةً لَحُذِفَتِ النُّونُ.'}],
            ['jarr',['حَتَّىٰ مَطْلَعِ الْفَجْرِ','97:5'],'حَرْفُ جَرٍّ',{fr:'« … jusqu’au lever de l’aube. » Un nom, pas un verbe : جَرٌّ.',ar:'بَعْدَهَا اسْمٌ مَجْرُورٌ.'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`<b>Et ${ar('لَمْ')} ?</b> Elle ressemble à ${ar('لَنْ')}, mais elle donne le ${ar('جَزْمٌ')} : ${ar('لَمْ يَكْتُبْ')}, « il n’a pas écrit » ; ${ar('لَنْ يَكْتُبَ')}, « il n’écrira pas ».`,'<b>وَ«لَمْ» لَيْسَتْ مِثْلَ «لَنْ»:</b> «لَمْ يَكْتُبْ» مَجْزُومٌ، وَ«لَنْ يَكْتُبَ» مَنْصُوبٌ.')} ${refTag(null)}</p></div>
    <div class="note">${T('Les sosies complètent le livre.','وَهَذِهِ الْمُقَارَنَةُ زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Ce que tu liras ailleurs, puis la méthode','«أَنِ» الْمُضْمَرَةُ، ثُمَّ الطَّرِيقَةُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Notre livre compte dix particules. Beaucoup d’autres disent : quatre agissent elles-mêmes ; après les six dernières, c’est une <b>أَنْ sous-entendue</b> qui agit. Le verbe est au نَصْبٌ dans les deux cas.','عَدَّ الْكِتَابُ النَّوَاصِبَ عَشَرَةً. وَيَقُولُ كَثِيرُونَ: يُنْصَبُ الْفِعْلُ بَعْدَ السِّتَّةِ الْأَخِيرَةِ بِـ<b>«أَنْ» مُضْمَرَةٍ</b>. وَالنَّتِيجَةُ وَاحِدَةٌ.')}</p>
    </div>
    <p class="step-label">${T('Deux cas discutés','مَوْضِعَانِ فِيهِمَا خِلَافٌ')}</p>
    ${ROWS([['oth',['وَيَعْلَمَ الصَّابِرِينَ','3:142'],'نَصْبٌ أَوْ جَزْمٌ',{fr:'« … et sans qu’Il ait distingué les endurants. » La plupart : نَصْبٌ après وَاوُ الْمَعِيَّةِ. Une autre analyse : جَزْمٌ, et la fatḥa ne sert qu’à la liaison.',ar:'مَنْصُوبٌ بَعْدَ وَاوِ الْمَعِيَّةِ، وَقِيلَ: مَجْزُومٌ، وَالْفَتْحَةُ لِالْتِقَاءِ السَّاكِنَيْنِ.'}],
            ['oth',['أَوْ يَتُوبَ عَلَيْهِمْ','3:128'],'مَا مَعْنَى «أَوْ»؟',{fr:'« … ou qu’Il accepte leur repentir. » Certains : le verbe est relié à un verbe au نَصْبٌ du verset 127. D’autres : أَوْ veut dire « jusqu’à ce que » ou « sauf si ».',ar:'مَعْطُوفٌ عَلَى مَنْصُوبٍ قَبْلَهُ، وَقِيلَ: «أَوْ» بِمَعْنَى «إِلَى أَنْ» أَوْ «إِلَّا أَنْ».'}]])}
    <p class="step-label">${T('La méthode','الطَّرِيقَةُ')}</p>
    <div class="card">
      <p style="margin:0 0 8px">${T('<b>1. Trouve la particule</b>, séparée ou collée au verbe.','<b>١. عَيِّنِ النَّاصِبَ</b>، مُنْفَصِلًا كَانَ أَوْ مُتَّصِلًا.')}</p>
      <p style="margin:0 0 8px">${T('<b>2. Vérifie son sens</b> : est-ce la bonne, ou un sosie ?','<b>٢. تَأَكَّدْ مِنْ مَعْنَاهُ</b>.')}</p>
      <p style="margin:0">${T('<b>3. Donne le signe</b> : fatḥa, fatḥa supposée, ou ن qui tombe.','<b>٣. اذْكُرِ الْعَلَامَةَ</b>: الْفَتْحَةُ، أَوِ الْمُقَدَّرَةُ، أَوْ حَذْفُ النُّونِ.')}</p>
    </div>
    ${CARDS([['يُخَفِّفَ','4:28',VN('fatha')],['لِتَرْضَىٰ','20:84',VN('fathaq')],['يَخْلُقُوا','22:73',VN('nonun')]])}
    <div class="note">${T('Tout cet écran complète le livre, sauf le compte de dix. Aucun exercice noté ne porte sur les cas discutés.','مَا فِي هَذِهِ الصَّفْحَةِ زِيَادَةٌ عَلَى الْكِتَابِ إِلَّا الْعَدَدَ.')}</div>${REPLAY()}`
];

/* ---------- 3. Laboratoire ----------
   Atelier 1, phrases d'école : v = verbe au رَفْعٌ, f = trois formes, g = la bonne, s = son signe.
   Atelier 2, versets : h = place du verbe au نَصْبٌ, o = quatre particules proposées, p = la bonne, s = son signe.
   Atelier 3 (duoOrder inverse l'affichage une fois sur deux) : z = passage au نَصْبٌ, o = l'autre, r = son état ; fr et arr suivent l'ordre affiché. */
const FORM = [
  {b:'أُسْرِعُ كَيْ', e:'الْقِطَارَ', v:'أُدْرِكُ', f:['أُدْرِكْ','أُدْرِكَ','أُدْرِكُ'], g:1, s:'sgf', go:['Je me dépêche pour attraper le train.','كَيْ'], fr:'كَيْ donne le but. Fin ordinaire : fatḥa.', arr:'«كَيْ» لِلتَّعْلِيلِ، وَالْعَلَامَةُ الْفَتْحَةُ.'},
  {b:'الْأَوْلَادُ لَنْ', e:'', v:'يَتَأَخَّرُونَ', f:['يَتَأَخَّرُونَ','يَتَأَخَّرُوا','يَتَأَخَّرُ'], g:1, s:'nnon', go:['Les enfants ne seront pas en retard.','لَنْ'], fr:'لَنْ nie l’avenir. Le verbe est en ـُونَ : son ن tombe.', arr:'مِنَ الْأَفْعَالِ الْخَمْسَةِ، فَحُذِفَتِ النُّونُ.'},
  {b:'فَتَحْتُ النَّافِذَةَ لِـ', e:'الْبَحْرَ', v:'نَرَى', f:['نَرَى','نَرَ','نَرَوْا'], g:0, s:'nsgq', go:['J’ai ouvert la fenêtre pour que nous voyions la mer.','لَامُ التَّعْلِيلِ'], fr:'Le but. Rien ne change à l’oreille : l’alif final ne porte pas de voyelle.', arr:'الْفَتْحَةُ مُقَدَّرَةٌ عَلَى الْأَلِفِ.'},
  {b:'عَلَى الْمُعَلِّمَاتِ أَنْ', e:'الدَّرْسَ', v:'يَشْرَحْنَ', f:['يَشْرَحُوا','يَشْرَحْ','يَشْرَحْنَ'], g:2, s:'sgm', go:['Les enseignantes doivent expliquer la leçon.','أَنْ'], fr:'Ce ن veut dire « elles » : il ne tombe jamais, et le verbe est figé.', arr:'نُونُ النِّسْوَةِ لَا تُحْذَفُ، وَالْفِعْلُ مَبْنِيٌّ عَلَى السُّكُونِ.'},
  {b:'لَا تَقُومِي حَتَّى', e:'الدَّوَاءَ', v:'تَشْرَبِينَ', f:['تَشْرَبِينَ','تَشْرَبُ','تَشْرَبِي'], g:2, s:'nnon', go:['Ne te lève pas avant d’avoir bu le remède.','حَتَّى'], fr:'Tu parles à une femme : le verbe est en ـِينَ, son ن tombe.', arr:'مِنَ الْأَفْعَالِ الْخَمْسَةِ، فَحُذِفَتِ النُّونُ.'},
  {b:'سَأَنْتَظِرُكَ أَوْ', e:'', v:'تَعُودُ', f:['تَعُودَ','تَعُودُ','تَعُدْ'], g:0, s:'sgf', go:['Je t’attendrai jusqu’à ce que tu reviennes.','أَوْ بِمَعْنَى «إِلَى أَنْ»'], fr:'أَوْ veut dire ici « jusqu’à ce que ».', arr:'«أَوْ» بِمَعْنَى «إِلَى أَنْ».'},
  {b:'سَأَزُورُكَ غَدًا. — إِذَنْ', e:'', v:'أُكْرِمُكَ', f:['أُكْرِمُكَ','أُكْرِمْكَ','أُكْرِمَكَ'], g:2, s:'sgf', go:['Je te rendrai visite demain. — Alors, je te recevrai bien.','إِذَنْ'], fr:'إِذَنْ ouvre la réponse et touche le verbe : elle agit. La fatḥa est avant le كَ.', arr:'تَصَدَّرَتْ «إِذَنْ» وَاتَّصَلَتْ بِالْفِعْلِ.'},
  {b:'لَا تَسْهَرْ فَـ', e:'', v:'تَتْعَبُ', f:['تَتْعَبْ','تَتْعَبَ','تَتْعَبُ'], g:1, s:'sgf', go:['Ne veille pas, sinon tu seras fatigué.','فَاءُ السَّبَبِيَّةِ'], fr:'Une interdiction, puis sa conséquence : فَاءُ السَّبَبِيَّةِ.', arr:'سَبَقَهَا نَهْيٌ، وَالسَّهَرُ سَبَبُ التَّعَبِ.'},
  {b:'لَا تَنْهَ عَنْ خُلُقٍ وَ', e:'مِثْلَهُ', v:'تَأْتِي', f:['تَأْتِي','تَأْتِيَ','تَأْتِ'], g:1, s:'sgf', go:['N’interdis pas une conduite tout en l’adoptant. (Vers ancien)','وَاوُ الْمَعِيَّةِ، مِنْ بَيْتٍ قَدِيمٍ'], fr:'Interdire et faire, les deux ensemble : وَاوُ الْمَعِيَّةِ. La fatḥa s’entend sur le ي.', arr:'أَيْ: مَعَ إِتْيَانِكَ مِثْلَهُ، وَالْفَتْحَةُ ظَاهِرَةٌ عَلَى الْيَاءِ.'}
];
const LAB = [
  {k:'tap', ref:'4:28', words:['يُرِيدُ','اللَّهُ','أَنْ','يُخَفِّفَ','عَنْكُمْ'], h:3, o:['pan','plan','pkay','phat'], p:'pan', s:'sgf', fr:'« Allah veut alléger vos charges. » يُرِيدُ, lui, n’a rien devant : رَفْعٌ.', arr:'«يُخَفِّفَ» مَنْصُوبٌ بِـ«أَنْ»، وَ«يُرِيدُ» مَرْفُوعٌ.'},
  {k:'tap', ref:'22:73', words:['تَدْعُونَ','مِنْ','دُونِ','اللَّهِ','لَنْ','يَخْلُقُوا','ذُبَابًا'], h:5, o:['pkay','phat','plan','pan'], p:'plan', s:'nnon', fr:'« Ceux que vous invoquez en dehors d’Allah ne créeront pas une mouche. » تَدْعُونَ garde son ن, يَخْلُقُوا l’a perdu.', arr:'حُذِفَتْ نُونُ «يَخْلُقُوا»، وَثَبَتَتْ نُونُ «تَدْعُونَ» لِأَنَّهُ مَرْفُوعٌ.'},
  {k:'tap', ref:'20:40', words:['فَرَجَعْنَاكَ','إِلَىٰ','أُمِّكَ','كَيْ','تَقَرَّ','عَيْنُهَا'], h:4, o:['phat','pkay','pan','plan'], p:'pkay', s:'sgf', fr:'« Nous t’avons rendu à ta mère, pour que son œil se réjouisse. » La fatḥa est sur la chadda.', arr:'«تَقَرَّ» مَنْصُوبٌ بَعْدَ «كَيْ».'},
  {k:'tap', ref:'78:15', words:['لِنُخْرِجَ','بِهِ','حَبًّا','وَنَبَاتًا'], h:0, o:['ljuh','lamr','ltal','ljar'], p:'ltal', s:'sgf', fr:'« … pour en faire sortir grains et plantes. » Le but de la pluie, au verset 14.', arr:'لَامُ التَّعْلِيلِ: الْغَرَضُ مِنْ إِنْزَالِ الْمَاءِ.'},
  {k:'tap', ref:'8:33', words:['وَمَا','كَانَ','اللَّهُ','لِيُعَذِّبَهُمْ','وَأَنْتَ','فِيهِمْ'], h:3, o:['ltal','ljuh','ljar','lamr'], p:'ljuh', s:'sgf', fr:'« Allah n’allait pas les châtier alors que tu es parmi eux. » مَا كَانَ devant : c’est la négation renforcée.', arr:'سَبَقَهَا «مَا كَانَ»، فَهِيَ لَامُ الْجُحُودِ.'},
  {k:'tap', ref:'20:84', words:['وَعَجِلْتُ','إِلَيْكَ','رَبِّ','لِتَرْضَىٰ'], h:3, o:['lamr','ltal','ljuh','ljar'], p:'ltal', s:'nsgq', fr:'« Je me suis hâté vers Toi, Seigneur, pour que Tu sois satisfait. » Le verbe finit par un alif.', arr:'لَامُ التَّعْلِيلِ، وَالْفَتْحَةُ مُقَدَّرَةٌ عَلَى الْأَلِفِ.'},
  {k:'tap', ref:'49:9', words:['فَقَاتِلُوا','الَّتِي','تَبْغِي','حَتَّىٰ','تَفِيءَ'], h:4, o:['pan','pkay','phat','plan'], p:'phat', s:'sgf', fr:'« Combattez celui qui transgresse, jusqu’à ce qu’il revienne. » تَبْغِي est au رَفْعٌ : sa ḍamma est supposée.', arr:'«تَفِيءَ» مَنْصُوبٌ بَعْدَ «حَتَّى»، وَ«تَبْغِي» مَرْفُوعٌ.'},
  {k:'tap', ref:'7:53', words:['فَهَلْ','لَنَا','مِنْ','شُفَعَاءَ','فَيَشْفَعُوا','لَنَا'], h:4, o:['phat','wmaa','ltal','fsab'], p:'fsab', s:'nnon', fr:'« Avons-nous des intercesseurs, qui intercéderaient pour nous ? » Une question, puis sa conséquence.', arr:'سَبَقَهَا اسْتِفْهَامٌ، فَهِيَ فَاءُ السَّبَبِيَّةِ.'},
  {k:'tap', ref:'6:27', words:['يَا','لَيْتَنَا','نُرَدُّ','وَلَا','نُكَذِّبَ'], h:4, o:['fsab','plan','wmaa','phat'], p:'wmaa', s:'sgf', fr:'« Si seulement on nous ramenait, sans que nous démentions… » Le وَ de وَلَا accompagne un souhait. نُرَدُّ est au رَفْعٌ.', arr:'الْوَاوُ فِي «وَلَا» وَاوُ الْمَعِيَّةِ، سَبَقَهَا تَمَنٍّ.'}
];
const DUO = [
  {z:{k:'tap', ref:'35:36', words:['لَا','يُقْضَىٰ','عَلَيْهِمْ','فَيَمُوتُوا'], n:3}, o:{k:'tap', ref:'77:36', words:['وَلَا','يُؤْذَنُ','لَهُمْ','فَيَعْتَذِرُونَ'], n:3}, r:'raf', fr:'« … ce qui les ferait mourir », puis « et ils ne s’excusent pas ». Le ن est tombé dans le premier, il est resté dans le second.', arr:'الْفَاءُ فِي الْأَوَّلِ سَبَبِيَّةٌ فَحُذِفَتِ النُّونُ، وَلَيْسَتْ كَذَلِكَ فِي الثَّانِي.'},
  {z:{k:'tap', ref:'48:2', words:['لِيَغْفِرَ','لَكَ','اللَّهُ'], n:0}, o:{k:'tap', ref:'65:7', words:['لِيُنْفِقْ','ذُو','سَعَةٍ'], n:0}, r:'jazm', fr:'« Que celui qui a des moyens dépense ! », puis « afin qu’Allah te pardonne ». Un ordre d’abord, un but ensuite.', arr:'اللَّامُ فِي الْأَوَّلِ لِلْأَمْرِ، وَفِي الثَّانِي لِلتَّعْلِيلِ.'},
  {z:{k:'tap', ref:'4:28', words:['يُرِيدُ','اللَّهُ','أَنْ','يُخَفِّفَ','عَنْكُمْ'], n:3}, o:{k:'tap', ref:'73:20', words:['عَلِمَ','أَنْ','سَيَكُونُ','مِنْكُمْ','مَرْضَىٰ'], n:2}, r:'raf', fr:'« Allah veut alléger vos charges », puis « Il sait qu’il y aura parmi vous des malades ». Après « savoir », أَنْ vient de أَنَّ.', arr:'«أَنْ» فِي الْأَوَّلِ نَاصِبَةٌ، وَفِي الثَّانِي مُخَفَّفَةٌ مِنَ الثَّقِيلَةِ.'},
  {z:{k:'tap', ref:'2:187', words:['وَاشْرَبُوا','حَتَّىٰ','يَتَبَيَّنَ','لَكُمُ','الْخَيْطُ'], n:2}, o:{k:'tap', ref:'97:5', words:['سَلَامٌ','هِيَ','حَتَّىٰ','مَطْلَعِ','الْفَجْرِ'], n:3}, r:'jarr', fr:'« … jusqu’au lever de l’aube », puis « jusqu’à ce que le fil blanc se distingue ». Un nom d’abord, un verbe ensuite.', arr:'بَعْدَ «حَتَّى» فِي الْأَوَّلِ اسْمٌ مَجْرُورٌ، وَفِي الثَّانِي فِعْلٌ مَنْصُوبٌ.'},
  {z:{k:'tap', ref:'2:24', words:['وَلَنْ','تَفْعَلُوا'], n:1}, o:{k:'tap', ref:'2:24', words:['فَإِنْ','لَمْ','تَفْعَلُوا'], n:2}, r:'jazm', fr:'« … et vous ne le ferez pas », puis « si vous ne l’avez pas fait ». Même forme, sans ن. Seule la particule fait la différence.', arr:'اللَّفْظُ وَاحِدٌ، وَالْأَوَّلُ بَعْدَ «لَنْ» وَالثَّانِي بَعْدَ «لَمْ».'},
  {z:{k:'tap', ref:'14:1', words:['لِتُخْرِجَ','النَّاسَ','مِنَ','الظُّلُمَاتِ'], n:0}, o:{k:'tap', ref:'5:97', words:['الْبَيْتَ','الْحَرَامَ','قِيَامًا','لِلنَّاسِ'], n:3}, r:'jarr', fr:'« … la Maison sacrée, un soutien pour les gens », puis « pour que tu fasses sortir les gens des ténèbres ». Le لِـ est devant un nom d’abord, devant un verbe ensuite.', arr:'اللَّامُ فِي الْأَوَّلِ قَبْلَ اسْمٍ، وَفِي الثَّانِي قَبْلَ فِعْلٍ.'}
];
const SIGNS = SETS.nvsign, STATES = ['raf','jazm','jarr'];
const ASK0 = [
  {fr:'La particule est posée. Quelle forme prend le verbe ?', ar:'مَا صُورَةُ الْفِعْلِ بَعْدَ هَذَا الْحَرْفِ؟'},
  {fr:'Bien ! Quel est le signe du نَصْبٌ ?', ar:'أَحْسَنْتَ! فَمَا عَلَامَةُ النَّصْبِ؟'}];
const HINT0 = [
  {fr:'Il doit être au نَصْبٌ. Regarde sa fin : une lettre ordinaire, un alif, ou un ن ?', ar:'يَجِبُ نَصْبُهُ. فَمَا آخِرُهُ: حَرْفٌ صَحِيحٌ، أَمْ أَلِفٌ، أَمْ نُونٌ؟'},
  {fr:'La fatḥa s’entend-elle ? Un ن est-il tombé ? Ou le verbe est-il figé par le ن de « elles » ?', ar:'أَتَظْهَرُ الْفَتْحَةُ؟ أَحُذِفَتِ النُّونُ؟ أَفِيهِ نُونُ النِّسْوَةِ؟'}];
const ASK = [
  {fr:'Question 1 : touche le verbe au نَصْبٌ.', ar:'السُّؤَالُ ١: الْمِسِ الْمُضَارِعَ الْمَنْصُوبَ.'},
  {fr:'Question 2 : quelle particule l’a mis au نَصْبٌ ?', ar:'السُّؤَالُ ٢: مَا نَاصِبُهُ؟'},
  {fr:'Question 3 : quel est son signe ?', ar:'السُّؤَالُ ٣: مَا عَلَامَةُ نَصْبِهِ؟'}];
const HINT = [
  {fr:'Cherche un verbe مُضَارِعٌ précédé d’une des dix particules, séparée ou collée.', ar:'اِبْحَثْ عَنْ مُضَارِعٍ قَبْلَهُ أَحَدُ النَّوَاصِبِ.'},
  {fr:'Regarde ce qui touche le verbe, puis ce qui vient avant.', ar:'اُنْظُرْ إِلَى مَا يَتَّصِلُ بِالْفِعْلِ، ثُمَّ إِلَى مَا قَبْلَهُ.'},
  HINT0[1]];
const ASK2 = [
  {fr:'Dans quel passage le mot coloré est-il un verbe au نَصْبٌ ?', ar:'فِي أَيِّ الْمَقْطَعَيْنِ تَكُونُ الْكَلِمَةُ الْمُلَوَّنَةُ مُضَارِعًا مَنْصُوبًا؟'},
  {fr:'Et dans l’autre passage, quel est l’état du mot coloré ?', ar:'وَمَا حُكْمُ الْكَلِمَةِ الْمُلَوَّنَةِ فِي الْمَقْطَعِ الْآخَرِ؟'}];
const HINT2 = [
  {fr:'Laquelle des deux particules est vraiment l’une des dix ?', ar:'أَيُّ الْحَرْفَيْنِ مِنَ النَّوَاصِبِ؟'},
  {fr:'Est-ce un nom après une préposition, un ordre, un verbe après لَمْ, ou un verbe sans outil ?', ar:'أَهُوَ اسْمٌ بَعْدَ حَرْفِ جَرٍّ، أَمْ أَمْرٌ، أَمْ بَعْدَ «لَمْ»، أَمْ لَمْ يَسْبِقْهُ عَامِلٌ؟'}];
if (saved.lab28){ L28.ui.lab.sk = saved.lab28.sk || {}; L28.ui.lab.st = saved.lab28.st || {}; L28.ui.lab.la = saved.lab28.la || {}; }
const keep = d => { saved.lab28 = {sk:d.sk, st:d.st, la:d.la}; persist(); };
const picker = (n, cur, done, attr) => `<div class="word-pick small5" role="group">${[...Array(n).keys()].map(i=>`<button type="button" ${attr}="${i}" class="${i===cur?'on':''} ${done[i]?'found':''}" aria-label="${T('Passage','الْمَقْطَعُ')} ${AN(i+1)}">${AN(i+1)}</button>`).join('')}</div>`;
const count = (o, n) => `<p class="step-label">${T(`${Object.keys(o).length} / ${n} réussis`,`${AN(Object.keys(o).length)} / ${AN(n)}`)}</p>`;
const nextBtn = () => `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l28next="1">${T('Suivant','التَّالِي')}</button></div>`;
const optBtn = (id, a, fr, d) => `<button type="button" data-l28a="${id}" class="${d.bad===id?'wrong':''}"><span lang="ar">${a}</span>${fr?T(`<small>${fr}</small>`,''):''}</button>`;
const ask = (d, hint, q) => `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(hint)}` : L(q)}</p>`;
const msg = w => `<div class="lab-msg">${T(w.fr, w.arr)}</div>`;
const catBtns = (ks, d) => `<div class="signs ${ks.length===3?'':'c2'}" role="group">${ks.map(k=>optBtn(k, CATS[k].sar||CATS[k].ar, CATS[k].sfr||CATS[k].fr, d)).join('')}</div>`;
const labForm = d => {
  const w = FORM[d.k], full = d.n===2, glued = /ـ$|\sوَ$/.test(w.b), gap = d.n>0 ? w.f[w.g] : '…';
  const slot = `<b class="${d.n>0?'nasb':'oth'}" style="color:var(--c)">${gap}</b>`;
  return `${picker(FORM.length, d.k, d.sk, 'data-l28k')}
    <div class="card" style="text-align:center;padding:8px 12px"><p style="margin:0">${T(`<b>« ${w.go[0]} »</b>`, `<b>${w.go[1]}</b>`)}</p></div>
    <div class="lab-tile small5" id="tile">
      <p class="lab-word" lang="ar" dir="rtl" style="font-size:26px;margin:0">${glued && d.n>0 ? w.b.replace(/ـ$/,'') : w.b+' '}${slot}${w.e?' '+w.e:''}</p>
      <p class="small" style="margin:2px 0 0">${T('Le verbe seul : ','الْفِعْلُ قَبْلَ دُخُولِ الْحَرْفِ: ')}${ar(w.v)} ${refTag(null)}</p>
      ${full ? `<div style="margin-top:6px">${chip(w.s)}</div>${msg(w)}` : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT0[d.n], ASK0[d.n])}${d.n===0 ? `<div class="signs" role="group">${w.f.map((x,i)=>optBtn(String(i), x, '', d)).join('')}</div>` : catBtns(SIGNS, d)}`}
    ${count(d.sk, FORM.length)}`;
};
const labFind = d => {
  const w = LAB[d.w], full = d.n===3;
  const cls = i => d.n>0 && i===w.h ? 'on nasb' : d.bad===String(i) ? 'wrong' : '';
  return `${picker(LAB.length, d.w, d.st, 'data-l28w')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" data-l28t="${i}" class="${cls(i)}" ${d.n>0?'disabled':''}>${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${d.n>1 ? `<div style="margin-top:6px">${chip(w.p)} ${full ? chip(w.s) : ''}</div>` : ''}${full ? msg(w) : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT[d.n], ASK[d.n])}${d.n===1 ? catBtns(w.o, d) : d.n===2 ? catBtns(SIGNS, d) : ''}`}
    ${count(d.st, LAB.length)}`;
};
const duoOrder = x => x%2 ? ['o','z'] : ['z','o'];
const labDuo = d => {
  const w = DUO[d.x], full = d.n===2;
  const tile = (k, i) => { const p = w[k], c = d.n===0 ? 'oth' : k==='z' ? 'nasb' : full ? CATS[w.r].col : 'oth';
    return `<div class="tap-words enq">${p.words.map((x,j)=>`<button type="button" lang="ar" disabled class="${j===p.n?`on ${c}`:''}">${x}</button>`).join('')}</div>
      <div><b class="small">${AN(i+1)}.</b> ${refTag(p.ref)} ${d.n>0 && k==='z' ? chip('nasb') : ''}${full && k==='o' ? chip(w.r) : ''}</div>`; };
  return `${picker(DUO.length, d.x, d.la, 'data-l28x')}
    <div class="lab-tile small5" id="tile">${duoOrder(d.x).map(tile).join('')}${full ? msg(w) : ''}</div>
    ${full ? nextBtn() : `${ask(d, HINT2[d.n], ASK2[d.n])}
    ${d.n===0 ? `<div class="signs c2" role="group">${optBtn('p0', T('1','الْأَوَّلُ'), 'le premier', d)}${optBtn('p1', T('2','الثَّانِي'), 'le second', d)}</div>` : catBtns(STATES, d)}`}
    ${count(d.la, DUO.length)}`;
};
const TABS = [
  {t:['Former','التَّصْرِيفُ'], h:['Pose la particule','أَدْخِلِ النَّاصِبَ'], p:['Des phrases de tous les jours. La particule arrive : change la fin du verbe.','جُمَلٌ يَوْمِيَّةٌ: غَيِّرْ آخِرَ الْفِعْلِ بَعْدَ النَّاصِبِ.'], f:labForm},
  {t:['Trouver','الْبَحْثُ'], h:['Qui l’a mis au نَصْبٌ ?','مَا النَّاصِبُ؟'], p:['Trouve le verbe, puis sa particule, puis son signe.','عَيِّنِ الْفِعْلَ، ثُمَّ نَاصِبَهُ، ثُمَّ عَلَامَتَهُ.'], f:labFind},
  {t:['Sosies','الْأَشْبَاهُ'], h:['Presque pareils','مُتَشَابِهَانِ'], p:['Deux passages qui se ressemblent. Un seul a un verbe au نَصْبٌ.','مَقْطَعَانِ مُتَشَابِهَانِ، وَالنَّصْبُ فِي أَحَدِهِمَا فَقَطْ.'], f:labDuo}
];
L28.renderLab = () => {
  const d = L28.ui.lab, t = TABS[d.m];
  return `
    <p class="kicker">${T('Étape 3 · Laboratoire du verbe','الْخُطْوَةُ ٣ · مُخْتَبَرُ النَّوَاصِبِ')}</p>
    <h1>${T(...t.h)}</h1>
    <div class="lab-tabs c3" role="group">${TABS.map((x,i)=>`<button type="button" class="ghost ${d.m===i?'on':''}" aria-pressed="${d.m===i}" data-l28m="${i}">${T(...x.t)}</button>`).join('')}</div>
    <div class="prof">${PROF()}<p>${T(...t.p)}</p></div>
    ${t.f(d)}`;
};
L28.onClick = e => {
  const d = L28.ui.lab, hit = k => { const b = e.target.closest(`[data-l28${k}]`); return b && b.dataset['l28'+k]; };
  const go = o => { Object.assign(d, {n:0, bad:null}, o); render(); return true; };
  const next = (n, cur, done) => { const left = [...Array(n).keys()].map(k=>(cur+1+k)%n); return left.find(k=>!done[k]) ?? left[0]; };
  const m = hit('m'), pk = hit('k'), pw = hit('w'), px = hit('x');
  if (m) return go({m:+m});
  if (pk) return go({k:+pk});
  if (pw) return go({w:+pw});
  if (px) return go({x:+px});
  if (hit('next')) return go([{k:next(FORM.length, d.k, d.sk)}, {w:next(LAB.length, d.w, d.st)}, {x:next(DUO.length, d.x, d.la)}][d.m]);
  const v = hit('t') || hit('a'); if (!v) return false;
  const good = v === [[String(FORM[d.k].g), FORM[d.k].s], [String(LAB[d.w].h), LAB[d.w].p, LAB[d.w].s], ['p'+duoOrder(d.x).indexOf('z'), DUO[d.x].r]][d.m][d.n];
  if (good){
    d.n++; d.bad = null;
    if (d.n===[2,3,2][d.m]){ [d.sk, d.st, d.la][d.m][[d.k, d.w, d.x][d.m]] = 1; keep(d); }
  } else d.bad = v;
  render(true); return true;
};

/* ---------- 4. Versets ---------- */
L28.exTitle = {fr:'Le verbe au نَصْبٌ dans le Coran', ar:'الْمُضَارِعُ الْمَنْصُوبُ فِي الْآيَاتِ'};
L28.exProf = {fr:'Dans chaque verset, trouve la particule, puis le verbe qu’elle met au نَصْبٌ. Après لِـ, حَتَّى, فَ et وَ, beaucoup de livres ajoutent : « par أَنْ sous-entendue ».',
              ar:'عَيِّنِ النَّاصِبَ ثُمَّ الْفِعْلَ. وَبَعْدَ اللَّامِ وَحَتَّى وَالْفَاءِ وَالْوَاوِ تَزِيدُ كُتُبٌ كَثِيرَةٌ: «بِأَنْ مُضْمَرَةٍ».'};
L28.corpus = false; /* analyse comparée surtout aux livres d'iʿrâb : voir docs/sources.md */
L28.exLegend = () => `<div class="legend">${['npar','vnas','fiil','hj','reste'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …]) */
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', note); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], x[2]));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
const HID = (w, fr) => [`Son sujet est caché : ${w}, « ${fr} ».`, `وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «${w}».`];
const WAW = fr => [`Le و, « ${fr} », est son sujet.`, 'وَالْوَاوُ فَاعِلٌ.'];
const LAN = ['Elle nie l’avenir.','لِنَفْيِ الْمُسْتَقْبَلِ.'], HAT = ['« Jusqu’à ce que ».','بِمَعْنَى «إِلَى أَنْ».'];
const NEG = ['Elle nie.','وَهِيَ نَافِيَةٌ.'];
const YA = ['Elle attire l’attention. Selon d’autres, elle appelle quelqu’un de sous-entendu.','وَهِيَ لِلتَّنْبِيهِ، وَقِيلَ: لِلنِّدَاءِ، وَالْمُنَادَى مَحْذُوفٌ.'];
L28.verses = [
  {ref:'4:28', tr:'Allah veut alléger vos charges…', words:[
    M('يُرِيدُ', V(U('mud','raf','damma')), ['Aucun outil devant lui.','لِتَجَرُّدِهِ مِنَ النَّاصِبِ وَالْجَازِمِ.']),
    M('اللَّهُ', O(U('fail','raf','damma'))),
    M('أَنْ', P('suk'), ['Avec son verbe, elle vaut un nom, « l’allègement », complément de يُرِيدُ.','وَالْمَصْدَرُ الْمُؤَوَّلُ مِنْهَا وَمِنَ الْفِعْلِ مَفْعُولٌ بِهِ.']),
    M('يُخَفِّفَ', VN('fatha'), HID('هُوَ','Il')),
    M('عَنْكُمْ', [['عَنْ',J('suk')],['كُمْ',PR('suk')]])]},
  {ref:'2:184', tr:'… et jeûner est meilleur pour vous…', words:[
    M('وَأَنْ', [['وَ',H('fat')],['أَنْ',P('suk'),['Avec son verbe, elle vaut « votre jeûne », le مُبْتَدَأٌ de la phrase.','وَالْمَصْدَرُ الْمُؤَوَّلُ مُبْتَدَأٌ، وَالتَّقْدِيرُ: صِيَامُكُمْ.']]]),
    M('تَصُومُوا', VN('nonun'), WAW('vous')),
    M('خَيْرٌ', O(U('khab','raf','damma'))),
    M('لَكُمْ', [['لَ',J('fat')],['كُمْ',PR('suk')]])]},
  {ref:'22:73', tr:'… Ceux que vous invoquez en dehors d’Allah ne créeront pas une mouche…', words:[
    M('إِنَّ', H('fat'), ['« Certes » (leçon 11).','وَهُوَ لِلتَّوْكِيدِ وَالنَّصْبِ.']),
    M('الَّذِينَ', O(X('inna','nasb','fat')), ['« Ceux que ».','وَهُوَ اسْمٌ مَوْصُولٌ.']),
    M('تَدْعُونَ', V(U('mud','raf','nun')), WAW('vous')),
    M('مِنْ', J('suk')),
    M('دُونِ', MJ('kasra')),
    M('اللَّهِ', MD('kasra')),
    M('لَنْ', P('suk'), LAN),
    M('يَخْلُقُوا', VN('nonun'), WAW('ils')),
    M('ذُبَابًا', O(U('maf','nasb','fatha')))]},
  {ref:'2:120', tr:'Ni les juifs ni les chrétiens ne seront satisfaits de toi, tant que tu ne suivras pas leur religion…', words:[
    M('وَلَنْ', [['وَ',H('fat')],['لَنْ',P('suk'),LAN]]),
    M('تَرْضَىٰ', VN('fathaq'), ['Il finit par un alif.','عَلَى الْأَلِفِ لِلتَّعَذُّرِ.']),
    M('عَنْكَ', [['عَنْ',J('suk')],['كَ',PR('fat')]]),
    M('الْيَهُودُ', O(U('fail','raf','damma'))),
    M('وَلَا', [['وَ',H('fat'),['Il relie النَّصَارَىٰ à الْيَهُودُ.','وَهِيَ عَاطِفَةٌ.']],['لَا',H('suk'),['Elle renforce la négation.','وَهِيَ لِتَوْكِيدِ النَّفْيِ.']]]),
    M('النَّصَارَىٰ', O(U('atf','raf','dammaq'))),
    M('حَتَّىٰ', P('suk'), HAT),
    M('تَتَّبِعَ', VN('fatha'), HID('أَنْتَ','tu')),
    M('مِلَّتَهُمْ', [['مِلَّتَ',O(U('maf','nasb','fatha'))],['هُمْ',MDX('suk')]])]},
  {ref:'20:40', tr:'… Nous t’avons rendu à ta mère, pour que son œil se réjouisse et qu’elle ne s’attriste pas…', words:[
    M('فَرَجَعْنَاكَ', [['فَ',H('fat')],['رَجَعْ',V(Q('madi','suk'))],['نَا',FX('suk')],['كَ',MX('fat')]]),
    M('إِلَىٰ', J('suk')),
    M('أُمِّكَ', [['أُمِّ',MJ('kasra')],['كَ',MDX('fat')]]),
    M('كَيْ', P('suk'), ['Elle annonce le but.','وَهِيَ مَصْدَرِيَّةٌ.']),
    M('تَقَرَّ', VN('fatha')),
    M('عَيْنُهَا', [['عَيْنُ',O(U('fail','raf','damma'))],['هَا',MDX('suk')]]),
    M('وَلَا', [['وَ',H('fat'),['Il relie تَحْزَنَ à تَقَرَّ.','وَهِيَ عَاطِفَةٌ.']],['لَا',H('suk'),NEG]]),
    M('تَحْزَنَ', VN('fatha'), ['Relié à تَقَرَّ, il copie son état.','عَطْفًا عَلَى «تَقَرَّ».'])]},
  {ref:'20:33', tr:'… afin que nous Te glorifiions beaucoup.', words:[
    M('كَيْ', P('suk'), ['Elle annonce le but.','وَهِيَ مَصْدَرِيَّةٌ.']),
    M('نُسَبِّحَكَ', [['نُسَبِّحَ',VN('fatha'),HID('نَحْنُ','nous')],['كَ',MX('fat')]]),
    M('كَثِيرًا', O(U('mtl','nasb','fatha')), ['Il tient la place d’un nom sous-entendu : « une glorification abondante ». Ou « un long temps ».','نِيَابَةً عَنِ الْمَصْدَرِ، أَيْ: تَسْبِيحًا كَثِيرًا، وَقِيلَ: وَقْتًا كَثِيرًا.'])]},
  {ref:'78:15', tr:'… pour en faire sortir grains et plantes.', words:[
    M('لِنُخْرِجَ', [['لِ',P('kas'),['لَامُ التَّعْلِيلِ : le but de la pluie, au verset 14.','وَهِيَ لَامُ التَّعْلِيلِ.']],['نُخْرِجَ',VN('fatha'),HID('نَحْنُ','Nous')]]),
    M('بِهِ', [['بِ',J('kas')],['هِ',PR('kas')]]),
    M('حَبًّا', O(U('maf','nasb','fatha'))),
    M('وَنَبَاتًا', [['وَ',H('fat'),['Il relie les deux noms.','وَهِيَ عَاطِفَةٌ.']],['نَبَاتًا',O(U('atf','nasb','fatha'))]])]},
  {ref:'99:6', tr:'Ce jour-là, les gens sortiront par groupes, pour que leurs œuvres leur soient montrées.', words:[
    M('يَوْمَئِذٍ', O(U('zar','nasb','fatha')), ['« Ce jour-là ». D’autres y voient un بَدَلٌ ou un تَوْكِيدٌ du même mot, au verset 4.','مُتَعَلِّقٌ بِـ«يَصْدُرُ»، وَقِيلَ: بَدَلٌ أَوْ تَوْكِيدٌ.']),
    M('يَصْدُرُ', V(U('mud','raf','damma'))),
    M('النَّاسُ', O(U('fail','raf','damma'))),
    M('أَشْتَاتًا', O(U('hal','nasb','fatha'))),
    M('لِيُرَوْا', [['لِ',P('kas'),['لَامُ التَّعْلِيلِ : le but.','وَهِيَ لَامُ التَّعْلِيلِ.']],['يُرَوْا',VN('nonun','mudp'),['Le و remplace le sujet.','وَالْوَاوُ نَائِبُ فَاعِلٍ.']]]),
    M('أَعْمَالَهُمْ', [['أَعْمَالَ',O(U('maf2','nasb','fatha')),['Le premier complément est devenu نَائِبُ الْفَاعِلِ.','وَالْأَوَّلُ صَارَ نَائِبَ فَاعِلٍ.']],['هُمْ',MDX('suk')]])]},
  {ref:'8:33', tr:'Allah n’allait pas les châtier alors que tu es parmi eux…', words:[
    M('وَمَا', [['وَ',H('fat')],['مَا',H('suk'),NEG]]),
    M('كَانَ', V(Q('madik','fat'))),
    M('اللَّهُ', O(U('ismk','raf','damma'))),
    M('لِيُعَذِّبَهُمْ', [['لِ',P('kas'),['لَامُ الْجُحُودِ : elle vient après مَا كَانَ.','وَهِيَ لَامُ الْجُحُودِ، وَخَبَرُ «كَانَ» مَحْذُوفٌ تَتَعَلَّقُ بِهِ.']],['يُعَذِّبَ',VN('fatha'),HID('هُوَ','Il')],['هُمْ',MX('suk')]]),
    M('وَأَنْتَ', [['وَ',H('fat'),['« Alors que » (leçon 18).','وَهِيَ وَاوُ الْحَالِ.']],['أَنْتَ',O(X('mub','raf','fat'))]]),
    M('فِيهِمْ', [['فِي',J('suk'),['Avec son pronom, il se rattache au خَبَرٌ, sous-entendu.','مُتَعَلِّقٌ بِخَبَرٍ مَحْذُوفٍ.']],['هِمْ',PR('suk')]])]},
  {ref:'20:91', tr:'… Nous ne cesserons pas de lui être attachés, jusqu’à ce que Moïse revienne vers nous.', words:[
    M('لَنْ', P('suk'), LAN),
    M('نَبْرَحَ', VN('fatha','mudk'), ['« Nous ne cesserons pas » : il agit comme كَانَ (leçon 10). Son nom est caché : نَحْنُ.','وَاسْمُهُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «نَحْنُ».']),
    M('عَلَيْهِ', [['عَلَيْ',J('suk')],['هِ',PR('kas')]]),
    M('عَاكِفِينَ', O(U('khbr','nasb','ya'))),
    M('حَتَّىٰ', P('suk'), HAT),
    M('يَرْجِعَ', VN('fatha')),
    M('إِلَيْنَا', [['إِلَيْ',J('suk')],['نَا',PR('suk')]]),
    M('مُوسَىٰ', O(U('fail','raf','dammaq')))]},
  {ref:'3:92', tr:'Vous n’atteindrez pas la bonté pieuse tant que vous ne dépenserez pas de ce que vous aimez…', words:[
    M('لَنْ', P('suk'), LAN),
    M('تَنَالُوا', VN('nonun'), WAW('vous')),
    M('الْبِرَّ', O(U('maf','nasb','fatha'))),
    M('حَتَّىٰ', P('suk'), HAT),
    M('تُنْفِقُوا', VN('nonun'), WAW('vous')),
    M('مِمَّا', [['مِنْ',J('suk')],['مَا',O(X('majr','jarr','suk')),['« Ce que » : مِنْ et مَا se sont fondus.','وَهُوَ اسْمٌ مَوْصُولٌ أَوْ نَكِرَةٌ مَوْصُوفَةٌ.']]]),
    M('تُحِبُّونَ', V(U('mud','raf','nun')), ['Aucun outil devant lui : le ن reste.','وَالْوَاوُ فَاعِلٌ.'])]},
  {ref:'20:81', tr:'… Ne dépassez pas les limites, sinon Ma colère s’abattrait sur vous…', words:[
    M('وَلَا', [['وَ',H('fat'),['Il relie à ce qui précède.','وَهِيَ عَاطِفَةٌ.']],['لَا',H('suk'),['Elle interdit : tu la verras à la leçon 29.','وَهِيَ نَاهِيَةٌ جَازِمَةٌ.']]]),
    M('تَطْغَوْا', V(U('mud','jazm','nonun')), WAW('vous')),
    M('فِيهِ', [['فِي',J('suk')],['هِ',PR('kas')]]),
    M('فَيَحِلَّ', [['فَ',P('fat'),['فَاءُ السَّبَبِيَّةِ, après une interdiction.','وَهِيَ فَاءُ السَّبَبِيَّةِ، سَبَقَهَا نَهْيٌ.']],['يَحِلَّ',VN('fatha')]]),
    M('عَلَيْكُمْ', [['عَلَيْ',J('suk')],['كُمْ',PR('suk')]]),
    M('غَضَبِي', [['غَضَبِ',O(U('fail','raf','dammaq')),['La kasra ne sert qu’à porter le ي.','مَنَعَ مِنْ ظُهُورِهَا حَرَكَةُ الْمُنَاسَبَةِ.']],['ي',MDX('suk')]])]},
  {ref:'4:73', tr:'… Si seulement j’avais été avec eux : j’aurais obtenu un grand succès !', words:[
    M('يَا', H('suk'), YA),
    M('لَيْتَنِي', [['لَيْتَ',H('fat'),['Elle souhaite l’impossible (leçon 11).','وَهُوَ لِلتَّمَنِّي.']],['نِ',H('kas'),['Un ن qui protège la fin de لَيْتَ.','وَهِيَ نُونُ الْوِقَايَةِ.']],['ي',O(X('islt','nasb','suk'))]]),
    M('كُنْتُ', [['كُنْ',V(Q('madik','suk'))],['تُ',O(X('ismk','raf','dam'))]]),
    M('مَعَهُمْ', [['مَعَ',O(U('zam','nasb','fatha')),['Il se rattache au خَبَرٌ, sous-entendu.','مُتَعَلِّقٌ بِخَبَرِ «كَانَ» الْمَحْذُوفِ.']],['هُمْ',MDX('suk')]]),
    M('فَأَفُوزَ', [['فَ',P('fat'),['فَاءُ السَّبَبِيَّةِ, après un souhait.','وَهِيَ فَاءُ السَّبَبِيَّةِ، سَبَقَهَا تَمَنٍّ.']],['أَفُوزَ',VN('fatha'),HID('أَنَا','je')]]),
    M('فَوْزًا', O(U('mtl','nasb','fatha'))),
    M('عَظِيمًا', O(U('nat','nasb','fatha')))]},
  {ref:'35:36', tr:'… On n’en finit pas avec eux, ce qui les ferait mourir…', words:[
    M('لَا', H('suk'), NEG),
    M('يُقْضَىٰ', V(U('mudp','raf','dammaq'))),
    M('عَلَيْهِمْ', [['عَلَيْ',J('suk'),['Avec son pronom, il remplace le sujet. Un autre livre dit : le remplaçant est caché dans le verbe.','وَهُوَ وَمَجْرُورُهُ نَائِبُ الْفَاعِلِ، وَقِيلَ: نَائِبُ الْفَاعِلِ ضَمِيرٌ مُسْتَتِرٌ.']],['هِمْ',PR('suk')]]),
    M('فَيَمُوتُوا', [['فَ',P('fat'),['فَاءُ السَّبَبِيَّةِ, après une négation.','وَهِيَ فَاءُ السَّبَبِيَّةِ، سَبَقَهَا نَفْيٌ.']],['يَمُوتُوا',VN('nonun'),WAW('ils')]])]},
  {ref:'6:27', tr:'… Si seulement on nous ramenait, sans que nous démentions les signes de notre Seigneur, et que nous soyons parmi les croyants !', words:[
    M('يَا', H('suk'), YA),
    M('لَيْتَنَا', [['لَيْتَ',H('fat'),['Elle souhaite l’impossible (leçon 11).','وَهُوَ لِلتَّمَنِّي.']],['نَا',O(X('islt','nasb','suk'))]]),
    M('نُرَدُّ', V(U('mudp','raf','damma')), ['Le remplaçant du sujet est caché : نَحْنُ.','وَنَائِبُ الْفَاعِلِ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «نَحْنُ».']),
    M('وَلَا', [['وَ',P('fat'),['وَاوُ الْمَعِيَّةِ, après un souhait.','وَهِيَ وَاوُ الْمَعِيَّةِ، سَبَقَهَا تَمَنٍّ.']],['لَا',H('suk'),NEG]]),
    M('نُكَذِّبَ', VN('fatha'), ['D’autres lectures portent une ḍamma.','وَقُرِئَ بِالرَّفْعِ.']),
    M('بِآيَاتِ', [['بِ',J('kas')],['آيَاتِ',MJ('kasra')]]),
    M('رَبِّنَا', [['رَبِّ',MD('kasra')],['نَا',MDX('suk')]]),
    M('وَنَكُونَ', [['وَ',H('fat'),['Il relie نَكُونَ à نُكَذِّبَ.','وَهِيَ عَاطِفَةٌ.']],['نَكُونَ',VN('fatha','mudk'),['Il copie l’état de نُكَذِّبَ. Son nom est caché : نَحْنُ.','عَطْفًا عَلَى «نُكَذِّبَ»، وَاسْمُهُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «نَحْنُ».']]]),
    M('مِنَ', J('suk'), ['Sa fatḥa ne sert qu’à la liaison.','وَالْفَتْحَةُ لِالْتِقَاءِ السَّاكِنَيْنِ.']),
    M('الْمُؤْمِنِينَ', MJ('ya'))]},
  {ref:'2:228', tr:'… Il ne leur est pas permis de cacher ce qu’Allah a créé…', words:[
    M('وَلَا', [['وَ',H('fat'),['Il relie à ce qui précède.','وَهِيَ عَاطِفَةٌ.']],['لَا',H('suk'),NEG]]),
    M('يَحِلُّ', V(U('mud','raf','damma')), ['Son sujet est le groupe أَنْ يَكْتُمْنَ, « cacher ».','وَفَاعِلُهُ الْمَصْدَرُ الْمُؤَوَّلُ «أَنْ يَكْتُمْنَ».']),
    M('لَهُنَّ', [['لَ',J('fat')],['هُنَّ',PR('fat')]]),
    M('أَنْ', P('suk')),
    M('يَكْتُمْنَ', [['يَكْتُمْ',as('vnas',X('mud','nasb','suk')),['Le ن de « elles » l’a figé.','لِاتِّصَالِهِ بِنُونِ النِّسْوَةِ.']],['نَ',FX('fat'),['Ce ن est un pronom, « elles » : il ne tombe pas.','وَهِيَ نُونُ النِّسْوَةِ.']]]),
    M('مَا', O(X('maf','nasb','suk')), ['« Ce que ».','وَهُوَ اسْمٌ مَوْصُولٌ.']),
    M('خَلَقَ', V(Q('madi','fat'))),
    M('اللَّهُ', O(U('fail','raf','damma')))]}
];

/* ---------- 5. Exercices ---------- */
const C28 = (set,ref,pre,hl,post,a,fr,arr) => ({k:'choice', set, ref, pre, hl, post, a, why:{fr,ar:arr}});
const T28 = (ref, words, a, qf, qa, wf, wa) => ({k:'tap', ref, words, a, q:{fr:qf, ar:qa}, why:{fr:wf, ar:wa}});
/* La bonne réponse en premier : l'ordre est mélangé à l'affichage. */
const S28 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w28 = t => `<span class="ar" lang="ar" dir="rtl">${t}</span>`;
L28.Q = [
  C28('nvetat','26:82','وَالَّذِي أَطْمَعُ أَنْ ','يَغْفِرَ',' لِي خَطِيئَتِي','nasb','« Celui dont j’espère qu’Il me pardonnera ma faute. » أَنْ est juste devant : نَصْبٌ.','مَنْصُوبٌ بِـ«أَنْ».'),
  C28('nvetat','26:82','وَالَّذِي ','أَطْمَعُ',' أَنْ يَغْفِرَ لِي خَطِيئَتِي','raf','« … dont j’espère… » أَنْ vient après lui : elle agit sur le verbe suivant. Lui n’a aucun outil.','لَمْ يَسْبِقْهُ نَاصِبٌ وَلَا جَازِمٌ.'),
  C28('nvetat','65:7','','لِيُنْفِقْ',' ذُو سَعَةٍ مِنْ سَعَتِهِ','jazm','Piège ! « Que celui qui a des moyens dépense ! » Ce لِـ donne un ordre, et le sukûn montre le جَزْمٌ.','مَجْزُومٌ بِلَامِ الْأَمْرِ.'),
  C28('nvetat','77:36','وَلَا يُؤْذَنُ لَهُمْ ','فَيَعْتَذِرُونَ','','raf','Piège ! « … et ils ne s’excusent pas. » Le ن est resté : رَفْعٌ. Ce فَ n’est pas celui de la conséquence.','ثَبَتَتِ النُّونُ، فَهُوَ مَرْفُوعٌ.'),
  C28('nvetat','73:20','عَلِمَ أَنْ ','سَيَكُونُ',' مِنْكُمْ مَرْضَىٰ','raf','Piège ! « Il sait qu’il y aura parmi vous des malades. » Après « savoir », أَنْ vient de أَنَّ, et le سَـ la sépare du verbe : ḍamma.','«أَنْ» مُخَفَّفَةٌ مِنَ الثَّقِيلَةِ، وَالْفِعْلُ مَرْفُوعٌ.'),
  C28('nvetat','2:24','فَإِنْ لَمْ ','تَفْعَلُوا','','jazm','« Si vous ne l’avez pas fait… » لَمْ donne le جَزْمٌ (leçon 29). Le ن tombe aussi.','مَجْزُومٌ بِـ«لَمْ».'),
  C28('nvetat','2:24','وَلَنْ ','تَفْعَلُوا','','nasb','« … et vous ne le ferez pas. » لَنْ donne le نَصْبٌ : le ن tombe.','مَنْصُوبٌ بِـ«لَنْ».'),
  C28('nvetat','20:34','','وَنَذْكُرَكَ',' كَثِيرًا','nasb','« … et que nous T’évoquions beaucoup. » Relié au verbe du verset 33, qui suit كَيْ. La fatḥa est avant le كَ.','مَعْطُوفٌ عَلَى «نُسَبِّحَ» الْمَنْصُوبِ بِـ«كَيْ».'),
  C28('nvetat','35:36','لَا يُقْضَىٰ عَلَيْهِمْ ','فَيَمُوتُوا','','nasb','« … ce qui les ferait mourir. » Une négation, puis sa conséquence : le ن est tombé.','مَنْصُوبٌ بَعْدَ فَاءِ السَّبَبِيَّةِ.'),
  C28('nvsign','36:40','لَا الشَّمْسُ يَنْبَغِي لَهَا أَنْ ','تُدْرِكَ',' الْقَمَرَ','sgf','« Il ne convient pas au soleil de rattraper la lune. » Fin ordinaire.','آخِرُهُ صَحِيحٌ.'),
  C28('nvsign','75:4','بَلَىٰ قَادِرِينَ عَلَىٰ أَنْ ','نُسَوِّيَ',' بَنَانَهُ','sgf','« Si ! Nous sommes capables de reformer le bout de ses doigts. » Sur un ي final, la fatḥa s’entend.','تَظْهَرُ الْفَتْحَةُ عَلَى الْيَاءِ.'),
  C28('nvsign','18:14','لَنْ ','نَدْعُوَ',' مِنْ دُونِهِ إِلَٰهًا','sgf','« Nous n’invoquerons pas de dieu en dehors de Lui. » Sur un و final, la fatḥa s’entend.','تَظْهَرُ الْفَتْحَةُ عَلَى الْوَاوِ.'),
  C28('nvsign','2:120','وَلَنْ ','تَرْضَىٰ',' عَنْكَ الْيَهُودُ وَلَا النَّصَارَىٰ','nsgq','« Ni les juifs ni les chrétiens ne seront satisfaits de toi. » L’alif final ne porte aucune voyelle.','آخِرُهُ أَلِفٌ، فَالْفَتْحَةُ مُقَدَّرَةٌ.'),
  C28('nvsign','2:55','لَنْ نُؤْمِنَ لَكَ حَتَّىٰ ','نَرَى',' اللَّهَ جَهْرَةً','nsgq','« Nous ne te croirons pas avant de voir Allah clairement. » L’alif final cache la fatḥa.','آخِرُهُ أَلِفٌ، فَالْفَتْحَةُ مُقَدَّرَةٌ.'),
  C28('nvsign','3:92','لَنْ ','تَنَالُوا',' الْبِرَّ','nnon','« Vous n’atteindrez pas la bonté pieuse. » Sans outil, on dirait تَنَالُونَ.','مِنَ الْأَفْعَالِ الْخَمْسَةِ.'),
  C28('nvsign','13:11','إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ ','يُغَيِّرُوا',' مَا بِأَنْفُسِهِمْ','nnon','« Allah ne change pas l’état d’un peuple tant qu’ils ne changent pas ce qui est en eux. » Sans outil : يُغَيِّرُونَ.','مِنَ الْأَفْعَالِ الْخَمْسَةِ.'),
  C28('nvsign','2:228','وَلَا يَحِلُّ لَهُنَّ أَنْ ','يَكْتُمْنَ',' مَا خَلَقَ اللَّهُ','sgm','Piège ! « … de cacher ce qu’Allah a créé. » Le ن veut dire « elles » : il reste, et le verbe est figé sur le sukûn.','اتَّصَلَتْ بِهِ نُونُ النِّسْوَةِ، فَهُوَ فِي مَحَلِّ نَصْبٍ.'),
  C28('nvlam','14:1','كِتَابٌ أَنْزَلْنَاهُ إِلَيْكَ ','لِتُخْرِجَ',' النَّاسَ مِنَ الظُّلُمَاتِ','ltal','« Un Livre que Nous t’avons révélé pour que tu fasses sortir les gens des ténèbres. » Le but.','تُبَيِّنُ الْغَرَضَ مِنَ الْإِنْزَالِ.'),
  C28('nvlam','2:143','جَعَلْنَاكُمْ أُمَّةً وَسَطًا ','لِتَكُونُوا',' شُهَدَاءَ عَلَى النَّاسِ','ltal','« Nous avons fait de vous une communauté du juste milieu, pour que vous soyez témoins. » Le but.','تُبَيِّنُ الْغَرَضَ.'),
  C28('nvlam','2:143','وَمَا كَانَ اللَّهُ ','لِيُضِيعَ',' إِيمَانَكُمْ','ljuh','« Allah n’allait pas laisser perdre votre foi. » مَا كَانَ devant.','سَبَقَهَا «مَا كَانَ».'),
  C28('nvlam','4:137','لَمْ يَكُنِ اللَّهُ ','لِيَغْفِرَ',' لَهُمْ','ljuh','« Allah n’est pas près de leur pardonner. » لَمْ يَكُنْ devant.','سَبَقَهَا «لَمْ يَكُنْ».'),
  C28('nvlam','106:3','','فَلْيَعْبُدُوا',' رَبَّ هَٰذَا الْبَيْتِ','lamr','« Qu’ils adorent donc le Seigneur de cette Maison ! » Un ordre. Après فَ, ce لِـ perd souvent sa kasra.','لِلْأَمْرِ، وَسَكَنَتْ بَعْدَ الْفَاءِ.'),
  C28('nvlam','5:97','الْبَيْتَ الْحَرَامَ قِيَامًا ','لِلنَّاسِ','','ljar','« … un soutien pour les gens. » Un nom suit : c’est la préposition.','بَعْدَهَا اسْمٌ مَجْرُورٌ.'),
  C28('nvfa','4:73','يَا لَيْتَنِي كُنْتُ مَعَهُمْ ','فَأَفُوزَ',' فَوْزًا عَظِيمًا','fsab','« Si seulement j’avais été avec eux : j’aurais obtenu un grand succès ! » Un souhait, puis sa conséquence, et une fatḥa.','سَبَقَهَا تَمَنٍّ، وَالْفِعْلُ مَنْصُوبٌ.'),
  C28('nvfa','20:61','لَا تَفْتَرُوا عَلَى اللَّهِ كَذِبًا ','فَيُسْحِتَكُمْ',' بِعَذَابٍ','fsab','« N’inventez pas de mensonge contre Allah, sinon Il vous anéantirait par un châtiment. » Une interdiction, puis sa conséquence.','سَبَقَهَا نَهْيٌ، وَالْفِعْلُ مَنْصُوبٌ.'),
  C28('nvfa','36:82','أَنْ يَقُولَ لَهُ كُنْ ','فَيَكُونُ','','fnon','« … de lui dire : Sois ! Et cela est. » La ḍamma le montre : رَفْعٌ. Il existe aussi une lecture avec fatḥa.','الْفِعْلُ مَرْفُوعٌ، وَقُرِئَ أَيْضًا بِالنَّصْبِ.'),
  T28('57:16',['أَلَمْ','يَأْنِ','لِلَّذِينَ','آمَنُوا','أَنْ','تَخْشَعَ','قُلُوبُهُمْ'],5,'Touche le verbe au <b>نَصْبٌ</b>.','الْمِسِ الْمُضَارِعَ <b>الْمَنْصُوبَ</b>.','« Le moment n’est-il pas venu, pour ceux qui croient, que leurs cœurs s’humilient ? » أَنْ est devant. يَأْنِ suit لَمْ : جَزْمٌ.','«تَخْشَعَ» مَنْصُوبٌ بِـ«أَنْ»، وَ«يَأْنِ» مَجْزُومٌ بِـ«لَمْ».'),
  T28('98:1',['مُنْفَكِّينَ','حَتَّىٰ','تَأْتِيَهُمُ','الْبَيِّنَةُ'],1,'Touche la <b>particule</b> du نَصْبٌ.','الْمِسِ <b>النَّاصِبَ</b>.','« … jusqu’à ce que la preuve leur vienne. » La fatḥa de تَأْتِيَ s’entend sur le ي.','«تَأْتِيَ» مَنْصُوبٌ بَعْدَ «حَتَّى».'),
  T28('57:23',['لِكَيْلَا','تَأْسَوْا','عَلَىٰ','مَا','فَاتَكُمْ'],0,'Une particule du نَصْبٌ se cache entre deux autres. Quel mot la contient ?','فِي أَيِّ كَلِمَةٍ حَرْفُ نَصْبٍ بَيْنَ حَرْفَيْنِ؟',`« … afin que vous ne vous attristiez pas de ce qui vous a échappé. » ${w28('لِكَيْلَا = لِـ + كَيْ + لَا')}, et le ن de تَأْسَوْنَ est tombé.`,'«لِكَيْلَا» = لِـ + كَيْ + لَا.'),
  T28('75:3',['أَيَحْسَبُ','الْإِنْسَانُ','أَلَّنْ','نَجْمَعَ','عِظَامَهُ'],2,'Quel mot contient <b>لَنْ</b> ? Touche-le.','الْمِسِ الْكَلِمَةَ الَّتِي فِيهَا <b>لَنْ</b>.',`« L’homme pense-t-il que Nous ne rassemblerons pas ses os ? » ${w28('أَلَّنْ = أَنْ + لَنْ')}. C’est لَنْ qui met نَجْمَعَ au نَصْبٌ.`,'«أَلَّنْ» = أَنْ + لَنْ، وَ«نَجْمَعَ» مَنْصُوبٌ بِـ«لَنْ».'),
  S28(null,'Quelle particule <b>ne donne pas</b> le نَصْبٌ ?','أَيُّ هَذِهِ الْحُرُوفِ لَا يَنْصِبُ الْمُضَارِعَ؟',
    [['لَمْ','',''],['لَنْ','',''],['كَيْ','',''],['أَنْ','','']],'لَمْ donne le جَزْمٌ : ce sera la leçon 29.','«لَمْ» حَرْفُ جَزْمٍ.'),
  S28(null,`On te dit : « Je vais travailler dur. » Complète ta réponse, « Alors, tu réussiras » : ${w28('إِذَنْ …')}`,'قَالَ لَكَ أَخُوكَ: «سَأَجْتَهِدُ». فَأَكْمِلْ: «إِذَنْ …».',
    [['تَفُوزَ','',''],['تَفُوزُ','',''],['تَفُزْ','','']],'إِذَنْ ouvre la réponse, touche le verbe et parle de l’avenir : elle donne le نَصْبٌ.','تَصَدَّرَتْ «إِذَنْ» وَاتَّصَلَتْ بِالْفِعْلِ وَهُوَ لِلْمُسْتَقْبَلِ.'),
  S28(null,`Dans ${w28('سَأُنَادِيكَ أَوْ تُجِيبَنِي')}, que veut dire ${w28('أَوْ')} ?`,'مَا مَعْنَى «أَوْ» فِي «سَأُنَادِيكَ أَوْ تُجِيبَنِي»؟',
    [['إِلَى أَنْ','jusqu’à ce que',''],['أَحَدُ الشَّيْئَيْنِ','ou bien',''],['لِأَجْلِ أَنْ','pour que','']],'« Je t’appellerai jusqu’à ce que tu me répondes. » La fatḥa de تُجِيبَ le confirme : ce أَوْ donne le نَصْبٌ.','أَيْ: إِلَى أَنْ تُجِيبَنِي، وَلِذَلِكَ نُصِبَ الْفِعْلُ.'),
  S28(null,`« Ne conduis pas tout en téléphonant. » Complète : ${w28('لَا تَقُدِ السَّيَّارَةَ وَ…')}`,'أَكْمِلْ، وَالْمُرَادُ النَّهْيُ عَنِ الْجَمْعِ بَيْنَهُمَا: «لَا تَقُدِ السَّيَّارَةَ وَ… بِالْهَاتِفِ».',
    [['تَتَكَلَّمَ','',''],['تَتَكَلَّمُ','',''],['تَتَكَلَّمْ','','']],'On interdit les deux actions ensemble : وَاوُ الْمَعِيَّةِ, donc نَصْبٌ. Avec un sukûn, on interdirait chacune des deux.','هِيَ وَاوُ الْمَعِيَّةِ، وَلَوْ جُزِمَ لَكَانَ النَّهْيُ عَنْ كُلٍّ مِنْهُمَا.'),
  S28(null,'Que faut-il avant فَاءُ السَّبَبِيَّةِ ?','مَاذَا يَسْبِقُ فَاءَ السَّبَبِيَّةِ؟',
    [['نَفْيٌ أَوْ طَلَبٌ','une négation ou une demande',''],['حَرْفُ جَرٍّ','une préposition',''],['فِعْلٌ مَاضٍ مُثْبَتٌ','un verbe au passé, affirmé','']],'Négation, ordre, interdiction, question, souhait : la conséquence s’accroche à l’un d’eux.','كَالنَّفْيِ وَالْأَمْرِ وَالنَّهْيِ وَالِاسْتِفْهَامِ وَالتَّمَنِّي.')
];
L28.ui.quiz = newQuiz(L28.Q.length);

/* ---------- 6. Fiche ---------- */
/* Exemple d'école : référence null, affichée « Hors Coran » */
const FT = (head, rows) => `<div class="tbl-wrap"><table>
    <thead><tr>${head.map(h=>`<th>${T(...h)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(r=>`<tr class="${r[0]}"><td class="fam">${ar(r[1])}</td><td>${T(r[2],r[3])}</td><td>${ar(r[4][0])} ${r[4][1] ? `<small>${AN(r[4][1])}</small>` : refTag(null)}</td></tr>`).join('')}</tbody>
  </table></div>`;
const HP = [['Particule','الْحَرْفُ'],['Sens','الْمَعْنَى'],['Exemple','الْمِثَالُ']];
L28.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="card"><p style="margin:0">${T(`<b>Le ${ar('مُضَارِعٌ')} est au ${ar('نَصْبٌ')} quand l’une des dix particules le précède.</b> Quatre sont des mots séparés, les autres se reconnaissent à leur sens.`,'<b>يُنْصَبُ الْمُضَارِعُ</b> إِذَا سَبَقَهُ أَحَدُ النَّوَاصِبِ الْعَشَرَةِ.')}</p></div>
  <p class="step-label">${T('Quatre mots séparés, et حَتَّى','أَنْ وَأَخَوَاتُهَا، وَحَتَّى')}</p>
  ${FT(HP,[
    ['harf','أَنْ','que, de','مَصْدَرِيَّةٌ',['أَنْ يُخَفِّفَ عَنْكُمْ','4:28']],
    ['fiil','لَنْ','ne… pas, au futur','نَفْيُ الْمُسْتَقْبَلِ',['لَنْ يَخْلُقُوا ذُبَابًا','22:73']],
    ['mar','كَيْ','pour que','التَّعْلِيلُ',['كَيْ تَقَرَّ عَيْنُهَا','20:40']],
    ['oth','إِذَنْ','alors','الْجَوَابُ',['إِذَنْ أُكْرِمَكَ',null]],
    ['nak','حَتَّى','jusqu’à ce que','الْغَايَةُ',['حَتَّىٰ يَرْجِعَ إِلَيْنَا مُوسَىٰ','20:91']]])}
  <p class="step-label">${T('Les cinq qui se reconnaissent au sens','خَمْسَةٌ تُعْرَفُ بِمَعْنَاهَا')}</p>
  ${FT(HP,[
    ['mar','لَامُ التَّعْلِيلِ','pour : le but','الْغَرَضُ',['لِنُخْرِجَ بِهِ حَبًّا','78:15']],
    ['nak','لَامُ الْجُحُودِ','après مَا كَانَ, لَمْ يَكُنْ','بَعْدَ «مَا كَانَ» وَ«لَمْ يَكُنْ»',['وَمَا كَانَ اللَّهُ لِيُعَذِّبَهُمْ','8:33']],
    ['oth','أَوْ','jusqu’à ce que, sauf si','«إِلَى أَنْ» أَوْ «إِلَّا أَنْ»',['سَأَنْتَظِرُكَ أَوْ تَعُودَ',null]],
    ['nasb','فَاءُ السَّبَبِيَّةِ','si bien que','النَّتِيجَةُ، بَعْدَ نَفْيٍ أَوْ طَلَبٍ',['لَا يُقْضَىٰ عَلَيْهِمْ فَيَمُوتُوا','35:36']],
    ['muq','وَاوُ الْمَعِيَّةِ','et, en même temps','«مَعَ»، بَعْدَ نَفْيٍ أَوْ طَلَبٍ',['نُرَدُّ وَلَا نُكَذِّبَ','6:27']]])}
  <p class="step-label">${T('Le signe','الْعَلَامَةُ')}</p>
  ${FT([['Signe','الْعَلَامَةُ'],['Quand ?','مَتَى؟'],['Exemple','الْمِثَالُ']],[
    ['zah','الْفَتْحَةُ','d’ordinaire','فِي الْأَصْلِ',['لَنْ نَدْعُوَ','18:14']],
    ['muq','الْفَتْحَةُ الْمُقَدَّرَةُ','le verbe finit par un alif','آخِرُهُ أَلِفٌ',['لِتَرْضَىٰ','20:84']],
    ['far','حَذْفُ النُّونِ','verbes en ـُونَ, ـَانِ, ـِينَ','الْأَفْعَالُ الْخَمْسَةُ',['لَنْ تَنَالُوا الْبِرَّ','3:92']]])}
  <div class="note">${T(`Trois pièges. <b>1.</b> Le ${ar('لِـ')} de l’ordre donne le ${ar('جَزْمٌ')} : ${ar('لِيُنْفِقْ')} (65:7). <b>2.</b> Après « savoir », ${ar('أَنْ')} vient de ${ar('أَنَّ')} : ${ar('أَنْ سَيَكُونُ')} (73:20). <b>3.</b> Le ن de « elles » ne tombe pas : ${ar('أَنْ يَكْتُمْنَ')} (2:228).`,
                         'اِنْتَبِهْ: <b>١.</b> لَامُ الْأَمْرِ تَجْزِمُ: «لِيُنْفِقْ». <b>٢.</b> «أَنْ» بَعْدَ الْعِلْمِ مُخَفَّفَةٌ: «أَنْ سَيَكُونُ». <b>٣.</b> نُونُ النِّسْوَةِ لَا تُحْذَفُ: «أَنْ يَكْتُمْنَ».')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Trouve la particule, vérifie son sens, puis donne le signe d’après la fin du verbe.',
        'عَيِّنِ النَّاصِبَ، وَتَأَكَّدْ مِنْ مَعْنَاهُ، ثُمَّ اذْكُرِ الْعَلَامَةَ بِحَسَبِ آخِرِ الْفِعْلِ.')}
  </div>
  ${finishBlock(L28)}
  ${nextBlock(28)}`;

registerLesson(L28);
})();
