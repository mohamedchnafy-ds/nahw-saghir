/* lessons/18-al-hal.js
   Leçon 18 — الْحَالُ (livre p. 25-26 · PDF p. 43, bas, et p. 45)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre donne : le حَالٌ et le نَعْتٌ comme deux frères, le test de chacun, l'accord défini / indéfini qui les sépare,
   le نَصْبٌ constant du حَالٌ, les trois sortes de صَاحِبُ الْحَالِ, et les formes (un mot, quasi-phrase, phrase).
   La question « dans quel état ? », le détail des signes, le حَالٌ sans verbe (6:126), les sosies et le nom d'action (32:16) sont des ajouts. */
(function(){
const L18 = { id:'l18', idx:17, title:{fr:'Dans quel état ?', ar:'الْحَالُ'}, titleAr:'الْحَالُ',
  labName:{fr:'L’état', ar:'مُخْتَبَرُ الْحَالِ'},
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{m:0, k:0, w:0, x:0, n:0, bad:null, sw:null, sk:{}, st:{}, la:{}} } };
const {Q, U, X, phrase, line, CARDS} = IRAB;

/* Raccourcis. V verbe ; FX, FU son sujet (pronom, nom) ; MX, MU son complément ; HA le حَالٌ d'un seul mot ;
   NT le نَعْتٌ d'un seul mot ; O : tout autre mot ; H : particule.
   as('hshi' | 'hfi' | 'his' | 'nshi' | 'njum', …) : mot qui fait partie d'un groupe entier, حَالٌ ou نَعْتٌ. */
const as = (c, o) => Object.assign({}, o, {c});
const V = o => as('fiil', o);
const FX = b => as('fail', X('fail','raf',b)), FU = g => as('fail', U('fail','raf',g));
const MU = g => as('mafb', U('maf','nasb',g)), MX = b => as('mafb', X('maf','nasb',b));
const HA = g => as('hal', U('hal','nasb',g));
const NT = (s, g) => as('nat', U('nat',s,g));
const O = o => as('reste', o), H = b => O(Q('harf', b));
const MJ = g => O(U('majr','jarr',g)), PR = b => O(X('pron','jarr',b));
const MDF = g => O(U('mdf','jarr',g)), MDX = b => O(X('mdf','jarr',b));

/* ---------- 1. Carte ---------- */
L18.schema = {
  h1:{fr:'La carte : dans quel état ?', ar:'الْخَرِيطَةُ: الْحَالُ'},
  prof:{fr:'Le حَالٌ photographie quelqu’un au moment de l’action. Son frère, le نَعْتٌ, fait son portrait. La carte te montre comment les séparer.',
        ar:'الْحَالُ يُبَيِّنُ هَيْئَةَ صَاحِبِهِ وَقْتَ الْفِعْلِ، وَأَخُوهُ النَّعْتُ يُبَيِّنُ صِفَةً مِنْ صِفَاتِهِ. وَهَذِهِ الْخَرِيطَةُ تُفَرِّقُ بَيْنَهُمَا.'}
};
L18.tree = N('الْحَالُ','l’état pendant l’action','nak',I('Un mot indéfini, au نَصْبٌ, qui dit dans quel état se trouve quelqu’un de défini au moment de l’action.','وَصْفٌ نَكِرَةٌ مَنْصُوبٌ، يُبَيِّنُ هَيْئَةَ اسْمٍ مَعْرِفَةٍ وَقْتَ حُدُوثِ الْفِعْلِ.'),null,[
  N('حَالٌ أَمْ نَعْتٌ؟','les deux frères','mar',I('Compare le mot qui décrit et le mot décrit : tous deux définis, tous deux indéfinis, ou différents ?','قَارِنْ بَيْنَ الْوَصْفِ وَالْمَوْصُوفِ فِي التَّعْرِيفِ وَالتَّنْكِيرِ.'),null,[
    N('مُتَّفِقَانِ: نَعْتٌ','ils s’accordent : adjectif','mar',I('Tous deux définis, ou tous deux indéfinis. Le نَعْتٌ suit aussi l’état du nom.','كِلَاهُمَا مَعْرِفَةٌ أَوْ كِلَاهُمَا نَكِرَةٌ، وَالنَّعْتُ يَتْبَعُ الْمَنْعُوتَ فِي إِعْرَابِهِ.'),[['الصِّرَاطَ الْمُسْتَقِيمَ','1:6'],['صِرَاطٌ مُسْتَقِيمٌ','36:61']]),
    N('مُخْتَلِفَانِ: حَالٌ','ils diffèrent : état','nak',I('Le nom est défini, la description est indéfinie : c’est le حَالٌ.','الِاسْمُ مَعْرِفَةٌ وَالْوَصْفُ نَكِرَةٌ.'),[['وَخُلِقَ الْإِنْسَانُ ضَعِيفًا','4:28']])
  ]),
  N('صَاحِبُ الْحَالِ','celui qui est dans cet état','raf',I('Il est toujours défini. Il peut être un nom, un pronom écrit ou un pronom caché.','يَكُونُ مَعْرِفَةً: اسْمًا ظَاهِرًا، أَوْ ضَمِيرًا بَارِزًا، أَوْ ضَمِيرًا مُسْتَتِرًا.'),null,[
    N('اسْمٌ ظَاهِرٌ','un nom visible',null,I('Le nom est écrit : ici, « les gens ».','وَصَاحِبُ الْحَالِ هُنَا «النَّاسُ».'),[['يَصْدُرُ النَّاسُ أَشْتَاتًا','99:6']]),
    N('ضَمِيرٌ بَارِزٌ','un pronom écrit',null,I('Le pronom est collé au verbe : ici, le ـكَ, « toi ».','وَصَاحِبُ الْحَالِ هُنَا الْكَافُ.'),[['وَتَرَكُوكَ قَائِمًا','62:11']]),
    N('ضَمِيرٌ مُسْتَتِرٌ','un pronom caché',null,I('Rien n’est écrit : c’est le هُوَ caché dans le verbe.','وَصَاحِبُ الْحَالِ هُنَا «هُوَ» الْمُسْتَتِرُ.'),[['فَتَبَسَّمَ ضَاحِكًا','27:19']])
  ]),
  N('صُوَرُ الْحَالِ','ses formes','fiil',I('Un seul mot, une quasi-phrase, ou une phrase entière. Le نَعْتٌ a les mêmes formes.','يَأْتِي اسْمًا مُفْرَدًا، وَشِبْهَ جُمْلَةٍ، وَجُمْلَةً. وَكَذَلِكَ النَّعْتُ.'),null,[
    N('اسْمٌ مُفْرَدٌ','un seul mot',null,I('« Un seul mot », même s’il est au duel ou au pluriel.','مُفْرَدٌ هُنَا: لَيْسَ جُمْلَةً وَلَا شِبْهَ جُمْلَةٍ، وَلَوْ كَانَ مُثَنًّى أَوْ جَمْعًا.'),[['انْقَلَبُوا فَكِهِينَ','83:31']]),
    N('شِبْهُ جُمْلَةٍ','une quasi-phrase',null,I('Une préposition et son nom : « dans ses parures ».','جَارٌّ وَمَجْرُورٌ.'),[['فِي زِينَتِهِ','28:79']]),
    N('جُمْلَةٌ','une phrase entière',null,I('Verbale, ou nominale. La nominale commence souvent par un وَ qui veut dire « alors que ».','فِعْلِيَّةٌ أَوْ اسْمِيَّةٌ، وَكَثِيرًا مَا تَسْبِقُ الِاسْمِيَّةَ وَاوُ الْحَالِ.'),[['عِشَاءً يَبْكُونَ','12:16'],['وَهُوَ يَخْشَىٰ','80:9']])
  ]),
  N('حُكْمُهُ: النَّصْبُ','son état : le نَصْبٌ','nasb',I('Toujours, quel que soit l’état du nom qu’il décrit. Le signe est la fatḥa, ou le ي au duel et au pluriel en ـِينَ.','يَلْزَمُ النَّصْبَ دَائِمًا. وَعَلَامَتُهُ الْفَتْحَةُ، أَوِ الْيَاءُ فِي الْمُثَنَّى وَجَمْعِ الْمُذَكَّرِ السَّالِمِ.'),[['رَاضِيَةً','89:28'],['دَائِبَيْنِ','14:33'],['قَانِتِينَ','2:238']])
]);

/* ---------- 2. Le prof ---------- */
/* Phrase animée : [[mots, 'S:V', couleur, étiquette], …] ; la référence vient du premier groupe */
const SENT = (ws, tr) => `<div class="sentence" lang="ar" dir="rtl">${ws.map((w,i)=>`<span class="w ${w[2]}" style="--i:${i}"><span class="w-ar">${w[0]}</span><span class="w-tag">${w[3]}</span></span>`).join('')}</div>
  <p class="trans">${T(`« ${tr} » `,'')}${refTag(ws[0][1])}</p>`;
/* Fiche d'exemple : [couleur, [texte, 'S:V'], étiquette arabe, {fr, ar}] */
const ROWS = rows => `<div class="glue">${rows.map((r,i)=>`<div class="card ${r[0]}" style="padding:10px 14px;border-inline-start:4px solid var(--c)">
    <div class="glue-row" style="border:0;padding:0;justify-content:space-between;background:none"><span class="glue-whole" style="--i:${i}">${r[1][0]}</span><span class="chip">${ar(r[2])}</span></div>
    <p class="small" style="margin:4px 0 0">${L(r[3])} ${refTag(r[1][1])}</p></div>`).join('')}</div>`;
/* Deux cases face à face : [[mot, 'S:V'], couleur, sens fr, sens ar] de chaque côté */
const PAIR = (a, b) => { const box = x => `<div class="${x[1]}"><span lang="ar"><b>${x[0][0]}</b></span><small${T('',' dir="rtl"')}>${T(x[2],x[3])}</small></div>`;
  return `<div class="voix" style="margin-bottom:12px"><div class="vx" style="--i:0">${box(a)}<i aria-hidden="true">≠</i>${box(b)}</div></div>`; };
const HAL = 'حَالٌ', NAT = 'نَعْتٌ';
L18.prof = [
  () => `${K2()}
    <h1>${T('Une photo de l’action','صُورَةٌ وَقْتَ الْفِعْلِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Moïse quitte la ville. D’accord, mais <b>dans quel état</b> ? Un seul mot répond, et tu vois la scène.','خَرَجَ مُوسَى مِنَ الْمَدِينَةِ. فَكَيْفَ خَرَجَ؟ كَلِمَةٌ وَاحِدَةٌ تُجِيبُ.')}</p>
    </div>
    ${SENT([['فَخَرَجَ','28:21','fiil','فِعْلٌ وَفَاعِلُهُ «هُوَ»'],['مِنْهَا','28:21','oth','جَارٌّ وَمَجْرُورٌ'],['خَائِفًا','28:21','nak',HAL]],'Il en sortit donc, craintif…')}
    ${CARDS([['خَائِفًا','28:21',HA('fatha')]])}
    <div class="card" style="margin-top:12px"><p style="margin:0 0 8px">${T(`${ar('خَائِفًا')} est un <b>${ar('حَالٌ')}</b> : un mot <b>indéfini</b>, au ${ar('نَصْبٌ')}, qui décrit quelqu’un de <b>défini</b>, <b>pendant l’action</b>. Avant ou après, il peut en être autrement.`,'«خَائِفًا» <b>حَالٌ</b>: وَصْفٌ <b>نَكِرَةٌ</b> مَنْصُوبٌ، يُبَيِّنُ هَيْئَةَ صَاحِبِهِ <b>الْمَعْرِفَةِ</b> <b>وَقْتَ الْفِعْلِ</b>، لَا قَبْلَهُ وَلَا بَعْدَهُ.')}</p>
      <p style="margin:0">${T(`<b>Le test.</b> Glisse devant lui ${ar('حَالَةَ كَوْنِهِ')}, « alors qu’il était… ». Il sortit, <b>alors qu’il était</b> craintif : ça marche.`,'<b>الضَّابِطُ:</b> ضَعْ قَبْلَهُ «حَالَةَ كَوْنِهِ»: خَرَجَ حَالَةَ كَوْنِهِ خَائِفًا.')}</p></div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Son frère, le نَعْتٌ','أَخُوهُ النَّعْتُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Les deux décrivent. Mais le حَالٌ est une <b>photo</b> prise pendant l’action ; le نَعْتٌ est un <b>portrait</b> : il dit de qui on parle.','كِلَاهُمَا وَصْفٌ، وَلَكِنَّ الْحَالَ يُبَيِّنُ الْهَيْئَةَ وَقْتَ الْفِعْلِ، وَالنَّعْتَ يُبَيِّنُ صِفَةً فِي صَاحِبِهِ.')}</p>
    </div>
    ${PAIR([['ضَاحِكًا','27:19'],'nak','la photo','هَيْئَةٌ'],[['مُؤْمِنٌ','40:28'],'mar','le portrait','صِفَةٌ'])}
    ${ROWS([['nak',['فَتَبَسَّمَ ضَاحِكًا مِنْ قَوْلِهَا','27:19'],HAL,{fr:'« Il sourit alors, riant de ses paroles. » Salomon rit <b>à ce moment-là</b>, en entendant la fourmi.',ar:'تَبَسَّمَ حَالَةَ كَوْنِهِ ضَاحِكًا.'}],
            ['mar',['وَقَالَ رَجُلٌ مُؤْمِنٌ','40:28'],NAT,{fr:'« Et un homme croyant dit… » Quel homme ? Un croyant. Il l’est aussi quand il se tait.',ar:'أَيُّ رَجُلٍ؟ رَجُلٌ مَوْصُوفٌ بِأَنَّهُ مُؤْمِنٌ.'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`<b>Le test du ${ar('نَعْتٌ')}.</b> Glisse devant lui ${ar('الْمَوْصُوفُ بِأَنَّهُ')}, « qu’on décrit comme… ». Un homme <b>qu’on décrit comme</b> croyant : ça marche. Tu étudieras le ${ar('نَعْتٌ')} en détail à la leçon 24.`,'<b>ضَابِطُ النَّعْتِ:</b> ضَعْ قَبْلَهُ «مَوْصُوفٌ بِأَنَّهُ». وَسَيَأْتِي النَّعْتُ مُفَصَّلًا فِي الدَّرْسِ الرَّابِعِ وَالْعِشْرِينَ.')}</p></div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Un mot, trois versets','كَلِمَةٌ وَاحِدَةٌ فِي ثَلَاثِ آيَاتٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Voici « droit » et « chemin », trois fois. Regarde seulement une chose : le nom et sa description sont-ils définis <b>tous les deux</b> ?','اُنْظُرْ إِلَى «الصِّرَاطِ» وَوَصْفِهِ فِي ثَلَاثِ آيَاتٍ: هَلْ يَتَّفِقَانِ فِي التَّعْرِيفِ وَالتَّنْكِيرِ؟')}</p>
    </div>
    ${ROWS([['mar',['اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ','1:6'],NAT,{fr:'« Guide-nous sur le chemin droit. » Défini et défini : ils s’accordent.',ar:'مَعْرِفَةٌ وَمَعْرِفَةٌ: مُتَّفِقَانِ.'}],
            ['mar',['هَٰذَا صِرَاطٌ مُسْتَقِيمٌ','36:61'],NAT,{fr:'« Voilà un chemin droit. » Indéfini et indéfini : ils s’accordent.',ar:'نَكِرَةٌ وَنَكِرَةٌ: مُتَّفِقَانِ.'}],
            ['nak',['وَهَٰذَا صِرَاطُ رَبِّكَ مُسْتَقِيمًا','6:126'],HAL,{fr:'« Et voilà le chemin de ton Seigneur, bien droit. » « Le chemin de ton Seigneur » est défini, مُسْتَقِيمًا ne l’est pas : ils diffèrent.',ar:'«صِرَاطُ رَبِّكَ» مَعْرِفَةٌ بِالْإِضَافَةِ، وَ«مُسْتَقِيمًا» نَكِرَةٌ: مُخْتَلِفَانِ.'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`<b>La clé de la leçon.</b> Ils s’accordent : ${ar('نَعْتٌ')}. Le nom est défini et sa description ne l’est pas : ${ar('حَالٌ')}. Ajoute ${ar('أَلْ')} au ${ar('حَالٌ')}, et il redevient ${ar('نَعْتٌ')}.`,'<b>الْقَاعِدَةُ:</b> إِذَا اتَّفَقَا فَالْوَصْفُ نَعْتٌ، وَإِذَا كَانَ الِاسْمُ مَعْرِفَةً وَالْوَصْفُ نَكِرَةً فَهُوَ حَالٌ. وَإِذَا عَرَّفْتَ الْحَالَ صَارَ نَعْتًا.')}</p></div>
    <div class="note">${T('Dans 6:126, pas de verbe : هَٰذَا, « voilà », en tient lieu. Et cet état ne quitte jamais le chemin d’Allah ; il confirme. On dit حَالٌ مُؤَكِّدَةٌ. Cette remarque complète le livre.','وَلَيْسَ فِي 6:126 فِعْلٌ، بَلْ عَمِلَ فِي الْحَالِ مَعْنَى الْإِشَارَةِ فِي «هَٰذَا»، وَهِيَ حَالٌ مُؤَكِّدَةٌ لَازِمَةٌ. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Toujours au نَصْبٌ','يَلْزَمُ النَّصْبَ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Le نَعْتٌ imite la fin de son nom. Le حَالٌ, lui, n’imite personne : il reste au نَصْبٌ, même si le nom est au رَفْعٌ.','النَّعْتُ يَتْبَعُ الْمَنْعُوتَ فِي إِعْرَابِهِ، أَمَّا الْحَالُ فَمَنْصُوبٌ دَائِمًا.')}</p>
    </div>
    ${SENT([['وَخُلِقَ','4:28','fiil','فِعْلٌ'],['الْإِنْسَانُ','4:28','raf','نَائِبُ فَاعِلٍ مَرْفُوعٌ'],['ضَعِيفًا','4:28','nak','حَالٌ مَنْصُوبٌ']],'… et l’être humain a été créé faible.')}
    <p class="step-label">${T('À quoi le voit-on ?','عَلَامَاتُ نَصْبِهِ')}</p>
    ${CARDS([['ضَعِيفًا','4:28',HA('fatha')],['كُسَالَىٰ','4:142',HA('fathaq')],['دَائِبَيْنِ','14:33',HA('ya')],['قَانِتِينَ','2:238',HA('ya')]])}
    <div class="note">${T(`${ar('كُسَالَىٰ')} (« paresseux ») finit par un alif, qui ne peut pas porter de voyelle. ${ar('دَائِبَيْنِ')} (« tous deux sans relâche ») est un duel, ${ar('قَانِتِينَ')} (« recueillis ») un pluriel en ${ar('ـِينَ')}. Ce sont les signes de la leçon 5.`,'«كُسَالَىٰ» مَقْصُورٌ فَتُقَدَّرُ عَلَيْهِ الْفَتْحَةُ، وَ«دَائِبَيْنِ» مُثَنًّى، وَ«قَانِتِينَ» جَمْعُ مُذَكَّرٍ سَالِمٌ. وَهَذِهِ عَلَامَاتُ الدَّرْسِ الْخَامِسِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Qui est dans cet état ?','مَنْ صَاحِبُ الْحَالِ؟')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Sur une photo, il y a quelqu’un. En grammaire, il s’appelle صَاحِبُ الْحَالِ, « celui à qui appartient l’état ». Il se présente de trois façons.','لِكُلِّ حَالٍ صَاحِبٌ، وَيَأْتِي عَلَى ثَلَاثِ صُوَرٍ.')}</p>
    </div>
    ${ROWS([['raf',['يَصْدُرُ النَّاسُ أَشْتَاتًا','99:6'],'اسْمٌ ظَاهِرٌ',{fr:'« … les gens sortiront par groupes séparés. » Qui ? النَّاسُ, écrit en toutes lettres.',ar:'صَاحِبُ الْحَالِ «النَّاسُ».'}],
            ['raf',['وَتَرَكُوكَ قَائِمًا','62:11'],'ضَمِيرٌ بَارِزٌ',{fr:'« … et ils t’ont laissé debout. » Qui est debout ? Pas eux : <b>toi</b>, le ـكَ. C’est le Prophète ﷺ, en plein sermon.',ar:'صَاحِبُ الْحَالِ الْكَافُ، لَا الْوَاوُ.'}],
            ['raf',['وَيَنْقَلِبُ إِلَىٰ أَهْلِهِ مَسْرُورًا','84:9'],'ضَمِيرٌ مُسْتَتِرٌ',{fr:'« … et il retournera vers les siens, joyeux. » Qui ? هُوَ, caché dans le verbe.',ar:'صَاحِبُ الْحَالِ «هُوَ» الْمُسْتَتِرُ فِي الْفِعْلِ.'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`Un pronom est toujours défini. Donc une description indéfinie qui parle d’un pronom ne peut pas être son ${ar('نَعْتٌ')} : le mot que qualifie un ${ar('نَعْتٌ')} est toujours un <b>nom visible</b>.`,'الضَّمِيرُ مَعْرِفَةٌ دَائِمًا فَيَكُونُ صَاحِبَ حَالٍ، وَلَا يَكُونُ مَنْعُوتًا. فَالْمَنْعُوتُ لَا يَكُونُ إِلَّا <b>اسْمًا ظَاهِرًا</b>.')}</p></div>
    <div class="note">${T('L’état peut donc être celui du sujet ou celui du complément. C’est le sens qui te guide.','وَقَدْ يَكُونُ صَاحِبُ الْحَالِ فَاعِلًا أَوْ مَفْعُولًا بِهِ، وَالْمَعْنَى هُوَ الدَّلِيلُ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Un mot, ou toute une phrase','صُوَرُ الْحَالِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Tu connais déjà ces formes : ce sont celles du خَبَرٌ (leçon 9). « Pleurant », « en larmes », « alors qu’ils pleuraient » : même photo.','هَذِهِ الصُّوَرُ عَرَفْتَهَا فِي الْخَبَرِ: مُفْرَدٌ، وَشِبْهُ جُمْلَةٍ، وَجُمْلَةٌ.')}</p>
    </div>
    ${ROWS([['nak',['انْقَلَبُوا فَكِهِينَ','83:31'],'اسْمٌ مُفْرَدٌ',{fr:'« … ils s’en retournaient en plaisantant. » Un seul mot.',ar:'كَلِمَةٌ وَاحِدَةٌ.'}],
            ['nak',['فَخَرَجَ عَلَىٰ قَوْمِهِ فِي زِينَتِهِ','28:79'],'شِبْهُ جُمْلَةٍ',{fr:'« Il sortit alors devant son peuple, dans ses parures. » Coré, au moment où il sort.',ar:'خَرَجَ حَالَةَ كَوْنِهِ فِي زِينَتِهِ.'}],
            ['nak',['وَجَاءُوا أَبَاهُمْ عِشَاءً يَبْكُونَ','12:16'],'جُمْلَةٌ فِعْلِيَّةٌ',{fr:'« Et ils vinrent à leur père, le soir, en pleurant. » Un verbe et son sujet.',ar:'جَاءُوا حَالَةَ كَوْنِهِمْ يَبْكُونَ.'}],
            ['nak',['فَنَادَتْهُ الْمَلَائِكَةُ وَهُوَ قَائِمٌ يُصَلِّي','3:39'],'جُمْلَةٌ اسْمِيَّةٌ',{fr:'« Les anges l’appelèrent alors qu’il priait debout. » Zacharie. Le وَ veut dire « alors que » : c’est le وَاوُ الْحَالِ de la leçon 16.',ar:'سَبَقَتْهَا وَاوُ الْحَالِ، وَصَاحِبُ الْحَالِ الْهَاءُ فِي «نَادَتْهُ».'}],
            ['nak',['اهْبِطُوا بَعْضُكُمْ لِبَعْضٍ عَدُوٌّ','2:36'],'جُمْلَةٌ اسْمِيَّةٌ',{fr:'« Descendez, ennemis les uns des autres. » Une phrase nominale, cette fois sans وَ. Certains livres y voient aussi une phrase à part.',ar:'جُمْلَةٌ اسْمِيَّةٌ بِلَا وَاوٍ، وَقِيلَ: هِيَ مُسْتَأْنَفَةٌ.'}]])}
    <div class="note">${T(`Une quasi-phrase ou une phrase ne montre pas de fatḥa à la fin : on dit qu’elle est tout entière ${ar('فِي مَحَلِّ نَصْبٍ')}, à une place de ${ar('نَصْبٌ')}. Beaucoup de professeurs rattachent la quasi-phrase à un mot sous-entendu ; l’app suit le livre.`,'وَالْجُمْلَةُ وَشِبْهُهَا فِي مَحَلِّ نَصْبٍ. وَكَثِيرٌ مِنَ الْمُعْرِبِينَ يُعَلِّقُونَ شِبْهَ الْجُمْلَةِ بِحَالٍ مَحْذُوفَةٍ، وَنَحْنُ عَلَى طَرِيقَةِ الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('La même phrase, deux rôles','الْجُمْلَةُ: حَالٌ أَمْ نَعْتٌ؟')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Une phrase n’a pas de أَلْ. Alors comment choisir ? Regarde seulement <b>le nom d’avant</b>.','الْجُمْلَةُ لَا تُعَرَّفُ بِـ«أَلْ»، فَانْظُرْ إِلَى <b>الِاسْمِ الَّذِي قَبْلَهَا</b>.')}</p>
    </div>
    ${ROWS([['nak',['وَأَمَّا مَنْ جَاءَكَ يَسْعَىٰ','80:8'],HAL,{fr:'« Quant à celui qui est venu à toi en se hâtant… » Le porteur est un pronom caché : défini.',ar:'صَاحِبُهَا ضَمِيرٌ، وَالضَّمِيرُ مَعْرِفَةٌ.'}],
            ['mar',['وَجَاءَ مِنْ أَقْصَى الْمَدِينَةِ رَجُلٌ يَسْعَىٰ','36:20'],NAT,{fr:'« Et du bout de la ville vint un homme qui se hâtait. » رَجُلٌ est indéfini.',ar:'قَبْلَهَا «رَجُلٌ»، وَهُوَ نَكِرَةٌ.'}]])}
    <p class="step-label">${T('Pareil pour la quasi-phrase','وَكَذَلِكَ شِبْهُ الْجُمْلَةِ')}</p>
    ${ROWS([['nak',['فَخَرَجَ عَلَىٰ قَوْمِهِ فِي زِينَتِهِ','28:79'],HAL,{fr:'Le porteur est هُوَ, caché : défini.',ar:'صَاحِبُهُ ضَمِيرٌ مُسْتَتِرٌ.'}],
            ['mar',['فِي جِيدِهَا حَبْلٌ مِنْ مَسَدٍ','111:5'],NAT,{fr:'« … à son cou, une corde de fibres. » Quelle corde ? حَبْلٌ est indéfini.',ar:'قَبْلَهُ «حَبْلٌ»، وَهُوَ نَكِرَةٌ.'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`<b>À retenir par cœur.</b> Phrase après un nom <b>indéfini</b> : ${ar('نَعْتٌ')}, on traduit par « <b>qui</b>… ». Phrase après un nom <b>défini</b> : ${ar('حَالٌ')}, on traduit par « <b>en</b>… » ou « <b>alors que</b>… ».`,'<b>اِحْفَظْ:</b> الْجُمَلُ بَعْدَ النَّكِرَاتِ صِفَاتٌ، وَبَعْدَ الْمَعَارِفِ أَحْوَالٌ.')}</p></div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Les sosies, puis la méthode','الْأَشْبَاهُ وَالطَّرِيقَةُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Un indéfini au نَصْبٌ après un nom défini n’est pas toujours un حَالٌ. Vérifie que la phrase est <b>complète sans lui</b>.','لَيْسَ كُلُّ نَكِرَةٍ مَنْصُوبَةٍ حَالًا. فَتَأَكَّدْ أَنَّ الْجُمْلَةَ <b>تَامَّةٌ بِدُونِهَا</b>.')}</p>
    </div>
    ${ROWS([['nak',['وَيَنْقَلِبُ إِلَىٰ أَهْلِهِ مَسْرُورًا','84:9'],HAL,{fr:'« Il retournera vers les siens » se suffit. « Joyeux » est la photo en plus.',ar:'«يَنْقَلِبُ إِلَى أَهْلِهِ» كَلَامٌ تَامٌّ.'}],
            ['nasb',['إِنَّهُ كَانَ فِي أَهْلِهِ مَسْرُورًا','84:13'],'خَبَرُ كَانَ',{fr:'« Il était, parmi les siens, joyeux. » Quatre versets plus loin, le même mot. Enlève-le : « il était… » quoi ? C’est le خَبَرٌ (leçon 10).',ar:'«كَانَ» تَحْتَاجُ إِلَى خَبَرٍ، وَهُوَ «مَسْرُورًا».'}],
            ['nasb',['وَمَا أَظُنُّ السَّاعَةَ قَائِمَةً','18:36'],'مَفْعُولٌ بِهِ ثَانٍ',{fr:'« Je ne pense pas que l’Heure arrive. » C’est le second complément de ظَنَّ (leçon 12).',ar:'هُوَ الْمَفْعُولُ الثَّانِي لِـ«أَظُنُّ».'}]])}
    <p class="step-label">${T('Rendez-vous de la leçon 15','تَذْكِيرٌ بِالدَّرْسِ الْخَامِسَ عَشَرَ')}</p>
    ${ROWS([['zah',['يَدْعُونَ رَبَّهُمْ خَوْفًا وَطَمَعًا','32:16'],'مَفْعُولٌ لَهُ',{fr:'<b>Pourquoi</b> invoquent-ils ? Par crainte et par espoir.',ar:'<b>لِمَاذَا</b> يَدْعُونَ؟ لِلْخَوْفِ وَالطَّمَعِ.'}],
            ['nak',['يَدْعُونَ رَبَّهُمْ خَوْفًا وَطَمَعًا','32:16'],HAL,{fr:'<b>Dans quel état</b> ? Craignant et espérant.',ar:'<b>كَيْفَ</b> يَدْعُونَ؟ خَائِفِينَ طَامِعِينَ.'}]])}
    <div class="note">${T('خَوْفًا est un nom d’action, « la crainte », pas un mot qui décrit comme خَائِفًا, « craintif ». Voilà pourquoi il admet plusieurs analyses ; خَائِفًا en 28:21, lui, est un حَالٌ sans hésitation. Les sosies complètent le livre.','«خَوْفًا» مَصْدَرٌ، فَجَازَ فِيهِ أَكْثَرُ مِنْ إِعْرَابٍ، أَمَّا «خَائِفًا» فَوَصْفٌ، وَهُوَ حَالٌ. وَهَذِهِ الْأَشْبَاهُ زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>
    <div class="card" style="margin-top:12px">
      <p style="margin:0 0 8px">${T('<b>1. Qui est décrit ?</b> Un nom, un pronom écrit ou un pronom caché.','<b>١. مَنِ الْمَوْصُوفُ؟</b> اسْمٌ ظَاهِرٌ، أَوْ ضَمِيرٌ بَارِزٌ، أَوْ مُسْتَتِرٌ.')}</p>
      <p style="margin:0 0 8px">${T(`<b>2. Sont-ils accordés ?</b> Tous deux définis, ou tous deux indéfinis : ${ar('نَعْتٌ')}.`,'<b>٢. أَيَتَّفِقَانِ تَعْرِيفًا أَوْ تَنْكِيرًا؟</b> فَهُوَ نَعْتٌ.')}</p>
      <p style="margin:0">${T(`<b>3. Le nom est défini, pas la description, et la phrase tient sans elle ?</b> Essaie « alors qu’il était… » : c’est le ${ar('حَالٌ')}, au ${ar('نَصْبٌ')}.`,'<b>٣. أَهُوَ مَعْرِفَةٌ وَوَصْفُهُ نَكِرَةٌ، وَالْكَلَامُ تَامٌّ؟</b> ضَعْ «حَالَةَ كَوْنِهِ»، فَهُوَ حَالٌ مَنْصُوبٌ.')}</p>
    </div>${REPLAY()}`
];

/* ---------- 3. Laboratoire ----------
   Atelier 1, l'interrupteur أَلْ (phrases d'école) : FRAMES = v début ; n = le nom [sans أَلْ, avec] ; d = sa description
     [indéfinie, définie, au نَصْبٌ] ; s, g = l'état du nom et son signe ; fr = [نَعْتٌ indéfini, نَعْتٌ défini, حَالٌ].
     GOALS = [phrase, but] ; but : 0, 1 ou 2, dans l'ordre de fr. sw = [nom défini ?, description définie ?].
   Atelier 2, trois touches : h = place du حَالٌ ; z = place de son porteur (ou du verbe qui le cache) ; s = sa sorte.
   Atelier 3 (duoOrder place le حَالٌ en bas une fois sur deux) : z = passage où le mot est حَالٌ, o = l'autre passage, r = son rôle dans l'autre. */
const FRAMES = [
  {v:'عَادَ', n:['مُسَافِرٌ','الْمُسَافِرُ'], d:['مُتْعَبٌ','الْمُتْعَبُ','مُتْعَبًا'], s:'raf', g:'damma', fr:['Un voyageur fatigué est rentré.','Le voyageur fatigué est rentré, pas l’autre.','Le voyageur est rentré fatigué.']},
  {v:'رَأَيْتُ', n:['طِفْلًا','الطِّفْلَ'], d:['نَائِمًا','النَّائِمَ','نَائِمًا'], s:'nasb', g:'fatha', fr:['J’ai vu un enfant endormi.','J’ai vu l’enfant endormi, pas l’autre.','J’ai vu l’enfant alors qu’il dormait.']},
  {v:'نَظَرْتُ إِلَى', n:['طَائِرٍ','الطَّائِرِ'], d:['جَرِيحٍ','الْجَرِيحِ','جَرِيحًا'], s:'jarr', g:'kasra', fr:['J’ai regardé un oiseau blessé.','J’ai regardé l’oiseau blessé, pas l’autre.','J’ai regardé l’oiseau alors qu’il était blessé.']}
];
const GOALS = [[0,2],[0,0],[0,1],[1,2],[1,1],[1,0],[2,2],[2,0],[2,1]];
const BUT = ['أُرِيدُ <b>نَعْتًا</b> لِاسْمٍ <b>نَكِرَةٍ</b>.','أُرِيدُ <b>نَعْتًا</b> لِاسْمٍ <b>مَعْرِفَةٍ</b>.','أُرِيدُ <b>حَالًا</b>.'];
/* Position de départ, toujours différente du but : [nom défini ?, description définie ?] */
const START = [[1,1],[1,0],[0,0]];
/* Ce que dit la phrase affichée : 0 نَعْتٌ indéfini, 1 نَعْتٌ défini, 2 حَالٌ, -1 rien de correct */
const kindOf = sw => sw[0] ? (sw[1] ? 1 : 2) : (sw[1] ? -1 : 0);
const SAYS = [
  {fr:'Le nom et sa description sont tous deux indéfinis : ils s’accordent.', ar:'كِلَاهُمَا نَكِرَةٌ: مُتَّفِقَانِ.'},
  {fr:'Tous deux portent أَلْ : ils s’accordent.', ar:'كِلَاهُمَا مُعَرَّفٌ بِـ«أَلْ»: مُتَّفِقَانِ.'},
  {fr:'Le nom est défini, sa description ne l’est pas : elle devient un état, et passe au نَصْبٌ.', ar:'الِاسْمُ مَعْرِفَةٌ وَالْوَصْفُ نَكِرَةٌ: فَهُوَ حَالٌ مَنْصُوبٌ.'}];
const LAB = [
  {k:'tap', ref:'4:28', words:['وَخُلِقَ','الْإِنْسَانُ','ضَعِيفًا'], h:2, z:1, s:'sazh', fr:'« Et l’être humain a été créé faible. » Le nom est écrit, au رَفْعٌ ; le حَالٌ reste au نَصْبٌ.', arr:'صَاحِبُ الْحَالِ «الْإِنْسَانُ»، وَهُوَ نَائِبُ فَاعِلٍ.'},
  {k:'tap', ref:'28:21', words:['فَخَرَجَ','مِنْهَا','خَائِفًا'], h:2, z:0, s:'samu', fr:'« Il en sortit donc, craintif. » هُوَ, Moïse, est caché dans le verbe.', arr:'صَاحِبُ الْحَالِ «هُوَ» الْمُسْتَتِرُ فِي «خَرَجَ».'},
  {k:'tap', ref:'89:28', words:['ارْجِعِي','إِلَىٰ','رَبِّكِ','رَاضِيَةً'], h:3, z:0, s:'saba', fr:'« Retourne vers ton Seigneur, satisfaite. » Le ـي de ارْجِعِي est un pronom : « toi », l’âme apaisée.', arr:'صَاحِبُ الْحَالِ يَاءُ الْمُخَاطَبَةِ فِي «ارْجِعِي».'},
  {k:'tap', ref:'99:6', words:['يَوْمَئِذٍ','يَصْدُرُ','النَّاسُ','أَشْتَاتًا'], h:3, z:2, s:'sazh', fr:'« Ce jour-là, les gens sortiront par groupes séparés. » Le nom est écrit : النَّاسُ.', arr:'صَاحِبُ الْحَالِ «النَّاسُ».'},
  {k:'tap', ref:'62:11', words:['وَتَرَكُوكَ','قَائِمًا'], h:1, z:0, s:'saba', fr:'« Et ils t’ont laissé debout. » Deux pronoms dans le même mot, و et ـكَ. Celui qui est debout, c’est ـكَ, « toi ».', arr:'صَاحِبُ الْحَالِ الْكَافُ، وَهِيَ مَفْعُولٌ بِهِ.'},
  {k:'tap', ref:'84:9', words:['وَيَنْقَلِبُ','إِلَىٰ','أَهْلِهِ','مَسْرُورًا'], h:3, z:0, s:'samu', fr:'« Et il retournera vers les siens, joyeux. » هُوَ est caché dans le verbe.', arr:'صَاحِبُ الْحَالِ «هُوَ» الْمُسْتَتِرُ فِي «يَنْقَلِبُ».'},
  {k:'tap', ref:'2:238', words:['وَقُومُوا','لِلَّهِ','قَانِتِينَ'], h:2, z:0, s:'saba', fr:'« Et tenez-vous debout pour Allah, recueillis. » Le و est un pronom écrit : « vous ». Le signe du نَصْبٌ est le ي.', arr:'صَاحِبُ الْحَالِ وَاوُ الْجَمَاعَةِ.'},
  {k:'tap', ref:'20:86', words:['فَرَجَعَ','مُوسَىٰ','إِلَىٰ','قَوْمِهِ','غَضْبَانَ'], h:4, z:1, s:'sazh', fr:'« Moïse retourna donc vers son peuple, en colère. » غَضْبَانَ n’a pas de tanwîn, et c’est normal : il fait partie des noms qui n’en prennent pas.', arr:'صَاحِبُ الْحَالِ «مُوسَىٰ». وَ«غَضْبَانَ» مَمْنُوعٌ مِنَ الصَّرْفِ.'},
  {k:'tap', ref:'27:19', words:['فَتَبَسَّمَ','ضَاحِكًا','مِنْ','قَوْلِهَا'], h:1, z:0, s:'samu', fr:'« Il sourit alors, riant de ses paroles. » Salomon, هُوَ, est caché dans le verbe.', arr:'صَاحِبُ الْحَالِ «هُوَ» الْمُسْتَتِرُ فِي «تَبَسَّمَ».'}
];
/* Une explication cite les passages dans l'ordre affiché : autre passage d'abord pour les indices impairs (duoOrder). */
const DUO = [
  {z:{k:'tap', ref:'80:8', words:['وَأَمَّا','مَنْ','جَاءَكَ','يَسْعَىٰ'], n:3}, o:{k:'tap', ref:'36:20', words:['وَجَاءَ','مِنْ','أَقْصَى','الْمَدِينَةِ','رَجُلٌ','يَسْعَىٰ'], n:5}, r:'nat', fr:'« Celui qui est venu à toi <b>en se hâtant</b> », puis « un homme <b>qui se hâtait</b> ». Le même verbe : il décrit d’abord un pronom, puis رَجُلٌ, indéfini.', arr:'الْجُمْلَةُ بَعْدَ الْمَعْرِفَةِ حَالٌ، وَبَعْدَ النَّكِرَةِ «رَجُلٌ» نَعْتٌ.'},
  {z:{k:'tap', ref:'84:9', words:['وَيَنْقَلِبُ','إِلَىٰ','أَهْلِهِ','مَسْرُورًا'], n:3}, o:{k:'tap', ref:'84:13', words:['إِنَّهُ','كَانَ','فِي','أَهْلِهِ','مَسْرُورًا'], n:4}, r:'khk', fr:'La même sourate. « Il était, parmi les siens, joyeux », puis « il retournera vers les siens, joyeux ». Dans le premier passage, كَانَ a besoin de ce mot pour être complet.', arr:'هُوَ فِي الْأَوَّلِ خَبَرُ «كَانَ».'},
  {z:{k:'tap', ref:'6:126', words:['وَهَٰذَا','صِرَاطُ','رَبِّكَ','مُسْتَقِيمًا'], n:3}, o:{k:'tap', ref:'36:61', words:['هَٰذَا','صِرَاطٌ','مُسْتَقِيمٌ'], n:2}, r:'nat', fr:'« Voilà le chemin de ton Seigneur, bien droit », puis « voilà un chemin droit ». Défini d’un côté, indéfini de l’autre.', arr:'«صِرَاطُ رَبِّكَ» مَعْرِفَةٌ، وَ«صِرَاطٌ» نَكِرَةٌ.'},
  {z:{k:'tap', ref:'28:21', words:['فَخَرَجَ','مِنْهَا','خَائِفًا'], n:2}, o:{k:'tap', ref:'28:18', words:['فَأَصْبَحَ','فِي','الْمَدِينَةِ','خَائِفًا'], n:3}, r:'khk', fr:'Moïse, dans la même sourate : « il se retrouva, au matin, craintif dans la ville », puis « il en sortit, craintif ». أَصْبَحَ est une sœur de كَانَ : craintif est son خَبَرٌ.', arr:'«أَصْبَحَ» مِنْ أَخَوَاتِ «كَانَ»، وَ«خَائِفًا» خَبَرُهَا.'},
  {z:{k:'tap', ref:'3:96', words:['لَلَّذِي','بِبَكَّةَ','مُبَارَكًا'], n:2}, o:{k:'tap', ref:'50:9', words:['وَنَزَّلْنَا','مِنَ','السَّمَاءِ','مَاءً','مُبَارَكًا'], n:4}, r:'nat', fr:'« … celle de Bakka, bénie », puis « Nous avons fait descendre du ciel une eau bénie ». La maison dont on parle est connue ; مَاءً est indéfini. Les deux fins sont pareilles : seul le nom décrit fait la différence.', arr:'«مَاءً» نَكِرَةٌ، فَـ«مُبَارَكًا» نَعْتٌ لَهُ.'},
  {z:{k:'tap', ref:'62:11', words:['وَتَرَكُوكَ','قَائِمًا'], n:1}, o:{k:'tap', ref:'18:36', words:['وَمَا','أَظُنُّ','السَّاعَةَ','قَائِمَةً'], n:3}, r:'zm2', fr:'« Je ne pense pas que l’Heure arrive », puis « ils t’ont laissé debout ». Dans le premier passage, enlève ظَنَّ : « l’Heure arrive », une phrase nominale. C’est donc son second complément.', arr:'هُوَ فِي الْأَوَّلِ الْمَفْعُولُ بِهِ الثَّانِي لِـ«أَظُنُّ».'},
  {z:{k:'tap', ref:'4:28', words:['وَخُلِقَ','الْإِنْسَانُ','ضَعِيفًا'], n:2}, o:{k:'tap', ref:'4:76', words:['إِنَّ','كَيْدَ','الشَّيْطَانِ','كَانَ','ضَعِيفًا'], n:4}, r:'khk', fr:'« L’être humain a été créé faible », puis « la ruse du diable est faible ». Dans le second passage, كَانَ attend ce mot.', arr:'هُوَ فِي الثَّانِي خَبَرُ «كَانَ».'},
  {z:{k:'tap', ref:'3:191', words:['يَذْكُرُونَ','اللَّهَ','قِيَامًا'], n:2}, o:{k:'tap', ref:'39:68', words:['فَإِذَا','هُمْ','قِيَامٌ','يَنْظُرُونَ'], n:2}, r:'khab', fr:'« Et les voilà debout, qui regardent », puis « ils évoquent Allah, debout ». Dans le premier passage, هُمْ ouvre une phrase nominale : قِيَامٌ est au رَفْعٌ.', arr:'هُوَ فِي الْأَوَّلِ خَبَرُ «هُمْ» مَرْفُوعٌ.'},
  {z:{k:'tap', ref:'15:46', words:['ادْخُلُوهَا','بِسَلَامٍ','آمِنِينَ'], n:2}, o:{k:'tap', ref:'2:126', words:['رَبِّ','اجْعَلْ','هَٰذَا','بَلَدًا','آمِنًا'], n:4}, r:'nat', fr:'« Entrez-y en paix, en sécurité », puis « Seigneur, fais de ce lieu une cité sûre ». Quelle cité ? بَلَدًا est indéfini, comme آمِنًا.', arr:'«بَلَدًا» نَكِرَةٌ، وَ«آمِنًا» نَعْتٌ لَهُ.'}
];
const ROLES = ['nat','khk','khab','zm2'];
const SAHIB = ['sazh','saba','samu'];
const ASK = [
  {fr:'Question 1 : quel mot décrit un état ? Touche-le.', ar:'السُّؤَالُ ١: أَيْنَ الْحَالُ؟ الْمِسْهَا.'},
  {fr:'Question 2 : qui est dans cet état ? Touche son nom, ou le verbe où se trouve son pronom.', ar:'السُّؤَالُ ٢: أَيْنَ صَاحِبُ الْحَالِ؟ الْمِسْهُ، أَوِ الْمِسِ الْفِعْلَ الَّذِي فِيهِ ضَمِيرُهُ.'},
  {fr:'Question 3 : sous quelle forme se présente-t-il ?', ar:'السُّؤَالُ ٣: مَا نَوْعُ صَاحِبِ الْحَالِ؟'}];
const HINT = [
  {fr:'Essaie « alors qu’il était… » devant chaque mot. Cherche un indéfini au نَصْبٌ.', ar:'ضَعْ «حَالَةَ كَوْنِهِ» قَبْلَ الْكَلِمَةِ، وَابْحَثْ عَنْ نَكِرَةٍ مَنْصُوبَةٍ.'},
  {fr:'Demande « qui ? ». Si aucun nom ne répond, regarde dans le verbe.', ar:'اِسْأَلْ «مَنْ؟»، فَإِنْ لَمْ تَجِدِ اسْمًا فَانْظُرْ فِي الْفِعْلِ.'},
  {fr:'Un nom entier ? Une lettre collée au verbe ? Ou rien d’écrit ?', ar:'أَهُوَ اسْمٌ ظَاهِرٌ، أَمْ ضَمِيرٌ مُتَّصِلٌ مَكْتُوبٌ، أَمْ لَا يُكْتَبُ؟'}];
const ASK2 = [
  {fr:'Dans quel passage le mot coloré est-il un حَالٌ ?', ar:'فِي أَيِّ الْمَقْطَعَيْنِ تَكُونُ الْكَلِمَةُ الْمُلَوَّنَةُ حَالًا؟'},
  {fr:'Et dans l’autre passage, quel est son rôle ?', ar:'وَمَا مَوْقِعُهَا فِي الْمَقْطَعِ الْآخَرِ؟'}];
const HINT2 = [
  {fr:'Le حَالٌ décrit quelqu’un de défini, et la phrase tient sans lui.', ar:'الْحَالُ لِصَاحِبٍ مَعْرِفَةٍ، وَالْكَلَامُ تَامٌّ بِدُونِهَا.'},
  {fr:'Le nom d’avant est-il indéfini ? Y a-t-il كَانَ, ou ظَنَّ, ou l’une de leurs sœurs ?', ar:'هَلِ الِاسْمُ قَبْلَهَا نَكِرَةٌ؟ وَهَلْ فِي الْجُمْلَةِ «كَانَ» أَوْ «ظَنَّ» أَوْ إِحْدَى أَخَوَاتِهِمَا؟'}];
if (saved.lab18){ L18.ui.lab.sk = saved.lab18.sk || {}; L18.ui.lab.st = saved.lab18.st || {}; L18.ui.lab.la = saved.lab18.la || {}; }
const keep = d => { saved.lab18 = {sk:d.sk, st:d.st, la:d.la}; persist(); };
const picker = (n, cur, done, attr) => `<div class="word-pick small5" role="group">${[...Array(n).keys()].map(i=>`<button type="button" ${attr}="${i}" class="${i===cur?'on':''} ${done[i]?'found':''}" aria-label="${T('Passage','الْمَقْطَعُ')} ${AN(i+1)}">${AN(i+1)}</button>`).join('')}</div>`;
const count = (o, n) => `<p class="step-label">${T(`${Object.keys(o).length} / ${n} réussis`,`${AN(Object.keys(o).length)} / ${AN(n)}`)}</p>`;
const nextBtn = () => `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l18next="1">${T('Suivant','التَّالِي')}</button></div>`;
const optBtn = (id, a, fr, d) => `<button type="button" data-l18a="${id}" class="${d.bad===id?'wrong':''}"><span lang="ar">${a}</span>${fr?T(`<small>${fr}</small>`,''):''}</button>`;
const ask = (d, hint, q) => `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(hint)}` : L(q)}</p>`;
const msg = w => `<div class="lab-msg">${T(w.fr, w.arr)}</div>`;
const catBtns = (ks, d) => `<div class="signs ${ks.length===3?'':'c2'}" role="group">${ks.map(k=>optBtn(k, CATS[k].sar||CATS[k].ar, CATS[k].sfr||CATS[k].fr, d)).join('')}</div>`;
const swOf = d => d.sw || START[GOALS[d.k][1]];
const labSwitch = d => {
  const [f, goal] = GOALS[d.k], w = FRAMES[f], sw = swOf(d), kind = kindOf(sw), full = d.n===1;
  const desc = w.d[kind===2 ? 2 : sw[1]], col = goal===2 ? 'nak' : 'mar';
  const word = (i, t) => `<button type="button" lang="ar" data-l18s="${i}" ${full?'disabled':''} class="${full ? `on ${i ? col : 'raf'}` : ''}">${t}</button>`;
  const wrong = kind<0 ? {fr:'Impossible : la description est définie, mais pas le nom.', ar:'لَا يَصِحُّ: الْوَصْفُ مَعْرِفَةٌ وَالِاسْمُ نَكِرَةٌ.'}
    : {fr:`Ta phrase dit : « ${w.fr[kind]} »`, ar:SAYS[kind].ar};
  const role = goal===2 ? HA('fatha') : NT(w.s, w.g);
  return `${picker(GOALS.length, d.k, d.sk, 'data-l18k')}
    <p class="step-label">${T('La phrase à construire','الْمَطْلُوبُ')}</p>
    <div class="card" style="text-align:center"><p style="margin:0">${T(`<b>${w.fr[goal]}</b>`, BUT[goal])}</p></div>
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq"><button type="button" lang="ar" disabled>${w.v}</button>${word(0, w.n[sw[0]])}${word(1, desc)}</div>
      <div>${refTag(null)}</div>
      ${full ? `<div style="margin-top:6px"><span class="chip ${col}">${ar(goal===2 ? HAL : NAT)}</span></div><span class="formule" lang="ar" dir="rtl">${phrase(role)}</span>${msg({fr:SAYS[goal].fr, arr:SAYS[goal].ar})}` : ''}
    </div>
    ${full ? nextBtn() : `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(wrong)}` : T('Touche le nom ou sa description pour mettre ou enlever أَلْ. La fin des mots suit.','الْمِسِ الِاسْمَ أَوِ الْوَصْفَ لِتُضِيفَ «أَلْ» أَوْ تَحْذِفَهَا.')}</p>
    <div class="center"><button class="btn" type="button" data-l18a="ok">${T('Vérifier ma phrase','تَحَقَّقْ')}</button></div>`}
    ${count(d.sk, GOALS.length)}`;
};
const labFind = d => {
  const w = LAB[d.w], full = d.n===3;
  const cls = i => (d.n>1 && i===w.z) ? 'on raf' : d.n>0 && i===w.h ? 'on nak' : d.bad===String(i) ? 'wrong' : '';
  return `${picker(LAB.length, d.w, d.st, 'data-l18w')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" data-l18t="${i}" class="${cls(i)}" ${d.n>1?'disabled':''}>${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${full ? `<div style="margin-top:6px"><span class="chip raf">${T(CATS[w.s].sfr, CATS[w.s].sar)}</span></div>${msg(w)}` : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT[d.n], ASK[d.n])}${d.n===2 ? catBtns(SAHIB, d) : ''}`}
    ${count(d.st, LAB.length)}`;
};
const duoOrder = x => x%2 ? ['o','z'] : ['z','o'];
const labDuo = d => {
  const w = DUO[d.x], full = d.n===2, zc = CATS.hal;
  const tile = (k, i) => { const p = w[k], c = d.n===0 ? 'oth' : k==='z' ? zc.col : full ? CATS[w.r].col : 'oth';
    return `<div class="tap-words enq">${p.words.map((x,j)=>`<button type="button" lang="ar" disabled class="${j===p.n?`on ${c}`:''}">${x}</button>`).join('')}</div>
      <div><b class="small">${AN(i+1)}.</b> ${refTag(p.ref)} ${d.n>0 && k==='z' ? `<span class="chip ${zc.col}">${ar(zc.ar)}</span>` : ''}${full && k==='o' ? `<span class="chip ${CATS[w.r].col}">${ar(CATS[w.r].sar||CATS[w.r].ar)}</span>` : ''}</div>`; };
  return `${picker(DUO.length, d.x, d.la, 'data-l18x')}
    <div class="lab-tile small5" id="tile">${duoOrder(d.x).map(tile).join('')}${full ? msg(w) : ''}</div>
    ${full ? nextBtn() : `${ask(d, HINT2[d.n], ASK2[d.n])}
    ${d.n===0 ? `<div class="signs c2" role="group">${optBtn('p0', T('1','الْأَوَّلُ'), 'le premier', d)}${optBtn('p1', T('2','الثَّانِي'), 'le second', d)}</div>` : catBtns(ROLES, d)}`}
    ${count(d.la, DUO.length)}`;
};
const TABS = [
  {t:['Avec أَلْ ?','«أَلْ»'], h:['L’interrupteur أَلْ','بِـ«أَلْ» أَوْ بِدُونِهَا؟'], p:['Deux mots, et un interrupteur sur chacun. Construis la phrase demandée : tu vas voir le نَعْتٌ devenir un حَالٌ.','عَرِّفِ الِاسْمَ أَوِ الْوَصْفَ أَوْ نَكِّرْهُمَا، وَانْظُرْ كَيْفَ يَنْقَلِبُ النَّعْتُ حَالًا.'], f:labSwitch},
  {t:['Qui ?','صَاحِبُهَا'], h:['Qui est dans cet état ?','مَنْ صَاحِبُ الْحَالِ؟'], p:['Trouve l’état, puis celui qui le porte, puis sa forme.','اِبْحَثْ عَنِ الْحَالِ، ثُمَّ عَنْ صَاحِبِهَا، ثُمَّ بَيِّنْ نَوْعَهُ.'], f:labFind},
  {t:['Ou pas ?','هِيَ أَمْ لَا؟'], h:['Le même mot, deux rôles','كَلِمَةٌ وَاحِدَةٌ وَمَوْقِعَانِ'], p:['Le même mot, ou son proche cousin, revient dans deux passages du Coran. Une seule fois, il est حَالٌ.','كَلِمَةٌ وَاحِدَةٌ فِي مَوْضِعَيْنِ مِنَ الْقُرْآنِ، وَهِيَ حَالٌ فِي أَحَدِهِمَا فَقَطْ.'], f:labDuo}
];
L18.renderLab = () => {
  const d = L18.ui.lab, t = TABS[d.m];
  return `
    <p class="kicker">${T('Étape 3 · Laboratoire de l’état','الْخُطْوَةُ ٣ · مُخْتَبَرُ الْحَالِ')}</p>
    <h1>${T(...t.h)}</h1>
    <div class="lab-tabs c3" role="group">${TABS.map((x,i)=>`<button type="button" class="ghost ${d.m===i?'on':''}" aria-pressed="${d.m===i}" data-l18m="${i}">${T(...x.t)}</button>`).join('')}</div>
    <div class="prof">${PROF()}<p>${T(...t.p)}</p></div>
    ${t.f(d)}`;
};
L18.onClick = e => {
  const d = L18.ui.lab, hit = k => { const b = e.target.closest(`[data-l18${k}]`); return b && b.dataset['l18'+k]; };
  const go = o => { Object.assign(d, {n:0, bad:null, sw:null}, o); render(); return true; };
  const next = (n, cur, done) => { const left = [...Array(n).keys()].map(k=>(cur+1+k)%n); return left.find(k=>!done[k]) ?? left[0]; };
  const m = hit('m'), pk = hit('k'), pw = hit('w'), px = hit('x'), sw = hit('s');
  if (m) return go({m:+m});
  if (pk) return go({k:+pk});
  if (pw) return go({w:+pw});
  if (px) return go({x:+px});
  if (hit('next')) return go([{k:next(GOALS.length, d.k, d.sk)}, {w:next(LAB.length, d.w, d.st)}, {x:next(DUO.length, d.x, d.la)}][d.m]);
  if (sw){ const s = swOf(d).slice(); s[+sw] = 1 - s[+sw]; d.sw = s; d.bad = null; render(true); return true; }
  const v = hit('t') || hit('a'); if (!v) return false;
  const steps = d.m===0 ? [kindOf(swOf(d))===GOALS[d.k][1] ? 'ok' : '-'] : d.m===1 ? [String(LAB[d.w].h), String(LAB[d.w].z), LAB[d.w].s] : ['p'+duoOrder(d.x).indexOf('z'), DUO[d.x].r];
  if (v === steps[d.n]){
    d.n++; d.bad = null;
    if (d.n===steps.length){ [d.sk, d.st, d.la][d.m][[d.k, d.w, d.x][d.m]] = 1; keep(d); }
  } else d.bad = v;
  render(true); return true;
};

/* ---------- 4. Versets ---------- */
L18.exTitle = {fr:'La photo et le portrait', ar:'الْحَالُ وَالنَّعْتُ فِي الْآيَاتِ'};
L18.exProf = {fr:'Dans chaque verset, cherche qui est décrit, puis comment. Les états sont en violet, les adjectifs en turquoise. Le dernier verset est un sosie.',
              ar:'اِبْحَثْ فِي كُلِّ آيَةٍ عَنِ الْوَصْفِ وَصَاحِبِهِ، ثُمَّ الْمِسِ الْكَلِمَاتِ. وَانْتَبِهْ لِلْآيَةِ الْأَخِيرَةِ.'};
L18.exLegend = () => `<div class="legend">${['fiil','fail','mafb','hal','nat','reste'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …]) */
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', note); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], x[2]));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
const CACHE = p => [`Son sujet est caché : ${p}.`, `وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «${p}».`];
const PORTE = p => [`${CACHE(p)[0]} C’est lui qui est dans l’état décrit.`, `${CACHE(p)[1]} وَهُوَ صَاحِبُ الْحَالِ.`];
const LIAISON = ['Sa voyelle ne sert qu’à la liaison.','وَحُرِّكَ لِالْتِقَاءِ السَّاكِنَيْنِ.'];
const WAW = ['ـو', FX('suk'), ['« Ils » ou « vous » : c’est lui qui est dans l’état décrit.','وَهِيَ وَاوُ الْجَمَاعَةِ، وَهِيَ صَاحِبُ الْحَالِ.']];
L18.verses = [
  {ref:'4:28', tr:'… et l’être humain a été créé faible.', words:[
    M('وَخُلِقَ', [['وَ',H('fat')],['خُلِقَ',V(Q('madip','fat'))]]),
    M('الْإِنْسَانُ', O(U('naib','raf','damma')), ['C’est lui qui est dans l’état décrit.','وَهُوَ صَاحِبُ الْحَالِ.']),
    M('ضَعِيفًا', HA('fatha'), ['Créé dans quel état ? Faible. الْإِنْسَانُ est défini, ضَعِيفًا ne l’est pas.','وَصَاحِبُ الْحَالِ «الْإِنْسَانُ».'])]},
  {ref:'27:19', tr:'Il sourit alors, riant de ses paroles…', words:[
    M('فَتَبَسَّمَ', [['فَـ',H('fat')],['تَبَسَّمَ',V(Q('madi','fat')),PORTE('هُوَ')]]),
    M('ضَاحِكًا', HA('fatha'), ['Dans quel état sourit-il ? Riant.','وَصَاحِبُ الْحَالِ «هُوَ» الْمُسْتَتِرُ.']),
    M('مِنْ', H('suk')),
    M('قَوْلِهَا', [['قَوْلِـ',MJ('kasra')],['ـهَا',MDX('suk'),['Les paroles de la fourmi.','يَعُودُ عَلَى النَّمْلَةِ.']]])]},
  {ref:'62:11', tr:'… et ils t’ont laissé debout.', words:[
    M('وَتَرَكُوكَ', [['وَ',H('fat')],['تَرَكُـ',V(Q('madi','dam'))],['ـو',FX('suk'),['« Ils ».','وَهِيَ وَاوُ الْجَمَاعَةِ.']],['ـكَ',MX('fat'),['« Toi » : c’est lui qui est debout.','وَهُوَ صَاحِبُ الْحَالِ.']]]),
    M('قَائِمًا', HA('fatha'), ['Au singulier, comme « toi ». S’il parlait d’eux, il serait au pluriel.','وَصَاحِبُ الْحَالِ الْكَافُ.'])]},
  {ref:'89:28', tr:'Retourne vers ton Seigneur, satisfaite et agréée.', words:[
    M('ارْجِعِي', [['ارْجِعِـ',V(Q('amr','nn'))],['ـي',FX('suk'),['« Toi », l’âme apaisée : c’est elle qui est dans l’état décrit.','وَهِيَ يَاءُ الْمُخَاطَبَةِ، صَاحِبُ الْحَالِ.']]]),
    M('إِلَىٰ', H('suk')),
    M('رَبِّكِ', [['رَبِّـ',MJ('kasra')],['ـكِ',MDX('kas')]]),
    M('رَاضِيَةً', HA('fatha'), ['Dans quel état ? Satisfaite. Il s’accorde au féminin avec « toi ».','وَصَاحِبُ الْحَالِ الْيَاءُ.']),
    M('مَرْضِيَّةً', HA('fatha'), ['Un second état pour la même personne.','وَهِيَ حَالٌ ثَانِيَةٌ.'])]},
  {ref:'14:33', tr:'… et Il a mis à votre service le soleil et la lune, tous deux sans relâche…', words:[
    M('وَسَخَّرَ', [['وَ',H('fat')],['سَخَّرَ',V(Q('madi','fat')),CACHE('هُوَ')]]),
    M('لَكُمُ', [['لَـ',H('fat')],['ـكُمُ',PR('suk'),LIAISON]]),
    M('الشَّمْسَ', MU('fatha')),
    M('وَالْقَمَرَ', [['وَ',H('fat')],['الْقَمَرَ',O(U('atf','nasb','fatha')),['Relié à الشَّمْسَ.','عَلَى «الشَّمْسَ».']]]),
    M('دَائِبَيْنِ', HA('ya'), ['Un duel, car il décrit deux astres.','وَهُوَ مُثَنًّى، وَصَاحِبُ الْحَالِ «الشَّمْسَ وَالْقَمَرَ».'])]},
  {ref:'3:191', tr:'… ils évoquent Allah debout, assis, et couchés sur leurs côtés…', words:[
    M('يَذْكُرُونَ', [['يَذْكُرُونَ',V(U('mud','raf','nun'))],WAW]),
    M('اللَّهَ', MU('fatha')),
    M('قِيَامًا', HA('fatha'), ['Pluriel de قَائِم, « debout ».','وَهُوَ جَمْعُ «قَائِمٍ».']),
    M('وَقُعُودًا', [['وَ',H('fat')],['قُعُودًا',O(U('atf','nasb','fatha')),['Pluriel de قَاعِد, « assis ». Relié à قِيَامًا, il décrit lui aussi l’état.','عَلَى «قِيَامًا».']]]),
    M('وَعَلَىٰ', [['وَ',H('fat')],['عَلَىٰ',as('hshi',Q('harf','suk'))]]),
    M('جُنُوبِهِمْ', [['جُنُوبِـ',as('hshi',U('majr','jarr','kasra')),['Avec عَلَىٰ, une troisième posture, dite cette fois par une quasi-phrase.','وَشِبْهُ الْجُمْلَةِ مَعْطُوفٌ عَلَى الْحَالِ.']],['ـهِمْ',MDX('suk')]])]},
  {ref:'28:79', tr:'Il sortit alors devant son peuple, dans ses parures…', words:[
    M('فَخَرَجَ', [['فَـ',H('fat')],['خَرَجَ',V(Q('madi','fat')),PORTE('هُوَ')]]),
    M('عَلَىٰ', H('suk')),
    M('قَوْمِهِ', [['قَوْمِـ',MJ('kasra')],['ـهِ',MDX('kas')]]),
    M('فِي', as('hshi',Q('harf','suk')), ['Il ouvre la quasi-phrase qui décrit l’état.','وَمَعَ مَجْرُورِهِ شِبْهُ جُمْلَةٍ.']),
    M('زِينَتِهِ', [['زِينَتِـ',as('hshi',U('majr','jarr','kasra')),['La quasi-phrase entière est en position de نَصْبٌ : dans quel état sortit-il ? Dans ses parures.','وَشِبْهُ الْجُمْلَةِ فِي مَحَلِّ نَصْبٍ حَالٌ.']],['ـهِ',MDX('kas')]])]},
  {ref:'12:16', tr:'Et ils vinrent à leur père, le soir, en pleurant.', words:[
    M('وَجَاءُوا', [['وَ',H('fat')],['جَاءُ',V(Q('madi','dam'))],['وا',FX('suk'),['« Ils », les frères de Joseph : ce sont eux qui sont dans l’état décrit.','وَهِيَ وَاوُ الْجَمَاعَةِ، وَهِيَ صَاحِبُ الْحَالِ.']]]),
    M('أَبَاهُمْ', [['أَبَا',MU('alif')],['هُمْ',MDX('suk')]]),
    M('عِشَاءً', O(U('zar','nasb','fatha')), ['Il répond à « quand ? », pas à « dans quel état ? ».','وَهُوَ جَوَابُ «مَتَى؟».']),
    M('يَبْكُونَ', as('hfi',U('mud','raf','nun')), ['Le verbe et son sujet و forment une phrase, en position de نَصْبٌ : « en pleurant ».','وَالْوَاوُ فَاعِلٌ، وَالْجُمْلَةُ الْفِعْلِيَّةُ فِي مَحَلِّ نَصْبٍ حَالٌ.'])]},
  {ref:'3:39', tr:'Les anges l’appelèrent alors qu’il priait debout…', words:[
    M('فَنَادَتْهُ', [['فَـ',H('fat')],['نَادَ',V(Q('madi','fatq')),['Du verbe نَادَىٰ, dont l’alif est tombé.','وَحُذِفَتْ أَلِفُ «نَادَىٰ».']],['ـتْـ',H('suk'),['Il indique le féminin.','وَهِيَ تَاءُ التَّأْنِيثِ.']],['ـهُ',MX('dam'),['Zacharie : c’est lui qui est dans l’état décrit.','وَهُوَ صَاحِبُ الْحَالِ.']]]),
    M('الْمَلَائِكَةُ', FU('damma')),
    M('وَهُوَ', [['وَ',as('his',Q('harf','fat')),['« Alors que ».','وَهِيَ وَاوُ الْحَالِ.']],['هُوَ',as('his',X('mub','raf','fat'))]]),
    M('قَائِمٌ', as('his',U('khab','raf','damma')), ['Au رَفْعٌ dans sa petite phrase. C’est la phrase entière qui est en position de نَصْبٌ.','وَالْجُمْلَةُ الِاسْمِيَّةُ فِي مَحَلِّ نَصْبٍ حَالٌ.']),
    M('يُصَلِّي', as('his',U('mud','raf','dammaq')), ['Ce verbe dit une seconde chose de هُوَ : il est debout, il prie. Autre analyse possible : un second حَالٌ, « debout, en train de prier ».','وَالْجُمْلَةُ خَبَرٌ ثَانٍ، وَيَجُوزُ أَنْ تَكُونَ حَالًا.'])]},
  {ref:'2:36', tr:'… « Descendez, ennemis les uns des autres »…', words:[
    M('اهْبِطُوا', [['اهْبِطُوا',V(Q('amr','nn'))],WAW]),
    M('بَعْضُكُمْ', [['بَعْضُـ',as('his',U('mub','raf','damma'))],['ـكُمْ',MDX('suk')]]),
    M('لِبَعْضٍ', [['لِـ',as('his',Q('harf','kas'))],['بَعْضٍ',as('his',U('majr','jarr','kasra'))]]),
    M('عَدُوٌّ', as('his',U('khab','raf','damma')), ['La petite phrase nominale entière décrit l’état, cette fois sans وَ. Certains livres y voient aussi une phrase à part.','وَالْجُمْلَةُ الِاسْمِيَّةُ فِي مَحَلِّ نَصْبٍ حَالٌ، وَقِيلَ: مُسْتَأْنَفَةٌ.'])]},
  {ref:'80:8', tr:'Quant à celui qui est venu à toi en se hâtant…', words:[
    M('وَأَمَّا', [['وَ',H('fat')],['أَمَّا',H('suk'),['« Quant à ».','وَهِيَ حَرْفُ شَرْطٍ وَتَفْصِيلٍ.']]]),
    M('مَنْ', O(X('mub','raf','suk')), ['« Celui qui ». Ce qu’on en dit vient au verset 80:10.','وَهُوَ اسْمٌ مَوْصُولٌ، وَخَبَرُهُ فِي الْآيَةِ الْعَاشِرَةِ.']),
    M('جَاءَكَ', [['جَاءَ',V(Q('madi','fat')),PORTE('هُوَ')],['كَ',MX('fat')]]),
    M('يَسْعَىٰ', as('hfi',U('mud','raf','dammaq')), ['Verbe et sujet caché : une phrase. Elle décrit un pronom, donc un défini : c’est un حَالٌ, « en se hâtant ».','وَالْجُمْلَةُ الْفِعْلِيَّةُ فِي مَحَلِّ نَصْبٍ حَالٌ.'])]},
  {ref:'36:20', tr:'Et du bout de la ville vint un homme qui se hâtait…', words:[
    M('وَجَاءَ', [['وَ',H('fat')],['جَاءَ',V(Q('madi','fat'))]]),
    M('مِنْ', H('suk')),
    M('أَقْصَى', MJ('kasraq')),
    M('الْمَدِينَةِ', MDF('kasra')),
    M('رَجُلٌ', FU('damma'), ['Un nom indéfini : la phrase qui suit sera son adjectif.','وَهُوَ نَكِرَةٌ، وَهُوَ الْمَنْعُوتُ.']),
    M('يَسْعَىٰ', as('njum',U('mud','raf','dammaq')), ['Le même verbe qu’en 80:8, mais après رَجُلٌ, indéfini : c’est un نَعْتٌ, « qui se hâtait ».','وَالْجُمْلَةُ الْفِعْلِيَّةُ فِي مَحَلِّ رَفْعٍ نَعْتٌ لِـ«رَجُلٌ».'])]},
  {ref:'111:5', tr:'… à son cou, une corde de fibres.', words:[
    M('فِي', H('suk')),
    M('جِيدِهَا', [['جِيدِ',MJ('kasra'),['Avec فِي, il forme le خَبَرٌ, passé devant.','وَشِبْهُ الْجُمْلَةِ خَبَرٌ مُقَدَّمٌ.']],['هَا',MDX('suk')]]),
    M('حَبْلٌ', O(U('mubm','raf','damma')), ['Un nom indéfini.','وَهُوَ نَكِرَةٌ، وَهُوَ الْمَنْعُوتُ.']),
    M('مِنْ', as('nshi',Q('harf','suk'))),
    M('مَسَدٍ', as('nshi',U('majr','jarr','kasra')), ['Quelle corde ? De fibres. Après un indéfini, la quasi-phrase est un نَعْتٌ.','وَشِبْهُ الْجُمْلَةِ فِي مَحَلِّ رَفْعٍ نَعْتٌ لِـ«حَبْلٌ».'])]},
  {ref:'6:126', tr:'Et voilà le chemin de ton Seigneur, bien droit…', words:[
    M('وَهَٰذَا', [['وَ',H('fat')],['هَٰذَا',O(X('mub','raf','suk'))]]),
    M('صِرَاطُ', O(U('khab','raf','damma')), ['Défini grâce au mot qui le complète : « le chemin <b>de ton Seigneur</b> ».','وَهُوَ مَعْرِفَةٌ بِالْإِضَافَةِ، وَهُوَ صَاحِبُ الْحَالِ.']),
    M('رَبِّكَ', [['رَبِّـ',MDF('kasra')],['ـكَ',MDX('fat')]]),
    M('مُسْتَقِيمًا', HA('fatha'), ['Un état qui ne le quitte pas : il confirme. Compare avec الصِّرَاطَ الْمُسْتَقِيمَ (1:6), où tout est défini.','وَهِيَ حَالٌ مُؤَكِّدَةٌ.'])]},
  {ref:'84:13', tr:'Il était, parmi les siens, joyeux.', words:[
    M('إِنَّهُ', [['إِنَّـ',H('fat')],['ـهُ',O(X('inna','nasb','dam'))]]),
    M('كَانَ', V(Q('madik','fat')), ['Son nom est caché : هُوَ. Il attend encore son خَبَرٌ.','وَاسْمُهَا ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ».']),
    M('فِي', H('suk')),
    M('أَهْلِهِ', [['أَهْلِـ',MJ('kasra')],['ـهِ',MDX('kas')]]),
    M('مَسْرُورًا', as('khk',U('khbk','nasb','fatha')), ['Le sosie ! Sans lui, « il était… » reste en l’air. En 84:9, le même mot est un حَالٌ.','وَلَيْسَ حَالًا، لِأَنَّ «كَانَ» تَحْتَاجُ إِلَيْهِ.'])]}
];

