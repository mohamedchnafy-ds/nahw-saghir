/* lessons/03-murab-wal-mabni.js
   Leçon 3 — الْمُعْرَبُ وَالْمَبْنِيُّ (livre p. 11-13 · PDF p. 15-19)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Note : le livre retient que le مَاضِي est toujours bâti sur la fatḥa (apparente ou
   « supposée », مُقَدَّرٌ) ; l'app suit le livre et signale l'autre avis en passant. */
(function(){
const L3 = { id:'l3', idx:2, title:{fr:'Déclinable et invariable', ar:'الْمُعْرَبُ وَالْمَبْنِيُّ'}, titleAr:'الْمُعْرَبُ وَالْمَبْنِيُّ',
  labName:{fr:'Le test', ar:'اخْتِبَارُ التَّغَيُّرِ'},
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{w:0, f:0, st:{}} } };

/* ---------- 1. Carte ---------- */
L3.schema = {
  h1:{fr:'La carte : la fin du mot bouge-t-elle ?', ar:'الْخَرِيطَةُ: هَلْ يَتَغَيَّرُ آخِرُ الْكَلِمَةِ؟'},
  prof:{fr:'Tout mot est soit <b>مُعْرَبٌ</b> (sa dernière lettre change selon sa place dans la phrase), soit <b>مَبْنِيٌّ</b> (sa fin reste figée). Déplie chaque famille : trois sont toujours figées, deux sont variables avec des exceptions.',
        ar:'الْكَلِمَةُ <b>مُعْرَبَةٌ</b> أَوْ <b>مَبْنِيَّةٌ</b>. افْتَحْ كُلَّ قِسْمٍ: ثَلَاثَةٌ مَبْنِيَّةٌ دَائِمًا، وَاثْنَانِ فِيهِمَا الْمُعْرَبُ وَالْمَبْنِيُّ.'}
};
L3.tree = N('الْكَلِمَةُ','le mot','',I('Deux sortes de mots selon leur dernière lettre.','الْكَلِمَةُ قِسْمَانِ بِحَسَبِ آخِرِهَا.'),null,[
  N('مُعْرَبٌ','déclinable','mur',I('Sa dernière lettre change quand sa fonction change : رَبُّ، رَبَّ، رَبِّ.','يَتَغَيَّرُ آخِرُهُ بِتَغَيُّرِ مَوْقِعِهِ فِي الْجُمْلَةِ.'),[['رَبُّكَ','105:1'],['رَبَّ','106:3'],['رَبِّ','1:2']]),
  N('مَبْنِيٌّ','invariable','mab',I('Sa dernière lettre garde toujours la même voyelle, quelle que soit sa place.','يَلْزَمُ آخِرُهُ حَالَةً وَاحِدَةً.'),null,[
    N('مَبْنِيٌّ دَائِمًا','toujours figés','mab',I('Trois familles n’ont jamais de mot déclinable.','ثَلَاثَةُ أَقْسَامٍ كُلُّهَا مَبْنِيَّةٌ.'),null,[
      N('الْحُرُوفُ','particules',null,I('Figées sur la voyelle qu’elles portent à la fin.','تُبْنَى عَلَى حَرَكَةِ آخِرِهَا.'),null,[
        N('عَلَى السُّكُونِ','sur le sukûn',null,null,[['مِنْ','97:3']]),
        N('عَلَى الْفَتْحِ','sur la fatḥa',null,null,[['سَوْفَ','102:3']]),
        N('عَلَى الْكَسْرِ','sur la kasra',null,null,[['لِـ','1:2']]),
        N('عَلَى الضَّمِّ','sur la ḍamma',null,null,[['مُنْذُ','']])
      ]),
      N('الْمَاضِي','verbe au passé',null,I('Toujours bâti sur la fatḥa : visible, ou « supposée » (مُقَدَّرٌ) quand on ne peut pas la voir.','يُبْنَى عَلَى الْفَتْحِ ظَاهِرًا أَوْ مُقَدَّرًا.'),null,[
        N('الْفَتْحُ الظَّاهِرُ','fatḥa visible',null,null,[['خَلَقَ','96:1'],['فَعَلَ','105:1']]),
        N('الْفَتْحُ الْمُقَدَّرُ','fatḥa supposée',null,I('Trois cas : fin en alif, ou suivi du و du pluriel, ou d’un pronom sujet mû.','فِي ثَلَاثِ حَالَاتٍ:'),null,[
          N('آخِرُهُ أَلِفٌ','fin en alif',null,null,[['دَعَا','']]),
          N('وَاوُ الْجَمَاعَةِ','+ و du pluriel',null,null,[['آمَنُوا','103:3']]),
          N('ضَمِيرُ رَفْعٍ مُتَحَرِّكٌ','+ pronom sujet mû',null,null,[['أَنْزَلْنَا','97:1'],['رَأَيْتُ','12:4']])
        ])
      ]),
      N('الْأَمْرُ','impératif',null,I('Il se bâtit comme son مُضَارِعٌ quand celui-ci est au جَزْمٌ.','يُبْنَى عَلَى مَا يُجْزَمُ بِهِ مُضَارِعُهُ.'),null,[
        N('حَذْفُ النُّونِ','chute du ن',null,I('Si son مُضَارِعٌ est l’un des « cinq verbes » (finis par ـونَ، ـانِ، ـينَ).','إِذَا كَانَ مُضَارِعُهُ مِنَ الْأَفْعَالِ الْخَمْسَةِ.'),[['اسْجُدُوا','22:77']]),
        N('حَذْفُ حَرْفِ الْعِلَّةِ','chute de la voyelle longue',null,I('Si son مُضَارِعٌ finit par و، ي ou ا.','إِذَا كَانَ مُضَارِعُهُ مُعْتَلَّ الْآخِرِ.'),[['ادْعُ','16:125'],['صَلِّ','108:2']]),
        N('الْفَتْحُ','fatḥa',null,I('S’il porte le نُونُ التَّوْكِيدِ.','إِذَا اتَّصَلَتْ بِهِ نُونُ التَّوْكِيدِ.'),[['اسْجُدَنَّ','']]),
        N('السُّكُونُ','sukûn',null,I('Dans tous les autres cas.','فِيمَا سِوَى ذَلِكَ.'),[['اقْرَأْ','96:1'],['انْحَرْ','108:2']])
      ])
    ]),
    N('فِيهِ مُعْرَبٌ وَمَبْنِيٌّ','variables','mur',I('Deux familles sont d’habitude déclinables, avec des exceptions figées.','الْأَصْلُ فِيهِمَا الْإِعْرَابُ، وَبَعْضُهُمَا مَبْنِيٌّ.'),null,[
      N('الْمُضَارِعُ','inaccompli','mur',I('Déclinable, sauf avec deux نُون.','مُعْرَبٌ إِلَّا إِذَا اتَّصَلَتْ بِهِ إِحْدَى النُّونَيْنِ.'),null,[
        N('مُعْرَبٌ','déclinable','mur',null,[['يَعْلَمُ','2:216'],['يَلِدْ','112:3']]),
        N('نُونُ النِّسْوَةِ ← السُّكُونُ','ن féminin → sukûn','mab',null,[['يَتَرَبَّصْنَ','2:228']]),
        N('نُونُ التَّوْكِيدِ ← الْفَتْحُ','ن d’insistance → fatḥa','mab',null,[['لَيُنْبَذَنَّ','104:4']])
      ]),
      N('الِاسْمُ','nom','mur',I('Déclinable, sauf dix sortes de noms, figées sur la voyelle de leur fin.','مُعْرَبٌ إِلَّا عَشَرَةَ أَنْوَاعٍ تُبْنَى عَلَى حَرَكَاتِ أَوَاخِرِهَا.'),null,[
        N('مُعْرَبٌ','déclinable','mur',null,[['الْحَمْدُ','1:2'],['أَحَدٌ','112:1']]),
        N('الْمَبْنِيُّ مِنَ الْأَسْمَاءِ','les 10 noms figés','mab',I('Dix sortes de noms figés sur la voyelle de leur fin.','عَشَرَةُ أَنْوَاعٍ تُبْنَى عَلَى حَرَكَاتِ أَوَاخِرِهَا.'),null,[
          N('الضَّمَائِرُ','1 · pronoms',null,null,[['هُوَ','112:1']]),
          N('أَسْمَاءُ الْإِشَارَةِ','2 · démonstratifs',null,I('Sauf le duel (هَٰذَانِ / هَٰذَيْنِ).','إِلَّا الْمُثَنَّى.'),[['هَٰذَا','106:3']]),
          N('الْأَسْمَاءُ الْمَوْصُولَةُ','3 · relatifs',null,I('Sauf le duel (اللَّذَانِ / اللَّذَيْنِ).','إِلَّا الْمُثَنَّى.'),[['الَّذِي','96:1']]),
          N('أَسْمَاءُ الِاسْتِفْهَامِ','4 · interrogatifs',null,I('Sauf أَيٌّ, qui se décline.','إِلَّا أَيًّا.'),[['كَيْفَ','105:1']]),
          N('أَسْمَاءُ الشَّرْطِ','5 · conditionnels',null,I('Sauf أَيٌّ.','إِلَّا أَيًّا.'),[['مَنْ','99:7']]),
          N('أَسْمَاءُ الْأَفْعَالِ','6 · noms-verbes',null,I('Des noms qui ont le sens d’un verbe : « silence ! », « exauce ! », « que c’est loin ! »…','أَسْمَاءٌ بِمَعْنَى الْأَفْعَالِ.'),[['أُفٍّ','17:23'],['هَيْهَاتَ','23:36']]),
          N('الْعَلَمُ الْمَخْتُومُ بِـ«وَيْهِ»','7 · noms propres en وَيْهِ',null,null,[['سِيبَوَيْهِ','']]),
          N('الْأَعْدَادُ الْمُرَكَّبَةُ','8 · nombres composés',null,I('De 11 à 19, sauf 12 (اثْنَا عَشَرَ).','إِلَّا اثْنَيْ عَشَرَ.'),[['أَحَدَ عَشَرَ','12:4'],['تِسْعَةَ عَشَرَ','74:30']]),
          N('الظُّرُوفُ الْمُرَكَّبَةُ','9 · circonstanciels composés',null,null,[['صَبَاحَ مَسَاءَ','']]),
          N('بَعْضُ الظُّرُوفِ الْمُفْرَدَةِ','10 · quelques circonstanciels',null,null,[['إِذَا','110:1'],['الْآنَ','2:71']])
        ])
      ])
    ])
  ])
]);

/* ---------- 2. Le prof ---------- */
const MV = (rows) => `<div class="mv">${rows.map((r,i)=>`<div class="mvrow ${r[3]||''}" style="--i:${i}"><span class="mw" lang="ar">${r[0]}</span><span class="lab">${L(r[1])}${r[2]?`<br>${refTag(r[2])}`:''}</span></div>`).join('')}</div>`;
L3.prof = [
  () => `${K2()}
    <h1>${T('Le mot qui bouge, le mot figé','كَلِمَةٌ تَتَغَيَّرُ وَكَلِمَةٌ ثَابِتَةٌ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Regarde la fin du mot ${ar('رَبّ')} (« Seigneur ») dans trois sourates. Sa place dans la phrase change, et <b>sa dernière voyelle change avec elle</b> : c’est un mot ${ar('مُعْرَبٌ')} (déclinable).`,
             'انْظُرْ إِلَى آخِرِ «رَبّ» فِي ثَلَاثِ سُوَرٍ: تَغَيَّرَ مَوْقِعُهُ فَتَغَيَّرَ آخِرُهُ، فَهُوَ <b>مُعْرَبٌ</b>.')}</p>
    </div>
    <div class="mv-head mur"><span class="tag">مُعْرَبٌ</span><span class="small muted">${T('la fin change','يَتَغَيَّرُ آخِرُهُ')}</span></div>
    ${MV([['فَعَلَ رَ<b>بُّ</b>كَ',{fr:'sujet : ḍamma',ar:'فَاعِلٌ: ضَمَّةٌ'},'105:1','mur'],
         ['فَلْيَعْبُدُوا رَ<b>بَّ</b>',{fr:'complément : fatḥa',ar:'مَفْعُولٌ بِهِ: فَتْحَةٌ'},'106:3','mur'],
         ['الْحَمْدُ لِلَّهِ رَ<b>بِّ</b>',{fr:'après لِلَّهِ : kasra',ar:'تَابِعٌ لِمَجْرُورٍ: كَسْرَةٌ'},'1:2','mur']])}
    <div class="mv-head mab"><span class="tag">مَبْنِيٌّ</span><span class="small muted">${T('la fin ne bouge pas','آخِرُهُ ثَابِتٌ')}</span></div>
    ${MV([['قُلْ هُ<b>وَ</b>',{fr:'au début : fatḥa',ar:'فِي أَوَّلِ الْجُمْلَةِ'},'112:1','mab'],
         ['رَبَّ هَٰ<b>ذَا</b> الْبَيْتِ',{fr:'après رَبَّ : toujours هَٰذَا',ar:'بَعْدَ مُضَافٍ: هَٰذَا كَمَا هُوَ'},'106:3','mab'],
         ['رَبِّكَ الَّذِ<b>ي</b> خَلَقَ',{fr:'après رَبِّكَ : toujours الَّذِي',ar:'الَّذِي لَا يَتَغَيَّرُ'},'96:1','mab']])}
    <p style="margin-top:12px">${T(`La règle du livre : est ${ar('مُعْرَبٌ')} tout mot dont la fin change quand son rôle (son إِعْرَابٌ) change ; est ${ar('مَبْنِيٌّ')} tout mot dont la fin reste dans un seul état.`,
                                   'الْمُعْرَبُ: مَا يَتَغَيَّرُ آخِرُهُ بِتَغَيُّرِ إِعْرَابِهِ، وَالْمَبْنِيُّ: مَا يَلْزَمُ آخِرُهُ حَالَةً وَاحِدَةً.')}</p>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Qui est figé, qui bouge ?','مَنِ الْمَبْنِيُّ وَمَنِ الْمُعْرَبُ؟')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Reprends les cinq familles de la leçon 1. <b>Trois</b> sont toujours ${ar('مَبْنِيٌّ')}. Les <b>deux</b> autres sont en principe ${ar('مُعْرَبٌ')}, avec quelques exceptions figées que l’on va apprendre.`,
             'ثَلَاثَةُ أَقْسَامٍ مَبْنِيَّةٌ كُلُّهَا، وَقِسْمَانِ بَعْضُهُمَا مُعْرَبٌ وَبَعْضُهُمَا مَبْنِيٌّ.')}</p>
    </div>
    <div class="bins">
      <div class="bin mab"><h3>مَبْنِيٌّ دَائِمًا</h3><p class="sub">${T('toujours figés','كُلُّهُ مَبْنِيٌّ')}</p>
        ${[['الْحُرُوفُ',{fr:'particules',ar:'مِنْ، فِي، لَمْ'}],['الْمَاضِي',{fr:'verbe au passé',ar:'خَلَقَ'}],['الْأَمْرُ',{fr:'impératif',ar:'اقْرَأْ'}]].map((x,i)=>`<span class="it" style="--i:${i}">${ar(x[0])}<small>${L(x[1])}</small></span>`).join('')}</div>
      <div class="bin mur"><h3>مُعْرَبٌ غَالِبًا</h3><p class="sub">${T('variables, avec exceptions','الْأَصْلُ فِيهِ الْإِعْرَابُ')}</p>
        ${[['الِاسْمُ',{fr:'nom · sauf 10 sortes',ar:'إِلَّا عَشَرَةَ أَنْوَاعٍ'}],['الْمُضَارِعُ',{fr:'inaccompli · sauf 2 cas',ar:'إِلَّا مَعَ نُونَيْنِ'}]].map((x,i)=>`<span class="it" style="--i:${i+3}">${ar(x[0])}<small>${L(x[1])}</small></span>`).join('')}</div>
    </div>
    <div class="note">${T(`Astuce : si tu as reconnu une particule, un ${ar('مَاضٍ')} ou un ${ar('أَمْرٌ')}, tu sais déjà qu’il est ${ar('مَبْنِيٌّ')}. Pour un nom ou un ${ar('مُضَارِعٌ')}, il faut vérifier les exceptions.`,
                           'إِذَا عَرَفْتَ أَنَّ الْكَلِمَةَ حَرْفٌ أَوْ مَاضٍ أَوْ أَمْرٌ فَهِيَ مَبْنِيَّةٌ، أَمَّا الِاسْمُ وَالْمُضَارِعُ فَانْظُرْ فِي الْمُسْتَثْنَى.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`Les ${ar('حُرُوفٌ')} : figées sur leur voyelle`,'الْحُرُوفُ: مَبْنِيَّةٌ عَلَى حَرَكَةِ آخِرِهَا')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Une particule ne change jamais. On dit simplement qu’elle est « bâtie » (${ar('مَبْنِيٌّ عَلَى')}…) sur la voyelle que porte sa dernière lettre. Les quatre possibilités existent :`,
             'الْحَرْفُ لَا يَتَغَيَّرُ، وَيُقَالُ: مَبْنِيٌّ عَلَى حَرَكَةِ آخِرِهِ.')}</p>
    </div>
    <div class="hk-grid">
      ${[['مِ<b>نْ</b>','السُّكُونُ','97:3'],['سَوْ<b>فَ</b>','الْفَتْحُ','102:3'],['<b>لِ</b>ـ','الْكَسْرُ','1:2'],['مُنْ<b>ذُ</b>','الضَّمُّ','']]
        .map((x,i)=>`<div class="hk mab" style="--i:${i}"><span class="hw" lang="ar">${x[0]}</span><span class="k">${x[1]}</span><span class="r">${x[2]?AN(x[2]):'&nbsp;'}</span></div>`).join('')}
    </div>
    <div class="note">${T('Dans le Coran :','فِي الْقُرْآنِ:')}
      <div class="quran-row">
        <span class="chip mab">${ar('خَيْرٌ مِنْ أَلْفِ شَهْرٍ')} · ${AN('97:3')}</span>
        <span class="chip mab">${ar('كَلَّا سَوْفَ تَعْلَمُونَ')} · ${AN('102:3')}</span>
        <span class="chip mab">${ar('الْحَمْدُ لِلَّهِ')} · ${AN('1:2')}</span>
      </div>
    </div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`Le ${ar('مَاضِي')} : toujours la fatḥa`,'الْمَاضِي: مَبْنِيٌّ عَلَى الْفَتْحِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Selon le livre, le verbe au passé est <b>toujours</b> bâti sur la fatḥa. Souvent on la voit (${ar('خَلَقَ')}). Parfois elle est « supposée » (${ar('مُقَدَّرٌ')}) : elle est là pour la grammaire, mais on ne peut pas la voir ou la prononcer.`,
             'الْمَاضِي مَبْنِيٌّ عَلَى الْفَتْحِ دَائِمًا: ظَاهِرًا كَـ«خَلَقَ»، أَوْ مُقَدَّرًا فِي ثَلَاثِ حَالَاتٍ.')}</p>
    </div>
    ${MV([['خَلَ<b>قَ</b>',{fr:'fatḥa visible',ar:'فَتْحٌ ظَاهِرٌ'},'96:1','mab'],
         ['دَعَ<b>ا</b>',{fr:'fin en alif : la fatḥa ne s’entend pas',ar:'آخِرُهُ أَلِفٌ: فَتْحٌ مُقَدَّرٌ'},'','mab'],
         ['آمَنُ<b>وا</b>',{fr:'+ و du pluriel : la lettre prend ḍamma',ar:'وَاوُ الْجَمَاعَةِ: فَتْحٌ مُقَدَّرٌ'},'103:3','mab'],
         ['أَنْزَلْ<b>نَا</b>',{fr:'+ pronom sujet mû (نَا، تُ…) : la lettre prend sukûn',ar:'ضَمِيرُ رَفْعٍ مُتَحَرِّكٌ: فَتْحٌ مُقَدَّرٌ'},'97:1','mab']])}
    <div class="note">${T(`Le pronom « mû » (${ar('مُتَحَرِّكٌ')}) est un pronom sujet qui porte une voyelle : ${ar('تُ، تَ، تِ، نَا، نَ')}… D’autres grammairiens disent plutôt « bâti sur la ḍamma » (${ar('آمَنُوا')}) ou « sur le sukûn » (${ar('أَنْزَلْنَا')}) ; l’app suit le livre.`,
                           'الضَّمِيرُ الْمُتَحَرِّكُ: التَّاءُ وَنَا وَنُونُ النِّسْوَةِ. وَمِنَ النُّحَاةِ مَنْ يَقُولُ: مَبْنِيٌّ عَلَى الضَّمِّ أَوِ السُّكُونِ، وَالْكِتَابُ عَلَى الْفَتْحِ الْمُقَدَّرِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`Le ${ar('أَمْرُ')} : copie de son مُضَارِعٌ au جَزْمٌ`,'الْأَمْرُ: عَلَى مَا يُجْزَمُ بِهِ مُضَارِعُهُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Pour savoir sur quoi est bâti un impératif, pense à son ${ar('مُضَارِعٌ')} après ${ar('لَمْ')} : l’impératif se termine <b>de la même façon</b>. Quatre cas :`,
             'لِتَعْرِفَ بِنَاءَ الْأَمْرِ، انْظُرْ إِلَى مُضَارِعِهِ بَعْدَ «لَمْ»: يُبْنَى الْأَمْرُ عَلَى مَا يُجْزَمُ بِهِ.')}</p>
    </div>
    <div class="annex">
      ${[['لَمْ تَسْجُدُوا','اسْجُدُ<b>وا</b>',{fr:'chute du ن',ar:'حَذْفُ النُّونِ'},'22:77'],
         ['لَمْ تَدْعُ','ادْ<b>عُ</b>',{fr:'chute de la voyelle longue',ar:'حَذْفُ حَرْفِ الْعِلَّةِ'},'16:125'],
         ['لَمْ تُصَلِّ','صَ<b>لِّ</b>',{fr:'chute de la voyelle longue',ar:'حَذْفُ حَرْفِ الْعِلَّةِ'},'108:2'],
         ['لَمْ تَنْحَرْ','انْحَ<b>رْ</b>',{fr:'sukûn',ar:'السُّكُونُ'},'108:2'],
         ['—','اسْجُدَ<b>نَّ</b>',{fr:'+ ن d’insistance : fatḥa',ar:'نُونُ التَّوْكِيدِ: الْفَتْحُ'},'']]
        .map((r,i)=>`<div class="anrow mab" style="--i:${i}"><span class="a muted" style="font-size:20px">${r[0]}</span><span class="muted">←</span><span class="a join" style="color:var(--ink)">${r[1].replace('<b>','<b style="color:var(--mab)">')}</span><span class="res">${L(r[2])}</span>${r[3]?refTag(r[3]):''}</div>`).join('')}
    </div>
    <p class="small muted" style="margin-top:10px">${T(`Les « cinq verbes » (${ar('الْأَفْعَالُ الْخَمْسَةُ')}) sont les مُضَارِع finis par ${ar('ـونَ، ـانِ، ـينَ')} : ${ar('تَسْجُدُونَ')} → ${ar('اسْجُدُوا')}. Ils seront revus dans la leçon sur les signes.`,
                                 'الْأَفْعَالُ الْخَمْسَةُ: كُلُّ مُضَارِعٍ اتَّصَلَتْ بِهِ أَلِفُ الِاثْنَيْنِ أَوْ وَاوُ الْجَمَاعَةِ أَوْ يَاءُ الْمُخَاطَبَةِ.')}</p>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`Le ${ar('مُضَارِعُ')} : déclinable… sauf avec deux ن`,'الْمُضَارِعُ: مُعْرَبٌ إِلَّا مَعَ نُونَيْنِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`D’habitude, la fin du ${ar('مُضَارِعٌ')} bouge : ${ar('يَعْلَمُ')} devient ${ar('يَعْلَمْ')} après ${ar('لَمْ')}. Mais s’il est directement collé à l’un de ces deux ن, il devient figé :`,
             'الْمُضَارِعُ يَتَغَيَّرُ آخِرُهُ، إِلَّا إِذَا اتَّصَلَتْ بِهِ نُونُ النِّسْوَةِ أَوْ نُونُ التَّوْكِيدِ.')}</p>
    </div>
    <div class="mv-head mur"><span class="tag">مُعْرَبٌ</span></div>
    ${MV([['وَاللَّهُ يَعْلَ<b>مُ</b>',{fr:'ḍamma',ar:'ضَمَّةٌ'},'2:216','mur'],
         ['مَا لَمْ يَعْلَ<b>مْ</b>',{fr:'après لَمْ : sukûn',ar:'بَعْدَ لَمْ: سُكُونٌ'},'96:5','mur']])}
    <div class="mv-head mab"><span class="tag">مَبْنِيٌّ</span></div>
    ${MV([['يَتَرَبَّصْ<b>نَ</b>',{fr:'ن du féminin pluriel → bâti sur le sukûn',ar:'نُونُ النِّسْوَةِ: مَبْنِيٌّ عَلَى السُّكُونِ'},'2:228','mab'],
         ['لَيُنْبَذَ<b>نَّ</b>',{fr:'ن d’insistance → bâti sur la fatḥa',ar:'نُونُ التَّوْكِيدِ: مَبْنِيٌّ عَلَى الْفَتْحِ'},'104:4','mab']])}
    <div class="note">${T(`Regarde la lettre juste avant le ن : ${ar('يَتَرَبَّصْـ')} a un sukûn, ${ar('يُنْبَذَ')} une fatḥa. C’est cette voyelle qui donne le « bâti sur… ».`,
                           'انْظُرْ إِلَى الْحَرْفِ قَبْلَ النُّونِ: سُكُونٌ فِي «يَتَرَبَّصْنَ»، وَفَتْحٌ فِي «لَيُنْبَذَنَّ».')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Les dix sortes de noms figés','الْأَسْمَاءُ الْمَبْنِيَّةُ عَشَرَةٌ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Le nom est d’habitude ${ar('مُعْرَبٌ')}. Le livre liste dix sortes de noms qui, eux, sont figés sur la voyelle de leur fin. Le Coran en donne presque toutes :`,
             'الِاسْمُ مُعْرَبٌ إِلَّا عَشَرَةَ أَنْوَاعٍ تُبْنَى عَلَى حَرَكَاتِ أَوَاخِرِهَا، وَهَذِهِ أَمْثِلَتُهَا:')}</p>
    </div>
    <div class="grid2">
      ${[[{fr:'1 · pronom',ar:'الضَّمَائِرُ'},'هُوَ','112:1'],[{fr:'2 · démonstratif',ar:'أَسْمَاءُ الْإِشَارَةِ'},'هَٰذَا','106:3'],
         [{fr:'3 · relatif',ar:'الْمَوْصُولَاتُ'},'الَّذِي','107:1'],[{fr:'4 · interrogatif',ar:'الِاسْتِفْهَامُ'},'كَيْفَ','105:1'],
         [{fr:'5 · conditionnel',ar:'الشَّرْطُ'},'مَنْ','99:7'],[{fr:'6 · nom-verbe',ar:'أَسْمَاءُ الْأَفْعَالِ'},'أُفٍّ','17:23'],
         [{fr:'7 · nom en وَيْهِ',ar:'الْمَخْتُومُ بِوَيْهِ'},'سِيبَوَيْهِ',''],[{fr:'8 · nombre composé',ar:'الْعَدَدُ الْمُرَكَّبُ'},'أَحَدَ عَشَرَ','12:4'],
         [{fr:'9 · circonstanciel composé',ar:'الظَّرْفُ الْمُرَكَّبُ'},'صَبَاحَ مَسَاءَ',''],[{fr:'10 · circonstanciel simple',ar:'ظُرُوفٌ مُفْرَدَةٌ'},'الْآنَ','2:71']]
        .map((x,i)=>`<div class="ex-card mab" style="--c:var(--mab);--cb:var(--mab-bg);--i:${i}"><div class="lab">${L(x[0])}</div>${ar(x[1])}<div class="tr">${x[2]?AN(x[2]):T('hors Coran','مِثَالٌ')}</div></div>`).join('')}
    </div>
    <p class="small muted" style="margin-top:10px">${T(`Les « noms-verbes » ont le sens d’un verbe : ${ar('أُفٍّ')} « pff ! » (17:23), ${ar('هَيْهَاتَ')} « que c’est loin ! » (23:36), ${ar('آمِينَ')} « exauce ! ». ${ar('سِيبَوَيْهِ')} est le grand grammairien ; ${ar('صَبَاحَ مَسَاءَ')} veut dire « matin et soir ».`,
                                 'أَسْمَاءُ الْأَفْعَالِ: أُفٍّ، هَيْهَاتَ، آمِينَ، صَهْ.')}</p>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Les exceptions qui bougent','مَا يُسْتَثْنَى فَيُعْرَبُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Attention, dans trois de ces familles, une forme <b>se décline quand même</b> : le duel des démonstratifs et des relatifs, le nom ${ar('أَيٌّ')}, et le nombre 12. Le Coran le montre :`,
             'يُسْتَثْنَى: الْمُثَنَّى مِنْ أَسْمَاءِ الْإِشَارَةِ وَالْمَوْصُولَاتِ، وَ«أَيٌّ» فِي الِاسْتِفْهَامِ وَالشَّرْطِ، وَ«اثْنَا عَشَرَ».')}</p>
    </div>
    ${MV([['هَاتَا<b>نِ</b> ← ابْنَتَيَّ هَاتَ<b>يْنِ</b>',{fr:'démonstratif duel : ا devient ي',ar:'مُثَنًّى: الْأَلِفُ صَارَتْ يَاءً'},'28:27','mur'],
         ['فِي أَيِّ صُورَةٍ',{fr:'أَيٌّ se décline : ici kasra (أَيِّ)',ar:'«أَيِّ» مَجْرُورٌ'},'82:8','mur'],
         ['اثْنَا عَشَرَ شَهْرًا',{fr:'12 : اثْنَا peut devenir اثْنَيْ',ar:'«اثْنَا» مُعْرَبٌ'},'9:36','mur'],
         ['تِسْعَةَ عَشَرَ',{fr:'mais 19 reste figé (fatḥa partout)',ar:'وَ«تِسْعَةَ عَشَرَ» مَبْنِيٌّ'},'74:30','mab']])}
    <div class="note">${T(`Moyen mnémotechnique : là où l’on voit <b>un duel</b> (هَاتَانِ، اللَّذَانِ، اثْنَا), la fin bouge comme pour tout duel (ـَانِ / ـَيْنِ).`,
                           'حَيْثُ تَرَى الْمُثَنَّى (هَاتَانِ، اللَّذَانِ، اثْنَا) فَهُوَ مُعْرَبٌ.')}</div>${REPLAY()}`
];

