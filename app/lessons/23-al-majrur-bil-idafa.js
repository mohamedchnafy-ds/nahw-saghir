/* lessons/23-al-majrur-bil-idafa.js
   Leçon 23 — الْمَجْرُورُ بِالْإِضَافَةِ (livre p. 30 · PDF p. 53, moitié haute)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre donne : la définition, les deux noms et leurs états, les trois particules sous-entendues, et la chute
   du tanwîn et des deux ن. Les signes du جَرٌّ, les chaînes, les trois places du pronom, la chute de أَلْ, les mots
   toujours annexés, la comparaison avec l'adjectif et l'exception de 22:35 sont des ajouts, signalés à l'élève. */
(function(){
const L23 = { id:'l23', idx:22, title:{fr:'Deux noms en un', ar:'الْمَجْرُورُ بِالْإِضَافَةِ'}, titleAr:'الْمَجْرُورُ بِالْإِضَافَةِ',
  labName:{fr:'Annexer', ar:'الْمُخْتَبَرُ'},
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{m:0, k:0, w:0, x:0, n:0, bad:null, sk:{}, st:{}, la:{}} } };
const {Q, U, X, phrase, line, CARDS} = IRAB;

/* Raccourcis. V verbe ; FX son sujet (pronom) ; MX son complément (pronom) ; A : premier nom d'une annexion, avec son rôle ;
   MDF, MDX : second nom (déclinable, figé) ; MU ajoute « et il est lui-même annexé » ; MJ, PR : nom, pronom après une particule ;
   J : particule du جَرٌّ ; H : autre particule ; NT adjectif ; O : tout autre mot. */
const as = (c, o) => Object.assign({}, o, {c});
const V = o => as('fiil', o);
const FX = b => as('fail', X('fail','raf',b)), MX = b => as('mafb', X('maf','nasb',b));
const A = o => as('mdfa', o);
const MDF = g => as('mdfi', U('mdf','jarr',g)), MDX = b => as('mdfi', X('mdf','jarr',b));
const MU = o => Object.assign({}, o, {mu:1});
const MJ = g => as('zmaj', U('majr','jarr',g)), PR = b => as('jpr', X('pron','jarr',b));
const J = b => as('hj', Q('harf', b)), NT = g => as('nat', U('nat','jarr',g));
const O = o => as('reste', o), H = b => O(Q('harf', b));

/* ---------- 1. Carte ---------- */
L23.schema = {
  h1:{fr:'La carte : l’annexion', ar:'الْخَرِيطَةُ: الْإِضَافَةُ'},
  prof:{fr:'« La Nuit du Destin » : deux noms, mais une seule nuit. C’est l’<b>annexion</b>, la seconde raison d’être au جَرٌّ. L’arabe n’a pas besoin du mot « de ».',
        ar:'«لَيْلَةُ الْقَدْرِ»: اسْمَانِ، وَاللَّيْلَةُ وَاحِدَةٌ. هَذِهِ هِيَ <b>الْإِضَافَةُ</b>، وَهِيَ السَّبَبُ الثَّانِي لِلْجَرِّ.'}
};
L23.tree = N('الْإِضَافَةُ','l’annexion','jarr',I('Deux noms accolés qui, ensemble, désignent une seule chose.','اسْمَانِ يَجْتَمِعَانِ لِلدَّلَالَةِ عَلَى شَيْءٍ وَاحِدٍ.'),null,[
  N('الْمُضَافُ','le premier nom','nak',I('Il n’a pas d’état fixe : il prend celui de sa place dans la phrase.','يُعْرَبُ بِحَسَبِ مَوْقِعِهِ فِي الْجُمْلَةِ.'),null,[
    N('مَرْفُوعٌ','au رَفْعٌ','raf',I('Ici, il est sujet du verbe.','هُوَ هُنَا فَاعِلٌ.'),[['جَاءَ نَصْرُ اللَّهِ','110:1']]),
    N('مَنْصُوبٌ','au نَصْبٌ','nasb',I('Ici, il est complément du verbe.','هُوَ هُنَا مَفْعُولٌ بِهِ.'),[['رَبَّ هَٰذَا الْبَيْتِ','106:3']]),
    N('مَجْرُورٌ','au جَرٌّ','jarr',I('Ici, une particule le commande.','هُوَ هُنَا مَجْرُورٌ بِحَرْفِ الْجَرِّ.'),[['فِي دِينِ اللَّهِ','110:2']])
  ]),
  N('الْمُضَافُ إِلَيْهِ','le second nom','jarr',I('Lui ne change jamais d’état : toujours le جَرٌّ.','حُكْمُهُ الْجَرُّ دَائِمًا.'),null,[
    N('مُعْرَبٌ','déclinable : مَجْرُورٌ','zah',I('On voit ou on suppose son signe : kasra, ي ou fatḥa.','مَجْرُورٌ بِالْكَسْرَةِ أَوِ الْيَاءِ أَوِ الْفَتْحَةِ.'),[['يَوْمِ الدِّينِ','1:4']]),
    N('مَبْنِيٌّ','figé : en place de جَرٌّ','mab',I('Un pronom, هَٰذَا, الَّذِينَ… : sa fin ne bouge pas.','الضَّمِيرُ وَاسْمُ الْإِشَارَةِ وَالِاسْمُ الْمَوْصُولُ: فِي مَحَلِّ جَرٍّ.'),[['صِرَاطَ الَّذِينَ','1:7']])
  ]),
  N('مَعَانِي الْإِضَافَةِ','le lien caché','harf',I('Entre les deux noms, on sous-entend une particule du جَرٌّ.','الْإِضَافَةُ عَلَى مَعْنَى حَرْفِ جَرٍّ.'),null,[
    N('اللَّامُ','à, pour : le plus fréquent',null,I('Appartenance ou lien : la chamelle qui est à Allah.','لِلْمِلْكِ أَوِ الِاخْتِصَاصِ، وَهِيَ الْأَكْثَرُ.'),[['نَاقَةَ اللَّهِ','91:13']]),
    N('مِنْ','en : la matière',null,I('Des vêtements faits de soie.','الْمُضَافُ إِلَيْهِ جِنْسٌ لِلْمُضَافِ.'),[['ثِيَابُ سُنْدُسٍ','76:21']]),
    N('فِي','dans, pendant',null,I('Une ruse pendant la nuit : le second nom dit quand ou où.','الْمُضَافُ إِلَيْهِ ظَرْفٌ لِلْمُضَافِ.'),[['مَكْرُ اللَّيْلِ','34:33']])
  ]),
  N('مَا يُحْذَفُ','ce qui tombe du premier nom','far',I('Le premier nom s’allège pour se lier au second.','يُحْذَفُ مِنَ الْمُضَافِ التَّنْوِينُ أَوِ النُّونُ.'),null,[
    N('التَّنْوِينُ','le tanwîn',null,I('قَوْلٌ devient قَوْلُ.','«قَوْلٌ» ← «قَوْلُ».'),[['لَقَوْلُ رَسُولٍ','81:19']]),
    N('نُونُ الْمُثَنَّى','le ن du duel',null,I('يَدَانِ devient يَدَا.','«يَدَانِ» ← «يَدَا».'),[['يَدَا أَبِي لَهَبٍ','111:1']]),
    N('نُونُ الْجَمْعِ','le ن du pluriel',null,I('مُرْسِلُونَ devient مُرْسِلُو.','«مُرْسِلُونَ» ← «مُرْسِلُو».'),[['مُرْسِلُو النَّاقَةِ','54:27']])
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
const MD = 'مُضَافٌ', MDI = 'مُضَافٌ إِلَيْهِ';
L23.prof = [
  () => `${K2()}
    <h1>${T('Deux noms, une seule chose','اسْمَانِ لِشَيْءٍ وَاحِدٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('En français, on glisse « de » entre deux noms : la nuit <b>du</b> Destin. En arabe, rien : on colle les deux noms, et c’est la <b>fin</b> du second qui dit « de ».','نَضُمُّ اسْمًا إِلَى اسْمٍ، فَيَدُلَّانِ مَعًا عَلَى شَيْءٍ وَاحِدٍ. وَهَذِهِ هِيَ <b>الْإِضَافَةُ</b>.')}</p>
    </div>
    ${SENT([['لَيْلَةُ','97:3','nak',MD],['الْقَدْرِ','97:3','jarr',MDI],['خَيْرٌ مِنْ أَلْفِ شَهْرٍ','97:3','oth','بَقِيَّةُ الْجُمْلَةِ']],'La Nuit du Destin vaut mieux que mille mois.')}
    <div class="card" style="margin-top:12px"><p style="margin:0 0 8px">${T(`<b>Le premier nom</b> s’appelle ${ar('مُضَافٌ')}, « annexé ». C’est de lui qu’on parle : une nuit.`,'<b>الْأَوَّلُ</b> يُسَمَّى مُضَافًا، وَهُوَ الْمَقْصُودُ بِالْكَلَامِ.')}</p>
      <p style="margin:0">${T(`<b>Le second nom</b> s’appelle ${ar('مُضَافٌ إِلَيْهِ')}, « celui à qui l’on annexe ». Il dit laquelle : celle du Destin.`,'<b>وَالثَّانِي</b> يُسَمَّى مُضَافًا إِلَيْهِ، وَهُوَ يُبَيِّنُ الْأَوَّلَ.')}</p></div>
    <div class="note">${T('Dans la même phrase, une autre annexion se cache : أَلْفِ شَهْرٍ, « un millier de mois ».','وَفِي الْآيَةِ إِضَافَةٌ أُخْرَى: «أَلْفِ شَهْرٍ».')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Le premier nom suit sa place','الْمُضَافُ بِحَسَبِ مَوْقِعِهِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Ne cherche pas l’état du premier nom dans l’annexion. Demande-toi : que fait-il dans la phrase ? Regarde رَسُول dans trois versets.','لَا يُعْرَفُ حُكْمُ الْمُضَافِ مِنَ الْإِضَافَةِ، بَلْ مِنْ مَوْقِعِهِ. اُنْظُرْ إِلَى «رَسُول» فِي ثَلَاثِ آيَاتٍ.')}</p>
    </div>
    ${ROWS([['raf',['أَنِّي رَسُولُ اللَّهِ إِلَيْكُمْ','61:5'],'مَرْفُوعٌ',{fr:'« … que je suis le Messager d’Allah envers vous. » Ce qu’on dit du nom de أَنَّ : ḍamma.',ar:'خَبَرُ «أَنَّ».'}],
            ['nasb',['يُؤْذُونَ رَسُولَ اللَّهِ','9:61'],'مَنْصُوبٌ',{fr:'« Ils font du tort au Messager d’Allah. » Complément du verbe : fatḥa.',ar:'مَفْعُولٌ بِهِ.'}],
            ['jarr',['عِنْدَ رَسُولِ اللَّهِ','49:3'],'مَجْرُورٌ',{fr:'« … auprès du Messager d’Allah. » Il est lui-même annexé à عِنْدَ : kasra.',ar:'مُضَافٌ إِلَى «عِنْدَ».'}]])}
    <div class="note">${T('Et le second nom ? Les trois fois, c’est اللَّهِ, avec une kasra. Le premier bouge, le second non.','وَأَمَّا الثَّانِي فَهُوَ «اللَّهِ» بِالْكَسْرَةِ فِي الْآيَاتِ الثَّلَاثِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Le second nom : toujours le جَرٌّ','الْمُضَافُ إِلَيْهِ مَجْرُورٌ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Toujours le جَرٌّ, mais pas toujours une kasra. Tu retrouves les signes des leçons 5 et 22.','هُوَ مَجْرُورٌ دَائِمًا، وَتَخْتَلِفُ عَلَامَتُهُ كَمَا عَرَفْتَ.')}</p>
    </div>
    ${ROWS([['zah',['عِلْمَ الْيَقِينِ','102:5'],'الْكَسْرَةُ',{fr:'« La science de la certitude. » Ce ـِينِ n’est pas un pluriel : يَقِينٌ est un singulier.',ar:'«الْيَقِينِ» مُفْرَدٌ.'}],
            ['muq',['كَلِمَةَ التَّقْوَىٰ','48:26'],'الْكَسْرَةُ الْمُقَدَّرَةُ',{fr:'« La parole de la piété. » L’alif final cache la kasra.',ar:'اسْمٌ مَقْصُورٌ.'}],
            ['far',['أَجْرَ الْمُحْسِنِينَ','9:120'],'الْيَاءُ',{fr:'« La récompense de ceux qui font le bien. » Un vrai pluriel en ـُونَ.',ar:'جَمْعُ مُذَكَّرٍ سَالِمٌ.'}],
            ['far',['وَجْهُ أَبِيكُمْ','12:9'],'الْيَاءُ',{fr:'« Le visage de votre père. » L’un des cinq noms.',ar:'مِنَ الْأَسْمَاءِ الْخَمْسَةِ.'}],
            ['far',['يَا أُخْتَ هَارُونَ','19:28'],'الْفَتْحَةُ',{fr:'« Ô sœur d’Aaron ! » Un nom sans tanwîn : la fatḥa remplace la kasra.',ar:'مَمْنُوعٌ مِنَ الصَّرْفِ.'}]])}
    <div class="note">${T('Le livre donne la règle ; le détail des signes la complète.','وَتَفْصِيلُ الْعَلَامَاتِ زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Et si le second est figé ?','إِذَا كَانَ الْمُضَافُ إِلَيْهِ مَبْنِيًّا')}</h1>
    <div class="prof">${PROF()}
      <p>${T('« Ton Seigneur », « leur livre » : un <b>pronom collé à un nom</b> est toujours le second nom d’une annexion. Il est figé, donc « en place de جَرٌّ ». Voici deux ـكَ dans un même verset.','كُلُّ ضَمِيرٍ <b>اتَّصَلَ بِاسْمٍ</b> فَهُوَ مُضَافٌ إِلَيْهِ فِي مَحَلِّ جَرٍّ. وَفِي هَذِهِ الْآيَةِ كَافَانِ.')}</p>
    </div>
    ${SENT([['مَا','93:3','oth','نَفْيٌ'],['وَدَّعَكَ','93:3','fiil','فِعْلٌ + مَفْعُولٌ بِهِ'],['رَبُّكَ','93:3','jarr','مُضَافٌ + مُضَافٌ إِلَيْهِ']],'Ton Seigneur ne t’a pas abandonné…')}
    ${CARDS([['وَدَّعَكَ','93:3',MX('fat')],['رَبُّكَ','93:3',MDX('fat')]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T('<b>À quoi le pronom est-il collé ?</b> À un <b>nom</b> : annexion. À un <b>verbe</b> : complément, comme dans وَدَّعَكَ. À une <b>particule</b> du جَرٌّ : leçon 22, comme dans لَكَ.','<b>بِمَ اتَّصَلَ الضَّمِيرُ؟</b> بِالِاسْمِ: مُضَافٌ إِلَيْهِ. بِالْفِعْلِ، كَـ«وَدَّعَكَ»: مَفْعُولٌ بِهِ. بِحَرْفِ الْجَرِّ، كَـ«لَكَ»: مَجْرُورٌ بِالْحَرْفِ.')}</p></div>
    <div class="note">${T('Ces trois places complètent le livre. D’autres mots figés suivent la même règle : صِرَاطَ الَّذِينَ (1:7), رَبَّ هَٰذَا الْبَيْتِ (106:3).','وَهَذَا التَّفْصِيلُ زِيَادَةٌ عَلَى الْكِتَابِ. وَمِثْلُ الضَّمِيرِ «الَّذِينَ» فِي «صِرَاطَ الَّذِينَ» وَ«هَٰذَا» فِي «رَبَّ هَٰذَا الْبَيْتِ».')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Le premier nom s’allège','مَا يُحْذَفُ مِنَ الْمُضَافِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Le tanwîn et le ن final ferment un mot. Or le premier nom doit rester ouvert, puisqu’un autre le complète. Alors ils <b>tombent</b>.','التَّنْوِينُ وَالنُّونُ عَلَامَةُ تَمَامِ الِاسْمِ، وَالْمُضَافُ لَا يَتِمُّ إِلَّا بِمَا بَعْدَهُ، فَـ<b>يُحْذَفَانِ</b>.')}</p>
    </div>
    ${ROWS([['mar',['سَكْرَةُ الْمَوْتِ','50:19'],'سَكْرَةٌ ← سَكْرَةُ',{fr:'« L’agonie de la mort. » Le tanwîn tombe, la ḍamma reste.',ar:'حُذِفَ التَّنْوِينُ.'}],
            ['far',['تَبَّتْ يَدَا أَبِي لَهَبٍ','111:1'],'يَدَانِ ← يَدَا',{fr:'« Que périssent les deux mains d’Abû Lahab ! » Le ن du duel tombe, l’alif du رَفْعٌ reste.',ar:'حُذِفَتْ نُونُ الْمُثَنَّى.'}],
            ['nak',['إِنَّا مُرْسِلُو النَّاقَةِ','54:27'],'مُرْسِلُونَ ← مُرْسِلُو',{fr:'« Nous allons envoyer la chamelle. » Le ن du pluriel tombe, le و du رَفْعٌ reste.',ar:'حُذِفَتْ نُونُ الْجَمْعِ.'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`<b>Et ${ar('أَلْ')} ?</b> Le premier nom ne le prend pas non plus : on dit ${ar('كِتَابُ الطَّالِبِ')}, « le livre de l’étudiant », et jamais ${ar('الْكِتَابُ الطَّالِبِ')}. C’est le second nom qui le rend défini (leçon 2).`,'<b>وَلَا تَدْخُلُ «أَلْ»</b> عَلَى الْمُضَافِ، فَنَقُولُ: «كِتَابُ الطَّالِبِ»، وَهُوَ مَعْرِفَةٌ بِالْإِضَافَةِ (الدَّرْسُ الثَّانِي).')}</p></div>
    <div class="note">${T(`<b>Pour aller plus loin.</b> Une exception : un nom d’agent au pluriel peut garder ${ar('أَلْ')}, comme dans ${ar('وَالْمُقِيمِي الصَّلَاةِ')} (22:35), « ceux qui accomplissent la prière ». Son ن est bien tombé. Cet encadré et le précédent complètent le livre.`,'<b>لِلِاسْتِزَادَةِ:</b> قَدْ تَجْتَمِعُ «أَلْ» وَالْإِضَافَةُ فِي مِثْلِ «وَالْمُقِيمِي الصَّلَاةِ» (الْحَجّ ٣٥)، لِأَنَّ الْمُضَافَ وَصْفٌ مَجْمُوعٌ. وَهَذَا وَمَا قَبْلَهُ زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Le petit mot caché','مَعَانِي الْإِضَافَةِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Entre les deux noms, on peut deviner une particule du جَرٌّ. Essaie d’abord مِنْ et فِي. Si aucune des deux ne s’impose, c’est لِـ.','تَكُونُ الْإِضَافَةُ عَلَى مَعْنَى «مِنْ» أَوْ «فِي»، فَإِنْ لَمْ يَتَعَيَّنْ أَحَدُهُمَا فَهِيَ عَلَى مَعْنَى اللَّامِ.')}</p>
    </div>
    ${ROWS([['jarr',['نَاقَةَ اللَّهِ','91:13'],'لِـ',{fr:'« La chamelle d’Allah » : elle est <b>à</b> Lui. Le lien le plus courant.',ar:'نَاقَةٌ لِلَّهِ، وَهَذَا هُوَ الْأَكْثَرُ.'}],
            ['nak',['ثِيَابُ سُنْدُسٍ','76:21'],'مِنْ',{fr:'« Des vêtements de soie fine » : faits <b>en</b> soie. Le second nom dit la matière.',ar:'ثِيَابٌ مِنْ سُنْدُسٍ: الثَّانِي جِنْسٌ لِلْأَوَّلِ.'}],
            ['mar',['مَكْرُ اللَّيْلِ وَالنَّهَارِ','34:33'],'فِي',{fr:'« Une ruse de nuit et de jour » : <b>pendant</b> la nuit et le jour. Le second nom dit quand, ou où.',ar:'مَكْرٌ فِي اللَّيْلِ وَالنَّهَارِ: الثَّانِي ظَرْفٌ لِلْأَوَّلِ.'}]])}
    <div class="note">${T('Cette particule reste dans le sens : on ne l’écrit pas, et on dit toujours « مُضَافٌ إِلَيْهِ » dans l’analyse. Tous les grammairiens n’acceptent pas le sens فِي : certains ramènent ces exemples à لِـ.','هَذَا الْحَرْفُ مَعْنًى مُقَدَّرٌ لَا يُنْطَقُ، وَالْإِعْرَابُ: «مُضَافٌ إِلَيْهِ». وَلَمْ يُثْبِتْ بَعْضُ النَّحْوِيِّينَ مَعْنَى «فِي».')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Des noms en chaîne','سِلْسِلَةُ الْإِضَافَاتِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('« Maître du Jour de la Rétribution » : trois noms. Celui du milieu a deux casquettes. Second nom pour ce qui précède, premier nom pour ce qui suit !','قَدْ يَكُونُ الِاسْمُ الْوَاحِدُ مُضَافًا إِلَيْهِ لِمَا قَبْلَهُ، وَمُضَافًا إِلَى مَا بَعْدَهُ.')}</p>
    </div>
    ${SENT([['مَالِكِ','1:4','nak',MD],['يَوْمِ','1:4','far','مُضَافٌ إِلَيْهِ + مُضَافٌ'],['الدِّينِ','1:4','jarr',MDI]],'Maître du Jour de la Rétribution.')}
    ${ROWS([['jarr',['ذِكْرُ رَحْمَتِ رَبِّكَ','19:2'],'٤ أَسْمَاءٍ',{fr:'« Rappel de la miséricorde de ton Seigneur. » Quatre noms, en comptant ـكَ : seul le premier échappe au جَرٌّ.',ar:'ذِكْرُ + رَحْمَتِ + رَبِّ + كَ.'}]])}
    <p class="step-label">${T('Des mots presque toujours annexés','أَسْمَاءٌ تَكْثُرُ إِضَافَتُهَا')}</p>
    ${ROWS([['mar',['كُلُّ نَفْسٍ','3:185'],'كُلّ، بَعْض',{fr:'« Toute âme », mot à mot « la totalité d’une âme ».',ar:'«نَفْسٍ» مُضَافٌ إِلَيْهِ.'}],
            ['mar',['ذُو الْعَرْشِ','85:15'],'ذُو، أُولُو',{fr:'« Le Possesseur du Trône. »',ar:'«الْعَرْشِ» مُضَافٌ إِلَيْهِ.'}],
            ['mar',['عِنْدَ رَسُولِ اللَّهِ','49:3'],'عِنْدَ، بَيْنَ، قَبْلَ',{fr:'« Auprès du Messager d’Allah. » Les mots de temps et de lieu de la leçon 14.',ar:'الظَّرْفُ مُضَافٌ، وَمَا بَعْدَهُ مُضَافٌ إِلَيْهِ.'}]])}
    <div class="note">${T('Cet écran complète le livre.','وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Annexion ou adjectif ? La méthode','إِضَافَةٌ أَمْ نَعْتٌ؟')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Deux noms qui se suivent ne sont pas toujours annexés. Ici, رَسُولٍ complète قَوْلُ, mais كَرِيمٍ <b>décrit</b> رَسُولٍ. Le messager et le noble, c’est la même personne.','لَيْسَ كُلُّ اسْمَيْنِ مُتَتَابِعَيْنِ إِضَافَةً، فَـ«كَرِيمٍ» <b>وَصْفٌ</b> لِـ«رَسُولٍ».')}</p>
    </div>
    ${SENT([['إِنَّهُ','81:19','oth','إِنَّ وَاسْمُهَا'],['لَقَوْلُ','81:19','nak',MD],['رَسُولٍ','81:19','jarr',MDI],['كَرِيمٍ','81:19','mar','نَعْتٌ']],'C’est la parole d’un noble messager.')}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T('<b>Le test.</b> Tu peux glisser « de » entre les deux ? Annexion : la parole <b>d’</b>un messager. Tu peux dire « qui est » ? Adjectif : un messager <b>qui est</b> noble.','<b>الِاخْتِبَارُ:</b> النَّعْتُ يَصِفُ مَا قَبْلَهُ وَيَتْبَعُهُ فِي إِعْرَابِهِ وَتَنْوِينِهِ، وَالْمُضَافُ لَا يُنَوَّنُ.')}</p></div>
    <div class="card" style="margin-top:12px">
      <p style="margin:0 0 8px">${T('<b>1. Repère le couple.</b> Un nom sans tanwîn, sans ن et sans أَلْ, suivi d’un autre nom ou d’un pronom.','<b>١. عَيِّنِ الِاسْمَيْنِ</b>: أَوَّلُهُمَا بِلَا تَنْوِينٍ وَلَا نُونٍ وَلَا «أَلْ».')}</p>
      <p style="margin:0 0 8px">${T('<b>2. Analyse le premier</b> d’après sa place dans la phrase.','<b>٢. أَعْرِبِ الْأَوَّلَ</b> بِحَسَبِ مَوْقِعِهِ.')}</p>
      <p style="margin:0">${T('<b>3. Mets le second au جَرٌّ</b> et cherche son signe. S’il est figé : « en place de جَرٌّ ».','<b>٣. الثَّانِي مَجْرُورٌ</b>، أَوْ فِي مَحَلِّ جَرٍّ إِنْ كَانَ مَبْنِيًّا.')}</p>
    </div>
    <div class="note">${T('L’adjectif aura sa propre leçon : la prochaine. Le test complète le livre.','وَالنَّعْتُ مَوْضُوعُ الدَّرْسِ التَّالِي. وَالِاخْتِبَارُ زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`
];

/* ---------- 3. Laboratoire ----------
   Atelier 1 (phrases d'école) : pre, post = reste de la phrase ; base = les deux noms avant l'annexion ;
     a, b = formes du premier et du second nom (la juste d'abord) ; f = ce qui est tombé ; s = signe du second.
   Atelier 2 : h = place du second nom ; s = son signe.
   Atelier 3 : h = place du premier nom ; s = ce qui est tombé ; e = son état. */
const BUILD = [
  {go:['Le livre de Zayd est neuf.','كِتَابٌ لِزَيْدٍ، وَهُوَ جَدِيدٌ'], pre:'', base:['كِتَابٌ','زَيْدٌ'], post:'جَدِيدٌ', a:['كِتَابُ','كِتَابٌ','الْكِتَابُ'], b:['زَيْدٍ','زَيْدٌ','زَيْدًا'], f:'gtan', s:'jkas', fr:'كِتَابُ ouvre la phrase : ḍamma, mais sans tanwîn. زَيْدٍ garde le sien : après lui, plus rien à compléter.', arr:'«كِتَابُ» مُبْتَدَأٌ، وَهُوَ مُضَافٌ، وَ«زَيْدٍ» مُضَافٌ إِلَيْهِ.'},
  {go:['La porte de la maison est ouverte.','بَابٌ لِلْبَيْتِ، وَهُوَ مَفْتُوحٌ'], pre:'', base:['بَابٌ','الْبَيْتُ'], post:'مَفْتُوحٌ', a:['بَابُ','الْبَابُ','بَابٌ'], b:['الْبَيْتِ','الْبَيْتُ','الْبَيْتَ'], f:'gtan', s:'jkas', fr:'« La » porte, et pourtant pas de أَلْ sur بَابُ : c’est الْبَيْتِ qui le rend défini.', arr:'لَا تَدْخُلُ «أَلْ» عَلَى «بَابُ»، فَهُوَ مَعْرِفَةٌ بِالْإِضَافَةِ.'},
  {go:['Les deux amis de Khâlid sont venus.','صَدِيقَانِ لِخَالِدٍ جَاءَا'], pre:'جَاءَ', base:['صَدِيقَانِ','خَالِدٌ'], post:'', a:['صَدِيقَا','صَدِيقَانِ','صَدِيقَيْ'], b:['خَالِدٍ','خَالِدٌ','خَالِدًا'], f:'gnmu', s:'jkas', fr:'Sujet du verbe : l’alif du duel reste, son ن tombe.', arr:'«صَدِيقَا» فَاعِلٌ مَرْفُوعٌ بِالْأَلِفِ، وَحُذِفَتِ النُّونُ لِلْإِضَافَةِ.'},
  {go:['Les ingénieurs de l’entreprise sont arrivés.','مُهَنْدِسُونَ لِلشَّرِكَةِ وَصَلُوا'], pre:'وَصَلَ', base:['مُهَنْدِسُونَ','الشَّرِكَةُ'], post:'', a:['مُهَنْدِسُو','مُهَنْدِسُونَ','مُهَنْدِسِي'], b:['الشَّرِكَةِ','الشَّرِكَةُ','الشَّرِكَةَ'], f:'gnjm', s:'jkas', fr:'Sujet du verbe : le و reste, le ن du pluriel tombe.', arr:'«مُهَنْدِسُو» فَاعِلٌ مَرْفُوعٌ بِالْوَاوِ، وَحُذِفَتِ النُّونُ لِلْإِضَافَةِ.'},
  {go:['J’ai lu les deux livres de Maryam.','كِتَابَانِ لِمَرْيَمَ قَرَأْتُهُمَا'], pre:'قَرَأْتُ', base:['كِتَابَانِ','مَرْيَمُ'], post:'', a:['كِتَابَيْ','كِتَابَيْنِ','كِتَابَا'], b:['مَرْيَمَ','مَرْيَمِ','مَرْيَمُ'], f:'gnmu', s:'jfat', fr:'Complément du verbe : le duel passe au ي, et son ن tombe. مَرْيَمُ n’a jamais de tanwîn : fatḥa.', arr:'«كِتَابَيْ» مَفْعُولٌ بِهِ مَنْصُوبٌ بِالْيَاءِ، وَ«مَرْيَمَ» مَمْنُوعٌ مِنَ الصَّرْفِ.'},
  {go:['J’ai salué les voyageurs du train.','مُسَافِرُونَ فِي الْقِطَارِ سَلَّمْتُ عَلَيْهِمْ'], pre:'سَلَّمْتُ عَلَى', base:['مُسَافِرُونَ','الْقِطَارُ'], post:'', a:['مُسَافِرِي','مُسَافِرِينَ','مُسَافِرُو'], b:['الْقِطَارِ','الْقِطَارُ','الْقِطَارَ'], f:'gnjm', s:'jkas', fr:'Après عَلَى, le pluriel passe au ي, puis son ن tombe.', arr:'«مُسَافِرِي» مَجْرُورٌ بِـ«عَلَى» وَعَلَامَةُ جَرِّهِ الْيَاءُ، وَحُذِفَتِ النُّونُ.'},
  {go:['J’ai visité la maison de ton frère.','بَيْتٌ لِأَخِيكَ زُرْتُهُ'], pre:'زُرْتُ', base:['بَيْتٌ','أَخُوكَ'], post:'', a:['بَيْتَ','بَيْتًا','بَيْتُ'], b:['أَخِيكَ','أَخُوكَ','أَخَاكَ'], f:'gtan', s:'jya', fr:'Complément du verbe : fatḥa, sans tanwîn. أَخٌ est l’un des cinq noms : ي au جَرٌّ.', arr:'«بَيْتَ» مَفْعُولٌ بِهِ، وَ«أَخِي» مِنَ الْأَسْمَاءِ الْخَمْسَةِ.'},
  {go:['J’ai entendu la voix des muezzins.','صَوْتٌ لِلْمُؤَذِّنِينَ سَمِعْتُهُ'], pre:'سَمِعْتُ', base:['صَوْتٌ','الْمُؤَذِّنُونَ'], post:'', a:['صَوْتَ','صَوْتًا','الصَّوْتَ'], b:['الْمُؤَذِّنِينَ','الْمُؤَذِّنُونَ','الْمُؤَذِّنِي'], f:'gtan', s:'jya', fr:'Le second nom garde son ن : seul le premier s’allège.', arr:'«الْمُؤَذِّنِينَ» مَجْرُورٌ بِالْيَاءِ، وَبَقِيَتْ نُونُهُ لِأَنَّهُ لَيْسَ مُضَافًا.'},
  {go:['Les gens de La Mecque sont généreux.','أَهْلٌ لِمَكَّةَ، وَهُمْ كِرَامٌ'], pre:'', base:['أَهْلٌ','مَكَّةُ'], post:'كِرَامٌ', a:['أَهْلُ','أَهْلٌ','الْأَهْلُ'], b:['مَكَّةَ','مَكَّةِ','مَكَّةُ'], f:'gtan', s:'jfat', fr:'مَكَّةُ n’a jamais de tanwîn : la fatḥa remplace la kasra.', arr:'«مَكَّةَ» مَمْنُوعٌ مِنَ الصَّرْفِ، يُجَرُّ بِالْفَتْحَةِ.'}
];
const LAB = [
  {k:'tap', ref:'97:2', words:['وَمَا','أَدْرَاكَ','مَا','لَيْلَةُ','الْقَدْرِ'], h:4, s:'jkas', fr:'« Et qu’est-ce qui te dira ce qu’est la Nuit du Destin ? » لَيْلَةُ est le premier nom, الْقَدْرِ le second.', arr:'«لَيْلَةُ» مُضَافٌ، وَ«الْقَدْرِ» مُضَافٌ إِلَيْهِ.'},
  {k:'tap', ref:'19:28', words:['يَا','أُخْتَ','هَارُونَ'], h:2, s:'jfat', fr:'« Ô sœur d’Aaron ! » Un nom propre sans tanwîn : fatḥa.', arr:'مَمْنُوعٌ مِنَ الصَّرْفِ.'},
  {k:'tap', ref:'1:7', words:['صِرَاطَ','الَّذِينَ','أَنْعَمْتَ','عَلَيْهِمْ'], h:1, s:'jmab', fr:'« Le chemin de ceux que Tu as comblés. » الَّذِينَ ne change jamais de fin.', arr:'اسْمٌ مَوْصُولٌ مَبْنِيٌّ فِي مَحَلِّ جَرٍّ.'},
  {k:'tap', ref:'9:120', words:['إِنَّ','اللَّهَ','لَا','يُضِيعُ','أَجْرَ','الْمُحْسِنِينَ'], h:5, s:'jya', fr:'« Allah ne laisse pas perdre la récompense de ceux qui font le bien. » Pluriel en ـُونَ : ي.', arr:'جَمْعُ مُذَكَّرٍ سَالِمٌ مَجْرُورٌ بِالْيَاءِ.'},
  {k:'tap', ref:'48:26', words:['وَأَلْزَمَهُمْ','كَلِمَةَ','التَّقْوَىٰ'], h:2, s:'jksq', fr:'« Il les attacha à la parole de la piété. » L’alif final cache la kasra. Le هُمْ, lui, est collé à un verbe : complément.', arr:'اسْمٌ مَقْصُورٌ، فَالْكَسْرَةُ مُقَدَّرَةٌ.'},
  {k:'tap', ref:'12:9', words:['يَخْلُ','لَكُمْ','وَجْهُ','أَبِيكُمْ'], h:3, s:'jya', fr:'« Le visage de votre père sera tout à vous. » أَبِي est l’un des cinq noms. Et كُمْ est à son tour annexé à lui.', arr:'«أَبِي» مِنَ الْأَسْمَاءِ الْخَمْسَةِ، وَ«كُمْ» مُضَافٌ إِلَيْهِ أَيْضًا.'},
  {k:'tap', ref:'18:60', words:['حَتَّىٰ','أَبْلُغَ','مَجْمَعَ','الْبَحْرَيْنِ'], h:3, s:'jya', fr:'« … jusqu’à ce que j’atteigne le confluent des deux mers. » Un duel : بَحْرَانِ devient بَحْرَيْنِ.', arr:'مُثَنًّى مَجْرُورٌ بِالْيَاءِ.'},
  {k:'tap', ref:'81:19', words:['إِنَّهُ','لَقَوْلُ','رَسُولٍ','كَرِيمٍ'], h:2, s:'jkas', fr:'« C’est la parole d’un noble messager. » La parole « de » qui ? رَسُولٍ. Et كَرِيمٍ le décrit.', arr:'«رَسُولٍ» مُضَافٌ إِلَيْهِ، وَ«كَرِيمٍ» نَعْتٌ.'},
  {k:'tap', ref:'2:49', words:['نَجَّيْنَاكُمْ','مِنْ','آلِ','فِرْعَوْنَ'], h:3, s:'jfat', fr:'« Nous vous avons sauvés des gens de Pharaon. » مِنْ commande آلِ ; فِرْعَوْنَ est le second nom, sans tanwîn : fatḥa.', arr:'«آلِ» مَجْرُورٌ بِـ«مِنْ»، وَ«فِرْعَوْنَ» مُضَافٌ إِلَيْهِ مَمْنُوعٌ مِنَ الصَّرْفِ.'}
];
const FALL = [
  {k:'tap', ref:'110:1', words:['إِذَا','جَاءَ','نَصْرُ','اللَّهِ'], h:2, s:'gtan', e:'raf', fr:'« Quand vient le secours d’Allah… » نَصْرٌ sans son tanwîn. Il est le sujet de جَاءَ.', arr:'فَاعِلٌ مَرْفُوعٌ، حُذِفَ تَنْوِينُهُ.'},
  {k:'tap', ref:'111:1', words:['تَبَّتْ','يَدَا','أَبِي','لَهَبٍ'], h:1, s:'gnmu', e:'raf', fr:'« Que périssent les deux mains d’Abû Lahab ! » يَدَانِ sans son ن. L’alif montre le رَفْعٌ : c’est le sujet.', arr:'فَاعِلٌ مَرْفُوعٌ بِالْأَلِفِ لِأَنَّهُ مُثَنًّى.'},
  {k:'tap', ref:'54:27', words:['إِنَّا','مُرْسِلُو','النَّاقَةِ'], h:1, s:'gnjm', e:'raf', fr:'« Nous allons envoyer la chamelle. » مُرْسِلُونَ sans son ن. Le و montre le رَفْعٌ : ce qu’on dit du nom de إِنَّ.', arr:'خَبَرُ «إِنَّ» مَرْفُوعٌ بِالْوَاوِ.'},
  {k:'tap', ref:'106:3', words:['فَلْيَعْبُدُوا','رَبَّ','هَٰذَا','الْبَيْتِ'], h:1, s:'gtan', e:'nasb', fr:'« Qu’ils adorent donc le Seigneur de cette Maison ! » Complément du verbe : fatḥa, sans tanwîn.', arr:'مَفْعُولٌ بِهِ مَنْصُوبٌ بِالْفَتْحَةِ.'},
  {k:'tap', ref:'12:39', words:['يَا','صَاحِبَيِ','السِّجْنِ'], h:1, s:'gnmu', e:'nasb', fr:'« Ô mes deux compagnons de prison ! » صَاحِبَيْنِ sans son ن. Appelé et annexé : نَصْبٌ, par le ي du duel. La kasra ne sert qu’à la liaison.', arr:'مُنَادًى مُضَافٌ مَنْصُوبٌ بِالْيَاءِ لِأَنَّهُ مُثَنًّى.'},
  {k:'tap', ref:'2:196', words:['لَمْ','يَكُنْ','أَهْلُهُ','حَاضِرِي','الْمَسْجِدِ','الْحَرَامِ'], h:3, s:'gnjm', e:'nasb', fr:'« … celui dont la famille n’habite pas près de la Mosquée sacrée. » حَاضِرِينَ sans son ن. C’est le خَبَرٌ de يَكُنْ : نَصْبٌ, par le ي.', arr:'خَبَرُ «يَكُنْ» مَنْصُوبٌ بِالْيَاءِ.'},
  {k:'tap', ref:'114:4', words:['مِنْ','شَرِّ','الْوَسْوَاسِ'], h:1, s:'gtan', e:'jarr', fr:'« Contre le mal du tentateur… » شَرٍّ sans son tanwîn. مِنْ le met au جَرٌّ.', arr:'مَجْرُورٌ بِـ«مِنْ».'},
  {k:'tap', ref:'5:27', words:['وَاتْلُ','عَلَيْهِمْ','نَبَأَ','ابْنَيْ','آدَمَ'], h:3, s:'gnmu', e:'jarr', fr:'« Récite-leur l’histoire des deux fils d’Adam. » ابْنَيْنِ sans son ن. Il est aussi le second nom de نَبَأَ : جَرٌّ, par le ي.', arr:'مُضَافٌ إِلَى «نَبَأَ»، مَجْرُورٌ بِالْيَاءِ لِأَنَّهُ مُثَنًّى.'},
  {k:'tap', ref:'9:2', words:['أَنَّكُمْ','غَيْرُ','مُعْجِزِي','اللَّهِ'], h:2, s:'gnjm', e:'jarr', fr:'« … que vous ne sauriez échapper à Allah. » مُعْجِزِينَ sans son ن. Il est aussi le second nom de غَيْرُ : جَرٌّ, par le ي.', arr:'مُضَافٌ إِلَى «غَيْرُ»، مَجْرُورٌ بِالْيَاءِ.'}
];
const ASK1 = [
  {fr:'Quelle forme pour le premier nom ? Regarde sa place dans la phrase.', ar:'كَيْفَ تَنْطِقُ الْمُضَافَ؟'},
  {fr:'Bien ! Et le second nom ?', ar:'أَحْسَنْتَ! فَكَيْفَ تَنْطِقُ الْمُضَافَ إِلَيْهِ؟'}];
const HINT1 = [
  {fr:'Ni tanwîn, ni ن, ni أَلْ. Puis choisis l’état selon le rôle : début de phrase, sujet, complément, après une particule ?', ar:'لَا تَنْوِينَ وَلَا نُونَ وَلَا «أَلْ»، ثُمَّ اُنْظُرْ إِلَى مَوْقِعِهِ.'},
  {fr:'Toujours le جَرٌّ. Ce nom est-il un pluriel en ـُونَ, un des cinq noms, un nom sans tanwîn ?', ar:'حُكْمُهُ الْجَرُّ، فَمَا عَلَامَتُهُ؟'}];
const ASK2 = [
  {fr:'Question 1 : touche le second nom, le مُضَافٌ إِلَيْهِ.', ar:'السُّؤَالُ ١: الْمِسِ الْمُضَافَ إِلَيْهِ.'},
  {fr:'Question 2 : à quoi voit-on son جَرٌّ ?', ar:'السُّؤَالُ ٢: مَا عَلَامَةُ جَرِّهِ؟'}];
const HINT2 = [
  {fr:'Cherche deux noms qui se suivent, entre lesquels tu peux glisser « de ».', ar:'اِبْحَثْ عَنِ اسْمَيْنِ يَدُلَّانِ عَلَى شَيْءٍ وَاحِدٍ، وَالْمِسِ الثَّانِيَ.'},
  {fr:'Regarde sa fin, puis demande-toi : duel, pluriel, l’un des cinq noms, nom sans tanwîn, mot figé ?', ar:'اُنْظُرْ إِلَى آخِرِهِ، ثُمَّ إِلَى نَوْعِهِ.'}];
const ASK3 = [
  {fr:'Question 1 : le mot coloré est annexé au suivant. Qu’a-t-il perdu ?', ar:'السُّؤَالُ ١: مَاذَا حُذِفَ مِنَ الْمُضَافِ؟'},
  {fr:'Question 2 : quel est son état ?', ar:'السُّؤَالُ ٢: مَا حُكْمُهُ الْإِعْرَابِيُّ؟'}];
const HINT3 = [
  {fr:'Dis le mot tout seul : un seul être, deux, ou plusieurs ?', ar:'اِنْطِقِ الْكَلِمَةَ وَحْدَهَا: أَهِيَ مُفْرَدٌ أَمْ مُثَنًّى أَمْ جَمْعٌ؟'},
  {fr:'Que fait-il dans la phrase ? Regarde ce qui le précède, puis sa voyelle ou sa lettre.', ar:'اُنْظُرْ إِلَى مَوْقِعِهِ وَإِلَى مَا قَبْلَهُ، ثُمَّ إِلَى عَلَامَتِهِ.'}];
if (saved.lab23){ L23.ui.lab.sk = saved.lab23.sk || {}; L23.ui.lab.st = saved.lab23.st || {}; L23.ui.lab.la = saved.lab23.la || {}; }
const keep = d => { saved.lab23 = {sk:d.sk, st:d.st, la:d.la}; persist(); };
const picker = (n, cur, done, attr) => `<div class="word-pick small5" role="group">${[...Array(n).keys()].map(i=>`<button type="button" ${attr}="${i}" class="${i===cur?'on':''} ${done[i]?'found':''}" aria-label="${T('Passage','الْمَقْطَعُ')} ${AN(i+1)}">${AN(i+1)}</button>`).join('')}</div>`;
const count = (o, n) => `<p class="step-label">${T(`${Object.keys(o).length} / ${n} réussis`,`${AN(Object.keys(o).length)} / ${AN(n)}`)}</p>`;
const nextBtn = () => `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l23next="1">${T('Suivant','التَّالِي')}</button></div>`;
const optBtn = (id, a, fr, d) => `<button type="button" data-l23a="${id}" class="${d.bad===id?'wrong':''}"><span lang="ar">${a}</span>${fr?T(`<small>${fr}</small>`,''):''}</button>`;
const ask = (d, hint, q) => `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(hint)}` : L(q)}</p>`;
const msg = w => `<div class="lab-msg">${T(w.fr, w.arr)}</div>`;
const signs = (n, html) => `<div class="signs ${n===3?'':'c2'}" role="group">${html}</div>`;
const catBtns = (ks, d) => signs(ks.length, ks.map(k=>optBtn(k, CATS[k].sar||CATS[k].ar, CATS[k].sfr||CATS[k].fr, d)).join(''));
/* Ordre des trois formes proposées : décalé selon la phrase, pour que la bonne ne soit pas toujours à la même place. */
const turn = x => [0,1,2].map(i => (i + x) % 3);
const chip = (...ks) => `<div style="margin-top:6px;display:flex;gap:6px;justify-content:center;flex-wrap:wrap">${ks.map(([t,k])=>`<span class="chip ${CATS[k].col}">${ar((t?t+': ':'')+CATS[k].ar)}</span>`).join('')}</div>`;
const labBuild = d => {
  const w = BUILD[d.k], full = d.n===2;
  const rest = t => t ? `<button type="button" lang="ar" disabled>${t}</button>` : '';
  return `${picker(BUILD.length, d.k, d.sk, 'data-l23k')}
    <p class="step-label">${T('La phrase à dire','الْمَعْنَى الْمَطْلُوبُ')}</p>
    <div class="card" style="text-align:center"><p style="margin:0">${T(`<b>« ${w.go[0]} »</b>`, w.go[1])}</p></div>
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${rest(w.pre)}<button type="button" lang="ar" disabled class="${d.n?'on nak':''}">${d.n?w.a[0]:w.base[0]}</button><button type="button" lang="ar" disabled class="${full?'on jarr':''}">${full?w.b[0]:w.base[1]}</button>${rest(w.post)}</div>
      <div>${refTag(null)}</div>
      ${full ? chip(['الْمَحْذُوفُ',w.f],['عَلَامَةُ الْجَرِّ',w.s]) + msg(w) : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT1[d.n], ASK1[d.n])}${signs(3, turn(d.k+1+d.n).map(i=>optBtn('ab'[d.n]+i, w['ab'[d.n]][i], '', d)).join(''))}`}
    ${count(d.sk, BUILD.length)}`;
};
const labFind = d => {
  const w = LAB[d.w], full = d.n===2, c = CATS[w.s];
  const cls = i => d.n>0 && i===w.h ? `on ${full?c.col:'jarr'}` : d.bad===String(i) ? 'wrong' : '';
  return `${picker(LAB.length, d.w, d.st, 'data-l23w')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" data-l23t="${i}" class="${cls(i)}" ${d.n>0?'disabled':''}>${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${full ? chip(['',w.s]) + msg(w) : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT2[d.n], ASK2[d.n])}${d.n===1 ? catBtns(SETS.gsign, d) : ''}`}
    ${count(d.st, LAB.length)}`;
};
const labFall = d => {
  const w = FALL[d.x], full = d.n===2;
  return `${picker(FALL.length, d.x, d.la, 'data-l23x')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" disabled class="${i===w.h?`on ${full?CATS[w.e].col:'nak'}`:''}">${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${full ? chip(['الْمَحْذُوفُ',w.s],['',w.e]) + msg(w) : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT3[d.n], ASK3[d.n])}${catBtns(d.n ? SETS.getat : SETS.gfall, d)}`}
    ${count(d.la, FALL.length)}`;
};
const TABS = [
  {t:['Construire','الْبِنَاءُ'], h:['Fais-en une seule chose','اِجْعَلْهُمَا شَيْئًا وَاحِدًا'], p:['Voici deux noms séparés. Allège le premier et donne-lui l’état de sa place, puis mets le second au جَرٌّ.','أَمَامَكَ اسْمَانِ. أَضِفِ الْأَوَّلَ إِلَى الثَّانِي، وَاضْبِطْهُمَا.'], f:labBuild},
  {t:['Trouver','الْبَحْثُ'], h:['Où est le second nom ?','أَيْنَ الْمُضَافُ إِلَيْهِ؟'], p:['Trouve le nom qui en complète un autre, puis dis à quoi on voit son جَرٌّ.','عَيِّنِ الْمُضَافَ إِلَيْهِ، ثُمَّ بَيِّنْ عَلَامَةَ جَرِّهِ.'], f:labFind},
  {t:['Ce qui tombe','الْمَحْذُوفُ'], h:['Qu’a-t-il perdu ?','مَاذَا حُذِفَ؟'], p:['Le premier nom s’est allégé. Retrouve ce qui est tombé, puis son état dans la phrase.','خَفَّ الْمُضَافُ بِالْإِضَافَةِ. بَيِّنْ مَا حُذِفَ مِنْهُ، ثُمَّ حُكْمَهُ.'], f:labFall}
];
L23.renderLab = () => {
  const d = L23.ui.lab, t = TABS[d.m];
  return `
    <p class="kicker">${T('Étape 3 · Laboratoire de l’annexion','الْخُطْوَةُ ٣ · مُخْتَبَرُ الْإِضَافَةِ')}</p>
    <h1>${T(...t.h)}</h1>
    <div class="lab-tabs c3" role="group">${TABS.map((x,i)=>`<button type="button" class="ghost ${d.m===i?'on':''}" aria-pressed="${d.m===i}" data-l23m="${i}">${T(...x.t)}</button>`).join('')}</div>
    <div class="prof">${PROF()}<p>${T(...t.p)}</p></div>
    ${t.f(d)}`;
};
L23.onClick = e => {
  const d = L23.ui.lab, hit = k => { const b = e.target.closest(`[data-l23${k}]`); return b && b.dataset['l23'+k]; };
  const go = o => { Object.assign(d, {n:0, bad:null}, o); render(); return true; };
  const next = (n, cur, done) => { const left = [...Array(n).keys()].map(k=>(cur+1+k)%n); return left.find(k=>!done[k]) ?? left[0]; };
  const m = hit('m'), pk = hit('k'), pw = hit('w'), px = hit('x');
  if (m) return go({m:+m});
  if (pk) return go({k:+pk});
  if (pw) return go({w:+pw});
  if (px) return go({x:+px});
  if (hit('next')) return go([{k:next(BUILD.length, d.k, d.sk)}, {w:next(LAB.length, d.w, d.st)}, {x:next(FALL.length, d.x, d.la)}][d.m]);
  const v = hit('t') || hit('a'); if (!v) return false;
  const steps = d.m===0 ? ['a0','b0'] : d.m===1 ? [String(LAB[d.w].h), LAB[d.w].s] : [FALL[d.x].s, FALL[d.x].e];
  if (v === steps[d.n]){
    d.n++; d.bad = null;
    if (d.n===steps.length){ [d.sk, d.st, d.la][d.m][[d.k, d.w, d.x][d.m]] = 1; keep(d); }
  } else d.bad = v;
  render(true); return true;
};

/* ---------- 4. Versets ---------- */
L23.exTitle = {fr:'L’annexion dans le Coran', ar:'الْإِضَافَةُ فِي الْآيَاتِ'};
L23.exProf = {fr:'Cherche les couples : un premier nom, puis celui qui le complète. Dans les mots dorés, le second nom est souvent un pronom collé.',
              ar:'عَيِّنْ كُلَّ مُضَافٍ، ثُمَّ الْمُضَافَ إِلَيْهِ. وَالضَّمِيرُ الْمُتَّصِلُ بِالِاسْمِ مُضَافٌ إِلَيْهِ.'};
L23.exLegend = () => `<div class="legend">${['mdfa','mdfi','zmaj','nat','fiil','mafb','hj','reste'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …])
   Tout premier nom d'une annexion reçoit automatiquement la mention « et il est annexé au suivant ». */
const more = (o, note) => {
  const x = o.c==='mdfa' ? ['Et il est annexé à ce qui suit.','وَهُوَ مُضَافٌ.'] : o.mu ? ['Il est à son tour annexé à ce qui suit.','وَهُوَ مُضَافٌ أَيْضًا.'] : null;
  return x && note ? [x[0]+' '+note[0], x[1]+' '+note[1]] : x || note;
};
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', more(o, note)); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], more(x[1], x[2])));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
const LUI = ['Son sujet est caché : هُوَ.','وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ».'];
L23.verses = [
  {ref:'1:2', tr:'La louange est à Allah, Seigneur des mondes.', words:[
    M('الْحَمْدُ', O(U('mub','raf','damma'))),
    M('لِلَّهِ', [['لِـ',J('kas')],['اللَّهِ',MJ('kasra'),['Avec لِـ, il forme le خَبَرٌ.','وَشِبْهُ الْجُمْلَةِ خَبَرٌ.']]]),
    M('رَبِّ', A(U('nat','jarr','kasra')), ['Il suit le nom d’Allah, d’où sa kasra. On peut aussi y voir un بَدَلٌ.','وَهُوَ تَابِعٌ لِلَفْظِ الْجَلَالَةِ، وَقِيلَ: بَدَلٌ.']),
    M('الْعَالَمِينَ', MDF('ya'), ['Il se décline comme un pluriel en ـُونَ.','لِأَنَّهُ مُلْحَقٌ بِجَمْعِ الْمُذَكَّرِ السَّالِمِ.'])]},
  {ref:'1:4', tr:'Maître du Jour de la Rétribution.', words:[
    M('مَالِكِ', A(U('nat','jarr','kasra')), ['Il suit encore le nom d’Allah du verset 2. D’autres disent بَدَلٌ.','وَهُوَ تَابِعٌ لِلَفْظِ الْجَلَالَةِ، وَقِيلَ: بَدَلٌ.']),
    M('يَوْمِ', MU(MDF('kasra')), ['Le maillon du milieu.','فَهُوَ وَسَطُ السِّلْسِلَةِ.']),
    M('الدِّينِ', MDF('kasra'))]},
  {ref:'1:7', tr:'… le chemin de ceux que Tu as comblés de bienfaits…', words:[
    M('صِرَاطَ', A(U('bad','nasb','fatha')), ['Il reprend الصِّرَاطَ du verset précédent.','وَهُوَ بَدَلٌ مِنَ «الصِّرَاطَ» فِي الْآيَةِ السَّابِقَةِ.']),
    M('الَّذِينَ', MDX('fat'), ['« Ceux qui » : un nom figé.','وَهُوَ اسْمٌ مَوْصُولٌ.']),
    M('أَنْعَمْتَ', [['أَنْعَمْـ',V(Q('madi','suk'))],['ـتَ',FX('fat')]]),
    M('عَلَيْهِمْ', [['عَلَيْـ',J('suk')],['ـهِمْ',PR('suk'),['Pronom collé à une particule : pas d’annexion ici.','وَلَيْسَ مُضَافًا إِلَيْهِ، لِأَنَّهُ اتَّصَلَ بِحَرْفٍ.']]])]},
  {ref:'97:3', tr:'La Nuit du Destin vaut mieux que mille mois.', words:[
    M('لَيْلَةُ', A(U('mub','raf','damma'))),
    M('الْقَدْرِ', MDF('kasra')),
    M('خَيْرٌ', O(U('khab','raf','damma'))),
    M('مِنْ', J('suk')),
    M('أَلْفِ', MU(MJ('kasra')), ['La particule explique sa kasra ; l’annexion, l’absence de tanwîn.','وَلِذَلِكَ حُذِفَ تَنْوِينُهُ.']),
    M('شَهْرٍ', MDF('kasra'))]},
  {ref:'110:1', tr:'Quand viennent le secours d’Allah et la victoire…', words:[
    M('إِذَا', O(X('zar','nasb','suk'))),
    M('جَاءَ', V(Q('madi','fat'))),
    M('نَصْرُ', A(U('fail','raf','damma'))),
    M('اللَّهِ', MDF('kasra')),
    M('وَالْفَتْحُ', [['وَ',H('fat')],['الْفَتْحُ',O(U('atf','raf','damma')),['Relié à نَصْرُ : ḍamma, comme lui.','وَهُوَ مَعْطُوفٌ عَلَى «نَصْرُ».']]])]},
  {ref:'93:3', tr:'Ton Seigneur ne t’a ni abandonné ni pris en aversion.', words:[
    M('مَا', H('suk')),
    M('وَدَّعَكَ', [['وَدَّعَ',V(Q('madi','fat'))],['كَ',MX('fat'),['Collé à un verbe : complément.','لِأَنَّهُ اتَّصَلَ بِفِعْلٍ.']]]),
    M('رَبُّكَ', [['رَبُّ',A(U('fail','raf','damma'))],['كَ',MDX('fat'),['Collé à un nom : annexion.','لِأَنَّهُ اتَّصَلَ بِاسْمٍ.']]]),
    M('وَمَا', [['وَ',H('fat')],['مَا',H('suk')]]),
    M('قَلَىٰ', V(Q('madi','fatq')), LUI)]},
  {ref:'106:3', tr:'Qu’ils adorent donc le Seigneur de cette Maison.', words:[
    M('فَلْيَعْبُدُوا', [['فَ',H('fat')],['لْـ',H('suk'),['Il exprime l’ordre : « qu’ils… ».','وَهِيَ لَامُ الْأَمْرِ.']],['يَعْبُدُ',V(U('mud','jazm','nonun'))],['وا',FX('suk')]]),
    M('رَبَّ', A(U('maf','nasb','fatha'))),
    M('هَٰذَا', MDX('suk'), ['« Cette » : un nom figé.','وَهُوَ اسْمُ إِشَارَةٍ.']),
    M('الْبَيْتِ', O(U('bad','jarr','kasra')), ['Il précise هَٰذَا et suit son état. Ce n’est pas lui, le second nom.','وَهُوَ بَدَلٌ مِنْ «هَٰذَا».'])]},
  {ref:'3:185', tr:'Toute âme goûtera la mort.', words:[
    M('كُلُّ', A(U('mub','raf','damma'))),
    M('نَفْسٍ', MDF('kasra')),
    M('ذَائِقَةُ', A(U('khab','raf','damma'))),
    M('الْمَوْتِ', MDF('kasra'))]},
  {ref:'81:19', tr:'C’est la parole d’un noble messager.', words:[
    M('إِنَّهُ', [['إِنَّ',H('fat')],['هُ',O(X('inna','nasb','dam'))]]),
    M('لَقَوْلُ', [['لَـ',H('fat'),['Il renforce la phrase.','وَهِيَ لِلتَّوْكِيدِ.']],['قَوْلُ',A(U('khin','raf','damma'))]]),
    M('رَسُولٍ', MDF('kasra')),
    M('كَرِيمٍ', NT('kasra'), ['Il décrit رَسُولٍ.','وَهُوَ وَصْفٌ لِـ«رَسُولٍ».'])]},
  {ref:'105:1', tr:'N’as-tu pas vu comment ton Seigneur a traité les gens de l’Éléphant ?', words:[
    M('أَلَمْ', [['أَ',H('fat')],['لَمْ',H('suk')]]),
    M('تَرَ', V({p:['فِعْلٌ مُضَارِعٌ','مَجْزُومٌ بِـ«لَمْ»','وَعَلَامَةُ جَزْمِهِ حَذْفُ حَرْفِ الْعِلَّةِ'], fr:'Verbe مُضَارِعٌ, au جَزْمٌ après لَمْ, signe : la chute de la lettre faible.'})),
    M('كَيْفَ', O(X('mtl','nasb','fat')), ['Un nom qui interroge : « quelle action a-t-Il faite ? ». On l’analyse aussi comme حَالٌ.','وَهُوَ اسْمُ اسْتِفْهَامٍ، وَقِيلَ: حَالٌ.']),
    M('فَعَلَ', V(Q('madi','fat'))),
    M('رَبُّكَ', [['رَبُّ',A(U('fail','raf','damma'))],['كَ',MDX('fat')]]),
    M('بِأَصْحَابِ', [['بِـ',J('kas')],['أَصْحَابِ',MU(MJ('kasra'))]]),
    M('الْفِيلِ', MDF('kasra'))]},
  {ref:'111:1', tr:'Que périssent les deux mains d’Abû Lahab, et qu’il périsse !', words:[
    M('تَبَّتْ', [['تَبَّـ',V(Q('madi','fat'))],['ـتْ',H('suk'),['Il marque le féminin.','وَهِيَ تَاءُ التَّأْنِيثِ.']]]),
    M('يَدَا', A(U('fail','raf','alif')), ['C’était يَدَانِ : le ن du duel est tombé.','وَحُذِفَتْ نُونُ الْمُثَنَّى لِلْإِضَافَةِ.']),
    M('أَبِي', MU(MDF('ya')), ['L’un des cinq noms.','وَهُوَ مِنَ الْأَسْمَاءِ الْخَمْسَةِ.']),
    M('لَهَبٍ', MDF('kasra')),
    M('وَتَبَّ', [['وَ',H('fat')],['تَبَّ',V(Q('madi','fat')),LUI]])]},
  {ref:'54:27', tr:'Nous allons envoyer la chamelle, comme épreuve pour eux…', words:[
    M('إِنَّا', [['إِنَّ',H('fat')],['نَا',O(X('inna','nasb','suk'))]]),
    M('مُرْسِلُو', A(U('khin','raf','waw')), ['C’était مُرْسِلُونَ : le ن du pluriel est tombé.','وَحُذِفَتْ نُونُ الْجَمْعِ لِلْإِضَافَةِ.']),
    M('النَّاقَةِ', MDF('kasra')),
    M('فِتْنَةً', O(U('mfl','nasb','fatha')), ['D’autres y voient un حَالٌ.','وَقِيلَ: حَالٌ.']),
    M('لَهُمْ', [['لَـ',J('fat')],['هُمْ',PR('suk')]])]},
  {ref:'12:39', tr:'Ô mes deux compagnons de prison !', words:[
    M('يَا', H('suk')),
    M('صَاحِبَيِ', A(U('mnd','nasb','ya')), ['Le ن du duel est tombé ; la kasra du ي ne sert qu’à la liaison.','وَحُذِفَتْ نُونُ الْمُثَنَّى، وَحُرِّكَتِ الْيَاءُ لِالْتِقَاءِ السَّاكِنَيْنِ.']),
    M('السِّجْنِ', MDF('kasra'), ['Beaucoup y devinent فِي : compagnons « dans » la prison.','وَالْإِضَافَةُ عَلَى مَعْنَى «فِي» عِنْدَ كَثِيرٍ.'])]},
  {ref:'19:2', tr:'(Voici le) rappel de la miséricorde de ton Seigneur envers Son serviteur Zacharie.', words:[
    M('ذِكْرُ', A(U('khab','raf','damma')), ['Le début est sous-entendu : « voici ». D’autres analyses existent.','وَالْمُبْتَدَأُ مَحْذُوفٌ تَقْدِيرُهُ «هَذَا»، وَفِيهِ أَوْجُهٌ أُخْرَى.']),
    M('رَحْمَتِ', MU(MDF('kasra')), ['Écrit ici avec un ت ouvert.','وَرُسِمَتْ بِالتَّاءِ الْمَفْتُوحَةِ.']),
    M('رَبِّكَ', [['رَبِّ',MU(MDF('kasra'))],['كَ',MDX('fat')]]),
    M('عَبْدَهُ', [['عَبْدَ',A(U('maf','nasb','fatha')),['Son verbe est caché dans رَحْمَتِ : « faire miséricorde à ». Autre avis : dans ذِكْرُ.','وَالْعَامِلُ فِيهِ الْمَصْدَرُ «رَحْمَةُ»، وَقِيلَ: «ذِكْرُ».']],['هُ',MDX('dam')]]),
    M('زَكَرِيَّا', O(U('bad','nasb','fathaq')), ['Il dit qui est ce serviteur. D’autres disent عَطْفُ بَيَانٍ.','وَهُوَ بَدَلٌ مِنْ «عَبْدَ»، وَقِيلَ: عَطْفُ بَيَانٍ.'])]}
];

/* ---------- 5. Exercices ---------- */
const C23 = (set,ref,pre,hl,post,a,fr,arr) => ({k:'choice', set, ref, pre, hl, post, a, why:{fr,ar:arr}});
const T23 = (ref, words, a, qf, qa, wf, wa) => ({k:'tap', ref, words, a, q:{fr:qf, ar:qa}, why:{fr:wf, ar:wa}});
/* La bonne réponse en premier : l'ordre est mélangé à l'affichage. */
const S23 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w23 = t => `<span class="ar" lang="ar" dir="rtl">${t}</span>`;
const TAPI = ['Touche le <b>second</b> nom de l’annexion, le مُضَافٌ إِلَيْهِ.','الْمِسِ <b>الْمُضَافَ إِلَيْهِ</b>.'];
L23.Q = [
  C23('gduo','85:4','قُتِلَ أَصْحَابُ ','الْأُخْدُودِ','','mdfi','« Maudits soient les gens du Fossé ! » Les gens « de » quoi ? Du Fossé.','«أَصْحَابُ» مُضَافٌ، وَ«الْأُخْدُودِ» مُضَافٌ إِلَيْهِ.'),
  C23('gduo','82:17','وَمَا أَدْرَاكَ مَا ','يَوْمُ',' الدِّينِ','mdfa','« … ce qu’est le Jour de la Rétribution ? » Pas de tanwîn, pas de أَلْ : يَوْمُ attend la suite.','«يَوْمُ» مُضَافٌ، وَ«الدِّينِ» مُضَافٌ إِلَيْهِ.'),
  C23('gduo','104:6','نَارُ اللَّهِ ','الْمُوقَدَةُ','','nat','« Le feu d’Allah, attisé. » الْمُوقَدَةُ porte une ḍamma comme نَارُ : il décrit le feu.','نَعْتٌ لِـ«نَارُ».'),
  C23('gduo','85:22','فِي ','لَوْحٍ',' مَحْفُوظٍ','zmaj','« Sur une Tablette préservée. » Il porte un tanwîn, donc il n’est pas annexé. Sa kasra vient de فِي.','مَجْرُورٌ بِـ«فِي»، وَلَيْسَ مُضَافًا لِأَنَّهُ مُنَوَّنٌ.'),
  C23('gduo','102:5','كَلَّا لَوْ تَعْلَمُونَ ','عِلْمَ',' الْيَقِينِ','mdfa','« Si vous saviez de science certaine ! » Mot à mot « la science de la certitude » : عِلْمَ est le premier nom.','«عِلْمَ» مُضَافٌ، وَ«الْيَقِينِ» مُضَافٌ إِلَيْهِ.'),
  C23('gduo','96:2','خَلَقَ الْإِنْسَانَ مِنْ ','عَلَقٍ','','zmaj','« Il a créé l’être humain d’une adhérence. » Le « de » est écrit : c’est مِنْ, pas une annexion.','مَجْرُورٌ بِـ«مِنْ».'),
  C23('gsign','98:6','فِي نَارِ ','جَهَنَّمَ',' خَالِدِينَ فِيهَا','jfat','« Dans le feu de l’Enfer, ils y demeureront. » Nom propre sans tanwîn : fatḥa.','مَمْنُوعٌ مِنَ الصَّرْفِ.'),
  C23('gsign','95:8','أَلَيْسَ اللَّهُ بِأَحْكَمِ ','الْحَاكِمِينَ','','jya','« Allah n’est-Il pas le plus sage des juges ? » Pluriel en ـُونَ : ي.','جَمْعُ مُذَكَّرٍ سَالِمٌ.'),
  C23('gsign','107:3','وَلَا يَحُضُّ عَلَىٰ طَعَامِ ','الْمِسْكِينِ','','jkas','« Il n’incite pas à nourrir le pauvre. » Piège : مِسْكِينٌ est un singulier, son ي fait partie du mot. La kasra est sur le ن.','مُفْرَدٌ لَا جَمْعٌ، فَعَلَامَتُهُ الْكَسْرَةُ عَلَى النُّونِ.'),
  C23('gsign','53:15','عِنْدَهَا جَنَّةُ ','الْمَأْوَىٰ','','jksq','« Près de lui est le Jardin du Refuge. » L’alif final cache la kasra.','اسْمٌ مَقْصُورٌ، فَالْكَسْرَةُ مُقَدَّرَةٌ.'),
  C23('gsign','55:17','رَبُّ ','الْمَشْرِقَيْنِ',' وَرَبُّ الْمَغْرِبَيْنِ','jya','« Seigneur des deux Levants et Seigneur des deux Couchants. » Un duel : ي.','مُثَنًّى مَجْرُورٌ بِالْيَاءِ.'),
  C23('gsign','22:78','مِلَّةَ ','أَبِيكُمْ',' إِبْرَاهِيمَ','jya','« La religion de votre père Abraham. » L’un des cinq noms : ي.','مِنَ الْأَسْمَاءِ الْخَمْسَةِ.'),
  C23('gsign','29:41','مَثَلُ ','الَّذِينَ',' اتَّخَذُوا مِنْ دُونِ اللَّهِ أَوْلِيَاءَ','jmab','« L’exemple de ceux qui ont pris des protecteurs en dehors d’Allah… » الَّذِينَ ne change jamais de fin.','اسْمٌ مَوْصُولٌ مَبْنِيٌّ فِي مَحَلِّ جَرٍّ.'),
  C23('gfall','2:46','الَّذِينَ يَظُنُّونَ أَنَّهُمْ ','مُلَاقُو',' رَبِّهِمْ','gnjm','« Ceux qui sont sûrs de rencontrer leur Seigneur. » مُلَاقُونَ sans son ن.','أَصْلُهُ «مُلَاقُونَ».'),
  C23('gfall','22:10','ذَٰلِكَ بِمَا قَدَّمَتْ ','يَدَاكَ','','gnmu','« C’est pour ce que tes deux mains ont préparé. » يَدَانِ + كَ : le ن tombe aussi devant un pronom.','أَصْلُهُ «يَدَانِ» + «كَ».'),
  C23('gfall','37:38','إِنَّكُمْ لَ','ذَائِقُو',' الْعَذَابِ الْأَلِيمِ','gnjm','« Vous allez goûter le châtiment douloureux. » ذَائِقُونَ sans son ن.','أَصْلُهُ «ذَائِقُونَ».'),
  C23('gfall','20:12','فَاخْلَعْ ','نَعْلَيْكَ','','gnmu','« Ôte tes deux sandales. » نَعْلَيْنِ + كَ : le ن du duel est tombé.','أَصْلُهُ «نَعْلَيْنِ» + «كَ».'),
  C23('gfall','50:19','وَجَاءَتْ ','سَكْرَةُ',' الْمَوْتِ بِالْحَقِّ','gtan','« L’agonie de la mort est venue avec la vérité. » سَكْرَةٌ sans son tanwîn.','أَصْلُهُ «سَكْرَةٌ».'),
  C23('getat','83:7','إِنَّ ','كِتَابَ',' الْفُجَّارِ لَفِي سِجِّينٍ','nasb','« Le livre des pervers est dans le Sijjîn. » Il est le nom de إِنَّ : fatḥa.','اسْمُ «إِنَّ» مَنْصُوبٌ.'),
  C23('getat','88:1','هَلْ أَتَاكَ ','حَدِيثُ',' الْغَاشِيَةِ','raf','« T’est-il parvenu, le récit de Celle qui enveloppe ? » Qu’est-ce qui est parvenu ? Le récit : sujet, ḍamma.','فَاعِلُ «أَتَى» مَرْفُوعٌ.'),
  C23('getat','110:2','يَدْخُلُونَ فِي ','دِينِ',' اللَّهِ أَفْوَاجًا','jarr','« Ils entrent en foule dans la religion d’Allah. » La kasra de دِينِ vient de فِي, pas de l’annexion.','مَجْرُورٌ بِـ«فِي».'),
  C23('gsens','76:21','ثِيَابُ ','سُنْدُسٍ',' خُضْرٌ','gmin','« Des vêtements verts de soie fine. » De quoi sont-ils faits ? De soie : مِنْ.','ثِيَابٌ مِنْ سُنْدُسٍ.'),
  C23('gsens','2:226','تَرَبُّصُ ','أَرْبَعَةِ',' أَشْهُرٍ','gfi','« Une attente de quatre mois » : pendant quatre mois. Le second nom dit la durée.','تَرَبُّصٌ فِي أَرْبَعَةِ أَشْهُرٍ.'),
  C23('gsens','91:13','نَاقَةَ ','اللَّهِ',' وَسُقْيَاهَا','glam','« La chamelle d’Allah, et son tour de boire ! » Elle est à Lui : لِـ.','نَاقَةٌ لِلَّهِ.'),
  C23('gsens',null,'اِشْتَرَى خَاتَمَ ','ذَهَبٍ','','gmin','« Il a acheté une bague en or. » L’or est la matière de la bague.','خَاتَمٌ مِنْ ذَهَبٍ.'),
  C23('gpron','93:6','أَلَمْ يَجِدْ','كَ',' يَتِيمًا فَآوَىٰ','mafb','« Ne t’a-t-Il pas trouvé orphelin… ? » Collé à un verbe : complément.','اتَّصَلَ بِفِعْلٍ، فَهُوَ مَفْعُولٌ بِهِ.'),
  C23('gpron','94:4','وَرَفَعْنَا لَكَ ذِكْرَ','كَ','','mdfi','« Et Nous avons élevé pour toi ta renommée. » Collé au nom ذِكْرَ : annexion.','اتَّصَلَ بِاسْمٍ، فَهُوَ مُضَافٌ إِلَيْهِ.'),
  C23('gpron','94:4','وَرَفَعْنَا لَ','كَ',' ذِكْرَكَ','gprp','« … pour toi… » Collé à la particule لَـ : c’est elle qui le met en place de جَرٌّ.','اتَّصَلَ بِاللَّامِ، فَهُوَ مَجْرُورٌ بِالْحَرْفِ.'),
  C23('gpron','99:2','وَأَخْرَجَتِ الْأَرْضُ أَثْقَالَ','هَا','','mdfi','« Et que la terre fera sortir ses fardeaux. » Collé au nom أَثْقَالَ : annexion.','اتَّصَلَ بِاسْمٍ، فَهُوَ مُضَافٌ إِلَيْهِ.'),
  T23('113:5',['وَمِنْ','شَرِّ','حَاسِدٍ','إِذَا','حَسَدَ'],2,...TAPI,'« Contre le mal d’un envieux quand il envie. » مِنْ commande شَرِّ ; le mal « de » qui ? حَاسِدٍ.','«شَرِّ» مُضَافٌ، وَ«حَاسِدٍ» مُضَافٌ إِلَيْهِ.'),
  T23('97:5',['سَلَامٌ','هِيَ','حَتَّىٰ','مَطْلَعِ','الْفَجْرِ'],3,'Touche le <b>premier</b> nom de l’annexion, le مُضَافٌ.','الْمِسِ <b>الْمُضَافَ</b>.','« … jusqu’au lever de l’aube. » مَطْلَعِ n’a pas de tanwîn : الْفَجْرِ le complète. سَلَامٌ, lui, a son tanwîn.','«مَطْلَعِ» مُضَافٌ، وَ«الْفَجْرِ» مُضَافٌ إِلَيْهِ.'),
  T23('1:4',['مَالِكِ','يَوْمِ','الدِّينِ'],1,'Touche le nom qui joue <b>les deux rôles</b> : second d’une annexion et premier d’une autre.','الْمِسِ الِاسْمَ الَّذِي هُوَ <b>مُضَافٌ إِلَيْهِ وَمُضَافٌ</b> مَعًا.','« Maître du Jour » : il est second. « Le Jour de la Rétribution » : il est premier.','«يَوْمِ» مُضَافٌ إِلَى «الدِّينِ»، وَ«مَالِكِ» مُضَافٌ إِلَيْهِ.'),
  S23('111:1',`Dans ${w23('تَبَّتْ يَدَا أَبِي لَهَبٍ')}, pourquoi ${w23('يَدَا')} et non ${w23('يَدَانِ')} ?`,'لِمَاذَا قِيلَ «يَدَا» وَلَمْ يُقَلْ «يَدَانِ» فِي «تَبَّتْ يَدَا أَبِي لَهَبٍ»؟',
    [['لِلْإِضَافَةِ','il est annexé à أَبِي',''],['لِأَنَّهُ مَنْصُوبٌ','il est au نَصْبٌ',''],['لِأَنَّهُ مُفْرَدٌ','il est au singulier','']],'Il est bien duel, et l’alif montre le رَفْعٌ du sujet. Mais il est annexé : son ن tombe.','«يَدَا» فَاعِلٌ مَرْفُوعٌ بِالْأَلِفِ، وَحُذِفَتِ النُّونُ لِلْإِضَافَةِ.'),
  S23(null,`« Les gardiens de l’école sont venus. » Complète : ${w23('حَضَرَ …')}`,'أَكْمِلْ: «حَضَرَ …» (الْحَارِسُونَ لِلْمَدْرَسَةِ).',
    [['حَارِسُو الْمَدْرَسَةِ','',''],['حَارِسُونَ الْمَدْرَسَةِ','',''],['الْحَارِسُو الْمَدْرَسَةُ','','']],'Le ن tombe, le و du رَفْعٌ reste, et le second nom prend une kasra.','حُذِفَتِ النُّونُ لِلْإِضَافَةِ، وَ«الْمَدْرَسَةِ» مُضَافٌ إِلَيْهِ.'),
  S23(null,'Laquelle de ces formes veut dire « le livre de l’étudiant » ?','كَيْفَ نَقُولُ: «كِتَابٌ» لِـ«الطَّالِبِ»، بِالْإِضَافَةِ؟',
    [['كِتَابُ الطَّالِبِ','',''],['الْكِتَابُ الطَّالِبِ','',''],['كِتَابٌ الطَّالِبِ','','']],'Le premier nom ne porte ni tanwîn ni أَلْ. Le second suffit à le rendre défini.','الْمُضَافُ لَا يُنَوَّنُ، وَلَا تَدْخُلُ عَلَيْهِ «أَلْ» هُنَا.')
];
L23.ui.quiz = newQuiz(L23.Q.length);

/* ---------- 6. Fiche ---------- */
L23.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="card"><p style="margin:0">${T('<b>L’annexion : deux noms pour une seule chose.</b> Le premier, مُضَافٌ, prend l’état de sa place. Le second, مُضَافٌ إِلَيْهِ, est toujours au جَرٌّ, ou « en place de جَرٌّ » s’il est figé.','<b>الْإِضَافَةُ</b>: اسْمَانِ لِشَيْءٍ وَاحِدٍ. فَالْمُضَافُ بِحَسَبِ مَوْقِعِهِ، وَالْمُضَافُ إِلَيْهِ مَجْرُورٌ، أَوْ فِي مَحَلِّ جَرٍّ إِنْ كَانَ مَبْنِيًّا.')}</p></div>
  <p class="step-label">${T('Ce que perd le premier nom','مَا يُحْذَفُ مِنَ الْمُضَافِ')}</p>
  <div class="tbl-wrap"><table>
    <thead><tr><th>${T('Il tombe','الْمَحْذُوفُ')}</th><th>${T('Avant, après','قَبْلَ الْإِضَافَةِ وَبَعْدَهَا')}</th><th>${T('Exemple','الْمِثَالُ')}</th></tr></thead>
    <tbody>
      ${[['mar','التَّنْوِينُ','نَصْرٌ ← نَصْرُ',['نَصْرُ اللَّهِ','110:1']],['far','نُونُ الْمُثَنَّى','يَدَانِ ← يَدَا',['يَدَا أَبِي لَهَبٍ','111:1']],['nak','نُونُ الْجَمْعِ','مُرْسِلُونَ ← مُرْسِلُو',['مُرْسِلُو النَّاقَةِ','54:27']]]
        .map(r=>`<tr class="${r[0]}"><td class="fam">${ar(r[1])}</td><td>${ar(r[2])}</td><td>${ar(r[3][0])} <small>${AN(r[3][1])}</small></td></tr>`).join('')}
    </tbody>
  </table></div>
  <p class="step-label">${T('Le petit mot caché','مَعَانِي الْإِضَافَةِ')}</p>
  <div class="tbl-wrap"><table>
    <thead><tr><th>${T('Sens','الْمَعْنَى')}</th><th>${T('Le second nom dit…','الْمُضَافُ إِلَيْهِ')}</th><th>${T('Exemple','الْمِثَالُ')}</th></tr></thead>
    <tbody>
      ${[['jarr','اللَّامُ','à qui, à quoi (le plus fréquent)','مَالِكٌ أَوْ مُخْتَصٌّ، وَهُوَ الْأَكْثَرُ',['نَاقَةَ اللَّهِ','91:13']],['nak','مِنْ','la matière','جِنْسُ الْمُضَافِ',['ثِيَابُ سُنْدُسٍ','76:21']],['mar','فِي','quand ou où','ظَرْفٌ لِلْمُضَافِ',['مَكْرُ اللَّيْلِ','34:33']]]
        .map(r=>`<tr class="${r[0]}"><td class="fam">${ar(r[1])}</td><td>${T(r[2],r[3])}</td><td>${ar(r[4][0])} <small>${AN(r[4][1])}</small></td></tr>`).join('')}
    </tbody>
  </table></div>
  <div class="note">${T(`Trois pièges. <b>1.</b> L’adjectif : dans ${ar('قَوْلُ رَسُولٍ كَرِيمٍ')} (81:19), ${ar('كَرِيمٍ')} décrit, il n’est pas annexé. <b>2.</b> Le pronom : collé à un nom, c’est une annexion ; collé à un verbe, un complément. <b>3.</b> La fin ${ar('ـِينِ')} : ${ar('الْمِسْكِينِ')} est un singulier, avec une kasra.`,
                         'اِنْتَبِهْ: <b>١.</b> «كَرِيمٍ» فِي «قَوْلُ رَسُولٍ كَرِيمٍ» نَعْتٌ لَا مُضَافٌ إِلَيْهِ. <b>٢.</b> الضَّمِيرُ الْمُتَّصِلُ بِالِاسْمِ مُضَافٌ إِلَيْهِ، وَالْمُتَّصِلُ بِالْفِعْلِ مَفْعُولٌ بِهِ. <b>٣.</b> «الْمِسْكِينِ» مُفْرَدٌ يُجَرُّ بِالْكَسْرَةِ.')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Repère le couple ; donne au premier l’état de sa place, sans tanwîn ni ن ; mets le second au جَرٌّ.',
        'عَيِّنِ الِاسْمَيْنِ، ثُمَّ أَعْرِبِ الْأَوَّلَ بِحَسَبِ مَوْقِعِهِ بِلَا تَنْوِينٍ وَلَا نُونٍ، وَجُرَّ الثَّانِيَ.')}
  </div>
  ${finishBlock(L23)}
  ${nextBlock(23)}`;

registerLesson(L23);
})();
