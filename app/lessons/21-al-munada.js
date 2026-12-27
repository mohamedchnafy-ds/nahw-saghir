/* lessons/21-al-munada.js
   Leçon 21 — الْمُنَادَى (livre p. 28-29 · PDF p. 49, moitié basse, et p. 51, moitié haute)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre donne : la définition, les cinq particules, puis les deux sortes : le mot seul qui vise quelqu'un,
   figé sur le signe de son رَفْعٌ, et tout le reste, au نَصْبٌ. Le « j'appelle » sous-entendu, les noms des sortes
   (مُضَافٌ, شَبِيهٌ بِالْمُضَافِ…), les signes du نَصْبٌ, l'appel sans يَا, اللَّهُمَّ, أَيُّهَا et le sosie يَا لَيْتَ
   sont des ajouts, signalés à l'élève. */
(function(){
const L21 = { id:'l21', idx:20, title:{fr:'Ô toi !', ar:'الْمُنَادَى'}, titleAr:'الْمُنَادَى',
  labName:{fr:'Appeler', ar:'الْمُخْتَبَرُ'},
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{m:0, k:0, w:0, x:0, n:0, bad:null, sw:null, sk:{}, st:{}, la:{}} } };
const {Q, U, X, phrase, line, CARDS} = IRAB;

/* Raccourcis. V verbe ; FX son sujet (pronom) ; MX, MU son complément ;
   SO le مُنَادًى figé, MN celui au نَصْبٌ ; NI : la particule d'appel ; O : tout autre mot ; H : particule. */
const as = (c, o) => Object.assign({}, o, {c});
const V = o => as('fiil', o);
const FX = b => as('fail', X('fail','raf',b));
const MU = g => as('mafb', U('maf','nasb',g)), MX = b => as('mafb', X('maf','nasb',b));
const SO = b => as('mnbn', X('mnd','nasb',b)), MN = g => as('mnsb', U('mnd','nasb',g));
const O = o => as('reste', o), H = b => O(Q('harf', b)), NI = as('nid', Q('harf','suk'));
const MJ = g => O(U('majr','jarr',g)), PR = b => O(X('pron','jarr',b));
const MDF = g => O(U('mdf','jarr',g)), MDX = b => O(X('mdf','jarr',b));

/* ---------- 1. Carte ---------- */
L21.schema = {
  h1:{fr:'La carte : appeler quelqu’un', ar:'الْخَرِيطَةُ: الْمُنَادَى'},
  prof:{fr:'« Ô Moïse ! », « ô gens du Livre ! » On appelle, puis on parle. Une question règle tout : le mot appelé est-il <b>seul</b>, et vise-t-il quelqu’un ?',
        ar:'«يَا مُوسَى»، «يَا أَهْلَ الْكِتَابِ». اِسْأَلْ: هَلِ الْمُنَادَى كَلِمَةٌ <b>وَاحِدَةٌ</b> تَدُلُّ عَلَى مُعَيَّنٍ؟'}
};
L21.tree = N('الْمُنَادَى','celui qu’on appelle','mar',I('Le nom qui vient après une particule d’appel : « ô… ».','اسْمٌ يَأْتِي بَعْدَ حَرْفٍ مِنْ حُرُوفِ النِّدَاءِ.'),null,[
  N('أَحْرُفُ النِّدَاءِ','cinq particules','harf',I('يَا est de loin la plus employée. Les autres : أَ, أَيَا, أَيْ et هَيَا.','أَشْهَرُهَا «يَا»، وَمَعَهَا الْهَمْزَةُ وَ«أَيَا» وَ«أَيْ» وَ«هَيَا».'),null,[
    N('يَا','ô',null,I('C’est elle que tu liras dans le Coran.','هِيَ الَّتِي تَجِدُهَا فِي الْقُرْآنِ.'),[['يَا نُوحُ','11:46']]),
    N('بِلَا حَرْفٍ','sans particule',null,I('Elle est parfois sous-entendue, surtout dans les invocations.','قَدْ يُحْذَفُ حَرْفُ النِّدَاءِ.'),[['رَبَّنَا آتِنَا','2:201']])
  ]),
  N('مَبْنِيٌّ','fin figée','mab',I('Le mot est seul, et il vise quelqu’un. Il se fige sur le signe qu’il porte au رَفْعٌ, sans tanwîn.','كَلِمَةٌ وَاحِدَةٌ تَدُلُّ عَلَى مُعَيَّنٍ، فَتُبْنَى عَلَى مَا تُرْفَعُ بِهِ.'),null,[
    N('عَلَمٌ','un nom propre',null,I('Le nom d’une personne : il vise forcément quelqu’un.','اسْمُ شَخْصٍ مُعَيَّنٍ.'),[['يَا نُوحُ','11:46']]),
    N('نَكِرَةٌ مَقْصُودَةٌ','nom commun, mais visé',null,I('« Ô feu ! » : pas n’importe quel feu, celui-ci.','اسْمُ جِنْسٍ أُرِيدَ بِهِ مُعَيَّنٌ.'),[['يَا نَارُ','21:69']])
  ]),
  N('مَنْصُوبٌ','au نَصْبٌ','nasb',I('Tout le reste : le mot a une suite qui le complète, ou il ne vise personne en particulier.','كُلُّ مَا سِوَى ذَلِكَ.'),null,[
    N('مُضَافٌ','annexé',null,I('Il forme un couple avec le nom ou le pronom qui suit.','بَعْدَهُ مُضَافٌ إِلَيْهِ.'),[['يَا أُخْتَ هَارُونَ','19:28']]),
    N('شَبِيهٌ بِالْمُضَافِ','complété, sans annexion',null,I('Une suite complète son sens, mais il garde son tanwîn.','يُكَمِّلُ مَعْنَاهُ مَا بَعْدَهُ، وَهُوَ مُنَوَّنٌ.'),[['يَا حَسْرَةً عَلَى الْعِبَادِ','36:30']]),
    N('نَكِرَةٌ غَيْرُ مَقْصُودَةٍ','n’importe qui',null,I('Seul, mais il s’adresse à quiconque se reconnaît : « ô voyageur, qui que tu sois ».','لَا يُرَادُ بِهِ وَاحِدٌ مُعَيَّنٌ: «يَا مُسَافِرًا».'))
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
const MND = 'مُنَادًى', HN = 'حَرْفُ نِدَاءٍ';
L21.prof = [
  () => `${K2()}
    <h1>${T('On appelle, puis on parle','نُنَادِي ثُمَّ نَتَكَلَّمُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Le Déluge est fini. Avant l’ordre de débarquer, il y a un appel : « Ô Noé ! » Le nom de celui qu’on appelle s’appelle le مُنَادًى.','اِنْتَهَى الطُّوفَانُ، وَقَبْلَ الْأَمْرِ بِالْهُبُوطِ نِدَاءٌ: «يَا نُوحُ». فَالِاسْمُ الَّذِي نُنَادِيهِ هُوَ <b>الْمُنَادَى</b>.')}</p>
    </div>
    ${SENT([['يَا','11:48','harf',HN],['نُوحُ','11:48','mab',MND],['اهْبِطْ بِسَلَامٍ','11:48','oth','مَا نَقُولُهُ لَهُ']],'Ô Noé, débarque en paix…')}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`<b>Cinq particules pour appeler :</b> ${ar('يَا')}, ${ar('أَ')}, ${ar('أَيَا')}, ${ar('أَيْ')} et ${ar('هَيَا')}. Retiens surtout ${ar('يَا')} : c’est elle que tu liras dans le Coran.`,'<b>أَحْرُفُ النِّدَاءِ خَمْسَةٌ:</b> «يَا»، وَالْهَمْزَةُ، وَ«أَيَا»، وَ«أَيْ»، وَ«هَيَا». وَأَشْهَرُهَا «يَا»، وَهِيَ الَّتِي تَجِدُهَا فِي الْقُرْآنِ.')}</p></div>
    <div class="note">${T(`Pourquoi ranger l’appel parmi les mots au ${ar('نَصْبٌ')} ? Parce que ${ar('يَا نُوحُ')} vaut « j’appelle Noé » : au fond, il est le complément d’un verbe qu’on ne dit pas. Cette explication complète le livre.`,'وَالْمُنَادَى مِنَ الْمَنْصُوبَاتِ لِأَنَّ مَعْنَى «يَا نُوحُ»: أَدْعُو نُوحًا، فَهُوَ مَفْعُولٌ بِهِ فِي الْأَصْلِ. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Une question, deux réponses','سُؤَالٌ وَاحِدٌ وَجَوَابَانِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Regarde le mot appelé. Est-il <b>seul</b>, et vise-t-il <b>quelqu’un de précis</b> ? Deux fois oui : sa fin se fige. Sinon : il est au نَصْبٌ.','اُنْظُرْ إِلَى الْمُنَادَى: هَلْ هُوَ كَلِمَةٌ <b>وَاحِدَةٌ</b> تَدُلُّ عَلَى <b>مُعَيَّنٍ</b>؟ إِنْ كَانَ كَذَلِكَ بُنِيَ، وَإِلَّا نُصِبَ.')}</p>
    </div>
    ${ROWS([['mab',['يَا هَارُونُ مَا مَنَعَكَ','20:92'],'مَبْنِيٌّ',{fr:'« Ô Aaron, qu’est-ce qui t’a empêché… ? » Un mot seul, une personne précise : ḍamma, sans tanwîn.',ar:'كَلِمَةٌ وَاحِدَةٌ تَدُلُّ عَلَى مُعَيَّنٍ.'}],
            ['nasb',['يَا أُخْتَ هَارُونَ','19:28'],'مَنْصُوبٌ',{fr:'« Ô sœur d’Aaron ! » أُخْتَ a besoin de هَارُونَ : le mot n’est plus seul. Fatḥa.',ar:'«أُخْتَ» مُضَافٌ، وَ«هَارُونَ» مُضَافٌ إِلَيْهِ.'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`<b>« Seul »</b>, ${ar('مُفْرَدٌ')}, ne veut pas dire « singulier ». Il veut dire : sans suite qui le complète. Un duel ou un pluriel peut donc être « seul ».`,'<b>«الْمُفْرَدُ»</b> هُنَا مَا لَيْسَ مُضَافًا وَلَا شَبِيهًا بِهِ، فَيَدْخُلُ فِيهِ الْمُثَنَّى وَالْجَمْعُ.')}</p></div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Seul et visé : la fin se fige','الْمُفْرَدُ الْمُعَيَّنُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Un nom propre vise toujours quelqu’un. Mais un nom commun aussi peut viser : quand Allah dit « ô feu ! », c’est <b>ce</b> feu-là, celui d’Abraham.','الْعَلَمُ مُعَيَّنٌ بِنَفْسِهِ. وَالنَّكِرَةُ قَدْ يُقْصَدُ بِهَا مُعَيَّنٌ: «يَا نَارُ» هِيَ <b>تِلْكَ</b> النَّارُ.')}</p>
    </div>
    ${ROWS([['mab',['يَا مَرْيَمُ اقْنُتِي لِرَبِّكِ','3:43'],'عَلَمٌ',{fr:'« Ô Marie, sois dévouée à ton Seigneur. » Un nom propre.',ar:'اسْمُ شَخْصٍ مُعَيَّنٍ.'}],
            ['mab',['يَا نَارُ كُونِي بَرْدًا','21:69'],'نَكِرَةٌ مَقْصُودَةٌ',{fr:'« Ô feu, sois fraîcheur ! » Un nom commun, mais un feu précis.',ar:'اسْمُ جِنْسٍ قُصِدَ بِهِ مُعَيَّنٌ.'}],
            ['mab',['يَا أَرْضُ ابْلَعِي مَاءَكِ وَيَا سَمَاءُ أَقْلِعِي','11:44'],'نَكِرَةٌ مَقْصُودَةٌ',{fr:'« Ô terre, avale ton eau ! Ô ciel, arrête-toi ! » Deux appels, deux ḍamma.',ar:'نِدَاءَانِ، وَفِي كُلٍّ مِنْهُمَا ضَمَّةٌ.'}]])}
    <div style="height:12px"></div>
    ${CARDS([['نَارُ','21:69',SO('dam')]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`<b>Attention au tanwîn.</b> Quand Noé est simplement le sujet, on lit ${ar('نُوحٌ')} : ${ar('وَنَادَىٰ نُوحٌ رَبَّهُ')} (11:45). Quand on l’appelle, le tanwîn disparaît : ${ar('يَا نُوحُ')}. Cette ḍamma n’est pas un ${ar('رَفْعٌ')} : le mot est figé, à une place de ${ar('نَصْبٌ')}.`,'<b>اِنْتَبِهْ لِلتَّنْوِينِ:</b> «وَنَادَىٰ نُوحٌ رَبَّهُ» (هُود ٤٥) فَاعِلٌ مُنَوَّنٌ، وَ«يَا نُوحُ» بِلَا تَنْوِينٍ. وَلَيْسَتْ هَذِهِ الضَّمَّةُ عَلَامَةَ رَفْعٍ، بَلْ هُوَ مَبْنِيٌّ فِي مَحَلِّ نَصْبٍ.')}</p></div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Figé, mais sur quoi ?','يُبْنَى عَلَى مَا يُرْفَعُ بِهِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Pas toujours sur la ḍamma ! Demande-toi : « Au رَفْعٌ, quel signe porte ce mot ? » C’est ce signe-là qui reste.','لَيْسَ عَلَى الضَّمِّ دَائِمًا. اِسْأَلْ: بِمَ يُرْفَعُ هَذَا الِاسْمُ؟ فَعَلَيْهِ يُبْنَى.')}</p>
    </div>
    ${ROWS([['raf',['يَا إِبْرَاهِيمُ أَعْرِضْ عَنْ هَٰذَا','11:76'],'عَلَى الضَّمِّ',{fr:'« Ô Abraham, laisse cela. » Au رَفْعٌ, une ḍamma : elle reste.',ar:'يُرْفَعُ بِالضَّمَّةِ.'}],
            ['muq',['أَلْقِهَا يَا مُوسَىٰ','20:19'],'عَلَى الضَّمِّ الْمُقَدَّرِ',{fr:'« Jette-le, ô Moïse ! » L’alif final ne laisse entendre aucune voyelle : la ḍamma est supposée.',ar:'الضَّمَّةُ مُقَدَّرَةٌ عَلَى الْأَلِفِ.'}],
            ['far',['يَا مُعَلِّمَانِ',null],'عَلَى الْأَلِفِ',{fr:'« Ô vous deux, les maîtres ! » Un duel est au رَفْعٌ par l’alif : l’alif reste.',ar:'الْمُثَنَّى يُرْفَعُ بِالْأَلِفِ.'}],
            ['far',['يَا مُعَلِّمُونَ',null],'عَلَى الْوَاوِ',{fr:'« Ô maîtres ! » Ce pluriel est au رَفْعٌ par le و : le و reste.',ar:'جَمْعُ الْمُذَكَّرِ السَّالِمُ يُرْفَعُ بِالْوَاوِ.'}]])}
    ${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Annexé : au نَصْبٌ','الْمُنَادَى الْمُضَافُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Dès que le mot appelé s’appuie sur un autre, il redevient un nom ordinaire, au نَصْبٌ. À toi de reconnaître le signe : tu les connais tous depuis la leçon 5.','إِذَا أُضِيفَ الْمُنَادَى نُصِبَ. وَعَلَامَاتُ النَّصْبِ هِيَ الَّتِي عَرَفْتَهَا فِي الدَّرْسِ الْخَامِسِ.')}</p>
    </div>
    ${ROWS([['zah',['يَا نِسَاءَ النَّبِيِّ','33:32'],'الْفَتْحَةُ',{fr:'« Ô femmes du Prophète ! » Le signe de base.',ar:'مَنْصُوبٌ بِالْفَتْحَةِ.'}],
            ['far',['يَا بَنِي إِسْرَائِيلَ','2:40'],'الْيَاءُ',{fr:'« Ô fils d’Israël ! » C’était بَنِينَ : le ن tombe devant le complément du nom.',ar:'مُلْحَقٌ بِجَمْعِ الْمُذَكَّرِ السَّالِمِ، وَحُذِفَتِ النُّونُ لِلْإِضَافَةِ.'}],
            ['far',['يَا صَاحِبَيِ السِّجْنِ','12:39'],'الْيَاءُ',{fr:'« Ô mes deux compagnons de prison ! » Un duel : صَاحِبَيْنِ, dont le ن est tombé.',ar:'مُثَنًّى حُذِفَتْ نُونُهُ لِلْإِضَافَةِ.'}],
            ['far',['يَا ذَا الْقَرْنَيْنِ','18:94'],'الْأَلِفُ',{fr:'« Ô Dhou l-Qarnayn ! » ذُو est l’un des cinq noms : son نَصْبٌ se fait par l’alif.',ar:'مِنَ الْأَسْمَاءِ الْخَمْسَةِ.'}]])}
    <div class="note">${T('Dans une annexion, le mot peut viser une personne très précise : cela ne change rien. Il n’est plus seul, donc il est au نَصْبٌ. Le détail des signes complète le livre.','وَالْمُضَافُ مَنْصُوبٌ وَإِنْ دَلَّ عَلَى مُعَيَّنٍ. وَتَفْصِيلُ الْعَلَامَاتِ زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Deux autres mots au نَصْبٌ','مَنْصُوبَانِ آخَرَانِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Le tanwîn est ton indice. S’il reste après يَا, le mot est au نَصْبٌ : soit une suite le complète, soit il ne vise personne en particulier.','التَّنْوِينُ عَلَامَةٌ لَكَ: إِذَا بَقِيَ بَعْدَ «يَا» فَالِاسْمُ مَنْصُوبٌ.')}</p>
    </div>
    ${ROWS([['nak',['يَا حَسْرَةً عَلَى الْعِبَادِ','36:30'],'شَبِيهٌ بِالْمُضَافِ',{fr:'« Ô regret pour les serviteurs ! » Regret pour qui ? La suite complète حَسْرَةً, sans annexion.',ar:'«عَلَى الْعِبَادِ» يُكَمِّلُ مَعْنَى «حَسْرَةً».'}],
            ['nak',['يَا طَالِبًا لِلْعِلْمِ',null],'شَبِيهٌ بِالْمُضَافِ',{fr:'« Ô toi qui cherches la science ! » Compare : يَا طَالِبَ الْعِلْمِ, annexé, sans tanwîn.',ar:'وَلَوْ أَضَفْتَ لَقُلْتَ: «يَا طَالِبَ الْعِلْمِ».'}],
            ['far',['يَا مُسَافِرًا، لَا تَنْسَ الدُّعَاءَ',null],'نَكِرَةٌ غَيْرُ مَقْصُودَةٍ',{fr:'« Ô voyageur, qui que tu sois, n’oublie pas l’invocation. » Un panneau au bord de la route : il ne vise personne.',ar:'لَا يُرَادُ بِهِ مُسَافِرٌ مُعَيَّنٌ.'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`<b>Même mot, autre intention.</b> À un voyageur devant toi, tu dis ${ar('يَا مُسَافِرُ')}. À tous ceux qui passeront : ${ar('يَا مُسَافِرًا')}.`,'<b>النِّيَّةُ تُغَيِّرُ الْإِعْرَابَ:</b> تَقُولُ لِمَنْ هُوَ أَمَامَكَ: «يَا مُسَافِرُ»، وَلِكُلِّ مَنْ يَمُرُّ: «يَا مُسَافِرًا».')}</p></div>
    <div class="note">${T(`En 36:30, trois livres d’analyse disent « complété, sans annexion » ; Ibn an-Naḥḥâs y voit un mot indéfini. D’autres encore font de ${ar('حَسْرَةً')} un nom d’action, l’appelé étant sous-entendu. Dans tous les cas : ${ar('نَصْبٌ')}. Les noms de ces deux sortes complètent le livre.`,'فِي يس ٣٠ قَالَ ثَلَاثَةٌ مِنَ الْمُعْرِبِينَ: شَبِيهٌ بِالْمُضَافِ، وَقَالَ ابْنُ النَّحَّاسِ: نَكِرَةٌ، وَقِيلَ: مَصْدَرٌ وَالْمُنَادَى مَحْذُوفٌ. وَهُوَ مَنْصُوبٌ عَلَى كُلِّ حَالٍ. وَتَسْمِيَةُ النَّوْعَيْنِ زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Appeler sans يَا','النِّدَاءُ بِلَا «يَا»')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Tu dis رَبَّنَا dans tes invocations. C’est un appel ! La particule est sous-entendue, mais la règle ne bouge pas.','تَقُولُ فِي دُعَائِكَ: «رَبَّنَا»، وَهَذَا نِدَاءٌ حُذِفَ حَرْفُهُ، وَالْحُكْمُ لَا يَتَغَيَّرُ.')}</p>
    </div>
    ${ROWS([['mab',['يُوسُفُ أَعْرِضْ عَنْ هَٰذَا','12:29'],'مَبْنِيٌّ',{fr:'« Joseph, laisse cela. » L’ordre qui suit montre qu’on lui parle. Seul et visé : ḍamma.',ar:'أَيْ: يَا يُوسُفُ.'}],
            ['nasb',['رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً','2:201'],'مَنْصُوبٌ',{fr:'« Notre Seigneur, donne-nous un bien ici-bas. » رَبَّ est annexé à ـنَا : fatḥa.',ar:'أَيْ: يَا رَبَّنَا، وَهُوَ مُضَافٌ.'}],
            ['muq',['رَبِّ اشْرَحْ لِي صَدْرِي','20:25'],'مَنْصُوبٌ',{fr:'« Mon Seigneur, ouvre-moi la poitrine. » C’était رَبِّي : le ي de « mon » est tombé, sa kasra reste. La fatḥa est donc supposée.',ar:'مُضَافٌ إِلَى يَاءِ الْمُتَكَلِّمِ الْمَحْذُوفَةِ، وَالْفَتْحَةُ مُقَدَّرَةٌ.'}],
            ['mab',['سُبْحَانَكَ اللَّهُمَّ','10:10'],'مَبْنِيٌّ',{fr:'« Gloire à Toi, ô Allah ! » Le مَّ final remplace يَا. Le nom d’Allah est figé sur la ḍamma du هُ.',ar:'الْمِيمُ الْمُشَدَّدَةُ عِوَضٌ عَنْ «يَا».'}]])}
    <div class="note">${T('Cet écran complète le livre.','وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('أَيُّهَا, puis la méthode','«أَيُّهَا»، ثُمَّ الطَّرِيقَةُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('يَا n’aime pas se coller à أَلْ. Pour appeler « l’être humain », l’arabe glisse donc un mot entre les deux : أَيُّ. C’est lui, l’appelé !','لَا تَدْخُلُ «يَا» عَلَى مَا فِيهِ «أَلْ» غَالِبًا، فَنَأْتِي بِـ«أَيُّ» بَيْنَهُمَا، وَهِيَ الْمُنَادَى.')}</p>
    </div>
    ${SENT([['يَا','82:6','harf',HN],['أَيُّهَا','82:6','mab',MND],['الْإِنْسَانُ','82:6','raf','بَدَلٌ']],'Ô être humain…')}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`<b>${ar('هَا')}</b> attire l’attention, et le nom avec ${ar('أَلْ')} suit la ḍamma de ${ar('أَيُّ')} (${ar('بَدَلٌ')} ; d’autres disent ${ar('عَطْفُ بَيَانٍ')} ou ${ar('نَعْتٌ')}). Seule exception courante, le nom d’Allah : ${ar('يَا أَللَّهُ')}.`,'<b>«هَا»</b> لِلتَّنْبِيهِ، وَمَا بَعْدَهَا بَدَلٌ، وَقِيلَ: عَطْفُ بَيَانٍ أَوْ نَعْتٌ. وَنَقُولُ «يَا أَللَّهُ» بِلَا «أَيُّ».')}</p></div>
    <div class="note">${T(`<b>Un sosie.</b> Dans ${ar('يَا لَيْتَنِي')} (78:40), « si seulement je… », c’est une particule qui suit ${ar('يَا')} : on n’appelle personne. Ce sosie et ${ar('أَيُّهَا')} complètent le livre.`,'<b>شَبِيهٌ:</b> «يَا» فِي «يَا لَيْتَنِي» (النَّبَأ ٤٠) لِلتَّنْبِيهِ، وَلَا مُنَادَى. وَهَذَا وَ«أَيُّهَا» زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>
    <div class="card" style="margin-top:12px">
      <p style="margin:0 0 8px">${T('<b>1. Trouve l’appelé.</b> Un nom après يَا, ou sans elle, à qui l’on parle.','<b>١. عَيِّنِ الْمُنَادَى</b>، وَقَدْ يُحْذَفُ حَرْفُ النِّدَاءِ.')}</p>
      <p style="margin:0 0 8px">${T('<b>2. A-t-il une suite qui le complète ?</b> Oui : نَصْبٌ.','<b>٢. هَلْ هُوَ مُضَافٌ أَوْ شَبِيهٌ بِهِ؟</b> فَهُوَ مَنْصُوبٌ.')}</p>
      <p style="margin:0">${T('<b>3. Seul : vise-t-il quelqu’un ?</b> Oui : figé sur le signe de son رَفْعٌ. Non : نَصْبٌ.','<b>٣. إِنْ كَانَ مُفْرَدًا</b>: فَالْمُعَيَّنُ يُبْنَى عَلَى مَا يُرْفَعُ بِهِ، وَغَيْرُ الْمُعَيَّنِ يُنْصَبُ.')}</p>
    </div>${REPLAY()}`
];

/* ---------- 3. Laboratoire ----------
   Atelier 1 (phrases d'école) : b = le mot sans sa fin ; o = ses fins [figé, نَصْبٌ avec tanwîn, نَصْبٌ sans tanwîn] ;
     c = suites [aucune, annexée, avec لِـ] ; fr = le sens pour chaque sorte. GOALS = [mot, sorte à construire].
     Sortes : 0 = seul et visé, 1 = seul, n'importe qui, 2 = annexé, 3 = complété sans annexion.
     sw = [suite, vise-t-on quelqu'un ?]. START = réglage de départ, toujours faux.
   Atelier 2 : h = place du mot appelé ; s = sa sorte.
   Atelier 3 (mots d'école) : t = le mot au رَفْعٌ ; s = son signe ; o = [bon appel, deux erreurs]. */
const FRAMES = [
  {b:'طَالِب', o:['طَالِبُ','طَالِبًا','طَالِبَ'], c:['','الْعِلْمِ','لِلْعِلْمِ'], fr:['À un élève devant toi : « Ô élève ! »','À tout élève, quel qu’il soit : « Ô élève ! »','Annexé : « Ô chercheur de science ! »','Avec لِـ : « Ô toi qui cherches la science ! »']},
  {b:'قَارِئ', o:['قَارِئُ','قَارِئًا','قَارِئَ'], c:['','الْقُرْآنِ','لِلْقُرْآنِ'], fr:['À un lecteur devant toi : « Ô lecteur ! »','À tout lecteur, quel qu’il soit : « Ô lecteur ! »','Annexé : « Ô lecteur du Coran ! »','Avec لِـ : « Ô toi qui lis le Coran ! »']},
  {b:'سَائِق', o:['سَائِقُ','سَائِقًا','سَائِقَ'], c:['','السَّيَّارَةِ','لِلسَّيَّارَةِ'], fr:['À un conducteur devant toi : « Ô conducteur ! »','À tout conducteur, quel qu’il soit : « Ô conducteur ! »','Annexé : « Ô conducteur de la voiture ! »','Avec لِـ : « Ô toi qui conduis la voiture ! »']}
];
const GOALS = [[0,0],[0,2],[0,1],[0,3],[1,2],[1,0],[2,1],[1,3],[2,2]];
const START = [[0,0],[0,1],[0,1],[1,1]];
const kindOf = s => s[0] ? s[0]+1 : s[1] ? 0 : 1;
const KIND = ['msol','mvag','mann','msha'];
const ENDS = [0,1,2,1];
const BUT = ['نَادِ وَاحِدًا أَمَامَكَ، بِكَلِمَةٍ وَاحِدَةٍ','نَادِ أَيَّ وَاحِدٍ، بِكَلِمَةٍ وَاحِدَةٍ','نَادِ بِالْإِضَافَةِ','نَادِ بِشَبِيهٍ بِالْمُضَافِ'];
const SAYS = [
  {fr:'Seul, et il vise quelqu’un : figé sur la ḍamma, sans tanwîn.', ar:'مُفْرَدٌ مُعَيَّنٌ، فَهُوَ مَبْنِيٌّ عَلَى الضَّمِّ.'},
  {fr:'Seul, mais il ne vise personne : نَصْبٌ, avec le tanwîn.', ar:'نَكِرَةٌ غَيْرُ مَقْصُودَةٍ، فَهُوَ مَنْصُوبٌ مُنَوَّنٌ.'},
  {fr:'Annexé à ce qui suit : نَصْبٌ, et l’annexion chasse le tanwîn.', ar:'مُضَافٌ، فَهُوَ مَنْصُوبٌ بِلَا تَنْوِينٍ.'},
  {fr:'Une suite le complète, mais sans annexion : نَصْبٌ, avec le tanwîn.', ar:'شَبِيهٌ بِالْمُضَافِ، فَهُوَ مَنْصُوبٌ مُنَوَّنٌ.'}];
const LAB = [
  {k:'tap', ref:'21:62', words:['أَأَنْتَ','فَعَلْتَ','هَٰذَا','بِآلِهَتِنَا','يَا','إِبْرَاهِيمُ'], h:5, s:'msol', fr:'« Est-ce toi qui as fait cela à nos divinités, ô Abraham ? » L’appel est à la fin. Un nom propre, sans suite : figé sur la ḍamma.', arr:'عَلَمٌ مُفْرَدٌ مَبْنِيٌّ عَلَى الضَّمِّ.'},
  {k:'tap', ref:'5:59', words:['قُلْ','يَا','أَهْلَ','الْكِتَابِ'], h:2, s:'mann', fr:'« Dis : ô gens du Livre… » Les gens de quoi ? الْكِتَابِ complète أَهْلَ : annexion, donc نَصْبٌ.', arr:'مُضَافٌ مَنْصُوبٌ، وَ«الْكِتَابِ» مُضَافٌ إِلَيْهِ.'},
  {k:'tap', ref:'12:29', words:['يُوسُفُ','أَعْرِضْ','عَنْ','هَٰذَا'], h:0, s:'msol', fr:'« Joseph, laisse cela. » Pas de يَا, mais on lui donne un ordre : on l’appelle. Seul et visé.', arr:'حُذِفَ حَرْفُ النِّدَاءِ، وَهُوَ عَلَمٌ مُفْرَدٌ.'},
  {k:'tap', ref:'26:116', words:['لَئِنْ','لَمْ','تَنْتَهِ','يَا','نُوحُ','لَتَكُونَنَّ','مِنَ','الْمَرْجُومِينَ'], h:4, s:'msol', fr:'« Si tu ne cesses pas, ô Noé, tu seras lapidé. » L’appel est au milieu. Le verbe qui suit ne complète pas نُوحُ : le mot est seul.', arr:'عَلَمٌ مُفْرَدٌ، وَالنِّدَاءُ مُعْتَرِضٌ.'},
  {k:'tap', ref:'34:13', words:['اعْمَلُوا','آلَ','دَاوُودَ','شُكْرًا'], h:1, s:'mann', fr:'« Œuvrez, famille de David, par gratitude. » يَا est sous-entendue. آلَ s’appuie sur دَاوُودَ : annexion.', arr:'حُذِفَ حَرْفُ النِّدَاءِ، وَ«آلَ» مُضَافٌ مَنْصُوبٌ.'},
  {k:'tap', ref:'36:30', words:['يَا','حَسْرَةً','عَلَى','الْعِبَادِ'], h:1, s:'msha', fr:'« Ô regret pour les serviteurs ! » La suite complète حَسْرَةً, mais le tanwîn est resté : pas d’annexion. (D’autres analyses existent, toutes au نَصْبٌ.)', arr:'«عَلَى الْعِبَادِ» يُكَمِّلُ مَعْنَاهُ، وَالتَّنْوِينُ بَاقٍ. وَقِيلَ غَيْرُ ذَلِكَ، وَهُوَ مَنْصُوبٌ عَلَى كُلِّ حَالٍ.'},
  {k:'tap', ref:'65:10', words:['فَاتَّقُوا','اللَّهَ','يَا','أُولِي','الْأَلْبَابِ'], h:3, s:'mann', fr:'« Craignez Allah, ô gens doués d’intelligence. » أُولِي veut dire « ceux qui ont » : il lui faut un complément. نَصْبٌ par le ي.', arr:'«أُولِي» مُضَافٌ مَنْصُوبٌ بِالْيَاءِ.'},
  {k:'tap', ref:'11:44', words:['وَيَا','سَمَاءُ','أَقْلِعِي'], h:1, s:'msol', fr:'« Ô ciel, arrête-toi ! » Un nom commun, mais un ciel précis. Le verbe est l’ordre qu’on lui donne, pas un complément.', arr:'نَكِرَةٌ مَقْصُودَةٌ مَبْنِيَّةٌ عَلَى الضَّمِّ.'},
  {k:'tap', ref:'2:201', words:['رَبَّنَا','آتِنَا','فِي','الدُّنْيَا','حَسَنَةً'], h:0, s:'mann', fr:'« Notre Seigneur, donne-nous un bien ici-bas. » Le complément est collé : ـنَا, « notre ». C’est une annexion.', arr:'«رَبَّ» مُضَافٌ، وَ«نَا» مُضَافٌ إِلَيْهِ.'}
];
const SIGN = [
  {t:'مُعَلِّمٌ', s:'rdam', b:'dam', o:['يَا مُعَلِّمُ','يَا مُعَلِّمًا','يَا مُعَلِّمٌ'], fr:'La ḍamma reste, le tanwîn part.', arr:'تَبْقَى الضَّمَّةُ وَيَذْهَبُ التَّنْوِينُ.'},
  {t:'مُعَلِّمَانِ', s:'ralf', b:'alif', o:['يَا مُعَلِّمَانِ','يَا مُعَلِّمَيْنِ','يَا مُعَلِّمَانُ'], fr:'Un duel : l’alif reste, et le ن garde sa kasra.', arr:'مُثَنًّى يُرْفَعُ بِالْأَلِفِ.'},
  {t:'مُعَلِّمُونَ', s:'rwaw', b:'waw', o:['يَا مُعَلِّمُونَ','يَا مُعَلِّمِينَ','يَا مُعَلِّمُونُ'], fr:'Un pluriel en ـُونَ : le و reste.', arr:'جَمْعُ مُذَكَّرٍ سَالِمٌ يُرْفَعُ بِالْوَاوِ.'},
  {t:'خَدِيجَةُ', s:'rdam', b:'dam', o:['يَا خَدِيجَةُ','يَا خَدِيجَةَ','يَا خَدِيجَةٌ'], fr:'Un nom propre : la ḍamma reste. Il n’avait déjà pas de tanwîn.', arr:'عَلَمٌ يُرْفَعُ بِالضَّمَّةِ.'},
  {t:'عِيسَى', s:'rdmq', b:'damq', o:['يَا عِيسَى','يَا عِيسًى','يَا عِيسُ'], fr:'Rien ne bouge à l’oreille : la ḍamma est supposée sur l’alif.', arr:'الضَّمَّةُ مُقَدَّرَةٌ عَلَى الْأَلِفِ.'},
  {t:'رِجَالٌ', s:'rdam', b:'dam', o:['يَا رِجَالُ','يَا رِجَالًا','يَا رِجَالٌ'], fr:'Un pluriel, oui, mais pas en ـُونَ : il est au رَفْعٌ par la ḍamma.', arr:'جَمْعُ تَكْسِيرٍ يُرْفَعُ بِالضَّمَّةِ.'},
  {t:'مُسَافِرُونَ', s:'rwaw', b:'waw', o:['يَا مُسَافِرُونَ','يَا مُسَافِرِينَ','يَا مُسَافِرُونُ'], fr:'Le و reste. Avec le ي, tu ne viserais personne en particulier.', arr:'يُبْنَى عَلَى الْوَاوِ.'},
  {t:'طَالِبَاتٌ', s:'rdam', b:'dam', o:['يَا طَالِبَاتُ','يَا طَالِبَاتٍ','يَا طَالِبَاتٌ'], fr:'Un pluriel en ـَات : ḍamma au رَفْعٌ, donc ḍamma dans l’appel.', arr:'جَمْعُ مُؤَنَّثٍ سَالِمٌ يُرْفَعُ بِالضَّمَّةِ.'},
  {t:'مُسَافِرَانِ', s:'ralf', b:'alif', o:['يَا مُسَافِرَانِ','يَا مُسَافِرَيْنِ','يَا مُسَافِرَانُ'], fr:'Un duel : l’alif reste.', arr:'يُبْنَى عَلَى الْأَلِفِ.'}
];
const LSETS = [['msol','mann','msha'], ['rdam','rdmq','ralf','rwaw']];
const HINTA = {fr:'Relis la consigne : le mot a-t-il une suite ? Sinon, vise-t-il quelqu’un ?', ar:'هَلْ لِلْكَلِمَةِ مَا يُكَمِّلُهَا؟ وَإِلَّا فَهَلْ يُرَادُ بِهَا مُعَيَّنٌ؟'};
const HINTE = {fr:'Seul et visé : ḍamma. Annexé : une fatḥa sans tanwîn. Sinon, le tanwîn reste.', ar:'الْمُفْرَدُ الْمُعَيَّنُ يُضَمُّ، وَالْمُضَافُ لَا يُنَوَّنُ، وَمَا سِوَاهُمَا يُنَوَّنُ.'};
const ASK = [
  {fr:'Question 1 : touche le nom de celui (ou de ce) qu’on appelle.', ar:'السُّؤَالُ ١: الْمِسِ الْمُنَادَى.'},
  {fr:'Question 2 : de quelle sorte est-il ?', ar:'السُّؤَالُ ٢: مَا نَوْعُ الْمُنَادَى؟'}];
const HINT = [
  {fr:'Cherche يَا : le mot est juste après. Sans يَا, demande : à qui parle-t-on ?', ar:'اِبْحَثْ بَعْدَ «يَا»، فَإِنْ لَمْ تَجِدْهَا فَاسْأَلْ: مَنِ الْمُخَاطَبُ؟'},
  {fr:'Ce qui suit complète-t-il le nom, « … de quoi ? », ou est-ce une nouvelle phrase ? Et le tanwîn ?', ar:'هَلْ مَا بَعْدَهُ يُكَمِّلُ مَعْنَاهُ، أَمْ هُوَ كَلَامٌ جَدِيدٌ؟ وَهَلْ هُوَ مُنَوَّنٌ؟'}];
const ASK3 = [
  {fr:'Voici le mot au رَفْعٌ. Quel est son signe ?', ar:'هَذَا الِاسْمُ مَرْفُوعٌ، فَمَا عَلَامَةُ رَفْعِهِ؟'},
  {fr:'La personne, ou le groupe, est devant toi. Appelle !', ar:'الْمُنَادَى أَمَامَكَ، فَنَادِهِ!'}];
const HINT3 = [
  {fr:'Un seul ? Deux ? Plusieurs, en ـُونَ ? Et si la fin est un alif, entends-tu une voyelle ?', ar:'هَلْ هُوَ مُفْرَدٌ أَمْ مُثَنًّى أَمْ جَمْعُ مُذَكَّرٍ سَالِمٌ؟ وَهَلْ آخِرُهُ أَلِفٌ؟'},
  {fr:'Garde le signe du رَفْعٌ, et enlève le tanwîn s’il y en a un.', ar:'أَبْقِ عَلَامَةَ الرَّفْعِ، وَاحْذِفِ التَّنْوِينَ.'}];
if (saved.lab21){ L21.ui.lab.sk = saved.lab21.sk || {}; L21.ui.lab.st = saved.lab21.st || {}; L21.ui.lab.la = saved.lab21.la || {}; }
const keep = d => { saved.lab21 = {sk:d.sk, st:d.st, la:d.la}; persist(); };
const picker = (n, cur, done, attr) => `<div class="word-pick small5" role="group">${[...Array(n).keys()].map(i=>`<button type="button" ${attr}="${i}" class="${i===cur?'on':''} ${done[i]?'found':''}" aria-label="${T('Passage','الْمَقْطَعُ')} ${AN(i+1)}">${AN(i+1)}</button>`).join('')}</div>`;
const count = (o, n) => `<p class="step-label">${T(`${Object.keys(o).length} / ${n} réussis`,`${AN(Object.keys(o).length)} / ${AN(n)}`)}</p>`;
const nextBtn = () => `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l21next="1">${T('Suivant','التَّالِي')}</button></div>`;
const optBtn = (id, a, fr, d) => `<button type="button" data-l21a="${id}" class="${d.bad===id?'wrong':''}"><span lang="ar">${a}</span>${fr?T(`<small>${fr}</small>`,''):''}</button>`;
const ask = (d, hint, q) => `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(hint)}` : L(q)}</p>`;
const msg = w => `<div class="lab-msg">${T(w.fr, w.arr)}</div>`;
const signs = (n, html) => `<div class="signs ${n===3?'':'c2'}" role="group">${html}</div>`;
const catBtns = (ks, d) => signs(ks.length, ks.map(k=>optBtn(k, CATS[k].sar||CATS[k].ar, CATS[k].sfr||CATS[k].fr, d)).join(''));
const swOf = d => d.sw || START[GOALS[d.k][1]];
const labBuild = d => {
  const [f, goal] = GOALS[d.k], w = FRAMES[f], sw = swOf(d), kind = kindOf(sw), full = d.n===2, c = CATS[KIND[goal]];
  const tog = (id, on, a, fr) => `<button type="button" data-l21s="${id}" aria-pressed="${on}" ${on?'style="border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)"':''}><span lang="ar">${a}</span>${T(`<small>${fr}</small>`,'')}</button>`;
  return `${picker(GOALS.length, d.k, d.sk, 'data-l21k')}
    <p class="step-label">${T('L’appel à construire','الْمَطْلُوبُ')}</p>
    <div class="card" style="text-align:center"><p style="margin:0">${T(`<b>${w.fr[goal]}</b>`, BUT[goal])}</p></div>
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq"><button type="button" lang="ar" disabled>يَا</button><button type="button" lang="ar" disabled class="${full?`on ${c.col}`:''}">${full ? w.o[ENDS[goal]] : w.b+'…'}</button>${sw[0] ? `<button type="button" lang="ar" disabled>${w.c[sw[0]]}</button>` : ''}</div>
      <div>${refTag(null)}</div>
      ${full ? `<div style="margin-top:6px"><span class="chip ${c.col}">${ar(c.ar)}</span></div>${msg({fr:SAYS[goal].fr, arr:SAYS[goal].ar})}` : ''}
    </div>
    ${full ? nextBtn() : d.n===1 ? `${ask(d, HINTE, {fr:'Bien construit ! Quelle fin donnes-tu au mot appelé ?', ar:'أَحْسَنْتَ! فَكَيْفَ تَنْطِقُ آخِرَ الْمُنَادَى؟'})}${signs(3, w.o.map((x,i)=>optBtn('e'+i, x, '', d)).join(''))}`
    : `${ask(d, HINTA, {fr:'Choisis la suite du mot. S’il est seul, choisis aussi à qui tu parles.', ar:'اِخْتَرْ مَا بَعْدَ الْمُنَادَى، وَإِنْ كَانَ وَحْدَهُ فَاخْتَرْ مَنْ تُنَادِي.'})}
    ${signs(3, tog('s0', sw[0]===0, 'وَحْدَهُ', 'seul') + tog('s1', sw[0]===1, w.c[1], 'annexé') + tog('s2', sw[0]===2, w.c[2], 'avec لِـ'))}
    ${sw[0] ? '' : signs(2, tog('w1', !!sw[1], 'مُعَيَّنٌ', 'celui-là, devant moi') + tog('w0', !sw[1], 'غَيْرُ مُعَيَّنٍ', 'n’importe lequel'))}
    <div class="center" style="margin-top:12px"><button class="btn" type="button" data-l21a="ok">${T('Vérifier mon appel','تَحَقَّقْ')}</button></div>`}
    ${count(d.sk, GOALS.length)}`;
};
const labFind = d => {
  const w = LAB[d.w], full = d.n===2, c = CATS[w.s];
  const cls = i => d.n>0 && i===w.h ? `on ${full?c.col:'mar'}` : d.bad===String(i) ? 'wrong' : '';
  return `${picker(LAB.length, d.w, d.st, 'data-l21w')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" data-l21t="${i}" class="${cls(i)}" ${d.n>0?'disabled':''}>${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${full ? `<div style="margin-top:6px"><span class="chip ${c.col}">${ar(c.ar)}</span></div>${msg(w)}` : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT[d.n], ASK[d.n])}${d.n===1 ? catBtns(LSETS[0], d) : ''}`}
    ${count(d.st, LAB.length)}`;
};
/* Ordre des trois appels proposés : décalé selon le mot, pour que le bon ne soit pas toujours à la même place. */
const turn = x => [0,1,2].map(i => (i + x) % 3);
const labSign = d => {
  const w = SIGN[d.x], full = d.n===2, c = CATS[w.s];
  return `${picker(SIGN.length, d.x, d.la, 'data-l21x')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq"><button type="button" lang="ar" disabled class="${full?'on mab':''}">${full ? w.o[0] : w.t}</button></div>
      <div>${refTag(null)} ${d.n>0 ? `<span class="chip ${c.col}">${ar(c.ar)}</span>` : ''}</div>
      ${full ? `${msg(w)}<p class="formule" lang="ar" dir="rtl">${phrase(SO(w.b))}</p>` : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT3[d.n], ASK3[d.n])}${d.n===1 ? signs(3, turn(d.x).map(i=>optBtn('o'+i, w.o[i], '', d)).join('')) : catBtns(LSETS[1], d)}`}
    ${count(d.la, SIGN.length)}`;
};
const TABS = [
  {t:['Construire','الْبِنَاءُ'], h:['Appelle exactement cela','نَادِ كَمَا يُطْلَبُ'], p:['Le même mot, quatre appels. Choisis sa suite et la personne visée : sa fin en dépend.','كَلِمَةٌ وَاحِدَةٌ وَأَرْبَعَةُ نِدَاءَاتٍ، وَآخِرُهَا يَتَغَيَّرُ بِحَسَبِ مَا تَخْتَارُ.'], f:labBuild},
  {t:['Trouver','الْبَحْثُ'], h:['Qui appelle-t-on ?','مَنِ الْمُنَادَى؟'], p:['Trouve l’appelé dans le verset : au début, au milieu, à la fin, parfois sans يَا. Puis dis de quelle sorte il est.','اِبْحَثْ عَنِ الْمُنَادَى فِي الْآيَةِ، وَقَدْ يُحْذَفُ حَرْفُ النِّدَاءِ، ثُمَّ بَيِّنْ نَوْعَهُ.'], f:labFind},
  {t:['Le signe','الْعَلَامَةُ'], h:['Du رَفْعٌ à l’appel','مِنَ الرَّفْعِ إِلَى النِّدَاءِ'], p:['Un mot seul se fige sur le signe de son رَفْعٌ. Trouve ce signe, puis appelle.','الْمُفْرَدُ الْمُعَيَّنُ يُبْنَى عَلَى مَا يُرْفَعُ بِهِ. عَيِّنِ الْعَلَامَةَ ثُمَّ نَادِ.'], f:labSign}
];
L21.renderLab = () => {
  const d = L21.ui.lab, t = TABS[d.m];
  return `
    <p class="kicker">${T('Étape 3 · Laboratoire de l’appel','الْخُطْوَةُ ٣ · مُخْتَبَرُ النِّدَاءِ')}</p>
    <h1>${T(...t.h)}</h1>
    <div class="lab-tabs c3" role="group">${TABS.map((x,i)=>`<button type="button" class="ghost ${d.m===i?'on':''}" aria-pressed="${d.m===i}" data-l21m="${i}">${T(...x.t)}</button>`).join('')}</div>
    <div class="prof">${PROF()}<p>${T(...t.p)}</p></div>
    ${t.f(d)}`;
};
L21.onClick = e => {
  const d = L21.ui.lab, hit = k => { const b = e.target.closest(`[data-l21${k}]`); return b && b.dataset['l21'+k]; };
  const go = o => { Object.assign(d, {n:0, bad:null, sw:null}, o); render(); return true; };
  const next = (n, cur, done) => { const left = [...Array(n).keys()].map(k=>(cur+1+k)%n); return left.find(k=>!done[k]) ?? left[0]; };
  const m = hit('m'), pk = hit('k'), pw = hit('w'), px = hit('x'), s = hit('s');
  if (m) return go({m:+m});
  if (pk) return go({k:+pk});
  if (pw) return go({w:+pw});
  if (px) return go({x:+px});
  if (hit('next')) return go([{k:next(GOALS.length, d.k, d.sk)}, {w:next(LAB.length, d.w, d.st)}, {x:next(SIGN.length, d.x, d.la)}][d.m]);
  if (s){ const sw = [...swOf(d)]; sw[s[0]==='s' ? 0 : 1] = +s[1]; d.sw = sw; d.bad = null; render(true); return true; }
  const v = hit('t') || hit('a'); if (!v) return false;
  const goal = GOALS[d.k][1];
  const steps = d.m===0 ? [kindOf(swOf(d))===goal ? 'ok' : '-', 'e'+ENDS[goal]] : d.m===1 ? [String(LAB[d.w].h), LAB[d.w].s] : [SIGN[d.x].s, 'o0'];
  if (v === steps[d.n]){
    d.n++; d.bad = null;
    if (d.n===steps.length){ [d.sk, d.st, d.la][d.m][[d.k, d.w, d.x][d.m]] = 1; keep(d); }
  } else d.bad = v;
  render(true); return true;
};

/* ---------- 4. Versets ---------- */
L21.exTitle = {fr:'Les appels du Coran', ar:'النِّدَاءُ فِي الْآيَاتِ'};
L21.exProf = {fr:'Trouve d’abord l’appelé, puis regarde ce qui le suit : un complément, ou une nouvelle phrase ? Le dernier verset est un sosie.',
              ar:'عَيِّنِ الْمُنَادَى أَوَّلًا، ثُمَّ انْظُرْ إِلَى مَا بَعْدَهُ. وَانْتَبِهْ لِلْآيَةِ الْأَخِيرَةِ.'};
L21.exLegend = () => `<div class="legend">${['nid','mnbn','mnsb','fiil','fail','mafb','reste'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …]) */
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', note); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], x[2]));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
const TOI = ['Son sujet est caché : أَنْتَ.','وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «أَنْتَ».'];
const DUA = ['L’impératif, adressé à Allah, est une demande. Son sujet est caché : أَنْتَ.','وَهُوَ لِلدُّعَاءِ، وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «أَنْتَ».'];
const ELLE = ['ـي', FX('suk'), ['« Toi », au féminin.','وَهِيَ يَاءُ الْمُخَاطَبَةِ.']];
const INNA = ['Une nouvelle phrase commence : elle ne complète pas l’appelé.','وَهُوَ أَوَّلُ جَوَابِ النِّدَاءِ.'];
const SEUL = ['Seul, et il vise quelqu’un.','وَهُوَ مُفْرَدٌ عَلَمٌ.'], VISE = ['Un nom commun, seul, qui vise une chose précise.','وَهُوَ نَكِرَةٌ مَقْصُودَةٌ.'];
L21.verses = [
  {ref:'11:46', tr:'Il dit : « Ô Noé, il n’est pas de ta famille… »', words:[
    M('قَالَ', V(Q('madi','fat')), ['Son sujet est caché : هُوَ, Allah.','وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ».']),
    M('يَا', NI),
    M('نُوحُ', SO('dam'), SEUL),
    M('إِنَّهُ', [['إِنَّـ',H('fat'),INNA],['ـهُ',O(X('inna','nasb','dam'))]]),
    M('لَيْسَ', V(Q('madik','fat')), ['Une sœur de كَانَ. Son nom est caché : هُوَ.','وَاسْمُهُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ».']),
    M('مِنْ', H('suk')),
    M('أَهْلِكَ', [['أَهْلِـ',MJ('kasra')],['ـكَ',MDX('fat')]])]},
  {ref:'21:69', tr:'Nous dîmes : « Ô feu, sois fraîcheur et paix pour Abraham. »', words:[
    M('قُلْنَا', [['قُلْـ',V(Q('madi','suk'))],['ـنَا',FX('suk')]]),
    M('يَا', NI),
    M('نَارُ', SO('dam'), VISE),
    M('كُونِي', [['كُونِـ',V(Q('amrk','nn'))],['ـي',O(X('ismk','raf','suk')),['« Toi », au féminin : نَارٌ est féminin.','وَهِيَ يَاءُ الْمُخَاطَبَةِ.']]]),
    M('بَرْدًا', O(U('khbk','nasb','fatha'))),
    M('وَسَلَامًا', [['وَ',H('fat')],['سَلَامًا',O(U('atf','nasb','fatha'))]]),
    M('عَلَىٰ', H('suk')),
    M('إِبْرَاهِيمَ', MJ('fatha'), ['Il n’a jamais de tanwîn : la fatḥa remplace la kasra.','لِأَنَّهُ مَمْنُوعٌ مِنَ الصَّرْفِ.'])]},
  {ref:'11:44', tr:'« Ô terre, avale ton eau ! Ô ciel, arrête-toi ! »', words:[
    M('يَا', NI),
    M('أَرْضُ', SO('dam'), VISE),
    M('ابْلَعِي', [['ابْلَعِـ',V(Q('amr','nn'))],ELLE]),
    M('مَاءَكِ', [['مَاءَ',MU('fatha')],['كِ',MDX('kas')]]),
    M('وَيَا', [['وَ',H('fat')],['يَا',NI]]),
    M('سَمَاءُ', SO('dam'), VISE),
    M('أَقْلِعِي', [['أَقْلِعِـ',V(Q('amr','nn'))],ELLE])]},
  {ref:'20:19', tr:'Il dit : « Jette-le, ô Moïse ! »', words:[
    M('قَالَ', V(Q('madi','fat')), ['Son sujet est caché : هُوَ, Allah.','وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ».']),
    M('أَلْقِهَا', [['أَلْقِـ',V(Q('amr','ill')),TOI],['ـهَا',MX('suk'),['Le bâton, عَصًا, est féminin en arabe.','يَعُودُ عَلَى الْعَصَا.']]]),
    M('يَا', NI, ['L’appel peut venir à la fin.','وَقَدْ يَتَأَخَّرُ النِّدَاءُ.']),
    M('مُوسَىٰ', SO('damq'), ['Seul et visé. L’alif final cache la voyelle.','وَهُوَ مُفْرَدٌ عَلَمٌ.'])]},
  {ref:'12:29', tr:'Joseph, laisse cela !', words:[
    M('يُوسُفُ', SO('dam'), ['يَا est sous-entendue. Seul et visé.','وَحُذِفَ حَرْفُ النِّدَاءِ.']),
    M('أَعْرِضْ', V(Q('amr','suk')), ['L’ordre montre qu’on parle à Joseph. Son sujet est caché : أَنْتَ.','وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «أَنْتَ».']),
    M('عَنْ', H('suk')),
    M('هَٰذَا', O(X('majr','jarr','suk')))]},
  {ref:'19:7', tr:'Ô Zacharie, Nous t’annonçons la bonne nouvelle d’un garçon…', words:[
    M('يَا', NI),
    M('زَكَرِيَّا', SO('damq'), ['Seul et visé. L’alif final cache la voyelle.','وَهُوَ مُفْرَدٌ عَلَمٌ.']),
    M('إِنَّا', [['إِنَّـ',H('fat'),INNA],['ـنَا',O(X('inna','nasb','suk'))]]),
    M('نُبَشِّرُكَ', [['نُبَشِّرُ',V(U('mud','raf','damma')),['Son sujet est caché : نَحْنُ.','وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «نَحْنُ».']],['كَ',MX('fat')]]),
    M('بِغُلَامٍ', [['بِـ',H('kas')],['غُلَامٍ',MJ('kasra')]])]},
  {ref:'33:13', tr:'Ô gens de Yathrib, vous ne pouvez pas rester ici !', words:[
    M('يَا', NI),
    M('أَهْلَ', MN('fatha'), ['Les gens de quoi ? Il est annexé à يَثْرِبَ.','وَهُوَ مُضَافٌ.']),
    M('يَثْرِبَ', MDF('fatha'), ['Il n’a jamais de tanwîn : la fatḥa remplace la kasra.','لِأَنَّهُ مَمْنُوعٌ مِنَ الصَّرْفِ.']),
    M('لَا', H('suk'), ['Elle nie toute une catégorie (leçon 11).','وَهِيَ النَّافِيَةُ لِلْجِنْسِ.']),
    M('مُقَامَ', O(X('ismla','nasb','fat'))),
    M('لَكُمْ', [['لَـ',H('fat')],['ـكُمْ',PR('suk'),['Avec لَـ, il forme le خَبَرٌ de لَا.','وَشِبْهُ الْجُمْلَةِ خَبَرُ «لَا».']]])]},
  {ref:'2:40', tr:'Ô fils d’Israël, rappelez-vous Mon bienfait…', words:[
    M('يَا', NI),
    M('بَنِي', MN('ya'), ['Annexé : بَنِينَ a perdu son ن.','وَهُوَ مُضَافٌ، مُلْحَقٌ بِجَمْعِ الْمُذَكَّرِ السَّالِمِ.']),
    M('إِسْرَائِيلَ', MDF('fatha'), ['Il n’a jamais de tanwîn : la fatḥa remplace la kasra.','لِأَنَّهُ مَمْنُوعٌ مِنَ الصَّرْفِ.']),
    M('اذْكُرُوا', [['اذْكُرُ',V(Q('amr','nn'))],['وا',FX('suk')]]),
    M('نِعْمَتِيَ', [['نِعْمَتِـ',MU('fathaq')],['ـيَ',MDX('fat')]])]},
  {ref:'12:39', tr:'Ô mes deux compagnons de prison, des seigneurs dispersés sont-ils meilleurs… ?', words:[
    M('يَا', NI),
    M('صَاحِبَيِ', MN('ya'), ['Un duel annexé : son ن est tombé. La kasra du ي ne sert qu’à la liaison.','وَهُوَ مُثَنًّى مُضَافٌ، وَحُذِفَتْ نُونُهُ.']),
    M('السِّجْنِ', MDF('kasra')),
    M('أَأَرْبَابٌ', [['أَ',H('fat'),['Attention : elle pose une question, elle n’appelle pas.','وَهِيَ لِلِاسْتِفْهَامِ، لَا لِلنِّدَاءِ.']],['أَرْبَابٌ',O(U('mub','raf','damma'))]]),
    M('مُتَفَرِّقُونَ', O(U('nat','raf','waw'))),
    M('خَيْرٌ', O(U('khab','raf','damma')))]},
  {ref:'18:94', tr:'Ô Dhou l-Qarnayn, Gog et Magog sèment le désordre…', words:[
    M('يَا', NI),
    M('ذَا', MN('alif'), ['L’un des cinq noms, toujours annexé : ذُو, ذَا, ذِي.','وَهُوَ مُضَافٌ، مِنَ الْأَسْمَاءِ الْخَمْسَةِ.']),
    M('الْقَرْنَيْنِ', MDF('ya')),
    M('إِنَّ', H('fat'), INNA),
    M('يَأْجُوجَ', O(U('inna','nasb','fatha'))),
    M('وَمَأْجُوجَ', [['وَ',H('fat')],['مَأْجُوجَ',O(U('atf','nasb','fatha'))]]),
    M('مُفْسِدُونَ', O(U('khin','raf','waw')))]},
  {ref:'36:30', tr:'Ô regret pour les serviteurs !', words:[
    M('يَا', NI),
    M('حَسْرَةً', MN('fatha'), ['La suite le complète, et le tanwîn reste. Pour d’autres, c’est un simple mot indéfini, ou un nom d’action : toujours au نَصْبٌ.','وَهُوَ شَبِيهٌ بِالْمُضَافِ، وَقِيلَ: نَكِرَةٌ، وَقِيلَ: مَصْدَرٌ وَالْمُنَادَى مَحْذُوفٌ.']),
    M('عَلَى', H('suk')),
    M('الْعِبَادِ', MJ('kasra'))]},
  {ref:'2:201', tr:'Notre Seigneur, donne-nous un bien ici-bas…', words:[
    M('رَبَّنَا', [['رَبَّـ',MN('fatha'),['يَا est sous-entendue, et le mot est annexé à « nous ».','وَهُوَ مُضَافٌ، وَحُذِفَ حَرْفُ النِّدَاءِ.']],['ـنَا',MDX('suk')]]),
    M('آتِنَا', [['آتِـ',V(Q('amr','ill')),DUA],['ـنَا',as('mafb',X('maf1','nasb','suk'))]]),
    M('فِي', H('suk')),
    M('الدُّنْيَا', MJ('kasraq')),
    M('حَسَنَةً', as('mafb',U('maf2','nasb','fatha')))]},
  {ref:'71:28', tr:'Mon Seigneur, pardonne-moi, ainsi qu’à mes père et mère…', words:[
    M('رَبِّ', MN('fathaq'), ['C’était رَبِّي, « mon Seigneur » : annexé au ي, qui est tombé en laissant sa kasra. يَا est sous-entendue.','وَهُوَ مُضَافٌ إِلَى يَاءِ الْمُتَكَلِّمِ الْمَحْذُوفَةِ.']),
    M('اغْفِرْ', V(Q('amr','suk')), DUA),
    M('لِي', [['لِـ',H('kas')],['ـي',PR('suk')]]),
    M('وَلِوَالِدَيَّ', [['وَ',H('fat')],['لِـ',H('kas')],['وَالِدَيْـ',MJ('ya'),['Un duel : son ن est tombé devant « mes ».','وَهُوَ مُثَنًّى حُذِفَتْ نُونُهُ لِلْإِضَافَةِ.']],['ـيَ',MDX('fat')]])]},
  {ref:'82:6', tr:'Ô être humain, qu’est-ce qui t’a trompé sur ton Seigneur, le Généreux ?', words:[
    M('يَا', NI),
    M('أَيُّهَا', [['أَيُّـ',SO('dam'),['C’est lui, l’appelé.','وَهُوَ الْمُنَادَى.']],['ـهَا',H('suk'),['Il attire l’attention.','وَهُوَ لِلتَّنْبِيهِ.']]]),
    M('الْإِنْسَانُ', O(U('bad','raf','damma')), ['Il suit la ḍamma de أَيُّ. D’autres disent عَطْفُ بَيَانٍ ou نَعْتٌ.','وَقِيلَ: عَطْفُ بَيَانٍ أَوْ نَعْتٌ، وَهُوَ تَابِعٌ لِلَفْظِ «أَيُّ».']),
    M('مَا', O(X('mub','raf','suk')), ['Un nom qui interroge : « qu’est-ce qui… ? ».','وَهُوَ اسْمُ اسْتِفْهَامٍ.']),
    M('غَرَّكَ', [['غَرَّ',V(Q('madi','fat')),['Son sujet est caché : هُوَ. Avec lui, il forme le خَبَرٌ de مَا.','وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ، وَالْجُمْلَةُ خَبَرُ «مَا».']],['كَ',MX('fat')]]),
    M('بِرَبِّكَ', [['بِـ',H('kas')],['رَبِّـ',MJ('kasra')],['ـكَ',MDX('fat')]]),
    M('الْكَرِيمِ', O(U('nat','jarr','kasra')))]},
  {ref:'78:40', tr:'… « Ah ! si seulement j’étais poussière ! »', words:[
    M('يَا', H('suk'), ['Le sosie. Une particule la suit, pas un nom : elle attire l’attention, elle n’appelle personne.','وَهُوَ لِلتَّنْبِيهِ، وَلَا مُنَادَى بَعْدَهُ.']),
    M('لَيْتَنِي', [['لَيْتَ',H('fat'),['La sœur de إِنَّ qui souhaite l’impossible (leçon 11).','وَهُوَ لِلتَّمَنِّي.']],['نِـ',H('kas'),['Il protège la fatḥa de لَيْتَ.','وَهِيَ نُونُ الْوِقَايَةِ.']],['ـي',O({p:['اسْمُ لَيْتَ','فِي مَحَلِّ نَصْبٍ','مَبْنِيٌّ عَلَى السُّكُونِ'], fr:'Nom de لَيْتَ, en position de نَصْبٌ, figé sur le sukûn.'})]]),
    M('كُنْتُ', [['كُنْـ',V(Q('madik','suk'))],['ـتُ',O(X('ismk','raf','dam'))]]),
    M('تُرَابًا', O(U('khbk','nasb','fatha')))]}
];

/* ---------- 5. Exercices ---------- */
const C21 = (set,ref,pre,hl,post,a,fr,arr) => ({k:'choice', set, ref, pre, hl, post, a, why:{fr,ar:arr}});
const T21 = (ref, words, a, qf, qa, wf, wa) => ({k:'tap', ref, words, a, q:{fr:qf, ar:qa}, why:{fr:wf, ar:wa}});
/* La bonne réponse en premier : l'ordre est mélangé à l'affichage. */
const S21 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w21 = t => `<span class="ar" lang="ar" dir="rtl">${t}</span>`;
const TAPM = ['Touche le <b>مُنَادًى</b>, celui qu’on appelle.','الْمِسِ <b>الْمُنَادَى</b>.'];
L21.Q = [
  C21('nhk','20:92','يَا ','هَارُونُ',' مَا مَنَعَكَ','mnbn','« Ô Aaron, qu’est-ce qui t’a empêché… ? » Seul, et il vise quelqu’un : figé sur la ḍamma.','مُفْرَدٌ عَلَمٌ مَبْنِيٌّ عَلَى الضَّمِّ.'),
  C21('nhk','33:32','يَا ','نِسَاءَ',' النَّبِيِّ','mnsb','« Ô femmes du Prophète ! » النَّبِيِّ complète نِسَاءَ : annexion, donc نَصْبٌ.','مُضَافٌ مَنْصُوبٌ بِالْفَتْحَةِ.'),
  C21('nhk','55:33','يَا ','مَعْشَرَ',' الْجِنِّ وَالْإِنْسِ','mnsb','« Ô assemblée des djinns et des humains ! » L’assemblée de qui ? Le mot n’est pas seul.','مُضَافٌ مَنْصُوبٌ بِالْفَتْحَةِ.'),
  C21('nhk','34:10','يَا ','جِبَالُ',' أَوِّبِي مَعَهُ','mnbn','« Ô montagnes, reprenez avec lui (ses louanges). » Un pluriel peut être « seul ». أَوِّبِي est l’ordre, pas un complément.','نَكِرَةٌ مَقْصُودَةٌ مَبْنِيَّةٌ عَلَى الضَّمِّ.'),
  C21('nkind','43:77','وَنَادَوْا يَا ','مَالِكُ',' لِيَقْضِ عَلَيْنَا رَبُّكَ','msol','« Ils appelleront : ô Mâlik, que ton Seigneur nous achève ! » C’est le nom du gardien de l’Enfer.','عَلَمٌ مُفْرَدٌ.'),
  C21('nkind','19:28','يَا ','أُخْتَ',' هَارُونَ','mann','« Ô sœur d’Aaron ! » أُخْتَ est annexé à هَارُونَ.','«أُخْتَ» مُضَافٌ وَ«هَارُونَ» مُضَافٌ إِلَيْهِ.'),
  C21('nkind',null,'يَا ','طَالِبًا',' لِلْعِلْمِ','msha','« Ô toi qui cherches la science ! » لِلْعِلْمِ complète le mot, et le tanwîn exclut l’annexion. Annexé, ce serait يَا طَالِبَ الْعِلْمِ.','يُكَمِّلُ مَعْنَاهُ مَا بَعْدَهُ، وَهُوَ مُنَوَّنٌ.'),
  C21('nkind','12:11','يَا ','أَبَانَا',' مَا لَكَ لَا تَأْمَنَّا عَلَىٰ يُوسُفَ','mann','« Ô notre père, pourquoi ne te fies-tu pas à nous au sujet de Joseph ? » Le complément est collé : ـنَا.','«أَبَا» مُضَافٌ وَ«نَا» مُضَافٌ إِلَيْهِ.'),
  C21('nkind','38:26','يَا ','دَاوُودُ',' إِنَّا جَعَلْنَاكَ خَلِيفَةً فِي الْأَرْضِ','msol','« Ô David, Nous t’avons fait calife sur la terre. » إِنَّا ouvre une nouvelle phrase : le nom est seul.','عَلَمٌ مُفْرَدٌ، وَ«إِنَّا» أَوَّلُ جُمْلَةٍ جَدِيدَةٍ.'),
  C21('nrole','12:29','','يُوسُفُ',' أَعْرِضْ عَنْ هَٰذَا','mnd','« Joseph, laisse cela. » On lui parle : يَا est sous-entendue.','مُنَادًى حُذِفَ حَرْفُ نِدَائِهِ.'),
  C21('nrole','12:4','إِذْ قَالَ ','يُوسُفُ',' لِأَبِيهِ','fail','« Quand Joseph dit à son père… » On parle de lui, on ne l’appelle pas : il est le sujet de قَالَ.','فَاعِلُ «قَالَ».'),
  C21('nrole','12:8','إِذْ قَالُوا ','لَيُوسُفُ',' وَأَخُوهُ أَحَبُّ إِلَىٰ أَبِينَا مِنَّا','mubt','« Joseph et son frère sont plus aimés de notre père que nous. » On parle de Joseph : il ouvre une phrase nominale.','مُبْتَدَأٌ، وَخَبَرُهُ «أَحَبُّ».'),
  C21('nrole','3:110','وَلَوْ آمَنَ ','أَهْلُ',' الْكِتَابِ','fail','« Si les gens du Livre croyaient… » Qui croirait ? Eux. Avec يَا, tu lirais أَهْلَ.','فَاعِلُ «آمَنَ».'),
  C21('nrole','3:64','قُلْ يَا ','أَهْلَ',' الْكِتَابِ تَعَالَوْا','mnd','« Dis : ô gens du Livre, venez… » On les appelle : annexé, donc نَصْبٌ.','مُنَادًى مُضَافٌ مَنْصُوبٌ.'),
  C21('nrole','21:51','وَلَقَدْ آتَيْنَا ','إِبْرَاهِيمَ',' رُشْدَهُ','mafb','« Nous avons donné à Abraham sa droiture. » Donner à qui ? Il est complément du verbe.','مَفْعُولُ «آتَيْنَا» الْأَوَّلُ.'),
  C21('nrole','34:13','اعْمَلُوا ','آلَ',' دَاوُودَ شُكْرًا','mnd','« Œuvrez, famille de David, par gratitude. » Le و de اعْمَلُوا est déjà le sujet. آلَ est ceux à qui l’on parle.','مُنَادًى مُضَافٌ حُذِفَ حَرْفُ نِدَائِهِ.'),
  C21('nsign','12:39','يَا ','صَاحِبَيِ',' السِّجْنِ','sgy','« Ô mes deux compagnons de prison ! » Un duel annexé : le ي, et le ن est tombé.','مَنْصُوبٌ بِالْيَاءِ لِأَنَّهُ مُثَنًّى.'),
  C21('nsign','18:86','قُلْنَا يَا ','ذَا',' الْقَرْنَيْنِ','sga','« Nous dîmes : ô Dhou l-Qarnayn ! » L’un des cinq noms : نَصْبٌ par l’alif.','مَنْصُوبٌ بِالْأَلِفِ، لِأَنَّهُ مِنَ الْأَسْمَاءِ الْخَمْسَةِ.'),
  C21('nsign','39:53','قُلْ يَا ','عِبَادِيَ',' الَّذِينَ أَسْرَفُوا عَلَىٰ أَنْفُسِهِمْ','nsgq','« Dis : ô Mes serviteurs qui avez commis des excès contre vous-mêmes… » Devant le ي de « mes », la lettre porte une kasra : la fatḥa est supposée.','الْفَتْحَةُ مُقَدَّرَةٌ عَلَى مَا قَبْلَ يَاءِ الْمُتَكَلِّمِ.'),
  C21('nsign','33:13','يَا ','أَهْلَ',' يَثْرِبَ لَا مُقَامَ لَكُمْ','sgf','« Ô gens de Yathrib, vous ne pouvez pas rester ! » La fatḥa s’entend.','مَنْصُوبٌ بِالْفَتْحَةِ الظَّاهِرَةِ.'),
  C21('nsign','65:10','فَاتَّقُوا اللَّهَ يَا ','أُولِي',' الْأَلْبَابِ','sgy','« Craignez Allah, ô gens doués d’intelligence. » أُولُو au رَفْعٌ, أُولِي au نَصْبٌ : il se décline comme un pluriel en ـُونَ.','مُلْحَقٌ بِجَمْعِ الْمُذَكَّرِ السَّالِمِ.'),
  C21('nbuilt','20:19','قَالَ أَلْقِهَا يَا ','مُوسَىٰ','','rdmq','« Jette-le, ô Moïse ! » L’alif final ne laisse entendre aucune voyelle.','مَبْنِيٌّ عَلَى الضَّمِّ الْمُقَدَّرِ.'),
  C21('nbuilt','40:36','يَا ','هَامَانُ',' ابْنِ لِي صَرْحًا','rdam','« Ô Hâmân, bâtis-moi une tour ! » Le ـَان fait penser à un duel, mais il fait partie du nom : c’est la ḍamma qui compte.','«هَامَانُ» عَلَمٌ لَا مُثَنًّى، فَهُوَ مَبْنِيٌّ عَلَى الضَّمِّ.'),
  T21('34:13',['اعْمَلُوا','آلَ','دَاوُودَ','شُكْرًا'],1,...TAPM,'« Œuvrez, famille de David, par gratitude. » L’appelé est آلَ, « famille » ; دَاوُودَ le complète.','«آلَ» مُنَادًى، وَ«دَاوُودَ» مُضَافٌ إِلَيْهِ.'),
  T21('14:35',['وَإِذْ','قَالَ','إِبْرَاهِيمُ','رَبِّ','اجْعَلْ','هَٰذَا','الْبَلَدَ','آمِنًا'],3,...TAPM,'« Quand Abraham dit : mon Seigneur, rends ce pays sûr… » إِبْرَاهِيمُ est celui qui parle ; رَبِّ, Celui qu’il invoque.','«رَبِّ» مُنَادًى، وَ«إِبْرَاهِيمُ» فَاعِلُ «قَالَ».'),
  T21('20:95',['قَالَ','فَمَا','خَطْبُكَ','يَا','سَامِرِيُّ'],4,...TAPM,'« Il dit : et toi, qu’as-tu fait, ô Sâmirî ? » L’appel arrive à la fin.','«سَامِرِيُّ» مُنَادًى مَبْنِيٌّ عَلَى الضَّمِّ.'),
  S21('89:27',`Dans ${w21('يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ')}, quel mot est l’appelé, dans l’analyse ?`,'مَا الْمُنَادَى فِي «يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ»؟',
    [['أَيَّةُ','le mot placé après يَا',''],['النَّفْسُ','« l’âme »',''],['الْمُطْمَئِنَّةُ','« apaisée »','']],'« Ô âme apaisée ! » يَا ne se colle pas à أَلْ : أَيَّةُ sert de pont, et c’est elle qui est figée sur la ḍamma. النَّفْسُ la suit.','«أَيَّةُ» مُنَادًى مَبْنِيٌّ عَلَى الضَّمِّ، وَ«النَّفْسُ» تَابِعَةٌ لَهَا.'),
  S21('10:10',`Dans ${w21('سُبْحَانَكَ اللَّهُمَّ')}, que fait le ${w21('مَّ')} final ?`,'مَا وَظِيفَةُ الْمِيمِ فِي «اللَّهُمَّ»؟',
    [['عِوَضٌ عَنْ «يَا»','il remplace la particule d’appel',''],['ضَمِيرٌ','il est un pronom',''],['عَلَامَةُ نَصْبٍ','il est le signe du cas','']],'« Gloire à Toi, ô Allah ! » Avec ce مَّ, يَا n’est pas dite : on ne met pas les deux.','الْمِيمُ الْمُشَدَّدَةُ عِوَضٌ عَنْ حَرْفِ النِّدَاءِ.'),
  S21('89:24',`Dans ${w21('يَا لَيْتَنِي قَدَّمْتُ لِحَيَاتِي')}, que fait ${w21('يَا')} ?`,'مَا وَظِيفَةُ «يَا» فِي «يَا لَيْتَنِي قَدَّمْتُ لِحَيَاتِي»؟',
    [['لِلتَّنْبِيهِ','elle attire l’attention',''],['تُنَادِي «لَيْتَ»','elle appelle لَيْتَ',''],['تُنَادِي «حَيَاتِي»','elle appelle « ma vie »','']],'« Si seulement j’avais préparé ma vie (future) ! » On n’appelle que des noms, et لَيْتَ est une particule. Certains livres sous-entendent un appelé ; ici, nous retenons « elle attire l’attention ».','«لَيْتَ» حَرْفٌ، وَالْحَرْفُ لَا يُنَادَى، فَـ«يَا» لِلتَّنْبِيهِ.'),
  S21('11:45',`On lit ${w21('وَنَادَىٰ نُوحٌ رَبَّهُ')}, mais ${w21('يَا نُوحُ')} sans tanwîn. Pourquoi ?`,'لِمَاذَا نُوِّنَ «نُوحٌ» فِي «وَنَادَىٰ نُوحٌ رَبَّهُ» وَلَمْ يُنَوَّنْ فِي «يَا نُوحُ»؟',
    [['الْأَوَّلُ فَاعِلٌ، وَالثَّانِي مُنَادًى مَبْنِيٌّ','sujet dans l’un, appelé et figé dans l’autre',''],['الْأَوَّلُ نَكِرَةٌ، وَالثَّانِي مُضَافٌ','indéfini dans l’un, annexé dans l’autre',''],['الْأَوَّلُ مُنَادًى، وَالثَّانِي فَاعِلٌ','appelé dans l’un, sujet dans l’autre','']],'« Noé appela son Seigneur. » Ici, Noé est celui qui appelle : un sujet ordinaire, avec son tanwîn. Dans يَا نُوحُ, c’est lui qu’on appelle.','«نُوحٌ» فَاعِلُ «نَادَى» فَهُوَ مُعْرَبٌ مُنَوَّنٌ، وَالْمُنَادَى الْمُفْرَدُ الْعَلَمُ مَبْنِيٌّ.'),
  S21(null,'Deux élèves sont devant toi. Comment les appelles-tu ?','أَمَامَكَ طَالِبَانِ، فَكَيْفَ تُنَادِيهِمَا؟',
    [['يَا طَالِبَانِ','',''],['يَا طَالِبَيْنِ','',''],['يَا طَالِبُونَ','','']],'Ils sont visés, et le mot est seul : il se fige sur l’alif, le signe du رَفْعٌ au duel.','مُفْرَدٌ مُعَيَّنٌ، فَيُبْنَى عَلَى الْأَلِفِ.'),
  S21(null,`Complète la phrase d’école : ${w21('يَا … الْبَابِ')} (« Ô gardien de la porte ! »).`,'أَكْمِلْ: «يَا … الْبَابِ».',
    [['حَارِسَ','au نَصْبٌ, sans tanwîn','مَنْصُوبٌ بِلَا تَنْوِينٍ'],['حَارِسُ','figé sur la ḍamma','مَبْنِيٌّ عَلَى الضَّمِّ'],['حَارِسًا','au نَصْبٌ, avec tanwîn','مَنْصُوبٌ مُنَوَّنٌ']],'الْبَابِ est au جَرٌّ : c’est une annexion. Donc نَصْبٌ, et pas de tanwîn.','مُضَافٌ، فَيُنْصَبُ وَلَا يُنَوَّنُ.'),
  S21(null,`Une affiche dans la rue dit : ${w21('يَا سَائِقًا، تَمَهَّلْ')} (« Ô conducteur, ralentis ! »). Pourquoi le ${w21('نَصْبٌ')} ?`,'لِمَاذَا نُصِبَ «سَائِقًا» فِي لَافِتَةٍ تَقُولُ: «يَا سَائِقًا، تَمَهَّلْ»؟',
    [['لَا يُرَادُ بِهِ مُعَيَّنٌ','il ne vise personne en particulier',''],['لِأَنَّهُ مُضَافٌ','il est annexé',''],['لِأَنَّهُ عَلَمٌ','c’est un nom propre','']],'L’affiche parle à tout conducteur qui passe. À un conducteur précis, tu dirais يَا سَائِقُ.','نَكِرَةٌ غَيْرُ مَقْصُودَةٍ، وَلَوْ قُصِدَ مُعَيَّنٌ لَقُلْنَا: «يَا سَائِقُ».')
];
L21.ui.quiz = newQuiz(L21.Q.length);

/* ---------- 6. Fiche ---------- */
L21.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="card"><p style="margin:0">${T(`<b>${ar('الْمُنَادَى')}</b> : le nom qui vient après une <b>particule d’appel</b>, ${ar('يَا')} surtout, ou bien ${ar('أَ')}, ${ar('أَيَا')}, ${ar('أَيْ')}, ${ar('هَيَا')}.`,'<b>الْمُنَادَى</b>: اسْمٌ بَعْدَ <b>حَرْفِ نِدَاءٍ</b>: «يَا»، أَوِ الْهَمْزَةِ، أَوْ «أَيَا»، أَوْ «أَيْ»، أَوْ «هَيَا».')}</p></div>
  <div class="tbl-wrap" style="margin-top:12px"><table>
    <thead><tr><th>${T('Sorte','النَّوْعُ')}</th><th>${T('L’appelé','الْمُنَادَى')}</th><th>${T('Sa fin','الْحُكْمُ')}</th><th>${T('Exemple','الْمِثَالُ')}</th></tr></thead>
    <tbody>
      ${[['mab','مُفْرَدٌ مُعَيَّنٌ','un mot seul, qui vise quelqu’un','كَلِمَةٌ وَاحِدَةٌ تَدُلُّ عَلَى مُعَيَّنٍ','figée sur le signe de son رَفْعٌ','يُبْنَى عَلَى مَا يُرْفَعُ بِهِ',['يَا نُوحُ','11:46']],['nasb','مُضَافٌ','annexé à ce qui suit','بَعْدَهُ مُضَافٌ إِلَيْهِ','نَصْبٌ, sans tanwîn','مَنْصُوبٌ بِلَا تَنْوِينٍ',['يَا أَهْلَ الْكِتَابِ','3:64']],['nak','شَبِيهٌ بِالْمُضَافِ','complété, sans annexion','يُكَمِّلُهُ مَا بَعْدَهُ','نَصْبٌ, avec tanwîn','مَنْصُوبٌ مُنَوَّنٌ',['يَا حَسْرَةً عَلَى الْعِبَادِ','36:30']],['far','نَكِرَةٌ غَيْرُ مَقْصُودَةٍ','un mot seul, pour n’importe qui','لَا يُرَادُ بِهِ مُعَيَّنٌ','نَصْبٌ, avec tanwîn','مَنْصُوبٌ مُنَوَّنٌ',['يَا مُسَافِرًا',null]]]
        .map(r=>`<tr class="${r[0]}"><td class="fam">${ar(r[1])}</td><td>${T(r[2],r[3])}</td><td>${T(r[4],r[5])}</td><td>${ar(r[6][0])} ${r[6][1] ? `<small>${AN(r[6][1])}</small>` : refTag(null)}</td></tr>`).join('')}
    </tbody>
  </table></div>
  <p class="step-label">${T('Figé sur quoi ?','عَلَامَ يُبْنَى؟')}</p>
  <div class="card"><p style="margin:0">${T(`Sur la ḍamma : ${ar('يَا مُعَلِّمُ')}. Sur l’alif au duel : ${ar('يَا مُعَلِّمَانِ')}. Sur le و au pluriel en ${ar('ـُونَ')} : ${ar('يَا مُعَلِّمُونَ')}. Et la place reste celle d’un ${ar('نَصْبٌ')}.`,'عَلَى الضَّمِّ: «يَا مُعَلِّمُ»، وَعَلَى الْأَلِفِ: «يَا مُعَلِّمَانِ»، وَعَلَى الْوَاوِ: «يَا مُعَلِّمُونَ»، وَهُوَ فِي مَحَلِّ نَصْبٍ.')}</p></div>
  <div class="note">${T(`Trois pièges. <b>1.</b> ${ar('يَا')} peut manquer : ${ar('رَبَّنَا')} (2:201), ${ar('يُوسُفُ أَعْرِضْ')} (12:29). <b>2.</b> Dans ${ar('يَا أَيُّهَا الْإِنْسَانُ')} (82:6), l’appelé est ${ar('أَيُّ')}. <b>3.</b> Dans ${ar('يَا لَيْتَنِي')} (78:40), on n’appelle personne.`,
                         'اِنْتَبِهْ: <b>١.</b> قَدْ يُحْذَفُ حَرْفُ النِّدَاءِ: «رَبَّنَا»، «يُوسُفُ أَعْرِضْ». <b>٢.</b> الْمُنَادَى فِي «يَا أَيُّهَا الْإِنْسَانُ» هُوَ «أَيُّ». <b>٣.</b> «يَا» فِي «يَا لَيْتَنِي» لِلتَّنْبِيهِ.')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Trouve l’appelé : s’il est seul et vise quelqu’un, garde le signe de son رَفْعٌ, sans tanwîn ; sinon, mets-le au نَصْبٌ.',
        'عَيِّنِ الْمُنَادَى: فَإِنْ كَانَ مُفْرَدًا مُعَيَّنًا فَابْنِهِ عَلَى مَا يُرْفَعُ بِهِ، وَإِلَّا فَانْصِبْهُ.')}
  </div>
  ${finishBlock(L21)}
  ${nextBlock(21)}`;

registerLesson(L21);
})();
