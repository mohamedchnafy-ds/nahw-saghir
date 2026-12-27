/* lessons/26-at-tawkid.js
   Leçon 26 — التَّوْكِيدُ (livre p. 31 · PDF p. 55, milieu ; et la remarque p. 32 · PDF p. 57 : on renforce aussi un verbe)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre donne : les deux sortes, les sept mots, le même état aux trois cas, et la répétition d'un verbe.
   Le pronom de rappel, les signes de كِلَا et أَجْمَعُونَ, le pronom séparé qui renforce, les sosies et les répétitions
   discutées sont des ajouts, signalés à l'élève. */
(function(){
const L26 = { id:'l26', idx:25, title:{fr:'Le renforcement', ar:'التَّوْكِيدُ'}, titleAr:'التَّوْكِيدُ',
  labName:{fr:'Renforcer', ar:'الْمُخْتَبَرُ'},
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{m:0, k:0, w:0, x:0, n:0, bad:null, sk:{}, st:{}, la:{}} } };
const {Q, U, X, phrase, line, CARDS} = IRAB;

/* Raccourcis. V verbe ; FX son sujet, MX son complément (pronoms) ; MK mot renforcé, avec son rôle ; TK mot qui renforce ;
   J particule du جَرٌّ ; MJ, PR : nom, pronom après elle ; MDX pronom second d'une annexion ; H autre particule ; O : tout autre mot. */
const as = (c, o) => Object.assign({}, o, {c});
const V = o => as('fiil', o);
const FX = b => as('fail', X('fail','raf',b)), MX = b => as('mafb', X('maf','nasb',b));
const MK = o => as('mkd', o), TK = (s, g) => as('tkd', U('tkd',s,g)), TP = b => as('tkd', X('tkd','raf',b));
const O = o => as('reste', o), H = b => O(Q('harf', b));
const J = b => as('hj', Q('harf', b)), MJ = g => O(U('majr','jarr',g)), PR = b => O(X('pron','jarr',b));
const MDX = b => O(X('mdf','jarr',b));

/* ---------- 1. Carte ---------- */
L26.schema = {
  h1:{fr:'La carte : le renforcement', ar:'الْخَرِيطَةُ: التَّوْكِيدُ'},
  prof:{fr:'Troisième suiveur : le <b>تَوْكِيدٌ</b>. Il n’ajoute pas d’idée nouvelle. Il insiste, pour que personne ne doute du mot d’avant.',
        ar:'ثَالِثُ التَّوَابِعِ: <b>التَّوْكِيدُ</b>، يُقَوِّي مَا قَبْلَهُ وَيَرْفَعُ الشَّكَّ عَنْهُ.'}
};
L26.tree = N('التَّوْكِيدُ','le renforcement','mar',I('Un suiveur qui insiste sur le mot d’avant.','تَابِعٌ يُقَوِّي مَتْبُوعَهُ فِي نَفْسِ السَّامِعِ.'),null,[
  N('لَفْظِيٌّ','on répète','nak',I('On redit le même mot.','يَكُونُ بِإِعَادَةِ اللَّفْظِ.'),null,[
    N('اسْمٌ','un nom',null,I('Le second copie l’état du premier.','يَتْبَعُ الثَّانِي الْأَوَّلَ فِي إِعْرَابِهِ.'),[['سَلَامًا سَلَامًا','56:26']]),
    N('فِعْلٌ أَوْ مَعْنَاهُ','un verbe',null,I('هَيْهَاتَ, « bien loin ! », est un nom au sens d’un verbe.','«هَيْهَاتَ» اسْمُ فِعْلٍ بِمَعْنَى «بَعُدَ».'),[['هَيْهَاتَ هَيْهَاتَ','23:36']]),
    N('جُمْلَةٌ','une phrase',null,I('Un ordre, puis le même ordre redit.','أَمْرٌ أُعِيدَ مَعْنَاهُ.'),[['فَمَهِّلِ … أَمْهِلْهُمْ','86:17']])
  ]),
  N('مَعْنَوِيٌّ','l’un des sept mots','mar',I('On ajoute un mot spécial, pris dans une liste fermée.','يَكُونُ بِسَبْعَةِ أَلْفَاظٍ مَحْصُورَةٍ.'),null,[
    N('النَّفْسُ، الْعَيْنُ','lui-même, en personne',null,I('Ce n’est pas un autre à sa place. Exemples à l’écran 3 du prof.','هُوَ ذَاتُهُ لَا غَيْرُهُ.'),null),
    N('كِلَا، كِلْتَا','tous les deux, toutes les deux',null,I('Pour deux, jamais plus. Exemples à l’écran 3 du prof.','لِلْمُثَنَّى الْمُذَكَّرِ وَالْمُؤَنَّثِ.'),null),
    N('كُلٌّ، جَمِيعٌ','tout, tous',null,I('Rien ne manque.','لِلشُّمُولِ.'),[['الْأَسْمَاءَ كُلَّهَا','2:31']]),
    N('أَجْمَعُ','tous, sans exception',null,I('Il vient souvent après كُلٌّ, et il n’a pas de pronom.','يَأْتِي كَثِيرًا بَعْدَ «كُلٍّ»، بِلَا ضَمِيرٍ.'),[['كُلُّهُمْ أَجْمَعُونَ','15:30']])
  ]),
  N('يَتْبَعُ مَا قَبْلَهُ','il copie l’état','ism',I('L’état du mot renforcé, le مُؤَكَّدٌ.','يَتْبَعُ الْمُؤَكَّدَ فِي الْإِعْرَابِ.'),null,[
    N('رَفْعًا','au رَفْعٌ','raf',I('Le mot renforcé remplace le sujet d’un verbe passif.','الْمُؤَكَّدُ نَائِبُ فَاعِلٍ.'),[['الْأَمْرُ كُلُّهُ','11:123']]),
    N('نَصْبًا','au نَصْبٌ','nasb',I('Le mot renforcé est complément du verbe.','الْمُؤَكَّدُ مَفْعُولٌ بِهِ.'),[['الْأَزْوَاجَ كُلَّهَا','36:36']]),
    N('جَرًّا','au جَرٌّ','jarr',I('Le mot renforcé vient après عَلَى.','الْمُؤَكَّدُ مَجْرُورٌ بِـ«عَلَى».'),[['عَلَى الدِّينِ كُلِّهِ','9:33']])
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
L26.prof = [
  () => `${K2()}
    <h1>${T('Insister, sans rien ajouter','التَّوْكِيدُ: مَعْنَاهُ وَنَوْعَاهُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('« Les anges se prosternèrent. » Tous ? Ou seulement la plupart ? Un mot ferme la porte au doute : <b>كُلُّهُمْ</b>, « eux tous ». Puis un second la verrouille : <b>أَجْمَعُونَ</b>.','سَجَدَ الْمَلَائِكَةُ. أَسَجَدُوا كُلُّهُمْ أَمْ أَكْثَرُهُمْ؟ جَاءَ <b>«كُلُّهُمْ»</b> فَرَفَعَ الشَّكَّ، ثُمَّ زَادَهُ <b>«أَجْمَعُونَ»</b> قُوَّةً.')}</p>
    </div>
    ${SENT([['فَسَجَدَ','15:30','oth','فِعْلٌ'],['الْمَلَائِكَةُ','15:30','ism','مُؤَكَّدٌ'],['كُلُّهُمْ','15:30','mar','تَوْكِيدٌ'],['أَجْمَعُونَ','15:30','mar','تَوْكِيدٌ ثَانٍ']],'Alors les anges se prosternèrent, tous, sans exception')}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`<b>Deux noms à retenir.</b> Le mot qui insiste est le ${ar('تَوْكِيدٌ')}. Celui d’avant, sur lequel on insiste, est le ${ar('مُؤَكَّدٌ')}.`,'الْكَلِمَةُ الَّتِي تُقَوِّي هِيَ <b>التَّوْكِيدُ</b>، وَالَّتِي قَبْلَهَا هِيَ <b>الْمُؤَكَّدُ</b>.')}</p></div>
    <p class="step-label">${T('Deux façons d’insister','نَوْعَا التَّوْكِيدِ')}</p>
    <div class="card nak"><p style="margin:0">${chip('tlaf')} ${T('On <b>répète</b> le mot : « loin, loin ! »','بِإِعَادَةِ اللَّفْظِ نَفْسِهِ.')}</p></div>
    <div class="card mar" style="margin-top:8px"><p style="margin:0">${chip('tman')} ${T('On ajoute <b>l’un des sept mots</b> réservés à cela : « tous », « lui-même »…','بِلَفْظٍ مِنْ سَبْعَةِ أَلْفَاظٍ خَاصَّةٍ.')}</p></div>
    <div class="note">${T('Les noms sont parlants : لَفْظٌ, c’est le mot qu’on prononce ; مَعْنًى, c’est le sens.','«اللَّفْظِيُّ» نِسْبَةٌ إِلَى اللَّفْظِ، وَ«الْمَعْنَوِيُّ» نِسْبَةٌ إِلَى الْمَعْنَى.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Dis-le deux fois','التَّوْكِيدُ اللَّفْظِيُّ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Le plus simple des deux : tu répètes. On peut répéter un <b>nom</b>, un <b>verbe</b>, et même une <b>phrase entière</b>.','هُوَ تَكْرَارُ اللَّفْظِ، سَوَاءٌ أَكَانَ <b>اسْمًا</b> أَمْ <b>فِعْلًا</b> أَمْ <b>جُمْلَةً</b>.')}</p>
    </div>
    ${ROWS([['nak',['إِلَّا قِيلًا سَلَامًا سَلَامًا','56:26'],'اسْمٌ',{fr:'« … mais seulement cette parole : “Paix ! Paix !” » Le premier est au نَصْبٌ, le second le copie.',ar:'«سَلَامًا» الثَّانِي تَوْكِيدٌ لَفْظِيٌّ لِلْأَوَّلِ، مَنْصُوبٌ مِثْلُهُ.'}],
            ['nak',['نَجَحَ نَجَحَ الْمُجْتَهِدُ',null],'فِعْلٌ',{fr:'« Il a réussi, réussi, celui qui travaille ! » Un seul sujet pour les deux : le second verbe est là pour insister.',ar:'الْفِعْلُ الثَّانِي تَوْكِيدٌ لِلْأَوَّلِ، وَالْفَاعِلُ لِلْأَوَّلِ.'}],
            ['nak',['هَيْهَاتَ هَيْهَاتَ لِمَا تُوعَدُونَ','23:36'],'اسْمُ فِعْلٍ',{fr:'« Loin, bien loin, ce qu’on vous promet ! » C’est ce que disent des négateurs. هَيْهَاتَ est un nom qui a le sens d’un verbe : « c’est loin ».',ar:'«هَيْهَاتَ» اسْمُ فِعْلٍ بِمَعْنَى «بَعُدَ»، وَالثَّانِي تَوْكِيدٌ لِلْأَوَّلِ.'}],
            ['nak',['فَمَهِّلِ الْكَافِرِينَ أَمْهِلْهُمْ رُوَيْدًا','86:17'],'جُمْلَةٌ',{fr:'« Accorde un répit aux mécréants, accorde-leur un court répit. » L’ordre est redit avec un verbe de la même racine : la phrase entière est renforcée.',ar:'جُمْلَةُ «أَمْهِلْهُمْ» تُؤَكِّدُ الْجُمْلَةَ قَبْلَهَا.'}]])}
    <div class="note">${T('Le livre donne la répétition du nom et du verbe. La phrase répétée est un ajout. En 56:26, le premier سَلَامًا a plusieurs analyses, mais le second reste un تَوْكِيدٌ dans les livres qui en parlent.','تَوْكِيدُ الْجُمْلَةِ زِيَادَةٌ عَلَى الْكِتَابِ. وَفِي «سَلَامًا» الْأُولَى أَوْجُهٌ، مِنْهَا الْبَدَلُ وَالنَّعْتُ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Les sept mots','أَلْفَاظُ التَّوْكِيدِ الْمَعْنَوِيِّ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Ils sont sept, pas un de plus. Range-les en quatre petites familles, selon la question à laquelle ils répondent.','هِيَ سَبْعَةٌ: النَّفْسُ وَالْعَيْنُ، وَكِلَا وَكِلْتَا، وَكُلٌّ وَجَمِيعٌ، وَأَجْمَعُ.')}</p>
    </div>
    ${ROWS([['ism',['حَضَرَ الْقَاضِي نَفْسُهُ',null],'نَفْسٌ، عَيْنٌ',{fr:'« Le juge <b>lui-même</b> est venu. » Pas son adjoint ! On dit aussi عَيْنُهُ.',ar:'لَا نَائِبُهُ. وَيُقَالُ أَيْضًا: «عَيْنُهُ».'}],
            ['nak',['سَافَرَتِ الْأُخْتَانِ كِلْتَاهُمَا',null],'كِلَا، كِلْتَا',{fr:'« Les deux sœurs sont parties, <b>toutes les deux</b>. » Pour deux hommes : كِلَاهُمَا.',ar:'لِلْمُؤَنَّثِ «كِلْتَا»، وَلِلْمُذَكَّرِ «كِلَا».'}],
            ['mar',['وَعَلَّمَ آدَمَ الْأَسْمَاءَ كُلَّهَا','2:31'],'كُلٌّ، جَمِيعٌ',{fr:'« Il apprit à Adam les noms, <b>tous</b>. » Avec جَمِيعٌ, on dirait جَمِيعَهَا.',ar:'لِلشُّمُولِ، فَلَمْ يَبْقَ اسْمٌ.'}],
            ['harf',['فَلَوْ شَاءَ لَهَدَاكُمْ أَجْمَعِينَ','6:149'],'أَجْمَعُ',{fr:'« S’Il avait voulu, Il vous aurait guidés <b>tous, sans exception</b>. » Le seul des sept à venir sans pronom.',ar:'يَأْتِي وَحْدَهُ أَوْ بَعْدَ «كُلٍّ»، وَلَا يَتَّصِلُ بِهِ ضَمِيرٌ.'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`<b>Le petit pronom de rappel.</b> Six des sept mots portent un pronom qui renvoie au mot renforcé : ${ar('نَفْسُهُ')} pour lui, ${ar('نَفْسُهَا')} pour elle, ${ar('كُلُّهُمْ')} pour eux. Ce pronom est مُضَافٌ إِلَيْهِ.`,'<b>لَا بُدَّ مِنْ ضَمِيرٍ</b> يَعُودُ عَلَى الْمُؤَكَّدِ وَيُطَابِقُهُ: «نَفْسُهُ، نَفْسُهَا، كُلُّهُمْ»، إِلَّا «أَجْمَعَ». وَالضَّمِيرُ مُضَافٌ إِلَيْهِ.')}</p></div>
    <div class="note">${T('Pour plusieurs personnes, نَفْسٌ et عَيْنٌ passent au pluriel : الْقُضَاةُ أَنْفُسُهُمْ. Dans le Coran, c’est surtout كُلٌّ et أَجْمَعُ que tu verras renforcer un nom ; pour les cinq autres, nous n’avons pas trouvé de verset sans discussion. Ces précisions complètent le livre.','وَمَعَ الْجَمْعِ يُقَالُ: «الْقُضَاةُ أَنْفُسُهُمْ». وَأَكْثَرُ مَا تَجِدُهُ فِي الْقُرْآنِ «كُلٌّ» وَ«أَجْمَعُ». وَلَمْ نَجِدْ لِلْخَمْسَةِ الْأُخْرَى شَاهِدًا لَا خِلَافَ فِيهِ. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Il copie l’état, encore','يَتْبَعُهُ فِي الْإِعْرَابِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('C’est un suiveur, comme le نَعْتٌ et le مَعْطُوفٌ. Trouve l’état du mot renforcé, et tu as celui du تَوْكِيدٌ. Écoute كُلّ changer trois fois.','هُوَ تَابِعٌ كَالنَّعْتِ وَالْمَعْطُوفِ، فَاعْرِفْ إِعْرَابَ الْمُؤَكَّدِ تَعْرِفْ إِعْرَابَهُ.')}</p>
    </div>
    ${ROWS([['raf',['وَإِلَيْهِ يُرْجَعُ الْأَمْرُ كُلُّهُ','11:123'],'مَرْفُوعٌ',{fr:'« C’est à Lui que toute l’affaire est ramenée. » الْأَمْرُ remplace le sujet : ḍamma, et ḍamma.',ar:'«الْأَمْرُ» نَائِبُ فَاعِلٍ، وَ«كُلُّ» تَوْكِيدٌ مَرْفُوعٌ.'}],
            ['nasb',['خَلَقَ الْأَزْوَاجَ كُلَّهَا','36:36'],'مَنْصُوبٌ',{fr:'« Il a créé toutes les espèces. » الْأَزْوَاجَ est complément du verbe : fatḥa, et fatḥa.',ar:'«الْأَزْوَاجَ» مَفْعُولٌ بِهِ، وَ«كُلَّ» تَوْكِيدٌ مَنْصُوبٌ.'}],
            ['jarr',['لِيُظْهِرَهُ عَلَى الدِّينِ كُلِّهِ','9:33'],'مَجْرُورٌ',{fr:'« … pour la faire triompher sur toute autre religion. » الدِّينِ est au جَرٌّ après عَلَى : kasra, et kasra.',ar:'«الدِّينِ» مَجْرُورٌ بِـ«عَلَى»، وَ«كُلِّ» تَوْكِيدٌ مَجْرُورٌ.'}]])}
    <p class="step-label">${T('Deux mots changent de lettre','مَا يُعْرَبُ بِالْحُرُوفِ')}</p>
    <div class="card"><p style="margin:0 0 8px">${T(`<b>أَجْمَعُ</b>, au pluriel, prend le و puis le ي : ${ar('أَجْمَعُونَ')} au رَفْعٌ, ${ar('أَجْمَعِينَ')} aux deux autres états.`,'<b>«أَجْمَعُونَ»</b> بِالْوَاوِ رَفْعًا، وَ<b>«أَجْمَعِينَ»</b> بِالْيَاءِ نَصْبًا وَجَرًّا.')}</p>
      <p style="margin:0">${T(`<b>كِلَا et كِلْتَا</b>, avec leur pronom, font comme un duel : ${ar('كِلَاهُمَا')} au رَفْعٌ, par l’alif, ${ar('كِلَيْهِمَا')} aux deux autres, par le ي.`,'<b>«كِلَاهُمَا» وَ«كِلْتَاهُمَا»</b> بِالْأَلِفِ رَفْعًا، وَ<b>«كِلَيْهِمَا» وَ«كِلْتَيْهِمَا»</b> بِالْيَاءِ نَصْبًا وَجَرًّا.')}</p></div>
    <div class="note">${T('Le même état, pas toujours le même signe : dans آيَاتِنَا كُلَّهَا (20:56), le premier est au نَصْبٌ par une kasra, car c’est un pluriel en ـَات, et le second par une fatḥa.','وَقَدْ تَخْتَلِفُ الْعَلَامَةُ: فِي «آيَاتِنَا كُلَّهَا» نُصِبَ الْأَوَّلُ بِالْكَسْرَةِ وَالثَّانِي بِالْفَتْحَةِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Quand on renforce un pronom','تَوْكِيدُ الضَّمِيرِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Le mot renforcé est parfois tout petit, collé au verbe, ou même <b>caché</b>. La voyelle du تَوْكِيدٌ te dit lequel c’est.','قَدْ يَكُونُ الْمُؤَكَّدُ ضَمِيرًا مُتَّصِلًا أَوْ <b>مُسْتَتِرًا</b>، وَحَرَكَةُ التَّوْكِيدِ تَدُلُّكَ عَلَيْهِ.')}</p>
    </div>
    ${ROWS([['raf',['وَيَرْضَيْنَ بِمَا آتَيْتَهُنَّ كُلُّهُنَّ','33:51'],'النُّونُ',{fr:'« … et qu’elles soient toutes satisfaites de ce que tu leur as donné. » Le mot est collé à آتَيْتَهُنَّ, mais sa ḍamma l’en sépare : il renforce le ن sujet de يَرْضَيْنَ. <b>Elles sont toutes satisfaites.</b>',ar:'الضَّمَّةُ تَدُلُّ عَلَى أَنَّهُ تَوْكِيدٌ لِنُونِ النِّسْوَةِ، وَهِيَ الْفَاعِلُ فِي «يَرْضَيْنَ».'}]])}
    <p class="step-label">${T('Un pronom qui renforce un pronom','ضَمِيرٌ يُؤَكِّدُ ضَمِيرًا')}</p>
    ${ROWS([['mar',['اسْكُنْ أَنْتَ وَزَوْجُكَ الْجَنَّةَ','2:35'],'الْمُسْتَتِرُ',{fr:'« Habite le Jardin, <b>toi</b> et ton épouse. » Le sujet « tu » est caché dans l’ordre. أَنْتَ le rend visible et insiste.',ar:'«أَنْتَ» تَوْكِيدٌ لِلْفَاعِلِ الْمُسْتَتِرِ فِي «اسْكُنْ».'}],
            ['mar',['وَاسْتَكْبَرَ هُوَ وَجُنُودُهُ','28:39'],'الْمُسْتَتِرُ',{fr:'« Il s’enfla d’orgueil, <b>lui</b> et ses armées. » هُوَ renforce le « il » caché.',ar:'«هُوَ» تَوْكِيدٌ لِلْفَاعِلِ الْمُسْتَتِرِ.'}],
            ['mar',['لَقَدْ كُنْتُمْ أَنْتُمْ وَآبَاؤُكُمْ','21:54'],'الْمُتَّصِلُ',{fr:'« Vous étiez, <b>vous</b> et vos ancêtres… » أَنْتُمْ renforce le « vous » collé à كُنْتُمْ.',ar:'«أَنْتُمْ» تَوْكِيدٌ لِاسْمِ «كَانَ»، وَهُوَ الضَّمِيرُ فِي «كُنْتُمْ».'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T('<b>Tu les reconnais ?</b> À la leçon 25, le premier de ces versets montrait un mot relié au sujet caché. On place d’habitude ce pronom séparé d’abord, puis le وَ.','<b>أَتَذْكُرُ دَرْسَ الْعَطْفِ؟</b> يُؤَكَّدُ ضَمِيرُ الرَّفْعِ غَالِبًا قَبْلَ أَنْ يُعْطَفَ عَلَيْهِ.')}</p></div>
    <div class="note">${T('Cet écran complète le livre. En 33:51, une autre lecture, rare, avec une fatḥa, renforce le هُنَّ de آتَيْتَهُنَّ : le sens change avec la voyelle.','وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ. وَفِي آيَةِ الْأَحْزَابِ وَجْهٌ آخَرُ بِالنَّصْبِ «كُلَّهُنَّ» تَوْكِيدًا لِلضَّمِيرِ فِي «آتَيْتَهُنَّ».')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Toujours un renfort ?','لَيْسَ كُلُّ «كُلٍّ» تَوْكِيدًا')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Ces sept mots sont d’abord des noms ordinaires. Ils peuvent être sujet, complément… Le test : <b>retire le mot</b>. S’il renforçait, la phrase tient encore debout.','هَذِهِ الْأَلْفَاظُ أَسْمَاءٌ تَقَعُ فِي مَوَاقِعَ كَثِيرَةٍ. وَالِاخْتِبَارُ: <b>اِحْذِفِ الْكَلِمَةَ</b>، فَإِنْ بَقِيَ الْكَلَامُ تَامًّا فَقَدْ تَكُونُ تَوْكِيدًا.')}</p>
    </div>
    ${ROWS([['raf',['وَكُلُّهُمْ آتِيهِ يَوْمَ الْقِيَامَةِ فَرْدًا','19:95'],'مُبْتَدَأٌ',{fr:'« Et tous viendront à Lui, au Jour de la résurrection, un par un. » Aucun nom avant lui : c’est lui qui ouvre la phrase.',ar:'لَا مُؤَكَّدَ قَبْلَهُ، فَهُوَ مُبْتَدَأٌ.'}],
            ['nasb',['وَيُحَذِّرُكُمُ اللَّهُ نَفْسَهُ','3:28'],'مَفْعُولٌ بِهِ',{fr:'« Allah vous met en garde contre Lui-même. » S’il renforçait اللَّهُ, il aurait une ḍamma. Sa fatḥa dit : second complément.',ar:'لَوْ كَانَ تَوْكِيدًا لِلَفْظِ الْجَلَالَةِ لَرُفِعَ.'}],
            ['nak',['خَلَقَ لَكُمْ مَا فِي الْأَرْضِ جَمِيعًا','2:29'],'حَالٌ',{fr:'« Il a créé pour vous tout ce qui est sur la terre. » Pas de pronom de rappel, et un tanwîn : جَمِيعًا est un حَالٌ (leçon 18).',ar:'لَيْسَ فِيهِ ضَمِيرٌ، فَهُوَ حَالٌ.'}],
            ['raf',['كِلْتَا الْجَنَّتَيْنِ آتَتْ أُكُلَهَا','18:33'],'مُبْتَدَأٌ',{fr:'« Les deux jardins donnèrent leur récolte. » كِلْتَا est annexé à un nom, pas à un pronom, et il ouvre la phrase.',ar:'أُضِيفَ إِلَى اسْمٍ ظَاهِرٍ، وَهُوَ مُبْتَدَأٌ.'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`<b>Les trois questions.</b> Y a-t-il un nom ou un pronom avant, à renforcer ? Le mot porte-t-il un pronom qui y renvoie (sauf ${ar('أَجْمَعُ')}) ? A-t-il le même état ? Trois oui, et la phrase qui tient sans lui : c’est un تَوْكِيدٌ.`,'<b>ثَلَاثَةُ أَسْئِلَةٍ:</b> أَقَبْلَهُ مُؤَكَّدٌ؟ أَفِيهِ ضَمِيرٌ يَعُودُ عَلَيْهِ، إِلَّا «أَجْمَعَ»؟ أَإِعْرَابُهُمَا وَاحِدٌ؟')}</p></div>
    <div class="note">${T('En 17:23, أَحَدُهُمَا أَوْ كِلَاهُمَا, « l’un d’eux ou tous les deux » : la plupart des livres modernes font de كِلَاهُمَا un مَعْطُوفٌ, relié par أَوْ. D’anciens grammairiens en ont proposé d’autres analyses. Cet écran complète le livre.','وَفِي «أَحَدُهُمَا أَوْ كِلَاهُمَا»: «كِلَاهُمَا» مَعْطُوفٌ بِـ«أَوْ»، وَفِيهِ أَقْوَالٌ أُخْرَى. وَهَذِهِ الشَّاشَةُ زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Répété, mais discuté','تَكْرَارٌ فِيهِ خِلَافٌ، ثُمَّ الطَّرِيقَةُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Un mot dit deux fois n’est pas toujours un simple renfort. Les savants se partagent sur ces versets : retiens qu’il y a <b>plusieurs lectures</b>.','لَيْسَ كُلُّ تَكْرَارٍ تَوْكِيدًا بِاتِّفَاقٍ، فَفِي هَذِهِ الْآيَاتِ <b>أَقْوَالٌ</b>.')}</p>
    </div>
    ${ROWS([['oth',['وَالسَّابِقُونَ السَّابِقُونَ','56:10'],'خَبَرٌ أَوْ تَوْكِيدٌ',{fr:'« Les devanciers sont les devanciers », ou « les devanciers, oui, les devanciers… » : le second est خَبَرٌ, ou bien تَوْكِيدٌ.',ar:'الثَّانِي خَبَرٌ، وَقِيلَ: تَوْكِيدٌ، وَقِيلَ: نَعْتٌ.'}],
            ['oth',['دُكَّتِ الْأَرْضُ دَكًّا دَكًّا','89:21'],'تَوْكِيدٌ أَوْ حَالٌ',{fr:'« Quand la terre sera pulvérisée, coup sur coup. » Un renfort pour les uns ; pour d’autres, les deux mots ensemble disent « l’un après l’autre ».',ar:'الثَّانِي تَوْكِيدٌ، وَقِيلَ: هُمَا حَالٌ، أَيْ: دَكًّا بَعْدَ دَكٍّ.'}],
            ['oth',['إِنَّ مَعَ الْعُسْرِ يُسْرًا','94:6'],'تَوْكِيدٌ أَوِ اسْتِئْنَافٌ',{fr:'« Avec la difficulté vient une facilité. » Le verset répète le précédent : il le renforce, ou bien il annonce une seconde facilité.',ar:'تَوْكِيدٌ لِلْآيَةِ قَبْلَهَا، وَقِيلَ: جُمْلَةٌ جَدِيدَةٌ وَيُسْرٌ آخَرُ.'}]])}
    <div class="card" style="margin-top:12px">
      <p style="margin:0 0 8px">${T('<b>1. Repère le renfort.</b> Un mot répété, ou l’un des sept avec son pronom.','<b>١. عَيِّنِ التَّوْكِيدَ</b>: لَفْظٌ مُكَرَّرٌ، أَوْ وَاحِدٌ مِنَ السَّبْعَةِ.')}</p>
      <p style="margin:0 0 8px">${T('<b>2. Trouve le mot renforcé.</b> Suis le pronom de rappel : à qui renvoie-t-il ?','<b>٢. عَيِّنِ الْمُؤَكَّدَ</b>: عَلَامَ يَعُودُ الضَّمِيرُ؟')}</p>
      <p style="margin:0">${T('<b>3. Dis la formule.</b> « تَوْكِيدٌ », puis l’état du mot renforcé, puis le signe.','<b>٣. أَعْرِبْهُ</b>: «تَوْكِيدٌ»، ثُمَّ حُكْمُ الْمُؤَكَّدِ، ثُمَّ الْعَلَامَةُ.')}</p>
    </div>
    ${CARDS([['كُلُّ','11:123',TK('raf','damma')],['كُلَّ','2:31',TK('nasb','fatha')],['أَجْمَعِينَ','12:93',TK('jarr','ya')]])}
    <div class="note">${T('Les répétitions discutées complètent le livre.','وَالْكَلَامُ عَلَى مَوَاضِعِ الْخِلَافِ زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`
];

/* ---------- 3. Laboratoire ----------
   Atelier 1, les sept mots et la répétition (phrases d'école) : pre + trou + post ; z = place du mot renforcé ; h = bon mot, ps = choix ;
     o = formes du mot, la première est la bonne (l'ordre d'affichage tourne avec le numéro de la phrase).
   Atelier 2, trois touches : h = place du تَوْكِيدٌ ; z = place du mot renforcé ; s = leur état.
   Atelier 3 (duoOrder inverse l'affichage une fois sur deux) : z = passage où le mot est تَوْكِيدٌ, o = l'autre, r = son rôle dans l'autre. */
const FILL = [
  {pre:['اسْتَقْبَلَنَا','الْمُدِيرُ'], z:1, h:'نَفْس', ps:['كُلّ','نَفْس','كِلَا','أَجْمَع'], o:['نَفْسُهُ','نَفْسَهُ','نَفْسِهِ'], go:['Le directeur lui-même nous a reçus.','الْمُدِيرُ لَا نَائِبُهُ'], fr:'« Lui-même » : نَفْس. الْمُدِيرُ est sujet : ḍamma, puis le pronom هُ qui renvoie à lui.', arr:'«نَفْسُ» تَوْكِيدٌ لِلْفَاعِلِ «الْمُدِيرُ»، مَرْفُوعٌ.'},
  {pre:['شَرِبْتُ','الدَّوَاءَ'], z:1, h:'كُلّ', ps:['كِلَا','أَنْفُس','كُلّ','كِلْتَا'], o:['كُلَّهُ','كُلُّهُ','كُلِّهِ'], go:['J’ai bu tout le médicament.','لَمْ يَبْقَ مِنَ الدَّوَاءِ شَيْءٌ'], fr:'Rien ne reste : كُلّ. الدَّوَاءَ est complément du verbe : fatḥa des deux côtés.', arr:'«كُلَّ» تَوْكِيدٌ لِلْمَفْعُولِ بِهِ «الدَّوَاءَ»، مَنْصُوبٌ.'},
  {pre:['عَادَ','الْأَخَوَانِ'], z:1, h:'كِلَا', ps:['كِلَا','كِلْتَا','جَمِيع','أَجْمَع'], o:['كِلَاهُمَا','كِلَيْهِمَا'], go:['Les deux frères sont rentrés, tous les deux.','عَادَ الْأَوَّلُ وَالثَّانِي'], fr:'Deux hommes : كِلَا. الْأَخَوَانِ est sujet, au رَفْعٌ par l’alif : كِلَا garde le sien.', arr:'«كِلَا» تَوْكِيدٌ لِلْمُثَنَّى الْمُذَكَّرِ، مَرْفُوعٌ بِالْأَلِفِ.'},
  {pre:['قَرَأْتُ','الرِّسَالَتَيْنِ'], z:1, h:'كِلْتَا', ps:['نَفْس','كِلْتَا','كِلَا','أَجْمَع'], o:['كِلْتَيْهِمَا','كِلْتَاهُمَا'], go:['J’ai lu les deux lettres, toutes les deux.','قَرَأْتُ الْأُولَى وَالثَّانِيَةَ'], fr:'رِسَالَةٌ est féminin : كِلْتَا. Complément du verbe, donc نَصْبٌ : l’alif devient un ي.', arr:'«كِلْتَيْ» تَوْكِيدٌ لِلْمُثَنَّى الْمُؤَنَّثِ، مَنْصُوبٌ بِالْيَاءِ.'},
  {pre:['مَرَرْتُ','بِالْوَزِيرِ'], z:1, h:'عَيْن', ps:['أَجْمَع','كِلَا','جَمِيع','عَيْن'], o:['عَيْنِهِ','عَيْنَهُ','عَيْنُهُ'], go:['Je suis passé près du ministre, en personne.','الْوَزِيرُ ذَاتُهُ لَا غَيْرُهُ'], fr:'« En personne » : عَيْن, comme نَفْس. الْوَزِيرِ est au جَرٌّ après بِـ : kasra, et kasra.', arr:'«عَيْنِ» تَوْكِيدٌ لِـ«الْوَزِيرِ»، مَجْرُورٌ.'},
  {pre:['سَلَّمْتُ','عَلَى','الضُّيُوفِ'], z:2, h:'جَمِيع', ps:['جَمِيع','عَيْن','كِلْتَا','كِلَا'], o:['جَمِيعِهِمْ','جَمِيعُهُمْ','جَمِيعَهُمْ'], go:['J’ai salué tous les invités.','لَمْ أَتْرُكْ مِنَ الضُّيُوفِ أَحَدًا'], fr:'Tous, plus de deux : جَمِيع, avec le pronom هُمْ. الضُّيُوفِ est au جَرٌّ après عَلَى.', arr:'«جَمِيعِ» تَوْكِيدٌ لِـ«الضُّيُوفِ»، مَجْرُورٌ.'},
  {pre:['نَجَا','الْمُسَافِرُونَ'], z:1, h:'أَجْمَع', ps:['كِلَا','أَجْمَع','عَيْن','كِلْتَا'], o:['أَجْمَعُونَ','أَجْمَعِينَ'], go:['Les voyageurs furent sauvés, tous sans exception.','لَمْ يَهْلِكْ مِنْهُمْ أَحَدٌ'], fr:'Le seul des sept sans pronom. الْمُسَافِرُونَ est sujet, au رَفْعٌ par le و : son renfort aussi.', arr:'«أَجْمَعُونَ» تَوْكِيدٌ مَرْفُوعٌ بِالْوَاوِ، وَلَا ضَمِيرَ فِيهِ.'},
  {pre:['اِحْذَرِ','النَّارَ'], z:1, h:'النَّار', ps:['نَفْس','كِلَا','النَّار','كُلّ'], o:['النَّارَ','النَّارُ','النَّارِ'], go:['Attention au feu, au feu ! (On répète le mot.)','تَكْرَارُ اللَّفْظِ لِلتَّنْبِيهِ'], fr:'On répète le nom : لَفْظِيٌّ. Le premier est complément du verbe, le second copie sa fatḥa.', arr:'تَوْكِيدٌ لَفْظِيٌّ، مَنْصُوبٌ مِثْلُ الْأَوَّلِ.'},
  {pre:['طَلَعَ'], post:['الْفَجْرُ'], z:0, h:'طَلَع', ps:['كُلّ','عَيْن','جَمِيع','طَلَع'], o:['طَلَعَ','طَلَعُ','طَلَعِ'], go:['Elle s’est levée, levée, l’aube ! (On répète le verbe.)','تَكْرَارُ الْفِعْلِ'], fr:'On répète le verbe. Un verbe au passé est figé : sa forme ne bouge pas. الْفَجْرُ est le sujet du premier.', arr:'تَوْكِيدٌ لَفْظِيٌّ لِلْفِعْلِ، وَالْمَاضِي مَبْنِيٌّ عَلَى الْفَتْحِ.'}
];
const LAB = [
  {k:'tap', ref:'15:30', words:['فَسَجَدَ','الْمَلَائِكَةُ','كُلُّهُمْ'], h:2, z:1, s:'raf', fr:'« Alors les anges se prosternèrent, tous. » هُمْ, « eux », renvoie aux anges, sujet du verbe.', arr:'«الْمَلَائِكَةُ» فَاعِلٌ مَرْفُوعٌ، فَتَبِعَهُ «كُلُّ».'},
  {k:'tap', ref:'2:31', words:['وَعَلَّمَ','آدَمَ','الْأَسْمَاءَ','كُلَّهَا'], h:3, z:2, s:'nasb', fr:'« Il apprit à Adam les noms, tous. » هَا renvoie aux noms : un pluriel de choses se reprend au féminin singulier.', arr:'«الْأَسْمَاءَ» مَفْعُولٌ بِهِ ثَانٍ، فَتَبِعَهُ «كُلَّ».'},
  {k:'tap', ref:'9:33', words:['لِيُظْهِرَهُ','عَلَى','الدِّينِ','كُلِّهِ'], h:3, z:2, s:'jarr', fr:'« … pour la faire triompher sur toute autre religion. » الدِّينِ est au جَرٌّ après عَلَى.', arr:'«الدِّينِ» مَجْرُورٌ بِـ«عَلَى»، فَتَبِعَهُ «كُلِّ».'},
  {k:'tap', ref:'11:123', words:['وَإِلَيْهِ','يُرْجَعُ','الْأَمْرُ','كُلُّهُ'], h:3, z:2, s:'raf', fr:'« C’est à Lui que toute l’affaire est ramenée. » Le verbe est passif : الْأَمْرُ remplace le sujet.', arr:'«الْأَمْرُ» نَائِبُ فَاعِلٍ مَرْفُوعٌ، فَتَبِعَهُ «كُلُّ».'},
  {k:'tap', ref:'20:56', words:['وَلَقَدْ','أَرَيْنَاهُ','آيَاتِنَا','كُلَّهَا'], h:3, z:2, s:'nasb', fr:'« Nous lui avons montré tous Nos signes. » آيَاتِ est second complément : sa kasra est un signe du نَصْبٌ. كُلَّ, lui, prend la fatḥa.', arr:'«آيَاتِ» مَفْعُولٌ بِهِ ثَانٍ مَنْصُوبٌ بِالْكَسْرَةِ، فَتَبِعَهُ «كُلَّ».'},
  {k:'tap', ref:'12:93', words:['وَأْتُونِي','بِأَهْلِكُمْ','أَجْمَعِينَ'], h:2, z:1, s:'jarr', fr:'« … et amenez-moi votre famille, tout entière. » أَهْلِ est au جَرٌّ après بِـ. Signe du renfort : le ي.', arr:'«أَهْلِ» مَجْرُورٌ بِالْبَاءِ، فَتَبِعَهُ «أَجْمَعِينَ» بِالْيَاءِ.'},
  {k:'tap', ref:'6:149', words:['فَلَوْ','شَاءَ','لَهَدَاكُمْ','أَجْمَعِينَ'], h:3, z:2, s:'nasb', fr:'« S’Il avait voulu, Il vous aurait guidés tous. » Le mot renforcé est le petit كُمْ, « vous », complément du verbe.', arr:'تَوْكِيدٌ لِلْكَافِ فِي «هَدَاكُمْ»، وَهِيَ مَفْعُولٌ بِهِ.'},
  {k:'tap', ref:'10:99', words:['لَآمَنَ','مَنْ','فِي','الْأَرْضِ','كُلُّهُمْ'], h:4, z:1, s:'raf', fr:'« … tous ceux qui sont sur la terre auraient cru. » Le voisin الْأَرْضِ a une kasra, كُلُّ une ḍamma : il renforce مَنْ, « ceux qui », sujet du verbe.', arr:'تَوْكِيدٌ لِـ«مَنْ»، وَهُوَ فَاعِلٌ فِي مَحَلِّ رَفْعٍ.'},
  {k:'tap', ref:'33:51', words:['وَيَرْضَيْنَ','بِمَا','آتَيْتَهُنَّ','كُلُّهُنَّ'], h:3, z:0, s:'raf', fr:'« … et qu’elles soient toutes satisfaites de ce que tu leur as donné. » La ḍamma renvoie au ن de يَرْضَيْنَ, le sujet, pas au هُنَّ voisin.', arr:'تَوْكِيدٌ لِنُونِ النِّسْوَةِ فِي «يَرْضَيْنَ»، وَهِيَ فَاعِلٌ.'}
];
const DUO = [
  {z:{k:'tap', ref:'38:73', words:['فَسَجَدَ','الْمَلَائِكَةُ','كُلُّهُمْ','أَجْمَعُونَ'], n:2}, o:{k:'tap', ref:'19:95', words:['وَكُلُّهُمْ','آتِيهِ','يَوْمَ','الْقِيَامَةِ','فَرْدًا'], n:0}, r:'mubt', fr:'« Les anges se prosternèrent, tous », puis « et tous viendront à Lui, un par un ». Dans le second, aucun nom à renforcer : il ouvre la phrase.', arr:'هُوَ فِي الْأَوَّلِ تَوْكِيدٌ لِـ«الْمَلَائِكَةُ»، وَفِي الثَّانِي مُبْتَدَأٌ.'},
  {z:{k:'tap', ref:'8:39', words:['وَيَكُونَ','الدِّينُ','كُلُّهُ','لِلَّهِ'], n:2}, o:{k:'tap', ref:'2:60', words:['قَدْ','عَلِمَ','كُلُّ','أُنَاسٍ','مَشْرَبَهُمْ'], n:2}, r:'fail', fr:'« Chaque groupe sut où boire », puis « et que la religion soit tout entière à Allah ». Qui sut ? Chaque groupe : sujet.', arr:'هُوَ فِي الْأَوَّلِ فَاعِلٌ، وَفِي الثَّانِي تَوْكِيدٌ لِـ«الدِّينُ».'},
  {z:{k:'tap', ref:'36:36', words:['خَلَقَ','الْأَزْوَاجَ','كُلَّهَا'], n:2}, o:{k:'tap', ref:'6:146', words:['حَرَّمْنَا','كُلَّ','ذِي','ظُفُرٍ'], n:1}, r:'mafb', fr:'« Il a créé toutes les espèces », puis « Nous avons interdit toute bête à ongles ». Dans le second, كُلَّ est lui-même ce qui est interdit.', arr:'هُوَ فِي الْأَوَّلِ تَوْكِيدٌ لِـ«الْأَزْوَاجَ»، وَفِي الثَّانِي مَفْعُولٌ بِهِ.'},
  {z:{k:'tap', ref:'3:119', words:['وَتُؤْمِنُونَ','بِالْكِتَابِ','كُلِّهِ'], n:2}, o:{k:'tap', ref:'22:27', words:['يَأْتِينَ','مِنْ','كُلِّ','فَجٍّ','عَمِيقٍ'], n:2}, r:'zmaj', fr:'« Elles viennent de tout chemin éloigné », puis « vous croyez au Livre tout entier ». La kasra vient de مِنْ d’abord, de الْكِتَابِ ensuite.', arr:'هُوَ فِي الْأَوَّلِ مَجْرُورٌ بِـ«مِنْ»، وَفِي الثَّانِي تَوْكِيدٌ لِـ«الْكِتَابِ».'},
  {z:{k:'tap', ref:'2:35', words:['اسْكُنْ','أَنْتَ','وَزَوْجُكَ','الْجَنَّةَ'], n:1}, o:{k:'tap', ref:'88:21', words:['إِنَّمَا','أَنْتَ','مُذَكِّرٌ'], n:1}, r:'mubt', fr:'« Habite le Jardin, toi et ton épouse », puis « tu n’es qu’un rappeleur ». Dans le premier, il insiste sur le « tu » caché du verbe ; dans le second, on parle de lui.', arr:'هُوَ فِي الْأَوَّلِ تَوْكِيدٌ لِلْفَاعِلِ الْمُسْتَتِرِ، وَفِي الثَّانِي مُبْتَدَأٌ.'},
  {z:{k:'tap', ref:'11:123', words:['يُرْجَعُ','الْأَمْرُ','كُلُّهُ'], n:2}, o:{k:'tap', ref:'22:2', words:['تَذْهَلُ','كُلُّ','مُرْضِعَةٍ'], n:1}, r:'fail', fr:'« Toute femme qui allaite oubliera », puis « toute l’affaire est ramenée ». Au premier passage, كُلُّ suit le verbe et fait l’action.', arr:'هُوَ فِي الْأَوَّلِ فَاعِلٌ، وَفِي الثَّانِي تَوْكِيدٌ لِـ«الْأَمْرُ».'},
  {z:{k:'tap', ref:'3:154', words:['قُلْ','إِنَّ','الْأَمْرَ','كُلَّهُ','لِلَّهِ'], n:3}, o:{k:'tap', ref:'45:28', words:['وَتَرَىٰ','كُلَّ','أُمَّةٍ','جَاثِيَةً'], n:1}, r:'mafb', fr:'« Dis : l’affaire, tout entière, est à Allah », puis « tu verras chaque communauté agenouillée ». Que verras-tu ? Chaque communauté : complément.', arr:'هُوَ فِي الْأَوَّلِ تَوْكِيدٌ لِاسْمِ «إِنَّ»، وَفِي الثَّانِي مَفْعُولٌ بِهِ.'},
  {z:{k:'tap', ref:'54:42', words:['كَذَّبُوا','بِآيَاتِنَا','كُلِّهَا'], n:2}, o:{k:'tap', ref:'26:37', words:['يَأْتُوكَ','بِكُلِّ','سَحَّارٍ','عَلِيمٍ'], n:1}, r:'zmaj', fr:'« Qu’ils t’amènent tout magicien savant », puis « ils ont démenti tous Nos signes ». Le بِـ est collé à كُلِّ dans le premier, à آيَاتِ dans le second.', arr:'هُوَ فِي الْأَوَّلِ مَجْرُورٌ بِالْبَاءِ، وَفِي الثَّانِي تَوْكِيدٌ لِـ«آيَاتِ».'}
];
const ROLES = ['mubt','fail','mafb','zmaj'], STATES = ['raf','nasb','jarr'];
const ASK0 = [
  {fr:'Quel mot complète le sens ?', ar:'أَيُّ لَفْظٍ يُؤَدِّي هَذَا الْمَعْنَى؟'},
  {fr:'Bien ! Quelle forme prend-il ici ?', ar:'أَحْسَنْتَ! فَكَيْفَ تَنْطِقُهُ هُنَا؟'}];
const HINT0 = [
  {fr:'Relis la phrase : lui-même, tous les deux, tout, ou le mot répété ?', ar:'أَهُوَ ذَاتُهُ، أَمِ الِاثْنَانِ، أَمِ الْكُلُّ، أَمْ لَفْظٌ مُكَرَّرٌ؟'},
  {fr:'Regarde le mot bleu : quel est son état ? Copie-le.', ar:'اُنْظُرْ إِلَى إِعْرَابِ الْمُؤَكَّدِ.'}];
const ASK = [
  {fr:'Question 1 : touche le تَوْكِيدٌ, le mot qui insiste.', ar:'السُّؤَالُ ١: الْمِسِ التَّوْكِيدَ.'},
  {fr:'Question 2 : quel mot renforce-t-il ? Touche-le.', ar:'السُّؤَالُ ٢: الْمِسِ الْمُؤَكَّدَ.'},
  {fr:'Question 3 : dans quel état sont-ils tous les deux ?', ar:'السُّؤَالُ ٣: مَا حُكْمُهُمَا الْإِعْرَابِيُّ؟'}];
const HINT = [
  {fr:'Cherche l’un des sept mots : كُلّ, أَجْمَعُ…', ar:'اِبْحَثْ عَنْ لَفْظٍ مِنَ السَّبْعَةِ.'},
  {fr:'« Tous », mais qui ? Compare aussi les voyelles. Le mot renforcé peut être un petit pronom dans un verbe.', ar:'عَلَامَ يَعُودُ التَّوْكِيدُ؟ قَدْ يَكُونُ ضَمِيرًا فِي الْفِعْلِ.'},
  {fr:'Quel est le rôle du mot renforcé : sujet, complément, après une particule ?', ar:'مَا مَوْقِعُ الْمُؤَكَّدِ؟'}];
const ASK2 = [
  {fr:'Dans quel passage le mot coloré est-il un تَوْكِيدٌ ?', ar:'فِي أَيِّ الْمَقْطَعَيْنِ تَكُونُ الْكَلِمَةُ الْمُلَوَّنَةُ تَوْكِيدًا؟'},
  {fr:'Et dans l’autre passage, quel est son rôle ?', ar:'وَمَا مَوْقِعُهَا فِي الْمَقْطَعِ الْآخَرِ؟'}];
const HINT2 = [
  {fr:'Retire le mot : dans quel passage la phrase tient-elle encore ?', ar:'اِحْذِفِ الْكَلِمَةَ، فَفِي أَيِّهِمَا يَبْقَى الْكَلَامُ تَامًّا؟'},
  {fr:'Ouvre-t-il la phrase ? Fait-il l’action ? La subit-il ? Suit-il une petite particule ?', ar:'أَهُوَ مُبْتَدَأٌ، أَمْ فَاعِلٌ، أَمْ مَفْعُولٌ بِهِ، أَمْ مَجْرُورٌ بِحَرْفٍ؟'}];
if (saved.lab26){ L26.ui.lab.sk = saved.lab26.sk || {}; L26.ui.lab.st = saved.lab26.st || {}; L26.ui.lab.la = saved.lab26.la || {}; }
const keep = d => { saved.lab26 = {sk:d.sk, st:d.st, la:d.la}; persist(); };
const picker = (n, cur, done, attr) => `<div class="word-pick small5" role="group">${[...Array(n).keys()].map(i=>`<button type="button" ${attr}="${i}" class="${i===cur?'on':''} ${done[i]?'found':''}" aria-label="${T('Passage','الْمَقْطَعُ')} ${AN(i+1)}">${AN(i+1)}</button>`).join('')}</div>`;
const count = (o, n) => `<p class="step-label">${T(`${Object.keys(o).length} / ${n} réussis`,`${AN(Object.keys(o).length)} / ${AN(n)}`)}</p>`;
const nextBtn = () => `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l26next="1">${T('Suivant','التَّالِي')}</button></div>`;
const optBtn = (id, a, fr, d) => `<button type="button" data-l26a="${id}" class="${d.bad===id?'wrong':''}"><span lang="ar">${a}</span>${fr?T(`<small>${fr}</small>`,''):''}</button>`;
const ask = (d, hint, q) => `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(hint)}` : L(q)}</p>`;
const msg = w => `<div class="lab-msg">${T(w.fr, w.arr)}</div>`;
const catBtns = (ks, d) => `<div class="signs ${ks.length===3?'':'c2'}" role="group">${ks.map(k=>optBtn(k, CATS[k].sar||CATS[k].ar, CATS[k].sfr||CATS[k].fr, d)).join('')}</div>`;
const labFill = d => {
  const w = FILL[d.k], full = d.n===2, b = (t, c) => `<button type="button" lang="ar" disabled class="${c}">${t}</button>`;
  const hole = full ? b(w.o[0],'on mar') : b(d.n>0 ? w.h+'…' : '؟', d.n>0 ? 'on mar' : 'todo');
  const turn = w.o.map((_,i)=>(i+d.k)%w.o.length);
  return `${picker(FILL.length, d.k, d.sk, 'data-l26k')}
    <div class="card" style="text-align:center;padding:8px 12px"><p style="margin:0">${T(`<b>« ${w.go[0]} »</b>`, w.go[1])}</p></div>
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.pre.map((x,i)=>b(x, i===w.z?'on ism':'')).join('')}${hole}${(w.post||[]).map(x=>b(x,'')).join('')}</div>
      <div>${refTag(null)}</div>
      ${full ? msg(w) : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT0[d.n], ASK0[d.n])}
    ${d.n===0 ? `<div class="signs c4" role="group">${w.ps.map(p=>optBtn(p, p, '', d)).join('')}</div>` : `<div class="signs ${turn.length===3?'':'c2'}" role="group">${turn.map(i=>optBtn('f'+i, w.o[i], '', d)).join('')}</div>`}`}
    ${count(d.sk, FILL.length)}`;
};
const labFind = d => {
  const w = LAB[d.w], full = d.n===3;
  const cls = i => (d.n>1 && i===w.z) ? 'on ism' : d.n>0 && i===w.h ? 'on mar' : d.bad===String(i) ? 'wrong' : '';
  return `${picker(LAB.length, d.w, d.st, 'data-l26w')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" data-l26t="${i}" class="${cls(i)}" ${d.n>1?'disabled':''}>${x}</button>`).join('')}</div>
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
      <div><b class="small">${AN(i+1)}.</b> ${refTag(p.ref)} ${d.n>0 && k==='z' ? chip('tkd') : ''}${full && k==='o' ? chip(w.r) : ''}</div>`; };
  return `${picker(DUO.length, d.x, d.la, 'data-l26x')}
    <div class="lab-tile small5" id="tile">${duoOrder(d.x).map(tile).join('')}${full ? msg(w) : ''}</div>
    ${full ? nextBtn() : `${ask(d, HINT2[d.n], ASK2[d.n])}
    ${d.n===0 ? `<div class="signs c2" role="group">${optBtn('p0', T('1','الْأَوَّلُ'), 'le premier', d)}${optBtn('p1', T('2','الثَّانِي'), 'le second', d)}</div>` : catBtns(ROLES, d)}`}
    ${count(d.la, DUO.length)}`;
};
const TABS = [
  {t:['Renforcer','التَّقْوِيَةُ'], h:['Le bon mot, la bonne fin','أَلْفَاظُ التَّوْكِيدِ'], p:['Choisis le mot qui donne le sens demandé, puis sa bonne forme.','اِخْتَرِ اللَّفْظَ الْمُنَاسِبَ، ثُمَّ اضْبِطْهُ.'], f:labFill},
  {t:['Trouver','الْبَحْثُ'], h:['Qui renforce qui ?','التَّوْكِيدُ وَالْمُؤَكَّدُ'], p:['Trouve le mot qui insiste, puis celui qu’il renforce, puis leur état.','عَيِّنِ التَّوْكِيدَ، ثُمَّ الْمُؤَكَّدَ، ثُمَّ حُكْمَهُمَا.'], f:labFind},
  {t:['Ou pas ?','تَوْكِيدٌ أَمْ لَا؟'], h:['Un mot, deux rôles','كَلِمَةٌ وَمَوْقِعَانِ'], p:['Le même mot, dans deux passages. Un seul renforce.','الْكَلِمَةُ نَفْسُهَا فِي مَوْضِعَيْنِ، وَهِيَ تَوْكِيدٌ فِي أَحَدِهِمَا فَقَطْ.'], f:labDuo}
];
L26.renderLab = () => {
  const d = L26.ui.lab, t = TABS[d.m];
  return `
    <p class="kicker">${T('Étape 3 · Laboratoire du renforcement','الْخُطْوَةُ ٣ · مُخْتَبَرُ التَّوْكِيدِ')}</p>
    <h1>${T(...t.h)}</h1>
    <div class="lab-tabs c3" role="group">${TABS.map((x,i)=>`<button type="button" class="ghost ${d.m===i?'on':''}" aria-pressed="${d.m===i}" data-l26m="${i}">${T(...x.t)}</button>`).join('')}</div>
    <div class="prof">${PROF()}<p>${T(...t.p)}</p></div>
    ${t.f(d)}`;
};
L26.onClick = e => {
  const d = L26.ui.lab, hit = k => { const b = e.target.closest(`[data-l26${k}]`); return b && b.dataset['l26'+k]; };
  const go = o => { Object.assign(d, {n:0, bad:null}, o); render(); return true; };
  const next = (n, cur, done) => { const left = [...Array(n).keys()].map(k=>(cur+1+k)%n); return left.find(k=>!done[k]) ?? left[0]; };
  const m = hit('m'), pk = hit('k'), pw = hit('w'), px = hit('x');
  if (m) return go({m:+m});
  if (pk) return go({k:+pk});
  if (pw) return go({w:+pw});
  if (px) return go({x:+px});
  if (hit('next')) return go([{k:next(FILL.length, d.k, d.sk)}, {w:next(LAB.length, d.w, d.st)}, {x:next(DUO.length, d.x, d.la)}][d.m]);
  const v = hit('t') || hit('a'); if (!v) return false;
  const good = v === [[FILL[d.k].h, 'f0'], [String(LAB[d.w].h), String(LAB[d.w].z), LAB[d.w].s], ['p'+duoOrder(d.x).indexOf('z'), DUO[d.x].r]][d.m][d.n];
  if (good){
    d.n++; d.bad = null;
    if (d.n===[2,3,2][d.m]){ [d.sk, d.st, d.la][d.m][[d.k, d.w, d.x][d.m]] = 1; keep(d); }
  } else d.bad = v;
  render(true); return true;
};

/* ---------- 4. Versets ---------- */
L26.exTitle = {fr:'Le renforcement dans le Coran', ar:'التَّوْكِيدُ فِي الْآيَاتِ'};
L26.exProf = {fr:'Dans chaque verset, trouve le mot qui insiste, en turquoise. Puis remonte jusqu’au mot qu’il renforce, en bleu.',
              ar:'عَيِّنِ التَّوْكِيدَ، ثُمَّ ارْجِعْ إِلَى الْمُؤَكَّدِ قَبْلَهُ.'};
L26.exLegend = () => `<div class="legend">${['mkd','tkd','fiil','hj','reste'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …]) */
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', note); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], x[2]));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
const LUI = ['Son sujet est caché : هُوَ.','وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ».'];
const REN = (w, fr='') => [`Il renforce ${w}.${fr?' '+fr:''}`, `لِـ«${w}».`];
const WA = ['وَ', H('fat'), ['Il relie à ce qui précède.','وَهِيَ عَاطِفَةٌ.']];
/* Nom au sens d'un verbe : formule écrite à la main, absente d'IRAB */
const NV = (c, ar1, fr1) => as(c, {p:[ar1, 'مَبْنِيٌّ عَلَى الْفَتْحِ', 'لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ'], fr:`${fr1}, figé sur la fatḥa, aucun état.`});
L26.verses = [
  {ref:'15:30', tr:'Alors les anges se prosternèrent, tous, sans exception.', words:[
    M('فَسَجَدَ', [['فَ',H('fat'),['« Alors » : il relie à ce qui précède.','وَهِيَ عَاطِفَةٌ.']],['سَجَدَ',V(Q('madi','fat'))]]),
    M('الْمَلَائِكَةُ', MK(U('fail','raf','damma'))),
    M('كُلُّهُمْ', [['كُلُّ',TK('raf','damma'),REN('الْمَلَائِكَةُ')],['هُمْ',MDX('suk'),['Il renvoie aux anges.','يَعُودُ عَلَى الْمَلَائِكَةِ.']]]),
    M('أَجْمَعُونَ', TK('raf','waw'), ['Un second renfort, sans pronom.','وَهُوَ تَوْكِيدٌ ثَانٍ.'])]},
  {ref:'2:31', tr:'Il apprit à Adam les noms, tous…', words:[
    M('وَعَلَّمَ', [WA,['عَلَّمَ',V(Q('madi','fat')),LUI]]),
    M('آدَمَ', O(U('maf1','nasb','fatha'))),
    M('الْأَسْمَاءَ', MK(U('maf2','nasb','fatha'))),
    M('كُلَّهَا', [['كُلَّ',TK('nasb','fatha'),REN('الْأَسْمَاءَ')],['هَا',MDX('suk'),['Il renvoie aux noms.','يَعُودُ عَلَى «الْأَسْمَاءَ».']]])]},
  {ref:'9:33', tr:'… pour la faire triompher sur toute autre religion…', words:[
    M('لِيُظْهِرَهُ', [['لِـ',H('kas'),['« Pour que » : le verbe qui suit est au نَصْبٌ (leçon 28).','وَهِيَ لَامُ التَّعْلِيلِ.']],['يُظْهِرَ',V(U('mud','nasb','fatha')),LUI],['هُ',MX('dam')]]),
    M('عَلَى', J('suk')),
    M('الدِّينِ', MK(U('majr','jarr','kasra'))),
    M('كُلِّهِ', [['كُلِّ',TK('jarr','kasra'),REN('الدِّينِ')],['هِ',MDX('kas')]])]},
  {ref:'11:123', tr:'… et c’est à Lui que toute l’affaire est ramenée…', words:[
    M('وَإِلَيْهِ', [WA,['إِلَيْ',J('suk')],['هِ',PR('kas')]]),
    M('يُرْجَعُ', V(U('mudp','raf','damma'))),
    M('الْأَمْرُ', MK(U('naib','raf','damma'))),
    M('كُلُّهُ', [['كُلُّ',TK('raf','damma'),REN('الْأَمْرُ')],['هُ',MDX('dam')]])]},
  {ref:'20:56', tr:'Nous lui avons montré tous Nos signes…', words:[
    M('وَلَقَدْ', [['وَ',H('fat'),['Il ouvre une nouvelle phrase.','وَهِيَ اسْتِئْنَافِيَّةٌ.']],['لَ',H('fat'),['Il répond à un serment sous-entendu.','وَهِيَ وَاقِعَةٌ فِي جَوَابِ قَسَمٍ مُقَدَّرٍ.']],['قَدْ',H('suk'),['Elle confirme le verbe.','وَهِيَ لِلتَّحْقِيقِ.']]]),
    M('أَرَيْنَاهُ', [['أَرَيْ',V(Q('madi','suk'))],['نَا',FX('suk')],['هُ',as('mafb', X('maf1','nasb','dam')),['Pharaon.','وَهُوَ فِرْعَوْنُ.']]]),
    M('آيَاتِنَا', [['آيَاتِ',MK(U('maf2','nasb','kasra')),['Un pluriel en ـَات : sa kasra montre le نَصْبٌ.','لِأَنَّهُ جَمْعُ مُؤَنَّثٍ سَالِمٌ.']],['نَا',MDX('suk')]]),
    M('كُلَّهَا', [['كُلَّ',TK('nasb','fatha'),['Il renforce آيَاتِ. Même état, autre signe.','لِـ«آيَاتِ»، وَالْعَلَامَةُ مُخْتَلِفَةٌ.']],['هَا',MDX('suk')]])]},
  {ref:'12:93', tr:'… et amenez-moi votre famille, tout entière.', words:[
    M('وَأْتُونِي', [WA,['أْتُ',V(Q('amr','nn'))],['و',FX('suk')],['نِ',H('kas'),['Un ن de protection entre le verbe et le ي.','وَهِيَ نُونُ الْوِقَايَةِ.']],['ي',MX('suk')]]),
    M('بِأَهْلِكُمْ', [['بِ',J('kas')],['أَهْلِ',MK(U('majr','jarr','kasra'))],['كُمْ',MDX('suk')]]),
    M('أَجْمَعِينَ', TK('jarr','ya'), REN('أَهْلِ'))]},
  {ref:'6:149', tr:'… S’Il avait voulu, Il vous aurait guidés tous.', words:[
    M('فَلَوْ', [['فَ',H('fat'),['Il relie à ce qui précède.','وَهِيَ عَاطِفَةٌ.']],['لَوْ',H('suk'),['« Si », pour ce qui n’a pas eu lieu.','وَهِيَ حَرْفُ شَرْطٍ.']]]),
    M('شَاءَ', V(Q('madi','fat')), LUI),
    M('لَهَدَاكُمْ', [['لَ',H('fat'),['Il ouvre la réponse à لَوْ.','وَهِيَ وَاقِعَةٌ فِي جَوَابِ «لَوْ».']],['هَدَا',V(Q('madi','fatq')),LUI],['كُمْ',MK(X('maf','nasb','suk'))]]),
    M('أَجْمَعِينَ', TK('nasb','ya'), REN('كُمْ','Un pronom peut être renforcé, lui aussi.'))]},
  {ref:'10:99', tr:'… tous ceux qui sont sur la terre auraient cru, ensemble…', words:[
    M('لَآمَنَ', [['لَ',H('fat'),['Il ouvre la réponse à لَوْ, « si », juste avant.','وَهِيَ وَاقِعَةٌ فِي جَوَابِ «لَوْ».']],['آمَنَ',V(Q('madi','fat'))]]),
    M('مَنْ', MK(X('fail','raf','suk')), ['« Ceux qui ».','وَهُوَ اسْمٌ مَوْصُولٌ.']),
    M('فِي', J('suk')),
    M('الْأَرْضِ', MJ('kasra')),
    M('كُلُّهُمْ', [['كُلُّ',TK('raf','damma'),REN('مَنْ','Pas الْأَرْضِ, qui a une kasra.')],['هُمْ',MDX('suk')]]),
    M('جَمِيعًا', O(U('hal','nasb','fatha')), ['Pas un تَوْكِيدٌ ici : il n’a pas de pronom.','وَلَيْسَ تَوْكِيدًا، لِأَنَّهُ بِلَا ضَمِيرٍ.'])]},
  {ref:'33:51', tr:'… et qu’elles soient toutes satisfaites de ce que tu leur as donné…', words:[
    M('وَيَرْضَيْنَ', [WA,['يَرْضَيْ',V(X('mud','nasb','suk')),['Avec le ن du féminin pluriel, sa fin est figée.','لِاتِّصَالِهِ بِنُونِ النِّسْوَةِ.']],['نَ',MK(X('fail','raf','fat')),['« Elles ».','وَهِيَ نُونُ النِّسْوَةِ.']]]),
    M('بِمَا', [['بِ',J('kas')],['مَا',O(X('majr','jarr','suk')),['« Ce que ».','وَهُوَ اسْمٌ مَوْصُولٌ.']]]),
    M('آتَيْتَهُنَّ', [['آتَيْ',V(Q('madi','suk'))],['تَ',FX('fat')],['هُنَّ',MX('fat')]]),
    M('كُلُّهُنَّ', [['كُلُّ',TK('raf','damma'),['Il renforce le ن de يَرْضَيْنَ, pas le هُنَّ juste avant.','لِنُونِ «يَرْضَيْنَ».']],['هُنَّ',MDX('fat')]])]},
  {ref:'2:35', tr:'… Habite le Jardin, toi et ton épouse…', words:[
    M('اسْكُنْ', V(Q('amr','suk')), ['Son sujet, « tu », est caché : c’est lui qu’on renforce.','وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ، وَهُوَ الْمُؤَكَّدُ.']),
    M('أَنْتَ', TP('fat'), ['Il renforce le sujet caché.','لِلْفَاعِلِ الْمُسْتَتِرِ.']),
    M('وَزَوْجُكَ', [['وَ',as('hatf',Q('harf','fat'))],['زَوْجُ',as('matf',U('atf','raf','damma')),['Relié au sujet caché (leçon 25).','عَلَى الْفَاعِلِ الْمُسْتَتِرِ.']],['كَ',MDX('fat')]]),
    M('الْجَنَّةَ', O(U('maf','nasb','fatha')))]},
  {ref:'28:39', tr:'Il s’enfla d’orgueil sur la terre, lui et ses armées…', words:[
    M('وَاسْتَكْبَرَ', [WA,['اسْتَكْبَرَ',V(Q('madi','fat')),['Son sujet, « il », est caché : c’est lui qu’on renforce.','وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ، وَهُوَ الْمُؤَكَّدُ.']]]),
    M('هُوَ', TP('fat'), ['Il renforce le sujet caché.','لِلْفَاعِلِ الْمُسْتَتِرِ.']),
    M('وَجُنُودُهُ', [['وَ',as('hatf',Q('harf','fat'))],['جُنُودُ',as('matf',U('atf','raf','damma')),['Relié au sujet caché.','عَلَى الْفَاعِلِ الْمُسْتَتِرِ.']],['هُ',MDX('dam')]]),
    M('فِي', J('suk')),
    M('الْأَرْضِ', MJ('kasra'))]},
  {ref:'23:36', tr:'Loin, bien loin, ce qu’on vous promet !', words:[
    M('هَيْهَاتَ', NV('mkd','اسْمُ فِعْلٍ مَاضٍ','Nom au sens d’un verbe passé'), ['Il veut dire « c’est loin ! ».','بِمَعْنَى «بَعُدَ».']),
    M('هَيْهَاتَ', NV('tkd','تَوْكِيدٌ لَفْظِيٌّ','Répétition du premier'), ['Aucun état à copier : le mot est figé.','لِـ«هَيْهَاتَ» الْأُولَى.']),
    M('لِمَا', [['لِ',J('kas'),['Plusieurs livres la disent « en plus ».','وَقِيلَ: زَائِدَةٌ.']],['مَا',O(X('majr','jarr','suk')),['« Ce que ». D’autres y voient une particule.','وَهُوَ اسْمٌ مَوْصُولٌ، وَقِيلَ: حَرْفٌ مَصْدَرِيٌّ.']]]),
    M('تُوعَدُونَ', V(U('mudp','raf','nun')), ['Le و, « vous », remplace le sujet.','وَالْوَاوُ نَائِبُ فَاعِلٍ.'])]},
  {ref:'56:26', tr:'… mais seulement cette parole : « Paix ! Paix ! »', words:[
    M('إِلَّا', H('suk'), ['« Sauf », « mais seulement ».','وَهِيَ أَدَاةُ اسْتِثْنَاءٍ.']),
    M('قِيلًا', O(U('mst','nasb','fatha'))),
    M('سَلَامًا', MK(U('bad','nasb','fatha')), ['À la place de قِيلًا. D’autres y voient un نَعْتٌ.','مِنْ «قِيلًا»، وَقِيلَ: نَعْتٌ لَهُ.']),
    M('سَلَامًا', TK('nasb','fatha'), ['On répète le mot : c’est un لَفْظِيٌّ.','وَهُوَ تَوْكِيدٌ لَفْظِيٌّ.'])]},
  {ref:'86:17', tr:'Accorde un répit aux mécréants, accorde-leur un court répit.', words:[
    M('فَمَهِّلِ', [['فَ',H('fat'),['« Donc ».','وَهِيَ الْفَصِيحَةُ.']],['مَهِّلِ',MK(Q('amr','suk')),['Sa kasra ne sert qu’à la liaison. Son sujet est caché : أَنْتَ.','وَالْكَسْرَةُ لِالْتِقَاءِ السَّاكِنَيْنِ، وَالْفَاعِلُ «أَنْتَ».']]]),
    M('الْكَافِرِينَ', O(U('maf','nasb','ya'))),
    M('أَمْهِلْهُمْ', [['أَمْهِلْ',as('tkd',Q('amr','suk')),['Sa phrase renforce la phrase précédente. Son sujet est caché : أَنْتَ.','وَجُمْلَتُهُ تُؤَكِّدُ الْجُمْلَةَ قَبْلَهَا.']],['هُمْ',MX('suk')]]),
    M('رُوَيْدًا', O(U('mtl','nasb','fatha')), ['Il tient lieu de nom d’action. D’autres y voient l’adjectif d’un nom sous-entendu.','نَائِبٌ عَنِ الْمَصْدَرِ، وَقِيلَ: نَعْتٌ لِمَصْدَرٍ مَحْذُوفٍ.'])]}
];

