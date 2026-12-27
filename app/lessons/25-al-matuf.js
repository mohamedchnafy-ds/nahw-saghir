/* lessons/25-al-matuf.js
   Leçon 25 — الْمَعْطُوفُ (livre p. 31 · PDF p. 55, haut ; et la remarque p. 32 · PDF p. 57 : on relie aussi des verbes)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre donne : la définition, les neuf particules, le même état aux trois cas, et le lien entre deux verbes.
   Le sens de chaque particule, le mot relié de loin, le lien avec un pronom, les sosies du وَ et les emplois de
   حَتَّى, بَلْ et لَا hors du عَطْفٌ sont des ajouts, signalés à l'élève. */
(function(){
const L25 = { id:'l25', idx:24, title:{fr:'Le mot relié', ar:'الْمَعْطُوفُ'}, titleAr:'الْمَعْطُوفُ',
  labName:{fr:'Relier', ar:'الْمُخْتَبَرُ'},
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{m:0, k:0, w:0, x:0, n:0, bad:null, sk:{}, st:{}, la:{}} } };
const {Q, U, X, phrase, line, CARDS} = IRAB;

/* Raccourcis. V verbe ; FX son sujet, MX son complément (pronoms) ; MA mot auquel on relie, avec son rôle ; AT mot relié ;
   HA particule qui relie ; J particule du جَرٌّ ; MJ, PR : nom, pronom après elle ; MDF, MDX second nom d'une annexion ;
   H autre particule ; O : tout autre mot. */
const as = (c, o) => Object.assign({}, o, {c});
const V = o => as('fiil', o);
const FX = b => as('fail', X('fail','raf',b)), MX = b => as('mafb', X('maf','nasb',b));
const MA = o => as('mtfa', o), AT = (s, g) => as('matf', U('atf',s,g)), HA = b => as('hatf', Q('harf',b));
const O = o => as('reste', o), H = b => O(Q('harf', b));
const J = b => as('hj', Q('harf', b)), MJ = g => O(U('majr','jarr',g)), PR = b => O(X('pron','jarr',b));
const MDF = g => O(U('mdf','jarr',g)), MDX = b => O(X('mdf','jarr',b));

/* ---------- 1. Carte ---------- */
L25.schema = {
  h1:{fr:'La carte : le mot relié', ar:'الْخَرِيطَةُ: الْمَعْطُوفُ'},
  prof:{fr:'Deuxième suiveur : le <b>مَعْطُوفٌ</b>. Une petite particule, « et », « puis », « ou »…, l’accroche à un mot d’avant, et il en copie l’état.',
        ar:'ثَانِي التَّوَابِعِ: <b>الْمَعْطُوفُ</b>، يَرْبِطُهُ بِمَا قَبْلَهُ حَرْفٌ مِنْ أَحْرُفِ الْعَطْفِ.'}
};
L25.tree = N('الْمَعْطُوفُ','le mot relié','mar',I('Un suiveur placé après l’une des neuf particules de liaison.','تَابِعٌ يَتَوَسَّطُ بَيْنَهُ وَبَيْنَ مَتْبُوعِهِ حَرْفُ عَطْفٍ.'),null,[
  N('أَحْرُفُ الْعَطْفِ','les neuf particules','harf',I('Elles relient, mais ne donnent aucun état elles-mêmes.','تَرْبِطُ، وَلَا تَعْمَلُ بِنَفْسِهَا شَيْئًا.'),null,[
    N('الْوَاوُ','et',null,I('Elle réunit, sans dire l’ordre.','لِمُطْلَقِ الْجَمْعِ.'),[['اللُّؤْلُؤُ وَالْمَرْجَانُ','55:22']]),
    N('الْفَاءُ','puis, aussitôt',null,I('L’un après l’autre, sans attendre.','لِلتَّرْتِيبِ وَالتَّعْقِيبِ.'),[['أَمَاتَهُ فَأَقْبَرَهُ','80:21']]),
    N('ثُمَّ','puis, plus tard',null,I('L’un après l’autre, avec un délai.','لِلتَّرْتِيبِ مَعَ التَّرَاخِي.'),[['ثُمَّ يُمِيتُكُمْ','2:28']]),
    N('أَوْ','ou',null,I('L’un des deux.','لِأَحَدِ الشَّيْئَيْنِ.'),[['آثِمًا أَوْ كَفُورًا','76:24']]),
    N('أَمْ','ou, en question',null,I('Elle vient souvent après un أَ.','تَأْتِي كَثِيرًا بَعْدَ الْهَمْزَةِ.'),[['خَيْرٌ أَمْ جَنَّةُ الْخُلْدِ','25:15']]),
    N('حَتَّى، بَلْ، لَكِنْ، لَا','même · plutôt · mais · et non','oth',I('Entre deux noms, on les apprend sur des phrases d’école : écran 5 du prof.','تَجِدُ أَمْثِلَتَهَا فِي الشَّرْحِ، الشَّاشَةِ ٥.'),null)
  ]),
  N('يَتْبَعُ مَا قَبْلَهُ','il copie l’état','ism',I('L’état du mot auquel il est relié, le مَعْطُوفٌ عَلَيْهِ.','يَتْبَعُ الْمَعْطُوفَ عَلَيْهِ فِي الْإِعْرَابِ.'),null,[
    N('رَفْعًا','au رَفْعٌ','raf',I('Le premier est sujet : le second a sa ḍamma aussi.','الْأَوَّلُ فَاعِلٌ مَرْفُوعٌ.'),[['نَصْرُ اللَّهِ وَالْفَتْحُ','110:1']]),
    N('نَصْبًا','au نَصْبٌ','nasb',I('Le premier est complément du verbe.','الْأَوَّلُ مَفْعُولٌ بِهِ مَنْصُوبٌ.'),[['وُجُوهَكُمْ وَأَيْدِيَكُمْ','5:6']]),
    N('جَرًّا','au جَرٌّ','jarr',I('Le premier est second nom d’une annexion.','الْأَوَّلُ مُضَافٌ إِلَيْهِ مَجْرُورٌ.'),[['الشِّتَاءِ وَالصَّيْفِ','106:2']])
  ]),
  N('مَا يُعْطَفُ','ce qu’on relie','nak',I('Pas seulement deux noms.','لَا يَخْتَصُّ الْعَطْفُ بِالْأَسْمَاءِ.'),null,[
    N('اسْمٌ عَلَى اسْمٍ','un nom à un nom',null,I('Le cas le plus courant.','وَهُوَ الْأَكْثَرُ.'),[['مَالٌ وَلَا بَنُونَ','26:88']]),
    N('اسْمٌ عَلَى ضَمِيرٍ','un nom à un pronom',null,I('Il est relié au ـهُ, « lui », complément du verbe.','مَعْطُوفٌ عَلَى الْهَاءِ.'),[['فَأَنْجَيْنَاهُ وَأَصْحَابَ','29:15']]),
    N('فِعْلٌ عَلَى فِعْلٍ','un verbe à un verbe',null,I('Lui aussi copie : ici, le جَزْمٌ.','يَتْبَعُهُ فِي الْجَزْمِ.'),[['مَنْ يَتَّقِ وَيَصْبِرْ','12:90']])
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
const chip = (c, t) => `<span class="chip ${CATS[c].col}">${ar(t||CATS[c].ar)}</span>`;
const ATF = 'مَعْطُوفٌ', ALH = 'مَعْطُوفٌ عَلَيْهِ';
L25.prof = [
  () => `${K2()}
    <h1>${T('Un crochet entre deux mots','الْمَعْطُوفُ وَأَحْرُفُ الْعَطْفِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Le secours d’Allah vient. <b>Et</b> la victoire ? Elle vient aussi, sans répéter le verbe. Le petit وَ accroche le second mot au premier.','جَاءَ النَّصْرُ، وَجَاءَ الْفَتْحُ. أَغْنَتِ <b>الْوَاوُ</b> عَنْ تَكْرَارِ الْفِعْلِ، وَرَبَطَتِ الثَّانِيَ بِالْأَوَّلِ.')}</p>
    </div>
    ${SENT([['جَاءَ','110:1','oth','فِعْلٌ'],['نَصْرُ اللَّهِ','110:1','ism',ALH],['وَ','110:1','harf','حَرْفُ عَطْفٍ'],['الْفَتْحُ','110:1','mar',ATF]],'… vient le secours d’Allah, et la victoire')}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`<b>Trois noms à retenir.</b> Le mot relié est le ${ar('مَعْطُوفٌ')}. Celui d’avant, auquel on l’accroche, est le ${ar('مَعْطُوفٌ عَلَيْهِ')}. Entre les deux, toujours un ${ar('حَرْفُ عَطْفٍ')}.`,'مَا بَعْدَ الْحَرْفِ <b>مَعْطُوفٌ</b>، وَمَا قَبْلَهُ <b>مَعْطُوفٌ عَلَيْهِ</b>، وَبَيْنَهُمَا <b>حَرْفُ الْعَطْفِ</b>.')}</p></div>
    <p class="step-label">${T('Les neuf particules','أَحْرُفُ الْعَطْفِ التِّسْعَةُ')}</p>
    <div class="row" style="justify-content:center">${['وَ','فَ','ثُمَّ','أَوْ','أَمْ','حَتَّى','بَلْ','لَكِنْ','لَا'].map(x=>chip('hatf',x)).join('')}</div>
    <div class="note">${T('L’adjectif de la leçon 24 suit son nom sans rien entre les deux. Le mot relié, lui, a besoin d’une de ces neuf particules.','النَّعْتُ يَتْبَعُ مَنْعُوتَهُ بِلَا حَرْفٍ، أَمَّا الْمَعْطُوفُ فَلَا بُدَّ لَهُ مِنْ حَرْفِ عَطْفٍ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Il copie l’état du premier','يَتْبَعُهُ فِي الْإِعْرَابِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('La particule relie, mais elle ne donne aucun état. L’état vient du premier mot. Trouve pourquoi le premier est au رَفْعٌ, au نَصْبٌ ou au جَرٌّ : tu connais le second.','حَرْفُ الْعَطْفِ لَا يَعْمَلُ بِنَفْسِهِ. فَاعْرِفْ إِعْرَابَ الْأَوَّلِ تَعْرِفْ إِعْرَابَ الثَّانِي.')}</p>
    </div>
    ${ROWS([['raf',['يَخْرُجُ مِنْهُمَا اللُّؤْلُؤُ وَالْمَرْجَانُ','55:22'],'مَرْفُوعٌ',{fr:'« Des deux sortent les perles et le corail. » اللُّؤْلُؤُ est sujet : ḍamma, et ḍamma.',ar:'«اللُّؤْلُؤُ» فَاعِلٌ، وَ«الْمَرْجَانُ» مَعْطُوفٌ مَرْفُوعٌ مِثْلُهُ.'}],
            ['nasb',['وَجَعَلَ الظُّلُمَاتِ وَالنُّورَ','6:1'],'مَنْصُوبٌ',{fr:'« Et Il a créé les ténèbres et la lumière. » الظُّلُمَاتِ est complément du verbe.',ar:'«الظُّلُمَاتِ» مَفْعُولٌ بِهِ، وَ«النُّورَ» مَعْطُوفٌ مَنْصُوبٌ مِثْلُهُ.'}],
            ['jarr',['رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ','106:2'],'مَجْرُورٌ',{fr:'« … le voyage d’hiver et d’été. » الشِّتَاءِ est second nom d’une annexion : kasra, et kasra.',ar:'«الشِّتَاءِ» مُضَافٌ إِلَيْهِ، وَ«الصَّيْفِ» مَعْطُوفٌ مَجْرُورٌ مِثْلُهُ.'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T('<b>Le même état, pas toujours le même signe.</b> Regarde 6:1 : الظُّلُمَاتِ finit par une kasra et النُّورَ par une fatḥa. Pourtant, les deux sont au نَصْبٌ : les pluriels en ـَات le montrent par une kasra (leçon 5).','<b>الْحُكْمُ وَاحِدٌ، وَقَدْ تَخْتَلِفُ الْعَلَامَةُ:</b> «الظُّلُمَاتِ» مَنْصُوبٌ بِالْكَسْرَةِ لِأَنَّهُ جَمْعُ مُؤَنَّثٍ سَالِمٌ، وَ«النُّورَ» مَنْصُوبٌ بِالْفَتْحَةِ.')}</p></div>
    <div class="note">${T('L’accord s’arrête à l’état. Un masculin peut être relié à un féminin, un singulier à un pluriel : الظُّلُمَاتِ وَالنُّورَ.','وَلَا يُشْتَرَطُ أَنْ يَتَّفِقَا فِي الْجِنْسِ وَلَا فِي الْعَدَدِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Et, aussitôt, plus tard','الْوَاوُ وَالْفَاءُ وَثُمَّ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('En français, « et » ou « puis » suffisent. L’arabe dit aussi le <b>temps</b> qui passe entre les deux. Écoute ces deux versets qui se suivent.','هَذِهِ الْأَحْرُفُ الثَّلَاثَةُ تَجْمَعُ بَيْنَ الشَّيْئَيْنِ، وَتَخْتَلِفُ فِي <b>التَّرْتِيبِ وَالزَّمَنِ</b>.')}</p>
    </div>
    ${ROWS([['fiil',['ثُمَّ أَمَاتَهُ فَأَقْبَرَهُ','80:21'],'فَ: التَّعْقِيبُ',{fr:'« Puis Il l’a fait mourir et mettre au tombeau. » La tombe vient <b>sans attendre</b> : فَ.',ar:'الْقَبْرُ يَعْقُبُ الْمَوْتَ بِلَا مُهْلَةٍ.'}],
            ['nak',['ثُمَّ إِذَا شَاءَ أَنْشَرَهُ','80:22'],'ثُمَّ: التَّرَاخِي',{fr:'« Puis, quand Il voudra, Il le ressuscitera. » Un <b>long temps</b> passe : ثُمَّ.',ar:'بَيْنَ الْقَبْرِ وَالنُّشُورِ زَمَنٌ طَوِيلٌ.'}],
            ['mar',['وَاسْجُدِي وَارْكَعِي','3:43'],'وَ: مُطْلَقُ الْجَمْعِ',{fr:'« Prosterne-toi et incline-toi. » Le وَ demande les deux ; à lui seul, il <b>ne dit pas</b> lequel vient d’abord.',ar:'الْوَاوُ تَجْمَعُ بَيْنَهُمَا، وَلَا تَدُلُّ وَحْدَهَا عَلَى التَّرْتِيبِ.'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`<b>Trois photos d’une même visite.</b> ${ar('دَخَلَ زَيْدٌ وَخَالِدٌ')} : les deux sont entrés. ${ar('دَخَلَ زَيْدٌ فَخَالِدٌ')} : Zayd, et Khâlid juste derrière lui. ${ar('دَخَلَ زَيْدٌ ثُمَّ خَالِدٌ')} : Zayd, et Khâlid bien après.`,'قَارِنْ: «دَخَلَ زَيْدٌ <b>وَ</b>خَالِدٌ»، «دَخَلَ زَيْدٌ <b>فَ</b>خَالِدٌ» بَعْدَهُ مُبَاشَرَةً، «دَخَلَ زَيْدٌ <b>ثُمَّ</b> خَالِدٌ» بَعْدَ مُدَّةٍ.')} ${refTag(null)}</p></div>
    <div class="note">${T('Le livre donne la liste ; le sens de chaque particule est un ajout. Pour l’ordre des mots en 3:43, les savants ont proposé plusieurs explications.','مَعَانِي الْأَحْرُفِ زِيَادَةٌ عَلَى الْكِتَابِ. وَلِلْعُلَمَاءِ أَقْوَالٌ فِي تَقْدِيمِ السُّجُودِ فِي آيَةِ آلِ عِمْرَانَ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Deux façons de dire « ou »','أَوْ وَأَمْ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('<b>أَوْ</b> laisse un choix, ou un doute. <b>أَمْ</b> demande lequel des deux : il répond souvent à un أَ placé avant.','<b>«أَوْ»</b> لِأَحَدِ الشَّيْئَيْنِ تَخْيِيرًا أَوْ شَكًّا، وَ<b>«أَمْ»</b> تَأْتِي كَثِيرًا مَعَ الْهَمْزَةِ لِطَلَبِ التَّعْيِينِ.')}</p>
    </div>
    ${ROWS([['jarr',['فَفِدْيَةٌ مِنْ صِيَامٍ أَوْ صَدَقَةٍ أَوْ نُسُكٍ','2:196'],'أَوْ',{fr:'« … une compensation : un jeûne, <b>ou</b> une aumône, <b>ou</b> un sacrifice. » Un choix. Tous suivent صِيَامٍ, au جَرٌّ.',ar:'لِلتَّخْيِيرِ، وَالْمَعْطُوفَانِ مَجْرُورَانِ مِثْلُ «صِيَامٍ».'}],
            ['nasb',['لَبِثْنَا يَوْمًا أَوْ بَعْضَ يَوْمٍ','18:19'],'أَوْ',{fr:'« Nous sommes restés un jour <b>ou</b> une partie d’un jour. » Ils ne savent pas. بَعْضَ suit يَوْمًا, au نَصْبٌ.',ar:'«بَعْضَ» مَعْطُوفٌ عَلَى «يَوْمًا» مَنْصُوبٌ مِثْلُهُ.'}],
            ['raf',['أَذَٰلِكَ خَيْرٌ أَمْ جَنَّةُ الْخُلْدِ','25:15'],'أَمْ',{fr:'« Est-ce cela qui est meilleur, <b>ou bien</b> le Jardin d’éternité ? » أَ … أَمْ : lequel des deux ?',ar:'«جَنَّةُ» مَعْطُوفٌ عَلَى «ذَٰلِكَ»، وَهُوَ مُبْتَدَأٌ.'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T('<b>Attention en 25:15.</b> جَنَّةُ n’est pas reliée au mot le plus proche, خَيْرٌ. On compare deux choses : « cela » et « le Jardin ». Elle est donc reliée à ذَٰلِكَ, dont la fin est figée, mais qui est مُبْتَدَأٌ, en position de رَفْعٌ.','<b>اِنْتَبِهْ:</b> لَيْسَتْ «جَنَّةُ» مَعْطُوفَةً عَلَى «خَيْرٌ» الْقَرِيبِ، بَلْ عَلَى «ذَٰلِكَ»، لِأَنَّ الْمُوَازَنَةَ بَيْنَهُمَا.')}</p></div>
    <div class="note">${T('Après une interdiction, أَوْ écarte les deux : آثِمًا أَوْ كَفُورًا (76:24), n’obéis « ni » à l’un « ni » à l’autre.','وَبَعْدَ النَّهْيِ تَشْمَلُ «أَوْ» الِاثْنَيْنِ: «وَلَا تُطِعْ مِنْهُمْ آثِمًا أَوْ كَفُورًا».')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Les quatre plus rares','حَتَّى وَبَلْ وَلَكِنْ وَلَا')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Ces quatre-là relient aussi deux noms. Apprends-les sur des phrases d’école : dans le Coran, tu les verras surtout dans <b>d’autres emplois</b>.','وَهَذِهِ أَرْبَعَةُ أَحْرُفٍ تَعْطِفُ الِاسْمَ عَلَى الِاسْمِ، نَتَعَلَّمُهَا بِأَمْثِلَةٍ مِنْ غَيْرِ الْقُرْآنِ.')}</p>
    </div>
    ${ROWS([['raf',['حَضَرَ الضُّيُوفُ حَتَّى الْأَطْفَالُ',null],'حَتَّى: الْغَايَةُ',{fr:'« Les invités sont venus, <b>même</b> les enfants. » Les enfants font partie des invités.',ar:'الْأَطْفَالُ بَعْضُ الضُّيُوفِ.'}],
            ['raf',['مَا جَاءَ زَيْدٌ بَلْ خَالِدٌ',null],'بَلْ: الْإِضْرَابُ',{fr:'« Ce n’est pas Zayd qui est venu, <b>c’est plutôt</b> Khâlid. »',ar:'الَّذِي جَاءَ خَالِدٌ.'}],
            ['nasb',['مَا أَكَلْتُ لَحْمًا لَكِنْ سَمَكًا',null],'لَكِنْ: الِاسْتِدْرَاكُ',{fr:'« Je n’ai pas mangé de viande, <b>mais</b> du poisson. » Une négation avant, et pas de وَ devant لَكِنْ.',ar:'تَأْتِي بَعْدَ نَفْيٍ أَوْ نَهْيٍ، بِلَا وَاوٍ قَبْلَهَا.'}],
            ['nasb',['قَرَأْتُ الْكِتَابَ لَا الْمَجَلَّةَ',null],'لَا: النَّفْيُ',{fr:'« J’ai lu le livre, <b>et non</b> la revue. » Une affirmation avant.',ar:'تَأْتِي بَعْدَ إِثْبَاتٍ، وَتَنْفِي مَا بَعْدَهَا.'}]])}
    <p class="step-label">${T('Dans le Coran, d’autres emplois','وَفِي الْقُرْآنِ اسْتِعْمَالَاتٌ أُخْرَى')}</p>
    ${ROWS([['jarr',['حَتَّىٰ مَطْلَعِ الْفَجْرِ','97:5'],'حَرْفُ جَرٍّ',{fr:'« … <b>jusqu’à</b> l’apparition de l’aube. » Ici, حَتَّىٰ met elle-même son nom au جَرٌّ (leçon 22).',ar:'«حَتَّىٰ» هُنَا جَارَّةٌ.'}],
            ['oth',['بَلْ هُوَ قُرْآنٌ مَجِيدٌ','85:21'],'بَعْدَهَا جُمْلَةٌ',{fr:'« C’est plutôt un Coran glorieux. » بَلْ ouvre ici toute une phrase, elle ne relie pas deux noms.',ar:'دَخَلَتْ «بَلْ» عَلَى جُمْلَةٍ لَا عَلَى مُفْرَدٍ.'}]])}
    <div class="note">${T('Une grande étude de la langue du Coran conclut que حَتَّى et لَكِنْ n’y relient jamais deux noms seuls. Pour بَلْ et لَا, nous n’avons pas trouvé de verset sûr. Cette partie complète le livre.','ذَكَرَ بَعْضُ الدَّارِسِينَ أَنَّ «حَتَّى» وَ«لَكِنْ» الْعَاطِفَتَيْنِ لِلْمُفْرَدِ لَمْ تَقَعَا فِي الْقُرْآنِ. وَلَمْ نَجِدْ لِـ«بَلْ» وَ«لَا» شَاهِدًا لَا خِلَافَ فِيهِ. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('On relie aussi des verbes','عَطْفُ الْفِعْلِ عَلَى الْفِعْلِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Un verbe مُضَارِعٌ a un état, lui aussi. Relié à un autre مُضَارِعٌ, il le copie. Écoute la fin du second verbe.','وَيَقَعُ الْعَطْفُ فِي الْفِعْلِ كَمَا يَقَعُ فِي الِاسْمِ، فَيَتْبَعُ الْمُضَارِعُ مَا عُطِفَ عَلَيْهِ.')}</p>
    </div>
    ${ROWS([['raf',['وَاللَّهُ يَقْبِضُ وَيَبْسُطُ','2:245'],'مَرْفُوعٌ',{fr:'« Allah restreint et étend. » Rien ne change le premier verbe : ḍamma, et ḍamma.',ar:'كِلَاهُمَا مُضَارِعٌ مَرْفُوعٌ.'}],
            ['jazm',['مَنْ يَتَّقِ وَيَصْبِرْ','12:90'],'مَجْزُومٌ',{fr:'« Quiconque craint (Allah) et patiente… » مَنْ met يَتَّقِ au جَزْمٌ : son ي tombe. Le second verbe suit, avec un sukûn.',ar:'«يَتَّقِ» مَجْزُومٌ بِحَذْفِ حَرْفِ الْعِلَّةِ، وَ«يَصْبِرْ» مَعْطُوفٌ مَجْزُومٌ بِالسُّكُونِ.'}]])}
    <p class="step-label">${T('Et les verbes sans état ?','وَالْأَفْعَالُ الْمَبْنِيَّةُ')}</p>
    ${ROWS([['fiil',['فَصَلِّ لِرَبِّكَ وَانْحَرْ','108:2'],'أَمْرٌ + أَمْرٌ',{fr:'« Prie donc pour ton Seigneur, et sacrifie. » Deux ordres reliés. Ils n’ont pas d’état : il n’y a rien à copier, le وَ relie deux phrases.',ar:'لَا مَحَلَّ لَهُمَا مِنَ الْإِعْرَابِ، وَالْوَاوُ تَعْطِفُ جُمْلَةً عَلَى جُمْلَةٍ.'}]])}
    <div class="note">${T('Le جَزْمٌ aura ses explications à la leçon 29. Pour l’instant, retiens seulement que le second verbe copie l’état du premier.','وَسَيَأْتِي الْجَزْمُ فِي الدَّرْسِ ٢٩.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Relié à qui ? Écoute la fin','أَيْنَ الْمَعْطُوفُ عَلَيْهِ؟')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Le mot relié n’est pas toujours accroché à son voisin. Le <b>sens</b> et la <b>fin</b> du mot te guident.','قَدْ يَبْعُدُ الْمَعْطُوفُ عَنِ الْمَعْطُوفِ عَلَيْهِ، فَانْظُرْ إِلَى <b>الْمَعْنَى</b> وَإِلَى <b>آخِرِ الْكَلِمَةِ</b>.')}</p>
    </div>
    ${SENT([['مِنْ بَعْدِ','4:12','oth','جَارٌّ وَمَجْرُورٌ'],['وَصِيَّةٍ','4:12','ism',ALH],['تُوصُونَ بِهَا','4:12','oth','جُمْلَةٌ'],['أَوْ','4:12','harf','عَطْفٌ'],['دَيْنٍ','4:12','mar',ATF]],'… après un legs que vous auriez fait, ou une dette')}
    <p class="step-label">${T('Une voyelle qui protège le sens','حَرَكَةٌ تَحْفَظُ الْمَعْنَى')}</p>
    ${ROWS([['raf',['أَنَّ اللَّهَ بَرِيءٌ مِنَ الْمُشْرِكِينَ وَرَسُولُهُ','9:3'],'وَرَسُولُهُ',{fr:'« … qu’Allah désavoue les associateurs, et Son Messager aussi. » Le Messager désavoue avec Allah. La ḍamma le montre : il n’est <b>pas</b> relié à الْمُشْرِكِينَ, au جَرٌّ.',ar:'الضَّمَّةُ تَدُلُّ عَلَى أَنَّهُ لَيْسَ مَعْطُوفًا عَلَى «الْمُشْرِكِينَ»، فَالْمَعْنَى: وَرَسُولُهُ بَرِيءٌ مِنْهُمْ أَيْضًا.'}]])}
    <p class="step-label">${T('Relié à un pronom','الْعَطْفُ عَلَى الضَّمِيرِ')}</p>
    ${ROWS([['nasb',['فَأَنْجَيْنَاهُ وَأَصْحَابَ السَّفِينَةِ','29:15'],'عَلَى الْهَاءِ',{fr:'« Nous l’avons sauvé, lui et les gens de l’arche. » Relié à ـهُ, complément : fatḥa.',ar:'الْهَاءُ مَفْعُولٌ بِهِ فِي مَحَلِّ نَصْبٍ.'}],
            ['raf',['اسْكُنْ أَنْتَ وَزَوْجُكَ الْجَنَّةَ','2:35'],'عَلَى الْفَاعِلِ',{fr:'« Habite le Jardin, toi et ton épouse. » Relié au sujet caché du verbe, que أَنْتَ rend visible : ḍamma.',ar:'مَعْطُوفٌ عَلَى الْفَاعِلِ الْمُسْتَتِرِ، وَ«أَنْتَ» تَوْكِيدٌ لَهُ.'}]])}
    <div class="note">${T('Cet écran complète le livre. En 9:3, la plupart des livres font de رَسُولُهُ un مُبْتَدَأٌ, avec « désavoue aussi » sous-entendu ; d’autres le relient au pronom caché dans بَرِيءٌ. Le رَفْعٌ reste le même. Après un pronom au جَرٌّ, on répète le plus souvent la particule : لَهَا وَلِلْأَرْضِ (41:11).','وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ. وَ«رَسُولُهُ» فِي آيَةِ التَّوْبَةِ مُبْتَدَأٌ خَبَرُهُ مَحْذُوفٌ، وَقِيلَ: مَعْطُوفٌ عَلَى الضَّمِيرِ فِي «بَرِيءٌ». وَإِذَا كَانَ الضَّمِيرُ مَجْرُورًا أُعِيدَ الْجَارُّ غَالِبًا: «فَقَالَ لَهَا وَلِلْأَرْضِ».')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Les sosies, puis la méthode','وَاوَاتٌ أُخْرَى، ثُمَّ الطَّرِيقَةُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Tous les وَ ne relient pas deux mots. Tu en as déjà croisé d’autres : celui qui <b>jure</b> et celui qui veut dire « <b>alors que</b> ».','لَيْسَتْ كُلُّ وَاوٍ عَاطِفَةً، فَمِنْهَا وَاوُ <b>الْقَسَمِ</b> وَوَاوُ <b>الْحَالِ</b>.')}</p>
    </div>
    ${ROWS([['jarr',['وَالتِّينِ وَالزَّيْتُونِ','95:1'],'قَسَمٌ، ثُمَّ عَطْفٌ',{fr:'« Par le figuier et l’olivier ! » Le premier وَ jure et donne le جَرٌّ. Le second relie.',ar:'الْأُولَى لِلْقَسَمِ وَهِيَ جَارَّةٌ، وَالثَّانِيَةُ عَاطِفَةٌ.'}],
            ['nak',['لَا تَقْرَبُوا الصَّلَاةَ وَأَنْتُمْ سُكَارَىٰ','4:43'],'وَاوُ الْحَالِ',{fr:'« N’approchez pas de la prière alors que vous êtes ivres. » Une phrase d’état (leçon 18).',ar:'وَالْجُمْلَةُ بَعْدَهَا حَالٌ.'}]])}
    <div class="card" style="margin-top:12px">
      <p style="margin:0 0 8px">${T('<b>1. Repère la particule.</b> Est-ce l’une des neuf, et relie-t-elle vraiment ?','<b>١. عَيِّنْ حَرْفَ الْعَطْفِ</b>، وَتَأَكَّدْ أَنَّهُ يَعْطِفُ.')}</p>
      <p style="margin:0 0 8px">${T('<b>2. Trouve le premier mot.</b> Mets le second à sa place : « vient le secours », « vient la victoire ». Le sens tient ? C’est lui.','<b>٢. عَيِّنِ الْمَعْطُوفَ عَلَيْهِ</b>: ضَعِ الثَّانِيَ مَكَانَهُ، فَإِنْ صَحَّ الْمَعْنَى فَهُوَ هُوَ.')}</p>
      <p style="margin:0">${T('<b>3. Dis la formule.</b> « مَعْطُوفٌ », puis l’état du premier, puis le signe.','<b>٣. أَعْرِبْهُ</b>: «مَعْطُوفٌ»، ثُمَّ حُكْمُ الْأَوَّلِ، ثُمَّ الْعَلَامَةُ.')}</p>
    </div>
    ${CARDS([['الْفَتْحُ','110:1',AT('raf','damma')],['كَفُورًا','76:24',AT('nasb','fatha')],['الصَّيْفِ','106:2',AT('jarr','kasra')]])}
    <div class="note">${T('Quand plusieurs mots se suivent avec وَ, on les relie d’habitude tous au premier. Beaucoup de livres disent « اسْمٌ مَعْطُوفٌ » et nomment le mot d’avant ; c’est la même analyse. Les sosies complètent le livre.','وَإِذَا تَعَدَّدَتِ الْمَعْطُوفَاتُ بِالْوَاوِ فَالْمَشْهُورُ أَنَّهَا كُلَّهَا عَلَى الْأَوَّلِ. وَالْكَلَامُ عَلَى الْوَاوَاتِ الْأُخْرَى زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`
];

/* ---------- 3. Laboratoire ----------
   Atelier 1, les neuf particules (phrases d'école) : pre + trou + mot ; h = bonne particule, ps = choix ; o = formes du mot,
     la première est la bonne (l'ordre d'affichage tourne avec le numéro de la phrase).
   Atelier 2, trois touches : h = place du مَعْطُوفٌ ; z = place du mot auquel il est relié ; s = leur état.
   Atelier 3 (duoOrder inverse l'affichage une fois sur deux) : z = passage où le mot est مَعْطُوفٌ, o = l'autre, r = son rôle dans l'autre. */
const JOIN = [
  {pre:['جَاءَ','الْمُعَلِّمُ'], h:'وَ', ps:['وَ','ثُمَّ','أَوْ','بَلْ'], o:['أَبُوكَ','أَبَاكَ','أَبِيكَ'], go:['Le professeur et ton père sont venus.','جَاءَ الْمُعَلِّمُ، وَجَاءَ أَبُوكَ أَيْضًا'], fr:'الْمُعَلِّمُ est sujet, au رَفْعٌ. أَبٌ est l’un des cinq noms : son رَفْعٌ se montre par un و.', arr:'«أَبُو» مَعْطُوفٌ عَلَى «الْمُعَلِّمُ»، مَرْفُوعٌ بِالْوَاوِ.'},
  {pre:['دَخَلَ','زَيْدٌ'], h:'فَ', ps:['وَ','فَ','ثُمَّ','أَمْ'], o:['خَالِدٌ','خَالِدًا','خَالِدٍ'], go:['Zayd est entré, et Khâlid juste derrière lui.','دَخَلَ زَيْدٌ، وَدَخَلَ خَالِدٌ بَعْدَهُ مُبَاشَرَةً'], fr:'« Juste derrière » : فَ. زَيْدٌ est sujet, donc خَالِدٌ prend la ḍamma aussi.', arr:'الْفَاءُ لِلتَّرْتِيبِ وَالتَّعْقِيبِ، وَ«خَالِدٌ» مَعْطُوفٌ مَرْفُوعٌ.'},
  {pre:['سَلَّمْتُ','عَلَى','الْمُدِيرِ'], h:'ثُمَّ', ps:['فَ','ثُمَّ','لَا','أَوْ'], o:['الْمُهَنْدِسِينَ','الْمُهَنْدِسُونَ','الْمُهَنْدِسِي'], go:['J’ai salué le directeur puis, bien plus tard, les ingénieurs.','سَلَّمْتُ عَلَى الْمُدِيرِ، وَبَعْدَ مُدَّةٍ عَلَى الْمُهَنْدِسِينَ'], fr:'« Bien plus tard » : ثُمَّ. الْمُدِيرِ est au جَرٌّ après عَلَى : le pluriel suit, par le ي. Son ن reste, car rien ne lui est annexé.', arr:'«ثُمَّ» لِلتَّرَاخِي، وَ«الْمُهَنْدِسِينَ» مَعْطُوفٌ مَجْرُورٌ بِالْيَاءِ.'},
  {pre:['خُذْ','قَلَمًا'], h:'أَوْ', ps:['وَ','أَمْ','أَوْ','بَلْ'], o:['دَفْتَرًا','دَفْتَرٌ','دَفْتَرٍ'], go:['Prends un stylo ou un cahier, au choix.','لَكَ أَنْ تَخْتَارَ أَحَدَهُمَا'], fr:'Un choix, sans question : أَوْ. Complément du verbe : fatḥa et tanwîn des deux côtés.', arr:'«أَوْ» لِلتَّخْيِيرِ، وَ«دَفْتَرًا» مَعْطُوفٌ مَنْصُوبٌ.'},
  {pre:['أَزَيْدًا','رَأَيْتَ'], h:'أَمْ', ps:['أَمْ','وَ','لَكِنْ','ثُمَّ'], o:['خَالِدًا','خَالِدٌ','خَالِدٍ'], go:['Est-ce Zayd que tu as vu, ou Khâlid ?','أَيَّهُمَا رَأَيْتَ؟'], fr:'Le أَ du début demande « lequel ? » : son partenaire est أَمْ. زَيْدًا est complément du verbe, placé en tête.', arr:'«أَمْ» مُعَادِلَةٌ لِلْهَمْزَةِ، وَ«خَالِدًا» مَعْطُوفٌ عَلَى «زَيْدًا».'},
  {pre:['حَضَرَ','الضُّيُوفُ'], h:'حَتَّى', ps:['لَا','بَلْ','حَتَّى','أَمْ'], o:['الْأَطْفَالُ','الْأَطْفَالَ','أَطْفَالًا'], go:['Les invités sont venus, même les enfants.','حَضَرَ الضُّيُوفُ كُلُّهُمْ، وَفِيهِمُ الْأَطْفَالُ'], fr:'Les enfants font partie des invités : حَتَّى. الضُّيُوفُ est sujet : ḍamma. (Avec une kasra, ce serait l’autre حَتَّى, « jusqu’à ».)', arr:'«الْأَطْفَالُ» بَعْضُ «الضُّيُوفُ»، مَعْطُوفٌ مَرْفُوعٌ.'},
  {pre:['مَا','جَاءَ','زَيْدٌ'], h:'بَلْ', ps:['وَ','بَلْ','حَتَّى','أَمْ'], o:['خَالِدٌ','خَالِدًا','خَالِدٍ'], go:['Ce n’est pas Zayd qui est venu, c’est plutôt Khâlid.','لَمْ يَأْتِ زَيْدٌ، وَالَّذِي جَاءَ خَالِدٌ'], fr:'On corrige : بَلْ. زَيْدٌ est sujet, même nié : ḍamma des deux côtés.', arr:'«بَلْ» لِلْإِضْرَابِ، وَ«خَالِدٌ» مَعْطُوفٌ مَرْفُوعٌ.'},
  {pre:['مَا','أَكَلْتُ','لَحْمًا'], h:'لَكِنْ', ps:['ثُمَّ','أَمْ','حَتَّى','لَكِنْ'], o:['سَمَكًا','سَمَكٌ','سَمَكٍ'], go:['Je n’ai pas mangé de viande, mais du poisson.','لَمْ آكُلِ اللَّحْمَ، وَأَكَلْتُ السَّمَكَ'], fr:'Une négation, puis « mais » : لَكِنْ. لَحْمًا est complément du verbe : fatḥa des deux côtés.', arr:'«لَكِنْ» لِلِاسْتِدْرَاكِ بَعْدَ النَّفْيِ، وَ«سَمَكًا» مَعْطُوفٌ مَنْصُوبٌ.'},
  {pre:['قَرَأْتُ','الْكِتَابَ'], h:'لَا', ps:['لَا','وَ','أَوْ','حَتَّى'], o:['الْمَجَلَّةَ','الْمَجَلَّةُ','الْمَجَلَّةِ'], go:['J’ai lu le livre, et non la revue.','قَرَأْتُ الْكِتَابَ، وَلَمْ أَقْرَأِ الْمَجَلَّةَ'], fr:'On affirme, puis on écarte : لَا. Elle nie, mais l’état vient toujours du premier mot : fatḥa.', arr:'«لَا» تَنْفِي مَا بَعْدَهَا، وَ«الْمَجَلَّةَ» مَعْطُوفٌ مَنْصُوبٌ.'}
];
const LAB = [
  {k:'tap', ref:'55:22', words:['يَخْرُجُ','مِنْهُمَا','اللُّؤْلُؤُ','وَالْمَرْجَانُ'], h:3, z:2, s:'raf', fr:'« Des deux sortent les perles et le corail. » Les deux sortent : اللُّؤْلُؤُ est sujet.', arr:'«اللُّؤْلُؤُ» فَاعِلٌ مَرْفُوعٌ، فَتَبِعَهُ «الْمَرْجَانُ».'},
  {k:'tap', ref:'106:2', words:['رِحْلَةَ','الشِّتَاءِ','وَالصَّيْفِ'], h:2, z:1, s:'jarr', fr:'« … le voyage d’hiver et d’été. » L’été est relié à l’hiver, pas au voyage. الشِّتَاءِ est second nom d’une annexion.', arr:'«الشِّتَاءِ» مُضَافٌ إِلَيْهِ مَجْرُورٌ، فَتَبِعَهُ «الصَّيْفِ».'},
  {k:'tap', ref:'5:6', words:['فَاغْسِلُوا','وُجُوهَكُمْ','وَأَيْدِيَكُمْ','إِلَى','الْمَرَافِقِ'], h:2, z:1, s:'nasb', fr:'« … lavez vos visages et vos mains jusqu’aux coudes. » On lave les deux : وُجُوهَ est complément du verbe.', arr:'«وُجُوهَ» مَفْعُولٌ بِهِ، فَتَبِعَهُ «أَيْدِيَ».'},
  {k:'tap', ref:'12:39', words:['أَأَرْبَابٌ','مُتَفَرِّقُونَ','خَيْرٌ','أَمِ','اللَّهُ'], h:4, z:0, s:'raf', fr:'« Des seigneurs dispersés sont-ils meilleurs, ou bien Allah ? » أَ … أَمْ : le nom est relié à أَرْبَابٌ, مُبْتَدَأٌ. La kasra de أَمِ ne sert qu’à la liaison.', arr:'لَفْظُ الْجَلَالَةِ مَعْطُوفٌ عَلَى «أَرْبَابٌ»، وَهُوَ مُبْتَدَأٌ.'},
  {k:'tap', ref:'9:60', words:['إِنَّمَا','الصَّدَقَاتُ','لِلْفُقَرَاءِ','وَالْمَسَاكِينِ'], h:3, z:2, s:'jarr', fr:'« Les aumônes sont pour les pauvres et les indigents. » On donne aux deux : relié à الْفُقَرَاءِ, au جَرٌّ après لِـ.', arr:'مَعْطُوفٌ عَلَى «الْفُقَرَاءِ» الْمَجْرُورِ بِاللَّامِ.'},
  {k:'tap', ref:'76:24', words:['وَلَا','تُطِعْ','مِنْهُمْ','آثِمًا','أَوْ','كَفُورًا'], h:5, z:3, s:'nasb', fr:'« N’obéis, parmi eux, ni à un pécheur ni à un ingrat. » آثِمًا est complément de تُطِعْ. Le premier وَ ne relie pas ces deux noms.', arr:'«آثِمًا» مَفْعُولٌ بِهِ، فَتَبِعَهُ «كَفُورًا».'},
  {k:'tap', ref:'29:15', words:['فَأَنْجَيْنَاهُ','وَأَصْحَابَ','السَّفِينَةِ'], h:1, z:0, s:'nasb', fr:'« Nous l’avons sauvé, lui et les gens de l’arche. » Relié au petit ـهُ du verbe, son complément.', arr:'مَعْطُوفٌ عَلَى الْهَاءِ، وَهِيَ مَفْعُولٌ بِهِ.'},
  {k:'tap', ref:'4:12', words:['مِنْ','بَعْدِ','وَصِيَّةٍ','تُوصُونَ','بِهَا','أَوْ','دَيْنٍ'], h:6, z:2, s:'jarr', fr:'« … après un legs que vous auriez fait, ou une dette. » Quatre mots les séparent, mais on dit bien « après un legs, ou après une dette ».', arr:'مَعْطُوفٌ عَلَى «وَصِيَّةٍ»، وَهُوَ مُضَافٌ إِلَيْهِ مَجْرُورٌ.'},
  {k:'tap', ref:'79:46', words:['لَمْ','يَلْبَثُوا','إِلَّا','عَشِيَّةً','أَوْ','ضُحَاهَا'], h:5, z:3, s:'nasb', fr:'« … qu’ils n’étaient restés qu’un soir ou sa matinée. » عَشِيَّةً dit le temps : نَصْبٌ. L’alif de ضُحَا cache la fatḥa.', arr:'«عَشِيَّةً» ظَرْفُ زَمَانٍ، وَ«ضُحَا» مَعْطُوفٌ مَنْصُوبٌ بِفَتْحَةٍ مُقَدَّرَةٍ.'}
];
const DUO = [
  {z:{k:'tap', ref:'110:1', words:['إِذَا','جَاءَ','نَصْرُ','اللَّهِ','وَالْفَتْحُ'], n:4}, o:{k:'tap', ref:'8:19', words:['فَقَدْ','جَاءَكُمُ','الْفَتْحُ'], n:2}, r:'fail', fr:'« Quand vient le secours d’Allah, et la victoire », puis « la victoire vous est venue ». Sans particule, الْفَتْحُ est lui-même le sujet.', arr:'هُوَ فِي الْأَوَّلِ مَعْطُوفٌ عَلَى «نَصْرُ»، وَفِي الثَّانِي فَاعِلٌ.'},
  {z:{k:'tap', ref:'6:1', words:['خَلَقَ','السَّمَاوَاتِ','وَالْأَرْضَ'], n:2}, o:{k:'tap', ref:'71:19', words:['جَعَلَ','لَكُمُ','الْأَرْضَ','بِسَاطًا'], n:2}, r:'mafb', fr:'« Il a fait pour vous de la terre un tapis », puis « Il a créé les cieux et la terre ». Dans le premier passage, elle est directement complément du verbe.', arr:'هِيَ فِي الْأَوَّلِ مَفْعُولٌ بِهِ، وَفِي الثَّانِي مَعْطُوفَةٌ عَلَى «السَّمَاوَاتِ».'},
  {z:{k:'tap', ref:'2:45', words:['وَاسْتَعِينُوا','بِالصَّبْرِ','وَالصَّلَاةِ'], n:2}, o:{k:'tap', ref:'62:9', words:['إِذَا','نُودِيَ','لِلصَّلَاةِ'], n:2}, r:'zmaj', fr:'« Cherchez secours dans la patience et la prière », puis « quand on appelle à la prière ». La kasra vient de الصَّبْرِ d’abord, de لِـ ensuite.', arr:'هِيَ فِي الْأَوَّلِ مَعْطُوفَةٌ عَلَى «الصَّبْرِ»، وَفِي الثَّانِي مَجْرُورَةٌ بِاللَّامِ.'},
  {z:{k:'tap', ref:'24:35', words:['اللَّهُ','نُورُ','السَّمَاوَاتِ','وَالْأَرْضِ'], n:3}, o:{k:'tap', ref:'12:55', words:['اجْعَلْنِي','عَلَىٰ','خَزَائِنِ','الْأَرْضِ'], n:3}, r:'mdfi', fr:'« Assigne-moi aux entrepôts du pays », puis « Allah est la lumière des cieux et de la terre ». خَزَائِنِ est annexé à الْأَرْضِ.', arr:'هِيَ فِي الْأَوَّلِ مُضَافٌ إِلَيْهِ، وَفِي الثَّانِي مَعْطُوفَةٌ عَلَى «السَّمَاوَاتِ».'},
  {z:{k:'tap', ref:'78:38', words:['يَوْمَ','يَقُومُ','الرُّوحُ','وَالْمَلَائِكَةُ','صَفًّا'], n:3}, o:{k:'tap', ref:'15:30', words:['فَسَجَدَ','الْمَلَائِكَةُ','كُلُّهُمْ'], n:1}, r:'fail', fr:'« Le jour où l’Esprit et les anges se tiendront en rang », puis « les anges se prosternèrent tous ». Qui se prosterna ? Les anges : sujet.', arr:'هُوَ فِي الْأَوَّلِ مَعْطُوفٌ عَلَى «الرُّوحُ»، وَفِي الثَّانِي فَاعِلٌ.'},
  {z:{k:'tap', ref:'12:4', words:['رَأَيْتُ','أَحَدَ','عَشَرَ','كَوْكَبًا','وَالشَّمْسَ','وَالْقَمَرَ'], n:4}, o:{k:'tap', ref:'10:5', words:['هُوَ','الَّذِي','جَعَلَ','الشَّمْسَ','ضِيَاءً'], n:3}, r:'mafb', fr:'« C’est Lui qui a fait du soleil une clarté », puis « j’ai vu onze astres, et le soleil, et la lune ». Le soleil y est relié à أَحَدَ عَشَرَ, « onze », complément de « j’ai vu ».', arr:'هِيَ فِي الْأَوَّلِ مَفْعُولٌ بِهِ، وَفِي الثَّانِي مَعْطُوفَةٌ عَلَى «أَحَدَ عَشَرَ».'},
  {z:{k:'tap', ref:'7:122', words:['رَبِّ','مُوسَىٰ','وَهَارُونَ'], n:2}, o:{k:'tap', ref:'19:28', words:['يَا','أُخْتَ','هَارُونَ'], n:2}, r:'mdfi', fr:'« … le Seigneur de Moïse et d’Aaron », puis « ô sœur d’Aaron ! ». La même fatḥa montre deux fois le جَرٌّ, car ce nom n’a jamais de tanwîn. Mais أُخْتَ, elle, lui est annexée.', arr:'هُوَ فِي الْأَوَّلِ مَعْطُوفٌ عَلَى «مُوسَىٰ»، وَفِي الثَّانِي مُضَافٌ إِلَيْهِ.'},
  {z:{k:'tap', ref:'75:9', words:['وَجُمِعَ','الشَّمْسُ','وَالْقَمَرُ'], n:2}, o:{k:'tap', ref:'54:1', words:['وَانْشَقَّ','الْقَمَرُ'], n:1}, r:'fail', fr:'« Et la lune s’est fendue », puis « et que le soleil et la lune seront réunis ». Au premier passage, le وَ est devant le verbe : il relie deux phrases, et الْقَمَرُ est sujet.', arr:'هُوَ فِي الْأَوَّلِ فَاعِلٌ، وَفِي الثَّانِي مَعْطُوفٌ عَلَى «الشَّمْسُ».'}
];
const ROLES = ['fail','mafb','mdfi','zmaj'], STATES = ['raf','nasb','jarr'];
const ASK0 = [
  {fr:'Quelle particule pour ce sens ?', ar:'أَيُّ حَرْفٍ يُؤَدِّي هَذَا الْمَعْنَى؟'},
  {fr:'Bien ! Quelle fin pour le mot relié ?', ar:'أَحْسَنْتَ! فَكَيْفَ تَنْطِقُ الْمَعْطُوفَ؟'}];
const HINT0 = [
  {fr:'Relis la phrase : ensemble, à la suite, au choix, ou une correction ?', ar:'أَجَمْعٌ، أَمْ تَرْتِيبٌ، أَمْ تَخْيِيرٌ، أَمْ تَصْحِيحٌ؟'},
  {fr:'Regarde le mot bleu : quel est son état ? Copie-le.', ar:'اُنْظُرْ إِلَى إِعْرَابِ الْمَعْطُوفِ عَلَيْهِ.'}];
const ASK = [
  {fr:'Question 1 : touche le مَعْطُوفٌ, le mot relié.', ar:'السُّؤَالُ ١: الْمِسِ الْمَعْطُوفَ.'},
  {fr:'Question 2 : à quel mot est-il relié ? Touche-le.', ar:'السُّؤَالُ ٢: الْمِسِ الْمَعْطُوفَ عَلَيْهِ.'},
  {fr:'Question 3 : dans quel état sont-ils tous les deux ?', ar:'السُّؤَالُ ٣: مَا حُكْمُهُمَا الْإِعْرَابِيُّ؟'}];
const HINT = [
  {fr:'Cherche وَ ou أَوْ, « et », « ou » : le nom vient juste après.', ar:'اِبْحَثْ عَنِ الِاسْمِ الَّذِي بَعْدَ حَرْفِ الْعَطْفِ.'},
  {fr:'Mets le mot relié à sa place dans la phrase : le sens doit tenir.', ar:'ضَعِ الْمَعْطُوفَ مَكَانَهُ، فَهَلْ يَصِحُّ الْمَعْنَى؟'},
  {fr:'Quel est le rôle du premier mot : sujet, complément, après une particule ?', ar:'مَا مَوْقِعُ الْمَعْطُوفِ عَلَيْهِ؟'}];
const ASK2 = [
  {fr:'Dans quel passage le mot coloré est-il un مَعْطُوفٌ ?', ar:'فِي أَيِّ الْمَقْطَعَيْنِ تَكُونُ الْكَلِمَةُ الْمُلَوَّنَةُ مَعْطُوفَةً؟'},
  {fr:'Et dans l’autre passage, quel est son rôle ?', ar:'وَمَا مَوْقِعُهَا فِي الْمَقْطَعِ الْآخَرِ؟'}];
const HINT2 = [
  {fr:'Quel mot a un وَ juste devant lui, et un nom avant pour s’accrocher ?', ar:'أَيُّهُمَا قَبْلَهُ وَاوٌ تَرْبِطُهُ بِاسْمٍ؟'},
  {fr:'Fait-il l’action ? La subit-il ? Suit-il un nom sans أَلْ, ou une petite particule ?', ar:'أَهُوَ فَاعِلٌ، أَمْ مَفْعُولٌ بِهِ، أَمْ مُضَافٌ إِلَيْهِ، أَمْ مَجْرُورٌ بِحَرْفٍ؟'}];
if (saved.lab25){ L25.ui.lab.sk = saved.lab25.sk || {}; L25.ui.lab.st = saved.lab25.st || {}; L25.ui.lab.la = saved.lab25.la || {}; }
const keep = d => { saved.lab25 = {sk:d.sk, st:d.st, la:d.la}; persist(); };
const picker = (n, cur, done, attr) => `<div class="word-pick small5" role="group">${[...Array(n).keys()].map(i=>`<button type="button" ${attr}="${i}" class="${i===cur?'on':''} ${done[i]?'found':''}" aria-label="${T('Passage','الْمَقْطَعُ')} ${AN(i+1)}">${AN(i+1)}</button>`).join('')}</div>`;
const count = (o, n) => `<p class="step-label">${T(`${Object.keys(o).length} / ${n} réussis`,`${AN(Object.keys(o).length)} / ${AN(n)}`)}</p>`;
const nextBtn = () => `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l25next="1">${T('Suivant','التَّالِي')}</button></div>`;
const optBtn = (id, a, fr, d) => `<button type="button" data-l25a="${id}" class="${d.bad===id?'wrong':''}"><span lang="ar">${a}</span>${fr?T(`<small>${fr}</small>`,''):''}</button>`;
const ask = (d, hint, q) => `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(hint)}` : L(q)}</p>`;
const msg = w => `<div class="lab-msg">${T(w.fr, w.arr)}</div>`;
const catBtns = (ks, d) => `<div class="signs ${ks.length===3?'':'c2'}" role="group">${ks.map(k=>optBtn(k, CATS[k].sar||CATS[k].ar, CATS[k].sfr||CATS[k].fr, d)).join('')}</div>`;
/* وَ et فَ s'écrivent collés au mot ; les autres particules restent à part. */
const GLUED = ['وَ','فَ'];
/* Le mot auquel on relie : le dernier avant le trou, sauf dans la phrase en « أَ … أَمْ ». */
const baseOf = w => w.h==='أَمْ' ? 0 : w.pre.length-1;
const labJoin = d => {
  const w = JOIN[d.k], full = d.n===2, b = (t, c) => `<button type="button" lang="ar" disabled class="${c}">${t}</button>`;
  const end = full && GLUED.includes(w.h) ? b(w.h+w.o[0],'on mar') : b(d.n>0 ? w.h : '؟', d.n>0 ? 'on harf' : 'todo') + b(full ? w.o[0] : '…', full ? 'on mar' : 'todo');
  const turn = w.o.map((_,i)=>(i+d.k)%w.o.length);
  return `${picker(JOIN.length, d.k, d.sk, 'data-l25k')}
    <div class="card" style="text-align:center;padding:8px 12px"><p style="margin:0">${T(`<b>« ${w.go[0]} »</b>`, w.go[1])}</p></div>
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.pre.map((x,i)=>b(x, i===baseOf(w)?'on ism':'')).join('')}${end}</div>
      <div>${refTag(null)}</div>
      ${full ? msg(w) : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT0[d.n], ASK0[d.n])}
    ${d.n===0 ? `<div class="signs c4" role="group">${w.ps.map(p=>optBtn(p, p, '', d)).join('')}</div>` : `<div class="signs" role="group">${turn.map(i=>optBtn('f'+i, w.o[i], '', d)).join('')}</div>`}`}
    ${count(d.sk, JOIN.length)}`;
};
const labFind = d => {
  const w = LAB[d.w], full = d.n===3;
  const cls = i => (d.n>1 && i===w.z) ? 'on ism' : d.n>0 && i===w.h ? 'on mar' : d.bad===String(i) ? 'wrong' : '';
  return `${picker(LAB.length, d.w, d.st, 'data-l25w')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" data-l25t="${i}" class="${cls(i)}" ${d.n>1?'disabled':''}>${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${full ? `<div style="margin-top:6px">${chip(w.s)}</div>${msg(w)}` : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT[d.n], ASK[d.n])}${d.n===2 ? catBtns(STATES, d) : ''}`}
    ${count(d.st, LAB.length)}`;
};
const duoOrder = x => x%2 ? ['o','z'] : ['z','o'];
const labDuo = d => {
  const w = DUO[d.x], full = d.n===2;
  const tile = (k, i) => { const p = w[k], c = d.n===0 ? 'oth' : k==='z' ? 'mar' : full ? CATS[w.r].col : 'oth';
    return `<div class="tap-words enq">${p.words.map((x,j)=>`<button type="button" lang="ar" disabled class="${j===p.n?`on ${c}`:''}">${x}</button>`).join('')}</div>
      <div><b class="small">${AN(i+1)}.</b> ${refTag(p.ref)} ${d.n>0 && k==='z' ? chip('matf') : ''}${full && k==='o' ? chip(w.r) : ''}</div>`; };
  return `${picker(DUO.length, d.x, d.la, 'data-l25x')}
    <div class="lab-tile small5" id="tile">${duoOrder(d.x).map(tile).join('')}${full ? msg(w) : ''}</div>
    ${full ? nextBtn() : `${ask(d, HINT2[d.n], ASK2[d.n])}
    ${d.n===0 ? `<div class="signs c2" role="group">${optBtn('p0', T('1','الْأَوَّلُ'), 'le premier', d)}${optBtn('p1', T('2','الثَّانِي'), 'le second', d)}</div>` : catBtns(ROLES, d)}`}
    ${count(d.la, DUO.length)}`;
};
const TABS = [
  {t:['Relier','الرَّبْطُ'], h:['Les neuf particules','الْأَحْرُفُ التِّسْعَةُ'], p:['Choisis la particule qui donne le bon sens, puis la bonne fin du mot relié.','اِخْتَرِ الْحَرْفَ الْمُنَاسِبَ، ثُمَّ اضْبِطْ آخِرَ الْمَعْطُوفِ.'], f:labJoin},
  {t:['Trouver','الْبَحْثُ'], h:['Qui est relié à qui ?','الْمَعْطُوفُ وَالْمَعْطُوفُ عَلَيْهِ'], p:['Trouve le mot relié, puis le mot auquel il s’accroche, puis leur état.','عَيِّنِ الْمَعْطُوفَ، ثُمَّ الْمَعْطُوفَ عَلَيْهِ، ثُمَّ حُكْمَهُمَا.'], f:labFind},
  {t:['Ou pas ?','مَعْطُوفٌ أَمْ لَا؟'], h:['Un mot, deux rôles','كَلِمَةٌ وَمَوْقِعَانِ'], p:['Le même mot, dans deux passages. Un seul est relié.','الْكَلِمَةُ نَفْسُهَا فِي مَوْضِعَيْنِ، وَهِيَ مَعْطُوفَةٌ فِي أَحَدِهِمَا فَقَطْ.'], f:labDuo}
];
L25.renderLab = () => {
  const d = L25.ui.lab, t = TABS[d.m];
  return `
    <p class="kicker">${T('Étape 3 · Laboratoire du mot relié','الْخُطْوَةُ ٣ · مُخْتَبَرُ الْعَطْفِ')}</p>
    <h1>${T(...t.h)}</h1>
    <div class="lab-tabs c3" role="group">${TABS.map((x,i)=>`<button type="button" class="ghost ${d.m===i?'on':''}" aria-pressed="${d.m===i}" data-l25m="${i}">${T(...x.t)}</button>`).join('')}</div>
    <div class="prof">${PROF()}<p>${T(...t.p)}</p></div>
    ${t.f(d)}`;
};
L25.onClick = e => {
  const d = L25.ui.lab, hit = k => { const b = e.target.closest(`[data-l25${k}]`); return b && b.dataset['l25'+k]; };
  const go = o => { Object.assign(d, {n:0, bad:null}, o); render(); return true; };
  const next = (n, cur, done) => { const left = [...Array(n).keys()].map(k=>(cur+1+k)%n); return left.find(k=>!done[k]) ?? left[0]; };
  const m = hit('m'), pk = hit('k'), pw = hit('w'), px = hit('x');
  if (m) return go({m:+m});
  if (pk) return go({k:+pk});
  if (pw) return go({w:+pw});
  if (px) return go({x:+px});
  if (hit('next')) return go([{k:next(JOIN.length, d.k, d.sk)}, {w:next(LAB.length, d.w, d.st)}, {x:next(DUO.length, d.x, d.la)}][d.m]);
  const v = hit('t') || hit('a'); if (!v) return false;
  const good = v === [[JOIN[d.k].h, 'f0'], [String(LAB[d.w].h), String(LAB[d.w].z), LAB[d.w].s], ['p'+duoOrder(d.x).indexOf('z'), DUO[d.x].r]][d.m][d.n];
  if (good){
    d.n++; d.bad = null;
    if (d.n===[2,3,2][d.m]){ [d.sk, d.st, d.la][d.m][[d.k, d.w, d.x][d.m]] = 1; keep(d); }
  } else d.bad = v;
  render(true); return true;
};

/* ---------- 4. Versets ---------- */
L25.exTitle = {fr:'Le mot relié dans le Coran', ar:'الْمَعْطُوفُ فِي الْآيَاتِ'};
L25.exProf = {fr:'Dans chaque verset, trouve la particule verte. Avant elle, le mot de départ, en bleu ; après elle, le mot relié, en turquoise.',
              ar:'عَيِّنْ حَرْفَ الْعَطْفِ، ثُمَّ الْمَعْطُوفَ عَلَيْهِ قَبْلَهُ وَالْمَعْطُوفَ بَعْدَهُ.'};
L25.exLegend = () => `<div class="legend">${['mtfa','hatf','matf','fiil','reste'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …]) */
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', note); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], x[2]));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
const LUI = ['Son sujet est caché : هُوَ.','وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ».'];
const TOI = ['Son sujet est caché : أَنْتَ.','وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «أَنْتَ».'];
const VERS = (w, fr='') => [`Relié à ${w}.${fr?' '+fr:''}`, `عَلَى «${w}».`];
const WA = ['وَ', HA('fat')];
L25.verses = [
  {ref:'110:1', tr:'Quand vient le secours d’Allah, et la victoire…', words:[
    M('إِذَا', O(X('zar','nasb','suk')), ['« Quand ».','وَهُوَ ظَرْفٌ لِمَا يُسْتَقْبَلُ.']),
    M('جَاءَ', V(Q('madi','fat'))),
    M('نَصْرُ', MA(U('fail','raf','damma')), ['Il est annexé à ce qui suit.','وَهُوَ مُضَافٌ.']),
    M('اللَّهِ', MDF('kasra')),
    M('وَالْفَتْحُ', [WA,['الْفَتْحُ',AT('raf','damma'),VERS('نَصْرُ','Pas à اللَّهِ, qui a une kasra.')]])]},
  {ref:'55:22', tr:'Des deux sortent les perles et le corail.', words:[
    M('يَخْرُجُ', V(U('mud','raf','damma'))),
    M('مِنْهُمَا', [['مِنْ',J('suk')],['هُمَا',PR('suk'),['Les deux mers.','وَهُمَا الْبَحْرَانِ.']]]),
    M('اللُّؤْلُؤُ', MA(U('fail','raf','damma'))),
    M('وَالْمَرْجَانُ', [WA,['الْمَرْجَانُ',AT('raf','damma'),VERS('اللُّؤْلُؤُ')]])]},
  {ref:'57:3', tr:'Il est le Premier et le Dernier, l’Apparent et le Caché…', words:[
    M('هُوَ', O(X('mub','raf','fat'))),
    M('الْأَوَّلُ', MA(U('khab','raf','damma'))),
    M('وَالْآخِرُ', [WA,['الْآخِرُ',AT('raf','damma'),VERS('الْأَوَّلُ')]]),
    M('وَالظَّاهِرُ', [WA,['الظَّاهِرُ',AT('raf','damma'),VERS('الْأَوَّلُ','Une chaîne : tous se rattachent au premier.')]]),
    M('وَالْبَاطِنُ', [WA,['الْبَاطِنُ',AT('raf','damma'),VERS('الْأَوَّلُ')]])]},
  {ref:'6:1', tr:'… qui a créé les cieux et la terre, et qui a fait les ténèbres et la lumière…', words:[
    M('خَلَقَ', V(Q('madi','fat')), LUI),
    M('السَّمَاوَاتِ', MA(U('maf','nasb','kasra')), ['Un pluriel en ـَات : sa kasra montre le نَصْبٌ.','لِأَنَّهُ جَمْعُ مُؤَنَّثٍ سَالِمٌ.']),
    M('وَالْأَرْضَ', [WA,['الْأَرْضَ',AT('nasb','fatha'),VERS('السَّمَاوَاتِ','Même état, autre signe.')]]),
    M('وَجَعَلَ', [['وَ',HA('fat'),['Il relie deux phrases.','عَطَفَتْ جُمْلَةً عَلَى جُمْلَةٍ.']],['جَعَلَ',V(Q('madi','fat')),['Ici, « créer » : un seul complément.','بِمَعْنَى «خَلَقَ».']]]),
    M('الظُّلُمَاتِ', MA(U('maf','nasb','kasra'))),
    M('وَالنُّورَ', [WA,['النُّورَ',AT('nasb','fatha'),VERS('الظُّلُمَاتِ')]])]},
  {ref:'106:2', tr:'… (leur habitude) du voyage d’hiver et d’été.', words:[
    M('رِحْلَةَ', O(U('maf','nasb','fatha')), ['Complément du nom d’action إِيلَاف, juste avant.','وَعَامِلُهُ الْمَصْدَرُ «إِيلَاف».']),
    M('الشِّتَاءِ', MA(U('mdf','jarr','kasra'))),
    M('وَالصَّيْفِ', [WA,['الصَّيْفِ',AT('jarr','kasra'),VERS('الشِّتَاءِ')]])]},
  {ref:'37:2', tr:'… et par ceux qui repoussent avec force !', words:[
    M('فَالزَّاجِرَاتِ', [['فَ',HA('fat')],['الزَّاجِرَاتِ',AT('jarr','kasra'),['Relié à الصَّافَّاتِ, au verset précédent, au جَرٌّ après le وَ du serment.','عَلَى «الصَّافَّاتِ» فِي الْآيَةِ السَّابِقَةِ، وَهِيَ مَجْرُورَةٌ بِوَاوِ الْقَسَمِ.']]]),
    M('زَجْرًا', O(U('mtl','nasb','fatha')), ['L’écho de الزَّاجِرَاتِ (leçon 17).','وَعَامِلُهُ «الزَّاجِرَاتِ».'])]},
  {ref:'80:21', tr:'Puis Il l’a fait mourir et l’a fait mettre au tombeau.', words:[
    M('ثُمَّ', HA('fat'), ['Un délai : toute une vie est passée.','لِلتَّرَاخِي.']),
    M('أَمَاتَهُ', [['أَمَاتَ',MA(Q('madi','fat')),LUI],['هُ',MX('dam')]]),
    M('فَأَقْبَرَهُ', [['فَ',HA('fat'),['Sans attendre.','لِلتَّعْقِيبِ.']],['أَقْبَرَ',as('matf',Q('madi','fat')),['Sa phrase est reliée à la précédente. Un verbe au passé n’a pas d’état à copier.','وَالْجُمْلَةُ مَعْطُوفَةٌ عَلَى مَا قَبْلَهَا.']],['هُ',MX('dam')]])]},
  {ref:'76:24', tr:'… et n’obéis, parmi eux, ni à un pécheur ni à un ingrat.', words:[
    M('وَلَا', [['وَ',HA('fat'),['Il relie cet ordre au précédent, « sois patient ».','عَطَفَتِ النَّهْيَ عَلَى الْأَمْرِ قَبْلَهُ.']],['لَا',H('suk'),['Elle interdit.','وَهِيَ النَّاهِيَةُ.']]]),
    M('تُطِعْ', V(U('mud','jazm','sukun')), TOI),
    M('مِنْهُمْ', [['مِنْ',J('suk')],['هُمْ',PR('suk')]]),
    M('آثِمًا', MA(U('maf','nasb','fatha'))),
    M('أَوْ', HA('suk'), ['Après une interdiction, elle écarte les deux.','وَالنَّهْيُ يَشْمَلُهُمَا.']),
    M('كَفُورًا', AT('nasb','fatha'), VERS('آثِمًا'))]},
  {ref:'25:15', tr:'Est-ce cela qui est meilleur, ou bien le Jardin d’éternité ?', words:[
    M('أَذَٰلِكَ', [['أَ',H('fat'),['Elle interroge.','وَهِيَ لِلِاسْتِفْهَامِ.']],['ذَٰلِكَ',MA(X('mub','raf','suk')),['Le mot de base est ذَا ; le reste indique ce qui est loin.','وَهُوَ اسْمُ إِشَارَةٍ، أَصْلُهُ «ذَا».']]]),
    M('خَيْرٌ', O(U('khab','raf','damma'))),
    M('أَمْ', HA('suk'), ['Elle répond au أَ du début.','وَهِيَ الْمُعَادِلَةُ لِلْهَمْزَةِ.']),
    M('جَنَّةُ', AT('raf','damma'), VERS('ذَٰلِكَ','On compare « cela » et « le Jardin ».')),
    M('الْخُلْدِ', MDF('kasra'))]},
  {ref:'4:12', tr:'… après un legs que vous auriez fait, ou une dette…', words:[
    M('مِنْ', J('suk')),
    M('بَعْدِ', MJ('kasra'), ['Il est annexé à ce qui suit.','وَهُوَ مُضَافٌ.']),
    M('وَصِيَّةٍ', MA(U('mdf','jarr','kasra'))),
    M('تُوصُونَ', V(U('mud','raf','nun')), ['Le و, « vous », est son sujet. La phrase décrit وَصِيَّةٍ.','وَالْوَاوُ فَاعِلٌ، وَالْجُمْلَةُ نَعْتٌ لِـ«وَصِيَّةٍ».']),
    M('بِهَا', [['بِـ',J('kas')],['ـهَا',PR('suk')]]),
    M('أَوْ', HA('suk')),
    M('دَيْنٍ', AT('jarr','kasra'), VERS('وَصِيَّةٍ','Même de loin, il en suit l’état.'))]},
  {ref:'26:88', tr:'… (le jour) où ni biens ni enfants ne seront utiles…', words:[
    M('لَا', H('suk'), ['Elle nie.','وَهِيَ نَافِيَةٌ.']),
    M('يَنْفَعُ', V(U('mud','raf','damma'))),
    M('مَالٌ', MA(U('fail','raf','damma'))),
    M('وَلَا', [WA,['لَا',H('suk'),['Elle répète la négation. C’est le وَ qui relie.','وَهِيَ زَائِدَةٌ لِتَوْكِيدِ النَّفْيِ، وَالْعَاطِفُ هُوَ الْوَاوُ.']]]),
    M('بَنُونَ', AT('raf','waw'), VERS('مَالٌ','Même état, autre signe : le و.'))]},
  {ref:'5:6', tr:'… lavez vos visages et vos mains jusqu’aux coudes…', words:[
    M('فَاغْسِلُوا', [['فَ',H('fat'),['Celui-ci ne relie pas deux mots : il ouvre la réponse à « quand vous vous levez pour la prière ».','وَهِيَ رَابِطَةٌ لِجَوَابِ الشَّرْطِ.']],['اغْسِلُ',V(Q('amr','nn'))],['وا',FX('suk')]]),
    M('وُجُوهَكُمْ', [['وُجُوهَ',MA(U('maf','nasb','fatha'))],['كُمْ',MDX('suk')]]),
    M('وَأَيْدِيَكُمْ', [WA,['أَيْدِيَ',AT('nasb','fatha'),VERS('وُجُوهَ')],['كُمْ',MDX('suk')]]),
    M('إِلَى', J('suk')),
    M('الْمَرَافِقِ', MJ('kasra'))]},
  {ref:'29:15', tr:'Nous l’avons sauvé, lui et les gens de l’arche…', words:[
    M('فَأَنْجَيْنَاهُ', [['فَ',HA('fat'),['Il relie cette phrase à la précédente.','عَطَفَتْ جُمْلَةً عَلَى جُمْلَةٍ.']],['أَنْجَيْ',V(Q('madi','suk'))],['نَا',FX('suk')],['هُ',MA(X('maf','nasb','dam')),['« Lui », Noé.','وَهُوَ نُوحٌ عَلَيْهِ السَّلَامُ.']]]),
    M('وَأَصْحَابَ', [WA,['أَصْحَابَ',AT('nasb','fatha'),['Relié au pronom ـهُ. Il est aussi annexé à ce qui suit.','عَلَى الْهَاءِ، وَهُوَ مُضَافٌ.']]]),
    M('السَّفِينَةِ', MDF('kasra'))]},
  {ref:'108:2', tr:'Prie donc pour ton Seigneur, et sacrifie.', words:[
    M('فَصَلِّ', [['فَ',H('fat'),['« Donc » : elle tire la conséquence du verset précédent.','وَهِيَ لِلسَّبَبِيَّةِ.']],['صَلِّ',MA(Q('amr','ill')),TOI]]),
    M('لِرَبِّكَ', [['لِـ',J('kas')],['رَبِّ',MJ('kasra')],['كَ',MDX('fat')]]),
    M('وَانْحَرْ', [WA,['انْحَرْ',as('matf',Q('amr','suk')),['Un ordre relié à un ordre. Son sujet est caché : أَنْتَ.','وَالْجُمْلَةُ مَعْطُوفَةٌ عَلَى جُمْلَةِ «صَلِّ».']]])]},
  {ref:'12:90', tr:'… quiconque craint (Allah) et patiente…', words:[
    M('مَنْ', O(X('mub','raf','suk')), ['« Quiconque » : il met les verbes de la condition au جَزْمٌ.','وَهُوَ اسْمُ شَرْطٍ جَازِمٌ.']),
    M('يَتَّقِ', MA(U('mud','jazm','noill')), ['La forme pleine est يَتَّقِي. Son sujet est caché : هُوَ.','وَأَصْلُهُ «يَتَّقِي»، وَالْفَاعِلُ «هُوَ».']),
    M('وَيَصْبِرْ', [WA,['يَصْبِرْ',AT('jazm','sukun'),['Un verbe relié au verbe يَتَّقِ : même état, autre signe.','وَهُوَ مُضَارِعٌ مَعْطُوفٌ عَلَى «يَتَّقِ».']]])]}
];

/* ---------- 5. Exercices ---------- */
const C25 = (set,ref,pre,hl,post,a,fr,arr) => ({k:'choice', set, ref, pre, hl, post, a, why:{fr,ar:arr}});
const T25 = (ref, words, a, qf, qa, wf, wa) => ({k:'tap', ref, words, a, q:{fr:qf, ar:qa}, why:{fr:wf, ar:wa}});
/* La bonne réponse en premier : l'ordre est mélangé à l'affichage. */
const S25 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w25 = t => `<span class="ar" lang="ar" dir="rtl">${t}</span>`;
L25.Q = [
  C25('atrole','33:22','وَصَدَقَ اللَّهُ وَ','رَسُولُهُ','','matf','« Allah et Son Messager ont dit vrai. » Le وَ le relie à اللَّهُ, sujet : ḍamma, comme lui.','مَعْطُوفٌ عَلَى لَفْظِ الْجَلَالَةِ.'),
  C25('atrole','35:28','إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ ','الْعُلَمَاءُ','','fail','« Parmi Ses serviteurs, seuls les savants craignent Allah. » Aucune particule de liaison : ce sont eux qui craignent.','فَاعِلٌ مُؤَخَّرٌ.'),
  C25('atrole','14:33','وَسَخَّرَ لَكُمُ الشَّمْسَ وَ','الْقَمَرَ',' دَائِبَيْنِ','matf','« Il a mis à votre service le soleil et la lune, infatigables. » Relié à الشَّمْسَ : fatḥa.','مَعْطُوفٌ عَلَى «الشَّمْسَ».'),
  C25('atrole','2:255','لَا تَأْخُذُهُ سِنَةٌ وَلَا ','نَوْمٌ','','matf','« Ni somnolence ni sommeil ne Le saisissent. » Le وَ relie, لَا répète la négation.','مَعْطُوفٌ عَلَى «سِنَةٌ»، وَ«لَا» زَائِدَةٌ لِلتَّوْكِيدِ.'),
  C25('atrole','24:35','اللَّهُ نُورُ ','السَّمَاوَاتِ',' وَالْأَرْضِ','mdfi','« Allah est la lumière des cieux et de la terre. » نُورُ est annexé à السَّمَاوَاتِ. Le mot relié est le suivant, الْأَرْضِ.','مُضَافٌ إِلَيْهِ، وَ«الْأَرْضِ» مَعْطُوفٌ عَلَيْهِ.'),
  C25('atrole','5:6','فَاغْسِلُوا ','وُجُوهَكُمْ',' وَأَيْدِيَكُمْ','mafb','« … lavez vos visages et vos mains. » C’est le premier mot, complément du verbe. Le second lui est relié.','مَفْعُولٌ بِهِ، وَ«أَيْدِيَكُمْ» مَعْطُوفٌ عَلَيْهِ.'),
  C25('atrole','25:15','أَذَٰلِكَ خَيْرٌ أَمْ ','جَنَّةُ',' الْخُلْدِ','matf','« Est-ce cela qui est meilleur, ou bien le Jardin d’éternité ? » أَمْ le relie à ذَٰلِكَ.','مَعْطُوفٌ عَلَى «ذَٰلِكَ».'),
  C25('atsens','80:21','ثُمَّ أَمَاتَهُ ','فَ','أَقْبَرَهُ','attq','« Puis Il l’a fait mourir et mettre au tombeau. » La tombe suit la mort sans attendre.','الْفَاءُ لِلتَّرْتِيبِ وَالتَّعْقِيبِ.'),
  C25('atsens','28:15','فَوَكَزَهُ مُوسَىٰ ','فَ','قَضَىٰ عَلَيْهِ','attq','« Moïse le frappa du poing, et le tua. » Le coup, et la mort aussitôt.','الْفَاءُ لِلتَّرْتِيبِ وَالتَّعْقِيبِ.'),
  C25('atsens','2:28','وَكُنْتُمْ أَمْوَاتًا فَأَحْيَاكُمْ ','ثُمَّ',' يُمِيتُكُمْ','attr','« Vous étiez morts et Il vous a donné la vie, puis Il vous fera mourir. » Toute une vie passe entre les deux.','«ثُمَّ» لِلتَّرْتِيبِ مَعَ التَّرَاخِي.'),
  C25('atsens','18:46','الْمَالُ ','وَ','الْبَنُونَ زِينَةُ الْحَيَاةِ الدُّنْيَا','atjm','« Les biens et les enfants sont l’ornement de la vie d’ici-bas. » Les deux ensemble, sans ordre.','الْوَاوُ لِمُطْلَقِ الْجَمْعِ.'),
  C25('atsens','2:196','فَفِدْيَةٌ مِنْ صِيَامٍ ','أَوْ',' صَدَقَةٍ أَوْ نُسُكٍ','atch','« … une compensation : un jeûne, ou une aumône, ou un sacrifice. » Un seul suffit.','«أَوْ» لِلتَّخْيِيرِ.'),
  C25('atsens','18:19','لَبِثْنَا يَوْمًا ','أَوْ',' بَعْضَ يَوْمٍ','atch','« Nous sommes restés un jour ou une partie d’un jour. » L’un des deux, ils ne savent pas lequel.','«أَوْ» لِأَحَدِ الشَّيْئَيْنِ.'),
  C25('atsens','12:39','أَأَرْبَابٌ مُتَفَرِّقُونَ خَيْرٌ ','أَمِ',' اللَّهُ الْوَاحِدُ الْقَهَّارُ','atch','« Des seigneurs dispersés sont-ils meilleurs, ou bien Allah, l’Unique, le Dominateur ? » أَ … أَمْ : lequel des deux ?','«أَمْ» مُعَادِلَةٌ لِلْهَمْزَةِ.'),
  C25('atetat','98:6','إِنَّ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ وَ','الْمُشْرِكِينَ','','jarr','« … parmi les gens du Livre et les associateurs. » Relié à أَهْلِ, au جَرٌّ après مِنْ. Signe : le ي.','مَعْطُوفٌ عَلَى «أَهْلِ» مَجْرُورٌ بِالْيَاءِ.'),
  C25('atetat','33:35','إِنَّ الْمُسْلِمِينَ وَ','الْمُسْلِمَاتِ','','nasb','Piège ! « Les musulmans et les musulmanes… » Relié au nom de إِنَّ, au نَصْبٌ. Un pluriel en ـَات le montre par une kasra.','مَعْطُوفٌ عَلَى اسْمِ «إِنَّ»، مَنْصُوبٌ بِالْكَسْرَةِ.'),
  C25('atetat','20:42','اذْهَبْ أَنْتَ وَ','أَخُوكَ',' بِآيَاتِي','raf','« Va, toi et ton frère, avec Mes signes. » Relié au sujet du verbe. Le و est le signe du رَفْعٌ pour les cinq noms.','مَعْطُوفٌ عَلَى الْفَاعِلِ، مَرْفُوعٌ بِالْوَاوِ.'),
  C25('atetat','2:196','فَفِدْيَةٌ مِنْ صِيَامٍ أَوْ صَدَقَةٍ أَوْ ','نُسُكٍ','','jarr','Toute la chaîne suit صِيَامٍ, au جَرٌّ après مِنْ.','تَبِعَ «صِيَامٍ» الْمَجْرُورَ بِـ«مِنْ».'),
  C25('atetat','80:29','وَزَيْتُونًا وَ','نَخْلًا','','nasb','« … et des oliviers, et des palmiers. » La chaîne remonte à حَبًّا (80:27), « des grains », complément de « Nous avons fait pousser ».','مَعْطُوفٌ عَلَى مَا قَبْلَهُ مِنَ الْمَنْصُوبَاتِ.'),
  C25('atetat','12:90','مَنْ يَتَّقِ وَ','يَصْبِرْ','','jazm','« Quiconque craint (Allah) et patiente… » Un verbe relié à un verbe : il copie son جَزْمٌ.','مَعْطُوفٌ عَلَى «يَتَّقِ» الْمَجْزُومِ.'),
  C25('atetat','2:245','وَاللَّهُ يَقْبِضُ وَ','يَبْسُطُ','','raf','« Allah restreint et étend. » Même ḍamma que يَقْبِضُ.','مَعْطُوفٌ عَلَى «يَقْبِضُ» الْمَرْفُوعِ.'),
  C25('wwaw','95:1','','وَ','التِّينِ وَالزَّيْتُونِ','wqas','« Par le figuier et l’olivier ! » Il ouvre le serment et met التِّينِ au جَرٌّ. C’est le second وَ qui relie.','وَاوُ الْقَسَمِ.'),
  C25('wwaw','4:43','لَا تَقْرَبُوا الصَّلَاةَ ','وَ','أَنْتُمْ سُكَارَىٰ','whal','« N’approchez pas de la prière alors que vous êtes ivres. » La phrase dit dans quel état.','وَاوُ الْحَالِ.'),
  C25('wwaw','1:5','إِيَّاكَ نَعْبُدُ ','وَ','إِيَّاكَ نَسْتَعِينُ','watf','« C’est Toi que nous adorons, et c’est Toi dont nous cherchons l’aide. » Il relie deux phrases.','عَطَفَتْ جُمْلَةً عَلَى جُمْلَةٍ.'),
  T25('37:62',['أَذَٰلِكَ','خَيْرٌ','نُزُلًا','أَمْ','شَجَرَةُ','الزَّقُّومِ'],0,'À quel mot شَجَرَةُ est-il relié ? Touche-le.','الْمِسِ الْكَلِمَةَ الَّتِي عُطِفَتْ عَلَيْهَا «شَجَرَةُ».','« Est-ce cela le meilleur accueil, ou bien l’arbre de Zaqqûm ? » On compare « cela » et « l’arbre ».','«شَجَرَةُ» مَعْطُوفٌ عَلَى «ذَٰلِكَ».'),
  T25('16:78',['وَجَعَلَ','لَكُمُ','السَّمْعَ','وَالْأَبْصَارَ','وَالْأَفْئِدَةَ'],2,'Deux mots sont reliés au même nom. Touche ce nom.','الْمِسِ <b>الْمَعْطُوفَ عَلَيْهِ</b>.','« Il vous a donné l’ouïe, les yeux et les cœurs. » السَّمْعَ est complément du verbe, les deux autres le suivent.','«الْأَبْصَارَ» وَ«الْأَفْئِدَةَ» مَعْطُوفَانِ عَلَى «السَّمْعَ».'),
  T25('16:90',['إِنَّ','اللَّهَ','يَأْمُرُ','بِالْعَدْلِ','وَالْإِحْسَانِ','وَإِيتَاءِ','ذِي','الْقُرْبَىٰ'],3,'À quel mot وَالْإِحْسَانِ est-il relié ? Touche-le.','الْمِسِ الْكَلِمَةَ الَّتِي عُطِفَ عَلَيْهَا «الْإِحْسَانِ».','« Allah ordonne la justice, la bienfaisance et la générosité envers les proches. » Il ordonne la justice : الْعَدْلِ, au جَرٌّ après بِـ.','مَعْطُوفٌ عَلَى «الْعَدْلِ» الْمَجْرُورِ بِالْبَاءِ.'),
  T25('4:12',['مِنْ','بَعْدِ','وَصِيَّةٍ','تُوصُونَ','بِهَا','أَوْ','دَيْنٍ'],6,'Touche le <b>مَعْطُوفٌ</b>.','الْمِسِ <b>الْمَعْطُوفَ</b>.','« … après un legs que vous auriez fait, ou une dette. » Il vient juste après أَوْ.','«دَيْنٍ» مَعْطُوفٌ عَلَى «وَصِيَّةٍ».'),
  T25('3:190',['إِنَّ','فِي','خَلْقِ','السَّمَاوَاتِ','وَالْأَرْضِ','وَاخْتِلَافِ','اللَّيْلِ','وَالنَّهَارِ'],2,'À quel mot وَاخْتِلَافِ est-il relié ? Touche-le.','الْمِسِ الْكَلِمَةَ الَّتِي عُطِفَ عَلَيْهَا «اخْتِلَافِ».','« Dans la création des cieux et de la terre, et dans l’alternance de la nuit et du jour… » Essaie : « dans la création », « dans l’alternance ». Le sens tient.','الْمَعْنَى: فِي خَلْقِ … وَفِي اخْتِلَافِ …'),
  S25('110:1',`Quelle est la formule de ${w25('الْفَتْحُ')} dans ${w25('إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ')} ?`,'مَا إِعْرَابُ «الْفَتْحُ» فِي «إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ»؟',
    [[phrase(U('atf','raf','damma')),'',''],[phrase(U('nat','raf','damma')),'',''],[phrase(U('atf','jarr','kasra')),'','']],'Relié à نَصْرُ, sujet au رَفْعٌ. Un adjectif n’aurait pas de وَ devant lui, et اللَّهِ est au جَرٌّ.','مَعْطُوفٌ عَلَى «نَصْرُ» الْمَرْفُوعِ.'),
  S25('97:5',`Dans ${w25('حَتَّىٰ مَطْلَعِ الْفَجْرِ')}, pourquoi ${w25('مَطْلَعِ')} a-t-il une kasra ?`,'لِمَاذَا جُرَّ «مَطْلَعِ» فِي «حَتَّىٰ مَطْلَعِ الْفَجْرِ»؟',
    [['«حَتَّىٰ» حَرْفُ جَرٍّ','« jusqu’à » donne le جَرٌّ',''],['مَعْطُوفٌ عَلَى مَجْرُورٍ','il copie un mot au جَرٌّ',''],['نَعْتٌ','c’est un adjectif','']],'« … jusqu’à l’apparition de l’aube. » Ici, حَتَّىٰ ne relie pas deux noms : c’est la particule du جَرٌّ de la leçon 22.','«حَتَّىٰ» هُنَا جَارَّةٌ لَا عَاطِفَةٌ.'),
  S25('26:88',`Dans ${w25('لَا يَنْفَعُ مَالٌ وَلَا بَنُونَ')}, qu’est-ce qui relie ${w25('بَنُونَ')} à ${w25('مَالٌ')} ?`,'مَا الْعَاطِفُ فِي «مَالٌ وَلَا بَنُونَ»؟',
    [['الْوَاوُ','',''],['لَا','',''],['يَنْفَعُ','','']],'Le وَ relie. لَا est seulement là pour répéter la négation, « ni… ni… ».','الْوَاوُ عَاطِفَةٌ، وَ«لَا» زَائِدَةٌ لِتَوْكِيدِ النَّفْيِ.'),
  S25('9:3',`Dans ${w25('أَنَّ اللَّهَ بَرِيءٌ مِنَ الْمُشْرِكِينَ وَرَسُولُهُ')}, que t’apprend la ḍamma de ${w25('رَسُولُهُ')} ?`,'عَلَامَ تَدُلُّ ضَمَّةُ «رَسُولُهُ» فِي «أَنَّ اللَّهَ بَرِيءٌ مِنَ الْمُشْرِكِينَ وَرَسُولُهُ»؟',
    [['لَيْسَ مَعْطُوفًا عَلَى «الْمُشْرِكِينَ»','il n’est pas relié aux associateurs',''],['مَعْطُوفٌ عَلَى «الْمُشْرِكِينَ»','il est relié aux associateurs',''],['نَعْتٌ لِـ«الْمُشْرِكِينَ»','il les décrit','']],'« Allah désavoue les associateurs, et Son Messager aussi. » الْمُشْرِكِينَ est au جَرٌّ : un mot qui lui serait relié aurait une kasra.','«الْمُشْرِكِينَ» مَجْرُورٌ، وَ«رَسُولُهُ» مَرْفُوعٌ.'),
  S25(null,`Que veut dire ${w25('وَصَلَ الْأَبُ ثُمَّ الِابْنُ')} ?`,'مَاذَا تُفِيدُ «ثُمَّ» فِي «وَصَلَ الْأَبُ ثُمَّ الِابْنُ»؟',
    [['وَصَلَ الِابْنُ بَعْدَ مُدَّةٍ','le fils est arrivé bien après',''],['وَصَلَ الِابْنُ أَوَّلًا','le fils est arrivé en premier',''],['وَصَلَ أَحَدُهُمَا','un seul des deux est arrivé','']],'ثُمَّ donne l’ordre, et un délai. Aussitôt après, on dirait فَالِابْنُ.','«ثُمَّ» لِلتَّرْتِيبِ مَعَ التَّرَاخِي.'),
  S25(null,'Laquelle n’est <b>pas</b> une particule de liaison ?','أَيُّ هَذِهِ لَيْسَ حَرْفَ عَطْفٍ؟',
    [['عَلَى','',''],['ثُمَّ','',''],['أَمْ','',''],['بَلْ','','']],'عَلَى est une particule du جَرٌّ : elle donne elle-même un état. Les neuf particules de liaison n’en donnent aucun.','«عَلَى» حَرْفُ جَرٍّ.')
];
L25.ui.quiz = newQuiz(L25.Q.length);

/* ---------- 6. Fiche ---------- */
const FT = (head, rows) => `<div class="tbl-wrap"><table>
    <thead><tr>${head.map(h=>`<th>${T(...h)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(r=>`<tr class="${r[0]}"><td class="fam">${ar(r[1])}</td><td>${T(r[2],r[3])}</td><td>${ar(r[4][0])} <small>${AN(r[4][1])}</small></td></tr>`).join('')}</tbody>
  </table></div>`;
L25.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="card"><p style="margin:0">${T(`<b>Le مَعْطُوفٌ est un suiveur placé après une particule de liaison.</b> Il prend l’état du mot auquel on le relie. Les neuf : ${ar('وَ، فَ، ثُمَّ، أَوْ، أَمْ، حَتَّى، بَلْ، لَكِنْ، لَا')}.`,'<b>الْمَعْطُوفُ</b> تَابِعٌ يَأْتِي بَعْدَ حَرْفِ عَطْفٍ، وَيَأْخُذُ إِعْرَابَ الْمَعْطُوفِ عَلَيْهِ. وَأَحْرُفُهُ تِسْعَةٌ: وَ، فَ، ثُمَّ، أَوْ، أَمْ، حَتَّى، بَلْ، لَكِنْ، لَا.')}</p></div>
  <p class="step-label">${T('Le sens des plus courantes','أَشْهَرُ الْمَعَانِي')}</p>
  ${FT([['Particule','الْحَرْفُ'],['Elle dit','الْمَعْنَى'],['Exemple','الْمِثَالُ']],[
    ['mar','وَ','les deux, sans ordre','مُطْلَقُ الْجَمْعِ',['نَصْرُ اللَّهِ وَالْفَتْحُ','110:1']],
    ['fiil','فَ','puis, aussitôt','التَّرْتِيبُ وَالتَّعْقِيبُ',['أَمَاتَهُ فَأَقْبَرَهُ','80:21']],
    ['nak','ثُمَّ','puis, plus tard','التَّرْتِيبُ مَعَ التَّرَاخِي',['ثُمَّ يُمِيتُكُمْ','2:28']],
    ['far','أَوْ','l’un des deux','أَحَدُ الشَّيْئَيْنِ',['آثِمًا أَوْ كَفُورًا','76:24']],
    ['harf','أَمْ','lequel des deux ?','طَلَبُ التَّعْيِينِ',['خَيْرٌ أَمْ جَنَّةُ الْخُلْدِ','25:15']]])}
  <p class="step-label">${T('Il copie l’état','يَتْبَعُ مَا قَبْلَهُ')}</p>
  ${FT([['État','الْحُكْمُ'],['Le premier est…','الْمَعْطُوفُ عَلَيْهِ'],['Exemple','الْمِثَالُ']],[
    ['raf','رَفْعٌ','sujet du verbe','فَاعِلٌ',['اللُّؤْلُؤُ وَالْمَرْجَانُ','55:22']],
    ['nasb','نَصْبٌ','complément du verbe','مَفْعُولٌ بِهِ',['وُجُوهَكُمْ وَأَيْدِيَكُمْ','5:6']],
    ['jarr','جَرٌّ','second nom d’une annexion','مُضَافٌ إِلَيْهِ',['الشِّتَاءِ وَالصَّيْفِ','106:2']],
    ['jazm','جَزْمٌ','un verbe, après مَنْ','فِعْلٌ مُضَارِعٌ مَجْزُومٌ',['يَتَّقِ وَيَصْبِرْ','12:90']]])}
  <div class="note">${T(`Trois pièges. <b>1.</b> Même état, mais parfois un autre signe : ${ar('الظُّلُمَاتِ وَالنُّورَ')} (6:1). <b>2.</b> Le mot de départ peut être loin : ${ar('وَصِيَّةٍ … أَوْ دَيْنٍ')} (4:12). <b>3.</b> Un وَ peut aussi jurer, ${ar('وَالتِّينِ')} (95:1), ou dire « alors que ».`,
                         'اِنْتَبِهْ: <b>١.</b> قَدْ تَخْتَلِفُ الْعَلَامَةُ وَالْحُكْمُ وَاحِدٌ: «الظُّلُمَاتِ وَالنُّورَ». <b>٢.</b> قَدْ يَبْعُدُ الْمَعْطُوفُ عَلَيْهِ. <b>٣.</b> قَدْ تَكُونُ الْوَاوُ لِلْقَسَمِ أَوْ لِلْحَالِ.')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Repère la particule, trouve le mot d’avant que le second peut remplacer, puis copie son état.',
        'عَيِّنْ حَرْفَ الْعَطْفِ، ثُمَّ الْمَعْطُوفَ عَلَيْهِ، ثُمَّ أَعْطِ الْمَعْطُوفَ إِعْرَابَهُ.')}
  </div>
  ${finishBlock(L25)}
  ${nextBlock(25)}`;

registerLesson(L25);
})();