/* ---------- 5. Exercices ---------- */
const C18 = (set,ref,pre,hl,post,a,fr,arr) => ({k:'choice', set, ref, pre, hl, post, a, why:{fr,ar:arr}});
const T18 = (ref, words, a, qf, qa, wf, wa) => ({k:'tap', ref, words, a, q:{fr:qf, ar:qa}, why:{fr:wf, ar:wa}});
/* La bonne réponse en premier : l'ordre est mélangé à l'affichage. */
const S18 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w18 = t => `<span class="ar" lang="ar" dir="rtl">${t}</span>`;
const TAPH = ['Touche le <b>حَالٌ</b>.','الْمِسِ <b>الْحَالَ</b>.'];
L18.Q = [
  C18('hn','27:10','وَلَّىٰ ','مُدْبِرًا','','hal','« Il s’en alla, tournant le dos. » Moïse est un pronom caché, donc défini ; مُدْبِرًا est indéfini.','صَاحِبُهَا ضَمِيرٌ مُسْتَتِرٌ، وَالْوَصْفُ نَكِرَةٌ.'),
  C18('hn','40:28','وَقَالَ رَجُلٌ ','مُؤْمِنٌ','','nat','« Et un homme croyant dit… » Tous deux indéfinis, tous deux au رَفْعٌ.','اتَّفَقَا فِي التَّنْكِيرِ وَالرَّفْعِ.'),
  C18('hn','1:6','اهْدِنَا الصِّرَاطَ ','الْمُسْتَقِيمَ','','nat','« Guide-nous sur le chemin droit. » Il porte أَلْ : un حَالٌ est indéfini.','اتَّفَقَا فِي التَّعْرِيفِ.'),
  C18('hn','80:8','وَأَمَّا مَنْ جَاءَكَ ','يَسْعَىٰ','','hal','« … celui qui est venu à toi <b>en se hâtant</b>. » La phrase décrit un pronom, donc un défini.','جُمْلَةٌ بَعْدَ مَعْرِفَةٍ: حَالٌ.'),
  C18('hn','36:20','وَجَاءَ مِنْ أَقْصَى الْمَدِينَةِ رَجُلٌ ','يَسْعَىٰ','','nat','« … un homme <b>qui se hâtait</b>. » La phrase suit رَجُلٌ, indéfini.','جُمْلَةٌ بَعْدَ نَكِرَةٍ: نَعْتٌ.'),
  C18('hn','25:48','وَأَنْزَلْنَا مِنَ السَّمَاءِ مَاءً ','طَهُورًا','','nat','Piège ! « Nous avons fait descendre du ciel une eau pure. » Il est bien au نَصْبٌ, mais parce qu’il suit مَاءً, indéfini comme lui.','«مَاءً» نَكِرَةٌ مَنْصُوبَةٌ، وَالنَّعْتُ يَتْبَعُهَا.'),
  C18('hn','33:45','إِنَّا أَرْسَلْنَاكَ ','شَاهِدًا',' وَمُبَشِّرًا وَنَذِيرًا','hal','« Nous t’avons envoyé comme témoin… » Il décrit le ـكَ, « toi » : un pronom n’a pas de نَعْتٌ.','صَاحِبُ الْحَالِ الْكَافُ.'),
  C18('hn','66:6','قُوا أَنْفُسَكُمْ وَأَهْلِيكُمْ نَارًا ','وَقُودُهَا النَّاسُ',' وَالْحِجَارَةُ','nat','« … un Feu <b>dont</b> le combustible est les gens et les pierres. » Une phrase nominale après نَارًا, indéfini.','جُمْلَةٌ اسْمِيَّةٌ بَعْدَ نَكِرَةٍ.'),
  C18('hrole','84:13','إِنَّهُ كَانَ فِي أَهْلِهِ ','مَسْرُورًا','','khk','« Il était, parmi les siens, joyeux. » كَانَ a besoin de ce mot.','خَبَرُ «كَانَ» مَنْصُوبٌ.'),
  C18('hrole','83:31','انْقَلَبُوا ','فَكِهِينَ','','hal','« Ils s’en retournaient en plaisantant. » « Ils s’en retournaient » se suffit : le mot ajoute leur état.','حَالٌ مِنَ الْوَاوِ، وَعَلَامَةُ نَصْبِهَا الْيَاءُ.'),
  C18('hrole','28:18','فَأَصْبَحَ فِي الْمَدِينَةِ ','خَائِفًا','','khk','« Au matin, il se retrouva craintif dans la ville. » أَصْبَحَ est une sœur de كَانَ.','خَبَرُ «أَصْبَحَ».'),
  C18('hrole','78:18','فَتَأْتُونَ ','أَفْوَاجًا','','hal','« Et vous viendrez par foules. » Dans quel état viendrez-vous ? En groupes.','حَالٌ مِنَ الْوَاوِ.'),
  C18('hrole','50:9','وَنَزَّلْنَا مِنَ السَّمَاءِ ','مَاءً',' مُبَارَكًا','mafb','« Nous avons fait descendre du ciel une eau bénie. » Faire descendre quoi ? Une eau. C’est مُبَارَكًا qui la décrit.','جَوَابُ «مَاذَا؟»: مَفْعُولٌ بِهِ.'),
  C18('hrole','2:126','رَبِّ اجْعَلْ هَٰذَا بَلَدًا ','آمِنًا','','nat','« Seigneur, fais de ce lieu une cité sûre. » Quelle cité ? Une cité sûre : tous deux indéfinis.','نَعْتٌ لِـ«بَلَدًا».'),
  C18('hsah','7:150','وَلَمَّا رَجَعَ مُوسَىٰ إِلَىٰ قَوْمِهِ ','غَضْبَانَ',' أَسِفًا','sazh','« Et quand Moïse retourna vers son peuple, en colère, affligé… » Le nom est écrit : مُوسَىٰ.','صَاحِبُ الْحَالِ «مُوسَىٰ».'),
  C18('hsah','21:87','وَذَا النُّونِ إِذْ ذَهَبَ ','مُغَاضِبًا','','samu','« Et l’Homme au poisson, quand il partit, irrité… » Le sujet de ذَهَبَ est caché : هُوَ, Jonas.','صَاحِبُ الْحَالِ «هُوَ» الْمُسْتَتِرُ فِي «ذَهَبَ».'),
  C18('hsah','12:100','وَخَرُّوا لَهُ ','سُجَّدًا','','saba','« Et ils tombèrent prosternés devant lui. » Le و de خَرُّوا est un pronom écrit.','صَاحِبُ الْحَالِ وَاوُ الْجَمَاعَةِ.'),
  C18('hsah','19:52','وَقَرَّبْنَاهُ ','نَجِيًّا','','saba','« Et Nous l’avons fait approcher en confident. » Il décrit le ـهُ, Moïse, écrit et complément du verbe.','صَاحِبُ الْحَالِ الْهَاءُ.'),
  C18('hform','28:79','فَخَرَجَ عَلَىٰ قَوْمِهِ ','فِي زِينَتِهِ','','hshi','« … dans ses parures. » Une préposition et son nom.','جَارٌّ وَمَجْرُورٌ.'),
  C18('hform','4:43','لَا تَقْرَبُوا الصَّلَاةَ ','وَأَنْتُمْ سُكَارَىٰ','','his','« … alors que vous êtes ivres. » وَ, puis un مُبْتَدَأٌ et son خَبَرٌ.','وَاوُ الْحَالِ، ثُمَّ مُبْتَدَأٌ وَخَبَرٌ.'),
  C18('hform','68:30','فَأَقْبَلَ بَعْضُهُمْ عَلَىٰ بَعْضٍ ','يَتَلَاوَمُونَ','','hfi','« Ils se tournèrent les uns vers les autres, en se faisant des reproches. » Un verbe et son sujet و.','فِعْلٌ وَفَاعِلٌ.'),
  C18('hform','11:48','يَا نُوحُ اهْبِطْ ','بِسَلَامٍ',' مِنَّا','hshi','« Ô Noé, débarque en paix, de Notre part. » Une préposition collée à son nom.','جَارٌّ وَمَجْرُورٌ.'),
  C18('hform','2:36','اهْبِطُوا ','بَعْضُكُمْ لِبَعْضٍ عَدُوٌّ','','his','« Descendez, ennemis les uns des autres. » Un مُبْتَدَأٌ et son خَبَرٌ, sans وَ devant. (Certains livres y voient aussi une phrase à part.)','جُمْلَةٌ اسْمِيَّةٌ بِلَا وَاوٍ، وَقِيلَ: مُسْتَأْنَفَةٌ.'),
  C18('hform','21:16','وَمَا خَلَقْنَا السَّمَاءَ وَالْأَرْضَ وَمَا بَيْنَهُمَا ','لَاعِبِينَ','','hmuf','« Nous n’avons pas créé le ciel, la terre et ce qui est entre eux par jeu. » Un pluriel, mais un seul mot : c’est cela, مُفْرَدٌ, ici.','كَلِمَةٌ وَاحِدَةٌ، وَإِنْ كَانَتْ جَمْعًا.'),
  T18('4:142',['وَإِذَا','قَامُوا','إِلَى','الصَّلَاةِ','قَامُوا','كُسَالَىٰ'],5,...TAPH,'« Et quand ils se lèvent pour la prière, ils se lèvent paresseusement. » La fatḥa est supposée sur l’alif.','«كُسَالَىٰ» حَالٌ مِنَ الْوَاوِ، وَالْفَتْحَةُ مُقَدَّرَةٌ.'),
  T18('12:16',['وَجَاءُوا','أَبَاهُمْ','عِشَاءً','يَبْكُونَ'],3,...TAPH,'« Et ils vinrent à leur père, le soir, en pleurant. » عِشَاءً est au نَصْبٌ, mais il dit <b>quand</b>. L’état est dit par le verbe.','الْحَالُ جُمْلَةُ «يَبْكُونَ»، وَ«عِشَاءً» ظَرْفُ زَمَانٍ.'),
  T18('14:33',['وَسَخَّرَ','لَكُمُ','الشَّمْسَ','وَالْقَمَرَ','دَائِبَيْنِ'],4,...TAPH,'« Et Il a mis à votre service le soleil et la lune, tous deux sans relâche. » الشَّمْسَ est le complément. Le duel décrit les deux astres.','«دَائِبَيْنِ» حَالٌ مِنَ الشَّمْسِ وَالْقَمَرِ.'),
  T18('4:28',['وَخُلِقَ','الْإِنْسَانُ','ضَعِيفًا'],1,'Touche le mot <b>décrit</b> par le حَالٌ : صَاحِبُ الْحَالِ.','الْمِسْ <b>صَاحِبَ الْحَالِ</b>.','« Et l’être humain a été créé faible. » Qui est faible ? L’être humain.','«الْإِنْسَانُ» صَاحِبُ الْحَالِ، وَ«ضَعِيفًا» الْحَالُ.'),
  T18('111:5',['فِي','جِيدِهَا','حَبْلٌ','مِنْ','مَسَدٍ'],2,'Touche le nom que décrit la quasi-phrase مِنْ مَسَدٍ.','مَا الِاسْمُ الَّذِي وَصَفَهُ «مِنْ مَسَدٍ»؟ الْمِسْهُ.','« À son cou, une corde de fibres. » La corde est de fibres. حَبْلٌ est indéfini : la quasi-phrase est donc un نَعْتٌ.','«حَبْلٌ» نَكِرَةٌ، فَشِبْهُ الْجُمْلَةِ بَعْدَهَا نَعْتٌ.'),
  S18('28:21',`Quelle est la formule de ${w18('خَائِفًا')} dans ${w18('فَخَرَجَ مِنْهَا خَائِفًا')} ?`,'مَا إِعْرَابُ «خَائِفًا» فِي «فَخَرَجَ مِنْهَا خَائِفًا»؟',
    [[phrase(HA('fatha')),'',''],[phrase(NT('nasb','fatha')),'',''],[phrase(MU('fatha')),'','']],'Il décrit هُوَ, caché dans خَرَجَ. Un pronom n’a pas de نَعْتٌ, et خَرَجَ n’a pas de complément direct.','صَاحِبُ الْحَالِ ضَمِيرٌ مُسْتَتِرٌ، وَالضَّمِيرُ لَا يُنْعَتُ.'),
  S18('2:238',`À quoi voit-on le ${w18('نَصْبٌ')} de ${w18('قَانِتِينَ')} dans ${w18('وَقُومُوا لِلَّهِ قَانِتِينَ')} ?`,'مَا عَلَامَةُ نَصْبِ «قَانِتِينَ» فِي «وَقُومُوا لِلَّهِ قَانِتِينَ»؟',
    [['الْيَاءُ','le ي',''],['الْفَتْحَةُ','la fatḥa',''],['الْكَسْرَةُ','la kasra','']],'C’est un pluriel en ـُونَ / ـِينَ : au نَصْبٌ, il prend un ي. La fatḥa du ن est là dans tous les cas.','جَمْعُ مُذَكَّرٍ سَالِمٌ، يُنْصَبُ بِالْيَاءِ.'),
  S18('6:126',`Pourquoi ${w18('مُسْتَقِيمًا')} n’est-il pas un ${w18('نَعْتٌ')} dans ${w18('وَهَٰذَا صِرَاطُ رَبِّكَ مُسْتَقِيمًا')} ?`,'لِمَاذَا لَمْ يَكُنْ «مُسْتَقِيمًا» نَعْتًا فِي «وَهَٰذَا صِرَاطُ رَبِّكَ مُسْتَقِيمًا»؟',
    [['لِأَنَّ «صِرَاطُ رَبِّكَ» مَعْرِفَةٌ وَالْوَصْفَ نَكِرَةٌ','« le chemin de ton Seigneur » est défini, pas lui',''],['لِأَنَّ «صِرَاطُ» نَكِرَةٌ','le mot « chemin » est indéfini',''],['لِأَنَّ الْجُمْلَةَ لَا فِعْلَ فِيهَا','la phrase n’a pas de verbe','']],'Un nom complété par un défini devient défini (leçon 2), même sans أَلْ. Avec أَلْ sur la description, on aurait un نَعْتٌ.','الْمُضَافُ إِلَى مَعْرِفَةٍ مَعْرِفَةٌ، فَاخْتَلَفَا.'),
  S18('36:20',`Quelle est la différence entre ${w18('مَنْ جَاءَكَ يَسْعَىٰ')} (80:8) et ${w18('رَجُلٌ يَسْعَىٰ')} (36:20) ?`,'مَا الْفَرْقُ بَيْنَ «مَنْ جَاءَكَ يَسْعَىٰ» وَ«رَجُلٌ يَسْعَىٰ»؟',
    [['الْأُولَى حَالٌ وَالثَّانِيَةُ نَعْتٌ','la première phrase est un état, la seconde un adjectif',''],['كِلْتَاهُمَا حَالٌ','les deux sont des états',''],['الْأُولَى نَعْتٌ وَالثَّانِيَةُ حَالٌ','la première est un adjectif, la seconde un état','']],'« … venu <b>en se hâtant</b> » décrit un pronom, défini. « Un homme <b>qui se hâtait</b> » décrit رَجُلٌ, indéfini.','الْجُمَلُ بَعْدَ النَّكِرَاتِ صِفَاتٌ، وَبَعْدَ الْمَعَارِفِ أَحْوَالٌ.'),
  S18('32:16',`${w18('خَوْفًا')} dans ${w18('يَدْعُونَ رَبَّهُمْ خَوْفًا وَطَمَعًا')} : quelles analyses sont admises ?`,'مَا الْإِعْرَابُ الْجَائِزُ لِـ«خَوْفًا» فِي «يَدْعُونَ رَبَّهُمْ خَوْفًا وَطَمَعًا»؟',
    [['مَفْعُولٌ لَهُ، أَوْ حَالٌ','la raison, ou l’état',''],['نَعْتٌ لِـ«رَبَّهُمْ»','un adjectif de « leur Seigneur »',''],['مَفْعُولٌ بِهِ لَا غَيْرُ','seulement le complément du verbe','']],'« Par crainte », ou « craignant » : les livres d’analyse admettent les deux, et même une troisième, مَفْعُولٌ مُطْلَقٌ. Le mot reste au نَصْبٌ.','«خَوْفًا» مَصْدَرٌ، فَجَازَ فِيهِ أَكْثَرُ مِنْ وَجْهٍ، وَهُوَ مَنْصُوبٌ فِيهَا كُلِّهَا.')
];
L18.ui.quiz = newQuiz(L18.Q.length);

