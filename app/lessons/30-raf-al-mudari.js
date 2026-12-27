/* lessons/30-raf-al-mudari.js
   Leçon 30 — رَفْعُ الْمُضَارِعِ (livre p. 34 · PDF p. 61, avec le court paragraphe qui ouvre la quatrième partie, p. 33)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre donne : la règle (ni outil du نَصْبٌ ni outil du جَزْمٌ devant le verbe) et trois exemples (verbe en tête, après un مُبْتَدَأٌ, après le nom de إِنَّ).
   La liste des mots sans effet, les verbes figés, les pièges et le bilan des trois états sont des ajouts, signalés à
   l'élève ; les signes reprennent la leçon 5. */
(function(){
const L30 = { id:'l30', idx:29, title:{fr:'Le verbe au رَفْعٌ', ar:'رَفْعُ الْمُضَارِعِ'}, titleAr:'رَفْعُ الْمُضَارِعِ',
  labName:{fr:'L’atelier', ar:'الْمُخْتَبَرُ'},
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{m:0, k:0, w:0, x:0, n:0, bad:null, sk:{}, st:{}, la:{}} } };
const {Q, U, X, phrase, line, CARDS} = IRAB;

/* Raccourcis. VR verbe au رَفْعٌ ; VF verbe figé, en position de رَفْعٌ ; V autre verbe ; FX son sujet, MX son complément (pronoms) ;
   J particule du جَرٌّ ; MJ, PR : nom, pronom après elle ; MD, MDX : nom, pronom second d'une annexion ; H autre particule ; O autre mot. */
const as = (c, o) => Object.assign({}, o, {c});
const V = o => as('fiil', o), VR = (g, r='mud') => as('vraf', U(r,'raf',g)), VF = (b, r='mud') => as('vraf', X(r,'raf',b));
const O = o => as('reste', o), H = b => O(Q('harf', b));
const FX = b => O(X('fail','raf',b)), MX = b => O(X('maf','nasb',b));
const J = b => as('hj', Q('harf', b)), MJ = g => O(U('majr','jarr',g)), PR = b => O(X('pron','jarr',b));
const MD = g => O(U('mdf','jarr',g)), MDX = b => O(X('mdf','jarr',b));

/* ---------- 1. Carte ---------- */
L30.schema = {
  h1:{fr:'La carte : le verbe au رَفْعٌ', ar:'الْخَرِيطَةُ: رَفْعُ الْمُضَارِعِ'},
  prof:{fr:'La règle la plus courte du livre : <b>ni outil du نَصْبٌ, ni outil du جَزْمٌ</b> devant le verbe ? Il est au <b>رَفْعٌ</b>. C’est son état de départ.',
        ar:'<b>يُرْفَعُ الْمُضَارِعُ</b> إِذَا لَمْ يَسْبِقْهُ نَاصِبٌ وَلَا جَازِمٌ، وَهُوَ حَالُهُ الْأَصْلِيَّةُ.'}
};
L30.tree = N('رَفْعُ الْمُضَارِعِ','le verbe au رَفْعٌ','raf',I('Rien ne le met au نَصْبٌ ni au جَزْمٌ : il reste au رَفْعٌ.','يُرْفَعُ إِذَا خَلَا مِنَ النَّاصِبِ وَالْجَازِمِ.'),null,[
  N('أَيْنَ نَجِدُهُ؟','où le trouver ?','nak',I('Il peut ouvrir la phrase, ou venir après un nom.','يَأْتِي فِي أَوَّلِ الْكَلَامِ، وَبَعْدَ الِاسْمِ.'),null,[
    N('أَوَّلُ الْكَلَامِ','au début',null,I('Aucun mot devant lui.','لَا شَيْءَ قَبْلَهُ.'),[['يَغْفِرُ لِمَنْ يَشَاءُ','48:14']]),
    N('بَعْدَ الْمُبْتَدَإِ','après un مُبْتَدَأٌ',null,I('Le verbe et son sujet disent quelque chose de ce nom.','جُمْلَتُهُ خَبَرٌ.'),[['وَاللَّهُ يَدْعُو','10:25']]),
    N('بَعْدَ اسْمِ إِنَّ','après le nom de إِنَّ',null,I('إِنَّ agit sur le nom, pas sur le verbe.','«إِنَّ» تَعْمَلُ فِي الِاسْمِ لَا فِي الْفِعْلِ.'),[['إِنَّ الْإِنْسَانَ لَيَطْغَىٰ','96:6']]),
    N('بَعْدَ الْمَوْصُولِ','après « celui qui »',null,I('Après الَّذِي, مَنْ, مَا…','بَعْدَ الَّذِي وَأَخَوَاتِهِ.'),[['الَّذِي يَنْهَىٰ','96:9']])
  ]),
  N('مَا لَا يُؤَثِّرُ','les mots sans effet','oth',I('Ils sont devant le verbe, mais ne changent pas sa fin.','تَسْبِقُ الْفِعْلَ وَلَا تُغَيِّرُ آخِرَهُ.'),null,[
    N('السِّينُ وَسَوْفَ','le futur',null,I('سَـ se colle au verbe, سَوْفَ s’en sépare.','لِلْمُسْتَقْبَلِ.'),[['سَيَعْلَمُونَ','78:4']]),
    N('قَدْ','certes, parfois',null,I('Elle affirme, ou dit « il arrive que ».','لِلتَّحْقِيقِ أَوِ التَّقْلِيلِ.'),[['قَدْ نَرَىٰ','2:144']]),
    N('لَا وَمَا','ne… pas',null,I('Quand elles nient sans interdire.','إِذَا كَانَتَا لِلنَّفْيِ.'),[['لَا أَعْبُدُ','109:2']]),
    N('هَلْ وَالْهَمْزَةُ','est-ce que… ?',null,I('Elles posent une question.','لِلِاسْتِفْهَامِ.'),[['هَلْ يَسْتَوِي','39:9']]),
    N('لَوْ وَإِذَا','si, quand',null,I('Une condition, mais sans جَزْمٌ.','لِلشَّرْطِ بِلَا جَزْمٍ.'),[['لَوْ نَشَاءُ','56:65']])
  ]),
  N('الْعَلَامَةُ','le signe','zah',I('Déjà vu à la leçon 5 : regarde la fin du verbe.','اُنْظُرْ إِلَى آخِرِ الْفِعْلِ.'),null,[
    N('الضَّمَّةُ','une ḍamma',null,I('Le signe ordinaire.','فِي الْأَصْلِ.'),[['لَا أَعْبُدُ','109:2']]),
    N('الضَّمَّةُ الْمُقَدَّرَةُ','une ḍamma supposée',null,I('Le verbe finit par ا, و ou ي : elle ne s’entend pas.','فِي الْفِعْلِ الْمُعْتَلِّ الْآخِرِ.'),[['الَّذِي يَنْهَىٰ','96:9']]),
    N('ثُبُوتُ النُّونِ','le ن qui reste',null,I('Pour les verbes en ـُونَ, ـَانِ, ـِينَ.','فِي الْأَفْعَالِ الْخَمْسَةِ.'),[['يَسْجُدَانِ','55:6']])
  ]),
  N('الْمُضَارِعُ الْمَبْنِيُّ','le verbe figé','mab',I('Deux ن le figent : on dit « en position de رَفْعٌ ».','يُبْنَى مَعَ نُونَيْنِ، وَهُوَ فِي مَحَلِّ رَفْعٍ.'),null,[
    N('نُونُ النِّسْوَةِ','le ن de « elles »',null,I('Figé sur le sukûn.','يُبْنَى عَلَى السُّكُونِ.'),[['يَتَرَبَّصْنَ','2:228']]),
    N('نُونُ التَّوْكِيدِ','le ن d’insistance',null,I('Figé sur la fatḥa.','يُبْنَى عَلَى الْفَتْحِ.'),[['لَيُنْبَذَنَّ','104:4']])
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
L30.prof = [
  () => `${K2()}
    <h1>${T('Rien devant : la fin ne bouge pas','مَتَى يُرْفَعُ الْمُضَارِعُ؟')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Le même verbe, deux fois dans un verset. D’abord après <b>لَمْ</b> : le ن tombe, جَزْمٌ. Puis sans outil devant lui : ḍamma, il est au <b>رَفْعٌ</b>.','فِعْلٌ وَاحِدٌ فِي مَوْضِعَيْنِ: «يَعْلَمُوا» سَبَقَتْهُ <b>لَمْ</b> فَجُزِمَ، وَ«يَعْلَمُ» لَمْ يَسْبِقْهُ نَاصِبٌ وَلَا جَازِمٌ <b>فَرُفِعَ</b>.')}</p>
    </div>
    ${SENT([['أَلَمْ','9:78','harf','جَازِمٌ'],['يَعْلَمُوا','9:78','jazm','مَجْزُومٌ'],['أَنَّ','9:78','oth','حَرْفٌ'],['اللَّهَ','9:78','oth','اسْمُ أَنَّ'],['يَعْلَمُ','9:78','raf','مَرْفُوعٌ'],['سِرَّهُمْ','9:78','oth','مَفْعُولٌ بِهِ']],'Ne savent-ils pas qu’Allah connaît leur secret… ?')}
    <p class="step-label">${T('La règle','الْقَاعِدَةُ')}</p>
    <div class="card">
      <p style="margin:0 0 8px">${T(`<b>Un outil du ${ar('نَصْبٌ')} devant lui :</b> ${ar('نَصْبٌ')} (leçon 28).`,'<b>سَبَقَهُ نَاصِبٌ:</b> مَنْصُوبٌ (الدَّرْسُ ٢٨).')}</p>
      <p style="margin:0 0 8px">${T(`<b>Un outil du ${ar('جَزْمٌ')} devant lui :</b> ${ar('جَزْمٌ')} (leçon 29).`,'<b>سَبَقَهُ جَازِمٌ:</b> مَجْزُومٌ (الدَّرْسُ ٢٩).')}</p>
      <p style="margin:0">${T(`<b>Ni l’un ni l’autre :</b> ${ar('رَفْعٌ')}. C’est la leçon du jour.`,'<b>لَمْ يَسْبِقْهُ أَحَدُهُمَا:</b> مَرْفُوعٌ، وَهُوَ دَرْسُ الْيَوْمِ.')}</p>
    </div>
    <div class="note">${T('Tu n’as donc aucune nouvelle liste à apprendre : si tu connais les outils des leçons 28 et 29, tu reconnais le رَفْعٌ à leur absence.','لَا قَائِمَةَ جَدِيدَةً هُنَا: مَنْ عَرَفَ النَّوَاصِبَ وَالْجَوَازِمَ عَرَفَ الْمَرْفُوعَ بِخُلُوِّهِ مِنْهَا.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Au début, ou après un nom','مَوَاضِعُ الْمُضَارِعِ الْمَرْفُوعِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('« Rien devant » veut dire : aucun <b>outil</b> du نَصْبٌ ou du جَزْمٌ. Un nom peut très bien passer avant le verbe : il ne change pas sa fin.','الْمُرَادُ خُلُوُّهُ مِنَ <b>النَّاصِبِ وَالْجَازِمِ</b>، وَقَدْ يَسْبِقُهُ اسْمٌ فَلَا يُغَيِّرُ آخِرَهُ.')}</p>
    </div>
    ${ROWS([['raf',['يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ','2:185'],'أَوَّلُ الْكَلَامِ',{fr:'« Allah <b>veut</b> pour vous la facilité. » Le verbe ouvre la phrase.',ar:'الْفِعْلُ فِي أَوَّلِ الْجُمْلَةِ.'}],
            ['raf',['وَاللَّهُ يَدْعُو إِلَىٰ دَارِ السَّلَامِ','10:25'],'بَعْدَ الْمُبْتَدَإِ',{fr:'« Allah <b>appelle</b> à la demeure de la paix. » Le nom est un مُبْتَدَأٌ, la phrase du verbe est son خَبَرٌ (leçon 9).',ar:'الْجُمْلَةُ الْفِعْلِيَّةُ خَبَرٌ.'}],
            ['raf',['إِنَّ هَٰذَا الْقُرْآنَ يَهْدِي لِلَّتِي هِيَ أَقْوَمُ','17:9'],'بَعْدَ اسْمِ إِنَّ',{fr:'« Ce Coran <b>guide</b> vers ce qu’il y a de plus droit. » إِنَّ met le <b>nom</b> au نَصْبٌ, jamais le verbe.',ar:'«إِنَّ» تَنْصِبُ الِاسْمَ، وَلَا تَعْمَلُ فِي الْمُضَارِعِ.'}],
            ['raf',['أَرَأَيْتَ الَّذِي يَنْهَىٰ','96:9'],'بَعْدَ الْمَوْصُولِ',{fr:'« As-tu vu celui qui <b>interdit</b>… ? » Le verbe complète الَّذِي.',ar:'الْجُمْلَةُ صِلَةُ الْمَوْصُولِ.'}]])}
    <div class="note">${T(`Ne confonds pas ${ar('أَنْ')} et ${ar('أَنَّ')}. ${ar('أَنْ')} touche un verbe et le met au ${ar('نَصْبٌ')}. ${ar('أَنَّ')} touche un nom, et le verbe qui vient ensuite reste au ${ar('رَفْعٌ')} : regarde le verset de l’écran 1.`,'لَا تَخْلِطْ بَيْنَ «أَنْ» الَّتِي تَنْصِبُ الْمُضَارِعَ وَ«أَنَّ» الَّتِي تَنْصِبُ الِاسْمَ.')} ${T('Les trois premiers cas viennent du livre, le quatrième est ajouté.','وَالْمَوْضِعُ الرَّابِعُ زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Devant le verbe, mais sans effet','حُرُوفٌ لَا تُغَيِّرُ الْمُضَارِعَ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Beaucoup de petits mots passent devant le verbe <b>sans toucher à sa fin</b>. Ils changent le sens, pas l’état.','حُرُوفٌ كَثِيرَةٌ تَسْبِقُ الْمُضَارِعَ وَتُغَيِّرُ <b>مَعْنَاهُ</b>، وَلَا تُغَيِّرُ <b>آخِرَهُ</b>.')}</p>
    </div>
    ${ROWS([['fiil',['كَلَّا سَيَعْلَمُونَ','78:4'],'السِّينُ',{fr:'« Non ! Ils <b>sauront</b>. » سَـ annonce le futur. سَوْفَ fait de même.',ar:'لِلْمُسْتَقْبَلِ، وَمِثْلُهَا «سَوْفَ».'}],
            ['zah',['قَدْ نَرَىٰ تَقَلُّبَ وَجْهِكَ فِي السَّمَاءِ','2:144'],'قَدْ',{fr:'« <b>Certes</b>, Nous voyons ton visage se tourner vers le ciel. »',ar:'هِيَ هُنَا لِلتَّحْقِيقِ.'}],
            ['mar',['لَا أَعْبُدُ مَا تَعْبُدُونَ','109:2'],'لَا النَّافِيَةُ',{fr:'« Je <b>n’</b>adore <b>pas</b> ce que vous adorez. » Ce لَا informe, il n’interdit pas.',ar:'تَنْفِي وَلَا تَنْهَى، فَلَا تَجْزِمُ.'}],
            ['mar',['وَمَا يَشْعُرُونَ','2:9'],'مَا النَّافِيَةُ',{fr:'« … et ils <b>ne</b> s’en rendent <b>pas</b> compte. » Le ن reste.',ar:'النُّونُ ثَابِتَةٌ.'}],
            ['nak',['هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ','39:9'],'هَلْ',{fr:'« Sont-ils égaux, ceux qui savent et ceux qui ne savent pas ? » Trois verbes, trois رَفْعٌ.',ar:'ثَلَاثَةُ أَفْعَالٍ مَرْفُوعَةٍ.'}],
            ['nak',['أَتَعْجَبِينَ مِنْ أَمْرِ اللَّهِ','11:73'],'الْهَمْزَةُ',{fr:'« T’étonnes-tu de l’ordre d’Allah ? » On parle à une femme : ـِينَ, et le ن reste.',ar:'الْخِطَابُ لِلْمُؤَنَّثَةِ، وَالنُّونُ ثَابِتَةٌ.'}]])}
    <div class="note">${T('Le livre donne la règle. Cette liste est ajoutée, pour t’éviter de chercher un outil là où il n’y en a pas.','الْقَاعِدَةُ مِنَ الْكِتَابِ، وَهَذِهِ الْأَمْثِلَةُ زِيَادَةٌ عَلَيْهِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Des conditions sans جَزْمٌ','شَرْطٌ بِلَا جَزْمٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('À la leçon 29, « si » coupait la fin du verbe. Mais <b>لَوْ</b> et <b>إِذَا</b> ne sont pas dans la liste : après eux, le verbe garde son رَفْعٌ.','لَيْسَتْ كُلُّ أَدَوَاتِ الشَّرْطِ جَازِمَةً: <b>لَوْ</b> وَ<b>إِذَا</b> لَا تَجْزِمَانِ، فَيَبْقَى الْمُضَارِعُ مَرْفُوعًا.')}</p>
    </div>
    ${ROWS([['raf',['لَوْ نَشَاءُ لَجَعَلْنَاهُ حُطَامًا','56:65'],'لَوْ',{fr:'« <b>Si</b> Nous voulions, Nous en ferions des débris. » Une ḍamma. Avec إِنْ, on lirait نَشَأْ (34:9).',ar:'مَرْفُوعٌ، وَلَوْ كَانَتْ «إِنْ» لَقِيلَ: «نَشَأْ».'}],
            ['raf',['إِذَا تُتْلَىٰ عَلَيْهِ آيَاتُنَا','83:13'],'إِذَا',{fr:'« <b>Quand</b> Nos versets lui sont récités… » L’alif final est resté : pas de جَزْمٌ.',ar:'ثَبَتَتِ الْأَلِفُ، فَالْفِعْلُ مَرْفُوعٌ.'}]])}
    <p class="step-label">${T('مَنْ peut vouloir dire « celui qui »','«مَنْ» قَدْ تَكُونُ مَوْصُولَةً')}</p>
    ${ROWS([['raf',['يَغْفِرُ لِمَنْ يَشَاءُ وَيُعَذِّبُ مَنْ يَشَاءُ','48:14'],'مَنِ الْمَوْصُولَةُ',{fr:'« Il pardonne à <b>qui</b> Il veut et châtie <b>qui</b> Il veut. » Pas de condition ici. Quatre verbes, quatre ḍamma.',ar:'لَا شَرْطَ هُنَا، وَالْأَفْعَالُ الْأَرْبَعَةُ مَرْفُوعَةٌ.'}]])}
    <div class="note">${T('En poésie, إِذَا donne parfois le جَزْمٌ. Dans la prose, non. Cet écran complète le livre.','قَدْ تَجْزِمُ «إِذَا» فِي الشِّعْرِ. وَهَذَا كُلُّهُ زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Quel signe à la fin ?','عَلَامَةُ رَفْعِ الْمُضَارِعِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Trois fins possibles, comme à la leçon 5 : une <b>ḍamma</b> qu’on entend, une ḍamma <b>supposée</b>, ou un <b>ن qui reste</b>.','ثَلَاثُ عَلَامَاتٍ: <b>ضَمَّةٌ ظَاهِرَةٌ</b>، وَ<b>ضَمَّةٌ مُقَدَّرَةٌ</b>، وَ<b>ثُبُوتُ النُّونِ</b>.')}</p>
    </div>
    ${ROWS([['zah',['إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ','1:5'],'الضَّمَّةُ',{fr:'« C’est Toi que nous adorons, et c’est Toi dont nous demandons l’aide. »',ar:'آخِرُهُمَا حَرْفٌ صَحِيحٌ.'}]])}
    <p class="step-label">${T('Le verbe finit par une lettre faible','الْمُعْتَلُّ الْآخِرِ')}</p>
    ${ROWS([['muq',['كَلَّا إِنَّ الْإِنْسَانَ لَيَطْغَىٰ','96:6'],'عَلَى الْأَلِفِ',{fr:'« Non ! L’homme dépasse vraiment les limites. » Un alif ne porte jamais de voyelle.',ar:'لِلتَّعَذُّرِ.'}],
            ['muq',['يَمْحُو اللَّهُ مَا يَشَاءُ','13:39'],'عَلَى الْوَاوِ',{fr:'« Allah efface ce qu’Il veut. » La ḍamma serait lourde sur le و.',ar:'لِلثِّقَلِ.'}],
            ['muq',['وَلَسَوْفَ يُعْطِيكَ رَبُّكَ','93:5'],'عَلَى الْيَاءِ',{fr:'« Ton Seigneur te donnera. » Lourde aussi sur le ي.',ar:'لِلثِّقَلِ.'}]])}
    <p class="step-label">${T('Les cinq verbes : le ن reste','الْأَفْعَالُ الْخَمْسَةُ')}</p>
    ${ROWS([['far',['يَعْلَمُونَ مَا تَفْعَلُونَ','82:12'],'ـُونَ',{fr:'« Ils savent ce que vous faites. »',ar:'مَعَ وَاوِ الْجَمَاعَةِ.'}],
            ['far',['وَالنَّجْمُ وَالشَّجَرُ يَسْجُدَانِ','55:6'],'ـَانِ',{fr:'« L’herbe et les arbres se prosternent. »',ar:'مَعَ أَلِفِ الِاثْنَيْنِ.'}],
            ['far',['فَانْظُرِي مَاذَا تَأْمُرِينَ','27:33'],'ـِينَ',{fr:'« Vois donc ce que tu ordonnes. » On parle à une femme.',ar:'مَعَ يَاءِ الْمُخَاطَبَةِ.'}]])}
    <div class="note">${T('Rappel utile : au نَصْبٌ, la fatḥa s’entend sur و et ي. Au جَزْمٌ, la lettre tombe. Au رَفْعٌ, la lettre reste, sans voyelle.','فِي الْوَاوِ وَالْيَاءِ: تَظْهَرُ الْفَتْحَةُ نَصْبًا، وَيُحْذَفُ الْحَرْفُ جَزْمًا، وَيَثْبُتُ سَاكِنًا رَفْعًا.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Trois ن à ne pas confondre','ثَلَاثُ نُونَاتٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Un ن à la fin du verbe n’est pas toujours le signe du رَفْعٌ. Deux autres ن <b>figent</b> le verbe : on dit alors « en position de رَفْعٌ ».','لَيْسَتْ كُلُّ نُونٍ عَلَامَةَ رَفْعٍ: نُونُ النِّسْوَةِ وَنُونُ التَّوْكِيدِ <b>يُبْنَى</b> مَعَهُمَا الْفِعْلُ، فَيَكُونُ فِي مَحَلِّ رَفْعٍ.')}</p>
    </div>
    ${ROWS([['far',['الَّذِينَ هُمْ يُرَاءُونَ','107:6'],'نُونُ الرَّفْعِ',{fr:'« Ceux qui se font voir. » Ce ن est le <b>signe</b>. Il tombe après لَنْ ou لَمْ.',ar:'هِيَ عَلَامَةُ الرَّفْعِ، وَتُحْذَفُ مَعَ النَّاصِبِ وَالْجَازِمِ.'}],
            ['mab',['وَالْمُطَلَّقَاتُ يَتَرَبَّصْنَ بِأَنْفُسِهِنَّ','2:228'],'نُونُ النِّسْوَةِ',{fr:'« Les femmes divorcées observent une attente. » Ce ن veut dire <b>« elles »</b> : c’est le sujet, il ne tombe jamais.',ar:'هِيَ الْفَاعِلُ، وَلَا تُحْذَفُ، وَالْفِعْلُ مَبْنِيٌّ عَلَى السُّكُونِ.'}],
            ['nak',['كَلَّا لَيُنْبَذَنَّ فِي الْحُطَمَةِ','104:4'],'نُونُ التَّوْكِيدِ',{fr:'« Non ! Il sera certes jeté dans la Ḥuṭama. » Ce نَّ <b>insiste</b>.',ar:'لِلتَّوْكِيدِ، وَالْفِعْلُ مَبْنِيٌّ عَلَى الْفَتْحِ.'}]])}
    <p class="step-label">${T('Le cas le plus trompeur','أَشَدُّهَا اشْتِبَاهًا')}</p>
    ${ROWS([['mab',['إِلَّا أَنْ يَعْفُونَ أَوْ يَعْفُوَ الَّذِي بِيَدِهِ عُقْدَةُ النِّكَاحِ','2:237'],'هُنَّ يَعْفُونَ',{fr:'« … sauf si <b>elles</b> y renoncent, ou si renonce celui qui tient le lien du mariage. » Après أَنْ, le ن est resté : c’est « elles ». Le و appartient au verbe عَفَا.',ar:'بَقِيَتِ النُّونُ بَعْدَ «أَنْ» لِأَنَّهَا نُونُ النِّسْوَةِ، وَالْوَاوُ مِنْ أَصْلِ الْفِعْلِ.'}]])}
    <div class="note">${T('Le ن d’insistance ne fige le verbe que s’il le touche. S’il en est séparé par le pronom, même tombé, le verbe reste déclinable : لَتَرَوُنَّ (102:6). Tu verras cela plus tard. Cet écran complète le livre, à partir de la leçon 3.','لَا يُبْنَى الْفِعْلُ مَعَ نُونِ التَّوْكِيدِ إِلَّا إِذَا بَاشَرَتْهُ، وَأَمَّا نَحْوُ «لَتَرَوُنَّ» (١٠٢:٦) فَمُعْرَبٌ. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Quatre pièges','تَنْبِيهَاتٌ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Le رَفْعٌ est simple, mais le Coran te réserve quelques surprises. Cherche toujours <b>quel verbe</b> l’outil vise.','الرَّفْعُ سَهْلٌ، وَلَكِنِ انْتَبِهْ: <b>فِي أَيِّ فِعْلٍ</b> تَعْمَلُ الْأَدَاةُ؟')}</p>
    </div>
    ${ROWS([['raf',['أَلَمْ يَعْلَمْ بِأَنَّ اللَّهَ يَرَىٰ','96:14'],'فِعْلَانِ',{fr:'<b>1. L’outil est loin.</b> « Ne sait-il pas qu’Allah voit ? » لَمْ agit sur يَعْلَمْ seulement. يَرَىٰ est au رَفْعٌ.',ar:'«لَمْ» تَجْزِمُ «يَعْلَمْ» وَحْدَهُ.'}],
            ['raf',['وَيُذْهِبْ غَيْظَ قُلُوبِهِمْ وَيَتُوبُ اللَّهُ عَلَىٰ مَنْ يَشَاءُ','9:15'],'وَاوُ الِاسْتِئْنَافِ',{fr:'<b>2. Un وَ qui recommence.</b> « Il ôtera la colère de leurs cœurs. Et Allah accueille le repentir de qui Il veut. » Le premier verbe suit un جَزْمٌ du verset 14. Le second ouvre une nouvelle phrase : ḍamma.',ar:'«يُذْهِبْ» مَعْطُوفٌ عَلَى مَجْزُومٍ، وَ«يَتُوبُ» مُسْتَأْنَفٌ فَهُوَ مَرْفُوعٌ.'}],
            ['muq',['وَاللَّيْلِ إِذَا يَسْرِ','89:4'],'يَسْرِي',{fr:'<b>3. Un ي qui n’est pas écrit.</b> « Par la nuit quand elle s’en va ! » Aucun outil du جَزْمٌ : c’est يَسْرِي, au رَفْعٌ. Le ي est omis pour la rime des versets.',ar:'لَيْسَ مَجْزُومًا: حُذِفَتِ الْيَاءُ لِمُنَاسَبَةِ الْفَوَاصِلِ.'}],
            ['muq',['سَنُقْرِئُكَ فَلَا تَنْسَىٰ','87:6'],'لَا النَّافِيَةُ',{fr:'<b>4. Un لَا qui promet.</b> « Nous te ferons réciter, et tu n’oublieras pas. » L’alif est resté : لَا nie. Quelques-uns y voient une interdiction ; la plupart des livres disent رَفْعٌ.',ar:'ثَبَتَتِ الْأَلِفُ، فَ«لَا» نَافِيَةٌ عِنْدَ الْأَكْثَرِ، وَقِيلَ: نَاهِيَةٌ.'}]])}
    <div class="note">${T('Ces quatre remarques complètent le livre.','وَهَذِهِ التَّنْبِيهَاتُ زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Un verbe, trois états','الْفِعْلُ فِي أَحْكَامِهِ الثَّلَاثَةِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Tu as maintenant tout le module. Le même verbe, « vous faites », dans ses <b>trois états</b>.','اِكْتَمَلَ الْبَابُ. وَهَذَا فِعْلٌ وَاحِدٌ فِي <b>أَحْكَامِهِ الثَّلَاثَةِ</b>.')}</p>
    </div>
    ${CARDS([['تَفْعَلُونَ','82:12',VR('nun')],['تَفْعَلُوا','2:24',as('vnas',U('mud','nasb','nonun'))],['تَفْعَلُوا','2:24',as('vjaz',U('mud','jazm','nonun'))]])}
    <p class="small">${T(`Le verset 2:24 contient les deux derniers : ${ar('فَإِنْ لَمْ تَفْعَلُوا وَلَنْ تَفْعَلُوا')}, « si vous ne le faites pas, et vous ne le ferez pas ». La forme est la même : seul l’outil les distingue.`,'فِي ٢:٢٤: «فَإِنْ لَمْ تَفْعَلُوا وَلَنْ تَفْعَلُوا». الصُّورَةُ وَاحِدَةٌ، وَالْأَدَاةُ هِيَ الَّتِي تُمَيِّزُ.')}</p>
    <p class="step-label">${T('La méthode','الطَّرِيقَةُ')}</p>
    <div class="card">
      <p style="margin:0 0 8px">${T('<b>1. Le verbe est-il figé ?</b> Cherche le ن de « elles » ou celui de l’insistance.','<b>١. أَهُوَ مَبْنِيٌّ؟</b> اُنْظُرْ: أَفِيهِ نُونُ النِّسْوَةِ أَوْ نُونُ التَّوْكِيدِ؟')}</p>
      <p style="margin:0 0 8px">${T('<b>2. Y a-t-il un outil</b> du نَصْبٌ ou du جَزْمٌ qui vise ce verbe ?','<b>٢. أَسَبَقَهُ نَاصِبٌ أَوْ جَازِمٌ</b> يَعْمَلُ فِيهِ؟')}</p>
      <p style="margin:0">${T('<b>3. Aucun ?</b> Il est au رَفْعٌ. Donne le signe : ḍamma, ḍamma supposée, ou ن qui reste.','<b>٣. إِنْ لَمْ يَكُنْ</b> فَهُوَ مَرْفُوعٌ، فَاذْكُرْ عَلَامَتَهُ.')}</p>
    </div>${REPLAY()}`
];

/* ---------- 3. Laboratoire ----------
   Atelier 1, phrases d'école : p = nom placé devant, b = outil à enlever, x = verbe avec l'outil, e = suite, f = trois formes, g = la bonne, s = son signe.
   Atelier 2, versets : p = place du verbe au رَفْعٌ, s = son signe.
   Atelier 3 (duoOrder inverse l'affichage une fois sur deux) : z = passage au رَفْعٌ, o = l'autre, r = son état ; fr et arr suivent l'ordre affiché. */
const FORM = [
  {p:'', b:'لَنْ', x:'يَنَامَ', e:'الطِّفْلُ', f:['يَنَامَ','يَنَامُ','يَنَمْ'], g:1, s:'rdam', go:'L’enfant dort.', fr:'Sans لَنْ, la ḍamma revient.', arr:'عَادَتِ الضَّمَّةُ بَعْدَ حَذْفِ «لَنْ».'},
  {p:'الْجِيرَانُ', b:'لَمْ', x:'يُسَافِرُوا', e:'', f:['يُسَافِرُ','يُسَافِرُوا','يُسَافِرُونَ'], g:2, s:'rnun', go:'Les voisins voyagent.', fr:'Le ن que لَمْ avait fait tomber est de retour.', arr:'عَادَتِ النُّونُ الَّتِي حَذَفَتْهَا «لَمْ».'},
  {p:'', b:'لَمْ', x:'يَنْسَ', e:'أَخِي الْمَوْعِدَ', f:['يَنْسَى','يَنْسَ','يَنْسَوْنَ'], g:0, s:'rdmq', go:'Mon frère oublie le rendez-vous.', fr:'L’alif revient. Il ne porte pas de voyelle : la ḍamma est supposée.', arr:'عَادَتِ الْأَلِفُ، وَالضَّمَّةُ مُقَدَّرَةٌ عَلَيْهَا.'},
  {p:'', b:'لَمْ', x:'تَمْشِ', e:'الْبِنْتُ إِلَى الْمَدْرَسَةِ', f:['تَمْشِ','تَمْشِيَ','تَمْشِي'], g:2, s:'rdmq', go:'La fille marche vers l’école.', fr:'Le ي revient, sans voyelle. Avec une fatḥa, ce serait un نَصْبٌ.', arr:'عَادَتِ الْيَاءُ سَاكِنَةً، وَالضَّمَّةُ مُقَدَّرَةٌ.'},
  {p:'', b:'لَنْ', x:'يَدْعُوَ', e:'الْجَارُ أَصْدِقَاءَهُ', f:['يَدْعُوَ','يَدْعُو','يَدْعُ'], g:1, s:'rdmq', go:'Le voisin invite ses amis.', fr:'La fatḥa du نَصْبٌ s’entendait sur le و. La ḍamma du رَفْعٌ ne s’entend pas.', arr:'ظَهَرَتِ الْفَتْحَةُ عَلَى الْوَاوِ نَصْبًا، وَقُدِّرَتِ الضَّمَّةُ رَفْعًا.'},
  {p:'الطِّفْلَانِ', b:'لَنْ', x:'يَلْعَبَا', e:'فِي الشَّارِعِ', f:['يَلْعَبَانِ','يَلْعَبَا','يَلْعَبُ'], g:0, s:'rnun', go:'Les deux enfants jouent dans la rue.', fr:'Verbe en ـَانِ : le ن revient. L’alif est le sujet, « tous deux ».', arr:'مِنَ الْأَفْعَالِ الْخَمْسَةِ، وَالْأَلِفُ فَاعِلٌ.'},
  {p:'أَنْتِ', b:'لَمْ', x:'تَكْتُبِي', e:'الرِّسَالَةَ', f:['تَكْتُبِي','تَكْتُبُ','تَكْتُبِينَ'], g:2, s:'rnun', go:'Tu écris la lettre (à une femme).', fr:'Verbe en ـِينَ : le ن revient. Le ي est le sujet, « tu ».', arr:'مِنَ الْأَفْعَالِ الْخَمْسَةِ، وَالْيَاءُ فَاعِلٌ.'},
  {p:'', b:'لَمْ', x:'يَصُمْ', e:'أَخِي يَوْمَ الْخَمِيسِ', f:['يَصُمُ','يَصُومُ','يَصُومَ'], g:1, s:'rdam', go:'Mon frère jeûne le jeudi.', fr:'Le م reprend sa ḍamma, et le و du milieu revient avec elle : deux sukûns ne se suivent plus.', arr:'عَادَتِ الضَّمَّةُ، وَعَادَتِ الْوَاوُ لِزَوَالِ الْتِقَاءِ السَّاكِنَيْنِ.'},
  {p:'الْمُعَلِّمَاتُ', b:'لَنْ', x:'يَخْرُجْنَ', e:'مِنَ الْقَاعَةِ', f:['يَخْرُجْنَ','يَخْرُجُونَ','يَخْرُجُ'], g:0, s:'rfm', go:'Les enseignantes sortent de la salle.', fr:'Rien ne change : le ن de « elles » fige le verbe, avec ou sans outil.', arr:'لَا يَتَغَيَّرُ، لِأَنَّهُ مَبْنِيٌّ عَلَى السُّكُونِ مَعَ نُونِ النِّسْوَةِ.'}
];
const LAB = [
  {k:'tap', ref:'49:12', words:['أَيُحِبُّ','أَحَدُكُمْ','أَنْ','يَأْكُلَ','لَحْمَ','أَخِيهِ'], p:0, s:'rdam', fr:'« L’un de vous aimerait-il manger la chair de son frère ? » Le أَ interroge sans rien changer. يَأْكُلَ suit أَنْ : نَصْبٌ.', arr:'الْهَمْزَةُ لَا تَعْمَلُ، وَ«يَأْكُلَ» مَنْصُوبٌ بِـ«أَنْ».'},
  {k:'tap', ref:'61:8', words:['يُرِيدُونَ','لِيُطْفِئُوا','نُورَ','اللَّهِ','بِأَفْوَاهِهِمْ'], p:0, s:'rnun', fr:'« Ils veulent éteindre la lumière d’Allah avec leurs bouches. » Le premier garde son ن, le second l’a perdu après لِـ.', arr:'ثَبَتَتِ النُّونُ فِي الْأَوَّلِ، وَحُذِفَتْ مِنَ الثَّانِي بَعْدَ اللَّامِ.'},
  {k:'tap', ref:'80:8', words:['وَأَمَّا','مَنْ','جَاءَكَ','يَسْعَىٰ'], p:3, s:'rdmq', fr:'« Quant à celui qui vient à toi en s’empressant… » جَاءَ est au passé. L’alif de يَسْعَىٰ cache la ḍamma.', arr:'«جَاءَ» مَاضٍ، وَالضَّمَّةُ مُقَدَّرَةٌ عَلَى أَلِفِ «يَسْعَىٰ».'},
  {k:'tap', ref:'20:63', words:['يُرِيدَانِ','أَنْ','يُخْرِجَاكُمْ','مِنْ','أَرْضِكُمْ'], p:0, s:'rnun', fr:'« Tous deux veulent vous faire sortir de votre terre. » Après أَنْ, le second a perdu son ن : يُخْرِجَا + كُمْ.', arr:'«يُخْرِجَا» مَنْصُوبٌ بِـ«أَنْ» وَحُذِفَتْ نُونُهُ.'},
  {k:'tap', ref:'27:33', words:['فَانْظُرِي','مَاذَا','تَأْمُرِينَ'], p:2, s:'rnun', fr:'« Vois donc ce que tu ordonnes. » اُنْظُرِي est un impératif. تَأْمُرِينَ a gardé son ن.', arr:'«انْظُرِي» أَمْرٌ، وَ«تَأْمُرِينَ» مِنَ الْأَفْعَالِ الْخَمْسَةِ.'},
  {k:'tap', ref:'2:26', words:['إِنَّ','اللَّهَ','لَا','يَسْتَحْيِي','أَنْ','يَضْرِبَ','مَثَلًا'], p:3, s:'rdmq', fr:'« Allah n’a pas honte de donner un exemple. » لَا nie, le ي est resté. يَضْرِبَ suit أَنْ : نَصْبٌ.', arr:'«لَا» نَافِيَةٌ، وَالضَّمَّةُ مُقَدَّرَةٌ عَلَى الْيَاءِ.'},
  {k:'tap', ref:'10:99', words:['أَفَأَنْتَ','تُكْرِهُ','النَّاسَ','حَتَّىٰ','يَكُونُوا','مُؤْمِنِينَ'], p:1, s:'rdam', fr:'« Est-ce toi qui contrains les gens jusqu’à ce qu’ils soient croyants ? » يَكُونُوا suit حَتَّىٰ : son ن est tombé, نَصْبٌ.', arr:'«يَكُونُوا» مَنْصُوبٌ بَعْدَ «حَتَّى».'},
  {k:'tap', ref:'72:19', words:['وَأَنَّهُ','لَمَّا','قَامَ','عَبْدُ','اللَّهِ','يَدْعُوهُ'], p:5, s:'rdmq', fr:'« Quand le serviteur d’Allah se leva pour L’invoquer… » Devant un passé, لَمَّا veut dire « quand ». Le و de يَدْعُو est resté.', arr:'«لَمَّا» بِمَعْنَى «حِينَ»، وَالضَّمَّةُ مُقَدَّرَةٌ عَلَى الْوَاوِ.'},
  {k:'tap', ref:'12:33', words:['رَبِّ','السِّجْنُ','أَحَبُّ','إِلَيَّ','مِمَّا','يَدْعُونَنِي','إِلَيْهِ'], p:5, s:'rfm', fr:'« Seigneur, la prison m’est plus chère que ce à quoi elles m’invitent. » Des femmes : le premier ن est « elles », le second relie le ي de « me ».', arr:'النُّونُ الْأُولَى نُونُ النِّسْوَةِ، وَالثَّانِيَةُ نُونُ الْوِقَايَةِ.'}
];
const DUO = [
  {z:{k:'tap', ref:'3:129', words:['يَغْفِرُ','لِمَنْ','يَشَاءُ'], n:0}, o:{k:'tap', ref:'48:2', words:['لِيَغْفِرَ','لَكَ','اللَّهُ'], n:0}, r:'nasb', fr:'« Il pardonne à qui Il veut », puis « afin qu’Allah te pardonne ». Le لِـ du second dit le but.', arr:'الْأَوَّلُ بِلَا نَاصِبٍ، وَالثَّانِي بَعْدَ لَامِ التَّعْلِيلِ.'},
  {z:{k:'tap', ref:'82:12', words:['يَعْلَمُونَ','مَا','تَفْعَلُونَ'], n:2}, o:{k:'tap', ref:'2:24', words:['وَلَنْ','تَفْعَلُوا'], n:1}, r:'nasb', fr:'« Vous ne le ferez pas », puis « ils savent ce que vous faites ». Le ن tombe après لَنْ, il reste sans outil.', arr:'حُذِفَتِ النُّونُ فِي الْأَوَّلِ بِـ«لَنْ»، وَثَبَتَتْ فِي الثَّانِي.'},
  {z:{k:'tap', ref:'10:25', words:['وَاللَّهُ','يَدْعُو','إِلَىٰ','دَارِ','السَّلَامِ'], n:1}, o:{k:'tap', ref:'96:17', words:['فَلْيَدْعُ','نَادِيَهُ'], n:0}, r:'jazm', fr:'« Allah appelle à la demeure de la paix », puis « qu’il appelle donc son clan ! ». Le لْ de l’ordre a coupé le و.', arr:'ثَبَتَتِ الْوَاوُ فِي الْأَوَّلِ، وَحُذِفَتْ فِي الثَّانِي بِلَامِ الْأَمْرِ.'},
  {z:{k:'tap', ref:'2:216', words:['وَأَنْتُمْ','لَا','تَعْلَمُونَ'], n:2}, o:{k:'tap', ref:'39:53', words:['لَا','تَقْنَطُوا','مِنْ','رَحْمَةِ','اللَّهِ'], n:1}, r:'jazm', fr:'« Ne désespérez pas de la miséricorde d’Allah », puis « et vous, vous ne savez pas ». Une interdiction, puis une information.', arr:'«لَا» فِي الْأَوَّلِ نَاهِيَةٌ، وَفِي الثَّانِي نَافِيَةٌ.'},
  {z:{k:'tap', ref:'16:20', words:['لَا','يَخْلُقُونَ','شَيْئًا'], n:1}, o:{k:'tap', ref:'22:73', words:['لَنْ','يَخْلُقُوا','ذُبَابًا'], n:1}, r:'nasb', fr:'« Ils ne créent rien », puis « ils ne créeront pas une mouche ». لَا et لَنْ nient toutes les deux, mais seule لَنْ agit.', arr:'كِلْتَاهُمَا لِلنَّفْيِ، وَ«لَنْ» وَحْدَهَا نَاصِبَةٌ.'},
  {z:{k:'tap', ref:'9:15', words:['وَيَتُوبُ','اللَّهُ','عَلَىٰ','مَنْ','يَشَاءُ'], n:0}, o:{k:'tap', ref:'9:15', words:['وَيُذْهِبْ','غَيْظَ','قُلُوبِهِمْ'], n:0}, r:'jazm', fr:'Le même verset. Le premier وَ relie à un جَزْمٌ du verset 14, « Il ôtera la colère de leurs cœurs ». Le second ouvre une nouvelle phrase.', arr:'الْوَاوُ فِي الْأَوَّلِ عَاطِفَةٌ عَلَى مَجْزُومٍ، وَفِي الثَّانِي اسْتِئْنَافِيَّةٌ.'}
];
const SIGNS = SETS.rfsign, STATES = ['nasb','jazm'];
const ASK0 = [
  {fr:'On enlève l’outil. Quelle forme prend le verbe ?', ar:'حَذَفْنَا الْأَدَاةَ. فَمَا صُورَةُ الْفِعْلِ؟'},
  {fr:'Bien ! Quel est son signe maintenant ?', ar:'أَحْسَنْتَ! فَمَا عَلَامَةُ رَفْعِهِ؟'}];
const HINT0 = [
  {fr:'Sans outil, il revient au رَفْعٌ. Qu’est-ce que l’outil avait changé ou coupé ?', ar:'يَعُودُ مَرْفُوعًا. فَمَاذَا غَيَّرَتِ الْأَدَاةُ؟'},
  {fr:'Regarde la fin : une ḍamma écrite, une lettre faible, un ن qui est revenu, ou le ن de « elles » ?', ar:'اُنْظُرْ إِلَى آخِرِهِ: أَضَمَّةٌ، أَمْ حَرْفُ عِلَّةٍ، أَمْ نُونٌ؟'}];
const ASK = [
  {fr:'Question 1 : touche le مُضَارِعٌ au رَفْعٌ, ou à sa place.', ar:'السُّؤَالُ ١: الْمِسِ الْمُضَارِعَ الْمَرْفُوعَ أَوِ الَّذِي فِي مَحَلِّ رَفْعٍ.'},
  {fr:'Question 2 : quel est son signe ?', ar:'السُّؤَالُ ٢: مَا عَلَامَةُ رَفْعِهِ؟'}];
const HINT = [
  {fr:'Écarte les verbes qui suivent أَنْ, لِـ ou حَتَّى, et ceux au passé ou à l’impératif.', ar:'دَعْ مَا بَعْدَ «أَنْ» وَاللَّامِ وَ«حَتَّى»، وَالْمَاضِيَ وَالْأَمْرَ.'},
  {fr:'Regarde sa dernière lettre, sans le pronom complément.', ar:'اُنْظُرْ إِلَى آخِرِهِ دُونَ ضَمِيرِ الْمَفْعُولِ.'}];
const ASK2 = [
  {fr:'Dans quel passage le verbe coloré est-il au رَفْعٌ ?', ar:'فِي أَيِّ الْمَقْطَعَيْنِ يَكُونُ الْفِعْلُ الْمُلَوَّنُ مَرْفُوعًا؟'},
  {fr:'Et dans l’autre passage, quel est l’état du verbe coloré ?', ar:'وَمَا حُكْمُ الْفِعْلِ الْمُلَوَّنِ فِي الْمَقْطَعِ الْآخَرِ؟'}];
const HINT2 = [
  {fr:'Cherche une ḍamma, une lettre faible restée, ou un ن resté.', ar:'اِبْحَثْ عَنْ ضَمَّةٍ، أَوْ حَرْفِ عِلَّةٍ ثَابِتٍ، أَوْ نُونٍ ثَابِتَةٍ.'},
  {fr:'Quel outil agit sur lui ? Un outil de la leçon 28, ou de la leçon 29 ?', ar:'مَا الَّذِي عَمِلَ فِيهِ: نَاصِبٌ أَمْ جَازِمٌ؟'}];
if (saved.lab30){ L30.ui.lab.sk = saved.lab30.sk || {}; L30.ui.lab.st = saved.lab30.st || {}; L30.ui.lab.la = saved.lab30.la || {}; }
const keep = d => { saved.lab30 = {sk:d.sk, st:d.st, la:d.la}; persist(); };
const picker = (n, cur, done, attr) => `<div class="word-pick small5" role="group">${[...Array(n).keys()].map(i=>`<button type="button" ${attr}="${i}" class="${i===cur?'on':''} ${done[i]?'found':''}" aria-label="${T('Passage','الْمَقْطَعُ')} ${AN(i+1)}">${AN(i+1)}</button>`).join('')}</div>`;
const count = (o, n) => `<p class="step-label">${T(`${Object.keys(o).length} / ${n} réussis`,`${AN(Object.keys(o).length)} / ${AN(n)}`)}</p>`;
const nextBtn = () => `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l30next="1">${T('Suivant','التَّالِي')}</button></div>`;
const optBtn = (id, a, fr, d) => `<button type="button" data-l30a="${id}" class="${d.bad===id?'wrong':''}"><span lang="ar">${a}</span>${fr?T(`<small>${fr}</small>`,''):''}</button>`;
const ask = (d, hint, q) => `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(hint)}` : L(q)}</p>`;
const msg = w => `<div class="lab-msg">${T(w.fr, w.arr)}</div>`;
const catBtns = (ks, d) => `<div class="signs ${ks.length===3?'':'c2'}" role="group">${ks.map(k=>optBtn(k, CATS[k].sar||CATS[k].ar, CATS[k].sfr||CATS[k].fr, d)).join('')}</div>`;
const labForm = d => {
  const w = FORM[d.k], full = d.n===2, pre = w.p ? w.p+' ' : '', suf = w.e ? ' '+w.e : '';
  const slot = `<b class="${d.n>0?'raf':'oth'}" style="color:var(--c)">${d.n>0 ? w.f[w.g] : '…'}</b>`;
  return `${picker(FORM.length, d.k, d.sk, 'data-l30k')}
    <div class="lab-tile small5" id="tile">
      <p class="lab-word" lang="ar" dir="rtl" style="font-size:21px;margin:0;opacity:.75">${pre}<b>${w.b}</b> ${w.x}${suf}</p>
      <p class="lab-word" lang="ar" dir="rtl" style="font-size:26px;margin:6px 0 0">${pre}${slot}${suf}</p>
      <p class="small" style="margin:2px 0 0">${T(`« ${w.go} » `,'')}${refTag(null)}</p>
      ${full ? `<div style="margin-top:6px">${chip(w.s)}</div>${msg(w)}` : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT0[d.n], ASK0[d.n])}${d.n===0 ? `<div class="signs" role="group">${w.f.map((x,i)=>optBtn(String(i), x, '', d)).join('')}</div>` : catBtns(SIGNS, d)}`}
    ${count(d.sk, FORM.length)}`;
};
const labFind = d => {
  const w = LAB[d.w], full = d.n===2;
  const cls = i => i===w.p && d.n>0 ? 'on raf' : d.n===0 && d.bad===String(i) ? 'wrong' : '';
  return `${picker(LAB.length, d.w, d.st, 'data-l30w')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" data-l30t="${i}" class="${cls(i)}" ${d.n>0?'disabled':''}>${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${full ? `<div style="margin-top:6px">${chip(w.s)}</div>${msg(w)}` : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT[d.n], ASK[d.n])}${d.n===1 ? catBtns(SIGNS, d) : ''}`}
    ${count(d.st, LAB.length)}`;
};
const duoOrder = x => x%2 ? ['o','z'] : ['z','o'];
const labDuo = d => {
  const w = DUO[d.x], full = d.n===2;
  const tile = (k, i) => { const p = w[k], c = d.n===0 ? 'oth' : k==='z' ? 'raf' : full ? CATS[w.r].col : 'oth';
    return `<div class="tap-words enq">${p.words.map((x,j)=>`<button type="button" lang="ar" disabled class="${j===p.n?`on ${c}`:''}">${x}</button>`).join('')}</div>
      <div><b class="small">${AN(i+1)}.</b> ${refTag(p.ref)} ${d.n>0 && k==='z' ? chip('raf') : ''}${full && k==='o' ? chip(w.r) : ''}</div>`; };
  return `${picker(DUO.length, d.x, d.la, 'data-l30x')}
    <div class="lab-tile small5" id="tile">${duoOrder(d.x).map(tile).join('')}${full ? msg(w) : ''}</div>
    ${full ? nextBtn() : `${ask(d, HINT2[d.n], ASK2[d.n])}
    ${d.n===0 ? `<div class="signs c2" role="group">${optBtn('p0', T('1','الْأَوَّلُ'), 'le premier', d)}${optBtn('p1', T('2','الثَّانِي'), 'le second', d)}</div>` : catBtns(STATES, d)}`}
    ${count(d.la, DUO.length)}`;
};
const TABS = [
  {t:['Libérer','التَّحْرِيرُ'], h:['Enlève l’outil','احْذِفِ الْأَدَاةَ'], p:['Des phrases de tous les jours. L’outil s’en va : le verbe retrouve sa fin.','جُمَلٌ يَوْمِيَّةٌ: يَعُودُ الْفِعْلُ إِلَى أَصْلِهِ بَعْدَ حَذْفِ الْأَدَاةِ.'], f:labForm},
  {t:['Trouver','الْبَحْثُ'], h:['Trouve le رَفْعٌ','أَيْنَ الْمَرْفُوعُ؟'], p:['Des versets avec plusieurs verbes ou noms. Un seul verbe convient : trouve-le, puis donne son signe.','عَيِّنِ الْمُضَارِعَ الْمَرْفُوعَ، ثُمَّ اذْكُرْ عَلَامَتَهُ.'], f:labFind},
  {t:['Sosies','الْأَشْبَاهُ'], h:['Presque pareils','مُتَشَابِهَانِ'], p:['Deux passages qui se ressemblent. Un seul a son verbe coloré au رَفْعٌ.','مَقْطَعَانِ مُتَشَابِهَانِ، وَالرَّفْعُ فِي أَحَدِ الْمُلَوَّنَيْنِ فَقَطْ.'], f:labDuo}
];
L30.renderLab = () => {
  const d = L30.ui.lab, t = TABS[d.m];
  return `
    <p class="kicker">${T('Étape 3 · Laboratoire du verbe','الْخُطْوَةُ ٣ · مُخْتَبَرُ الْفِعْلِ')}</p>
    <h1>${T(...t.h)}</h1>
    <div class="lab-tabs c3" role="group">${TABS.map((x,i)=>`<button type="button" class="ghost ${d.m===i?'on':''}" aria-pressed="${d.m===i}" data-l30m="${i}">${T(...x.t)}</button>`).join('')}</div>
    <div class="prof">${PROF()}<p>${T(...t.p)}</p></div>
    ${t.f(d)}`;
};
L30.onClick = e => {
  const d = L30.ui.lab, hit = k => { const b = e.target.closest(`[data-l30${k}]`); return b && b.dataset['l30'+k]; };
  const go = o => { Object.assign(d, {n:0, bad:null}, o); render(); return true; };
  const next = (n, cur, done) => { const left = [...Array(n).keys()].map(k=>(cur+1+k)%n); return left.find(k=>!done[k]) ?? left[0]; };
  const m = hit('m'), pk = hit('k'), pw = hit('w'), px = hit('x');
  if (m) return go({m:+m});
  if (pk) return go({k:+pk});
  if (pw) return go({w:+pw});
  if (px) return go({x:+px});
  if (hit('next')) return go([{k:next(FORM.length, d.k, d.sk)}, {w:next(LAB.length, d.w, d.st)}, {x:next(DUO.length, d.x, d.la)}][d.m]);
  const v = hit('t') || hit('a'); if (!v) return false;
  const good = v === [[String(FORM[d.k].g), FORM[d.k].s], [String(LAB[d.w].p), LAB[d.w].s], ['p'+duoOrder(d.x).indexOf('z'), DUO[d.x].r]][d.m][d.n];
  if (good){
    d.n++; d.bad = null;
    if (d.n===2){ [d.sk, d.st, d.la][d.m][[d.k, d.w, d.x][d.m]] = 1; keep(d); }
  } else d.bad = v;
  render(true); return true;
};

/* ---------- 4. Versets ---------- */
L30.exTitle = {fr:'Le verbe au رَفْعٌ dans le Coran', ar:'الْمُضَارِعُ الْمَرْفُوعُ فِي الْآيَاتِ'};
L30.exProf = {fr:'Dans chaque verset, cherche ce qui précède le verbe. Si aucun outil n’agit sur lui, il est au رَفْعٌ : donne son signe.',
              ar:'اُنْظُرْ إِلَى مَا قَبْلَ الْفِعْلِ: إِنْ خَلَا مِنَ النَّاصِبِ وَالْجَازِمِ فَهُوَ مَرْفُوعٌ، فَاذْكُرْ عَلَامَتَهُ.'};
L30.corpus = false; /* analyse comparée surtout aux livres d'iʿrâb : voir docs/sources.md */
L30.exLegend = () => `<div class="legend">${['vraf','vjaz','fiil','hj','reste'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …]) */
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', note); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], x[2]));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
const HF = (w, fr) => [`Son sujet est caché : ${w}, « ${fr} ».`, `وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «${w}».`];
const WF = fr => [`Le و, « ${fr} », est son sujet.`, 'وَالْوَاوُ فَاعِلٌ.'];
const add = (a, b) => [`${a[0]} ${b[0]}`, `${a[1]} ${b[1]}`];
const KH = ['Avec son sujet, il forme le خَبَرٌ.','وَالْجُمْلَةُ خَبَرٌ.'], SILA = ['Avec son sujet, il complète le mot précédent.','وَالْجُمْلَةُ صِلَةُ الْمَوْصُولِ.'];
const CONJ = ['Il relie à ce qui précède.','وَهِيَ عَاطِفَةٌ.'], RESU = ['Il ouvre une nouvelle phrase.','وَهِيَ اسْتِئْنَافِيَّةٌ.'];
const NAF = ['Elle nie : aucun effet sur le verbe.','وَهِيَ نَافِيَةٌ لَا عَمَلَ لَهَا.'], IST = ['Elle interroge : aucun effet sur le verbe.','وَهِيَ لِلِاسْتِفْهَامِ.'], FUT = ['Le futur : aucun effet sur la fin du verbe.','وَهِيَ لِلِاسْتِقْبَالِ.'];
const KALLA = ['« Non ! » : elle repousse et réprimande.','وَهِيَ حَرْفُ رَدْعٍ وَزَجْرٍ.'];
const MAA = ['« Ce que ». Selon d’autres, une particule : مَا et le verbe valent alors un nom d’action.','وَهُوَ اسْمٌ مَوْصُولٌ، وَقِيلَ: حَرْفٌ مَصْدَرِيٌّ.'];
L30.verses = [
  {ref:'1:5', tr:'C’est Toi que nous adorons, et c’est Toi dont nous demandons l’aide.', words:[
    M('إِيَّاكَ', MX('fat'), ['Un nom placé avant le verbe pour insister. Il ne change rien à sa fin.','وَهُوَ مُقَدَّمٌ عَلَى فِعْلِهِ.']),
    M('نَعْبُدُ', VR('damma'), HF('نَحْنُ','nous')),
    M('وَإِيَّاكَ', [['وَ',H('fat'),CONJ],['إِيَّاكَ',MX('fat'),['Lui aussi est placé avant son verbe.','وَهُوَ مُقَدَّمٌ عَلَى فِعْلِهِ.']]]),
    M('نَسْتَعِينُ', VR('damma'), HF('نَحْنُ','nous'))]},
  {ref:'48:14', tr:'… Il pardonne à qui Il veut et châtie qui Il veut…', words:[
    M('يَغْفِرُ', VR('damma'), HF('هُوَ','Il')),
    M('لِمَنْ', [['لِ',J('kas')],['مَنْ',O(X('majr','jarr','suk')),['« Celui que ». Pas de condition ici.','وَهُوَ اسْمٌ مَوْصُولٌ.']]]),
    M('يَشَاءُ', VR('damma'), add(HF('هُوَ','Il'),SILA)),
    M('وَيُعَذِّبُ', [['وَ',H('fat'),CONJ],['يُعَذِّبُ',VR('damma'),HF('هُوَ','Il')]]),
    M('مَنْ', MX('suk'), ['« Celui que ».','وَهُوَ اسْمٌ مَوْصُولٌ.']),
    M('يَشَاءُ', VR('damma'), add(HF('هُوَ','Il'),SILA))]},
  {ref:'9:78', tr:'Ne savent-ils pas qu’Allah connaît leur secret et leurs confidences… ?', words:[
    M('أَلَمْ', [['أَ',H('fat'),IST],['لَمْ',H('suk'),['Elle met le verbe au جَزْمٌ.','وَهِيَ نَافِيَةٌ جَازِمَةٌ.']]]),
    M('يَعْلَمُوا', as('vjaz',U('mud','jazm','nonun')), WF('ils')),
    M('أَنَّ', H('fat'), ['Elle met le nom au نَصْبٌ. Elle n’agit pas sur le verbe.','وَهِيَ لِلتَّوْكِيدِ وَالنَّصْبِ.']),
    M('اللَّهَ', O(U('ismn','nasb','fatha'))),
    M('يَعْلَمُ', VR('damma'), add(HF('هُوَ','Il'),['Avec son sujet, il forme le خَبَرٌ de أَنَّ.','وَالْجُمْلَةُ خَبَرُ «أَنَّ».'])),
    M('سِرَّهُمْ', [['سِرَّ',O(U('maf','nasb','fatha'))],['هُمْ',MDX('suk')]]),
    M('وَنَجْوَاهُمْ', [['وَ',H('fat'),CONJ],['نَجْوَا',O(U('atf','nasb','fathaq'))],['هُمْ',MDX('suk')]])]},
  {ref:'10:25', tr:'Allah appelle à la demeure de la paix…', words:[
    M('وَاللَّهُ', [['وَ',H('fat'),RESU],['اللَّهُ',O(U('mub','raf','damma'))]]),
    M('يَدْعُو', VR('dammaq'), add(['Le و final appartient au verbe : il est resté.','مُقَدَّرَةٌ عَلَى الْوَاوِ لِلثِّقَلِ.'],add(HF('هُوَ','Il'),KH))),
    M('إِلَىٰ', J('suk')),
    M('دَارِ', MJ('kasra')),
    M('السَّلَامِ', MD('kasra'))]},
  {ref:'55:6', tr:'L’herbe et les arbres se prosternent.', words:[
    M('وَالنَّجْمُ', [['وَ',H('fat'),CONJ],['النَّجْمُ',O(U('mub','raf','damma')),['Ici, les plantes sans tige, selon beaucoup de livres ; d’autres comprennent « les étoiles ».','وَهُوَ النَّبَاتُ الَّذِي لَا سَاقَ لَهُ، وَقِيلَ: نَجْمُ السَّمَاءِ.']]]),
    M('وَالشَّجَرُ', [['وَ',H('fat'),CONJ],['الشَّجَرُ',O(U('atf','raf','damma'))]]),
    M('يَسْجُدَانِ', VR('nun'), add(['L’alif, « tous deux », est son sujet.','وَالْأَلِفُ فَاعِلٌ.'],KH))]},
  {ref:'82:12', tr:'Ils savent ce que vous faites.', words:[
    M('يَعْلَمُونَ', VR('nun'), WF('ils')),
    M('مَا', MX('suk'), MAA),
    M('تَفْعَلُونَ', VR('nun'), WF('vous'))]},
  {ref:'11:73', tr:'… T’étonnes-tu de l’ordre d’Allah ?…', words:[
    M('أَتَعْجَبِينَ', [['أَ',H('fat'),IST],['تَعْجَبِينَ',VR('nun'),['Le ي, « tu » au féminin, est son sujet.','وَالْيَاءُ فَاعِلٌ.']]]),
    M('مِنْ', J('suk')),
    M('أَمْرِ', MJ('kasra')),
    M('اللَّهِ', MD('kasra'))]},
  {ref:'96:6', tr:'Non ! L’homme dépasse vraiment les limites.', words:[
    M('كَلَّا', H('suk'), KALLA),
    M('إِنَّ', H('fat'), ['Elle agit sur le nom (leçon 11).','وَهِيَ لِلتَّوْكِيدِ وَالنَّصْبِ.']),
    M('الْإِنْسَانَ', O(U('inna','nasb','fatha'))),
    M('لَيَطْغَىٰ', [['لَ',H('fat'),['« Vraiment ». Avec une fatḥa, ce لَـ renforce : aucun effet.','وَهِيَ اللَّامُ الْمُزَحْلَقَةُ لِلتَّوْكِيدِ.']],['يَطْغَىٰ',VR('dammaq'),add(HF('هُوَ','il'),['Avec son sujet, il forme le خَبَرٌ de إِنَّ.','وَالْجُمْلَةُ خَبَرُ «إِنَّ».'])]])]},
  {ref:'96:9', tr:'As-tu vu celui qui interdit…', words:[
    M('أَرَأَيْتَ', [['أَ',H('fat'),['Elle interroge.','وَهِيَ لِلِاسْتِفْهَامِ.']],['رَأَيْ',V(Q('madi','suk'))],['تَ',FX('fat')]]),
    M('الَّذِي', O(X('maf1','nasb','suk')), ['« Celui qui ». Le second complément vient plus loin, ou reste sous-entendu.','وَهُوَ اسْمٌ مَوْصُولٌ.']),
    M('يَنْهَىٰ', VR('dammaq'), add(HF('هُوَ','il'),SILA))]},
  {ref:'109:2', tr:'Je n’adore pas ce que vous adorez.', words:[
    M('لَا', H('suk'), NAF),
    M('أَعْبُدُ', VR('damma'), HF('أَنَا','je')),
    M('مَا', MX('suk'), MAA),
    M('تَعْبُدُونَ', VR('nun'), WF('vous'))]},
  {ref:'78:4', tr:'Non ! Ils sauront.', words:[
    M('كَلَّا', H('suk'), KALLA),
    M('سَيَعْلَمُونَ', [['سَ',H('fat'),FUT],['يَعْلَمُونَ',VR('nun'),WF('ils')]])]},
  {ref:'93:5', tr:'Ton Seigneur te donnera, et tu seras satisfait.', words:[
    M('وَلَسَوْفَ', [['وَ',H('fat'),['Il relie à ce qui précède. Selon d’autres, il ouvre une nouvelle phrase.','وَهِيَ عَاطِفَةٌ، وَقِيلَ: اسْتِئْنَافِيَّةٌ.']],['لَ',H('fat'),['Il renforce. Les livres discutent de son nom : لَامُ الِابْتِدَاءِ, ou le لَـ du serment.','وَهِيَ لَامُ الِابْتِدَاءِ، وَقِيلَ: لَامُ الْقَسَمِ.']],['سَوْفَ',H('fat'),FUT]]),
    M('يُعْطِيكَ', [['يُعْطِي',VR('dammaq')],['كَ',MX('fat'),['Celui qui reçoit. Ce qui est donné n’est pas dit.','وَهُوَ الْمَفْعُولُ الْأَوَّلُ، وَالثَّانِي مَحْذُوفٌ.']]]),
    M('رَبُّكَ', [['رَبُّ',O(U('fail','raf','damma'))],['كَ',MDX('fat')]]),
    M('فَتَرْضَىٰ', [['فَ',H('fat'),['Un فَ qui relie. Ni négation ni demande devant lui : ce n’est pas celui de la leçon 28.','وَهِيَ عَاطِفَةٌ.']],['تَرْضَىٰ',VR('dammaq'),HF('أَنْتَ','tu')]])]},
  {ref:'87:6', tr:'Nous te ferons réciter, et tu n’oublieras pas.', words:[
    M('سَنُقْرِئُكَ', [['سَ',H('fat'),FUT],['نُقْرِئُ',VR('damma'),HF('نَحْنُ','Nous')],['كَ',MX('fat')]]),
    M('فَلَا', [['فَ',H('fat'),['Il relie à ce qui précède. Selon d’autres, il donne la raison.','وَهِيَ عَاطِفَةٌ، وَقِيلَ: لِلتَّعْلِيلِ.']],['لَا',H('suk'),['Elle nie, selon la plupart des livres. Quelques-uns disent qu’elle interdit.','وَهِيَ نَافِيَةٌ، وَقِيلَ: نَاهِيَةٌ.']]]),
    M('تَنْسَىٰ', VR('dammaq'), add(['L’alif est resté.','وَالْأَلِفُ ثَابِتَةٌ.'],HF('أَنْتَ','tu')))]},
  {ref:'55:41', tr:'Les criminels seront reconnus à leurs marques…', words:[
    M('يُعْرَفُ', VR('damma','mudp'), ['Au passif aussi, le رَفْعٌ suit la même règle.','وَلَا فَرْقَ فِي الرَّفْعِ بَيْنَ الْمَعْلُومِ وَالْمَجْهُولِ.']),
    M('الْمُجْرِمُونَ', O(U('naib','raf','waw')), ['Un nom : son signe est le و, et non le ن.','لِأَنَّهُ جَمْعُ مُذَكَّرٍ سَالِمٌ.']),
    M('بِسِيمَاهُمْ', [['بِ',J('kas')],['سِيمَا',MJ('kasraq')],['هُمْ',MDX('suk')]])]},
  {ref:'2:228', tr:'Les femmes divorcées observent une attente…', words:[
    M('وَالْمُطَلَّقَاتُ', [['وَ',H('fat'),['Il ouvre une nouvelle phrase. Selon d’autres, il relie.','وَهِيَ اسْتِئْنَافِيَّةٌ، وَقِيلَ: عَاطِفَةٌ.']],['الْمُطَلَّقَاتُ',O(U('mub','raf','damma'))]]),
    M('يَتَرَبَّصْنَ', [['يَتَرَبَّصْ',VF('suk'),['Le ن de « elles » l’a figé.','لِاتِّصَالِهِ بِنُونِ النِّسْوَةِ.']],['نَ',FX('fat'),['« Elles ». Ce n’est pas le ن du رَفْعٌ.','وَهِيَ نُونُ النِّسْوَةِ.']]]),
    M('بِأَنْفُسِهِنَّ', [['بِ',J('kas')],['أَنْفُسِ',MJ('kasra')],['هِنَّ',MDX('fat')]])]},
  {ref:'104:4', tr:'Non ! Il sera certes jeté dans la Ḥuṭama.', words:[
    M('كَلَّا', H('suk'), KALLA),
    M('لَيُنْبَذَنَّ', [['لَ',H('fat'),['Il répond à un serment sous-entendu.','وَهِيَ وَاقِعَةٌ فِي جَوَابِ قَسَمٍ مُقَدَّرٍ.']],['يُنْبَذَ',VF('fat','mudp'),['Le نَّ d’insistance l’a figé. Le remplaçant du sujet est caché : هُوَ.','لِاتِّصَالِهِ بِنُونِ التَّوْكِيدِ، وَنَائِبُ الْفَاعِلِ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ».']],['نَّ',H('fat'),['Il insiste.','وَهِيَ نُونُ التَّوْكِيدِ الثَّقِيلَةُ.']]]),
    M('فِي', J('suk')),
    M('الْحُطَمَةِ', MJ('kasra'))]}
];

/* ---------- 5. Exercices ---------- */
const C30 = (set,ref,pre,hl,post,a,fr,arr) => ({k:'choice', set, ref, pre, hl, post, a, why:{fr,ar:arr}});
const T30 = (ref, words, a, qf, qa, wf, wa) => ({k:'tap', ref, words, a, q:{fr:qf, ar:qa}, why:{fr:wf, ar:wa}});
/* La bonne réponse en premier : l'ordre est mélangé à l'affichage. */
const S30 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w30 = t => `<span class="ar" lang="ar" dir="rtl">${t}</span>`;
L30.Q = [
  C30('nvetat','2:185','وَلَا ','يُرِيدُ',' بِكُمُ الْعُسْرَ','raf','« … et Il ne veut pas pour vous la difficulté. » لَا nie, elle n’interdit pas : ḍamma.','«لَا» نَافِيَةٌ، وَالْفِعْلُ مَرْفُوعٌ.'),
  C30('nvetat','114:5','الَّذِي ','يُوَسْوِسُ',' فِي صُدُورِ النَّاسِ','raf','« Celui qui souffle dans les poitrines des gens. » Après الَّذِي, aucun outil.','لَمْ يَسْبِقْهُ نَاصِبٌ وَلَا جَازِمٌ.'),
  C30('nvetat','96:19','كَلَّا لَا ','تُطِعْهُ','','jazm','« Non ! Ne lui obéis pas. » Une interdiction : le sukûn est sur le ع, avant هُ.','مَجْزُومٌ بِـ«لَا» النَّاهِيَةِ.'),
  C30('nvetat','90:5','','أَيَحْسَبُ',' أَنْ لَنْ يَقْدِرَ عَلَيْهِ أَحَدٌ','raf','« Pense-t-il que personne n’aura pouvoir sur lui ? » Le أَ interroge, sans effet.','الْهَمْزَةُ لَا تَعْمَلُ فِي الْفِعْلِ.'),
  C30('nvetat','90:5','أَيَحْسَبُ أَنْ لَنْ ','يَقْدِرَ',' عَلَيْهِ أَحَدٌ','nasb','« … que personne n’aura pouvoir sur lui ? » لَنْ touche le verbe : fatḥa.','مَنْصُوبٌ بِـ«لَنْ».'),
  C30('nvetat','67:14','أَلَا ','يَعْلَمُ',' مَنْ خَلَقَ','raf','Piège ! « Ne connaît-Il pas, Celui qui a créé ? » أَلَا n’est pas أَلَمْ : aucun effet.','«أَلَا» = الْهَمْزَةُ وَ«لَا» النَّافِيَةُ.'),
  C30('nvetat','22:5','لِنُبَيِّنَ لَكُمْ ','وَنُقِرُّ',' فِي الْأَرْحَامِ','raf','Piège ! « … pour vous montrer. Et Nous fixons dans les matrices… » Ce وَ ouvre une nouvelle phrase : il ne copie pas le نَصْبٌ de لِنُبَيِّنَ. Une autre lecture, rare, a une fatḥa.','الْوَاوُ اسْتِئْنَافِيَّةٌ عِنْدَ الْأَكْثَرِ، فَالْفِعْلُ مَرْفُوعٌ.'),
  C30('nvetat','89:4','وَاللَّيْلِ إِذَا ','يَسْرِ','','raf','Piège ! « Par la nuit quand elle s’en va ! » إِذَا ne donne pas le جَزْمٌ. Le ي de يَسْرِي est omis pour la rime.','حُذِفَتِ الْيَاءُ لِلْفَاصِلَةِ لَا لِلْجَزْمِ.'),
  C30('nvetat','9:15','وَيُذْهِبْ غَيْظَ قُلُوبِهِمْ ','وَيَتُوبُ',' اللَّهُ عَلَىٰ مَنْ يَشَاءُ','raf','« Il ôtera la colère de leurs cœurs. Et Allah accueille le repentir de qui Il veut. » Une nouvelle phrase commence.','الْوَاوُ اسْتِئْنَافِيَّةٌ، وَالْفِعْلُ مَرْفُوعٌ.'),
  C30('rfsign','113:1','قُلْ ','أَعُوذُ',' بِرَبِّ الْفَلَقِ','rdam','« Dis : je cherche protection auprès du Seigneur de l’aube. » Fin ordinaire.','آخِرُهُ حَرْفٌ صَحِيحٌ.'),
  C30('rfsign','35:28','إِنَّمَا ','يَخْشَى',' اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ','rdmq','« Parmi Ses serviteurs, seuls les savants craignent Allah. » L’alif ne porte pas de voyelle.','مُقَدَّرَةٌ عَلَى الْأَلِفِ.'),
  C30('rfsign','13:39','','يَمْحُو',' اللَّهُ مَا يَشَاءُ','rdmq','Piège ! « Allah efface ce qu’Il veut. » Ce و est la fin du verbe مَحَا, et non « ils » : aucun ن à attendre.','الْوَاوُ مِنْ أَصْلِ الْفِعْلِ، وَالضَّمَّةُ مُقَدَّرَةٌ عَلَيْهَا.'),
  C30('rfsign','28:25','فَجَاءَتْهُ إِحْدَاهُمَا ','تَمْشِي',' عَلَى اسْتِحْيَاءٍ','rdmq','« L’une des deux vint à lui, marchant avec pudeur. » Le ي est resté, sans voyelle.','مُقَدَّرَةٌ عَلَى الْيَاءِ.'),
  C30('rfsign','55:50','فِيهِمَا عَيْنَانِ ','تَجْرِيَانِ','','rnun','« Dans les deux, deux sources coulent. » Verbe en ـَانِ.','مِنَ الْأَفْعَالِ الْخَمْسَةِ.'),
  C30('rfsign','107:6','الَّذِينَ هُمْ ','يُرَاءُونَ','','rnun','« Ceux qui se font voir. » Verbe en ـُونَ : le ن est resté.','مِنَ الْأَفْعَالِ الْخَمْسَةِ.'),
  C30('rfsign','24:60','وَالْقَوَاعِدُ مِنَ النِّسَاءِ اللَّاتِي لَا ','يَرْجُونَ',' نِكَاحًا','rfm','Piège ! « Les femmes âgées qui n’espèrent plus le mariage… » Le و appartient à رَجَا, le ن est « elles » : le verbe est figé.','النُّونُ نُونُ النِّسْوَةِ، وَالْوَاوُ مِنْ أَصْلِ الْفِعْلِ.'),
  C30('rfnun','83:34','الَّذِينَ آمَنُوا مِنَ الْكُفَّارِ ','يَضْحَكُونَ','','nraf','« … ceux qui ont cru rient des mécréants. » Avec لَنْ, il tomberait : يَضْحَكُوا.','تُحْذَفُ مَعَ النَّاصِبِ وَالْجَازِمِ.'),
  C30('rfnun','28:23','وَوَجَدَ مِنْ دُونِهِمُ امْرَأَتَيْنِ ','تَذُودَانِ','','nraf','Piège ! « Il trouva, à l’écart, deux femmes qui retenaient leurs bêtes. » Deux femmes, mais c’est l’alif qui les désigne. Le ن est le signe.','الْفَاعِلُ الْأَلِفُ، وَالنُّونُ عَلَامَةُ الرَّفْعِ.'),
  C30('rfnun','19:90','تَكَادُ السَّمَاوَاتُ ','يَتَفَطَّرْنَ',' مِنْهُ','nnis','« Les cieux manquent de se fendre à cause de cela. » السَّمَاوَاتُ est un féminin pluriel : « elles ».','تَعُودُ عَلَى «السَّمَاوَاتُ»، وَهِيَ الْفَاعِلُ.'),
  C30('rfnun','12:32','وَلَئِنْ لَمْ يَفْعَلْ مَا آمُرُهُ ','لَيُسْجَنَنَّ','','ntaw','« S’il ne fait pas ce que je lui ordonne, il sera emprisonné ! » Un نَّ qui insiste.','نُونُ التَّوْكِيدِ الثَّقِيلَةُ، وَالْفِعْلُ مَبْنِيٌّ عَلَى الْفَتْحِ.'),
  C30('rftool','92:21','','وَلَسَوْفَ',' يَرْضَىٰ','anul','« Et il sera satisfait. » سَوْفَ annonce le futur, rien de plus.','«سَوْفَ» لِلْمُسْتَقْبَلِ وَلَا تَعْمَلُ.'),
  C30('rftool','22:37','','لَنْ',' يَنَالَ اللَّهَ لُحُومُهَا وَلَا دِمَاؤُهَا','anas','« Ni leur chair ni leur sang n’atteindront Allah. » Un نَاصِبٌ de la leçon 28.','«لَنْ» نَاصِبَةٌ.'),
  C30('rftool','17:37','','وَلَا',' تَمْشِ فِي الْأَرْضِ مَرَحًا','ajaz','« Ne marche pas sur la terre avec arrogance. » Une interdiction : le ي de تَمْشِي est tombé.','«لَا» نَاهِيَةٌ جَازِمَةٌ.'),
  C30('rftool','21:23','','لَا',' يُسْأَلُ عَمَّا يَفْعَلُ وَهُمْ يُسْأَلُونَ','anul','« Il n’est pas interrogé sur ce qu’Il fait, mais eux seront interrogés. » Elle nie : ḍamma.','«لَا» نَافِيَةٌ.'),
  C30('rftool','33:18','','قَدْ',' يَعْلَمُ اللَّهُ الْمُعَوِّقِينَ مِنْكُمْ','anul','« Allah connaît bien ceux d’entre vous qui font obstacle. » قَدْ affirme, sans toucher au verbe.','«قَدْ» لِلتَّحْقِيقِ.'),
  C30('rftool','56:70','','لَوْ',' نَشَاءُ جَعَلْنَاهُ أُجَاجًا','anul','Piège ! « Si Nous voulions, Nous la rendrions salée. » Une condition, mais sans جَزْمٌ.','«لَوْ» شَرْطِيَّةٌ غَيْرُ جَازِمَةٍ.'),
  T30('33:33',['إِنَّمَا','يُرِيدُ','اللَّهُ','لِيُذْهِبَ','عَنْكُمُ','الرِّجْسَ'],1,'Touche le verbe au <b>رَفْعٌ</b>.','الْمِسِ الْمُضَارِعَ <b>الْمَرْفُوعَ</b>.','« Allah veut seulement écarter de vous la souillure. » إِنَّمَا ne fait rien au verbe. يُذْهِبَ suit le لِـ du but.','«يُذْهِبَ» مَنْصُوبٌ بَعْدَ اللَّامِ.'),
  T30('20:46',['إِنَّنِي','مَعَكُمَا','أَسْمَعُ','وَأَرَىٰ'],3,'Touche le verbe dont la ḍamma est <b>supposée</b>.','الْمِسِ الْفِعْلَ الَّذِي ضَمَّتُهُ <b>مُقَدَّرَةٌ</b>.','« Je suis avec vous deux : J’entends et Je vois. » Les deux sont au رَفْعٌ. أَرَىٰ finit par un alif.','«أَسْمَعُ» ضَمَّتُهُ ظَاهِرَةٌ، وَ«أَرَىٰ» مُقَدَّرَةٌ.'),
  T30('2:233',['وَالْوَالِدَاتُ','يُرْضِعْنَ','أَوْلَادَهُنَّ','حَوْلَيْنِ','كَامِلَيْنِ'],1,'Touche le verbe <b>figé</b>.','الْمِسِ الْمُضَارِعَ <b>الْمَبْنِيَّ</b>.','« Les mères allaitent leurs enfants deux années complètes. » Le ن est « elles » : figé sur le sukûn, en position de رَفْعٌ.','مَبْنِيٌّ عَلَى السُّكُونِ فِي مَحَلِّ رَفْعٍ.'),
  S30(null,'Quand le مُضَارِعٌ déclinable est-il au رَفْعٌ ?','مَتَى يُرْفَعُ الْمُضَارِعُ الْمُعْرَبُ؟',
    [['بِلَا نَاصِبٍ وَلَا جَازِمٍ','sans aucun des deux outils',''],['فِي أَوَّلِ الْجُمْلَةِ فَقَطْ','seulement en tête de phrase',''],['بَعْدَ كُلِّ حَرْفٍ','après toute particule','']],'Il peut venir en tête, après un nom ou après une particule sans effet. Seule l’absence des deux outils compte.','الْعِبْرَةُ بِخُلُوِّهِ مِنَ النَّاصِبِ وَالْجَازِمِ.'),
  S30(null,`Complète : ${w30('إِنَّ الْوَلَدَ … فِي الْحَدِيقَةِ')}, « l’enfant joue dans le jardin ».`,'أَكْمِلْ: «إِنَّ الْوَلَدَ … فِي الْحَدِيقَةِ».',
    [['يَلْعَبُ','',''],['يَلْعَبَ','',''],['يَلْعَبْ','','']],'Piège ! إِنَّ a mis الْوَلَدَ au نَصْبٌ, mais elle n’agit pas sur le verbe.','«إِنَّ» تَنْصِبُ الِاسْمَ، وَالْفِعْلُ بَعْدَهُ مَرْفُوعٌ.'),
  S30(null,`Remplace ${w30('لَمْ')} par ${w30('لَا')} qui nie : ${w30('هُمْ لَمْ يَكْذِبُوا')} devient…`,'ضَعْ «لَا» النَّافِيَةَ مَكَانَ «لَمْ»: «هُمْ لَمْ يَكْذِبُوا».',
    [['هُمْ لَا يَكْذِبُونَ','',''],['هُمْ لَا يَكْذِبُوا','',''],['هُمْ لَا يَكْذِبُ','','']],'« Ils n’ont pas menti » devient « ils ne mentent pas ». لَا nie sans agir : le ن revient.','«لَا» النَّافِيَةُ لَا تَعْمَلُ، فَتَعُودُ النُّونُ.'),
  S30(null,'« Nous vous inviterons demain. » Quelle forme est juste ?','كَيْفَ نَقُولُ «نَدْعُوكُمْ» فِي الْمُسْتَقْبَلِ؟',
    [['سَنَدْعُوكُمْ غَدًا','',''],['سَنَدْعُكُمْ غَدًا','',''],['سَنَدْعُوَكُمْ غَدًا','','']],'سَـ n’agit pas : le و reste, sans voyelle. La ḍamma est supposée.','السِّينُ لَا تَعْمَلُ، وَالضَّمَّةُ مُقَدَّرَةٌ عَلَى الْوَاوِ.')
];
L30.ui.quiz = newQuiz(L30.Q.length);

/* ---------- 6. Fiche ---------- */
/* Exemple d'école : référence null, affichée « Hors Coran » */
const FT = (head, rows) => `<div class="tbl-wrap"><table>
    <thead><tr>${head.map(h=>`<th>${T(...h)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(r=>`<tr class="${r[0]}"><td class="fam">${ar(r[1])}</td><td>${T(r[2],r[3])}</td><td>${ar(r[4][0])} ${r[4][1] ? `<small>${AN(r[4][1])}</small>` : refTag(null)}</td></tr>`).join('')}</tbody>
  </table></div>`;
const HS = [['Signe','الْعَلَامَةُ'],['Quand ?','مَتَى؟'],['Exemple','الْمِثَالُ']];
L30.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="card"><p style="margin:0">${T(`<b>Le ${ar('مُضَارِعٌ')} est au ${ar('رَفْعٌ')} quand aucun outil du ${ar('نَصْبٌ')} ni du ${ar('جَزْمٌ')} n’agit sur lui.</b> Il peut ouvrir la phrase, suivre un nom, ou suivre une particule sans effet.`,'<b>يُرْفَعُ الْمُضَارِعُ إِذَا لَمْ يَسْبِقْهُ نَاصِبٌ وَلَا جَازِمٌ</b>، سَوَاءٌ أَكَانَ فِي أَوَّلِ الْكَلَامِ أَمْ بَعْدَ اسْمٍ أَمْ بَعْدَ حَرْفٍ لَا يَعْمَلُ فِيهِ.')}</p></div>
  <p class="step-label">${T('Le signe du رَفْعٌ','عَلَامَةُ الرَّفْعِ')}</p>
  ${FT(HS,[
    ['zah','الضَّمَّةُ','d’ordinaire','فِي الْأَصْلِ',['لَا أَعْبُدُ','109:2']],
    ['muq','الضَّمَّةُ الْمُقَدَّرَةُ','le verbe finit par ا, و ou ي','آخِرُهُ حَرْفُ عِلَّةٍ',['وَاللَّهُ يَدْعُو','10:25']],
    ['far','ثُبُوتُ النُّونِ','verbes en ـُونَ, ـَانِ, ـِينَ','الْأَفْعَالُ الْخَمْسَةُ',['يَعْلَمُونَ مَا تَفْعَلُونَ','82:12']]])}
  <p class="step-label">${T('Devant le verbe, sans effet','حُرُوفٌ لَا تَعْمَلُ فِي الْمُضَارِعِ')}</p>
  ${FT([['Mot','الْحَرْفُ'],['Sens','الْمَعْنَى'],['Exemple','الْمِثَالُ']],[
    ['fiil','سَـ، سَوْفَ','le futur','الْمُسْتَقْبَلُ',['كَلَّا سَيَعْلَمُونَ','78:4']],
    ['zah','قَدْ','certes, parfois','التَّحْقِيقُ أَوِ التَّقْلِيلُ',['قَدْ نَرَىٰ','2:144']],
    ['mar','لَا، مَا','ne… pas, sans interdire','النَّفْيُ',['وَمَا يَشْعُرُونَ','2:9']],
    ['nak','هَلْ، أَ','une question','الِاسْتِفْهَامُ',['هَلْ يَسْتَوِي','39:9']],
    ['raf','لَوْ، إِذَا','si, quand','شَرْطٌ بِلَا جَزْمٍ',['لَوْ نَشَاءُ','56:65']]])}
  <p class="step-label">${T('Bilan du module : les trois états','خُلَاصَةُ إِعْرَابِ الْمُضَارِعِ')}</p>
  ${FT([['État','الْحُكْمُ'],['Ce qui le donne','سَبَبُهُ'],['Exemple','الْمِثَالُ']],[
    ['raf','رَفْعٌ','aucun outil (leçon 30)','لَا نَاصِبَ وَلَا جَازِمَ',['مَا تَفْعَلُونَ','82:12']],
    ['nasb','نَصْبٌ','un outil du نَصْبٌ (leçon 28)','سَبَقَهُ نَاصِبٌ',['وَلَنْ تَفْعَلُوا','2:24']],
    ['jazm','جَزْمٌ','un outil du جَزْمٌ (leçon 29)','سَبَقَهُ جَازِمٌ',['لَمْ تَفْعَلُوا','2:24']]])}
  <div class="note">${T(`Trois pièges. <b>1.</b> Le ن de « elles » n’est pas un signe : ${ar('يَتَرَبَّصْنَ')} (2:228) est figé. <b>2.</b> ${ar('إِنَّ')} et ${ar('أَنَّ')} n’agissent pas sur le verbe : ${ar('أَنَّ اللَّهَ يَعْلَمُ')} (9:78). <b>3.</b> Un ${ar('وَ')} peut ouvrir une nouvelle phrase : ${ar('وَيَتُوبُ اللَّهُ')} (9:15).`,
                         'اِنْتَبِهْ: <b>١.</b> نُونُ النِّسْوَةِ لَيْسَتْ عَلَامَةَ رَفْعٍ: «يَتَرَبَّصْنَ» مَبْنِيٌّ. <b>٢.</b> «إِنَّ» وَ«أَنَّ» لَا تَعْمَلَانِ فِي الْفِعْلِ: «أَنَّ اللَّهَ يَعْلَمُ». <b>٣.</b> قَدْ تَكُونُ الْوَاوُ لِلِاسْتِئْنَافِ: «وَيَتُوبُ اللَّهُ».')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Vérifie que le verbe n’est pas figé, cherche un outil qui agit sur lui et, s’il n’y en a pas, dis رَفْعٌ puis donne le signe.',
        'تَأَكَّدْ أَنَّ الْفِعْلَ مُعْرَبٌ، وَابْحَثْ عَنْ نَاصِبٍ أَوْ جَازِمٍ يَعْمَلُ فِيهِ، فَإِنْ لَمْ تَجِدْ فَهُوَ مَرْفُوعٌ، ثُمَّ اذْكُرْ عَلَامَتَهُ.')}
  </div>
  ${finishBlock(L30)}
  ${nextBlock(30)}`;

registerLesson(L30);
})();
