/* lessons/15-al-maful-lah.js
   Leçon 15 — الْمَفْعُولُ لَهُ (livre p. 24 · PDF p. 41, moitié basse)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre donne : la définition (le nom qui dit la cause de l'action), la question qui le trouve, et trois exemples.
   Le partage motif / but, la nature du mot (مَصْدَرٌ), ses deux allures, la préposition, les sosies
   et les mots à deux analyses sont des ajouts. */
(function(){
const L15 = { id:'l15', idx:14, title:{fr:'Pourquoi ?', ar:'الْمَفْعُولُ لَهُ'}, titleAr:'الْمَفْعُولُ لَهُ',
  labName:{fr:'La raison', ar:'لِمَاذَا؟'},
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{m:0, w:0, n:0, bad:null, st:{}, x:0, la:{}} } };
const {Q, U, X, phrase, line, CARDS} = IRAB;

/* Raccourcis. V verbe ; FX son sujet (pronom) ; MU, MX son complément (nom déclinable, mot figé) ;
   PU raison de l'action (toujours un nom déclinable) ; O : tout autre mot ; H : particule. */
const as = (c, o) => Object.assign({}, o, {c});
const V = o => as('fiil', o);
const FX = b => as('fail', X('fail','raf',b));
const MU = g => as('mafb', U('maf','nasb',g)), MX = b => as('mafb', X('maf','nasb',b));
const PU = g => as('mfl', U('mfl','nasb',g));
const O = o => as('reste', o), H = b => O(Q('harf', b));
const MJ = g => O(U('majr','jarr',g)), PR = b => O(X('pron','jarr',b));
const MDF = g => O(U('mdf','jarr',g)), MDX = b => O(X('mdf','jarr',b));

/* Autres analyses, relevées dans les livres d'iʿrâb (voir docs/sources.md, leçon 15) : [fr, ar], à ajouter à une note avec avec(). */
const AUTRE = {
  hal:['Autre analyse possible : حَالٌ, l’état (leçon 18).','وَيَجُوزُ أَنْ يُعْرَبَ حَالًا.'],
  mut:['Autre analyse possible : مَفْعُولٌ مُطْلَقٌ (leçon 17).','وَيَجُوزُ أَنْ يُعْرَبَ مَفْعُولًا مُطْلَقًا.'],
  deux:['Autres analyses possibles : حَالٌ, l’état (leçon 18), ou مَفْعُولٌ مُطْلَقٌ (leçon 17).','وَيَجُوزُ أَنْ يُعْرَبَ حَالًا أَوْ مَفْعُولًا مُطْلَقًا.'],
  dhal:['Ici, les livres d’analyse se partagent : plusieurs y voient d’abord un حَالٌ, l’état (leçon 18).','وَقَدِ اخْتَلَفَ الْمُعْرِبُونَ فِيهِ، فَمِنْهُمْ مَنْ يُقَدِّمُ إِعْرَابَهُ حَالًا.']
};
const avec = (note, k) => [`${note[0]} ${AUTRE[k][0]}`, `${note[1]} ${AUTRE[k][1]}`];

/* ---------- 1. Carte ---------- */
L15.schema = {
  h1:{fr:'La carte : pourquoi ?', ar:'الْخَرِيطَةُ: الْمَفْعُولُ لَهُ'},
  prof:{fr:'Tu sais dire qui agit, sur qui, quand et où. Il reste une question : pourquoi ? Un seul nom, au نَصْبٌ, suffit pour y répondre.',
        ar:'عَرَفْتَ مَنْ فَعَلَ، وَعَلَى مَنْ وَقَعَ الْفِعْلُ، وَمَتَى وَأَيْنَ. وَبَقِيَ سُؤَالٌ: <b>لِمَاذَا؟</b> وَجَوَابُهُ <b>الْمَفْعُولُ لَهُ</b>.'}
};
L15.tree = N('الْمَفْعُولُ لَهُ','pourquoi ?','nasb',I('Le nom qui donne la raison de l’action. On l’appelle aussi الْمَفْعُولُ لِأَجْلِهِ.','اسْمٌ يُبَيِّنُ سَبَبَ الْفِعْلِ، وَيُسَمَّى أَيْضًا الْمَفْعُولَ لِأَجْلِهِ.'),null,[
  N('كَيْفَ نَعْرِفُهُ؟','comment le trouver','fiil',I('Pose la question : pourquoi l’action a-t-elle été faite ?','نَسْأَلُ: لِمَاذَا فُعِلَ الْفِعْلُ؟'),[['ابْتِغَاءَ مَرْضَاتِ اللَّهِ','2:265']]),
  N('مَعْنَاهُ','deux sortes de raison','zah',I('La raison peut exister avant l’action, ou être visée par elle. Complément au livre.','السَّبَبُ إِمَّا مَوْجُودٌ قَبْلَ الْفِعْلِ، وَإِمَّا مَقْصُودٌ بِهِ. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.'),null,[
    N('دَافِعٌ','ce qui pousse à agir','nak',I('Peur, jalousie, tristesse : le sentiment est là d’abord, l’action suit.','كَالْخَوْفِ وَالْحَسَدِ وَالْحَزَنِ: يُوجَدُ أَوَّلًا، ثُمَّ يَقَعُ الْفِعْلُ.'),[['حَذَرَ الْمَوْتِ','2:19'],['خَشْيَةَ الْإِنْفَاقِ','17:100']]),
    N('غَايَةٌ','ce qu’on cherche à obtenir','mar',I('Le but : on agit pour y arriver.','وَهِيَ مَا يُرَادُ الْوُصُولُ إِلَيْهِ بِالْفِعْلِ.'),[['ابْتِغَاءَ وَجْهِ رَبِّهِمْ','13:22'],['إِلَّا تَخْوِيفًا','17:59']])
  ]),
  N('حُكْمُهُ: النَّصْبُ','son état : le نَصْبٌ','nasb',I('Comme les autres مَفَاعِيلُ. Dans tous les exemples de la leçon, le signe est la fatḥa.','كَسَائِرِ الْمَفَاعِيلِ، وَعَلَامَتُهُ الْفَتْحَةُ فِي أَمْثِلَةِ هَذَا الدَّرْسِ.'),null,[
    N('مُنَوَّنٌ','seul, avec tanwîn',null,I('Le mot n’a pas besoin de suite.','غَيْرُ مُضَافٍ.'),[['حَسَدًا','2:109'],['بَغْيًا','10:90']]),
    N('مُضَافٌ','avec une suite, sans tanwîn',null,I('« Par crainte »… de quoi ? Le mot suivant le complète, au جَرٌّ.','وَمَا بَعْدَهُ مُضَافٌ إِلَيْهِ.'),[['خَشْيَةَ إِمْلَاقٍ','17:31'],['ابْتِغَاءَ الْفِتْنَةِ','3:7']])
  ]),
  N('مَعَ حَرْفِ الْجَرِّ','avec une préposition','jarr',I('La raison peut aussi suivre لِـ, مِنْ ou بِـ. Le nom est alors au جَرٌّ : ce n’est plus un مَفْعُولٌ لَهُ. Complément au livre.','قَدْ يُذْكَرُ السَّبَبُ بَعْدَ اللَّامِ أَوْ «مِنْ» أَوِ الْبَاءِ، فَيَكُونُ مَجْرُورًا. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.'),null,[
    N('مِنْ','à cause de',null,null,[['أَوْلَادَكُمْ مِنْ إِمْلَاقٍ','6:151']]),
    N('اللَّامُ','pour',null,null,[['إِنَّمَا نُطْعِمُكُمْ لِوَجْهِ اللَّهِ','76:9']]),
    N('الْبَاءُ','à cause de',null,null,[['فَبِظُلْمٍ مِنَ الَّذِينَ هَادُوا','4:160']])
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
/* Mots rangés dans une grille de trois colonnes : [mot, sens] */
const GRID = (cells, col) => `<div class="where ${col}">${cells.map((c,i)=>`<span style="--i:${i}"><b lang="ar">${c[0]}</b>${T(`<small>${c[1]}</small>`,'')}</span>`).join('')}</div>`;
/* Ce qui vient d'abord, une flèche, ce qui vient ensuite : [[mot, 'S:V'], couleur, sens fr, sens ar] de chaque côté */
const STEP = (a, b) => { const box = x => `<div class="${x[1]}"><span lang="ar"><b>${x[0][0]}</b></span><small${T('',' dir="rtl"')}>${T(x[2],x[3])}</small></div>`;
  return `<div class="voix" style="margin-bottom:12px"><div class="vx" style="--i:0">${box(a)}<i aria-hidden="true">←</i>${box(b)}</div></div>`; };
const FN = 'فِعْلٌ وَفَاعِلٌ', FA = 'فَاعِلٌ', MA = 'مَفْعُولٌ بِهِ', ML = 'مَفْعُولٌ لَهُ', MI = 'مُضَافٌ إِلَيْهِ', HJ = 'حَرْفُ جَرٍّ', IM = 'اسْمٌ مَجْرُورٌ';
L15.prof = [
  () => `${K2()}
    <h1>${T('Pourquoi ?','لِمَاذَا؟')}</h1>
    <div class="prof">${PROF()}
      <p>${T('En français, il faut souvent plusieurs mots : « <b>par</b> peur », « <b>pour</b> plaire », « <b>à la</b> recherche de ». L’arabe peut le dire avec un seul nom, sans préposition.','عَرَفْتَ الْمَفْعُولَ بِهِ وَالْمَفْعُولَ فِيهِ. وَالْيَوْمَ نَسْأَلُ عَنْ سَبَبِ الْفِعْلِ: لِمَاذَا وَقَعَ؟')}</p>
    </div>
    ${SENT([['يُنْفِقُونَ','2:265','fiil',FN],['أَمْوَالَهُمُ','2:265','nasb',MA],['ابْتِغَاءَ','2:265','zah',ML],['مَرْضَاتِ','2:265','oth',MI],['اللَّهِ','2:265','oth',MI]],'… ils dépensent leurs biens, en recherchant l’agrément d’Allah…')}
    <div class="card"><p style="margin:0">${T(`Dépenser quoi ? ${ar('أَمْوَالَهُمُ')}, leurs biens : tu connais, c’est le ${ar('مَفْعُولٌ بِهِ')}. Dépenser <b>pourquoi</b> ? ${ar('ابْتِغَاءَ')}, par recherche. Ce mot est le <b>${ar('مَفْعُولٌ لَهُ')}</b> : <b>le nom qui donne la raison de l’action</b>. ${ar('لَهُ')} veut dire ici « pour cela ». Tu verras aussi le nom ${ar('مَفْعُولٌ لِأَجْلِهِ')} : c’est la même chose.`,'أَنْفَقُوا مَاذَا؟ أَمْوَالَهُمْ، وَهِيَ مَفْعُولٌ بِهِ. وَأَنْفَقُوا <b>لِمَاذَا</b>؟ ابْتِغَاءَ مَرْضَاتِ اللَّهِ. فَـ«ابْتِغَاءَ» <b>مَفْعُولٌ لَهُ</b>، وَهُوَ <b>اسْمٌ يُبَيِّنُ سَبَبَ الْفِعْلِ</b>. وَيُسَمَّى أَيْضًا مَفْعُولًا لِأَجْلِهِ.')}</p></div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Une seule question','سُؤَالٌ وَاحِدٌ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Pars de l’action et demande : ${ar('لِمَاذَا؟')}, <b>pourquoi a-t-elle été faite ?</b> Le nom au ${ar('نَصْبٌ')} qui répond est le ${ar('مَفْعُولٌ لَهُ')}.`,'اِبْدَأْ بِالْفِعْلِ وَاسْأَلْ: <b>لِمَاذَا فُعِلَ؟</b> فَالِاسْمُ الْمَنْصُوبُ الَّذِي تُجِيبُ بِهِ مَفْعُولٌ لَهُ.')}</p>
    </div>
    ${ROWS([['zah',['لَأَمْسَكْتُمْ خَشْيَةَ الْإِنْفَاقِ','17:100'],'خَشْيَةَ',{fr:'« … vous (les) retiendriez, par crainte de dépenser. » Retenir pourquoi ? Par crainte.',ar:'لِمَاذَا يُمْسِكُونَ؟ خَشْيَةَ الْإِنْفَاقِ.'}],
            ['zah',['وَالَّذِينَ صَبَرُوا ابْتِغَاءَ وَجْهِ رَبِّهِمْ','13:22'],'ابْتِغَاءَ',{fr:'« Et ceux qui ont patienté en recherchant la Face de leur Seigneur. » Patienter pourquoi ?',ar:'لِمَاذَا صَبَرُوا؟ ابْتِغَاءَ وَجْهِ رَبِّهِمْ.'}],
            ['zah',['وَأَعْيُنُهُمْ تَفِيضُ مِنَ الدَّمْعِ حَزَنًا','9:92'],'حَزَنًا',{fr:'« … les yeux débordant de larmes, de tristesse… » Pourquoi ces larmes ? La tristesse.',ar:'لِمَاذَا تَفِيضُ أَعْيُنُهُمْ؟ حَزَنًا.'}],
            ['zah',['يُنْفِقُونَ أَمْوَالَهُمْ رِئَاءَ النَّاسِ','4:38'],'رِئَاءَ',{fr:`« … ils dépensent leurs biens pour être vus des gens. » La même action que tout à l’heure, mais une autre raison. ${AUTRE.dhal[0]}`,ar:`لِمَاذَا يُنْفِقُونَ؟ رِئَاءَ النَّاسِ. الْفِعْلُ وَاحِدٌ وَالسَّبَبُ مُخْتَلِفٌ. ${AUTRE.dhal[1]}`}]])}
    <div class="note">${T('Compare le premier écran et ce dernier exemple : même verbe, même complément. Un seul mot change, et tout le sens de l’acte avec lui.','قَارِنْ هَذَا الْمِثَالَ بِآيَةِ «ابْتِغَاءَ مَرْضَاتِ اللَّهِ»: كَلِمَةٌ وَاحِدَةٌ غَيَّرَتْ مَعْنَى الْعَمَلِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Ce qui pousse, ce qu’on vise','الدَّافِعُ وَالْغَايَةُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('« Pourquoi ? » a deux sortes de réponses. « Il se tait <b>par peur</b> » : la peur était là avant. « Il se tait <b>pour écouter</b> » : l’écoute vient après.','جَوَابُ «لِمَاذَا؟» نَوْعَانِ: سَبَبٌ مَوْجُودٌ قَبْلَ الْفِعْلِ يَدْفَعُ إِلَيْهِ، وَغَايَةٌ يُرَادُ الْوُصُولُ إِلَيْهَا.')}</p>
    </div>
    <p class="step-label">${T('1. Ce qui pousse à agir : la raison vient d’abord','١. دَافِعٌ: السَّبَبُ أَوَّلًا')}</p>
    ${STEP([['خَشْيَةَ الْإِنْفَاقِ','17:100'],'nak','la peur de dépenser','الْخَوْفُ'],[['لَأَمْسَكْتُمْ','17:100'],'fiil','vous retiendriez','ثُمَّ الْفِعْلُ'])}
    <p class="step-label">${T('2. Ce qu’on cherche à obtenir : l’action vient d’abord','٢. غَايَةٌ: الْفِعْلُ أَوَّلًا')}</p>
    ${STEP([['يُنْفِقُونَ أَمْوَالَهُمُ','2:265'],'fiil','ils dépensent leurs biens','الْفِعْلُ'],[['مَرْضَاتِ اللَّهِ','2:265'],'mar','l’agrément d’Allah','ثُمَّ الْغَايَةُ'])}
    ${ROWS([['nak',['يَجْعَلُونَ أَصَابِعَهُمْ فِي آذَانِهِمْ مِنَ الصَّوَاعِقِ حَذَرَ الْمَوْتِ','2:19'],'دَافِعٌ',{fr:'« Ils mettent leurs doigts dans leurs oreilles, à cause de la foudre, par crainte de la mort. » La peur les pousse.',ar:'الْخَوْفُ مِنَ الْمَوْتِ دَفَعَهُمْ إِلَى ذَلِكَ.'}],
            ['mar',['وَمَا نُرْسِلُ بِالْآيَاتِ إِلَّا تَخْوِيفًا','17:59'],'غَايَةٌ',{fr:'« Nous n’envoyons les signes que pour avertir par la crainte. » C’est le but de l’envoi.',ar:'التَّخْوِيفُ هُوَ الْمَقْصُودُ بِالْإِرْسَالِ.'}]])}
    <div class="note">${T(`Dans les deux cas, l’analyse est la même : ${ar('مَفْعُولٌ لَهُ مَنْصُوبٌ')}. Ce partage t’aide seulement à comprendre et à traduire : « par » ou « pour ». Il complète le livre.`,'وَالْإِعْرَابُ وَاحِدٌ فِي الْحَالَيْنِ: مَفْعُولٌ لَهُ مَنْصُوبٌ. وَإِنَّمَا يُعِينُ هَذَا التَّقْسِيمُ عَلَى الْفَهْمِ، وَهُوَ زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('À quoi ressemble-t-il ?','كَيْفَ يَكُونُ لَفْظُهُ؟')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`C’est presque toujours un ${ar('مَصْدَرٌ')}, un nom d’action : « craindre » donne « la crainte ». Il nomme souvent ce qui se passe dans le cœur, un sentiment ou une intention.`,'يَكُونُ الْمَفْعُولُ لَهُ <b>مَصْدَرًا</b>، أَيِ اسْمَ الْحَدَثِ. وَيَدُلُّ غَالِبًا عَلَى مَا فِي الْقَلْبِ مِنْ شُعُورٍ أَوْ قَصْدٍ.')}</p>
    </div>
    ${GRID([['خَشْيَة','crainte'],['حَذَر','méfiance, peur'],['خَوْف','peur'],['حَزَن','tristesse'],['حَسَد','jalousie'],['بَغْي','injustice, excès'],['ابْتِغَاء','recherche'],['رَحْمَة','miséricorde'],['رِئَاء','ostentation']],'zah')}
    <p class="step-label">${T('1. Seul : il porte le tanwîn','١. غَيْرُ مُضَافٍ: مُنَوَّنٌ')}</p>
    ${SENT([['فَأَتْبَعَهُمْ','10:90','fiil','فِعْلٌ وَمَفْعُولٌ بِهِ'],['فِرْعَوْنُ','10:90','raf',FA],['وَجُنُودُهُ','10:90','oth','مَعْطُوفٌ'],['بَغْيًا','10:90','zah',ML],['وَعَدْوًا','10:90','oth','مَعْطُوفٌ']],'Pharaon et ses armées les poursuivirent, par injustice et par hostilité…')}
    <p class="step-label">${T('2. Avec une suite : il perd le tanwîn','٢. مُضَافٌ: بِلَا تَنْوِينٍ')}</p>
    ${SENT([['خَشْيَةَ','17:31','zah',ML],['إِمْلَاقٍ','17:31','jarr',MI]],'… par crainte de la pauvreté…')}
    ${CARDS([['بَغْيًا','10:90',PU('fatha')],['خَشْيَةَ','17:31',PU('fatha')],['إِمْلَاقٍ','17:31',MDF('kasra')]])}
    <div class="note">${T(`Quand une seconde raison suit avec ${ar('وَ')}, comme ${ar('وَعَدْوًا')}, elle est ${ar('مَعْطُوفٌ')} : elle prend le ${ar('نَصْبٌ')} de la première. Cet écran complète le livre.`,'وَإِذَا جَاءَ سَبَبٌ ثَانٍ بَعْدَ الْوَاوِ، مِثْلُ «وَعَدْوًا»، فَهُوَ مَعْطُوفٌ يَتْبَعُ الْأَوَّلَ فِي نَصْبِهِ. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Quand une préposition s’en mêle','إِذَا سَبَقَهُ حَرْفُ جَرٍّ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Deux versets donnent le même ordre, avec presque les mêmes mots. Regarde bien ce qui suit أَوْلَادَكُمْ.','آيَتَانِ فِيهِمَا نَهْيٌ وَاحِدٌ بِلَفْظٍ مُتَقَارِبٍ. فَانْظُرْ إِلَى مَا بَعْدَ «أَوْلَادَكُمْ».')}</p>
    </div>
    <p class="step-label">${T('1. Sans préposition : مَفْعُولٌ لَهُ, au نَصْبٌ','١. بِلَا حَرْفِ جَرٍّ: مَفْعُولٌ لَهُ مَنْصُوبٌ')}</p>
    ${SENT([['وَلَا تَقْتُلُوا','17:31','fiil',FN],['أَوْلَادَكُمْ','17:31','nasb',MA],['خَشْيَةَ','17:31','zah',ML],['إِمْلَاقٍ','17:31','oth',MI]],'Et ne tuez pas vos enfants par crainte de la pauvreté…')}
    <p class="step-label">${T('2. Avec مِنْ : le nom est au جَرٌّ','٢. بَعْدَ «مِنْ»: اسْمٌ مَجْرُورٌ')}</p>
    ${SENT([['وَلَا تَقْتُلُوا','6:151','fiil',FN],['أَوْلَادَكُمْ','6:151','nasb',MA],['مِنْ','6:151','oth',HJ],['إِمْلَاقٍ','6:151','jarr',IM]],'… et ne tuez pas vos enfants à cause de la pauvreté…')}
    <div class="card"><p style="margin:0">${T(`Les deux répondent à « pourquoi ? ». Mais dès qu’une préposition est écrite, c’est elle qui commande la fin du nom. On dit alors ${ar('اسْمٌ مَجْرُورٌ')}, et non ${ar('مَفْعُولٌ لَهُ')}. C’est la même règle qu’avec ${ar('فِي')} dans la leçon 14.`,'كِلَاهُمَا جَوَابُ «لِمَاذَا؟»، وَلَكِنَّ حَرْفَ الْجَرِّ إِذَا كُتِبَ جَرَّ الِاسْمَ، فَلَا يُعْرَبُ مَفْعُولًا لَهُ. وَهِيَ الْقَاعِدَةُ الَّتِي عَرَفْتَهَا مَعَ «فِي» فِي الدَّرْسِ الرَّابِعَ عَشَرَ.')}</p></div>
    <div class="note">${T(`La préposition la plus courante pour la raison est ${ar('لِـ')}, « pour » : ${ar('إِنَّمَا نُطْعِمُكُمْ لِوَجْهِ اللَّهِ')} (76:9), « nous ne vous nourrissons que pour la Face d’Allah ». ${ar('وَجْهِ')}, « face », n’est pas un nom d’action : il a besoin de la préposition. Cet écran complète le livre.`,'وَأَكْثَرُ مَا يُبَيَّنُ السَّبَبُ بِاللَّامِ: «إِنَّمَا نُطْعِمُكُمْ لِوَجْهِ اللَّهِ». وَ«وَجْهِ» لَيْسَ مَصْدَرًا، فَاحْتَاجَ إِلَى الْحَرْفِ. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Les sosies','أَشْبَاهُهُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`« Peur » n’est pas toujours la raison d’une action. Suis le mot ${ar('خَوْفٌ')} dans trois versets.`,'لَيْسَ كُلُّ مَصْدَرٍ مَفْعُولًا لَهُ. اُنْظُرْ إِلَى كَلِمَةِ «خَوْفٌ» فِي ثَلَاثِ آيَاتٍ:')}</p>
    </div>
    ${ROWS([['zah',['يَدْعُونَ رَبَّهُمْ خَوْفًا وَطَمَعًا','32:16'],'مَفْعُولٌ لَهُ',{fr:'« … ils invoquent leur Seigneur par crainte et par espoir. » Pourquoi invoquent-ils ?',ar:'لِمَاذَا يَدْعُونَ؟ خَوْفًا وَطَمَعًا.'}],
            ['raf',['فَإِذَا جَاءَ الْخَوْفُ','33:19'],'فَاعِلٌ',{fr:'« Puis, quand vient la peur… » Qu’est-ce qui vient ? La peur : elle est au رَفْعٌ.',ar:'الْخَوْفُ هُوَ الَّذِي جَاءَ.'}],
            ['jarr',['وَآمَنَهُمْ مِنْ خَوْفٍ','106:4'],'مَجْرُورٌ',{fr:'« … et les a rassurés d’une peur. » Une préposition le précède.',ar:'سَبَقَهُ حَرْفُ جَرٍّ.'}]])}
    <p class="step-label">${T('Deux autres noms au نَصْبٌ, et pourtant…','وَاسْمَانِ مَنْصُوبَانِ لَيْسَا مَفْعُولًا لَهُ')}</p>
    ${ROWS([['nasb',['لَا نُرِيدُ مِنْكُمْ جَزَاءً','76:9'],'مَفْعُولٌ بِهِ',{fr:'« Nous ne voulons de vous aucune récompense. » Vouloir <b>quoi</b> ? Une récompense.',ar:'جَوَابُ «مَاذَا؟»، لَا «لِمَاذَا؟».'}],
            ['oth',['وَكَلَّمَ اللَّهُ مُوسَىٰ تَكْلِيمًا','4:164'],'مَفْعُولٌ مُطْلَقٌ',{fr:'« Et Allah parla à Moïse, de vive parole. » Le nom reprend le verbe lui-même : كَلَّمَ, تَكْلِيمًا. Il renforce, il n’explique pas. C’est la leçon 17.',ar:'مَصْدَرُ الْفِعْلِ نَفْسِهِ، فَهُوَ يُؤَكِّدُهُ وَلَا يُبَيِّنُ سَبَبَهُ. وَسَيَأْتِي فِي الدَّرْسِ السَّابِعَ عَشَرَ.'}]])}
    <div class="note">${T('Le test : traduis avec « par » ou « pour » devant le mot. « Ils invoquent <b>par</b> crainte » : le sens tient. « Nous ne voulons <b>par</b> récompense » : il s’écroule. Cherche alors un autre rôle.','وَالِاخْتِبَارُ: ضَعْ قَبْلَ الِاسْمِ «بِسَبَبِ» أَوْ «مِنْ أَجْلِ». فَإِنِ اسْتَقَامَ الْمَعْنَى فَهُوَ مَفْعُولٌ لَهُ، وَإِلَّا فَابْحَثْ عَنْ مَوْقِعٍ آخَرَ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Deux analyses possibles','إِعْرَابَانِ جَائِزَانِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Il arrive que deux professeurs analysent le même mot de deux façons, et que tous deux aient raison. Tout dépend de la question qu’on pose.','قَدْ يُعْرَبُ الِاسْمُ الْوَاحِدُ إِعْرَابَيْنِ، وَكِلَاهُمَا صَحِيحٌ. وَالْفَرْقُ فِي السُّؤَالِ.')}</p>
    </div>
    ${ROWS([['zah',['يَدْعُونَ رَبَّهُمْ خَوْفًا وَطَمَعًا','32:16'],'مَفْعُولٌ لَهُ',{fr:'<b>Pourquoi</b> invoquent-ils ? Par crainte et par espoir.',ar:'<b>لِمَاذَا</b> يَدْعُونَ؟ مِنْ أَجْلِ الْخَوْفِ وَالطَّمَعِ.'}],
            ['nak',['يَدْعُونَ رَبَّهُمْ خَوْفًا وَطَمَعًا','32:16'],'حَالٌ',{fr:'<b>Dans quel état</b> invoquent-ils ? Craignant et espérant. C’est la leçon 18.',ar:'<b>كَيْفَ</b> يَدْعُونَ؟ خَائِفِينَ طَامِعِينَ. وَهُوَ الدَّرْسُ الثَّامِنَ عَشَرَ.'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`Regarde les deux fins : elles sont pareilles. Dans les deux cas, le mot est au ${ar('نَصْبٌ')}. Seul le nom de son rôle change. Pour certains mots, on propose aussi ${ar('مَفْعُولٌ مُطْلَقٌ')} (leçon 17).`,'الْكَلِمَةُ <b>مَنْصُوبَةٌ</b> فِي الْحَالَيْنِ، وَلَا يَتَغَيَّرُ إِلَّا اسْمُ مَوْقِعِهَا. وَيُعْرَبُ بَعْضُ هَذِهِ الْأَسْمَاءِ <b>مَفْعُولًا مُطْلَقًا</b> أَيْضًا.')}</p></div>
    <div class="note">${T('Dans cette leçon, on répond toujours à « pourquoi ? ». Quand un mot admet une autre analyse courante, l’app te le dit. Si ton professeur choisit l’autre, tu ne t’es pas trompé. Cet écran complète le livre.','وَنَحْنُ فِي هَذَا الدَّرْسِ نَخْتَارُ الْمَفْعُولَ لَهُ، وَنُنَبِّهُ عَلَى الْإِعْرَابِ الْآخَرِ إِذَا كَانَ مَشْهُورًا. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('La méthode : trois questions','الطَّرِيقَةُ: ثَلَاثَةُ أَسْئِلَةٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Tu as maintenant trois des cinq مَفَاعِيلُ. Tous sont au نَصْبٌ : c’est la question qui les distingue.','عَرَفْتَ الْآنَ ثَلَاثَةً مِنَ الْمَفَاعِيلِ الْخَمْسَةِ. وَحُكْمُهَا وَاحِدٌ، وَالسُّؤَالُ يُمَيِّزُهَا.')}</p>
    </div>
    <div class="naw">${[['nasb','بِهِ','Qui ? Quoi ?','مَنْ؟ مَاذَا؟'],['nak','فِيهِ','Quand ? Où ?','مَتَى؟ أَيْنَ؟'],['zah','لَهُ','Pourquoi ?','لِمَاذَا؟']].map(r=>`<div style="grid-template-columns:1fr 1.3fr"><span class="chip ${r[0]}">${ar('الْمَفْعُولُ '+r[1])}</span><span class="small">${T(r[2],r[3])}</span></div>`).join('')}</div>
    <div class="card" style="margin-top:12px">
      <p style="margin:0 0 8px">${T('<b>1. Quelle est l’action ?</b> Trouve le verbe.','<b>١. مَا الْفِعْلُ؟</b>')}</p>
      <p style="margin:0 0 8px">${T(`<b>2. Pourquoi ?</b> Un nom d’action au ${ar('نَصْبٌ')} répond-il, sans préposition devant lui ? C’est le ${ar('مَفْعُولٌ لَهُ')}. Vérifie avec « par » ou « pour ».`,'<b>٢. لِمَاذَا فُعِلَ؟</b> الْجَوَابُ مَفْعُولٌ لَهُ إِنْ كَانَ مَصْدَرًا مَنْصُوبًا لَمْ يَسْبِقْهُ حَرْفُ جَرٍّ.')}</p>
      <p style="margin:0">${T('<b>3. A-t-il une suite ?</b> Sans tanwîn, cherche le mot qui le complète, au جَرٌّ.','<b>٣. أَمُضَافٌ هُوَ؟</b> إِنْ خَلَا مِنَ التَّنْوِينِ فَابْحَثْ عَنِ الْمُضَافِ إِلَيْهِ بَعْدَهُ.')}</p>
    </div>
    <p class="step-label">${T('Appliquée à un verset','تَطْبِيقٌ عَلَى آيَةٍ')}</p>
    ${CARDS([['نَفْسَهُ','2:207',MU('fatha')],['ابْتِغَاءَ','2:207',PU('fatha')],['مَرْضَاتِ','2:207',MDF('kasra')]])}
    <p class="small muted">${T(`${ar('يَشْرِي نَفْسَهُ ابْتِغَاءَ مَرْضَاتِ اللَّهِ')}, « il vend sa propre personne, en recherchant l’agrément d’Allah ». Vendre quoi ? Sa personne. Pourquoi ? Par recherche… de quoi ? De l’agrément.`,'«يَشْرِي نَفْسَهُ ابْتِغَاءَ مَرْضَاتِ اللَّهِ»: يَشْرِي مَاذَا؟ نَفْسَهُ. وَلِمَاذَا؟ ابْتِغَاءَ مَرْضَاتِ اللَّهِ.')}</p>${REPLAY()}`
];

/* ---------- 3. Laboratoire ----------
   Atelier 1, trois touches : v = place du verbe ; z = place du مَفْعُولٌ لَهُ ; s = motif ou but.
   Atelier 2 (duoOrder place le مَفْعُولٌ لَهُ en bas une fois sur deux) : le même mot dans deux passages. z = passage où il dit pourquoi, o = l'autre passage (n : place du mot), r = son rôle dans l'autre.
   alt (les deux ateliers) = clé de AUTRE, si le مَفْعُولٌ لَهُ admet une autre analyse courante. */
const LAB = [
  {k:'tap', ref:'2:265', words:['يُنْفِقُونَ','أَمْوَالَهُمُ','ابْتِغَاءَ','مَرْضَاتِ','اللَّهِ'], v:0, z:2, s:'lbut', fr:'« Ils dépensent leurs biens, en recherchant l’agrément d’Allah. » أَمْوَالَهُمُ répond à « quoi ? », ابْتِغَاءَ à « pourquoi ? ».', arr:'أَنْفَقُوا مَاذَا؟ أَمْوَالَهُمْ. وَلِمَاذَا؟ ابْتِغَاءَ مَرْضَاتِ اللَّهِ.'},
  {k:'tap', ref:'17:100', words:['لَأَمْسَكْتُمْ','خَشْيَةَ','الْإِنْفَاقِ'], v:0, z:1, s:'lpou', fr:'« Vous (les) retiendriez, par crainte de dépenser. » La crainte est là d’abord. الْإِنْفَاقِ la complète : crainte de quoi ?', arr:'الْخَشْيَةُ دَفَعَتْهُمْ إِلَى الْإِمْسَاكِ، وَ«الْإِنْفَاقِ» مُضَافٌ إِلَيْهِ.'},
  {k:'tap', ref:'13:22', words:['صَبَرُوا','ابْتِغَاءَ','وَجْهِ','رَبِّهِمْ'], v:0, z:1, s:'lbut', fr:'« Ils ont patienté en recherchant la Face de leur Seigneur. » C’est ce qu’ils visent.', arr:'لِمَاذَا صَبَرُوا؟ ابْتِغَاءَ وَجْهِ رَبِّهِمْ.'},
  {k:'tap', ref:'9:92', words:['وَأَعْيُنُهُمْ','تَفِيضُ','مِنَ','الدَّمْعِ','حَزَنًا'], v:1, z:4, s:'lpou', fr:'« Leurs yeux débordent de larmes, de tristesse. » On ne pleure pas pour être triste : la tristesse vient avant.', arr:'الْحَزَنُ سَبَبُ الدَّمْعِ.', alt:'deux'},
  {k:'tap', ref:'17:59', words:['وَمَا','نُرْسِلُ','بِالْآيَاتِ','إِلَّا','تَخْوِيفًا'], v:1, z:4, s:'lbut', fr:'« Nous n’envoyons les signes que pour avertir par la crainte. » إِلَّا, « sauf », ne change rien : le mot répond toujours à « pourquoi ? ».', arr:'التَّخْوِيفُ هُوَ الْمَقْصُودُ بِالْإِرْسَالِ.'},
  {k:'tap', ref:'17:31', words:['وَلَا','تَقْتُلُوا','أَوْلَادَكُمْ','خَشْيَةَ','إِمْلَاقٍ'], v:1, z:3, s:'lpou', fr:'« Et ne tuez pas vos enfants par crainte de la pauvreté. » Le verset interdit l’acte et nomme ce qui y poussait.', arr:'«خَشْيَةَ» مَفْعُولٌ لَهُ، وَ«أَوْلَادَكُمْ» مَفْعُولٌ بِهِ.'},
  {k:'tap', ref:'2:272', words:['وَمَا','تُنْفِقُونَ','إِلَّا','ابْتِغَاءَ','وَجْهِ','اللَّهِ'], v:1, z:3, s:'lbut', fr:'« Et vous ne dépensez qu’en recherchant la Face d’Allah. » C’est ce qu’on vise en dépensant.', arr:'لِمَاذَا يُنْفِقُونَ؟ ابْتِغَاءَ وَجْهِ اللَّهِ.'},
  {k:'tap', ref:'2:19', words:['يَجْعَلُونَ','أَصَابِعَهُمْ','فِي','آذَانِهِمْ','مِنَ','الصَّوَاعِقِ','حَذَرَ','الْمَوْتِ'], v:0, z:6, s:'lpou', fr:'« Ils mettent leurs doigts dans leurs oreilles, à cause de la foudre, par crainte de la mort. » الصَّوَاعِقِ dit aussi pourquoi, mais après مِنْ : elle est au جَرٌّ.', arr:'«الصَّوَاعِقِ» مَجْرُورٌ بِـ«مِنْ»، وَ«حَذَرَ» مَفْعُولٌ لَهُ.'},
  {k:'tap', ref:'2:243', words:['خَرَجُوا','مِنْ','دِيَارِهِمْ','وَهُمْ','أُلُوفٌ','حَذَرَ','الْمَوْتِ'], v:0, z:5, s:'lpou', fr:'« Ils sortirent de leurs demeures, par milliers, par crainte de la mort. » Le mot peut être loin du verbe.', arr:'لِمَاذَا خَرَجُوا؟ حَذَرَ الْمَوْتِ.'}
];
const DUO = [
  {z:{k:'tap', ref:'17:100', words:['لَأَمْسَكْتُمْ','خَشْيَةَ','الْإِنْفَاقِ'], n:1}, o:{k:'tap', ref:'59:21', words:['خَاشِعًا','مُتَصَدِّعًا','مِنْ','خَشْيَةِ','اللَّهِ'], n:3}, r:'zmaj', fr:'« Par crainte de dépenser », puis « humble et fendu par crainte d’Allah ». Le sens est proche, mais مِنْ met le second au جَرٌّ : regarde sa kasra.', arr:'سَبَقَهُ فِي الثَّانِي حَرْفُ الْجَرِّ «مِنْ» فَجَرَّهُ.'},
  {z:{k:'tap', ref:'9:82', words:['وَلْيَبْكُوا','كَثِيرًا','جَزَاءً'], n:2}, o:{k:'tap', ref:'76:9', words:['لَا','نُرِيدُ','مِنْكُمْ','جَزَاءً'], n:3}, r:'mafb', fr:'« Nous ne voulons de vous aucune récompense » : vouloir quoi ? « Qu’ils pleurent beaucoup, en rétribution… » : pourquoi pleurer ? Les deux fins sont pourtant identiques.', arr:'هُوَ جَوَابُ «مَاذَا؟» مَعَ «نُرِيدُ»، وَجَوَابُ «لِمَاذَا؟» مَعَ «لْيَبْكُوا».', alt:'mut'},
  {z:{k:'tap', ref:'32:16', words:['يَدْعُونَ','رَبَّهُمْ','خَوْفًا','وَطَمَعًا'], n:2}, o:{k:'tap', ref:'33:19', words:['فَإِذَا','جَاءَ','الْخَوْفُ'], n:2}, r:'fail', fr:'« Ils invoquent leur Seigneur par crainte et par espoir. » Puis « quand vient la peur » : c’est elle qui vient, elle est au رَفْعٌ.', arr:'الْخَوْفُ فِي الثَّانِي هُوَ الَّذِي جَاءَ.', alt:'deux'},
  {z:{k:'tap', ref:'21:107', words:['وَمَا','أَرْسَلْنَاكَ','إِلَّا','رَحْمَةً','لِلْعَالَمِينَ'], n:3}, o:{k:'tap', ref:'3:8', words:['وَهَبْ','لَنَا','مِنْ','لَدُنْكَ','رَحْمَةً'], n:4}, r:'mafb', fr:'« Et accorde-nous, de Ta part, une miséricorde » : accorder quoi ? « Nous ne t’avons envoyé que par miséricorde pour les mondes » : envoyer pourquoi ?', arr:'الرَّحْمَةُ فِي «هَبْ لَنَا» هِيَ الشَّيْءُ الْمَوْهُوبُ.', alt:'hal'},
  {z:{k:'tap', ref:'21:35', words:['وَنَبْلُوكُمْ','بِالشَّرِّ','وَالْخَيْرِ','فِتْنَةً'], n:3}, o:{k:'tap', ref:'8:25', words:['وَاتَّقُوا','فِتْنَةً'], n:1}, r:'mafb', fr:'« Nous vous éprouvons par le mal et par le bien, pour vous tester » : pourquoi ? « Et craignez une épreuve » : craindre quoi ?', arr:'التَّقْوَى وَقَعَتْ عَلَى الْفِتْنَةِ فِي الثَّانِي.', alt:'deux'},
  {z:{k:'tap', ref:'79:33', words:['مَتَاعًا','لَكُمْ','وَلِأَنْعَامِكُمْ'], n:0}, o:{k:'tap', ref:'40:39', words:['هَٰذِهِ','الْحَيَاةُ','الدُّنْيَا','مَتَاعٌ'], n:3}, r:'khab', fr:'« Cette vie d’ici-bas n’est qu’une jouissance » : c’est ce qu’on en dit. « Pour votre jouissance et celle de vos bêtes » : l’action est dans les versets d’avant, où Allah étend la terre et ancre les montagnes. Pourquoi ? Pour vous.', arr:'«مَتَاعٌ» خَبَرٌ مَرْفُوعٌ. وَأَمَّا «مَتَاعًا» فَسَبَبُ مَا ذُكِرَ فِي الْآيَاتِ قَبْلَهُ.', alt:'mut'},
  {z:{k:'tap', ref:'9:92', words:['تَفِيضُ','مِنَ','الدَّمْعِ','حَزَنًا'], n:3}, o:{k:'tap', ref:'35:34', words:['أَذْهَبَ','عَنَّا','الْحَزَنَ'], n:2}, r:'mafb', fr:'« (Leurs yeux) débordent de larmes, de tristesse » : pourquoi ? « (Louange à Allah qui) a éloigné de nous la tristesse » : éloigner quoi ?', arr:'الْحَزَنُ فِي الثَّانِي هُوَ الَّذِي أُذْهِبَ.', alt:'deux'},
  {z:{k:'tap', ref:'3:19', words:['جَاءَهُمُ','الْعِلْمُ','بَغْيًا','بَيْنَهُمْ'], n:2}, o:{k:'tap', ref:'6:146', words:['ذَٰلِكَ','جَزَيْنَاهُمْ','بِبَغْيِهِمْ'], n:2}, r:'zmaj', fr:'« Ainsi les avons-Nous rétribués pour leur injustice » : la préposition بِـ, collée au mot, le met au جَرٌّ. « (Ils ne se sont divisés) qu’après que la science leur fut venue, par agressivité entre eux » : pourquoi se diviser ?', arr:'الْبَاءُ حَرْفُ جَرٍّ، وَهِيَ تُبَيِّنُ السَّبَبَ أَيْضًا.'}
];
const ROLES = ['fail','mafb','khab','zmaj'];
const ASK = [
  {fr:'Question 1 : quelle est l’action ? Touche le verbe.', ar:'السُّؤَالُ ١: مَا الْفِعْلُ؟ الْمِسْهُ.'},
  {fr:'Question 2 : pourquoi ? Touche le mot qui commence la réponse, au نَصْبٌ.', ar:'السُّؤَالُ ٢: لِمَاذَا فُعِلَ؟ الْمِسِ الْمَفْعُولَ لَهُ.'},
  {fr:'Question 3 : cette raison pousse-t-elle à agir, ou est-elle visée ?', ar:'السُّؤَالُ ٣: أَدَافِعٌ هُوَ أَمْ غَايَةٌ؟'}];
const HINT = [
  {fr:'Cherche le mot qui raconte une action.', ar:'اِبْحَثْ عَنْ كَلِمَةٍ تَدُلُّ عَلَى حَدَثٍ.'},
  {fr:'Il répond à « pourquoi ? », pas à « quoi ? ». Un mot au جَرٌّ n’est pas la bonne case.', ar:'هُوَ جَوَابُ «لِمَاذَا؟»، وَهُوَ مَنْصُوبٌ لَا مَجْرُورٌ.'},
  {fr:'Qu’est-ce qui vient en premier : la raison, ou l’action ?', ar:'أَيُّهُمَا أَوَّلًا: السَّبَبُ أَمِ الْفِعْلُ؟'}];
const ASK2 = [
  {fr:'Dans quel passage le mot coloré dit-il pourquoi, au نَصْبٌ ?', ar:'فِي أَيِّ الْمَقْطَعَيْنِ تَكُونُ الْكَلِمَةُ الْمُلَوَّنَةُ مَفْعُولًا لَهُ؟'},
  {fr:'Et dans l’autre passage, quel est son rôle ?', ar:'وَمَا مَوْقِعُهَا فِي الْمَقْطَعِ الْآخَرِ؟'}];
const HINT2 = [
  {fr:'Y a-t-il une préposition devant ? Sinon, essaie « par » ou « pour » : le sens tient-il ?', ar:'هَلْ سَبَقَهَا حَرْفُ جَرٍّ؟ وَهَلْ هِيَ جَوَابُ «لِمَاذَا؟»'},
  {fr:'Regarde le mot d’avant, puis sa fin : ḍamma, fatḥa ou kasra ?', ar:'اُنْظُرْ إِلَى مَا قَبْلَهَا، ثُمَّ إِلَى آخِرِهَا.'}];
if (saved.lab15){ L15.ui.lab.st = saved.lab15.st || {}; L15.ui.lab.la = saved.lab15.la || {}; }
const keep = d => { saved.lab15 = {st:d.st, la:d.la}; persist(); };
const picker = (n, cur, done, attr) => `<div class="word-pick small5" role="group">${[...Array(n).keys()].map(i=>`<button type="button" ${attr}="${i}" class="${i===cur?'on':''} ${done[i]?'found':''}" aria-label="${T('Passage','الْمَقْطَعُ')} ${AN(i+1)}">${AN(i+1)}</button>`).join('')}</div>`;
const count = (o, n) => `<p class="step-label">${T(`${Object.keys(o).length} / ${n} passages réussis`,`${AN(Object.keys(o).length)} / ${AN(n)}`)}</p>`;
const nextBtn = () => `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l15next="1">${T('Passage suivant','الْمَقْطَعُ التَّالِي')}</button></div>`;
const optBtn = (id, a, fr, d) => `<button type="button" data-l15a="${id}" class="${d.bad===id?'wrong':''}"><span lang="ar">${a}</span>${fr?T(`<small>${fr}</small>`,''):''}</button>`;
const ask = (d, hint, q) => `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(hint)}` : L(q)}</p>`;
const msg = w => `<div class="lab-msg">${T(w.fr, w.arr)}${w.alt ? `<br><small>${T(...AUTRE[w.alt])}</small>` : ''}</div>`;
const catBtns = (ks, d) => `<div class="signs c2" role="group">${ks.map(k=>optBtn(k, CATS[k].ar, CATS[k].fr, d)).join('')}</div>`;
const catChip = k => `<div style="margin-top:6px"><span class="chip ${CATS[k].col}">${T(CATS[k].fr, CATS[k].ar)}</span></div>`;
const labFind = d => {
  const w = LAB[d.w], full = d.n===3;
  const cls = i => d.n>1 && i===w.z ? 'on zah' : d.n>0 && i===w.v ? 'on fiil' : d.bad===String(i) ? 'wrong' : '';
  return `${picker(LAB.length, d.w, d.st, 'data-l15w')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" data-l15t="${i}" class="${cls(i)}" ${d.n>1?'disabled':''}>${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${full ? `${catChip(w.s)}<span class="formule" lang="ar" dir="rtl">${phrase(PU('fatha'))}</span>${msg(w)}` : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT[d.n], ASK[d.n])}${d.n===2 ? catBtns(['lpou','lbut'], d) : ''}`}
    ${count(d.st, LAB.length)}`;
};
/* Un passage sur deux, le مَفْعُولٌ لَهُ est en bas : la réponse n'est pas toujours la même. */
const duoOrder = x => x%2 ? ['o','z'] : ['z','o'];
const labDuo = d => {
  const w = DUO[d.x], full = d.n===2, zc = CATS.mfl;
  const tile = (k, i) => { const p = w[k], c = d.n===0 ? 'oth' : k==='z' ? zc.col : full ? CATS[w.r].col : 'oth';
    return `<div class="tap-words enq">${p.words.map((x,j)=>`<button type="button" lang="ar" disabled class="${j===p.n?`on ${c}`:''}">${x}</button>`).join('')}</div>
      <div><b class="small">${AN(i+1)}.</b> ${refTag(p.ref)} ${d.n>0 && k==='z' ? `<span class="chip ${zc.col}">${ar(zc.ar)}</span>` : ''}${full && k==='o' ? `<span class="chip ${CATS[w.r].col}">${ar(CATS[w.r].ar)}</span>` : ''}</div>`; };
  return `${picker(DUO.length, d.x, d.la, 'data-l15x')}
    <div class="lab-tile small5" id="tile">${duoOrder(d.x).map(tile).join('')}${full ? msg(w) : ''}</div>
    ${full ? nextBtn() : `${ask(d, HINT2[d.n], ASK2[d.n])}
    ${d.n===0 ? `<div class="signs c2" role="group">${optBtn('p0', T('1','الْأَوَّلُ'), 'le premier', d)}${optBtn('p1', T('2','الثَّانِي'), 'le second', d)}</div>` : catBtns(ROLES, d)}`}
    ${count(d.la, DUO.length)}`;
};
L15.renderLab = () => {
  const d = L15.ui.lab;
  return `
    <p class="kicker">${T('Étape 3 · La raison','الْخُطْوَةُ ٣ · الْبَحْثُ عَنِ السَّبَبِ')}</p>
    <h1>${d.m ? T('Le même mot, deux rôles','كَلِمَةٌ وَاحِدَةٌ وَمَوْقِعَانِ') : T('Trouve la raison','اِبْحَثْ عَنِ السَّبَبِ')}</h1>
    <div class="lab-tabs" role="group">${[T('Pourquoi ?','لِمَاذَا؟'), T('La raison, ou pas ?','سَبَبٌ أَمْ لَا؟')].map((x,i)=>`<button type="button" class="ghost ${d.m===i?'on':''}" aria-pressed="${d.m===i}" data-l15m="${i}">${x}</button>`).join('')}</div>
    <div class="prof">${PROF()}<p>${d.m ? T('Le même mot revient dans deux passages du Coran. Une seule fois, il est مَفْعُولٌ لَهُ. Fais le test de « par » ou « pour ».','كَلِمَةٌ وَاحِدَةٌ فِي مَوْضِعَيْنِ مِنَ الْقُرْآنِ، وَهِيَ مَفْعُولٌ لَهُ فِي أَحَدِهِمَا فَقَطْ. فَاسْأَلْ: لِمَاذَا؟')
      : T('Trouve d’abord l’action, puis le nom qui l’explique. Il peut être tout près du verbe, ou bien plus loin.','اِبْحَثْ عَنِ الْفِعْلِ، ثُمَّ عَنِ الِاسْمِ الَّذِي يُبَيِّنُ سَبَبَهُ.')}</p></div>
    ${d.m ? labDuo(d) : labFind(d)}`;
};
L15.onClick = e => {
  const d = L15.ui.lab, hit = k => { const b = e.target.closest(`[data-l15${k}]`); return b && b.dataset['l15'+k]; };
  const go = o => { Object.assign(d, {n:0, bad:null}, o); render(); return true; };
  const next = (n, cur, done) => { const left = [...Array(n).keys()].map(k=>(cur+1+k)%n); return left.find(k=>!done[k]) ?? left[0]; };
  const m = hit('m'), pw = hit('w'), px = hit('x');
  if (m) return go({m:+m});
  if (pw) return go({w:+pw});
  if (px) return go({x:+px});
  if (hit('next')) return go(d.m ? {x:next(DUO.length, d.x, d.la)} : {w:next(LAB.length, d.w, d.st)});
  const v = hit('t') || hit('a'); if (!v) return false;
  const w = d.m ? DUO[d.x] : LAB[d.w];
  const good = v === (d.m ? ['p'+duoOrder(d.x).indexOf('z'), w.r] : [String(w.v), String(w.z), w.s])[d.n];
  if (good){
    d.n++; d.bad = null;
    if (!d.m && d.n===3){ d.st[d.w] = 1; keep(d); }
    if (d.m && d.n===2){ d.la[d.x] = 1; keep(d); }
  } else d.bad = v;
  render(true); return true;
};

/* ---------- 4. Versets ---------- */
L15.exTitle = {fr:'L’action et sa raison', ar:'الْفِعْلُ وَسَبَبُهُ'};
L15.exProf = {fr:'Dans chaque verset, demande « pourquoi ? » avant de toucher les mots. Les deux derniers donnent la raison autrement.',
              ar:'اِسْأَلْ فِي كُلِّ آيَةٍ: لِمَاذَا؟ ثُمَّ الْمِسِ الْكَلِمَاتِ لِتَتَأَكَّدَ. وَانْتَبِهْ لِلْآيَتَيْنِ الْأَخِيرَتَيْنِ.'};
L15.exLegend = () => `<div class="legend">${['fiil','fail','mafb','mfl','reste'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …]) */
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', note); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], x[2]));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
const CACHE = p => [`Son sujet est caché : ${p}.`, `وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «${p}».`];
const WAW = ['ـو', FX('suk'), ['Il est à l’intérieur du verbe.','وَهِيَ وَاوُ الْجَمَاعَةِ.']];
const RAF5 = V(U('mud','raf','nun'));
const LIAISON = ['Sa voyelle ne sert qu’à la liaison.','وَحُرِّكَ لِالْتِقَاءِ السَّاكِنَيْنِ.'];
L15.verses = [
  {ref:'2:265', tr:'… ils dépensent leurs biens, en recherchant l’agrément d’Allah et par affermissement de leurs âmes…', words:[
    M('يُنْفِقُونَ', [['يُنْفِقُونَ',RAF5],WAW]),
    M('أَمْوَالَهُمُ', [['أَمْوَالَ',MU('fatha'),['Dépenser quoi ? Leurs biens.','وَهُوَ جَوَابُ «مَاذَا؟».']],['هُمُ',MDX('suk'),LIAISON]]),
    M('ابْتِغَاءَ', PU('fatha'), ['Dépenser pourquoi ? Par recherche. Pas de tanwîn : une suite le complète.','وَهُوَ جَوَابُ «لِمَاذَا؟»، وَهُوَ مُضَافٌ.']),
    M('مَرْضَاتِ', MDF('kasra'), ['Rechercher quoi ? L’agrément.','وَهُوَ مُضَافٌ أَيْضًا.']),
    M('اللَّهِ', MDF('kasra')),
    M('وَتَثْبِيتًا', [['وَ',H('fat')],['تَثْبِيتًا',O(U('atf','nasb','fatha')),['Une seconde raison, reliée à ابْتِغَاءَ par « et » : elle en suit l’état.','عَلَى «ابْتِغَاءَ».']]]),
    M('مِنْ', H('suk')),
    M('أَنْفُسِهِمْ', [['أَنْفُسِ',MJ('kasra')],['هِمْ',MDX('suk')]])]},
  {ref:'13:22', tr:'… ils ont patienté en recherchant la Face de leur Seigneur…', words:[
    M('صَبَرُوا', [['صَبَرُ',V(Q('madi','dam'))],['وا',FX('suk'),['« Ils ».','وَهِيَ وَاوُ الْجَمَاعَةِ.']]]),
    M('ابْتِغَاءَ', PU('fatha'), ['Patienter pourquoi ? Par recherche.','وَهُوَ جَوَابُ «لِمَاذَا؟»، وَهُوَ مُضَافٌ.']),
    M('وَجْهِ', MDF('kasra')),
    M('رَبِّهِمْ', [['رَبِّ',MDF('kasra')],['هِمْ',MDX('suk')]])]},
  {ref:'32:16', tr:'… ils invoquent leur Seigneur, par crainte et par espoir…', words:[
    M('يَدْعُونَ', [['يَدْعُونَ',RAF5],WAW]),
    M('رَبَّهُمْ', [['رَبَّ',MU('fatha'),['Invoquer qui ? Leur Seigneur.','وَهُوَ جَوَابُ «مَنْ؟».']],['هُمْ',MDX('suk')]]),
    M('خَوْفًا', PU('fatha'), avec(['Invoquer pourquoi ? Par crainte.','وَهُوَ جَوَابُ «لِمَاذَا؟».'],'deux')),
    M('وَطَمَعًا', [['وَ',H('fat')],['طَمَعًا',O(U('atf','nasb','fatha')),['Une seconde raison, l’espoir, reliée à خَوْفًا par « et ».','عَلَى «خَوْفًا».']]])]},
  {ref:'17:100', tr:'… alors vous (les) retiendriez, par crainte de dépenser…', words:[
    M('إِذًا', H('suk'), ['« Alors ».','وَهِيَ حَرْفُ جَوَابٍ.']),
    M('لَأَمْسَكْتُمْ', [['لَـ',H('fat'),['Il répond à لَوْ, « si », placé plus haut dans le verset.','وَهِيَ وَاقِعَةٌ فِي جَوَابِ «لَوْ».']],['أَمْسَكْـ',V(Q('madi','suk'))],['ـتُمْ',FX('suk')]]),
    M('خَشْيَةَ', PU('fatha'), ['Retenir pourquoi ? Par crainte.','وَهُوَ جَوَابُ «لِمَاذَا؟»، وَهُوَ مُضَافٌ.']),
    M('الْإِنْفَاقِ', MDF('kasra'), ['Crainte de quoi ? De dépenser.','وَالْمُضَافُ «خَشْيَةَ».'])]},
  {ref:'2:19', tr:'… ils mettent leurs doigts dans leurs oreilles, à cause de la foudre, par crainte de la mort…', words:[
    M('يَجْعَلُونَ', [['يَجْعَلُونَ',RAF5],WAW]),
    M('أَصَابِعَهُمْ', [['أَصَابِعَ',MU('fatha'),['Mettre quoi ? Leurs doigts.','وَهُوَ جَوَابُ «مَاذَا؟».']],['هُمْ',MDX('suk')]]),
    M('فِي', H('suk')),
    M('آذَانِهِمْ', [['آذَانِ',MJ('kasra')],['هِمْ',MDX('suk')]]),
    M('مِنَ', H('suk'), LIAISON),
    M('الصَّوَاعِقِ', MJ('kasra'), ['Une raison aussi, mais derrière une préposition : ce n’est pas un مَفْعُولٌ لَهُ.','وَهُوَ سَبَبٌ، وَلَكِنَّ «مِنْ» جَرَّتْهُ فَلَيْسَ مَفْعُولًا لَهُ.']),
    M('حَذَرَ', PU('fatha'), ['Pourquoi ce geste ? Par crainte.','وَهُوَ جَوَابُ «لِمَاذَا؟»، وَهُوَ مُضَافٌ.']),
    M('الْمَوْتِ', MDF('kasra'), ['Crainte de quoi ? De la mort.','وَالْمُضَافُ «حَذَرَ».'])]},
  {ref:'9:92', tr:'… leurs yeux débordant de larmes, de tristesse…', words:[
    M('وَأَعْيُنُهُمْ', [['وَ',H('fat')],['أَعْيُنُ',O(U('mub','raf','damma'))],['هُمْ',MDX('suk')]]),
    M('تَفِيضُ', V(U('mud','raf','damma')), CACHE('هِيَ')),
    M('مِنَ', H('suk'), LIAISON),
    M('الدَّمْعِ', MJ('kasra')),
    M('حَزَنًا', PU('fatha'), avec(['Pourquoi ces larmes ? De tristesse.','وَهُوَ جَوَابُ «لِمَاذَا؟».'],'deux'))]},
  {ref:'4:38', tr:'… ils dépensent leurs biens pour être vus des gens…', words:[
    M('يُنْفِقُونَ', [['يُنْفِقُونَ',RAF5],WAW]),
    M('أَمْوَالَهُمْ', [['أَمْوَالَ',MU('fatha'),['Dépenser quoi ? Leurs biens.','وَهُوَ جَوَابُ «مَاذَا؟».']],['هُمْ',MDX('suk')]]),
    M('رِئَاءَ', PU('fatha'), avec(['Dépenser pourquoi ? Pour se montrer.','وَهُوَ جَوَابُ «لِمَاذَا؟»، وَهُوَ مُضَافٌ.'],'dhal')),
    M('النَّاسِ', MDF('kasra'))]},
  {ref:'17:59', tr:'… et Nous n’envoyons les signes que pour avertir par la crainte.', words:[
    M('وَمَا', [['وَ',H('fat')],['مَا',H('suk'),['Il nie.','وَهِيَ نَافِيَةٌ.']]]),
    M('نُرْسِلُ', V(U('mud','raf','damma')), CACHE('نَحْنُ')),
    M('بِالْآيَاتِ', [['بِـ',H('kas')],['الْآيَاتِ',MJ('kasra')]]),
    M('إِلَّا', H('suk'), ['Avec مَا, il donne « ne… que ».','وَهِيَ مَعَ «مَا» لِلْحَصْرِ.']),
    M('تَخْوِيفًا', PU('fatha'), avec(['Envoyer pourquoi ? Pour avertir par la crainte.','وَهُوَ جَوَابُ «لِمَاذَا؟».'],'hal'))]},
  {ref:'21:107', tr:'Et Nous ne t’avons envoyé que par miséricorde pour les mondes.', words:[
    M('وَمَا', [['وَ',H('fat')],['مَا',H('suk'),['Il nie.','وَهِيَ نَافِيَةٌ.']]]),
    M('أَرْسَلْنَاكَ', [['أَرْسَلْـ',V(Q('madi','suk'))],['ـنَا',FX('suk')],['كَ',MX('fat'),['Envoyer qui ? Toi, le Prophète.','وَهُوَ الْمُرْسَلُ.']]]),
    M('إِلَّا', H('suk'), ['Avec مَا, il donne « ne… que ».','وَهِيَ مَعَ «مَا» لِلْحَصْرِ.']),
    M('رَحْمَةً', PU('fatha'), avec(['Envoyer pourquoi ? Par miséricorde.','وَهُوَ جَوَابُ «لِمَاذَا؟».'],'hal')),
    M('لِلْعَالَمِينَ', [['لِـ',H('kas')],['الْعَالَمِينَ',MJ('ya')]])]},
  {ref:'21:35', tr:'… et Nous vous éprouvons par le mal et par le bien, pour vous tester…', words:[
    M('وَنَبْلُوكُمْ', [['وَ',H('fat')],['نَبْلُو',V(U('mud','raf','dammaq')),CACHE('نَحْنُ')],['كُمْ',MX('suk'),['Éprouver qui ? Vous.','وَهُوَ جَوَابُ «مَنْ؟».']]]),
    M('بِالشَّرِّ', [['بِـ',H('kas')],['الشَّرِّ',MJ('kasra')]]),
    M('وَالْخَيْرِ', [['وَ',H('fat')],['الْخَيْرِ',O(U('atf','jarr','kasra')),['Il est relié à الشَّرِّ.','عَلَى «الشَّرِّ».']]]),
    M('فِتْنَةً', PU('fatha'), avec(['Éprouver pourquoi ? Pour vous mettre à l’épreuve.','وَهُوَ جَوَابُ «لِمَاذَا؟».'],'deux'))]},
  {ref:'79:33', tr:'… pour votre jouissance et celle de vos bêtes.', words:[
    M('مَتَاعًا', PU('fatha'), avec(['L’action est dans les versets d’avant : Allah a étendu la terre et ancré les montagnes. Pourquoi ? Pour que vous en profitiez.','وَالْفِعْلُ فِي الْآيَاتِ قَبْلَهُ.'],'mut')),
    M('لَكُمْ', [['لَـ',H('fat')],['كُمْ',PR('suk')]]),
    M('وَلِأَنْعَامِكُمْ', [['وَ',H('fat')],['لِـ',H('kas')],['أَنْعَامِ',MJ('kasra')],['كُمْ',MDX('suk')]])]},
  {ref:'17:31', tr:'Et ne tuez pas vos enfants par crainte de la pauvreté…', words:[
    M('وَلَا', [['وَ',H('fat')],['لَا',H('suk'),['Il interdit, et met le verbe au جَزْمٌ.','وَهِيَ نَاهِيَةٌ جَازِمَةٌ.']]]),
    M('تَقْتُلُوا', [['تَقْتُلُوا',V(U('mud','jazm','nonun'))],WAW]),
    M('أَوْلَادَكُمْ', [['أَوْلَادَ',MU('fatha'),['Ne pas tuer qui ? Vos enfants.','وَهُوَ جَوَابُ «مَنْ؟».']],['كُمْ',MDX('suk')]]),
    M('خَشْيَةَ', PU('fatha'), ['Quelle raison le verset rejette-t-il ? La crainte.','وَهُوَ جَوَابُ «لِمَاذَا؟»، وَهُوَ مُضَافٌ.']),
    M('إِمْلَاقٍ', MDF('kasra'), ['Crainte de quoi ? De la pauvreté.','وَالْمُضَافُ «خَشْيَةَ».'])]},
  {ref:'6:151', tr:'… et ne tuez pas vos enfants à cause de la pauvreté…', words:[
    M('وَلَا', [['وَ',H('fat')],['لَا',H('suk'),['Il interdit, et met le verbe au جَزْمٌ.','وَهِيَ نَاهِيَةٌ جَازِمَةٌ.']]]),
    M('تَقْتُلُوا', [['تَقْتُلُوا',V(U('mud','jazm','nonun'))],WAW]),
    M('أَوْلَادَكُمْ', [['أَوْلَادَ',MU('fatha')],['كُمْ',MDX('suk')]]),
    M('مِنْ', H('suk'), ['Cette fois, une préposition introduit la raison.','وَهِيَ هُنَا لِبَيَانِ السَّبَبِ.']),
    M('إِمْلَاقٍ', MJ('kasra'), ['Il dit pourquoi, mais مِنْ le met au جَرٌّ : ce n’est pas un مَفْعُولٌ لَهُ.','وَلَيْسَ مَفْعُولًا لَهُ فِي الْإِعْرَابِ.'])]},
  {ref:'76:9', tr:'Nous ne vous nourrissons que pour la Face d’Allah. Nous ne voulons de vous ni récompense ni remerciement.', words:[
    M('إِنَّمَا', H('suk'), ['« Ne… que ». Le مَا collé à إِنَّ bloque son effet.','وَقَدْ كَفَّتْ «مَا» «إِنَّ» عَنِ الْعَمَلِ.']),
    M('نُطْعِمُكُمْ', [['نُطْعِمُ',V(U('mud','raf','damma')),CACHE('نَحْنُ')],['كُمْ',MX('suk')]]),
    M('لِوَجْهِ', [['لِـ',H('kas'),['« Pour » : la raison est donnée par une préposition.','وَهِيَ لِبَيَانِ السَّبَبِ.']],['وَجْهِ',MJ('kasra')]]),
    M('اللَّهِ', MDF('kasra')),
    M('لَا', H('suk'), ['Il nie.','وَهِيَ نَافِيَةٌ.']),
    M('نُرِيدُ', V(U('mud','raf','damma')), CACHE('نَحْنُ')),
    M('مِنْكُمْ', [['مِنْ',H('suk')],['كُمْ',PR('suk')]]),
    M('جَزَاءً', MU('fatha'), ['Vouloir quoi ? Une récompense. Il répond à « quoi ? », pas à « pourquoi ? ».','وَهُوَ جَوَابُ «مَاذَا؟»، لَا «لِمَاذَا؟».']),
    M('وَلَا', [['وَ',H('fat')],['لَا',H('suk')]]),
    M('شُكُورًا', O(U('atf','nasb','fatha')), ['Il est relié à جَزَاءً.','عَلَى «جَزَاءً».'])]}
];

/* ---------- 5. Exercices ---------- */
const C15 = (set,ref,pre,hl,post,a,fr,arr) => ({k:'choice', set, ref, pre, hl, post, a, why:{fr,ar:arr}});
const T15 = (ref, words, a, qf, qa, wf, wa) => ({k:'tap', ref, words, a, q:{fr:qf, ar:qa}, why:{fr:wf, ar:wa}});
/* La bonne réponse en premier : l'ordre est mélangé à l'affichage. */
const S15 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w15 = t => `<span class="ar" lang="ar" dir="rtl">${t}</span>`;
const TAPL = ['Touche le <b>مَفْعُولٌ لَهُ</b>.','الْمِسِ <b>الْمَفْعُولَ لَهُ</b>.'];
L15.Q = [
  C15('lrole','2:207','وَمِنَ النَّاسِ مَنْ يَشْرِي نَفْسَهُ ','ابْتِغَاءَ',' مَرْضَاتِ اللَّهِ','mfl','« … qui vend sa propre personne, en recherchant l’agrément d’Allah. » Pourquoi ? Par recherche.','جَوَابُ «لِمَاذَا؟».'),
  C15('lrole','17:31','وَلَا تَقْتُلُوا أَوْلَادَكُمْ ','خَشْيَةَ',' إِمْلَاقٍ','mfl','« … par crainte de la pauvreté. » Un nom au نَصْبٌ, sans préposition, qui dit pourquoi.','جَوَابُ «لِمَاذَا؟».'),
  C15('lrole','6:151','وَلَا تَقْتُلُوا أَوْلَادَكُمْ مِنْ ','إِمْلَاقٍ','','zmaj','Piège ! « … à cause de la pauvreté. » Il dit pourquoi, mais مِنْ le met au جَرٌّ.','اسْمٌ مَجْرُورٌ بِـ«مِنْ».'),
  C15('lrole','76:9','لَا نُرِيدُ مِنْكُمْ ','جَزَاءً',' وَلَا شُكُورًا','mafb','« Nous ne voulons de vous ni récompense ni remerciement. » Vouloir quoi ? Une récompense.','جَوَابُ «مَاذَا؟»: مَفْعُولٌ بِهِ.'),
  C15('lrole','12:16','وَجَاءُوا أَبَاهُمْ ','عِشَاءً',' يَبْكُونَ','zzam','« Et ils vinrent à leur père, le soir, en pleurant. » Il dit quand, pas pourquoi.','جَوَابُ «مَتَى؟»: ظَرْفُ زَمَانٍ.'),
  C15('lrole','33:19','فَإِذَا جَاءَ ','الْخَوْفُ','','fail','« Puis, quand vient la peur… » La peur fait l’action de venir : elle est au رَفْعٌ.','الْخَوْفُ هُوَ الَّذِي جَاءَ.'),
  C15('lrole','2:109','لَوْ يَرُدُّونَكُمْ مِنْ بَعْدِ إِيمَانِكُمْ كُفَّارًا ','حَسَدًا',' مِنْ عِنْدِ أَنْفُسِهِمْ','mfl','« (Beaucoup aimeraient) vous ramener à la mécréance après votre foi, par jalousie. » Pourquoi ? Par jalousie.','جَوَابُ «لِمَاذَا؟».'),
  C15('lrole','8:25','وَاتَّقُوا ','فِتْنَةً',' لَا تُصِيبَنَّ الَّذِينَ ظَلَمُوا مِنْكُمْ خَاصَّةً','mafb','« Et craignez une épreuve… » Craindre quoi ? L’épreuve elle-même.','وَقَعَتِ التَّقْوَى عَلَى الْفِتْنَةِ: مَفْعُولٌ بِهِ.'),
  C15('lrole','2:74','وَإِنَّ مِنْهَا لَمَا يَهْبِطُ مِنْ ','خَشْيَةِ',' اللَّهِ','zmaj','« Et il en est (des pierres) qui s’effondrent par crainte d’Allah. » La kasra le montre : une préposition commande.','اسْمٌ مَجْرُورٌ بِـ«مِنْ».'),
  C15('lrole','3:8','وَهَبْ لَنَا مِنْ لَدُنْكَ ','رَحْمَةً','','mafb','« Et accorde-nous, de Ta part, une miséricorde. » Accorder quoi ? Une miséricorde.','جَوَابُ «مَاذَا؟»: مَفْعُولٌ بِهِ.'),
  C15('lrole','71:5','دَعَوْتُ قَوْمِي ','لَيْلًا',' وَنَهَارًا','zzam','« J’ai appelé mon peuple, de nuit et de jour. » Quand ?','جَوَابُ «مَتَى؟»: ظَرْفُ زَمَانٍ.'),
  C15('lrole','10:90','فَأَتْبَعَهُمْ فِرْعَوْنُ وَجُنُودُهُ ','بَغْيًا',' وَعَدْوًا','mfl',...avec(['« Pharaon et ses armées les poursuivirent, par injustice et par hostilité. » Pourquoi ? Par injustice.','جَوَابُ «لِمَاذَا؟».'],'hal')),
  C15('lrole','4:160','فَبِ','ظُلْمٍ',' مِنَ الَّذِينَ هَادُوا','zmaj','« C’est à cause d’une injustice de ceux qui… » Le بِـ est une préposition collée au nom.','اسْمٌ مَجْرُورٌ بِالْبَاءِ.'),
  C15('lsens','17:100','لَأَمْسَكْتُمْ ','خَشْيَةَ',' الْإِنْفَاقِ','lpou','« … par crainte de dépenser. » La crainte est là avant le geste.','الْخَشْيَةُ قَبْلَ الْإِمْسَاكِ.'),
  C15('lsens','2:272','وَمَا تُنْفِقُونَ إِلَّا ','ابْتِغَاءَ',' وَجْهِ اللَّهِ','lbut','« Et vous ne dépensez qu’en recherchant la Face d’Allah. » C’est ce qu’on vise.','وَجْهُ اللَّهِ هُوَ الْمَقْصُودُ.'),
  C15('lsens','2:243','خَرَجُوا مِنْ دِيَارِهِمْ وَهُمْ أُلُوفٌ ','حَذَرَ',' الْمَوْتِ','lpou','« Ils sortirent de leurs demeures, par milliers, par crainte de la mort. » La peur les a poussés dehors.','الْخَوْفُ دَفَعَهُمْ إِلَى الْخُرُوجِ.'),
  C15('lsens','17:59','وَمَا نُرْسِلُ بِالْآيَاتِ إِلَّا ','تَخْوِيفًا','','lbut','« … que pour avertir par la crainte. » C’est l’effet voulu.','التَّخْوِيفُ مَقْصُودٌ بِالْإِرْسَالِ.'),
  C15('lsens','3:19','إِلَّا مِنْ بَعْدِ مَا جَاءَهُمُ الْعِلْمُ ','بَغْيًا',' بَيْنَهُمْ','lpou','« (Ils ne se sont divisés) qu’après que la science leur fut venue, par agressivité entre eux. » L’injustice a causé la division.','الْبَغْيُ سَبَبُ الِاخْتِلَافِ.'),
  C15('lsens','2:264','كَالَّذِي يُنْفِقُ مَالَهُ ','رِئَاءَ',' النَّاسِ','lbut',...avec(['« Comme celui qui dépense son bien pour être vu des gens. » Il cherche leur regard.','يُرِيدُ أَنْ يَرَاهُ النَّاسُ.'],'hal')),
  C15('lsens','9:92','وَأَعْيُنُهُمْ تَفِيضُ مِنَ الدَّمْعِ ','حَزَنًا','','lpou',...avec(['« Leurs yeux débordant de larmes, de tristesse. » La tristesse fait couler les larmes.','الْحَزَنُ سَبَبُ الدَّمْعِ.'],'deux')),
  C15('lsens','3:7','فَيَتَّبِعُونَ مَا تَشَابَهَ مِنْهُ ','ابْتِغَاءَ',' الْفِتْنَةِ','lbut','« Ils suivent ce qui en est équivoque, en recherchant le trouble. » ابْتِغَاء, « recherche », annonce toujours un but.','الِابْتِغَاءُ طَلَبٌ لِغَايَةٍ.'),
  T15('2:19',['يَجْعَلُونَ','أَصَابِعَهُمْ','فِي','آذَانِهِمْ','مِنَ','الصَّوَاعِقِ','حَذَرَ','الْمَوْتِ'],6,...TAPL,'« … par crainte de la mort. » الصَّوَاعِقِ, « la foudre », suit une préposition ; الْمَوْتِ complète حَذَرَ.','«حَذَرَ» مَفْعُولٌ لَهُ، وَ«الصَّوَاعِقِ» مَجْرُورٌ بِـ«مِنْ».'),
  T15('13:22',['وَالَّذِينَ','صَبَرُوا','ابْتِغَاءَ','وَجْهِ','رَبِّهِمْ'],2,...TAPL,'« Et ceux qui ont patienté en recherchant la Face de leur Seigneur. » Patienter pourquoi ?','«ابْتِغَاءَ» مَفْعُولٌ لَهُ، وَ«وَجْهِ» مُضَافٌ إِلَيْهِ.'),
  T15('4:114',['وَمَنْ','يَفْعَلْ','ذَٰلِكَ','ابْتِغَاءَ','مَرْضَاتِ','اللَّهِ'],3,...TAPL,'« Et quiconque fait cela en recherchant l’agrément d’Allah… » ذَٰلِكَ répond à « quoi ? » : c’est le مَفْعُولٌ بِهِ.','«ذَٰلِكَ» مَفْعُولٌ بِهِ، وَ«ابْتِغَاءَ» مَفْعُولٌ لَهُ.'),
  T15('21:35',['وَنَبْلُوكُمْ','بِالشَّرِّ','وَالْخَيْرِ','فِتْنَةً'],3,...TAPL,...avec(['« Et Nous vous éprouvons par le mal et par le bien, pour vous tester. » Les deux mots du milieu disent par quoi, au جَرٌّ.','«فِتْنَةً» مَفْعُولٌ لَهُ مَنْصُوبٌ.'],'deux')),
  T15('2:265',['يُنْفِقُونَ','أَمْوَالَهُمُ','ابْتِغَاءَ','مَرْضَاتِ','اللَّهِ'],2,...TAPL,'« Ils dépensent leurs biens, en recherchant l’agrément d’Allah. » Quoi ? Leurs biens. Pourquoi ? Par recherche.','«أَمْوَالَ» مَفْعُولٌ بِهِ، وَ«ابْتِغَاءَ» مَفْعُولٌ لَهُ.'),
  T15('9:82',['فَلْيَضْحَكُوا','قَلِيلًا','وَلْيَبْكُوا','كَثِيرًا','جَزَاءً'],4,...TAPL,...avec(['« Qu’ils rient un peu, et qu’ils pleurent beaucoup, en rétribution… » قَلِيلًا et كَثِيرًا disent combien, جَزَاءً dit pourquoi.','«جَزَاءً» جَوَابُ «لِمَاذَا؟».'],'mut')),
  S15('2:207',`Dans ${w15('يَشْرِي نَفْسَهُ ابْتِغَاءَ مَرْضَاتِ اللَّهِ')}, quelle question fait trouver ${w15('ابْتِغَاءَ')} ?`,'أَيُّ سُؤَالٍ جَوَابُهُ «ابْتِغَاءَ» فِي «يَشْرِي نَفْسَهُ ابْتِغَاءَ مَرْضَاتِ اللَّهِ»؟',
    [['لِمَاذَا فُعِلَ الْفِعْلُ؟','pourquoi l’action a-t-elle été faite ?',''],['عَلَى مَاذَا وَقَعَ الْفِعْلُ؟','sur quoi l’action est-elle tombée ?',''],['مَتَى وَقَعَ الْفِعْلُ؟','quand l’action a-t-elle eu lieu ?','']],'« Sur quoi ? » mène à نَفْسَهُ, le مَفْعُولٌ بِهِ. « Quand ? » mène au ظَرْفُ زَمَانٍ.','«عَلَى مَاذَا؟» لِلْمَفْعُولِ بِهِ، وَ«مَتَى؟» لِظَرْفِ الزَّمَانِ.'),
  S15('17:100',`Quelle est la formule de ${w15('خَشْيَةَ')} dans ${w15('لَأَمْسَكْتُمْ خَشْيَةَ الْإِنْفَاقِ')} ?`,'مَا إِعْرَابُ «خَشْيَةَ» فِي «لَأَمْسَكْتُمْ خَشْيَةَ الْإِنْفَاقِ»؟',
    [[phrase(PU('fatha')),'',''],[phrase(MU('fatha')),'',''],[phrase(MDF('kasra')),'','']],'Il dit pourquoi vous retiendriez, pas ce que vous retiendriez.','جَوَابُ «لِمَاذَا؟»، لَا «مَاذَا؟».'),
  S15('2:19',`Quelle est la formule de ${w15('الْمَوْتِ')} dans ${w15('حَذَرَ الْمَوْتِ')} ?`,'مَا إِعْرَابُ «الْمَوْتِ» فِي «حَذَرَ الْمَوْتِ»؟',
    [[phrase(MDF('kasra')),'',''],[phrase(PU('fatha')),'',''],[phrase(MJ('kasra')),'','']],'La raison est حَذَرَ, « la crainte ». الْمَوْتِ la complète, et aucune préposition ne le précède.','«حَذَرَ» مَفْعُولٌ لَهُ، وَهُوَ الْمُضَافُ.'),
  S15('2:109',`Pourquoi ${w15('حَسَدًا')} (2:109) a-t-il un tanwîn, et pas ${w15('خَشْيَةَ')} dans ${w15('خَشْيَةَ إِمْلَاقٍ')} (17:31) ?`,'لِمَاذَا نُوِّنَ «حَسَدًا»، وَلَمْ يُنَوَّنْ «خَشْيَةَ» فِي «خَشْيَةَ إِمْلَاقٍ»؟',
    [['«خَشْيَةَ» مُضَافٌ','خَشْيَةَ est complété par le mot suivant',''],['«خَشْيَةَ» مَبْنِيٌّ','خَشْيَةَ est un mot figé',''],['«خَشْيَةَ» مَجْرُورٌ','خَشْيَةَ est au جَرٌّ','']],'Un nom complété par un autre perd son tanwîn. Les deux mots sont مَفْعُولٌ لَهُ, au نَصْبٌ.','الْمُضَافُ لَا يُنَوَّنُ، وَكِلَاهُمَا مَفْعُولٌ لَهُ مَنْصُوبٌ.'),
  S15('32:16',`Quelle est la formule de ${w15('طَمَعًا')} dans ${w15('خَوْفًا وَطَمَعًا')} ?`,'مَا إِعْرَابُ «طَمَعًا» فِي «خَوْفًا وَطَمَعًا»؟',
    [[phrase(U('atf','nasb','fatha')),'',''],[phrase(MU('fatha')),'',''],[phrase(U('atf','jarr','kasra')),'','']],'Lui aussi dit pourquoi, mais il est relié à خَوْفًا par « et » : il en suit l’état, le نَصْبٌ.','مَعْطُوفٌ عَلَى «خَوْفًا»، وَالْمَعْطُوفُ يَتْبَعُ مَا قَبْلَهُ.'),
  S15('4:164',`Pourquoi ${w15('تَكْلِيمًا')} n’est-il pas مَفْعُولٌ لَهُ dans ${w15('وَكَلَّمَ اللَّهُ مُوسَىٰ تَكْلِيمًا')} ?`,'لِمَاذَا لَا يُعْرَبُ «تَكْلِيمًا» مَفْعُولًا لَهُ فِي «وَكَلَّمَ اللَّهُ مُوسَىٰ تَكْلِيمًا»؟',
    [['هُوَ مَصْدَرُ الْفِعْلِ نَفْسِهِ','il reprend le verbe lui-même, sans l’expliquer',''],['سَبَقَهُ حَرْفُ جَرٍّ','une préposition le précède',''],['هُوَ اسْمُ زَمَانٍ','c’est un nom de temps','']],'« Et Allah parla à Moïse, de vive parole. » كَلَّمَ et تَكْلِيمًا sont le même mot, en verbe puis en nom. Ce sera la leçon 17.','هُوَ مَفْعُولٌ مُطْلَقٌ يُؤَكِّدُ الْفِعْلَ، وَلَا يُبَيِّنُ سَبَبَهُ.')
];
L15.ui.quiz = newQuiz(L15.Q.length);

/* ---------- 6. Fiche ---------- */
L15.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="card"><p style="margin:0">${T(`<b>${ar('الْمَفْعُولُ لَهُ')}</b>, ou ${ar('الْمَفْعُولُ لِأَجْلِهِ')} : le nom qui donne la raison de l’action. Il répond à ${ar('لِمَاذَا؟')}, « pourquoi ? », et il est toujours au ${ar('نَصْبٌ')}.`,'<b>الْمَفْعُولُ لَهُ</b> أَوِ <b>الْمَفْعُولُ لِأَجْلِهِ</b>: اسْمٌ يُبَيِّنُ سَبَبَ الْفِعْلِ، وَهُوَ جَوَابُ: لِمَاذَا فُعِلَ الْفِعْلُ؟ وَحُكْمُهُ النَّصْبُ.')}</p></div>
  <div class="tbl-wrap" style="margin-top:12px"><table>
    <thead><tr><th>${T('La raison','السَّبَبُ')}</th><th>${T('Se traduit','مَعْنَاهُ')}</th><th>${T('Mots fréquents','أَشْهَرُ أَلْفَاظِهِ')}</th><th>${T('Exemple','الْمِثَالُ')}</th></tr></thead>
    <tbody>
      ${[['nak','دَافِعٌ','« par… » : elle pousse à agir','يَسْبِقُ الْفِعْلَ','خَشْيَةَ، حَذَرَ، خَوْفًا، حَسَدًا، بَغْيًا، حَزَنًا',['خَشْيَةَ الْإِنْفَاقِ','17:100']],['mar','غَايَةٌ','« pour… » : elle est visée','يُقْصَدُ بِالْفِعْلِ','ابْتِغَاءَ، رِئَاءَ، تَخْوِيفًا',['ابْتِغَاءَ مَرْضَاتِ اللَّهِ','2:207']]]
        .map(r=>`<tr class="${r[0]}"><td class="fam">${ar(r[1])}</td><td>${T(r[2],r[3])}</td><td>${ar(r[4])}</td><td>${ar(r[5][0])} <small>${AN(r[5][1])}</small></td></tr>`).join('')}
    </tbody>
  </table></div>
  <p class="step-label">${T('Ses deux allures, et le cas à part','صُورَتَاهُ، وَمَا لَيْسَ مِنْهُ')}</p>
  ${ROWS([['zah',['فَأَتْبَعَهُمْ فِرْعَوْنُ وَجُنُودُهُ بَغْيًا','10:90'],'مُنَوَّنٌ',{fr:'Seul : il porte le tanwîn.',ar:'غَيْرُ مُضَافٍ.'}],
          ['zah',['حَذَرَ الْمَوْتِ','2:19'],'مُضَافٌ',{fr:'Avec une suite au جَرٌّ : pas de tanwîn.',ar:'وَمَا بَعْدَهُ مُضَافٌ إِلَيْهِ.'}],
          ['jarr',['مِنْ إِمْلَاقٍ','6:151'],'مَجْرُورٌ',{fr:'Une préposition précède : ce n’est plus un مَفْعُولٌ لَهُ.',ar:'سَبَقَهُ حَرْفُ جَرٍّ، فَلَيْسَ مَفْعُولًا لَهُ.'}]])}
  <div class="note">${T(`Trois pièges. <b>1.</b> Le même nom peut répondre à « quoi ? » : dans ${ar('لَا نُرِيدُ مِنْكُمْ جَزَاءً')} (76:9), il est ${ar('مَفْعُولٌ بِهِ')}. <b>2.</b> Après ${ar('لِـ')}, ${ar('مِنْ')} ou ${ar('بِـ')}, le nom est au ${ar('جَرٌّ')}. <b>3.</b> Un nom tiré du verbe lui-même, comme ${ar('تَكْلِيمًا')} après ${ar('كَلَّمَ')} (4:164), n’explique rien : il renforce.`,
                         'اِنْتَبِهْ: <b>١.</b> قَدْ يَكُونُ الْمَصْدَرُ مَفْعُولًا بِهِ، كَـ«جَزَاءً» فِي «لَا نُرِيدُ مِنْكُمْ جَزَاءً». <b>٢.</b> إِذَا سَبَقَتْهُ اللَّامُ أَوْ «مِنْ» أَوِ الْبَاءُ فَهُوَ مَجْرُورٌ. <b>٣.</b> مَصْدَرُ الْفِعْلِ نَفْسِهِ، كَـ«تَكْلِيمًا» بَعْدَ «كَلَّمَ»، يُؤَكِّدُ وَلَا يُبَيِّنُ السَّبَبَ.')}</div>
  <div class="note">${T(`<b>Deux analyses possibles.</b> Certains de ces mots se lisent aussi ${ar('حَالٌ')} (« dans quel état ? », leçon 18), comme ${ar('خَوْفًا')} (32:16), ou ${ar('مَفْعُولٌ مُطْلَقٌ')} (leçon 17), comme ${ar('جَزَاءً')} (9:82). Le mot reste au ${ar('نَصْبٌ')}.`,
                         '<b>إِعْرَابَانِ جَائِزَانِ:</b> يُعْرَبُ بَعْضُ هَذِهِ الْأَسْمَاءِ حَالًا أَيْضًا، كَـ«خَوْفًا»، أَوْ مَفْعُولًا مُطْلَقًا، كَـ«جَزَاءً» فِي «وَلْيَبْكُوا كَثِيرًا جَزَاءً». وَهُوَ مَنْصُوبٌ عَلَى كُلِّ حَالٍ.')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Trouve l’action, puis demande pourquoi : le nom d’action au نَصْبٌ qui répond sans préposition est le مَفْعُولٌ لَهُ.',
        'اِبْحَثْ عَنِ الْفِعْلِ، ثُمَّ اسْأَلْ: لِمَاذَا فُعِلَ؟ فَالْمَصْدَرُ الْمَنْصُوبُ الَّذِي يُجِيبُ بِلَا حَرْفِ جَرٍّ مَفْعُولٌ لَهُ.')}
  </div>
  ${finishBlock(L15)}
  ${nextBlock(15)}`;

registerLesson(L15);
})();