/* ---------- 3. Laboratoire : le test du changement ---------- */
const NF = [{fr:'sujet',ar:'جَاءَ …'},{fr:'complément',ar:'رَأَيْتُ …'},{fr:'après بِـ',ar:'مَرَرْتُ بِـ…'}];
const VF = [{fr:'seul',ar:'…'},{fr:'après لَنْ',ar:'لَنْ …'},{fr:'après لَمْ',ar:'لَمْ …'}];
const LAB = [
  {id:'rabb', t:'رَبّ', fr:NF, f:['جَاءَ رَ<b>بُّ</b>كَ','رَأَيْتُ رَ<b>بَّ</b>كَ','مَرَرْتُ بِرَ<b>بِّ</b>كَ'], c:'murab', ref:'105:1',
    why:{fr:'رَبُّ / رَبَّ / رَبِّ : la dernière voyelle change à chaque place. Le Coran a les trois : 105:1, 106:3, 1:2.', ar:'تَغَيَّرَ آخِرُهُ: رَبُّ، رَبَّ، رَبِّ.'}},
  {id:'hadha', t:'هَٰذَا', fr:NF, f:['جَاءَ هَٰ<b>ذَا</b>','رَأَيْتُ هَٰ<b>ذَا</b>','مَرَرْتُ بِهَٰ<b>ذَا</b>'], c:'mabni', ref:'106:3',
    why:{fr:'هَٰذَا reste هَٰذَا partout : démonstratif, donc figé. Dans 106:3 il vient après رَبَّ sans changer.', ar:'لَزِمَ حَالَةً وَاحِدَةً، فَهُوَ مَبْنِيٌّ.'}},
  {id:'hataan', t:'هَاتَانِ', fr:NF, f:['جَاءَتْ هَاتَا<b>نِ</b>','رَأَيْتُ هَاتَ<b>يْنِ</b>','مَرَرْتُ بِهَاتَ<b>يْنِ</b>'], c:'murab', ref:'28:27',
    why:{fr:'Piège : c’est un démonstratif, mais au duel. هَاتَانِ devient هَاتَيْنِ (28:27) : il est مُعْرَبٌ.', ar:'اسْمُ إِشَارَةٍ مُثَنًّى، فَهُوَ مُعْرَبٌ.'}},
  {id:'alladhi', t:'الَّذِي', fr:NF, f:['جَاءَ الَّذِ<b>ي</b>','رَأَيْتُ الَّذِ<b>ي</b>','مَرَرْتُ بِالَّذِ<b>ي</b>'], c:'mabni', ref:'107:1',
    why:{fr:'Relatif au singulier : il ne change pas.', ar:'اسْمٌ مَوْصُولٌ مُفْرَدٌ، مَبْنِيٌّ.'}},
  {id:'muhammad', t:'مُحَمَّد', fr:NF, f:['جَاءَ مُحَمَّ<b>دٌ</b>','رَأَيْتُ مُحَمَّ<b>دًا</b>','مَرَرْتُ بِمُحَمَّ<b>دٍ</b>'], c:'murab', ref:'48:29',
    why:{fr:'Un nom propre ordinaire : ـٌ / ـًا / ـٍ, la fin change.', ar:'تَغَيَّرَ آخِرُهُ، فَهُوَ مُعْرَبٌ.'}},
  {id:'ahad', t:'أَحَدَ عَشَرَ', fr:NF, f:['جَاءَ أَحَدَ عَشَ<b>رَ</b>','رَأَيْتُ أَحَدَ عَشَ<b>رَ</b>','مَرَرْتُ بِأَحَدَ عَشَ<b>رَ</b>'], c:'mabni', ref:'12:4',
    why:{fr:'Nombre composé : fatḥa sur ses deux parties, partout.', ar:'عَدَدٌ مُرَكَّبٌ مَبْنِيٌّ عَلَى فَتْحِ الْجُزْأَيْنِ.'}},
  {id:'yalam', t:'يَعْلَم', fr:VF, f:['يَعْلَ<b>مُ</b>','لَنْ يَعْلَ<b>مَ</b>','لَمْ يَعْلَ<b>مْ</b>'], c:'murab', ref:'96:5',
    why:{fr:'مُضَارِعٌ ordinaire : ḍamma, puis fatḥa après لَنْ, puis sukûn après لَمْ (96:5).', ar:'مُضَارِعٌ مُعْرَبٌ: يَعْلَمُ، لَنْ يَعْلَمَ، لَمْ يَعْلَمْ.'}},
  {id:'yatarabbasna', t:'يَتَرَبَّصْنَ', fr:VF, f:['يَتَرَبَّصْ<b>نَ</b>','لَنْ يَتَرَبَّصْ<b>نَ</b>','لَمْ يَتَرَبَّصْ<b>نَ</b>'], c:'mabni', ref:'2:228',
    why:{fr:'Avec le ن du féminin pluriel, le مُضَارِعٌ ne bouge plus, même après لَنْ ou لَمْ.', ar:'اتَّصَلَتْ بِهِ نُونُ النِّسْوَةِ فَبُنِيَ عَلَى السُّكُونِ.'}}
];
if (saved.lab3) L3.ui.lab.st = saved.lab3;
L3.renderLab = () => {
  const d = L3.ui.lab, w = LAB[d.w], st = d.st[w.id] || {seen:{}};
  const seenAll = [0,1,2].every(i=>st.seen && st.seen[i]);
  const col = st.pick ? (st.pick===w.c ? CATS[w.c].col : '') : '';
  let bottom = '';
  if (!seenAll){
    bottom = `<p class="step-label">${T('Touche les trois places pour voir la fin du mot.','الْمِسِ الْمَوَاقِعَ الثَّلَاثَةَ لِتَرَى آخِرَ الْكَلِمَةِ.')}</p>`;
  } else if (!st.pick || st.pick!==w.c){
    bottom = `<p class="step-label">${T('Verdict : la fin a-t-elle bougé ?','الْحُكْمُ: هَلْ تَغَيَّرَ الْآخِرُ؟')}</p>
      <div class="markers">${SETS.mm.map(k=>{ const c=CATS[k]; return `<button type="button" class="mk ${c.col} ${st.pick===k?'t-bad':''}" data-l3p="${k}"><span class="ar" lang="ar">${c.ar}</span>${T(`<small>${c.fr}</small>`,'')}</button>`; }).join('')}</div>
      ${st.pick ? `<div class="verdict"><p>${T('Pas tout à fait : compare encore les trois fins.','لَيْسَ كَذَلِكَ، قَارِنِ الْأَوَاخِرَ الثَّلَاثَةَ.')}</p></div>` : ''}`;
  } else {
    bottom = `<div class="verdict win ${col}"><span class="big" lang="ar" dir="rtl">${CATS[w.c].ar}</span><p>${L(w.why)}</p></div>`;
  }
  const found = LAB.filter(x=>d.st[x.id] && d.st[x.id].pick===x.c).length;
  return `
    <p class="kicker">${T('Étape 3 · Le test du changement','الْخُطْوَةُ ٣ · اخْتِبَارُ التَّغَيُّرِ')}</p>
    <h1>${T('Change le mot de place','غَيِّرْ مَوْقِعَ الْكَلِمَةِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Choisis un mot, puis mets-le à trois places différentes. Observe sa <b>dernière lettre</b> : si elle change, il est مُعْرَبٌ ; si elle reste identique, il est مَبْنِيٌّ.',
             'اخْتَرْ كَلِمَةً، ثُمَّ ضَعْهَا فِي ثَلَاثَةِ مَوَاقِعَ، وَانْظُرْ إِلَى <b>آخِرِهَا</b>: إِنْ تَغَيَّرَ فَهِيَ مُعْرَبَةٌ، وَإِلَّا فَهِيَ مَبْنِيَّةٌ.')}</p>
    </div>
    <div class="word-pick" role="group">
      ${LAB.map((x,i)=>{ const s=d.st[x.id]; return `<button type="button" lang="ar" data-l3w="${i}" class="${i===d.w?'on':''} ${s&&s.pick===x.c?'found':''}">${x.t}</button>`; }).join('')}
    </div>
    <div class="lab-tile ${st.pick===w.c?'case '+col:''}" id="tile">
      <button class="reset" type="button" data-act="l3reset">${T('Recommencer ce mot','إِعَادَةٌ')}</button>
      <div class="lab-word morph" lang="ar" dir="rtl" style="--c:var(--fiil)">${w.f[d.f]}</div>
      <div class="lab-msg">${L(w.fr[d.f])}</div>
      <div style="margin-top:6px">${refTag(w.ref)}</div>
    </div>
    <div class="frames">${w.fr.map((f,i)=>`<button type="button" data-l3f="${i}" class="${i===d.f?'on':''} ${st.seen&&st.seen[i]?'seen':''}">${f.ar}${T(`<small style="display:block;font-family:var(--f-body);font-size:11px;color:var(--muted)">${f.fr}</small>`,'')}</button>`).join('')}</div>
    ${bottom}
    <p class="step-label">${T(`${found} / ${LAB.length} mots classés`,`${AN(found)} / ${AN(LAB.length)}`)}</p>`;
};
L3.onClick = e => {
  const d = L3.ui.lab, w = LAB[d.w];
  const act = e.target.closest('[data-act]')?.dataset.act;
  const save = () => { saved.lab3 = d.st; persist(); render(); return true; };
  if (act==='l3reset'){ delete d.st[w.id]; d.f = 0; return save(); }
  const lw = e.target.closest('[data-l3w]'); if (lw){ d.w = +lw.dataset.l3w; d.f = 0; render(); return true; }
  const lf = e.target.closest('[data-l3f]');
  if (lf){ d.f = +lf.dataset.l3f; const st = d.st[w.id] = d.st[w.id] || {seen:{}}; st.seen = st.seen || {}; st.seen[d.f] = true; return save(); }
  const lp = e.target.closest('[data-l3p]');
  if (lp){ const st = d.st[w.id] = d.st[w.id] || {seen:{}}; st.pick = lp.dataset.l3p; return save(); }
  return false;
};

