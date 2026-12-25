/* lessons/05-alamat-al-irab.js
   Leçon 5 — عَلَامَاتُ الْإِعْرَابِ (فَصْلٌ, livre p. 16-17 · PDF p. 25-27)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Trois sortes de signes : originel apparent (szah), originel supposé (smuq), dérivé (sfar). */
(function(){
const L5 = { id:'l5', idx:4, title:{fr:'Les signes de l’iʿrâb', ar:'عَلَامَاتُ الْإِعْرَابِ'}, titleAr:'عَلَامَاتُ الْإِعْرَابِ',
  labName:{fr:'Atelier', ar:'الْوَرْشَةُ'},
  corpus:false, // analyse pas encore comparée au Quranic Arabic Corpus : l'étape 4 ne le cite donc pas
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{w:0, s:'raf', pick:null, st:{}} } };

/* ---------- 1. Carte ---------- */
L5.schema = {
  h1:{fr:'La carte : quatre signes, cinq cachettes, sept remplacements', ar:'الْخَرِيطَةُ: أَرْبَعُ عَلَامَاتٍ، وَمَوَاضِعُ تَقْدِيرِهَا، وَمَا يَنُوبُ عَنْهَا'},
  prof:{fr:'À la leçon 4, tu as appris les quatre états. Voici maintenant les <b>signes</b> qui les montrent. Il y en a quatre. Parfois ils se cachent (5 cas), parfois un autre signe les remplace (7 cas). Déplie chaque branche.',
        ar:'عَرَفْتَ الْأَحْكَامَ الْأَرْبَعَةَ، وَهَذِهِ <b>عَلَامَاتُهَا</b>. قَدْ تُقَدَّرُ فِي خَمْسَةِ مَوَاضِعَ، وَقَدْ يَنُوبُ عَنْهَا غَيْرُهَا فِي سَبْعَةِ أَبْوَابٍ.'}
};
L5.tree = N('عَلَامَاتُ الْإِعْرَابِ','signes de la déclinaison','',I('Le signe, c’est ce qui, à la fin du mot, montre son état.','مَا يَدُلُّ عَلَى الْحُكْمِ فِي آخِرِ الْكَلِمَةِ.'),null,[
  N('الْأَصْلِيَّةُ','les quatre originels','zah',I('Un signe par état. En principe, on le voit et on l’entend : il est ظَاهِرٌ (apparent).','لِكُلِّ حُكْمٍ عَلَامَةٌ، وَالْأَصْلُ أَنْ تَكُونَ ظَاهِرَةً.'),null,[
    N('الضَّمَّةُ لِلرَّفْعِ','ḍamma → rafʿ',null,I('La ḍamma montre le رَفْعٌ, pour le nom et le مُضَارِعٌ.','تَدُلُّ عَلَى الرَّفْعِ.'),[['الْحَمْدُ','1:2'],['يَعْلَمُ','2:216']]),
    N('الْفَتْحَةُ لِلنَّصْبِ','fatḥa → naṣb',null,I('La fatḥa montre le نَصْبٌ, pour le nom et le مُضَارِعٌ.','تَدُلُّ عَلَى النَّصْبِ.'),[['الْإِنْسَانَ','96:6'],['يَقْدِرَ','90:5']]),
    N('الْكَسْرَةُ لِلْجَرِّ','kasra → jarr',null,I('La kasra montre le جَرٌّ, pour le nom seulement.','تَدُلُّ عَلَى الْجَرِّ فِي الِاسْمِ.'),[['الْفِيلِ','105:1']]),
    N('السُّكُونُ لِلْجَزْمِ','sukûn → jazm',null,I('Le sukûn montre le جَزْمٌ, pour le مُضَارِعٌ seulement.','يَدُلُّ عَلَى الْجَزْمِ فِي الْمُضَارِعِ.'),[['يَلِدْ','112:3']])
  ]),
  N('الْمُقَدَّرَةُ','supposés : 5 cas','muq',I('Le signe est bien là, mais la dernière lettre ne le laisse pas paraître : on le suppose.','الْعَلَامَةُ مَوْجُودَةٌ فِي التَّقْدِيرِ، وَلَا تَظْهَرُ عَلَى آخِرِ الْكَلِمَةِ.'),null,[
    N('الْمُضَافُ إِلَى يَاءِ الْمُتَكَلِّمِ','annexé à « mon, ma »',null,I('Le ي de « mon » impose une kasra juste avant lui : plus de place pour le vrai signe.','تَلْزَمُ الْكَسْرَةُ مَا قَبْلَ الْيَاءِ، فَلَا تَظْهَرُ الْعَلَامَةُ.'),[['صَدْرِي','20:25'],['جَنَّتِي','89:30']]),
    N('الْمَقْصُورُ','nom fini par un alif',null,I('Un nom déclinable qui finit par un alif (écrit ا ou ى). L’alif ne porte jamais de voyelle.','اسْمٌ مُعْرَبٌ آخِرُهُ أَلِفٌ لَازِمَةٌ.'),[['الْهُدَىٰ','96:11'],['الْأُولَىٰ','93:4']]),
    N('الْمَنْقُوصُ','nom fini par ـِي',null,I('Un nom déclinable qui finit par un ي après une kasra. Ḍamma et kasra supposées ; mais la fatḥa du نَصْبٌ se voit.','اسْمٌ مُعْرَبٌ آخِرُهُ يَاءٌ قَبْلَهَا كَسْرَةٌ. تَظْهَرُ عَلَيْهِ الْفَتْحَةُ وَحْدَهَا.'),[['الْمُهْتَدِي','7:178'],['الدَّاعِيَ','20:108']]),
    N('مُضَارِعٌ آخِرُهُ أَلِفٌ','verbe fini par un alif',null,I('Ḍamma et fatḥa supposées. Au جَزْمٌ, c’est autre chose : l’alif tombe.','تُقَدَّرُ الضَّمَّةُ وَالْفَتْحَةُ، وَفِي الْجَزْمِ تُحْذَفُ الْأَلِفُ.'),[['يَخْشَىٰ','87:10'],['لَيَطْغَىٰ','96:6']]),
    N('مُضَارِعٌ آخِرُهُ وَاوٌ أَوْ يَاءٌ','verbe fini par و ou ي',null,I('Seule la ḍamma est supposée. Au نَصْبٌ la fatḥa se voit ; au جَزْمٌ la lettre tombe.','تُقَدَّرُ الضَّمَّةُ وَحْدَهَا.'),[['يَدْعُو','84:11'],['يَهْدِي','17:9']])
  ]),
  N('الْفَرْعِيَّةُ','dérivés : 7 familles','far',I('Un autre signe prend la place de l’originel : une lettre, une autre voyelle, ou une lettre qui tombe.','عَلَامَاتٌ تَنُوبُ عَنِ الْأَصْلِيَّةِ: حَرْفٌ، أَوْ حَرَكَةٌ أُخْرَى، أَوْ حَذْفٌ.'),null,[
    N('فِي الْأَسْمَاءِ','cinq familles de noms',null,I('Trois familles remplacent la voyelle par une lettre, deux par une autre voyelle.','ثَلَاثَةُ أَبْوَابٍ تُعْرَبُ بِالْحُرُوفِ، وَبَابَانِ بِحَرَكَةٍ نَائِبَةٍ.'),null,[
      N('الْأَسْمَاءُ الْخَمْسَةُ','les cinq noms',null,I('Père, frère, beau-père, bouche, « doté de ». رَفْعٌ : و — نَصْبٌ : ا — جَرٌّ : ي.','تُرْفَعُ بِالْوَاوِ، وَتُنْصَبُ بِالْأَلِفِ، وَتُجَرُّ بِالْيَاءِ.'),[['أَبُونَا','28:23'],['أَبَانَا','12:8'],['أَبِينَا','12:8']]),
      N('الْمُثَنَّى','le duel',null,I('رَفْعٌ : ا — نَصْبٌ et جَرٌّ : ي.','يُرْفَعُ بِالْأَلِفِ، وَيُنْصَبُ وَيُجَرُّ بِالْيَاءِ.'),[['جَنَّتَانِ','55:46'],['عَيْنَيْنِ','90:8']]),
      N('جَمْعُ الْمُذَكَّرِ السَّالِمُ','pluriel masculin régulier',null,I('رَفْعٌ : و — نَصْبٌ et جَرٌّ : ي.','يُرْفَعُ بِالْوَاوِ، وَيُنْصَبُ وَيُجَرُّ بِالْيَاءِ.'),[['الْمُؤْمِنُونَ','23:1'],['الْمُؤْمِنِينَ','9:72']]),
      N('جَمْعُ الْمُؤَنَّثِ السَّالِمُ','pluriel en ـَات',null,I('Un seul remplacement : au نَصْبٌ, une kasra à la place de la fatḥa.','يُنْصَبُ بِالْكَسْرَةِ نِيَابَةً عَنِ الْفَتْحَةِ.'),[['السَّمَاوَاتِ','29:44']]),
      N('الْمَمْنُوعُ مِنَ الصَّرْفِ','le nom sans tanwîn',null,I('Un seul remplacement : au جَرٌّ, une fatḥa à la place de la kasra.','يُجَرُّ بِالْفَتْحَةِ نِيَابَةً عَنِ الْكَسْرَةِ.'),[['إِلَىٰ إِبْرَاهِيمَ','2:125'],['بِمَصَابِيحَ','67:5']])
    ]),
    N('فِي الْمُضَارِعِ','deux familles de verbes',null,I('Le signe est une lettre qui reste ou qui tombe.','عَلَامَتُهَا ثُبُوتُ حَرْفٍ أَوْ حَذْفُهُ.'),null,[
      N('الْأَفْعَالُ الْخَمْسَةُ','les cinq verbes',null,I('Le مُضَارِعٌ terminé par ـَانِ, ـُونَ ou ـِينَ. رَفْعٌ : le ن reste. نَصْبٌ et جَزْمٌ : le ن tombe.','تُرْفَعُ بِثُبُوتِ النُّونِ، وَتُنْصَبُ وَتُجْزَمُ بِحَذْفِهَا.'),[['تَعْلَمُونَ','102:3'],['لَمْ تَفْعَلُوا','2:24']]),
      N('الْمُعْتَلُّ الْآخِرِ','fini par ا, و ou ي',null,I('Au جَزْمٌ, la lettre faible de la fin tombe.','يُجْزَمُ بِحَذْفِ حَرْفِ الْعِلَّةِ.'),[['وَلَمْ يَخْشَ','9:18'],['وَلَا تَدْعُ','28:88'],['يَهْدِ','64:11']])
    ])
  ])
]);

/* ---------- 2. Le prof ---------- */
const chip = k => `<span class="chip ${CATS[k].col}">${ar(CATS[k].ar)}</span>`;
/* Lignes [texte avec <b>, état, référence, signe {fr,ar}, sorte de signe] */
const ROWS = rows => `<div class="mv">${rows.map((r,i)=>`<div class="mvrow ${CATS[r[1]].col}" style="--i:${i}"><span class="mw" lang="ar">${r[0]}</span><span class="lab">${chip(r[1])}<br>${L(r[2])}<br>${refTag(r[3])}</span></div>`).join('')}</div>`;
const HEAD = (k, t) => `<div class="mv-head ${CATS[k].col}"><span class="tag" lang="ar">${t}</span></div>`;
L5.prof = [
  () => `${K2()}
    <h1>${T('Quatre états, quatre signes','أَرْبَعَةُ أَحْكَامٍ وَأَرْبَعُ عَلَامَاتٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Un état ne se voit pas tout seul : il lui faut un <b>signe</b> (${ar('عَلَامَةٌ')}) sur la dernière lettre. Chaque état a le sien. Ce sont les signes <b>originels</b> (${ar('أَصْلِيَّةٌ')}) :`,
             'لِكُلِّ حُكْمٍ عَلَامَةٌ تَدُلُّ عَلَيْهِ فِي آخِرِ الْكَلِمَةِ. وَهَذِهِ هِيَ الْعَلَامَاتُ <b>الْأَصْلِيَّةُ</b>:')}</p>
    </div>
    <div class="hk-grid">
      ${[['الْحَمْ<b>دُ</b>','raf','1:2',{fr:'la ḍamma',ar:'الضَّمَّةُ'}],['الْإِنْسَا<b>نَ</b>','nasb','96:6',{fr:'la fatḥa',ar:'الْفَتْحَةُ'}],['الْفِي<b>لِ</b>','jarr','105:1',{fr:'la kasra',ar:'الْكَسْرَةُ'}],['يَجْعَ<b>لْ</b>','jazm','105:2',{fr:'le sukûn',ar:'السُّكُونُ'}]]
        .map((h,i)=>`<div class="hk ${CATS[h[1]].col}" style="--i:${i}"><span class="k" lang="ar">${CATS[h[1]].ar}</span><span class="hw" lang="ar">${h[0]}</span><span>${L(h[3])}</span><span class="r">${refTag(h[2])}</span></div>`).join('')}
    </div>
    <div class="note">${T('Si tous les mots faisaient cela, la leçon serait finie. Mais certaines fins de mots cachent le signe, et d’autres en utilisent un autre. C’est ce que tu vas apprendre à reconnaître.','وَلَكِنْ مِنَ الْكَلِمَاتِ مَا تَخْتَفِي عَلَامَتُهُ، وَمِنْهَا مَا تَنُوبُ عَنْ عَلَامَتِهِ عَلَامَةٌ أُخْرَى.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Trois sortes de signes','ثَلَاثُ صُوَرٍ لِلْعَلَامَةِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Un seul verset te montre les trois. Regarde bien la fin de chaque mot :','آيَةٌ وَاحِدَةٌ تَجْمَعُ الصُّوَرَ الثَّلَاثَ. انْظُرْ إِلَى آخِرِ كُلِّ كَلِمَةٍ:')}</p>
    </div>
    ${ROWS([['زَيَّنَّا السَّمَا<b>ءَ</b>','szah',{fr:'نَصْبٌ : je vois la fatḥa',ar:'نَصْبٌ بِالْفَتْحَةِ'},'67:5'],
            ['الدُّنْ<b>يَا</b>','smuq',{fr:'نَصْبٌ : l’alif cache la fatḥa',ar:'نَصْبٌ، وَالْفَتْحَةُ مُقَدَّرَةٌ'},'67:5'],
            ['بِمَصَابِي<b>حَ</b>','sfar',{fr:'جَرٌّ : une fatḥa au lieu d’une kasra',ar:'جَرٌّ بِالْفَتْحَةِ لَا بِالْكَسْرَةِ'},'67:5']])}
    <p class="trans">${T('« Nous avons orné le ciel le plus proche de lampes. »','')}</p>
    <div class="card" style="margin-top:12px">
      <p style="margin:0 0 6px">${T(`<b>1. Est-ce que je vois le signe ?</b> Oui : il est ${ar('ظَاهِرٌ')}, apparent. Non : il est ${ar('مُقَدَّرٌ')}, supposé.`,'<b>١. هَلْ تَظْهَرُ الْعَلَامَةُ؟</b> نَعَمْ: ظَاهِرَةٌ. لَا: مُقَدَّرَةٌ.')}</p>
      <p style="margin:0">${T(`<b>2. Est-ce le signe habituel ?</b> Oui : il est ${ar('أَصْلِيٌّ')}, originel. Non : il est ${ar('فَرْعِيٌّ')}, dérivé.`,'<b>٢. هَلْ هِيَ الْعَلَامَةُ الْمُعْتَادَةُ؟</b> نَعَمْ: أَصْلِيَّةٌ. لَا: فَرْعِيَّةٌ.')}</p>
    </div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Le signe caché : trois noms','الْعَلَامَةُ الْمُقَدَّرَةُ فِي الْأَسْمَاءِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Dans ces trois noms, la dernière lettre empêche le signe de paraître. Le mot a son état, et son signe existe : on le <b>suppose</b>.',
             'فِي هَذِهِ الْأَسْمَاءِ يَمْنَعُ آخِرُ الْكَلِمَةِ ظُهُورَ الْعَلَامَةِ، فَنُقَدِّرُهَا.')}</p>
    </div>
    ${ROWS([['اشْرَحْ لِي صَدْ<b>رِي</b>','smuq',{fr:'le ي de « mon » impose la kasra',ar:'مُضَافٌ إِلَى يَاءِ الْمُتَكَلِّمِ'},'20:25'],
            ['عَلَى الْهُدَ<b>ىٰ</b>','smuq',{fr:'مَقْصُورٌ : un alif ne porte rien',ar:'مَقْصُورٌ: آخِرُهُ أَلِفٌ'},'96:11'],
            ['فَهُوَ الْمُهْتَ<b>دِي</b>','smuq',{fr:'مَنْقُوصٌ : ḍamma trop lourde sur ي',ar:'مَنْقُوصٌ: آخِرُهُ يَاءٌ'},'7:178'],
            ['يَتَّبِعُونَ الدَّاعِ<b>يَ</b>','szah',{fr:'مَنْقُوصٌ au نَصْبٌ : elle se voit',ar:'مَنْقُوصٌ مَنْصُوبٌ: ظَهَرَتْ'},'20:108']])}
    <div class="note">${T(`L’exception à retenir est la dernière ligne : la fatḥa est légère, donc le ${ar('ي')} du ${ar('مَنْقُوصٌ')} la porte sans peine. L’alif, lui, ne porte jamais aucune voyelle.`,
                           'الْفَتْحَةُ خَفِيفَةٌ فَتَظْهَرُ عَلَى الْيَاءِ، أَمَّا الْأَلِفُ فَلَا تَظْهَرُ عَلَيْهَا حَرَكَةٌ أَبَدًا.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Le verbe à fin faible','الْمُضَارِعُ الْمُعْتَلُّ الْآخِرِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Un ${ar('مُضَارِعٌ')} peut finir par ${ar('ا')}, ${ar('و')} ou ${ar('ي')} : ce sont les lettres faibles. Suis le même verbe dans ses trois états.`,
             'إِذَا كَانَ آخِرُ الْمُضَارِعِ أَلِفًا أَوْ وَاوًا أَوْ يَاءً فَهُوَ مُعْتَلُّ الْآخِرِ. تَتَبَّعِ الْفِعْلَ فِي أَحْكَامِهِ الثَّلَاثَةِ.')}</p>
    </div>
    ${HEAD('fiil','يَدْعُو')}
    ${ROWS([['فَسَوْفَ يَدْ<b>عُو</b>','smuq',{fr:'رَفْعٌ : ḍamma supposée',ar:'رَفْعٌ: ضَمَّةٌ مُقَدَّرَةٌ'},'84:11'],
            ['لَنْ نَدْعُ<b>وَ</b>','szah',{fr:'نَصْبٌ : fatḥa apparente',ar:'نَصْبٌ: فَتْحَةٌ ظَاهِرَةٌ'},'18:14'],
            ['وَلَا تَدْ<b>عُ</b>','sfar',{fr:'جَزْمٌ : le و est tombé',ar:'جَزْمٌ: حُذِفَتِ الْوَاوُ'},'28:88']])}
    ${HEAD('fiil','يَخْشَى')}
    ${ROWS([['مَنْ يَخْ<b>شَىٰ</b>','smuq',{fr:'رَفْعٌ : ḍamma supposée',ar:'رَفْعٌ: ضَمَّةٌ مُقَدَّرَةٌ'},'87:10'],
            ['أَحَقُّ أَنْ تَخْ<b>شَا</b>هُ','smuq',{fr:'نَصْبٌ : fatḥa supposée aussi',ar:'نَصْبٌ: فَتْحَةٌ مُقَدَّرَةٌ'},'33:37'],
            ['وَلَمْ يَخْ<b>شَ</b>','sfar',{fr:'جَزْمٌ : l’alif est tombé',ar:'جَزْمٌ: حُذِفَتِ الْأَلِفُ'},'9:18']])}
    <div class="note">${T(`Au ${ar('جَزْمٌ')}, c’est la <b>chute de la lettre</b> qui sert de signe. La petite voyelle qui reste (${ar('تَدْعُ')}, ${ar('يَخْشَ')}) était déjà dans le verbe : ce n’est pas le signe.`,
                           'عَلَامَةُ الْجَزْمِ هُنَا حَذْفُ حَرْفِ الْعِلَّةِ، وَالْحَرَكَةُ الْبَاقِيَةُ دَلِيلٌ عَلَى الْمَحْذُوفِ لَا عَلَامَةُ إِعْرَابٍ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Une lettre à la place : les cinq noms','الْأَسْمَاءُ الْخَمْسَةُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`${ar('أَبٌ')} (père), ${ar('أَخٌ')} (frère), ${ar('حَمٌ')} (beau-père), ${ar('فُو')} (bouche) et ${ar('ذُو')} (doté de) : quand un autre nom ou un pronom les suit, leur signe devient une <b>lettre longue</b>. Regarde « notre père » :`,
             'أَبٌ وَأَخٌ وَحَمٌ وَفُو وَذُو: عَلَامَتُهَا <b>حَرْفٌ</b> لَا حَرَكَةٌ. انْظُرْ إِلَى «أَبٍ» فِي أَحْكَامِهِ الثَّلَاثَةِ:')}</p>
    </div>
    ${ROWS([['وَأَ<b>بُو</b>نَا شَيْخٌ كَبِيرٌ','raf',{fr:'و à la place de la ḍamma',ar:'بِالْوَاوِ'},'28:23'],
            ['إِنَّ أَ<b>بَا</b>نَا','nasb',{fr:'ا à la place de la fatḥa',ar:'بِالْأَلِفِ'},'12:8'],
            ['أَحَبُّ إِلَىٰ أَ<b>بِي</b>نَا','jarr',{fr:'ي à la place de la kasra',ar:'بِالْيَاءِ'},'12:8']])}
    <div class="note">${T(`Astuce : chaque voyelle s’est simplement allongée. Ḍamma → ${ar('و')}, fatḥa → ${ar('ا')}, kasra → ${ar('ي')}. Attention, « mon père » (${ar('أَبِي')}) suit la règle du ${ar('ي')} de « mon » : signe supposé.`,
                           'كَأَنَّ الْحَرَكَةَ طَالَتْ فَصَارَتْ حَرْفًا. وَأَمَّا «أَبِي» بِيَاءِ الْمُتَكَلِّمِ فَعَلَامَتُهُ مُقَدَّرَةٌ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Une lettre à la place : duel et pluriel masculin','الْمُثَنَّى وَجَمْعُ الْمُذَكَّرِ السَّالِمُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Ici, deux formes seulement pour trois états : le ${ar('نَصْبٌ')} et le ${ar('جَرٌّ')} partagent toujours le ${ar('ي')}.`,
             'صُورَتَانِ لِثَلَاثَةِ أَحْكَامٍ: النَّصْبُ وَالْجَرُّ كِلَاهُمَا بِالْيَاءِ.')}</p>
    </div>
    ${HEAD('sfar','الْمُثَنَّى')}
    ${ROWS([['مَقَامَ رَبِّهِ جَنَّ<b>تَا</b>نِ','raf',{fr:'deux : l’alif',ar:'بِالْأَلِفِ'},'55:46'],
            ['أَلَمْ نَجْعَلْ لَهُ عَيْنَ<b>يْ</b>نِ','nasb',{fr:'deux : le ي',ar:'بِالْيَاءِ'},'90:8'],
            ['كِلْتَا الْجَنَّتَ<b>يْ</b>نِ','jarr',{fr:'deux : le ي',ar:'بِالْيَاءِ'},'18:33']])}
    ${HEAD('sfar','جَمْعُ الْمُذَكَّرِ السَّالِمُ')}
    ${ROWS([['قَدْ أَفْلَحَ الْمُؤْمِ<b>نُو</b>نَ','raf',{fr:'plusieurs : le و',ar:'بِالْوَاوِ'},'23:1'],
            ['وَعَدَ اللَّهُ الْمُؤْمِ<b>نِي</b>نَ','nasb',{fr:'plusieurs : le ي',ar:'بِالْيَاءِ'},'9:72'],
            ['رَضِيَ اللَّهُ عَنِ الْمُؤْمِ<b>نِي</b>نَ','jarr',{fr:'plusieurs : le ي',ar:'بِالْيَاءِ'},'48:18']])}
    <div class="note">${T(`Piège : la voyelle du ${ar('ن')} final n’est <b>pas</b> le signe. Elle ne bouge jamais. Elle t’aide pourtant à distinguer : ${ar('ـَيْنِ')} pour deux, ${ar('ـِينَ')} pour plusieurs.`,
                           'حَرَكَةُ النُّونِ لَيْسَتْ عَلَامَةَ إِعْرَابٍ، وَلَكِنَّهَا تُفَرِّقُ بَيْنَ الْمُثَنَّى «ـَيْنِ» وَالْجَمْعِ «ـِينَ».')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Une voyelle à la place d’une autre','حَرَكَةٌ تَنُوبُ عَنْ حَرَكَةٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Deux familles en miroir. Chacune n’a qu’<b>une seule</b> irrégularité : le reste suit la règle de base.','بَابَانِ مُتَقَابِلَانِ، فِي كُلٍّ مِنْهُمَا نِيَابَةٌ وَاحِدَةٌ.')}</p>
    </div>
    ${HEAD('sfar','جَمْعُ الْمُؤَنَّثِ السَّالِمُ')}
    ${ROWS([['وَالْمُؤْمِنُونَ وَالْمُؤْمِنَا<b>تُ</b>','szah',{fr:'رَفْعٌ : ḍamma, normal',ar:'رَفْعٌ بِالضَّمَّةِ'},'9:71'],
            ['خَلَقَ اللَّهُ السَّمَاوَا<b>تِ</b>','sfar',{fr:'نَصْبٌ : kasra au lieu de fatḥa',ar:'نَصْبٌ بِالْكَسْرَةِ'},'29:44'],
            ['رَبُّ السَّمَاوَا<b>تِ</b>','szah',{fr:'جَرٌّ : kasra, normal',ar:'جَرٌّ بِالْكَسْرَةِ'},'18:14']])}
    ${HEAD('sfar','الْمَمْنُوعُ مِنَ الصَّرْفِ')}
    ${ROWS([['وَإِذْ يَرْفَعُ إِبْرَاهِي<b>مُ</b>','szah',{fr:'رَفْعٌ : ḍamma, normal',ar:'رَفْعٌ بِالضَّمَّةِ'},'2:127'],
            ['وَاذْكُرْ فِي الْكِتَابِ إِبْرَاهِي<b>مَ</b>','szah',{fr:'نَصْبٌ : fatḥa, normal',ar:'نَصْبٌ بِالْفَتْحَةِ'},'19:41'],
            ['وَعَهِدْنَا إِلَىٰ إِبْرَاهِي<b>مَ</b>','sfar',{fr:'جَرٌّ : fatḥa au lieu de kasra',ar:'جَرٌّ بِالْفَتْحَةِ'},'2:125']])}
    <div class="note">${T(`Le ${ar('مَمْنُوعٌ مِنَ الصَّرْفِ')} est un nom qui ne prend jamais de tanwîn. Pour l’instant, retiens deux groupes fréquents : beaucoup de noms de prophètes (${ar('إِبْرَاهِيمُ، يُوسُفُ')}) et les pluriels du type ${ar('مَسَاجِدُ، مَصَابِيحُ')}.`,
                           'الْمَمْنُوعُ مِنَ الصَّرْفِ اسْمٌ لَا يُنَوَّنُ، وَمِنْهُ كَثِيرٌ مِنْ أَسْمَاءِ الْأَنْبِيَاءِ، وَمَا كَانَ عَلَى وَزْنِ «مَسَاجِدَ» وَ«مَصَابِيحَ».')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`Le ${ar('ن')} qui reste ou qui tombe`,'الْأَفْعَالُ الْخَمْسَةُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`On appelle « les cinq verbes » tout ${ar('مُضَارِعٌ')} terminé par ${ar('ـَانِ')}, ${ar('ـُونَ')} ou ${ar('ـِينَ')} (vous deux, eux, toi au féminin…). Leur signe est le ${ar('ن')} lui-même : il <b>reste</b>, ou il <b>tombe</b>.`,
             'كُلُّ مُضَارِعٍ اتَّصَلَتْ بِهِ أَلِفُ الِاثْنَيْنِ أَوْ وَاوُ الْجَمَاعَةِ أَوْ يَاءُ الْمُخَاطَبَةِ. عَلَامَتُهُ النُّونُ: تَثْبُتُ أَوْ تُحْذَفُ.')}</p>
    </div>
    ${ROWS([['يَعْلَمُونَ مَا تَفْعَلُو<b>نَ</b>','raf',{fr:'le ن reste',ar:'بِثُبُوتِ النُّونِ'},'82:12'],
            ['وَلَنْ تَفْعَلُ<b>وا</b>','nasb',{fr:'le ن est tombé',ar:'بِحَذْفِ النُّونِ'},'2:24'],
            ['فَإِنْ لَمْ تَفْعَلُ<b>وا</b>','jazm',{fr:'le ن est tombé',ar:'بِحَذْفِ النُّونِ'},'2:24']])}
    <div class="note">${T(`Le ${ar('و')} de ${ar('تَفْعَلُونَ')} n’est pas un signe : c’est le pronom « vous », le sujet du verbe. L’alif écrit après lui dans ${ar('تَفْعَلُوا')} ne se prononce pas : il prend la place laissée par le ${ar('ن')}.`,
                           'الْوَاوُ فِي «تَفْعَلُونَ» ضَمِيرٌ لَا عَلَامَةٌ، وَالْأَلِفُ بَعْدَهَا فِي «تَفْعَلُوا» تُكْتَبُ وَلَا تُنْطَقُ.')}</div>${REPLAY()}`
];

/* ---------- 3. L'atelier des signes ---------- */
const SG = {
  damma:{ar:'الضَّمَّةُ', fr:'la ḍamma'}, fatha:{ar:'الْفَتْحَةُ', fr:'la fatḥa'}, kasra:{ar:'الْكَسْرَةُ', fr:'la kasra'}, sukun:{ar:'السُّكُونُ', fr:'le sukûn'},
  waw:{ar:'الْوَاوُ', fr:'la lettre و'}, alif:{ar:'الْأَلِفُ', fr:'la lettre ا'}, ya:{ar:'الْيَاءُ', fr:'la lettre ي'},
  nun:{ar:'ثُبُوتُ النُّونِ', fr:'le ن reste'}, nonun:{ar:'حَذْفُ النُّونِ', fr:'le ن tombe'}, hadhf:{ar:'حَذْفُ الْعِلَّةِ', fr:'la lettre faible tombe'}
};
const CHOICES = {n:['damma','fatha','kasra','waw','alif','ya'], v:['damma','fatha','sukun','nun','nonun','hadhf']};
/* c : pour chaque état, [verset avec la fin en <b>, signe, 'S:V', sorte de signe] */
const FAM = [
  {id:'rabb', t:'رَبٌّ', k:'n', f:{fr:'nom ordinaire',ar:'اسْمٌ مُفْرَدٌ'}, r:{fr:'Un nom ordinaire suit la règle de base : ḍamma, fatḥa, kasra.',ar:'يُعْرَبُ بِالْحَرَكَاتِ الْأَصْلِيَّةِ.'},
    c:{raf:['فَعَلَ رَ<b>بُّ</b>كَ','damma','105:1','szah'], nasb:['فَلْيَعْبُدُوا رَ<b>بَّ</b> هَٰذَا الْبَيْتِ','fatha','106:3','szah'], jarr:['لِلَّهِ رَ<b>بِّ</b> الْعَالَمِينَ','kasra','1:2','szah']}},
  {id:'ab', t:'أَبُونَا', k:'n', f:{fr:'un des cinq noms',ar:'مِنَ الْأَسْمَاءِ الْخَمْسَةِ'}, r:{fr:'Les cinq noms allongent la voyelle : و, ا, ي.',ar:'تُرْفَعُ بِالْوَاوِ، وَتُنْصَبُ بِالْأَلِفِ، وَتُجَرُّ بِالْيَاءِ.'},
    c:{raf:['وَأَ<b>بُو</b>نَا شَيْخٌ كَبِيرٌ','waw','28:23','sfar'], nasb:['إِنَّ أَ<b>بَا</b>نَا','alif','12:8','sfar'], jarr:['إِلَىٰ أَ<b>بِي</b>نَا','ya','12:8','sfar']}},
  {id:'jannatan', t:'جَنَّتَانِ', k:'n', f:{fr:'duel',ar:'مُثَنًّى'}, r:{fr:'Le duel : ا au رَفْعٌ, ي pour les deux autres états.',ar:'يُرْفَعُ بِالْأَلِفِ، وَيُنْصَبُ وَيُجَرُّ بِالْيَاءِ.'},
    c:{raf:['مَقَامَ رَبِّهِ جَنَّ<b>تَا</b>نِ','alif','55:46','sfar'], nasb:['أَلَمْ نَجْعَلْ لَهُ عَيْنَ<b>يْ</b>نِ','ya','90:8','sfar'], jarr:['كِلْتَا الْجَنَّتَ<b>يْ</b>نِ','ya','18:33','sfar']}},
  {id:'muminun', t:'مُؤْمِنُونَ', k:'n', f:{fr:'pluriel masculin régulier',ar:'جَمْعُ مُذَكَّرٍ سَالِمٌ'}, r:{fr:'Le pluriel masculin régulier : و au رَفْعٌ, ي pour les deux autres états.',ar:'يُرْفَعُ بِالْوَاوِ، وَيُنْصَبُ وَيُجَرُّ بِالْيَاءِ.'},
    c:{raf:['قَدْ أَفْلَحَ الْمُؤْمِ<b>نُو</b>نَ','waw','23:1','sfar'], nasb:['وَعَدَ اللَّهُ الْمُؤْمِ<b>نِي</b>نَ','ya','9:72','sfar'], jarr:['رَضِيَ اللَّهُ عَنِ الْمُؤْمِ<b>نِي</b>نَ','ya','48:18','sfar']}},
  {id:'samawat', t:'سَمَاوَاتٌ', k:'n', f:{fr:'pluriel en ـَات',ar:'جَمْعُ مُؤَنَّثٍ سَالِمٌ'}, r:{fr:'Le pluriel en ـَات ne connaît pas la fatḥa : kasra au نَصْبٌ comme au جَرٌّ.',ar:'يُنْصَبُ وَيُجَرُّ بِالْكَسْرَةِ.'},
    c:{raf:['تَكَادُ السَّمَاوَا<b>تُ</b>','damma','19:90','szah'], nasb:['خَلَقَ اللَّهُ السَّمَاوَا<b>تِ</b>','kasra','29:44','sfar'], jarr:['رَبُّ السَّمَاوَا<b>تِ</b>','kasra','18:14','szah']}},
  {id:'ibrahim', t:'إِبْرَاهِيمُ', k:'n', f:{fr:'nom sans tanwîn',ar:'مَمْنُوعٌ مِنَ الصَّرْفِ'}, r:{fr:'Le nom sans tanwîn évite la kasra : fatḥa au جَرٌّ comme au نَصْبٌ.',ar:'يُنْصَبُ وَيُجَرُّ بِالْفَتْحَةِ.'},
    c:{raf:['وَإِذْ يَرْفَعُ إِبْرَاهِي<b>مُ</b>','damma','2:127','szah'], nasb:['وَاذْكُرْ فِي الْكِتَابِ إِبْرَاهِي<b>مَ</b>','fatha','19:41','szah'], jarr:['وَعَهِدْنَا إِلَىٰ إِبْرَاهِي<b>مَ</b>','fatha','2:125','sfar']}},
  {id:'huda', t:'الْهُدَى', k:'n', f:{fr:'مَقْصُورٌ, fini par un alif',ar:'اسْمٌ مَقْصُورٌ'}, r:{fr:'Les signes sont les originels, mais l’alif les cache tous les trois.',ar:'تُقَدَّرُ عَلَى الْأَلِفِ الْحَرَكَاتُ كُلُّهَا.'},
    c:{raf:['إِنَّ هُدَى اللَّهِ هُوَ الْهُ<b>دَىٰ</b>','damma','2:120','smuq'], nasb:['إِنَّ هُ<b>دَى</b> اللَّهِ','fatha','2:120','smuq'], jarr:['عَلَى الْهُ<b>دَىٰ</b>','kasra','96:11','smuq']}},
  {id:'aydi', t:'الْأَيْدِي', k:'n', f:{fr:'مَنْقُوصٌ, fini par ـِي',ar:'اسْمٌ مَنْقُوصٌ'}, r:{fr:'Le ي cache la ḍamma et la kasra, mais il laisse voir la fatḥa.',ar:'تُقَدَّرُ الضَّمَّةُ وَالْكَسْرَةُ، وَتَظْهَرُ الْفَتْحَةُ.'},
    c:{raf:['بِمَا كَسَبَتْ أَيْ<b>دِي</b> النَّاسِ','damma','30:41','smuq'], nasb:['كَفَّ أَيْدِ<b>يَ</b>هُمْ','fatha','48:24','szah'], jarr:['بِأَيْدِيهِمْ وَأَيْ<b>دِي</b> الْمُؤْمِنِينَ','kasra','59:2','smuq']}},
  {id:'sadri', t:'صَدْرِي', k:'n', f:{fr:'annexé au ي de « mon »',ar:'مُضَافٌ إِلَى يَاءِ الْمُتَكَلِّمِ'}, r:{fr:'Les signes sont les originels, mais la kasra imposée par le ي de « mon » les cache.',ar:'تُقَدَّرُ الْحَرَكَاتُ عَلَى مَا قَبْلَ الْيَاءِ.'},
    c:{raf:['وَكَانَتِ امْرَأَ<b>تِي</b> عَاقِرًا','damma','19:5','smuq'], nasb:['اشْرَحْ لِي صَدْ<b>رِي</b>','fatha','20:25','smuq'], jarr:['فَادْخُلِي فِي عِبَا<b>دِي</b>','kasra','89:29','smuq']}},
  {id:'yalam', t:'يَعْلَمُ', k:'v', f:{fr:'مُضَارِعٌ ordinaire',ar:'مُضَارِعٌ صَحِيحُ الْآخِرِ'}, r:{fr:'Un مُضَارِعٌ ordinaire suit la règle de base : ḍamma, fatḥa, sukûn.',ar:'يُعْرَبُ بِالْعَلَامَاتِ الْأَصْلِيَّةِ.'},
    c:{raf:['وَاللَّهُ يَعْلَ<b>مُ</b>','damma','2:216','szah'], nasb:['أَنْ لَنْ يَقْدِ<b>رَ</b> عَلَيْهِ أَحَدٌ','fatha','90:5','szah'], jazm:['أَلَمْ يَعْلَ<b>مْ</b>','sukun','96:14','szah']}},
  {id:'tafalun', t:'تَفْعَلُونَ', k:'v', f:{fr:'un des cinq verbes',ar:'مِنَ الْأَفْعَالِ الْخَمْسَةِ'}, r:{fr:'Les cinq verbes : le ن reste au رَفْعٌ, il tombe aux deux autres états.',ar:'تُرْفَعُ بِثُبُوتِ النُّونِ، وَتُنْصَبُ وَتُجْزَمُ بِحَذْفِهَا.'},
    c:{raf:['يَعْلَمُونَ مَا تَفْعَلُو<b>نَ</b>','nun','82:12','sfar'], nasb:['وَلَنْ تَفْعَلُ<b>وا</b>','nonun','2:24','sfar'], jazm:['فَإِنْ لَمْ تَفْعَلُ<b>وا</b>','nonun','2:24','sfar']}},
  {id:'yakhsha', t:'يَخْشَى', k:'v', f:{fr:'verbe fini par un alif',ar:'مُضَارِعٌ آخِرُهُ أَلِفٌ'}, r:{fr:'L’alif cache la ḍamma et la fatḥa ; au جَزْمٌ, il tombe.',ar:'تُقَدَّرُ الضَّمَّةُ وَالْفَتْحَةُ، وَيُجْزَمُ بِحَذْفِ الْأَلِفِ.'},
    c:{raf:['سَيَذَّكَّرُ مَنْ يَخْ<b>شَىٰ</b>','damma','87:10','smuq'], nasb:['أَحَقُّ أَنْ تَخْ<b>شَا</b>هُ','fatha','33:37','smuq'], jazm:['وَلَمْ يَخْ<b>شَ</b> إِلَّا اللَّهَ','hadhf','9:18','sfar']}},
  {id:'yadu', t:'يَدْعُو', k:'v', f:{fr:'verbe fini par و',ar:'مُضَارِعٌ آخِرُهُ وَاوٌ'}, r:{fr:'Le و cache la ḍamma, laisse voir la fatḥa, et tombe au جَزْمٌ.',ar:'تُقَدَّرُ الضَّمَّةُ، وَتَظْهَرُ الْفَتْحَةُ، وَيُجْزَمُ بِحَذْفِ الْوَاوِ.'},
    c:{raf:['فَسَوْفَ يَدْ<b>عُو</b> ثُبُورًا','damma','84:11','smuq'], nasb:['لَنْ نَدْعُ<b>وَ</b> مِنْ دُونِهِ إِلَٰهًا','fatha','18:14','szah'], jazm:['وَلَا تَدْ<b>عُ</b> مَعَ اللَّهِ','hadhf','28:88','sfar']}},
  {id:'yahdi', t:'يَهْدِي', k:'v', f:{fr:'verbe fini par ي',ar:'مُضَارِعٌ آخِرُهُ يَاءٌ'}, r:{fr:'Le ي cache la ḍamma, laisse voir la fatḥa, et tombe au جَزْمٌ.',ar:'تُقَدَّرُ الضَّمَّةُ، وَتَظْهَرُ الْفَتْحَةُ، وَيُجْزَمُ بِحَذْفِ الْيَاءِ.'},
    c:{raf:['إِنَّ هَٰذَا الْقُرْآنَ يَهْ<b>دِي</b>','damma','17:9','smuq'], nasb:['لِيُبَيِّنَ لَكُمْ وَيَهْدِ<b>يَ</b>كُمْ','fatha','4:26','szah'], jazm:['وَمَنْ يُؤْمِنْ بِاللَّهِ يَهْ<b>دِ</b> قَلْبَهُ','hadhf','64:11','sfar']}}
];
const TOTAL = FAM.length * 3;
const KIND = {szah:{fr:'originel et apparent',ar:'أَصْلِيَّةٌ ظَاهِرَةٌ'}, smuq:{fr:'originel, mais supposé : on ne le voit pas',ar:'أَصْلِيَّةٌ مُقَدَّرَةٌ'}, sfar:{fr:'dérivé : il remplace le signe habituel',ar:'فَرْعِيَّةٌ نَائِبَةٌ عَنِ الْأَصْلِيَّةِ'}};
if (saved.lab5) L5.ui.lab.st = saved.lab5;
L5.renderLab = () => {
  const d = L5.ui.lab, w = FAM[d.w], cell = w.c[d.s], found = !!d.st[w.id+'-'+d.s];
  const n = Object.keys(d.st).length, bad = d.pick && d.pick !== cell[1];
  const famDone = x => Object.keys(x.c).every(s => d.st[x.id+'-'+s]);
  let word = w.t, cls = '', msg = T(`Quel signe porte ce mot au ${ar(CATS[d.s].ar)} ?`, `مَا عَلَامَةُ ${{raf:'رَفْعِهِ',nasb:'نَصْبِهِ',jarr:'جَرِّهِ',jazm:'جَزْمِهِ'}[d.s]}؟`);
  if (bad){
    cls = 'bad';
    msg = `<b style="color:var(--bad)">${T('Pas celui-là.','لَيْسَتْ هَذِهِ.')}</b> ${L(w.r)}`;
  } else if (found){
    word = cell[0]; cls = 'case ' + CATS[cell[3]].col;
    msg = `<span class="chip ${CATS[cell[3]].col}">${LANG==='ar' ? ar(SG[cell[1]].ar) : L(SG[cell[1]])}</span> ${T('Signe','عَلَامَةٌ')} ${L(KIND[cell[3]])}.<br>${L(w.r)}<div style="margin-top:6px">${refTag(cell[2])}</div>`;
  }
  return `
    <p class="kicker">${T('Étape 3 · L’atelier','الْخُطْوَةُ ٣ · الْوَرْشَةُ')}</p>
    <h1>${T('Trouve le bon signe','اخْتَرِ الْعَلَامَةَ الصَّحِيحَةَ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Choisis un mot, un état, puis son signe : un verset te répond. Si le signe est caché, donne celui qu’on devrait entendre.',
             'اخْتَرْ كَلِمَةً ثُمَّ حُكْمًا ثُمَّ الْعَلَامَةَ، فَتَظْهَرُ الْآيَةُ. وَإِنْ كَانَتِ الْعَلَامَةُ مُقَدَّرَةً فَاخْتَرِ الْعَلَامَةَ الَّتِي نُقَدِّرُهَا.')}</p>
    </div>
    <div class="word-pick small5" role="group">
      ${FAM.map((x,i)=>`<button type="button" lang="ar" data-l5w="${i}" class="${i===d.w?'on':''} ${famDone(x)?'found':''}">${x.t}</button>`).join('')}
    </div>
    <p class="step-label" style="margin-top:0">${L(w.f)}</p>
    <div class="ops three" role="group">${Object.keys(w.c).map(s=>`<button type="button" lang="ar" data-l5s="${s}" class="${s===d.s?'on':''} ${d.st[w.id+'-'+s]?'ok':''}">${CATS[s].ar}</button>`).join('')}</div>
    <div class="lab-tile small5 ${cls}" id="tile">
      <div class="lab-word" lang="ar" dir="rtl">${word}</div>
      <div class="lab-msg" role="status">${msg}</div>
    </div>
    <div class="signs" role="group">${CHOICES[w.k].map(k=>`<button type="button" data-l5g="${k}" class="${found&&!bad&&k===cell[1]?'right':''} ${bad&&k===d.pick?'wrong':''}"><span lang="ar">${SG[k].ar}</span>${T(`<small>${SG[k].fr}</small>`,'')}</button>`).join('')}</div>
    <p class="step-label">${T(`${n} / ${TOTAL} signes trouvés`,`${AN(n)} / ${AN(TOTAL)}`)}</p>`;
};
L5.onClick = e => {
  const d = L5.ui.lab;
  const lw = e.target.closest('[data-l5w]');
  if (lw){ d.w = +lw.dataset.l5w; d.s = 'raf'; d.pick = null; render(); return true; }
  const ls = e.target.closest('[data-l5s]');
  if (ls){ d.s = ls.dataset.l5s; d.pick = null; render(); return true; }
  const lg = e.target.closest('[data-l5g]');
  if (lg){
    const w = FAM[d.w]; d.pick = lg.dataset.l5g;
    if (d.pick === w.c[d.s][1]){ d.st[w.id+'-'+d.s] = 1; saved.lab5 = d.st; persist(); }
    render(); return true;
  }
  return false;
};

/* ---------- 4. Versets ---------- */
L5.exTitle = {fr:'Quel signe porte chaque mot ?', ar:'مَا عَلَامَةُ كُلِّ كَلِمَةٍ؟'};
L5.exProf = {fr:'Regarde la fin de chaque mot et demande-toi : le signe est-il visible ? Est-ce le signe habituel ? Touche ensuite le mot pour vérifier. Les mots figés n’ont pas de signe : leur état se dit « en position de ».',
             ar:'انْظُرْ إِلَى آخِرِ كُلِّ كَلِمَةٍ: هَلْ عَلَامَتُهَا ظَاهِرَةٌ؟ أَهِيَ أَصْلِيَّةٌ أَمْ فَرْعِيَّةٌ؟ ثُمَّ الْمِسْهَا. وَالْمَبْنِيُّ لَا عَلَامَةَ إِعْرَابٍ لَهُ.'};
L5.exLegend = () => `<div class="legend">${['szah','smuq','sfar','mabni'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}<span class="chip oth">${T('Aucun état','لَا حُكْمَ')}</span></div>`;
const M = (t,why,whyA,parts) => W(t,'multi',why,whyA,parts);
L5.verses = [
  {ref:'67:5', tr:'Et Nous avons orné le ciel le plus proche de lampes.', words:[
    M('وَلَقَدْ','Trois particules : aucun état.','ثَلَاثَةُ أَحْرُفٍ.',[['وَ','none'],['لَـ','none'],['قَدْ','none']]),
    M('زَيَّنَّا','Un passé (aucun état) et le pronom نَا, figé, en position de رَفْعٌ.','فِعْلٌ مَاضٍ، وَنَا ضَمِيرٌ فِي مَحَلِّ رَفْعٍ.',[['زَيَّنْـ','none'],['ـنَا','mabni']]),
    W('السَّمَاءَ','szah','نَصْبٌ par la fatḥa, bien visible.','مَنْصُوبٌ بِالْفَتْحَةِ الظَّاهِرَةِ.'),
    W('الدُّنْيَا','smuq','نَصْبٌ, comme السَّمَاءَ qu’il décrit. Il finit par un alif (مَقْصُورٌ) : fatḥa supposée.','مَنْصُوبٌ بِفَتْحَةٍ مُقَدَّرَةٍ عَلَى الْأَلِفِ.'),
    M('بِمَصَابِيحَ','بِـ demande le جَرٌّ. مَصَابِيحَ ne prend pas de tanwîn : la fatḥa remplace la kasra.','مَجْرُورٌ بِالْفَتْحَةِ لِأَنَّهُ مَمْنُوعٌ مِنَ الصَّرْفِ.',[['بِـ','none'],['مَصَابِيحَ','sfar']])]},
  {ref:'102:3', tr:'Mais non ! Vous saurez bientôt.', words:[
    W('كَلَّا','none','Particule.','حَرْفٌ.'),
    W('سَوْفَ','none','Particule du futur.','حَرْفٌ.'),
    W('تَعْلَمُونَ','sfar','Un des cinq verbes, au رَفْعٌ : le signe est le ن qui reste. Le و est le pronom sujet.','مَرْفُوعٌ بِثُبُوتِ النُّونِ، وَالْوَاوُ ضَمِيرٌ.')]},
  {ref:'23:1', tr:'Les croyants ont réussi.', words:[
    W('قَدْ','none','Particule.','حَرْفٌ.'),
    W('أَفْلَحَ','none','Verbe au passé : aucun état.','فِعْلٌ مَاضٍ.'),
    W('الْمُؤْمِنُونَ','sfar','رَفْعٌ par le و : pluriel masculin régulier.','مَرْفُوعٌ بِالْوَاوِ لِأَنَّهُ جَمْعُ مُذَكَّرٍ سَالِمٌ.')]},
  {ref:'90:8', tr:'Ne lui avons-Nous pas donné deux yeux ?', words:[
    M('أَلَمْ','Deux particules.','حَرْفَانِ.',[['أَ','none'],['لَمْ','none']]),
    W('نَجْعَلْ','szah','جَزْمٌ après لَمْ, par le sukûn.','مَجْزُومٌ بِالسُّكُونِ.'),
    M('لَهُ','لَـ particule ; ـهُ pronom figé, en position de جَرٌّ.','اللَّامُ حَرْفٌ، وَالْهَاءُ فِي مَحَلِّ جَرٍّ.',[['لَـ','none'],['ـهُ','mabni']]),
    W('عَيْنَيْنِ','sfar','نَصْبٌ par le ي : c’est un duel.','مَنْصُوبٌ بِالْيَاءِ لِأَنَّهُ مُثَنًّى.')]},
  {ref:'93:4', tr:'Et la vie dernière est meilleure pour toi que la première.', words:[
    M('وَلَلْآخِرَةُ','Deux particules, puis الْآخِرَةُ au رَفْعٌ par la ḍamma.','حَرْفَانِ، وَالْآخِرَةُ مَرْفُوعَةٌ بِالضَّمَّةِ.',[['وَ','none'],['لَـ','none'],['الْآخِرَةُ','szah']]),
    W('خَيْرٌ','szah','رَفْعٌ par la ḍamma.','مَرْفُوعٌ بِالضَّمَّةِ.'),
    M('لَكَ','لَـ particule ; ـكَ pronom figé, en position de جَرٌّ.','اللَّامُ حَرْفٌ، وَالْكَافُ فِي مَحَلِّ جَرٍّ.',[['لَـ','none'],['ـكَ','mabni']]),
    W('مِنَ','none','Particule.','حَرْفٌ.'),
    W('الْأُولَىٰ','smuq','جَرٌّ après مِنْ. Il finit par un alif : kasra supposée.','مَجْرُورٌ بِكَسْرَةٍ مُقَدَّرَةٍ عَلَى الْأَلِفِ.')]},
  {ref:'87:10', tr:'Il se rappellera, celui qui craint.', words:[
    M('سَيَذَّكَّرُ','سَـ particule du futur ; يَذَّكَّرُ au رَفْعٌ par la ḍamma.','السِّينُ حَرْفٌ، وَيَذَّكَّرُ مَرْفُوعٌ بِالضَّمَّةِ.',[['سَـ','none'],['يَذَّكَّرُ','szah']]),
    W('مَنْ','mabni','Relatif figé, en position de رَفْعٌ : c’est lui qui se rappelle.','اسْمٌ مَوْصُولٌ فِي مَحَلِّ رَفْعٍ.'),
    W('يَخْشَىٰ','smuq','رَفْعٌ. Le verbe finit par un alif : ḍamma supposée.','مَرْفُوعٌ بِضَمَّةٍ مُقَدَّرَةٍ عَلَى الْأَلِفِ.')]},
  {ref:'2:24', tr:'Si vous ne le faites pas, et vous ne le ferez pas, prémunissez-vous du Feu.', words:[
    M('فَإِنْ','Deux particules.','حَرْفَانِ.',[['فَـ','none'],['إِنْ','none']]),
    W('لَمْ','none','Particule qui met le مُضَارِعٌ au جَزْمٌ.','حَرْفُ جَزْمٍ.'),
    W('تَفْعَلُوا','sfar','جَزْمٌ : le ن de تَفْعَلُونَ est tombé.','مَجْزُومٌ بِحَذْفِ النُّونِ.'),
    M('وَلَنْ','Deux particules ; لَنْ met le مُضَارِعٌ au نَصْبٌ.','حَرْفَانِ، وَلَنْ حَرْفُ نَصْبٍ.',[['وَ','none'],['لَنْ','none']]),
    W('تَفْعَلُوا','sfar','نَصْبٌ : le ن est tombé aussi. Même forme, autre état : c’est لَنْ qui te le dit.','مَنْصُوبٌ بِحَذْفِ النُّونِ.'),
    M('فَاتَّقُوا','فَـ particule ; un impératif (aucun état) ; ـوا pronom sujet figé.','الْفَاءُ حَرْفٌ، وَاتَّقُوا فِعْلُ أَمْرٍ، وَالْوَاوُ ضَمِيرٌ.',[['فَـ','none'],['اتَّقُـ','none'],['ـوا','mabni']]),
    W('النَّارَ','szah','نَصْبٌ par la fatḥa.','مَنْصُوبٌ بِالْفَتْحَةِ.')]},
  {ref:'12:8', tr:'(Paroles des frères de Joseph :) Joseph et son frère sont plus aimés de notre père que nous.', words:[
    M('لَيُوسُفُ','لَـ particule ; يُوسُفُ au رَفْعٌ par la ḍamma. Il est sans tanwîn, mais son رَفْعٌ est normal.','اللَّامُ حَرْفٌ، وَيُوسُفُ مَرْفُوعٌ بِالضَّمَّةِ.',[['لَـ','none'],['يُوسُفُ','szah']]),
    M('وَأَخُوهُ','أَخُو au رَفْعٌ par le و : un des cinq noms. ـهُ pronom figé.','أَخُو مَرْفُوعٌ بِالْوَاوِ، وَالْهَاءُ فِي مَحَلِّ جَرٍّ.',[['وَ','none'],['أَخُو','sfar'],['ـهُ','mabni']]),
    W('أَحَبُّ','szah','رَفْعٌ par la ḍamma.','مَرْفُوعٌ بِالضَّمَّةِ.'),
    W('إِلَىٰ','none','Particule.','حَرْفٌ.'),
    M('أَبِينَا','أَبِي au جَرٌّ par le ي : un des cinq noms. نَا pronom figé : « notre ».','أَبِي مَجْرُورٌ بِالْيَاءِ، وَنَا فِي مَحَلِّ جَرٍّ.',[['أَبِيـ','sfar'],['ـنَا','mabni']]),
    M('مِنَّا','مِنْ particule ; نَا pronom figé, en position de جَرٌّ.','مِنْ حَرْفٌ، وَنَا فِي مَحَلِّ جَرٍّ.',[['مِنْ','none'],['نَا','mabni']])]},
  {ref:'12:8', tr:'(Paroles des frères de Joseph :) Notre père est vraiment dans une erreur évidente.', words:[
    W('إِنَّ','none','Particule qui met le nom au نَصْبٌ.','حَرْفٌ يَنْصِبُ الِاسْمَ.'),
    M('أَبَانَا','أَبَا au نَصْبٌ par l’alif. Même verset, même mot, autre état !','أَبَا مَنْصُوبٌ بِالْأَلِفِ، وَنَا فِي مَحَلِّ جَرٍّ.',[['أَبَا','sfar'],['نَا','mabni']]),
    M('لَفِي','Deux particules.','حَرْفَانِ.',[['لَـ','none'],['فِي','none']]),
    W('ضَلَالٍ','szah','جَرٌّ par la kasra.','مَجْرُورٌ بِالْكَسْرَةِ.'),
    W('مُبِينٍ','szah','جَرٌّ par la kasra, comme ضَلَالٍ. Ce ـِين n’est pas un pluriel : le ن fait partie du mot.','مَجْرُورٌ بِالْكَسْرَةِ، وَالنُّونُ مِنْ أَصْلِ الْكَلِمَةِ.')]},
  {ref:'9:72', tr:'Allah a promis aux croyants et aux croyantes des jardins.', words:[
    W('وَعَدَ','none','Verbe au passé.','فِعْلٌ مَاضٍ.'),
    W('اللَّهُ','szah','رَفْعٌ par la ḍamma : c’est Lui qui promet.','مَرْفُوعٌ بِالضَّمَّةِ.'),
    W('الْمُؤْمِنِينَ','sfar','نَصْبٌ par le ي : pluriel masculin régulier.','مَنْصُوبٌ بِالْيَاءِ.'),
    M('وَالْمُؤْمِنَاتِ','نَصْبٌ par la kasra : pluriel en ـَات.','مَنْصُوبٌ بِالْكَسْرَةِ لِأَنَّهُ جَمْعُ مُؤَنَّثٍ سَالِمٌ.',[['وَ','none'],['الْمُؤْمِنَاتِ','sfar']]),
    W('جَنَّاتٍ','sfar','نَصْبٌ par la kasra, encore : c’est ce qui est promis.','مَنْصُوبٌ بِالْكَسْرَةِ.')]},
  {ref:'81:20', tr:'Doté de force, bien établi auprès du Maître du Trône.', words:[
    W('ذِي','sfar','جَرٌّ par le ي : ذُو est un des cinq noms.','مَجْرُورٌ بِالْيَاءِ لِأَنَّهُ مِنَ الْأَسْمَاءِ الْخَمْسَةِ.'),
    W('قُوَّةٍ','szah','جَرٌّ par la kasra.','مَجْرُورٌ بِالْكَسْرَةِ.'),
    W('عِنْدَ','szah','نَصْبٌ par la fatḥa : il indique le lieu.','مَنْصُوبٌ بِالْفَتْحَةِ.'),
    W('ذِي','sfar','جَرٌّ par le ي, car عِنْدَ lui est annexé.','مَجْرُورٌ بِالْيَاءِ.'),
    W('الْعَرْشِ','szah','جَرٌّ par la kasra.','مَجْرُورٌ بِالْكَسْرَةِ.'),
    W('مَكِينٍ','szah','جَرٌّ par la kasra. Ici aussi, le ن fait partie du mot.','مَجْرُورٌ بِالْكَسْرَةِ.')]},
  {ref:'20:25', tr:'Il dit : Seigneur, ouvre-moi ma poitrine.', words:[
    W('قَالَ','none','Verbe au passé.','فِعْلٌ مَاضٍ.'),
    W('رَبِّ','smuq','« Mon Seigneur ! » : le ي de « mon » n’est pas écrit, mais sa kasra reste. On appelle : نَصْبٌ, fatḥa supposée.','مُنَادًى مُضَافٌ إِلَى يَاءِ الْمُتَكَلِّمِ الْمَحْذُوفَةِ، مَنْصُوبٌ بِفَتْحَةٍ مُقَدَّرَةٍ.'),
    W('اشْرَحْ','none','Forme de l’impératif : aucun état.','فِعْلٌ عَلَى صِيغَةِ الْأَمْرِ لَا حُكْمَ لَهُ.'),
    M('لِي','لِـ particule ; ـي pronom figé, en position de جَرٌّ.','اللَّامُ حَرْفٌ، وَالْيَاءُ فِي مَحَلِّ جَرٍّ.',[['لِـ','none'],['ـي','mabni']]),
    M('صَدْرِي','صَدْر au نَصْبٌ : fatḥa supposée, car le ي de « mon » impose une kasra.','مَنْصُوبٌ بِفَتْحَةٍ مُقَدَّرَةٍ عَلَى مَا قَبْلَ الْيَاءِ.',[['صَدْرِ','smuq'],['ـي','mabni']])]},
  {ref:'18:14', tr:'Nous n’invoquerons aucune divinité en dehors de Lui.', words:[
    W('لَنْ','none','Particule qui met le مُضَارِعٌ au نَصْبٌ.','حَرْفُ نَصْبٍ.'),
    W('نَدْعُوَ','szah','نَصْبٌ : le و porte la fatḥa sans peine.','مَنْصُوبٌ بِالْفَتْحَةِ الظَّاهِرَةِ عَلَى الْوَاوِ.'),
    W('مِنْ','none','Particule.','حَرْفٌ.'),
    M('دُونِهِ','دُونِ au جَرٌّ par la kasra ; ـهِ pronom figé.','دُونِ مَجْرُورٌ بِالْكَسْرَةِ، وَالْهَاءُ فِي مَحَلِّ جَرٍّ.',[['دُونِـ','szah'],['ـهِ','mabni']]),
    W('إِلَٰهًا','szah','نَصْبٌ par la fatḥa.','مَنْصُوبٌ بِالْفَتْحَةِ.')]},
  {ref:'28:88', tr:'Et n’invoque avec Allah aucune autre divinité.', words:[
    M('وَلَا','Deux particules ; لَا interdit et met le verbe au جَزْمٌ.','حَرْفَانِ، وَلَا النَّاهِيَةُ تَجْزِمُ.',[['وَ','none'],['لَا','none']]),
    W('تَدْعُ','sfar','جَزْمٌ : le و de تَدْعُو est tombé.','مَجْزُومٌ بِحَذْفِ الْوَاوِ.'),
    W('مَعَ','szah','نَصْبٌ par la fatḥa.','مَنْصُوبٌ بِالْفَتْحَةِ.'),
    W('اللَّهِ','szah','جَرٌّ par la kasra.','مَجْرُورٌ بِالْكَسْرَةِ.'),
    W('إِلَٰهًا','szah','نَصْبٌ par la fatḥa.','مَنْصُوبٌ بِالْفَتْحَةِ.'),
    W('آخَرَ','szah','نَصْبٌ par la fatḥa. Il est sans tanwîn, mais au نَصْبٌ son signe est normal.','مَنْصُوبٌ بِالْفَتْحَةِ، وَهُوَ مَمْنُوعٌ مِنَ الصَّرْفِ.')]},
  {ref:'75:26', tr:'Mais non ! Quand l’âme atteint les clavicules…', words:[
    W('كَلَّا','none','Particule.','حَرْفٌ.'),
    W('إِذَا','mabni','Nom de temps, figé, en position de نَصْبٌ.','ظَرْفٌ مَبْنِيٌّ فِي مَحَلِّ نَصْبٍ.'),
    M('بَلَغَتِ','Un passé et le ت du féminin : aucun état.','فِعْلٌ مَاضٍ وَتَاءُ التَّأْنِيثِ.',[['بَلَغَ','none'],['ـتِ','none']]),
    W('التَّرَاقِيَ','szah','نَصْبٌ. Il finit par ـِي (مَنْقُوصٌ), mais au نَصْبٌ la fatḥa se voit.','مَنْقُوصٌ مَنْصُوبٌ بِالْفَتْحَةِ الظَّاهِرَةِ.')]}
];

/* ---------- 5. Exercices ---------- */
const C5 = (ref,pre,hl,post,a,fr,arr) => ({k:'choice', set:'alama', ref, pre, hl, post, a, why:{fr,ar:arr}});
const O = (...ks) => ks.map(k => [SG[k].ar, SG[k].fr, SG[k].ar]);
L5.Q = [
  C5('1:2','','الْحَمْدُ',' لِلَّهِ رَبِّ الْعَالَمِينَ','szah','رَفْعٌ par la ḍamma, visible : la règle de base.','مَرْفُوعٌ بِالضَّمَّةِ الظَّاهِرَةِ.'),
  C5('1:2','الْحَمْدُ لِلَّهِ رَبِّ ','الْعَالَمِينَ','','sfar','جَرٌّ par le ي, comme le pluriel masculin régulier.','مَجْرُورٌ بِالْيَاءِ، يُعْرَبُ إِعْرَابَ جَمْعِ الْمُذَكَّرِ السَّالِمِ.'),
  C5('92:15','لَا يَصْلَاهَا إِلَّا ','الْأَشْقَى','','smuq','رَفْعٌ, mais le mot finit par un alif (مَقْصُورٌ) : ḍamma supposée.','مَرْفُوعٌ بِضَمَّةٍ مُقَدَّرَةٍ عَلَى الْأَلِفِ.'),
  C5('107:6','الَّذِينَ هُمْ ','يُرَاءُونَ','','sfar','Un des cinq verbes au رَفْعٌ : le ن reste.','مَرْفُوعٌ بِثُبُوتِ النُّونِ.'),
  C5('89:30','وَادْخُلِي ','جَنَّتِي','','smuq','« Mon Paradis » : le ي de « mon » impose la kasra et cache la fatḥa du نَصْبٌ.','مَنْصُوبٌ بِفَتْحَةٍ مُقَدَّرَةٍ عَلَى مَا قَبْلَ يَاءِ الْمُتَكَلِّمِ.'),
  C5('111:1','تَبَّتْ يَدَا ','أَبِي',' لَهَبٍ وَتَبَّ','sfar','Un des cinq noms au جَرٌّ : le ي. Ce n’est pas « mon père » : le mot suivant, لَهَبٍ, le complète.','مِنَ الْأَسْمَاءِ الْخَمْسَةِ، مَجْرُورٌ بِالْيَاءِ.'),
  C5('111:1','تَبَّتْ ','يَدَا',' أَبِي لَهَبٍ وَتَبَّ','sfar','« Les deux mains » : duel au رَفْعٌ par l’alif. Le ن du duel tombe devant le mot qui le complète.','مُثَنًّى مَرْفُوعٌ بِالْأَلِفِ، وَحُذِفَتِ النُّونُ لِلْإِضَافَةِ.'),
  C5('68:14','أَنْ كَانَ ','ذَا',' مَالٍ وَبَنِينَ','sfar','ذُو, un des cinq noms, au نَصْبٌ : l’alif.','مِنَ الْأَسْمَاءِ الْخَمْسَةِ، مَنْصُوبٌ بِالْأَلِفِ.'),
  C5('84:11','فَسَوْفَ ','يَدْعُو',' ثُبُورًا','smuq','رَفْعٌ : la ḍamma est supposée sur le و.','مَرْفُوعٌ بِضَمَّةٍ مُقَدَّرَةٍ عَلَى الْوَاوِ.'),
  C5('18:14','لَنْ ','نَدْعُوَ',' مِنْ دُونِهِ إِلَٰهًا','szah','نَصْبٌ après لَنْ : la fatḥa se voit sur le و.','مَنْصُوبٌ بِالْفَتْحَةِ الظَّاهِرَةِ.'),
  C5('105:1','أَلَمْ ','تَرَ',' كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ','sfar','جَزْمٌ après لَمْ : l’alif de تَرَى est tombé.','مَجْزُومٌ بِحَذْفِ الْأَلِفِ.'),
  C5('112:3','لَمْ ','يَلِدْ',' وَلَمْ يُولَدْ','szah','جَزْمٌ par le sukûn : la règle de base.','مَجْزُومٌ بِالسُّكُونِ.'),
  C5('7:178','مَنْ يَهْدِ اللَّهُ فَهُوَ ','الْمُهْتَدِي','','smuq','مَنْقُوصٌ au رَفْعٌ : ḍamma supposée sur le ي.','مَنْقُوصٌ مَرْفُوعٌ بِضَمَّةٍ مُقَدَّرَةٍ عَلَى الْيَاءِ.'),
  C5('20:108','يَوْمَئِذٍ يَتَّبِعُونَ ','الدَّاعِيَ',' لَا عِوَجَ لَهُ','szah','مَنْقُوصٌ au نَصْبٌ : c’est le seul état où son signe se voit.','مَنْقُوصٌ مَنْصُوبٌ بِالْفَتْحَةِ الظَّاهِرَةِ.'),
  C5('103:3','إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا ','الصَّالِحَاتِ','','sfar','Pluriel en ـَات au نَصْبٌ : kasra à la place de la fatḥa.','مَنْصُوبٌ بِالْكَسْرَةِ نِيَابَةً عَنِ الْفَتْحَةِ.'),
  C5('113:4','وَمِنْ شَرِّ ','النَّفَّاثَاتِ',' فِي الْعُقَدِ','szah','Piège ! C’est bien un pluriel en ـَات, mais au جَرٌّ : la kasra est ici le signe normal.','جَمْعُ مُؤَنَّثٍ سَالِمٌ مَجْرُورٌ، وَالْكَسْرَةُ هُنَا أَصْلِيَّةٌ.'),
  C5('2:125','وَعَهِدْنَا إِلَىٰ ','إِبْرَاهِيمَ',' وَإِسْمَاعِيلَ','sfar','جَرٌّ après إِلَىٰ, avec une fatḥa : nom sans tanwîn.','مَجْرُورٌ بِالْفَتْحَةِ لِأَنَّهُ مَمْنُوعٌ مِنَ الصَّرْفِ.'),
  C5('2:127','وَإِذْ يَرْفَعُ ','إِبْرَاهِيمُ',' الْقَوَاعِدَ مِنَ الْبَيْتِ','szah','Même nom, mais au رَفْعٌ : la ḍamma est normale. Seul son جَرٌّ est spécial.','مَرْفُوعٌ بِالضَّمَّةِ الظَّاهِرَةِ.'),
  C5('96:6','كَلَّا إِنَّ الْإِنْسَانَ ','لَيَطْغَىٰ','','smuq','رَفْعٌ : le verbe finit par un alif, la ḍamma est supposée.','مَرْفُوعٌ بِضَمَّةٍ مُقَدَّرَةٍ عَلَى الْأَلِفِ.'),
  {k:'tap', ref:'2:24', words:['لَمْ','تَفْعَلُوا','وَلَنْ','تَفْعَلُوا'], a:[1,3], q:{fr:'Touche un verbe dont le <b>ن est tombé</b>.', ar:'الْمِسْ فِعْلًا حُذِفَتْ نُونُهُ.'}, why:{fr:'Les deux : l’un au جَزْمٌ après لَمْ, l’autre au نَصْبٌ après لَنْ.', ar:'الْأَوَّلُ مَجْزُومٌ وَالثَّانِي مَنْصُوبٌ، وَعَلَامَتُهُمَا حَذْفُ النُّونِ.'}},
  {k:'tap', ref:'9:72', words:['وَعَدَ','اللَّهُ','الْمُؤْمِنِينَ','وَالْمُؤْمِنَاتِ','جَنَّاتٍ'], a:[3,4], q:{fr:'Touche un mot au نَصْبٌ dont le signe est une <b>kasra</b>.', ar:'الْمِسِ اسْمًا مَنْصُوبًا بِالْكَسْرَةِ.'}, why:{fr:'الْمُؤْمِنَاتِ et جَنَّاتٍ : pluriels en ـَات. الْمُؤْمِنِينَ est au نَصْبٌ par le ي.', ar:'الْمُؤْمِنَاتِ وَجَنَّاتٍ جَمْعَا مُؤَنَّثٍ سَالِمَانِ.'}},
  {k:'tap', ref:'67:5', words:['وَلَقَدْ','زَيَّنَّا','السَّمَاءَ','الدُّنْيَا','بِمَصَابِيحَ'], a:3, q:{fr:'Touche le mot dont le signe est <b>supposé</b>.', ar:'الْمِسِ الْكَلِمَةَ الَّتِي عَلَامَتُهَا مُقَدَّرَةٌ.'}, why:{fr:'الدُّنْيَا finit par un alif : la fatḥa ne peut pas paraître.', ar:'الدُّنْيَا مَقْصُورٌ، فَتُقَدَّرُ عَلَيْهِ الْفَتْحَةُ.'}},
  {k:'tap', ref:'67:5', words:['وَلَقَدْ','زَيَّنَّا','السَّمَاءَ','الدُّنْيَا','بِمَصَابِيحَ'], a:4, q:{fr:'Touche le mot au جَرٌّ qui porte une <b>fatḥa</b>.', ar:'الْمِسِ الِاسْمَ الْمَجْرُورَ بِالْفَتْحَةِ.'}, why:{fr:'مَصَابِيحَ est sans tanwîn : au جَرٌّ, la fatḥa remplace la kasra.', ar:'مَصَابِيحَ مَمْنُوعٌ مِنَ الصَّرْفِ.'}},
  {k:'tap', ref:'81:20', words:['ذِي','قُوَّةٍ','عِنْدَ','ذِي','الْعَرْشِ','مَكِينٍ'], a:[0,3], q:{fr:'Touche un mot au جَرٌّ dont le signe est la lettre <b>ي</b>.', ar:'الْمِسِ اسْمًا مَجْرُورًا بِالْيَاءِ.'}, why:{fr:'ذِي est un des cinq noms. Dans مَكِينٍ, le signe est la kasra : le ي est à l’intérieur du mot.', ar:'ذِي مِنَ الْأَسْمَاءِ الْخَمْسَةِ، أَمَّا مَكِينٍ فَمَجْرُورٌ بِالْكَسْرَةِ.'}},
  {k:'tap', ref:'12:8', words:['إِنَّ','أَبَانَا','لَفِي','ضَلَالٍ','مُبِينٍ'], a:1, q:{fr:'Touche le mot au نَصْبٌ dont le signe est un <b>alif</b>.', ar:'الْمِسِ الِاسْمَ الْمَنْصُوبَ بِالْأَلِفِ.'}, why:{fr:'أَبَا, un des cinq noms, au نَصْبٌ après إِنَّ.', ar:'أَبَا مِنَ الْأَسْمَاءِ الْخَمْسَةِ، مَنْصُوبٌ بِالْأَلِفِ.'}},
  {k:'sign', ref:'55:46', q:{fr:'Dans « جَنَّتَانِ », quel est le signe du رَفْعٌ ?', ar:'مَا عَلَامَةُ رَفْعِ «جَنَّتَانِ»؟'}, opts:O('alif','damma','waw','kasra'), a:0, why:{fr:'C’est un duel : son رَفْعٌ se fait par l’alif. La kasra du ن ne change jamais, elle ne compte pas.', ar:'مُثَنًّى مَرْفُوعٌ بِالْأَلِفِ.'}},
  {k:'sign', ref:'109:1', q:{fr:'Dans « الْكَافِرُونَ », quel est le signe du رَفْعٌ ?', ar:'مَا عَلَامَةُ رَفْعِ «الْكَافِرُونَ»؟'}, opts:O('waw','nun','fatha','damma'), a:0, why:{fr:'Pluriel masculin régulier : le و. « Le ن reste » est le signe des cinq <b>verbes</b>, pas des noms.', ar:'جَمْعُ مُذَكَّرٍ سَالِمٌ مَرْفُوعٌ بِالْوَاوِ.'}},
  {k:'sign', ref:'107:7', q:{fr:'Dans « وَيَمْنَعُونَ », quel est le signe du رَفْعٌ ?', ar:'مَا عَلَامَةُ رَفْعِ «يَمْنَعُونَ»؟'}, opts:O('nun','waw','damma','fatha'), a:0, why:{fr:'C’est un verbe : le ن qui reste. Le و est le pronom « ils ».', ar:'مِنَ الْأَفْعَالِ الْخَمْسَةِ، مَرْفُوعٌ بِثُبُوتِ النُّونِ.'}},
  {k:'sign', ref:'90:10', q:{fr:'Dans « وَهَدَيْنَاهُ النَّجْدَيْنِ » (les deux voies), quel est le signe du نَصْبٌ de النَّجْدَيْنِ ?', ar:'مَا عَلَامَةُ نَصْبِ «النَّجْدَيْنِ»؟'}, opts:O('ya','kasra','fatha','alif'), a:0, why:{fr:'Duel au نَصْبٌ : le ي.', ar:'مُثَنًّى مَنْصُوبٌ بِالْيَاءِ.'}},
  {k:'sign', ref:'28:88', q:{fr:'Dans « وَلَا تَدْعُ », quel est le signe du جَزْمٌ ?', ar:'مَا عَلَامَةُ جَزْمِ «تَدْعُ»؟'}, opts:O('hadhf','sukun','damma','nonun'), a:0, why:{fr:'Le و de تَدْعُو est tombé. La ḍamma qui reste était déjà là avant lui.', ar:'مَجْزُومٌ بِحَذْفِ حَرْفِ الْعِلَّةِ، وَهُوَ الْوَاوُ.'}},
  {k:'sign', ref:'75:26', q:{fr:'Pourquoi la fatḥa de « التَّرَاقِيَ » se voit-elle ?', ar:'لِمَاذَا ظَهَرَتِ الْفَتْحَةُ فِي «التَّرَاقِيَ»؟'},
    opts:[['مَنْقُوصٌ مَنْصُوبٌ','c’est un مَنْقُوصٌ au نَصْبٌ','مَنْقُوصٌ مَنْصُوبٌ'],['مَقْصُورٌ','c’est un مَقْصُورٌ','مَقْصُورٌ'],['مَمْنُوعٌ مِنَ الصَّرْفِ مَجْرُورٌ','c’est un nom sans tanwîn au جَرٌّ','مَمْنُوعٌ مِنَ الصَّرْفِ مَجْرُورٌ']], a:0,
    why:{fr:'Le ي du مَنْقُوصٌ cache la ḍamma et la kasra, mais pas la fatḥa, qui est légère.', ar:'تَظْهَرُ الْفَتْحَةُ عَلَى يَاءِ الْمَنْقُوصِ لِخِفَّتِهَا.'}},
  {k:'sign', ref:'2:24', q:{fr:'Enlève لَمْ devant تَفْعَلُوا : comment le verbe redevient-il ?', ar:'إِذَا حَذَفْتَ «لَمْ» فَكَيْفَ يَصِيرُ «تَفْعَلُوا»؟'},
    opts:[['تَفْعَلُونَ','avec son ن','بِثُبُوتِ النُّونِ'],['تَفْعَلُوا','sans changement','بِلَا تَغْيِيرٍ'],['تَفْعَلُ','sans le و','بِلَا وَاوٍ']], a:0,
    why:{fr:'Sans outil devant lui, il revient au رَفْعٌ : le ن réapparaît.', ar:'يُرْفَعُ بِثُبُوتِ النُّونِ.'}},
  {k:'sign', ref:'20:25', q:{fr:'Pourquoi ne voit-on pas la fatḥa du نَصْبٌ dans « صَدْرِي » ?', ar:'لِمَاذَا لَا تَظْهَرُ الْفَتْحَةُ فِي «صَدْرِي»؟'},
    opts:[['يَاءُ الْمُتَكَلِّمِ','le ي de « mon » impose une kasra','يَاءُ الْمُتَكَلِّمِ تُوجِبُ كَسْرَ مَا قَبْلَهَا'],['مَجْرُورٌ','le mot est au جَرٌّ','الْكَلِمَةُ مَجْرُورَةٌ'],['مَبْنِيٌّ','le mot est figé','الْكَلِمَةُ مَبْنِيَّةٌ']], a:0,
    why:{fr:'La place est prise par la kasra : on suppose la fatḥa.', ar:'الْمَحَلُّ مَشْغُولٌ بِالْكَسْرَةِ، فَتُقَدَّرُ الْفَتْحَةُ.'}}
];
L5.ui.quiz = newQuiz(L5.Q.length);

/* ---------- 6. Fiche ---------- */
/* Une ligne par famille : [nom, [état, signe, sorte] × 3] */
const FX = (head, rows) => `<div class="card sg5" style="margin-bottom:12px"><div class="fx"><span></span>${head.map(h=>`<span class="s ${h}" lang="ar">${CATS[h].ar}</span>`).join('')}</div>
  ${rows.map(r=>`<div class="fx"><span class="n" lang="ar">${r[0]}</span>${r.slice(1).map(c=>`<span class="s ${CATS[c[1]].col}" lang="ar">${c[0]}</span>`).join('')}</div>`).join('')}</div>`;
const D='ضَمَّةٌ', F='فَتْحَةٌ', K='كَسْرَةٌ', WW='و', AA='ا', YY='ي';
L5.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="legend" style="margin-bottom:10px">${['szah','smuq','sfar'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>
  <h2>${T('Les noms','الْأَسْمَاءُ')}</h2>
  ${FX(['raf','nasb','jarr'],[
    ['الْأَصْلُ',[D,'szah'],[F,'szah'],[K,'szah']],
    ['مُضَافٌ إِلَى الْيَاءِ',[D,'smuq'],[F,'smuq'],[K,'smuq']],
    ['الْمَقْصُورُ',[D,'smuq'],[F,'smuq'],[K,'smuq']],
    ['الْمَنْقُوصُ',[D,'smuq'],[F,'szah'],[K,'smuq']],
    ['الْأَسْمَاءُ الْخَمْسَةُ',[WW,'sfar'],[AA,'sfar'],[YY,'sfar']],
    ['الْمُثَنَّى',[AA,'sfar'],[YY,'sfar'],[YY,'sfar']],
    ['جَمْعُ الْمُذَكَّرِ السَّالِمُ',[WW,'sfar'],[YY,'sfar'],[YY,'sfar']],
    ['جَمْعُ الْمُؤَنَّثِ السَّالِمُ',[D,'szah'],[K,'sfar'],[K,'szah']],
    ['الْمَمْنُوعُ مِنَ الصَّرْفِ',[D,'szah'],[F,'szah'],[F,'sfar']]])}
  <h2>${T(`Le ${ar('مُضَارِعٌ')}`,'الْمُضَارِعُ')}</h2>
  ${FX(['raf','nasb','jazm'],[
    ['الْأَصْلُ',[D,'szah'],[F,'szah'],['سُكُونٌ','szah']],
    ['الْأَفْعَالُ الْخَمْسَةُ',['ثُبُوتُ النُّونِ','sfar'],['حَذْفُ النُّونِ','sfar'],['حَذْفُ النُّونِ','sfar']],
    ['آخِرُهُ أَلِفٌ',[D,'smuq'],[F,'smuq'],['حَذْفُ الْأَلِفِ','sfar']],
    ['آخِرُهُ وَاوٌ أَوْ يَاءٌ',[D,'smuq'],[F,'szah'],['حَذْفُ الْحَرْفِ','sfar']]])}
  <h2>${T('Un verset pour chaque dérivé','آيَةٌ لِكُلِّ بَابٍ')}</h2>
  <div class="tbl-wrap"><table>
    <thead><tr><th>${T('Famille','الْبَابُ')}</th><th>${T('Signe','الْعَلَامَةُ')}</th><th>${T('Dans le Coran','مِنَ الْقُرْآنِ')}</th></tr></thead>
    <tbody>
      ${[['الْأَسْمَاءُ الْخَمْسَةُ',{fr:'رَفْعٌ par و',ar:'رَفْعٌ بِالْوَاوِ'},['وَأَبُونَا شَيْخٌ كَبِيرٌ','28:23']],
         ['الْمُثَنَّى',{fr:'نَصْبٌ par ي',ar:'نَصْبٌ بِالْيَاءِ'},['أَلَمْ نَجْعَلْ لَهُ عَيْنَيْنِ','90:8']],
         ['جَمْعُ الْمُذَكَّرِ السَّالِمُ',{fr:'رَفْعٌ par و',ar:'رَفْعٌ بِالْوَاوِ'},['قَدْ أَفْلَحَ الْمُؤْمِنُونَ','23:1']],
         ['جَمْعُ الْمُؤَنَّثِ السَّالِمُ',{fr:'نَصْبٌ par kasra',ar:'نَصْبٌ بِالْكَسْرَةِ'},['خَلَقَ اللَّهُ السَّمَاوَاتِ','29:44']],
         ['الْمَمْنُوعُ مِنَ الصَّرْفِ',{fr:'جَرٌّ par fatḥa',ar:'جَرٌّ بِالْفَتْحَةِ'},['وَعَهِدْنَا إِلَىٰ إِبْرَاهِيمَ','2:125']],
         ['الْأَفْعَالُ الْخَمْسَةُ',{fr:'نَصْبٌ : le ن tombe',ar:'نَصْبٌ بِحَذْفِ النُّونِ'},['وَلَنْ تَفْعَلُوا','2:24']],
         ['الْمُعْتَلُّ الْآخِرِ',{fr:'جَزْمٌ : la lettre tombe',ar:'جَزْمٌ بِحَذْفِ حَرْفِ الْعِلَّةِ'},['وَلَا تَدْعُ مَعَ اللَّهِ','28:88']]]
        .map(r=>`<tr class="far"><td class="fam">${ar(r[0])}</td><td>${arWrap(L(r[1]))}</td><td>${ar(r[2][0])}<small>${AN(r[2][1])}</small></td></tr>`).join('')}
    </tbody>
  </table></div>
  <div class="note">${T(`Trois pièges : le ${ar('ن')} de ${ar('الْمُؤْمِنُونَ')} n’est pas un signe, celui de ${ar('تَعْلَمُونَ')} en est un ; la kasra d’un pluriel en ${ar('ـَات')} peut cacher un ${ar('نَصْبٌ')} ; la fatḥa de ${ar('إِبْرَاهِيمَ')} peut cacher un ${ar('جَرٌّ')}.`,
                         'انْتَبِهْ: نُونُ «الْمُؤْمِنُونَ» لَيْسَتْ عَلَامَةً، وَنُونُ «تَعْلَمُونَ» عَلَامَةٌ؛ وَكَسْرَةُ جَمْعِ الْمُؤَنَّثِ قَدْ تَكُونُ لِلنَّصْبِ؛ وَفَتْحَةُ «إِبْرَاهِيمَ» قَدْ تَكُونُ لِلْجَرِّ.')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Trouve d’abord l’état du mot, puis sa famille : c’est la famille qui te dit quel signe chercher, et s’il se voit.',
        'اعْرِفْ حُكْمَ الْكَلِمَةِ أَوَّلًا، ثُمَّ بَابَهَا، فَالْبَابُ يَدُلُّكَ عَلَى الْعَلَامَةِ: أَظَاهِرَةٌ هِيَ أَمْ مُقَدَّرَةٌ أَمْ فَرْعِيَّةٌ.')}
  </div>
  ${finishBlock(L5)}
  ${nextBlock(5)}`;

registerLesson(L5);
})();
