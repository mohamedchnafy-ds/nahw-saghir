/* lessons/24-an-nat.js
   Leçon 24 — النَّعْتُ (livre p. 30 · PDF p. 53, moitié basse, qui renvoie au chapitre du حَالٌ : p. 26 · PDF p. 45)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre donne : les quatre تَوَابِعُ, la définition du نَعْتٌ et son test, l'accord défini / indéfini, l'état qui suit
   celui du nom décrit, le nom décrit toujours visible, et les formes (un mot, quasi-phrase, phrase).
   L'accord en genre et en nombre, le pluriel des choses, الَّذِي après un défini, le pronom de rappel, l'adjectif séparé
   de son nom, la comparaison avec le خَبَرٌ et l'annexion, et 4:75 sont des ajouts, signalés à l'élève. */
(function(){
const L24 = { id:'l24', idx:23, title:{fr:'L’adjectif', ar:'النَّعْتُ'}, titleAr:'النَّعْتُ',
  labName:{fr:'Accorder', ar:'الْمُخْتَبَرُ'},
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{m:0, k:0, w:0, x:0, n:0, bad:null, sw:null, sk:{}, st:{}, la:{}} } };
const {Q, U, X, phrase, line, CARDS} = IRAB;

/* Raccourcis. V verbe ; FX son sujet, MX son complément (pronoms) ; MN nom décrit, avec son rôle ; NT adjectif d'un seul mot ;
   MJ, PR : nom, pronom après une particule ; J particule du جَرٌّ ; MDF, MDX second nom d'une annexion ; H autre particule ;
   O : tout autre mot. as('nshi' | 'nfi' | 'nis', …) : mot qui fait partie d'un groupe entier, نَعْتٌ. */
const as = (c, o) => Object.assign({}, o, {c});
const V = o => as('fiil', o);
const FX = b => as('fail', X('fail','raf',b)), MX = b => as('mafb', X('maf','nasb',b));
const MN = o => as('mnt', o), NT = (s, g) => as('nat', U('nat',s,g));
const O = o => as('reste', o), H = b => O(Q('harf', b));
const J = b => as('hj', Q('harf', b)), MJ = g => O(U('majr','jarr',g)), PR = b => O(X('pron','jarr',b));
const MDF = g => O(U('mdf','jarr',g)), MDX = b => O(X('mdf','jarr',b));

/* ---------- 1. Carte ---------- */
L24.schema = {
  h1:{fr:'La carte : l’adjectif', ar:'الْخَرِيطَةُ: النَّعْتُ'},
  prof:{fr:'Certains mots n’ont pas d’état à eux : ils copient celui du mot d’avant. Le plus courant est l’adjectif, le <b>نَعْتٌ</b>.',
        ar:'مِنَ الْكَلِمَاتِ مَا يَتْبَعُ مَا قَبْلَهُ فِي إِعْرَابِهِ، وَأَوَّلُهَا <b>النَّعْتُ</b>.'}
};
L24.tree = N('النَّعْتُ','l’adjectif','mar',I('Un mot qui donne une qualité du nom placé avant lui, et qui le suit.','وَصْفٌ يُبَيِّنُ صِفَةً فِي اسْمٍ قَبْلَهُ، وَيَتْبَعُهُ.'),null,[
  N('يَتْبَعُ الْمَنْعُوتَ','il suit le nom décrit','ism',I('Quatre accords. Le livre donne les deux premiers ; les deux autres le complètent.','يَتْبَعُهُ فِي أَرْبَعَةِ أَشْيَاءَ، ذَكَرَ الْكِتَابُ الْأَوَّلَيْنِ مِنْهَا.'),null,[
    N('الْإِعْرَابُ','le même état',null,I('Le nom est au رَفْعٌ : l’adjectif aussi. De même au نَصْبٌ et au جَرٌّ.','رَفْعًا وَنَصْبًا وَجَرًّا.'),[['صِرَاطٌ مُسْتَقِيمٌ','36:61'],['صِرَاطٍ مُسْتَقِيمٍ','2:142']]),
    N('التَّعْرِيفُ وَالتَّنْكِيرُ','défini ou indéfini',null,I('Tous deux définis, ou tous deux indéfinis.','كِلَاهُمَا مَعْرِفَةٌ أَوْ كِلَاهُمَا نَكِرَةٌ.'),[['قُرْآنٌ مَجِيدٌ','85:21'],['وَالْقُرْآنِ الْمَجِيدِ','50:1']]),
    N('التَّذْكِيرُ وَالتَّأْنِيثُ','le genre',null,I('عَيْنٌ, « source », est féminin : son adjectif prend un ة.','«عَيْنٌ» مُؤَنَّثَةٌ، فَأُنِّثَ نَعْتُهَا.'),[['عَيْنٌ جَارِيَةٌ','88:12']]),
    N('الْعَدَدُ','le nombre',null,I('Un, deux ou plusieurs.','الْإِفْرَادُ وَالتَّثْنِيَةُ وَالْجَمْعُ.'),[['عَيْنَانِ نَضَّاخَتَانِ','55:66'],['رِجَالٌ مُؤْمِنُونَ','48:25']])
  ]),
  N('صُوَرُ النَّعْتِ','ses formes','nak',I('Les mêmes que celles du خَبَرٌ et du حَالٌ.','كَصُوَرِ الْخَبَرِ وَالْحَالِ.'),null,[
    N('اسْمٌ مُفْرَدٌ','un seul mot',null,I('Même s’il est au duel ou au pluriel.','أَيْ لَيْسَ جُمْلَةً وَلَا شِبْهَ جُمْلَةٍ.'),[['نَارٌ حَامِيَةٌ','101:11']]),
    N('شِبْهُ جُمْلَةٍ','une quasi-phrase',null,I('Une préposition et son nom : des pierres « d’argile ».','جَارٌّ وَمَجْرُورٌ.'),[['بِحِجَارَةٍ مِنْ سِجِّيلٍ','105:4']]),
    N('جُمْلَةٌ','une phrase entière',null,I('Verbale ou nominale, après un nom indéfini.','فِعْلِيَّةٌ أَوْ اسْمِيَّةٌ، بَعْدَ نَكِرَةٍ.'),[['غُرَابًا يَبْحَثُ','5:31'],['أَصْلُهَا ثَابِتٌ','14:24']])
  ]),
  N('التَّوَابِعُ','sa famille : les suiveurs','far',I('Quatre mots qui prennent l’état du mot d’avant. Les trois autres ont leur leçon : 25, 26 et 27.','أَلْفَاظٌ أَرْبَعَةٌ تَتْبَعُ مَا قَبْلَهَا فِي إِعْرَابِهِ.'),null,[
    N('النَّعْتُ','l’adjectif',null,I('Il décrit.','يَصِفُ مَا قَبْلَهُ.'),[['الصِّرَاطَ الْمُسْتَقِيمَ','1:6']]),
    N('الْمَعْطُوفُ','le mot relié',null,I('Il est relié par « et », « puis », « ou »…','يَقَعُ بَعْدَ حَرْفِ عَطْفٍ.'),[['نَصْرُ اللَّهِ وَالْفَتْحُ','110:1']]),
    N('التَّوْكِيدُ','le mot qui insiste',null,I('Il renforce : « tous ».','يُقَوِّي مَا قَبْلَهُ.'),[['الْمَلَائِكَةُ كُلُّهُمْ','15:30']]),
    N('الْبَدَلُ','le remplaçant',null,I('Il redit le même être autrement : « son frère, Aaron ».','هُوَ الْمَقْصُودُ، وَيَصِحُّ أَنْ يَحُلَّ مَحَلَّ مَا قَبْلَهُ.'),[['لِأَخِيهِ هَارُونَ','7:142']])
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
const NAT = 'نَعْتٌ', MAN = 'مَنْعُوتٌ';
L24.prof = [
  () => `${K2()}
    <h1>${T('Les mots qui suivent','التَّوَابِعُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Jusqu’ici, chaque nom avait une raison à lui d’être au رَفْعٌ, au نَصْبٌ ou au جَرٌّ. Voici des mots qui n’en ont pas : ils <b>copient</b> le mot d’avant.','عَرَفْتَ أَسْبَابَ الرَّفْعِ وَالنَّصْبِ وَالْجَرِّ. وَهَذِهِ أَلْفَاظٌ لَيْسَ لَهَا إِعْرَابٌ مُسْتَقِلٌّ، بَلْ <b>تَتْبَعُ</b> مَا قَبْلَهَا.')}</p>
    </div>
    ${ROWS([['mar',['الصِّرَاطَ الْمُسْتَقِيمَ','1:6'],'النَّعْتُ',{fr:'« Le chemin droit. » Il <b>décrit</b>.',ar:'يَصِفُ مَا قَبْلَهُ.'}],
            ['nak',['نَصْرُ اللَّهِ وَالْفَتْحُ','110:1'],'الْمَعْطُوفُ',{fr:'« Le secours d’Allah <b>et</b> la victoire. » Il est relié à نَصْرُ : ḍamma, comme lui.',ar:'مَعْطُوفٌ عَلَى «نَصْرُ».'}],
            ['far',['فَسَجَدَ الْمَلَائِكَةُ كُلُّهُمْ','15:30'],'التَّوْكِيدُ',{fr:'« Les anges se prosternèrent, <b>tous</b>. » Il insiste.',ar:'يُؤَكِّدُ مَا قَبْلَهُ.'}],
            ['zah',['وَقَالَ مُوسَىٰ لِأَخِيهِ هَارُونَ','7:142'],'الْبَدَلُ',{fr:'« Moïse dit à son frère, <b>Aaron</b>. » Il désigne la même personne.',ar:'«هَارُونَ» هُوَ الْأَخُ نَفْسُهُ.'}]])}
    <div class="note">${T('Aujourd’hui, seulement le premier. Les autres auront chacun leur leçon.','دَرْسُنَا الْيَوْمَ فِي النَّعْتِ، وَلِكُلِّ وَاحِدٍ مِنَ الْبَاقِي دَرْسُهُ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Il fait le portrait','النَّعْتُ وَضَابِطُهُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Un feu. Quel feu ? Un feu <b>brûlant</b>. L’adjectif donne une qualité du nom qui le précède. Tu l’as croisé à la leçon 18 : c’est le frère du حَالٌ.','نَارٌ، فَمَا صِفَتُهَا؟ <b>حَامِيَةٌ</b>. النَّعْتُ يُبَيِّنُ صِفَةً فِي الِاسْمِ الَّذِي قَبْلَهُ، وَهُوَ أَخُو الْحَالِ.')}</p>
    </div>
    ${SENT([['نَارٌ','101:11','ism',MAN],['حَامِيَةٌ','101:11','mar',NAT]],'Un feu brûlant.')}
    <div class="card" style="margin-top:12px"><p style="margin:0 0 8px">${T(`<b>Deux noms à retenir.</b> Le mot décrit s’appelle ${ar('مَنْعُوتٌ')} ; celui qui décrit, ${ar('نَعْتٌ')}. On dit aussi ${ar('مَوْصُوفٌ')} et ${ar('صِفَةٌ')}.`,'الِاسْمُ الْمَوْصُوفُ يُسَمَّى <b>مَنْعُوتًا</b>، وَالْوَصْفُ يُسَمَّى <b>نَعْتًا</b> أَوْ صِفَةً.')}</p>
      <p style="margin:0">${T(`<b>Le test.</b> Glisse entre les deux ${ar('مَوْصُوفٌ بِأَنَّهُ')}, « qu’on décrit comme ». Un feu <b>qu’on décrit comme</b> brûlant : ça marche.`,'<b>الضَّابِطُ:</b> ضَعْ قَبْلَهُ «مَوْصُوفٌ بِأَنَّهُ»: نَارٌ مَوْصُوفَةٌ بِأَنَّهَا حَامِيَةٌ.')}</p></div>
    <div class="note">${T('Le mot décrit est toujours un <b>nom visible</b>. Un pronom ne reçoit pas de نَعْتٌ : on ne décrit pas « il », on sait déjà qui c’est.','الْمَنْعُوتُ لَا يَكُونُ إِلَّا <b>اسْمًا ظَاهِرًا</b>، فَالضَّمِيرُ لَا يُنْعَتُ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Accord 1 : le même état','يَتْبَعُهُ فِي الْإِعْرَابِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Voici « un chemin droit » dans trois versets. Regarde la fin des deux mots : quand la première change, la seconde change avec elle.','اُنْظُرْ إِلَى آخِرِ الْكَلِمَتَيْنِ فِي ثَلَاثِ آيَاتٍ: إِذَا تَغَيَّرَ الْأَوَّلُ تَغَيَّرَ الثَّانِي مَعَهُ.')}</p>
    </div>
    ${ROWS([['raf',['هَٰذَا صِرَاطٌ مُسْتَقِيمٌ','36:61'],'مَرْفُوعٌ',{fr:'« Voilà un chemin droit. » صِرَاطٌ est le خَبَرٌ : ḍamma, et ḍamma.',ar:'«صِرَاطٌ» خَبَرٌ، وَ«مُسْتَقِيمٌ» نَعْتٌ مَرْفُوعٌ مِثْلُهُ.'}],
            ['nasb',['اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ','1:6'],'مَنْصُوبٌ',{fr:'« Guide-nous sur le chemin droit. » الصِّرَاطَ est complément du verbe : fatḥa, et fatḥa.',ar:'«الصِّرَاطَ» مَفْعُولٌ بِهِ، وَنَعْتُهُ مَنْصُوبٌ مِثْلُهُ.'}],
            ['jarr',['إِلَىٰ صِرَاطٍ مُسْتَقِيمٍ','2:142'],'مَجْرُورٌ',{fr:'« … vers un chemin droit. » صِرَاطٍ suit إِلَىٰ : kasra, et kasra.',ar:'«صِرَاطٍ» مَجْرُورٌ بِـ«إِلَىٰ»، وَنَعْتُهُ مَجْرُورٌ مِثْلُهُ.'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T('<b>Même état, mais pas forcément même signe.</b> Dans طَيْرًا أَبَابِيلَ (105:3), « des oiseaux par vagues », tout est au نَصْبٌ. أَبَابِيلَ n’a simplement jamais de tanwîn.','<b>يَتَّفِقَانِ فِي الْحُكْمِ، وَقَدْ تَخْتَلِفُ الْعَلَامَةُ</b>: «طَيْرًا أَبَابِيلَ» كِلَاهُمَا مَنْصُوبٌ، وَ«أَبَابِيلَ» مَمْنُوعٌ مِنَ الصَّرْفِ.')}</p></div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Accord 2 : défini ou indéfini','يَتْبَعُهُ فِي التَّعْرِيفِ وَالتَّنْكِيرِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('En français, un seul article suffit : « le Coran glorieux ». En arabe, si le nom est défini, l’adjectif prend <b>lui aussi</b> son أَلْ : « le Coran, le glorieux ».','إِذَا كَانَ الْمَنْعُوتُ مَعْرِفَةً عُرِّفَ النَّعْتُ، وَإِذَا كَانَ نَكِرَةً نُكِّرَ.')}</p>
    </div>
    ${ROWS([['nak',['بَلْ هُوَ قُرْآنٌ مَجِيدٌ','85:21'],'نَكِرَةٌ + نَكِرَةٌ',{fr:'« C’est plutôt un Coran glorieux. » Deux tanwîns.',ar:'كِلَاهُمَا نَكِرَةٌ.'}],
            ['mar',['وَالْقُرْآنِ الْمَجِيدِ','50:1'],'مَعْرِفَةٌ + مَعْرِفَةٌ',{fr:'« Par le Coran glorieux ! » Deux أَلْ.',ar:'كِلَاهُمَا مَعْرِفَةٌ.'}]])}
    <p class="step-label">${T('Et s’ils ne s’accordent pas ?','فَإِنِ اخْتَلَفَا')}</p>
    ${ROWS([['raf',['وَاللَّهُ مُحِيطٌ بِالْكَافِرِينَ','2:19'],'خَبَرٌ',{fr:'« Allah cerne les mécréants. » Le nom est défini, مُحِيطٌ ne l’est pas : il ne décrit pas, il <b>annonce</b>. C’est le خَبَرٌ.',ar:'«اللَّهُ» مَعْرِفَةٌ وَ«مُحِيطٌ» نَكِرَةٌ: فَهُوَ خَبَرٌ.'}],
            ['nak',['وَأُلْقِيَ السَّحَرَةُ سَاجِدِينَ','7:120'],'حَالٌ',{fr:'« Et les magiciens tombèrent prosternés. » Défini puis indéfini, au نَصْبٌ : c’est leur état à ce moment-là.',ar:'حَالٌ مِنَ «السَّحَرَةُ».'}]])}
    <div class="note">${T('Un nom annexé à un défini est défini, même sans أَلْ (leçon 2). Son adjectif prend donc أَلْ : نَارُ اللَّهِ الْمُوقَدَةُ (104:6), « le feu d’Allah, attisé ».','وَالْمُضَافُ إِلَى مَعْرِفَةٍ مَعْرِفَةٌ، فَيُعَرَّفُ نَعْتُهُ: «نَارُ اللَّهِ الْمُوقَدَةُ».')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Accords 3 et 4 : genre et nombre','الْجِنْسُ وَالْعَدَدُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Comme en français : une source coulant<b>e</b>, des hommes croyant<b>s</b>. L’arabe a en plus le duel.','وَيَتْبَعُهُ أَيْضًا فِي التَّذْكِيرِ وَالتَّأْنِيثِ، وَفِي الْإِفْرَادِ وَالتَّثْنِيَةِ وَالْجَمْعِ.')}</p>
    </div>
    ${ROWS([['mar',['فِيهَا عَيْنٌ جَارِيَةٌ','88:12'],'مُفْرَدٌ مُؤَنَّثٌ',{fr:'« Il s’y trouve une source coulante. » عَيْنٌ est féminin, même sans ة.',ar:'«عَيْنٌ» مُؤَنَّثَةٌ بِلَا تَاءٍ.'}],
            ['mar',['فِيهِمَا عَيْنَانِ نَضَّاخَتَانِ','55:66'],'مُثَنًّى مُؤَنَّثٌ',{fr:'« Dans les deux se trouvent deux sources jaillissantes. » Duel et duel.',ar:'كِلَاهُمَا مُثَنًّى.'}],
            ['mar',['رِجَالٌ مُؤْمِنُونَ وَنِسَاءٌ مُؤْمِنَاتٌ','48:25'],'جَمْعٌ',{fr:'« Des hommes croyants et des femmes croyantes. » Un pluriel masculin, un pluriel féminin.',ar:'جَمْعُ مُذَكَّرٍ، ثُمَّ جَمْعُ مُؤَنَّثٍ.'}]])}
    <p class="step-label">${T('Le piège : plusieurs choses','جَمْعُ غَيْرِ الْعَاقِلِ')}</p>
    ${ROWS([['far',['فِيهَا سُرُرٌ مَرْفُوعَةٌ','88:13'],'جَمْعٌ + مُفْرَدٌ مُؤَنَّثٌ',{fr:'« Il s’y trouve des lits surélevés. » سُرُرٌ est un pluriel, et son adjectif un <b>féminin singulier</b> !',ar:'«سُرُرٌ» جَمْعُ غَيْرِ عَاقِلٍ، فَجَاءَ نَعْتُهُ مُفْرَدًا مُؤَنَّثًا.'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T('<b>À retenir.</b> Le pluriel des <b>choses et des animaux</b> se traite souvent comme un féminin singulier. L’adjectif au pluriel existe aussi : آيَاتٍ بَيِّنَاتٍ (24:1), « des versets évidents ».','<b>اِحْفَظْ:</b> جَمْعُ غَيْرِ الْعَاقِلِ يُنْعَتُ كَثِيرًا بِالْمُفْرَدِ الْمُؤَنَّثِ، وَقَدْ يُنْعَتُ بِالْجَمْعِ: «آيَاتٍ بَيِّنَاتٍ».')}</p></div>
    <div class="note">${T('Ces deux accords complètent le livre.','وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Un mot, ou toute une phrase','صُوَرُ النَّعْتِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Un corbeau. Quel corbeau ? Un corbeau « <b>qui gratte</b> la terre ». En arabe, pas de mot pour « qui » : on pose la phrase juste après le nom <b>indéfini</b>.','يَأْتِي النَّعْتُ اسْمًا مُفْرَدًا، وَشِبْهَ جُمْلَةٍ، وَجُمْلَةً بَعْدَ <b>النَّكِرَةِ</b>.')}</p>
    </div>
    ${ROWS([['mar',['نَارٌ حَامِيَةٌ','101:11'],'اسْمٌ مُفْرَدٌ',{fr:'« Un feu brûlant. »',ar:'كَلِمَةٌ وَاحِدَةٌ.'}],
            ['mar',['بِحِجَارَةٍ مِنْ سِجِّيلٍ','105:4'],'شِبْهُ جُمْلَةٍ',{fr:'« … des pierres d’argile. » Une préposition et son nom.',ar:'جَارٌّ وَمَجْرُورٌ.'}],
            ['mar',['فَبَعَثَ اللَّهُ غُرَابًا يَبْحَثُ فِي الْأَرْضِ','5:31'],'جُمْلَةٌ فِعْلِيَّةٌ',{fr:'« Allah envoya alors un corbeau <b>qui</b> grattait la terre. »',ar:'غُرَابًا مَوْصُوفًا بِأَنَّهُ يَبْحَثُ.'}],
            ['mar',['كَشَجَرَةٍ طَيِّبَةٍ أَصْلُهَا ثَابِتٌ','14:24'],'جُمْلَةٌ اسْمِيَّةٌ',{fr:'« … comme un bel arbre <b>dont</b> la racine est ferme. » Le ـهَا renvoie à l’arbre.',ar:'وَالْهَاءُ تَعُودُ عَلَى «شَجَرَةٍ».'}]])}
    <p class="step-label">${T('Et après un nom défini ?','وَبَعْدَ الْمَعْرِفَةِ')}</p>
    ${ROWS([['ism',['اعْبُدُوا رَبَّكُمُ الَّذِي خَلَقَكُمْ','2:21'],'الَّذِي',{fr:'« Adorez votre Seigneur <b>qui</b> vous a créés. » رَبَّكُمُ est défini : il faut الَّذِي, un nom défini, et c’est lui le نَعْتٌ.',ar:'«الَّذِي» اسْمٌ مَوْصُولٌ مَعْرِفَةٌ، وَهُوَ النَّعْتُ.'}]])}
    <div class="note">${T('Une phrase ou une quasi-phrase est tout entière « à la place » de l’état du nom : ici غُرَابًا est au نَصْبٌ, la phrase est فِي مَحَلِّ نَصْبٍ. Le ـهَا de rappel et الَّذِي complètent le livre. Beaucoup de professeurs rattachent la quasi-phrase à un mot sous-entendu ; l’app suit le livre.','وَالْجُمْلَةُ وَشِبْهُهَا فِي مَحَلِّ إِعْرَابِ الْمَنْعُوتِ. وَالضَّمِيرُ الْعَائِدُ وَ«الَّذِي» زِيَادَةٌ عَلَى الْكِتَابِ. وَكَثِيرٌ مِنَ الْمُعْرِبِينَ يُعَلِّقُونَ شِبْهَ الْجُمْلَةِ بِنَعْتٍ مَحْذُوفٍ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Qui est décrit ? Écoute la fin','أَيْنَ الْمَنْعُوتُ؟')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Dans la même sourate, presque la même phrase, deux fois. « La Face de ton Seigneur, <b>Plein</b> de majesté » : décrit-on la Face, ou le Seigneur ? La fin de l’adjectif répond.','فِي سُورَةِ الرَّحْمَٰنِ آيَتَانِ مُتَشَابِهَتَانِ. فَمَنِ الْمَوْصُوفُ فِي كُلٍّ مِنْهُمَا؟ آخِرُ النَّعْتِ يُجِيبُ.')}</p>
    </div>
    ${SENT([['وَيَبْقَىٰ','55:27','oth','فِعْلٌ'],['وَجْهُ','55:27','ism','مَنْعُوتٌ مَرْفُوعٌ'],['رَبِّكَ','55:27','oth','مُضَافٌ إِلَيْهِ'],['ذُو الْجَلَالِ','55:27','mar','نَعْتٌ مَرْفُوعٌ']],'… et demeurera la Face de ton Seigneur, pleine de majesté…')}
    ${SENT([['تَبَارَكَ','55:78','oth','فِعْلٌ'],['اسْمُ','55:78','oth','فَاعِلٌ'],['رَبِّكَ','55:78','ism','مَنْعُوتٌ مَجْرُورٌ'],['ذِي الْجَلَالِ','55:78','mar','نَعْتٌ مَجْرُورٌ']],'Béni soit le nom de ton Seigneur, Plein de majesté…')}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T('<b>ذُو</b> porte le و du رَفْعٌ : il suit وَجْهُ, au رَفْعٌ. <b>ذِي</b> porte le ي du جَرٌّ : il suit رَبِّكَ, au جَرٌّ. L’adjectif n’est donc pas toujours collé à son nom : une annexion peut passer entre les deux.','<b>«ذُو»</b> مَرْفُوعٌ بِالْوَاوِ، فَهُوَ نَعْتٌ لِـ«وَجْهُ». <b>وَ«ذِي»</b> مَجْرُورٌ بِالْيَاءِ، فَهُوَ نَعْتٌ لِـ«رَبِّكَ». فَقَدْ يَفْصِلُ الْمُضَافُ إِلَيْهِ بَيْنَ النَّعْتِ وَالْمَنْعُوتِ.')}</p></div>
    <div class="note">${T('Cet écran complète le livre. En 55:78, une autre lecture transmise, celle d’Ibn ʿÂmir, dit ذُو : l’adjectif y suit alors اسْمُ.','وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ. وَقَرَأَ ابْنُ عَامِرٍ «ذُو» فِي آخِرِ السُّورَةِ، فَيَكُونُ نَعْتًا لِـ«اسْمُ».')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Les sosies, puis la méthode','الْأَشْبَاهُ وَالطَّرِيقَةُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('« La demeure dernière » et « la demeure de l’au-delà » : même sens, presque les mêmes mots, mais deux analyses. Un petit أَلْ change tout.','«الدَّارُ الْآخِرَةُ» وَ«دَارُ الْآخِرَةِ»: الْكَلِمَتَانِ وَاحِدَةٌ، وَالْإِعْرَابُ مُخْتَلِفٌ.')}</p>
    </div>
    ${ROWS([['mar',['وَإِنَّ الدَّارَ الْآخِرَةَ','29:64'],NAT,{fr:'« La demeure dernière… » Deux أَلْ, deux fatḥas : adjectif.',ar:'اِتَّفَقَا فِي التَّعْرِيفِ وَالنَّصْبِ.'}],
            ['jarr',['وَلَدَارُ الْآخِرَةِ خَيْرٌ','12:109'],'مُضَافٌ إِلَيْهِ',{fr:'« La demeure de l’au-delà est meilleure. » Le premier n’a ni أَلْ ni tanwîn, le second est au جَرٌّ : annexion (leçon 23).',ar:'«دَارُ» مُضَافٌ بِلَا «أَلْ»، فَهِيَ إِضَافَةٌ.'}]])}
    <div class="card" style="margin-top:12px">
      <p style="margin:0 0 8px">${T('<b>1. Trouve le nom décrit.</b> Un nom visible, avant l’adjectif. « Quel… ? »','<b>١. عَيِّنِ الْمَنْعُوتَ</b>: اسْمٌ ظَاهِرٌ قَبْلَ الْوَصْفِ.')}</p>
      <p style="margin:0 0 8px">${T('<b>2. Compare les deux.</b> Tous deux définis ou tous deux indéfinis, et au même état : c’est un نَعْتٌ. Sinon, pense au خَبَرٌ, au حَالٌ ou à l’annexion.','<b>٢. قَارِنْ بَيْنَهُمَا</b> فِي التَّعْرِيفِ وَالْإِعْرَابِ، فَإِنِ اتَّفَقَا فَهُوَ نَعْتٌ.')}</p>
      <p style="margin:0">${T('<b>3. Dis la formule.</b> « نَعْتٌ », puis l’état du nom décrit, puis le signe.','<b>٣. أَعْرِبْهُ</b>: «نَعْتٌ»، ثُمَّ حُكْمُ الْمَنْعُوتِ، ثُمَّ الْعَلَامَةُ.')}</p>
    </div>
    ${CARDS([['حَامِيَةٌ','101:11',NT('raf','damma')],['الْمُسْتَقِيمَ','1:6',NT('nasb','fatha')],['الْمَجِيدِ','50:1',NT('jarr','kasra')]])}
    <div class="note">${T(`<b>Attention :</b> deux indéfinis qui se suivent peuvent aussi être deux خَبَرٌ. Le sens tranche. <b>Pour aller plus loin :</b> dans ${ar('الْقَرْيَةِ الظَّالِمِ أَهْلُهَا')} (4:75), « la cité dont les habitants sont injustes », l’adjectif suit الْقَرْيَةِ pour l’état et le أَلْ, mais il reste masculin à cause de أَهْلُ. On l’appelle ${ar('نَعْتٌ سَبَبِيٌّ')}. Cela complète le livre.`,'<b>لِلِاسْتِزَادَةِ:</b> فِي «الْقَرْيَةِ الظَّالِمِ أَهْلُهَا» (النِّسَاء ٧٥) يَتْبَعُ النَّعْتُ «الْقَرْيَةِ» فِي الْجَرِّ وَالتَّعْرِيفِ، وَيُذَكَّرُ لِأَجْلِ «أَهْلُ»، وَيُسَمَّى نَعْتًا سَبَبِيًّا. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`
];

/* ---------- 3. Laboratoire ----------
   Atelier 1, les quatre réglages (phrases d'école) : pre + n (le nom décrit) + l'adjectif, que form() fabrique ;
     a = son radical [indéfini, avec أَلْ] ; t = réglages justes [أَلْ ?, féminin ?, nombre 0-2, état 0-2].
   Atelier 2, trois touches : h = place du نَعْتٌ ; z = place du nom décrit ; s = la forme du نَعْتٌ.
   Atelier 3 (duoOrder inverse l'affichage une fois sur deux) : z = passage où le mot est نَعْتٌ, o = l'autre, r = son rôle dans l'autre. */
const ADJ = {
  ijt:['مُجْتَهِد','الْمُجْتَهِد'], sal:['صَالِح','الصَّالِح'], mkh:['مُخْلِص','الْمُخْلِص'], naf:['نَافِع','النَّافِع'], wad:['وَاضِح','الْوَاضِح']
};
const form = (a, [df, fe, nb, st]) => {
  const s = ADJ[a][df];
  if (nb===1) return s + (fe ? 'َت' : '') + (st ? 'َيْنِ' : 'َانِ');
  if (nb===2) return fe ? s + 'َات' + (st ? (df?'ِ':'ٍ') : (df?'ُ':'ٌ')) : s + (st ? 'ِينَ' : 'ُونَ');
  return s + (fe ? 'َة' : '') + (df ? 'ُ,َ,ِ' : fe ? 'ٌ,ً,ٍ' : 'ٌ,ًا,ٍ').split(',')[st];
};
const TUNE = [
  {pre:'جَاءَ', n:'طَالِبٌ', a:'ijt', t:[0,0,0,0], go:['Un étudiant appliqué est venu.','طَالِبٌ جَاءَ، وَهُوَ مُجْتَهِدٌ'], fr:'Sujet du verbe, indéfini, masculin, un seul : ḍamma et tanwîn des deux côtés.', arr:'«طَالِبٌ» فَاعِلٌ نَكِرَةٌ مُفْرَدٌ مُذَكَّرٌ، فَتَبِعَهُ نَعْتُهُ.'},
  {pre:'رَأَيْتُ', n:'الطَّالِبَةَ', a:'ijt', t:[1,1,0,1], go:['J’ai vu l’étudiante appliquée.','طَالِبَةٌ مَعْرُوفَةٌ رَأَيْتُهَا، وَهِيَ مُجْتَهِدَةٌ'], fr:'Elle est définie, féminine, complément du verbe : أَلْ, ة et fatḥa passent à l’adjectif.', arr:'«الطَّالِبَةَ» مَفْعُولٌ بِهِ مَعْرِفَةٌ مُؤَنَّثٌ، فَتَبِعَهَا نَعْتُهَا.'},
  {pre:'سَلَّمْتُ عَلَى', n:'رَجُلٍ', a:'sal', t:[0,0,0,2], go:['J’ai salué un homme vertueux.','رَجُلٌ سَلَّمْتُ عَلَيْهِ، وَهُوَ صَالِحٌ'], fr:'عَلَى met رَجُلٍ au جَرٌّ. L’adjectif n’est pas après عَلَى : il a sa kasra parce qu’il suit رَجُلٍ.', arr:'«رَجُلٍ» مَجْرُورٌ بِـ«عَلَى»، وَالنَّعْتُ مَجْرُورٌ بِالتَّبَعِيَّةِ.'},
  {pre:'حَضَرَ', n:'الْمُعَلِّمُونَ', a:'mkh', t:[1,0,2,0], go:['Les professeurs sincères sont venus.','مُعَلِّمُونَ مَعْرُوفُونَ حَضَرُوا، وَهُمْ مُخْلِصُونَ'], fr:'Un pluriel d’hommes : ـُونَ et ـُونَ. Le و montre le رَفْعٌ dans les deux mots.', arr:'كِلَاهُمَا جَمْعُ مُذَكَّرٍ سَالِمٌ مَرْفُوعٌ بِالْوَاوِ.'},
  {pre:'قَرَأْتُ', n:'كِتَابَيْنِ', a:'naf', t:[0,0,1,1], go:['J’ai lu deux livres utiles.','كِتَابَانِ قَرَأْتُهُمَا، وَهُمَا نَافِعَانِ'], fr:'Complément du verbe, au duel : ـَيْنِ et ـَيْنِ.', arr:'كِلَاهُمَا مُثَنًّى مَنْصُوبٌ بِالْيَاءِ.'},
  {pre:'أَكْرَمْتُ', n:'الْمُعَلِّمَاتِ', a:'mkh', t:[1,1,2,1], go:['J’ai honoré les enseignantes sincères.','مُعَلِّمَاتٌ مَعْرُوفَاتٌ أَكْرَمْتُهُنَّ، وَهُنَّ مُخْلِصَاتٌ'], fr:'Complément du verbe, donc نَصْبٌ. Mais le pluriel en ـَات montre son نَصْبٌ par une kasra (leçon 5), dans les deux mots.', arr:'كِلَاهُمَا جَمْعُ مُؤَنَّثٍ سَالِمٌ مَنْصُوبٌ بِالْكَسْرَةِ.'},
  {pre:'نَظَرْتُ إِلَى', n:'صُورَتَيْنِ', a:'wad', t:[0,1,1,2], go:['J’ai regardé deux images nettes.','صُورَتَانِ نَظَرْتُ إِلَيْهِمَا، وَهُمَا وَاضِحَتَانِ'], fr:'Après إِلَى, un duel féminin : ـَتَيْنِ et ـَتَيْنِ.', arr:'كِلَاهُمَا مُثَنًّى مُؤَنَّثٌ مَجْرُورٌ بِالْيَاءِ.'},
  {pre:'هَذِهِ', n:'كُتُبٌ', a:'naf', t:[0,1,0,0], go:['Ce sont des livres utiles.','هَذِهِ كُتُبٌ، وَهِيَ نَافِعَةٌ'], fr:'Le piège ! Des livres sont des choses : leur adjectif se met au féminin singulier.', arr:'«كُتُبٌ» جَمْعُ غَيْرِ عَاقِلٍ، فَنُعِتَ بِالْمُفْرَدِ الْمُؤَنَّثِ.'},
  {pre:'اِشْتَرَيْتُ', n:'الْكُتُبَ', a:'naf', t:[1,1,0,1], go:['J’ai acheté les livres utiles.','كُتُبٌ مَعْرُوفَةٌ اشْتَرَيْتُهَا، وَهِيَ نَافِعَةٌ'], fr:'Encore des choses : féminin singulier. Avec أَلْ et une fatḥa, comme الْكُتُبَ.', arr:'«الْكُتُبَ» مَفْعُولٌ بِهِ، جَمْعُ غَيْرِ عَاقِلٍ.'}
];
const DIALS = [
  {t:['Défini ?','التَّعْرِيفُ'], o:[['نَكِرَةٌ','indéfini'],['مَعْرِفَةٌ','défini']], h:{fr:'Le nom a-t-il أَلْ ? L’adjectif doit faire pareil.', ar:'أَفِي الْمَنْعُوتِ «أَلْ»؟'}},
  {t:['Genre','الْجِنْسُ'], o:[['مُذَكَّرٌ','masculin'],['مُؤَنَّثٌ','féminin']], h:{fr:'Vérifie le genre. Et si le nom désigne plusieurs choses ?', ar:'أَمُذَكَّرٌ هُوَ أَمْ مُؤَنَّثٌ أَمْ جَمْعُ غَيْرِ عَاقِلٍ؟'}},
  {t:['Nombre','الْعَدَدُ'], o:[['مُفْرَدٌ','un'],['مُثَنًّى','deux'],['جَمْعٌ','plusieurs']], h:{fr:'Vérifie le nombre. Et si le nom désigne plusieurs choses ?', ar:'أَمُفْرَدٌ أَمْ مُثَنًّى أَمْ جَمْعٌ؟ وَهَلْ هُوَ لِلْعَاقِلِ؟'}},
  {t:['État','الْإِعْرَابُ'], o:[['رَفْعٌ','rafʿ'],['نَصْبٌ','naṣb'],['جَرٌّ','jarr']], h:{fr:'Quel est le rôle du nom : sujet, complément, après une particule ? L’adjectif prend le même état.', ar:'مَا مَوْقِعُ الْمَنْعُوتِ؟ فَالنَّعْتُ مِثْلُهُ فِي إِعْرَابِهِ.'}}
];
/* Départ : les quatre réglages sont faux. */
const START = t => [1-t[0], 1-t[1], (t[2]+1)%3, (t[3]+1)%3];
const LAB = [
  {k:'tap', ref:'88:12', words:['فِيهَا','عَيْنٌ','جَارِيَةٌ'], h:2, z:1, s:'nmuf', fr:'« Il s’y trouve une source coulante. » Quelle source ? Une source coulante.', arr:'«جَارِيَةٌ» نَعْتٌ لِـ«عَيْنٌ».'},
  {k:'tap', ref:'114:4', words:['مِنْ','شَرِّ','الْوَسْوَاسِ','الْخَنَّاسِ'], h:3, z:2, s:'nmuf', fr:'« Contre le mal du tentateur furtif. » Deux أَلْ et deux kasras. شَرِّ, lui, n’a pas de أَلْ : il est annexé.', arr:'«الْخَنَّاسِ» نَعْتٌ لِـ«الْوَسْوَاسِ».'},
  {k:'tap', ref:'105:4', words:['تَرْمِيهِمْ','بِحِجَارَةٍ','مِنْ سِجِّيلٍ'], h:2, z:1, s:'nshi', fr:'« … qui leur lançaient des pierres d’argile. » Quelles pierres ? « D’argile » : une préposition et son nom.', arr:'«مِنْ سِجِّيلٍ» نَعْتٌ لِـ«حِجَارَةٍ».'},
  {k:'tap', ref:'5:31', words:['فَبَعَثَ','اللَّهُ','غُرَابًا','يَبْحَثُ فِي الْأَرْضِ'], h:3, z:2, s:'nfi', fr:'« Allah envoya un corbeau qui grattait la terre. » غُرَابًا est indéfini ; la phrase qui le suit le décrit.', arr:'جُمْلَةُ «يَبْحَثُ» نَعْتٌ لِـ«غُرَابًا».'},
  {k:'tap', ref:'104:6', words:['نَارُ','اللَّهِ','الْمُوقَدَةُ'], h:2, z:0, s:'nmuf', fr:'« Le feu d’Allah, attisé. » La ḍamma et le ة renvoient à نَارُ, par-dessus le nom d’Allah.', arr:'«الْمُوقَدَةُ» نَعْتٌ لِـ«نَارُ» مَرْفُوعٌ مِثْلُهَا.'},
  {k:'tap', ref:'3:133', words:['إِلَىٰ','مَغْفِرَةٍ','مِنْ','رَبِّكُمْ','وَجَنَّةٍ','عَرْضُهَا السَّمَاوَاتُ وَالْأَرْضُ'], h:5, z:4, s:'nis', fr:'« … vers un pardon de votre Seigneur et un Jardin dont la largeur est celle des cieux et de la terre. » Un مُبْتَدَأٌ et son خَبَرٌ ; le ـهَا renvoie à جَنَّةٍ.', arr:'جُمْلَةُ «عَرْضُهَا السَّمَاوَاتُ» نَعْتٌ لِـ«جَنَّةٍ».'},
  {k:'tap', ref:'105:3', words:['وَأَرْسَلَ','عَلَيْهِمْ','طَيْرًا','أَبَابِيلَ'], h:3, z:2, s:'nmuf', fr:'« Il envoya contre eux des oiseaux par vagues. » أَبَابِيلَ ne prend jamais de tanwîn, mais il est bien au نَصْبٌ, comme طَيْرًا.', arr:'«أَبَابِيلَ» نَعْتٌ مَنْصُوبٌ، مَمْنُوعٌ مِنَ الصَّرْفِ.'},
  {k:'tap', ref:'2:281', words:['وَاتَّقُوا','يَوْمًا','تُرْجَعُونَ فِيهِ إِلَى اللَّهِ'], h:2, z:1, s:'nfi', fr:'« Craignez un jour où vous serez ramenés à Allah. » Quel jour ? Le ـهِ de فِيهِ renvoie à يَوْمًا.', arr:'جُمْلَةُ «تُرْجَعُونَ» نَعْتٌ لِـ«يَوْمًا».'},
  {k:'tap', ref:'12:43', words:['إِنِّي','أَرَىٰ','سَبْعَ','بَقَرَاتٍ','سِمَانٍ'], h:4, z:3, s:'nmuf', fr:'« Je vois sept vaches grasses. » La kasra le montre : il décrit بَقَرَاتٍ, pas سَبْعَ.', arr:'«سِمَانٍ» مَجْرُورٌ، فَهُوَ نَعْتٌ لِـ«بَقَرَاتٍ» لَا لِـ«سَبْعَ».'}
];
/* Une explication cite les passages dans l'ordre affiché : autre passage d'abord pour les indices impairs (duoOrder). */
const DUO = [
  {z:{k:'tap', ref:'29:64', words:['وَإِنَّ','الدَّارَ','الْآخِرَةَ'], n:2}, o:{k:'tap', ref:'12:109', words:['وَلَدَارُ','الْآخِرَةِ','خَيْرٌ'], n:1}, r:'mdfi', fr:'« La demeure dernière », puis « la demeure de l’au-delà ». Dans le second passage, دَارُ n’a pas de أَلْ : il est annexé.', arr:'«دَارُ» فِي الثَّانِي مُضَافٌ، وَ«الْآخِرَةِ» مُضَافٌ إِلَيْهِ.'},
  {z:{k:'tap', ref:'68:4', words:['وَإِنَّكَ','لَعَلَىٰ','خُلُقٍ','عَظِيمٍ'], n:3}, o:{k:'tap', ref:'24:15', words:['وَهُوَ','عِنْدَ','اللَّهِ','عَظِيمٌ'], n:3}, r:'khab', fr:'« Alors qu’auprès d’Allah, c’est énorme », puis « tu es d’un caractère éminent ». Dans le premier passage, il annonce quelque chose de هُوَ, un pronom : un pronom n’a pas d’adjectif.', arr:'هُوَ فِي الْأَوَّلِ خَبَرُ «هُوَ».'},
  {z:{k:'tap', ref:'3:113', words:['مِنْ','أَهْلِ','الْكِتَابِ','أُمَّةٌ','قَائِمَةٌ'], n:4}, o:{k:'tap', ref:'11:71', words:['وَامْرَأَتُهُ','قَائِمَةٌ'], n:1}, r:'khab', fr:'« … une communauté droite », puis « sa femme était debout ». امْرَأَتُهُ est défini, قَائِمَةٌ ne l’est pas.', arr:'«امْرَأَتُهُ» مَعْرِفَةٌ، فَـ«قَائِمَةٌ» خَبَرٌ.'},
  {z:{k:'tap', ref:'21:30', words:['وَجَعَلْنَا','مِنَ','الْمَاءِ','كُلَّ','شَيْءٍ','حَيٍّ'], n:5}, o:{k:'tap', ref:'19:66', words:['لَسَوْفَ','أُخْرَجُ','حَيًّا'], n:2}, r:'hal', fr:'« Me fera-t-on sortir vivant ? », puis « Nous avons fait de l’eau toute chose vivante ». Dans le premier passage, il dit dans quel état « je » sortirai.', arr:'هُوَ فِي الْأَوَّلِ حَالٌ مِنَ الضَّمِيرِ الْمُسْتَتِرِ.'},
  {z:{k:'tap', ref:'34:46', words:['بَيْنَ','يَدَيْ','عَذَابٍ','شَدِيدٍ'], n:3}, o:{k:'tap', ref:'14:7', words:['إِنَّ','عَذَابِي','لَشَدِيدٌ'], n:2}, r:'khab', fr:'« … à l’approche d’un châtiment sévère », puis « Mon châtiment est sévère ». عَذَابِي, « Mon châtiment », est défini : شَدِيدٌ est le خَبَرٌ de إِنَّ.', arr:'«عَذَابِي» مَعْرِفَةٌ، فَـ«شَدِيدٌ» خَبَرُ «إِنَّ».'},
  {z:{k:'tap', ref:'6:97', words:['قَدْ','فَصَّلْنَا','الْآيَاتِ','لِقَوْمٍ','يَعْلَمُونَ'], n:4}, o:{k:'tap', ref:'2:75', words:['وَهُمْ','يَعْلَمُونَ'], n:1}, r:'khab', fr:'« … alors qu’ils savent », puis « pour des gens qui savent ». Le même verbe : il annonce après هُمْ, il décrit après قَوْمٍ, indéfini.', arr:'الْجُمْلَةُ فِي الْأَوَّلِ خَبَرُ «هُمْ»، وَفِي الثَّانِي نَعْتٌ لِـ«قَوْمٍ».'},
  {z:{k:'tap', ref:'24:35', words:['يُوقَدُ','مِنْ','شَجَرَةٍ','مُبَارَكَةٍ'], n:3}, o:{k:'tap', ref:'19:31', words:['وَجَعَلَنِي','مُبَارَكًا'], n:1}, r:'zm2', fr:'« … allumée grâce à un arbre béni », puis « Il m’a rendu béni ». جَعَلَ a deux compléments (leçon 12) : « moi », puis « béni ».', arr:'هُوَ فِي الثَّانِي الْمَفْعُولُ بِهِ الثَّانِي لِـ«جَعَلَ».'},
  {z:{k:'tap', ref:'85:11', words:['ذَٰلِكَ','الْفَوْزُ','الْكَبِيرُ'], n:2}, o:{k:'tap', ref:'2:217', words:['قُلْ','قِتَالٌ','فِيهِ','كَبِيرٌ'], n:3}, r:'khab', fr:'« Dis : y combattre est grave », puis « voilà le grand succès ». Dans le premier passage, ils sont tous deux indéfinis, mais c’est فِيهِ qui décrit قِتَالٌ ; كَبِيرٌ annonce.', arr:'«قِتَالٌ» مُبْتَدَأٌ وُصِفَ بِـ«فِيهِ»، وَ«كَبِيرٌ» خَبَرُهُ.'},
  {z:{k:'tap', ref:'88:10', words:['فِي','جَنَّةٍ','عَالِيَةٍ'], n:2}, o:{k:'tap', ref:'7:120', words:['وَأُلْقِيَ','السَّحَرَةُ','سَاجِدِينَ'], n:2}, r:'hal', fr:'« … dans un Jardin élevé », puis « et les magiciens tombèrent prosternés ». السَّحَرَةُ est défini et au رَفْعٌ ; سَاجِدِينَ, indéfini et au نَصْبٌ.', arr:'«سَاجِدِينَ» نَكِرَةٌ مَنْصُوبَةٌ بَعْدَ مَعْرِفَةٍ: حَالٌ.'}
];
const ROLES = ['khab','hal','mdfi','zm2'];
const FORMS = SETS.natform;
const ASK = [
  {fr:'Question 1 : touche le نَعْتٌ, un mot ou un groupe.', ar:'السُّؤَالُ ١: الْمِسِ النَّعْتَ.'},
  {fr:'Question 2 : quel nom décrit-il ? Touche-le.', ar:'السُّؤَالُ ٢: الْمِسِ الْمَنْعُوتَ.'},
  {fr:'Question 3 : quelle est la forme de ce نَعْتٌ ?', ar:'السُّؤَالُ ٣: مَا نَوْعُ هَذَا النَّعْتِ؟'}];
const HINT = [
  {fr:'Demande « quel… ? » après chaque nom.', ar:'ضَعْ «مَوْصُوفٌ بِأَنَّهُ» قَبْلَ الْكَلِمَةِ.'},
  {fr:'Même état, même genre, tous deux définis ou tous deux indéfinis.', ar:'اِبْحَثْ عَنِ اسْمٍ يُوَافِقُهُ فِي الْإِعْرَابِ وَالتَّعْرِيفِ أَوِ التَّنْكِيرِ.'},
  {fr:'Un mot ? Une préposition et son nom ? Un groupe qui commence par un verbe, ou par un nom ?', ar:'أَكَلِمَةٌ وَاحِدَةٌ، أَمْ جَارٌّ وَمَجْرُورٌ، أَمْ جُمْلَةٌ تَبْدَأُ بِفِعْلٍ أَوْ بِاسْمٍ؟'}];
const ASK2 = [
  {fr:'Dans quel passage le mot coloré est-il un نَعْتٌ ?', ar:'فِي أَيِّ الْمَقْطَعَيْنِ تَكُونُ الْكَلِمَةُ الْمُلَوَّنَةُ نَعْتًا؟'},
  {fr:'Et dans l’autre passage, quel est son rôle ?', ar:'وَمَا مَوْقِعُهَا فِي الْمَقْطَعِ الْآخَرِ؟'}];
const HINT2 = [
  {fr:'Compare avec le nom d’avant : même état, tous deux définis ou tous deux indéfinis ?', ar:'قَارِنْهَا بِمَا قَبْلَهَا فِي الْإِعْرَابِ وَالتَّعْرِيفِ.'},
  {fr:'Est-ce qu’il annonce, qu’il montre un état, qu’il complète un nom sans أَلْ, ou qu’il complète un verbe ?', ar:'أَهِيَ خَبَرٌ، أَمْ حَالٌ، أَمْ مُضَافٌ إِلَيْهِ، أَمْ مَفْعُولٌ بِهِ؟'}];
if (saved.lab24){ L24.ui.lab.sk = saved.lab24.sk || {}; L24.ui.lab.st = saved.lab24.st || {}; L24.ui.lab.la = saved.lab24.la || {}; }
const keep = d => { saved.lab24 = {sk:d.sk, st:d.st, la:d.la}; persist(); };
const picker = (n, cur, done, attr) => `<div class="word-pick small5" role="group">${[...Array(n).keys()].map(i=>`<button type="button" ${attr}="${i}" class="${i===cur?'on':''} ${done[i]?'found':''}" aria-label="${T('Passage','الْمَقْطَعُ')} ${AN(i+1)}">${AN(i+1)}</button>`).join('')}</div>`;
const count = (o, n) => `<p class="step-label">${T(`${Object.keys(o).length} / ${n} réussis`,`${AN(Object.keys(o).length)} / ${AN(n)}`)}</p>`;
const nextBtn = () => `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l24next="1">${T('Suivant','التَّالِي')}</button></div>`;
const optBtn = (id, a, fr, d) => `<button type="button" data-l24a="${id}" class="${d.bad===id?'wrong':''}"><span lang="ar">${a}</span>${fr?T(`<small>${fr}</small>`,''):''}</button>`;
const ask = (d, hint, q) => `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(hint)}` : L(q)}</p>`;
const msg = w => `<div class="lab-msg">${T(w.fr, w.arr)}</div>`;
const catBtns = (ks, d) => `<div class="signs ${ks.length===3?'':'c2'}" role="group">${ks.map(k=>optBtn(k, CATS[k].sar||CATS[k].ar, CATS[k].sfr||CATS[k].fr, d)).join('')}</div>`;
const chip = (c, t) => `<span class="chip ${CATS[c].col}">${ar(t||CATS[c].ar)}</span>`;
const swOf = d => d.sw || START(TUNE[d.k].t);
const labTune = d => {
  const w = TUNE[d.k], full = d.n===1, sw = full ? w.t : swOf(d);
  const off = sw.findIndex((x,i)=>x!==w.t[i]);
  return `${picker(TUNE.length, d.k, d.sk, 'data-l24k')}
    <div class="card" style="text-align:center;padding:8px 12px"><p style="margin:0">${T(`<b>« ${w.go[0]} »</b>`, w.go[1])}</p></div>
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq"><button type="button" lang="ar" disabled>${w.pre}</button><button type="button" lang="ar" disabled class="on ism">${w.n}</button><button type="button" lang="ar" disabled class="${full?'on mar':'todo'}">${form(w.a, sw)}</button></div>
      <div>${refTag(null)}</div>
      ${full ? msg(w) : ''}
    </div>
    ${full ? nextBtn() : `<p class="step-label" role="status">${d.bad!==null && off>=0 ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(DIALS[off].h)}` : T('Règle l’adjectif : quatre boutons à accorder avec le nom bleu.','اِضْبِطِ النَّعْتَ حَتَّى يُوَافِقَ الْمَنْعُوتَ.')}</p>
    ${DIALS.map((g,i)=>`<div class="signs ${g.o.length===2?'c2':''}" role="group" aria-label="${T(...g.t)}" style="margin-top:6px">${g.o.map((o,j)=>`<button type="button" data-l24r="${i}-${j}" aria-pressed="${sw[i]===j}" class="${sw[i]===j?'on':''}"><span lang="ar">${o[0]}</span>${T(`<small>${o[1]}</small>`,'')}</button>`).join('')}</div>`).join('')}
    <div class="center" style="margin-top:10px"><button class="btn" type="button" data-l24a="ok">${T('Vérifier l’accord','تَحَقَّقْ')}</button></div>`}
    ${count(d.sk, TUNE.length)}`;
};
const labFind = d => {
  const w = LAB[d.w], full = d.n===3;
  const cls = i => (d.n>1 && i===w.z) ? 'on ism' : d.n>0 && i===w.h ? 'on mar' : d.bad===String(i) ? 'wrong' : '';
  return `${picker(LAB.length, d.w, d.st, 'data-l24w')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" data-l24t="${i}" class="${cls(i)}" ${d.n>1?'disabled':''}>${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${full ? `<div style="margin-top:6px">${chip(w.s)}</div>${msg(w)}` : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT[d.n], ASK[d.n])}${d.n===2 ? catBtns(FORMS, d) : ''}`}
    ${count(d.st, LAB.length)}`;
};
/* Le خَبَرٌ est turquoise dans CATS, comme le نَعْتٌ : ici, on le montre en bleu pour les distinguer. */
const roleCol = r => r==='khab' ? 'raf' : CATS[r].col;
const duoOrder = x => x%2 ? ['o','z'] : ['z','o'];
const labDuo = d => {
  const w = DUO[d.x], full = d.n===2;
  const tile = (k, i) => { const p = w[k], c = d.n===0 ? 'oth' : k==='z' ? 'mar' : full ? roleCol(w.r) : 'oth';
    return `<div class="tap-words enq">${p.words.map((x,j)=>`<button type="button" lang="ar" disabled class="${j===p.n?`on ${c}`:''}">${x}</button>`).join('')}</div>
      <div><b class="small">${AN(i+1)}.</b> ${refTag(p.ref)} ${d.n>0 && k==='z' ? chip('nat') : ''}${full && k==='o' ? `<span class="chip ${roleCol(w.r)}">${ar(CATS[w.r].ar)}</span>` : ''}</div>`; };
  return `${picker(DUO.length, d.x, d.la, 'data-l24x')}
    <div class="lab-tile small5" id="tile">${duoOrder(d.x).map(tile).join('')}${full ? msg(w) : ''}</div>
    ${full ? nextBtn() : `${ask(d, HINT2[d.n], ASK2[d.n])}
    ${d.n===0 ? `<div class="signs c2" role="group">${optBtn('p0', T('1','الْأَوَّلُ'), 'le premier', d)}${optBtn('p1', T('2','الثَّانِي'), 'le second', d)}</div>` : catBtns(ROLES, d)}`}
    ${count(d.la, DUO.length)}`;
};
const TABS = [
  {t:['Accorder','الْمُطَابَقَةُ'], h:['Les quatre réglages','أَرْبَعَةُ مَفَاتِيحَ'], p:['L’adjectif est déréglé. Règle-le jusqu’à ce qu’il suive son nom.','النَّعْتُ لَا يُوَافِقُ مَنْعُوتَهُ. فَاضْبِطْهُ.'], f:labTune},
  {t:['Trouver','الْبَحْثُ'], h:['Qui décrit qui ?','أَيْنَ النَّعْتُ وَالْمَنْعُوتُ؟'], p:['Trouve l’adjectif, puis le nom qu’il décrit, puis sa forme.','عَيِّنِ النَّعْتَ، ثُمَّ الْمَنْعُوتَ، ثُمَّ نَوْعَ النَّعْتِ.'], f:labFind},
  {t:['Ou pas ?','نَعْتٌ أَمْ لَا؟'], h:['Adjectif, ou sosie ?','كَلِمَةٌ وَمَوْقِعَانِ'], p:['Deux passages, deux mots qui se ressemblent. Un seul est un نَعْتٌ.','كَلِمَتَانِ مُتَشَابِهَتَانِ فِي مَوْضِعَيْنِ، وَإِحْدَاهُمَا فَقَطْ نَعْتٌ.'], f:labDuo}
];
L24.renderLab = () => {
  const d = L24.ui.lab, t = TABS[d.m];
  return `
    <p class="kicker">${T('Étape 3 · Laboratoire de l’adjectif','الْخُطْوَةُ ٣ · مُخْتَبَرُ النَّعْتِ')}</p>
    <h1>${T(...t.h)}</h1>
    <div class="lab-tabs c3" role="group">${TABS.map((x,i)=>`<button type="button" class="ghost ${d.m===i?'on':''}" aria-pressed="${d.m===i}" data-l24m="${i}">${T(...x.t)}</button>`).join('')}</div>
    <div class="prof">${PROF()}<p>${T(...t.p)}</p></div>
    ${t.f(d)}`;
};
L24.onClick = e => {
  const d = L24.ui.lab, hit = k => { const b = e.target.closest(`[data-l24${k}]`); return b && b.dataset['l24'+k]; };
  const go = o => { Object.assign(d, {n:0, bad:null, sw:null}, o); render(); return true; };
  const next = (n, cur, done) => { const left = [...Array(n).keys()].map(k=>(cur+1+k)%n); return left.find(k=>!done[k]) ?? left[0]; };
  const m = hit('m'), pk = hit('k'), pw = hit('w'), px = hit('x'), r = hit('r');
  if (m) return go({m:+m});
  if (pk) return go({k:+pk});
  if (pw) return go({w:+pw});
  if (px) return go({x:+px});
  if (hit('next')) return go([{k:next(TUNE.length, d.k, d.sk)}, {w:next(LAB.length, d.w, d.st)}, {x:next(DUO.length, d.x, d.la)}][d.m]);
  if (r){ const [i, j] = r.split('-').map(Number); d.sw = swOf(d).slice(); d.sw[i] = j; d.bad = null; render(true); return true; }
  const v = hit('t') || hit('a'); if (!v) return false;
  const good = d.m===0 ? swOf(d).every((x,i)=>x===TUNE[d.k].t[i])
    : v === (d.m===1 ? [String(LAB[d.w].h), String(LAB[d.w].z), LAB[d.w].s] : ['p'+duoOrder(d.x).indexOf('z'), DUO[d.x].r])[d.n];
  if (good){
    d.n++; d.bad = null;
    if (d.n===[1,3,2][d.m]){ [d.sk, d.st, d.la][d.m][[d.k, d.w, d.x][d.m]] = 1; keep(d); }
  } else d.bad = v;
  render(true); return true;
};

/* ---------- 4. Versets ---------- */
L24.exTitle = {fr:'L’adjectif dans le Coran', ar:'النَّعْتُ فِي الْآيَاتِ'};
L24.exProf = {fr:'Dans chaque verset, cherche le nom décrit, en bleu, puis ce qui le décrit, en turquoise : un mot, ou parfois toute une phrase.',
              ar:'عَيِّنِ الْمَنْعُوتَ ثُمَّ النَّعْتَ، وَانْظُرْ كَيْفَ يَتْبَعُهُ.'};
L24.exLegend = () => `<div class="legend">${['mnt','nat','fiil','mafb','hj','reste'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …]) */
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', note); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], x[2]));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
const LUI = ['Son sujet est caché : هُوَ.','وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ».'];
const AVANT = ['Avec son pronom, il forme le خَبَرٌ, placé en tête.','وَشِبْهُ الْجُمْلَةِ خَبَرٌ مُقَدَّمٌ.'];
L24.verses = [
  {ref:'1:6', tr:'Guide-nous sur le chemin droit.', words:[
    M('اهْدِنَا', [['اهْدِ',V(Q('amr','ill')),['Son sujet est caché : أَنْتَ.','وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «أَنْتَ».']],['نَا',as('mafb',X('maf1','nasb','suk'))]]),
    M('الصِّرَاطَ', MN(U('maf2','nasb','fatha'))),
    M('الْمُسْتَقِيمَ', NT('nasb','fatha'), ['Défini et au نَصْبٌ, comme الصِّرَاطَ.','وَهُوَ تَابِعٌ لِـ«الصِّرَاطَ».'])]},
  {ref:'85:21', tr:'C’est plutôt un Coran glorieux.', words:[
    M('بَلْ', H('suk')),
    M('هُوَ', O(X('mub','raf','fat'))),
    M('قُرْآنٌ', MN(U('khab','raf','damma'))),
    M('مَجِيدٌ', NT('raf','damma'), ['Indéfini et au رَفْعٌ, comme قُرْآنٌ.','وَهُوَ تَابِعٌ لِـ«قُرْآنٌ».'])]},
  {ref:'50:1', tr:'… par le Coran glorieux !', words:[
    M('وَالْقُرْآنِ', [['وَ',as('hjq',Q('harf','fat')),['Le وَ du serment.','وَهِيَ وَاوُ الْقَسَمِ.']],['الْقُرْآنِ',MN(U('majr','jarr','kasra'))]]),
    M('الْمَجِيدِ', NT('jarr','kasra'), ['Le même adjectif qu’en 85:21, cette fois avec أَلْ et une kasra.','وَهُوَ تَابِعٌ لِـ«الْقُرْآنِ».'])]},
  {ref:'114:4', tr:'… contre le mal du tentateur furtif.', words:[
    M('مِنْ', J('suk')),
    M('شَرِّ', MJ('kasra'), ['Il est annexé à ce qui suit.','وَهُوَ مُضَافٌ.']),
    M('الْوَسْوَاسِ', MN(U('mdf','jarr','kasra'))),
    M('الْخَنَّاسِ', NT('jarr','kasra'), ['Il décrit الْوَسْوَاسِ, pas شَرِّ.','وَهُوَ تَابِعٌ لِـ«الْوَسْوَاسِ».'])]},
  {ref:'88:12', tr:'Il s’y trouve une source coulante.', words:[
    M('فِيهَا', [['فِيـ',J('suk')],['ـهَا',PR('suk'),AVANT]]),
    M('عَيْنٌ', MN(U('mubm','raf','damma')), ['Un nom féminin, même sans ة.','وَهِيَ مُؤَنَّثَةٌ.']),
    M('جَارِيَةٌ', NT('raf','damma'), ['Son ة suit le féminin de عَيْنٌ.','وَهُوَ تَابِعٌ لِـ«عَيْنٌ» فِي التَّأْنِيثِ أَيْضًا.'])]},
  {ref:'88:13', tr:'Il s’y trouve des lits surélevés.', words:[
    M('فِيهَا', [['فِيـ',J('suk')],['ـهَا',PR('suk'),AVANT]]),
    M('سُرُرٌ', MN(U('mubm','raf','damma')), ['Le pluriel de سَرِيرٌ, « lit ».','وَهُوَ جَمْعُ «سَرِيرٍ».']),
    M('مَرْفُوعَةٌ', NT('raf','damma'), ['Féminin singulier : le nom décrit est un pluriel de choses.','وَجَاءَ مُفْرَدًا مُؤَنَّثًا لِأَنَّ الْمَنْعُوتَ جَمْعُ غَيْرِ عَاقِلٍ.'])]},
  {ref:'55:66', tr:'Dans les deux se trouvent deux sources jaillissantes.', words:[
    M('فِيهِمَا', [['فِيـ',J('suk')],['ـهِمَا',PR('suk'),AVANT]]),
    M('عَيْنَانِ', MN(U('mubm','raf','alif'))),
    M('نَضَّاخَتَانِ', NT('raf','alif'), ['Un duel, féminin, comme عَيْنَانِ.','وَهُوَ مُثَنًّى مُؤَنَّثٌ مِثْلُ مَنْعُوتِهِ.'])]},
  {ref:'48:25', tr:'… Et sans des hommes croyants et des femmes croyantes…', words:[
    M('وَلَوْلَا', [['وَ',H('fat')],['لَوْلَا',H('suk'),['« S’il n’y avait pas… »','وَهُوَ حَرْفُ امْتِنَاعٍ لِوُجُودٍ.']]]),
    M('رِجَالٌ', MN(U('mub','raf','damma')), ['Son خَبَرٌ est sous-entendu : « présents ».','وَالْخَبَرُ مَحْذُوفٌ تَقْدِيرُهُ «مَوْجُودُونَ».']),
    M('مُؤْمِنُونَ', NT('raf','waw'), ['Même état que رِجَالٌ, avec un autre signe : le و.','اِتَّفَقَا فِي الرَّفْعِ وَاخْتَلَفَتِ الْعَلَامَةُ.']),
    M('وَنِسَاءٌ', [['وَ',H('fat')],['نِسَاءٌ',MN(U('atf','raf','damma'))]]),
    M('مُؤْمِنَاتٌ', NT('raf','damma'))]},
  {ref:'105:3', tr:'Il envoya contre eux des oiseaux par vagues…', words:[
    M('وَأَرْسَلَ', [['وَ',H('fat')],['أَرْسَلَ',V(Q('madi','fat')),LUI]]),
    M('عَلَيْهِمْ', [['عَلَيْـ',J('suk')],['ـهِمْ',PR('suk')]]),
    M('طَيْرًا', MN(U('maf','nasb','fatha'))),
    M('أَبَابِيلَ', NT('nasb','fatha'), ['Pas de tanwîn : ce mot n’en prend jamais.','وَهُوَ مَمْنُوعٌ مِنَ الصَّرْفِ.'])]},
  {ref:'105:4', tr:'… qui leur lançaient des pierres d’argile.', words:[
    M('تَرْمِيهِمْ', [['تَرْمِيـ',as('nfi',U('mud','raf','dammaq')),['Toute la phrase décrit طَيْرًا, au verset précédent : c’est son second نَعْتٌ.','وَالْجُمْلَةُ نَعْتٌ ثَانٍ لِـ«طَيْرًا» فِي الْآيَةِ السَّابِقَةِ.']],['ـهِمْ',MX('suk')]]),
    M('بِحِجَارَةٍ', [['بِـ',J('kas')],['حِجَارَةٍ',MN(U('majr','jarr','kasra'))]]),
    M('مِنْ', as('nshi',Q('harf','suk')), ['Avec سِجِّيلٍ, il décrit حِجَارَةٍ.','وَشِبْهُ الْجُمْلَةِ نَعْتٌ لِـ«حِجَارَةٍ».']),
    M('سِجِّيلٍ', as('nshi',U('majr','jarr','kasra')))]},
  {ref:'104:6', tr:'(C’est) le feu d’Allah, attisé.', words:[
    M('نَارُ', MN(U('khab','raf','damma')), ['Le début est sous-entendu : هِيَ, « c’est ». Il est annexé à ce qui suit.','وَالْمُبْتَدَأُ مَحْذُوفٌ تَقْدِيرُهُ «هِيَ»، وَ«نَارُ» مُضَافٌ.']),
    M('اللَّهِ', MDF('kasra')),
    M('الْمُوقَدَةُ', NT('raf','damma'), ['Sa ḍamma et son ة renvoient à نَارُ.','وَهُوَ تَابِعٌ لِـ«نَارُ».'])]},
  {ref:'5:31', tr:'Allah envoya alors un corbeau qui grattait la terre…', words:[
    M('فَبَعَثَ', [['فَ',H('fat')],['بَعَثَ',V(Q('madi','fat'))]]),
    M('اللَّهُ', O(U('fail','raf','damma'))),
    M('غُرَابًا', MN(U('maf','nasb','fatha'))),
    M('يَبْحَثُ', as('nfi',U('mud','raf','damma')), ['Son sujet est caché : هُوَ, le corbeau. La phrase entière est un نَعْتٌ, en place de نَصْبٌ.','وَالْفَاعِلُ «هُوَ»، وَالْجُمْلَةُ نَعْتٌ فِي مَحَلِّ نَصْبٍ.']),
    M('فِي', J('suk')),
    M('الْأَرْضِ', MJ('kasra'))]},
  {ref:'14:24', tr:'… comme un bel arbre dont la racine est ferme et la ramure dans le ciel.', words:[
    M('كَشَجَرَةٍ', [['كَـ',J('fat')],['شَجَرَةٍ',MN(U('majr','jarr','kasra'))]]),
    M('طَيِّبَةٍ', NT('jarr','kasra'), ['Premier نَعْتٌ : un seul mot.','وَهُوَ نَعْتٌ أَوَّلُ.']),
    M('أَصْلُهَا', [['أَصْلُ',as('nis',U('mub','raf','damma')),['Il ouvre une petite phrase, second نَعْتٌ de شَجَرَةٍ.','وَالْجُمْلَةُ الِاسْمِيَّةُ نَعْتٌ ثَانٍ لِـ«شَجَرَةٍ».']],['هَا',MDX('suk'),['Il renvoie à l’arbre et fait le lien.','وَهُوَ الرَّابِطُ.']]]),
    M('ثَابِتٌ', as('nis',U('khab','raf','damma')), ['Il annonce : ce n’est pas lui, l’adjectif, mais toute la petite phrase.','وَالنَّعْتُ هُوَ الْجُمْلَةُ كُلُّهَا.']),
    M('وَفَرْعُهَا', [['وَ',H('fat')],['فَرْعُ',as('nis',U('mub','raf','damma')),['Il ouvre une phrase reliée à la précédente.','وَالْجُمْلَةُ مَعْطُوفَةٌ عَلَى مَا قَبْلَهَا.']],['هَا',MDX('suk')]]),
    M('فِي', J('suk')),
    M('السَّمَاءِ', MJ('kasra'), ['Avec فِي, il forme le خَبَرٌ de فَرْعُهَا.','وَشِبْهُ الْجُمْلَةِ خَبَرٌ.'])]},
  {ref:'2:21', tr:'… adorez votre Seigneur qui vous a créés…', words:[
    M('اعْبُدُوا', [['اعْبُدُ',V(Q('amr','nn'))],['وا',FX('suk')]]),
    M('رَبَّكُمُ', [['رَبَّ',MN(U('maf','nasb','fatha')),['Défini, car annexé au pronom.','وَهُوَ مَعْرِفَةٌ بِالْإِضَافَةِ.']],['كُمُ',MDX('suk'),['La ḍamma ne sert qu’à la liaison.','وَحُرِّكَتِ الْمِيمُ لِلْوَصْلِ.']]]),
    M('الَّذِي', as('nat',X('nat','nasb','suk')), ['« Qui » : un nom défini, comme le nom qu’il décrit.','وَهُوَ اسْمٌ مَوْصُولٌ.']),
    M('خَلَقَكُمْ', [['خَلَقَ',V(Q('madi','fat')),['Son sujet est caché : هُوَ. La phrase complète الَّذِي.','وَالْفَاعِلُ «هُوَ»، وَالْجُمْلَةُ صِلَةُ الْمَوْصُولِ.']],['كُمْ',MX('suk')]])]},
  {ref:'55:27', tr:'… et demeurera la Face de ton Seigneur, pleine de majesté et de noblesse.', words:[
    M('وَيَبْقَىٰ', [['وَ',H('fat')],['يَبْقَىٰ',V(U('mud','raf','dammaq'))]]),
    M('وَجْهُ', MN(U('fail','raf','damma')), ['Il est annexé à ce qui suit.','وَهُوَ مُضَافٌ.']),
    M('رَبِّكَ', [['رَبِّ',MDF('kasra')],['كَ',MDX('fat')]]),
    M('ذُو', NT('raf','waw'), ['Le و montre le رَفْعٌ : il suit وَجْهُ. C’est l’un des cinq noms.','وَهُوَ تَابِعٌ لِـ«وَجْهُ»، مِنَ الْأَسْمَاءِ الْخَمْسَةِ.']),
    M('الْجَلَالِ', MDF('kasra')),
    M('وَالْإِكْرَامِ', [['وَ',H('fat')],['الْإِكْرَامِ',O(U('atf','jarr','kasra'))]])]},
  {ref:'55:78', tr:'Béni soit le nom de ton Seigneur, Plein de majesté et de noblesse !', words:[
    M('تَبَارَكَ', V(Q('madi','fat'))),
    M('اسْمُ', O(U('fail','raf','damma')), ['Il est annexé à ce qui suit.','وَهُوَ مُضَافٌ.']),
    M('رَبِّكَ', [['رَبِّ',MN(U('mdf','jarr','kasra'))],['كَ',MDX('fat')]]),
    M('ذِي', NT('jarr','ya'), ['Le ي montre le جَرٌّ : il suit رَبِّ, pas اسْمُ. Une autre lecture transmise dit ذُو, qui suit alors اسْمُ.','وَهُوَ تَابِعٌ لِـ«رَبِّ». وَقُرِئَ «ذُو» نَعْتًا لِـ«اسْمُ».']),
    M('الْجَلَالِ', MDF('kasra')),
    M('وَالْإِكْرَامِ', [['وَ',H('fat')],['الْإِكْرَامِ',O(U('atf','jarr','kasra'))]])]}
];

/* ---------- 5. Exercices ---------- */
const C24 = (set,ref,pre,hl,post,a,fr,arr) => ({k:'choice', set, ref, pre, hl, post, a, why:{fr,ar:arr}});
const T24 = (ref, words, a, qf, qa, wf, wa) => ({k:'tap', ref, words, a, q:{fr:qf, ar:qa}, why:{fr:wf, ar:wa}});
/* La bonne réponse en premier : l'ordre est mélangé à l'affichage. */
const S24 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w24 = t => `<span class="ar" lang="ar" dir="rtl">${t}</span>`;
const TAPN = ['Touche le <b>نَعْتٌ</b>.','الْمِسِ <b>النَّعْتَ</b>.'];
const TAPM = ['Touche le nom <b>décrit</b>, le مَنْعُوتٌ.','الْمِسِ <b>الْمَنْعُوتَ</b>.'];
L24.Q = [
  C24('natrole','89:27','يَا أَيَّتُهَا النَّفْسُ ','الْمُطْمَئِنَّةُ','','nat','« Ô âme apaisée ! » Quelle âme ? L’apaisée : tous deux définis, féminins, avec une ḍamma.','نَعْتٌ لِـ«النَّفْسُ».'),
  C24('natrole','98:5','وَذَٰلِكَ دِينُ ','الْقَيِّمَةِ','','mdfi','« Et voilà la religion de droiture. » دِينُ n’a pas de أَلْ, et sa fin est différente : ils sont annexés.','«دِينُ» مُضَافٌ، وَ«الْقَيِّمَةِ» مُضَافٌ إِلَيْهِ.'),
  C24('natrole','2:163','وَإِلَٰهُكُمْ إِلَٰهٌ ','وَاحِدٌ','','nat','« Votre Dieu est un Dieu unique. » Il décrit إِلَٰهٌ, indéfini comme lui. C’est إِلَٰهٌ, le خَبَرٌ.','«إِلَٰهٌ» خَبَرٌ، وَ«وَاحِدٌ» نَعْتٌ لَهُ.'),
  C24('natrole','2:19','وَاللَّهُ ','مُحِيطٌ',' بِالْكَافِرِينَ','khab','« Allah cerne les mécréants. » Le nom est défini, مُحِيطٌ ne l’est pas : il annonce.','«اللَّهُ» مَعْرِفَةٌ، فَـ«مُحِيطٌ» خَبَرٌ.'),
  C24('natrole','19:33','وَيَوْمَ أُبْعَثُ ','حَيًّا','','hal','« … et le jour où je serai ressuscité, vivant. » Il décrit « je », un pronom : c’est un état, pas un adjectif.','صَاحِبُهُ ضَمِيرٌ، فَهُوَ حَالٌ.'),
  C24('natrole','7:120','وَأُلْقِيَ السَّحَرَةُ ','سَاجِدِينَ','','hal','« Et les magiciens tombèrent prosternés. » السَّحَرَةُ est défini et au رَفْعٌ ; lui est indéfini et au نَصْبٌ.','اِخْتَلَفَا فِي التَّعْرِيفِ وَالْإِعْرَابِ.'),
  C24('natrole','85:11','ذَٰلِكَ الْفَوْزُ ','الْكَبِيرُ','','nat','« Voilà le grand succès. » Deux أَلْ, deux ḍammas.','نَعْتٌ لِـ«الْفَوْزُ».'),
  C24('natrole','12:109','وَلَدَارُ ','الْآخِرَةِ',' خَيْرٌ','mdfi','« La demeure de l’au-delà est meilleure. » Un premier nom sans أَلْ ni tanwîn, un second au جَرٌّ : annexion.','«دَارُ» مُضَافٌ.'),
  C24('natrole','24:15','وَهُوَ عِنْدَ اللَّهِ ','عَظِيمٌ','','khab','« Alors qu’auprès d’Allah, c’est énorme. » Qu’annonce-t-on de هُوَ ? Qu’il est énorme.','خَبَرُ «هُوَ».'),
  C24('natform','98:2','يَتْلُو صُحُفًا ','مُطَهَّرَةً','','nmuf','« … qui récite des feuilles purifiées. » Un seul mot. Et un féminin singulier, car صُحُفًا est un pluriel de choses.','اسْمٌ مُفْرَدٌ مُؤَنَّثٌ، لِأَنَّ «صُحُفًا» جَمْعُ غَيْرِ عَاقِلٍ.'),
  C24('natform','2:19','أَوْ كَصَيِّبٍ ','مِنَ السَّمَاءِ',' فِيهِ ظُلُمَاتٌ','nshi','« … ou comme une averse du ciel, pleine de ténèbres. » Une préposition et son nom. (On peut aussi rattacher مِنَ السَّمَاءِ à l’action contenue dans صَيِّبٍ, « tomber ».)','جَارٌّ وَمَجْرُورٌ، وَأَجَازَ بَعْضُهُمْ تَعْلِيقَهُ بِـ«صَيِّبٍ».'),
  C24('natform','2:48','وَاتَّقُوا يَوْمًا ','لَا تَجْزِي نَفْسٌ عَنْ نَفْسٍ شَيْئًا','','nfi','« Craignez un jour où nulle âme ne paiera pour une autre. » Un verbe et son sujet, après يَوْمًا, indéfini.','جُمْلَةٌ فِعْلِيَّةٌ نَعَتَتْ «يَوْمًا».'),
  C24('natform','9:108','فِيهِ رِجَالٌ ','يُحِبُّونَ أَنْ يَتَطَهَّرُوا','','nfi','« Il s’y trouve des hommes qui aiment se purifier. » رِجَالٌ est indéfini ; la phrase le décrit.','جُمْلَةٌ فِعْلِيَّةٌ نَعَتَتْ «رِجَالٌ».'),
  C24('natform','14:24','كَشَجَرَةٍ طَيِّبَةٍ ','أَصْلُهَا ثَابِتٌ','','nis','« … comme un bel arbre dont la racine est ferme. » Un مُبْتَدَأٌ et son خَبَرٌ.','جُمْلَةٌ اسْمِيَّةٌ نَعَتَتْ «شَجَرَةٍ».'),
  C24('natform','85:11','لَهُمْ جَنَّاتٌ ','تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ','','nfi','« À eux des jardins sous lesquels coulent les ruisseaux. » Le ـهَا renvoie aux jardins.','جُمْلَةٌ فِعْلِيَّةٌ نَعَتَتْ «جَنَّاتٌ».'),
  C24('natform','105:5','فَجَعَلَهُمْ كَعَصْفٍ ','مَأْكُولٍ','','nmuf','« Il les rendit pareils à de la paille mâchée. » Un seul mot, au جَرٌّ comme عَصْفٍ.','اسْمٌ مُفْرَدٌ مَجْرُورٌ مِثْلُ «عَصْفٍ».'),
  C24('natetat','111:3','سَيَصْلَىٰ نَارًا ','ذَاتَ',' لَهَبٍ','nasb','« Il brûlera dans un feu plein de flammes. » Comme نَارًا, complément du verbe : fatḥa.','نَعْتٌ لِـ«نَارًا» مَنْصُوبٌ.'),
  C24('natetat','83:5','لِيَوْمٍ ','عَظِيمٍ','','jarr','« … pour un jour immense. » لِـ met يَوْمٍ au جَرٌّ, et l’adjectif suit.','نَعْتٌ لِـ«يَوْمٍ» مَجْرُورٌ.'),
  C24('natetat','56:77','إِنَّهُ لَقُرْآنٌ ','كَرِيمٌ','','raf','« C’est un noble Coran. » قُرْآنٌ est le خَبَرٌ de إِنَّ : رَفْعٌ, et l’adjectif suit.','نَعْتٌ لِـ«قُرْآنٌ» مَرْفُوعٌ.'),
  C24('natetat','33:70','وَقُولُوا قَوْلًا ','سَدِيدًا','','nasb','« Et dites une parole juste. » Comme قَوْلًا.','نَعْتٌ لِـ«قَوْلًا» مَنْصُوبٌ.'),
  C24('natetat','24:1','وَأَنْزَلْنَا فِيهَا آيَاتٍ ','بَيِّنَاتٍ','','nasb','Piège ! « Nous y avons fait descendre des versets évidents. » آيَاتٍ est complément du verbe, donc au نَصْبٌ. Les pluriels en ـَات le montrent par une kasra (leçon 5).','جَمْعُ مُؤَنَّثٍ سَالِمٌ مَنْصُوبٌ بِالْكَسْرَةِ.'),
  C24('natetat','55:27','وَيَبْقَىٰ وَجْهُ رَبِّكَ ','ذُو',' الْجَلَالِ وَالْإِكْرَامِ','raf','Le و est le signe du رَفْعٌ pour les cinq noms : il suit وَجْهُ.','نَعْتٌ لِـ«وَجْهُ» مَرْفُوعٌ بِالْوَاوِ.'),
  T24('55:78',['تَبَارَكَ','اسْمُ','رَبِّكَ','ذِي','الْجَلَالِ'],2,'Touche le nom que décrit ذِي.','الْمِسِ الِاسْمَ الَّذِي نُعِتَ بِـ«ذِي».','Le ي montre le جَرٌّ. اسْمُ a une ḍamma : ce ne peut être lui.','«ذِي» مَجْرُورٌ، فَهُوَ نَعْتٌ لِـ«رَبِّكَ».'),
  T24('10:15',['إِنْ','عَصَيْتُ','رَبِّي','عَذَابَ','يَوْمٍ','عَظِيمٍ'],4,...TAPM,'« … le châtiment d’un jour immense. » Kasra et tanwîn : il décrit يَوْمٍ, pas عَذَابَ.','«عَظِيمٍ» مَجْرُورٌ، فَهُوَ نَعْتٌ لِـ«يَوْمٍ».'),
  T24('104:6',['نَارُ','اللَّهِ','الْمُوقَدَةُ'],0,...TAPM,'« Le feu d’Allah, attisé. » Une ḍamma et un ة : il décrit نَارُ.','«الْمُوقَدَةُ» نَعْتٌ لِـ«نَارُ».'),
  T24('18:46',['وَالْبَاقِيَاتُ','الصَّالِحَاتُ','خَيْرٌ','عِنْدَ','رَبِّكَ'],1,...TAPN,'« Les bonnes œuvres qui demeurent sont meilleures auprès de ton Seigneur. » خَيْرٌ est indéfini : c’est le خَبَرٌ.','«الصَّالِحَاتُ» نَعْتٌ، وَ«خَيْرٌ» خَبَرٌ.'),
  T24('79:16',['إِذْ','نَادَاهُ','رَبُّهُ','بِالْوَادِ','الْمُقَدَّسِ','طُوًى'],4,...TAPN,'« Quand son Seigneur l’appela, dans la vallée sacrée, Ṭuwâ. » طُوًى est le nom de la vallée : un بَدَلٌ, pas une qualité.','«الْمُقَدَّسِ» نَعْتٌ، وَ«طُوًى» بَدَلٌ.'),
  T24('95:3',['وَهَٰذَا','الْبَلَدِ','الْأَمِينِ'],1,'Touche le nom que décrit الْأَمِينِ.','الْمِسِ الِاسْمَ الَّذِي نُعِتَ بِـ«الْأَمِينِ».','« Et par cette cité sûre ! » Quelle est la qualité de la cité ? Elle est sûre.','«الْأَمِينِ» نَعْتٌ لِـ«الْبَلَدِ».'),
  S24('101:11',`Quelle est la formule de ${w24('حَامِيَةٌ')} dans ${w24('نَارٌ حَامِيَةٌ')} ?`,'مَا إِعْرَابُ «حَامِيَةٌ» فِي «نَارٌ حَامِيَةٌ»؟',
    [[phrase(U('nat','raf','damma')),'',''],[phrase(U('hal','nasb','fatha')),'',''],[phrase(U('mdf','jarr','kasra')),'','']],'Elle décrit نَارٌ et prend son état : le رَفْعٌ, par la ḍamma.','«حَامِيَةٌ» نَعْتٌ لِـ«نَارٌ»، مَرْفُوعٌ مِثْلُهَا.'),
  S24('88:13',`Dans ${w24('فِيهَا سُرُرٌ مَرْفُوعَةٌ')}, pourquoi l’adjectif est-il au féminin singulier ?`,'لِمَاذَا جَاءَ النَّعْتُ مُفْرَدًا مُؤَنَّثًا فِي «فِيهَا سُرُرٌ مَرْفُوعَةٌ»؟',
    [['جَمْعُ غَيْرِ عَاقِلٍ','le nom est un pluriel de choses',''],['الْمَنْعُوتُ مُفْرَدٌ','le nom est au singulier',''],['«مَرْفُوعَةٌ» حَالٌ','ce n’est pas un adjectif','']],'سُرُرٌ, « des lits », est un pluriel de choses. Son adjectif se met souvent au féminin singulier.','«سُرُرٌ» جَمْعُ «سَرِيرٍ»، وَهُوَ غَيْرُ عَاقِلٍ.'),
  S24('2:21',`« Votre Seigneur <b>qui</b> vous a créés » se dit ${w24('رَبَّكُمُ الَّذِي خَلَقَكُمْ')}. Pourquoi faut-il ${w24('الَّذِي')} ?`,'لِمَاذَا جِيءَ بِـ«الَّذِي» فِي «رَبَّكُمُ الَّذِي خَلَقَكُمْ»؟',
    [['الْمَنْعُوتُ مَعْرِفَةٌ','le nom décrit est défini',''],['الْمَنْعُوتُ نَكِرَةٌ','le nom décrit est indéfini',''],['الْفِعْلُ مَاضٍ','le verbe est au passé','']],'Après un indéfini, la phrase suffit : غُرَابًا يَبْحَثُ. Après un défini, il faut un نَعْتٌ défini : الَّذِي.','الْجُمْلَةُ تَنْعَتُ النَّكِرَةَ، أَمَّا الْمَعْرِفَةُ فَتُنْعَتُ بِـ«الَّذِي».'),
  S24(null,'Laquelle de ces formes veut dire « le livre utile », sans faire une phrase ?','أَيُّ هَذِهِ الْعِبَارَاتِ نَعْتٌ وَمَنْعُوتٌ؟',
    [['الْكِتَابُ النَّافِعُ','',''],['الْكِتَابُ نَافِعٌ','',''],['كِتَابُ النَّافِعِ','','']],'Deux أَلْ : adjectif. الْكِتَابُ نَافِعٌ est une phrase, « le livre est utile ». La troisième est une annexion.','الثَّانِيَةُ مُبْتَدَأٌ وَخَبَرٌ، وَالثَّالِثَةُ إِضَافَةٌ.'),
  S24(null,`« J’ai vu deux étudiantes appliquées. » Complète : ${w24('رَأَيْتُ طَالِبَتَيْنِ …')}`,'أَكْمِلْ: «رَأَيْتُ طَالِبَتَيْنِ …»',
    [['مُجْتَهِدَتَيْنِ','',''],['مُجْتَهِدَتَانِ','',''],['مُجْتَهِدَيْنِ','','']],'Féminin, duel, et نَصْبٌ : ـَتَيْنِ, comme طَالِبَتَيْنِ.','نَعْتٌ لِمُثَنًّى مُؤَنَّثٍ مَنْصُوبٍ بِالْيَاءِ.'),
  S24(null,'Lequel de ces mots ne peut <b>jamais</b> être décrit par un نَعْتٌ ?','أَيُّ هَذِهِ الْكَلِمَاتِ لَا يُنْعَتُ أَبَدًا؟',
    [['هُوَ','',''],['رَجُلٌ','',''],['الْبَيْتُ','','']],'هُوَ est un pronom. Le nom décrit est toujours un nom visible.','الْمَنْعُوتُ لَا يَكُونُ إِلَّا اسْمًا ظَاهِرًا، وَ«هُوَ» ضَمِيرٌ.')
];
L24.ui.quiz = newQuiz(L24.Q.length);

/* ---------- 6. Fiche ---------- */
const FT = (head, rows) => `<div class="tbl-wrap"><table>
    <thead><tr>${head.map(h=>`<th>${T(...h)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(r=>`<tr class="${r[0]}"><td class="fam">${ar(r[1])}</td><td>${T(r[2],r[3])}</td><td>${ar(r[4][0])} <small>${AN(r[4][1])}</small></td></tr>`).join('')}</tbody>
  </table></div>`;
L24.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="card"><p style="margin:0">${T('<b>Le نَعْتٌ donne une qualité du nom qui le précède, et le suit.</b> C’est l’un des quatre تَوَابِعُ, avec le mot relié, le mot qui insiste et le remplaçant. Test : « qu’on décrit comme… ».','<b>النَّعْتُ</b> وَصْفٌ يُبَيِّنُ صِفَةً فِي مَنْعُوتِهِ وَيَتْبَعُهُ. وَهُوَ أَحَدُ التَّوَابِعِ الْأَرْبَعَةِ. وَضَابِطُهُ: «مَوْصُوفٌ بِأَنَّهُ».')}</p></div>
  <p class="step-label">${T('Les quatre accords','الْمُطَابَقَةُ')}</p>
  ${FT([['Accord','الْمُطَابَقَةُ'],['Il copie','يَتْبَعُهُ فِي'],['Exemple','الْمِثَالُ']],[
    ['raf','الْإِعْرَابُ','l’état','الرَّفْعِ وَالنَّصْبِ وَالْجَرِّ',['صِرَاطٌ مُسْتَقِيمٌ','36:61']],
    ['mar','التَّعْرِيفُ','le أَلْ, ou son absence','التَّعْرِيفِ وَالتَّنْكِيرِ',['وَالْقُرْآنِ الْمَجِيدِ','50:1']],
    ['nak','الْجِنْسُ','le masculin ou le féminin','التَّذْكِيرِ وَالتَّأْنِيثِ',['عَيْنٌ جَارِيَةٌ','88:12']],
    ['far','الْعَدَدُ','un, deux ou plusieurs','الْإِفْرَادِ وَالتَّثْنِيَةِ وَالْجَمْعِ',['عَيْنَانِ نَضَّاخَتَانِ','55:66']]])}
  <p class="step-label">${T('Ses formes','صُوَرُهُ')}</p>
  ${FT([['Forme','الصُّورَةُ'],['C’est…','بَيَانُهَا'],['Exemple','الْمِثَالُ']],[
    ['mar','مُفْرَدٌ','un seul mot','كَلِمَةٌ وَاحِدَةٌ',['نَارٌ حَامِيَةٌ','101:11']],
    ['mar','شِبْهُ جُمْلَةٍ','une préposition et son nom','جَارٌّ وَمَجْرُورٌ',['بِحِجَارَةٍ مِنْ سِجِّيلٍ','105:4']],
    ['mar','جُمْلَةٌ','une phrase, après un indéfini','بَعْدَ نَكِرَةٍ',['غُرَابًا يَبْحَثُ','5:31']]])}
  <div class="note">${T(`Trois pièges. <b>1.</b> Plusieurs choses : souvent un féminin singulier, ${ar('سُرُرٌ مَرْفُوعَةٌ')} (88:13). <b>2.</b> Un premier nom sans أَلْ ni tanwîn : c’est une annexion, ${ar('وَلَدَارُ الْآخِرَةِ')} (12:109). <b>3.</b> Le nom défini, l’autre non : pense au خَبَرٌ ou au حَالٌ.`,
                         'اِنْتَبِهْ: <b>١.</b> جَمْعُ غَيْرِ الْعَاقِلِ يُنْعَتُ كَثِيرًا بِالْمُفْرَدِ الْمُؤَنَّثِ: «سُرُرٌ مَرْفُوعَةٌ». <b>٢.</b> «دَارُ الْآخِرَةِ» إِضَافَةٌ لَا نَعْتٌ. <b>٣.</b> إِذَا كَانَ الْأَوَّلُ مَعْرِفَةً وَالثَّانِي نَكِرَةً فَهُوَ خَبَرٌ أَوْ حَالٌ.')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Trouve le nom décrit, vérifie que les deux s’accordent, puis donne à l’adjectif l’état de son nom.',
        'عَيِّنِ الْمَنْعُوتَ، وَتَحَقَّقْ مِنَ الْمُطَابَقَةِ، ثُمَّ أَعْطِ النَّعْتَ إِعْرَابَ مَنْعُوتِهِ.')}
  </div>
  ${finishBlock(L24)}
  ${nextBlock(24)}`;

registerLesson(L24);
})();