/* ---------- 6. Fiche ---------- */
L18.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="card"><p style="margin:0">${T(`<b>${ar('الْحَالُ')}</b> : une description <b>indéfinie</b>, toujours au ${ar('نَصْبٌ')}, qui dit dans quel état se trouve quelqu’un de <b>défini</b> pendant l’action. Son frère, le <b>${ar('نَعْتٌ')}</b>, s’accorde avec le nom et suit son état.`,'<b>الْحَالُ</b>: وَصْفٌ نَكِرَةٌ مَنْصُوبٌ، يُبَيِّنُ هَيْئَةَ صَاحِبِهِ الْمَعْرِفَةِ وَقْتَ الْفِعْلِ. وَأَخُوهُ <b>النَّعْتُ</b> يُوَافِقُ الْمَنْعُوتَ فِي التَّعْرِيفِ وَالتَّنْكِيرِ، وَيَتْبَعُهُ فِي الْإِعْرَابِ.')}</p></div>
  <div class="tbl-wrap" style="margin-top:12px"><table>
    <thead><tr><th>${T('Analyse','الْإِعْرَابُ')}</th><th>${T('Le nom','الِاسْمُ')}</th><th>${T('Sa description','الْوَصْفُ')}</th><th>${T('Exemple','الْمِثَالُ')}</th></tr></thead>
    <tbody>
      ${[['mar',NAT,'nom défini','الِاسْمُ مَعْرِفَةٌ','description définie','الْوَصْفُ مَعْرِفَةٌ',['الصِّرَاطَ الْمُسْتَقِيمَ','1:6']],['mar',NAT,'nom indéfini','الِاسْمُ نَكِرَةٌ','description indéfinie','الْوَصْفُ نَكِرَةٌ',['صِرَاطٌ مُسْتَقِيمٌ','36:61']],['nak',HAL,'nom défini','الِاسْمُ مَعْرِفَةٌ','description indéfinie','الْوَصْفُ نَكِرَةٌ',['صِرَاطُ رَبِّكَ مُسْتَقِيمًا','6:126']]]
        .map(r=>`<tr class="${r[0]}"><td class="fam">${ar(r[1])}</td><td>${T(r[2],r[3])}</td><td>${T(r[4],r[5])}</td><td>${ar(r[6][0])} <small>${AN(r[6][1])}</small></td></tr>`).join('')}
    </tbody>
  </table></div>
  <p class="step-label">${T('Qui est dans cet état ?','صَاحِبُ الْحَالِ')}</p>
  <div class="naw">${[['اسْمٌ ظَاهِرٌ',['يَصْدُرُ النَّاسُ أَشْتَاتًا','99:6']],['ضَمِيرٌ بَارِزٌ',['وَتَرَكُوكَ قَائِمًا','62:11']],['ضَمِيرٌ مُسْتَتِرٌ',['فَتَبَسَّمَ ضَاحِكًا','27:19']]].map(r=>`<div dir="rtl" style="grid-template-columns:1fr 1.5fr"><span class="chip raf" style="justify-self:center">${ar(r[0])}</span><span>${ar(r[1][0])} <small>${AN(r[1][1])}</small></span></div>`).join('')}</div>
  <p class="step-label">${T('Ses formes','صُوَرُ الْحَالِ')}</p>
  <div class="naw">${[['اسْمٌ مُفْرَدٌ',['انْقَلَبُوا فَكِهِينَ','83:31']],['شِبْهُ جُمْلَةٍ',['فَخَرَجَ عَلَىٰ قَوْمِهِ فِي زِينَتِهِ','28:79']],['جُمْلَةٌ فِعْلِيَّةٌ',['وَجَاءُوا أَبَاهُمْ عِشَاءً يَبْكُونَ','12:16']],['جُمْلَةٌ اسْمِيَّةٌ',['وَهُوَ يَخْشَىٰ','80:9']]].map(r=>`<div dir="rtl" style="grid-template-columns:1fr 1.5fr"><span class="chip nak" style="justify-self:center">${ar(r[0])}</span><span>${ar(r[1][0])} <small>${AN(r[1][1])}</small></span></div>`).join('')}</div>
  <div class="note">${T(`Trois pièges. <b>1.</b> Un mot au ${ar('نَصْبٌ')} après un indéfini au ${ar('نَصْبٌ')} est un ${ar('نَعْتٌ')} : ${ar('مَاءً مُبَارَكًا')} (50:9). <b>2.</b> Après ${ar('كَانَ')} ou une sœur, c’est le ${ar('خَبَرٌ')} : ${ar('كَانَ فِي أَهْلِهِ مَسْرُورًا')} (84:13). <b>3.</b> Le porteur n’est pas toujours le sujet : dans ${ar('وَتَرَكُوكَ قَائِمًا')} (62:11), c’est ${ar('ـكَ')}.`,
                         'اِنْتَبِهْ: <b>١.</b> الْوَصْفُ الْمَنْصُوبُ بَعْدَ نَكِرَةٍ مَنْصُوبَةٍ نَعْتٌ: «مَاءً مُبَارَكًا». <b>٢.</b> بَعْدَ «كَانَ» وَأَخَوَاتِهَا خَبَرٌ: «كَانَ فِي أَهْلِهِ مَسْرُورًا». <b>٣.</b> قَدْ يَكُونُ صَاحِبُ الْحَالِ مَفْعُولًا بِهِ: «وَتَرَكُوكَ قَائِمًا».')}</div>
  <div class="note">${T(`<b>La règle des phrases.</b> Après un nom indéfini, une phrase est un ${ar('نَعْتٌ')} (« qui… ») ; après un nom défini, un ${ar('حَالٌ')} (« en… », « alors que… »).`,
                         '<b>قَاعِدَةٌ:</b> الْجُمَلُ بَعْدَ النَّكِرَاتِ صِفَاتٌ، وَبَعْدَ الْمَعَارِفِ أَحْوَالٌ.')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Trouve qui est décrit : s’il est défini, que sa description est indéfinie et que « alors qu’il était… » convient, c’est un حَالٌ, au نَصْبٌ.',
        'اِبْحَثْ عَنِ الْمَوْصُوفِ، فَإِنْ كَانَ مَعْرِفَةً وَوَصْفُهُ نَكِرَةً، وَصَحَّ أَنْ تَضَعَ «حَالَةَ كَوْنِهِ»، فَالْوَصْفُ حَالٌ مَنْصُوبٌ.')}
  </div>
  ${finishBlock(L18)}
  ${nextBlock(18)}`;

registerLesson(L18);
})();
