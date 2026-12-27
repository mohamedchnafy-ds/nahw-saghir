/* lessons/07-al-fail.js
   Leçon 7 — الْفَاعِلُ (livre p. 18 · PDF p. 29)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre donne : les deux formes de la phrase verbale, la définition, la question « qui a fait ? » et le رَفْعٌ.
   Les trois visages du فَاعِلٌ et l'accord du verbe sont des compléments, annoncés comme tels à l'écran 5 et à l'écran 7. */
(function(){
const L7 = { id:'l7', idx:6, title:{fr:'Le sujet du verbe', ar:'الْفَاعِلُ'}, titleAr:'الْفَاعِلُ',
  labName:{fr:'L’enquête', ar:'التَّحْقِيقُ'},
  corpus:false, // analyse pas encore comparée au Quranic Arabic Corpus
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{w:0, n:0, bad:null, st:{}} } };
const {Q, U, X, phrase, line, CARDS} = IRAB;

/* Raccourcis : V/P verbes, F فاعل déclinable, FP فاعل figé, O tout autre mot */
const as = (c, o) => Object.assign({}, o, {c});
const V = b => as('madi', Q('madi', b));
const P = g => as('mudari', U('mud', 'raf', g));
const F = g => as('fzah', U('fail', 'raf', g));
const FM = b => as('fzah', X('fail', 'raf', b));
const FP = b => as('fmut', X('fail', 'raf', b));
const O = o => as('reste', o);
const H = b => O(Q('harf', b));
/* Verbe au sujet caché : HID(analyse du verbe), avec la note hid(pronom, sens) */
const HID = o => as('vmus', o);
const hid = (p, fr) => [`Son sujet est caché : ${ar(p)} (« ${fr} »).`, `وَفَاعِلُهُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «${p}».`];

/* ---------- 1. Carte ---------- */
L7.schema = {
  h1:{fr:'La carte : le verbe et son sujet', ar:'الْخَرِيطَةُ: الْفِعْلُ وَفَاعِلُهُ'},
  prof:{fr:'Jusqu’ici, tu analysais des mots. À partir d’aujourd’hui, tu analyses des <b>phrases</b>. La première commence par un verbe, et tout verbe cherche son الْفَاعِلُ : celui à qui on attribue l’action.',
        ar:'كُنَّا نَنْظُرُ فِي الْكَلِمَاتِ، وَالْيَوْمَ نَبْدَأُ <b>الْجُمَلَ</b>. وَأَوَّلُهَا الْجُمْلَةُ الَّتِي تَبْدَأُ بِفِعْلٍ، وَلِكُلِّ فِعْلٍ فَاعِلٌ يُسْنَدُ إِلَيْهِ.'}
};
L7.tree = N('الْجُمْلَةُ الْفِعْلِيَّةُ','la phrase verbale','',I('Une phrase qui commence par un verbe.','جُمْلَةٌ أَوَّلُهَا فِعْلٌ.'),null,[
  N('فِعْلٌ + فَاعِلٌ','verbe + sujet','raf',I('Le verbe est à la forme active : on sait qui agit.','فِعْلٌ مَبْنِيٌّ لِلْمَعْلُومِ مَعَ فَاعِلِهِ.'),null,[
    N('مَنْ هُوَ؟','qui est-ce ?',null,I('Un nom, placé après le verbe, à qui on attribue ce verbe.','اسْمٌ بَعْدَ الْفِعْلِ، يُنْسَبُ إِلَيْهِ الْفِعْلُ.'),null,[
      N('السُّؤَالُ','la question clé',null,I('« Qui a fait l’action ? » La réponse est le الْفَاعِلُ.','مَنِ الَّذِي فَعَلَ؟'),[['وَقَتَلَ دَاوُودُ','2:251']]),
      N('بَعْدَ الْفِعْلِ','après son verbe',null,I('Un nom placé avant le verbe n’est jamais son الْفَاعِلُ.','لَا يَتَقَدَّمُ الْفَاعِلُ عَلَى فِعْلِهِ.'),[['جَاءَ نَصْرُ اللَّهِ','110:1']])
    ]),
    N('حُكْمُهُ: الرَّفْعُ','son état : رَفْعٌ',null,I('Toujours. Seule la façon de le dire change.','مَرْفُوعٌ دَائِمًا.'),null,[
      N('مُعْرَبٌ: مَرْفُوعٌ','déclinable','mur',I('On nomme le signe : ḍamma, و ou alif.','وَعَلَامَةُ رَفْعِهِ الضَّمَّةُ أَوِ الْوَاوُ أَوِ الْأَلِفُ.'),[['الْقَمَرُ','54:1'],['الْمُؤْمِنُونَ','23:1'],['رَجُلَانِ','5:23']]),
      N('مَبْنِيٌّ: فِي مَحَلِّ رَفْعٍ','figé','mab',I('Sa fin ne bouge pas : on dit « en position de رَفْعٌ ».','لَا يَتَغَيَّرُ آخِرُهُ.'),[['مَنْ تَزَكَّىٰ','87:14'],['الَّذِينَ','98:4']])
    ]),
    N('ثَلَاثُ صُوَرٍ','ses trois visages',null,I('On le voit, il est collé au verbe, ou il est caché.','ظَاهِرٌ أَوْ مُتَّصِلٌ أَوْ مُسْتَتِرٌ.'),null,[
      N('اسْمٌ ظَاهِرٌ','un nom visible',null,null,[['وَقَالَ الْإِنْسَانُ','99:3']]),
      N('ضَمِيرٌ مُتَّصِلٌ','un pronom collé','mar',I('Il est soudé à la fin du verbe : تُ، تَ، نَا، و…','يَتَّصِلُ بِآخِرِ الْفِعْلِ.'),[['خَلَقْنَا','90:4'],['آمَنُوا','103:3']]),
      N('ضَمِيرٌ مُسْتَتِرٌ','un pronom caché','mab',I('Rien ne s’écrit, mais on le comprend : هُوَ، أَنْتَ، أَنَا، نَحْنُ…','لَا يُكْتَبُ، وَيُفْهَمُ مِنَ الْفِعْلِ.'),[['نَعْبُدُ','1:5'],['اقْرَأْ','96:1']])
    ])
  ]),
  N('فِعْلٌ + نَائِبُ فَاعِلٍ','verbe + remplaçant','oth',I('Le verbe est à la forme passive : on ne dit pas qui agit. C’est la leçon suivante.','فِعْلٌ مَبْنِيٌّ لِلْمَجْهُولِ، وَهُوَ الدَّرْسُ الْقَادِمُ.'),[['وَخُلِقَ الْإِنْسَانُ','4:28']])
]);

/* ---------- 2. Le prof ---------- */
/* Phrase animée : [[mot, 'S:V', couleur, étiquette], …] ; la référence vient du premier mot */
const SENT = (ws, tr) => `<div class="sentence" lang="ar" dir="rtl">${ws.map((w,i)=>`<span class="w ${w[2]}" style="--i:${i}"><span class="w-ar">${w[0]}</span><span class="w-tag">${w[3]}</span></span>`).join('')}</div>
  <p class="trans">${T(`« ${tr} » `,'')}${refTag(ws[0][1])}</p>`;
const FI = 'فِعْلٌ', FA = 'فَاعِلٌ', MF = 'مَفْعُولٌ بِهِ';
L7.prof = [
  () => `${K2()}
    <h1>${T('La phrase qui commence par un verbe','الْجُمْلَةُ الْفِعْلِيَّةُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Assemble des mots, tu obtiens une phrase. L’arabe en a deux sortes : celle qui commence par un nom, et celle qui commence par un <b>verbe</b>, ${ar('الْجُمْلَةُ الْفِعْلِيَّةُ')}. Commençons par elle. Elle a deux formes.`,
             'مِنَ الْكَلِمَاتِ تَتَكَوَّنُ الْجُمَلُ، وَهِيَ اسْمِيَّةٌ وَفِعْلِيَّةٌ. وَالْفِعْلِيَّةُ مَا بَدَأَتْ بِفِعْلٍ، وَلَهَا صُورَتَانِ.')}</p>
    </div>
    <p class="step-label">${T('1. On sait qui agit','١. نَعْرِفُ مَنْ فَعَلَ')}</p>
    ${SENT([['وَقَالَ','99:3','fiil',FI],['الْإِنْسَانُ','99:3','raf',FA]],'Et l’homme dira…')}
    <p class="step-label">${T('2. On ne dit pas qui agit','٢. لَا يُذْكَرُ مَنْ فَعَلَ')}</p>
    ${SENT([['وَخُلِقَ','4:28','fiil',FI],['الْإِنْسَانُ','4:28','oth','نَائِبُ فَاعِلٍ']],'Et l’homme a été créé…')}
    <div class="note">${T('Le même mot, deux rôles. Dans la première phrase, l’homme parle. Dans la seconde, il ne crée rien : il est créé. Cette seconde forme est pour la leçon 8.','كَلِمَةٌ وَاحِدَةٌ لَهَا مَوْقِعَانِ. وَالصُّورَةُ الثَّانِيَةُ مَوْضُوعُ الدَّرْسِ الثَّامِنِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Une question suffit','سُؤَالٌ وَاحِدٌ يَكْفِي')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Le ${ar('الْفَاعِلُ')} est le nom à qui on attribue le verbe placé avant lui. Pour le trouver, prends le verbe et demande : <b>« Qui a fait cela ? »</b>`,
             'الْفَاعِلُ اسْمٌ تَقَدَّمَهُ فِعْلٌ مَنْسُوبٌ إِلَيْهِ. وَلِتَعْرِفَهُ اسْأَلْ: <b>مَنِ الَّذِي فَعَلَ؟</b>')}</p>
    </div>
    ${SENT([['وَقَتَلَ','2:251','fiil',FI],['دَاوُودُ','2:251','raf',FA],['جَالُوتَ','2:251','oth',MF]],'Et David tua Goliath.')}
    <div class="card center" style="flex-direction:column;align-items:center;gap:4px">
      <span class="ar" lang="ar" style="font-size:24px">مَنِ الَّذِي قَتَلَ؟ ← <b class="raf" style="color:var(--c)">دَاوُودُ</b></span>
      ${T('<span class="small muted">Qui a tué ? David. Goliath, lui, a subi l’action.</span>','')}
    </div>
    <div class="note">${T(`« Faire » se comprend au sens large. Dans ${ar('وَانْشَقَّ الْقَمَرُ')} (54:1), la lune se fend : elle n’a rien décidé, mais le verbe lui est attribué. Elle est donc ${ar('فَاعِلٌ')}.`,
                           'وَلَيْسَ شَرْطًا أَنْ يَفْعَلَ بِإِرَادَتِهِ: فِي «وَانْشَقَّ الْقَمَرُ» الْقَمَرُ فَاعِلٌ لِأَنَّ الْفِعْلَ نُسِبَ إِلَيْهِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Son état : toujours رَفْعٌ','حُكْمُهُ الرَّفْعُ دَائِمًا')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Si sa fin change (${ar('مُعْرَبٌ')}), le ${ar('الْفَاعِلُ')} est ${ar('مَرْفُوعٌ')}. Reste à nommer le signe, avec ta leçon 5 : ${ar('ضَمَّةٌ')} pour un singulier, ${ar('و')} pour un pluriel masculin régulier, alif pour un duel.`,
             'إِذَا كَانَ الْفَاعِلُ مُعْرَبًا فَهُوَ مَرْفُوعٌ: بِالضَّمَّةِ فِي الْمُفْرَدِ، وَبِالْوَاوِ فِي جَمْعِ الْمُذَكَّرِ السَّالِمِ، وَبِالْأَلِفِ فِي الْمُثَنَّى.')}</p>
    </div>
    ${CARDS([['الْقَمَرُ','54:1',F('damma')],['الْمُؤْمِنُونَ','23:1',F('waw')],['رَجُلَانِ','5:23',F('alif')]])}
    <div class="note">${T(`Dans ${ar('تَبَّتْ يَدَا أَبِي لَهَبٍ')} (111:1), ${ar('يَدَا')} est aussi un duel : son ${ar('ن')} est tombé parce qu’un complément le suit. L’alif du ${ar('رَفْعٌ')} est toujours là.`,
                           '«يَدَا» فِي «تَبَّتْ يَدَا أَبِي لَهَبٍ» مُثَنًّى حُذِفَتْ نُونُهُ لِلْإِضَافَةِ، وَبَقِيَتْ أَلِفُ الرَّفْعِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`Sujet figé : ${ar('فِي مَحَلِّ رَفْعٍ')}`,'الْفَاعِلُ الْمَبْنِيُّ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Si sa fin est figée (${ar('مَبْنِيٌّ')}), rien ne se voit. Le ${ar('رَفْعٌ')} existe quand même, et tu dis : <b>${ar('فِي مَحَلِّ رَفْعٍ')}</b>. C’est exactement la formule de la leçon 6.`,
             'إِذَا كَانَ الْفَاعِلُ مَبْنِيًّا لَمْ يَظْهَرِ الرَّفْعُ فِي آخِرِهِ، فَنَقُولُ: <b>فِي مَحَلِّ رَفْعٍ</b>.')}</p>
    </div>
    ${CARDS([['مَنْ','87:14',FM('suk')],['الَّذِينَ','98:4',FM('fat')],['ـوا','103:3',FP('suk')]])}
    <div class="note">${T(`Le dernier est le ${ar('و')} de ${ar('آمَنُوا')} : « ils ont cru ». Ce ${ar('و')} veut dire « ils ». C’est un pronom, donc un nom, donc il peut être ${ar('فَاعِلٌ')}. L’alif qui le suit s’écrit mais ne se prononce pas.`,
                           'وَالْأَخِيرُ وَاوُ الْجَمَاعَةِ فِي «آمَنُوا»، وَهِيَ ضَمِيرٌ، وَالضَّمِيرُ اسْمٌ. وَأَمَّا الْأَلِفُ بَعْدَهَا فَتُكْتَبُ وَلَا تُنْطَقُ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Il a trois visages','لِلْفَاعِلِ ثَلَاثُ صُوَرٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Un petit complément au livre, indispensable pour lire le Coran : un verbe actif a toujours un sujet, mais tu ne le vois pas toujours. Cherche dans cet ordre.','زِيَادَةٌ عَلَى مَا فِي الْكِتَابِ تَنْفَعُكَ فِي قِرَاءَةِ الْقُرْآنِ: لَا بُدَّ لِلْفِعْلِ مِنْ فَاعِلٍ، وَإِنْ لَمْ تَرَهُ.')}</p>
    </div>
    <div class="glue">
      ${[['fzah','99:3',['وَقَالَ الْإِنْسَانُ','99:3'],{fr:'Un nom après le verbe : on le lit.',ar:'اسْمٌ يُذْكَرُ بَعْدَ الْفِعْلِ.'}],
         ['fmut','90:4',['خَلَقْنَا','90:4'],{fr:'Un pronom soudé au verbe : نَا, « Nous ».',ar:'ضَمِيرٌ فِي آخِرِ الْفِعْلِ: «نَا».'}],
         ['fmus','1:5',['نَعْبُدُ','1:5'],{fr:'Rien d’écrit : le نَـ du début fait comprendre نَحْنُ, « nous ».',ar:'لَا يُكْتَبُ، وَتَقْدِيرُهُ «نَحْنُ».'}]]
        .map((r,i)=>`<div class="card ${CATS[r[0]].col}" style="padding:10px 14px;border-inline-start:4px solid var(--c)">
          <div class="glue-row" style="border:0;padding:0;justify-content:space-between;background:none"><span class="glue-whole" style="--i:${i}">${r[2][0]}</span><span class="chip">${ar(CATS[r[0]].sar)}</span></div>
          <p class="small" style="margin:4px 0 0">${L(r[3])} ${refTag(r[1])}</p></div>`).join('')}
    </div>
    <div class="note">${T(`Attention au pronom qui <b>subit</b> l’action : dans ${ar('مَا وَدَّعَكَ رَبُّكَ')} (93:3), le ${ar('كَ')} veut dire « toi », celui qu’on n’a pas abandonné. Le sujet est ${ar('رَبُّ')}.`,
                           'وَلَيْسَ كُلُّ ضَمِيرٍ مُتَّصِلٍ فَاعِلًا: الْكَافُ فِي «مَا وَدَّعَكَ رَبُّكَ» مَفْعُولٌ بِهِ، وَالْفَاعِلُ «رَبُّ».')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Après le verbe, parfois loin','بَعْدَ الْفِعْلِ، وَقَدْ يَتَأَخَّرُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Le ${ar('الْفَاعِلُ')} vient <b>après</b> son verbe, mais pas toujours juste après. Le complément peut passer devant lui. Ce sont alors les voyelles qui te guident, pas l’ordre des mots.`,
             'الْفَاعِلُ <b>بَعْدَ</b> فِعْلِهِ، وَقَدْ يَسْبِقُهُ الْمَفْعُولُ بِهِ، فَانْظُرْ إِلَى الْحَرَكَاتِ لَا إِلَى التَّرْتِيبِ.')}</p>
    </div>
    ${SENT([['يَخْشَى','35:28','fiil',FI],['اللَّهَ','35:28','oth',MF],['مِنْ عِبَادِهِ','35:28','oth','جَارٌّ وَمَجْرُورٌ'],['الْعُلَمَاءُ','35:28','raf',FA]],'Parmi Ses serviteurs, ce sont les savants qui craignent Allah.')}
    <p class="step-label">${T('Et si le nom vient avant le verbe ?','وَإِنْ تَقَدَّمَ الِاسْمُ؟')}</p>
    ${SENT([['وَاللَّهُ','2:216','oth','مُبْتَدَأٌ'],['يَعْلَمُ','2:216','fiil','فِعْلٌ + (هُوَ)']],'Et Allah sait.')}
    <div class="note">${T(`En français, « Allah » est le sujet dans les deux cas. En arabe, non : un nom placé avant le verbe ouvre une phrase <b>nominale</b>. Le ${ar('الْفَاعِلُ')} de ${ar('يَعْلَمُ')} est alors un pronom caché, ${ar('هُوَ')}, qui renvoie à Lui.`,
                           'إِذَا تَقَدَّمَ الِاسْمُ صَارَتِ الْجُمْلَةُ اسْمِيَّةً، وَفَاعِلُ «يَعْلَمُ» ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ».')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Le verbe reste au singulier','الْفِعْلُ يَبْقَى مُفْرَدًا')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Autre complément utile. Quand le sujet est un <b>nom visible</b>, le verbe ne prend pas la marque du duel ni du pluriel. Regarde deux verbes dans le même verset :',
             'زِيَادَةٌ أُخْرَى: إِذَا كَانَ الْفَاعِلُ <b>اسْمًا ظَاهِرًا</b> بَقِيَ الْفِعْلُ مُفْرَدًا، وَإِنْ كَانَ الْفَاعِلُ مُثَنًّى أَوْ جَمْعًا.')}</p>
    </div>
    ${SENT([['جَاءَكَ','63:1','fiil','مُفْرَدٌ'],['الْمُنَافِقُونَ','63:1','raf',FA],['قَالُوا','63:1','mar','فِعْلٌ + و']],'Quand les hypocrites viennent à toi, ils disent…')}
    <div class="note">${T(`${ar('جَاءَ')} est au singulier, car son sujet pluriel est écrit juste après. ${ar('قَالُوا')} n’a pas de nom après lui : c’est son ${ar('و')} qui est le sujet. Un verbe n’a qu’un seul ${ar('فَاعِلٌ')}.`,
                           '«جَاءَ» مُفْرَدٌ لِأَنَّ فَاعِلَهُ مَذْكُورٌ بَعْدَهُ، وَ«قَالُوا» فَاعِلُهُ الْوَاوُ. وَلَيْسَ لِلْفِعْلِ إِلَّا فَاعِلٌ وَاحِدٌ.')}</div>
    <p class="step-label">${T('Le féminin, lui, se marque','وَأَمَّا التَّأْنِيثُ فَيَظْهَرُ')}</p>
    ${SENT([['اقْتَرَبَتِ','54:1','fiil','فِعْلٌ + تْ'],['السَّاعَةُ','54:1','raf',FA]],'L’Heure approche.')}
    <p class="small muted">${T(`Ce ${ar('ت')} annonce seulement un sujet féminin : c’est une particule, pas un pronom. Il porte normalement un sukûn ; ici une kasra facilite la liaison.`,'وَهَذِهِ التَّاءُ حَرْفٌ لِلتَّأْنِيثِ لَا ضَمِيرٌ، وَأَصْلُهَا السُّكُونُ.')}</p>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('La méthode : quatre gestes','الطَّرِيقَةُ: أَرْبَعُ خُطُوَاتٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Devant une phrase verbale du Coran, fais toujours la même chose :','أَمَامَ كُلِّ جُمْلَةٍ فِعْلِيَّةٍ:')}</p>
    </div>
    <div class="card">
      <p style="margin:0 0 8px">${T('<b>1. Trouve le verbe.</b> Est-il actif ? Sinon, c’est la leçon 8.','<b>١. حَدِّدِ الْفِعْلَ</b>، وَتَأَكَّدْ أَنَّهُ مَبْنِيٌّ لِلْمَعْلُومِ.')}</p>
      <p style="margin:0 0 8px">${T('<b>2. Demande : qui a fait cela ?</b> Cherche seulement après le verbe.','<b>٢. اسْأَلْ: مَنِ الَّذِي فَعَلَ؟</b> وَابْحَثْ بَعْدَ الْفِعْلِ.')}</p>
      <p style="margin:0 0 8px">${T('<b>3. Vois-tu un nom ?</b> Sinon, un pronom collé. Sinon, il est caché.','<b>٣. اسْمٌ ظَاهِرٌ؟</b> وَإِلَّا فَضَمِيرٌ مُتَّصِلٌ، وَإِلَّا فَمُسْتَتِرٌ.')}</p>
      <p style="margin:0">${T(`<b>4. Dis sa formule.</b> Déclinable : ${ar('فَاعِلٌ مَرْفُوعٌ، وَعَلَامَةُ رَفْعِهِ')}… Figé : ${ar('فَاعِلٌ فِي مَحَلِّ رَفْعٍ')}…`,'<b>٤. أَعْرِبْهُ:</b> فَاعِلٌ مَرْفُوعٌ وَعَلَامَةُ رَفْعِهِ... أَوْ: فَاعِلٌ فِي مَحَلِّ رَفْعٍ...')}</p>
    </div>
    ${CARDS([['جَاءَ','110:1',V('fat')],['نَصْرُ','110:1',F('damma')]])}${REPLAY()}`
];

/* ---------- 3. L'enquête : le verbe, son sujet, sa formule ----------
   v = place du verbe ; f = place du sujet, 'm' = pronom collé, 'x' = pronom caché ;
   r = signe du رفع, 'mahall' si figé, ou le pronom si le sujet est caché. */
const LAB = [
  {k:'tap', ref:'23:1', words:['قَدْ','أَفْلَحَ','الْمُؤْمِنُونَ'], v:1, f:2, r:'waw', who:'الْمُؤْمِنُونَ', fr:'Ce sont les croyants qui ont réussi.'},
  {k:'tap', ref:'99:3', words:['وَقَالَ','الْإِنْسَانُ','مَا','لَهَا'], v:0, f:1, r:'damma', who:'الْإِنْسَانُ', fr:'C’est l’homme qui parle.'},
  {k:'tap', ref:'2:251', words:['وَقَتَلَ','دَاوُودُ','جَالُوتَ'], v:0, f:1, r:'damma', who:'دَاوُودُ', fr:'David a tué ; Goliath a été tué.'},
  {k:'tap', ref:'90:4', words:['لَقَدْ','خَلَقْنَا','الْإِنْسَانَ'], v:1, f:'m', r:'mahall', who:'نَا', fr:'نَا veut dire « Nous ». L’homme est celui qui est créé.'},
  {k:'tap', ref:'5:23', words:['قَالَ','رَجُلَانِ'], v:0, f:1, r:'alif', who:'رَجُلَانِ', fr:'Deux hommes parlent, et le verbe reste au singulier.'},
  {k:'tap', ref:'1:5', words:['إِيَّاكَ','نَعْبُدُ'], v:1, f:'x', r:'نَحْنُ', fr:'Le نَـ du début dit « nous ». إِيَّاكَ est celui qu’on adore.'},
  {k:'tap', ref:'93:3', words:['مَا','وَدَّعَكَ','رَبُّكَ'], v:1, f:2, r:'damma', who:'رَبُّ', fr:'Le كَ collé au verbe est complément, pas sujet.'},
  {k:'tap', ref:'111:1', words:['تَبَّتْ','يَدَا','أَبِي','لَهَبٍ'], v:0, f:1, r:'alif', who:'يَدَا', fr:'Un duel dont le ن est tombé.'},
  {k:'tap', ref:'96:5', words:['عَلَّمَ','الْإِنْسَانَ'], v:0, f:'x', r:'هُوَ', fr:'الْإِنْسَانَ est au نَصْبٌ : il reçoit l’enseignement. Celui qui enseigne est « Lui », ton Seigneur.'},
  {k:'tap', ref:'98:4', words:['وَمَا','تَفَرَّقَ','الَّذِينَ'], v:1, f:2, r:'mahall', who:'الَّذِينَ', fr:'Un relatif : c’est un nom, mais sa fin est figée.'},
  {k:'tap', ref:'12:16', words:['وَجَاءُوا','أَبَاهُمْ'], v:0, f:'m', r:'mahall', who:'و', fr:'Le و dit « ils ». أَبَاهُمْ, avec son alif, est au نَصْبٌ : c’est vers lui qu’on vient.'},
  {k:'tap', ref:'96:1', words:['اقْرَأْ','بِاسْمِ','رَبِّكَ'], v:0, f:'x', r:'أَنْتَ', fr:'Un ordre donné à une personne : le sujet caché est « toi ».'},
  {k:'tap', ref:'12:36', words:['وَدَخَلَ','مَعَهُ','السِّجْنَ','فَتَيَانِ'], v:0, f:3, r:'alif', who:'فَتَيَانِ', fr:'Le sujet attend la fin : « deux jeunes hommes entrèrent ».'},
  {k:'tap', ref:'35:28', words:['يَخْشَى','اللَّهَ','مِنْ','عِبَادِهِ','الْعُلَمَاءُ'], v:0, f:4, r:'damma', who:'الْعُلَمَاءُ', fr:'اللَّهَ est au نَصْبٌ : c’est Lui qu’on craint. Ceux qui craignent sont les savants.'}
];
const SIGN = {damma:['مَرْفُوعٌ بِالضَّمَّةِ','signe : la ḍamma'], waw:['مَرْفُوعٌ بِالْوَاوِ','signe : le و'], alif:['مَرْفُوعٌ بِالْأَلِفِ','signe : l’alif'], mahall:['فِي مَحَلِّ رَفْعٍ','sa fin est figée']};
const HIDDEN = {'هُوَ':'lui','أَنْتَ':'toi','أَنَا':'moi','نَحْنُ':'nous'};
const ASK = [
  {fr:'Indice 1 : touche le verbe.', ar:'الْخُطْوَةُ ١: الْمِسِ الْفِعْلَ.'},
  {fr:'Indice 2 : qui a fait l’action ? Touche ce mot dans le verset, ou choisis un bouton.', ar:'الْخُطْوَةُ ٢: مَنِ الَّذِي فَعَلَ؟ الْمِسْهُ، أَوِ اخْتَرْ زِرًّا.'},
  {fr:'Indice 3 : comment dis-tu son رَفْعٌ ?', ar:'الْخُطْوَةُ ٣: كَيْفَ تَقُولُ رَفْعَهُ؟'},
  {fr:'Indice 3 : quel pronom est caché ?', ar:'الْخُطْوَةُ ٣: مَا تَقْدِيرُ الضَّمِيرِ؟'}];
const HINT = [
  {fr:'Cherche le mot qui exprime une action.', ar:'ابْحَثْ عَنِ الْكَلِمَةِ الدَّالَّةِ عَلَى حَدَثٍ.'},
  {fr:'Le sujet est au رَفْعٌ et vient après le verbe. Si aucun nom ne convient, regarde la fin du verbe : un pronom y est-il collé ?', ar:'الْفَاعِلُ مَرْفُوعٌ بَعْدَ فِعْلِهِ. فَإِنْ لَمْ تَجِدِ اسْمًا فَانْظُرْ فِي آخِرِ الْفِعْلِ.'},
  {fr:'Singulier, duel, pluriel régulier, ou mot figé ?', ar:'أَمُفْرَدٌ هُوَ أَمْ مُثَنًّى أَمْ جَمْعٌ أَمْ مَبْنِيٌّ؟'},
  {fr:'Regarde le début du verbe : نَـ dit « nous », أَ dit « moi ». Un ordre s’adresse à « toi ».', ar:'انْظُرْ إِلَى أَوَّلِ الْفِعْلِ.'}];
if (saved.lab7) L7.ui.lab.st = saved.lab7;
L7.renderLab = () => {
  const d = L7.ui.lab, w = LAB[d.w], full = d.n===3, hidden = w.f==='x', step = d.n===2 && hidden ? 3 : d.n;
  const cls = i => i===w.v && d.n>0 ? 'on fiil' : i===w.f && d.n>1 ? 'on raf' : d.bad===String(i) ? 'wrong' : '';
  const result = hidden ? `فَاعِلٌ، ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «${w.r}».` : w.r==='mahall' ? 'فَاعِلٌ، فِي مَحَلِّ رَفْعٍ.' : phrase(F(w.r));
  const btn = (v, a, f) => `<button type="button" data-l7a="${v}" class="${d.bad===v?'wrong':''}"><span>${a}</span>${T(`<small>${f}</small>`,'')}</button>`;
  const choices = step===1 ? btn('m','ضَمِيرٌ مُتَّصِلٌ','un pronom collé au verbe') + btn('x','ضَمِيرٌ مُسْتَتِرٌ','il est caché')
    : step===2 ? Object.keys(SIGN).map(k=>btn(k,...SIGN[k])).join('')
    : step===3 ? Object.keys(HIDDEN).map(k=>btn(k,k,HIDDEN[k])).join('') : '';
  return `
    <p class="kicker">${T('Étape 3 · L’enquête','الْخُطْوَةُ ٣ · التَّحْقِيقُ')}</p>
    <h1>${T('Qui a fait l’action ?','مَنِ الَّذِي فَعَلَ؟')}</h1>
    <div class="prof">${PROF()}<p>${T('Quatorze passages, quatorze enquêtes. Trouve le verbe, puis son sujet, puis sa formule.','أَرْبَعَةَ عَشَرَ مَقْطَعًا: جِدِ الْفِعْلَ، ثُمَّ فَاعِلَهُ، ثُمَّ إِعْرَابَهُ.')}</p></div>
    <div class="word-pick small5" role="group">${LAB.map((x,i)=>`<button type="button" data-l7w="${i}" class="${i===d.w?'on':''} ${d.st[i]?'found':''}" aria-label="${T('Passage','الْمَقْطَعُ')} ${AN(i+1)}">${AN(i+1)}</button>`).join('')}</div>
    <div class="lab-tile small5 ${full?'case raf':''}" id="tile">
      <div class="tap-words enq">${w.words.map((t,i)=>`<button type="button" lang="ar" data-l7t="${i}" class="${cls(i)}" ${d.n>1?'disabled':''}>${t}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${full ? `<span class="formule" lang="ar" dir="rtl">${hidden?'':`${w.who}: `}${result}</span>${T(`<div class="lab-msg">${w.fr}</div>`,'')}` : ''}
    </div>
    ${full ? `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l7next="1">${T('Enquête suivante','الْمَقْطَعُ التَّالِي')}</button></div>`
      : `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(HINT[step])}` : L(ASK[step])}</p>
    ${choices?`<div class="signs c2" role="group">${choices}</div>`:''}`}
    <p class="step-label">${T(`${Object.keys(d.st).length} / ${LAB.length} enquêtes résolues`,`${AN(Object.keys(d.st).length)} / ${AN(LAB.length)}`)}</p>`;
};
L7.onClick = e => {
  const d = L7.ui.lab, w = LAB[d.w], go = i => { d.w = i; d.n = 0; d.bad = null; render(); return true; };
  const pick = e.target.closest('[data-l7w]'); if (pick) return go(+pick.dataset.l7w);
  if (e.target.closest('[data-l7next]')){
    const left = [...LAB.keys()].map(k=>(d.w+1+k)%LAB.length); return go(left.find(k=>!d.st[k]) ?? left[0]);
  }
  const word = e.target.closest('[data-l7t]'), choice = e.target.closest('[data-l7a]');
  if (!word && !choice) return false;
  const v = word ? word.dataset.l7t : choice.dataset.l7a;
  /* Toucher de nouveau le verbe vaut « pronom collé au verbe » : le pronom est bien dans ce mot. */
  const good = [String(w.v), String(w.f), w.r][d.n] === v || (d.n===1 && w.f==='m' && v===String(w.v));
  if (good){
    d.n++; d.bad = null;
    if (d.n===3){ d.st[d.w] = 1; saved.lab7 = d.st; persist(); }
  } else d.bad = v;
  render(true); return true;
};

/* ---------- 4. Versets ---------- */
L7.exTitle = {fr:'Trouve le sujet de chaque verbe', ar:'جِدْ فَاعِلَ كُلِّ فِعْلٍ'};
L7.exProf = {fr:'Repère d’abord les verbes et demande pour chacun : « qui a fait cela ? ». Touche ensuite les mots pour vérifier. Orange : le verbe. Bleu : le sujet visible. Turquoise : le pronom sujet collé.',
             ar:'حَدِّدِ الْأَفْعَالَ، وَاسْأَلْ عَنْ كُلِّ فِعْلٍ: مَنِ الَّذِي فَعَلَ؟ ثُمَّ الْمِسِ الْكَلِمَاتِ لِتَتَأَكَّدَ.'};
L7.exLegend = () => `<div class="legend">${['fzah','fmut','vmus','reste'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …]). */
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', note); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], x[2]));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
const TA = ['Il annonce un sujet féminin ; ce n’est pas un pronom.','وَهِيَ تَاءُ التَّأْنِيثِ.'];
const TAK = ['Il annonce un sujet féminin. Sa kasra ne sert qu’à la liaison.','وَهِيَ تَاءُ التَّأْنِيثِ، وَحُرِّكَتْ لِالْتِقَاءِ السَّاكِنَيْنِ.'];
L7.verses = [
  {ref:'110:1', tr:'Quand viennent le secours d’Allah et la victoire…', words:[
    M('إِذَا', O(X('zar','nasb','suk'))),
    M('جَاءَ', V('fat')),
    M('نَصْرُ', F('damma'), ['Qu’est-ce qui vient ? Le secours.','وَهُوَ الَّذِي نُسِبَ إِلَيْهِ الْمَجِيءُ.']),
    M('اللَّهِ', O(U('mdf','jarr','kasra'))),
    M('وَالْفَتْحُ', [['وَ',H('fat')],['الْفَتْحُ',O(U('atf','raf','damma')),['Relié au sujet, il prend le même état que lui.','عَلَى «نَصْرُ».']]])]},
  {ref:'54:1', tr:'L’Heure approche et la lune s’est fendue.', words:[
    M('اقْتَرَبَتِ', [['اقْتَرَبَـ',V('fat')],['ـتِ',H('suk'),TAK]]),
    M('السَّاعَةُ', F('damma')),
    M('وَانْشَقَّ', [['وَ',H('fat')],['انْشَقَّ',V('fat')]]),
    M('الْقَمَرُ', F('damma'))]},
  {ref:'99:3', tr:'Et l’homme dira : qu’a-t-elle ?', words:[
    M('وَقَالَ', [['وَ',H('fat')],['قَالَ',V('fat')]]),
    M('الْإِنْسَانُ', F('damma')),
    M('مَا', O(X('mub','raf','suk')), ['C’est le nom interrogatif « qu’est-ce que ? ».','وَهُوَ اسْمُ اسْتِفْهَامٍ.']),
    M('لَهَا', [['لَـ',H('fat')],['ـهَا',O(X('pron','jarr','suk'))]])]},
  {ref:'2:251', tr:'Et David tua Goliath.', words:[
    M('وَقَتَلَ', [['وَ',H('fat')],['قَتَلَ',V('fat')]]),
    M('دَاوُودُ', F('damma'), ['Pas de tanwîn : c’est un nom propre étranger.','وَلَمْ يُنَوَّنْ لِأَنَّهُ مَمْنُوعٌ مِنَ الصَّرْفِ.']),
    M('جَالُوتَ', O(U('maf','nasb','fatha')))]},
  {ref:'111:1', tr:'Que périssent les deux mains d’Abû Lahab, et qu’il périsse !', words:[
    M('تَبَّتْ', [['تَبَّـ',V('fat')],['ـتْ',H('suk'),TA]]),
    M('يَدَا', F('alif'), ['Duel : son ن est tombé devant أَبِي.','لِأَنَّهُ مُثَنًّى، وَحُذِفَتْ نُونُهُ لِلْإِضَافَةِ.']),
    M('أَبِي', O(U('mdf','jarr','ya')), ['Un des cinq noms.','لِأَنَّهُ مِنَ الْأَسْمَاءِ الْخَمْسَةِ.']),
    M('لَهَبٍ', O(U('mdf','jarr','kasra'))),
    M('وَتَبَّ', [['وَ',H('fat')],['تَبَّ',HID(Q('madi','fat')),hid('هُوَ','lui')]])]},
  {ref:'78:40', tr:'… le jour où l’homme verra ce que ses deux mains ont préparé.', words:[
    M('يَوْمَ', O(U('zar','nasb','fatha'))),
    M('يَنْظُرُ', P('damma')),
    M('الْمَرْءُ', F('damma')),
    M('مَا', O(X('maf','nasb','suk')), ['C’est le relatif « ce que ».','وَهُوَ اسْمٌ مَوْصُولٌ.']),
    M('قَدَّمَتْ', [['قَدَّمَـ',V('fat')],['ـتْ',H('suk'),TA]]),
    M('يَدَاهُ', [['يَدَا',F('alif'),['Duel : son ن est tombé devant le pronom.','لِأَنَّهُ مُثَنًّى.']],['ـهُ',O(X('mdf','jarr','dam'))]])]},
  {ref:'63:1', tr:'Quand les hypocrites viennent à toi, ils disent : nous attestons…', words:[
    M('إِذَا', O(X('zar','nasb','suk'))),
    M('جَاءَكَ', [['جَاءَ',V('fat'),['Au singulier, car son sujet est écrit après lui.','وَبَقِيَ مُفْرَدًا لِأَنَّ فَاعِلَهُ ظَاهِرٌ.']],['ـكَ',O(X('maf','nasb','fat'))]]),
    M('الْمُنَافِقُونَ', F('waw'), ['Pluriel masculin régulier.','لِأَنَّهُ جَمْعُ مُذَكَّرٍ سَالِمٌ.']),
    M('قَالُوا', [['قَالُـ',V('dam')],['ـوا',FP('suk')]]),
    M('نَشْهَدُ', HID(U('mud','raf','damma')), hid('نَحْنُ','nous'))]},
  {ref:'35:28', tr:'Parmi Ses serviteurs, ce sont les savants qui craignent Allah.', words:[
    M('يَخْشَى', P('dammaq')),
    M('اللَّهَ', O(U('maf','nasb','fatha')), ['Placé avant le sujet, mais sa fatḥa montre que c’est Lui qu’on craint.','تَقَدَّمَ عَلَى الْفَاعِلِ.']),
    M('مِنْ', H('suk')),
    M('عِبَادِهِ', [['عِبَادِ',O(U('majr','jarr','kasra'))],['ـهِ',O(X('mdf','jarr','kas'))]]),
    M('الْعُلَمَاءُ', F('damma'), ['Le sujet arrive en dernier.','وَهُوَ فَاعِلٌ مُؤَخَّرٌ.'])]},
  {ref:'103:3', tr:'… ont cru et ont fait les bonnes œuvres…', words:[
    M('آمَنُوا', [['آمَنُـ',V('dam')],['ـوا',FP('suk')]]),
    M('وَعَمِلُوا', [['وَ',H('fat')],['عَمِلُـ',V('dam')],['ـوا',FP('suk')]]),
    M('الصَّالِحَاتِ', O(U('maf','nasb','kasra')), ['Pluriel en ـَات : la kasra remplace la fatḥa.','لِأَنَّهُ جَمْعُ مُؤَنَّثٍ سَالِمٌ.'])]},
  {ref:'87:14', tr:'A réussi celui qui se purifie.', words:[
    M('قَدْ', H('suk')),
    M('أَفْلَحَ', V('fat')),
    M('مَنْ', FM('suk'), ['Qui a réussi ? « Celui qui… ».','وَهُوَ اسْمٌ مَوْصُولٌ.']),
    M('تَزَكَّىٰ', HID(Q('madi','fatq')), hid('هُوَ','lui'))]},
  {ref:'110:2', tr:'Et que tu vois les gens entrer en foule dans la religion d’Allah…', words:[
    M('وَرَأَيْتَ', [['وَ',H('fat')],['رَأَيْـ',V('suk')],['ـتَ',FP('fat')]]),
    M('النَّاسَ', O(U('maf','nasb','fatha'))),
    M('يَدْخُلُونَ', [['يَدْخُلُونَ',P('nun')],['ـو',FP('suk'),['Il est à l’intérieur du verbe, avant le ن.','وَهِيَ وَاوُ الْجَمَاعَةِ.']]]),
    M('فِي', H('suk')),
    M('دِينِ', O(U('majr','jarr','kasra'))),
    M('اللَّهِ', O(U('mdf','jarr','kasra'))),
    M('أَفْوَاجًا', O(U('hal','nasb','fatha')))]},
  {ref:'1:5', tr:'C’est Toi que nous adorons, et c’est Toi dont nous demandons l’aide.', words:[
    M('إِيَّاكَ', O(X('maf','nasb','fat')), ['Il est placé avant le verbe pour insister.','وَهُوَ مُقَدَّمٌ.']),
    M('نَعْبُدُ', HID(U('mud','raf','damma')), hid('نَحْنُ','nous')),
    M('وَإِيَّاكَ', [['وَ',H('fat')],['إِيَّاكَ',O(X('maf','nasb','fat'))]]),
    M('نَسْتَعِينُ', HID(U('mud','raf','damma')), hid('نَحْنُ','nous'))]},
  {ref:'96:5', tr:'Il a enseigné à l’homme ce qu’il ne savait pas.', words:[
    M('عَلَّمَ', HID(Q('madi','fat')), hid('هُوَ','Lui, ton Seigneur')),
    M('الْإِنْسَانَ', O(U('maf','nasb','fatha')), ['Il reçoit l’enseignement : ce n’est pas le sujet.','وَلَيْسَ فَاعِلًا.']),
    M('مَا', O(X('maf','nasb','suk')), ['Second complément : « ce que ».','وَهُوَ الْمَفْعُولُ الثَّانِي.']),
    M('لَمْ', H('suk')),
    M('يَعْلَمْ', HID(U('mud','jazm','sukun')), hid('هُوَ','lui, l’homme'))]},
  {ref:'93:5', tr:'Ton Seigneur te donnera, et tu seras satisfait.', words:[
    M('وَلَسَوْفَ', [['وَ',H('fat')],['لَـ',H('fat')],['سَوْفَ',H('fat')]]),
    M('يُعْطِيكَ', [['يُعْطِيـ',P('dammaq')],['ـكَ',O(X('maf','nasb','fat')),['Celui qui reçoit.','وَهُوَ الْآخِذُ.']]]),
    M('رَبُّكَ', [['رَبُّـ',F('damma')],['ـكَ',O(X('mdf','jarr','fat'))]]),
    M('فَتَرْضَىٰ', [['فَـ',H('fat')],['تَرْضَىٰ',HID(U('mud','raf','dammaq')),hid('أَنْتَ','toi')]])]},
  {ref:'2:216', tr:'Et Allah sait.', words:[
    M('وَاللَّهُ', [['وَ',H('fat')],['اللَّهُ',O(U('mub','raf','damma')),['Il est avant le verbe : ce n’est donc pas son فَاعِلٌ.','وَلَيْسَ فَاعِلًا لِأَنَّهُ قَبْلَ الْفِعْلِ.']]]),
    M('يَعْلَمُ', HID(U('mud','raf','damma')), hid('هُوَ','Lui'))]}
];

