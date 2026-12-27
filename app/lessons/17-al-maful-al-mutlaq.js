/* lessons/17-al-maful-al-mutlaq.js
   Leçon 17 — الْمَفْعُولُ الْمُطْلَقُ (livre p. 25 · PDF p. 43, milieu)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre donne : la définition (le مَصْدَرٌ au نَصْبٌ après son verbe), le مَصْدَرٌ comme troisième forme du verbe,
   et trois services : la sorte, le nombre, le renforcement.
   Les moules du مَصْدَرٌ, les indices de chaque service, les remplaçants, le verbe absent et les sosies sont des ajouts. */
(function(){
const L17 = { id:'l17', idx:16, title:{fr:'L’écho du verbe', ar:'الْمَفْعُولُ الْمُطْلَقُ'}, titleAr:'الْمَفْعُولُ الْمُطْلَقُ',
  labName:{fr:'L’écho', ar:'صَدَى الْفِعْلِ'},
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{m:0, k:0, w:0, n:0, bad:null, sk:{}, st:{}, x:0, la:{}} } };
const {Q, U, X, phrase, line, CARDS} = IRAB;

/* Raccourcis. V verbe ; FX son sujet (pronom) ; MU, MX son complément (nom déclinable, mot figé) ;
   PM le مَفْعُولٌ مُطْلَقٌ (toujours un nom déclinable) ; O : tout autre mot ; H : particule. */
const as = (c, o) => Object.assign({}, o, {c});
const V = o => as('fiil', o);
const FX = b => as('fail', X('fail','raf',b)), FU = g => as('fail', U('fail','raf',g));
const MU = g => as('mafb', U('maf','nasb',g)), MX = b => as('mafb', X('maf','nasb',b));
const PM = g => as('mtl', U('mtl','nasb',g));
const O = o => as('reste', o), H = b => O(Q('harf', b));
const NT = (s, g) => O(U('nat',s,g));
const MJ = g => O(U('majr','jarr',g)), PR = b => O(X('pron','jarr',b));
const MDF = g => O(U('mdf','jarr',g)), MDX = b => O(X('mdf','jarr',b));

/* ---------- 1. Carte ---------- */
L17.schema = {
  h1:{fr:'La carte : l’écho du verbe', ar:'الْخَرِيطَةُ: الْمَفْعُولُ الْمُطْلَقُ'},
  prof:{fr:'Voici le dernier des cinq مَفَاعِيلُ. Il ne dit ni qui, ni quand, ni pourquoi : il reprend le verbe lui-même, sous forme de nom.',
        ar:'هَذَا آخِرُ الْمَفَاعِيلِ الْخَمْسَةِ. وَهُوَ <b>مَصْدَرٌ</b> يُؤْخَذُ مِنَ الْفِعْلِ نَفْسِهِ وَيَأْتِي بَعْدَهُ مَنْصُوبًا.'}
};
L17.tree = N('الْمَفْعُولُ الْمُطْلَقُ','l’écho du verbe','nasb',I('Le nom d’action tiré du verbe, placé après lui, au نَصْبٌ.','مَصْدَرٌ مَنْصُوبٌ يَأْتِي بَعْدَ فِعْلِهِ.'),null,[
  N('الْمَصْدَرُ','le nom de l’action','fiil',I('La troisième forme du verbe : passé, présent, puis le nom. Il nomme l’action sans dire quand.','هُوَ الصُّورَةُ الثَّالِثَةُ لِلْفِعْلِ بَعْدَ الْمَاضِي وَالْمُضَارِعِ، وَيَدُلُّ عَلَى الْحَدَثِ بِلَا زَمَنٍ.'),null,[
    N('كَلَّمَ، يُكَلِّمُ','parler',null,I('Troisième forme : تَكْلِيم, « le fait de parler ».','وَالْمَصْدَرُ: تَكْلِيمٌ.'),[['تَكْلِيمًا','4:164']]),
    N('فَتَحَ، يَفْتَحُ','ouvrir, donner la victoire',null,I('Troisième forme : فَتْح.','وَالْمَصْدَرُ: فَتْحٌ.'),[['فَتْحًا','48:1']])
  ]),
  N('فَوَائِدُهُ','ses trois services','zah',I('Pourquoi répéter le verbe ? Pour l’une de ces trois raisons.','يُؤْتَى بِهِ لِوَاحِدَةٍ مِنْ ثَلَاثِ فَوَائِدَ.'),null,[
    N('التَّوْكِيدُ','renforcer','harf',I('Le nom est seul, sans rien qui le décrive : il insiste.','يَكُونُ وَحْدَهُ، بِلَا وَصْفٍ وَلَا إِضَافَةٍ.'),[['وَسَلِّمُوا تَسْلِيمًا','33:56'],['شَقَقْنَا الْأَرْضَ شَقًّا','80:26']]),
    N('بَيَانُ النَّوْعِ','dire de quelle sorte','nak',I('Un mot le décrit ou le complète : on sait comment l’action s’est faite.','يَكُونُ مَوْصُوفًا أَوْ مُضَافًا.'),[['صَبْرًا جَمِيلًا','70:5'],['أَخْذَ عَزِيزٍ مُقْتَدِرٍ','54:42']]),
    N('بَيَانُ الْعَدَدِ','dire combien de fois','mar',I('Une fois, deux fois… Le nom porte souvent un ـَة : « un coup ».','مَرَّةً أَوْ مَرَّتَيْنِ أَوْ أَكْثَرَ.'),[['دَكَّةً وَاحِدَةً','69:14'],['مَيْلَةً وَاحِدَةً','4:102']])
  ]),
  N('حُكْمُهُ: النَّصْبُ','son état : le نَصْبٌ','nasb',I('Le signe est presque toujours la fatḥa. Au duel, c’est le ي.','وَعَلَامَتُهُ الْفَتْحَةُ غَالِبًا، وَالْيَاءُ فِي الْمُثَنَّى.'),[['تَرْتِيلًا','73:4'],['كَرَّتَيْنِ','67:4']]),
  N('مَا يَنُوبُ عَنْهُ','ses remplaçants','muq',I('Un autre mot peut prendre sa place, et son نَصْبٌ. Complément au livre.','قَدْ يَنُوبُ عَنِ الْمَصْدَرِ لَفْظٌ آخَرُ فَيُنْصَبُ. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.'),null,[
    N('كُلُّ','« tout », suivi du nom d’action',null,null,[['كُلَّ الْمَيْلِ','4:129']]),
    N('الْمُشَارِكُ فِي الْأَصْلِ','un cousin, de même racine',null,null,[['أَنْبَتَكُمْ … نَبَاتًا','71:17']]),
    N('الْعَدَدُ','un mot qui compte',null,null,[['كَرَّتَيْنِ','67:4']])
  ]),
  N('حَذْفُ فِعْلِهِ','quand le verbe manque','oth',I('Le verbe peut être sous-entendu : سُبْحَانَ اللَّهِ. Complément au livre.','قَدْ يُحْذَفُ الْفِعْلُ وَيَبْقَى الْمَصْدَرُ مَنْصُوبًا. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.'),[['فَسُبْحَانَ اللَّهِ','30:17']])
]);

/* ---------- 2. Le prof ---------- */
/* Phrase animée : [[mots, 'S:V', couleur, étiquette], …] ; la référence vient du premier groupe */
const SENT = (ws, tr) => `<div class="sentence" lang="ar" dir="rtl">${ws.map((w,i)=>`<span class="w ${w[2]}" style="--i:${i}"><span class="w-ar">${w[0]}</span><span class="w-tag">${w[3]}</span></span>`).join('')}</div>
  <p class="trans">${T(`« ${tr} » `,'')}${refTag(ws[0][1])}</p>`;
/* Fiche d'exemple : [couleur, [texte, 'S:V'], étiquette arabe, {fr, ar}] */
const ROWS = rows => `<div class="glue">${rows.map((r,i)=>`<div class="card ${r[0]}" style="padding:10px 14px;border-inline-start:4px solid var(--c)">
    <div class="glue-row" style="border:0;padding:0;justify-content:space-between;background:none"><span class="glue-whole" style="--i:${i}">${r[1][0]}</span><span class="chip">${ar(r[2])}</span></div>
    <p class="small" style="margin:4px 0 0">${L(r[3])} ${refTag(r[1][1])}</p></div>`).join('')}</div>`;
/* Mots rangés dans une grille de trois colonnes : [mot, sens] */
const GRID = (cells, col) => `<div class="where ${col}">${cells.map((c,i)=>`<span style="--i:${i}"><b lang="ar">${c[0]}</b>${T(`<small>${c[1]}</small>`,'')}</span>`).join('')}</div>`;
/* Le verbe, une flèche, son écho : [[mot, 'S:V'], couleur, sens fr, sens ar] de chaque côté */
const STEP = (a, b) => { const box = x => `<div class="${x[1]}"><span lang="ar"><b>${x[0][0]}</b></span><small${T('',' dir="rtl"')}>${T(x[2],x[3])}</small></div>`;
  return `<div class="voix" style="margin-bottom:12px"><div class="vx" style="--i:0">${box(a)}<i aria-hidden="true">←</i>${box(b)}</div></div>`; };
const FN = 'فِعْلٌ وَفَاعِلٌ', FO = 'فِعْلٌ', FA = 'فَاعِلٌ', MA = 'مَفْعُولٌ بِهِ', MT = 'مَفْعُولٌ مُطْلَقٌ', MI = 'مُضَافٌ إِلَيْهِ', NA = 'نَعْتٌ';
L17.prof = [
  () => `${K2()}
    <h1>${T('Le verbe et son écho','الْفِعْلُ وَصَدَاهُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('En français, on dit « dormir un bon somme » ou « vivre sa vie » : le nom reprend le verbe. C’est rare chez nous. En arabe, c’est courant, et très beau dans le Coran.','قَدْ يَأْتِي بَعْدَ الْفِعْلِ اسْمٌ مِنْ لَفْظِهِ، كَأَنَّهُ صَدًى لَهُ. وَهُوَ كَثِيرٌ فِي الْقُرْآنِ.')}</p>
    </div>
    ${SENT([['وَكَلَّمَ','4:164','fiil',FO],['اللَّهُ','4:164','raf',FA],['مُوسَىٰ','4:164','nasb',MA],['تَكْلِيمًا','4:164','far',MT]],'Et Allah parla à Moïse, de vive parole.')}
    ${STEP([['كَلَّمَ','4:164'],'fiil','il parla','الْفِعْلُ'],[['تَكْلِيمًا','4:164'],'far','le fait de parler','الْمَصْدَرُ'])}
    <div class="card"><p style="margin:0">${T(`Les mêmes lettres, ${ar('ك ل م')}, sonnent deux fois. Le second mot est le <b>${ar('مَفْعُولٌ مُطْلَقٌ')}</b> : <b>le nom de l’action, au ${ar('نَصْبٌ')}, après son propre verbe</b>. ${ar('مُطْلَقٌ')} veut dire « libre » : les quatre autres ont une attache (${ar('بِهِ')}, ${ar('فِيهِ')}, ${ar('لَهُ')}, ${ar('مَعَهُ')}), lui n’en a aucune.`,'تَكَرَّرَتِ الْحُرُوفُ «ك ل م» فِي الْكَلِمَتَيْنِ. فَالثَّانِيَةُ <b>مَفْعُولٌ مُطْلَقٌ</b>، وَهُوَ <b>مَصْدَرٌ مَنْصُوبٌ بَعْدَ فِعْلِهِ</b>. وَسُمِّيَ مُطْلَقًا لِأَنَّهُ لَمْ يُقَيَّدْ بِحَرْفٍ، بِخِلَافِ الْمَفْعُولِ بِهِ وَفِيهِ وَلَهُ وَمَعَهُ.')}</p></div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Le مَصْدَرٌ, troisième forme du verbe','الْمَصْدَرُ: الصُّورَةُ الثَّالِثَةُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Pour trouver l’écho, récite le verbe en trois temps : il a fait, il fait, <b>le fait de</b> faire. Le troisième mot est le مَصْدَرٌ.','صَرِّفِ الْفِعْلَ ثَلَاثَ مَرَّاتٍ: الْمَاضِي، ثُمَّ الْمُضَارِعُ، ثُمَّ <b>الْمَصْدَرُ</b>.')}</p>
    </div>
    <div class="naw">${[['صَبَرَ','يَصْبِرُ','صَبْرًا'],['فَتَحَ','يَفْتَحُ','فَتْحًا'],['رَتَّلَ','يُرَتِّلُ','تَرْتِيلًا'],['أَسَرَّ','يُسِرُّ','إِسْرَارًا'],['اسْتَكْبَرَ','يَسْتَكْبِرُ','اسْتِكْبَارًا']].map(r=>`<div dir="rtl">${ar(r[0])}${ar(r[1])}<span class="chip far">${ar(r[2])}</span></div>`).join('')}</div>
    <p class="small muted">${T('Patienter, ouvrir, réciter posément, confier en secret, s’enfler d’orgueil.','الْمَاضِي، فَالْمُضَارِعُ، فَالْمَصْدَرُ.')}</p>
    <div class="card"><p style="margin:0 0 8px">${T('<b>Verbe de trois lettres</b> : la troisième forme s’apprend avec le verbe, comme un mot de vocabulaire.','<b>الْفِعْلُ الثُّلَاثِيُّ</b>: مَصْدَرُهُ يُحْفَظُ مَعَهُ.')}</p>
      <p style="margin:0">${T(`<b>Verbe plus long</b> : elle suit le plus souvent un moule.<br>${ar('فَعَّلَ')} donne ${ar('تَفْعِيل')}<br>${ar('أَفْعَلَ')} donne ${ar('إِفْعَال')}<br>${ar('اسْتَفْعَلَ')} donne ${ar('اسْتِفْعَال')}`,'<b>مَا زَادَ عَلَى الثَّلَاثَةِ</b>: لَهُ أَوْزَانٌ مَعْرُوفَةٌ، مِثْلُ: فَعَّلَ تَفْعِيلًا، وَأَفْعَلَ إِفْعَالًا، وَاسْتَفْعَلَ اسْتِفْعَالًا.')}</p></div>
    <div class="note">${T('Les moules complètent le livre. Pas besoin de tout retenir : reconnais d’abord les mêmes lettres.','وَهَذِهِ الْأَوْزَانُ زِيَادَةٌ عَلَى الْكِتَابِ. وَيَكْفِيكَ الْآنَ أَنْ تَعْرِفَ الْحُرُوفَ الْأَصْلِيَّةَ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Premier service : renforcer','الْفَائِدَةُ الْأُولَى: التَّوْكِيدُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Le nom est seul. Il n’ajoute aucun détail : il appuie. En français : « vraiment », « bel et bien », « à fond ».','يَأْتِي الْمَصْدَرُ وَحْدَهُ، فَيُقَوِّي مَعْنَى الْفِعْلِ وَلَا يَزِيدُ وَصْفًا.')}</p>
    </div>
    ${ROWS([['harf',['صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا','33:56'],'تَوْكِيدٌ',{fr:'« … priez sur lui et saluez-le de tout votre salut. »',ar:'سَلَّمَ، يُسَلِّمُ، تَسْلِيمًا.'}],
            ['harf',['وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا','73:4'],'تَوْكِيدٌ',{fr:'« … et récite le Coran posément, avec soin. »',ar:'رَتَّلَ، يُرَتِّلُ، تَرْتِيلًا.'}],
            ['harf',['ثُمَّ شَقَقْنَا الْأَرْضَ شَقًّا','80:26'],'تَوْكِيدٌ',{fr:'« Puis Nous avons fendu la terre, profondément. »',ar:'شَقَّ، يَشُقُّ، شَقًّا.'}],
            ['harf',['وَاسْتَكْبَرُوا اسْتِكْبَارًا','71:7'],'تَوْكِيدٌ',{fr:'« … et ils se sont enflés d’un grand orgueil. »',ar:'اسْتَكْبَرَ، يَسْتَكْبِرُ، اسْتِكْبَارًا.'}]])}
    <div class="note">${T('Récite ces versets à voix haute. Tu entends l’écho avant même d’analyser.','اِقْرَأْ هَذِهِ الْآيَاتِ بِصَوْتٍ مَسْمُوعٍ، تَسْمَعْ تَكْرَارَ الْحُرُوفِ قَبْلَ أَنْ تُعْرِبَ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Deuxième service : la sorte','الْفَائِدَةُ الثَّانِيَةُ: بَيَانُ النَّوْعِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Patiente… <b>de quelle patience</b> ? Cette fois, un mot vient après le nom et répond.','اِصْبِرْ... <b>أَيَّ صَبْرٍ؟</b> هُنَا يَأْتِي بَعْدَ الْمَصْدَرِ مَا يُبَيِّنُ نَوْعَهُ.')}</p>
    </div>
    <p class="step-label">${T('1. Un adjectif le décrit','١. مَصْدَرٌ مَوْصُوفٌ')}</p>
    ${SENT([['فَاصْبِرْ','70:5','fiil',FO],['صَبْرًا','70:5','far',MT],['جَمِيلًا','70:5','nak',NA]],'Patiente donc d’une belle patience.')}
    <p class="step-label">${T('2. Un autre nom le complète, au جَرٌّ','٢. مَصْدَرٌ مُضَافٌ')}</p>
    ${SENT([['فَأَخَذْنَاهُمْ','54:42','fiil','فِعْلٌ وَفَاعِلٌ وَمَفْعُولٌ بِهِ'],['أَخْذَ','54:42','far',MT],['عَزِيزٍ','54:42','jarr',MI],['مُقْتَدِرٍ','54:42','oth',NA]],'Nous les avons donc saisis comme saisit un Puissant, un Tout-Capable.')}
    ${CARDS([['صَبْرًا','70:5',PM('fatha')],['أَخْذَ','54:42',PM('fatha')],['عَزِيزٍ','54:42',MDF('kasra')]])}
    <div class="note">${T(`Complété par un autre nom, il perd son tanwîn : ${ar('أَخْذَ')}, pas ${ar('أَخْذًا')}. C’est la règle que tu connais depuis ${ar('خَشْيَةَ إِمْلَاقٍ')}. Les deux indices de cet écran complètent le livre.`,'وَإِذَا أُضِيفَ الْمَصْدَرُ حُذِفَ تَنْوِينُهُ: «أَخْذَ عَزِيزٍ». وَهَاتَانِ الْعَلَامَتَانِ زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Troisième service : le nombre','الْفَائِدَةُ الثَّالِثَةُ: بَيَانُ الْعَدَدِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Combien de fois ? Ajoute ـَة au nom d’action : « le fait de frapper » devient « <b>un</b> coup ». Et ce coup-là se compte.','<b>كَمْ مَرَّةً؟</b> إِذَا زِيدَتِ التَّاءُ الْمَرْبُوطَةُ فِي مَصْدَرِ الثُّلَاثِيِّ دَلَّ عَلَى الْمَرَّةِ الْوَاحِدَةِ.')}</p>
    </div>
    ${ROWS([['mar',['فَدُكَّتَا دَكَّةً وَاحِدَةً','69:14'],'مَرَّةٌ',{fr:'« … (la terre et les montagnes) seront pulvérisées d’un seul coup. »',ar:'دَكَّةٌ: مَرَّةٌ وَاحِدَةٌ مِنَ الدَّكِّ.'}],
            ['mar',['فَيَمِيلُونَ عَلَيْكُمْ مَيْلَةً وَاحِدَةً','4:102'],'مَرَّةٌ',{fr:'« … et qu’ils fondent alors sur vous d’un seul élan. »',ar:'مَيْلَةٌ: مَرَّةٌ وَاحِدَةٌ مِنَ الْمَيْلِ.'}],
            ['mar',['سَجَدْتُ سَجْدَتَيْنِ',null],'مَرَّتَانِ',{fr:'« J’ai fait deux prosternations. » Au duel, le signe du نَصْبٌ est le ي.',ar:'مُثَنًّى، وَعَلَامَةُ نَصْبِهِ الْيَاءُ.'}]])}
    ${CARDS([['دَكَّةً','69:14',PM('fatha')],['سَجْدَتَيْنِ',null,PM('ya')]])}
    <div class="note">${T(`${ar('وَاحِدَةً')} est un adjectif, comme ${ar('جَمِيلًا')}. Mais il compte au lieu de décrire : le service est donc le nombre. Le ${ar('ـَة')} de « une fois » complète le livre.`,'«وَاحِدَةً» نَعْتٌ، وَلَكِنَّهُ يَدُلُّ عَلَى الْعَدَدِ لَا عَلَى النَّوْعِ. وَالْكَلَامُ عَلَى تَاءِ الْمَرَّةِ زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Quand un autre mot prend sa place','مَا يَنُوبُ عَنِ الْمَصْدَرِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Parfois, l’écho n’est pas exact. Un autre mot tient la place du مَصْدَرٌ, et prend son نَصْبٌ.','قَدْ لَا يَأْتِي الْمَصْدَرُ نَفْسُهُ، بَلْ يَنُوبُ عَنْهُ لَفْظٌ آخَرُ فَيَأْخُذُ حُكْمَهُ.')}</p>
    </div>
    ${ROWS([['muq',['وَاللَّهُ أَنْبَتَكُمْ مِنَ الْأَرْضِ نَبَاتًا','71:17'],'مِنْ أَصْلِهِ',{fr:'« Et Allah vous a fait pousser de la terre, comme des plantes. » La troisième forme de أَنْبَتَ est إِنْبَات. Le verset emploie son cousin نَبَات, de même racine.',ar:'مَصْدَرُ «أَنْبَتَ» هُوَ «إِنْبَاتٌ»، وَ«نَبَاتٌ» يُشَارِكُهُ فِي الْأَصْلِ.'}],
            ['muq',['فَلَا تَمِيلُوا كُلَّ الْمَيْلِ','4:129'],'كُلُّ',{fr:'« Ne penchez donc pas tout à fait (d’un côté). » كُلَّ prend le نَصْبٌ, et le nom d’action passe au جَرٌّ.',ar:'«كُلَّ» مَنْصُوبٌ، وَالْمَصْدَرُ بَعْدَهُ مُضَافٌ إِلَيْهِ.'}],
            ['muq',['ثُمَّ ارْجِعِ الْبَصَرَ كَرَّتَيْنِ','67:4'],'عَدَدٌ',{fr:'« Puis ramène le regard, par deux fois. » كَرَّة, « une reprise », ne vient pas de رَجَعَ, mais dit combien de fois.',ar:'لَيْسَ مِنْ لَفْظِ «رَجَعَ»، وَلَكِنَّهُ يُبَيِّنُ الْعَدَدَ.'}]])}
    <div class="note">${T(`Beaucoup de professeurs disent alors ${ar('نَائِبٌ عَنِ الْمَفْعُولِ الْمُطْلَقِ')}, « remplaçant du ${ar('مَفْعُولٌ مُطْلَقٌ')} ». L’app garde le nom court ; les deux sont justes. En 67:4, on compte deux fois, mais beaucoup comprennent « encore et encore ». Cet écran complète le livre.`,'وَيَقُولُ كَثِيرٌ مِنَ الْمُعْرِبِينَ: «نَائِبٌ عَنِ الْمَفْعُولِ الْمُطْلَقِ»، وَكِلَا التَّعْبِيرَيْنِ صَحِيحٌ. وَقِيلَ: إِنَّ التَّثْنِيَةَ فِي «كَرَّتَيْنِ» لِلتَّكْثِيرِ. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('L’écho sans la voix','مَصْدَرٌ حُذِفَ فِعْلُهُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Tu dis chaque jour سُبْحَانَ اللَّهِ. Où est le verbe ? Il est sous-entendu. Il ne reste que son écho, au نَصْبٌ.','تَقُولُ كُلَّ يَوْمٍ: سُبْحَانَ اللَّهِ. فَأَيْنَ الْفِعْلُ؟ هُوَ مَحْذُوفٌ، وَبَقِيَ مَا يَدُلُّ عَلَيْهِ مَنْصُوبًا.')}</p>
    </div>
    ${SENT([['فَسُبْحَانَ','30:17','far',MT],['اللَّهِ','30:17','jarr',MI]],'Gloire donc à Allah…')}
    ${CARDS([['سُبْحَانَ','30:17',PM('fatha')],['اللَّهِ','30:17',MDF('kasra')]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`Comprends : « je glorifie Allah de toute Sa gloire ». Voilà pourquoi on dit ${ar('سُبْحَانَ')} avec une fatḥa, et ${ar('اللَّهِ')} avec une kasra.`,'وَالتَّقْدِيرُ: أُسَبِّحُ اللَّهَ تَسْبِيحًا، ثُمَّ حُذِفَ الْفِعْلُ وَنَابَ «سُبْحَانَ» عَنِ الْمَصْدَرِ. فَلِذَلِكَ نُصِبَ «سُبْحَانَ»، وَجُرَّ لَفْظُ الْجَلَالَةِ بِالْإِضَافَةِ.')}</p></div>
    <p class="step-label">${T('Souviens-toi de la leçon 15','تَذْكِيرٌ بِالدَّرْسِ الْخَامِسَ عَشَرَ')}</p>
    ${ROWS([['zah',['وَلْيَبْكُوا كَثِيرًا جَزَاءً','9:82'],'مَفْعُولٌ لَهُ',{fr:'<b>Pourquoi</b> pleurer ? En rétribution.',ar:'<b>لِمَاذَا</b>؟ لِلْجَزَاءِ.'}],
            ['far',['وَلْيَبْكُوا كَثِيرًا جَزَاءً','9:82'],'مَفْعُولٌ مُطْلَقٌ',{fr:'Ou bien l’écho d’un verbe sous-entendu : « ils seront rétribués d’une <b>rétribution</b> ».',ar:'أَوْ مَصْدَرٌ لِفِعْلٍ مَحْذُوفٍ، وَالتَّقْدِيرُ: يُجْزَوْنَ جَزَاءً.'}]])}
    <div class="note">${T('Tu comprends maintenant d’où venait la seconde analyse. Les deux sont admises, et le mot reste au نَصْبٌ. Cet écran complète le livre.','وَالْإِعْرَابَانِ جَائِزَانِ، وَالِاسْمُ مَنْصُوبٌ فِيهِمَا. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Les sosies, puis la méthode','الْأَشْبَاهُ وَالطَّرِيقَةُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Un nom d’action n’est pas toujours un écho. Il lui faut <b>son</b> verbe devant lui, et le نَصْبٌ.','لَيْسَ كُلُّ مَصْدَرٍ مَفْعُولًا مُطْلَقًا، بَلْ لَا بُدَّ مِنْ فِعْلِهِ قَبْلَهُ وَمِنَ النَّصْبِ.')}</p>
    </div>
    ${ROWS([['far',['فَسَوْفَ يُحَاسَبُ حِسَابًا يَسِيرًا','84:8'],'مَفْعُولٌ مُطْلَقٌ',{fr:'« … il sera jugé d’un jugement facile. » حَاسَبَ, puis حِسَابًا : l’écho est là.',ar:'سَبَقَهُ فِعْلُهُ «يُحَاسَبُ».'}],
            ['nasb',['لَا يَرْجُونَ حِسَابًا','78:27'],'مَفْعُولٌ بِهِ',{fr:'« … ils ne s’attendaient à aucun compte. » Le verbe est « s’attendre » : s’attendre à <b>quoi</b> ?',ar:'الْفِعْلُ «يَرْجُونَ» لَيْسَ مِنْ لَفْظِهِ، فَالْحِسَابُ هُوَ الْمَرْجُوُّ.'}],
            ['raf',['نُفِخَ فِي الصُّورِ نَفْخَةٌ وَاحِدَةٌ','69:13'],'نَائِبُ فَاعِلٍ',{fr:'« … on soufflera dans la Trompe un seul souffle. » L’écho est là, mais au رَفْعٌ : il remplace le sujet (leçon 8).',ar:'هُوَ مِنْ لَفْظِ الْفِعْلِ، وَلَكِنَّهُ مَرْفُوعٌ لِأَنَّهُ نَائِبُ فَاعِلٍ.'}]])}
    <div class="card" style="margin-top:12px">
      <p style="margin:0 0 8px">${T('<b>1. Quel est le verbe ?</b> Récite ses trois formes.','<b>١. مَا الْفِعْلُ؟</b> صَرِّفْهُ حَتَّى تَصِلَ إِلَى مَصْدَرِهِ.')}</p>
      <p style="margin:0 0 8px">${T(`<b>2. La troisième est-elle dans la phrase, au ${ar('نَصْبٌ')} ?</b> C’est le ${ar('مَفْعُولٌ مُطْلَقٌ')}.`,'<b>٢. أَفِي الْجُمْلَةِ مَصْدَرُهُ مَنْصُوبًا؟</b> فَهُوَ مَفْعُولٌ مُطْلَقٌ.')}</p>
      <p style="margin:0">${T(`<b>3. Que vient-il faire ?</b> Rien après lui : il renforce. Un mot le décrit ou le complète : la sorte. Il compte : le nombre.`,'<b>٣. مَا فَائِدَتُهُ؟</b> إِنْ كَانَ وَحْدَهُ فَلِلتَّوْكِيدِ، وَإِنْ وُصِفَ أَوْ أُضِيفَ فَلِلنَّوْعِ، وَإِنْ دَلَّ عَلَى مَرَّةٍ أَوْ أَكْثَرَ فَلِلْعَدَدِ.')}</p>
    </div>
    <p class="step-label">${T('Tu connais maintenant les cinq مَفَاعِيلُ','عَرَفْتَ الْآنَ الْمَفَاعِيلَ الْخَمْسَةَ')}</p>
    <div class="naw">${[['nasb','بِهِ','Qui ? Quoi ?','مَنْ؟ مَاذَا؟'],['nak','فِيهِ','Quand ? Où ?','مَتَى؟ أَيْنَ؟'],['zah','لَهُ','Pourquoi ?','لِمَاذَا؟'],['muq','مَعَهُ','Avec qui ? Avec quoi ?','مَعَ مَنْ؟ مَعَ مَاذَا؟'],['far','الْمُطْلَقُ','Le verbe, en écho','مَصْدَرُ الْفِعْلِ نَفْسِهِ']].map(r=>`<div style="grid-template-columns:1fr 1.3fr"><span class="chip ${r[0]}">${ar('الْمَفْعُولُ '+r[1])}</span><span class="small">${T(r[2],r[3])}</span></div>`).join('')}</div>${REPLAY()}`
];

/* ---------- 3. Laboratoire ----------
   Atelier 1, la troisième forme : f = [passé, présent] ; o = [mot, sens fr], le مَصْدَرٌ en premier (makeOrder change sa place) ; z = le verset où il sert, n = sa place.
   Atelier 2, trois touches : v = place du verbe ; z = place du مَفْعُولٌ مُطْلَقٌ ; s = son service.
   Atelier 3 (duoOrder place le مَفْعُولٌ مُطْلَقٌ en bas une fois sur deux) : le même nom dans deux passages. z = passage où il fait écho à son verbe, o = l'autre passage (n : place du mot), r = son rôle dans l'autre. */
const mk = (f, w, sens, z, fr) => ({f, o:w.map((x,i)=>[x, sens[i]]), z, fr});
const MAKE = [
  mk(['كَلَّمَ','يُكَلِّمُ'], ['تَكْلِيمًا','مُكَلِّمًا','مُكَلَّمًا'], ['le fait de parler','celui qui parle','celui à qui l’on parle'], {k:'tap', ref:'4:164', words:['وَكَلَّمَ','اللَّهُ','مُوسَىٰ','تَكْلِيمًا'], n:3}, '« Et Allah parla à Moïse, de vive parole. » Le moule est فَعَّلَ, تَفْعِيل.'),
  mk(['صَبَرَ','يَصْبِرُ'], ['صَبْرًا','صَابِرًا','صَبُورًا'], ['le fait de patienter','celui qui patiente','celui qui patiente beaucoup'], {k:'tap', ref:'70:5', words:['فَاصْبِرْ','صَبْرًا','جَمِيلًا'], n:1}, '« Patiente donc d’une belle patience. » Ici le verbe est à l’impératif : l’écho reste le même.'),
  mk(['فَتَحَ','يَفْتَحُ'], ['فَتْحًا','فَاتِحًا','مَفْتُوحًا'], ['le fait d’ouvrir, la victoire','celui qui ouvre','ce qui est ouvert'], {k:'tap', ref:'48:1', words:['إِنَّا','فَتَحْنَا','لَكَ','فَتْحًا','مُبِينًا'], n:3}, '« Nous t’avons accordé une victoire éclatante. »'),
  mk(['رَتَّلَ','يُرَتِّلُ'], ['تَرْتِيلًا','مُرَتِّلًا','مُرَتَّلًا'], ['le fait de réciter posément','celui qui récite','ce qui est récité'], {k:'tap', ref:'73:4', words:['وَرَتِّلِ','الْقُرْآنَ','تَرْتِيلًا'], n:2}, '« Et récite le Coran posément, avec soin. » Encore le moule تَفْعِيل.'),
  mk(['شَقَّ','يَشُقُّ'], ['شَقًّا','شَاقًّا','مَشْقُوقًا'], ['le fait de fendre','celui qui fend','ce qui est fendu'], {k:'tap', ref:'80:26', words:['ثُمَّ','شَقَقْنَا','الْأَرْضَ','شَقًّا'], n:3}, '« Puis Nous avons fendu la terre, profondément. »'),
  mk(['أَخَذَ','يَأْخُذُ'], ['أَخْذًا','آخِذًا','مَأْخُوذًا'], ['le fait de saisir','celui qui saisit','celui qui est saisi'], {k:'tap', ref:'73:16', words:['فَأَخَذْنَاهُ','أَخْذًا','وَبِيلًا'], n:1}, '« Nous l’avons donc saisi d’une saisie rude. »'),
  mk(['حَاسَبَ','يُحَاسِبُ'], ['حِسَابًا','مُحَاسِبًا','مُحَاسَبًا'], ['le fait de juger, de demander des comptes','celui qui demande des comptes','celui qui rend des comptes'], {k:'tap', ref:'84:8', words:['فَسَوْفَ','يُحَاسَبُ','حِسَابًا','يَسِيرًا'], n:2}, '« Il sera jugé d’un jugement facile. » Dans le verset, le verbe est au passif : l’écho ne change pas.'),
  mk(['أَسَرَّ','يُسِرُّ'], ['إِسْرَارًا','مُسِرًّا','مُسَرًّا'], ['le fait de confier en secret','celui qui confie en secret','ce qui est confié en secret'], {k:'tap', ref:'71:9', words:['وَأَسْرَرْتُ','لَهُمْ','إِسْرَارًا'], n:2}, '« Et je leur ai parlé tout à fait en secret. » Le moule est أَفْعَلَ, إِفْعَال.')
];
const LAB = [
  {k:'tap', ref:'4:164', words:['وَكَلَّمَ','اللَّهُ','مُوسَىٰ','تَكْلِيمًا'], v:0, z:3, s:'mtaw', fr:'« Et Allah parla à Moïse, de vive parole. » Rien ne décrit تَكْلِيمًا : il renforce.', arr:'لَمْ يُوصَفْ «تَكْلِيمًا» وَلَمْ يُضَفْ، فَهُوَ لِلتَّوْكِيدِ.'},
  {k:'tap', ref:'48:1', words:['إِنَّا','فَتَحْنَا','لَكَ','فَتْحًا','مُبِينًا'], v:1, z:3, s:'mnaw', fr:'« Nous t’avons accordé une victoire éclatante. » Quelle sorte de victoire ? مُبِينًا répond.', arr:'وُصِفَ بِـ«مُبِينًا»، فَهُوَ لِبَيَانِ النَّوْعِ.'},
  {k:'tap', ref:'69:14', words:['فَدُكَّتَا','دَكَّةً','وَاحِدَةً'], v:0, z:1, s:'mada', fr:'« Elles seront pulvérisées d’un seul coup. » Le ـَة et وَاحِدَةً comptent : une fois.', arr:'«دَكَّةً» اسْمُ مَرَّةٍ، فَهُوَ لِبَيَانِ الْعَدَدِ.'},
  {k:'tap', ref:'76:23', words:['إِنَّا','نَحْنُ','نَزَّلْنَا','عَلَيْكَ','الْقُرْآنَ','تَنْزِيلًا'], v:2, z:5, s:'mtaw', fr:'« C’est Nous qui avons fait descendre sur toi le Coran, bel et bien. » الْقُرْآنَ répond à « quoi ? », تَنْزِيلًا reprend le verbe.', arr:'«الْقُرْآنَ» مَفْعُولٌ بِهِ، وَ«تَنْزِيلًا» مَصْدَرُ «نَزَّلَ».'},
  {k:'tap', ref:'54:42', words:['فَأَخَذْنَاهُمْ','أَخْذَ','عَزِيزٍ','مُقْتَدِرٍ'], v:0, z:1, s:'mnaw', fr:'« Nous les avons saisis comme saisit un Puissant, un Tout-Capable. » Pas d’adjectif, mais un complément au جَرٌّ : il dit aussi la sorte.', arr:'أُضِيفَ «أَخْذَ» إِلَى «عَزِيزٍ»، فَهُوَ لِبَيَانِ النَّوْعِ.'},
  {k:'tap', ref:'4:102', words:['فَيَمِيلُونَ','عَلَيْكُمْ','مَيْلَةً','وَاحِدَةً'], v:0, z:2, s:'mada', fr:'« … et qu’ils fondent alors sur vous d’un seul élan. » Combien de fois ? Une.', arr:'«مَيْلَةً» اسْمُ مَرَّةٍ، فَهُوَ لِبَيَانِ الْعَدَدِ.'},
  {k:'tap', ref:'71:9', words:['وَأَسْرَرْتُ','لَهُمْ','إِسْرَارًا'], v:0, z:2, s:'mtaw', fr:'« Et je leur ai parlé tout à fait en secret. » Le nom est seul : il insiste.', arr:'«إِسْرَارًا» وَحْدَهُ، فَهُوَ لِلتَّوْكِيدِ.'},
  {k:'tap', ref:'33:41', words:['اذْكُرُوا','اللَّهَ','ذِكْرًا','كَثِيرًا'], v:0, z:2, s:'mnaw', fr:'« Évoquez Allah d’une évocation abondante. » كَثِيرًا décrit l’évocation. Il ne la compte pas : on ne sait pas combien de fois.', arr:'وُصِفَ بِـ«كَثِيرًا»، فَهُوَ لِبَيَانِ النَّوْعِ.'},
  {k:'tap', ref:'89:19', words:['وَتَأْكُلُونَ','التُّرَاثَ','أَكْلًا','لَمًّا'], v:0, z:2, s:'mnaw', fr:'« Et vous dévorez l’héritage avec avidité. » التُّرَاثَ répond à « quoi ? ». لَمًّا dit de quelle façon : en ramassant tout.', arr:'«التُّرَاثَ» مَفْعُولٌ بِهِ، وَ«لَمًّا» نَعْتٌ بَيَّنَ نَوْعَ الْأَكْلِ.'}
];
const DUO = [
  {z:{k:'tap', ref:'84:8', words:['فَسَوْفَ','يُحَاسَبُ','حِسَابًا','يَسِيرًا'], n:2}, o:{k:'tap', ref:'78:27', words:['كَانُوا','لَا','يَرْجُونَ','حِسَابًا'], n:3}, r:'mafb', fr:'« Il sera jugé d’un jugement facile », puis « ils ne s’attendaient à aucun compte ». S’attendre à quoi ? Le verbe est d’une autre racine.', arr:'«يَرْجُونَ» لَيْسَ مِنْ لَفْظِ الْحِسَابِ، فَهُوَ جَوَابُ «مَاذَا؟».'},
  {z:{k:'tap', ref:'70:5', words:['فَاصْبِرْ','صَبْرًا','جَمِيلًا'], n:1}, o:{k:'tap', ref:'2:45', words:['وَاسْتَعِينُوا','بِالصَّبْرِ','وَالصَّلَاةِ'], n:1}, r:'zmaj', fr:'« Cherchez secours dans la patience et la prière », puis « patiente d’une belle patience ». Dans le premier passage, le بِـ met le nom au جَرٌّ.', arr:'سَبَقَهُ فِي الْأَوَّلِ حَرْفُ الْجَرِّ «الْبَاءُ».'},
  {z:{k:'tap', ref:'73:16', words:['فَأَخَذْنَاهُ','أَخْذًا','وَبِيلًا'], n:1}, o:{k:'tap', ref:'11:102', words:['وَكَذَٰلِكَ','أَخْذُ','رَبِّكَ'], n:1}, r:'mubt', fr:'« Nous l’avons saisi d’une saisie rude », puis « telle est la saisie de ton Seigneur ». Dans le second passage, la phrase parle de cette saisie : elle est au رَفْعٌ, placée après son خَبَرٌ.', arr:'هُوَ فِي الثَّانِي مُبْتَدَأٌ مُؤَخَّرٌ مَرْفُوعٌ.'},
  {z:{k:'tap', ref:'86:15', words:['إِنَّهُمْ','يَكِيدُونَ','كَيْدًا'], n:2}, o:{k:'tap', ref:'3:120', words:['لَا','يَضُرُّكُمْ','كَيْدُهُمْ'], n:2}, r:'fail', fr:'« Leur ruse ne vous nuira pas », puis « ils trament une ruse ». Dans le premier passage, qu’est-ce qui ne nuit pas ? La ruse : elle est au رَفْعٌ.', arr:'الْكَيْدُ فِي الْأَوَّلِ هُوَ فَاعِلُ «يَضُرُّ».'},
  {z:{k:'tap', ref:'25:2', words:['وَخَلَقَ','كُلَّ','شَيْءٍ','فَقَدَّرَهُ','تَقْدِيرًا'], n:4}, o:{k:'tap', ref:'36:38', words:['ذَٰلِكَ','تَقْدِيرُ','الْعَزِيزِ','الْعَلِيمِ'], n:1}, r:'khab', fr:'« Il a créé toute chose, puis l’a mesurée avec précision », puis « telle est la mesure du Puissant, de l’Omniscient ». Dans le second passage, pas de verbe : c’est ce qu’on dit de ذَٰلِكَ.', arr:'هُوَ فِي الثَّانِي خَبَرُ «ذَٰلِكَ».'},
  {z:{k:'tap', ref:'48:1', words:['إِنَّا','فَتَحْنَا','لَكَ','فَتْحًا','مُبِينًا'], n:3}, o:{k:'tap', ref:'48:18', words:['وَأَثَابَهُمْ','فَتْحًا','قَرِيبًا'], n:1}, r:'mafb', fr:'La même sourate, le même mot. « Il les a récompensés par une victoire proche » : récompenser par quoi ? Le verbe n’est pas فَتَحَ. Puis « Nous t’avons accordé une victoire éclatante » : ici, il l’est.', arr:'«أَثَابَ» لَيْسَ مِنْ لَفْظِ الْفَتْحِ، وَ«فَتْحًا» مَفْعُولٌ بِهِ ثَانٍ.'},
  {z:{k:'tap', ref:'33:71', words:['فَقَدْ','فَازَ','فَوْزًا','عَظِيمًا'], n:2}, o:{k:'tap', ref:'5:119', words:['ذَٰلِكَ','الْفَوْزُ','الْعَظِيمُ'], n:1}, r:'khab', fr:'« Il a certes réussi d’une immense réussite », puis « voilà l’immense réussite » : c’est ce qu’on dit de ذَٰلِكَ, au رَفْعٌ.', arr:'هُوَ فِي الثَّانِي خَبَرُ «ذَٰلِكَ» مَرْفُوعٌ.'},
  {z:{k:'tap', ref:'33:41', words:['اذْكُرُوا','اللَّهَ','ذِكْرًا','كَثِيرًا'], n:2}, o:{k:'tap', ref:'29:45', words:['وَلَذِكْرُ','اللَّهِ','أَكْبَرُ'], n:0}, r:'mubt', fr:'« Et l’évocation d’Allah est plus grande », puis « évoquez Allah d’une évocation abondante ». Dans le premier passage, elle ouvre la phrase : c’est d’elle qu’on parle.', arr:'هُوَ فِي الْأَوَّلِ مُبْتَدَأٌ، وَ«أَكْبَرُ» خَبَرُهُ.'}
];
const ROLES = ['fail','mafb','mubt','khab','zmaj'];
const BENS = ['mtaw','mnaw','mada'];
const ASK0 = {fr:'Récite les deux premières formes. Quelle est la troisième, le مَصْدَرٌ ?', ar:'مَا الْمَصْدَرُ؟'};
const HINT0 = {fr:'Ce mot désigne quelqu’un ou quelque chose. Cherche celui qui veut dire « le fait de… ».', ar:'هَذَا وَصْفٌ لِشَخْصٍ أَوْ لِشَيْءٍ. وَالْمَصْدَرُ يَدُلُّ عَلَى الْحَدَثِ وَحْدَهُ.'};
const ASK = [
  {fr:'Question 1 : quel est le verbe ? Touche-le.', ar:'السُّؤَالُ ١: مَا الْفِعْلُ؟ الْمِسْهُ.'},
  {fr:'Question 2 : où est son écho ? Touche le nom tiré de ce verbe.', ar:'السُّؤَالُ ٢: أَيْنَ مَصْدَرُهُ؟ الْمِسِ الْمَفْعُولَ الْمُطْلَقَ.'},
  {fr:'Question 3 : que vient-il faire ?', ar:'السُّؤَالُ ٣: مَا فَائِدَتُهُ؟'}];
const HINT = [
  {fr:'Cherche le mot qui raconte une action.', ar:'اِبْحَثْ عَنْ كَلِمَةٍ تَدُلُّ عَلَى حَدَثٍ وَزَمَنٍ.'},
  {fr:'Il a les mêmes lettres de base que le verbe.', ar:'فِيهِ حُرُوفُ الْفِعْلِ الْأَصْلِيَّةُ.'},
  {fr:'Regarde ce qui suit : rien, un mot qui décrit ou complète, ou un mot qui compte ?', ar:'اُنْظُرْ إِلَى مَا بَعْدَهُ: لَا شَيْءَ، أَمْ وَصْفٌ أَوْ إِضَافَةٌ، أَمْ عَدَدٌ؟'}];
const ASK2 = [
  {fr:'Dans quel passage le mot coloré est-il l’écho de son verbe ?', ar:'فِي أَيِّ الْمَقْطَعَيْنِ تَكُونُ الْكَلِمَةُ الْمُلَوَّنَةُ مَفْعُولًا مُطْلَقًا؟'},
  {fr:'Et dans l’autre passage, quel est son rôle ?', ar:'وَمَا مَوْقِعُهَا فِي الْمَقْطَعِ الْآخَرِ؟'}];
const HINT2 = [
  {fr:'Y a-t-il, dans le même passage, un verbe de la même racine ?', ar:'هَلْ فِي الْمَقْطَعِ فِعْلٌ مِنْ لَفْظِهَا؟'},
  {fr:'Regarde le mot d’avant, puis sa fin : ḍamma, fatḥa ou kasra ?', ar:'اُنْظُرْ إِلَى مَا قَبْلَهَا، ثُمَّ إِلَى آخِرِهَا.'}];
if (saved.lab17){ L17.ui.lab.sk = saved.lab17.sk || {}; L17.ui.lab.st = saved.lab17.st || {}; L17.ui.lab.la = saved.lab17.la || {}; }
const keep = d => { saved.lab17 = {sk:d.sk, st:d.st, la:d.la}; persist(); };
const picker = (n, cur, done, attr) => `<div class="word-pick small5" role="group">${[...Array(n).keys()].map(i=>`<button type="button" ${attr}="${i}" class="${i===cur?'on':''} ${done[i]?'found':''}" aria-label="${T('Passage','الْمَقْطَعُ')} ${AN(i+1)}">${AN(i+1)}</button>`).join('')}</div>`;
const count = (o, n) => `<p class="step-label">${T(`${Object.keys(o).length} / ${n} passages réussis`,`${AN(Object.keys(o).length)} / ${AN(n)}`)}</p>`;
const nextBtn = () => `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l17next="1">${T('Passage suivant','الْمَقْطَعُ التَّالِي')}</button></div>`;
const optBtn = (id, a, fr, d) => `<button type="button" data-l17a="${id}" class="${d.bad===id?'wrong':''}"><span lang="ar">${a}</span>${fr?T(`<small>${fr}</small>`,''):''}</button>`;
const ask = (d, hint, q) => `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(hint)}` : L(q)}</p>`;
const msg = w => `<div class="lab-msg">${T(w.fr, w.arr)}</div>`;
const catBtns = (ks, d) => `<div class="signs ${ks.length===3?'':'c2'}" role="group">${ks.map(k=>optBtn(k, CATS[k].sar||CATS[k].ar, CATS[k].fr, d)).join('')}</div>`;
const catChip = k => `<div style="margin-top:6px"><span class="chip ${CATS[k].col}">${T(CATS[k].fr, CATS[k].ar)}</span></div>`;
/* La place de la bonne réponse change d'un verbe à l'autre. */
const makeOrder = i => [[0,1,2],[1,0,2],[2,1,0]][(i*2+1)%3];
const labMake = d => {
  const w = MAKE[d.k], full = d.n===1;
  return `${picker(MAKE.length, d.k, d.sk, 'data-l17k')}
    <div class="lab-tile small5" id="tile">
      <div class="lab-word" lang="ar" dir="rtl">${w.f.join('، ')}، ${full ? `<span class="far" style="color:var(--c)">${w.o[0][0]}</span>` : '…'}</div>
      ${full ? `<div class="tap-words enq">${w.z.words.map((x,j)=>`<button type="button" lang="ar" disabled class="${j===w.z.n?'on far':''}">${x}</button>`).join('')}</div><div>${refTag(w.z.ref)}</div>
      ${msg({fr:w.fr, arr:`${w.f.join('، ')}، <b>${w.o[0][0]}</b>.`})}` : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT0, ASK0)}<div class="signs" role="group">${makeOrder(d.k).map(i=>optBtn('m'+i, w.o[i][0], d.bad==='m'+i ? w.o[i][1] : '', d)).join('')}</div>`}
    ${count(d.sk, MAKE.length)}`;
};
const labFind = d => {
  const w = LAB[d.w], full = d.n===3;
  const cls = i => d.n>1 && i===w.z ? 'on far' : d.n>0 && i===w.v ? 'on fiil' : d.bad===String(i) ? 'wrong' : '';
  return `${picker(LAB.length, d.w, d.st, 'data-l17w')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" data-l17t="${i}" class="${cls(i)}" ${d.n>1?'disabled':''}>${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${full ? `${catChip(w.s)}<span class="formule" lang="ar" dir="rtl">${phrase(PM('fatha'))}</span>${msg(w)}` : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT[d.n], ASK[d.n])}${d.n===2 ? catBtns(BENS, d) : ''}`}
    ${count(d.st, LAB.length)}`;
};
const duoOrder = x => x%2 ? ['o','z'] : ['z','o'];
const labDuo = d => {
  const w = DUO[d.x], full = d.n===2, zc = CATS.mtl;
  const tile = (k, i) => { const p = w[k], c = d.n===0 ? 'oth' : k==='z' ? zc.col : full ? CATS[w.r].col : 'oth';
    return `<div class="tap-words enq">${p.words.map((x,j)=>`<button type="button" lang="ar" disabled class="${j===p.n?`on ${c}`:''}">${x}</button>`).join('')}</div>
      <div><b class="small">${AN(i+1)}.</b> ${refTag(p.ref)} ${d.n>0 && k==='z' ? `<span class="chip ${zc.col}">${ar(zc.ar)}</span>` : ''}${full && k==='o' ? `<span class="chip ${CATS[w.r].col}">${ar(CATS[w.r].ar)}</span>` : ''}</div>`; };
  return `${picker(DUO.length, d.x, d.la, 'data-l17x')}
    <div class="lab-tile small5" id="tile">${duoOrder(d.x).map(tile).join('')}${full ? msg(w) : ''}</div>
    ${full ? nextBtn() : `${ask(d, HINT2[d.n], ASK2[d.n])}
    ${d.n===0 ? `<div class="signs c2" role="group">${optBtn('p0', T('1','الْأَوَّلُ'), 'le premier', d)}${optBtn('p1', T('2','الثَّانِي'), 'le second', d)}</div>` : catBtns(ROLES, d)}`}
    ${count(d.la, DUO.length)}`;
};
const TABS = [
  {t:['3e forme','الْمَصْدَرُ'], h:['Trouve la troisième forme','مَا مَصْدَرُهُ؟'], p:['Trois mots de la même famille, un seul est le nom de l’action. Une fois trouvé, il s’installe dans son verset.','ثَلَاثُ كَلِمَاتٍ مِنْ أَصْلٍ وَاحِدٍ، وَالْمَصْدَرُ وَاحِدَةٌ مِنْهَا. فَإِذَا عَرَفْتَهُ رَأَيْتَهُ فِي آيَتِهِ.'], f:labMake},
  {t:['L’écho','أَيْنَ هُوَ؟'], h:['Trouve l’écho','اِبْحَثْ عَنِ الْمَفْعُولِ الْمُطْلَقِ'], p:['Trouve le verbe, puis le nom qui le répète, puis son service.','اِبْحَثْ عَنِ الْفِعْلِ، ثُمَّ عَنْ مَصْدَرِهِ، ثُمَّ بَيِّنْ فَائِدَتَهُ.'], f:labFind},
  {t:['Ou pas ?','هُوَ أَمْ لَا؟'], h:['Le même mot, deux rôles','كَلِمَةٌ وَاحِدَةٌ وَمَوْقِعَانِ'], p:['Le même nom revient dans deux passages du Coran. Une seule fois, il fait écho à son verbe.','مَصْدَرٌ وَاحِدٌ فِي مَوْضِعَيْنِ مِنَ الْقُرْآنِ، وَهُوَ مَفْعُولٌ مُطْلَقٌ فِي أَحَدِهِمَا فَقَطْ.'], f:labDuo}
];
L17.renderLab = () => {
  const d = L17.ui.lab, t = TABS[d.m];
  return `
    <p class="kicker">${T('Étape 3 · L’écho du verbe','الْخُطْوَةُ ٣ · صَدَى الْفِعْلِ')}</p>
    <h1>${T(...t.h)}</h1>
    <div class="lab-tabs c3" role="group">${TABS.map((x,i)=>`<button type="button" class="ghost ${d.m===i?'on':''}" aria-pressed="${d.m===i}" data-l17m="${i}">${T(...x.t)}</button>`).join('')}</div>
    <div class="prof">${PROF()}<p>${T(...t.p)}</p></div>
    ${t.f(d)}`;
};
L17.onClick = e => {
  const d = L17.ui.lab, hit = k => { const b = e.target.closest(`[data-l17${k}]`); return b && b.dataset['l17'+k]; };
  const go = o => { Object.assign(d, {n:0, bad:null}, o); render(); return true; };
  const next = (n, cur, done) => { const left = [...Array(n).keys()].map(k=>(cur+1+k)%n); return left.find(k=>!done[k]) ?? left[0]; };
  const m = hit('m'), pk = hit('k'), pw = hit('w'), px = hit('x');
  if (m) return go({m:+m});
  if (pk) return go({k:+pk});
  if (pw) return go({w:+pw});
  if (px) return go({x:+px});
  if (hit('next')) return go([{k:next(MAKE.length, d.k, d.sk)}, {w:next(LAB.length, d.w, d.st)}, {x:next(DUO.length, d.x, d.la)}][d.m]);
  const v = hit('t') || hit('a'); if (!v) return false;
  const steps = d.m===0 ? ['m0'] : d.m===1 ? [String(LAB[d.w].v), String(LAB[d.w].z), LAB[d.w].s] : ['p'+duoOrder(d.x).indexOf('z'), DUO[d.x].r];
  if (v === steps[d.n]){
    d.n++; d.bad = null;
    if (d.n===steps.length){ [d.sk, d.st, d.la][d.m][[d.k, d.w, d.x][d.m]] = 1; keep(d); }
  } else d.bad = v;
  render(true); return true;
};

/* ---------- 4. Versets ---------- */
L17.exTitle = {fr:'Le verbe et son écho', ar:'الْفِعْلُ وَمَصْدَرُهُ'};
L17.exProf = {fr:'Dans chaque verset, repère d’abord les lettres qui reviennent deux fois. Méfie-toi des derniers : un écho au رَفْعٌ, des remplaçants, et un verbe absent.',
              ar:'اِبْحَثْ فِي كُلِّ آيَةٍ عَنِ الْحُرُوفِ الْمُكَرَّرَةِ، ثُمَّ الْمِسِ الْكَلِمَاتِ. وَانْتَبِهْ لِلْآيَاتِ الْأَخِيرَةِ.'};
L17.exLegend = () => `<div class="legend">${['fiil','fail','mafb','mtl','reste'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …]) */
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', note); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], x[2]));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
const CACHE = p => [`Son sujet est caché : ${p}.`, `وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «${p}».`];
const LIAISON = ['Sa voyelle ne sert qu’à la liaison.','وَحُرِّكَ لِالْتِقَاءِ السَّاكِنَيْنِ.'];
const CACHEL = p => [`${CACHE(p)[0]} ${LIAISON[0]}`, `${CACHE(p)[1]} ${LIAISON[1]}`];
const WAW = ['ـو', FX('suk'), ['Il est à l’intérieur du verbe.','وَهِيَ وَاوُ الْجَمَاعَةِ.']];
const REN = ['Il est seul : il renforce.','وَهُوَ لِلتَّوْكِيدِ.'];
const FEM = ['Il indique le féminin.','وَهِيَ تَاءُ التَّأْنِيثِ.'];
const IDHA = ['« Quand ». Un nom figé, suivi d’une phrase.','وَالْجُمْلَةُ بَعْدَهُ مُضَافٌ إِلَيْهِ.'];
L17.verses = [
  {ref:'4:164', tr:'… et Allah parla à Moïse, de vive parole.', words:[
    M('وَكَلَّمَ', [['وَ',H('fat')],['كَلَّمَ',V(Q('madi','fat'))]]),
    M('اللَّهُ', FU('damma')),
    M('مُوسَىٰ', MU('fathaq'), ['Parler à qui ? À Moïse.','وَهُوَ جَوَابُ «مَنْ؟».']),
    M('تَكْلِيمًا', PM('fatha'), ['كَلَّمَ, يُكَلِّمُ, تَكْلِيمًا. Il est seul : il renforce.','كَلَّمَ، يُكَلِّمُ، تَكْلِيمًا. وَهُوَ لِلتَّوْكِيدِ.'])]},
  {ref:'73:4', tr:'… et récite le Coran posément, avec soin.', words:[
    M('وَرَتِّلِ', [['وَ',H('fat')],['رَتِّلِ',V(Q('amr','suk')),CACHEL('أَنْتَ')]]),
    M('الْقُرْآنَ', MU('fatha'), ['Réciter quoi ? Le Coran.','وَهُوَ جَوَابُ «مَاذَا؟».']),
    M('تَرْتِيلًا', PM('fatha'), REN)]},
  {ref:'80:26', tr:'Puis Nous avons fendu la terre, profondément.', words:[
    M('ثُمَّ', H('fat')),
    M('شَقَقْنَا', [['شَقَقْـ',V(Q('madi','suk'))],['ـنَا',FX('suk')]]),
    M('الْأَرْضَ', MU('fatha'), ['Fendre quoi ? La terre.','وَهُوَ جَوَابُ «مَاذَا؟».']),
    M('شَقًّا', PM('fatha'), REN)]},
  {ref:'33:56', tr:'… priez sur lui et saluez-le de tout votre salut.', words:[
    M('صَلُّوا', [['صَلُّوا',V(Q('amr','nn'))],WAW]),
    M('عَلَيْهِ', [['عَلَيْـ',H('suk')],['ـهِ',PR('kas')]]),
    M('وَسَلِّمُوا', [['وَ',H('fat')],['سَلِّمُوا',V(Q('amr','nn'))],WAW]),
    M('تَسْلِيمًا', PM('fatha'), ['L’écho de سَلِّمُوا, pas de صَلُّوا. Il est seul : il renforce.','وَهُوَ مَصْدَرُ «سَلَّمَ»، لِلتَّوْكِيدِ.'])]},
  {ref:'48:1', tr:'Nous t’avons accordé une victoire éclatante.', words:[
    M('إِنَّا', [['إِنَّ',H('fat')],['نَا',O(X('inna','nasb','suk')),['إِنَّا vient de إِنَّنَا : un ن est tombé.','وَحُذِفَتْ إِحْدَى النُّونَاتِ تَخْفِيفًا.']]]),
    M('فَتَحْنَا', [['فَتَحْـ',V(Q('madi','suk'))],['ـنَا',FX('suk')]]),
    M('لَكَ', [['لَـ',H('fat')],['ـكَ',PR('fat')]]),
    M('فَتْحًا', PM('fatha'), ['Un adjectif le décrit : il dit la sorte.','وَهُوَ لِبَيَانِ النَّوْعِ.']),
    M('مُبِينًا', NT('nasb','fatha'), ['Quelle victoire ? Une victoire éclatante.','وَالْمَنْعُوتُ «فَتْحًا».'])]},
  {ref:'84:8', tr:'… il sera jugé d’un jugement facile.', words:[
    M('فَسَوْفَ', [['فَـ',H('fat')],['سَوْفَ',H('fat'),['Il annonce le futur.','وَهِيَ حَرْفُ اسْتِقْبَالٍ.']]]),
    M('يُحَاسَبُ', V(U('mudp','raf','damma')), ['Le نَائِبُ الْفَاعِلِ est caché : هُوَ.','وَنَائِبُ الْفَاعِلِ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ».']),
    M('حِسَابًا', PM('fatha'), ['Un verbe au passif peut aussi avoir son écho. Il dit la sorte.','وَهُوَ لِبَيَانِ النَّوْعِ.']),
    M('يَسِيرًا', NT('nasb','fatha'), ['Quel jugement ? Un jugement facile.','وَالْمَنْعُوتُ «حِسَابًا».'])]},
  {ref:'73:10', tr:'… et écarte-toi d’eux d’une belle façon.', words:[
    M('وَاهْجُرْهُمْ', [['وَ',H('fat')],['اهْجُرْ',V(Q('amr','suk')),CACHE('أَنْتَ')],['هُمْ',MX('suk'),['S’écarter de qui ? D’eux.','وَهُوَ جَوَابُ «مَنْ؟».']]]),
    M('هَجْرًا', PM('fatha'), ['Un adjectif le décrit : il dit la sorte.','وَهُوَ لِبَيَانِ النَّوْعِ.']),
    M('جَمِيلًا', NT('nasb','fatha'), ['De quelle façon ? Belle, sans reproche.','وَالْمَنْعُوتُ «هَجْرًا».'])]},
  {ref:'54:42', tr:'… Nous les avons donc saisis comme saisit un Puissant, un Tout-Capable.', words:[
    M('فَأَخَذْنَاهُمْ', [['فَـ',H('fat')],['أَخَذْ',V(Q('madi','suk'))],['نَا',FX('suk')],['هُمْ',MX('suk')]]),
    M('أَخْذَ', PM('fatha'), ['Pas de tanwîn : le mot suivant le complète. Il dit la sorte.','وَهُوَ مُضَافٌ، لِبَيَانِ النَّوْعِ.']),
    M('عَزِيزٍ', MDF('kasra'), ['La saisie de qui ? D’un Puissant.','وَالْمُضَافُ «أَخْذَ».']),
    M('مُقْتَدِرٍ', NT('jarr','kasra'), ['Il qualifie عَزِيزٍ et en suit l’état.','وَالْمَنْعُوتُ «عَزِيزٍ».'])]},
  {ref:'99:1', tr:'Quand la terre sera secouée de sa secousse.', words:[
    M('إِذَا', O(X('zar','nasb','suk')), IDHA),
    M('زُلْزِلَتِ', [['زُلْزِلَـ',V(Q('madip','fat'))],['ـتِ',H('suk'),[`${FEM[0]} ${LIAISON[0]}`,`${FEM[1]} ${LIAISON[1]}`]]]),
    M('الْأَرْضُ', O(U('naib','raf','damma'))),
    M('زِلْزَالَهَا', [['زِلْزَالَـ',PM('fatha'),['Pas de tanwîn : un pronom le complète.','وَهُوَ مُضَافٌ.']],['ـهَا',MDX('suk'),['« Sa » secousse, celle de la terre.','يَعُودُ عَلَى الْأَرْضِ.']]])]},
  {ref:'69:14', tr:'… elles seront pulvérisées d’un seul coup.', words:[
    M('فَدُكَّتَا', [['فَـ',H('fat')],['دُكَّـ',V(Q('madip','fat'))],['ـتَـ',H('suk'),[`${FEM[0]} ${LIAISON[0]}`,`${FEM[1]} ${LIAISON[1]}`]],['ـا',O(X('naib','raf','suk')),['« Toutes les deux » : la terre et les montagnes.','وَهِيَ أَلِفُ الِاثْنَيْنِ.']]]),
    M('دَكَّةً', PM('fatha'), ['Le ـَة veut dire « une fois » : il dit le nombre.','وَهُوَ لِبَيَانِ الْعَدَدِ.']),
    M('وَاحِدَةً', NT('nasb','fatha'), ['Combien ? Une seule.','وَالْمَنْعُوتُ «دَكَّةً».'])]},
  {ref:'69:13', tr:'Quand on soufflera dans la Trompe un seul souffle.', words:[
    M('فَإِذَا', [['فَـ',H('fat')],['إِذَا',O(X('zar','nasb','suk')),IDHA]]),
    M('نُفِخَ', V(Q('madip','fat'))),
    M('فِي', H('suk')),
    M('الصُّورِ', MJ('kasra')),
    M('نَفْخَةٌ', O(U('naib','raf','damma')), ['Le même genre de nom que دَكَّةً, mais au رَفْعٌ : il remplace le sujet. Ce n’est donc pas un مَفْعُولٌ مُطْلَقٌ.','وَهُوَ مَرْفُوعٌ، فَلَيْسَ مَفْعُولًا مُطْلَقًا.']),
    M('وَاحِدَةٌ', NT('raf','damma'), ['Il suit l’état de نَفْخَةٌ.','وَالْمَنْعُوتُ «نَفْخَةٌ».'])]},
  {ref:'71:17', tr:'Et Allah vous a fait pousser de la terre, comme des plantes.', words:[
    M('وَاللَّهُ', [['وَ',H('fat')],['اللَّهُ',O(U('mub','raf','damma')),['La phrase qui suit est ce qu’on en dit.','وَالْجُمْلَةُ بَعْدَهُ خَبَرُهُ.']]]),
    M('أَنْبَتَكُمْ', [['أَنْبَتَ',V(Q('madi','fat')),CACHE('هُوَ')],['كُمْ',MX('suk'),['Faire pousser qui ? Vous.','وَهُوَ جَوَابُ «مَنْ؟».']]]),
    M('مِنَ', H('suk'), LIAISON),
    M('الْأَرْضِ', MJ('kasra')),
    M('نَبَاتًا', PM('fatha'), ['Un remplaçant : la troisième forme exacte serait إِنْبَاتًا. On dit aussi نَائِبٌ عَنِ الْمَفْعُولِ الْمُطْلَقِ.','وَهُوَ نَائِبٌ عَنِ الْمَصْدَرِ «إِنْبَاتًا».'])]},
  {ref:'4:129', tr:'… ne penchez donc pas tout à fait (d’un côté)…', words:[
    M('فَلَا', [['فَـ',H('fat')],['لَا',H('suk'),['Il interdit, et met le verbe au جَزْمٌ.','وَهِيَ نَاهِيَةٌ جَازِمَةٌ.']]]),
    M('تَمِيلُوا', [['تَمِيلُوا',V(U('mud','jazm','nonun'))],WAW]),
    M('كُلَّ', PM('fatha'), ['Un remplaçant : كُلَّ prend la place et le نَصْبٌ du nom d’action. On dit aussi نَائِبٌ عَنِ الْمَفْعُولِ الْمُطْلَقِ.','وَهُوَ نَائِبٌ عَنِ الْمَصْدَرِ، وَمُضَافٌ إِلَيْهِ.']),
    M('الْمَيْلِ', MDF('kasra'), ['Le vrai nom d’action de مَالَ, يَمِيلُ. Il complète كُلَّ, donc il est au جَرٌّ.','وَهُوَ مَصْدَرُ «مَالَ»، وَالْمُضَافُ «كُلَّ».'])]},
  {ref:'67:4', tr:'Puis ramène le regard, par deux fois…', words:[
    M('ثُمَّ', H('fat')),
    M('ارْجِعِ', V(Q('amr','suk')), CACHEL('أَنْتَ')),
    M('الْبَصَرَ', MU('fatha'), ['Ramener quoi ? Le regard.','وَهُوَ جَوَابُ «مَاذَا؟».']),
    M('كَرَّتَيْنِ', PM('ya'), ['Un remplaçant, au duel : il dit combien de fois. Beaucoup comprennent « encore et encore ».','وَهُوَ مُثَنًّى نَائِبٌ عَنِ الْمَصْدَرِ، يُبَيِّنُ الْعَدَدَ، وَقِيلَ: يُرَادُ بِهِ التَّكْثِيرُ.'])]},
  {ref:'30:17', tr:'Gloire donc à Allah…', words:[
    M('فَسُبْحَانَ', [['فَـ',H('fat')],['سُبْحَانَ',PM('fatha'),['Son verbe est sous-entendu : « je glorifie ». Pas de tanwîn, car le mot suivant le complète.','وَفِعْلُهُ مَحْذُوفٌ، وَهُوَ مُضَافٌ.']]]),
    M('اللَّهِ', MDF('kasra'))]}
];

