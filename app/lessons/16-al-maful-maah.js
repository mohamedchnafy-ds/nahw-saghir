/* lessons/16-al-maful-maah.js
   Leçon 16 — الْمَفْعُولُ مَعَهُ (livre p. 25 · PDF p. 43, tiers haut)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre donne : la définition (le nom placé après un وَ au sens de « avec ») et ses deux sortes, un exemple chacune.
   Les autres وَ, la paire الْجَيْشُ / الْجَيْشَ, les signes, la comparaison avec مَعَ et les versets sont des ajouts.
   Dans le Coran, chaque passage cité pour ce rôle a aussi une autre analyse : la leçon le dit à l'élève, et
   apprend la règle sur des phrases d'école, marquées « hors Coran » (référence null). */
(function(){
const L16 = { id:'l16', idx:15, title:{fr:'Avec qui ?', ar:'الْمَفْعُولُ مَعَهُ'}, titleAr:'الْمَفْعُولُ مَعَهُ',
  labName:{fr:'Et, avec', ar:'أَيُّ وَاوٍ؟'},
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{m:0, w:0, n:0, bad:null, st:{}, x:0, la:{}} } };
const {Q, U, X, phrase, line, CARDS} = IRAB;

/* Raccourcis. V verbe ; FX, FU son sujet (pronom, nom) ; MU, MX son complément ; PM le compagnon de l'action
   (PD : même analyse, mais une autre lecture existe) ; AT mot relié par « et » ; O : tout autre mot ; H : particule. */
const as = (c, o) => Object.assign({}, o, {c});
const V = o => as('fiil', o);
const FX = b => as('fail', X('fail','raf',b)), FU = g => as('fail', U('fail','raf',g));
const MU = g => as('mafb', U('maf','nasb',g)), MX = b => as('mafb', X('maf','nasb',b));
const PM = g => as('mfm', U('mfm','nasb',g)), PD = g => as('mfmd', U('mfm','nasb',g));
const AT = (s, g) => as('matf', U('atf',s,g));
const O = o => as('reste', o), H = b => O(Q('harf', b));
const MJ = g => O(U('majr','jarr',g)), MDF = g => O(U('mdf','jarr',g)), MDX = b => O(X('mdf','jarr',b));

/* ---------- 1. Carte ---------- */
L16.schema = {
  h1:{fr:'La carte : avec qui ?', ar:'الْخَرِيطَةُ: الْمَفْعُولُ مَعَهُ'},
  prof:{fr:'Tu connais وَ, « et ». Il lui arrive de vouloir dire « avec ». Le nom qui le suit passe alors au نَصْبٌ : c’est le quatrième des مَفَاعِيلُ.',
        ar:'عَرَفْتَ الْوَاوَ الَّتِي تَعْطِفُ. وَقَدْ تَأْتِي الْوَاوُ بِمَعْنَى <b>«مَعَ»</b>، فَيُنْصَبُ مَا بَعْدَهَا، وَهُوَ <b>الْمَفْعُولُ مَعَهُ</b>.'}
};
L16.tree = N('الْمَفْعُولُ مَعَهُ','avec qui ? avec quoi ?','nasb',I('Le nom placé après un وَ qui veut dire « avec ». Il dit en présence de qui ou de quoi l’action se fait.','اسْمٌ بَعْدَ وَاوٍ بِمَعْنَى «مَعَ»، يُبَيِّنُ مَنْ وَقَعَ الْفِعْلُ بِمُصَاحَبَتِهِ.'),null,[
  N('نَوْعَاهُ','deux sortes','muq',I('Demande-toi si le compagnon fait l’action, lui aussi. Exemples hors Coran.','هَلْ يَفْعَلُ الْمُصَاحِبُ الْفِعْلَ أَيْضًا؟ وَالْأَمْثِلَةُ مِنْ غَيْرِ الْقُرْآنِ.'),null,[
    N('لَا يَفْعَلُ الْفِعْلَ','il ne fait pas l’action','mar',I('« J’ai marché le long du fleuve. » Le fleuve ne marche pas : il est seulement là.','النَّهْرُ لَا يَسِيرُ مَعَكَ، وَإِنَّمَا هُوَ حَاضِرٌ.'),[['سِرْتُ وَالنَّهْرَ',null]]),
    N('يَفْعَلُهُ بِلَا قَصْدٍ','il la fait sans l’avoir voulu','nak',I('« J’ai voyagé avec le nourrisson. » Il voyage aussi, mais il n’a rien décidé.','الرَّضِيعُ يُسَافِرُ أَيْضًا، وَلَكِنَّهُ لَمْ يَقْصِدِ السَّفَرَ.'),[['سَافَرْتُ وَالرَّضِيعَ',null]])
  ]),
  N('حُكْمُهُ: النَّصْبُ','son état : le نَصْبٌ','nasb',I('Le signe est celui des autres noms au نَصْبٌ. Complément au livre.','وَعَلَامَتُهُ كَعَلَامَةِ سَائِرِ الْمَنْصُوبَاتِ. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.'),null,[
    N('الْفَتْحَةُ','la fatḥa',null,null,[['عُدْتُ وَالْغَنَمَ',null]]),
    N('الْكَسْرَةُ','la kasra',null,I('Pour un pluriel en ـَات : « avec les vaches ».','فِي جَمْعِ الْمُؤَنَّثِ السَّالِمِ.'),[['سِرْتُ وَالْبَقَرَاتِ',null]]),
    N('الْيَاءُ','le ي',null,I('Pour un duel ou un pluriel en ـِينَ : « avec les jumeaux ».','فِي الْمُثَنَّى وَجَمْعِ الْمُذَكَّرِ السَّالِمِ.'),[['سَافَرْتُ وَالتَّوْأَمَيْنِ',null]])
  ]),
  N('وَاوَاتٌ أُخْرَى','les autres وَ','oth',I('Presque tous les وَ du Coran sont de ceux-là. Complément au livre.','وَهِيَ الْأَكْثَرُ فِي الْقُرْآنِ. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.'),null,[
    N('وَاوُ الْعَطْفِ','« et »','mar',I('Il relie deux mots qui partagent le même rôle et la même fin.','تَجْمَعُ بَيْنَ اسْمَيْنِ فِي حُكْمٍ وَاحِدٍ.'),[['أَنْتَ وَأَخُوكَ','20:42']]),
    N('وَاوُ الْحَالِ','« alors que »','nak',I('Il ouvre une petite phrase qui décrit la situation.','تَدْخُلُ عَلَى جُمْلَةٍ تُبَيِّنُ الْحَالَ.'),[['وَأَنْتُمْ سُكَارَىٰ','4:43']]),
    N('وَاوُ الْقَسَمِ','« par… ! »','zah',I('Il sert à jurer, et met le nom au جَرٌّ.','حَرْفُ جَرٍّ يُقْسَمُ بِهِ.'),[['وَالتِّينِ','95:1']])
  ]),
  N('فِي الْقُرْآنِ','dans le Coran','far',I('Les passages les plus cités ont tous plus d’une analyse. On apprend à les reconnaître, sans trancher.','أَشْهَرُ الْمَوَاضِعِ فِيهَا أَكْثَرُ مِنْ إِعْرَابٍ.'),null,[
    N('وَشُرَكَاءَكُمْ','« avec vos associés »',null,null,[['أَمْرَكُمْ وَشُرَكَاءَكُمْ','10:71']]),
    N('وَالْإِيمَانَ','« avec la foi »',null,null,[['الدَّارَ وَالْإِيمَانَ','59:9']]),
    N('وَالطَّيْرَ','« avec les oiseaux »',null,null,[['أَوِّبِي مَعَهُ وَالطَّيْرَ','34:10']])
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
const FN = 'فِعْلٌ وَفَاعِلٌ', FA = 'فَاعِلٌ', MM = 'مَفْعُولٌ مَعَهُ', WM = 'بِمَعْنَى «مَعَ»', AF = 'مَعْطُوفٌ';
L16.prof = [
  () => `${K2()}
    <h1>${T('Un « et » qui veut dire « avec »','وَاوٌ بِمَعْنَى «مَعَ»')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Lis cette phrase d’école, puis demande-toi : le fleuve a-t-il marché ?`,'اِقْرَأْ هَذِهِ الْجُمْلَةَ، ثُمَّ اسْأَلْ نَفْسَكَ: هَلْ سَارَ النَّهْرُ؟')}</p>
    </div>
    ${SENT([['سِرْتُ',null,'fiil',FN],['وَ',null,'oth',WM],['النَّهْرَ',null,'muq',MM]],'J’ai marché le long du fleuve.')}
    <div class="card"><p style="margin:0">${T(`Non, bien sûr. Ce ${ar('وَ')} ne dit pas « moi <b>et</b> le fleuve, nous avons marché ». Il dit : « j’ai marché <b>avec</b> le fleuve à côté de moi ». ${ar('النَّهْرَ')} est le <b>${ar('مَفْعُولٌ مَعَهُ')}</b> : <b>le nom placé après un ${ar('وَ')} qui veut dire « avec »</b>. Il montre qui, ou quoi, est présent pendant l’action. On peut l’appeler son compagnon. Et il est au ${ar('نَصْبٌ')} : vois sa fatḥa.`,'لَا، لَمْ يَسِرِ النَّهْرُ. فَلَيْسَ الْمَعْنَى: سِرْتُ أَنَا وَسَارَ النَّهْرُ، بَلْ: سِرْتُ مَعَ وُجُودِ النَّهْرِ بِجَانِبِي. فَـ«النَّهْرَ» <b>مَفْعُولٌ مَعَهُ</b>، وَهُوَ <b>اسْمٌ مَنْصُوبٌ بَعْدَ وَاوٍ بِمَعْنَى «مَعَ»</b>، يُبَيِّنُ مَنْ كَانَ حَاضِرًا عِنْدَ الْفِعْلِ.')}</p></div>
    <div class="note">${T('Pourquoi un exemple hors Coran ? Parce que les passages du Coran cités pour cette leçon ont tous plusieurs analyses. On apprend d’abord la règle sur des phrases claires ; on ira les voir ensuite.','بَدَأْنَا بِمِثَالٍ مِنْ غَيْرِ الْقُرْآنِ، لِأَنَّ مَا يُذْكَرُ مِنَ الْآيَاتِ فِي هَذَا الْبَابِ فِيهِ أَكْثَرُ مِنْ إِعْرَابٍ. وَسَنَرَاهُ بَعْدَ أَنْ نَفْهَمَ الْقَاعِدَةَ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Deux sortes de compagnons','نَوْعَانِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Pour les distinguer, pose une question : le compagnon fait-il l’action, lui aussi ?','لِلتَّمْيِيزِ بَيْنَهُمَا اسْأَلْ: هَلْ فَعَلَ الْمُصَاحِبُ الْفِعْلَ أَيْضًا؟')}</p>
    </div>
    <p class="step-label">${T('1. Non : il est là, c’est tout','١. لَمْ يَفْعَلِ الْفِعْلَ')}</p>
    ${ROWS([['mar',['ذَاكَرْتُ وَالْمِصْبَاحَ',null],'الْمِصْبَاحَ',{fr:'« J’ai révisé à la lumière de la lampe. » Une lampe ne révise pas.',ar:'الْمِصْبَاحُ لَا يُذَاكِرُ.'}],
            ['mar',['اِسْتَيْقَظْتُ وَالْفَجْرَ',null],'الْفَجْرَ',{fr:'« Je me suis réveillé avec l’aube. » L’aube ne dormait pas.',ar:'الْفَجْرُ لَا يَنَامُ وَلَا يَسْتَيْقِظُ.'}]])}
    <p class="step-label">${T('2. Oui, mais sans l’avoir voulu','٢. فَعَلَهُ بِلَا قَصْدٍ')}</p>
    ${ROWS([['nak',['سَافَرْتُ وَالرَّضِيعَ',null],'الرَّضِيعَ',{fr:'« J’ai voyagé avec le nourrisson. » Il a fait le trajet, mais il n’a rien décidé.',ar:'سَافَرَ الرَّضِيعُ وَلَمْ يَقْصِدِ السَّفَرَ.'}],
            ['nak',['عُدْتُ وَالْغَنَمَ',null],'الْغَنَمَ',{fr:'« Je suis rentré avec les moutons. » Ils rentrent aussi, parce qu’on les ramène.',ar:'رَجَعَتِ الْغَنَمُ لِأَنَّهَا سِيقَتْ.'}]])}
    <div class="note">${T(`Dans les deux cas, l’analyse est la même : ${ar('مَفْعُولٌ مَعَهُ مَنْصُوبٌ')}.`,'وَالْإِعْرَابُ وَاحِدٌ فِي النَّوْعَيْنِ: مَفْعُولٌ مَعَهُ مَنْصُوبٌ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Une voyelle change le sens','حَرَكَةٌ تُغَيِّرُ الْمَعْنَى')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Et si le compagnon peut faire l’action exprès ? Alors le parleur choisit. Seule la dernière voyelle dit ce qu’il a voulu.','وَإِذَا صَحَّ أَنْ يَشْتَرِكَ الِاسْمَانِ فِي الْفِعْلِ، فَالْحَرَكَةُ الْأَخِيرَةُ تُبَيِّنُ الْمُرَادَ.')}</p>
    </div>
    <p class="step-label">${T('1. Ḍamma : « et »','١. الضَّمَّةُ: وَاوُ الْعَطْفِ')}</p>
    ${SENT([['جَاءَ',null,'fiil','فِعْلٌ'],['الْأَمِيرُ',null,'raf',FA],['وَالْجَيْشُ',null,'mar',AF]],'Le prince et l’armée sont venus.')}
    <p class="step-label">${T('2. Fatḥa : « avec »','٢. الْفَتْحَةُ: وَاوُ الْمَعِيَّةِ')}</p>
    ${SENT([['جَاءَ',null,'fiil','فِعْلٌ'],['الْأَمِيرُ',null,'raf',FA],['وَالْجَيْشَ',null,'muq',MM]],'Le prince est venu avec l’armée.')}
    ${CARDS([['وَالْجَيْشُ',null,AT('raf','damma')],['وَالْجَيْشَ',null,PM('fatha')]])}
    <div class="card"><p style="margin:0">${T(`Dans la première, on compte deux arrivées : ${ar('الْجَيْشُ')} prend le ${ar('رَفْعٌ')} de ${ar('الْأَمِيرُ')}. Dans la seconde, on raconte la venue du prince, et l’armée l’accompagne.`,'فِي الْأُولَى جَاءَ الْأَمِيرُ وَجَاءَ الْجَيْشُ، فَاشْتَرَكَا فِي الرَّفْعِ. وَفِي الثَّانِيَةِ الْحَدِيثُ عَنِ الْأَمِيرِ، وَالْجَيْشُ مُصَاحِبٌ لَهُ.')}</p></div>
    <div class="note">${T(`Le bon indice : un sujet au ${ar('رَفْعٌ')}, puis ${ar('وَ')}, puis un nom au ${ar('نَصْبٌ')}, sans autre mot au ${ar('نَصْبٌ')} auquel le relier. Cet écran complète le livre.`,'وَالدَّلِيلُ: اسْمٌ مَنْصُوبٌ بَعْدَ الْوَاوِ، وَلَيْسَ قَبْلَهَا مَنْصُوبٌ يُعْطَفُ عَلَيْهِ. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('« مَعَ » écrit, ou seulement compris','«مَعَ» مَكْتُوبَةٌ أَوْ مَفْهُومَةٌ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`L’arabe a aussi le mot ${ar('مَعَ')}, « avec ». Le sens est proche, mais la fin du nom change.`,'فِي الْعَرَبِيَّةِ كَلِمَةُ «مَعَ» أَيْضًا. وَالْمَعْنَى مُتَقَارِبٌ، وَلَكِنَّ آخِرَ الِاسْمِ يَخْتَلِفُ.')}</p>
    </div>
    ${SENT([['وَارْكَعُوا','2:43','fiil',FN],['مَعَ','2:43','oth','ظَرْفٌ'],['الرَّاكِعِينَ','2:43','jarr','مُضَافٌ إِلَيْهِ']],'… et inclinez-vous avec ceux qui s’inclinent.')}
    <div class="card"><p style="margin:0">${T(`Quand ${ar('مَعَ')} est écrit, le nom qui suit le complète : il est au ${ar('جَرٌّ')}. Ce n’est pas un ${ar('مَفْعُولٌ مَعَهُ')}. Celui-ci vient toujours après un ${ar('وَ')}, et il est au ${ar('نَصْبٌ')}.`,'إِذَا كُتِبَتْ «مَعَ» فَمَا بَعْدَهَا مُضَافٌ إِلَيْهِ مَجْرُورٌ، وَلَيْسَ مَفْعُولًا مَعَهُ. أَمَّا الْمَفْعُولُ مَعَهُ فَبَعْدَ الْوَاوِ، وَهُوَ مَنْصُوبٌ.')}</p></div>
    <p class="step-label">${T('Les signes de son نَصْبٌ','عَلَامَاتُ نَصْبِهِ')}</p>
    ${CARDS([['وَالْغَنَمَ',null,PM('fatha')],['وَالْبَقَرَاتِ',null,PM('kasra')],['وَالتَّوْأَمَيْنِ',null,PM('ya')]])}
    <div class="note">${T(`Ne te laisse pas tromper par la kasra de ${ar('سِرْتُ وَالْبَقَرَاتِ')}, « j’ai marché avec les vaches » : les pluriels en ${ar('ـَات')} la prennent au ${ar('نَصْبٌ')} (leçon 5). Cet écran complète le livre.`,'وَلَا تَغُرَّنَّكَ كَسْرَةُ «وَالْبَقَرَاتِ»، فَهِيَ عَلَامَةُ النَّصْبِ فِي جَمْعِ الْمُؤَنَّثِ السَّالِمِ. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Les autres وَ','وَاوَاتٌ أُخْرَى')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Dans le Coran, وَ est partout, et il veut rarement dire « avec ». Voici les trois autres que tu croiseras sans cesse.','الْوَاوُ كَثِيرَةٌ فِي الْقُرْآنِ، وَقَلَّمَا تَكُونُ بِمَعْنَى «مَعَ». وَهَذِهِ ثَلَاثٌ أُخْرَى تَكْثُرُ فِيهِ.')}</p>
    </div>
    ${ROWS([['mar',['اذْهَبْ أَنْتَ وَأَخُوكَ','20:42'],'وَاوُ الْعَطْفِ',{fr:'« Va, toi et ton frère. » Le frère part, lui aussi, et de son plein gré. Le و de أَخُو montre le رَفْعٌ : il est relié au sujet.',ar:'أَخُوهُ يَذْهَبُ أَيْضًا، وَهُوَ مَرْفُوعٌ بِالْوَاوِ.'}],
            ['nak',['لَا تَقْرَبُوا الصَّلَاةَ وَأَنْتُمْ سُكَارَىٰ','4:43'],'وَاوُ الْحَالِ',{fr:'« N’approchez pas de la prière alors que vous êtes ivres. » Une phrase entière suit : elle décrit la situation.',ar:'بَعْدَهَا جُمْلَةٌ تُبَيِّنُ الْحَالَ.'}],
            ['zah',['وَالتِّينِ وَالزَّيْتُونِ','95:1'],'وَاوُ الْقَسَمِ',{fr:'« Par le figuier et l’olivier ! » Le premier jure et met le nom au جَرٌّ. Le second relie.',ar:'الْأُولَى لِلْقَسَمِ، وَهِيَ حَرْفُ جَرٍّ، وَالثَّانِيَةُ لِلْعَطْفِ.'}]])}
    <p class="step-label">${T('Le piège : un نَصْبٌ qui ne veut pas dire « avec »','تَنْبِيهٌ: لَيْسَ كُلُّ مَنْصُوبٍ بَعْدَ الْوَاوِ مَفْعُولًا مَعَهُ')}</p>
    ${SENT([['خَلَقَ','67:2','fiil','فِعْلٌ'],['الْمَوْتَ','67:2','nasb','مَفْعُولٌ بِهِ'],['وَالْحَيَاةَ','67:2','mar',AF]],'… Il a créé la mort et la vie…')}
    <div class="note">${T(`${ar('الْحَيَاةَ')} est au ${ar('نَصْبٌ')} parce qu’elle est reliée à ${ar('الْمَوْتَ')}, qui l’est déjà : les deux sont créées. Avant de dire « avec », vérifie toujours si « et » suffit. Cet écran complète le livre.`,'نُصِبَتِ «الْحَيَاةَ» لِأَنَّهَا مَعْطُوفَةٌ عَلَى «الْمَوْتَ». فَابْدَأْ بِالْعَطْفِ: إِنِ اسْتَقَامَ فَهُوَ الْأَصْلُ. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Et dans le Coran ?','وَفِي الْقُرْآنِ؟')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Les savants ne lisent pas tous ces passages de la même façon. Certains y voient un مَفْعُولٌ مَعَهُ, d’autres non.','فِي هَذِهِ الْمَوَاضِعِ أَكْثَرُ مِنْ إِعْرَابٍ عِنْدَ الْعُلَمَاءِ: مِنْهُمْ مَنْ يَجْعَلُهَا مَفْعُولًا مَعَهُ، وَمِنْهُمْ مَنْ يَخْتَارُ غَيْرَهُ.')}</p>
    </div>
    ${ROWS([['far',['فَأَجْمِعُوا أَمْرَكُمْ وَشُرَكَاءَكُمْ','10:71'],'وَشُرَكَاءَكُمْ',{fr:'« Décidez donc de votre affaire, avec vos associés. » Le verbe أَجْمَعَ, « décider », se dit d’une affaire, pas de personnes : « et » passe mal. <b>Autre lecture</b> : un verbe sous-entendu, « et appelez vos associés ».',ar:'«أَجْمَعَ» يُقَالُ لِلْأَمْرِ لَا لِلْأَشْخَاصِ، فَضَعُفَ الْعَطْفُ. <b>وَقِيلَ</b>: مَفْعُولٌ بِهِ لِفِعْلٍ مَحْذُوفٍ، أَيْ: وَادْعُوا شُرَكَاءَكُمْ.'}],
            ['far',['تَبَوَّءُوا الدَّارَ وَالْإِيمَانَ','59:9'],'وَالْإِيمَانَ',{fr:'« Ils se sont installés dans la demeure (Médine), avec la foi. » On n’habite pas la foi comme une maison. <b>Autres lectures</b> : un verbe sous-entendu, « et ont adopté la foi », ou un simple « et », au sens imagé.',ar:'الْإِيمَانُ لَا يُسْكَنُ كَالدَّارِ. <b>وَقِيلَ</b>: مَفْعُولٌ بِهِ لِفِعْلٍ مَحْذُوفٍ، أَيْ: وَاعْتَقَدُوا الْإِيمَانَ، <b>وَقِيلَ</b>: مَعْطُوفٌ عَلَى الْمَجَازِ.'}],
            ['far',['يَا جِبَالُ أَوِّبِي مَعَهُ وَالطَّيْرَ','34:10'],'وَالطَّيْرَ',{fr:'« Ô montagnes, reprenez avec lui (ses louanges), avec les oiseaux. » <b>Autres lectures</b> : « et vous, les oiseaux », relié à l’appel, ou un verbe sous-entendu, « et Nous lui avons soumis les oiseaux ».',ar:'<b>وَقِيلَ</b>: مَعْطُوفٌ عَلَى مَحَلِّ «جِبَالُ»، <b>وَقِيلَ</b>: مَفْعُولٌ بِهِ لِفِعْلٍ مَحْذُوفٍ، أَيْ: وَسَخَّرْنَا لَهُ الطَّيْرَ.'}],
            ['far',['وَذَرْنِي وَالْمُكَذِّبِينَ','73:11'],'وَالْمُكَذِّبِينَ',{fr:'« Laisse-Moi avec ceux qui démentent. » <b>Autre lecture</b> : relié au ي de ذَرْنِي, « laisse-Moi, ainsi que ceux qui démentent ».',ar:'<b>وَقِيلَ</b>: مَعْطُوفٌ عَلَى يَاءِ الْمُتَكَلِّمِ فِي «ذَرْنِي».'}]])}
    <div class="note">${T(`Remarque rassurante : dans toutes ces lectures, le mot est au ${ar('نَصْبٌ')}. Sa fin ne bouge pas ; seule l’explication change. Si un professeur te donne l’autre analyse, elle n’est pas fausse. Cet écran complète le livre.`,'وَالِاسْمُ مَنْصُوبٌ عَلَى كُلِّ هَذِهِ الْأَقْوَالِ، وَإِنَّمَا يَخْتَلِفُ التَّوْجِيهُ. فَلَا تُخَطِّئْ مَنْ أَخَذَ بِالْقَوْلِ الْآخَرِ. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('La méthode : trois questions','الطَّرِيقَةُ: ثَلَاثَةُ أَسْئِلَةٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Tu as maintenant quatre des cinq مَفَاعِيلُ. Le dernier viendra à la leçon 17.','عَرَفْتَ الْآنَ أَرْبَعَةً مِنَ الْمَفَاعِيلِ الْخَمْسَةِ، وَبَقِيَ وَاحِدٌ فِي الدَّرْسِ السَّابِعَ عَشَرَ.')}</p>
    </div>
    <div class="naw">${[['nasb','بِهِ','Qui ? Quoi ?','مَنْ؟ مَاذَا؟'],['nak','فِيهِ','Quand ? Où ?','مَتَى؟ أَيْنَ؟'],['zah','لَهُ','Pourquoi ?','لِمَاذَا؟'],['muq','مَعَهُ','Avec qui ? Avec quoi ?','مَعَ مَنْ؟ مَعَ مَاذَا؟']].map(r=>`<div style="grid-template-columns:1fr 1.3fr"><span class="chip ${r[0]}">${ar('الْمَفْعُولُ '+r[1])}</span><span class="small">${T(r[2],r[3])}</span></div>`).join('')}</div>
    <div class="card" style="margin-top:12px">
      <p style="margin:0 0 8px">${T(`<b>1. Le nom suit-il un ${ar('وَ')}, et est-il au ${ar('نَصْبٌ')} ?</b> Sinon, ce n’est pas lui.`,'<b>١. أَهُوَ اسْمٌ مَنْصُوبٌ بَعْدَ وَاوٍ؟</b> وَإِلَّا فَلَيْسَ مَفْعُولًا مَعَهُ.')}</p>
      <p style="margin:0 0 8px">${T(`<b>2. « Et » suffit-il ?</b> S’il y a avant le ${ar('وَ')} un mot de même fin, et que le sens tient, c’est un ${ar('مَعْطُوفٌ')}.`,'<b>٢. هَلْ يَصِحُّ الْعَطْفُ؟</b> إِنْ كَانَ قَبْلَ الْوَاوِ اسْمٌ مِثْلُهُ فِي الْإِعْرَابِ وَاسْتَقَامَ الْمَعْنَى فَهُوَ مَعْطُوفٌ.')}</p>
      <p style="margin:0">${T(`<b>3. Remplace ${ar('وَ')} par « avec ».</b> Si c’est ce qu’on veut dire, tu tiens le ${ar('مَفْعُولٌ مَعَهُ')}.`,'<b>٣. ضَعْ «مَعَ» مَكَانَ الْوَاوِ.</b> فَإِنْ كَانَ ذَلِكَ هُوَ الْمُرَادَ فَهُوَ مَفْعُولٌ مَعَهُ.')}</p>
    </div>
    <p class="step-label">${T('Appliquée à une phrase (hors Coran)','تَطْبِيقٌ عَلَى جُمْلَةٍ')}</p>
    ${CARDS([['سِرْتُ',null,V(Q('madi','suk'))],['وَ',null,H('fat')],['النَّهْرَ',null,PM('fatha')]])}
    <p class="small muted">${T(`${ar('النَّهْرَ')} suit un ${ar('وَ')} et porte la fatḥa. « Moi et le fleuve avons marché » : impossible. « J’ai marché avec le fleuve à côté » : oui.`,'«النَّهْرَ» مَنْصُوبٌ بَعْدَ الْوَاوِ، وَلَا يَصِحُّ الْعَطْفُ لِأَنَّ النَّهْرَ لَا يَسِيرُ، فَالْمَعْنَى: مَعَ النَّهْرِ.')}</p>${REPLAY()}`
];

/* ---------- 3. Laboratoire ----------
   Atelier 1, phrases d'école : z = place du compagnon ; s = sa sorte ; g = signe de son نَصْبٌ.
   Atelier 2 : quel وَ ? n = place du mot qui porte le وَ ; r = valeur de ce وَ. */
const LAB = [
  {k:'tap', ref:null, words:['سِرْتُ','صَبَاحًا','وَالنَّهْرَ'], z:2, s:'klaf', g:'fatha', fr:'« J’ai marché, le matin, le long du fleuve. » صَبَاحًا dit quand : c’est un ظَرْفٌ. Le fleuve, lui, ne marche pas.', arr:'«صَبَاحًا» ظَرْفُ زَمَانٍ، وَالنَّهْرُ لَا يَسِيرُ.'},
  {k:'tap', ref:null, words:['عُدْتُ','إِلَى','الْقَرْيَةِ','وَالْغَنَمَ'], z:3, s:'ksaf', g:'fatha', fr:'« Je suis revenu au village avec les moutons. » Ils reviennent aussi, sans l’avoir décidé. Le nom n’est pas relié à الْقَرْيَةِ : il porte une fatḥa, pas une kasra.', arr:'رَجَعَتِ الْغَنَمُ بِلَا قَصْدٍ. وَلَيْسَتْ مَعْطُوفَةً عَلَى «الْقَرْيَةِ» لِأَنَّهَا مَنْصُوبَةٌ.'},
  {k:'tap', ref:null, words:['ذَاكَرْتُ','وَالْمِصْبَاحَ','لَيْلًا'], z:1, s:'klaf', g:'fatha', fr:'« J’ai révisé de nuit, à la lumière de la lampe. » La lampe éclaire, elle ne révise pas.', arr:'الْمِصْبَاحُ لَا يُذَاكِرُ، وَ«لَيْلًا» ظَرْفُ زَمَانٍ.'},
  {k:'tap', ref:null, words:['سَافَرْتُ','وَالرَّضِيعَ','إِلَى','مَكَّةَ'], z:1, s:'ksaf', g:'fatha', fr:'« J’ai voyagé jusqu’à La Mecque avec le nourrisson. » Il voyage, mais n’a rien décidé.', arr:'سَافَرَ الرَّضِيعُ بِلَا قَصْدٍ.'},
  {k:'tap', ref:null, words:['مَشَيْتُ','وَالْجِدَارَ','خَوْفًا','مِنَ','السُّقُوطِ'], z:1, s:'klaf', g:'fatha', fr:'« J’ai marché le long du mur, par peur de tomber. » خَوْفًا répond à « pourquoi ? » : c’est le مَفْعُولٌ لَهُ de la leçon 15.', arr:'«خَوْفًا» مَفْعُولٌ لَهُ، وَالْجِدَارُ لَا يَمْشِي.'},
  {k:'tap', ref:null, words:['سِرْتُ','وَالْبَقَرَاتِ','نَحْوَ','الْحَقْلِ'], z:1, s:'ksaf', g:'kasra', fr:'« J’ai marché vers le champ avec les vaches. » Pluriel en ـَات : la kasra est ici le signe du نَصْبٌ.', arr:'جَمْعُ مُؤَنَّثٍ سَالِمٌ، فَعَلَامَةُ نَصْبِهِ الْكَسْرَةُ.'},
  {k:'tap', ref:null, words:['اِسْتَيْقَظْتُ','يَوْمَ','الْجُمُعَةِ','وَالْفَجْرَ'], z:3, s:'klaf', g:'fatha', fr:'« Je me suis réveillé, le vendredi, avec l’aube. » يَوْمَ dit quand. L’aube accompagne le réveil : elle ne se réveille pas.', arr:'«يَوْمَ» ظَرْفُ زَمَانٍ، وَالْفَجْرُ لَا يَسْتَيْقِظُ.'},
  {k:'tap', ref:null, words:['سَافَرْتُ','وَالتَّوْأَمَيْنِ','شَهْرًا'], z:1, s:'ksaf', g:'ya', fr:'« J’ai voyagé un mois avec les (bébés) jumeaux. » Un duel : son نَصْبٌ se voit au ي.', arr:'مُثَنًّى، فَعَلَامَةُ نَصْبِهِ الْيَاءُ. وَهُمَا رَضِيعَانِ لَمْ يَقْصِدَا السَّفَرَ.'}
];
const WAWS = [
  {k:'tap', ref:'20:42', words:['اذْهَبْ','أَنْتَ','وَأَخُوكَ'], n:2, r:'watf', fr:'« Va, toi et ton frère. » Deux personnes partent. أَخُو est au رَفْعٌ, signe : le و.', arr:'يَذْهَبَانِ مَعًا، وَ«أَخُو» مَرْفُوعٌ بِالْوَاوِ.'},
  {k:'tap', ref:null, words:['سِرْتُ','وَالْجَبَلَ'], n:1, r:'wmaa', fr:'« J’ai marché le long de la montagne. » La montagne ne marche pas : « et » est impossible.', arr:'الْجَبَلُ لَا يَسِيرُ، فَلَا يَصِحُّ الْعَطْفُ.'},
  {k:'tap', ref:'4:43', words:['لَا','تَقْرَبُوا','الصَّلَاةَ','وَأَنْتُمْ','سُكَارَىٰ'], n:3, r:'whal', fr:'« N’approchez pas de la prière alors que vous êtes ivres. » Après وَ vient une phrase complète, avec ses deux piliers.', arr:'بَعْدَهَا مُبْتَدَأٌ وَخَبَرٌ يُبَيِّنَانِ الْحَالَ.'},
  {k:'tap', ref:'95:1', words:['وَالتِّينِ','وَالزَّيْتُونِ'], n:0, r:'wqas', fr:'« Par le figuier et l’olivier ! » Ce وَ ouvre la sourate : il n’y a rien avant lui à relier. Il jure, et met le nom au جَرٌّ.', arr:'أَقْسَمَ اللَّهُ بِالتِّينِ، وَالْوَاوُ حَرْفُ جَرٍّ.'},
  {k:'tap', ref:'67:2', words:['خَلَقَ','الْمَوْتَ','وَالْحَيَاةَ'], n:2, r:'watf', fr:'« Il a créé la mort et la vie. » Les deux sont créées, et les deux ont la même fin : « et » suffit.', arr:'كِلَاهُمَا مَخْلُوقٌ، وَالثَّانِي يَتْبَعُ الْأَوَّلَ فِي نَصْبِهِ.'},
  {k:'tap', ref:null, words:['جَاءَ','الْأَمِيرُ','وَالْجَيْشَ'], n:2, r:'wmaa', fr:'« Le prince est venu avec l’armée. » Regarde les fins : ḍamma, puis fatḥa. Reliés par « et », les deux noms auraient la même.', arr:'لَوْ كَانَ مَعْطُوفًا لَكَانَ مَرْفُوعًا مِثْلَ «الْأَمِيرُ».'},
  {k:'tap', ref:'12:14', words:['أَكَلَهُ','الذِّئْبُ','وَنَحْنُ','عُصْبَةٌ'], n:2, r:'whal', fr:'« (Si) le loup le dévore alors que nous sommes un groupe solide… » نَحْنُ عُصْبَةٌ est une phrase complète.', arr:'«نَحْنُ عُصْبَةٌ» جُمْلَةٌ تُبَيِّنُ الْحَالَ.'},
  {k:'tap', ref:'92:1', words:['وَاللَّيْلِ','إِذَا','يَغْشَىٰ'], n:0, r:'wqas', fr:'« Par la nuit quand elle enveloppe ! » Le nom est au جَرٌّ : vois sa kasra.', arr:'«اللَّيْلِ» مُقْسَمٌ بِهِ مَجْرُورٌ.'},
  {k:'tap', ref:'75:9', words:['وَجُمِعَ','الشَّمْسُ','وَالْقَمَرُ'], n:2, r:'watf', fr:'« Et que le soleil et la lune seront réunis. » L’idée d’être ensemble vient du verbe جُمِعَ, « être réuni ». Le وَ, lui, relie : deux ḍamma.', arr:'مَعْنَى الِاجْتِمَاعِ مِنَ الْفِعْلِ «جُمِعَ»، وَالْوَاوُ عَاطِفَةٌ.'}
];
const KINDS = ['klaf','ksaf'], WK = ['watf','wmaa','whal','wqas'];
const ASK = [
  {fr:'Question 1 : avec qui, ou avec quoi ? Touche le مَفْعُولٌ مَعَهُ.', ar:'السُّؤَالُ ١: مَعَ مَنْ؟ مَعَ مَاذَا؟ الْمِسِ الْمَفْعُولَ مَعَهُ.'},
  {fr:'Question 2 : ce compagnon fait-il l’action, lui aussi ?', ar:'السُّؤَالُ ٢: هَلْ فَعَلَ الْمُصَاحِبُ الْفِعْلَ أَيْضًا؟'}];
const HINT = [
  {fr:'Il suit toujours un وَ.', ar:'هُوَ بَعْدَ الْوَاوِ دَائِمًا.'},
  {fr:'Peut-il marcher, voyager, revenir… comme celui qui parle ?', ar:'هَلْ يُمْكِنُ أَنْ يَسِيرَ أَوْ يُسَافِرَ أَوْ يَعُودَ مِثْلَ الْمُتَكَلِّمِ؟'}];
const ASK2 = {fr:'Que veut dire le وَ du mot coloré ?', ar:'مَا مَعْنَى الْوَاوِ فِي الْكَلِمَةِ الْمُلَوَّنَةِ؟'};
const HINT2 = {fr:'Regarde ce qui suit وَ : un nom ou une phrase ? Puis compare sa fin avec celle du nom d’avant.', ar:'اُنْظُرْ إِلَى مَا بَعْدَ الْوَاوِ: اسْمٌ أَمْ جُمْلَةٌ؟ ثُمَّ قَارِنْ آخِرَهُ بِآخِرِ مَا قَبْلَهُ.'};
if (saved.lab16){ L16.ui.lab.st = saved.lab16.st || {}; L16.ui.lab.la = saved.lab16.la || {}; }
const keep = d => { saved.lab16 = {st:d.st, la:d.la}; persist(); };
const picker = (n, cur, done, attr) => `<div class="word-pick small5" role="group">${[...Array(n).keys()].map(i=>`<button type="button" ${attr}="${i}" class="${i===cur?'on':''} ${done[i]?'found':''}" aria-label="${T('Exemple','الْمِثَالُ')} ${AN(i+1)}">${AN(i+1)}</button>`).join('')}</div>`;
const count = (o, n) => `<p class="step-label">${T(`${Object.keys(o).length} / ${n} réussis`,`${AN(Object.keys(o).length)} / ${AN(n)}`)}</p>`;
const nextBtn = () => `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l16next="1">${T('Suivant','الْمِثَالُ التَّالِي')}</button></div>`;
const optBtn = (id, a, fr, d) => `<button type="button" data-l16a="${id}" class="${d.bad===id?'wrong':''}"><span lang="ar">${a}</span>${fr?T(`<small>${fr}</small>`,''):''}</button>`;
const ask = (d, hint, q) => `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(hint)}` : L(q)}</p>`;
const msg = w => `<div class="lab-msg">${T(w.fr, w.arr)}</div>`;
const catBtns = (ks, d) => `<div class="signs c2" role="group">${ks.map(k=>optBtn(k, CATS[k].ar, CATS[k].fr, d)).join('')}</div>`;
const catChip = k => `<div style="margin-top:6px"><span class="chip ${CATS[k].col}">${T(CATS[k].fr, CATS[k].ar)}</span></div>`;
const labFind = d => {
  const w = LAB[d.w], full = d.n===2;
  const cls = i => d.n>0 && i===w.z ? 'on muq' : d.bad===String(i) ? 'wrong' : '';
  return `${picker(LAB.length, d.w, d.st, 'data-l16w')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" data-l16t="${i}" class="${cls(i)}" ${d.n>0?'disabled':''}>${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${full ? `${catChip(w.s)}<span class="formule" lang="ar" dir="rtl">${phrase(PM(w.g))}</span>${msg(w)}` : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT[d.n], ASK[d.n])}${d.n===1 ? catBtns(KINDS, d) : ''}`}
    ${count(d.st, LAB.length)}`;
};
const labWaw = d => {
  const w = WAWS[d.x], full = d.n===1;
  return `${picker(WAWS.length, d.x, d.la, 'data-l16x')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,j)=>`<button type="button" lang="ar" disabled class="${j===w.n?`on ${full?CATS[w.r].col:'oth'}`:''}">${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${full ? `${catChip(w.r)}${msg(w)}` : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT2, ASK2)}${catBtns(WK, d)}`}
    ${count(d.la, WAWS.length)}`;
};
L16.renderLab = () => {
  const d = L16.ui.lab;
  return `
    <p class="kicker">${T('Étape 3 · « Et » ou « avec »','الْخُطْوَةُ ٣ · مَعَانِي الْوَاوِ')}</p>
    <h1>${d.m ? T('Quel وَ est-ce ?','أَيُّ وَاوٍ هَذِهِ؟') : T('Trouve le compagnon','اِبْحَثْ عَنِ الْمُصَاحِبِ')}</h1>
    <div class="lab-tabs" role="group">${[T('Avec qui ?','مَعَ مَنْ؟'), T('Quel وَ ?','أَيُّ وَاوٍ؟')].map((x,i)=>`<button type="button" class="ghost ${d.m===i?'on':''}" aria-pressed="${d.m===i}" data-l16m="${i}">${x}</button>`).join('')}</div>
    <div class="prof">${PROF()}<p>${d.m ? T('Des passages du Coran, et trois phrases d’école. Le même وَ peut relier, accompagner, décrire ou jurer. À toi de le dire.','آيَاتٌ وَثَلَاثُ جُمَلٍ مِنْ غَيْرِ الْقُرْآنِ. الْوَاوُ وَاحِدَةٌ فِي اللَّفْظِ، وَمَعَانِيهَا مُخْتَلِفَةٌ.')
      : T('Ces phrases d’école sont hors Coran. Trouve le nom qui accompagne l’action, puis dis si ce compagnon agit.','هَذِهِ جُمَلٌ تَعْلِيمِيَّةٌ مِنْ غَيْرِ الْقُرْآنِ. اِبْحَثْ عَنِ الْمَفْعُولِ مَعَهُ، ثُمَّ حَدِّدْ نَوْعَهُ.')}</p></div>
    ${d.m ? labWaw(d) : labFind(d)}`;
};
L16.onClick = e => {
  const d = L16.ui.lab, hit = k => { const b = e.target.closest(`[data-l16${k}]`); return b && b.dataset['l16'+k]; };
  const go = o => { Object.assign(d, {n:0, bad:null}, o); render(); return true; };
  const next = (n, cur, done) => { const left = [...Array(n).keys()].map(k=>(cur+1+k)%n); return left.find(k=>!done[k]) ?? left[0]; };
  const m = hit('m'), pw = hit('w'), px = hit('x');
  if (m) return go({m:+m});
  if (pw) return go({w:+pw});
  if (px) return go({x:+px});
  if (hit('next')) return go(d.m ? {x:next(WAWS.length, d.x, d.la)} : {w:next(LAB.length, d.w, d.st)});
  const v = hit('t') || hit('a'); if (!v) return false;
  const w = d.m ? WAWS[d.x] : LAB[d.w];
  if (v === (d.m ? [w.r] : [String(w.z), w.s])[d.n]){
    d.n++; d.bad = null;
    if (!d.m && d.n===2){ d.st[d.w] = 1; keep(d); }
    if (d.m && d.n===1){ d.la[d.x] = 1; keep(d); }
  } else d.bad = v;
  render(true); return true;
};

/* ---------- 4. Versets ---------- */
L16.exTitle = {fr:'Chaque وَ a son sens', ar:'لِكُلِّ وَاوٍ مَعْنًى'};
L16.exProf = {fr:'Les huit premiers passages montrent les autres وَ, et le mot مَعَ. Les quatre derniers sont ceux où l’on parle de مَفْعُولٌ مَعَهُ : touche le mot pour voir aussi l’autre lecture.',
              ar:'فِي الْمَوَاضِعِ الثَّمَانِيَةِ الْأُولَى وَاوَاتٌ أُخْرَى وَكَلِمَةُ «مَعَ». وَفِي الْأَرْبَعَةِ الْأَخِيرَةِ مَا قِيلَ إِنَّهُ مَفْعُولٌ مَعَهُ، مَعَ ذِكْرِ الْقَوْلِ الْآخَرِ.'};
L16.exLegend = () => `<div class="legend">${['fiil','fail','mafb','matf','mfmd','reste'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …]) */
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', note); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], x[2]));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
const CACHE = p => [`Son sujet est caché : ${p}.`, `وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «${p}».`];
const WAW = ['ـو', FX('suk'), ['Il est à l’intérieur du verbe.','وَهِيَ وَاوُ الْجَمَاعَةِ.']];
const ET = ['Il relie : « et ».','وَهِيَ وَاوُ الْعَطْفِ.'], ALORS = ['Il décrit la situation : « alors que ».','وَهِيَ وَاوُ الْحَالِ.'];
const AVEC = ['Dans cette lecture, il veut dire « avec ».','وَهِيَ وَاوُ الْمَعِيَّةِ عَلَى هَذَا الْقَوْلِ.'];
L16.verses = [
  {ref:'20:42', tr:'Va, toi et ton frère…', words:[
    M('اذْهَبْ', V(Q('amr','suk')), CACHE('أَنْتَ')),
    M('أَنْتَ', O(X('tkd','raf','fat')), ['Il redit le sujet caché, pour pouvoir lui relier un autre nom.','لِلضَّمِيرِ الْمُسْتَتِرِ.']),
    M('وَأَخُوكَ', [['وَ',H('fat'),ET],['أَخُو',AT('raf','waw'),['Le frère part aussi : il prend le رَفْعٌ du sujet.','عَلَى الْفَاعِلِ الْمُسْتَتِرِ.']],['كَ',MDX('fat')]])]},
  {ref:'110:1', tr:'Quand vient le secours d’Allah ainsi que la victoire,', words:[
    M('إِذَا', O(X('zar','nasb','suk'))),
    M('جَاءَ', V(Q('madi','fat'))),
    M('نَصْرُ', FU('damma'), ['Qu’est-ce qui vient ? Le secours.','وَهُوَ الَّذِي جَاءَ.']),
    M('اللَّهِ', MDF('kasra')),
    M('وَالْفَتْحُ', [['وَ',H('fat'),ET],['الْفَتْحُ',AT('raf','damma'),['La victoire vient, elle aussi. Même fin que نَصْرُ.','عَلَى «نَصْرُ».']]])]},
  {ref:'75:9', tr:'et que le soleil et la lune seront réunis,', words:[
    M('وَجُمِعَ', [['وَ',H('fat'),ET],['جُمِعَ',V(Q('madip','fat'))]]),
    M('الشَّمْسُ', O(U('naib','raf','damma'))),
    M('وَالْقَمَرُ', [['وَ',H('fat'),['« Et ». L’idée d’être ensemble vient du verbe, pas de lui.','وَهِيَ وَاوُ الْعَطْفِ، وَمَعْنَى الِاجْتِمَاعِ مِنَ الْفِعْلِ.']],['الْقَمَرُ',AT('raf','damma'),['Même fin que الشَّمْسُ.','عَلَى «الشَّمْسُ».']]])]},
  {ref:'67:2', tr:'… Il a créé la mort et la vie…', words:[
    M('خَلَقَ', V(Q('madi','fat')), CACHE('هُوَ')),
    M('الْمَوْتَ', MU('fatha'), ['Créer quoi ? La mort.','وَهُوَ جَوَابُ «مَاذَا؟».']),
    M('وَالْحَيَاةَ', [['وَ',H('fat'),ET],['الْحَيَاةَ',AT('nasb','fatha'),['Un نَصْبٌ après وَ, mais « et » suffit : la vie est créée, elle aussi.','عَلَى «الْمَوْتَ»، وَلَيْسَ مَفْعُولًا مَعَهُ.']]])]},
  {ref:'2:43', tr:'… et inclinez-vous avec ceux qui s’inclinent.', words:[
    M('وَارْكَعُوا', [['وَ',H('fat'),ET],['ارْكَعُوا',V(Q('amr','nn'))],WAW]),
    M('مَعَ', O(U('zam','nasb','fatha')), ['Le mot « avec » lui-même. Certains le rangent parmi les prépositions.','وَمِنْهُمْ مَنْ يَجْعَلُهُ حَرْفَ جَرٍّ.']),
    M('الرَّاكِعِينَ', MDF('ya'), ['Après مَعَ écrit, le nom est au جَرٌّ : ce n’est pas un مَفْعُولٌ مَعَهُ.','وَلَيْسَ مَفْعُولًا مَعَهُ.'])]},
  {ref:'4:43', tr:'… n’approchez pas de la prière alors que vous êtes ivres…', words:[
    M('لَا', H('suk'), ['Il interdit, et met le verbe au جَزْمٌ.','وَهِيَ نَاهِيَةٌ جَازِمَةٌ.']),
    M('تَقْرَبُوا', [['تَقْرَبُوا',V(U('mud','jazm','nonun'))],WAW]),
    M('الصَّلَاةَ', MU('fatha'), ['Ne pas approcher de quoi ? De la prière.','وَهُوَ جَوَابُ «مَاذَا؟».']),
    M('وَأَنْتُمْ', [['وَ',H('fat'),ALORS],['أَنْتُمْ',O(X('mub','raf','suk'))]]),
    M('سُكَارَىٰ', O(U('khab','raf','dammaq')), ['La petite phrase entière dit dans quel état. Ce sera la leçon 18.','وَالْجُمْلَةُ فِي مَحَلِّ نَصْبٍ حَالٌ.'])]},
  {ref:'12:14', tr:'… le loup le dévore alors que nous sommes un groupe solide…', words:[
    M('أَكَلَهُ', [['أَكَلَ',V(Q('madi','fat'))],['هُ',MX('dam'),['Dévorer qui ? Lui, Joseph.','وَهُوَ يُوسُفُ.']]]),
    M('الذِّئْبُ', FU('damma')),
    M('وَنَحْنُ', [['وَ',H('fat'),ALORS],['نَحْنُ',O(X('mub','raf','dam'))]]),
    M('عُصْبَةٌ', O(U('khab','raf','damma')), ['نَحْنُ عُصْبَةٌ est une phrase : ce وَ ne peut pas vouloir dire « avec ».','وَالْجُمْلَةُ فِي مَحَلِّ نَصْبٍ حَالٌ.'])]},
  {ref:'95:1', tr:'Par le figuier et l’olivier !', words:[
    M('وَالتِّينِ', [['وَ',H('fat'),['Il jure : « par… ! » C’est une préposition.','وَهِيَ وَاوُ الْقَسَمِ، حَرْفُ جَرٍّ.']],['التِّينِ',MJ('kasra')]]),
    M('وَالزَّيْتُونِ', [['وَ',H('fat'),ET],['الزَّيْتُونِ',AT('jarr','kasra'),['Même fin que التِّينِ.','عَلَى «التِّينِ».']]])]},
  {ref:'10:71', tr:'… décidez donc de votre affaire, avec vos associés…', words:[
    M('فَأَجْمِعُوا', [['فَ',H('fat')],['أَجْمِعُوا',V(Q('amr','nn'))],WAW]),
    M('أَمْرَكُمْ', [['أَمْرَ',MU('fatha'),['Décider de quoi ? De votre affaire.','وَهُوَ جَوَابُ «مَاذَا؟».']],['كُمْ',MDX('suk')]]),
    M('وَشُرَكَاءَكُمْ', [['وَ',H('fat'),AVEC],['شُرَكَاءَ',PD('fatha'),['On « décide » une affaire, pas des personnes. <b>Autre lecture</b> : complément d’un verbe sous-entendu, « et appelez vos associés ».','<b>وَقِيلَ</b>: مَفْعُولٌ بِهِ لِفِعْلٍ مَحْذُوفٍ تَقْدِيرُهُ «ادْعُوا».']],['كُمْ',MDX('suk')]])]},
  {ref:'59:9', tr:'… ils se sont installés dans la demeure (Médine), avec la foi…', words:[
    M('تَبَوَّءُوا', [['تَبَوَّءُ',V(Q('madi','dam'))],['وا',FX('suk'),['« Ils » : les Ansâr.','وَهِيَ وَاوُ الْجَمَاعَةِ.']]]),
    M('الدَّارَ', MU('fatha'), ['S’installer dans quoi ? La demeure.','وَهُوَ جَوَابُ «مَاذَا؟».']),
    M('وَالْإِيمَانَ', [['وَ',H('fat'),AVEC],['الْإِيمَانَ',PD('fatha'),['<b>Autres lectures</b> : complément d’un verbe sous-entendu, « et ont adopté la foi », ou relié à الدَّارَ par « et », au sens imagé.','<b>وَقِيلَ</b>: مَفْعُولٌ بِهِ لِفِعْلٍ مَحْذُوفٍ، <b>وَقِيلَ</b>: مَعْطُوفٌ عَلَى «الدَّارَ».']]])]},
  {ref:'34:10', tr:'… Ô montagnes, reprenez avec lui (ses louanges), avec les oiseaux…', words:[
    M('يَا', H('suk'), ['Il appelle.','وَهِيَ حَرْفُ نِدَاءٍ.']),
    M('جِبَالُ', O(X('mnd','nasb','dam')), ['L’appel sera la leçon 21.','وَسَيَأْتِي بَابُ الْمُنَادَى.']),
    M('أَوِّبِي', [['أَوِّبِي',V(Q('amr','nn'))],['ـي',FX('suk'),['Il est à l’intérieur du verbe.','وَهِيَ يَاءُ الْمُخَاطَبَةِ.']]]),
    M('مَعَهُ', [['مَعَ',O(U('zam','nasb','fatha')),['Ici, « avec » est écrit.','وَهِيَ مَكْتُوبَةٌ هُنَا.']],['هُ',MDX('dam')]]),
    M('وَالطَّيْرَ', [['وَ',H('fat'),AVEC],['الطَّيْرَ',PD('fatha'),['<b>Autres lectures</b> : relié à جِبَالُ, dont la position est le نَصْبٌ, ou complément d’un verbe sous-entendu.','<b>وَقِيلَ</b>: مَعْطُوفٌ عَلَى مَحَلِّ «جِبَالُ»، <b>وَقِيلَ</b>: مَفْعُولٌ بِهِ لِفِعْلٍ مَحْذُوفٍ.']]])]},
  {ref:'73:11', tr:'Laisse-Moi avec ceux qui démentent…', words:[
    M('وَذَرْنِي', [['وَ',H('fat'),ET],['ذَرْ',V(Q('amr','suk')),CACHE('أَنْتَ')],['نِـ',H('kas'),['Il protège la fin du verbe devant le ي.','وَهِيَ نُونُ الْوِقَايَةِ.']],['ـي',MX('suk'),['Laisser qui ? « Moi ».','وَهِيَ يَاءُ الْمُتَكَلِّمِ.']]]),
    M('وَالْمُكَذِّبِينَ', [['وَ',H('fat'),AVEC],['الْمُكَذِّبِينَ',PD('ya'),['<b>Autre lecture</b> : relié par « et » au pronom ي. Le نَصْبٌ est le même.','<b>وَقِيلَ</b>: مَعْطُوفٌ عَلَى يَاءِ الْمُتَكَلِّمِ.']]])]}
];

/* ---------- 5. Exercices ---------- */
const C16 = (set,ref,pre,hl,post,a,fr,arr) => ({k:'choice', set, ref, pre, hl, post, a, why:{fr,ar:arr}});
const T16 = (ref, words, a, qf, qa, wf, wa) => ({k:'tap', ref, words, a, q:{fr:qf, ar:qa}, why:{fr:wf, ar:wa}});
/* La bonne réponse en premier : l'ordre est mélangé à l'affichage. */
const S16 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w16 = t => `<span class="ar" lang="ar" dir="rtl">${t}</span>`;
const TAPM = ['Touche le <b>مَفْعُولٌ مَعَهُ</b>.','الْمِسِ <b>الْمَفْعُولَ مَعَهُ</b>.'];
L16.Q = [
  C16('wrole',null,'سِرْتُ وَ','النَّهْرَ','','mfm','« J’ai marché le long du fleuve. » Le fleuve ne marche pas : وَ veut dire « avec ».','النَّهْرُ لَا يَسِيرُ، فَالْوَاوُ بِمَعْنَى «مَعَ».'),
  C16('wrole','20:42','اذْهَبْ أَنْتَ وَ','أَخُوكَ',' بِآيَاتِي','matf','« Va, toi et ton frère, avec Mes signes. » Il part aussi, et il est au رَفْعٌ : il est relié au sujet.','مَعْطُوفٌ مَرْفُوعٌ بِالْوَاوِ.'),
  C16('wrole','2:43','وَارْكَعُوا مَعَ ','الرَّاكِعِينَ','','mdfi','« Et inclinez-vous avec ceux qui s’inclinent. » مَعَ est écrit : le nom qui le complète est au جَرٌّ.','بَعْدَ «مَعَ» الْمَكْتُوبَةِ مُضَافٌ إِلَيْهِ.'),
  C16('wrole','67:2','خَلَقَ الْمَوْتَ وَ','الْحَيَاةَ','','matf','« Il a créé la mort et la vie. » Les deux sont créées : « et » suffit.','مَعْطُوفٌ عَلَى «الْمَوْتَ».'),
  C16('wrole','67:2','خَلَقَ ','الْمَوْتَ',' وَالْحَيَاةَ','mafb','« Il a créé la mort… » Créer quoi ?','جَوَابُ «مَاذَا؟»: مَفْعُولٌ بِهِ.'),
  C16('wrole',null,'سَافَرْتُ وَ','الرَّضِيعَ','','mfm','« J’ai voyagé avec le nourrisson. » Il est au نَصْبٌ, et aucun mot au نَصْبٌ ne le précède.','مَنْصُوبٌ بَعْدَ وَاوِ الْمَعِيَّةِ.'),
  C16('wrole','9:119','وَكُونُوا مَعَ ','الصَّادِقِينَ','','mdfi','« Et soyez avec les véridiques. » Le sens est « avec », mais il vient du mot مَعَ, pas d’un وَ.','مُضَافٌ إِلَيْهِ مَجْرُورٌ بِالْيَاءِ.'),
  C16('wrole',null,'جَاءَ الْأَمِيرُ وَ','الْجَيْشُ','','matf','Ḍamma des deux côtés : « le prince et l’armée sont venus ».','اشْتَرَكَا فِي الْمَجِيءِ وَفِي الرَّفْعِ.'),
  C16('wrole',null,'جَاءَ الْأَمِيرُ وَ','الْجَيْشَ','','mfm','Ḍamma puis fatḥa : « le prince est venu avec l’armée ».','نُصِبَ وَمَا قَبْلَهُ مَرْفُوعٌ، فَلَيْسَ مَعْطُوفًا.'),
  C16('wrole','75:9','وَجُمِعَ الشَّمْسُ وَ','الْقَمَرُ','','matf','« Et que le soleil et la lune seront réunis. » Deux ḍamma : les deux noms sont reliés.','مَعْطُوفٌ عَلَى «الشَّمْسُ».'),
  C16('wrole','2:43','وَأَقِيمُوا ','الصَّلَاةَ',' وَآتُوا الزَّكَاةَ','mafb','« Et accomplissez la prière, et donnez la zakât. » Accomplir quoi ? Le وَ qui suit relie deux verbes.','جَوَابُ «مَاذَا؟»: مَفْعُولٌ بِهِ.'),
  C16('wwaw','4:43','لَا تَقْرَبُوا الصَّلَاةَ ','وَ','أَنْتُمْ سُكَارَىٰ','whal','« … alors que vous êtes ivres. » Une phrase complète suit.','بَعْدَهَا جُمْلَةٌ تُبَيِّنُ الْحَالَ.'),
  C16('wwaw','95:1','','وَ','التِّينِ وَالزَّيْتُونِ','wqas','« Par le figuier et l’olivier ! » Rien avant lui, un nom au جَرٌّ après lui : c’est un serment.','حَرْفُ قَسَمٍ وَجَرٍّ.'),
  C16('wwaw','110:1','إِذَا جَاءَ نَصْرُ اللَّهِ ','وَ','الْفَتْحُ','watf','« Quand vient le secours d’Allah, et la victoire. » La victoire vient aussi : même ḍamma que نَصْرُ.','«الْفَتْحُ» مَعْطُوفٌ عَلَى «نَصْرُ».'),
  C16('wwaw',null,'مَشَيْتُ ','وَ','الْجِدَارَ','wmaa','« J’ai marché le long du mur. » Un mur ne marche pas.','الْجِدَارُ لَا يَمْشِي، فَالْوَاوُ لِلْمَعِيَّةِ.'),
  C16('wwaw','12:14','لَئِنْ أَكَلَهُ الذِّئْبُ ','وَ','نَحْنُ عُصْبَةٌ','whal','« Si le loup le dévore alors que nous sommes un groupe solide… » نَحْنُ عُصْبَةٌ a ses deux piliers.','بَعْدَهَا مُبْتَدَأٌ وَخَبَرٌ.'),
  C16('wwaw','93:1','','وَ','الضُّحَىٰ','wqas','« Par le jour montant ! » La sourate s’ouvre sur un serment.','أَقْسَمَ اللَّهُ بِالضُّحَى.'),
  C16('wwaw','78:38','يَوْمَ يَقُومُ الرُّوحُ ','وَ','الْمَلَائِكَةُ صَفًّا','watf','« Le jour où l’Esprit et les anges se tiendront en rang. » Tous se tiennent debout : deux ḍamma.','«الْمَلَائِكَةُ» مَعْطُوفٌ عَلَى «الرُّوحُ».'),
  C16('wwaw',null,'عُدْتُ إِلَى الْقَرْيَةِ ','وَ','الْغَنَمَ','wmaa','« Je suis revenu au village avec les moutons. » Avec « et », on aurait une kasra comme الْقَرْيَةِ, et un sens étrange.','لَوْ كَانَتْ عَاطِفَةً لَجُرَّ مَا بَعْدَهَا.'),
  C16('wkind',null,'اِسْتَيْقَظْتُ وَ','الْفَجْرَ','','klaf','« Je me suis réveillé avec l’aube. » L’aube est là, elle ne se réveille pas.','الْفَجْرُ لَا يَسْتَيْقِظُ.'),
  C16('wkind',null,'سِرْتُ وَ','الْبَقَرَاتِ',' نَحْوَ الْحَقْلِ','ksaf','« J’ai marché vers le champ avec les vaches. » Elles marchent, sans avoir choisi d’y aller.','تَسِيرُ الْبَقَرَاتُ بِلَا قَصْدٍ.'),
  C16('wkind',null,'ذَاكَرْتُ وَ','الْمِصْبَاحَ','','klaf','« J’ai révisé à la lumière de la lampe. » La lampe ne révise pas.','الْمِصْبَاحُ لَا يُذَاكِرُ.'),
  C16('wkind',null,'سَافَرْتُ وَ','الرَّضِيعَ',' إِلَى مَكَّةَ','ksaf','« J’ai voyagé jusqu’à La Mecque avec le nourrisson. » Il fait le voyage, sans l’avoir décidé.','يُسَافِرُ الرَّضِيعُ بِلَا قَصْدٍ.'),
  T16(null,['مَشَيْتُ','وَالْجِدَارَ','خَوْفًا','مِنَ','السُّقُوطِ'],1,...TAPM,'« J’ai marché le long du mur, par peur de tomber. » خَوْفًا dit pourquoi : c’est un مَفْعُولٌ لَهُ.','«الْجِدَارَ» مَفْعُولٌ مَعَهُ، وَ«خَوْفًا» مَفْعُولٌ لَهُ.'),
  T16(null,['سِرْتُ','صَبَاحًا','وَالنَّهْرَ'],2,...TAPM,'« J’ai marché, le matin, le long du fleuve. » صَبَاحًا dit quand : c’est un مَفْعُولٌ فِيهِ.','«صَبَاحًا» مَفْعُولٌ فِيهِ، وَ«النَّهْرَ» مَفْعُولٌ مَعَهُ.'),
  T16('110:1',['إِذَا','جَاءَ','نَصْرُ','اللَّهِ','وَالْفَتْحُ'],4,'Touche le mot relié par « et » : le <b>مَعْطُوفٌ</b>.','الْمِسِ <b>الْمَعْطُوفَ</b>.','« … et la victoire. » Il est relié à نَصْرُ, dont il partage la ḍamma.','«الْفَتْحُ» مَعْطُوفٌ عَلَى «نَصْرُ».'),
  S16(null,`Pourquoi ne peut-on pas comprendre « le fleuve et moi avons marché » dans ${w16('سِرْتُ وَالنَّهْرَ')} ?`,'لِمَاذَا لَا يَصِحُّ الْعَطْفُ فِي «سِرْتُ وَالنَّهْرَ»؟',
    [['النَّهْرُ لَا يَسِيرُ','un fleuve ne marche pas',''],['النَّهْرُ مَجْرُورٌ','le nom est au جَرٌّ',''],['سَبَقَتْهُ «مَعَ»','مَعَ est écrit avant lui','']],'Pour relier deux noms par « et », il faut que tous les deux fassent l’action.','الْعَطْفُ يَقْتَضِي أَنْ يَشْتَرِكَا فِي الْفِعْلِ.'),
  S16(null,`Quelle est la formule de ${w16('الْبَقَرَاتِ')} dans ${w16('سِرْتُ وَالْبَقَرَاتِ')} ?`,'مَا إِعْرَابُ «الْبَقَرَاتِ» فِي «سِرْتُ وَالْبَقَرَاتِ»؟',
    [[phrase(PM('kasra')),'',''],[phrase(MDF('kasra')),'',''],[phrase(MJ('kasra')),'','']],'La kasra est ici le signe du نَصْبٌ : c’est un pluriel féminin en ـَات.','جَمْعُ مُؤَنَّثٍ سَالِمٌ يُنْصَبُ بِالْكَسْرَةِ.'),
  S16('10:71',`Dans ${w16('فَأَجْمِعُوا أَمْرَكُمْ وَشُرَكَاءَكُمْ')}, pourquoi beaucoup ne relient-ils pas ${w16('شُرَكَاءَ')} à ${w16('أَمْرَ')} par un simple « et » ?`,'لِمَاذَا لَمْ يَجْعَلْ كَثِيرٌ مِنَ النُّحَاةِ «شُرَكَاءَ» مَعْطُوفًا عَلَى «أَمْرَ»؟',
    [['«أَجْمَعَ» يُقَالُ لِلْأَمْرِ لَا لِلْأَشْخَاصِ','ce verbe, « décider », se dit d’une affaire, pas de personnes',''],['«شُرَكَاءَ» مَرْفُوعٌ','شُرَكَاءَ est au رَفْعٌ',''],['الْوَاوُ لِلْقَسَمِ','le وَ sert à jurer','']],'On lit alors « avec vos associés », ou bien on sous-entend un verbe : « et appelez vos associés ». Les deux lectures existent.','فَهُوَ مَفْعُولٌ مَعَهُ، أَوْ مَفْعُولٌ بِهِ لِفِعْلٍ مَحْذُوفٍ. وَالْقَوْلَانِ مَعْرُوفَانِ.'),
  S16('59:9',`On lit parfois ${w16('الْإِيمَانَ')} comme ${w16('مَفْعُولٌ مَعَهُ')} dans ${w16('تَبَوَّءُوا الدَّارَ وَالْإِيمَانَ')}. Quel est alors le sens ?`,'عَلَى الْقَوْلِ بِأَنَّ «الْإِيمَانَ» مَفْعُولٌ مَعَهُ، مَا الْمَعْنَى؟',
    [['سَكَنُوا الدَّارَ مَعَ الْإِيمَانِ','ils se sont installés dans la demeure, avec la foi',''],['سَكَنُوا الدَّارَ مِنْ أَجْلِ الْإِيمَانِ','ils s’y sont installés à cause de la foi',''],['أَقْسَمُوا بِالْإِيمَانِ','ils ont juré par la foi','']],'Le وَ vaut « avec ». D’autres sous-entendent un verbe, « et ont adopté la foi », ou relient les deux noms : le mot reste au نَصْبٌ.','الْوَاوُ بِمَعْنَى «مَعَ» عَلَى هَذَا الْقَوْلِ، وَفِي الْآيَةِ أَقْوَالٌ أُخْرَى.'),
  S16('34:10',`${w16('وَالطَّيْرَ')} (34:10) a plusieurs analyses : compagnon, mot relié, complément d’un verbe sous-entendu. Qu’est-ce qui ne change pas ?`,'فِي «وَالطَّيْرَ» أَكْثَرُ مِنْ إِعْرَابٍ، فَمَا الَّذِي لَا يَتَغَيَّرُ؟',
    [['هُوَ مَنْصُوبٌ','il est au نَصْبٌ',''],['هُوَ مَرْفُوعٌ','il est au رَفْعٌ',''],['هُوَ مَجْرُورٌ','il est au جَرٌّ','']],'La fatḥa est là, quelle que soit l’explication qu’on en donne.','الْفَتْحَةُ ثَابِتَةٌ، وَإِنَّمَا اخْتَلَفَ التَّوْجِيهُ.'),
  S16('73:11',`À quoi voit-on le ${w16('نَصْبٌ')} de ${w16('الْمُكَذِّبِينَ')} dans ${w16('وَذَرْنِي وَالْمُكَذِّبِينَ')} ?`,'مَا عَلَامَةُ نَصْبِ «الْمُكَذِّبِينَ» فِي «وَذَرْنِي وَالْمُكَذِّبِينَ»؟',
    [['الْيَاءُ','le ي',''],['الْفَتْحَةُ','la fatḥa',''],['الْكَسْرَةُ','la kasra','']],'C’est un pluriel masculin en ـِينَ. Qu’on lise « avec » ou « et », le signe est le même.','جَمْعُ مُذَكَّرٍ سَالِمٌ يُنْصَبُ بِالْيَاءِ، عَلَى الْقَوْلَيْنِ.'),
  S16('2:43',`Pourquoi ${w16('الرَّاكِعِينَ')} n’est-il pas ${w16('مَفْعُولٌ مَعَهُ')} dans ${w16('وَارْكَعُوا مَعَ الرَّاكِعِينَ')} ?`,'لِمَاذَا لَا يُعْرَبُ «الرَّاكِعِينَ» مَفْعُولًا مَعَهُ؟',
    [['سَبَقَتْهُ «مَعَ» لَا الْوَاوُ','il suit مَعَ, pas un وَ',''],['هُوَ فَاعِلٌ','c’est le sujet du verbe',''],['هُوَ فِعْلٌ','c’est un verbe','']],'Le مَفْعُولٌ مَعَهُ vient toujours après وَ. Après مَعَ, le nom est au جَرٌّ.','الْمَفْعُولُ مَعَهُ لَا يَكُونُ إِلَّا بَعْدَ الْوَاوِ.')
];
L16.ui.quiz = newQuiz(L16.Q.length);

/* ---------- 6. Fiche ---------- */
L16.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="card"><p style="margin:0">${T(`<b>${ar('الْمَفْعُولُ مَعَهُ')}</b> : le nom placé après un ${ar('وَ')} qui veut dire « avec ». Il dit en présence de qui, ou de quoi, l’action se fait. Il est toujours au ${ar('نَصْبٌ')}.`,'<b>الْمَفْعُولُ مَعَهُ</b>: اسْمٌ بَعْدَ وَاوٍ بِمَعْنَى «مَعَ»، يُبَيِّنُ مَنْ وَقَعَ الْفِعْلُ بِمُصَاحَبَتِهِ. وَحُكْمُهُ النَّصْبُ.')}</p></div>
  <p class="step-label">${T('Ses deux sortes (exemples hors Coran)','نَوْعَاهُ')}</p>
  ${ROWS([['mar',['سِرْتُ وَالنَّهْرَ',null],'لَمْ يَفْعَلِ الْفِعْلَ',{fr:'« J’ai marché le long du fleuve. » Le compagnon ne fait pas l’action.',ar:'النَّهْرُ لَا يَسِيرُ.'}],
          ['nak',['سَافَرْتُ وَالرَّضِيعَ',null],'فَعَلَهُ بِلَا قَصْدٍ',{fr:'« J’ai voyagé avec le nourrisson. » Il la fait, sans l’avoir voulu.',ar:'الرَّضِيعُ لَمْ يَقْصِدِ السَّفَرَ.'}]])}
  <p class="step-label">${T('Reconnaître les quatre وَ','الْوَاوَاتُ الْأَرْبَعُ')}</p>
  <div class="tbl-wrap"><table>
    <thead><tr><th>${T('Le وَ','الْوَاوُ')}</th><th>${T('Se traduit','مَعْنَاهَا')}</th><th>${T('Ce qui suit','مَا بَعْدَهَا')}</th><th>${T('Exemple','الْمِثَالُ')}</th></tr></thead>
    <tbody>
      ${[['mar','وَاوُ الْعَطْفِ','« et »','تَجْمَعُ','un nom de même fin que celui d’avant','اسْمٌ يَتْبَعُ مَا قَبْلَهُ',['الْمَوْتَ وَالْحَيَاةَ','67:2']],['muq','وَاوُ الْمَعِيَّةِ','« avec »','بِمَعْنَى «مَعَ»','un nom au نَصْبٌ','اسْمٌ مَنْصُوبٌ',['سِرْتُ وَالنَّهْرَ',null]],['nak','وَاوُ الْحَالِ','« alors que »','تُبَيِّنُ الْحَالَ','une phrase','جُمْلَةٌ',['وَأَنْتُمْ سُكَارَىٰ','4:43']],['zah','وَاوُ الْقَسَمِ','« par… ! »','لِلْقَسَمِ','un nom au جَرٌّ','اسْمٌ مَجْرُورٌ',['وَالتِّينِ','95:1']]]
        .map(r=>`<tr class="${r[0]}"><td class="fam">${ar(r[1])}</td><td>${T(r[2],r[3])}</td><td>${T(r[4],r[5])}</td><td>${ar(r[6][0])} <small>${r[6][1] ? AN(r[6][1]) : T('hors Coran','مِثَالٌ')}</small></td></tr>`).join('')}
    </tbody>
  </table></div>
  <div class="note" style="margin-top:12px">${T(`<b>Dans le Coran</b>, les passages cités pour ce rôle ont aussi une autre analyse : ${ar('وَشُرَكَاءَكُمْ')} (10:71), ${ar('وَالْإِيمَانَ')} (59:9), ${ar('وَالطَّيْرَ')} (34:10), ${ar('وَالْمُكَذِّبِينَ')} (73:11). Dans toutes, le nom est au ${ar('نَصْبٌ')}.`,
                         '<b>فِي الْقُرْآنِ</b>: مَا يُذْكَرُ فِي هَذَا الْبَابِ فِيهِ أَقْوَالٌ أُخْرَى: «وَشُرَكَاءَكُمْ» (١٠:٧١)، وَ«وَالْإِيمَانَ» (٥٩:٩)، وَ«وَالطَّيْرَ» (٣٤:١٠)، وَ«وَالْمُكَذِّبِينَ» (٧٣:١١). وَالِاسْمُ مَنْصُوبٌ عَلَى كُلِّ قَوْلٍ.')}</div>
  <div class="note">${T(`Deux pièges. <b>1.</b> Après ${ar('مَعَ')} écrit, le nom est au ${ar('جَرٌّ')} : ce n’est pas un ${ar('مَفْعُولٌ مَعَهُ')}. <b>2.</b> Un ${ar('نَصْبٌ')} après ${ar('وَ')} ne suffit pas : dans ${ar('خَلَقَ الْمَوْتَ وَالْحَيَاةَ')} (67:2), le second nom est simplement relié au premier.`,
                         'اِنْتَبِهْ: <b>١.</b> مَا بَعْدَ «مَعَ» الْمَكْتُوبَةِ مَجْرُورٌ، وَلَيْسَ مَفْعُولًا مَعَهُ. <b>٢.</b> لَيْسَ كُلُّ مَنْصُوبٍ بَعْدَ الْوَاوِ مَفْعُولًا مَعَهُ، فَـ«الْحَيَاةَ» فِي «خَلَقَ الْمَوْتَ وَالْحَيَاةَ» مَعْطُوفٌ.')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Un nom au نَصْبٌ après وَ : essaie d’abord « et » ; si le sens ou la fin des mots s’y oppose et que « avec » convient, c’est le مَفْعُولٌ مَعَهُ.',
        'اِسْمٌ مَنْصُوبٌ بَعْدَ وَاوٍ: جَرِّبِ الْعَطْفَ أَوَّلًا، فَإِنْ مَنَعَهُ الْمَعْنَى أَوِ الْإِعْرَابُ وَصَحَّتْ «مَعَ» فَهُوَ مَفْعُولٌ مَعَهُ.')}
  </div>
  ${finishBlock(L16)}
  ${nextBlock(16)}`;

registerLesson(L16);
})();