/* ---------- 5. Exercices ---------- */
const C7 = (set,ref,pre,hl,post,a,fr,arr) => ({k:'choice', set, ref, pre, hl, post, a, why:{fr,ar:arr}});
const T7 = (ref, words, a, qf, qa, wf, wa) => ({k:'tap', ref, words, a, q:{fr:qf, ar:qa}, why:{fr:wf, ar:wa}});
/* La bonne réponse en premier : l'ordre est mélangé à l'affichage. */
const S7 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w7 = t => `<span class="ar" lang="ar">${t}</span>`;
const TAPQ = ['Touche le <b>الْفَاعِلُ</b>.','الْمِسِ <b>الْفَاعِلَ</b>.'];
L7.Q = [
  C7('fail','2:251','وَقَتَلَ ','دَاوُودُ',' جَالُوتَ','fail','Qui a tué ? David. Il porte la ḍamma du رَفْعٌ.','هُوَ الَّذِي قَتَلَ.'),
  C7('fail','2:251','وَقَتَلَ دَاوُودُ ','جَالُوتَ','','nfail','Goliath a été tué : il subit l’action. Sa fatḥa le montre.','مَفْعُولٌ بِهِ مَنْصُوبٌ.'),
  C7('fail','96:5','عَلَّمَ ','الْإِنْسَانَ',' مَا لَمْ يَعْلَمْ','nfail','Il vient juste après le verbe, mais il est au نَصْبٌ : l’homme reçoit l’enseignement. Le sujet est caché, هُوَ.','مَفْعُولٌ بِهِ، وَالْفَاعِلُ مُسْتَتِرٌ.'),
  C7('fail','54:1','اقْتَرَبَتِ السَّاعَةُ وَانْشَقَّ ','الْقَمَرُ','','fail','Le verbe « se fendre » lui est attribué. Elle n’a pas besoin de vouloir l’action.','نُسِبَ إِلَيْهِ الِانْشِقَاقُ.'),
  C7('fail','2:216','وَ','اللَّهُ',' يَعْلَمُ','nfail','Piège ! Ce nom est avant le verbe : il ouvre une phrase nominale. Le الْفَاعِلُ de يَعْلَمُ est caché, هُوَ.','مُبْتَدَأٌ، لِأَنَّ الْفَاعِلَ لَا يَتَقَدَّمُ عَلَى فِعْلِهِ.'),
  C7('fail','35:28','يَخْشَى ','اللَّهَ',' مِنْ عِبَادِهِ الْعُلَمَاءُ','nfail','La fatḥa montre le complément : c’est Lui qu’on craint.','مَفْعُولٌ بِهِ مُقَدَّمٌ.'),
  C7('fail','35:28','يَخْشَى اللَّهَ مِنْ عِبَادِهِ ','الْعُلَمَاءُ','','fail','Qui craint ? Les savants. Le sujet est loin du verbe, mais sa ḍamma le trahit.','فَاعِلٌ مُؤَخَّرٌ.'),
  C7('fail','63:1','إِذَا جَاءَكَ ','الْمُنَافِقُونَ','','fail','Qui vient ? Les hypocrites. Signe du رَفْعٌ : le و.','فَاعِلٌ مَرْفُوعٌ بِالْوَاوِ.'),
  C7('fail','110:2','وَرَأَيْتَ ','النَّاسَ',' يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا','nfail','« Tu as vu les gens » : le sujet est le تَ collé au verbe.','مَفْعُولٌ بِهِ، وَالْفَاعِلُ التَّاءُ.'),
  C7('fail','4:28','وَخُلِقَ ','الْإِنْسَانُ',' ضَعِيفًا','nfail','Il est bien au رَفْعٌ, mais le verbe est passif : l’homme « a été créé ». C’est un نَائِبُ فَاعِلٍ, la leçon suivante.','نَائِبُ فَاعِلٍ، لِأَنَّ الْفِعْلَ مَبْنِيٌّ لِلْمَجْهُولِ.'),
  C7('fail','87:10','سَيَذَّكَّرُ ','مَنْ',' يَخْشَىٰ','fail','Qui se rappellera ? « Celui qui » craint. Mot figé : فِي مَحَلِّ رَفْعٍ.','فَاعِلٌ فِي مَحَلِّ رَفْعٍ.'),
  C7('fsorte','110:1','إِذَا ','جَاءَ',' نَصْرُ اللَّهِ وَالْفَتْحُ','fzah','Le nom نَصْرُ est écrit juste après.','الْفَاعِلُ «نَصْرُ».'),
  C7('fsorte','90:4','لَقَدْ ','خَلَقْنَا',' الْإِنْسَانَ فِي كَبَدٍ','fmut','Le نَا collé au verbe, « Nous ». الْإِنْسَانَ est complément.','الْفَاعِلُ «نَا».'),
  C7('fsorte','1:5','إِيَّاكَ ','نَعْبُدُ',' وَإِيَّاكَ نَسْتَعِينُ','fmus','Aucun nom après, aucun pronom à la fin : le sujet caché est نَحْنُ.','تَقْدِيرُهُ «نَحْنُ».'),
  C7('fsorte','103:3','إِلَّا الَّذِينَ ','آمَنُوا',' وَعَمِلُوا الصَّالِحَاتِ','fmut','Le و, « ils ».','الْفَاعِلُ وَاوُ الْجَمَاعَةِ.'),
  C7('fsorte','93:3','مَا ','وَدَّعَكَ',' رَبُّكَ وَمَا قَلَىٰ','fzah','Piège ! Le كَ collé est complément (« toi »). Le sujet est le nom رَبُّ.','الْكَافُ مَفْعُولٌ بِهِ، وَالْفَاعِلُ «رَبُّ».'),
  C7('fsorte','96:1','','اقْرَأْ',' بِاسْمِ رَبِّكَ الَّذِي خَلَقَ','fmus','Un ordre à une personne : le sujet caché est أَنْتَ.','تَقْدِيرُهُ «أَنْتَ».'),
  C7('fsorte','1:7','صِرَاطَ الَّذِينَ ','أَنْعَمْتَ',' عَلَيْهِمْ','fmut','Le تَ, « Tu ».','الْفَاعِلُ التَّاءُ.'),
  T7('2:124',['وَإِذِ','ابْتَلَىٰ','إِبْرَاهِيمَ','رَبُّهُ'],3,...TAPQ,'Qui a éprouvé ? Son Seigneur. Abraham, avec sa fatḥa, est celui qui est éprouvé.','«رَبُّ» فَاعِلٌ مُؤَخَّرٌ، وَ«إِبْرَاهِيمَ» مَفْعُولٌ بِهِ.'),
  T7('78:40',['يَوْمَ','يَنْظُرُ','الْمَرْءُ','مَا','قَدَّمَتْ','يَدَاهُ'],[2,5],'Deux verbes, deux sujets. Touche <b>un des deux</b>.','فِي الْآيَةِ فِعْلَانِ وَفَاعِلَانِ. الْمِسْ أَحَدَهُمَا.','الْمَرْءُ regarde ; ses deux mains, يَدَا, ont préparé.','فَاعِلُ «يَنْظُرُ» الْمَرْءُ، وَفَاعِلُ «قَدَّمَتْ» يَدَا.'),
  T7('12:36',['وَدَخَلَ','مَعَهُ','السِّجْنَ','فَتَيَانِ'],3,...TAPQ,'Qui est entré ? Deux jeunes hommes. Duel : signe l’alif.','«فَتَيَانِ» مَرْفُوعٌ بِالْأَلِفِ.'),
  T7('99:2',['وَأَخْرَجَتِ','الْأَرْضُ','أَثْقَالَهَا'],1,...TAPQ,'La terre fait sortir ses fardeaux. Le ت du verbe annonçait un sujet féminin.','«الْأَرْضُ» فَاعِلٌ مَرْفُوعٌ بِالضَّمَّةِ.'),
  T7('30:4',['وَيَوْمَئِذٍ','يَفْرَحُ','الْمُؤْمِنُونَ'],2,...TAPQ,'Qui se réjouira ? Les croyants. Le verbe reste au singulier.','«الْمُؤْمِنُونَ» مَرْفُوعٌ بِالْوَاوِ.'),
  T7('111:1',['تَبَّتْ','يَدَا','أَبِي','لَهَبٍ','وَتَبَّ'],4,'Touche le verbe dont le sujet est <b>caché</b>.','الْمِسِ الْفِعْلَ الَّذِي فَاعِلُهُ <b>مُسْتَتِرٌ</b>.','وَتَبَّ : « et qu’il périsse », sujet caché هُوَ. Le sujet de تَبَّتْ est يَدَا.','فَاعِلُ «تَبَّ» مُسْتَتِرٌ، وَفَاعِلُ «تَبَّتْ» يَدَا.'),
  S7('2:251',`Quelle question mène au ${w7('الْفَاعِلُ')} de ${w7('وَقَتَلَ دَاوُودُ جَالُوتَ')} ?`,'أَيُّ سُؤَالٍ يَدُلُّ عَلَى الْفَاعِلِ فِي «وَقَتَلَ دَاوُودُ جَالُوتَ»؟',
    [['مَنِ الَّذِي قَتَلَ؟','qui a tué ?',''],['مَنِ الَّذِي قُتِلَ؟','qui a été tué ?',''],['مَتَى قَتَلَ؟','quand a-t-il tué ?','']],'On demande qui fait l’action, pas qui la subit.','نَسْأَلُ عَمَّنْ فَعَلَ الْفِعْلَ.'),
  S7('23:1',`Quelle est la formule de ${w7('الْمُؤْمِنُونَ')} dans ${w7('قَدْ أَفْلَحَ الْمُؤْمِنُونَ')} ?`,'مَا إِعْرَابُ «الْمُؤْمِنُونَ»؟',
    [[phrase(F('waw')),'',''],[phrase(F('damma')),'',''],[phrase(U('maf','nasb','ya')),'','']],'Pluriel masculin régulier : son رَفْعٌ se marque par le و.','جَمْعُ مُذَكَّرٍ سَالِمٌ يُرْفَعُ بِالْوَاوِ.'),
  S7('5:23',`Quelle est la formule de ${w7('رَجُلَانِ')} dans ${w7('قَالَ رَجُلَانِ')} ?`,'مَا إِعْرَابُ «رَجُلَانِ» فِي «قَالَ رَجُلَانِ»؟',
    [[phrase(F('alif')),'',''],[phrase(F('waw')),'',''],['فَاعِلٌ، مَجْرُورٌ، وَعَلَامَةُ جَرِّهِ الْكَسْرَةُ.','','']],'Duel : le رَفْعٌ se marque par l’alif. La kasra du ن ne compte pas.','مُثَنًّى يُرْفَعُ بِالْأَلِفِ.'),
  S7('87:14',`Quelle est la formule de ${w7('مَنْ')} dans ${w7('قَدْ أَفْلَحَ مَنْ تَزَكَّىٰ')} ?`,'مَا إِعْرَابُ «مَنْ» فِي «قَدْ أَفْلَحَ مَنْ تَزَكَّىٰ»؟',
    [[phrase(FM('suk')),'',''],['فَاعِلٌ، مَرْفُوعٌ، وَعَلَامَةُ رَفْعِهِ السُّكُونُ.','',''],['حَرْفٌ، مَبْنِيٌّ عَلَى السُّكُونِ، لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ.','','']],'مَنْ est un nom figé : on dit « en position de رَفْعٌ ». Le sukûn n’est jamais un signe du رَفْعٌ.','اسْمٌ مَوْصُولٌ مَبْنِيٌّ.'),
  S7('90:4',`Dans ${w7('خَلَقْنَا')}, quelle est la formule de ${w7('نَا')} ?`,'مَا إِعْرَابُ «نَا» فِي «خَلَقْنَا»؟',
    [[phrase(FP('suk')),'',''],[phrase(X('maf','nasb','suk')),'',''],['حَرْفٌ، مَبْنِيٌّ عَلَى السُّكُونِ، لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ.','','']],'« Nous avons créé » : نَا est un pronom, et c’est lui qui agit.','ضَمِيرٌ مُتَّصِلٌ فَاعِلٌ.'),
  S7('1:5',`Quel pronom est caché dans ${w7('نَعْبُدُ')} ?`,'مَا تَقْدِيرُ الْفَاعِلِ الْمُسْتَتِرِ فِي «نَعْبُدُ»؟',
    [['نَحْنُ','nous',''],['أَنَا','moi',''],['هُوَ','lui','']],'Le نَـ au début du مُضَارِعٌ indique « nous ».','تَدُلُّ عَلَيْهِ النُّونُ فِي أَوَّلِ الْفِعْلِ.'),
  S7('63:1',`Dans ${w7('جَاءَكَ الْمُنَافِقُونَ')}, le sujet est au pluriel. Que fait le verbe placé avant lui ?`,'الْفَاعِلُ «الْمُنَافِقُونَ» جَمْعٌ، فَكَيْفَ يَكُونُ الْفِعْلُ قَبْلَهُ؟',
    [['يَبْقَى مُفْرَدًا','il reste au singulier',''],['يُجْمَعُ','il se met au pluriel',''],['يُحْذَفُ','il disparaît','']],'Avec un nom visible pour sujet, le verbe reste au singulier : جَاءَ, pas جَاءُوا.','يَبْقَى مُفْرَدًا مَعَ الْفَاعِلِ الظَّاهِرِ.'),
  S7('12:94',`Dans ${w7('قَالَ أَبُوهُمْ')}, quel est le signe du ${w7('رَفْعٌ')} de ${w7('أَبُو')} ?`,'مَا عَلَامَةُ رَفْعِ «أَبُو» فِي «قَالَ أَبُوهُمْ»؟',
    [['الْوَاوُ','le و',''],['الضَّمَّةُ','la ḍamma',''],['الْأَلِفُ','l’alif','']],'أَبُو est un des cinq noms (leçon 5) : و au رَفْعٌ, alif au نَصْبٌ, ي au جَرٌّ.','مِنَ الْأَسْمَاءِ الْخَمْسَةِ، تُرْفَعُ بِالْوَاوِ.')
];
L7.ui.quiz = newQuiz(L7.Q.length);

