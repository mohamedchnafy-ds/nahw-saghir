/* lessons/29-jazm-al-mudari.js
   Leçon 29 — جَزْمُ الْمُضَارِعِ (livre p. 33-34 · PDF p. 59 et haut de la p. 61)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre donne : les deux sortes d'outils du جَزْمٌ, les quatre particules, les douze outils de condition, les noms des deux verbes.
   Le sens de chaque outil, la réponse avec فَ, le verbe au passé, la réponse à une demande et les sosies sont des ajouts, signalés à
   l'élève ; les signes reprennent la leçon 5. */
(function(){
const L29 = { id:'l29', idx:28, title:{fr:'Le verbe au جَزْمٌ', ar:'جَزْمُ الْمُضَارِعِ'}, titleAr:'جَزْمُ الْمُضَارِعِ',
  labName:{fr:'L’atelier', ar:'الْمُخْتَبَرُ'},
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{m:0, k:0, w:0, x:0, n:0, bad:null, sk:{}, st:{}, la:{}} } };
const {Q, U, X, phrase, line, CARDS} = IRAB;

/* Raccourcis. P particule du جَزْمٌ ; A outil de condition ; VJ verbe au جَزْمٌ ; V autre verbe ; FX son sujet, MX son complément (pronoms) ;
   J particule du جَرٌّ ; MJ, PR : nom, pronom après elle ; MD, MDX : nom, pronom second d'une annexion ; H autre particule ; O autre mot. */
const as = (c, o) => Object.assign({}, o, {c});
const V = o => as('fiil', o), VJ = (g, r='mud') => as('vjaz', U(r,'jazm',g));
const FX = b => as('fail', X('fail','raf',b)), MX = b => as('mafb', X('maf','nasb',b));
const O = o => as('reste', o), H = b => O(Q('harf', b)), P = b => as('jzpar', Q('harf', b)), A = o => as('jzada', o);
const J = b => as('hj', Q('harf', b)), MJ = g => O(U('majr','jarr',g)), PR = b => O(X('pron','jarr',b));
const MD = g => O(U('mdf','jarr',g)), MDX = b => O(X('mdf','jarr',b));

/* ---------- 1. Carte ---------- */
L29.schema = {
  h1:{fr:'La carte : le verbe au جَزْمٌ', ar:'الْخَرِيطَةُ: جَزْمُ الْمُضَارِعِ'},
  prof:{fr:'Le <b>جَزْمٌ</b> coupe la fin du verbe. Quatre particules agissent sur <b>un</b> verbe. Les outils de condition, « si, quiconque, où que… », agissent sur <b>deux</b>.',
        ar:'<b>يُجْزَمُ الْمُضَارِعُ</b> بَعْدَ أَرْبَعَةِ أَحْرُفٍ تَجْزِمُ فِعْلًا وَاحِدًا، وَبَعْدَ أَدَوَاتِ الشَّرْطِ الَّتِي تَجْزِمُ فِعْلَيْنِ.'}
};
L29.tree = N('جَزْمُ الْمُضَارِعِ','le verbe au جَزْمٌ','jazm',I('Un outil du جَزْمٌ passe devant : la fin du verbe est coupée.','يُجْزَمُ إِذَا سُبِقَ بِجَازِمٍ.'),null,[
  N('مَا يَجْزِمُ فِعْلًا','un seul verbe','harf',I('Quatre particules.','أَرْبَعَةُ أَحْرُفٍ.'),null,[
    N('لَمْ','ne… pas, au passé',null,I('Elle nie, et le verbe prend le sens du passé.','تَنْفِي الْفِعْلَ فِي الْمَاضِي.'),[['لَمْ يَلِدْ','112:3']]),
    N('لَمَّا','pas encore',null,I('La chose n’est pas arrivée jusqu’à maintenant.','تَنْفِي الْفِعْلَ إِلَى الْآنَ.'),[['لَمَّا يَقْضِ','80:23']]),
    N('لَا النَّاهِيَةُ','ne… pas !',null,I('Elle interdit.','يُطْلَبُ بِهَا تَرْكُ الْفِعْلِ.'),[['لَا تَحْزَنْ','9:40']]),
    N('لَامُ الْأَمْرِ','que… !',null,I('Un لِـ qui donne un ordre.','يُطْلَبُ بِهَا الْفِعْلُ.'),[['لِيُنْفِقْ','65:7']])
  ]),
  N('مَا يَجْزِمُ فِعْلَيْنِ','deux verbes','nak',I('Les outils de condition : un verbe pose la condition, l’autre donne la réponse.','أَدَوَاتُ الشَّرْطِ الْجَازِمَةُ.'),null,[
    N('إِنْ وَإِذْمَا','si',null,I('إِنْ est la plus courante. إِذْمَا a le même sens ; elle est rare.','لِمُجَرَّدِ الشَّرْطِ.'),[['إِنْ تَنْصُرُوا','47:7']]),
    N('مَنْ','quiconque',null,I('Pour les personnes.','لِلْعَاقِلِ.'),[['مَنْ يَعْمَلْ','4:123']]),
    N('مَا وَمَهْمَا','quoi que',null,I('Pour les choses et les actes.','لِغَيْرِ الْعَاقِلِ.'),[['وَمَا تَفْعَلُوا','2:197'],['مَهْمَا تَأْتِنَا','7:132']]),
    N('مَتَى وَأَيَّانَ','quand, à tout moment où',null,I('Pour le temps. Exemples à l’écran 5 du prof.','لِلزَّمَانِ.'),null),
    N('أَيْنَ وَأَنَّى وَحَيْثُمَا','où que',null,I('Pour le lieu.','لِلْمَكَانِ.'),[['أَيْنَمَا تَكُونُوا','4:78']]),
    N('كَيْفَمَا','de quelque manière que',null,I('Pour la manière. Exemple à l’écran 5 du prof.','لِلْحَالِ.'),null),
    N('أَيٌّ','quel que soit',null,I('Son sens dépend du mot qui la suit.','مَعْنَاهَا بِحَسَبِ مَا تُضَافُ إِلَيْهِ.'),[['أَيًّا مَا تَدْعُوا','17:110']])
  ]),
  N('الْفِعْلَانِ','les deux verbes','mar',I('Chacun a son nom.','لِكُلٍّ مِنْهُمَا اسْمٌ.'),null,[
    N('فِعْلُ الشَّرْطِ','la condition',null,I('Le premier verbe : ce qu’il faut pour que le reste arrive.','هُوَ الْأَوَّلُ.'),[['إِنْ تَتَّقُوا اللَّهَ','8:29']]),
    N('جَوَابُ الشَّرْطِ','la réponse',null,I('Le second : ce qui arrive alors.','هُوَ الْآخِرُ.'),[['يَجْعَلْ لَكُمْ','8:29']])
  ]),
  N('الْعَلَامَةُ','le signe','zah',I('Déjà vu à la leçon 5 : regarde la fin du verbe.','اُنْظُرْ إِلَى آخِرِ الْفِعْلِ.'),null,[
    N('السُّكُونُ','un sukûn',null,I('Le signe ordinaire.','فِي الْأَصْلِ.'),[['لَمْ يَلِدْ','112:3']]),
    N('حَذْفُ حَرْفِ الْعِلَّةِ','la lettre faible qui tombe',null,I('Le verbe finissait par ا, و ou ي.','فِي الْفِعْلِ الْمُعْتَلِّ الْآخِرِ.'),[['وَلَا تَنْسَ','28:77']]),
    N('حَذْفُ النُّونِ','le ن qui tombe',null,I('Pour les verbes en ـُونَ, ـَانِ, ـِينَ.','فِي الْأَفْعَالِ الْخَمْسَةِ.'),[['لَمَّا يَذُوقُوا','38:8']])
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
L29.prof = [
  () => `${K2()}
    <h1>${T('Un outil passe, la fin est coupée','مَتَى يُجْزَمُ الْمُضَارِعُ؟')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Deux verbes dans le même verset. Devant يَعْلَمْ, il y a <b>لَمْ</b> : sukûn, il est au <b>جَزْمٌ</b>. Devant يَرَىٰ, aucun outil du نَصْبٌ ni du جَزْمٌ : il est au رَفْعٌ.','«يَعْلَمْ» سَبَقَتْهُ <b>لَمْ</b> فَهُوَ <b>مَجْزُومٌ</b>، وَ«يَرَى» لَمْ يَسْبِقْهُ نَاصِبٌ وَلَا جَازِمٌ فَهُوَ مَرْفُوعٌ.')}</p>
    </div>
    ${SENT([['أَلَمْ','96:14','harf','جَازِمٌ'],['يَعْلَمْ','96:14','jazm','مَجْزُومٌ'],['بِأَنَّ','96:14','oth','حَرْفَانِ'],['اللَّهَ','96:14','oth','اسْمُ أَنَّ'],['يَرَىٰ','96:14','raf','مَرْفُوعٌ']],'Ne sait-il pas qu’Allah voit ?')}
    <p class="step-label">${T('Deux sortes d’outils','الْجَوَازِمُ نَوْعَانِ')}</p>
    <div class="card">
      <p style="margin:0 0 8px">${T(`<b>Un seul verbe :</b> quatre particules, ${ar('لَمْ')}, ${ar('لَمَّا')}, ${ar('لَا')} qui interdit, et ${ar('لِـ')} qui ordonne.`,'<b>مَا يَجْزِمُ فِعْلًا وَاحِدًا:</b> لَمْ، وَلَمَّا، وَ«لَا» النَّاهِيَةُ، وَلَامُ الْأَمْرِ.')}</p>
      <p style="margin:0">${T('<b>Deux verbes :</b> les outils de condition, comme « si… alors… ».','<b>مَا يَجْزِمُ فِعْلَيْنِ:</b> أَدَوَاتُ الشَّرْطِ الْجَازِمَةُ.')}</p>
    </div>
    <div class="note">${T('Le جَزْمٌ est réservé au verbe مُضَارِعٌ : tu ne le verras jamais sur un nom (leçon 4).','الْجَزْمُ خَاصٌّ بِالْمُضَارِعِ، وَلَا يَدْخُلُ الِاسْمَ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Quatre particules, un seul verbe','مَا يَجْزِمُ فِعْلًا وَاحِدًا')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Deux <b>nient</b> le passé : لَمْ et لَمَّا. Deux <b>demandent</b> : لَا dit « ne fais pas », لِـ dit « qu’il fasse ».','اثْنَانِ <b>لِلنَّفْيِ</b>: لَمْ وَلَمَّا، وَاثْنَانِ <b>لِلطَّلَبِ</b>: «لَا» لِتَرْكِ الْفِعْلِ، وَاللَّامُ لِفِعْلِهِ.')}</p>
    </div>
    ${ROWS([['harf',['لَمْ يَلِدْ وَلَمْ يُولَدْ','112:3'],'لَمْ',{fr:'« Il <b>n’a pas</b> engendré, et Il n’a pas été engendré. » Le verbe est un مُضَارِعٌ, mais le sens est au passé.',ar:'اللَّفْظُ مُضَارِعٌ وَالْمَعْنَى مَاضٍ.'}],
            ['mar',['وَلَمَّا يَدْخُلِ الْإِيمَانُ فِي قُلُوبِكُمْ','49:14'],'لَمَّا',{fr:'« … alors que la foi n’est <b>pas encore</b> entrée dans vos cœurs. »',ar:'أَيْ: لَمْ يَدْخُلْ إِلَى الْآنَ.'}],
            ['nasb',['لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا','9:40'],'لَا النَّاهِيَةُ',{fr:'« <b>Ne</b> sois <b>pas</b> triste : Allah est avec nous. »',ar:'طَلَبُ تَرْكِ الْحُزْنِ.'}],
            ['jazm',['لِيُنْفِقْ ذُو سَعَةٍ مِنْ سَعَتِهِ','65:7'],'لَامُ الْأَمْرِ',{fr:'« <b>Que</b> celui qui a des moyens dépense selon ses moyens ! »',ar:'طَلَبُ الْإِنْفَاقِ.'}]])}
    <p class="step-label">${T('Deux formes à reconnaître','صُورَتَانِ تَتَكَرَّرَانِ')}</p>
    ${ROWS([['harf',['أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ','94:1'],'أَ + لَمْ',{fr:'« N’avons-Nous pas ouvert ta poitrine ? » Le أَ pose la question, لَمْ garde son effet.',ar:'الْهَمْزَةُ لِلِاسْتِفْهَامِ، وَ«لَمْ» جَازِمَةٌ.'}],
            ['jazm',['فَلْيَنْظُرِ الْإِنْسَانُ إِلَىٰ طَعَامِهِ','80:24'],'فَ + لْـ',{fr:'« Que l’homme regarde donc sa nourriture ! » Après فَ et وَ, le لِـ de l’ordre perd le plus souvent sa kasra.',ar:'تُسَكَّنُ لَامُ الْأَمْرِ غَالِبًا بَعْدَ الْفَاءِ وَالْوَاوِ.'}]])}
    <div class="note">${T('Le livre donne la liste. Les sens sont ajoutés.','الْعَدَدُ مِنَ الْكِتَابِ، وَالْمَعَانِي زِيَادَةٌ عَلَيْهِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Un outil, deux verbes','الشَّرْطُ وَجَوَابُهُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('« Si vous soutenez la cause d’Allah, Il vous soutiendra. » Une <b>condition</b>, puis sa <b>réponse</b>. Un seul إِنْ met les deux verbes au جَزْمٌ.','«إِنْ» جَزَمَتِ الْفِعْلَيْنِ: الْأَوَّلُ <b>فِعْلُ الشَّرْطِ</b>، وَالثَّانِي <b>جَوَابُ الشَّرْطِ</b>.')}</p>
    </div>
    ${SENT([['إِنْ','47:7','nak','أَدَاةُ شَرْطٍ'],['تَنْصُرُوا','47:7','fiil','فِعْلُ الشَّرْطِ'],['اللَّهَ','47:7','oth','مَفْعُولٌ بِهِ'],['يَنْصُرْكُمْ','47:7','mar','جَوَابُ الشَّرْطِ']],'Si vous soutenez la cause d’Allah, Il vous soutiendra')}
    <p class="step-label">${T('Chaque verbe a son signe','لِكُلِّ فِعْلٍ عَلَامَتُهُ')}</p>
    <div class="card">
      <p style="margin:0 0 8px">${T(`${ar('تَنْصُرُوا')} : c’était ${ar('تَنْصُرُونَ')}, le ن est tombé.`,'«تَنْصُرُوا»: حُذِفَتْ نُونُهُ، وَأَصْلُهُ «تَنْصُرُونَ».')}</p>
      <p style="margin:0">${T(`${ar('يَنْصُرْكُمْ')} : c’était ${ar('يَنْصُرُكُمْ')}. Regarde le ر, avant ${ar('كُمْ')} : il porte un sukûn.`,'«يَنْصُرْكُمْ»: السُّكُونُ عَلَى الرَّاءِ قَبْلَ الضَّمِيرِ.')}</p>
    </div>
    <p class="step-label">${T('Et si un troisième verbe suit ?','قَدْ يُعْطَفُ عَلَى الْمَجْزُومِ')}</p>
    ${ROWS([['jazm',['يَنْصُرْكُمْ وَيُثَبِّتْ أَقْدَامَكُمْ','47:7'],'مَعْطُوفٌ',{fr:'« … Il vous soutiendra <b>et</b> affermira vos pas. » Le وَ relie, et le verbe copie le جَزْمٌ (leçon 25).',ar:'«يُثَبِّتْ» مَعْطُوفٌ عَلَى جَوَابِ الشَّرْطِ فَجُزِمَ مِثْلَهُ.'}]])}${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Les outils que tu liras dans le Coran','أَدَوَاتُ الشَّرْطِ فِي الْقُرْآنِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Le livre compte <b>douze</b> outils de condition. En voici six, chacun avec un verset. Cherche à chaque fois <b>ce qui varie</b> : la personne, la chose, le lieu.','عَدَّ الْكِتَابُ <b>اثْنَتَيْ عَشْرَةَ</b> أَدَاةً، وَهَذِهِ سِتٌّ مِنْهَا مَعَ شَوَاهِدِهَا.')}</p>
    </div>
    ${ROWS([['nak',['إِنْ تَتَّقُوا اللَّهَ يَجْعَلْ لَكُمْ فُرْقَانًا','8:29'],'إِنْ',{fr:'« <b>Si</b> vous craignez Allah, Il vous donnera de quoi distinguer le vrai du faux. »',ar:'لِمُجَرَّدِ تَعْلِيقِ الْجَوَابِ عَلَى الشَّرْطِ.'}],
            ['ism',['وَمَنْ يَتَّقِ اللَّهَ يَجْعَلْ لَهُ مَخْرَجًا','65:2'],'مَنْ',{fr:'« <b>Quiconque</b> craint Allah, Il lui donnera une issue. » Une personne.',ar:'لِلْعَاقِلِ.'}],
            ['harf',['وَمَا تَفْعَلُوا مِنْ خَيْرٍ يَعْلَمْهُ اللَّهُ','2:197'],'مَا',{fr:'« <b>Quoi que</b> vous fassiez de bien, Allah le sait. » Une chose, un acte.',ar:'لِغَيْرِ الْعَاقِلِ.'}],
            ['harf',['مَهْمَا تَأْتِنَا بِهِ مِنْ آيَةٍ','7:132'],'مَهْمَا',{fr:'« <b>Quel que soit</b> le signe que tu nous apportes… » La réponse vient plus loin, avec فَ : elle dit qu’ils ne croiront pas.',ar:'لِغَيْرِ الْعَاقِلِ، وَالْجَوَابُ: «فَمَا نَحْنُ لَكَ بِمُؤْمِنِينَ».'}],
            ['mar',['أَيْنَمَا تَكُونُوا يُدْرِكْكُمُ الْمَوْتُ','4:78'],'أَيْنَ',{fr:'« <b>Où que</b> vous soyez, la mort vous atteindra. » Un lieu. Le مَا ajouté renforce.',ar:'لِلْمَكَانِ، وَ«مَا» زَائِدَةٌ لِلتَّوْكِيدِ.'}],
            ['far',['أَيًّا مَا تَدْعُوا فَلَهُ الْأَسْمَاءُ الْحُسْنَىٰ','17:110'],'أَيٌّ',{fr:'« <b>Quel que soit</b> le nom par lequel vous L’appelez, les plus beaux noms sont à Lui. »',ar:'بِحَسَبِ مَا تُضَافُ إِلَيْهِ، وَالْمَعْنَى: أَيَّ اسْمٍ تَدْعُوا.'}]])}
    <div class="note">${T(`Parfois ${ar('إِنْ')} se cache : ${ar('إِلَّا تَفْعَلُوهُ تَكُنْ فِتْنَةٌ')} (8:73), « si vous ne le faites pas, il y aura du trouble ». ${ar('إِلَّا = إِنْ + لَا')}. Ce n’est pas le « sauf » de la leçon 20.`,'قَدْ تُدْغَمُ «إِنْ» فِي «لَا»: «إِلَّا تَفْعَلُوهُ تَكُنْ فِتْنَةٌ» (٨:٧٣)، وَلَيْسَتْ «إِلَّا» الِاسْتِثْنَائِيَّةَ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Les six autres outils','بَقِيَّةُ أَدَوَاتِ الشَّرْطِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Le temps, le lieu, la manière, et un second « si ». Nous n’avons pas trouvé de verset où ils mettent deux مُضَارِعٌ au جَزْمٌ : ces phrases sont écrites pour l’app.','هَذِهِ لِلزَّمَانِ وَالْمَكَانِ وَالْحَالِ. وَلَمْ نَجِدْ لَهَا آيَةً فِيهَا مُضَارِعَانِ مَجْزُومَانِ، فَالْأَمْثِلَةُ مِنْ عِنْدِنَا.')}</p>
    </div>
    ${ROWS([['fiil',['مَتَى تَزُرْنَا نَفْرَحْ',null],'مَتَى',{fr:'« <b>Quand</b> tu nous rendras visite, nous nous réjouirons. »',ar:'لِلزَّمَانِ.'}],
            ['fiil',['أَيَّانَ تَتَّصِلْ أُجِبْكَ',null],'أَيَّانَ',{fr:'« <b>À tout moment où</b> tu appelles, je te réponds. »',ar:'لِلزَّمَانِ.'}],
            ['mar',['أَنَّى تُسَافِرْ تَجِدْ أَصْدِقَاءَ',null],'أَنَّى',{fr:'« <b>Où que</b> tu voyages, tu trouveras des amis. »',ar:'لِلْمَكَانِ.'}],
            ['mar',['حَيْثُمَا تَجْلِسْ نَجْلِسْ مَعَكَ',null],'حَيْثُمَا',{fr:'« <b>Où que</b> tu t’assoies, nous nous assiérons avec toi. »',ar:'لِلْمَكَانِ.'}],
            ['nak',['إِذْمَا تُسْرِعْ تَصِلْ مُبَكِّرًا',null],'إِذْمَا',{fr:'« <b>Si</b> tu te dépêches, tu arriveras tôt. »',ar:'بِمَعْنَى «إِنْ».'}],
            ['muq',['كَيْفَمَا تَكْتُبْ أَكْتُبْ',null],'كَيْفَمَا',{fr:'« <b>De quelque manière que</b> tu écrives, j’écrirai de même. » Le même verbe revient deux fois.',ar:'لِلْحَالِ، وَيَتَّفِقُ بَعْدَهَا الْفِعْلَانِ.'}]])}
    <p class="step-label">${T('Dans le Coran, حَيْثُمَا précède un passé','«حَيْثُمَا» فِي الْقُرْآنِ')}</p>
    ${ROWS([['mar',['وَحَيْثُ مَا كُنْتُمْ فَوَلُّوا وُجُوهَكُمْ شَطْرَهُ','2:144'],'فِعْلٌ مَاضٍ',{fr:'« Où que vous soyez, tournez vos visages vers elle. » كُنْتُمْ est au passé : pas de جَزْمٌ à entendre.',ar:'فِعْلُ الشَّرْطِ مَاضٍ، فَلَا يَظْهَرُ فِيهِ الْجَزْمُ.'}]])}
    <div class="note">${T('Beaucoup de livres n’acceptent pas كَيْفَمَا parmi les outils du جَزْمٌ. Le nôtre la compte.','كَثِيرٌ مِنَ النَّحْوِيِّينَ لَا يَجْزِمُونَ بِـ«كَيْفَمَا»، وَقَدْ عَدَّهَا الْكِتَابُ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Quel signe à la fin ?','عَلَامَةُ جَزْمِ الْمُضَارِعِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Le جَزْمٌ veut dire « couper ». Il coupe la <b>voyelle</b>, la <b>lettre faible</b> ou le <b>ن</b>.','الْجَزْمُ فِي اللُّغَةِ: الْقَطْعُ. فَتُحْذَفُ <b>الْحَرَكَةُ</b>، أَوْ <b>حَرْفُ الْعِلَّةِ</b>، أَوِ <b>النُّونُ</b>.')}</p>
    </div>
    ${ROWS([['zah',['أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ','105:2'],'السُّكُونُ',{fr:'« N’a-t-Il pas fait échouer leur ruse ? » La ḍamma de يَجْعَلُ est coupée.',ar:'آخِرُهُ حَرْفٌ صَحِيحٌ.'}],
            ['far',['وَلَمْ يَخْشَ إِلَّا اللَّهَ','9:18'],'حَذْفُ الْأَلِفِ',{fr:'« … et n’a craint qu’Allah. » يَخْشَى a perdu son alif.',ar:'أَصْلُهُ «يَخْشَى».'}],
            ['far',['وَلَا تَدْعُ مَعَ اللَّهِ إِلَٰهًا آخَرَ','28:88'],'حَذْفُ الْوَاوِ',{fr:'« N’invoque pas d’autre dieu avec Allah. » تَدْعُو a perdu son و.',ar:'أَصْلُهُ «تَدْعُو».'}],
            ['far',['وَلَا تَمْشِ فِي الْأَرْضِ مَرَحًا','31:18'],'حَذْفُ الْيَاءِ',{fr:'« Ne marche pas sur la terre avec arrogance. » تَمْشِي a perdu son ي.',ar:'أَصْلُهُ «تَمْشِي».'}],
            ['far',['بَلْ لَمَّا يَذُوقُوا عَذَابِ','38:8'],'حَذْفُ النُّونِ',{fr:'« Mais ils n’ont pas encore goûté Mon châtiment. » يَذُوقُونَ a perdu son ن.',ar:'أَصْلُهُ «يَذُوقُونَ».'}],
            ['mab',['فَلَا تَخْضَعْنَ بِالْقَوْلِ','33:32'],'مَبْنِيٌّ',{fr:'« … ne soyez pas complaisantes en parlant. » Le ن de « elles » fige le verbe : « en position de جَزْمٌ ».',ar:'اتَّصَلَتْ بِهِ نُونُ النِّسْوَةِ، فَهُوَ مَبْنِيٌّ فِي مَحَلِّ جَزْمٍ.'}]])}
    <p class="step-label">${T('Une kasra au lieu du sukûn ?','كَسْرَةٌ مَكَانَ السُّكُونِ')}</p>
    ${ROWS([['zah',['وَلَمَّا يَدْخُلِ الْإِيمَانُ','49:14'],'السُّكُونُ',{fr:'Seul, on dirait يَدْخُلْ. Deux sukûns ne se suivent pas : une <b>kasra de liaison</b> aide à lire. Le signe reste le sukûn.',ar:'حُرِّكَ بِالْكَسْرِ لِالْتِقَاءِ السَّاكِنَيْنِ، وَالْعَلَامَةُ السُّكُونُ.'}]])}${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Attention aux sosies','أَشْبَاهُ الْجَوَازِمِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('لَا, مَنْ, مَا, إِنْ, أَيْنَ… ont plusieurs emplois. Demande-toi : interdit-on ? pose-t-on une <b>condition</b> ? Puis vérifie la <b>fin du verbe</b>.','لِهَذِهِ الْأَلْفَاظِ مَعَانٍ أُخْرَى، فَانْظُرْ إِلَى <b>الْمَعْنَى</b> وَإِلَى <b>آخِرِ الْفِعْلِ</b>.')}</p>
    </div>
    ${ROWS([['raf',['لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ','2:255'],'لَا النَّافِيَةُ',{fr:'« Ni somnolence ni sommeil ne Le saisissent. » Ce لَا informe, il n’interdit pas : ḍamma.',ar:'تَنْفِي وَلَا تَنْهَى، وَالْفِعْلُ مَرْفُوعٌ.'}],
            ['nasb',['لِيَغْفِرَ لَكَ اللَّهُ','48:2'],'لَامُ التَّعْلِيلِ',{fr:'« <b>Afin</b> qu’Allah te pardonne. » Un but, pas un ordre : fatḥa (leçon 28).',ar:'لِلتَّعْلِيلِ، وَالْفِعْلُ مَنْصُوبٌ.'}],
            ['raf',['يَهْدِي مَنْ يَشَاءُ','2:272'],'مَنِ الْمَوْصُولَةُ',{fr:'« Il guide <b>qui</b> Il veut. » Pas de condition, pas de réponse : ḍamma.',ar:'بِمَعْنَى «الَّذِي»، وَالْفِعْلُ مَرْفُوعٌ.'}],
            ['raf',['إِنْ يَتَّبِعُونَ إِلَّا الظَّنَّ','53:28'],'إِنِ النَّافِيَةُ',{fr:'« Ils <b>ne</b> suivent <b>que</b> la supposition. » Ce إِنْ nie : le ن est resté.',ar:'بِمَعْنَى «مَا»، وَالنُّونُ ثَابِتَةٌ.'}],
            ['raf',['فَأَيْنَ تَذْهَبُونَ','81:26'],'أَيْنَ الِاسْتِفْهَامِيَّةُ',{fr:'« Où donc allez-vous ? » Une question : le ن est resté.',ar:'لِلسُّؤَالِ، وَالْفِعْلُ مَرْفُوعٌ.'}],
            ['oth',['وَلَمَّا بَلَغَ أَشُدَّهُ آتَيْنَاهُ حُكْمًا وَعِلْمًا','12:22'],'لَمَّا الْحِينِيَّةُ',{fr:'« <b>Quand</b> il atteignit sa pleine force, Nous lui donnâmes sagesse et savoir. » Devant un passé, لَمَّا veut dire « quand ».',ar:'بِمَعْنَى «حِينَ»، وَبَعْدَهَا فِعْلٌ مَاضٍ.'}]])}
    <div class="note">${T('Les sosies complètent le livre.','وَهَذِهِ الْمُقَارَنَةُ زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Quand la réponse change de forme','صُوَرُ الْجَوَابِ، ثُمَّ الطَّرِيقَةُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('La réponse n’est pas toujours un verbe au جَزْمٌ. Tout ce qui suit complète le livre, et te servira dès que tu ouvriras le Coran.','لَيْسَ الْجَوَابُ دَائِمًا مُضَارِعًا مَجْزُومًا. وَهَذَا كُلُّهُ زِيَادَةٌ عَلَى الْكِتَابِ.')}</p>
    </div>
    ${ROWS([['nak',['إِنْ يَنْصُرْكُمُ اللَّهُ فَلَا غَالِبَ لَكُمْ','3:160'],'الْفَاءُ الرَّابِطَةُ',{fr:'« Si Allah vous soutient, nul ne peut vous vaincre. » La réponse n’est pas un verbe : un <b>فَ</b> l’attache. On dit de toute cette phrase : « en position de جَزْمٌ ».',ar:'الْجَوَابُ جُمْلَةٌ اسْمِيَّةٌ، فَرُبِطَتْ بِالْفَاءِ، وَهِيَ فِي مَحَلِّ جَزْمٍ.'}],
            ['mab',['إِنْ أَحْسَنْتُمْ أَحْسَنْتُمْ لِأَنْفُسِكُمْ','17:7'],'فِعْلَانِ مَاضِيَانِ',{fr:'« Si vous faites le bien, c’est pour vous-mêmes. » Deux verbes au passé, donc figés : « en position de جَزْمٌ ».',ar:'الْمَاضِي مَبْنِيٌّ، فَهُوَ فِي مَحَلِّ جَزْمٍ.'}],
            ['jazm',['ادْعُونِي أَسْتَجِبْ لَكُمْ','40:60'],'جَوَابُ الطَّلَبِ',{fr:'« Invoquez-Moi, Je vous répondrai. » Aucun outil, et pourtant un sukûn : après un ordre, on comprend « <b>si vous M’invoquez</b> ».',ar:'أَيْ: إِنْ تَدْعُونِي أَسْتَجِبْ لَكُمْ.'}]])}
    <p class="step-label">${T('La méthode','الطَّرِيقَةُ')}</p>
    <div class="card">
      <p style="margin:0 0 8px">${T('<b>1. Trouve l’outil</b>, et vérifie que ce n’est pas un sosie.','<b>١. عَيِّنِ الْجَازِمَ</b>، وَتَأَكَّدْ مِنْ مَعْنَاهُ.')}</p>
      <p style="margin:0 0 8px">${T('<b>2. Compte les verbes</b> : un seul, ou une condition et sa réponse ?','<b>٢. كَمْ فِعْلًا جَزَمَ</b>: وَاحِدًا، أَمْ شَرْطًا وَجَوَابًا؟')}</p>
      <p style="margin:0">${T('<b>3. Donne le signe</b> : sukûn, lettre faible qui tombe, ou ن qui tombe.','<b>٣. اذْكُرِ الْعَلَامَةَ</b>: السُّكُونُ، أَوْ حَذْفُ حَرْفِ الْعِلَّةِ، أَوْ حَذْفُ النُّونِ.')}</p>
    </div>
    ${CARDS([['يَلِدْ','112:3',VJ('sukun')],['يَتَّقِ','65:2',VJ('noill')],['تَفْعَلُوا','2:197',VJ('nonun')]])}${REPLAY()}`
];

/* ---------- 3. Laboratoire ----------
   Atelier 1, phrases d'école : v = verbe au رَفْعٌ, f = trois formes, g = la bonne, s = son signe.
   Atelier 2, versets : p = places de l'outil, de فِعْلُ الشَّرْطِ et de جَوَابُ الشَّرْطِ.
   Atelier 3 (duoOrder inverse l'affichage une fois sur deux) : z = passage au جَزْمٌ, o = l'autre, r = son état ; fr et arr suivent l'ordre affiché. */
const FORM = [
  {b:'لَمْ', e:'أَخِي الْبَابَ', v:'يُغْلِقُ', f:['يُغْلِقُ','يُغْلِقْ','يُغْلِقَ'], g:1, s:'jsuk', go:['Mon frère n’a pas fermé la porte.','لَمْ'], fr:'لَمْ nie le passé. Fin ordinaire : sukûn.', arr:'«لَمْ» لِلنَّفْيِ، وَالْعَلَامَةُ السُّكُونُ.'},
  {b:'الضُّيُوفُ لَمَّا', e:'', v:'يَصِلُونَ', f:['يَصِلُوا','يَصِلُونَ','يَصِلُ'], g:0, s:'nnon', go:['Les invités ne sont pas encore arrivés.','لَمَّا'], fr:'لَمَّا : « pas encore ». Le verbe est en ـُونَ : son ن tombe.', arr:'مِنَ الْأَفْعَالِ الْخَمْسَةِ، فَحُذِفَتِ النُّونُ.'},
  {b:'لَا', e:'الْمَوْعِدَ', v:'تَنْسَى', f:['تَنْسَى','تَنْسَ','تَنْسَوْنَ'], g:1, s:'jill', go:['N’oublie pas le rendez-vous !','لَا النَّاهِيَةُ'], fr:'Une interdiction. Le verbe finissait par un alif : il tombe.', arr:'لِلنَّهْيِ، وَحُذِفَتِ الْأَلِفُ.'},
  {b:'لِـ', e:'كُلٌّ مِنَّا وَاجِبَهُ', v:'يُؤَدِّي', f:['يُؤَدِّي','يُؤَدِّيَ','يُؤَدِّ'], g:2, s:'jill', go:['Que chacun de nous fasse son devoir !','لَامُ الْأَمْرِ'], fr:'Un ordre. Le ي final tombe, la kasra reste. Avec une fatḥa, le لِـ annoncerait un but.', arr:'لِلْأَمْرِ، وَحُذِفَتِ الْيَاءُ.'},
  {b:'الطَّالِبَاتُ لَمْ', e:'الْقَاعَةَ', v:'يَتْرُكْنَ', f:['يَتْرُكْنَ','يَتْرُكُوا','يَتْرُكْ'], g:0, s:'jzm', go:['Les étudiantes n’ont pas quitté la salle.','لَمْ'], fr:'Ce ن veut dire « elles » : il ne tombe jamais, et le verbe est figé.', arr:'نُونُ النِّسْوَةِ لَا تُحْذَفُ، وَالْفِعْلُ مَبْنِيٌّ عَلَى السُّكُونِ.'},
  {b:'إِنْ تَزْرَعِ الْيَوْمَ', e:'غَدًا', v:'تَحْصُدُ', f:['تَحْصُدُ','تَحْصُدَ','تَحْصُدْ'], g:2, s:'jsuk', go:['Si tu sèmes aujourd’hui, tu récolteras demain.','جَوَابُ الشَّرْطِ'], fr:'C’est la réponse de إِنْ : elle est au جَزْمٌ, comme la condition.', arr:'جَوَابُ الشَّرْطِ مَجْزُومٌ مِثْلُ فِعْلِهِ.'},
  {b:'مَتَى', e:'نَفْرَحْ', v:'تَزُورُنَا', f:['تَزُورُنَا','تَزُرْنَا','تَزُورَنَا'], g:1, s:'jsuk', go:['Quand tu nous rendras visite, nous nous réjouirons.','فِعْلُ الشَّرْطِ'], fr:'Le signe est le sukûn du ر. Le و du <i>milieu</i> disparaît seulement parce que deux sukûns ne se suivent pas.', arr:'الْعَلَامَةُ سُكُونُ الرَّاءِ، وَحُذِفَتِ الْوَاوُ مِنَ الْوَسَطِ لِالْتِقَاءِ السَّاكِنَيْنِ.'},
  {b:'مَنْ يَصْبِرْ', e:'نَتِيجَةَ صَبْرِهِ', v:'يَرَى', f:['يَرَ','يَرَى','يَرَوْنَ'], g:0, s:'jill', go:['Quiconque patiente voit le fruit de sa patience.','جَوَابُ الشَّرْطِ'], fr:'La réponse de مَنْ. L’alif final tombe.', arr:'جَوَابُ الشَّرْطِ، وَحُذِفَتِ الْأَلِفُ.'},
  {b:'حَيْثُمَا تَسْكُنُوا', e:'جِيرَانًا طَيِّبِينَ', v:'تَجِدُونَ', f:['تَجِدُونَ','تَجِدُ','تَجِدُوا'], g:2, s:'nnon', go:['Où que vous habitiez, vous trouverez de bons voisins.','جَوَابُ الشَّرْطِ'], fr:'Un seul outil, et les deux verbes perdent leur ن.', arr:'حُذِفَتِ النُّونُ مِنَ الْفِعْلَيْنِ.'}
];
const LAB = [
  {k:'tap', ref:'47:7', words:['إِنْ','تَنْصُرُوا','اللَّهَ','يَنْصُرْكُمْ'], p:[0,1,3], fr:'« Si vous soutenez la cause d’Allah, Il vous soutiendra. » Un ن tombé, puis un sukûn sur le ر.', arr:'جُزِمَ الْأَوَّلُ بِحَذْفِ النُّونِ، وَالثَّانِي بِالسُّكُونِ.'},
  {k:'tap', ref:'64:11', words:['وَمَنْ','يُؤْمِنْ','بِاللَّهِ','يَهْدِ','قَلْبَهُ'], p:[0,1,3], fr:'« Quiconque croit en Allah, Il guide son cœur. » يَهْدِي a perdu son ي.', arr:'جُزِمَ الْأَوَّلُ بِالسُّكُونِ، وَالثَّانِي بِحَذْفِ الْيَاءِ.'},
  {k:'tap', ref:'65:2', words:['وَمَنْ','يَتَّقِ','اللَّهَ','يَجْعَلْ','لَهُ','مَخْرَجًا'], p:[0,1,3], fr:'« Quiconque craint Allah, Il lui donnera une issue. » يَتَّقِي a perdu son ي.', arr:'جُزِمَ الْأَوَّلُ بِحَذْفِ الْيَاءِ، وَالثَّانِي بِالسُّكُونِ.'},
  {k:'tap', ref:'34:9', words:['إِنْ','نَشَأْ','نَخْسِفْ','بِهِمُ','الْأَرْضَ'], p:[0,1,2], fr:'« Si Nous voulons, Nous les ferons engloutir par la terre. » Les deux verbes se touchent : le premier pose la condition.', arr:'الْفِعْلَانِ مُتَتَابِعَانِ، وَكِلَاهُمَا مَجْزُومٌ بِالسُّكُونِ.'},
  {k:'tap', ref:'8:19', words:['وَإِنْ','تَعُودُوا','نَعُدْ'], p:[0,1,2], fr:'« Si vous recommencez, Nous recommencerons. » Le même verbe deux fois : un ن tombé, puis un sukûn.', arr:'جُزِمَ الْأَوَّلُ بِحَذْفِ النُّونِ، وَالثَّانِي بِالسُّكُونِ.'},
  {k:'tap', ref:'2:197', words:['وَمَا','تَفْعَلُوا','مِنْ','خَيْرٍ','يَعْلَمْهُ','اللَّهُ'], p:[0,1,4], fr:'« Quoi que vous fassiez de bien, Allah le sait. » Le sukûn de يَعْلَمْ est avant le pronom هُ.', arr:'«مَا» شَرْطِيَّةٌ، وَسُكُونُ «يَعْلَمْ» قَبْلَ الْهَاءِ.'},
  {k:'tap', ref:'2:148', words:['أَيْنَ','مَا','تَكُونُوا','يَأْتِ','بِكُمُ','اللَّهُ','جَمِيعًا'], p:[0,2,3], fr:'« Où que vous soyez, Allah vous ramènera tous. » L’outil est أَيْنَ ; le مَا qui suit ne fait que renforcer. يَأْتِي a perdu son ي.', arr:'الْأَدَاةُ «أَيْنَ»، وَ«مَا» زَائِدَةٌ، وَحُذِفَتِ الْيَاءُ مِنْ «يَأْتِ».'},
  {k:'tap', ref:'2:106', words:['مَا','نَنْسَخْ','مِنْ','آيَةٍ','أَوْ','نُنْسِهَا','نَأْتِ','بِخَيْرٍ','مِنْهَا'], p:[0,1,6], fr:'« Quel que soit le verset que Nous abrogeons ou faisons oublier, Nous en apportons un meilleur. » Trois verbes au جَزْمٌ : نُنْسِ est seulement relié au premier par أَوْ.', arr:'«نُنْسِ» مَعْطُوفٌ عَلَى فِعْلِ الشَّرْطِ، وَالْجَوَابُ «نَأْتِ».'},
  {k:'tap', ref:'4:123', words:['مَنْ','يَعْمَلْ','سُوءًا','يُجْزَ','بِهِ'], p:[0,1,3], fr:'« Quiconque fait un mal en sera rétribué. » Un passif : يُجْزَى a perdu son alif.', arr:'«يُجْزَ» مَبْنِيٌّ لِلْمَجْهُولِ، حُذِفَتْ أَلِفُهُ.'}
];
const DUO = [
  {z:{k:'tap', ref:'49:11', words:['لَا','يَسْخَرْ','قَوْمٌ','مِنْ','قَوْمٍ'], n:1}, o:{k:'tap', ref:'2:255', words:['لَا','تَأْخُذُهُ','سِنَةٌ'], n:1}, r:'raf', fr:'« Qu’un groupe ne se moque pas d’un autre ! », puis « nulle somnolence ne Le saisit ». Une interdiction d’abord, une information ensuite.', arr:'«لَا» فِي الْأَوَّلِ نَاهِيَةٌ، وَفِي الثَّانِي نَافِيَةٌ.'},
  {z:{k:'tap', ref:'65:7', words:['لِيُنْفِقْ','ذُو','سَعَةٍ'], n:0}, o:{k:'tap', ref:'48:2', words:['لِيَغْفِرَ','لَكَ','اللَّهُ'], n:0}, r:'nasb', fr:'« Afin qu’Allah te pardonne », puis « que celui qui a des moyens dépense ! ». Un but d’abord, un ordre ensuite.', arr:'اللَّامُ فِي الْأَوَّلِ لِلتَّعْلِيلِ، وَفِي الثَّانِي لِلْأَمْرِ.'},
  {z:{k:'tap', ref:'4:78', words:['أَيْنَمَا','تَكُونُوا','يُدْرِكْكُمُ','الْمَوْتُ'], n:1}, o:{k:'tap', ref:'81:26', words:['فَأَيْنَ','تَذْهَبُونَ'], n:1}, r:'raf', fr:'« Où que vous soyez, la mort vous atteindra », puis « où donc allez-vous ? ». Une condition d’abord, une question ensuite.', arr:'«أَيْنَ» فِي الْأَوَّلِ شَرْطِيَّةٌ، وَفِي الثَّانِي اسْتِفْهَامِيَّةٌ.'},
  {z:{k:'tap', ref:'64:11', words:['وَمَنْ','يُؤْمِنْ','بِاللَّهِ','يَهْدِ','قَلْبَهُ'], n:1}, o:{k:'tap', ref:'2:272', words:['يَهْدِي','مَنْ','يَشَاءُ'], n:2}, r:'raf', fr:'« Il guide qui Il veut », puis « quiconque croit en Allah, Il guide son cœur ». Seul le second مَنْ attend une réponse.', arr:'«مَنْ» فِي الْأَوَّلِ مَوْصُولَةٌ، وَفِي الثَّانِي شَرْطِيَّةٌ.'},
  {z:{k:'tap', ref:'8:29', words:['إِنْ','تَتَّقُوا','اللَّهَ','يَجْعَلْ','لَكُمْ'], n:1}, o:{k:'tap', ref:'53:28', words:['إِنْ','يَتَّبِعُونَ','إِلَّا','الظَّنَّ'], n:1}, r:'raf', fr:'« Si vous craignez Allah… », puis « ils ne suivent que la supposition ». Le ن est tombé dans le premier, il est resté dans le second.', arr:'«إِنْ» فِي الْأَوَّلِ شَرْطِيَّةٌ، وَفِي الثَّانِي نَافِيَةٌ.'},
  {z:{k:'tap', ref:'38:8', words:['بَلْ','لَمَّا','يَذُوقُوا','عَذَابِ'], n:2}, o:{k:'tap', ref:'12:22', words:['وَلَمَّا','بَلَغَ','أَشُدَّهُ'], n:1}, r:'none', fr:'« Quand il atteignit sa pleine force », puis « ils n’ont pas encore goûté Mon châtiment ». Devant un passé, لَمَّا veut dire « quand ». Un passé n’a aucun état.', arr:'«لَمَّا» فِي الْأَوَّلِ بِمَعْنَى «حِينَ»، وَفِي الثَّانِي جَازِمَةٌ.'}
];
const SIGNS = SETS.jzsign, STATES = ['raf','nasb','none'];
const ASK0 = [
  {fr:'L’outil est posé. Quelle forme prend le verbe ?', ar:'مَا صُورَةُ الْفِعْلِ بَعْدَ هَذِهِ الْأَدَاةِ؟'},
  {fr:'Bien ! Quel est le signe du جَزْمٌ ?', ar:'أَحْسَنْتَ! فَمَا عَلَامَةُ الْجَزْمِ؟'}];
const HINT0 = [
  {fr:'Il doit être au جَزْمٌ. Regarde sa fin : une lettre ordinaire, une lettre faible, ou un ن ?', ar:'يَجِبُ جَزْمُهُ. فَمَا آخِرُهُ: حَرْفٌ صَحِيحٌ، أَمْ حَرْفُ عِلَّةٍ، أَمْ نُونٌ؟'},
  {fr:'Compare la fin des deux formes : qu’a-t-on coupé ? Ou le verbe est-il figé par le ن de « elles » ?', ar:'قَارِنْ آخِرَ الصُّورَتَيْنِ: مَاذَا حُذِفَ؟ أَفِيهِ نُونُ النِّسْوَةِ؟'}];
const ROLES = ['jzada','fsh','jsh'];
const ASK = [
  {fr:'Question 1 : touche l’outil de condition.', ar:'السُّؤَالُ ١: الْمِسْ أَدَاةَ الشَّرْطِ.'},
  {fr:'Question 2 : touche la condition, فِعْلُ الشَّرْطِ.', ar:'السُّؤَالُ ٢: الْمِسْ فِعْلَ الشَّرْطِ.'},
  {fr:'Question 3 : touche la réponse, جَوَابُ الشَّرْطِ.', ar:'السُّؤَالُ ٣: الْمِسْ جَوَابَ الشَّرْطِ.'}];
const HINT = [
  {fr:'« Si », « quiconque », « quoi que » ou « où que » : il ouvre la phrase.', ar:'هِيَ فِي أَوَّلِ الْكَلَامِ.'},
  {fr:'C’est le premier verbe après l’outil.', ar:'هُوَ الْفِعْلُ الْأَوَّلُ بَعْدَ الْأَدَاةِ.'},
  {fr:'Que se passe-t-il quand la condition est remplie ? Cherche ce verbe.', ar:'مَاذَا يَحْدُثُ إِذَا تَحَقَّقَ الشَّرْطُ؟'}];
const ASK2 = [
  {fr:'Dans quel passage le mot coloré est-il un verbe au جَزْمٌ ?', ar:'فِي أَيِّ الْمَقْطَعَيْنِ تَكُونُ الْكَلِمَةُ الْمُلَوَّنَةُ مُضَارِعًا مَجْزُومًا؟'},
  {fr:'Et dans l’autre passage, quel est l’état du mot coloré ?', ar:'وَمَا حُكْمُ الْكَلِمَةِ الْمُلَوَّنَةِ فِي الْمَقْطَعِ الْآخَرِ؟'}];
const HINT2 = [
  {fr:'Regarde la fin du verbe : a-t-on coupé une voyelle ou un ن ?', ar:'اُنْظُرْ إِلَى آخِرِ الْفِعْلِ: أَحُذِفَ مِنْهُ شَيْءٌ؟'},
  {fr:'Ḍamma ou ن : رَفْعٌ. Fatḥa après un but : نَصْبٌ. Un verbe au passé n’a aucun état.', ar:'أَهُوَ مَرْفُوعٌ، أَمْ مَنْصُوبٌ، أَمْ فِعْلٌ مَاضٍ؟'}];
if (saved.lab29){ L29.ui.lab.sk = saved.lab29.sk || {}; L29.ui.lab.st = saved.lab29.st || {}; L29.ui.lab.la = saved.lab29.la || {}; }
const keep = d => { saved.lab29 = {sk:d.sk, st:d.st, la:d.la}; persist(); };
const picker = (n, cur, done, attr) => `<div class="word-pick small5" role="group">${[...Array(n).keys()].map(i=>`<button type="button" ${attr}="${i}" class="${i===cur?'on':''} ${done[i]?'found':''}" aria-label="${T('Passage','الْمَقْطَعُ')} ${AN(i+1)}">${AN(i+1)}</button>`).join('')}</div>`;
const count = (o, n) => `<p class="step-label">${T(`${Object.keys(o).length} / ${n} réussis`,`${AN(Object.keys(o).length)} / ${AN(n)}`)}</p>`;
const nextBtn = () => `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l29next="1">${T('Suivant','التَّالِي')}</button></div>`;
const optBtn = (id, a, fr, d) => `<button type="button" data-l29a="${id}" class="${d.bad===id?'wrong':''}"><span lang="ar">${a}</span>${fr?T(`<small>${fr}</small>`,''):''}</button>`;
const ask = (d, hint, q) => `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(hint)}` : L(q)}</p>`;
const msg = w => `<div class="lab-msg">${T(w.fr, w.arr)}</div>`;
const catBtns = (ks, d) => `<div class="signs ${ks.length===3?'':'c2'}" role="group">${ks.map(k=>optBtn(k, CATS[k].sar||CATS[k].ar, CATS[k].sfr||CATS[k].fr, d)).join('')}</div>`;
const labForm = d => {
  const w = FORM[d.k], full = d.n===2, glued = /ـ$|\sوَ$/.test(w.b), gap = d.n>0 ? w.f[w.g] : '…';
  const slot = `<b class="${d.n>0?'jazm':'oth'}" style="color:var(--c)">${gap}</b>`;
  return `${picker(FORM.length, d.k, d.sk, 'data-l29k')}
    <div class="card" style="text-align:center;padding:8px 12px"><p style="margin:0">${T(`<b>« ${w.go[0]} »</b>`, `<b>${w.go[1]}</b>`)}</p></div>
    <div class="lab-tile small5" id="tile">
      <p class="lab-word" lang="ar" dir="rtl" style="font-size:26px;margin:0">${glued && d.n>0 ? w.b.replace(/ـ$/,'') : w.b+' '}${slot}${w.e?' '+w.e:''}</p>
      <p class="small" style="margin:2px 0 0">${T('Le verbe seul : ','الْفِعْلُ قَبْلَ دُخُولِ الْحَرْفِ: ')}${ar(w.v)} ${refTag(null)}</p>
      ${full ? `<div style="margin-top:6px">${chip(w.s)}</div>${msg(w)}` : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT0[d.n], ASK0[d.n])}${d.n===0 ? `<div class="signs" role="group">${w.f.map((x,i)=>optBtn(String(i), x, '', d)).join('')}</div>` : catBtns(SIGNS, d)}`}
    ${count(d.sk, FORM.length)}`;
};
const labCond = d => {
  const w = LAB[d.w], full = d.n===3;
  const cls = i => { const r = w.p.indexOf(i); return r>=0 && r<d.n ? `on ${CATS[ROLES[r]].col}` : d.bad===String(i) ? 'wrong' : ''; };
  return `${picker(LAB.length, d.w, d.st, 'data-l29w')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" data-l29t="${i}" class="${cls(i)}" ${full?'disabled':''}>${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${d.n>0 ? `<div dir="rtl" style="margin-top:6px">${ROLES.slice(0,d.n).map(chip).join(' ')}</div>` : ''}${full ? msg(w) : ''}
    </div>
    ${full ? nextBtn() : ask(d, HINT[d.n], ASK[d.n])}
    ${count(d.st, LAB.length)}`;
};
const duoOrder = x => x%2 ? ['o','z'] : ['z','o'];
const labDuo = d => {
  const w = DUO[d.x], full = d.n===2;
  const tile = (k, i) => { const p = w[k], c = d.n===0 ? 'oth' : k==='z' ? 'jazm' : full ? CATS[w.r].col : 'oth';
    return `<div class="tap-words enq">${p.words.map((x,j)=>`<button type="button" lang="ar" disabled class="${j===p.n?`on ${c}`:''}">${x}</button>`).join('')}</div>
      <div><b class="small">${AN(i+1)}.</b> ${refTag(p.ref)} ${d.n>0 && k==='z' ? chip('jazm') : ''}${full && k==='o' ? chip(w.r) : ''}</div>`; };
  return `${picker(DUO.length, d.x, d.la, 'data-l29x')}
    <div class="lab-tile small5" id="tile">${duoOrder(d.x).map(tile).join('')}${full ? msg(w) : ''}</div>
    ${full ? nextBtn() : `${ask(d, HINT2[d.n], ASK2[d.n])}
    ${d.n===0 ? `<div class="signs c2" role="group">${optBtn('p0', T('1','الْأَوَّلُ'), 'le premier', d)}${optBtn('p1', T('2','الثَّانِي'), 'le second', d)}</div>` : catBtns(STATES, d)}`}
    ${count(d.la, DUO.length)}`;
};
const TABS = [
  {t:['Former','التَّصْرِيفُ'], h:['Coupe la fin','أَدْخِلِ الْجَازِمَ'], p:['Des phrases de tous les jours. L’outil arrive : change la fin du verbe.','جُمَلٌ يَوْمِيَّةٌ: غَيِّرْ آخِرَ الْفِعْلِ بَعْدَ الْجَازِمِ.'], f:labForm},
  {t:['Condition','الشَّرْطُ'], h:['Si… alors…','الشَّرْطُ وَالْجَوَابُ'], p:['Trouve l’outil, puis la condition, puis la réponse.','عَيِّنِ الْأَدَاةَ، ثُمَّ فِعْلَ الشَّرْطِ، ثُمَّ جَوَابَهُ.'], f:labCond},
  {t:['Sosies','الْأَشْبَاهُ'], h:['Presque pareils','مُتَشَابِهَانِ'], p:['Deux passages qui se ressemblent. Un seul a un verbe coloré au جَزْمٌ.','مَقْطَعَانِ مُتَشَابِهَانِ، وَالْجَزْمُ فِي أَحَدِ الْمُلَوَّنَيْنِ فَقَطْ.'], f:labDuo}
];
L29.renderLab = () => {
  const d = L29.ui.lab, t = TABS[d.m];
  return `
    <p class="kicker">${T('Étape 3 · Laboratoire du verbe','الْخُطْوَةُ ٣ · مُخْتَبَرُ الْجَوَازِمِ')}</p>
    <h1>${T(...t.h)}</h1>
    <div class="lab-tabs c3" role="group">${TABS.map((x,i)=>`<button type="button" class="ghost ${d.m===i?'on':''}" aria-pressed="${d.m===i}" data-l29m="${i}">${T(...x.t)}</button>`).join('')}</div>
    <div class="prof">${PROF()}<p>${T(...t.p)}</p></div>
    ${t.f(d)}`;
};
L29.onClick = e => {
  const d = L29.ui.lab, hit = k => { const b = e.target.closest(`[data-l29${k}]`); return b && b.dataset['l29'+k]; };
  const go = o => { Object.assign(d, {n:0, bad:null}, o); render(); return true; };
  const next = (n, cur, done) => { const left = [...Array(n).keys()].map(k=>(cur+1+k)%n); return left.find(k=>!done[k]) ?? left[0]; };
  const m = hit('m'), pk = hit('k'), pw = hit('w'), px = hit('x');
  if (m) return go({m:+m});
  if (pk) return go({k:+pk});
  if (pw) return go({w:+pw});
  if (px) return go({x:+px});
  if (hit('next')) return go([{k:next(FORM.length, d.k, d.sk)}, {w:next(LAB.length, d.w, d.st)}, {x:next(DUO.length, d.x, d.la)}][d.m]);
  const v = hit('t') || hit('a'); if (!v) return false;
  const good = v === [[String(FORM[d.k].g), FORM[d.k].s], LAB[d.w].p.map(String), ['p'+duoOrder(d.x).indexOf('z'), DUO[d.x].r]][d.m][d.n];
  if (good){
    d.n++; d.bad = null;
    if (d.n===[2,3,2][d.m]){ [d.sk, d.st, d.la][d.m][[d.k, d.w, d.x][d.m]] = 1; keep(d); }
  } else d.bad = v;
  render(true); return true;
};

/* ---------- 4. Versets ---------- */
L29.exTitle = {fr:'Le verbe au جَزْمٌ dans le Coran', ar:'الْمُضَارِعُ الْمَجْزُومُ فِي الْآيَاتِ'};
L29.exProf = {fr:'Dans chaque verset, trouve l’outil, puis compte les verbes qu’il met au جَزْمٌ : un, ou deux ?',
              ar:'عَيِّنِ الْجَازِمَ، ثُمَّ انْظُرْ: أَجَزَمَ فِعْلًا أَمْ فِعْلَيْنِ؟'};
L29.corpus = false; /* analyse comparée surtout aux livres d'iʿrâb : voir docs/sources.md */
L29.exLegend = () => `<div class="legend">${['jzpar','jzada','vjaz','fiil','hj','reste'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …]) */
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', note); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], x[2]));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
/* Rôle du verbe dans la condition, puis son sujet */
const SH = (fr='', a='') => [`C’est la condition.${fr?' '+fr:''}`, `وَهُوَ فِعْلُ الشَّرْطِ.${a?' '+a:''}`];
const JW = (fr='', a='') => [`C’est la réponse.${fr?' '+fr:''}`, `وَهُوَ جَوَابُ الشَّرْطِ.${a?' '+a:''}`];
const HF = (w, fr) => `Son sujet est caché : ${w}, « ${fr} ».`, HA = w => `وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «${w}».`;
const WF = fr => `Le و, « ${fr} », est son sujet.`, WA = 'وَالْوَاوُ فَاعِلٌ.';
const CONJ = ['Il relie à ce qui précède.','وَهِيَ عَاطِفَةٌ.'], RESU = ['Il ouvre une nouvelle phrase.','وَهِيَ اسْتِئْنَافِيَّةٌ.'];
const INA = ['« Si ».','وَهِيَ شَرْطِيَّةٌ جَازِمَةٌ.'], NAH = ['Elle interdit.','وَهِيَ نَاهِيَةٌ جَازِمَةٌ.'], LAM = ['Elle nie le passé.','وَهِيَ نَافِيَةٌ جَازِمَةٌ.'], LAMA = ['« Que… ! » : un ordre.','وَهِيَ لَامُ الْأَمْرِ.'];
const MANN = ['« Quiconque ». Son خَبَرٌ est la condition, ou la condition et la réponse ensemble : les livres en discutent.','وَهُوَ اسْمُ شَرْطٍ جَازِمٌ، وَخَبَرُهُ جُمْلَةُ الشَّرْطِ، وَقِيلَ: الشَّرْطُ وَالْجَوَابُ مَعًا.'];
const LIAIS = ['Sa voyelle finale ne sert qu’à la liaison.','وَحُرِّكَ آخِرُهُ لِالْتِقَاءِ السَّاكِنَيْنِ.'];
L29.verses = [
  {ref:'112:3', tr:'Il n’a pas engendré, et Il n’a pas été engendré.', words:[
    M('لَمْ', P('suk'), LAM),
    M('يَلِدْ', VJ('sukun'), [HF('هُوَ','Il'), HA('هُوَ')]),
    M('وَلَمْ', [['وَ',H('fat'),CONJ],['لَمْ',P('suk'),LAM]]),
    M('يُولَدْ', VJ('sukun','mudp'), ['Le remplaçant du sujet est caché : هُوَ.','وَنَائِبُ الْفَاعِلِ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ».'])]},
  {ref:'49:14', tr:'… alors que la foi n’est pas encore entrée dans vos cœurs…', words:[
    M('وَلَمَّا', [['وَ',H('fat'),['« Alors que » (leçon 18).','وَهِيَ وَاوُ الْحَالِ.']],['لَمَّا',P('suk'),['« Pas encore ».','وَهِيَ نَافِيَةٌ جَازِمَةٌ.']]]),
    M('يَدْخُلِ', VJ('sukun'), ['La kasra ne sert qu’à la liaison.','وَحُرِّكَ بِالْكَسْرِ لِالْتِقَاءِ السَّاكِنَيْنِ.']),
    M('الْإِيمَانُ', O(U('fail','raf','damma'))),
    M('فِي', J('suk')),
    M('قُلُوبِكُمْ', [['قُلُوبِ',MJ('kasra')],['كُمْ',MDX('suk')]])]},
  {ref:'80:23', tr:'Non ! Il n’a pas encore accompli ce qu’Il lui a ordonné.', words:[
    M('كَلَّا', H('suk'), ['« Non ! » : elle repousse et réprimande.','وَهِيَ حَرْفُ رَدْعٍ وَزَجْرٍ.']),
    M('لَمَّا', P('suk'), ['« Pas encore ».','وَهِيَ نَافِيَةٌ جَازِمَةٌ.']),
    M('يَقْضِ', VJ('noill'), [`Le ي de يَقْضِي est tombé. ${HF('هُوَ','il')}`, `وَأَصْلُهُ «يَقْضِي». ${HA('هُوَ')}`]),
    M('مَا', O(X('maf','nasb','suk')), ['« Ce que ».','وَهُوَ اسْمٌ مَوْصُولٌ.']),
    M('أَمَرَهُ', [['أَمَرَ',V(Q('madi','fat')),[HF('هُوَ','Il'), HA('هُوَ')]],['هُ',MX('dam')]])]},
  {ref:'28:77', tr:'… et n’oublie pas ta part de la vie d’ici-bas…', words:[
    M('وَلَا', [['وَ',H('fat'),CONJ],['لَا',P('suk'),NAH]]),
    M('تَنْسَ', VJ('noill'), [`L’alif de تَنْسَى est tombé. ${HF('أَنْتَ','tu')}`, `وَأَصْلُهُ «تَنْسَى». ${HA('أَنْتَ')}`]),
    M('نَصِيبَكَ', [['نَصِيبَ',O(U('maf','nasb','fatha'))],['كَ',MDX('fat')]]),
    M('مِنَ', J('suk'), ['Sa fatḥa ne sert qu’à la liaison. Le groupe se rattache à نَصِيبَ ou au verbe, selon les livres.','مُتَعَلِّقٌ بِـ«نَصِيبَ»، وَقِيلَ: بِـ«تَنْسَ».']),
    M('الدُّنْيَا', MJ('kasraq'))]},
  {ref:'9:40', tr:'… Ne sois pas triste : Allah est avec nous…', words:[
    M('لَا', P('suk'), NAH),
    M('تَحْزَنْ', VJ('sukun'), [HF('أَنْتَ','tu'), HA('أَنْتَ')]),
    M('إِنَّ', H('fat'), ['« Certes » (leçon 11).','وَهُوَ لِلتَّوْكِيدِ وَالنَّصْبِ.']),
    M('اللَّهَ', O(U('inna','nasb','fatha'))),
    M('مَعَنَا', [['مَعَ',O(U('zam','nasb','fatha')),['Il se rattache au خَبَرٌ, sous-entendu.','مُتَعَلِّقٌ بِخَبَرِ «إِنَّ» الْمَحْذُوفِ.']],['نَا',MDX('suk')]])]},
  {ref:'65:7', tr:'Que celui qui a des moyens dépense selon ses moyens…', words:[
    M('لِيُنْفِقْ', [['لِ',P('kas'),LAMA],['يُنْفِقْ',VJ('sukun')]]),
    M('ذُو', O(U('fail','raf','waw')), ['C’est l’un des cinq noms (leçon 5).','وَهُوَ مِنَ الْأَسْمَاءِ الْخَمْسَةِ.']),
    M('سَعَةٍ', MD('kasra')),
    M('مِنْ', J('suk')),
    M('سَعَتِهِ', [['سَعَتِ',MJ('kasra')],['هِ',MDX('kas')]])]},
  {ref:'2:186', tr:'… Qu’ils répondent donc à Mon appel, et qu’ils croient en Moi…', words:[
    M('فَلْيَسْتَجِيبُوا', [['فَ',H('fat'),['« Donc ».','وَاقِعَةٌ فِي جَوَابِ شَرْطٍ مُقَدَّرٍ، وَقِيلَ: اسْتِئْنَافِيَّةٌ.']],['لْ',P('suk'),['« Que… ! » : un ordre. Elle a perdu sa kasra après فَ.','وَهِيَ لَامُ الْأَمْرِ، سَكَنَتْ بَعْدَ الْفَاءِ.']],['يَسْتَجِيبُوا',VJ('nonun'),[WF('ils'),WA]]]),
    M('لِي', [['لِ',J('kas')],['ي',PR('suk')]]),
    M('وَلْيُؤْمِنُوا', [['وَ',H('fat'),CONJ],['لْ',P('suk'),['Encore un ordre, sans kasra après وَ.','وَهِيَ لَامُ الْأَمْرِ، سَكَنَتْ بَعْدَ الْوَاوِ.']],['يُؤْمِنُوا',VJ('nonun'),[WF('ils'),WA]]]),
    M('بِي', [['بِ',J('kas')],['ي',PR('suk')]])]},
  {ref:'47:7', tr:'… Si vous soutenez la cause d’Allah, Il vous soutiendra et affermira vos pas.', words:[
    M('إِنْ', A(Q('harf','suk')), INA),
    M('تَنْصُرُوا', VJ('nonun'), SH(WF('vous'),WA)),
    M('اللَّهَ', O(U('maf','nasb','fatha'))),
    M('يَنْصُرْكُمْ', [['يَنْصُرْ',VJ('sukun'),JW(HF('هُوَ','Il'),HA('هُوَ'))],['كُمْ',MX('suk')]]),
    M('وَيُثَبِّتْ', [['وَ',H('fat'),['Il relie يُثَبِّتْ à يَنْصُرْ.','وَهِيَ عَاطِفَةٌ.']],['يُثَبِّتْ',VJ('sukun'),['Relié à la réponse, il copie son état.','عَطْفًا عَلَى «يَنْصُرْ».']]]),
    M('أَقْدَامَكُمْ', [['أَقْدَامَ',O(U('maf','nasb','fatha'))],['كُمْ',MDX('suk')]])]},
  {ref:'8:29', tr:'… Si vous craignez Allah, Il vous donnera de quoi distinguer le vrai du faux…', words:[
    M('إِنْ', A(Q('harf','suk')), INA),
    M('تَتَّقُوا', VJ('nonun'), SH(WF('vous'),WA)),
    M('اللَّهَ', O(U('maf','nasb','fatha'))),
    M('يَجْعَلْ', VJ('sukun'), JW(HF('هُوَ','Il'),HA('هُوَ'))),
    M('لَكُمْ', [['لَ',J('fat'),['Avec son pronom, il se rattache au verbe. Selon d’autres, il tient lieu de second complément.','مُتَعَلِّقٌ بِـ«يَجْعَلْ»، وَقِيلَ: بِمَفْعُولِهِ الثَّانِي الْمَحْذُوفِ.']],['كُمْ',PR('suk')]]),
    M('فُرْقَانًا', O(U('maf','nasb','fatha')))]},
  {ref:'65:2', tr:'… Quiconque craint Allah, Il lui donnera une issue.', words:[
    M('وَمَنْ', [['وَ',H('fat'),RESU],['مَنْ',A(X('mub','raf','suk')),MANN]]),
    M('يَتَّقِ', VJ('noill'), SH(`Le ي de يَتَّقِي est tombé. ${HF('هُوَ','il')}`,`وَأَصْلُهُ «يَتَّقِي». ${HA('هُوَ')}`)),
    M('اللَّهَ', O(U('maf','nasb','fatha'))),
    M('يَجْعَلْ', VJ('sukun'), JW(HF('هُوَ','Il'),HA('هُوَ'))),
    M('لَهُ', [['لَ',J('fat'),['Avec son pronom, il tient lieu de second complément. Selon d’autres, il se rattache au verbe.','مُتَعَلِّقٌ بِالْمَفْعُولِ الثَّانِي الْمَحْذُوفِ، وَقِيلَ: بِالْفِعْلِ.']],['هُ',PR('dam')]]),
    M('مَخْرَجًا', O(U('maf','nasb','fatha')))]},
  {ref:'4:123', tr:'… Quiconque fait un mal en sera rétribué…', words:[
    M('مَنْ', A(X('mub','raf','suk')), MANN),
    M('يَعْمَلْ', VJ('sukun'), SH(HF('هُوَ','il'),HA('هُوَ'))),
    M('سُوءًا', O(U('maf','nasb','fatha'))),
    M('يُجْزَ', VJ('noill','mudp'), JW('L’alif de يُجْزَى est tombé. Le remplaçant du sujet est caché : هُوَ.','وَأَصْلُهُ «يُجْزَى». وَنَائِبُ الْفَاعِلِ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ».')),
    M('بِهِ', [['بِ',J('kas')],['هِ',PR('kas')]])]},
  {ref:'2:197', tr:'… Quoi que vous fassiez de bien, Allah le sait…', words:[
    M('وَمَا', [['وَ',H('fat'),RESU],['مَا',A(X('maf','nasb','suk')),['« Quoi que ». C’est le complément de تَفْعَلُوا, placé avant lui.','وَهُوَ اسْمُ شَرْطٍ جَازِمٌ، مُقَدَّمٌ عَلَى فِعْلِهِ.']]]),
    M('تَفْعَلُوا', VJ('nonun'), SH(WF('vous'),WA)),
    M('مِنْ', J('suk'), ['Il précise مَا : « en fait de bien ».','وَهِيَ لِبَيَانِ «مَا».']),
    M('خَيْرٍ', MJ('kasra')),
    M('يَعْلَمْهُ', [['يَعْلَمْ',VJ('sukun'),JW()],['هُ',MX('dam')]]),
    M('اللَّهُ', O(U('fail','raf','damma')))]},
  {ref:'4:78', tr:'Où que vous soyez, la mort vous atteindra…', words:[
    M('أَيْنَمَا', [['أَيْنَ',A(X('zam','nasb','fat')),['« Où que ».','وَهُوَ اسْمُ شَرْطٍ جَازِمٌ.']],['مَا',H('suk'),['Ajoutée pour renforcer. D’autres lisent أَيْنَمَا comme un seul mot.','وَهِيَ زَائِدَةٌ لِلتَّوْكِيدِ، وَقِيلَ: «أَيْنَمَا» كَلِمَةٌ وَاحِدَةٌ.']]]),
    M('تَكُونُوا', VJ('nonun'), SH(`Ici, il veut dire « se trouver » : il a un vrai sujet, le و. D’autres le lisent comme le كَانَ de la leçon 10.`,'وَهُوَ تَامٌّ، وَالْوَاوُ فَاعِلٌ، وَقِيلَ: نَاقِصٌ.')),
    M('يُدْرِكْكُمُ', [['يُدْرِكْ',VJ('sukun'),JW()],['كُمُ',MX('suk'),LIAIS]]),
    M('الْمَوْتُ', O(U('fail','raf','damma')))]},
  {ref:'17:110', tr:'… Quel que soit le nom par lequel vous L’appelez, les plus beaux noms sont à Lui…', words:[
    M('أَيًّا', A(U('maf','nasb','fatha')), ['« Quel que soit ». Parmi les outils de condition, c’est le seul déclinable.','وَهُوَ اسْمُ شَرْطٍ جَازِمٌ، مُقَدَّمٌ عَلَى فِعْلِهِ، وَهُوَ مُعْرَبٌ.']),
    M('مَا', H('suk'), ['Ajoutée pour renforcer.','وَهِيَ زَائِدَةٌ لِلتَّوْكِيدِ.']),
    M('تَدْعُوا', VJ('nonun'), SH('Le ن de تَدْعُونَ est tombé. Le و écrit est « vous », le sujet : ce n’est pas la fin du verbe.','وَأَصْلُهُ «تَدْعُونَ»، وَالْوَاوُ فَاعِلٌ.')),
    M('فَلَهُ', [['فَ',H('fat'),['Il attache la réponse, qui n’est pas un verbe. Toute la réponse est en position de جَزْمٌ.','وَهِيَ رَابِطَةٌ لِجَوَابِ الشَّرْطِ، وَالْجُمْلَةُ بَعْدَهَا فِي مَحَلِّ جَزْمٍ.']],['لَ',J('fat'),['Avec son pronom, il se rattache au خَبَرٌ, placé en premier.','مُتَعَلِّقٌ بِخَبَرٍ مُقَدَّمٍ.']],['هُ',PR('dam')]]),
    M('الْأَسْمَاءُ', O(U('mubm','raf','damma'))),
    M('الْحُسْنَىٰ', O(U('nat','raf','dammaq')))]},
  {ref:'3:160', tr:'Si Allah vous soutient, nul ne peut vous vaincre…', words:[
    M('إِنْ', A(Q('harf','suk')), INA),
    M('يَنْصُرْكُمُ', [['يَنْصُرْ',VJ('sukun'),SH()],['كُمُ',MX('suk'),LIAIS]]),
    M('اللَّهُ', O(U('fail','raf','damma'))),
    M('فَلَا', [['فَ',H('fat'),['Il attache la réponse, qui n’est pas un verbe. Toute la réponse est en position de جَزْمٌ.','وَهِيَ رَابِطَةٌ لِجَوَابِ الشَّرْطِ، وَالْجُمْلَةُ بَعْدَهَا فِي مَحَلِّ جَزْمٍ.']],['لَا',H('suk'),['Elle nie toute l’espèce (leçon 11). Elle n’interdit pas.','وَهِيَ النَّافِيَةُ لِلْجِنْسِ.']]]),
    M('غَالِبَ', O(X('ismla','nasb','fat'))),
    M('لَكُمْ', [['لَ',J('fat'),['Avec son pronom, il se rattache au خَبَرٌ, sous-entendu.','مُتَعَلِّقٌ بِخَبَرِ «لَا» الْمَحْذُوفِ.']],['كُمْ',PR('suk')]])]},
  {ref:'17:7', tr:'Si vous faites le bien, c’est à vous-mêmes que vous le faites…', words:[
    M('إِنْ', A(Q('harf','suk')), INA),
    M('أَحْسَنْتُمْ', [['أَحْسَنْ',V(X('mady','jazm','suk')),SH('Au passé, le verbe est figé : on n’entend pas le جَزْمٌ.','وَالْمَاضِي مَبْنِيٌّ.')],['تُمْ',FX('suk')]]),
    M('أَحْسَنْتُمْ', [['أَحْسَنْ',V(X('mady','jazm','suk')),JW('Lui aussi est au passé.','وَهُوَ مَاضٍ أَيْضًا.')],['تُمْ',FX('suk')]]),
    M('لِأَنْفُسِكُمْ', [['لِ',J('kas')],['أَنْفُسِ',MJ('kasra')],['كُمْ',MDX('suk')]])]}
];

/* ---------- 5. Exercices ---------- */
const C29 = (set,ref,pre,hl,post,a,fr,arr) => ({k:'choice', set, ref, pre, hl, post, a, why:{fr,ar:arr}});
const T29 = (ref, words, a, qf, qa, wf, wa) => ({k:'tap', ref, words, a, q:{fr:qf, ar:qa}, why:{fr:wf, ar:wa}});
/* La bonne réponse en premier : l'ordre est mélangé à l'affichage. */
const S29 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w29 = t => `<span class="ar" lang="ar" dir="rtl">${t}</span>`;
L29.Q = [
  C29('nvetat','94:1','أَلَمْ ','نَشْرَحْ',' لَكَ صَدْرَكَ','jazm','« N’avons-Nous pas ouvert ta poitrine ? » أَلَمْ contient لَمْ : جَزْمٌ.','مَجْزُومٌ بِـ«لَمْ».'),
  C29('nvetat','17:37','وَلَنْ ','تَبْلُغَ',' الْجِبَالَ طُولًا','nasb','Piège ! « … et tu n’atteindras pas la hauteur des montagnes. » C’est لَنْ, pas لَمْ : نَصْبٌ (leçon 28).','مَنْصُوبٌ بِـ«لَنْ».'),
  C29('nvetat','96:14','أَلَمْ يَعْلَمْ بِأَنَّ اللَّهَ ','يَرَىٰ','','raf','« Ne sait-il pas qu’Allah voit ? » لَمْ agit sur un seul verbe, يَعْلَمْ. L’alif de يَرَىٰ est resté : رَفْعٌ.','«لَمْ» تَجْزِمُ فِعْلًا وَاحِدًا، وَ«يَرَى» مَرْفُوعٌ.'),
  C29('nvetat','47:7','إِنْ تَنْصُرُوا اللَّهَ يَنْصُرْكُمْ ','وَيُثَبِّتْ',' أَقْدَامَكُمْ','jazm','« … Il vous soutiendra et affermira vos pas. » Relié à la réponse par وَ, il copie son جَزْمٌ.','مَعْطُوفٌ عَلَى جَوَابِ الشَّرْطِ.'),
  C29('nvetat','75:16','لَا تُحَرِّكْ بِهِ لِسَانَكَ ','لِتَعْجَلَ',' بِهِ','nasb','Piège ! « Ne remue pas ta langue pour hâter sa récitation. » Ce لِـ dit le but, et la fatḥa montre le نَصْبٌ.','مَنْصُوبٌ بَعْدَ لَامِ التَّعْلِيلِ.'),
  C29('nvetat','40:60','ادْعُونِي ','أَسْتَجِبْ',' لَكُمْ','jazm','« Invoquez-Moi, Je vous répondrai. » Réponse à un ordre : « si vous M’invoquez ».','مَجْزُومٌ لِأَنَّهُ جَوَابُ الطَّلَبِ.'),
  C29('nvetat','53:28','إِنْ ','يَتَّبِعُونَ',' إِلَّا الظَّنَّ','raf','Piège ! « Ils ne suivent que la supposition. » Ce إِنْ nie. Le ن est resté : رَفْعٌ.','«إِنْ» نَافِيَةٌ، وَثَبَتَتِ النُّونُ.'),
  C29('jzsign','105:2','أَلَمْ ','يَجْعَلْ',' كَيْدَهُمْ فِي تَضْلِيلٍ','jsuk','« N’a-t-Il pas fait échouer leur ruse ? » Fin ordinaire.','آخِرُهُ حَرْفٌ صَحِيحٌ.'),
  C29('jzsign','80:24','','فَلْيَنْظُرِ',' الْإِنْسَانُ إِلَىٰ طَعَامِهِ','jsuk','Piège ! « Que l’homme regarde donc sa nourriture ! » La kasra ne sert qu’à la liaison. Seul, on dirait فَلْيَنْظُرْ.','الْكَسْرَةُ لِالْتِقَاءِ السَّاكِنَيْنِ، وَالْعَلَامَةُ السُّكُونُ.'),
  C29('jzsign','9:18','وَلَمْ ','يَخْشَ',' إِلَّا اللَّهَ','jill','« … et n’a craint qu’Allah. » L’alif de يَخْشَى est tombé. La fatḥa était déjà là.','أَصْلُهُ «يَخْشَى».'),
  C29('jzsign','28:88','وَلَا ','تَدْعُ',' مَعَ اللَّهِ إِلَٰهًا آخَرَ','jill','« N’invoque pas d’autre dieu avec Allah. » Le و de تَدْعُو est tombé. La ḍamma n’est pas le signe.','أَصْلُهُ «تَدْعُو».'),
  C29('jzsign','31:18','وَلَا ','تَمْشِ',' فِي الْأَرْضِ مَرَحًا','jill','« Ne marche pas sur la terre avec arrogance. » Le ي de تَمْشِي est tombé.','أَصْلُهُ «تَمْشِي».'),
  C29('jzsign','38:8','بَلْ لَمَّا ','يَذُوقُوا',' عَذَابِ','nnon','« Mais ils n’ont pas encore goûté Mon châtiment. » Sans outil, on dirait يَذُوقُونَ.','مِنَ الْأَفْعَالِ الْخَمْسَةِ.'),
  C29('jzsign','24:22','','وَلْيَعْفُوا',' وَلْيَصْفَحُوا','nnon','Piège ! « Qu’ils pardonnent et qu’ils passent outre ! » Le و écrit est le pronom « ils ». Sans outil : يَعْفُونَ.','الْوَاوُ فَاعِلٌ، وَأَصْلُهُ «يَعْفُونَ».'),
  C29('jzsign','33:32','فَلَا ','تَخْضَعْنَ',' بِالْقَوْلِ','jzm','Piège ! « … ne soyez pas complaisantes en parlant. » Le ن du féminin pluriel reste, et le verbe est figé.','اتَّصَلَتْ بِهِ نُونُ النِّسْوَةِ، فَهُوَ فِي مَحَلِّ جَزْمٍ.'),
  C29('jzla','49:11','','لَا يَسْخَرْ',' قَوْمٌ مِنْ قَوْمٍ','lnah','« Qu’un groupe ne se moque pas d’un autre ! » Une interdiction, et un sukûn.','الْفِعْلُ مَجْزُومٌ، وَالْمَعْنَى نَهْيٌ.'),
  C29('jzla','2:255','','وَلَا يَئُودُهُ',' حِفْظُهُمَا','lnaf','« Leur garde ne Lui pèse pas. » Une information, et une ḍamma.','الْفِعْلُ مَرْفُوعٌ، وَالْمَعْنَى نَفْيٌ.'),
  C29('jzla','2:233','','لَا تُكَلَّفُ',' نَفْسٌ إِلَّا وُسْعَهَا','lnaf','« Nulle âme n’est chargée au-delà de sa capacité. » La ḍamma le montre : لَا nie.','الْفِعْلُ مَرْفُوعٌ، فَهِيَ نَافِيَةٌ.'),
  C29('jzla','75:16','','لَا تُحَرِّكْ',' بِهِ لِسَانَكَ','lnah','« Ne remue pas ta langue pour le réciter. » Une interdiction, et un sukûn.','الْفِعْلُ مَجْزُومٌ، فَهِيَ نَاهِيَةٌ.'),
  C29('jzrole','8:29','إِنْ ','تَتَّقُوا',' اللَّهَ يَجْعَلْ لَكُمْ فُرْقَانًا','fsh','« Si vous craignez Allah… » Le premier verbe pose la condition.','هُوَ الْأَوَّلُ بَعْدَ الْأَدَاةِ.'),
  C29('jzrole','4:78','أَيْنَمَا تَكُونُوا ','يُدْرِكْكُمُ',' الْمَوْتُ','jsh','« Où que vous soyez, la mort vous atteindra. » C’est ce qui arrive : la réponse.','هُوَ جَوَابُ «أَيْنَمَا».'),
  C29('jzrole','2:272','وَمَا تُنْفِقُوا مِنْ خَيْرٍ ','يُوَفَّ',' إِلَيْكُمْ','jsh','« Quoi que vous dépensiez de bien, cela vous sera rendu en entier. » La réponse : يُوَفَّى a perdu son alif.','هُوَ جَوَابُ «مَا»، حُذِفَتْ أَلِفُهُ.'),
  C29('jzrole','35:16','إِنْ يَشَأْ يُذْهِبْكُمْ ','وَيَأْتِ',' بِخَلْقٍ جَدِيدٍ','matf','« S’Il veut, Il vous fera disparaître et amènera une nouvelle création. » وَ le relie à la réponse, يُذْهِبْ. Le ي de يَأْتِي est tombé.','مَعْطُوفٌ عَلَى الْجَوَابِ «يُذْهِبْ».'),
  C29('jzrole','2:106','مَا نَنْسَخْ مِنْ آيَةٍ أَوْ ','نُنْسِهَا',' نَأْتِ بِخَيْرٍ مِنْهَا','matf','« Quel que soit le verset que Nous abrogeons ou faisons oublier… » أَوْ le relie à la condition, نَنْسَخْ.','مَعْطُوفٌ عَلَى فِعْلِ الشَّرْطِ «نَنْسَخْ».'),
  T29('7:132',['مَهْمَا','تَأْتِنَا','بِهِ','مِنْ','آيَةٍ','لِتَسْحَرَنَا','بِهَا'],1,'Touche le verbe au <b>جَزْمٌ</b>.','الْمِسِ الْمُضَارِعَ <b>الْمَجْزُومَ</b>.','« Quel que soit le signe que tu nous apportes pour nous ensorceler… » Le ي de تَأْتِي est tombé. تَسْحَرَ est au نَصْبٌ, après le لِـ du but.','«تَأْتِ» مَجْزُومٌ بِـ«مَهْمَا»، وَ«تَسْحَرَ» مَنْصُوبٌ.'),
  T29('65:3',['وَمَنْ','يَتَوَكَّلْ','عَلَى','اللَّهِ','فَهُوَ','حَسْبُهُ'],4,'Où commence la <b>réponse</b> ? Touche son premier mot.','أَيْنَ يَبْدَأُ <b>الْجَوَابُ</b>؟ الْمِسْ أَوَّلَ كَلِمَةٍ مِنْهُ.','« Quiconque s’en remet à Allah, Il lui suffit. » La réponse n’est pas un verbe : un فَ l’attache.','الْجَوَابُ جُمْلَةٌ اسْمِيَّةٌ مُقْتَرِنَةٌ بِالْفَاءِ.'),
  T29('8:73',['إِلَّا','تَفْعَلُوهُ','تَكُنْ','فِتْنَةٌ','فِي','الْأَرْضِ'],0,'Dans quel mot se cache <b>إِنْ</b> ?','فِي أَيِّ كَلِمَةٍ <b>إِنْ</b>؟',`« Si vous ne le faites pas, il y aura du trouble sur terre. » ${w29('إِلَّا = إِنْ + لَا')}. Deux verbes suivent, au جَزْمٌ.`,'«إِلَّا» = إِنْ + لَا، وَبَعْدَهَا فِعْلَانِ مَجْزُومَانِ.'),
  S29(null,'Quel outil met <b>deux</b> verbes au جَزْمٌ ?','أَيُّ هَذِهِ الْأَدَوَاتِ يَجْزِمُ فِعْلَيْنِ؟',
    [['مَهْمَا','',''],['لَمْ','',''],['لَمَّا','',''],['لَامُ الْأَمْرِ','','']],'مَهْمَا est un outil de condition. Les trois autres n’agissent que sur un verbe.','«مَهْمَا» أَدَاةُ شَرْطٍ، وَالْبَاقِي يَجْزِمُ فِعْلًا وَاحِدًا.'),
  S29(null,`Quelle différence entre ${w29('لَمْ يَصِلْ')} et ${w29('لَمَّا يَصِلْ')} ?`,'مَا الْفَرْقُ بَيْنَ «لَمْ يَصِلْ» وَ«لَمَّا يَصِلْ»؟',
    [['لَمَّا: إِلَى الْآنَ','le second : « pas encore »',''],['لَمَّا: لِلْمُسْتَقْبَلِ','le second parle de l’avenir',''],['لَمَّا: لِلنَّهْيِ','le second interdit','']],'« Il n’est pas arrivé », puis « il n’est pas encore arrivé ».','«لَمَّا» تَنْفِي إِلَى وَقْتِ الْكَلَامِ.'),
  S29(null,`« À tout moment où tu appelles, je te réponds. » Complète : ${w29('أَيَّانَ … أُجِبْكَ')}`,'أَكْمِلْ: «أَيَّانَ … أُجِبْكَ».',
    [['تَتَّصِلْ','',''],['تَتَّصِلُ','',''],['تَتَّصِلَ','','']],'C’est la condition de أَيَّانَ : جَزْمٌ, comme la réponse أُجِبْ.','فِعْلُ الشَّرْطِ مَجْزُومٌ بِـ«أَيَّانَ».'),
  S29(null,`« Où que tu voyages, tu trouveras des amis. » Complète : ${w29('أَنَّى تُسَافِرْ … أَصْدِقَاءَ')}`,'أَكْمِلْ: «أَنَّى تُسَافِرْ … أَصْدِقَاءَ».',
    [['تَجِدْ','',''],['تَجِدُ','',''],['تَجِدَ','','']],'C’est la réponse : elle est au جَزْمٌ, comme la condition تُسَافِرْ.','جَوَابُ الشَّرْطِ مَجْزُومٌ.'),
  S29(null,'« Que Zayd appelle son frère ! » Quelle forme est juste ?','كَيْفَ تَأْمُرُ زَيْدًا أَنْ يَدْعُوَ أَخَاهُ؟',
    [['لِيَدْعُ زَيْدٌ أَخَاهُ','',''],['لِيَدْعُو زَيْدٌ أَخَاهُ','',''],['لِيَدْعُوَ زَيْدٌ أَخَاهُ','','']],'Le لِـ de l’ordre coupe le و final. Avec une fatḥa, il voudrait dire « pour que Zayd appelle ».','لَامُ الْأَمْرِ تَجْزِمُ، فَتُحْذَفُ الْوَاوُ.')
];
L29.ui.quiz = newQuiz(L29.Q.length);

/* ---------- 6. Fiche ---------- */
/* Exemple d'école : référence null, affichée « Hors Coran » */
const FT = (head, rows) => `<div class="tbl-wrap"><table>
    <thead><tr>${head.map(h=>`<th>${T(...h)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(r=>`<tr class="${r[0]}"><td class="fam">${ar(r[1])}</td><td>${T(r[2],r[3])}</td><td>${ar(r[4][0])} ${r[4][1] ? `<small>${AN(r[4][1])}</small>` : refTag(null)}</td></tr>`).join('')}</tbody>
  </table></div>`;
const HP = [['Outil','الْأَدَاةُ'],['Sens','الْمَعْنَى'],['Exemple','الْمِثَالُ']];
L29.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="card"><p style="margin:0">${T(`<b>Le ${ar('مُضَارِعٌ')} est au ${ar('جَزْمٌ')} après quatre particules, ou après un outil de condition.</b> Les particules agissent sur un verbe, les outils de condition sur deux.`,'<b>يُجْزَمُ الْمُضَارِعُ</b> بَعْدَ أَرْبَعَةِ أَحْرُفٍ تَجْزِمُ فِعْلًا، وَبَعْدَ أَدَوَاتِ الشَّرْطِ الَّتِي تَجْزِمُ فِعْلَيْنِ.')}</p></div>
  <p class="step-label">${T('Un seul verbe','مَا يَجْزِمُ فِعْلًا وَاحِدًا')}</p>
  ${FT(HP,[
    ['harf','لَمْ','ne… pas, au passé','نَفْيُ الْمَاضِي',['لَمْ يَلِدْ وَلَمْ يُولَدْ','112:3']],
    ['mar','لَمَّا','pas encore','النَّفْيُ إِلَى الْآنَ',['لَمَّا يَقْضِ مَا أَمَرَهُ','80:23']],
    ['nasb','لَا النَّاهِيَةُ','ne… pas !','النَّهْيُ',['لَا تَحْزَنْ','9:40']],
    ['jazm','لَامُ الْأَمْرِ','que… !','الْأَمْرُ',['لِيُنْفِقْ ذُو سَعَةٍ','65:7']]])}
  <p class="step-label">${T('Deux verbes : la condition et sa réponse','مَا يَجْزِمُ فِعْلَيْنِ: الشَّرْطَ وَجَوَابَهُ')}</p>
  ${FT(HP,[
    ['nak','إِنْ، إِذْمَا','si','الشَّرْطُ',['إِنْ تَنْصُرُوا اللَّهَ يَنْصُرْكُمْ','47:7']],
    ['ism','مَنْ','quiconque','الْعَاقِلُ',['مَنْ يَعْمَلْ سُوءًا يُجْزَ بِهِ','4:123']],
    ['harf','مَا، مَهْمَا','quoi que','غَيْرُ الْعَاقِلِ',['وَمَا تَفْعَلُوا مِنْ خَيْرٍ يَعْلَمْهُ اللَّهُ','2:197']],
    ['mar','أَيْنَ، أَنَّى، حَيْثُمَا','où que','الْمَكَانُ',['أَيْنَمَا تَكُونُوا يُدْرِكْكُمُ الْمَوْتُ','4:78']],
    ['fiil','مَتَى، أَيَّانَ','quand','الزَّمَانُ',['مَتَى تَزُرْنَا نَفْرَحْ',null]]])}
  <p class="small" style="margin-top:10px">${T(`Et deux autres : ${ar('كَيْفَمَا')}, « de quelque manière que », et ${ar('أَيٌّ')}, « quel que soit » : ${ar('أَيًّا مَا تَدْعُوا')} (17:110).`,'وَبَقِيَ: «كَيْفَمَا» لِلْحَالِ، وَ«أَيٌّ» بِحَسَبِ مَا تُضَافُ إِلَيْهِ: «أَيًّا مَا تَدْعُوا» (١٧:١١٠).')}</p>
  <p class="step-label">${T('Le signe','الْعَلَامَةُ')}</p>
  ${FT([['Signe','الْعَلَامَةُ'],['Quand ?','مَتَى؟'],['Exemple','الْمِثَالُ']],[
    ['zah','السُّكُونُ','d’ordinaire','فِي الْأَصْلِ',['أَلَمْ نَشْرَحْ','94:1']],
    ['far','حَذْفُ حَرْفِ الْعِلَّةِ','le verbe finit par une lettre faible','آخِرُهُ حَرْفُ عِلَّةٍ',['وَلَا تَنْسَ نَصِيبَكَ','28:77']],
    ['far','حَذْفُ النُّونِ','verbes en ـُونَ, ـَانِ, ـِينَ','الْأَفْعَالُ الْخَمْسَةُ',['لَمَّا يَذُوقُوا','38:8']]])}
  <div class="note">${T(`Trois pièges. <b>1.</b> Un ${ar('لَا')} qui informe n’agit pas : ${ar('لَا تَأْخُذُهُ سِنَةٌ')} (2:255). <b>2.</b> Une kasra de liaison peut couvrir le sukûn : ${ar('فَلْيَنْظُرِ الْإِنْسَانُ')} (80:24). <b>3.</b> Si la réponse n’est pas un verbe, un ${ar('فَ')} l’attache : ${ar('فَهُوَ حَسْبُهُ')} (65:3).`,
                         'اِنْتَبِهْ: <b>١.</b> «لَا» النَّافِيَةُ لَا تَجْزِمُ: «لَا تَأْخُذُهُ سِنَةٌ». <b>٢.</b> قَدْ يُكْسَرُ السَّاكِنُ لِلْوَصْلِ: «فَلْيَنْظُرِ الْإِنْسَانُ». <b>٣.</b> إِذَا كَانَ الْجَوَابُ جُمْلَةً اسْمِيَّةً رُبِطَ بِالْفَاءِ: «فَهُوَ حَسْبُهُ».')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Trouve l’outil, compte ses verbes, un ou deux, puis dis ce qui a été coupé à la fin de chacun.',
        'عَيِّنِ الْجَازِمَ، وَانْظُرْ: أَجَزَمَ فِعْلًا أَمْ فِعْلَيْنِ؟ ثُمَّ اذْكُرْ مَا حُذِفَ مِنْ آخِرِ كُلٍّ مِنْهُمَا.')}
  </div>
  ${finishBlock(L29)}
  ${nextBlock(29)}`;

registerLesson(L29);
})();