/* ---------- 5. Exercices ---------- */
const C26 = (set,ref,pre,hl,post,a,fr,arr) => ({k:'choice', set, ref, pre, hl, post, a, why:{fr,ar:arr}});
const T26 = (ref, words, a, qf, qa, wf, wa) => ({k:'tap', ref, words, a, q:{fr:qf, ar:qa}, why:{fr:wf, ar:wa}});
/* La bonne réponse en premier : l'ordre est mélangé à l'affichage. */
const S26 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w26 = t => `<span class="ar" lang="ar" dir="rtl">${t}</span>`;
L26.Q = [
  C26('tkrole','43:12','وَالَّذِي خَلَقَ الْأَزْوَاجَ ','كُلَّهَا','','tkd','« … Celui qui a créé toutes les espèces. » Retire كُلَّهَا : la phrase tient. Il renforce الْأَزْوَاجَ et copie sa fatḥa.','تَوْكِيدٌ لِـ«الْأَزْوَاجَ».'),
  C26('tkrole','55:26','','كُلُّ',' مَنْ عَلَيْهَا فَانٍ','mubt','« Tout ce qui est sur elle périra. » Rien avant lui : il ouvre la phrase.','مُبْتَدَأٌ، وَخَبَرُهُ «فَانٍ».'),
  C26('tkrole','2:60','قَدْ عَلِمَ ','كُلُّ',' أُنَاسٍ مَشْرَبَهُمْ','fail','« Chaque groupe sut où boire. » Qui sut ? Chaque groupe.','فَاعِلُ «عَلِمَ».'),
  C26('tkrole','6:146','حَرَّمْنَا ','كُلَّ',' ذِي ظُفُرٍ','mafb','« Nous avons interdit toute bête à ongles. » Il n’y a pas de nom avant lui à renforcer : c’est lui, le complément.','مَفْعُولٌ بِهِ لِـ«حَرَّمْنَا».'),
  C26('tkrole','22:27','يَأْتِينَ مِنْ ','كُلِّ',' فَجٍّ عَمِيقٍ','zmaj','« Elles viennent de tout chemin éloigné. » La kasra vient de مِنْ.','مَجْرُورٌ بِـ«مِنْ».'),
  C26('tkrole','3:154','قُلْ إِنَّ الْأَمْرَ ','كُلَّهُ',' لِلَّهِ','tkd','« Dis : l’affaire, tout entière, est à Allah. » Il renforce الْأَمْرَ, nom de إِنَّ, au نَصْبٌ. Certains admettent aussi un بَدَلٌ. Dans une autre lecture, كُلُّهُ, il est مُبْتَدَأٌ.','تَوْكِيدٌ لِاسْمِ «إِنَّ»، وَقِيلَ: بَدَلٌ. وَقُرِئَ «كُلُّهُ» بِالرَّفْعِ مُبْتَدَأً.'),
  C26('tkrole','3:28','وَيُحَذِّرُكُمُ اللَّهُ ','نَفْسَهُ','','mafb','Piège ! « Allah vous met en garde contre Lui-même. » اللَّهُ a une ḍamma, نَفْسَهُ une fatḥa : il ne le renforce pas.','مَفْعُولٌ بِهِ، لَا تَوْكِيدٌ، لِأَنَّهُ مَنْصُوبٌ.'),
  C26('tkrole','5:24','فَاذْهَبْ ','أَنْتَ',' وَرَبُّكَ فَقَاتِلَا','tkd','« Va donc, toi et ton Seigneur, et combattez ! » Le sujet « tu » est caché dans اذْهَبْ ; أَنْتَ insiste sur lui.','تَوْكِيدٌ لِلْفَاعِلِ الْمُسْتَتِرِ.'),
  C26('tkrole','88:21','إِنَّمَا ','أَنْتَ',' مُذَكِّرٌ','mubt','« Tu n’es qu’un rappeleur. » C’est de lui qu’on parle : sans أَنْتَ, il n’y a plus de phrase.','مُبْتَدَأٌ، وَخَبَرُهُ «مُذَكِّرٌ».'),
  C26('tkrole','19:95','وَ','كُلُّهُمْ',' آتِيهِ يَوْمَ الْقِيَامَةِ فَرْدًا','mubt','« Et tous viendront à Lui, un par un. » Il porte un pronom, mais aucun mot de la phrase n’est là pour être renforcé.','مُبْتَدَأٌ، وَخَبَرُهُ «آتِيهِ».'),
  C26('tkrole','37:134','إِذْ نَجَّيْنَاهُ وَأَهْلَهُ ','أَجْمَعِينَ','','tkd','« Quand Nous l’avons sauvé, lui et sa famille, tous. » Il renforce « lui et sa famille », au نَصْبٌ.','تَوْكِيدٌ لِلضَّمِيرِ وَ«أَهْلَهُ».'),
  C26('tksort','23:36','هَيْهَاتَ ','هَيْهَاتَ',' لِمَا تُوعَدُونَ','tlaf','« Loin, bien loin ! » On répète exactement le même mot.','تَكْرَارُ اللَّفْظِ.'),
  C26('tksort','56:26','إِلَّا قِيلًا سَلَامًا ','سَلَامًا','','tlaf','« Paix ! Paix ! » Le même nom, dit deux fois.','تَكْرَارُ اللَّفْظِ.'),
  C26('tksort','8:39','وَيَكُونَ الدِّينُ ','كُلُّهُ',' لِلَّهِ','tman','« … et que la religion soit tout entière à Allah. » كُلّ est l’un des sept mots, et son pronom renvoie à الدِّينُ.','«كُلٌّ» مِنَ الْأَلْفَاظِ السَّبْعَةِ.'),
  C26('tksort','11:119','مِنَ الْجِنَّةِ وَالنَّاسِ ','أَجْمَعِينَ','','tman','« … de djinns et d’hommes, tous ensemble. » أَجْمَعُ est l’un des sept, sans pronom.','«أَجْمَعُ» مِنَ الْأَلْفَاظِ السَّبْعَةِ.'),
  C26('tksort','18:33','','كِلْتَا',' الْجَنَّتَيْنِ آتَتْ أُكُلَهَا','tnon','« Les deux jardins donnèrent leur récolte. » Il ouvre la phrase et il est annexé à un nom : c’est un مُبْتَدَأٌ.','مُبْتَدَأٌ، مُضَافٌ إِلَى اسْمٍ ظَاهِرٍ.'),
  C26('tksort','2:29','خَلَقَ لَكُمْ مَا فِي الْأَرْضِ ','جَمِيعًا','','tnon','« Il a créé pour vous tout ce qui est sur la terre. » Il lui manque le pronom de rappel : c’est un حَالٌ.','حَالٌ، وَلَيْسَ فِيهِ ضَمِيرٌ.'),
  C26('tketat','12:93','وَأْتُونِي بِأَهْلِكُمْ ','أَجْمَعِينَ','','jarr','« … et amenez-moi toute votre famille. » Il renforce أَهْلِ, au جَرٌّ après بِـ. La même forme sert au نَصْبٌ : seul le mot renforcé te le dit.','تَوْكِيدٌ لِـ«أَهْلِ» الْمَجْرُورِ بِالْبَاءِ.'),
  C26('tketat','6:149','فَلَوْ شَاءَ لَهَدَاكُمْ ','أَجْمَعِينَ','','nasb','« Il vous aurait guidés tous. » Il renforce كُمْ, complément du verbe.','تَوْكِيدٌ لِلْكَافِ، وَهِيَ مَفْعُولٌ بِهِ.'),
  C26('tketat','20:56','وَلَقَدْ أَرَيْنَاهُ آيَاتِنَا ','كُلَّهَا','','nasb','« Nous lui avons montré tous Nos signes. » Ne te laisse pas tromper par la kasra de آيَاتِ : c’est son signe du نَصْبٌ.','تَوْكِيدٌ لِـ«آيَاتِ» الْمَنْصُوبِ بِالْكَسْرَةِ.'),
  C26('tketat','33:51','وَيَرْضَيْنَ بِمَا آتَيْتَهُنَّ ','كُلُّهُنَّ','','raf','« … et qu’elles soient toutes satisfaites. » Il renforce le sujet de يَرْضَيْنَ.','تَوْكِيدٌ لِلْفَاعِلِ فِي «يَرْضَيْنَ».'),
  C26('tketat','28:39','وَاسْتَكْبَرَ ','هُوَ',' وَجُنُودُهُ','raf','« Il s’enfla d’orgueil, lui et ses armées. » Un pronom figé, mais en position de رَفْعٌ, comme le sujet caché qu’il renforce.','فِي مَحَلِّ رَفْعٍ، تَوْكِيدٌ لِلْفَاعِلِ.'),
  T26('38:73',['فَسَجَدَ','الْمَلَائِكَةُ','كُلُّهُمْ','أَجْمَعُونَ'],3,'Deux mots renforcent الْمَلَائِكَةُ. Touche celui qui n’a <b>pas</b> de pronom.','الْمِسِ التَّوْكِيدَ الَّذِي <b>لَا ضَمِيرَ فِيهِ</b>.','أَجْمَعُونَ se passe de pronom. Son ن n’en est pas un : c’est celui du pluriel.','«أَجْمَعُونَ» لَا يَتَّصِلُ بِهِ ضَمِيرٌ.'),
  T26('10:99',['لَآمَنَ','مَنْ','فِي','الْأَرْضِ','كُلُّهُمْ','جَمِيعًا'],1,'Quel mot كُلُّهُمْ renforce-t-il ? Touche-le.','الْمِسِ الْمُؤَكَّدَ بِـ«كُلُّهُمْ».','« Tous ceux qui sont sur la terre auraient cru. » Qui, tous ? مَنْ, « ceux qui », sujet du verbe.','«كُلُّ» تَوْكِيدٌ لِـ«مَنْ».'),
  T26('33:51',['وَيَرْضَيْنَ','بِمَا','آتَيْتَهُنَّ','كُلُّهُنَّ'],0,'Quel mot contient le pronom que كُلُّهُنَّ renforce ? Touche-le.','الْمِسِ الْكَلِمَةَ الَّتِي فِيهَا الْمُؤَكَّدُ بِـ«كُلُّهُنَّ».','La ḍamma cherche un sujet : le ن de يَرْضَيْنَ. Le هُنَّ de آتَيْتَهُنَّ est complément.','الْمُؤَكَّدُ نُونُ النِّسْوَةِ فِي «يَرْضَيْنَ».'),
  T26('15:39',['لَأُزَيِّنَنَّ','لَهُمْ','فِي','الْأَرْضِ','وَلَأُغْوِيَنَّهُمْ','أَجْمَعِينَ'],5,'Touche le <b>تَوْكِيدٌ</b>.','الْمِسِ <b>التَّوْكِيدَ</b>.','« … et je les égarerai tous. » Il renforce هُمْ, « les », dans le verbe d’avant. (Un livre admet aussi un حَالٌ.)','تَوْكِيدٌ لِلضَّمِيرِ «هُمْ»، وَأَجَازَ بَعْضُهُمُ الْحَالَ.'),
  T26('21:54',['لَقَدْ','كُنْتُمْ','أَنْتُمْ','وَآبَاؤُكُمْ','فِي','ضَلَالٍ','مُبِينٍ'],2,'Touche le <b>تَوْكِيدٌ</b>.','الْمِسِ <b>التَّوْكِيدَ</b>.','« Vous étiez, vous et vos ancêtres, dans un égarement évident. » أَنْتُمْ insiste sur le « vous » de كُنْتُمْ.','«أَنْتُمْ» تَوْكِيدٌ لِاسْمِ «كَانَ».'),
  T26('16:35',['مَا','عَبَدْنَا','مِنْ','دُونِهِ','مِنْ','شَيْءٍ','نَحْنُ','وَلَا','آبَاؤُنَا'],1,'Quel mot contient le pronom que نَحْنُ renforce ? Touche-le.','الْمِسِ الْكَلِمَةَ الَّتِي فِيهَا الْمُؤَكَّدُ بِـ«نَحْنُ».','« Nous n’aurions rien adoré en dehors de Lui, ni nous ni nos ancêtres. » نَحْنُ renforce, de loin, le نَا sujet de عَبَدْنَا.','«نَحْنُ» تَوْكِيدٌ لِـ«نَا» فِي «عَبَدْنَا».'),
  S26('9:33',`Quelle est la formule de ${w26('كُلِّ')} dans ${w26('عَلَى الدِّينِ كُلِّهِ')} ?`,'مَا إِعْرَابُ «كُلِّ» فِي «عَلَى الدِّينِ كُلِّهِ»؟',
    [[phrase(U('tkd','jarr','kasra')),'',''],[phrase(U('mdf','jarr','kasra')),'',''],[phrase(U('tkd','nasb','fatha')),'','']],'Il renforce الدِّينِ, au جَرٌّ après عَلَى. Le مُضَافٌ إِلَيْهِ, ici, c’est le petit pronom ـهِ.','تَوْكِيدٌ لِـ«الدِّينِ» الْمَجْرُورِ.'),
  S26('86:17',`Dans ${w26('فَمَهِّلِ الْكَافِرِينَ أَمْهِلْهُمْ رُوَيْدًا')}, que renforce la phrase ${w26('أَمْهِلْهُمْ')} ?`,'مَاذَا تُؤَكِّدُ جُمْلَةُ «أَمْهِلْهُمْ» فِي «فَمَهِّلِ الْكَافِرِينَ أَمْهِلْهُمْ رُوَيْدًا»؟',
    [['جُمْلَةَ «مَهِّلِ الْكَافِرِينَ»','l’ordre qui précède',''],['«الْكَافِرِينَ» وَحْدَهَا','le nom seul',''],['«رُوَيْدًا»','le mot qui suit','']],'« Accorde un répit… accorde-leur un répit. » L’ordre entier est redit. Un renfort vient toujours après ce qu’il renforce.','أُعِيدَ مَعْنَى الْأَمْرِ لِلتَّوْكِيدِ.'),
  S26(null,`Complète : « J’ai vu le poète lui-même. » ${w26('رَأَيْتُ الشَّاعِرَ …')}`,'أَكْمِلْ: «رَأَيْتُ الشَّاعِرَ …».',
    [['نَفْسَهُ','',''],['نَفْسُهُ','',''],['نَفْسِهِ','','']],'الشَّاعِرَ est complément du verbe, au نَصْبٌ : نَفْسَ copie sa fatḥa.','تَوْكِيدٌ لِلْمَفْعُولِ بِهِ، مَنْصُوبٌ.'),
  S26(null,`Complète : « J’ai remercié les deux voisins, tous les deux. » ${w26('شَكَرْتُ الْجَارَيْنِ …')}`,'أَكْمِلْ: «شَكَرْتُ الْجَارَيْنِ …».',
    [['كِلَيْهِمَا','',''],['كِلَاهُمَا','',''],['كِلْتَيْهِمَا','','']],'Deux masculins, au نَصْبٌ : كِلَيْهِمَا, par le ي. كِلَاهُمَا est au رَفْعٌ, كِلْتَيْهِمَا est pour deux féminins.','مَنْصُوبٌ بِالْيَاءِ، وَالْمُؤَكَّدُ مُذَكَّرٌ.'),
  S26(null,'Lequel n’est <b>pas</b> l’un des sept mots du تَوْكِيدٌ ?','أَيُّ هَذِهِ لَيْسَ مِنْ أَلْفَاظِ التَّوْكِيدِ السَّبْعَةِ؟',
    [['بَعْضٌ','',''],['كُلٌّ','',''],['عَيْنٌ','',''],['كِلْتَا','','']],'بَعْضٌ, « une partie », est même le contraire de « tout ». Les sept : نَفْسٌ, عَيْنٌ, كِلَا, كِلْتَا, كُلٌّ, جَمِيعٌ, أَجْمَعُ.','السَّبْعَةُ: النَّفْسُ وَالْعَيْنُ وَكِلَا وَكِلْتَا وَكُلٌّ وَجَمِيعٌ وَأَجْمَعُ.'),
  S26(null,`Dans ${w26('وَصَلَ وَصَلَ الْقِطَارُ')}, qu’est le second verbe ?`,'مَا الْفِعْلُ الثَّانِي فِي «وَصَلَ وَصَلَ الْقِطَارُ»؟',
    [['تَوْكِيدٌ لَفْظِيٌّ','une répétition qui renforce',''],['تَوْكِيدٌ مَعْنَوِيٌّ','l’un des sept mots',''],['خَبَرٌ','ce qu’on dit du train','']],'« Il est arrivé, arrivé, le train ! » On répète aussi un verbe pour insister.','يَقَعُ التَّوْكِيدُ اللَّفْظِيُّ فِي الْفِعْلِ كَمَا يَقَعُ فِي الِاسْمِ.')
];
L26.ui.quiz = newQuiz(L26.Q.length);