/* ---------- 6. Fiche ---------- */
L7.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="card"><p style="margin:0">${T(`<b>${ar('الْفَاعِلُ')}</b> : le nom à qui on attribue le verbe actif placé avant lui. Il répond à « Qui a fait cela ? » et il est toujours au ${ar('رَفْعٌ')}.`,
    '<b>الْفَاعِلُ</b>: اسْمٌ مَرْفُوعٌ، تَقَدَّمَهُ فِعْلٌ مَبْنِيٌّ لِلْمَعْلُومِ نُسِبَ إِلَيْهِ. وَهُوَ جَوَابُ: مَنِ الَّذِي فَعَلَ؟')}</p></div>
  <div class="tbl-wrap" style="margin-top:12px"><table>
    <thead><tr><th>${T('Le sujet est…','الْفَاعِلُ')}</th><th>${T('Sa formule','إِعْرَابُهُ')}</th><th>${T('Dans le Coran','مِنَ الْقُرْآنِ')}</th></tr></thead>
    <tbody>
      ${[['raf','مُفْرَدٌ','un singulier','فَاعِلٌ، مَرْفُوعٌ، وَعَلَامَةُ رَفْعِهِ الضَّمَّةُ',['وَانْشَقَّ الْقَمَرُ','54:1']],
         ['raf','مُثَنًّى','un duel','فَاعِلٌ، مَرْفُوعٌ، وَعَلَامَةُ رَفْعِهِ الْأَلِفُ',['قَالَ رَجُلَانِ','5:23']],
         ['raf','جَمْعُ مُذَكَّرٍ سَالِمٌ','un pluriel régulier','فَاعِلٌ، مَرْفُوعٌ، وَعَلَامَةُ رَفْعِهِ الْوَاوُ',['أَفْلَحَ الْمُؤْمِنُونَ','23:1']],
         ['raf','اسْمٌ مَبْنِيٌّ','un nom figé','فَاعِلٌ، فِي مَحَلِّ رَفْعٍ، مَبْنِيٌّ عَلَى …',['قَدْ أَفْلَحَ مَنْ تَزَكَّىٰ','87:14']],
         ['mar','ضَمِيرٌ مُتَّصِلٌ','un pronom collé','فَاعِلٌ، فِي مَحَلِّ رَفْعٍ، مَبْنِيٌّ عَلَى …',['خَلَقْنَا الْإِنْسَانَ','90:4']],
         ['mab','ضَمِيرٌ مُسْتَتِرٌ','un pronom caché','ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ» أَوْ «نَحْنُ» …',['إِيَّاكَ نَعْبُدُ','1:5']]]
        .map(r=>`<tr class="${r[0]}"><td class="fam">${ar(r[1])}${T(`<small>${r[2]}</small>`,'')}</td><td>${ar(r[3])}</td><td>${ar(r[4][0])}<small>${AN(r[4][1])}</small></td></tr>`).join('')}
    </tbody>
  </table></div>
  <div class="note">${T(`Trois pièges. <b>1.</b> Un nom avant le verbe n’est pas son ${ar('فَاعِلٌ')}. <b>2.</b> Le mot juste après le verbe peut être un complément : regarde sa voyelle. <b>3.</b> Devant un nom visible, le verbe reste au singulier.`,
                         'اِنْتَبِهْ: <b>١.</b> الِاسْمُ قَبْلَ الْفِعْلِ لَيْسَ فَاعِلًا لَهُ. <b>٢.</b> قَدْ يَتَقَدَّمُ الْمَفْعُولُ بِهِ عَلَى الْفَاعِلِ. <b>٣.</b> يَبْقَى الْفِعْلُ مُفْرَدًا مَعَ الْفَاعِلِ الظَّاهِرِ.')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Trouve le verbe, demande « qui a fait cela ? », cherche un nom, puis un pronom collé, puis un pronom caché, et mets-le au رَفْعٌ.',
        'حَدِّدِ الْفِعْلَ، وَاسْأَلْ: مَنِ الَّذِي فَعَلَ؟ فَالْجَوَابُ هُوَ الْفَاعِلُ، وَهُوَ مَرْفُوعٌ.')}
  </div>
  ${finishBlock(L7)}
  ${nextBlock(7)}`;

registerLesson(L7);
})();
