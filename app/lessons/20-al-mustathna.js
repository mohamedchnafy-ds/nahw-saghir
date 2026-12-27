/* lessons/20-al-mustathna.js
   Leçon 20 — الْمُسْتَثْنَى (livre p. 27-28 · PDF p. 47, moitié basse, et p. 49, moitié haute)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre donne : la définition, les trois piliers, les outils, les trois cas avec إِلَّا, puis غَيْرٌ et سِوًى,
   puis عَدَا, خَلَا, حَاشَا. Les deux questions, la question qui nie, l'exception « coupée », le غَيْرُ qui décrit
   et le sosie إِنْ + لَا sont des ajouts, signalés à l'élève. */
(function(){
const L20 = { id:'l20', idx:19, title:{fr:'Tous, sauf…', ar:'الْمُسْتَثْنَى'}, titleAr:'الْمُسْتَثْنَى',
  labName:{fr:'Sauf…', ar:'الْمُخْتَبَرُ'},
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{m:0, k:0, w:0, x:0, n:0, bad:null, sw:null, sk:{}, st:{}, la:{}} } };
const {Q, U, X, phrase, line, CARDS} = IRAB;

/* Raccourcis. V verbe ; FX, FU son sujet (pronom, nom) ; MX, MU son complément ;
   ST le مُسْتَثْنًى au نَصْبٌ, BD celui qui suit le cas du groupe ; O : tout autre mot ; H : particule ; ILLA : l'outil. */
const as = (c, o) => Object.assign({}, o, {c});
const V = o => as('fiil', o);
const FX = b => as('fail', X('fail','raf',b));
const MU = g => as('mafb', U('maf','nasb',g)), MX = b => as('mafb', X('maf','nasb',b));
const ST = g => as('mst', U('mst','nasb',g)), BD = g => as('bdl', U('bdm','raf',g));
const O = o => as('reste', o), H = b => O(Q('harf', b)), ILLA = as('ada', Q('harf','suk'));
const MJ = g => O(U('majr','jarr',g)), PR = b => O(X('pron','jarr',b));
const MDF = g => O(U('mdf','jarr',g)), MDX = b => O(X('mdf','jarr',b));

/* ---------- 1. Carte ---------- */
L20.schema = {
  h1:{fr:'La carte : mettre à part', ar:'الْخَرِيطَةُ: الْمُسْتَثْنَى'},
  prof:{fr:'« Tous, sauf un. » L’exception a toujours un outil, le plus souvent إِلَّا. La fin du mot qui le suit dépend de ce qui vient <b>avant</b>.',
        ar:'«الْكُلُّ إِلَّا وَاحِدًا». لِلِاسْتِثْنَاءِ أَدَاةٌ، أَشْهَرُهَا «إِلَّا»، وَإِعْرَابُ مَا بَعْدَهَا يَتَوَقَّفُ عَلَى مَا <b>قَبْلَهَا</b>.'}
};
L20.tree = N('الْمُسْتَثْنَى','le mot mis à part','zah',I('Le nom qui vient après un outil d’exception : « sauf… ».','اسْمٌ يَأْتِي بَعْدَ أَدَاةٍ مِنْ أَدَوَاتِ الِاسْتِثْنَاءِ.'),null,[
  N('أَرْكَانُهُ','trois piliers','harf',I('Le groupe, l’outil, et le mot qu’on retire du groupe.','الْمُسْتَثْنَى مِنْهُ، وَالْأَدَاةُ، وَالْمُسْتَثْنَى.'),null,[
    N('الْمُسْتَثْنَى مِنْهُ','le groupe',null,I('Ceux dont on parle d’abord. Ici, le و : « ils se prosternèrent ».','هُوَ هُنَا وَاوُ الْجَمَاعَةِ فِي «سَجَدُوا».'),[['فَسَجَدُوا إِلَّا إِبْلِيسَ','2:34']]),
    N('الْأَدَاةُ','l’outil',null,I('إِلَّا surtout ; puis غَيْرٌ et سِوًى ; puis عَدَا, خَلَا et حَاشَا.','«إِلَّا»، وَ«غَيْرٌ» وَ«سِوًى»، وَ«عَدَا» وَ«خَلَا» وَ«حَاشَا».')),
    N('الْمُسْتَثْنَى','le mot retiré',null,I('Celui que l’on met à part : Iblîs ne s’est pas prosterné.','هُوَ الَّذِي أُخْرِجَ مِنَ الْحُكْمِ.'),[['إِلَّا إِبْلِيسَ','2:34']])
  ]),
  N('بَعْدَ «إِلَّا»','trois cas','mar',I('Deux questions suffisent : le groupe est-il nommé ? la phrase est-elle niée ?','سُؤَالَانِ: هَلْ ذُكِرَ الْمُسْتَثْنَى مِنْهُ؟ وَهَلِ الْكَلَامُ مَنْفِيٌّ؟'),null,[
    N('تَامٌّ مُثْبَتٌ','groupe nommé, phrase affirmée','zah',I('Une seule possibilité : le نَصْبٌ.','يَجِبُ نَصْبُ الْمُسْتَثْنَى.'),[['فَسَجَدُوا إِلَّا إِبْلِيسَ','2:34']]),
    N('تَامٌّ مَنْفِيٌّ','groupe nommé, phrase niée','nak',I('Deux possibilités : il suit le cas du groupe (بَدَلٌ), ou il est au نَصْبٌ.','يَجُوزُ أَنْ يَكُونَ بَدَلًا، وَأَنْ يُنْصَبَ.'),[['مَا فَعَلُوهُ إِلَّا قَلِيلٌ','4:66']]),
    N('نَاقِصٌ','groupe absent','far',I('Fais comme si إِلَّا n’était pas là : le mot prend le rôle qui manque.','يُعْرَبُ بِحَسَبِ مَوْقِعِهِ، كَأَنَّ «إِلَّا» غَيْرُ مَوْجُودَةٍ.'),[['وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ','3:144']])
  ]),
  N('غَيْرٌ وَسِوًى','deux noms','jarr',I('Le mot retiré est après eux, au جَرٌّ. Et غَيْرٌ prend la fin que ce mot aurait eue après إِلَّا.','مَا بَعْدَهُمَا مُضَافٌ إِلَيْهِ، وَهُمَا يَأْخُذَانِ إِعْرَابَ مَا بَعْدَ «إِلَّا».'),[['غَيْرَ بَيْتٍ','51:36']]),
  N('عَدَا وَخَلَا وَحَاشَا','deux analyses','nasb',I('Prépositions, avec le جَرٌّ, ou verbes au passé, avec le نَصْبٌ. Le Coran ne les emploie pas pour dire « sauf ».','حُرُوفُ جَرٍّ، أَوْ أَفْعَالٌ مَاضِيَةٌ تَنْصِبُ مَفْعُولًا بِهِ.'))
]);

/* ---------- 2. Le prof ---------- */
/* Phrase animée : [[mots, 'S:V', couleur, étiquette], …] ; la référence vient du premier groupe */
const SENT = (ws, tr) => `<div class="sentence" lang="ar" dir="rtl">${ws.map((w,i)=>`<span class="w ${w[2]}" style="--i:${i}"><span class="w-ar">${w[0]}</span><span class="w-tag">${w[3]}</span></span>`).join('')}</div>
  <p class="trans">${T(`« ${tr} » `,'')}${refTag(ws[0][1])}</p>`;
/* Fiche d'exemple : [couleur, [texte, 'S:V'], étiquette arabe, {fr, ar}] */
const ROWS = rows => `<div class="glue">${rows.map((r,i)=>`<div class="card ${r[0]}" style="padding:10px 14px;border-inline-start:4px solid var(--c)">
    <div class="glue-row" style="border:0;padding:0;justify-content:space-between;background:none"><span class="glue-whole" style="--i:${i}">${r[1][0]}</span><span class="chip">${ar(r[2])}</span></div>
    <p class="small" style="margin:4px 0 0">${L(r[3])} ${refTag(r[1][1])}</p></div>`).join('')}</div>`;
/* Les trois cas : [couleur, nom, question 1, question 2, résultat] */
const CASES = () => `<div class="glue">${[['zah','تَامٌّ مُثْبَتٌ',['nommé','مَذْكُورٌ'],['affirmée','مُثْبَتٌ'],['نَصْبٌ, toujours','وَاجِبُ النَّصْبِ']],['nak','تَامٌّ مَنْفِيٌّ',['nommé','مَذْكُورٌ'],['niée','مَنْفِيٌّ'],['le cas du groupe, ou نَصْبٌ','بَدَلٌ، أَوْ مَنْصُوبٌ']],['far','نَاقِصٌ',['absent','غَيْرُ مَذْكُورٍ'],['niée','مَنْفِيٌّ'],['le rôle qui manque','بِحَسَبِ مَوْقِعِهِ']]].map((r,i)=>`<div class="card ${r[0]}" style="padding:10px 14px;border-inline-start:4px solid var(--c)">
    <div class="glue-row" style="border:0;padding:0;justify-content:space-between;background:none"><span class="glue-whole" style="--i:${i}">${r[1]}</span><span class="chip"${T(' dir="ltr"','')}>${T(r[4][0],r[4][1])}</span></div>
    <p class="small" style="margin:4px 0 0">${T(`Groupe : <b>${r[2][0]}</b>. Phrase : <b>${r[3][0]}</b>.`,`الْمُسْتَثْنَى مِنْهُ: <b>${r[2][1]}</b>. الْكَلَامُ: <b>${r[3][1]}</b>.`)}</p></div>`).join('')}</div>`;
const MST = 'مُسْتَثْنًى', MNH = 'مُسْتَثْنًى مِنْهُ', ADA = 'أَدَاةٌ', BDL = 'بَدَلٌ', MDI = 'مُضَافٌ إِلَيْهِ';
L20.prof = [
  () => `${K2()}
    <h1>${T('Tous… sauf un','الْكُلُّ إِلَّا وَاحِدًا')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Allah ordonne aux anges de se prosterner devant Adam. Ils obéissent. Puis un petit mot arrive, إِلَّا, et l’un d’eux est mis à part.','أَمَرَ اللَّهُ الْمَلَائِكَةَ بِالسُّجُودِ لِآدَمَ فَسَجَدُوا. ثُمَّ جَاءَتْ «إِلَّا» فَأَخْرَجَتْ وَاحِدًا.')}</p>
    </div>
    ${SENT([['فَسَجَدُوا','2:34','raf',MNH],['إِلَّا','2:34','harf',ADA],['إِبْلِيسَ','2:34','zah',MST]],'… ils se prosternèrent, sauf Iblîs…')}
    ${CARDS([['إِبْلِيسَ','2:34',ST('fatha')]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`<b>Trois piliers.</b> Le <b>groupe</b>, ${ar('الْمُسْتَثْنَى مِنْهُ')} : ici le ${ar('و')}, « ils ». L’<b>outil</b>, ${ar('أَدَاةُ الِاسْتِثْنَاءِ')}. Et le <b>mot retiré</b>, ${ar('الْمُسْتَثْنَى')}.`,'<b>ثَلَاثَةُ أَرْكَانٍ:</b> <b>الْمُسْتَثْنَى مِنْهُ</b>، وَهُوَ هُنَا وَاوُ الْجَمَاعَةِ، وَ<b>أَدَاةُ الِاسْتِثْنَاءِ</b>، وَ<b>الْمُسْتَثْنَى</b>.')}</p></div>
    <div class="note">${T('Iblîs était-il un ange ? Pour beaucoup, non : il est d’une autre espèce que le groupe. On parle alors d’exception « coupée », مُنْقَطِعٌ. Ici, le نَصْبٌ ne change pas. Ce point complète le livre.','إِنْ كَانَ إِبْلِيسُ مِنْ غَيْرِ جِنْسِ الْمَلَائِكَةِ فَالِاسْتِثْنَاءُ «مُنْقَطِعٌ»، وَالنَّصْبُ هُنَا ثَابِتٌ عَلَى الْقَوْلَيْنِ. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Deux questions, trois cas','سُؤَالَانِ وَثَلَاثَةُ أَحْوَالٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Avec إِلَّا, ne regarde pas tout de suite le mot d’après. Regarde <b>avant</b>. Un : le groupe est-il nommé ? Deux : la phrase est-elle niée ?','مَعَ «إِلَّا» اُنْظُرْ إِلَى مَا <b>قَبْلَهَا</b>: هَلْ ذُكِرَ الْمُسْتَثْنَى مِنْهُ؟ وَهَلِ الْكَلَامُ مَنْفِيٌّ؟')}</p>
    </div>
    ${CASES()}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`<b>Les noms des cas.</b> ${ar('تَامٌّ')}, « complet » : le groupe est là. ${ar('نَاقِصٌ')}, « incomplet » : il manque. ${ar('مُثْبَتٌ')}, « affirmé ». ${ar('مَنْفِيٌّ')}, « nié ».`,'<b>التَّامُّ</b>: مَا ذُكِرَ فِيهِ الْمُسْتَثْنَى مِنْهُ. وَ<b>النَّاقِصُ</b>: مَا لَمْ يُذْكَرْ فِيهِ.')}</p></div>
    <div class="note">${T(`Une question peut nier, elle aussi : ${ar('هَلْ … إِلَّا …')}, « y a-t-il… sinon… ? », veut dire « il n’y a que… ». Et ${ar('إِنْ … إِلَّا …')} veut souvent dire « ne… que ». Cette remarque complète le livre.`,'وَقَدْ يَكُونُ الِاسْتِفْهَامُ بِمَعْنَى النَّفْيِ: «هَلْ … إِلَّا …». وَ«إِنْ» قَبْلَ «إِلَّا» كَثِيرًا مَا تَكُونُ نَافِيَةً. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Cas 1 : complet et affirmé','التَّامُّ الْمُثْبَتُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Le groupe est nommé, rien n’est nié. C’est le cas le plus simple : le mot retiré est au نَصْبٌ, sans discussion.','ذُكِرَ الْمُسْتَثْنَى مِنْهُ وَلَا نَفْيَ، فَالنَّصْبُ وَاجِبٌ.')}</p>
    </div>
    ${ROWS([['zah',['قُمِ اللَّيْلَ إِلَّا قَلِيلًا','73:2'],MST,{fr:'« Lève-toi la nuit, sauf une petite partie. » Le groupe : la nuit entière.',ar:'الْمُسْتَثْنَى مِنْهُ «اللَّيْلَ».'}],
            ['zah',['فَأَنْجَيْنَاهُ وَأَهْلَهُ إِلَّا امْرَأَتَهُ','7:83'],MST,{fr:'« Nous le sauvâmes, lui et sa famille, sauf sa femme. » Le groupe : la famille de Loth.',ar:'الْمُسْتَثْنَى مِنْهُ «أَهْلَهُ».'}],
            ['zah',['أَلْفَ سَنَةٍ إِلَّا خَمْسِينَ عَامًا','29:14'],MST,{fr:'« … mille ans moins cinquante années. » Le signe du نَصْبٌ est le ي. Et عَامًا est ton تَمْيِيزٌ de la leçon 19.',ar:'عَلَامَةُ نَصْبِهِ الْيَاءُ.'}],
            ['zah',['إِلَّا الَّذِينَ آمَنُوا','103:3'],MST,{fr:'« … sauf ceux qui ont cru. » Le groupe est au verset d’avant : الْإِنْسَانَ, l’être humain. الَّذِينَ est figé : il est en position de نَصْبٌ.',ar:'الْمُسْتَثْنَى مِنْهُ «الْإِنْسَانَ» فِي الْآيَةِ قَبْلَهَا، وَ«الَّذِينَ» فِي مَحَلِّ نَصْبٍ.'}]])}
    ${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Cas 2 : complet et nié','التَّامُّ الْمَنْفِيُّ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Le groupe est nommé, mais la phrase est niée. La grammaire ouvre alors deux portes : suivre le cas du groupe, ou rester au نَصْبٌ.','ذُكِرَ الْمُسْتَثْنَى مِنْهُ وَالْكَلَامُ مَنْفِيٌّ، فَيَجُوزُ وَجْهَانِ: أَنْ يَكُونَ بَدَلًا، أَوْ أَنْ يُنْصَبَ.')}</p>
    </div>
    ${ROWS([['nak',['مَا فَعَلُوهُ إِلَّا قَلِيلٌ مِنْهُمْ','4:66'],BDL,{fr:'« Ils ne l’auraient pas fait, sauf un petit nombre d’entre eux. » Le groupe est le و de فَعَلُوهُ, un sujet, donc au رَفْعٌ. قَلِيلٌ le suit.',ar:'بَدَلٌ مِنَ الْوَاوِ، وَهِيَ فَاعِلٌ، فَهُوَ مَرْفُوعٌ.'}],
            ['nak',['وَلَمْ يَكُنْ لَهُمْ شُهَدَاءُ إِلَّا أَنْفُسُهُمْ','24:6'],BDL,{fr:'« … et qui n’ont pas de témoins, sauf eux-mêmes. » شُهَدَاءُ est au رَفْعٌ, أَنْفُسُهُمْ aussi.',ar:'بَدَلٌ مِنْ «شُهَدَاءُ» مَرْفُوعٌ مِثْلُهُ.'}],
            ['nak',['لَا إِلَٰهَ إِلَّا اللَّهُ','47:19'],BDL,{fr:'« Pas de divinité, sauf Allah. » Voilà pourquoi tu dis اللَّهُ, avec une ḍamma. Il suit un pronom sous-entendu, au رَفْعٌ : « aucune divinité n’est vraie, sauf Allah ».',ar:'بَدَلٌ مِنَ الضَّمِيرِ الْمُسْتَتِرِ فِي الْخَبَرِ الْمَحْذُوفِ، وَالتَّقْدِيرُ: لَا إِلَٰهَ حَقٌّ.'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`<b>${ar('بَدَلٌ')}</b> veut dire « remplaçant » : le mot reprend le cas du groupe (tu l’étudieras à la leçon 27). Le choix vaut pour <b>tes</b> phrases. Dans le Coran, on lit comme on a reçu : en 4:66, la lecture d’Ibn ʿÂmir porte le ${ar('نَصْبٌ')}, les autres le ${ar('رَفْعٌ')}.`,'هَذَا التَّخْيِيرُ فِي كَلَامِكَ أَنْتَ، وَأَمَّا الْقُرْآنُ فَيُقْرَأُ كَمَا نُقِلَ: قَرَأَ ابْنُ عَامِرٍ فِي النِّسَاء ٦٦ بِالنَّصْبِ، وَالْبَاقُونَ بِالرَّفْعِ.')}</p></div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Cas 3 : le groupe manque','الِاسْتِثْنَاءُ النَّاقِصُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Ici, on ne dit pas « sauf » mais « ne… que ». Cache la négation et إِلَّا avec ta main : le mot retrouve un rôle que tu connais déjà.','مَعْنَاهُ الْحَصْرُ. اُسْتُرِ النَّفْيَ وَ«إِلَّا» بِيَدِكَ يَظْهَرْ لَكَ مَوْقِعُ الْكَلِمَةِ.')}</p>
    </div>
    ${ROWS([['mar',['وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ','3:144'],'خَبَرٌ',{fr:'« Muḥammad n’est qu’un messager. » Sans les deux mots : « Muḥammad… un messager ».',ar:'خَبَرُ «مُحَمَّدٌ».'}],
            ['raf',['فَهَلْ يُهْلَكُ إِلَّا الْقَوْمُ الْفَاسِقُونَ','46:35'],'نَائِبُ فَاعِلٍ',{fr:'« D’autres que les gens pervers seront-ils anéantis ? » Le verbe est passif et attend son remplaçant du sujet.',ar:'نَائِبُ فَاعِلِ «يُهْلَكُ».'}],
            ['nasb',['وَمَا يَخْدَعُونَ إِلَّا أَنْفُسَهُمْ','2:9'],'مَفْعُولٌ بِهِ',{fr:'« Ils ne trompent qu’eux-mêmes. » Tromper qui ? Eux-mêmes.',ar:'وَقَعَ عَلَيْهِ الْفِعْلُ.'}],
            ['zah',['وَمَا نُرْسِلُ بِالْآيَاتِ إِلَّا تَخْوِيفًا','17:59'],'مَفْعُولٌ لَهُ',{fr:'« Nous n’envoyons les signes que pour faire craindre. » Pourquoi ? Leçon 15 !',ar:'هُوَ سَبَبُ الْإِرْسَالِ.'}]])}
    <div class="note">${T(`« Cacher » est un jeu pour trouver le rôle : le sens du verset, lui, a besoin des deux mots. Ce ${ar('إِلَّا')} qui restreint est souvent appelé ${ar('أَدَاةُ حَصْرٍ')}, et le mot qui suit n’est pas dit ${ar('مُسْتَثْنًى')} dans son analyse.`,'وَالسَّتْرُ لِمَعْرِفَةِ الْمَوْقِعِ فَقَطْ، وَالْمَعْنَى لَا يَتِمُّ إِلَّا بِهِمَا. وَتُسَمَّى «إِلَّا» هُنَا أَدَاةَ حَصْرٍ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('غَيْرٌ et سِوًى : deux noms','غَيْرٌ وَسِوًى')}</h1>
    <div class="prof">${PROF()}
      <p>${T('إِلَّا est une particule : elle n’a pas de cas. غَيْرٌ est un nom. Il prend donc sur lui la fin que le mot aurait eue, et le mot passe au جَرٌّ.','«إِلَّا» حَرْفٌ، وَ«غَيْرٌ» اسْمٌ. فَهُوَ يَأْخُذُ إِعْرَابَ الْمُسْتَثْنَى، وَالْمُسْتَثْنَى يُجَرُّ بَعْدَهُ.')}</p>
    </div>
    ${CARDS([['غَيْرَ','51:36',MU('fatha')],['بَيْتٍ','51:36',as('mdfi',U('mdf','jarr','kasra'))]])}
    <div style="height:12px"></div>
    ${ROWS([['nasb',['فَمَا وَجَدْنَا فِيهَا غَيْرَ بَيْتٍ','51:36'],'مَفْعُولٌ بِهِ',{fr:'« Nous n’y trouvâmes qu’une maison… » Phrase niée, groupe absent : غَيْرَ est ce qu’on a trouvé.',ar:'اِسْتِثْنَاءٌ نَاقِصٌ، وَ«غَيْرَ» مَفْعُولُ «وَجَدْنَا».'}],
            ['zah',['حَضَرَ الطُّلَّابُ غَيْرَ خَالِدٍ',null],'نَصْبٌ',{fr:'« Les élèves sont venus, sauf Khâlid. » Cas 1 : le نَصْبٌ est sur غَيْرَ.',ar:'تَامٌّ مُثْبَتٌ.'}],
            ['nak',['مَا حَضَرَ الطُّلَّابُ غَيْرُ خَالِدٍ',null],'بَدَلٌ، أَوْ نَصْبٌ',{fr:'Cas 2 : غَيْرُ suit الطُّلَّابُ. On peut dire aussi غَيْرَ.',ar:'تَامٌّ مَنْفِيٌّ، وَيَجُوزُ «غَيْرَ».'}]])}
    <div class="note">${T(`<b>${ar('سِوًى')}</b> suit la même règle, mais son alif final empêche d’entendre la voyelle : son signe est supposé. Et attention, ${ar('غَيْرٌ')} n’est pas toujours une exception. Dans ${ar('أَجْرٌ غَيْرُ مَمْنُونٍ')} (95:6), « une récompense non interrompue », il décrit : c’est un ${ar('نَعْتٌ')}. Cette dernière remarque complète le livre.`,'وَ<b>«سِوًى»</b> مِثْلُهُ، وَعَلَامَتُهُ مُقَدَّرَةٌ عَلَى الْأَلِفِ. وَقَدْ يَكُونُ «غَيْرُ» نَعْتًا لَا اسْتِثْنَاءَ فِيهِ: «أَجْرٌ غَيْرُ مَمْنُونٍ» (التِّين ٦). وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('عَدَا, خَلَا, حَاشَا','عَدَا وَخَلَا وَحَاشَا')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Trois outils à deux visages. Tu choisis : ce sont des prépositions, ou bien des verbes. La fin du mot dit ton choix.','ثَلَاثُ أَدَوَاتٍ لَهَا وَجْهَانِ: حُرُوفُ جَرٍّ، أَوْ أَفْعَالٌ. وَآخِرُ الْكَلِمَةِ يُبَيِّنُ ذَلِكَ.')}</p>
    </div>
    ${ROWS([['jarr',['حَضَرَ الطُّلَّابُ خَلَا خَالِدٍ',null],'جَرٌّ',{fr:'خَلَا est une <b>préposition</b> : le nom qui suit est au جَرٌّ.',ar:'«خَلَا» <b>حَرْفُ جَرٍّ</b>.'}],
            ['nasb',['حَضَرَ الطُّلَّابُ خَلَا خَالِدًا',null],'نَصْبٌ',{fr:'خَلَا est un <b>verbe au passé</b>, son sujet هُوَ est caché, et خَالِدًا est son مَفْعُولٌ بِهِ.',ar:'«خَلَا» <b>فِعْلٌ مَاضٍ</b>، فَاعِلُهُ «هُوَ» مُسْتَتِرٌ، وَ«خَالِدًا» مَفْعُولٌ بِهِ.'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T('Les deux phrases ont le même sens : « Les élèves sont venus, sauf Khâlid. »','وَالْمَعْنَى وَاحِدٌ فِي الْجُمْلَتَيْنِ.')}</p></div>
    <div class="note">${T(`Aucun verset ne sert d’exemple ici : le Coran n’emploie pas ces trois mots pour dire « sauf ». Dans ${ar('حَاشَ لِلَّهِ')} (12:31), les femmes s’exclament « Allah est au-dessus de toute imperfection ! » : ce n’est pas une exception.`,'وَلَمْ تَرِدْ هَذِهِ الثَّلَاثَةُ لِلِاسْتِثْنَاءِ فِي الْقُرْآنِ. وَ«حَاشَ لِلَّهِ» (يُوسُف ٣١) لِلتَّنْزِيهِ، لَا لِلِاسْتِثْنَاءِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Un sosie, puis la méthode','شَبِيهٌ، ثُمَّ الطَّرِيقَةُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Un إِلَّا peut en cacher un autre. Si un <b>verbe</b> au جَزْمٌ le suit, ce sont peut-être deux mots soudés : إِنْ, « si », et لَا, « ne… pas ».','قَدْ تَكُونُ «إِلَّا» كَلِمَتَيْنِ: «إِنْ» الشَّرْطِيَّةَ وَ«لَا» النَّافِيَةَ، وَبَعْدَهُمَا <b>فِعْلٌ</b> مَجْزُومٌ.')}</p>
    </div>
    ${ROWS([['oth',['إِلَّا تَنْصُرُوهُ فَقَدْ نَصَرَهُ اللَّهُ','9:40'],'إِنْ + لَا',{fr:'« Si vous ne le secourez pas, Allah l’a déjà secouru. » Aucun groupe, aucun mot retiré. Le ن de تَنْصُرُونَهُ est tombé : جَزْمٌ.',ar:'شَرْطٌ لَا اسْتِثْنَاءَ فِيهِ، وَالْفِعْلُ مَجْزُومٌ بِحَذْفِ النُّونِ.'}]])}
    <div class="card" style="margin-top:12px">
      <p style="margin:0 0 8px">${T('<b>1. Quel est l’outil ?</b> Après غَيْرٌ et سِوًى, le mot est au جَرٌّ. Avec إِلَّا, continue.','<b>١. مَا الْأَدَاةُ؟</b> بَعْدَ «غَيْرٍ» وَ«سِوًى» جَرٌّ، وَمَعَ «إِلَّا» أَكْمِلْ.')}</p>
      <p style="margin:0 0 8px">${T('<b>2. Le groupe est-il nommé ?</b> Non : cache la négation et إِلَّا, et trouve le rôle.','<b>٢. هَلْ ذُكِرَ الْمُسْتَثْنَى مِنْهُ؟</b> إِنْ لَمْ يُذْكَرْ فَأَعْرِبْ بِحَسَبِ الْمَوْقِعِ.')}</p>
      <p style="margin:0">${T('<b>3. La phrase est-elle niée ?</b> Non : نَصْبٌ. Oui : le cas du groupe, ou نَصْبٌ.','<b>٣. هَلِ الْكَلَامُ مَنْفِيٌّ؟</b> إِنْ كَانَ مُثْبَتًا فَالنَّصْبُ، وَإِنْ كَانَ مَنْفِيًّا فَالْبَدَلُ أَوِ النَّصْبُ.')}</p>
    </div>
    <div class="note">${T('Le sosie complète le livre.','وَهَذَا الشَّبِيهُ زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`
];

/* ---------- 3. Laboratoire ----------
   Atelier 1 (phrases d'école) : deux interrupteurs, la négation et le groupe. FRAMES : v verbe, g groupe,
     e fin de phrase et fr sens, pour chaque cas ; y = rôle dans le cas 3. GOALS = [phrase, cas à construire].
     Cas : 0 = complet affirmé, 1 = complet nié, 2 = groupe absent.
   Atelier 2 : h = place du groupe (-1 s'il manque) ; s = le cas.
   Atelier 3 : ng et il = places de la négation et de إِلَّا, à cacher ; f = mot étudié ; r = son rôle. */
const FRAMES = [
  {v:'حَضَرَ', g:'الطُّلَّابُ', e:['خَالِدًا','خَالِدٌ / خَالِدًا','خَالِدٌ'], fr:['Les élèves sont venus, sauf Khâlid.','Les élèves ne sont pas venus, sauf Khâlid.','Seul Khâlid est venu.'], y:['Venir : qui ? Il est فَاعِلٌ, au رَفْعٌ.','هُوَ فَاعِلُ «حَضَرَ».']},
  {v:'كَلَّمْتُ', g:'الضُّيُوفَ', e:['زَيْدًا','زَيْدًا','زَيْدًا'], fr:['J’ai parlé aux invités, sauf à Zayd.','Je n’ai pas parlé aux invités, sauf à Zayd.','Je n’ai parlé qu’à Zayd.'], y:['Parler à qui ? Il est مَفْعُولٌ بِهِ, au نَصْبٌ.','هُوَ مَفْعُولُ «كَلَّمْتُ».']},
  {v:'سَلَّمْتُ', g:'عَلَى الْجِيرَانِ', e:['سَعِيدًا','سَعِيدٍ / سَعِيدًا','عَلَى سَعِيدٍ'], fr:['J’ai salué les voisins, sauf Saʿîd.','Je n’ai pas salué les voisins, sauf Saʿîd.','Je n’ai salué que Saʿîd.'], y:['Le verbe veut عَلَى : le nom est au جَرٌّ après cette préposition.','هُوَ مَجْرُورٌ بِـ«عَلَى».']}
];
const GOALS = [[0,0],[0,1],[0,2],[1,2],[1,0],[2,1],[1,1],[2,2],[2,0]];
const START = [[true,false],[false,true],[false,true]];
const kindOf = s => s[1] ? (s[0] ? 1 : 0) : s[0] ? 2 : -1;
const KIND = ['smth','smnf','snaq'];
const RULE = ['rnas','rbad','rrol'];
const SAYS = [
  {fr:'Groupe nommé, rien n’est nié : le نَصْبٌ est obligatoire.', ar:'تَامٌّ مُثْبَتٌ، فَالنَّصْبُ وَاجِبٌ.'},
  {fr:'Groupe nommé, phrase niée : le mot suit le cas du groupe, ou reste au نَصْبٌ.', ar:'تَامٌّ مَنْفِيٌّ، فَهُوَ بَدَلٌ أَوْ مَنْصُوبٌ.'},
  {fr:'Pas de groupe : le mot prend le rôle qui manque.', ar:'نَاقِصٌ، فَهُوَ بِحَسَبِ مَوْقِعِهِ.'}];
const BUT = ['اِجْعَلِ الِاسْتِثْنَاءَ تَامًّا مُثْبَتًا','اِجْعَلِ الِاسْتِثْنَاءَ تَامًّا مَنْفِيًّا','اِجْعَلِ الِاسْتِثْنَاءَ نَاقِصًا'];
const LAB = [
  {k:'tap', ref:'2:34', words:['فَسَجَدُوا','إِلَّا','إِبْلِيسَ'], h:0, s:'smth', fr:'« Ils se prosternèrent, sauf Iblîs. » Le groupe est le و de سَجَدُوا, « ils ». Rien n’est nié : نَصْبٌ.', arr:'الْمُسْتَثْنَى مِنْهُ وَاوُ الْجَمَاعَةِ، وَالْكَلَامُ مُثْبَتٌ.'},
  {k:'tap', ref:'3:144', words:['وَمَا','مُحَمَّدٌ','إِلَّا','رَسُولٌ'], h:-1, s:'snaq', fr:'« Muḥammad n’est qu’un messager. » On ne retire personne d’un groupe : on dit ce qu’il est. رَسُولٌ est خَبَرٌ.', arr:'لَمْ يُذْكَرِ الْمُسْتَثْنَى مِنْهُ، وَ«رَسُولٌ» خَبَرٌ.'},
  {k:'tap', ref:'4:66', words:['مَا','فَعَلُوهُ','إِلَّا','قَلِيلٌ','مِنْهُمْ'], h:1, s:'smnf', fr:'« Ils ne l’auraient pas fait, sauf un petit nombre d’entre eux. » Le groupe est le و de فَعَلُوهُ, et مَا nie.', arr:'الْمُسْتَثْنَى مِنْهُ الْوَاوُ، وَ«مَا» نَافِيَةٌ.'},
  {k:'tap', ref:'73:2', words:['قُمِ','اللَّيْلَ','إِلَّا','قَلِيلًا'], h:1, s:'smth', fr:'« Lève-toi la nuit, sauf une petite partie. » On retire une partie de la nuit. Un ordre n’est pas une négation.', arr:'الْمُسْتَثْنَى مِنْهُ «اللَّيْلَ»، وَالْأَمْرُ لَيْسَ نَفْيًا.'},
  {k:'tap', ref:'24:6', words:['وَلَمْ','يَكُنْ','لَهُمْ','شُهَدَاءُ','إِلَّا','أَنْفُسُهُمْ'], h:3, s:'smnf', fr:'« … et qui n’ont pas de témoins, sauf eux-mêmes. » Le groupe : les témoins. لَمْ nie.', arr:'الْمُسْتَثْنَى مِنْهُ «شُهَدَاءُ»، وَ«لَمْ» نَافِيَةٌ.'},
  {k:'tap', ref:'55:60', words:['هَلْ','جَزَاءُ','الْإِحْسَانِ','إِلَّا','الْإِحْسَانُ'], h:-1, s:'snaq', fr:'« La récompense du bien est-elle autre chose que le bien ? » Cette question nie. الْإِحْسَانُ est ce qu’on dit de جَزَاءُ : خَبَرٌ.', arr:'«هَلْ» هُنَا بِمَعْنَى النَّفْيِ، وَ«الْإِحْسَانُ» خَبَرٌ.'},
  {k:'tap', ref:'7:83', words:['فَأَنْجَيْنَاهُ','وَأَهْلَهُ','إِلَّا','امْرَأَتَهُ'], h:1, s:'smth', fr:'« Nous le sauvâmes, lui et sa famille, sauf sa femme. » Le groupe : la famille.', arr:'الْمُسْتَثْنَى مِنْهُ «أَهْلَهُ»، وَالْكَلَامُ مُثْبَتٌ.'},
  {k:'tap', ref:'33:39', words:['وَلَا','يَخْشَوْنَ','أَحَدًا','إِلَّا','اللَّهَ'], h:2, s:'smnf', fr:'« … et qui ne craignent personne, sauf Allah. » Le groupe est أَحَدًا, au نَصْبٌ. Suivre le groupe ou rester au نَصْبٌ : ici, la fin est la même.', arr:'الْمُسْتَثْنَى مِنْهُ «أَحَدًا»، وَهُوَ مَنْصُوبٌ، فَاتَّفَقَ الْوَجْهَانِ لَفْظًا.'},
  {k:'tap', ref:'2:9', words:['وَمَا','يَخْدَعُونَ','إِلَّا','أَنْفُسَهُمْ'], h:-1, s:'snaq', fr:'« Ils ne trompent qu’eux-mêmes. » Le و est celui qui trompe, pas un groupe dont on retire quelqu’un. Il manque : « tromper qui ? ».', arr:'الْوَاوُ فَاعِلٌ وَلَيْسَتْ مُسْتَثْنًى مِنْهُ، وَ«أَنْفُسَهُمْ» مَفْعُولٌ بِهِ.'}
];
const HIDE = [
  {k:'tap', ref:'3:144', words:['وَمَا','مُحَمَّدٌ','إِلَّا','رَسُولٌ'], ng:0, il:2, f:3, r:'khab', fr:'« Muḥammad n’est qu’un messager. » Il reste « Muḥammad, un messager » : une phrase nominale.', arr:'هُوَ خَبَرُ «مُحَمَّدٌ».'},
  {k:'tap', ref:'18:22', words:['مَا','يَعْلَمُهُمْ','إِلَّا','قَلِيلٌ'], ng:0, il:2, f:3, r:'fail', fr:'« Seul un petit nombre les connaît. » Qui connaît ? قَلِيلٌ. Compare avec 4:66 : même fin, mais là-bas le groupe était nommé.', arr:'هُوَ فَاعِلُ «يَعْلَمُ».'},
  {k:'tap', ref:'53:28', words:['إِنْ','يَتَّبِعُونَ','إِلَّا','الظَّنَّ'], ng:0, il:2, f:3, r:'mafb', fr:'« Ils ne suivent que la conjecture. » Ici, إِنْ veut dire « ne… pas ». Suivre quoi ? La conjecture.', arr:'«إِنْ» نَافِيَةٌ، وَ«الظَّنَّ» مَفْعُولُ «يَتَّبِعُونَ».'},
  {k:'tap', ref:'5:99', words:['مَا','عَلَى','الرَّسُولِ','إِلَّا','الْبَلَاغُ'], ng:0, il:3, f:4, r:'mubt', fr:'« Il n’incombe au Messager que la transmission. » Il reste « au Messager, la transmission » : le خَبَرٌ est passé devant, et on parle de la transmission.', arr:'هُوَ مُبْتَدَأٌ مُؤَخَّرٌ، وَخَبَرُهُ «عَلَى الرَّسُولِ».'},
  {k:'tap', ref:'46:35', words:['فَهَلْ','يُهْلَكُ','إِلَّا','الْقَوْمُ','الْفَاسِقُونَ'], ng:0, il:2, f:3, r:'naib', fr:'« D’autres que les gens pervers seront-ils anéantis ? » La question nie. يُهْلَكُ est passif : on ne dit pas qui anéantit.', arr:'«يُهْلَكُ» مَبْنِيٌّ لِلْمَجْهُولِ، وَ«الْقَوْمُ» نَائِبُ فَاعِلِهِ.'},
  {k:'tap', ref:'2:9', words:['وَمَا','يَخْدَعُونَ','إِلَّا','أَنْفُسَهُمْ'], ng:0, il:2, f:3, r:'mafb', fr:'« Ils ne trompent qu’eux-mêmes. » Tromper qui ? Eux-mêmes.', arr:'هُوَ مَفْعُولُ «يَخْدَعُونَ».'},
  {k:'tap', ref:'92:15', words:['لَا','يَصْلَاهَا','إِلَّا','الْأَشْقَى'], ng:0, il:2, f:3, r:'fail', fr:'« N’y brûlera que le plus misérable. » Qui y brûlera ? الْأَشْقَى. Sa ḍamma est supposée sur l’alif.', arr:'هُوَ فَاعِلُ «يَصْلَى»، وَالضَّمَّةُ مُقَدَّرَةٌ.'},
  {k:'tap', ref:'12:31', words:['إِنْ','هَٰذَا','إِلَّا','مَلَكٌ','كَرِيمٌ'], ng:0, il:2, f:3, r:'khab', fr:'« Ce n’est qu’un ange noble ! » Les femmes devant Joseph. Il reste « ceci, un ange ».', arr:'«إِنْ» نَافِيَةٌ، وَ«مَلَكٌ» خَبَرُ «هَٰذَا».'},
  {k:'tap', ref:'83:12', words:['وَمَا','يُكَذِّبُ','بِهِ','إِلَّا','كُلُّ','مُعْتَدٍ'], ng:0, il:3, f:4, r:'fail', fr:'« Seul le nie tout transgresseur… » Qui nie ? كُلُّ, avec le mot qui le complète.', arr:'هُوَ فَاعِلُ «يُكَذِّبُ».'}
];
const ROLES = ['fail','naib','mafb','mubt','khab'];
const ASK = [
  {fr:'Question 1 : de quel groupe retire-t-on ? Touche-le, ou touche le bouton s’il manque.', ar:'السُّؤَالُ ١: أَيْنَ الْمُسْتَثْنَى مِنْهُ؟ الْمِسْهُ، أَوِ الْمِسِ الزِّرَّ إِنْ لَمْ يُذْكَرْ.'},
  {fr:'Question 2 : de quel cas s’agit-il ?', ar:'السُّؤَالُ ٢: مَا نَوْعُ الِاسْتِثْنَاءِ؟'}];
const HINT = [
  {fr:'Demande « tous qui ? ». Le groupe est avant إِلَّا, et peut être un pronom collé au verbe. S’il faut l’inventer, il manque.', ar:'اِبْحَثْ قَبْلَ «إِلَّا» عَنِ اسْمٍ أَوْ ضَمِيرٍ يَدْخُلُ فِيهِ الْمُسْتَثْنَى.'},
  {fr:'Le groupe est-il là ? Et vois-tu مَا, لَا, لَمْ, ou une question ?', ar:'هَلْ ذُكِرَ الْمُسْتَثْنَى مِنْهُ؟ وَهَلْ سَبَقَ نَفْيٌ أَوِ اسْتِفْهَامٌ؟'}];
const ASK2 = [
  {fr:'Cache d’abord le mot qui nie. Touche-le.', ar:'اُسْتُرْ أَدَاةَ النَّفْيِ أَوَّلًا: الْمِسْهَا.'},
  {fr:'Cache maintenant l’outil qui restreint.', ar:'وَالْآنَ اُسْتُرْ أَدَاةَ الْحَصْرِ.'},
  {fr:'Lis ce qui reste. Quel est le rôle du mot coloré ?', ar:'اِقْرَأْ مَا بَقِيَ: مَا مَوْقِعُ الْكَلِمَةِ الْمُلَوَّنَةِ؟'}];
const HINT2 = [
  {fr:'Il est au début : مَا, لَا, إِنْ, ou une question comme هَلْ.', ar:'هِيَ فِي أَوَّلِ الْكَلَامِ: «مَا» أَوْ «لَا» أَوْ «إِنْ» أَوْ «هَلْ».'},
  {fr:'C’est إِلَّا.', ar:'هِيَ «إِلَّا».'},
  {fr:'Y a-t-il un verbe ? Actif ou passif ? Son sujet est-il déjà là ? Sans verbe : qui ouvre la phrase, et que dit-on de lui ?', ar:'هَلْ فِي الْجُمْلَةِ فِعْلٌ؟ أَمَعْلُومٌ أَمْ مَجْهُولٌ؟ وَهَلْ لَهُ فَاعِلٌ؟'}];
if (saved.lab20){ L20.ui.lab.sk = saved.lab20.sk || {}; L20.ui.lab.st = saved.lab20.st || {}; L20.ui.lab.la = saved.lab20.la || {}; }
const keep = d => { saved.lab20 = {sk:d.sk, st:d.st, la:d.la}; persist(); };
const picker = (n, cur, done, attr) => `<div class="word-pick small5" role="group">${[...Array(n).keys()].map(i=>`<button type="button" ${attr}="${i}" class="${i===cur?'on':''} ${done[i]?'found':''}" aria-label="${T('Passage','الْمَقْطَعُ')} ${AN(i+1)}">${AN(i+1)}</button>`).join('')}</div>`;
const count = (o, n) => `<p class="step-label">${T(`${Object.keys(o).length} / ${n} réussis`,`${AN(Object.keys(o).length)} / ${AN(n)}`)}</p>`;
const nextBtn = () => `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l20next="1">${T('Suivant','التَّالِي')}</button></div>`;
const optBtn = (id, a, fr, d) => `<button type="button" data-l20a="${id}" class="${d.bad===id?'wrong':''}"><span lang="ar">${a}</span>${fr?T(`<small>${fr}</small>`,''):''}</button>`;
const ask = (d, hint, q) => `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(hint)}` : L(q)}</p>`;
const msg = w => `<div class="lab-msg">${T(w.fr, w.arr)}</div>`;
const catBtns = (ks, d) => `<div class="signs ${ks.length===3?'':'c2'}" role="group">${ks.map(k=>optBtn(k, CATS[k].sar||CATS[k].ar, CATS[k].sfr||CATS[k].fr, d)).join('')}</div>`;
const swOf = d => d.sw || START[GOALS[d.k][1]];
const labBuild = d => {
  const [f, goal] = GOALS[d.k], w = FRAMES[f], sw = swOf(d), kind = kindOf(sw), full = d.n===2, c = CATS[KIND[goal]];
  const tog = (i, t) => `<button type="button" lang="ar" data-l20s="${i}" aria-pressed="${sw[i]}" ${d.n?'disabled':''} class="${sw[i] ? 'on '+(i?'raf':'harf') : 'gone'}">${t}</button>`;
  const show = i => d.n===0 || sw[i];
  const wrong = d.n ? HINTB : kind<0 ? {fr:'Impossible : personne n’est nommé, et rien n’est nié. « Est venu sauf Khâlid » ne veut rien dire.', ar:'لَا يَصِحُّ: لَا مُسْتَثْنَى مِنْهُ وَلَا نَفْيَ.'}
    : {fr:`Ta phrase dit : « ${w.fr[kind]} »`, ar:SAYS[kind].ar};
  return `${picker(GOALS.length, d.k, d.sk, 'data-l20k')}
    <p class="step-label">${T('La phrase à construire','الْمَطْلُوبُ')}</p>
    <div class="card" style="text-align:center"><p style="margin:0">${T(`<b>${w.fr[goal]}</b>`, BUT[goal])}</p></div>
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${show(0) ? tog(0,'مَا') : ''}<button type="button" lang="ar" disabled>${w.v}</button>${show(1) ? tog(1,w.g) : ''}<button type="button" lang="ar" disabled>إِلَّا</button><button type="button" lang="ar" disabled class="${full?`on ${c.col}`:''}">${full ? w.e[goal] : '؟'}</button></div>
      <div>${refTag(null)}</div>
      ${full ? `<div style="margin-top:6px"><span class="chip ${c.col}">${ar(c.ar)}</span></div>${msg({fr:SAYS[goal].fr+(goal===2?' '+w.y[0]:goal===1&&f===1?' Ici, les deux fins sont pareilles.':''), arr:SAYS[goal].ar+(goal===2?' '+w.y[1]:goal===1&&f===1?' وَاللَّفْظُ هُنَا وَاحِدٌ.':'')})}` : ''}
    </div>
    ${full ? nextBtn() : d.n===1 ? `${ask(d, HINTB, {fr:'Bien construite ! Et maintenant, quelle règle pour le mot après إِلَّا ?', ar:'أَحْسَنْتَ! فَمَا حُكْمُ مَا بَعْدَ «إِلَّا»؟'})}${catBtns(RULE, d)}`
    : `${ask(d, wrong, {fr:'Touche la négation ou le groupe pour les mettre ou les enlever. En pointillé, le mot est absent.', ar:'الْمِسِ النَّفْيَ أَوِ الْمُسْتَثْنَى مِنْهُ لِتُثْبِتَهُ أَوْ تَحْذِفَهُ. وَالْمُنَقَّطُ مَحْذُوفٌ.'})}
    <div class="center"><button class="btn" type="button" data-l20a="ok">${T('Vérifier ma phrase','تَحَقَّقْ')}</button></div>`}
    ${count(d.sk, GOALS.length)}`;
};
const HINTB = {fr:'Le groupe est-il nommé ? La phrase est-elle niée ? Relis ta phrase.', ar:'هَلْ ذُكِرَ الْمُسْتَثْنَى مِنْهُ؟ وَهَلِ الْكَلَامُ مَنْفِيٌّ؟'};
const labFind = d => {
  const w = LAB[d.w], full = d.n===2, c = CATS[w.s];
  const cls = i => d.n>0 && i===w.h ? 'on raf' : d.bad===String(i) ? 'wrong' : '';
  return `${picker(LAB.length, d.w, d.st, 'data-l20w')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" data-l20t="${i}" class="${cls(i)}" ${d.n>0?'disabled':''}>${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)} ${d.n>0 ? `<span class="chip ${w.h<0?'oth':'raf'}">${w.h<0 ? T('groupe absent','الْمُسْتَثْنَى مِنْهُ غَيْرُ مَذْكُورٍ') : ar(MNH)}</span>` : ''}</div>
      ${full ? `<div style="margin-top:6px"><span class="chip ${c.col}">${ar(c.ar)}</span></div>${msg(w)}` : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT[d.n], ASK[d.n])}${d.n===1 ? catBtns(KIND, d) : `<div class="signs c2" style="grid-template-columns:1fr" role="group">${optBtn('-1','لَمْ يُذْكَرْ','le groupe manque',d)}</div>`}`}
    ${count(d.st, LAB.length)}`;
};
const labHide = d => {
  const w = HIDE[d.x], full = d.n===3, c = CATS[w.r];
  const cls = i => (d.n>0 && i===w.ng) || (d.n>1 && i===w.il) ? 'gone' : d.n>1 && i===w.f ? `on ${full ? c.col : 'oth'}` : d.bad===String(i) ? 'wrong' : '';
  return `${picker(HIDE.length, d.x, d.la, 'data-l20x')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" data-l20t="${i}" class="${cls(i)}" ${d.n>1?'disabled':''}>${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${full ? `<div style="margin-top:6px"><span class="chip ${c.col}">${ar(c.ar)}</span></div>${msg(w)}` : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT2[d.n], ASK2[d.n])}${d.n===2 ? catBtns(ROLES, d) : ''}`}
    ${count(d.la, HIDE.length)}`;
};
const TABS = [
  {t:['Construire','الْبِنَاءُ'], h:['Dis exactement cela','اِبْنِ الْجُمْلَةَ'], p:['Deux interrupteurs : la négation et le groupe. Selon ce que tu gardes, le sens change, et la règle aussi.','أَمَامَكَ مِفْتَاحَانِ: النَّفْيُ وَالْمُسْتَثْنَى مِنْهُ. فَإِذَا تَغَيَّرَا تَغَيَّرَ الْمَعْنَى وَالْإِعْرَابُ.'], f:labBuild},
  {t:['Le groupe','الْمُسْتَثْنَى مِنْهُ'], h:['Qui est mis à part, et de quoi ?','أَيْنَ الْمُسْتَثْنَى مِنْهُ؟'], p:['Cherche le groupe dans le verset. Il est parfois caché dans un verbe, et parfois il n’est pas là.','اِبْحَثْ عَنِ الْمُسْتَثْنَى مِنْهُ، فَقَدْ يَكُونُ ضَمِيرًا، وَقَدْ لَا يُذْكَرُ.'], f:labFind},
  {t:['Cacher','السَّتْرُ'], h:['Cache, et le rôle apparaît','اُسْتُرْ يَظْهَرِ الْمَوْقِعُ'], p:['Dans ces versets, le groupe manque. Cache la négation et إِلَّا pour trouver le rôle du mot.','هَذَا اسْتِثْنَاءٌ نَاقِصٌ. اُسْتُرِ النَّفْيَ وَ«إِلَّا» ثُمَّ أَعْرِبْ.'], f:labHide}
];
L20.renderLab = () => {
  const d = L20.ui.lab, t = TABS[d.m];
  return `
    <p class="kicker">${T('Étape 3 · Laboratoire de l’exception','الْخُطْوَةُ ٣ · مُخْتَبَرُ الِاسْتِثْنَاءِ')}</p>
    <h1>${T(...t.h)}</h1>
    <div class="lab-tabs c3" role="group">${TABS.map((x,i)=>`<button type="button" class="ghost ${d.m===i?'on':''}" aria-pressed="${d.m===i}" data-l20m="${i}">${T(...x.t)}</button>`).join('')}</div>
    <div class="prof">${PROF()}<p>${T(...t.p)}</p></div>
    ${t.f(d)}`;
};
L20.onClick = e => {
  const d = L20.ui.lab, hit = k => { const b = e.target.closest(`[data-l20${k}]`); return b && b.dataset['l20'+k]; };
  const go = o => { Object.assign(d, {n:0, bad:null, sw:null}, o); render(); return true; };
  const next = (n, cur, done) => { const left = [...Array(n).keys()].map(k=>(cur+1+k)%n); return left.find(k=>!done[k]) ?? left[0]; };
  const m = hit('m'), pk = hit('k'), pw = hit('w'), px = hit('x'), s = hit('s');
  if (m) return go({m:+m});
  if (pk) return go({k:+pk});
  if (pw) return go({w:+pw});
  if (px) return go({x:+px});
  if (hit('next')) return go([{k:next(GOALS.length, d.k, d.sk)}, {w:next(LAB.length, d.w, d.st)}, {x:next(HIDE.length, d.x, d.la)}][d.m]);
  if (s){ const sw = [...swOf(d)]; sw[+s] = !sw[+s]; d.sw = sw; d.bad = null; render(true); return true; }
  const v = hit('t') || hit('a'); if (!v) return false;
  const goal = GOALS[d.k][1], h = HIDE[d.x];
  const steps = d.m===0 ? [kindOf(swOf(d))===goal ? 'ok' : '-', RULE[goal]] : d.m===1 ? [String(LAB[d.w].h), LAB[d.w].s] : [String(h.ng), String(h.il), h.r];
  if (v === steps[d.n]){
    d.n++; d.bad = null;
    if (d.n===steps.length){ [d.sk, d.st, d.la][d.m][[d.k, d.w, d.x][d.m]] = 1; keep(d); }
  } else d.bad = v;
  render(true); return true;
};

/* ---------- 4. Versets ---------- */
L20.exTitle = {fr:'Sauf…, ne… que', ar:'الِاسْتِثْنَاءُ فِي الْآيَاتِ'};
L20.exProf = {fr:'Commence par إِلَّا, puis remonte : le groupe est-il nommé ? la phrase est-elle niée ? Le dernier verset est un sosie.',
              ar:'اِبْدَأْ بِـ«إِلَّا» ثُمَّ انْظُرْ إِلَى مَا قَبْلَهَا. وَانْتَبِهْ لِلْآيَةِ الْأَخِيرَةِ.'};
L20.exLegend = () => `<div class="legend">${['fiil','fail','mafb','ada','mst','bdl','reste'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …]) */
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', note); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], x[2]));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
const LIAISON = ['Sa voyelle ne sert qu’à la liaison.','وَحُرِّكَ لِالْتِقَاءِ السَّاكِنَيْنِ.'];
const NOUS = ['نَا', FX('suk'), ['« Nous ».','وَهِيَ «نَا» الدَّالَّةُ عَلَى الْفَاعِلِ.']];
const ILS = ['ـو', FX('suk'), ['« Ils ». Il est à l’intérieur du verbe.','وَهِيَ وَاوُ الْجَمَاعَةِ.']];
const ILSG = ['ـو', FX('suk'), ['« Ils » : voilà le <b>groupe</b>.','وَهِيَ وَاوُ الْجَمَاعَةِ، وَهِيَ الْمُسْتَثْنَى مِنْهُ.']];
const HASR = ['Le groupe manque : il restreint, « ne… que ».','وَهُوَ أَدَاةُ حَصْرٍ.'];
const NEG = ['Il nie.','وَهُوَ نَافٍ.'];
L20.verses = [
  {ref:'2:34', tr:'… ils se prosternèrent, sauf Iblîs…', words:[
    M('فَسَجَدُوا', [['فَـ',H('fat')],['سَجَدُ',V(Q('madi','dam'))],['وا',FX('suk'),ILSG[2]]]),
    M('إِلَّا', ILLA),
    M('إِبْلِيسَ', ST('fatha'), ['Cas 1 : groupe nommé, rien n’est nié. Il n’a jamais de tanwîn (nom propre étranger).','وَهُوَ مَمْنُوعٌ مِنَ الصَّرْفِ. وَالِاسْتِثْنَاءُ تَامٌّ مُثْبَتٌ.'])]},
  {ref:'73:2', tr:'Lève-toi la nuit, sauf une petite partie.', words:[
    M('قُمِ', V(Q('amr','suk')), ['Son sujet est caché : أَنْتَ. Sa kasra ne sert qu’à la liaison.','وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «أَنْتَ»، وَحُرِّكَ لِالْتِقَاءِ السَّاكِنَيْنِ.']),
    M('اللَّيْلَ', O(U('zar','nasb','fatha')), ['Voilà le <b>groupe</b> : la nuit entière.','وَهُوَ الْمُسْتَثْنَى مِنْهُ.']),
    M('إِلَّا', ILLA),
    M('قَلِيلًا', ST('fatha'), ['Cas 1. Un ordre n’est pas une négation.','وَالِاسْتِثْنَاءُ تَامٌّ مُثْبَتٌ.'])]},
  {ref:'7:83', tr:'Nous le sauvâmes alors, lui et sa famille, sauf sa femme…', words:[
    M('فَأَنْجَيْنَاهُ', [['فَـ',H('fat')],['أَنْجَيْ',V(Q('madi','suk'))],NOUS,['هُ',MX('dam'),['Loth.','يَعُودُ عَلَى لُوطٍ.']]]),
    M('وَأَهْلَهُ', [['وَ',H('fat')],['أَهْلَـ',O(U('atf','nasb','fatha')),['Relié à « lui ». Voilà le <b>groupe</b>.','عَلَى الْهَاءِ، وَهُوَ الْمُسْتَثْنَى مِنْهُ.']],['ـهُ',MDX('dam')]]),
    M('إِلَّا', ILLA),
    M('امْرَأَتَهُ', [['امْرَأَتَـ',ST('fatha'),['Cas 1 : groupe nommé, rien n’est nié.','وَالِاسْتِثْنَاءُ تَامٌّ مُثْبَتٌ.']],['ـهُ',MDX('dam')]])]},
  {ref:'29:14', tr:'… il demeura parmi eux mille ans moins cinquante années…', words:[
    M('فَلَبِثَ', [['فَـ',H('fat')],['لَبِثَ',V(Q('madi','fat')),['Son sujet est caché : هُوَ, Noé.','وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ».']]]),
    M('فِيهِمْ', [['فِيـ',H('suk')],['ـهِمْ',PR('suk')]]),
    M('أَلْفَ', O(U('zar','nasb','fatha')), ['Le <b>groupe</b>, ici, est un nombre : mille ans.','وَهُوَ الْمُسْتَثْنَى مِنْهُ.']),
    M('سَنَةٍ', MDF('kasra')),
    M('إِلَّا', ILLA),
    M('خَمْسِينَ', ST('ya'), ['Cas 1. Il se décline comme un pluriel en ـِينَ.','وَهُوَ مُلْحَقٌ بِجَمْعِ الْمُذَكَّرِ السَّالِمِ.']),
    M('عَامًا', O(U('tmy','nasb','fatha')), ['Cinquante quoi ? Leçon 19.','وَهُوَ تَمْيِيزُ الْعَدَدِ.'])]},
  {ref:'103:3', tr:'… sauf ceux qui ont cru et fait les bonnes œuvres…', words:[
    M('إِلَّا', ILLA),
    M('الَّذِينَ', as('mst',X('mst','nasb','fat')), ['Le <b>groupe</b> est au verset 2 : الْإِنْسَانَ, l’être humain, c’est-à-dire tous. Rien n’est nié.','وَالْمُسْتَثْنَى مِنْهُ «الْإِنْسَانَ» فِي الْآيَةِ قَبْلَهَا.']),
    M('آمَنُوا', [['آمَنُ',V(Q('madi','dam'))],['وا',FX('suk')]]),
    M('وَعَمِلُوا', [['وَ',H('fat')],['عَمِلُ',V(Q('madi','dam'))],['وا',FX('suk')]]),
    M('الصَّالِحَاتِ', MU('kasra'), ['Pluriel en ـَات : la kasra remplace la fatḥa.','لِأَنَّهُ جَمْعُ مُؤَنَّثٍ سَالِمٌ.'])]},
  {ref:'4:66', tr:'… ils ne l’auraient pas fait, sauf un petit nombre d’entre eux…', words:[
    M('مَا', H('suk'), NEG),
    M('فَعَلُوهُ', [['فَعَلُ',V(Q('madi','dam'))],['و',FX('suk'),ILSG[2]],['هُ',MX('dam')]]),
    M('إِلَّا', ILLA),
    M('قَلِيلٌ', BD('damma'), ['Cas 2. Il suit le و, qui est sujet, donc au رَفْعٌ. Dans la lecture d’Ibn ʿÂmir, il est au نَصْبٌ.','مِنَ الْوَاوِ. وَقَرَأَ ابْنُ عَامِرٍ بِالنَّصْبِ.']),
    M('مِنْهُمْ', [['مِنْـ',H('suk')],['ـهُمْ',PR('suk')]])]},
  {ref:'24:6', tr:'… et qui n’ont pas de témoins, sauf eux-mêmes…', words:[
    M('وَلَمْ', [['وَ',H('fat')],['لَمْ',H('suk'),NEG]]),
    M('يَكُنْ', V(U('mudk','jazm','sukun'))),
    M('لَهُمْ', [['لَـ',H('fat')],['ـهُمْ',PR('suk'),['Avec لَـ, il forme le خَبَرٌ de كَانَ, passé devant.','وَشِبْهُ الْجُمْلَةِ خَبَرُ «كَانَ» مُقَدَّمٌ.']]]),
    M('شُهَدَاءُ', O(U('ismk','raf','damma')), ['Voilà le <b>groupe</b> : des témoins.','وَهُوَ الْمُسْتَثْنَى مِنْهُ.']),
    M('إِلَّا', ILLA),
    M('أَنْفُسُهُمْ', [['أَنْفُسُـ',BD('damma'),['Cas 2 : il suit شُهَدَاءُ. Un livre admet aussi un نَعْتٌ, au sens de « autres qu’eux-mêmes ».','مِنْ «شُهَدَاءُ»، وَأُجِيزَ أَنْ يَكُونَ نَعْتًا لَهُ.']],['ـهُمْ',MDX('suk')]])]},
  {ref:'33:39', tr:'… et qui ne craignent personne, sauf Allah…', words:[
    M('وَلَا', [['وَ',H('fat')],['لَا',H('suk'),NEG]]),
    M('يَخْشَوْنَ', [['يَخْشَوْنَ',V(U('mud','raf','nun'))],ILS]),
    M('أَحَدًا', MU('fatha'), ['Voilà le <b>groupe</b> : « quelqu’un », n’importe qui.','وَهُوَ الْمُسْتَثْنَى مِنْهُ.']),
    M('إِلَّا', ILLA),
    M('اللَّهَ', as('bdl',U('bdm','nasb','fatha')), ['Cas 2 : il suit أَحَدًا. On peut dire aussi مُسْتَثْنًى au نَصْبٌ : la fin est la même.','مِنْ «أَحَدًا»، وَيَجُوزُ أَنْ يَكُونَ مُسْتَثْنًى مَنْصُوبًا.'])]},
  {ref:'47:19', tr:'Sache donc qu’il n’y a pas de divinité, sauf Allah…', words:[
    M('فَاعْلَمْ', [['فَـ',H('fat')],['اعْلَمْ',V(Q('amr','suk')),['Son sujet est caché : أَنْتَ.','وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «أَنْتَ».']]]),
    M('أَنَّهُ', [['أَنَّـ',H('fat'),['La sœur de إِنَّ.','مِنْ أَخَوَاتِ «إِنَّ».']],['ـهُ',O({c:'reste', p:['اسْمُ أَنَّ','فِي مَحَلِّ نَصْبٍ','مَبْنِيٌّ عَلَى الضَّمِّ'], fr:'Nom de أَنَّ, en position de نَصْبٌ, figé sur la ḍamma.'})]]),
    M('لَا', H('suk'), ['Il nie toute une catégorie (leçon 11).','وَهِيَ النَّافِيَةُ لِلْجِنْسِ.']),
    M('إِلَٰهَ', O(X('ismla','nasb','fat')), ['Son خَبَرٌ est sous-entendu : « vraie, digne d’adoration ».','وَخَبَرُهَا مَحْذُوفٌ تَقْدِيرُهُ «حَقٌّ».']),
    M('إِلَّا', ILLA),
    M('اللَّهُ', BD('damma'), ['Cas 2. Il suit le pronom caché dans le خَبَرٌ sous-entendu, au رَفْعٌ.','مِنَ الضَّمِيرِ الْمُسْتَتِرِ فِي الْخَبَرِ الْمَحْذُوفِ.'])]},
  {ref:'3:144', tr:'Muḥammad n’est qu’un messager…', words:[
    M('وَمَا', [['وَ',H('fat')],['مَا',H('suk'),NEG]]),
    M('مُحَمَّدٌ', O(U('mub','raf','damma'))),
    M('إِلَّا', ILLA, HASR),
    M('رَسُولٌ', as('khab',U('khab','raf','damma')), ['Cas 3 : le rôle qui manquait.','وَالِاسْتِثْنَاءُ نَاقِصٌ.'])]},
  {ref:'5:99', tr:'Il n’incombe au Messager que la transmission…', words:[
    M('مَا', H('suk'), NEG),
    M('عَلَى', H('suk')),
    M('الرَّسُولِ', MJ('kasra'), ['Avec عَلَى, il forme le خَبَرٌ, passé devant.','وَشِبْهُ الْجُمْلَةِ خَبَرٌ مُقَدَّمٌ.']),
    M('إِلَّا', ILLA, HASR),
    M('الْبَلَاغُ', as('mubt',U('mubm','raf','damma')), ['Cas 3 : c’est de lui qu’on parle.','وَالِاسْتِثْنَاءُ نَاقِصٌ.'])]},
  {ref:'2:9', tr:'… et ils ne trompent qu’eux-mêmes…', words:[
    M('وَمَا', [['وَ',H('fat')],['مَا',H('suk'),NEG]]),
    M('يَخْدَعُونَ', [['يَخْدَعُونَ',V(U('mud','raf','nun'))],ILS]),
    M('إِلَّا', ILLA, HASR),
    M('أَنْفُسَهُمْ', [['أَنْفُسَـ',MU('fatha'),['Cas 3 : tromper qui ? Eux-mêmes.','وَالِاسْتِثْنَاءُ نَاقِصٌ.']],['ـهُمْ',MDX('suk')]])]},
  {ref:'46:35', tr:'D’autres que les gens pervers seront-ils anéantis ?', words:[
    M('فَهَلْ', [['فَـ',H('fat')],['هَلْ',H('suk'),['Il interroge, et sa question nie : « personne d’autre ».','وَهُوَ اسْتِفْهَامٌ بِمَعْنَى النَّفْيِ.']]]),
    M('يُهْلَكُ', V(U('mudp','raf','damma'))),
    M('إِلَّا', ILLA, HASR),
    M('الْقَوْمُ', as('naib',U('naib','raf','damma')), ['Cas 3 : le verbe passif l’attendait.','وَالِاسْتِثْنَاءُ نَاقِصٌ.']),
    M('الْفَاسِقُونَ', O(U('nat','raf','waw')))]},
  {ref:'51:36', tr:'Mais Nous n’y trouvâmes qu’une maison de gens soumis.', words:[
    M('فَمَا', [['فَـ',H('fat')],['مَا',H('suk'),NEG]]),
    M('وَجَدْنَا', [['وَجَدْ',V(Q('madi','suk'))],NOUS]),
    M('فِيهَا', [['فِيـ',H('suk')],['ـهَا',PR('suk')]]),
    M('غَيْرَ', MU('fatha'), ['L’outil est un nom. Le groupe manque : غَيْرَ prend le rôle, « trouver quoi ? ».','وَهُوَ الْأَدَاةُ، وَالِاسْتِثْنَاءُ نَاقِصٌ.']),
    M('بَيْتٍ', as('mdfi',U('mdf','jarr','kasra')), ['Par le sens, c’est lui, le mot mis à part. Après غَيْرٌ, il est toujours au جَرٌّ.','وَهُوَ الْمُسْتَثْنَى فِي الْمَعْنَى.']),
    M('مِنَ', H('suk'), LIAISON),
    M('الْمُسْلِمِينَ', MJ('ya'))]},
  {ref:'9:40', tr:'Si vous ne le secourez pas…', words:[
    M('إِلَّا', [['إِنْ',H('suk'),['« Si ». Son ن s’est fondu dans le ل.','وَهُوَ حَرْفُ شَرْطٍ، أُدْغِمَتْ نُونُهُ فِي اللَّامِ.']],['لَا',H('suk'),['« Ne… pas ». Le sosie : aucune exception ici.','وَهُوَ حَرْفُ نَفْيٍ، وَلَا اسْتِثْنَاءَ هُنَا.']]]),
    M('تَنْصُرُوهُ', [['تَنْصُرُو',V(U('mud','jazm','nonun')),['Un verbe juste après : c’est l’indice. إِنْ le met au جَزْمٌ.','وَهُوَ فِعْلُ الشَّرْطِ.']],['ـو',FX('suk'),['« Vous ». Il est à l’intérieur du verbe.','وَهِيَ وَاوُ الْجَمَاعَةِ.']],['هُ',MX('dam')]])]}
];