/* ---------- 4. Versets ---------- */
L3.exTitle = {fr:'Figé ou déclinable ?', ar:'مُعْرَبٌ أَمْ مَبْنِيٌّ؟'};
L3.exProf = {fr:'Pour chaque mot, devine : sa fin peut-elle changer (مُعْرَبٌ) ou est-elle figée (مَبْنِيٌّ) ? Touche pour vérifier. Les mots collés se découpent en morceaux, chacun avec son verdict.',
             ar:'لِكُلِّ كَلِمَةٍ: هَلْ هِيَ مُعْرَبَةٌ أَمْ مَبْنِيَّةٌ؟ الْمِسْ لِلتَّحَقُّقِ، وَالْكَلِمَاتُ الْمُتَّصِلَةُ تَنْقَسِمُ.'};
L3.exLegend = () => `<div class="legend"><span class="chip mur">${ar('مُعْرَبٌ')}${T(' déclinable','')}</span><span class="chip mab">${ar('مَبْنِيٌّ')}${T(' figé','')}</span></div>`;
const M = (t,why,whyA,parts) => W(t,'multi',why,whyA,parts);
L3.verses = [
  {ref:'1:2', tr:'La louange est à Allah, Seigneur des mondes.', words:[
    W('الْحَمْدُ','murab','Un nom ordinaire : sa fin peut changer (الْحَمْدَ، الْحَمْدِ).','اسْمٌ مُعْرَبٌ.'),
    M('لِلَّهِ','لِـ est une particule, figée sur la kasra ; اللَّهِ est un nom déclinable (اللَّهُ en 112:1).','اللَّامُ حَرْفٌ مَبْنِيٌّ عَلَى الْكَسْرِ، وَاللَّهِ مُعْرَبٌ.',[['لِـ','mabni'],['اللَّهِ','murab']]),
    W('رَبِّ','murab','Le même mot est رَبُّ en 105:1 et رَبَّ en 106:3.','يَتَغَيَّرُ آخِرُهُ: رَبُّ، رَبَّ، رَبِّ.'),
    W('الْعَالَمِينَ','murab','Nom déclinable (il pourrait devenir الْعَالَمُونَ).','اسْمٌ مُعْرَبٌ.')]},
  {ref:'112:1', tr:'Dis : Il est Allah, Unique.', words:[
    W('قُلْ','mabni','Impératif, bâti sur le sukûn (comme لَمْ تَقُلْ).','فِعْلُ أَمْرٍ مَبْنِيٌّ عَلَى السُّكُونِ.'),
    W('هُوَ','mabni','Pronom : toujours figé, sur la fatḥa.','ضَمِيرٌ مَبْنِيٌّ عَلَى الْفَتْحِ.'),
    W('اللَّهُ','murab','Nom déclinable : اللَّهِ en 1:2.','اسْمٌ مُعْرَبٌ.'),
    W('أَحَدٌ','murab','Nom déclinable, avec tanwîn.','اسْمٌ مُعْرَبٌ.')]},
  {ref:'105:1', tr:'N’as-tu pas vu comment ton Seigneur a agi envers les gens de l’Éléphant ?', words:[
    M('أَلَمْ','Deux particules, toutes deux figées : أَ (question) et لَمْ.','حَرْفَانِ مَبْنِيَّانِ.',[['أَ','mabni'],['لَمْ','mabni']]),
    W('تَرَ','murab','Un مُضَارِعٌ sans ن collé : déclinable. Ici sa fin est même tombée après لَمْ (تَرَى → تَرَ).','مُضَارِعٌ مُعْرَبٌ، جُزِمَ بِحَذْفِ حَرْفِ الْعِلَّةِ.'),
    W('كَيْفَ','mabni','Nom interrogatif : bâti sur la fatḥa.','اسْمُ اسْتِفْهَامٍ مَبْنِيٌّ عَلَى الْفَتْحِ.'),
    W('فَعَلَ','mabni','Verbe au passé : fatḥa visible.','فِعْلٌ مَاضٍ مَبْنِيٌّ عَلَى الْفَتْحِ.'),
    M('رَبُّكَ','رَبُّ est déclinable ; ـكَ est un pronom, figé sur la fatḥa.','رَبُّ مُعْرَبٌ، وَالْكَافُ مَبْنِيٌّ عَلَى الْفَتْحِ.',[['رَبُّـ','murab'],['ـكَ','mabni']]),
    M('بِأَصْحَابِ','بِـ particule figée ; أَصْحَابِ nom déclinable.','الْبَاءُ مَبْنِيٌّ، وَأَصْحَابِ مُعْرَبٌ.',[['بِـ','mabni'],['أَصْحَابِ','murab']]),
    W('الْفِيلِ','murab','Nom déclinable.','اسْمٌ مُعْرَبٌ.')]},
  {ref:'106:3', tr:'Qu’ils adorent donc le Seigneur de cette Maison.', words:[
    M('فَلْيَعْبُدُوا','فَـ et لِـ sont des particules figées ; يَعْبُدُ est un مُضَارِعٌ déclinable ; ـوا est un pronom figé.','الْفَاءُ وَاللَّامُ حَرْفَانِ، وَيَعْبُدُ مُعْرَبٌ، وَالْوَاوُ ضَمِيرٌ مَبْنِيٌّ.',[['فَـ','mabni'],['لْـ','mabni'],['يَعْبُدُ','murab'],['ـوا','mabni']]),
    W('رَبَّ','murab','Ici avec fatḥa ; ailleurs رَبُّ ou رَبِّ.','مُعْرَبٌ: رَبَّ.'),
    W('هَٰذَا','mabni','Démonstratif singulier : il reste هَٰذَا même après رَبَّ.','اسْمُ إِشَارَةٍ مَبْنِيٌّ عَلَى السُّكُونِ.'),
    W('الْبَيْتِ','murab','Nom déclinable.','اسْمٌ مُعْرَبٌ.')]},
  {ref:'96:1', tr:'Lis, au nom de ton Seigneur qui a créé.', words:[
    W('اقْرَأْ','mabni','Impératif bâti sur le sukûn.','فِعْلُ أَمْرٍ مَبْنِيٌّ عَلَى السُّكُونِ.'),
    M('بِاسْمِ','بِـ figé sur la kasra ; اسْمِ nom déclinable.','الْبَاءُ مَبْنِيٌّ، وَاسْمِ مُعْرَبٌ.',[['بِـ','mabni'],['اسْمِ','murab']]),
    M('رَبِّكَ','رَبِّ déclinable ; ـكَ pronom figé.','رَبِّ مُعْرَبٌ، وَالْكَافُ مَبْنِيٌّ.',[['رَبِّـ','murab'],['ـكَ','mabni']]),
    W('الَّذِي','mabni','Relatif singulier : figé.','اسْمٌ مَوْصُولٌ مَبْنِيٌّ.'),
    W('خَلَقَ','mabni','Passé, fatḥa visible.','مَاضٍ مَبْنِيٌّ عَلَى الْفَتْحِ.')]},
  {ref:'97:1', tr:'Nous l’avons fait descendre durant la nuit du Destin.', words:[
    M('إِنَّا','إِنَّ est une particule ; ـنَا un pronom : tous deux figés.','إِنَّ حَرْفٌ، وَنَا ضَمِيرٌ، مَبْنِيَّانِ.',[['إِنَّـ','mabni'],['ـنَا','mabni']]),
    M('أَنْزَلْنَاهُ','Verbe au passé + deux pronoms : tout est figé. Selon le livre, أَنْزَلَ est bâti sur une fatḥa supposée, à cause du pronom sujet ـنَا.','أَنْزَلَ مَاضٍ مَبْنِيٌّ عَلَى الْفَتْحِ الْمُقَدَّرِ، وَنَا وَالْهَاءُ ضَمِيرَانِ مَبْنِيَّانِ.',[['أَنْزَلْـ','mabni'],['ـنَا','mabni'],['ـهُ','mabni']]),
    W('فِي','mabni','Particule figée sur le sukûn.','حَرْفٌ مَبْنِيٌّ عَلَى السُّكُونِ.'),
    W('لَيْلَةِ','murab','Nom déclinable (لَيْلَةُ en 97:3).','اسْمٌ مُعْرَبٌ.'),
    W('الْقَدْرِ','murab','Nom déclinable.','اسْمٌ مُعْرَبٌ.')]},
  {ref:'103:3', lead:'', tr:'Sauf ceux qui ont cru et accompli… (début)', words:[
    W('إِلَّا','mabni','Particule figée.','حَرْفٌ مَبْنِيٌّ.'),
    W('الَّذِينَ','mabni','Relatif pluriel : figé (seul le duel se décline).','اسْمٌ مَوْصُولٌ مَبْنِيٌّ.'),
    M('آمَنُوا','Passé + و du pluriel : figé (fatḥa supposée selon le livre) ; ـوا pronom figé.','مَاضٍ مَبْنِيٌّ، وَالْوَاوُ ضَمِيرٌ مَبْنِيٌّ.',[['آمَنُـ','mabni'],['ـوا','mabni']]),
    M('وَعَمِلُوا','وَ particule ; عَمِلُ passé ; ـوا pronom : trois morceaux figés.','الْوَاوُ وَالْفِعْلُ وَالضَّمِيرُ مَبْنِيَّةٌ.',[['وَ','mabni'],['عَمِلُـ','mabni'],['ـوا','mabni']])]},
  {ref:'108:2', tr:'Prie donc pour ton Seigneur et sacrifie.', words:[
    M('فَصَلِّ','فَـ particule ; صَلِّ impératif, bâti sur la chute de la voyelle longue (لَمْ تُصَلِّ).','الْفَاءُ حَرْفٌ، وَصَلِّ أَمْرٌ مَبْنِيٌّ عَلَى حَذْفِ حَرْفِ الْعِلَّةِ.',[['فَـ','mabni'],['صَلِّ','mabni']]),
    M('لِرَبِّكَ','لِـ figée ; رَبِّ déclinable ; ـكَ figé.','اللَّامُ مَبْنِيٌّ، وَرَبِّ مُعْرَبٌ، وَالْكَافُ مَبْنِيٌّ.',[['لِـ','mabni'],['رَبِّـ','murab'],['ـكَ','mabni']]),
    M('وَانْحَرْ','وَ particule ; انْحَرْ impératif sur le sukûn.','الْوَاوُ حَرْفٌ، وَانْحَرْ أَمْرٌ مَبْنِيٌّ عَلَى السُّكُونِ.',[['وَ','mabni'],['انْحَرْ','mabni']])]},
  {ref:'104:4', tr:'Mais non ! Il sera certes jeté dans la Ḥuṭama.', words:[
    W('كَلَّا','mabni','Particule figée.','حَرْفٌ مَبْنِيٌّ.'),
    M('لَيُنْبَذَنَّ','لَـ particule ; يُنْبَذَنَّ est un مُضَارِعٌ collé au ن d’insistance : il devient figé, sur la fatḥa.','اللَّامُ حَرْفٌ، وَالْمُضَارِعُ مَبْنِيٌّ عَلَى الْفَتْحِ لِاتِّصَالِهِ بِنُونِ التَّوْكِيدِ.',[['لَـ','mabni'],['يُنْبَذَنَّ','mabni']]),
    W('فِي','mabni','Particule figée.','حَرْفٌ مَبْنِيٌّ.'),
    W('الْحُطَمَةِ','murab','Nom déclinable.','اسْمٌ مُعْرَبٌ.')]},
  {ref:'2:228', tr:'Les femmes divorcées observent un délai de trois menstrues… (début)', words:[
    M('وَالْمُطَلَّقَاتُ','وَ particule ; الْمُطَلَّقَاتُ nom déclinable.','الْوَاوُ حَرْفٌ، وَالْمُطَلَّقَاتُ مُعْرَبٌ.',[['وَ','mabni'],['الْمُطَلَّقَاتُ','murab']]),
    M('يَتَرَبَّصْنَ','Un مُضَارِعٌ collé au ن du féminin pluriel : figé, sur le sukûn. Le ن lui-même est un pronom figé.','مُضَارِعٌ مَبْنِيٌّ عَلَى السُّكُونِ لِاتِّصَالِهِ بِنُونِ النِّسْوَةِ.',[['يَتَرَبَّصْـ','mabni'],['ـنَ','mabni']]),
    M('بِأَنْفُسِهِنَّ','بِـ figée ; أَنْفُسِ déclinable ; ـهِنَّ pronom figé.','الْبَاءُ مَبْنِيٌّ، وَأَنْفُسِ مُعْرَبٌ، وَهِنَّ ضَمِيرٌ مَبْنِيٌّ.',[['بِـ','mabni'],['أَنْفُسِ','murab'],['ـهِنَّ','mabni']]),
    W('ثَلَاثَةَ','murab','Un nombre simple (3) : déclinable.','عَدَدٌ مُفْرَدٌ مُعْرَبٌ.'),
    W('قُرُوءٍ','murab','Nom déclinable.','اسْمٌ مُعْرَبٌ.')]},
  {ref:'99:7', tr:'Quiconque fait le poids d’un atome de bien le verra.', words:[
    M('فَمَنْ','فَـ particule ; مَنْ nom conditionnel, figé sur le sukûn.','الْفَاءُ حَرْفٌ، وَمَنْ اسْمُ شَرْطٍ مَبْنِيٌّ عَلَى السُّكُونِ.',[['فَـ','mabni'],['مَنْ','mabni']]),
    W('يَعْمَلْ','murab','مُضَارِعٌ ordinaire, ici au sukûn à cause de مَنْ : sa fin a donc bien changé (يَعْمَلُ → يَعْمَلْ).','مُضَارِعٌ مُعْرَبٌ مَجْزُومٌ.'),
    W('مِثْقَالَ','murab','Nom déclinable.','اسْمٌ مُعْرَبٌ.'),
    W('ذَرَّةٍ','murab','Nom déclinable.','اسْمٌ مُعْرَبٌ.'),
    W('خَيْرًا','murab','Nom déclinable.','اسْمٌ مُعْرَبٌ.'),
    M('يَرَهُ','يَرَ est un مُضَارِعٌ déclinable (sa voyelle longue est tombée : يَرَى → يَرَ) ; ـهُ pronom figé.','يَرَ مُعْرَبٌ، وَالْهَاءُ مَبْنِيٌّ.',[['يَرَ','murab'],['ـهُ','mabni']])]},
  {ref:'12:4', lead:'…', tr:'… j’ai vu onze étoiles…', words:[
    M('إِنِّي','إِنَّ particule ; ـي pronom : figés.','حَرْفٌ وَضَمِيرٌ مَبْنِيَّانِ.',[['إِنِّـ','mabni'],['ـي','mabni']]),
    M('رَأَيْتُ','Passé + pronom sujet تُ : figé (fatḥa supposée selon le livre).','مَاضٍ مَبْنِيٌّ، وَالتَّاءُ ضَمِيرٌ مَبْنِيٌّ.',[['رَأَيْـ','mabni'],['ـتُ','mabni']]),
    W('أَحَدَ','mabni','Première partie de « onze » : nombre composé, figé sur la fatḥa.','عَدَدٌ مُرَكَّبٌ مَبْنِيٌّ عَلَى فَتْحِ الْجُزْأَيْنِ.'),
    W('عَشَرَ','mabni','Deuxième partie, figée elle aussi.','الْجُزْءُ الثَّانِي مَبْنِيٌّ.'),
    W('كَوْكَبًا','murab','Nom déclinable.','اسْمٌ مُعْرَبٌ.')]},
  {ref:'9:36', tr:'Le nombre des mois, auprès d’Allah, est de douze mois…', words:[
    W('إِنَّ','mabni','Particule figée.','حَرْفٌ مَبْنِيٌّ.'),
    W('عِدَّةَ','murab','Nom déclinable.','اسْمٌ مُعْرَبٌ.'),
    W('الشُّهُورِ','murab','Nom déclinable.','اسْمٌ مُعْرَبٌ.'),
    W('عِنْدَ','murab','Un circonstanciel qui se décline (عِنْدِ après مِنْ). Seuls quelques circonstanciels sont figés.','ظَرْفٌ مُعْرَبٌ.'),
    W('اللَّهِ','murab','Nom déclinable.','اسْمٌ مُعْرَبٌ.'),
    W('اثْنَا','murab','L’exception du livre : dans 12, la première partie se décline comme un duel (اثْنَا / اثْنَيْ).','«اثْنَا» مُعْرَبٌ كَالْمُثَنَّى.'),
    W('عَشَرَ','mabni','La deuxième partie reste figée sur la fatḥa.','«عَشَرَ» مَبْنِيٌّ عَلَى الْفَتْحِ.'),
    W('شَهْرًا','murab','Nom déclinable.','اسْمٌ مُعْرَبٌ.')]},
  {ref:'17:23', lead:'…', tr:'… ne leur dis pas : « Pff ! »…', words:[
    M('فَلَا','Deux particules figées.','حَرْفَانِ مَبْنِيَّانِ.',[['فَـ','mabni'],['لَا','mabni']]),
    W('تَقُلْ','murab','مُضَارِعٌ ordinaire, ici au sukûn après لَا d’interdiction.','مُضَارِعٌ مُعْرَبٌ مَجْزُومٌ.'),
    M('لَهُمَا','لَـ particule ; ـهُمَا pronom : figés.','حَرْفٌ وَضَمِيرٌ مَبْنِيَّانِ.',[['لَـ','mabni'],['ـهُمَا','mabni']]),
    W('أُفٍّ','mabni','Un « nom-verbe » (« pff ! », « je m’en lasse ») : figé sur la kasra.','اسْمُ فِعْلٍ مَبْنِيٌّ عَلَى الْكَسْرِ.')]},
  {ref:'2:71', lead:'…', tr:'… ils dirent : « Maintenant tu as apporté la vérité. »…', words:[
    M('قَالُوا','Passé + و du pluriel : figés.','مَاضٍ وَضَمِيرٌ مَبْنِيَّانِ.',[['قَالُـ','mabni'],['ـوا','mabni']]),
    W('الْآنَ','mabni','Circonstanciel de temps figé sur la fatḥa, malgré son ال.','ظَرْفُ زَمَانٍ مَبْنِيٌّ عَلَى الْفَتْحِ.'),
    M('جِئْتَ','Passé + pronom sujet تَ : figés.','مَاضٍ وَضَمِيرٌ مَبْنِيَّانِ.',[['جِئْـ','mabni'],['ـتَ','mabni']]),
    M('بِالْحَقِّ','بِـ figée ; الْحَقِّ déclinable.','الْبَاءُ مَبْنِيٌّ، وَالْحَقِّ مُعْرَبٌ.',[['بِـ','mabni'],['الْحَقِّ','murab']])]}
];

