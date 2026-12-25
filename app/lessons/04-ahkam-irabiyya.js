/* lessons/04-ahkam-irabiyya.js
   Leçon 4 — الْأَحْكَامُ الْإِعْرَابِيَّةُ (فَصْلٌ, livre p. 13 · PDF p. 19)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Les signes (ضمة، فتحة، كسرة، سكون et leurs remplaçants) sont l'objet de la leçon 5 :
   ici on les montre seulement pour rendre les أحكام visibles. */
(function(){
const L4 = { id:'l4', idx:3, title:{fr:'Les quatre états grammaticaux', ar:'الْأَحْكَامُ الْإِعْرَابِيَّةُ'}, titleAr:'الْأَحْكَامُ الْإِعْرَابِيَّةُ',
  labName:{fr:'Machine', ar:'الْآلَةُ'},
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{w:0, op:'0', st:{}} } };

/* ---------- 1. Carte ---------- */
L4.schema = {
  h1:{fr:'La carte : quatre états, trois destinataires', ar:'الْخَرِيطَةُ: أَرْبَعَةُ أَحْكَامٍ وَمَنْ يَقْبَلُهَا'},
  prof:{fr:'Un <b>حُكْمٌ إِعْرَابِيٌّ</b> est l’état grammatical d’un mot dans la phrase. Il y en a <b>quatre</b>. Déplie la deuxième branche pour voir qui reçoit quoi : le nom, le مُضَارِعٌ… et ceux qui ne reçoivent rien.',
        ar:'الْأَحْكَامُ الْإِعْرَابِيَّةُ <b>أَرْبَعَةٌ</b>. افْتَحِ الْفَرْعَ الثَّانِيَ لِتَعْرِفَ مَا يَدْخُلُ الِاسْمَ، وَمَا يَدْخُلُ الْمُضَارِعَ، وَمَا لَا حُكْمَ لَهُ.'}
};
L4.tree = N('الْأَحْكَامُ الْإِعْرَابِيَّةُ','états grammaticaux','',I('Quatre états, et des mots qui les reçoivent ou non.','أَرْبَعَةُ أَحْكَامٍ، وَبَيَانُ مَا تَدْخُلُهُ.'),null,[
  N('أَرْبَعَةٌ','les quatre',null,I('رَفْعٌ، نَصْبٌ، جَرٌّ، جَزْمٌ.','الرَّفْعُ، وَالنَّصْبُ، وَالْجَرُّ، وَالْجَزْمُ.'),null,[
    N('الرَّفْعُ','rafʿ','raf',I('L’état « de base » : sujet, début de phrase, مُضَارِعٌ sans outil devant lui. Signe habituel : la ḍamma.','حَالَةُ الْعُمْدَةِ، وَعَلَامَتُهُ الْأَصْلِيَّةُ الضَّمَّةُ.'),[['الْحَمْدُ','1:2'],['يَعْلَمُ','2:216']]),
    N('النَّصْبُ','naṣb','nasb',I('Après إِنَّ, pour un complément, ou un مُضَارِعٌ après لَنْ. Signe habituel : la fatḥa.','وَعَلَامَتُهُ الْأَصْلِيَّةُ الْفَتْحَةُ.'),[['الْإِنْسَانَ','103:2'],['يَقْدِرَ','90:5']]),
    N('الْجَرُّ','jarr','jarr',I('Après une préposition ou dans une annexion. Signe habituel : la kasra. Réservé aux noms.','وَعَلَامَتُهُ الْأَصْلِيَّةُ الْكَسْرَةُ، وَهُوَ خَاصٌّ بِالِاسْمِ.'),[['الْفِيلِ','105:1'],['خُسْرٍ','103:2']]),
    N('الْجَزْمُ','jazm','jazm',I('Le مُضَارِعٌ après لَمْ, un conditionnel… Signe habituel : le sukûn. Réservé au مُضَارِعٌ.','وَعَلَامَتُهُ الْأَصْلِيَّةُ السُّكُونُ، وَهُوَ خَاصٌّ بِالْمُضَارِعِ.'),[['يَلِدْ','112:3'],['يَعْمَلْ','99:7']])
  ]),
  N('مَا يَدْخُلُهُ الْحُكْمُ','qui les reçoit ?',null,I('Trois groupes de mots.','ثَلَاثُ مَجْمُوعَاتٍ.'),null,[
    N('الْأَسْمَاءُ','les noms','raf',I('Tous les noms, déclinables ou figés : رَفْعٌ, نَصْبٌ ou جَرٌّ. Jamais de جَزْمٌ.','كُلُّ الْأَسْمَاءِ مُعْرَبَةً وَمَبْنِيَّةً: رَفْعٌ أَوْ نَصْبٌ أَوْ جَرٌّ.'),null,[
      N('مُعْرَبَةٌ','déclinables','mur',I('L’état se voit sur la fin du mot.','يَظْهَرُ الْحُكْمُ عَلَى آخِرِهَا.'),[['رَبُّكَ','105:1'],['رَبَّ','106:3'],['رَبِّ','1:2']]),
      N('مَبْنِيَّةٌ ← فِي مَحَلِّ','figés → « en position de »','mab',I('Ils ont un état, mais il ne se voit pas : on dit فِي مَحَلِّ رَفْعٍ / نَصْبٍ / جَرٍّ.','لَهَا حُكْمٌ لَا يَظْهَرُ، فَيُقَالُ: فِي مَحَلِّ كَذَا.'),[['هَٰذَا','106:3'],['الَّذِي','107:1'],['أَنْتُمْ','2:216']])
    ]),
    N('الْمُضَارِعُ','l’inaccompli','jazm',I('Déclinable ou figé : رَفْعٌ, نَصْبٌ ou جَزْمٌ. Jamais de جَرٌّ.','مُعْرَبًا وَمَبْنِيًّا: رَفْعٌ أَوْ نَصْبٌ أَوْ جَزْمٌ.'),null,[
      N('مُعْرَبٌ','déclinable','mur',null,[['يَعْلَمُ','2:216'],['لَنْ يَقْدِرَ','90:5'],['لَمْ يَلِدْ','112:3']]),
      N('مَبْنِيٌّ ← فِي مَحَلِّ','figé → « en position de »','mab',null,[['يَتَرَبَّصْنَ','2:228']])
    ]),
    N('لَا حُكْمَ لَهَا','aucun état','',I('Particules, passés, impératifs : aucun حُكْمٌ إِعْرَابِيٌّ. On dit : لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ.','لَا يَدْخُلُهَا حُكْمٌ إِعْرَابِيٌّ.'),null,[
      N('الْحُرُوفُ','particules',null,null,[['فِي','97:1'],['إِنَّ','103:2']]),
      N('الْأَفْعَالُ الْمَاضِيَةُ','verbes au passé',null,null,[['خَلَقَ','96:1']]),
      N('أَفْعَالُ الْأَمْرِ','impératifs',null,null,[['اقْرَأْ','96:1'],['انْحَرْ','108:2']])
    ])
  ])
]);

/* ---------- 2. Le prof ---------- */
const SENT = (ws) => `<div class="sentence" dir="rtl" lang="ar">${ws.map((w,i)=>`<span class="w ${CATS[w[1]].col}" style="--i:${i}"><span class="w-ar">${w[0]}</span><span class="w-tag">${w[2]||CATS[w[1]].ar}</span></span>`).join('')}</div>`;
const HK = [['raf','رَفْعٌ'],['nasb','نَصْبٌ'],['jarr','جَرٌّ'],['jazm','جَزْمٌ']];
L4.prof = [
  () => `${K2()}
    <h1>${T('Quatre états pour un mot','أَرْبَعَةُ أَحْكَامٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Dans une phrase, chaque mot qui « compte » se trouve dans un état grammatical : son ${ar('حُكْمٌ إِعْرَابِيٌّ')}. Il n’y en a que <b>quatre</b>. Un seul verset de la sourate al-Ikhlâṣ les montre presque tous :`,
             'الْأَحْكَامُ الْإِعْرَابِيَّةُ <b>أَرْبَعَةٌ</b>: الرَّفْعُ، وَالنَّصْبُ، وَالْجَرُّ، وَالْجَزْمُ. وَفِي هَذِهِ الْآيَةِ أَكْثَرُهَا:')}</p>
    </div>
    ${SENT([['وَلَمْ','none','حَرْفَانِ'],['يَكُنْ','jazm'],['لَهُ','jarr','ـهُ: جَرٌّ'],['كُفُوًا','nasb'],['أَحَدٌ','raf']])}
    <p class="trans">${T('« et nul n’est égal à Lui. »','')} ${refTag('112:4')}</p>
    <div class="grid2">${HK.map((h,i)=>`<div class="ex-card ${h[0]}" style="--c:var(--${h[0]});--cb:var(--${h[0]}-bg);--i:${i}"><div class="lab">${T(CATS[h[0]].fr,'')}</div>${ar(h[1])}<div class="tr">${L([{fr:'ḍamma en général',ar:'الضَّمَّةُ غَالِبًا'},{fr:'fatḥa en général',ar:'الْفَتْحَةُ غَالِبًا'},{fr:'kasra en général',ar:'الْكَسْرَةُ غَالِبًا'},{fr:'sukûn en général',ar:'السُّكُونُ غَالِبًا'}][i])}</div></div>`).join('')}</div>
    <p class="small muted" style="margin-top:10px">${T('Les signes (ḍamma, fatḥa…) et leurs remplaçants feront l’objet de la leçon 5. Ici, retiens surtout les quatre noms.','تَأْتِي الْعَلَامَاتُ فِي الدَّرْسِ الْخَامِسِ.')}</p>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Qui reçoit quel état ?','مَا يَدْخُلُ كُلَّ كَلِمَةٍ؟')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Retiens ce tableau : le nom n’a <b>jamais</b> de ${ar('جَزْمٌ')}, le ${ar('مُضَارِعٌ')} n’a <b>jamais</b> de ${ar('جَرٌّ')}, et les trois autres familles n’ont aucun état.`,
             'الِاسْمُ لَا يُجْزَمُ، وَالْمُضَارِعُ لَا يُجَرُّ، وَالْحَرْفُ وَالْمَاضِي وَالْأَمْرُ لَا حُكْمَ لَهَا.')}</p>
    </div>
    <div class="card"><div class="mx">
      <div></div>${HK.map(h=>`<div class="h ${h[0]}">${h[1]}</div>`).join('')}
      ${[['الِاسْمُ',[1,1,1,0]],['الْمُضَارِعُ',[1,1,0,1]],['الْحَرْفُ',[0,0,0,0]],['الْمَاضِي',[0,0,0,0]],['الْأَمْرُ',[0,0,0,0]]]
        .map((r,ri)=>`<div class="rh">${r[0]}</div>${r[1].map((y,ci)=>`<div class="c ${HK[ci][0]} ${y?'y':'n'}" style="--i:${ri*4+ci}">${y?'✓':'✗'}</div>`).join('')}`).join('')}
    </div></div>
    <div class="note">${T(`Le livre précise : <b>tous</b> les noms et <b>tous</b> les ${ar('مُضَارِع')}, qu’ils soient ${ar('مُعْرَبٌ')} ou ${ar('مَبْنِيٌّ')}. Même un mot figé a donc un état, comme on va le voir.`,
                           'كُلُّ الْأَسْمَاءِ وَكُلُّ الْأَفْعَالِ الْمُضَارِعَةِ، مُعْرَبَةً كَانَتْ أَوْ مَبْنِيَّةً.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`Le nom : ${ar('رَفْعٌ')}, ${ar('نَصْبٌ')} ou ${ar('جَرٌّ')}`,'الِاسْمُ: رَفْعٌ أَوْ نَصْبٌ أَوْ جَرٌّ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Le même nom ${ar('رَبّ')} passe par les trois états du nom dans trois sourates. Sa dernière voyelle le trahit à chaque fois.`,
             'كَلِمَةُ «رَبّ» جَاءَتْ مَرْفُوعَةً وَمَنْصُوبَةً وَمَجْرُورَةً.')}</p>
    </div>
    <div class="mv">
      ${[['أَلَمْ تَرَ كَيْفَ فَعَلَ رَ<b>بُّ</b>كَ','raf','105:1'],['فَلْيَعْبُدُوا رَ<b>بَّ</b> هَٰذَا الْبَيْتِ','nasb','106:3'],['الْحَمْدُ لِلَّهِ رَ<b>بِّ</b> الْعَالَمِينَ','jarr','1:2']]
        .map((r,i)=>`<div class="mvrow ${CATS[r[1]].col}" style="--i:${i}"><span class="mw" lang="ar">${r[0]}</span><span class="lab"><span class="chip ${CATS[r[1]].col}">${ar(CATS[r[1]].ar)}</span><br>${refTag(r[2])}</span></div>`).join('')}
    </div>
    <div class="note">${T(`Et le ${ar('جَزْمٌ')} ? Impossible pour un nom : on ne dit jamais ${ar('لَمْ رَبّ')}. Le ${ar('جَزْمٌ')} est réservé au ${ar('مُضَارِعٌ')}.`,
                           'لَا يَدْخُلُ الْجَزْمُ الِاسْمَ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`Le ${ar('مُضَارِعُ')} : ${ar('رَفْعٌ')}, ${ar('نَصْبٌ')} ou ${ar('جَزْمٌ')}`,'الْمُضَارِعُ: رَفْعٌ أَوْ نَصْبٌ أَوْ جَزْمٌ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Seul, le ${ar('مُضَارِعٌ')} est au ${ar('رَفْعٌ')}. Un petit outil devant lui peut le faire passer au ${ar('نَصْبٌ')} (${ar('لَنْ')}) ou au ${ar('جَزْمٌ')} (${ar('لَمْ')}).`,
             'الْمُضَارِعُ مَرْفُوعٌ إِذَا تَجَرَّدَ، وَيُنْصَبُ بَعْدَ «لَنْ»، وَيُجْزَمُ بَعْدَ «لَمْ».')}</p>
    </div>
    <div class="mv">
      ${[['وَاللَّهُ يَعْلَ<b>مُ</b>','raf','2:216',{fr:'aucun outil',ar:'لَمْ يَسْبِقْهُ شَيْءٌ'}],['أَنْ لَنْ يَقْدِ<b>رَ</b> عَلَيْهِ أَحَدٌ','nasb','90:5',{fr:'après لَنْ',ar:'بَعْدَ لَنْ'}],['لَمْ يَلِ<b>دْ</b> وَلَمْ يُولَ<b>دْ</b>','jazm','112:3',{fr:'après لَمْ',ar:'بَعْدَ لَمْ'}]]
        .map((r,i)=>`<div class="mvrow ${CATS[r[1]].col}" style="--i:${i}"><span class="mw" lang="ar">${r[0]}</span><span class="lab"><span class="chip ${CATS[r[1]].col}">${ar(CATS[r[1]].ar)}</span> ${L(r[3])}<br>${refTag(r[2])}</span></div>`).join('')}
    </div>
    <div class="note">${T(`Et le ${ar('جَرٌّ')} ? Impossible : une préposition ne se met jamais devant un verbe. Le ${ar('جَرٌّ')} est réservé au nom.`,
                           'لَا يَدْخُلُ الْجَرُّ الْفِعْلَ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`Les mots figés : « ${ar('فِي مَحَلِّ')} »`,'الْمَبْنِيُّ: فِي مَحَلِّ كَذَا')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Un nom ou un ${ar('مُضَارِعٌ')} figé (${ar('مَبْنِيٌّ')}) a <b>quand même</b> un état, mais sa fin ne peut pas le montrer. On dit alors qu’il est « en position de » : ${ar('فِي مَحَلِّ رَفْعٍ')}, ${ar('فِي مَحَلِّ نَصْبٍ')}…`,
             'الْمَبْنِيُّ مِنَ الْأَسْمَاءِ وَالْمُضَارِعِ لَهُ حُكْمٌ، لَكِنَّهُ لَا يَظْهَرُ عَلَى آخِرِهِ، فَيُقَالُ: فِي مَحَلِّ رَفْعٍ أَوْ نَصْبٍ أَوْ جَرٍّ أَوْ جَزْمٍ.')}</p>
    </div>
    <div class="annex">
      ${[['وَأَنْتُمْ لَا تَعْلَمُونَ','أَنْتُمْ','raf','2:216',{fr:'pronom sujet',ar:'ضَمِيرٌ'}],
         ['أَرَأَيْتَ الَّذِي يُكَذِّبُ','الَّذِي','nasb','107:1',{fr:'relatif complément',ar:'اسْمٌ مَوْصُولٌ'}],
         ['رَبَّ هَٰذَا الْبَيْتِ','هَٰذَا','jarr','106:3',{fr:'démonstratif annexé',ar:'اسْمُ إِشَارَةٍ'}],
         ['وَالْمُطَلَّقَاتُ يَتَرَبَّصْنَ','يَتَرَبَّصْنَ','raf','2:228',{fr:'مُضَارِعٌ + ن féminin',ar:'مُضَارِعٌ مَبْنِيٌّ'}]]
        .map((r,i)=>`<div class="anrow ${CATS[r[2]].col}" style="--i:${i}"><span class="a" style="font-size:22px">${r[0].replace(r[1],`<span style="color:var(--c);font-weight:700">${r[1]}</span>`)}</span><span class="res">${T(`${L(r[4])} · `,'')}فِي مَحَلِّ ${{raf:'رَفْعٍ',nasb:'نَصْبٍ',jarr:'جَرٍّ'}[r[2]]}</span>${refTag(r[3])}</div>`).join('')}
    </div>
    <div class="note">${T(`Comparaison : dans 106:3, ${ar('الْبَيْتِ')} montre sa kasra, alors que ${ar('هَٰذَا')}, juste avant, ne bouge pas. Les deux ont pourtant le même état : ${ar('جَرٌّ')}.`,
                           'فِي «رَبَّ هَٰذَا الْبَيْتِ»: «الْبَيْتِ» مَجْرُورٌ ظَاهِرٌ، وَ«هَٰذَا» فِي مَحَلِّ جَرٍّ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Ceux qui n’ont aucun état','مَا لَا حُكْمَ لَهُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Les particules, les verbes au passé et les impératifs ne reçoivent <b>aucun</b> ${ar('حُكْمٌ إِعْرَابِيٌّ')}. Pour eux, on dira : ${ar('لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ')} (« il n’a pas de place dans l’analyse »).`,
             'الْحُرُوفُ وَالْأَفْعَالُ الْمَاضِيَةُ وَأَفْعَالُ الْأَمْرِ لَا يَدْخُلُهَا حُكْمٌ إِعْرَابِيٌّ، وَيُقَالُ فِي إِعْرَابِهَا: لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ.')}</p>
    </div>
    ${SENT([['فَـ','none','حَرْفٌ'],['صَلِّ','none','أَمْرٌ'],['لِـ','none','حَرْفٌ'],['رَبِّـ','jarr'],['ـكَ','jarr','مَحَلُّ جَرٍّ'],['وَ','none','حَرْفٌ'],['انْحَرْ','none','أَمْرٌ']])}
    <p class="trans">${T('« Prie donc pour ton Seigneur et sacrifie. »','')} ${refTag('108:2')}</p>
    <div class="note">${T(`Sur sept morceaux, seuls ${ar('رَبِّ')} et le pronom ${ar('ـكَ')} ont un état (${ar('جَرٌّ')}). Les particules ${ar('فَـ، لِـ، وَ')} et les impératifs ${ar('صَلِّ، انْحَرْ')} n’en ont pas.`,
                           'لَيْسَ لِلْحُرُوفِ وَلَا لِلْأَمْرِ حُكْمٌ، وَإِنَّمَا الْحُكْمُ لِـ«رَبِّ» وَالْكَافِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Les quatre dans un seul verset','الْأَحْكَامُ الْأَرْبَعَةُ فِي آيَةٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Ce verset de la sourate az-Zalzala réunit les quatre états. Regarde chaque mot tomber, puis prendre sa couleur :','فِي هَذِهِ الْآيَةِ الْأَحْكَامُ الْأَرْبَعَةُ:')}</p>
    </div>
    ${SENT([['فَـ','none','حَرْفٌ'],['مَنْ','raf','مَحَلُّ رَفْعٍ'],['يَعْمَلْ','jazm'],['مِثْقَالَ','nasb'],['ذَرَّةٍ','jarr'],['خَيْرًا','nasb'],['يَرَ','jazm'],['ـهُ','nasb','مَحَلُّ نَصْبٍ']])}
    <p class="trans">${T('« Quiconque fait le poids d’un atome de bien le verra. »','')} ${refTag('99:7')}</p>
    <div class="note">${T(`${ar('مَنْ')} et ${ar('ـهُ')} sont figés : leur état est « en position de ». ${ar('يَعْمَلْ')} et ${ar('يَرَ')} sont au ${ar('جَزْمٌ')} à cause du conditionnel ${ar('مَنْ')} : tu verras pourquoi dans le chapitre جَزْمُ الْمُضَارِعِ.`,
                           'مَنْ وَالْهَاءُ مَبْنِيَّانِ فِي مَحَلٍّ، وَيَعْمَلْ وَيَرَ مَجْزُومَانِ بِـ«مَنْ» الشَّرْطِيَّةِ.')}</div>${REPLAY()}`
];

/* ---------- 3. Laboratoire : la machine à أَحْكَام ---------- */
const OPS = [['0',{fr:'seul',ar:'وَحْدَهُ'},'—'],['inna',{fr:'nom après',ar:'تَنْصِبُ الِاسْمَ'},'إِنَّ'],['fi',{fr:'préposition',ar:'حَرْفُ جَرٍّ'},'فِي'],['lan',{fr:'verbe après',ar:'تَنْصِبُ الْمُضَارِعَ'},'لَنْ'],['lam',{fr:'verbe après',ar:'تَجْزِمُ الْمُضَارِعَ'},'لَمْ']];
const MACH = [
  {id:'insan', t:'الْإِنْسَان', k:'ism', ref:'103:2', r:{'0':['الْإِنْسَا<b>نُ</b>','raf'], inna:['إِنَّ الْإِنْسَا<b>نَ</b>','nasb'], fi:['فِي الْإِنْسَا<b>نِ</b>','jarr']}},
  {id:'hadha', t:'هَٰذَا', k:'ism', m:1, ref:'106:3', r:{'0':['هَٰ<b>ذَا</b>','raf'], inna:['إِنَّ هَٰ<b>ذَا</b>','nasb'], fi:['فِي هَٰ<b>ذَا</b>','jarr']}},
  {id:'yalam', t:'يَعْلَم', k:'mud', ref:'2:216', r:{'0':['يَعْلَ<b>مُ</b>','raf'], lan:['لَنْ يَعْلَ<b>مَ</b>','nasb'], lam:['لَمْ يَعْلَ<b>مْ</b>','jazm']}},
  {id:'yatar', t:'يَتَرَبَّصْنَ', k:'mud', m:1, ref:'2:228', r:{'0':['يَتَرَبَّصْ<b>نَ</b>','raf'], lan:['لَنْ يَتَرَبَّصْ<b>نَ</b>','nasb'], lam:['لَمْ يَتَرَبَّصْ<b>نَ</b>','jazm']}},
  {id:'khalaqa', t:'خَلَقَ', k:'madi', ref:'96:1'},
  {id:'iqra', t:'اقْرَأْ', k:'amr', ref:'96:1'}
];
const MSG = {
  ismBad:{fr:'لَنْ et لَمْ ne se placent que devant un مُضَارِعٌ. Un nom ne reçoit jamais de جَزْمٌ.', ar:'لَنْ وَلَمْ لَا تَدْخُلَانِ إِلَّا عَلَى الْمُضَارِعِ، وَالِاسْمُ لَا يُجْزَمُ.'},
  mudBad:{fr:'إِنَّ et فِي se placent devant un nom. Le مُضَارِعٌ ne reçoit jamais de جَرٌّ.', ar:'إِنَّ وَفِي تَدْخُلَانِ عَلَى الِاسْمِ، وَالْمُضَارِعُ لَا يُجَرُّ.'},
  none:{fr:'Aucun outil ne lui donne d’état : il n’a pas de حُكْمٌ إِعْرَابِيٌّ (لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ).', ar:'لَا حُكْمَ لَهُ، وَلَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ.'}
};
const KIND = {ism:{fr:'nom',ar:'اسْمٌ'}, mud:{fr:'مُضَارِعٌ',ar:'مُضَارِعٌ'}, madi:{fr:'passé',ar:'مَاضٍ'}, amr:{fr:'impératif',ar:'أَمْرٌ'}};
if (saved.lab4) L4.ui.lab.st = saved.lab4;
L4.renderLab = () => {
  const d = L4.ui.lab, w = MACH[d.w], op = d.op;
  let word = w.t, cls = '', msg = '', wcls = 'morph';
  if (w.r){
    const res = w.r[op];
    if (res){
      const c = CATS[res[1]].col; word = res[0]; cls = 'case ' + c;
      msg = `<span class="chip ${c}">${ar(w.m ? `فِي مَحَلِّ ${{raf:'رَفْعٍ',nasb:'نَصْبٍ',jarr:'جَرٍّ',jazm:'جَزْمٍ'}[res[1]]}` : CATS[res[1]].ar)}</span> `
        + (w.m ? T(`Mot figé : la fin ne bouge pas, mais l’état est bien là (« en position de »).`,'مَبْنِيٌّ: لَا يَتَغَيَّرُ آخِرُهُ، وَلَهُ حُكْمٌ مَحَلِّيٌّ.')
               : T('La fin du mot a changé : l’état se voit.','تَغَيَّرَ آخِرُهُ فَظَهَرَ الْحُكْمُ.'));
    } else {
      cls = 'bad'; wcls = 'strike';
      const o = OPS.find(x=>x[0]===op)[2];
      word = `${o} ${w.t}`;
      msg = `<b style="color:var(--bad)">${T('Impossible.','لَا يَصِحُّ.')}</b> ${L(w.k==='ism'?MSG.ismBad:MSG.mudBad)}`;
    }
  } else {
    cls = 'oth'; msg = `<span class="chip oth">${ar('لَا حُكْمَ لَهُ')}</span> ${L(MSG.none)}`;
  }
  const st = d.st[w.id] || {};
  const done = MACH.filter(x=>{ const s=d.st[x.id]||{}; return Object.keys(s).length >= (x.r?3:1); }).length;
  return `
    <p class="kicker">${T('Étape 3 · La machine','الْخُطْوَةُ ٣ · الْآلَةُ')}</p>
    <h1>${T('Donne-lui un état','أَعْطِهَا حُكْمًا')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Choisis un mot, puis un outil à placer devant lui. La machine affiche l’état obtenu… ou refuse si la combinaison est impossible. Essaie les trois états possibles de chaque mot.',
             'اخْتَرْ كَلِمَةً ثُمَّ أَدَاةً تَدْخُلُ عَلَيْهَا، فَتُظْهِرُ الْآلَةُ الْحُكْمَ أَوْ تَرْفُضُ.')}</p>
    </div>
    <div class="word-pick" role="group">
      ${MACH.map((x,i)=>{ const s=d.st[x.id]||{}; const f = Object.keys(s).length >= (x.r?3:1); return `<button type="button" lang="ar" data-l4w="${i}" class="${i===d.w?'on':''} ${f?'found':''}">${x.t}</button>`; }).join('')}
    </div>
    <p class="step-label" style="margin-top:0">${T(`Un ${L(KIND[w.k])}${w.m?' figé':''}`,`${KIND[w.k].ar}${w.m?' مَبْنِيٌّ':''}`)}</p>
    <div class="ops" role="group">${OPS.map(o=>`<button type="button" data-l4o="${o[0]}" class="${o[0]===op?'on':''}">${o[2]}<small>${L(o[1])}</small></button>`).join('')}</div>
    <div class="lab-tile ${cls}" id="tile" style="margin-top:10px">
      <div class="lab-word ${wcls}" lang="ar" dir="rtl" style="--c:var(--fiil)">${word}</div>
      <div class="lab-msg">${msg}</div>
      <div style="margin-top:6px">${refTag(w.ref)}</div>
    </div>
    <p class="step-label">${T(`${done} / ${MACH.length} mots explorés à fond`,`${AN(done)} / ${AN(MACH.length)}`)}</p>`;
};
L4.onClick = e => {
  const d = L4.ui.lab, w = MACH[d.w];
  const lw = e.target.closest('[data-l4w]');
  if (lw){ d.w = +lw.dataset.l4w; d.op = '0'; const ww = MACH[d.w]; if (!ww.r){ (d.st[ww.id] = d.st[ww.id] || {})['0'] = 1; saved.lab4 = d.st; persist(); } render(); return true; }
  const lo = e.target.closest('[data-l4o]');
  if (lo){ d.op = lo.dataset.l4o; if (!w.r || w.r[d.op]){ (d.st[w.id] = d.st[w.id] || {})[d.op] = 1; saved.lab4 = d.st; persist(); } render(); return true; }
  return false;
};

/* ---------- 4. Versets ---------- */
L4.exTitle = {fr:'Trouve l’état de chaque mot', ar:'بَيِّنْ حُكْمَ كُلِّ كَلِمَةٍ'};
L4.exProf = {fr:'Pour chaque mot : رَفْعٌ, نَصْبٌ, جَرٌّ, جَزْمٌ… ou aucun état ? Touche pour vérifier. Pour un mot figé, l’explication dit « en position de » (فِي مَحَلِّ).',
             ar:'مَا حُكْمُ كُلِّ كَلِمَةٍ؟ الْمِسْ لِلتَّحَقُّقِ. وَالْمَبْنِيُّ يُقَالُ فِيهِ: فِي مَحَلِّ كَذَا.'};
L4.exLegend = () => `<div class="legend">${['raf','nasb','jarr','jazm'].map(k=>`<span class="chip ${k}">${ar(CATS[k].ar)}</span>`).join('')}<span class="chip oth">${T('aucun','لَا حُكْمَ')}</span></div>`;
const M = (t,why,whyA,parts) => W(t,'multi',why,whyA,parts);
L4.verses = [
  {ref:'112:4', tr:'Et nul n’est égal à Lui.', words:[
    M('وَلَمْ','Deux particules : aucun état.','حَرْفَانِ لَا حُكْمَ لَهُمَا.',[['وَ','none'],['لَمْ','none']]),
    W('يَكُنْ','jazm','مُضَارِعٌ après لَمْ : جَزْمٌ (sukûn).','مُضَارِعٌ مَجْزُومٌ بِلَمْ.'),
    M('لَهُ','لَـ particule sans état ; ـهُ pronom figé, en position de جَرٌّ.','اللَّامُ حَرْفٌ، وَالْهَاءُ فِي مَحَلِّ جَرٍّ.',[['لَـ','none'],['ـهُ','jarr']]),
    W('كُفُوًا','nasb','Nom au نَصْبٌ (fatḥa avec tanwîn).','اسْمٌ مَنْصُوبٌ.'),
    W('أَحَدٌ','raf','Nom au رَفْعٌ (ḍamma avec tanwîn).','اسْمٌ مَرْفُوعٌ.')]},
  {ref:'99:7', tr:'Quiconque fait le poids d’un atome de bien le verra.', words:[
    M('فَمَنْ','فَـ sans état ; مَنْ nom conditionnel figé, en position de رَفْعٌ.','الْفَاءُ حَرْفٌ، وَمَنْ فِي مَحَلِّ رَفْعٍ.',[['فَـ','none'],['مَنْ','raf']]),
    W('يَعْمَلْ','jazm','مُضَارِعٌ au جَزْمٌ (après le conditionnel مَنْ).','مُضَارِعٌ مَجْزُومٌ.'),
    W('مِثْقَالَ','nasb','Nom au نَصْبٌ : c’est ce que l’on fait.','اسْمٌ مَنْصُوبٌ.'),
    W('ذَرَّةٍ','jarr','Nom au جَرٌّ : annexé à مِثْقَالَ.','اسْمٌ مَجْرُورٌ.'),
    W('خَيْرًا','nasb','Nom au نَصْبٌ.','اسْمٌ مَنْصُوبٌ.'),
    M('يَرَهُ','يَرَ : مُضَارِعٌ au جَزْمٌ (sa voyelle longue est tombée) ; ـهُ pronom figé, en position de نَصْبٌ.','يَرَ مَجْزُومٌ، وَالْهَاءُ فِي مَحَلِّ نَصْبٍ.',[['يَرَ','jazm'],['ـهُ','nasb']])]},
  {ref:'105:1', tr:'N’as-tu pas vu comment ton Seigneur a agi envers les gens de l’Éléphant ?', words:[
    M('أَلَمْ','Deux particules : aucun état.','حَرْفَانِ.',[['أَ','none'],['لَمْ','none']]),
    W('تَرَ','jazm','مُضَارِعٌ après لَمْ : جَزْمٌ (تَرَى → تَرَ).','مُضَارِعٌ مَجْزُومٌ.'),
    W('كَيْفَ','nasb','Interrogatif figé, en position de نَصْبٌ.','اسْمُ اسْتِفْهَامٍ فِي مَحَلِّ نَصْبٍ.'),
    W('فَعَلَ','none','Verbe au passé : aucun état.','مَاضٍ لَا حُكْمَ لَهُ.'),
    M('رَبُّكَ','رَبُّ au رَفْعٌ (c’est lui qui agit) ; ـكَ pronom figé, en position de جَرٌّ.','رَبُّ مَرْفُوعٌ، وَالْكَافُ فِي مَحَلِّ جَرٍّ.',[['رَبُّـ','raf'],['ـكَ','jarr']]),
    M('بِأَصْحَابِ','بِـ particule ; أَصْحَابِ au جَرٌّ après elle.','الْبَاءُ حَرْفٌ، وَأَصْحَابِ مَجْرُورٌ.',[['بِـ','none'],['أَصْحَابِ','jarr']]),
    W('الْفِيلِ','jarr','Nom au جَرٌّ (annexé).','اسْمٌ مَجْرُورٌ.')]},
  {ref:'106:3', tr:'Qu’ils adorent donc le Seigneur de cette Maison.', words:[
    M('فَلْيَعْبُدُوا','فَـ et لِـ (l’ordre) sans état ; يَعْبُدُ au جَزْمٌ ; ـوا pronom figé en position de رَفْعٌ.','الْفَاءُ وَاللَّامُ حَرْفَانِ، وَيَعْبُدُ مَجْزُومٌ، وَالْوَاوُ فِي مَحَلِّ رَفْعٍ.',[['فَـ','none'],['لْـ','none'],['يَعْبُدُ','jazm'],['ـوا','raf']]),
    W('رَبَّ','nasb','Nom au نَصْبٌ : celui qu’on adore.','اسْمٌ مَنْصُوبٌ.'),
    W('هَٰذَا','jarr','Démonstratif figé, en position de جَرٌّ (annexé à رَبَّ).','فِي مَحَلِّ جَرٍّ.'),
    W('الْبَيْتِ','jarr','Nom au جَرٌّ (kasra visible).','اسْمٌ مَجْرُورٌ.')]},
  {ref:'1:2', tr:'La louange est à Allah, Seigneur des mondes.', words:[
    W('الْحَمْدُ','raf','Nom au رَفْعٌ, au début de la phrase.','اسْمٌ مَرْفُوعٌ.'),
    M('لِلَّهِ','لِـ particule sans état ; اللَّهِ au جَرٌّ.','اللَّامُ حَرْفٌ، وَاللَّهِ مَجْرُورٌ.',[['لِـ','none'],['اللَّهِ','jarr']]),
    W('رَبِّ','jarr','Au جَرٌّ, comme اللَّهِ qu’il décrit.','اسْمٌ مَجْرُورٌ.'),
    W('الْعَالَمِينَ','jarr','Au جَرٌّ ; ici le signe est un ي (leçon 5).','اسْمٌ مَجْرُورٌ.')]},
  {ref:'90:5', tr:'Pense-t-il que personne n’aura de pouvoir sur lui ?', words:[
    M('أَيَحْسَبُ','أَ particule ; يَحْسَبُ مُضَارِعٌ sans outil : رَفْعٌ.','الْهَمْزَةُ حَرْفٌ، وَيَحْسَبُ مَرْفُوعٌ.',[['أَ','none'],['يَحْسَبُ','raf']]),
    W('أَنْ','none','Particule : aucun état.','حَرْفٌ.'),
    W('لَنْ','none','Particule : aucun état (mais elle donne le نَصْبٌ au verbe suivant).','حَرْفٌ يَنْصِبُ الْمُضَارِعَ.'),
    W('يَقْدِرَ','nasb','مُضَارِعٌ après لَنْ : نَصْبٌ (fatḥa).','مُضَارِعٌ مَنْصُوبٌ بِلَنْ.'),
    M('عَلَيْهِ','عَلَى particule ; ـهِ pronom en position de جَرٌّ.','عَلَى حَرْفٌ، وَالْهَاءُ فِي مَحَلِّ جَرٍّ.',[['عَلَيْـ','none'],['ـهِ','jarr']]),
    W('أَحَدٌ','raf','Nom au رَفْعٌ.','اسْمٌ مَرْفُوعٌ.')]},
  {ref:'107:1', tr:'As-tu vu celui qui traite de mensonge la Rétribution ?', words:[
    M('أَرَأَيْتَ','أَ particule ; رَأَى passé sans état ; ـتَ pronom sujet, en position de رَفْعٌ.','الْهَمْزَةُ حَرْفٌ، وَرَأَى مَاضٍ، وَالتَّاءُ فِي مَحَلِّ رَفْعٍ.',[['أَ','none'],['رَأَيْـ','none'],['ـتَ','raf']]),
    W('الَّذِي','nasb','Relatif figé, en position de نَصْبٌ : c’est « celui » qu’on voit.','فِي مَحَلِّ نَصْبٍ.'),
    W('يُكَذِّبُ','raf','مُضَارِعٌ sans outil : رَفْعٌ.','مُضَارِعٌ مَرْفُوعٌ.'),
    M('بِالدِّينِ','بِـ particule ; الدِّينِ au جَرٌّ.','الْبَاءُ حَرْفٌ، وَالدِّينِ مَجْرُورٌ.',[['بِـ','none'],['الدِّينِ','jarr']])]},
  {ref:'103:2', tr:'L’homme est certes en perdition.', words:[
    W('إِنَّ','none','Particule : aucun état.','حَرْفٌ.'),
    W('الْإِنْسَانَ','nasb','Nom au نَصْبٌ, après إِنَّ.','اسْمٌ مَنْصُوبٌ.'),
    M('لَفِي','Deux particules : لَـ (insistance) et فِي.','حَرْفَانِ.',[['لَـ','none'],['فِي','none']]),
    W('خُسْرٍ','jarr','Nom au جَرٌّ, après فِي.','اسْمٌ مَجْرُورٌ.')]},
  {ref:'2:216', lead:'…', tr:'… Allah sait, et vous ne savez pas.', words:[
    M('وَاللَّهُ','وَ particule ; اللَّهُ au رَفْعٌ.','الْوَاوُ حَرْفٌ، وَاللَّهُ مَرْفُوعٌ.',[['وَ','none'],['اللَّهُ','raf']]),
    W('يَعْلَمُ','raf','مُضَارِعٌ sans outil : رَفْعٌ.','مُضَارِعٌ مَرْفُوعٌ.'),
    M('وَأَنْتُمْ','وَ particule ; أَنْتُمْ pronom figé, en position de رَفْعٌ.','الْوَاوُ حَرْفٌ، وَأَنْتُمْ فِي مَحَلِّ رَفْعٍ.',[['وَ','none'],['أَنْتُمْ','raf']]),
    W('لَا','none','Particule de négation : elle ne change pas l’état.','حَرْفُ نَفْيٍ.'),
    W('تَعْلَمُونَ','raf','مُضَارِعٌ au رَفْعٌ ; ici le signe est le ن final (leçon 5).','مُضَارِعٌ مَرْفُوعٌ.')]},
  {ref:'112:3', tr:'Il n’a pas engendré et n’a pas été engendré.', words:[
    W('لَمْ','none','Particule : aucun état.','حَرْفٌ.'),
    W('يَلِدْ','jazm','مُضَارِعٌ après لَمْ : جَزْمٌ.','مُضَارِعٌ مَجْزُومٌ.'),
    M('وَلَمْ','Deux particules.','حَرْفَانِ.',[['وَ','none'],['لَمْ','none']]),
    W('يُولَدْ','jazm','مُضَارِعٌ après لَمْ : جَزْمٌ.','مُضَارِعٌ مَجْزُومٌ.')]},
  {ref:'108:2', tr:'Prie donc pour ton Seigneur et sacrifie.', words:[
    M('فَصَلِّ','فَـ particule ; صَلِّ impératif : aucun état.','حَرْفٌ وَأَمْرٌ لَا حُكْمَ لَهُمَا.',[['فَـ','none'],['صَلِّ','none']]),
    M('لِرَبِّكَ','لِـ sans état ; رَبِّ au جَرٌّ ; ـكَ en position de جَرٌّ.','اللَّامُ حَرْفٌ، وَرَبِّ مَجْرُورٌ، وَالْكَافُ فِي مَحَلِّ جَرٍّ.',[['لِـ','none'],['رَبِّـ','jarr'],['ـكَ','jarr']]),
    M('وَانْحَرْ','وَ particule ; انْحَرْ impératif : aucun état.','حَرْفٌ وَأَمْرٌ.',[['وَ','none'],['انْحَرْ','none']])]},
  {ref:'97:1', tr:'Nous l’avons fait descendre durant la nuit du Destin.', words:[
    M('إِنَّا','إِنَّ particule ; ـنَا pronom en position de نَصْبٌ (après إِنَّ).','إِنَّ حَرْفٌ، وَنَا فِي مَحَلِّ نَصْبٍ.',[['إِنَّـ','none'],['ـنَا','nasb']]),
    M('أَنْزَلْنَاهُ','أَنْزَلَ passé sans état ; ـنَا sujet (رَفْعٌ en position) ; ـهُ complément (نَصْبٌ en position).','الْفِعْلُ لَا حُكْمَ لَهُ، وَنَا فِي مَحَلِّ رَفْعٍ، وَالْهَاءُ فِي مَحَلِّ نَصْبٍ.',[['أَنْزَلْـ','none'],['ـنَا','raf'],['ـهُ','nasb']]),
    W('فِي','none','Particule : aucun état.','حَرْفٌ.'),
    W('لَيْلَةِ','jarr','Nom au جَرٌّ après فِي.','اسْمٌ مَجْرُورٌ.'),
    W('الْقَدْرِ','jarr','Nom au جَرٌّ (annexé).','اسْمٌ مَجْرُورٌ.')]}
];

/* ---------- 5. Exercices ---------- */
const C4 = (ref,pre,hl,post,a,fr,arr) => ({k:'choice',set:'hukm',ref,pre,hl,post,a,why:{fr,ar:arr}});
const WHO = [['الِاسْمُ','le nom','الِاسْمُ'],['الْمُضَارِعُ','le مُضَارِعٌ','الْمُضَارِعُ'],['الْمَاضِي','le passé','الْمَاضِي']];
L4.Q = [
  C4('112:4','وَلَمْ يَكُنْ لَهُ كُفُوًا ','أَحَدٌ','','raf','Nom avec ḍamma : رَفْعٌ.','مَرْفُوعٌ.'),
  C4('112:4','وَلَمْ يَكُنْ لَهُ ','كُفُوًا',' أَحَدٌ','nasb','Nom avec fatḥa : نَصْبٌ.','مَنْصُوبٌ.'),
  C4('112:4','وَلَمْ ','يَكُنْ',' لَهُ كُفُوًا أَحَدٌ','jazm','مُضَارِعٌ après لَمْ : جَزْمٌ.','مَجْزُومٌ.'),
  C4('112:4','وَ','لَمْ',' يَكُنْ لَهُ كُفُوًا أَحَدٌ','none','Une particule n’a aucun état.','حَرْفٌ لَا حُكْمَ لَهُ.'),
  C4('1:2','','الْحَمْدُ',' لِلَّهِ رَبِّ الْعَالَمِينَ','raf','Au début, avec ḍamma : رَفْعٌ.','مَرْفُوعٌ.'),
  C4('1:2','الْحَمْدُ لِلَّهِ ','رَبِّ',' الْعَالَمِينَ','jarr','Kasra : جَرٌّ.','مَجْرُورٌ.'),
  C4('103:2','إِنَّ ','الْإِنْسَانَ',' لَفِي خُسْرٍ','nasb','Après إِنَّ, fatḥa : نَصْبٌ.','مَنْصُوبٌ.'),
  C4('103:2','إِنَّ الْإِنْسَانَ لَفِي ','خُسْرٍ','','jarr','Après فِي, kasra : جَرٌّ.','مَجْرُورٌ.'),
  C4('90:5','أَيَحْسَبُ أَنْ لَنْ ','يَقْدِرَ',' عَلَيْهِ أَحَدٌ','nasb','مُضَارِعٌ après لَنْ : نَصْبٌ.','مَنْصُوبٌ بِلَنْ.'),
  C4('90:5','أَ','يَحْسَبُ',' أَنْ لَنْ يَقْدِرَ عَلَيْهِ أَحَدٌ','raf','مُضَارِعٌ sans outil, ḍamma : رَفْعٌ.','مَرْفُوعٌ.'),
  C4('105:1','أَلَمْ تَرَ كَيْفَ ','فَعَلَ',' رَبُّكَ بِأَصْحَابِ الْفِيلِ','none','Verbe au passé : aucun état.','مَاضٍ لَا حُكْمَ لَهُ.'),
  C4('105:1','أَلَمْ تَرَ كَيْفَ فَعَلَ ','رَبُّكَ',' بِأَصْحَابِ الْفِيلِ','raf','رَبُّ avec ḍamma : c’est lui qui agit.','مَرْفُوعٌ.'),
  C4('105:1','أَلَمْ ','تَرَ',' كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ','jazm','مُضَارِعٌ après لَمْ : sa voyelle longue est tombée.','مَجْزُومٌ.'),
  C4('106:3','فَلْيَعْبُدُوا ','رَبَّ',' هَٰذَا الْبَيْتِ','nasb','Fatḥa : نَصْبٌ.','مَنْصُوبٌ.'),
  C4('106:3','فَلْيَعْبُدُوا رَبَّ ','هَٰذَا',' الْبَيْتِ','jarr','Figé, mais en position de جَرٌّ (annexé).','فِي مَحَلِّ جَرٍّ.'),
  C4('107:1','أَرَأَيْتَ ','الَّذِي',' يُكَذِّبُ بِالدِّينِ','nasb','Figé, en position de نَصْبٌ : c’est lui qu’on voit.','فِي مَحَلِّ نَصْبٍ.'),
  C4('107:1','أَرَأَيْتَ الَّذِي ','يُكَذِّبُ',' بِالدِّينِ','raf','مُضَارِعٌ sans outil : رَفْعٌ.','مَرْفُوعٌ.'),
  C4('99:7','فَمَنْ ','يَعْمَلْ',' مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ','jazm','مُضَارِعٌ au sukûn après مَنْ : جَزْمٌ.','مَجْزُومٌ.'),
  C4('99:7','فَمَنْ يَعْمَلْ مِثْقَالَ ','ذَرَّةٍ',' خَيْرًا يَرَهُ','jarr','Kasra : جَرٌّ (annexé).','مَجْرُورٌ.'),
  C4('108:2','فَصَلِّ لِرَبِّكَ وَ','انْحَرْ','','none','Impératif : aucun état.','أَمْرٌ لَا حُكْمَ لَهُ.'),
  C4('2:216','وَاللَّهُ يَعْلَمُ وَ','أَنْتُمْ',' لَا تَعْلَمُونَ','raf','Pronom figé, en position de رَفْعٌ.','فِي مَحَلِّ رَفْعٍ.'),
  {k:'tap', ref:'99:7', words:['فَمَنْ','يَعْمَلْ','مِثْقَالَ','ذَرَّةٍ','خَيْرًا','يَرَهُ'], a:[2,4], q:{fr:'Touche un mot au <b>نَصْبٌ</b> (fatḥa visible).', ar:'الْمِسْ كَلِمَةً مَنْصُوبَةً.'}, why:{fr:'مِثْقَالَ et خَيْرًا portent la fatḥa.', ar:'مِثْقَالَ وَخَيْرًا مَنْصُوبَانِ.'}},
  {k:'tap', ref:'112:3', words:['لَمْ','يَلِدْ','وَلَمْ','يُولَدْ'], a:[1,3], q:{fr:'Touche un mot au <b>جَزْمٌ</b>.', ar:'الْمِسْ كَلِمَةً مَجْزُومَةً.'}, why:{fr:'يَلِدْ et يُولَدْ, après لَمْ.', ar:'يَلِدْ وَيُولَدْ مَجْزُومَانِ.'}},
  {k:'tap', ref:'105:1', words:['أَلَمْ','تَرَ','كَيْفَ','فَعَلَ','رَبُّكَ','بِأَصْحَابِ','الْفِيلِ'], a:[0,3], q:{fr:'Touche un mot qui n’a <b>aucun état</b>.', ar:'الْمِسْ كَلِمَةً لَا حُكْمَ لَهَا.'}, why:{fr:'أَلَمْ (deux particules) et فَعَلَ (passé). كَيْفَ est figé mais a un état en position.', ar:'أَلَمْ وَفَعَلَ لَا حُكْمَ لَهُمَا.'}},
  {k:'tap', ref:'97:1', words:['إِنَّا','أَنْزَلْنَاهُ','فِي','لَيْلَةِ','الْقَدْرِ'], a:[3,4], q:{fr:'Touche un mot au <b>جَرٌّ</b> visible.', ar:'الْمِسْ كَلِمَةً مَجْرُورَةً.'}, why:{fr:'لَيْلَةِ et الْقَدْرِ portent la kasra.', ar:'لَيْلَةِ وَالْقَدْرِ مَجْرُورَتَانِ.'}},
  {k:'sign', ref:'112:3', q:{fr:'Quel état <b>n’existe jamais</b> pour un nom ?', ar:'أَيُّ حُكْمٍ لَا يَدْخُلُ الِاسْمَ؟'},
    opts:[['جَزْمٌ','le jazm','الْجَزْمُ'],['رَفْعٌ','le rafʿ','الرَّفْعُ'],['نَصْبٌ','le naṣb','النَّصْبُ'],['جَرٌّ','le jarr','الْجَرُّ']], a:0, why:{fr:'Le جَزْمٌ est réservé au مُضَارِعٌ.', ar:'الْجَزْمُ خَاصٌّ بِالْمُضَارِعِ.'}},
  {k:'sign', ref:'1:2', q:{fr:'Quel état <b>n’existe jamais</b> pour un مُضَارِعٌ ?', ar:'أَيُّ حُكْمٍ لَا يَدْخُلُ الْمُضَارِعَ؟'},
    opts:[['جَرٌّ','le jarr','الْجَرُّ'],['رَفْعٌ','le rafʿ','الرَّفْعُ'],['نَصْبٌ','le naṣb','النَّصْبُ'],['جَزْمٌ','le jazm','الْجَزْمُ']], a:0, why:{fr:'Le جَرٌّ est réservé au nom.', ar:'الْجَرُّ خَاصٌّ بِالِاسْمِ.'}},
  {k:'sign', ref:'96:1', q:{fr:'Laquelle de ces familles n’a <b>aucun</b> حُكْمٌ إِعْرَابِيٌّ ?', ar:'أَيُّ هَذِهِ الْأَقْسَامِ لَا حُكْمَ لَهُ؟'}, opts:WHO, a:2, why:{fr:'Le passé (comme la particule et l’impératif) n’a aucun état ; le nom et le مُضَارِعٌ en ont toujours un.', ar:'الْمَاضِي لَا حُكْمَ لَهُ.'}},
  {k:'sign', ref:'106:3', q:{fr:'Dans <span class="ar" lang="ar">رَبَّ هَٰذَا الْبَيْتِ</span>, comment dit-on l’état de <span class="ar" lang="ar">هَٰذَا</span> ?', ar:'كَيْفَ يُقَالُ فِي حُكْمِ «هَٰذَا»؟'},
    opts:[['فِي مَحَلِّ جَرٍّ','« en position de جَرٌّ »','فِي مَحَلِّ جَرٍّ'],['مَجْرُورٌ بِالْكَسْرَةِ','« au جَرٌّ par la kasra »','مَجْرُورٌ بِالْكَسْرَةِ'],['لَا مَحَلَّ لَهُ','« aucun état »','لَا مَحَلَّ لَهُ']], a:0,
    why:{fr:'Il est figé (مَبْنِيٌّ) : il a un état, mais sa fin ne le montre pas.', ar:'مَبْنِيٌّ فِي مَحَلِّ جَرٍّ.'}},
  {k:'sign', ref:'108:2', q:{fr:'Que dit-on dans l’analyse de <span class="ar" lang="ar">انْحَرْ</span> ?', ar:'مَاذَا يُقَالُ فِي إِعْرَابِ «انْحَرْ»؟'},
    opts:[['لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ','« il n’a pas de place dans l’analyse »','لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ'],['مَجْزُومٌ','« au جَزْمٌ »','مَجْزُومٌ'],['فِي مَحَلِّ جَزْمٍ','« en position de جَزْمٌ »','فِي مَحَلِّ جَزْمٍ']], a:0,
    why:{fr:'C’est un impératif : figé, et sans aucun état. Son sukûn n’est pas un جَزْمٌ.', ar:'فِعْلُ أَمْرٍ لَا حُكْمَ لَهُ، وَسُكُونُهُ بِنَاءٌ لَا جَزْمٌ.'}},
  {k:'sign', ref:'90:5', q:{fr:'Combien y a-t-il de أَحْكَامٌ إِعْرَابِيَّةٌ ?', ar:'كَمِ الْأَحْكَامُ الْإِعْرَابِيَّةُ؟'},
    opts:[['٤','quatre','أَرْبَعَةٌ'],['٣','trois','ثَلَاثَةٌ'],['٥','cinq','خَمْسَةٌ']], a:0, why:{fr:'رَفْعٌ، نَصْبٌ، جَرٌّ، جَزْمٌ.', ar:'الرَّفْعُ، وَالنَّصْبُ، وَالْجَرُّ، وَالْجَزْمُ.'}}
];
L4.ui.quiz = newQuiz(L4.Q.length);

/* ---------- 6. Fiche ---------- */
L4.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="card" style="margin-bottom:12px"><div class="mx">
    <div></div>${HK.map(h=>`<div class="h ${h[0]}">${h[1]}</div>`).join('')}
    ${[['الِاسْمُ',[1,1,1,0]],['الْمُضَارِعُ',[1,1,0,1]],['الْحَرْفُ · الْمَاضِي · الْأَمْرُ',[0,0,0,0]]]
      .map((r,ri)=>`<div class="rh">${r[0]}</div>${r[1].map((y,ci)=>`<div class="c ${HK[ci][0]} ${y?'y':'n'}" style="--i:${ri*4+ci}">${y?'✓':'✗'}</div>`).join('')}`).join('')}
  </div></div>
  <div class="tbl-wrap"><table>
    <thead><tr><th>${T('État','الْحُكْمُ')}</th><th>${T('Qui le reçoit','مَا يَدْخُلُهُ')}</th><th>${T('Dans le Coran','مِنَ الْقُرْآنِ')}</th></tr></thead>
    <tbody>
      ${[['raf',{fr:'nom et مُضَارِعٌ',ar:'الِاسْمُ وَالْمُضَارِعُ'},'وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ','112:4'],
         ['nasb',{fr:'nom et مُضَارِعٌ',ar:'الِاسْمُ وَالْمُضَارِعُ'},'أَنْ لَنْ يَقْدِرَ عَلَيْهِ أَحَدٌ','90:5'],
         ['jarr',{fr:'nom seulement',ar:'الِاسْمُ وَحْدَهُ'},'بِأَصْحَابِ الْفِيلِ','105:1'],
         ['jazm',{fr:'مُضَارِعٌ seulement',ar:'الْمُضَارِعُ وَحْدَهُ'},'لَمْ يَلِدْ وَلَمْ يُولَدْ','112:3']]
        .map(r=>`<tr class="${r[0]}"><td class="fam">${ar(CATS[r[0]].ar)}</td><td>${arWrap(L(r[1]))}</td><td>${ar(r[2])}<small>${AN(r[3])}</small></td></tr>`).join('')}
    </tbody>
  </table></div>
  <div class="note">${T(`Trois formules à savoir dire : un mot déclinable est ${ar('مَرْفُوعٌ / مَنْصُوبٌ / مَجْرُورٌ / مَجْزُومٌ')} ; un mot figé qui a un état est ${ar('فِي مَحَلِّ …')} ; une particule, un passé ou un impératif : ${ar('لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ')}.`,
                         'الْمُعْرَبُ: مَرْفُوعٌ أَوْ مَنْصُوبٌ أَوْ مَجْرُورٌ أَوْ مَجْزُومٌ، وَالْمَبْنِيُّ: فِي مَحَلِّ كَذَا، وَالْحَرْفُ وَالْمَاضِي وَالْأَمْرُ: لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ.')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T(`Avant de chercher l’état d’un mot, demande-toi s’il peut en avoir un : nom → ${ar('رَفْعٌ، نَصْبٌ، جَرٌّ')} ; ${ar('مُضَارِعٌ')} → ${ar('رَفْعٌ، نَصْبٌ، جَزْمٌ')} ; le reste → aucun. Piège : le sukûn d’un impératif (${ar('انْحَرْ')}) n’est pas un ${ar('جَزْمٌ')}.`,
        'قَبْلَ أَنْ تَبْحَثَ عَنِ الْحُكْمِ، اسْأَلْ: هَلْ لِلْكَلِمَةِ حُكْمٌ؟ الِاسْمُ: رَفْعٌ وَنَصْبٌ وَجَرٌّ، وَالْمُضَارِعُ: رَفْعٌ وَنَصْبٌ وَجَزْمٌ، وَغَيْرُهُمَا لَا حُكْمَ لَهُ. وَسُكُونُ الْأَمْرِ بِنَاءٌ لَا جَزْمٌ.')}
  </div>
  ${finishBlock(L4)}
  ${nextBlock(4)}`;

registerLesson(L4);
})();