/* ---------- 5. Exercices ---------- */
const C17 = (set,ref,pre,hl,post,a,fr,arr) => ({k:'choice', set, ref, pre, hl, post, a, why:{fr,ar:arr}});
const T17 = (ref, words, a, qf, qa, wf, wa) => ({k:'tap', ref, words, a, q:{fr:qf, ar:qa}, why:{fr:wf, ar:wa}});
/* La bonne réponse en premier : l'ordre est mélangé à l'affichage. */
const S17 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w17 = t => `<span class="ar" lang="ar" dir="rtl">${t}</span>`;
const TAPM = ['Touche le <b>مَفْعُولٌ مُطْلَقٌ</b>.','الْمِسِ <b>الْمَفْعُولَ الْمُطْلَقَ</b>.'];
L17.Q = [
  C17('qrole','78:28','وَكَذَّبُوا بِآيَاتِنَا ','كِذَّابًا','','mtl','« Et ils ont traité Nos signes de mensonges, obstinément. » Les lettres ك ذ ب reviennent : c’est l’écho de كَذَّبَ.','مَصْدَرٌ مِنْ لَفْظِ «كَذَّبَ»، مَنْصُوبٌ بَعْدَهُ.'),
  C17('qrole','78:27','إِنَّهُمْ كَانُوا لَا يَرْجُونَ ','حِسَابًا','','mafb','« Ils ne s’attendaient à aucun compte. » S’attendre à quoi ? Le verbe n’est pas de la même racine.','جَوَابُ «مَاذَا؟»: مَفْعُولٌ بِهِ.'),
  C17('qrole','84:8','فَسَوْفَ يُحَاسَبُ ','حِسَابًا',' يَسِيرًا','mtl','« Il sera jugé d’un jugement facile. » يُحَاسَبُ, puis حِسَابًا : le même mot, en verbe puis en nom.','مَصْدَرُ «حَاسَبَ» بَعْدَ فِعْلِهِ.'),
  C17('qrole','69:13','فَإِذَا نُفِخَ فِي الصُّورِ ','نَفْخَةٌ',' وَاحِدَةٌ','naib','Piège ! « Quand on soufflera dans la Trompe un seul souffle. » L’écho est bien là, mais au رَفْعٌ : après un verbe passif, il remplace le sujet.','مَرْفُوعٌ بَعْدَ فِعْلٍ مَبْنِيٍّ لِلْمَجْهُولِ: نَائِبُ فَاعِلٍ.'),
  C17('qrole','17:31','وَلَا تَقْتُلُوا أَوْلَادَكُمْ ','خَشْيَةَ',' إِمْلَاقٍ','mfl','« … par crainte de la pauvreté. » Il dit pourquoi, et ne reprend pas le verbe.','جَوَابُ «لِمَاذَا؟»: مَفْعُولٌ لَهُ.'),
  C17('qrole','2:45','وَاسْتَعِينُوا بِ','الصَّبْرِ',' وَالصَّلَاةِ','zmaj','« Cherchez secours dans la patience et la prière. » Un nom d’action, mais après la préposition بِـ.','اسْمٌ مَجْرُورٌ بِالْبَاءِ.'),
  C17('qrole','2:250','رَبَّنَا أَفْرِغْ عَلَيْنَا ','صَبْرًا','','mafb','« Seigneur, déverse sur nous la patience. » Déverser quoi ? La patience. L’écho de أَفْرِغْ serait إِفْرَاغًا.','جَوَابُ «مَاذَا؟»، وَمَصْدَرُ «أَفْرَغَ»: إِفْرَاغٌ.'),
  C17('qrole','56:4','إِذَا رُجَّتِ الْأَرْضُ ','رَجًّا','','mtl','« Quand la terre sera ébranlée d’un grand ébranlement. » رَجَّ, يَرُجُّ, رَجًّا.','مَصْدَرُ «رَجَّ».'),
  C17('qrole','48:18','وَأَثَابَهُمْ ','فَتْحًا',' قَرِيبًا','mafb','« Et Il les a récompensés par une victoire proche. » Le verbe est أَثَابَ : le nom n’en est pas l’écho, c’est ce qui est donné.','مَفْعُولٌ بِهِ ثَانٍ لِـ«أَثَابَ».'),
  C17('qrole','52:10','وَتَسِيرُ الْجِبَالُ ','سَيْرًا','','mtl','« Et les montagnes se mettront en marche. » سَارَ, يَسِيرُ, سَيْرًا.','مَصْدَرُ «سَارَ».'),
  C17('qben','73:4','وَرَتِّلِ الْقُرْآنَ ','تَرْتِيلًا','','mtaw','« Et récite le Coran posément, avec soin. » Rien ne suit le nom : il renforce.','لَمْ يُوصَفْ وَلَمْ يُضَفْ: لِلتَّوْكِيدِ.'),
  C17('qben','73:10','وَاهْجُرْهُمْ ','هَجْرًا',' جَمِيلًا','mnaw','« Et écarte-toi d’eux d’une belle façon. » جَمِيلًا le décrit.','وُصِفَ بِـ«جَمِيلًا»: لِبَيَانِ النَّوْعِ.'),
  C17('qben','69:14','فَدُكَّتَا ','دَكَّةً',' وَاحِدَةً','mada','« Elles seront pulvérisées d’un seul coup. » On compte : une fois.','اسْمُ مَرَّةٍ: لِبَيَانِ الْعَدَدِ.'),
  C17('qben','33:33','وَلَا تَبَرَّجْنَ ','تَبَرُّجَ',' الْجَاهِلِيَّةِ الْأُولَىٰ','mnaw','« Et ne vous exhibez pas à la manière de l’ancienne ignorance. » Un complément au جَرٌّ dit de quelle sorte.','أُضِيفَ إِلَى «الْجَاهِلِيَّةِ»: لِبَيَانِ النَّوْعِ.'),
  C17('qben','4:102','فَيَمِيلُونَ عَلَيْكُمْ ','مَيْلَةً',' وَاحِدَةً','mada','« … et qu’ils fondent alors sur vous d’un seul élan. » Combien de fois ? Une seule.','اسْمُ مَرَّةٍ: لِبَيَانِ الْعَدَدِ.'),
  C17('qben','56:5','وَبُسَّتِ الْجِبَالُ ','بَسًّا','','mtaw','« Et que les montagnes seront réduites en miettes. » Le nom est seul : il insiste.','جَاءَ وَحْدَهُ: لِلتَّوْكِيدِ.'),
  C17('qben','25:52','وَجَاهِدْهُمْ بِهِ ','جِهَادًا',' كَبِيرًا','mnaw','« Et lutte contre eux, par lui (le Coran), d’une grande lutte. » كَبِيرًا décrit la lutte.','وُصِفَ بِـ«كَبِيرًا»: لِبَيَانِ النَّوْعِ.'),
  C17('qben','17:111','وَكَبِّرْهُ ','تَكْبِيرًا','','mtaw','« Et proclame hautement Sa grandeur. » Rien ne le décrit : il renforce.','جَاءَ وَحْدَهُ: لِلتَّوْكِيدِ.'),
  T17('76:23',['إِنَّا','نَحْنُ','نَزَّلْنَا','عَلَيْكَ','الْقُرْآنَ','تَنْزِيلًا'],5,...TAPM,'« C’est Nous qui avons fait descendre sur toi le Coran, bel et bien. » الْقُرْآنَ est le مَفْعُولٌ بِهِ.','«تَنْزِيلًا» مَصْدَرُ «نَزَّلَ»، وَ«الْقُرْآنَ» مَفْعُولٌ بِهِ.'),
  T17('33:71',['فَقَدْ','فَازَ','فَوْزًا','عَظِيمًا'],2,...TAPM,'« Il a certes réussi d’une immense réussite. » عَظِيمًا n’est que l’adjectif.','«فَوْزًا» مَصْدَرُ «فَازَ»، وَ«عَظِيمًا» نَعْتٌ.'),
  T17('89:19',['وَتَأْكُلُونَ','التُّرَاثَ','أَكْلًا','لَمًّا'],2,...TAPM,'« Et vous dévorez l’héritage avec avidité. » Trois mots au نَصْبٌ, un seul reprend le verbe.','«أَكْلًا» مَصْدَرُ «أَكَلَ»، وَ«التُّرَاثَ» مَفْعُولٌ بِهِ.'),
  T17('80:25',['أَنَّا','صَبَبْنَا','الْمَاءَ','صَبًّا'],3,...TAPM,'« Nous avons versé l’eau en abondance. » Verser quoi ? L’eau. L’écho est صَبًّا.','«صَبًّا» مَصْدَرُ «صَبَّ»، وَ«الْمَاءَ» مَفْعُولٌ بِهِ.'),
  T17('4:129',['فَلَا','تَمِيلُوا','كُلَّ','الْمَيْلِ'],2,'Touche le mot qui <b>tient la place</b> du مَفْعُولٌ مُطْلَقٌ.','الْمِسِ الْكَلِمَةَ الَّتِي <b>نَابَتْ</b> عَنِ الْمَفْعُولِ الْمُطْلَقِ.','« Ne penchez donc pas tout à fait. » كُلَّ prend le نَصْبٌ ; الْمَيْلِ, le nom d’action, est au جَرٌّ.','«كُلَّ» مَنْصُوبٌ نَابَ عَنِ الْمَصْدَرِ، وَ«الْمَيْلِ» مُضَافٌ إِلَيْهِ.'),
  T17('71:17',['وَاللَّهُ','أَنْبَتَكُمْ','مِنَ','الْأَرْضِ','نَبَاتًا'],1,'De quel verbe نَبَاتًا est-il l’écho ? Touche-le.','مَا الْفِعْلُ الَّذِي جَاءَ «نَبَاتًا» بَعْدَهُ مَفْعُولًا مُطْلَقًا؟ الْمِسْهُ.','« Et Allah vous a fait pousser de la terre, comme des plantes. » Les lettres ن ب ت sont communes, même si la troisième forme exacte est إِنْبَات.','اِشْتَرَكَا فِي الْأَصْلِ «ن ب ت».'),
  S17('17:106',`Quelle est la troisième forme de ${w17('نَزَّلَ، يُنَزِّلُ')} ?`,'مَا مَصْدَرُ «نَزَّلَ، يُنَزِّلُ»؟',
    [['تَنْزِيلًا','',''],['مُنَزِّلًا','',''],['مُنَزَّلًا','','']],'Le moule de فَعَّلَ est تَفْعِيل, comme كَلَّمَ, تَكْلِيمًا. Les deux autres mots désignent celui qui fait descendre et ce qu’on fait descendre.','عَلَى وَزْنِ «تَفْعِيل»، كَمَا فِي «وَنَزَّلْنَاهُ تَنْزِيلًا».'),
  S17('71:7',`Quelle est la troisième forme de ${w17('اسْتَكْبَرَ، يَسْتَكْبِرُ')} ?`,'مَا مَصْدَرُ «اسْتَكْبَرَ، يَسْتَكْبِرُ»؟',
    [['اسْتِكْبَارًا','',''],['مُسْتَكْبِرًا','',''],['تَكْبِيرًا','','']],'Le moule de اسْتَفْعَلَ est اسْتِفْعَال. تَكْبِيرًا est l’écho d’un autre verbe, كَبَّرَ ; مُسْتَكْبِرًا désigne l’orgueilleux.','عَلَى وَزْنِ «اسْتِفْعَال»، وَ«تَكْبِيرٌ» مَصْدَرُ «كَبَّرَ».'),
  S17('4:164',`Quelle est la formule de ${w17('تَكْلِيمًا')} dans ${w17('وَكَلَّمَ اللَّهُ مُوسَىٰ تَكْلِيمًا')} ?`,'مَا إِعْرَابُ «تَكْلِيمًا» فِي «وَكَلَّمَ اللَّهُ مُوسَىٰ تَكْلِيمًا»؟',
    [[phrase(PM('fatha')),'',''],[phrase(MU('fatha')),'',''],[phrase(U('mfl','nasb','fatha')),'','']],'Celui à qui l’on parle est Moïse : c’est lui, le مَفْعُولٌ بِهِ. تَكْلِيمًا reprend le verbe.','«مُوسَىٰ» مَفْعُولٌ بِهِ، وَ«تَكْلِيمًا» مَصْدَرُ الْفِعْلِ.'),
  S17('67:4',`À quoi voit-on le ${w17('نَصْبٌ')} de ${w17('كَرَّتَيْنِ')} dans ${w17('ثُمَّ ارْجِعِ الْبَصَرَ كَرَّتَيْنِ')} ?`,'مَا عَلَامَةُ نَصْبِ «كَرَّتَيْنِ» فِي «ثُمَّ ارْجِعِ الْبَصَرَ كَرَّتَيْنِ»؟',
    [['الْيَاءُ','le ي',''],['الْفَتْحَةُ','la fatḥa',''],['الْكَسْرَةُ','la kasra','']],'« Par deux fois » : c’est un duel. Au نَصْبٌ comme au جَرٌّ, le duel prend un ي.','هُوَ مُثَنًّى، وَالْمُثَنَّى يُنْصَبُ بِالْيَاءِ.'),
  S17('54:42',`Pourquoi ${w17('أَخْذَ')} n’a-t-il pas de tanwîn dans ${w17('أَخْذَ عَزِيزٍ مُقْتَدِرٍ')} ?`,'لِمَاذَا لَمْ يُنَوَّنْ «أَخْذَ» فِي «أَخْذَ عَزِيزٍ مُقْتَدِرٍ»؟',
    [['هُوَ مُضَافٌ','le mot suivant le complète',''],['هُوَ مَبْنِيٌّ','c’est un mot figé',''],['هُوَ فِعْلٌ','c’est un verbe','']],'Compare avec أَخْذًا وَبِيلًا (73:16) : là, un adjectif suit, et le tanwîn reste.','الْمُضَافُ لَا يُنَوَّنُ، بِخِلَافِ «أَخْذًا وَبِيلًا».'),
  S17('30:17',`Dans ${w17('فَسُبْحَانَ اللَّهِ')}, où est le verbe ?`,'أَيْنَ الْفِعْلُ فِي «فَسُبْحَانَ اللَّهِ»؟',
    [['هُوَ مَحْذُوفٌ','il est sous-entendu',''],['هُوَ «سُبْحَانَ»','c’est سُبْحَانَ',''],['لَا فِعْلَ، وَ«سُبْحَانَ» مُبْتَدَأٌ','il n’y en a pas : سُبْحَانَ est un مُبْتَدَأٌ','']],'« Je glorifie » est sous-entendu. سُبْحَانَ est un nom au نَصْبٌ : un مُبْتَدَأٌ serait au رَفْعٌ.','التَّقْدِيرُ: أُسَبِّحُ. وَ«سُبْحَانَ» مَفْعُولٌ مُطْلَقٌ مَنْصُوبٌ.'),
  S17('86:15',`Quelle est la différence entre ${w17('يَكِيدُونَ كَيْدًا')} (86:15) et ${w17('لَا يَضُرُّكُمْ كَيْدُهُمْ')} (3:120) ?`,'مَا الْفَرْقُ بَيْنَ «يَكِيدُونَ كَيْدًا» وَ«لَا يَضُرُّكُمْ كَيْدُهُمْ»؟',
    [['الْأَوَّلُ مَفْعُولٌ مُطْلَقٌ وَالثَّانِي فَاعِلٌ','le premier fait écho au verbe, le second est le sujet',''],['كِلَاهُمَا مَفْعُولٌ مُطْلَقٌ','les deux font écho au verbe',''],['الْأَوَّلُ فَاعِلٌ وَالثَّانِي مَفْعُولٌ بِهِ','le premier est le sujet, le second le complément','']],'« Ils trament une ruse » : le nom reprend يَكِيدُونَ. « Leur ruse ne vous nuira pas » : c’est elle qui ne nuit pas, au رَفْعٌ.','الْأَوَّلُ مَنْصُوبٌ بَعْدَ فِعْلِهِ، وَالثَّانِي مَرْفُوعٌ بِـ«يَضُرُّ».'),
  S17('70:5',`Dans ${w17('فَاصْبِرْ صَبْرًا جَمِيلًا')}, que se passe-t-il si l’on enlève ${w17('جَمِيلًا')} ?`,'لَوْ قُلْنَا «اِصْبِرْ صَبْرًا» بِلَا «جَمِيلًا»، فَمَاذَا يَتَغَيَّرُ؟',
    [['يَصِيرُ لِلتَّوْكِيدِ','le nom ne dit plus la sorte : il renforce',''],['يَصِيرُ مَفْعُولًا بِهِ','il devient complément du verbe',''],['يَصِيرُ مَرْفُوعًا','il passe au رَفْعٌ','']],'« Patiente d’une <b>belle</b> patience » dit de quelle sorte. « Patiente vraiment » ne fait qu’insister. Dans les deux cas, le mot reste مَفْعُولٌ مُطْلَقٌ.','النَّعْتُ هُوَ الَّذِي بَيَّنَ النَّوْعَ، وَالْإِعْرَابُ وَاحِدٌ.')
];
L17.ui.quiz = newQuiz(L17.Q.length);