/* ---------- 5. Exercices ---------- */
const C20 = (set,ref,pre,hl,post,a,fr,arr) => ({k:'choice', set, ref, pre, hl, post, a, why:{fr,ar:arr}});
const T20 = (ref, words, a, qf, qa, wf, wa) => ({k:'tap', ref, words, a, q:{fr:qf, ar:qa}, why:{fr:wf, ar:wa}});
/* La bonne réponse en premier : l'ordre est mélangé à l'affichage. */
const S20 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w20 = t => `<span class="ar" lang="ar" dir="rtl">${t}</span>`;
const TAPG = ['Touche le <b>groupe</b>, le مُسْتَثْنًى مِنْهُ (ou le mot qui le contient).','الْمِسِ <b>الْمُسْتَثْنَى مِنْهُ</b>، أَوِ الْكَلِمَةَ الَّتِي هُوَ فِيهَا.'];
L20.Q = [
  C20('stype','2:249','فَشَرِبُوا مِنْهُ ','إِلَّا قَلِيلًا',' مِنْهُمْ','smth','« Ils en burent, sauf un petit nombre d’entre eux. » Le groupe est le و, « ils ». Rien n’est nié : نَصْبٌ.','الْمُسْتَثْنَى مِنْهُ وَاوُ الْجَمَاعَةِ، وَلَا نَفْيَ.'),
  C20('stype','4:66','مَا فَعَلُوهُ ','إِلَّا قَلِيلٌ',' مِنْهُمْ','smnf','« Ils ne l’auraient pas fait, sauf un petit nombre d’entre eux. » Le groupe est le و, et مَا nie.','الْمُسْتَثْنَى مِنْهُ الْوَاوُ، وَ«مَا» نَافِيَةٌ.'),
  C20('stype','18:22','مَا يَعْلَمُهُمْ ','إِلَّا قَلِيلٌ','','snaq','« Seul un petit nombre les connaît. » Aucun groupe : قَلِيلٌ est le sujet du verbe. (ـهُمْ, « les », c’est ceux que l’on connaît.)','لَمْ يُذْكَرِ الْمُسْتَثْنَى مِنْهُ، وَ«قَلِيلٌ» فَاعِلٌ.'),
  C20('stype','43:67','بَعْضُهُمْ لِبَعْضٍ عَدُوٌّ ','إِلَّا الْمُتَّقِينَ','','smth','« … ennemis les uns des autres, sauf les pieux. » Le groupe : les amis intimes, nommés au début du verset. Rien n’est nié.','الْمُسْتَثْنَى مِنْهُ «الْأَخِلَّاءُ»، وَالْكَلَامُ مُثْبَتٌ.'),
  C20('stype','2:246','تَوَلَّوْا ','إِلَّا قَلِيلًا',' مِنْهُمْ','smth','« Ils tournèrent le dos, sauf un petit nombre d’entre eux. » Le groupe : « ils ».','الْمُسْتَثْنَى مِنْهُ الْوَاوُ، وَالْكَلَامُ مُثْبَتٌ.'),
  C20('stype','34:17','وَهَلْ نُجَازِي ','إِلَّا الْكَفُورَ','','snaq','« Rétribuons-Nous ainsi un autre que l’ingrat ? » La question nie, et personne n’est nommé avant إِلَّا.','«هَلْ» بِمَعْنَى النَّفْيِ، وَلَمْ يُذْكَرِ الْمُسْتَثْنَى مِنْهُ.'),
  C20('stype','33:39','وَلَا يَخْشَوْنَ أَحَدًا ','إِلَّا اللَّهَ','','smnf','« … et ne craignent personne, sauf Allah. » Le groupe est أَحَدًا, et لَا nie.','الْمُسْتَثْنَى مِنْهُ «أَحَدًا»، وَ«لَا» نَافِيَةٌ.'),
  C20('stype','36:29','إِنْ كَانَتْ ','إِلَّا صَيْحَةً',' وَاحِدَةً','snaq','« Ce ne fut qu’un seul cri. » إِنْ nie. صَيْحَةً est le خَبَرٌ de كَانَ.','«إِنْ» نَافِيَةٌ، وَ«صَيْحَةً» خَبَرُ «كَانَتْ».'),
  C20('srole','2:34','فَسَجَدُوا إِلَّا ','إِبْلِيسَ','','mst','« … sauf Iblîs. » Groupe nommé, phrase affirmée : مُسْتَثْنًى au نَصْبٌ.','مُسْتَثْنًى مَنْصُوبٌ، وَالِاسْتِثْنَاءُ تَامٌّ مُثْبَتٌ.'),
  C20('srole','29:14','فَلَبِثَ فِيهِمْ أَلْفَ سَنَةٍ إِلَّا ','خَمْسِينَ',' عَامًا','mst','« … mille ans moins cinquante années. » On retire cinquante de mille. Le signe du نَصْبٌ est le ي.','مُسْتَثْنًى مَنْصُوبٌ بِالْيَاءِ.'),
  C20('srole','74:39','إِلَّا ','أَصْحَابَ',' الْيَمِينِ','mst','« … sauf les gens de la droite. » Le groupe est au verset 38 : كُلُّ نَفْسٍ, « toute âme ». Rien n’est nié.','الْمُسْتَثْنَى مِنْهُ «كُلُّ نَفْسٍ» فِي الْآيَةِ قَبْلَهَا.'),
  C20('srole','24:6','وَلَمْ يَكُنْ لَهُمْ شُهَدَاءُ إِلَّا ','أَنْفُسُهُمْ','','bdl','« … pas de témoins, sauf eux-mêmes. » شُهَدَاءُ est au رَفْعٌ, et أَنْفُسُهُمْ le suit.','بَدَلٌ مِنْ «شُهَدَاءُ» مَرْفُوعٌ مِثْلُهُ.'),
  C20('srole','4:66','مَا فَعَلُوهُ إِلَّا ','قَلِيلٌ',' مِنْهُمْ','bdl','Le و de فَعَلُوهُ est déjà le sujet. قَلِيلٌ en reprend le cas : رَفْعٌ.','الْوَاوُ هِيَ الْفَاعِلُ، وَ«قَلِيلٌ» بَدَلٌ مِنْهَا.'),
  C20('srole','18:22','مَا يَعْلَمُهُمْ إِلَّا ','قَلِيلٌ','','fail','« Seul un petit nombre les connaît. » Qui connaît ? قَلِيلٌ. Ici, le verbe n’avait pas encore de sujet.','لَيْسَ لِلْفِعْلِ فَاعِلٌ غَيْرُهُ.'),
  C20('srole','3:7','وَمَا يَعْلَمُ تَأْوِيلَهُ إِلَّا ','اللَّهُ','','fail','« Nul n’en connaît l’interprétation, sauf Allah. » Qui connaît ? C’est le sujet du verbe.','فَاعِلُ «يَعْلَمُ».'),
  C20('srole','92:15','لَا يَصْلَاهَا إِلَّا ','الْأَشْقَى','','fail','« N’y brûlera que le plus misérable. » Qui y brûlera ? Sa ḍamma est supposée.','فَاعِلُ «يَصْلَى»، وَالضَّمَّةُ مُقَدَّرَةٌ.'),
  C20('srole','53:28','إِنْ يَتَّبِعُونَ إِلَّا ','الظَّنَّ','','mafb','« Ils ne suivent que la conjecture. » Suivre quoi ? Le groupe manque : le نَصْبٌ vient du verbe, pas de l’exception.','مَفْعُولُ «يَتَّبِعُونَ»، وَالِاسْتِثْنَاءُ نَاقِصٌ.'),
  C20('srole','2:83','لَا تَعْبُدُونَ إِلَّا ','اللَّهَ','','mafb','« Vous n’adorerez qu’Allah. » Adorer qui ? Cache لَا et إِلَّا : le complément apparaît.','مَفْعُولُ «تَعْبُدُونَ»، وَالِاسْتِثْنَاءُ نَاقِصٌ.'),
  C20('srole','55:60','هَلْ جَزَاءُ الْإِحْسَانِ إِلَّا ','الْإِحْسَانُ','','khab','« La récompense du bien est-elle autre chose que le bien ? » C’est ce qu’on dit de جَزَاءُ.','خَبَرُ «جَزَاءُ».'),
  C20('srole','12:31','إِنْ هَٰذَا إِلَّا ','مَلَكٌ',' كَرِيمٌ','khab','« Ce n’est qu’un ange noble ! » هَٰذَا ouvre la phrase, مَلَكٌ dit ce qu’il est.','خَبَرُ «هَٰذَا»، وَ«إِنْ» نَافِيَةٌ.'),
  T20('2:249',['فَشَرِبُوا','مِنْهُ','إِلَّا','قَلِيلًا','مِنْهُمْ'],0,...TAPG,'« Ils en burent, sauf un petit nombre d’entre eux. » Le groupe est le و de شَرِبُوا. Le ـهُ de مِنْهُ, c’est la rivière.','هُوَ وَاوُ الْجَمَاعَةِ فِي «شَرِبُوا».'),
  T20('7:83',['فَأَنْجَيْنَاهُ','وَأَهْلَهُ','إِلَّا','امْرَأَتَهُ'],1,...TAPG,'« … lui et sa famille, sauf sa femme. » Elle fait partie de la famille.','الْمُسْتَثْنَى مِنْهُ «أَهْلَهُ».'),
  T20('33:39',['وَلَا','يَخْشَوْنَ','أَحَدًا','إِلَّا','اللَّهَ'],2,...TAPG,'« … et ne craignent personne, sauf Allah. » أَحَدًا, « quelqu’un », veut dire ici n’importe qui.','الْمُسْتَثْنَى مِنْهُ «أَحَدًا».'),
  T20('51:36',['فَمَا','وَجَدْنَا','فِيهَا','غَيْرَ','بَيْتٍ'],3,'Touche l’<b>outil</b> de l’exception.','الْمِسْ <b>أَدَاةَ</b> الِاسْتِثْنَاءِ.','« Nous n’y trouvâmes qu’une maison… » L’outil est غَيْرَ, un nom : il porte le rôle, مَفْعُولٌ بِهِ.','الْأَدَاةُ «غَيْرَ»، وَهُوَ مَفْعُولٌ بِهِ.'),
  T20('5:99',['مَا','عَلَى','الرَّسُولِ','إِلَّا','الْبَلَاغُ'],4,'Cache مَا et إِلَّا. Touche le mot <b>dont on parle</b>, le مُبْتَدَأٌ.','اُسْتُرْ «مَا» وَ«إِلَّا»، ثُمَّ الْمِسِ <b>الْمُبْتَدَأَ</b>.','« Il n’incombe au Messager que la transmission. » عَلَى الرَّسُولِ est le خَبَرٌ, passé devant.','«الْبَلَاغُ» مُبْتَدَأٌ مُؤَخَّرٌ.'),
  S20('51:36',`Dans ${w20('فَمَا وَجَدْنَا فِيهَا غَيْرَ بَيْتٍ')}, pourquoi ${w20('بَيْتٍ')} est-il au ${w20('جَرٌّ')} ?`,'لِمَاذَا جُرَّ «بَيْتٍ» فِي «فَمَا وَجَدْنَا فِيهَا غَيْرَ بَيْتٍ»؟',
    [['مُضَافٌ إِلَيْهِ بَعْدَ «غَيْرَ»','il complète le nom غَيْرَ',''],['بَدَلٌ مِنْ «هَا»','il suit le cas de « y »',''],['مَفْعُولٌ بِهِ','il est ce qu’on a trouvé','']],'Après غَيْرٌ et سِوًى, le mot mis à part est toujours مُضَافٌ إِلَيْهِ. C’est غَيْرَ qui est مَفْعُولٌ بِهِ.','مَا بَعْدَ «غَيْرٍ» مُضَافٌ إِلَيْهِ دَائِمًا، وَ«غَيْرَ» هُوَ الْمَفْعُولُ بِهِ.'),
  S20('11:101',`Dans ${w20('وَمَا زَادُوهُمْ غَيْرَ تَتْبِيبٍ')}, quel est le rôle de ${w20('غَيْرَ')} ?`,'مَا مَوْقِعُ «غَيْرَ» فِي «وَمَا زَادُوهُمْ غَيْرَ تَتْبِيبٍ»؟',
    [['مَفْعُولٌ بِهِ ثَانٍ','second complément de « accroître »',''],['فَاعِلٌ','sujet du verbe',''],['مُضَافٌ إِلَيْهِ','complément du nom','']],'« Elles n’ont fait qu’accroître leur ruine. » Accroître qui ? ـهُمْ. En quoi ? غَيْرَ. Le groupe manque : غَيْرَ prend le rôle qui restait.','الْمَفْعُولُ الْأَوَّلُ «هُمْ»، وَ«غَيْرَ» الْمَفْعُولُ الثَّانِي.'),
  S20('52:43',`Dans ${w20('أَمْ لَهُمْ إِلَٰهٌ غَيْرُ اللَّهِ')}, que fait ${w20('غَيْرُ')} ?`,'مَا وَظِيفَةُ «غَيْرُ» فِي «أَمْ لَهُمْ إِلَٰهٌ غَيْرُ اللَّهِ»؟',
    [['نَعْتٌ لِـ«إِلَٰهٌ»','il décrit : « une divinité autre »',''],['فَاعِلٌ','il fait l’action',''],['مُضَافٌ إِلَيْهِ','il complète un nom','']],'« Ou ont-ils une divinité autre qu’Allah ? » غَيْرُ décrit إِلَٰهٌ et prend son رَفْعٌ : il n’est pas toujours un outil d’exception.','هُوَ نَعْتٌ مَرْفُوعٌ لِـ«إِلَٰهٌ».'),
  S20('9:40',`Que veut dire ${w20('إِلَّا')} dans ${w20('إِلَّا تَنْصُرُوهُ')} ?`,'مَا أَصْلُ «إِلَّا» فِي «إِلَّا تَنْصُرُوهُ»؟',
    [['إِنْ + لَا','« si… ne… pas »',''],['أَدَاةُ اسْتِثْنَاءٍ','« sauf »',''],['أَدَاةُ حَصْرٍ','« ne… que »','']],'« Si vous ne le secourez pas… » Le verbe qui suit est au جَزْمٌ (le ن est tombé) : c’est le signe du « si ».','«إِنْ» الشَّرْطِيَّةُ وَ«لَا» النَّافِيَةُ، وَالْفِعْلُ مَجْزُومٌ.'),
  S20('4:66',`Dans ${w20('مَا فَعَلُوهُ إِلَّا قَلِيلٌ مِنْهُمْ')}, pourquoi la grammaire admet-elle aussi le ${w20('نَصْبٌ')} ?`,'لِمَاذَا يَجُوزُ النَّصْبُ أَيْضًا فِي «مَا فَعَلُوهُ إِلَّا قَلِيلٌ مِنْهُمْ»؟',
    [['لِأَنَّهُ تَامٌّ مَنْفِيٌّ','groupe nommé, phrase niée',''],['لِأَنَّهُ تَامٌّ مُثْبَتٌ','groupe nommé, phrase affirmée',''],['لِأَنَّهُ نَاقِصٌ','groupe absent','']],'Dans ce cas, deux fins sont permises, et les deux sont lues ici : le رَفْعٌ par la plupart des lecteurs, le نَصْبٌ par Ibn ʿÂmir. On ne récite que ce qui a été transmis.','يَجُوزُ فِيهِ الْبَدَلُ وَالنَّصْبُ، وَقَدْ قُرِئَ بِهِمَا.'),
  S20('17:59',`Quel est le rôle de ${w20('تَخْوِيفًا')} dans ${w20('وَمَا نُرْسِلُ بِالْآيَاتِ إِلَّا تَخْوِيفًا')} ?`,'مَا مَوْقِعُ «تَخْوِيفًا» فِي «وَمَا نُرْسِلُ بِالْآيَاتِ إِلَّا تَخْوِيفًا»؟',
    [['مَفْعُولٌ لَهُ','la raison de l’action',''],['مُسْتَثْنًى مَنْصُوبٌ','un mot retiré d’un groupe',''],['تَمْيِيزٌ','un mot qui lève le flou','']],'« Nous n’envoyons les signes que pour faire craindre. » Pas de groupe : cache مَا et إِلَّا, il reste la raison (leçon 15).','الِاسْتِثْنَاءُ نَاقِصٌ، وَهُوَ سَبَبُ الْإِرْسَالِ.'),
  S20(null,`Complète la phrase d’école : ${w20('نَجَحَ الطُّلَّابُ إِلَّا …')} (« Les élèves ont réussi, sauf Bakr »).`,'أَكْمِلْ: «نَجَحَ الطُّلَّابُ إِلَّا …».',
    [['بَكْرًا','au نَصْبٌ','مَنْصُوبٌ'],['بَكْرٌ','au رَفْعٌ','مَرْفُوعٌ'],['بَكْرٍ','au جَرٌّ','مَجْرُورٌ']],'Groupe nommé, rien n’est nié : le نَصْبٌ est obligatoire.','تَامٌّ مُثْبَتٌ، فَالنَّصْبُ وَاجِبٌ.'),
  S20(null,`Remplace ${w20('إِلَّا')} par ${w20('غَيْرٌ')} dans ${w20('نَجَحَ الطُّلَّابُ إِلَّا بَكْرًا')}.`,'ضَعْ «غَيْرٌ» مَكَانَ «إِلَّا» فِي «نَجَحَ الطُّلَّابُ إِلَّا بَكْرًا».',
    [['نَجَحَ الطُّلَّابُ غَيْرَ بَكْرٍ','',''],['نَجَحَ الطُّلَّابُ غَيْرُ بَكْرًا','',''],['نَجَحَ الطُّلَّابُ غَيْرَ بَكْرًا','','']],'غَيْرَ prend le نَصْبٌ que بَكْرًا portait, et بَكْرٍ passe au جَرٌّ.','«غَيْرَ» مَنْصُوبٌ، وَ«بَكْرٍ» مُضَافٌ إِلَيْهِ.'),
  S20(null,`Dans la phrase d’école ${w20('نَجَحَ الطُّلَّابُ عَدَا بَكْرٍ')}, qu’est-ce que ${w20('عَدَا')} ?`,'مَا نَوْعُ «عَدَا» فِي «نَجَحَ الطُّلَّابُ عَدَا بَكْرٍ»؟',
    [['حَرْفُ جَرٍّ','une préposition',''],['فِعْلٌ مَاضٍ','un verbe au passé',''],['مُضَافٌ إِلَيْهِ','un complément du nom','']],'بَكْرٍ est au جَرٌّ : عَدَا est donc une préposition. Avec بَكْرًا, ce serait un verbe et son complément.','جُرَّ مَا بَعْدَهَا فَهِيَ حَرْفُ جَرٍّ، وَلَوْ نُصِبَ لَكَانَتْ فِعْلًا.')
];
L20.ui.quiz = newQuiz(L20.Q.length);