/* ---------- 6. Fiche ---------- */
/* Exemple d'école : référence null, affichée « Hors Coran » */
const FT = (head, rows) => `<div class="tbl-wrap"><table>
    <thead><tr>${head.map(h=>`<th>${T(...h)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(r=>`<tr class="${r[0]}"><td class="fam">${ar(r[1])}</td><td>${T(r[2],r[3])}</td><td>${ar(r[4][0])} ${r[4][1] ? `<small>${AN(r[4][1])}</small>` : refTag(null)}</td></tr>`).join('')}</tbody>
  </table></div>`;
L26.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="card"><p style="margin:0">${T(`<b>Le تَوْكِيدٌ est un suiveur qui insiste sur le mot d’avant</b> et en copie l’état. Il est ${ar('لَفْظِيٌّ')} quand on répète le mot, ${ar('مَعْنَوِيٌّ')} quand on ajoute l’un des sept mots.`,'<b>التَّوْكِيدُ</b> تَابِعٌ يُقَوِّي مَا قَبْلَهُ وَيَأْخُذُ إِعْرَابَهُ. وَهُوَ <b>لَفْظِيٌّ</b> بِتَكْرَارِ اللَّفْظِ، وَ<b>مَعْنَوِيٌّ</b> بِسَبْعَةِ أَلْفَاظٍ.')}</p></div>
  <p class="step-label">${T('Les outils','الْأَلْفَاظُ')}</p>
  ${FT([['Mot','اللَّفْظُ'],['Il dit','الْمَعْنَى'],['Exemple','الْمِثَالُ']],[
    ['ism','نَفْسٌ، عَيْنٌ','lui-même','ذَاتُهُ لَا غَيْرُهُ',['الْقَاضِي نَفْسُهُ',null]],
    ['nak','كِلَا، كِلْتَا','tous les deux','الِاثْنَانِ مَعًا',['الْأُخْتَانِ كِلْتَاهُمَا',null]],
    ['mar','كُلٌّ، جَمِيعٌ','tout, tous','الشُّمُولُ',['الْأَسْمَاءَ كُلَّهَا','2:31']],
    ['harf','أَجْمَعُ','tous, sans exception','الشُّمُولُ، بِلَا ضَمِيرٍ',['كُلُّهُمْ أَجْمَعُونَ','15:30']],
    ['oth','اللَّفْظُ نَفْسُهُ','on répète','التَّكْرَارُ',['هَيْهَاتَ هَيْهَاتَ','23:36']]])}
  <p class="step-label">${T('Il copie l’état','يَتْبَعُ مَا قَبْلَهُ')}</p>
  ${FT([['État','الْحُكْمُ'],['Le mot renforcé est…','الْمُؤَكَّدُ'],['Exemple','الْمِثَالُ']],[
    ['raf','رَفْعٌ','remplaçant du sujet','نَائِبُ فَاعِلٍ',['الْأَمْرُ كُلُّهُ','11:123']],
    ['nasb','نَصْبٌ','complément du verbe','مَفْعُولٌ بِهِ',['الْأَزْوَاجَ كُلَّهَا','36:36']],
    ['jarr','جَرٌّ','après une particule','مَجْرُورٌ بِالْحَرْفِ',['عَلَى الدِّينِ كُلِّهِ','9:33']]])}
  <div class="note">${T(`Trois pièges. <b>1.</b> ${ar('كُلٌّ')} peut avoir un autre rôle : ${ar('كُلُّ مَنْ عَلَيْهَا فَانٍ')} (55:26). <b>2.</b> ${ar('جَمِيعًا')}, sans pronom, est un ${ar('حَالٌ')} (2:29). <b>3.</b> Le mot renforcé peut être un pronom, même caché : ${ar('اسْكُنْ أَنْتَ')} (2:35).`,
                         'اِنْتَبِهْ: <b>١.</b> قَدْ تَقَعُ «كُلٌّ» فِي مَوْقِعٍ آخَرَ: «كُلُّ مَنْ عَلَيْهَا فَانٍ». <b>٢.</b> «جَمِيعًا» بِلَا ضَمِيرٍ حَالٌ. <b>٣.</b> قَدْ يَكُونُ الْمُؤَكَّدُ ضَمِيرًا مُسْتَتِرًا: «اسْكُنْ أَنْتَ».')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Repère le mot qui insiste, suis son pronom jusqu’au mot renforcé, puis copie son état.',
        'عَيِّنِ التَّوْكِيدَ، ثُمَّ الْمُؤَكَّدَ الَّذِي يَعُودُ عَلَيْهِ الضَّمِيرُ، ثُمَّ أَعْطِهِ إِعْرَابَهُ.')}
  </div>
  ${finishBlock(L26)}
  ${nextBlock(26)}`;

registerLesson(L26);
})();