/* ---------- 5. Exercices ---------- */
const C3 = (ref,pre,hl,post,a,fr,arr) => ({k:'choice',set:'mm',ref,pre,hl,post,a,why:{fr,ar:arr}});
const BUILT = [['الْفَتْحُ','la fatḥa','الْفَتْحُ'],['الضَّمُّ','la ḍamma','الضَّمُّ'],['الْكَسْرُ','la kasra','الْكَسْرُ'],['السُّكُونُ','le sukûn','السُّكُونُ']];
const AMR = [['السُّكُونُ','le sukûn','السُّكُونُ'],['حَذْفُ النُّونِ','la chute du ن','حَذْفُ النُّونِ'],['حَذْفُ حَرْفِ الْعِلَّةِ','la chute de la voyelle longue','حَذْفُ حَرْفِ الْعِلَّةِ'],['الْفَتْحُ','la fatḥa','الْفَتْحُ']];
L3.Q = [
  C3('1:2','','الْحَمْدُ',' لِلَّهِ رَبِّ الْعَالَمِينَ','murab','Nom ordinaire : sa fin peut changer.','اسْمٌ مُعْرَبٌ.'),
  C3('112:1','قُلْ ','هُوَ',' اللَّهُ أَحَدٌ','mabni','Pronom : toujours figé.','ضَمِيرٌ مَبْنِيٌّ.'),
  C3('112:1','','قُلْ',' هُوَ اللَّهُ أَحَدٌ','mabni','Impératif : toujours figé.','فِعْلُ أَمْرٍ مَبْنِيٌّ.'),
  C3('105:1','أَلَمْ تَرَ ','كَيْفَ',' فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ','mabni','Nom interrogatif (et pas أَيٌّ) : figé.','اسْمُ اسْتِفْهَامٍ مَبْنِيٌّ.'),
  C3('105:1','أَلَمْ تَرَ كَيْفَ ','فَعَلَ',' رَبُّكَ بِأَصْحَابِ الْفِيلِ','mabni','Verbe au passé : toujours figé.','مَاضٍ مَبْنِيٌّ.'),
  C3('105:1','أَلَمْ ','تَرَ',' كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ','murab','مُضَارِعٌ sans ن collé : déclinable (et sa fin est justement tombée après لَمْ).','مُضَارِعٌ مُعْرَبٌ.'),
  C3('106:3','فَلْيَعْبُدُوا ','رَبَّ',' هَٰذَا الْبَيْتِ','murab','رَبَّ ici, رَبُّ en 105:1 : la fin bouge.','مُعْرَبٌ.'),
  C3('106:3','فَلْيَعْبُدُوا رَبَّ ','هَٰذَا',' الْبَيْتِ','mabni','Démonstratif singulier : figé.','اسْمُ إِشَارَةٍ مَبْنِيٌّ.'),
  C3('28:27','إِحْدَى ابْنَتَيَّ ','هَاتَيْنِ','','murab','Démonstratif au duel : l’exception, il se décline (هَاتَانِ → هَاتَيْنِ).','مُثَنًّى، فَهُوَ مُعْرَبٌ.'),
  C3('96:1','اقْرَأْ بِاسْمِ رَبِّكَ ','الَّذِي',' خَلَقَ','mabni','Relatif singulier : figé.','مَوْصُولٌ مَبْنِيٌّ.'),
  C3('99:7','فَمَنْ ','يَعْمَلْ',' مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ','murab','مُضَارِعٌ sans ن collé : déclinable. Son sukûn vient de مَنْ, ce n’est pas un « bâti ».','مُضَارِعٌ مُعْرَبٌ مَجْزُومٌ.'),
  C3('99:7','فَ','مَنْ',' يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ','mabni','Nom conditionnel (pas أَيٌّ) : figé.','اسْمُ شَرْطٍ مَبْنِيٌّ.'),
  C3('2:228','وَالْمُطَلَّقَاتُ ','يَتَرَبَّصْنَ',' بِأَنْفُسِهِنَّ ثَلَاثَةَ قُرُوءٍ','mabni','مُضَارِعٌ + ن du féminin pluriel : figé sur le sukûn.','مَبْنِيٌّ عَلَى السُّكُونِ لِاتِّصَالِهِ بِنُونِ النِّسْوَةِ.'),
  C3('104:4','كَلَّا ','لَيُنْبَذَنَّ',' فِي الْحُطَمَةِ','mabni','مُضَارِعٌ + ن d’insistance : figé sur la fatḥa.','مَبْنِيٌّ عَلَى الْفَتْحِ لِاتِّصَالِهِ بِنُونِ التَّوْكِيدِ.'),
  C3('2:216','وَاللَّهُ ','يَعْلَمُ',' وَأَنْتُمْ لَا تَعْلَمُونَ','murab','مُضَارِعٌ ordinaire : déclinable (لَمْ يَعْلَمْ en 96:5).','مُضَارِعٌ مُعْرَبٌ.'),
  C3('12:4','إِنِّي رَأَيْتُ ','أَحَدَ عَشَرَ',' كَوْكَبًا','mabni','Nombre composé (sauf 12) : figé sur la fatḥa de ses deux parties.','عَدَدٌ مُرَكَّبٌ مَبْنِيٌّ.'),
  C3('9:36','إِنَّ عِدَّةَ الشُّهُورِ عِنْدَ اللَّهِ ','اثْنَا',' عَشَرَ شَهْرًا','murab','L’exception : la première partie de 12 se décline.','«اثْنَا» مُعْرَبٌ.'),
  C3('17:23','فَلَا تَقُلْ لَهُمَا ','أُفٍّ','','mabni','Nom-verbe : figé sur la kasra.','اسْمُ فِعْلٍ مَبْنِيٌّ.'),
  C3('2:71','قَالُوا ','الْآنَ',' جِئْتَ بِالْحَقِّ','mabni','Un des circonstanciels figés de la liste du livre.','ظَرْفٌ مَبْنِيٌّ.'),
  C3('82:8','فِي ','أَيِّ',' صُورَةٍ مَا شَاءَ رَكَّبَكَ','murab','أَيٌّ est l’exception des interrogatifs : il se décline.','«أَيٌّ» مُعْرَبٌ.'),
  {k:'tap', ref:'96:1', words:['اقْرَأْ','بِاسْمِ','رَبِّكَ','الَّذِي','خَلَقَ'], a:[0,3,4], q:{fr:'Touche un mot <b>entièrement مَبْنِيٌّ</b> (sans morceau déclinable).', ar:'الْمِسْ كَلِمَةً مَبْنِيَّةً كُلَّهَا.'}, why:{fr:'اقْرَأْ (impératif), الَّذِي (relatif) et خَلَقَ (passé) sont figés. بِاسْمِ et رَبِّكَ contiennent un nom déclinable.', ar:'اقْرَأْ وَالَّذِي وَخَلَقَ مَبْنِيَّةٌ.'}},
  {k:'tap', ref:'99:7', words:['فَمَنْ','يَعْمَلْ','مِثْقَالَ','ذَرَّةٍ','خَيْرًا','يَرَهُ'], a:[1,5], q:{fr:'Touche un <b>مُضَارِعٌ مُعْرَبٌ</b>.', ar:'الْمِسْ مُضَارِعًا مُعْرَبًا.'}, why:{fr:'يَعْمَلْ et يَرَ(هُ) : deux مُضَارِع sans ن collé.', ar:'يَعْمَلْ وَيَرَهُ.'}},
  {k:'tap', ref:'1:2', words:['الْحَمْدُ','لِلَّهِ','رَبِّ','الْعَالَمِينَ'], a:[0,2,3], q:{fr:'Touche un mot <b>entièrement مُعْرَبٌ</b>.', ar:'الْمِسْ كَلِمَةً مُعْرَبَةً كُلَّهَا.'}, why:{fr:'لِلَّهِ contient la particule figée لِـ. Les trois autres sont des noms déclinables.', ar:'لِلَّهِ فِيهَا حَرْفٌ مَبْنِيٌّ.'}},
  {k:'tap', ref:'9:36', words:['إِنَّ','عِدَّةَ','الشُّهُورِ','عِنْدَ','اللَّهِ','اثْنَا','عَشَرَ','شَهْرًا'], a:[0,6], q:{fr:'Touche un mot <b>مَبْنِيٌّ</b>.', ar:'الْمِسْ كَلِمَةً مَبْنِيَّةً.'}, why:{fr:'إِنَّ (particule) et عَشَرَ (deuxième partie de 12) sont figés.', ar:'إِنَّ وَعَشَرَ مَبْنِيَّانِ.'}},
  {k:'sign', ref:'102:3', q:{fr:'Sur quoi est bâtie la particule <span class="ar" lang="ar">سَوْفَ</span> ?', ar:'عَلَامَ بُنِيَ «سَوْفَ»؟'}, opts:BUILT, a:0, why:{fr:'Sa dernière lettre porte une fatḥa : مَبْنِيٌّ عَلَى الْفَتْحِ.', ar:'مَبْنِيٌّ عَلَى الْفَتْحِ.'}},
  {k:'sign', ref:'97:3', q:{fr:'Sur quoi est bâtie la particule <span class="ar" lang="ar">مِنْ</span> ?', ar:'عَلَامَ بُنِيَ «مِنْ»؟'}, opts:BUILT, a:3, why:{fr:'Son ن porte un sukûn.', ar:'مَبْنِيٌّ عَلَى السُّكُونِ.'}},
  {k:'sign', ref:'17:23', q:{fr:'Sur quoi est bâti <span class="ar" lang="ar">أُفٍّ</span> ?', ar:'عَلَامَ بُنِيَ «أُفٍّ»؟'}, opts:BUILT, a:2, why:{fr:'Sur la kasra (avec tanwîn).', ar:'مَبْنِيٌّ عَلَى الْكَسْرِ.'}},
  {k:'sign', ref:'22:77', q:{fr:'Sur quoi est bâti l’impératif <span class="ar" lang="ar">اسْجُدُوا</span> ?', ar:'عَلَامَ بُنِيَ «اسْجُدُوا»؟'}, opts:AMR, a:1, why:{fr:'Son مُضَارِعٌ est تَسْجُدُونَ (un des cinq verbes) ; لَمْ تَسْجُدُوا perd son ن, et l’impératif aussi.', ar:'مُضَارِعُهُ مِنَ الْأَفْعَالِ الْخَمْسَةِ، فَيُبْنَى عَلَى حَذْفِ النُّونِ.'}},
  {k:'sign', ref:'16:125', q:{fr:'Sur quoi est bâti l’impératif <span class="ar" lang="ar">ادْعُ</span> ?', ar:'عَلَامَ بُنِيَ «ادْعُ»؟'}, opts:AMR, a:2, why:{fr:'تَدْعُو finit par و ; لَمْ تَدْعُ le perd, l’impératif aussi.', ar:'مُضَارِعُهُ مُعْتَلُّ الْآخِرِ، فَيُبْنَى عَلَى حَذْفِ حَرْفِ الْعِلَّةِ.'}},
  {k:'sign', ref:'108:2', q:{fr:'Sur quoi est bâti l’impératif <span class="ar" lang="ar">انْحَرْ</span> ?', ar:'عَلَامَ بُنِيَ «انْحَرْ»؟'}, opts:AMR, a:0, why:{fr:'Aucun cas particulier : sukûn, comme لَمْ تَنْحَرْ.', ar:'مَبْنِيٌّ عَلَى السُّكُونِ.'}},
  {k:'sign', ref:'103:3', q:{fr:'Selon le livre, sur quoi est bâti <span class="ar" lang="ar">آمَنُوا</span> ?', ar:'عَلَامَ بُنِيَ «آمَنُوا» فِي الْكِتَابِ؟'},
    opts:[['الْفَتْحُ الْمُقَدَّرُ','fatḥa supposée','الْفَتْحُ الْمُقَدَّرُ'],['الْفَتْحُ الظَّاهِرُ','fatḥa visible','الْفَتْحُ الظَّاهِرُ'],['حَذْفُ النُّونِ','chute du ن','حَذْفُ النُّونِ']], a:0,
    why:{fr:'Passé + و du pluriel : la fatḥa ne se voit pas, elle est supposée.', ar:'مَاضٍ اتَّصَلَتْ بِهِ وَاوُ الْجَمَاعَةِ.'}},
  {k:'sign', ref:'2:228', q:{fr:'Pourquoi <span class="ar" lang="ar">يَتَرَبَّصْنَ</span> est-il مَبْنِيٌّ ?', ar:'لِمَاذَا بُنِيَ «يَتَرَبَّصْنَ»؟'},
    opts:[['نُونُ النِّسْوَةِ','ن du féminin pluriel','نُونُ النِّسْوَةِ'],['نُونُ التَّوْكِيدِ','ن d’insistance','نُونُ التَّوْكِيدِ'],['مَاضٍ','c’est un passé','مَاضٍ']], a:0,
    why:{fr:'Le ن collé désigne « elles » : c’est le نُونُ النِّسْوَةِ, qui rend le مُضَارِعٌ figé sur le sukûn.', ar:'اتَّصَلَتْ بِهِ نُونُ النِّسْوَةِ.'}}
];
L3.ui.quiz = newQuiz(L3.Q.length);

