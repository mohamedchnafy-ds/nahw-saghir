/* lessons/14-al-maful-fih.js
   Leçon 14 — الْمَفْعُولُ فِيهِ (livre p. 24 · PDF p. 41, moitié haute)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre donne : la définition, les deux sortes (temps, lieu), le sens de فِي, la question qui trouve chacune,
   et des exemples, dont deux mots figés (إِذَا, حَيْثُ).
   Les signes, le mot qui suit le ظَرْفٌ, les mots interrogatifs et les sosies sont des ajouts. */
(function(){
const L14 = { id:'l14', idx:13, title:{fr:'Quand ? Où ?', ar:'الْمَفْعُولُ فِيهِ'}, titleAr:'الْمَفْعُولُ فِيهِ',
  labName:{fr:'Repérage', ar:'مَتَى؟ أَيْنَ؟'},
  corpus:false, // analyse pas encore comparée au Quranic Arabic Corpus
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{m:0, w:0, n:0, bad:null, st:{}, x:0, la:{}} } };
const {Q, U, X, phrase, line, CARDS} = IRAB;

/* Raccourcis. V verbe ; FU, FX son sujet (nom déclinable, mot figé) ; MU, MX son complément ;
   ZU, ZX indication de temps ; LU, LX indication de lieu ; O : tout autre mot ; H : particule. */
const as = (c, o) => Object.assign({}, o, {c});
const V = o => as('fiil', o);
const FU = g => as('fail', U('fail','raf',g)), FX = b => as('fail', X('fail','raf',b));
const MU = g => as('mafb', U('maf','nasb',g)), MX = b => as('mafb', X('maf','nasb',b));
const ZU = g => as('zzam', U('zar','nasb',g)), ZX = b => as('zzam', X('zar','nasb',b));
const LU = g => as('zmak', U('zam','nasb',g)), LX = b => as('zmak', X('zam','nasb',b));
const O = o => as('reste', o), H = b => O(Q('harf', b));
const MDF = g => O(U('mdf','jarr',g)), MDX = b => O(X('mdf','jarr',b));

/* ---------- 1. Carte ---------- */
L14.schema = {
  h1:{fr:'La carte : quand et où ?', ar:'الْخَرِيطَةُ: الْمَفْعُولُ فِيهِ'},
  prof:{fr:'Toute action se passe à un moment et quelque part. Voici le nom qui le dit. On l’appelle aussi ظَرْفٌ, « récipient » : il contient l’action.',
        ar:'كُلُّ فِعْلٍ يَقَعُ فِي زَمَانٍ وَمَكَانٍ. وَ<b>الْمَفْعُولُ فِيهِ</b> هُوَ الِاسْمُ الَّذِي يُبَيِّنُ ذَلِكَ، وَيُسَمَّى <b>ظَرْفًا</b>.'}
};
L14.tree = N('الْمَفْعُولُ فِيهِ','quand ? où ?','nasb',I('Le nom qui situe l’action dans le temps ou dans l’espace.','اسْمٌ يُبَيِّنُ زَمَانَ الْفِعْلِ أَوْ مَكَانَهُ، وَيُسَمَّى الظَّرْفَ.'),null,[
  N('ظَرْفُ الزَّمَانِ','le temps de l’action','nak',I('Il répond à : quand l’action a-t-elle eu lieu ?','جَوَابُ: مَتَى وَقَعَ الْفِعْلُ؟'),null,[
    N('وَقْتٌ','un moment',null,I('« De nuit », « demain », « aujourd’hui ».','مِثْلُ: لَيْلًا وَغَدًا وَالْيَوْمَ.'),[['أَسْرَىٰ بِعَبْدِهِ لَيْلًا','17:1'],['الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ','5:3']]),
    N('قَبْلَ وَبَعْدَ','avant, après',null,I('Le mot suivant les complète.','وَمَا بَعْدَهُمَا مُضَافٌ إِلَيْهِ.'),[['قَبْلَ طُلُوعِ الشَّمْسِ','50:39'],['بَعْدَ ذَٰلِكَ دَحَاهَا','79:30']]),
    N('مُدَّةٌ','une durée',null,I('Combien de temps ? C’est encore du temps.','جَوَابُ: كَمْ دَامَ الْفِعْلُ؟'),[['لَبِثْنَا يَوْمًا','18:19']])
  ]),
  N('ظَرْفُ الْمَكَانِ','le lieu de l’action','mar',I('Il répond à : où l’action a-t-elle eu lieu ?','جَوَابُ: أَيْنَ وَقَعَ الْفِعْلُ؟'),null,[
    N('الْجِهَاتُ','les directions',null,I('Au-dessus, sous, devant, derrière.','فَوْقَ وَتَحْتَ وَأَمَامَ وَوَرَاءَ وَخَلْفَ.'),[['يُبَايِعُونَكَ تَحْتَ الشَّجَرَةِ','48:18'],['وَبَنَيْنَا فَوْقَكُمْ','78:12']]),
    N('عِنْدَ وَبَيْنَ وَحَوْلَ','auprès de, entre, autour de',null,null,[['وَجَدَ عِنْدَهَا رِزْقًا','3:37'],['وَأَلَّفَ بَيْنَ قُلُوبِهِمْ','8:63'],['حَوْلَ جَهَنَّمَ','19:68']])
  ]),
  N('مَعْنَاهُ: فِي','son sens : « dans »','harf',I('Le mot فِي n’est pas écrit, mais on le comprend : « de nuit », c’est « dans la nuit ».','هُوَ بِمَعْنَى «فِي» مِنْ غَيْرِ أَنْ تُكْتَبَ.'),null,[
    N('فِي مُقَدَّرَةٌ','فِي est sous-entendu','nasb',I('Le nom est مَفْعُولٌ فِيهِ, au نَصْبٌ.','فَالِاسْمُ ظَرْفٌ مَنْصُوبٌ.'),[['أَسْرَىٰ بِعَبْدِهِ لَيْلًا','17:1']]),
    N('فِي مَكْتُوبَةٌ','فِي est écrit','jarr',I('Le nom est au جَرٌّ après la préposition : ce n’est plus un مَفْعُولٌ فِيهِ.','فَالِاسْمُ مَجْرُورٌ بِحَرْفِ الْجَرِّ.'),[['فِي لَيْلَةِ الْقَدْرِ','97:1']])
  ]),
  N('حُكْمُهُ: النَّصْبُ','son état : le نَصْبٌ','nasb',I('Toujours, comme les autres مَفَاعِيلُ.','كَسَائِرِ الْمَفَاعِيلِ، لَفْظًا أَوْ مَحَلًّا.'),null,[
    N('مُعْرَبٌ: مَنْصُوبٌ','sa fin le montre','mur',null,null,[
      N('الْفَتْحَةُ','la fatḥa',null,I('Presque toujours.','وَهِيَ الْأَصْلُ.'),[['أُوتِيَ كِتَابَهُ وَرَاءَ ظَهْرِهِ','84:10']]),
      N('الْيَاءُ','le ي',null,I('Pour un duel (« deux ans ») ou pour « des années ».','فِي الْمُثَنَّى، وَفِي «سِنِينَ» لِأَنَّهُ مُلْحَقٌ بِجَمْعِ الْمُذَكَّرِ السَّالِمِ.'),[['يُرْضِعْنَ أَوْلَادَهُنَّ حَوْلَيْنِ','2:233']])
    ]),
    N('مَبْنِيٌّ: فِي مَحَلِّ نَصْبٍ','sa fin est figée','mab',I('On donne sa place, pas un signe.','لَا يَظْهَرُ النَّصْبُ عَلَى آخِرِهِ.'),null,[
      N('إِذَا وَإِذْ','quand, lorsque',null,I('Pour le temps.','لِلزَّمَانِ.'),[['إِذَا جَاءَ نَصْرُ اللَّهِ','110:1'],['إِذْ يُبَايِعُونَكَ','48:18']]),
      N('الْآنَ','maintenant',null,I('Pour le temps.','لِلزَّمَانِ.'),[['الْآنَ حَصْحَصَ الْحَقُّ','12:51']]),
      N('حَيْثُ','là où',null,I('Pour le lieu.','لِلْمَكَانِ.'),[['وَلَا يُفْلِحُ السَّاحِرُ حَيْثُ أَتَىٰ','20:69']]),
      N('أَيْنَ','où ?',null,I('Pour demander le lieu.','لِلسُّؤَالِ عَنِ الْمَكَانِ.'),[['فَأَيْنَ تَذْهَبُونَ','81:26']])
    ])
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
/* Mots rangés dans une grille de trois colonnes : [mot, sens] ou null pour une case vide */
const GRID = (cells, col) => `<div class="where ${col}">${cells.map((c,i)=>c ? `<span class="${c[2]||''}" style="--i:${i}"><b lang="ar">${c[0]}</b>${T(`<small>${c[1]}</small>`,'')}</span>` : '<i></i>').join('')}</div>`;
const FI = 'فِعْلٌ', FN = 'فِعْلٌ وَفَاعِلٌ', FA = 'فَاعِلٌ', MA = 'مَفْعُولٌ بِهِ', ZT = 'ظَرْفُ زَمَانٍ', ZM = 'ظَرْفُ مَكَانٍ', JM = 'جَارٌّ وَمَجْرُورٌ', MI = 'مُضَافٌ إِلَيْهِ';
L14.prof = [
  () => `${K2()}
    <h1>${T('Quand ? Où ?','مَتَى؟ وَأَيْنَ؟')}</h1>
    <div class="prof">${PROF()}
      <p>${T('En français, on dit « il travaille la nuit ». La nuit ne reçoit pas l’action : elle dit <b>quand</b> il travaille. L’arabe fait la même chose, et le montre par la fin du mot.','عَرَفْتَ مَنْ فَعَلَ، وَعَلَى مَنْ وَقَعَ الْفِعْلُ. وَبَقِيَ أَنْ تَسْأَلَ: مَتَى وَقَعَ؟ وَأَيْنَ وَقَعَ؟')}</p>
    </div>
    ${SENT([['أَسْرَىٰ','17:1','fiil',FI],['بِعَبْدِهِ','17:1','oth',JM],['لَيْلًا','17:1','nak',ZT]],'… (Celui qui) fit voyager Son serviteur, de nuit…')}
    ${SENT([['يُبَايِعُونَكَ','48:18','fiil','فِعْلٌ وَفَاعِلٌ وَمَفْعُولٌ بِهِ'],['تَحْتَ','48:18','mar',ZM],['الشَّجَرَةِ','48:18','oth',MI]],'… ils te prêtaient serment sous l’arbre…')}
    <div class="card"><p style="margin:0">${T(`${ar('لَيْلًا')} dit quand, ${ar('تَحْتَ')} dit où. Chacun est <b>${ar('مَفْعُولٌ فِيهِ')}</b> : <b>le nom qui indique le temps ou le lieu de l’action</b>. On l’appelle aussi ${ar('ظَرْفٌ')}, « récipient », parce que l’action se passe dedans. Il y en a donc deux sortes : ${ar('ظَرْفُ زَمَانٍ')} pour le temps, ${ar('ظَرْفُ مَكَانٍ')} pour le lieu.`,'«لَيْلًا» يُبَيِّنُ الزَّمَانَ، وَ«تَحْتَ» يُبَيِّنُ الْمَكَانَ. وَكُلٌّ مِنْهُمَا <b>مَفْعُولٌ فِيهِ</b>: <b>اسْمٌ يُبَيِّنُ زَمَانَ الْفِعْلِ أَوْ مَكَانَهُ</b>. وَيُسَمَّى ظَرْفًا، وَهُوَ نَوْعَانِ: <b>ظَرْفُ زَمَانٍ</b> وَ<b>ظَرْفُ مَكَانٍ</b>.')}</p></div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Le temps de l’action','ظَرْفُ الزَّمَانِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Demande : ${ar('مَتَى؟')}, <b>quand l’action a-t-elle eu lieu ?</b> Le nom qui répond est ${ar('ظَرْفُ زَمَانٍ')}.`,'اِسْأَلْ: <b>مَتَى وَقَعَ الْفِعْلُ؟</b> فَالِاسْمُ الَّذِي تُجِيبُ بِهِ ظَرْفُ زَمَانٍ.')}</p>
    </div>
    ${GRID([['قَبْلَ','avant'],['الْآنَ','maintenant','c'],['بَعْدَ','après'],['صَبَاحًا','le matin'],['الْيَوْمَ','aujourd’hui','c'],['لَيْلًا','de nuit'],['أَمْسِ','hier'],['أَبَدًا','à jamais','c'],['غَدًا','demain']],'nak')}
    ${ROWS([['nak',['وَجَاءُوا أَبَاهُمْ عِشَاءً يَبْكُونَ','12:16'],'عِشَاءً',{fr:'« Et ils vinrent à leur père, le soir, en pleurant. » Quand sont-ils venus ? Le soir.',ar:'مَتَى جَاءُوا؟ عِشَاءً.'}],
            ['nak',['أَرْسِلْهُ مَعَنَا غَدًا','12:12'],'غَدًا',{fr:'« Envoie-le avec nous demain. » L’envoyer quand ? Demain.',ar:'مَتَى يُرْسِلُهُ؟ غَدًا.'}],
            ['nak',['وَسَبِّحْ بِحَمْدِ رَبِّكَ قَبْلَ طُلُوعِ الشَّمْسِ','50:39'],'قَبْلَ',{fr:'« Et célèbre la louange de ton Seigneur avant le lever du soleil. »',ar:'مَتَى يُسَبِّحُ؟ قَبْلَ الطُّلُوعِ.'}],
            ['nak',['لَبِثْنَا يَوْمًا','18:19'],'يَوْمًا',{fr:'« Nous sommes restés un jour. » Une durée compte aussi : rester combien de temps ?',ar:'وَالْمُدَّةُ زَمَانٌ أَيْضًا: كَمْ لَبِثُوا؟ يَوْمًا.'}]])}${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Le lieu de l’action','ظَرْفُ الْمَكَانِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Demande : ${ar('أَيْنَ؟')}, <b>où l’action a-t-elle eu lieu ?</b> Le nom qui répond est ${ar('ظَرْفُ مَكَانٍ')}. En français, « sous » et « sur » sont des prépositions. En arabe, ${ar('تَحْتَ')} et ${ar('فَوْقَ')} sont des <b>noms</b>.`,'اِسْأَلْ: <b>أَيْنَ وَقَعَ الْفِعْلُ؟</b> فَالِاسْمُ الَّذِي تُجِيبُ بِهِ ظَرْفُ مَكَانٍ. وَ«تَحْتَ» وَ«فَوْقَ» وَأَخَوَاتُهُمَا أَسْمَاءٌ، لَا حُرُوفٌ.')}</p>
    </div>
    ${GRID([null,['فَوْقَ','au-dessus de'],null,['أَمَامَ','devant'],['عِنْدَ','auprès de','c'],['خَلْفَ · وَرَاءَ','derrière'],['بَيْنَ','entre'],['تَحْتَ','sous'],['حَوْلَ','autour de']],'mar')}
    ${ROWS([['mar',['وَبَنَيْنَا فَوْقَكُمْ سَبْعًا شِدَادًا','78:12'],'فَوْقَ',{fr:'« Et Nous avons construit au-dessus de vous sept (cieux) solides. » Construire où ? Au-dessus.',ar:'أَيْنَ الْبِنَاءُ؟ فَوْقَكُمْ.'}],
            ['mar',['وَجَدَ عِنْدَهَا رِزْقًا','3:37'],'عِنْدَ',{fr:'« … il trouvait auprès d’elle de la nourriture. » Trouver où ? Auprès d’elle.',ar:'أَيْنَ وَجَدَهُ؟ عِنْدَهَا.'}],
            ['mar',['أُوتِيَ كِتَابَهُ وَرَاءَ ظَهْرِهِ','84:10'],'وَرَاءَ',{fr:'« … (celui qui) recevra son livre derrière son dos. »',ar:'أَيْنَ يُؤْتَى كِتَابَهُ؟ وَرَاءَ ظَهْرِهِ.'}]])}
    <div class="note">${T(`Tu en as déjà croisé dans la leçon 9. Sans verbe, le même mot dit où se trouve le ${ar('مُبْتَدَأٌ')} : ${ar('وَالرَّكْبُ أَسْفَلَ مِنْكُمْ')} (8:42), « et la caravane était plus bas que vous ».`,'وَقَدْ مَرَّ بِكَ الظَّرْفُ خَبَرًا فِي الدَّرْسِ التَّاسِعِ، كَمَا فِي «وَالرَّكْبُ أَسْفَلَ مِنْكُمْ».')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Il cache un « dans »','هُوَ بِمَعْنَى «فِي»')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Le ${ar('مَفْعُولٌ فِيهِ')} porte le sens de ${ar('فِي')}, « dans, pendant », sans que ce mot soit écrit. Son nom le dit : ${ar('فِيهِ')}, « dans lui ».`,'الْمَفْعُولُ فِيهِ يَتَضَمَّنُ مَعْنَى «فِي»، وَلَا تُكْتَبُ مَعَهُ. وَاسْمُهُ يَدُلُّ عَلَى ذَلِكَ.')}</p>
    </div>
    <p class="step-label">${T('1. فِي est sous-entendu : نَصْبٌ','١. «فِي» مُقَدَّرَةٌ: فَهُوَ ظَرْفٌ مَنْصُوبٌ')}</p>
    ${SENT([['دَعَوْتُ','71:5','fiil',FN],['قَوْمِي','71:5','nasb',MA],['لَيْلًا','71:5','nak',ZT],['وَنَهَارًا','71:5','oth','مَعْطُوفٌ']],'… j’ai appelé mon peuple, de nuit et de jour.')}
    <p class="step-label">${T('2. فِي est écrit : جَرٌّ','٢. «فِي» مَكْتُوبَةٌ: فَالِاسْمُ مَجْرُورٌ')}</p>
    ${SENT([['أَنْزَلْنَاهُ','97:1','fiil','فِعْلٌ وَفَاعِلٌ وَمَفْعُولٌ بِهِ'],['فِي','97:1','oth','حَرْفُ جَرٍّ'],['لَيْلَةِ','97:1','jarr','اسْمٌ مَجْرُورٌ'],['الْقَدْرِ','97:1','oth',MI]],'… Nous l’avons fait descendre dans la nuit du Destin.')}
    <div class="card"><p style="margin:0">${T(`Les deux disent quand. Mais dès qu’une préposition est écrite, c’est elle qui commande la fin du nom : on l’analyse comme un nom au ${ar('جَرٌّ')}, plus comme un ${ar('مَفْعُولٌ فِيهِ')}. C’est pareil avec ${ar('مِنْ')} : ${ar('تَحْتَ الشَّجَرَةِ')} (48:18), mais ${ar('مِنْ تَحْتِهَا')} (2:25).`,'الْمَعْنَى فِيهِمَا زَمَانٌ، وَلَكِنَّ حَرْفَ الْجَرِّ إِذَا كُتِبَ جَرَّ الِاسْمَ، فَلَا يُعْرَبُ مَفْعُولًا فِيهِ. وَمِثْلُهُ «مِنْ»: «تَحْتَ الشَّجَرَةِ»، وَ«مِنْ تَحْتِهَا».')}</p></div>
    <div class="note">${T(`Un lieu précis, comme une mosquée ou une maison, garde en général sa préposition : ${ar('يُصَلِّي فِي الْمِحْرَابِ')} (3:39), « il priait dans le sanctuaire ». Cette remarque complète le livre.`,'وَالْمَكَانُ الْمُعَيَّنُ كَالْمَسْجِدِ وَالْبَيْتِ تُذْكَرُ مَعَهُ «فِي» غَالِبًا: «يُصَلِّي فِي الْمِحْرَابِ». وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Quand sa fin est figée','الظَّرْفُ الْمَبْنِيُّ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Son état est toujours le ${ar('نَصْبٌ')}, le plus souvent avec une fatḥa. Quelques mots très fréquents sont pourtant figés. Ils sont ${ar('فِي مَحَلِّ نَصْبٍ')}, et la question reste la même.`,'حُكْمُ الظَّرْفِ النَّصْبُ، وَعَلَامَتُهُ الْفَتْحَةُ غَالِبًا. وَبَعْضُ الظُّرُوفِ مَبْنِيٌّ، فَنَقُولُ: <b>فِي مَحَلِّ نَصْبٍ</b>.')}</p>
    </div>
    ${ROWS([['nak',['أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ','2:186'],'إِذَا',{fr:'« Je réponds à l’appel de celui qui appelle, quand il M’appelle. » Répondre quand ?',ar:'مَتَى الْإِجَابَةُ؟ إِذَا دَعَانِ.'}],
            ['nak',['الْآنَ حَصْحَصَ الْحَقُّ','12:51'],'الْآنَ',{fr:'« Maintenant, la vérité a éclaté. » Sa fatḥa est figée : elle ne bouge jamais.',ar:'فَتْحَتُهُ فَتْحَةُ بِنَاءٍ.'}],
            ['mar',['وَكُلَا مِنْهَا رَغَدًا حَيْثُ شِئْتُمَا','2:35'],'حَيْثُ',{fr:'« Et mangez-en à votre aise, là où vous voudrez. » Manger où ?',ar:'أَيْنَ الْأَكْلُ؟ حَيْثُ شِئْتُمَا.'}],
            ['mar',['فَأَيْنَ تَذْهَبُونَ','81:26'],'أَيْنَ',{fr:'« Où donc allez-vous ? » Le mot qui demande le lieu occupe lui-même la place du lieu.',ar:'اسْمُ اسْتِفْهَامٍ فِي مَوْضِعِ الْجَوَابِ.'}]])}
    ${CARDS([['قَبْلَ','50:39',ZU('fatha')],['إِذَا','2:186',ZX('suk')],['حَيْثُ','2:35',LX('dam')]])}
    <div class="note">${T(`${ar('حَيْثُ')} finit par une ḍamma, mais il n’est pas au ${ar('رَفْعٌ')} : sa fin est figée. Autre signe possible, le ${ar('ي')} : ${ar('حَوْلَيْنِ')} (2:233), « deux ans », est un duel.`,'ضَمَّةُ «حَيْثُ» ضَمَّةُ بِنَاءٍ، وَلَيْسَتْ عَلَامَةَ رَفْعٍ. وَقَدْ يُنْصَبُ الظَّرْفُ بِالْيَاءِ، كَـ«حَوْلَيْنِ» لِأَنَّهُ مُثَنًّى.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Le mot juste après','مَا بَعْدَ الظَّرْفِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('« Avant »… avant quoi ? « Sous »… sous quoi ? Beaucoup de ces mots ont besoin d’une suite. Ne la confonds pas avec le ظَرْفٌ lui-même.','«قَبْلَ» مَاذَا؟ وَ«تَحْتَ» مَاذَا؟ كَثِيرٌ مِنَ الظُّرُوفِ يَحْتَاجُ إِلَى مَا يُكَمِّلُهُ.')}</p>
    </div>
    <p class="step-label">${T('1. Un nom ou un pronom : il est au جَرٌّ','١. اسْمٌ أَوْ ضَمِيرٌ: مُضَافٌ إِلَيْهِ')}</p>
    ${SENT([['قَبْلَ','50:39','nak',ZT],['طُلُوعِ','50:39','jarr',MI],['الشَّمْسِ','50:39','jarr',MI]],'… avant le lever du soleil…')}
    ${SENT([['فَوْقَـ','78:12','mar',ZM],['ـكُمْ','78:12','jarr',MI]],'… au-dessus de vous…')}
    <p class="step-label">${T('2. Une phrase entière, après إِذَا, إِذْ et حَيْثُ','٢. جُمْلَةٌ بَعْدَ «إِذَا» وَ«إِذْ» وَ«حَيْثُ»')}</p>
    ${SENT([['إِذَا','110:1','nak',ZT],['جَاءَ','110:1','fiil',FI],['نَصْرُ','110:1','raf',FA],['اللَّهِ','110:1','oth',MI]],'Quand vient le secours d’Allah…')}
    <div class="note">${T(`Dans ${ar('فَلَبِثَ فِي السِّجْنِ بِضْعَ سِنِينَ')} (12:42), « il resta en prison quelques années », le ${ar('ظَرْفٌ')} est ${ar('بِضْعَ')}, « quelques » : c’est lui qui est au ${ar('نَصْبٌ')}. ${ar('سِنِينَ')}, « années », le complète. Cet écran complète le livre.`,'وَفِي «فَلَبِثَ فِي السِّجْنِ بِضْعَ سِنِينَ» الظَّرْفُ «بِضْعَ»، وَ«سِنِينَ» مُضَافٌ إِلَيْهِ. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Un jour, cinq rôles','«يَوْمٌ» فِي خَمْسَةِ مَوَاقِعَ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Attention au piège : un mot de temps n’est pas toujours un ${ar('ظَرْفٌ')}. Il l’est seulement s’il situe une action. Regarde ${ar('يَوْمٌ')}, « jour ».`,'لَيْسَ كُلُّ اسْمِ زَمَانٍ ظَرْفًا. إِنَّمَا يَكُونُ ظَرْفًا إِذَا وَقَعَ الْفِعْلُ فِيهِ. اُنْظُرْ إِلَى كَلِمَةِ «يَوْمٌ»:')}</p>
    </div>
    ${ROWS([['nak',['الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ','5:3'],'ظَرْفُ زَمَانٍ',{fr:'« Aujourd’hui, J’ai parachevé pour vous votre religion. » Quand ? L’action a lieu ce jour-là.',ar:'وَقَعَ الْإِكْمَالُ فِيهِ.'}],
            ['nasb',['وَاتَّقُوا يَوْمًا','2:48'],'مَفْعُولٌ بِهِ',{fr:'« Et craignez un jour… » Craindre quoi ? Le jour lui-même. On ne dit pas « craignez pendant un jour ».',ar:'الْيَوْمُ هُوَ الْمُتَّقَى، وَلَيْسَ زَمَانًا لِلتَّقْوَى.'}],
            ['raf',['يَأْتِيَ يَوْمٌ','2:254'],'فَاعِلٌ',{fr:'« … (avant que) vienne un jour… » Qu’est-ce qui vient ? Le jour.',ar:'الْيَوْمُ هُوَ الَّذِي يَأْتِي.'}],
            ['raf',['هَٰذَا يَوْمُ الْفَصْلِ','37:21'],'خَبَرٌ',{fr:'« Voici le jour de la Décision. » Il dit ce qu’est « ceci ».',ar:'أَخْبَرَ بِهِ عَنْ «هَٰذَا».'}],
            ['jarr',['مِنْ يَوْمِ الْجُمُعَةِ','62:9'],'مَجْرُورٌ',{fr:'« … du jour du vendredi… » Une préposition le précède.',ar:'سَبَقَهُ حَرْفُ جَرٍّ.'}]])}
    <div class="note">${T('Le test : ajoute « pendant » ou « dans » devant le mot. Si la phrase garde son sens, il situe l’action. Sinon, cherche un autre rôle.','وَالِاخْتِبَارُ: قَدِّرْ «فِي» قَبْلَ الِاسْمِ. فَإِنِ اسْتَقَامَ الْمَعْنَى فَهُوَ ظَرْفٌ، وَإِلَّا فَابْحَثْ عَنْ مَوْقِعٍ آخَرَ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('La méthode : trois questions','الطَّرِيقَةُ: ثَلَاثَةُ أَسْئِلَةٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Pars toujours de l’action. C’est elle que le ظَرْفٌ situe.','اِبْدَأْ بِالْفِعْلِ دَائِمًا، فَالظَّرْفُ يُبَيِّنُ زَمَانَهُ أَوْ مَكَانَهُ.')}</p>
    </div>
    <div class="card">
      <p style="margin:0 0 8px">${T('<b>1. Quelle est l’action ?</b> Trouve le verbe.','<b>١. مَا الْفِعْلُ؟</b>')}</p>
      <p style="margin:0 0 8px">${T(`<b>2. Quand ? Où ?</b> Un nom répond-il, sans préposition devant lui ? C’est le ${ar('مَفْعُولٌ فِيهِ')}. Vérifie avec « pendant » ou « dans ».`,'<b>٢. مَتَى وَقَعَ؟ أَيْنَ وَقَعَ؟</b> الْجَوَابُ مَفْعُولٌ فِيهِ إِنْ كَانَ اسْمًا بِمَعْنَى «فِي» لَمْ يَسْبِقْهُ حَرْفُ جَرٍّ.')}</p>
      <p style="margin:0">${T(`<b>3. Sa fin bouge-t-elle ?</b> Donne le signe de son ${ar('نَصْبٌ')}, ou dis ${ar('فِي مَحَلِّ نَصْبٍ')} s’il est figé.`,'<b>٣. أَمُعْرَبٌ هُوَ أَمْ مَبْنِيٌّ؟</b> اُذْكُرْ عَلَامَةَ نَصْبِهِ، أَوْ قُلْ: «فِي مَحَلِّ نَصْبٍ».')}</p>
    </div>
    <p class="step-label">${T('Appliquée à un verset qui a les deux','تَطْبِيقٌ عَلَى آيَةٍ فِيهَا النَّوْعَانِ')}</p>
    ${CARDS([['إِذْ','48:18',ZX('suk')],['تَحْتَ','48:18',LU('fatha')]])}
    <p class="small muted">${T('« (Allah a été satisfait des croyants) lorsqu’ils te prêtaient serment sous l’arbre. » Satisfait quand ? Lorsque… Prêter serment où ? Sous l’arbre.','«إِذْ» لِزَمَانِ الرِّضَا، وَ«تَحْتَ» لِمَكَانِ الْمُبَايَعَةِ.')}</p>${REPLAY()}`
];

/* ---------- 3. Laboratoire ----------
   Atelier 1, trois touches : v = place du verbe ; z = place du ظَرْفٌ ; s = sa sorte ; a = son analyse ; two = le passage a deux verbes.
   Atelier 2 (duoOrder place le ظَرْفٌ en bas une fois sur deux ; fr suit l'ordre affiché) : le même mot dans deux passages. z = passage où il est ظَرْفٌ, o = l'autre passage (n : place du mot), r = son rôle dans l'autre. */
const LAB = [
  {k:'tap', ref:'17:1', words:['أَسْرَىٰ','بِعَبْدِهِ','لَيْلًا'], v:0, z:2, s:'zzam', a:ZU('fatha'), fr:'« Il fit voyager Son serviteur, de nuit. » Quand ? De nuit.', arr:'مَتَى؟ لَيْلًا.'},
  {k:'tap', ref:'48:18', words:['يُبَايِعُونَكَ','تَحْتَ','الشَّجَرَةِ'], v:0, z:1, s:'zmak', a:LU('fatha'), fr:'« Ils te prêtaient serment sous l’arbre. » الشَّجَرَةِ complète تَحْتَ : elle est au جَرٌّ.', arr:'أَيْنَ؟ تَحْتَ الشَّجَرَةِ، وَ«الشَّجَرَةِ» مُضَافٌ إِلَيْهِ.'},
  {k:'tap', ref:'5:3', words:['الْيَوْمَ','أَكْمَلْتُ','لَكُمْ','دِينَكُمْ'], v:1, z:0, s:'zzam', a:ZU('fatha'), fr:'« Aujourd’hui, J’ai parachevé pour vous votre religion. » Le ظَرْفٌ peut ouvrir la phrase. دِينَكُمْ est le مَفْعُولٌ بِهِ.', arr:'تَقَدَّمَ الظَّرْفُ عَلَى الْفِعْلِ، وَ«دِينَكُمْ» مَفْعُولٌ بِهِ.'},
  {k:'tap', ref:'78:12', words:['وَبَنَيْنَا','فَوْقَكُمْ','سَبْعًا','شِدَادًا'], v:0, z:1, s:'zmak', a:LU('fatha'), fr:'« Et Nous avons construit au-dessus de vous sept (cieux) solides. » سَبْعًا est ce qui est construit : مَفْعُولٌ بِهِ.', arr:'أَيْنَ؟ فَوْقَكُمْ، وَ«سَبْعًا» مَفْعُولٌ بِهِ.'},
  {k:'tap', ref:'50:39', words:['وَسَبِّحْ','بِحَمْدِ','رَبِّكَ','قَبْلَ','طُلُوعِ','الشَّمْسِ'], v:0, z:3, s:'zzam', a:ZU('fatha'), fr:'« Et célèbre la louange de ton Seigneur avant le lever du soleil. » Le ظَرْفٌ est قَبْلَ ; طُلُوعِ le complète.', arr:'مَتَى؟ قَبْلَ الطُّلُوعِ.'},
  {k:'tap', ref:'84:10', words:['أُوتِيَ','كِتَابَهُ','وَرَاءَ','ظَهْرِهِ'], v:0, z:2, s:'zmak', a:LU('fatha'), fr:'« Il recevra son livre derrière son dos. » كِتَابَهُ répond à « quoi ? », وَرَاءَ répond à « où ? ».', arr:'أَيْنَ؟ وَرَاءَ ظَهْرِهِ.'},
  {k:'tap', ref:'2:233', words:['يُرْضِعْنَ','أَوْلَادَهُنَّ','حَوْلَيْنِ','كَامِلَيْنِ'], v:0, z:2, s:'zzam', a:ZU('ya'), fr:'« Elles allaitent leurs enfants deux ans entiers. » Une durée. Le mot est un duel : son signe est le ي.', arr:'كَمْ مُدَّةُ الرَّضَاعَةِ؟ حَوْلَانِ. وَهُوَ مُثَنًّى.'},
  {k:'tap', ref:'20:69', words:['وَلَا','يُفْلِحُ','السَّاحِرُ','حَيْثُ','أَتَىٰ'], v:1, z:3, s:'zmak', a:LX('dam'), two:1, fr:'« Et le magicien ne réussit pas, où qu’il aille. » حَيْثُ est figé sur la ḍamma ; une phrase le complète.', arr:'«حَيْثُ» مَبْنِيٌّ عَلَى الضَّمِّ، وَبَعْدَهُ جُمْلَةٌ.'},
  {k:'tap', ref:'12:51', words:['الْآنَ','حَصْحَصَ','الْحَقُّ'], v:1, z:0, s:'zzam', a:ZX('fat'), fr:'« Maintenant, la vérité a éclaté. » الْآنَ est figé : on donne sa place, pas un signe.', arr:'«الْآنَ» مَبْنِيٌّ عَلَى الْفَتْحِ.'},
  {k:'tap', ref:'3:37', words:['وَجَدَ','عِنْدَهَا','رِزْقًا'], v:0, z:1, s:'zmak', a:LU('fatha'), fr:'« Il trouvait auprès d’elle de la nourriture. » عِنْدَ s’est glissé avant le مَفْعُولٌ بِهِ, رِزْقًا.', arr:'أَيْنَ؟ عِنْدَهَا، وَ«رِزْقًا» مَفْعُولٌ بِهِ.'},
  {k:'tap', ref:'2:186', words:['أُجِيبُ','دَعْوَةَ','الدَّاعِ','إِذَا','دَعَانِ'], v:0, z:3, s:'zzam', a:ZX('suk'), two:1, fr:'« Je réponds à l’appel de celui qui appelle, quand il M’appelle. » إِذَا est un nom figé, pas une particule.', arr:'«إِذَا» ظَرْفٌ مَبْنِيٌّ عَلَى السُّكُونِ، وَبَعْدَهُ جُمْلَةٌ.'}
];
const DUO = [
  {z:{k:'tap', ref:'18:19', words:['لَبِثْنَا','يَوْمًا'], n:1}, o:{k:'tap', ref:'2:48', words:['وَاتَّقُوا','يَوْمًا'], n:1}, r:'mafb', fr:'« Nous sommes restés un jour » : la durée du séjour. « Craignez un jour » : c’est le jour que l’on craint. Les deux fins sont pourtant identiques.', arr:'اللُّبْثُ وَقَعَ فِي الْيَوْمِ، وَأَمَّا التَّقْوَى فَوَقَعَتْ عَلَيْهِ.'},
  {z:{k:'tap', ref:'48:18', words:['يُبَايِعُونَكَ','تَحْتَ','الشَّجَرَةِ'], n:1}, o:{k:'tap', ref:'2:25', words:['تَجْرِي','مِنْ','تَحْتِهَا','الْأَنْهَارُ'], n:2}, r:'zmaj', fr:'« Sous lesquels coulent les rivières » : مِنْ met le mot au جَرٌّ. « Sous l’arbre » : aucune préposition, il dit où.', arr:'سَبَقَهُ فِي «مِنْ تَحْتِهَا» حَرْفُ الْجَرِّ فَجَرَّهُ.'},
  {z:{k:'tap', ref:'10:92', words:['فَالْيَوْمَ','نُنَجِّيكَ','بِبَدَنِكَ'], n:0}, o:{k:'tap', ref:'2:254', words:['أَنْ','يَأْتِيَ','يَوْمٌ'], n:2}, r:'fail', fr:'« Aujourd’hui, Nous te sauvons en ton corps » : quand ? « … que vienne un jour » : le jour fait l’action de venir, il est au رَفْعٌ.', arr:'الْيَوْمُ فِي الثَّانِي هُوَ الَّذِي يَأْتِي.'},
  {z:{k:'tap', ref:'71:5', words:['دَعَوْتُ','قَوْمِي','لَيْلًا'], n:2}, o:{k:'tap', ref:'78:10', words:['وَجَعَلْنَا','اللَّيْلَ','لِبَاسًا'], n:1}, r:'mafb', fr:'« Nous avons fait de la nuit un vêtement » : la nuit subit l’action, premier complément de جَعَلَ (leçon 12). « J’ai appelé mon peuple de nuit » : elle dit quand.', arr:'«اللَّيْلَ» مَفْعُولٌ بِهِ أَوَّلُ لِـ«جَعَلَ».'},
  {z:{k:'tap', ref:'5:3', words:['الْيَوْمَ','أَكْمَلْتُ','لَكُمْ','دِينَكُمْ'], n:0}, o:{k:'tap', ref:'37:21', words:['هَٰذَا','يَوْمُ','الْفَصْلِ'], n:1}, r:'khab', fr:'« Aujourd’hui, J’ai parachevé pour vous votre religion », puis « Voici le jour de la Décision ». Sans action à situer, « jour » est ce qu’on dit de هَٰذَا.', arr:'«يَوْمُ» خَبَرٌ مَرْفُوعٌ عَنْ «هَٰذَا».'},
  {z:{k:'tap', ref:'12:12', words:['أَرْسِلْهُ','مَعَنَا','غَدًا'], n:2}, o:{k:'tap', ref:'59:18', words:['مَا','قَدَّمَتْ','لِغَدٍ'], n:2}, r:'zmaj', fr:'« Ce qu’elle a avancé pour demain » : la préposition لِـ, collée au mot, le met au جَرٌّ. « Envoie-le avec nous demain » : il dit quand.', arr:'اللَّامُ حَرْفُ جَرٍّ.'},
  {z:{k:'tap', ref:'78:12', words:['وَبَنَيْنَا','فَوْقَكُمْ','سَبْعًا'], n:1}, o:{k:'tap', ref:'14:26', words:['اجْتُثَّتْ','مِنْ','فَوْقِ','الْأَرْضِ'], n:2}, r:'zmaj', fr:'« Au-dessus de vous », puis « déraciné de la surface de la terre ». Après مِنْ, فَوْقَ devient فَوْقِ.', arr:'صَارَ بَعْدَ «مِنْ» مَجْرُورًا.'},
  {z:{k:'tap', ref:'26:18', words:['وَلَبِثْتَ','فِينَا','مِنْ','عُمُرِكَ','سِنِينَ'], n:4}, o:{k:'tap', ref:'7:130', words:['أَخَذْنَا','آلَ','فِرْعَوْنَ','بِالسِّنِينَ'], n:3}, r:'zmaj', fr:'« Nous avons éprouvé les gens de Pharaon par les années (de disette) », puis « tu es resté parmi nous des années de ta vie ». Le ي est le même au نَصْبٌ et au جَرٌّ : c’est la préposition بِـ qui décide.', arr:'الْيَاءُ عَلَامَةُ الْجَرِّ فِي «بِالسِّنِينَ»، وَعَلَامَةُ النَّصْبِ فِي «سِنِينَ».'},
  {z:{k:'tap', ref:'8:63', words:['وَأَلَّفَ','بَيْنَ','قُلُوبِهِمْ'], n:1}, o:{k:'tap', ref:'86:7', words:['يَخْرُجُ','مِنْ','بَيْنِ','الصُّلْبِ','وَالتَّرَائِبِ'], n:2}, r:'zmaj', fr:'« Et Il a uni leurs cœurs », mot à mot « entre leurs cœurs », puis « elle sort d’entre les reins et les côtes ».', arr:'جَرَّتْهُ «مِنْ» فِي الثَّانِي.'}
];
const ROLES = ['fail','mafb','khab','zmaj'];
const ASK = [
  {fr:'Question 1 : quelle est l’action ? Touche le verbe.', ar:'السُّؤَالُ ١: مَا الْفِعْلُ؟ الْمِسْهُ.'},
  {fr:'Question 2 : quand, ou où ? Touche le mot qui commence la réponse.', ar:'السُّؤَالُ ٢: مَتَى وَقَعَ أَوْ أَيْنَ؟ الْمِسِ الظَّرْفَ.'},
  {fr:'Question 3 : ce mot dit-il le temps ou le lieu ?', ar:'السُّؤَالُ ٣: أَظَرْفُ زَمَانٍ هُوَ أَمْ ظَرْفُ مَكَانٍ؟'}];
const ASK_TWO = {fr:'Question 1 : il y a deux verbes. Touche le premier.', ar:'السُّؤَالُ ١: هُنَا فِعْلَانِ، فَالْمِسِ الْأَوَّلَ.'};
const HINT = [
  {fr:'Cherche le mot qui raconte une action.', ar:'اِبْحَثْ عَنْ كَلِمَةٍ تَدُلُّ عَلَى حَدَثٍ.'},
  {fr:'Il répond à « quand ? » ou à « où ? », pas à « qui ? » ni à « quoi ? ». Le mot qui le complète, au جَرٌّ, n’est pas la bonne case.', ar:'هُوَ جَوَابُ «مَتَى؟» أَوْ «أَيْنَ؟»، وَلَيْسَ الْمُضَافَ إِلَيْهِ بَعْدَهُ.'},
  {fr:'Demande « quand ? » puis « où ? » : à laquelle répond-il ?', ar:'أَهُوَ جَوَابُ «مَتَى؟» أَمْ «أَيْنَ؟»'}];
const ASK2 = [
  {fr:'Dans quel passage le mot coloré situe-t-il l’action ?', ar:'فِي أَيِّ الْمَقْطَعَيْنِ تَكُونُ الْكَلِمَةُ الْمُلَوَّنَةُ ظَرْفًا؟'},
  {fr:'Et dans l’autre passage, quel est son rôle ?', ar:'وَمَا مَوْقِعُهَا فِي الْمَقْطَعِ الْآخَرِ؟'}];
const HINT2 = [
  {fr:'Y a-t-il une préposition devant ? Sinon, essaie d’ajouter « pendant » ou « dans » : le sens tient-il ?', ar:'هَلْ سَبَقَهَا حَرْفُ جَرٍّ؟ وَهَلْ يَصِحُّ تَقْدِيرُ «فِي»؟'},
  {fr:'Regarde le mot d’avant, puis sa fin : ḍamma, fatḥa ou kasra ?', ar:'اُنْظُرْ إِلَى مَا قَبْلَهَا، ثُمَّ إِلَى آخِرِهَا.'}];
if (saved.lab14){ L14.ui.lab.st = saved.lab14.st || {}; L14.ui.lab.la = saved.lab14.la || {}; }
const keep = d => { saved.lab14 = {st:d.st, la:d.la}; persist(); };
const picker = (n, cur, done, attr) => `<div class="word-pick small5" role="group">${[...Array(n).keys()].map(i=>`<button type="button" ${attr}="${i}" class="${i===cur?'on':''} ${done[i]?'found':''}" aria-label="${T('Passage','الْمَقْطَعُ')} ${AN(i+1)}">${AN(i+1)}</button>`).join('')}</div>`;
const count = (o, n) => `<p class="step-label">${T(`${Object.keys(o).length} / ${n} passages réussis`,`${AN(Object.keys(o).length)} / ${AN(n)}`)}</p>`;
const nextBtn = () => `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l14next="1">${T('Passage suivant','الْمَقْطَعُ التَّالِي')}</button></div>`;
const optBtn = (id, a, fr, d) => `<button type="button" data-l14a="${id}" class="${d.bad===id?'wrong':''}"><span lang="ar">${a}</span>${fr?T(`<small>${fr}</small>`,''):''}</button>`;
const ask = (d, hint, q) => `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(hint)}` : L(q)}</p>`;
const msg = w => `<div class="lab-msg">${T(w.fr, w.arr)}</div>`;
const catBtns = (ks, d) => `<div class="signs c2" role="group">${ks.map(k=>optBtn(k, CATS[k].ar, CATS[k].fr, d)).join('')}</div>`;
const catChip = k => `<div style="margin-top:6px"><span class="chip ${CATS[k].col}">${T(CATS[k].fr, CATS[k].ar)}</span></div>`;
const labFind = d => {
  const w = LAB[d.w], full = d.n===3;
  const cls = i => d.n>1 && i===w.z ? `on ${full?CATS[w.s].col:'nasb'}` : d.n>0 && i===w.v ? 'on fiil' : d.bad===String(i) ? 'wrong' : '';
  return `${picker(LAB.length, d.w, d.st, 'data-l14w')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" data-l14t="${i}" class="${cls(i)}" ${d.n>1?'disabled':''}>${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${full ? `${catChip(w.s)}<span class="formule" lang="ar" dir="rtl">${phrase(w.a)}</span>${msg(w)}` : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT[d.n], d.n===0 && w.two ? ASK_TWO : ASK[d.n])}${d.n===2 ? catBtns(['zzam','zmak'], d) : ''}`}
    ${count(d.st, LAB.length)}`;
};
/* Un passage sur deux, le ظَرْفٌ est en bas : la réponse n'est pas toujours la même. */
const duoOrder = x => x%2 ? ['o','z'] : ['z','o'];
const labDuo = d => {
  const w = DUO[d.x], full = d.n===2, zc = CATS[/^(48|78|8):/.test(w.z.ref) ? 'zmak' : 'zzam'];
  const tile = (k, i) => { const p = w[k], c = d.n===0 ? 'oth' : k==='z' ? zc.col : full ? CATS[w.r].col : 'oth';
    return `<div class="tap-words enq">${p.words.map((x,j)=>`<button type="button" lang="ar" disabled class="${j===p.n?`on ${c}`:''}">${x}</button>`).join('')}</div>
      <div><b class="small">${AN(i+1)}.</b> ${refTag(p.ref)} ${d.n>0 && k==='z' ? `<span class="chip ${zc.col}">${ar(zc.ar)}</span>` : ''}${full && k==='o' ? `<span class="chip ${CATS[w.r].col}">${ar(CATS[w.r].ar)}</span>` : ''}</div>`; };
  return `${picker(DUO.length, d.x, d.la, 'data-l14x')}
    <div class="lab-tile small5" id="tile">${duoOrder(d.x).map(tile).join('')}${full ? msg(w) : ''}</div>
    ${full ? nextBtn() : `${ask(d, HINT2[d.n], ASK2[d.n])}
    ${d.n===0 ? `<div class="signs c2" role="group">${optBtn('p0', T('1','الْأَوَّلُ'), 'le premier', d)}${optBtn('p1', T('2','الثَّانِي'), 'le second', d)}</div>` : catBtns(ROLES, d)}`}
    ${count(d.la, DUO.length)}`;
};
L14.renderLab = () => {
  const d = L14.ui.lab;
  return `
    <p class="kicker">${T('Étape 3 · Repérage','الْخُطْوَةُ ٣ · الْبَحْثُ عَنِ الظَّرْفِ')}</p>
    <h1>${d.m ? T('Le même mot, deux rôles','كَلِمَةٌ وَاحِدَةٌ وَمَوْقِعَانِ') : T('Situe l’action','أَيْنَ الظَّرْفُ؟')}</h1>
    <div class="lab-tabs" role="group">${[T('Quand ? Où ?','مَتَى؟ أَيْنَ؟'), T('Vrai ou faux ظَرْفٌ','ظَرْفٌ أَمْ لَا؟')].map((x,i)=>`<button type="button" class="ghost ${d.m===i?'on':''}" aria-pressed="${d.m===i}" data-l14m="${i}">${x}</button>`).join('')}</div>
    <div class="prof">${PROF()}<p>${d.m ? T('Le même mot revient dans deux passages du Coran. Une seule fois, il dit quand ou où. Fais le test de « dans ».','كَلِمَةٌ وَاحِدَةٌ فِي مَوْضِعَيْنِ مِنَ الْقُرْآنِ، وَهِيَ ظَرْفٌ فِي أَحَدِهِمَا فَقَطْ. فَقَدِّرْ «فِي».')
      : T('Trouve d’abord l’action, puis le mot qui la situe. Il peut être au début, au milieu ou à la fin.','اِبْحَثْ عَنِ الْفِعْلِ، ثُمَّ عَنِ الِاسْمِ الَّذِي يُبَيِّنُ زَمَانَهُ أَوْ مَكَانَهُ.')}</p></div>
    ${d.m ? labDuo(d) : labFind(d)}`;
};
L14.onClick = e => {
  const d = L14.ui.lab, hit = k => { const b = e.target.closest(`[data-l14${k}]`); return b && b.dataset['l14'+k]; };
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
L14.exTitle = {fr:'L’action, son moment, son lieu', ar:'الْفِعْلُ وَزَمَانُهُ وَمَكَانُهُ'};
L14.exProf = {fr:'Dans chaque verset, demande « quand ? » et « où ? » avant de toucher les mots. Le dernier est un piège.',
              ar:'اِسْأَلْ فِي كُلِّ آيَةٍ: مَتَى؟ وَأَيْنَ؟ ثُمَّ الْمِسِ الْكَلِمَاتِ لِتَتَأَكَّدَ. وَانْتَبِهْ لِلْآيَةِ الْأَخِيرَةِ.'};
L14.exLegend = () => `<div class="legend">${['fiil','fail','mafb','zzam','zmak','reste'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …]) */
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', note); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], x[2]));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
const CACHE = p => [`Son sujet est caché : ${p}.`, `وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «${p}».`];
const WAW = ['ـو', FX('suk'), ['Il est à l’intérieur du verbe.','وَهِيَ وَاوُ الْجَمَاعَةِ.']];
L14.verses = [
  {ref:'17:1', tr:'… (Celui qui) fit voyager Son serviteur, de nuit, depuis la Mosquée sacrée…', words:[
    M('أَسْرَىٰ', V(Q('madi','fatq')), CACHE('هُوَ')),
    M('بِعَبْدِهِ', [['بِـ',H('kas')],['عَبْدِ',O(U('majr','jarr','kasra'))],['هِ',MDX('kas')]]),
    M('لَيْلًا', ZU('fatha'), ['Quand ? De nuit, c’est-à-dire dans la nuit.','وَهُوَ جَوَابُ «مَتَى؟».']),
    M('مِنَ', H('suk'), ['Sa fatḥa ne sert qu’à la liaison.','وَحُرِّكَ بِالْفَتْحِ لِالْتِقَاءِ السَّاكِنَيْنِ.']),
    M('الْمَسْجِدِ', O(U('majr','jarr','kasra')), ['Un lieu, mais avec une préposition : ce n’est pas un مَفْعُولٌ فِيهِ.','وَلَيْسَ ظَرْفًا، لِأَنَّ حَرْفَ الْجَرِّ سَبَقَهُ.']),
    M('الْحَرَامِ', O(U('nat','jarr','kasra')))]},
  {ref:'71:5', tr:'… j’ai appelé mon peuple, de nuit et de jour.', words:[
    M('دَعَوْتُ', [['دَعَوْ',V(Q('madi','suk'))],['تُ',FX('dam')]]),
    M('قَوْمِي', [['قَوْمِ',MU('fathaq'),['Appeler qui ? Mon peuple. La kasra devant le ي cache la fatḥa.','مَنَعَ مِنْ ظُهُورِهَا حَرَكَةُ الْمُنَاسَبَةِ.']],['ي',MDX('suk')]]),
    M('لَيْلًا', ZU('fatha'), ['Appeler quand ? De nuit.','وَهُوَ جَوَابُ «مَتَى؟».']),
    M('وَنَهَارًا', [['وَ',H('fat')],['نَهَارًا',O(U('atf','nasb','fatha')),['Il dit aussi quand, mais il est relié à لَيْلًا par « et » : il en suit l’état.','عَلَى «لَيْلًا».']]])]},
  {ref:'5:3', tr:'Aujourd’hui, J’ai parachevé pour vous votre religion…', words:[
    M('الْيَوْمَ', ZU('fatha'), ['Il précède le verbe et le situe : quand ? Ce jour-là.','وَهُوَ مُقَدَّمٌ عَلَى الْفِعْلِ.']),
    M('أَكْمَلْتُ', [['أَكْمَلْ',V(Q('madi','suk'))],['تُ',FX('dam')]]),
    M('لَكُمْ', [['لَـ',H('fat')],['كُمْ',O(X('pron','jarr','suk'))]]),
    M('دِينَكُمْ', [['دِينَ',MU('fatha'),['Parachever quoi ? Votre religion. Lui aussi a une fatḥa, mais il répond à « quoi ? ».','وَهُوَ جَوَابُ «مَاذَا؟».']],['كُمْ',MDX('suk')]])]},
  {ref:'50:39', tr:'… et célèbre la louange de ton Seigneur avant le lever du soleil…', words:[
    M('وَسَبِّحْ', [['وَ',H('fat')],['سَبِّحْ',V(Q('amr','suk')),CACHE('أَنْتَ')]]),
    M('بِحَمْدِ', [['بِـ',H('kas')],['حَمْدِ',O(U('majr','jarr','kasra'))]]),
    M('رَبِّكَ', [['رَبِّ',MDF('kasra')],['كَ',MDX('fat')]]),
    M('قَبْلَ', ZU('fatha'), ['Quand ? Avant.','وَهُوَ مُضَافٌ.']),
    M('طُلُوعِ', MDF('kasra'), ['Avant quoi ? Avant le lever.','وَهُوَ مُضَافٌ أَيْضًا.']),
    M('الشَّمْسِ', MDF('kasra'))]},
  {ref:'2:233', tr:'… (les mères) allaitent leurs enfants deux ans entiers…', words:[
    M('يُرْضِعْنَ', [['يُرْضِعْـ',V(X('mud','raf','suk')),['Figé, à cause du ن qui le suit.','لِاتِّصَالِهِ بِنُونِ النِّسْوَةِ.']],['ـنَ',FX('fat'),['« Elles » : les mères.','وَهِيَ نُونُ النِّسْوَةِ.']]]),
    M('أَوْلَادَهُنَّ', [['أَوْلَادَ',MU('fatha'),['Allaiter qui ? Leurs enfants.','وَهُوَ جَوَابُ «مَنْ؟».']],['هُنَّ',MDX('fat')]]),
    M('حَوْلَيْنِ', ZU('ya'), ['Pendant combien de temps ? Deux ans. Un duel : son signe est le ي.','لِأَنَّهُ مُثَنًّى.']),
    M('كَامِلَيْنِ', O(U('nat','nasb','ya')), ['Il qualifie حَوْلَيْنِ et prend son état.','لِأَنَّهُ مُثَنًّى.'])]},
  {ref:'110:1', tr:'Quand viennent le secours d’Allah et la victoire…', words:[
    M('إِذَا', ZX('suk'), ['« Quand ». Un nom figé, suivi d’une phrase.','وَالْجُمْلَةُ بَعْدَهُ تُكَمِّلُ مَعْنَاهُ.']),
    M('جَاءَ', V(Q('madi','fat'))),
    M('نَصْرُ', FU('damma')),
    M('اللَّهِ', MDF('kasra')),
    M('وَالْفَتْحُ', [['وَ',H('fat')],['الْفَتْحُ',O(U('atf','raf','damma')),['Il est relié à نَصْرُ.','عَلَى «نَصْرُ».']]])]},
  {ref:'12:51', tr:'Maintenant, la vérité a éclaté…', words:[
    M('الْآنَ', ZX('fat'), ['Quand ? Maintenant. Sa fatḥa ne bouge jamais : on donne sa place, pas un signe.','وَهُوَ جَوَابُ «مَتَى؟».']),
    M('حَصْحَصَ', V(Q('madi','fat'))),
    M('الْحَقُّ', FU('damma'), ['Qu’est-ce qui a éclaté ? La vérité.','وَهُوَ الَّذِي ظَهَرَ.'])]},
  {ref:'48:18', tr:'… lorsqu’ils te prêtaient serment sous l’arbre…', words:[
    M('إِذْ', ZX('suk'), ['« Lorsque ». Il situe un verbe placé avant, رَضِيَ : Allah a été satisfait des croyants à ce moment-là.','لِلْفِعْلِ «رَضِيَ» قَبْلَهُ.']),
    M('يُبَايِعُونَكَ', [['يُبَايِعُونَ',V(U('mud','raf','nun'))],WAW,['كَ',MX('fat'),['Prêter serment à qui ? À toi.','وَهُوَ الْمُبَايَعُ.']]]),
    M('تَحْتَ', LU('fatha'), ['Où ? Dessous.','وَهُوَ جَوَابُ «أَيْنَ؟».']),
    M('الشَّجَرَةِ', MDF('kasra'), ['Sous quoi ? L’arbre.','وَالْمُضَافُ «تَحْتَ».'])]},
  {ref:'78:12', tr:'Et Nous avons construit au-dessus de vous sept (cieux) solides.', words:[
    M('وَبَنَيْنَا', [['وَ',H('fat')],['بَنَيْ',V(Q('madi','suk'))],['نَا',FX('suk')]]),
    M('فَوْقَكُمْ', [['فَوْقَ',LU('fatha'),['Construire où ? Au-dessus.','وَهُوَ جَوَابُ «أَيْنَ؟».']],['كُمْ',MDX('suk')]]),
    M('سَبْعًا', MU('fatha'), ['Construire quoi ? Sept cieux.','وَهُوَ الْمَبْنِيُّ.']),
    M('شِدَادًا', O(U('nat','nasb','fatha')))]},
  {ref:'84:10', tr:'… (celui qui) recevra son livre derrière son dos.', words:[
    M('أُوتِيَ', V(Q('madip','fat')), ['Le remplaçant du sujet est caché : هُوَ, celui qui reçoit.','وَنَائِبُ الْفَاعِلِ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ».']),
    M('كِتَابَهُ', [['كِتَابَ',as('mafb',U('maf2','nasb','fatha')),['Recevoir quoi ? Son livre. Le premier complément est devenu remplaçant du sujet.','لِأَنَّ الْأَوَّلَ صَارَ نَائِبَ فَاعِلٍ.']],['هُ',MDX('dam')]]),
    M('وَرَاءَ', LU('fatha'), ['Le recevoir où ? Derrière.','وَهُوَ جَوَابُ «أَيْنَ؟».']),
    M('ظَهْرِهِ', [['ظَهْرِ',MDF('kasra')],['هِ',MDX('kas')]])]},
  {ref:'3:37', tr:'… il trouvait auprès d’elle de la nourriture…', words:[
    M('وَجَدَ', V(Q('madi','fat')), CACHE('هُوَ')),
    M('عِنْدَهَا', [['عِنْدَ',LU('fatha'),['Trouver où ? Auprès d’elle, Marie.','وَهُوَ جَوَابُ «أَيْنَ؟».']],['هَا',MDX('suk')]]),
    M('رِزْقًا', MU('fatha'), ['Trouver quoi ? De la nourriture.','وَهُوَ جَوَابُ «مَاذَا؟».'])]},
  {ref:'20:69', tr:'… et le magicien ne réussit pas, où qu’il aille.', words:[
    M('وَلَا', [['وَ',H('fat')],['لَا',H('suk')]]),
    M('يُفْلِحُ', V(U('mud','raf','damma'))),
    M('السَّاحِرُ', FU('damma')),
    M('حَيْثُ', LX('dam'), ['Où ? « Là où ». Sa ḍamma est figée, ce n’est pas un signe de رَفْعٌ.','وَالْجُمْلَةُ بَعْدَهُ تُكَمِّلُ مَعْنَاهُ.']),
    M('أَتَىٰ', V(Q('madi','fatq')), CACHE('هُوَ'))]},
  {ref:'81:26', tr:'Où donc allez-vous ?', words:[
    M('فَأَيْنَ', [['فَـ',H('fat')],['أَيْنَ',LX('fat'),['Il demande le lieu : la réponse prendrait sa place.','وَهُوَ اسْمُ اسْتِفْهَامٍ.']]]),
    M('تَذْهَبُونَ', [['تَذْهَبُونَ',V(U('mud','raf','nun'))],WAW])]},
  {ref:'76:27', tr:'… et ils délaissent, derrière eux, un jour pesant.', words:[
    M('وَيَذَرُونَ', [['وَ',H('fat')],['يَذَرُونَ',V(U('mud','raf','nun'))],WAW]),
    M('وَرَاءَهُمْ', [['وَرَاءَ',LU('fatha'),['Le laisser où ? Derrière eux.','وَهُوَ جَوَابُ «أَيْنَ؟».']],['هُمْ',MDX('suk')]]),
    M('يَوْمًا', MU('fatha'), ['Un mot de temps, mais pas un ظَرْفٌ : délaisser quoi ? Ce jour lui-même.','وَلَيْسَ ظَرْفًا، لِأَنَّهُ هُوَ الْمَتْرُوكُ.']),
    M('ثَقِيلًا', O(U('nat','nasb','fatha')))]},
  {ref:'97:1', tr:'Nous l’avons fait descendre dans la nuit du Destin.', words:[
    M('إِنَّا', [['إِنَّ',H('fat')],['نَا',O(X('inna','nasb','suk')),['إِنَّا vient de إِنَّنَا : un ن est tombé.','وَحُذِفَتْ إِحْدَى النُّونَاتِ تَخْفِيفًا.']]]),
    M('أَنْزَلْنَاهُ', [['أَنْزَلْ',V(Q('madi','suk'))],['نَا',FX('suk')],['هُ',MX('dam'),['Le Coran.','وَهُوَ الْقُرْآنُ.']]]),
    M('فِي', H('suk'), ['Cette fois, « dans » est écrit.','وَهِيَ مَكْتُوبَةٌ هُنَا.']),
    M('لَيْلَةِ', O(U('majr','jarr','kasra')), ['Elle dit quand, mais فِي la met au جَرٌّ : ce n’est pas un مَفْعُولٌ فِيهِ.','وَلَيْسَ ظَرْفًا فِي الْإِعْرَابِ.']),
    M('الْقَدْرِ', MDF('kasra'))]}
];

/* ---------- 5. Exercices ---------- */
const C14 = (set,ref,pre,hl,post,a,fr,arr) => ({k:'choice', set, ref, pre, hl, post, a, why:{fr,ar:arr}});
const T14 = (ref, words, a, qf, qa, wf, wa) => ({k:'tap', ref, words, a, q:{fr:qf, ar:qa}, why:{fr:wf, ar:wa}});
/* La bonne réponse en premier : l'ordre est mélangé à l'affichage. */
const S14 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w14 = t => `<span class="ar" lang="ar">${t}</span>`;
const TAPZ = ['Touche le <b>مَفْعُولٌ فِيهِ</b>.','الْمِسِ <b>الْمَفْعُولَ فِيهِ</b>.'];
L14.Q = [
  C14('zsorte','12:12','أَرْسِلْهُ مَعَنَا ','غَدًا','','zzam','« Envoie-le avec nous demain. » Quand ? Demain.','جَوَابُ «مَتَى؟».'),
  C14('zsorte','84:10','وَأَمَّا مَنْ أُوتِيَ كِتَابَهُ ','وَرَاءَ',' ظَهْرِهِ','zmak','« … recevra son livre derrière son dos. » Où ? Derrière.','جَوَابُ «أَيْنَ؟».'),
  C14('zsorte','2:48','وَاتَّقُوا ','يَوْمًا',' لَا تَجْزِي نَفْسٌ عَنْ نَفْسٍ شَيْئًا','znul','« Et craignez un jour… » On craint le jour lui-même : c’est un مَفْعُولٌ بِهِ.','مَفْعُولٌ بِهِ، لِأَنَّ التَّقْوَى وَقَعَتْ عَلَيْهِ.'),
  C14('zsorte','79:30','وَالْأَرْضَ ','بَعْدَ',' ذَٰلِكَ دَحَاهَا','zzam','« Et la terre, après cela, Il l’a étendue. » Quand ? Après.','جَوَابُ «مَتَى؟».'),
  C14('zsorte','49:10','فَأَصْلِحُوا ','بَيْنَ',' أَخَوَيْكُمْ','zmak','« Réconciliez donc vos deux frères », mot à mot « entre vos deux frères ». بَيْنَ situe l’action, ici au sens figuré.','ظَرْفُ مَكَانٍ مَنْصُوبٌ.'),
  C14('zsorte','97:1','إِنَّا أَنْزَلْنَاهُ فِي ','لَيْلَةِ',' الْقَدْرِ','znul','Piège ! Elle dit quand, mais la préposition فِي est écrite : le nom est مَجْرُورٌ.','اسْمٌ مَجْرُورٌ بِـ«فِي».'),
  C14('zsorte','2:35','وَكُلَا مِنْهَا رَغَدًا ','حَيْثُ',' شِئْتُمَا','zmak','« … là où vous voudrez. » Manger où ?','ظَرْفُ مَكَانٍ مَبْنِيٌّ عَلَى الضَّمِّ.'),
  C14('zsorte','2:186','أُجِيبُ دَعْوَةَ الدَّاعِ ','إِذَا',' دَعَانِ','zzam','« … quand il M’appelle. » Répondre quand ?','ظَرْفُ زَمَانٍ مَبْنِيٌّ عَلَى السُّكُونِ.'),
  C14('zsorte','76:25','وَاذْكُرِ اسْمَ رَبِّكَ ','بُكْرَةً',' وَأَصِيلًا','zzam','« Et invoque le nom de ton Seigneur matin et soir. » Quand ? Le matin.','جَوَابُ «مَتَى؟».'),
  C14('zsorte','2:25','تَجْرِي مِنْ ','تَحْتِ','هَا الْأَنْهَارُ','znul','La préposition مِنْ le met au جَرٌّ : regarde sa kasra. Compare avec تَحْتَ الشَّجَرَةِ (48:18).','اسْمٌ مَجْرُورٌ بِـ«مِنْ».'),
  C14('ztemps','10:92','فَ','الْيَوْمَ',' نُنَجِّيكَ بِبَدَنِكَ','zzam','« Aujourd’hui, Nous te sauvons en ton corps. » Quand ?','ظَرْفُ زَمَانٍ مَنْصُوبٌ.'),
  C14('ztemps','24:37','يَخَافُونَ ','يَوْمًا',' تَتَقَلَّبُ فِيهِ الْقُلُوبُ وَالْأَبْصَارُ','mafb','« Ils redoutent un jour où les cœurs et les regards seront bouleversés. » Redouter quoi ? Ce jour.','الْيَوْمُ هُوَ الْمَخُوفُ.'),
  C14('ztemps','2:254','مِنْ قَبْلِ أَنْ يَأْتِيَ ','يَوْمٌ',' لَا بَيْعٌ فِيهِ','fail','« … avant que vienne un jour sans commerce… » C’est le jour qui vient : il est au رَفْعٌ.','فَاعِلٌ مَرْفُوعٌ.'),
  C14('ztemps','62:9','إِذَا نُودِيَ لِلصَّلَاةِ مِنْ ','يَوْمِ',' الْجُمُعَةِ','zmaj','« Quand on appelle à la prière, le jour du vendredi… » مِنْ le précède.','مَجْرُورٌ بِـ«مِنْ».'),
  C14('ztemps','78:10','وَجَعَلْنَا ','اللَّيْلَ',' لِبَاسًا','mafb','« Et Nous avons fait de la nuit un vêtement. » La nuit est transformée, elle ne situe pas l’action.','مَفْعُولٌ بِهِ أَوَّلُ.'),
  C14('ztemps','71:5','دَعَوْتُ قَوْمِي ','لَيْلًا',' وَنَهَارًا','zzam','« J’ai appelé mon peuple, de nuit et de jour. » Quand ?','ظَرْفُ زَمَانٍ مَنْصُوبٌ.'),
  C14('zsign','50:39','وَسَبِّحْ بِحَمْدِ رَبِّكَ ','قَبْلَ',' طُلُوعِ الشَّمْسِ','sgf','Le signe normal du نَصْبٌ.','وَهِيَ الْعَلَامَةُ الْأَصْلِيَّةُ.'),
  C14('zsign','2:233','يُرْضِعْنَ أَوْلَادَهُنَّ ','حَوْلَيْنِ',' كَامِلَيْنِ','sgy','« Deux ans » : un duel, avec un ي au نَصْبٌ.','لِأَنَّهُ مُثَنًّى.'),
  C14('zsign','20:69','وَلَا يُفْلِحُ السَّاحِرُ ','حَيْثُ',' أَتَىٰ','sgm','حَيْثُ garde toujours sa ḍamma. On dit فِي مَحَلِّ نَصْبٍ.','مَبْنِيٌّ عَلَى الضَّمِّ.'),
  C14('zsign','12:51','','الْآنَ',' حَصْحَصَ الْحَقُّ','sgm','Piège ! Cette fatḥa ne bouge jamais, même après une préposition : c’est la fin figée du mot.','مَبْنِيٌّ عَلَى الْفَتْحِ.'),
  C14('zsign','26:18','وَلَبِثْتَ فِينَا مِنْ عُمُرِكَ ','سِنِينَ','','sgy','« … des années de ta vie. » سِنِينَ se décline comme un pluriel masculin régulier : و au رَفْعٌ, ي au نَصْبٌ.','لِأَنَّهُ مُلْحَقٌ بِجَمْعِ الْمُذَكَّرِ السَّالِمِ.'),
  T14('3:37',['وَجَدَ','عِنْدَهَا','رِزْقًا'],1,...TAPZ,'« Il trouvait auprès d’elle de la nourriture. » Où ? Auprès d’elle. رِزْقًا répond à « quoi ? ».','«عِنْدَ» ظَرْفُ مَكَانٍ، وَ«رِزْقًا» مَفْعُولٌ بِهِ.'),
  T14('12:16',['وَجَاءُوا','أَبَاهُمْ','عِشَاءً','يَبْكُونَ'],2,...TAPZ,'« Et ils vinrent à leur père, le soir, en pleurant. » أَبَاهُمْ est le مَفْعُولٌ بِهِ, عِشَاءً dit quand.','«عِشَاءً» ظَرْفُ زَمَانٍ.'),
  T14('76:27',['وَيَذَرُونَ','وَرَاءَهُمْ','يَوْمًا','ثَقِيلًا'],1,...TAPZ,'Piège ! يَوْمًا est ce qu’ils délaissent : مَفْعُولٌ بِهِ. Le ظَرْفٌ est وَرَاءَ, « derrière ».','«وَرَاءَ» ظَرْفُ مَكَانٍ، وَ«يَوْمًا» مَفْعُولٌ بِهِ.'),
  T14('12:42',['فَلَبِثَ','فِي','السِّجْنِ','بِضْعَ','سِنِينَ'],3,...TAPZ,'« Il resta en prison quelques années. » Le mot au نَصْبٌ est بِضْعَ ; سِنِينَ le complète. السِّجْنِ suit une préposition.','«بِضْعَ» ظَرْفُ زَمَانٍ، وَ«سِنِينَ» مُضَافٌ إِلَيْهِ.'),
  T14('19:68',['ثُمَّ','لَنُحْضِرَنَّهُمْ','حَوْلَ','جَهَنَّمَ','جِثِيًّا'],2,...TAPZ,'« Puis Nous les ferons venir autour de l’Enfer, agenouillés. » Où ? Autour. جَهَنَّمَ, sans tanwîn, est au جَرٌّ avec une fatḥa.','«حَوْلَ» ظَرْفُ مَكَانٍ، وَ«جَهَنَّمَ» مُضَافٌ إِلَيْهِ.'),
  T14('81:26',['فَأَيْنَ','تَذْهَبُونَ'],0,...TAPZ,'« Où donc allez-vous ? » أَيْنَ, collé au فَـ, tient la place du lieu.','«أَيْنَ» اسْمُ اسْتِفْهَامٍ فِي مَحَلِّ نَصْبٍ، ظَرْفُ مَكَانٍ.'),
  S14('17:1',`Dans ${w14('أَسْرَىٰ بِعَبْدِهِ لَيْلًا')}, quelle question fait trouver ${w14('لَيْلًا')} ?`,'أَيُّ سُؤَالٍ جَوَابُهُ «لَيْلًا» فِي «أَسْرَىٰ بِعَبْدِهِ لَيْلًا»؟',
    [['مَتَى وَقَعَ الْفِعْلُ؟','quand l’action a-t-elle eu lieu ?',''],['أَيْنَ وَقَعَ الْفِعْلُ؟','où l’action a-t-elle eu lieu ?',''],['عَلَى مَنْ وَقَعَ الْفِعْلُ؟','sur qui l’action est-elle tombée ?','']],'« Où ? » mène au ظَرْفُ مَكَانٍ, « sur qui ? » au مَفْعُولٌ بِهِ.','«أَيْنَ؟» لِظَرْفِ الْمَكَانِ، وَ«عَلَى مَنْ؟» لِلْمَفْعُولِ بِهِ.'),
  S14('48:18',`Quelle est la formule de ${w14('الشَّجَرَةِ')} dans ${w14('تَحْتَ الشَّجَرَةِ')} ?`,'مَا إِعْرَابُ «الشَّجَرَةِ» فِي «تَحْتَ الشَّجَرَةِ»؟',
    [[phrase(MDF('kasra')),'',''],[phrase(LU('fatha')),'',''],[phrase(U('majr','jarr','kasra')),'','']],'Le ظَرْفٌ est تَحْتَ. L’arbre le complète. Et تَحْتَ est un nom, pas une préposition.','«تَحْتَ» اسْمٌ مُضَافٌ، وَلَيْسَ حَرْفَ جَرٍّ.'),
  S14('110:1',`Quelle est la formule de ${w14('إِذَا')} dans ${w14('إِذَا جَاءَ نَصْرُ اللَّهِ')} ?`,'مَا إِعْرَابُ «إِذَا» فِي «إِذَا جَاءَ نَصْرُ اللَّهِ»؟',
    [[phrase(ZX('suk')),'',''],[phrase(ZU('fathaq')),'',''],[phrase(Q('harf','suk')),'','']],'إِذَا, « quand », est un nom figé. Il a donc une place : celle du temps.','«إِذَا» اسْمٌ مَبْنِيٌّ، لَا حَرْفٌ.'),
  S14('3:39',`Pourquoi ${w14('الْمِحْرَابِ')} n’est-il pas مَفْعُولٌ فِيهِ dans ${w14('يُصَلِّي فِي الْمِحْرَابِ')} ?`,'لِمَاذَا لَا يُعْرَبُ «الْمِحْرَابِ» مَفْعُولًا فِيهِ فِي «يُصَلِّي فِي الْمِحْرَابِ»؟',
    [['سَبَقَهُ حَرْفُ جَرٍّ','une préposition le précède',''],['لَيْسَ اسْمَ مَكَانٍ','ce n’est pas un nom de lieu',''],['هُوَ مَفْعُولٌ بِهِ','c’est le complément du verbe','']],'« Il priait dans le sanctuaire. » C’est bien le lieu, mais فِي est écrit : le nom est au جَرٌّ.','«فِي» مَكْتُوبَةٌ، فَالِاسْمُ مَجْرُورٌ بِهَا.')
];
L14.ui.quiz = newQuiz(L14.Q.length);

/* ---------- 6. Fiche ---------- */
L14.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="card"><p style="margin:0">${T(`<b>${ar('الْمَفْعُولُ فِيهِ')}</b>, ou ${ar('ظَرْفٌ')} : le nom qui indique le temps ou le lieu de l’action. Il a le sens de ${ar('فِي')} sans que ce mot soit écrit. Il est toujours au ${ar('نَصْبٌ')} ; s’il est figé, on dit ${ar('فِي مَحَلِّ نَصْبٍ')}.`,'<b>الْمَفْعُولُ فِيهِ</b> أَوِ <b>الظَّرْفُ</b>: اسْمٌ يُبَيِّنُ زَمَانَ الْفِعْلِ أَوْ مَكَانَهُ، وَهُوَ بِمَعْنَى «فِي». وَحُكْمُهُ النَّصْبُ، فَإِنْ كَانَ مَبْنِيًّا فَهُوَ فِي مَحَلِّ نَصْبٍ.')}</p></div>
  <div class="tbl-wrap" style="margin-top:12px"><table>
    <thead><tr><th>${T('Sorte','النَّوْعُ')}</th><th>${T('Question','السُّؤَالُ')}</th><th>${T('Mots fréquents','أَشْهَرُ أَلْفَاظِهِ')}</th><th>${T('Exemple','الْمِثَالُ')}</th></tr></thead>
    <tbody>
      ${[['nak','ظَرْفُ الزَّمَانِ','quand ?','مَتَى؟','لَيْلًا، الْيَوْمَ، غَدًا، قَبْلَ، بَعْدَ، إِذَا، إِذْ، الْآنَ',['الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ','5:3']],['mar','ظَرْفُ الْمَكَانِ','où ?','أَيْنَ؟','فَوْقَ، تَحْتَ، أَمَامَ، خَلْفَ، وَرَاءَ، عِنْدَ، بَيْنَ، حَيْثُ',['يُبَايِعُونَكَ تَحْتَ الشَّجَرَةِ','48:18']]]
        .map(r=>`<tr class="${r[0]}"><td class="fam">${ar(r[1])}</td><td>${T(r[2],r[3])}</td><td>${ar(r[4])}</td><td>${ar(r[5][0])} <small>${AN(r[5][1])}</small></td></tr>`).join('')}
    </tbody>
  </table></div>
  <p class="step-label">${T('Comment montre-t-il son نَصْبٌ ?','عَلَامَةُ نَصْبِهِ')}</p>
  ${ROWS([['zah',['قَبْلَ طُلُوعِ الشَّمْسِ','50:39'],'الْفَتْحَةُ',{fr:'Le cas normal.',ar:'وَهِيَ الْأَصْلُ.'}],
          ['far',['حَوْلَيْنِ كَامِلَيْنِ','2:233'],'الْيَاءُ',{fr:'Un duel, ou سِنِينَ.',ar:'فِي الْمُثَنَّى وَ«سِنِينَ».'}],
          ['mab',['حَيْثُ أَتَىٰ','20:69'],'فِي مَحَلِّ نَصْبٍ',{fr:'Un mot figé : حَيْثُ, إِذَا, إِذْ, الْآنَ, أَيْنَ.',ar:'فِي الظُّرُوفِ الْمَبْنِيَّةِ.'}]])}
  <div class="note">${T(`Trois pièges. <b>1.</b> Un mot de temps n’est pas toujours un ${ar('ظَرْفٌ')} : dans ${ar('وَاتَّقُوا يَوْمًا')} (2:48), le jour est ce qu’on craint. <b>2.</b> Après une préposition écrite, le nom est au ${ar('جَرٌّ')} : ${ar('فِي لَيْلَةِ الْقَدْرِ')} (97:1). <b>3.</b> ${ar('تَحْتَ')} et ${ar('فَوْقَ')} sont des noms : le mot qui les suit est ${ar('مُضَافٌ إِلَيْهِ')}.`,
                         'اِنْتَبِهْ: <b>١.</b> لَيْسَ كُلُّ اسْمِ زَمَانٍ ظَرْفًا، فَـ«يَوْمًا» فِي «وَاتَّقُوا يَوْمًا» مَفْعُولٌ بِهِ. <b>٢.</b> إِذَا سَبَقَهُ حَرْفُ جَرٍّ فَهُوَ مَجْرُورٌ: «فِي لَيْلَةِ الْقَدْرِ». <b>٣.</b> «تَحْتَ» وَ«فَوْقَ» اسْمَانِ، وَمَا بَعْدَهُمَا مُضَافٌ إِلَيْهِ.')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Trouve l’action, puis demande quand et où : le nom qui répond sans préposition est au نَصْبٌ.',
        'اِبْحَثْ عَنِ الْفِعْلِ، ثُمَّ اسْأَلْ: مَتَى وَقَعَ؟ وَأَيْنَ وَقَعَ؟ فَالِاسْمُ الَّذِي يُجِيبُ بِلَا حَرْفِ جَرٍّ مَفْعُولٌ فِيهِ مَنْصُوبٌ.')}
  </div>
  ${finishBlock(L14)}
  ${nextBlock(14)}`;

registerLesson(L14);
})();