/* ---------- 6. Fiche ---------- */
L17.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="card"><p style="margin:0">${T(`<b>${ar('الْمَفْعُولُ الْمُطْلَقُ')}</b> : le nom d’action (${ar('مَصْدَرٌ')}) tiré du verbe, placé après lui, au ${ar('نَصْبٌ')}. Le ${ar('مَصْدَرٌ')} est la troisième forme du verbe : ${ar('كَلَّمَ، يُكَلِّمُ، تَكْلِيمًا')}.`,'<b>الْمَفْعُولُ الْمُطْلَقُ</b>: مَصْدَرٌ مَنْصُوبٌ يَأْتِي بَعْدَ فِعْلِهِ. وَالْمَصْدَرُ هُوَ الصُّورَةُ الثَّالِثَةُ لِلْفِعْلِ: كَلَّمَ، يُكَلِّمُ، تَكْلِيمًا.')}</p></div>
  <div class="tbl-wrap" style="margin-top:12px"><table>
    <thead><tr><th>${T('Service','الْفَائِدَةُ')}</th><th>${T('Ce qu’il dit','مَعْنَاهَا')}</th><th>${T('L’indice','الْعَلَامَةُ')}</th><th>${T('Exemple','الْمِثَالُ')}</th></tr></thead>
    <tbody>
      ${[['harf','التَّوْكِيدُ','« vraiment »','تَقْوِيَةُ الْفِعْلِ','le nom est seul','الْمَصْدَرُ وَحْدَهُ',['وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا','73:4']],['nak','بَيَانُ النَّوْعِ','« de quelle sorte »','كَيْفَ كَانَ الْفِعْلُ','un adjectif ou un complément le suit','مَوْصُوفٌ أَوْ مُضَافٌ',['فَاصْبِرْ صَبْرًا جَمِيلًا','70:5']],['mar','بَيَانُ الْعَدَدِ','« combien de fois »','كَمْ مَرَّةً كَانَ','il compte : souvent ـَة, ou un duel','اسْمُ مَرَّةٍ أَوْ مُثَنًّى',['فَدُكَّتَا دَكَّةً وَاحِدَةً','69:14']]]
        .map(r=>`<tr class="${r[0]}"><td class="fam">${ar(r[1])}</td><td>${T(r[2],r[3])}</td><td>${T(r[4],r[5])}</td><td>${ar(r[6][0])} <small>${AN(r[6][1])}</small></td></tr>`).join('')}
    </tbody>
  </table></div>
  <p class="step-label">${T('Quelques moules utiles','أَوْزَانٌ نَافِعَةٌ')}</p>
  ${GRID([['فَعَّلَ تَفْعِيلًا','كَلَّمَ, رَتَّلَ, نَزَّلَ'],['أَفْعَلَ إِفْعَالًا','أَسَرَّ, أَنْبَتَ'],['اسْتَفْعَلَ اسْتِفْعَالًا','اسْتَكْبَرَ']],'far')}
  <div class="note">${T(`Trois pièges. <b>1.</b> Le nom d’action sans son verbe n’est pas un écho : dans ${ar('لَا يَرْجُونَ حِسَابًا')} (78:27), il est ${ar('مَفْعُولٌ بِهِ')}. <b>2.</b> Au ${ar('رَفْعٌ')}, comme ${ar('نَفْخَةٌ')} (69:13), ce n’est pas lui. <b>3.</b> Suivi d’un complément, il perd son tanwîn : ${ar('أَخْذَ عَزِيزٍ')} (54:42).`,
                         'اِنْتَبِهْ: <b>١.</b> إِذَا لَمْ يَسْبِقْهُ فِعْلُهُ فَلَهُ مَوْقِعٌ آخَرُ، كَـ«حِسَابًا» فِي «لَا يَرْجُونَ حِسَابًا». <b>٢.</b> الْمَرْفُوعُ لَيْسَ مَفْعُولًا مُطْلَقًا، كَـ«نَفْخَةٌ». <b>٣.</b> إِذَا أُضِيفَ حُذِفَ تَنْوِينُهُ: «أَخْذَ عَزِيزٍ».')}</div>
  <div class="note">${T(`<b>Pour aller plus loin.</b> Un autre mot peut prendre sa place : ${ar('كُلَّ الْمَيْلِ')} (4:129), ${ar('نَبَاتًا')} (71:17). Et son verbe peut être sous-entendu : ${ar('سُبْحَانَ اللَّهِ')}.`,
                         '<b>فَائِدَةٌ:</b> قَدْ يَنُوبُ عَنْهُ غَيْرُهُ، كَـ«كُلَّ الْمَيْلِ» وَ«نَبَاتًا»، وَقَدْ يُحْذَفُ فِعْلُهُ، كَمَا فِي «سُبْحَانَ اللَّهِ».')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Récite les trois formes du verbe : si la troisième est dans la phrase, au نَصْبٌ, c’est le مَفْعُولٌ مُطْلَقٌ ; regarde ce qui suit pour connaître son service.',
        'صَرِّفِ الْفِعْلَ إِلَى مَصْدَرِهِ، فَإِنْ وَجَدْتَهُ بَعْدَهُ مَنْصُوبًا فَهُوَ مَفْعُولٌ مُطْلَقٌ، ثُمَّ انْظُرْ إِلَى مَا بَعْدَهُ لِتَعْرِفَ فَائِدَتَهُ.')}
  </div>
  ${finishBlock(L17)}
  ${nextBlock(17)}`;

registerLesson(L17);
})();