/* ---------- 6. Fiche ---------- */
L20.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="card"><p style="margin:0">${T(`<b>${ar('الْمُسْتَثْنَى')}</b> : le nom qui vient après un <b>outil d’exception</b>. Avec ${ar('إِلَّا')}, sa fin dépend de deux questions : le groupe est-il nommé ? la phrase est-elle niée ?`,'<b>الْمُسْتَثْنَى</b>: اسْمٌ بَعْدَ <b>أَدَاةِ اسْتِثْنَاءٍ</b>، وَإِعْرَابُهُ بَعْدَ «إِلَّا» بِحَسَبِ مَا قَبْلَهَا.')}</p></div>
  <div class="tbl-wrap" style="margin-top:12px"><table>
    <thead><tr><th>${T('Cas','النَّوْعُ')}</th><th>${T('Avant إِلَّا','مَا قَبْلَ «إِلَّا»')}</th><th>${T('Le mot après','الْحُكْمُ')}</th><th>${T('Exemple','الْمِثَالُ')}</th></tr></thead>
    <tbody>
      ${[['zah','تَامٌّ مُثْبَتٌ','groupe nommé, phrase affirmée','مُسْتَثْنًى مِنْهُ، وَلَا نَفْيَ','نَصْبٌ, toujours','وَاجِبُ النَّصْبِ',['فَسَجَدُوا إِلَّا إِبْلِيسَ','2:34']],['nak','تَامٌّ مَنْفِيٌّ','groupe nommé, phrase niée','مُسْتَثْنًى مِنْهُ وَنَفْيٌ','le cas du groupe, ou نَصْبٌ','بَدَلٌ، أَوْ مَنْصُوبٌ',['مَا فَعَلُوهُ إِلَّا قَلِيلٌ','4:66']],['far','نَاقِصٌ','groupe absent','لَا مُسْتَثْنَى مِنْهُ','le rôle qui manque','بِحَسَبِ مَوْقِعِهِ',['وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ','3:144']]]
        .map(r=>`<tr class="${r[0]}"><td class="fam">${ar(r[1])}</td><td>${T(r[2],r[3])}</td><td>${T(r[4],r[5])}</td><td>${ar(r[6][0])} <small>${AN(r[6][1])}</small></td></tr>`).join('')}
    </tbody>
  </table></div>
  <p class="step-label">${T('Les autres outils','بَقِيَّةُ الْأَدَوَاتِ')}</p>
  <div class="card"><p style="margin:0 0 8px">${T(`<b>${ar('غَيْرٌ')} et ${ar('سِوًى')}</b> prennent la fin du mot d’après ${ar('إِلَّا')} ; le mot qui suit est au ${ar('جَرٌّ')} : ${ar('غَيْرَ بَيْتٍ')} (51:36).`,'<b>غَيْرٌ وَسِوًى</b>: يَأْخُذَانِ إِعْرَابَ مَا بَعْدَ «إِلَّا»، وَمَا بَعْدَهُمَا مُضَافٌ إِلَيْهِ: «غَيْرَ بَيْتٍ» (الذَّارِيَات ٣٦).')}</p>
  <p style="margin:0">${T(`<b>${ar('عَدَا وَخَلَا وَحَاشَا')}</b> : prépositions avec le ${ar('جَرٌّ')}, ou verbes avec le ${ar('نَصْبٌ')}.`,'<b>عَدَا وَخَلَا وَحَاشَا</b>: حُرُوفُ جَرٍّ، أَوْ أَفْعَالٌ تَنْصِبُ مَا بَعْدَهَا.')}</p></div>
  <div class="note">${T(`Trois pièges. <b>1.</b> Une question peut nier : ${ar('فَهَلْ يُهْلَكُ إِلَّا الْقَوْمُ')} (46:35). <b>2.</b> ${ar('غَيْرُ')} peut simplement décrire : ${ar('أَجْرٌ غَيْرُ مَمْنُونٍ')} (95:6). <b>3.</b> Devant un verbe au ${ar('جَزْمٌ')}, ${ar('إِلَّا')} peut valoir ${ar('إِنْ')} + ${ar('لَا')} : ${ar('إِلَّا تَنْصُرُوهُ')} (9:40).`,
                         'اِنْتَبِهْ: <b>١.</b> قَدْ يَكُونُ الِاسْتِفْهَامُ بِمَعْنَى النَّفْيِ: «فَهَلْ يُهْلَكُ إِلَّا الْقَوْمُ». <b>٢.</b> قَدْ يَكُونُ «غَيْرُ» نَعْتًا: «أَجْرٌ غَيْرُ مَمْنُونٍ». <b>٣.</b> «إِلَّا» فِي «إِلَّا تَنْصُرُوهُ» أَصْلُهَا «إِنْ» وَ«لَا».')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Avant إِلَّا, cherche le groupe : s’il manque, cache la négation et إِلَّا et trouve le rôle ; s’il est là sans négation, c’est le نَصْبٌ ; avec négation, le cas du groupe ou le نَصْبٌ.',
        'اِبْحَثْ قَبْلَ «إِلَّا» عَنِ الْمُسْتَثْنَى مِنْهُ: فَإِنْ لَمْ يُذْكَرْ فَأَعْرِبْ بِحَسَبِ الْمَوْقِعِ، وَإِنْ ذُكِرَ بِلَا نَفْيٍ فَانْصِبْ، وَمَعَ النَّفْيِ أَبْدِلْ أَوِ انْصِبْ.')}
  </div>
  ${finishBlock(L20)}
  ${nextBlock(20)}`;

registerLesson(L20);
})();