/* ---------- 6. Fiche ---------- */
L3.renderFiche = () => {
  const rows = [
    [{fr:'Particule',ar:'الْحَرْفُ'},'mab',{fr:'toujours figée, sur sa voyelle',ar:'مَبْنِيٌّ عَلَى حَرَكَةِ آخِرِهِ'},'مِنْ · سَوْفَ · لِـ','97:3'],
    [{fr:'Passé',ar:'الْمَاضِي'},'mab',{fr:'fatḥa visible ou supposée',ar:'الْفَتْحُ ظَاهِرًا أَوْ مُقَدَّرًا'},'خَلَقَ · آمَنُوا','96:1'],
    [{fr:'Impératif',ar:'الْأَمْرُ'},'mab',{fr:'comme son مُضَارِعٌ au جَزْمٌ',ar:'عَلَى مَا يُجْزَمُ بِهِ مُضَارِعُهُ'},'انْحَرْ · ادْعُ · اسْجُدُوا','108:2'],
    [{fr:'Inaccompli',ar:'الْمُضَارِعُ'},'mur',{fr:'déclinable, sauf + نُونُ النِّسْوَةِ (sukûn) ou + نُونُ التَّوْكِيدِ (fatḥa)',ar:'مُعْرَبٌ إِلَّا مَعَ النُّونَيْنِ'},'يَعْلَمُ · يَتَرَبَّصْنَ · لَيُنْبَذَنَّ','2:228'],
    [{fr:'Nom',ar:'الِاسْمُ'},'mur',{fr:'déclinable, sauf 10 sortes',ar:'مُعْرَبٌ إِلَّا عَشَرَةَ أَنْوَاعٍ'},'هُوَ · هَٰذَا · الَّذِي · كَيْفَ · مَنْ · أُفٍّ · سِيبَوَيْهِ · أَحَدَ عَشَرَ · صَبَاحَ مَسَاءَ · الْآنَ','105:1']
  ];
  return `
    <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
    <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
    <div class="signs" style="margin-bottom:12px">
      <div class="sign-row mur" style="--i:0"><div class="who">مُعْرَبٌ</div><div class="what">${T(`sa fin change avec sa fonction : ${ar('رَبُّ / رَبَّ / رَبِّ')}`,'يَتَغَيَّرُ آخِرُهُ بِتَغَيُّرِ إِعْرَابِهِ')}</div></div>
      <div class="sign-row mab" style="--i:1"><div class="who">مَبْنِيٌّ</div><div class="what">${T(`sa fin reste figée : ${ar('هُوَ · هَٰذَا · الَّذِي')}`,'يَلْزَمُ آخِرُهُ حَالَةً وَاحِدَةً')}</div></div>
    </div>
    <div class="tbl-wrap"><table>
      <thead><tr><th>${T('Famille','الْقِسْمُ')}</th><th>${T('Règle','الْحُكْمُ')}</th><th>${T('Exemples','أَمْثِلَةٌ')}</th></tr></thead>
      <tbody>${rows.map(r=>`<tr class="${r[1]}"><td class="fam">${ar(r[0].ar)}${T(`<small style="color:var(--muted)">${r[0].fr}</small>`,'')}</td><td>${arWrap(L(r[2]))}</td><td>${ar(r[3])}<small>${AN(r[4])}</small></td></tr>`).join('')}</tbody>
    </table></div>
    <div class="note">${T(`Les exceptions qui se déclinent : le duel des démonstratifs et des relatifs (${ar('هَاتَيْنِ')} 28:27), ${ar('أَيٌّ')} (${ar('فِي أَيِّ صُورَةٍ')} 82:8) et ${ar('اثْنَا عَشَرَ')} (9:36).`,
                           'وَيُعْرَبُ: مُثَنَّى الْإِشَارَةِ وَالْمَوْصُولِ، وَ«أَيٌّ»، وَ«اثْنَا عَشَرَ».')}</div>
    <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
      ${T(`Identifie d’abord la famille du mot : particule, ${ar('مَاضٍ')} ou ${ar('أَمْرٌ')} → ${ar('مَبْنِيٌّ')} ; nom ou ${ar('مُضَارِعٌ')} → ${ar('مُعْرَبٌ')}, sauf s’il tombe dans une exception. Piège : un ${ar('مُضَارِعٌ')} au sukûn après ${ar('لَمْ')} reste ${ar('مُعْرَبٌ')} (sa fin a changé !).`,
          'اعْرِفْ قِسْمَ الْكَلِمَةِ أَوَّلًا: الْحَرْفُ وَالْمَاضِي وَالْأَمْرُ مَبْنِيَّةٌ، وَالِاسْمُ وَالْمُضَارِعُ مُعْرَبَانِ إِلَّا الْمُسْتَثْنَى. وَتَنَبَّهْ: «لَمْ يَعْلَمْ» مُعْرَبٌ مَجْزُومٌ، لَا مَبْنِيٌّ.')}
    </div>
    ${finishBlock(L3)}
    ${nextBlock(3)}`;
};

registerLesson(L3);
})();
