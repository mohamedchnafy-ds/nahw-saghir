/* lessons/27-al-badal.js
   Leçon 27 — الْبَدَلُ (livre p. 31 · PDF p. 55, bas ; p. 32 · PDF p. 57, haut, avec la remarque : il se fait aussi entre verbes)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre donne : la définition, le test (le mot remplacé peut partir), les quatre sortes, et le verbe.
   Le pronom de rappel, le nom après هَٰذَا, la phrase avec أَنْ, le عَطْفُ بَيَانٍ, la comparaison des suiveurs et les versets
   discutés sont des ajouts, signalés à l'élève. */
(function(){
const L27 = { id:'l27', idx:26, title:{fr:'Le remplaçant', ar:'الْبَدَلُ'}, titleAr:'الْبَدَلُ',
  labName:{fr:'Le test', ar:'الْمُخْتَبَرُ'},
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{m:0, k:0, w:0, x:0, n:0, bad:null, sk:{}, st:{}, la:{}} } };
const {Q, U, X, phrase, line, CARDS} = IRAB;

/* Raccourcis. V verbe ; FX son sujet, MX son complément (pronoms) ; MB mot remplacé, avec son rôle ; BD remplaçant (BX s'il est figé) ;
   J particule du جَرٌّ ; MJ, PR : nom, pronom après elle ; MDX pronom second d'une annexion ; H autre particule ; O : tout autre mot. */
const as = (c, o) => Object.assign({}, o, {c});
const V = o => as('fiil', o);
const FX = b => as('fail', X('fail','raf',b)), MX = b => as('mafb', X('maf','nasb',b));
const MB = o => as('mbdl', o), BD = (s, g) => as('bdal', U('bad',s,g)), BX = (s, b) => as('bdal', X('bad',s,b));
const O = o => as('reste', o), H = b => O(Q('harf', b));
const J = b => as('hj', Q('harf', b)), MJ = g => O(U('majr','jarr',g)), PR = b => O(X('pron','jarr',b));
const MDX = b => O(X('mdf','jarr',b));

/* ---------- 1. Carte ---------- */
L27.schema = {
  h1:{fr:'La carte : le remplaçant', ar:'الْخَرِيطَةُ: الْبَدَلُ'},
  prof:{fr:'Quatrième et dernier suiveur : le <b>بَدَلٌ</b>. C’est lui que la phrase vise ; le mot d’avant ne fait que lui préparer la place.',
        ar:'رَابِعُ التَّوَابِعِ: <b>الْبَدَلُ</b>، وَهُوَ الْمَقْصُودُ، وَمَا قَبْلَهُ تَمْهِيدٌ لَهُ.'}
};
L27.tree = N('الْبَدَلُ','le remplaçant','mar',I('Un suiveur : le mot que la phrase vise vraiment.','تَابِعٌ هُوَ الْمَقْصُودُ بِالْكَلَامِ.'),null,[
  N('الضَّابِطُ','le test','ism',I('Fais partir le mot d’avant : la phrase tient encore, et le بَدَلٌ prend sa place.','يَصِحُّ أَنْ يُحْذَفَ مَا قَبْلَهُ وَيَحُلَّ مَحَلَّهُ.'),[['لِأَخِيهِ هَارُونَ','7:142']]),
  N('أَنْوَاعُهُ','ses quatre sortes','nak',I('Demande-toi : quel lien entre les deux mots ?','بِحَسَبِ صِلَتِهِ بِالْمُبْدَلِ مِنْهُ.'),null,[
    N('كُلٌّ مِنْ كُلٍّ','le même',null,I('Les deux mots désignent exactement la même chose.','هُمَا شَيْءٌ وَاحِدٌ.'),[['أَخُوهُمْ نُوحٌ','26:106']]),
    N('بَعْضٌ مِنْ كُلٍّ','une partie',null,I('Le second est un morceau du premier.','الثَّانِي جُزْءٌ مِنَ الْأَوَّلِ.'),[['النَّاسَ بَعْضَهُمْ','2:251']]),
    N('اشْتِمَالٌ','ce qui s’y rattache',null,I('Ni le même, ni un morceau : une chose liée au premier.','شَيْءٌ يَتَعَلَّقُ بِالْأَوَّلِ، وَلَيْسَ جُزْءًا مِنْهُ.'),[['الشَّهْرِ الْحَرَامِ قِتَالٍ','2:217']]),
    N('غَلَطٌ','une erreur corrigée',null,I('La langue a glissé, on se reprend. Exemples à l’écran 5 du prof : le Coran n’en contient pas.','سَبَقَ اللِّسَانُ فَصُحِّحَ. وَلَا يَقَعُ فِي الْقُرْآنِ.'),null)
  ]),
  N('يَتْبَعُ مَا قَبْلَهُ','il copie l’état','harf',I('L’état du mot remplacé, le مُبْدَلٌ مِنْهُ.','يَتْبَعُ الْمُبْدَلَ مِنْهُ فِي الْإِعْرَابِ.'),null,[
    N('رَفْعًا','au رَفْعٌ','raf',I('Le mot remplacé est sujet.','الْمُبْدَلُ مِنْهُ فَاعِلٌ.'),[['أَخُوهُمْ صَالِحٌ','26:142']]),
    N('نَصْبًا','au نَصْبٌ','nasb',I('Le mot remplacé est complément du verbe.','الْمُبْدَلُ مِنْهُ مَفْعُولٌ بِهِ.'),[['الْكَعْبَةَ الْبَيْتَ','5:97']]),
    N('جَرًّا','au جَرٌّ','jarr',I('Le mot remplacé est second nom d’une annexion.','الْمُبْدَلُ مِنْهُ مُضَافٌ إِلَيْهِ.'),[['هَٰذَا الْبَيْتِ','106:3']]),
    N('جَزْمًا','au جَزْمٌ','jazm',I('Entre deux verbes : يُضَاعَفْ copie le جَزْمٌ de يَلْقَ, au verset d’avant.','بَيْنَ فِعْلَيْنِ: «يُضَاعَفْ» بَدَلٌ مِنْ «يَلْقَ» فِي الْآيَةِ قَبْلَهَا.'),[['يُضَاعَفْ لَهُ الْعَذَابُ','25:69']])
  ])
]);

/* ---------- 2. Le prof ---------- */
/* Phrase animée : [[mots, 'S:V', couleur, étiquette], …] ; la référence vient du premier groupe */
const SENT = (ws, tr) => `<div class="sentence" lang="ar" dir="rtl">${ws.map((w,i)=>`<span class="w ${w[2]}" style="--i:${i}"><span class="w-ar">${w[0]}</span><span class="w-tag">${w[3]}</span></span>`).join('')}</div>
  <p class="trans">${T(`« ${tr} » `,'')}${refTag(ws[0][1])}</p>`;
/* Fiche d'exemple : [couleur, [texte, 'S:V' ou null], étiquette arabe, {fr, ar}] */
const ROWS = rows => `<div class="glue">${rows.map((r,i)=>`<div class="card ${r[0]}" style="padding:10px 14px;border-inline-start:4px solid var(--c)">
    <div class="glue-row" style="border:0;padding:0;justify-content:space-between;background:none"><span class="glue-whole" style="--i:${i}">${r[1][0]}</span><span class="chip">${ar(r[2])}</span></div>
    <p class="small" style="margin:4px 0 0">${L(r[3])} ${refTag(r[1][1])}</p></div>`).join('')}</div>`;
const chip = (c, t) => `<span class="chip ${CATS[c].col}">${ar(t||CATS[c].ar)}</span>`;
L27.prof = [
  () => `${K2()}
    <h1>${T('Le mot vraiment visé','الْبَدَلُ: مَعْنَاهُ وَضَابِطُهُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('« Moïse dit à son frère… » Quel frère ? « … <b>Aaron</b>. » « Son frère » préparait le terrain. Celui à qui Moïse parle, c’est Aaron : voilà le mot visé.','«وَقَالَ مُوسَىٰ لِأَخِيهِ»، مَنْ أَخُوهُ؟ <b>«هَارُونَ»</b>. فَالْأَوَّلُ تَمْهِيدٌ، وَالثَّانِي هُوَ الْمَقْصُودُ.')}</p>
    </div>
    ${SENT([['وَقَالَ','7:142','oth','فِعْلٌ'],['مُوسَىٰ','7:142','oth','فَاعِلٌ'],['لِأَخِيهِ','7:142','ism','مُبْدَلٌ مِنْهُ'],['هَارُونَ','7:142','mar','بَدَلٌ']],'Moïse dit à son frère, Aaron')}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`<b>Deux noms à retenir.</b> Le mot visé est le ${ar('بَدَلٌ')}, « remplaçant ». Celui d’avant, dont il peut prendre la place, est le ${ar('مُبْدَلٌ مِنْهُ')}.`,'الْمَقْصُودُ هُوَ <b>الْبَدَلُ</b>، وَالَّذِي قَبْلَهُ هُوَ <b>الْمُبْدَلُ مِنْهُ</b>.')}</p></div>
    <p class="step-label">${T('Le test','الضَّابِطُ')}</p>
    <div class="card mar"><p style="margin:0">${T(`Fais partir le premier : la phrase tient encore. « Khalid, mon voisin, est venu » se dit ${ar('جَاءَ جَارِي خَالِدٌ')}. Sans « mon voisin », il reste ${ar('جَاءَ خَالِدٌ')} : c’est complet, et l’essentiel est dit.`,'اِحْذِفِ الْأَوَّلَ يَبْقَ الْكَلَامُ صَحِيحًا: «جَاءَ جَارِي خَالِدٌ»، ثُمَّ «جَاءَ خَالِدٌ».')} ${refTag(null)}</p></div>
    <div class="note">${T('Ce test est un outil pour comprendre. On ne retire rien à un verset quand on le récite, et chaque mot y a son sens.','هَذَا الِاخْتِبَارُ لِلْفَهْمِ فَقَطْ، وَلِكُلِّ كَلِمَةٍ فِي الْقُرْآنِ مَعْنَاهَا.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Sorte 1 : c’est le même','بَدَلُ كُلٍّ مِنْ كُلٍّ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Mets un signe « égal » entre les deux mots. Leur frère = Noé. Si l’égalité est juste, c’est un <b>بَدَلُ كُلٍّ مِنْ كُلٍّ</b>, « le tout pour le tout ».','ضَعْ بَيْنَهُمَا عَلَامَةَ «يُسَاوِي»: أَخُوهُمْ = نُوحٌ. فَهَذَا <b>بَدَلُ كُلٍّ مِنْ كُلٍّ</b>.')}</p>
    </div>
    ${ROWS([['nak',['إِذْ قَالَ لَهُمْ أَخُوهُمْ نُوحٌ','26:106'],'أَخُوهُمْ = نُوحٌ',{fr:'« Quand leur frère, Noé, leur dit… » Une seule personne, nommée deux fois.',ar:'هُمَا شَخْصٌ وَاحِدٌ.'}],
            ['nak',['صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ','1:7'],'الصِّرَاطَ = صِرَاطَ',{fr:'Verset 6 : « Guide-nous sur le droit chemin ». Verset 7 : « le chemin de ceux que Tu as comblés ». Le même chemin, dit plus précisément.',ar:'بَدَلٌ مِنَ «الصِّرَاطَ» فِي الْآيَةِ السَّادِسَةِ.'}],
            ['nak',['نَاصِيَةٍ كَاذِبَةٍ خَاطِئَةٍ','96:16'],'النَّاصِيَةِ = نَاصِيَةٍ',{fr:'Verset 15 : « par le toupet ». Verset 16 : « un toupet menteur, pécheur ». Le premier est défini, le second indéfini : c’est permis.',ar:'بَدَلٌ مِنَ «النَّاصِيَةِ» فِي الْآيَةِ قَبْلَهَا، وَهُوَ نَكِرَةٌ مِنْ مَعْرِفَةٍ.'}]])}
    <p class="step-label">${T('Très fréquent : après « ce, cette »','بَعْدَ اسْمِ الْإِشَارَةِ')}</p>
    ${ROWS([['nak',['رَبَّ هَٰذَا الْبَيْتِ','106:3'],'هَٰذَا = الْبَيْتِ',{fr:'« … le Seigneur de cette Maison. » هَٰذَا montre du doigt, الْبَيْتِ dit quoi : il est بَدَلٌ de هَٰذَا.',ar:'«الْبَيْتِ» بَدَلٌ مِنْ «هَٰذَا».'}]])}
    <div class="note">${T('Tu liras aussi le nom <b>مُطَابِقٌ</b>, « identique », pour cette sorte. Et pour un nom comme نُوحٌ ou هَارُونَ, certains livres disent <b>عَطْفُ بَيَانٍ</b>, « suiveur qui éclaire » : l’état est le même. Après هَٰذَا, d’autres disent نَعْتٌ. Ces précisions complètent le livre.','وَيُسَمَّى أَيْضًا <b>الْبَدَلَ الْمُطَابِقَ</b>. وَيُعْرِبُ بَعْضُهُمْ مِثْلَ «نُوحٌ» <b>عَطْفَ بَيَانٍ</b>، وَالِاسْمَ بَعْدَ الْإِشَارَةِ نَعْتًا. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Sorte 2 : un morceau','بَدَلُ بَعْضٍ مِنْ كُلٍّ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Cette fois, l’égalité est fausse. Le second mot n’est qu’<b>une partie</b> du premier : d’abord l’ensemble, puis la part que l’on vise.','لَيْسَا شَيْئًا وَاحِدًا، بَلِ الثَّانِي <b>جُزْءٌ</b> مِنَ الْأَوَّلِ.')}</p>
    </div>
    ${ROWS([['harf',['وَلَوْلَا دَفْعُ اللَّهِ النَّاسَ بَعْضَهُمْ بِبَعْضٍ','2:251'],'بَعْضُ النَّاسِ',{fr:'« Si Allah ne repoussait pas les gens, les uns par les autres… » Les gens, puis une partie d’entre eux.',ar:'«بَعْضَ» جُزْءٌ مِنَ «النَّاسَ».'}],
            ['harf',['وَارْزُقْ أَهْلَهُ مِنَ الثَّمَرَاتِ مَنْ آمَنَ مِنْهُمْ','2:126'],'مَنْ آمَنَ',{fr:'« Accorde des fruits à ses habitants, à ceux d’entre eux qui croient. » Pas tous : les croyants parmi eux.',ar:'«مَنْ» بَدَلٌ مِنْ «أَهْلَ»، أَيِ الْمُؤْمِنِينَ مِنْهُمْ.'}],
            ['harf',['وَلِلَّهِ عَلَى النَّاسِ حِجُّ الْبَيْتِ مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا','3:97'],'مَنِ اسْتَطَاعَ',{fr:'« Le pèlerinage à la Maison est un devoir des gens envers Allah, pour ceux qui en ont les moyens. » Le devoir vise une partie des gens. Remarque la distance entre les deux mots.',ar:'«مَنْ» بَدَلٌ مِنَ «النَّاسِ»، وَالتَّقْدِيرُ: «مِنْهُمْ».'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`<b>Le fil qui les relie.</b> Un petit pronom ramène au mot remplacé : ${ar('بَعْضَهُمْ')}, « une partie <b>d’eux</b> ». En 3:97, il est sous-entendu : « parmi eux ». La sorte 1 n’en a pas besoin.`,'<b>لَا بُدَّ مِنْ ضَمِيرٍ</b> يَعُودُ عَلَى الْمُبْدَلِ مِنْهُ، ظَاهِرٍ كَمَا فِي «بَعْضَهُمْ»، أَوْ مُقَدَّرٍ. أَمَّا بَدَلُ الْكُلِّ فَلَا يَحْتَاجُ إِلَيْهِ.')}</p></div>
    <div class="note">${T('Le pronom de rappel complète le livre. En 3:97, d’autres analyses de مَنِ existent, mais celle-ci est commune aux trois livres que nous avons lus sur ce verset.','وَالْكَلَامُ عَلَى الضَّمِيرِ زِيَادَةٌ عَلَى الْكِتَابِ. وَفِي «مَنِ اسْتَطَاعَ» أَقْوَالٌ أُخْرَى.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Sorte 3 : ce qui s’y rattache','بَدَلُ الِاشْتِمَالِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Ni le même, ni un morceau. Le second est une chose <b>liée</b> au premier : ce qui s’y passe, ce qu’il contient, une de ses qualités. Un combat n’est pas un morceau de mois !','لَيْسَ هُوَ نَفْسَهُ وَلَا جُزْءًا مِنْهُ، بَلْ شَيْءٌ <b>يَتَعَلَّقُ بِهِ</b>: مَا يَقَعُ فِيهِ أَوْ صِفَةٌ لَهُ.')}</p>
    </div>
    ${ROWS([['fiil',['يَسْأَلُونَكَ عَنِ الشَّهْرِ الْحَرَامِ قِتَالٍ فِيهِ','2:217'],'مَا يَقَعُ فِيهِ',{fr:'« Ils t’interrogent sur le mois sacré : sur le fait d’y combattre. » La vraie question porte sur le combat. Le pronom de فِيهِ ramène au mois.',ar:'السُّؤَالُ عَنِ الْقِتَالِ، وَالْهَاءُ فِي «فِيهِ» تَعُودُ عَلَى الشَّهْرِ.'}],
            ['fiil',['النَّارِ ذَاتِ الْوَقُودِ','85:5'],'مَا يَحْوِيهِ',{fr:'Verset 4 : « les gens du Fossé ». Verset 5 : « du feu plein de combustible ». Le fossé contenait le feu. Le pronom est sous-entendu : « le feu <b>qui s’y trouvait</b> ».',ar:'بَدَلٌ مِنَ «الْأُخْدُودِ» فِي الْآيَةِ قَبْلَهَا، وَالتَّقْدِيرُ: «النَّارِ فِيهِ».'}]])}
    <p class="step-label">${T('Un petit groupe peut remplacer un mot','قَدْ يَكُونُ الْبَدَلُ مَصْدَرًا مُؤَوَّلًا')}</p>
    ${ROWS([['fiil',['يَعِدُكُمُ اللَّهُ إِحْدَى الطَّائِفَتَيْنِ أَنَّهَا لَكُمْ','8:7'],'أَنَّهَا لَكُمْ',{fr:'« Allah vous promet l’un des deux groupes : qu’il sera à vous. » أَنَّ et sa phrase valent un nom, « sa possession », et ce nom remplace إِحْدَى.',ar:'أَيْ: كَوْنَهَا لَكُمْ، وَهُوَ بَدَلٌ مِنْ «إِحْدَى».'}],
            ['fiil',['وَمَا أَنْسَانِيهُ إِلَّا الشَّيْطَانُ أَنْ أَذْكُرَهُ','18:63'],'أَنْ أَذْكُرَهُ',{fr:'« Seul le diable me l’a fait oublier : d’en parler. » أَنْ et son verbe valent « le fait d’en parler », et remplacent le petit هُ de أَنْسَانِيهُ.',ar:'أَيْ: ذِكْرَهُ، وَهُوَ بَدَلٌ مِنَ الْهَاءِ فِي «أَنْسَانِيهُ».'}]])}
    <div class="note">${T('Le mot اشْتِمَالٌ veut dire « englober ». Dans la vie courante : نَفَعَنِي الْأُسْتَاذُ عِلْمُهُ, « le maître m’a été utile, par son savoir ». Les groupes avec أَنْ et أَنَّ complètent le livre.','مِثَالٌ مِنْ غَيْرِ الْقُرْآنِ: «نَفَعَنِي الْأُسْتَاذُ عِلْمُهُ». وَالْمَصْدَرُ الْمُؤَوَّلُ زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Sorte 4 : « pardon, je voulais dire… »','بَدَلُ الْغَلَطِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Ta langue glisse, tu te reprends aussitôt. Le bon mot vient remplacer le mauvais, <b>dans le même état</b>. Aucun lien de sens entre les deux.','يَسْبِقُ لِسَانُكَ إِلَى كَلِمَةٍ ثُمَّ تُصَحِّحُهَا، فَتُعْطِي الثَّانِيَةَ <b>إِعْرَابَ الْأُولَى</b>.')}</p>
    </div>
    ${ROWS([['oth',['شَرِبْتُ الشَّايَ الْقَهْوَةَ',null],'غَلَطٌ',{fr:'« J’ai bu le thé… <b>le café</b>. » C’est du café que tu as bu.',ar:'أَرَدْتَ الْقَهْوَةَ، فَسَبَقَ لِسَانُكَ إِلَى الشَّايِ.'}],
            ['oth',['سَافَرْتُ يَوْمَ السَّبْتِ الْأَحَدِ',null],'غَلَطٌ',{fr:'« Je suis parti samedi… <b>dimanche</b>. » Même kasra pour les deux.',ar:'أَرَدْتَ يَوْمَ الْأَحَدِ.'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T('<b>Pas dans le Coran.</b> Cette sorte suppose une erreur de celui qui parle. La parole d’Allah en est exempte : tu ne la croiseras que dans les conversations.','<b>لَا يَقَعُ فِي الْقُرْآنِ</b>، لِأَنَّهُ يَقُومُ عَلَى الْخَطَإِ، وَكَلَامُ اللَّهِ مُنَزَّهٌ عَنْهُ.')}</p></div>
    <p class="step-label">${T('Choisir la sorte en trois questions','كَيْفَ تَعْرِفُ النَّوْعَ؟')}</p>
    <div class="card">
      <p style="margin:0 0 8px">${T(`<b>1.</b> Le second, est-ce le premier ? Oui : ${ar('كُلٌّ مِنْ كُلٍّ')}.`,'<b>١.</b> أَهُمَا شَيْءٌ وَاحِدٌ؟ فَهُوَ بَدَلُ <b>كُلٍّ مِنْ كُلٍّ</b>.')}</p>
      <p style="margin:0 0 8px">${T(`<b>2.</b> Sinon, en est-ce un morceau ? Oui : ${ar('بَعْضٌ مِنْ كُلٍّ')}.`,'<b>٢.</b> أَهُوَ جُزْءٌ مِنْهُ؟ فَهُوَ بَدَلُ <b>بَعْضٍ مِنْ كُلٍّ</b>.')}</p>
      <p style="margin:0">${T(`<b>3.</b> Sinon, y est-il lié ? Oui : ${ar('اشْتِمَالٌ')}. Aucun lien, on se corrige : ${ar('غَلَطٌ')}.`,'<b>٣.</b> أَيَتَعَلَّقُ بِهِ؟ فَهُوَ بَدَلُ <b>اشْتِمَالٍ</b>، وَإِلَّا فَهُوَ بَدَلُ <b>غَلَطٍ</b>.')}</p>
    </div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Il copie l’état, même entre verbes','يَتْبَعُهُ فِي الْإِعْرَابِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Comme tout suiveur, il prend l’état du mot d’avant. Trouve le rôle du مُبْدَلٌ مِنْهُ, et tu as l’état du بَدَلٌ.','هُوَ تَابِعٌ كَسَائِرِ التَّوَابِعِ، فَاعْرِفْ إِعْرَابَ الْمُبْدَلِ مِنْهُ تَعْرِفْ إِعْرَابَهُ.')}</p>
    </div>
    ${ROWS([['raf',['قَالَ لَهُمْ أَخُوهُمْ صَالِحٌ','26:142'],'مَرْفُوعٌ',{fr:'« Leur frère, Ṣâliḥ, leur dit… » أَخُو est sujet, au رَفْعٌ par le و ; صَالِحٌ aussi, par la ḍamma. Même état, autre signe.',ar:'«أَخُو» فَاعِلٌ مَرْفُوعٌ بِالْوَاوِ، وَ«صَالِحٌ» مَرْفُوعٌ بِالضَّمَّةِ.'}],
            ['nasb',['جَعَلَ اللَّهُ الْكَعْبَةَ الْبَيْتَ الْحَرَامَ','5:97'],'مَنْصُوبٌ',{fr:'« Allah a fait de la Kaaba, la Maison sacrée… » الْكَعْبَةَ est complément du verbe : fatḥa, et fatḥa.',ar:'«الْكَعْبَةَ» مَفْعُولٌ بِهِ، وَ«الْبَيْتَ» بَدَلٌ مَنْصُوبٌ.'}],
            ['jarr',['عَنِ الشَّهْرِ الْحَرَامِ قِتَالٍ فِيهِ','2:217'],'مَجْرُورٌ',{fr:'« … sur le mois sacré, sur le fait d’y combattre. » الشَّهْرِ est au جَرٌّ après عَنْ : kasra, et kasra.',ar:'«الشَّهْرِ» مَجْرُورٌ بِـ«عَنْ»، وَ«قِتَالٍ» بَدَلٌ مَجْرُورٌ.'}],
            ['jazm',['يُضَاعَفْ لَهُ الْعَذَابُ','25:69'],'مَجْزُومٌ',{fr:'Verset 68 : « Qui fait cela <b>trouvera</b> un châtiment ». Verset 69 : « le supplice lui <b>sera doublé</b> ». يَلْقَ est au جَزْمٌ, et يُضَاعَفْ, son بَدَلٌ, l’est aussi.',ar:'«يُضَاعَفْ» بَدَلٌ مِنْ «يَلْقَ» فِي الْآيَةِ قَبْلَهَا، وَهُوَ مَجْزُومٌ.'}]])}
    <div class="note">${T('Le livre le précise : relier, renforcer et remplacer se font aussi entre verbes. Pour يُضَاعَفْ, une autre lecture porte une ḍamma ; on y voit alors une phrase nouvelle. Tu étudieras le جَزْمٌ à la leçon 29.','نَبَّهَ الْكِتَابُ عَلَى أَنَّ الْعَطْفَ وَالتَّوْكِيدَ وَالْبَدَلَ تَقَعُ فِي الْفِعْلِ أَيْضًا. وَقُرِئَ «يُضَاعَفُ» بِالرَّفْعِ عَلَى الِاسْتِئْنَافِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Les quatre suiveurs côte à côte','التَّوَابِعُ الْأَرْبَعَةُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Tu les connais tous, maintenant. Ils copient tous l’état. Ce qui les sépare, c’est <b>ce qu’ils viennent faire</b>.','اِكْتَمَلَتِ التَّوَابِعُ. كُلُّهَا تَتْبَعُ فِي الْإِعْرَابِ، وَتَخْتَلِفُ فِي <b>الْغَرَضِ</b>.')}</p>
    </div>
    ${ROWS([['zah',['الْبَيْتَ الْحَرَامَ','5:97'],'نَعْتٌ',{fr:'« La Maison sacrée. » Il <b>décrit</b> : il donne une qualité (leçon 24).',ar:'يَصِفُ مَا قَبْلَهُ.'}],
            ['harf',['فِرْعَوْنَ وَثَمُودَ','85:18'],'مَعْطُوفٌ',{fr:'« Pharaon et Thamûd. » Il <b>ajoute</b>, derrière une particule (leçon 25).',ar:'يَأْتِي بَعْدَ حَرْفِ عَطْفٍ.'}],
            ['nak',['الْمَلَائِكَةُ كُلُّهُمْ','15:30'],'تَوْكِيدٌ',{fr:'« Les anges, tous. » Il <b>insiste</b>, par répétition ou avec l’un des sept mots (leçon 26).',ar:'يُقَوِّي مَا قَبْلَهُ.'}],
            ['mar',['الْكَعْبَةَ الْبَيْتَ','5:97'],'بَدَلٌ',{fr:'« La Kaaba, la Maison. » Il <b>prend la place</b> : c’est lui que l’on vise.',ar:'هُوَ الْمَقْصُودُ، وَيَحُلُّ مَحَلَّ مَا قَبْلَهُ.'}]])}
    <p class="step-label">${T('Attention aux noms propres','الْعَلَمُ لَيْسَ بَدَلًا دَائِمًا')}</p>
    ${ROWS([['raf',['قَالَ نُوحٌ رَبِّ إِنَّهُمْ عَصَوْنِي','71:21'],'فَاعِلٌ',{fr:'« Noé dit : Seigneur, ils m’ont désobéi. » Rien avant lui à remplacer : il est le sujet.',ar:'لَا مُبْدَلَ مِنْهُ قَبْلَهُ، فَهُوَ فَاعِلٌ.'}],
            ['jarr',['يَا أُخْتَ هَارُونَ','19:28'],'مُضَافٌ إِلَيْهِ',{fr:'« Ô sœur d’Aaron ! » La sœur n’est pas Aaron : c’est une annexion (leçon 23).',ar:'الْأُخْتُ غَيْرُ هَارُونَ، فَهُوَ مُضَافٌ إِلَيْهِ.'}]])}
    <div class="note">${T('La comparaison complète le livre.','وَهَذِهِ الْمُقَارَنَةُ زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Les cas discutés, puis la méthode','مَوَاضِعُ فِيهَا خِلَافٌ، ثُمَّ الطَّرِيقَةُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Sur ces versets, les savants proposent <b>plusieurs analyses</b>. Le بَدَلٌ en est une, souvent la plus courante. Aucun exercice noté ne porte dessus.','فِي هَذِهِ الْآيَاتِ <b>أَقْوَالٌ</b>، وَالْبَدَلُ أَحَدُهَا.')}</p>
    </div>
    ${ROWS([['oth',['ثُمَّ عَمُوا وَصَمُّوا كَثِيرٌ مِنْهُمْ','5:71'],'بَدَلٌ أَوْ غَيْرُهُ',{fr:'« Puis ils devinrent aveugles et sourds, beaucoup d’entre eux. » كَثِيرٌ remplace le و, « ils » ; ou bien il est le خَبَرٌ d’un mot sous-entendu ; d’autres avis existent.',ar:'بَدَلٌ مِنَ الْوَاوِ، وَقِيلَ: خَبَرٌ لِمُبْتَدَإٍ مَحْذُوفٍ، وَقِيلَ غَيْرُ ذَلِكَ.'}],
            ['oth',['نِصْفَهُ أَوِ انْقُصْ مِنْهُ قَلِيلًا','73:3'],'بَدَلٌ، وَلَكِنْ مِمَّ؟',{fr:'« … sa moitié, ou un peu moins. » Il remplace اللَّيْلَ, « la nuit », ou bien قَلِيلًا, « un peu », au verset d’avant.',ar:'بَدَلٌ مِنَ «اللَّيْلَ»، وَقِيلَ: مِنْ «قَلِيلًا».'}],
            ['oth',['رَسُولٌ مِنَ اللَّهِ','98:2'],'بَدَلٌ أَوْ خَبَرٌ',{fr:'Verset 1 : « la preuve évidente ». Verset 2 : « un Messager venu d’Allah ». Il remplace الْبَيِّنَةُ, ou il complète « c’est » sous-entendu.',ar:'بَدَلٌ مِنَ «الْبَيِّنَةُ»، وَقِيلَ: خَبَرٌ لِمُبْتَدَإٍ مَحْذُوفٍ.'}]])}
    <div class="card" style="margin-top:12px">
      <p style="margin:0 0 8px">${T('<b>1. Repère les deux mots.</b> Le premier peut-il partir, et le second prendre sa place ?','<b>١. عَيِّنِ الْبَدَلَ وَالْمُبْدَلَ مِنْهُ</b>: أَيَحُلُّ الثَّانِي مَحَلَّ الْأَوَّلِ؟')}</p>
      <p style="margin:0 0 8px">${T('<b>2. Nomme le lien.</b> Le même, un morceau, une chose liée, ou une erreur corrigée ?','<b>٢. عَيِّنِ النَّوْعَ</b>: كُلٌّ، أَمْ بَعْضٌ، أَمِ اشْتِمَالٌ، أَمْ غَلَطٌ؟')}</p>
      <p style="margin:0">${T('<b>3. Dis la formule.</b> « بَدَلٌ », puis l’état du mot remplacé, puis le signe.','<b>٣. أَعْرِبْهُ</b>: «بَدَلٌ»، ثُمَّ حُكْمُ الْمُبْدَلِ مِنْهُ، ثُمَّ الْعَلَامَةُ.')}</p>
    </div>
    ${CARDS([['نُوحٌ','26:106',BD('raf','damma')],['الْبَيْتَ','5:97',BD('nasb','fatha')],['قِتَالٍ','2:217',BD('jarr','kasra')]])}
    <div class="note">${T('Les versets discutés complètent le livre.','وَالْكَلَامُ عَلَى مَوَاضِعِ الْخِلَافِ زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`
];

/* ---------- 3. Laboratoire ----------
   Atelier 1, le test du livre (phrases d'école, jamais un verset) : z = mot remplacé, qui peut partir ; h = بَدَلٌ ; s = sorte ; r = phrase qui reste.
   Atelier 2, trois touches : h = place du بَدَلٌ ; z = place du mot remplacé ; s = leur état.
   Atelier 3 (duoOrder inverse l'affichage une fois sur deux) : z = passage où le mot est بَدَلٌ, o = l'autre, r = son rôle dans l'autre. */
const FILL = [
  {words:['حَضَرَ','صَدِيقِي','سَلِيمٌ'], z:1, h:2, s:'bkul', r:'حَضَرَ سَلِيمٌ', go:['Mon ami, Salîm, est venu.','مَنْ حَضَرَ؟'], fr:'Mon ami, c’est Salîm : le même.', arr:'الصَّدِيقُ هُوَ سَلِيمٌ.'},
  {words:['أَكَلْتُ','الرَّغِيفَ','نِصْفَهُ'], z:1, h:2, s:'bbad', r:'أَكَلْتُ نِصْفَهُ', go:['J’ai mangé le pain, la moitié.','مَاذَا أَكَلْتَ؟'], fr:'La moitié est un morceau du pain, et le ـهُ y ramène.', arr:'النِّصْفُ جُزْءٌ مِنَ الرَّغِيفِ.'},
  {words:['سَرَّنِي','الْعُصْفُورُ','صَوْتُهُ'], z:1, h:2, s:'bish', r:'سَرَّنِي صَوْتُهُ', go:['L’oiseau m’a charmé, par sa voix.','مَا الَّذِي سَرَّكَ؟'], fr:'La voix n’est ni l’oiseau, ni un morceau de lui : elle lui appartient.', arr:'الصَّوْتُ يَتَعَلَّقُ بِالْعُصْفُورِ، وَلَيْسَ جُزْءًا مِنْهُ.'},
  {words:['اشْتَرَيْتُ','خُبْزًا','لَبَنًا'], z:1, h:2, s:'bgal', r:'اشْتَرَيْتُ لَبَنًا', go:['J’ai acheté du pain… non, du lait.','أَرَدْتَ اللَّبَنَ فَسَبَقَ لِسَانُكَ'], fr:'Aucun lien : la langue a glissé, on corrige.', arr:'سَبَقَ اللِّسَانُ إِلَى «خُبْزًا» ثُمَّ صُحِّحَ.'},
  {words:['سَلَّمْتُ','عَلَى','جَارِنَا','يُوسُفَ'], z:2, h:3, s:'bkul', r:'سَلَّمْتُ عَلَى يُوسُفَ', go:['J’ai salué notre voisin, Yûsuf.','عَلَى مَنْ سَلَّمْتَ؟'], fr:'Le voisin, c’est Yûsuf. Il est bien au جَرٌّ : sa fatḥa en est le signe (leçon 5).', arr:'الْجَارُ هُوَ يُوسُفُ، وَهُوَ مَجْرُورٌ بِالْفَتْحَةِ.'},
  {words:['قَرَأْتُ','الْكِتَابَ','أَوَّلَهُ'], z:1, h:2, s:'bbad', r:'قَرَأْتُ أَوَّلَهُ', go:['J’ai lu le livre, le début.','أَقَرَأْتَهُ كُلَّهُ؟ لَا'], fr:'Le début est un morceau du livre.', arr:'أَوَّلُ الْكِتَابِ جُزْءٌ مِنْهُ.'},
  {words:['أَعْجَبَنِي','الْمُعَلِّمُ','صَبْرُهُ'], z:1, h:2, s:'bish', r:'أَعْجَبَنِي صَبْرُهُ', go:['Le maître m’a plu, par sa patience.','مَا الَّذِي أَعْجَبَكَ؟'], fr:'La patience est une qualité : elle n’est pas un morceau de lui.', arr:'الصَّبْرُ صِفَةٌ لَهُ، لَا جُزْءٌ مِنْهُ.'},
  {words:['سَافَرْنَا','يَوْمَ','السَّبْتِ','الْأَحَدِ'], z:2, h:3, s:'bgal', r:'سَافَرْنَا يَوْمَ الْأَحَدِ', go:['Nous sommes partis samedi… non, dimanche.','أَرَدْتَ الْأَحَدَ'], fr:'Dimanche n’est pas samedi : on se reprend. Le second garde la kasra du premier.', arr:'أَرَادَ الْأَحَدَ فَسَبَقَ لِسَانُهُ إِلَى السَّبْتِ.'},
  {words:['نَظَّفْتُ','الْغُرْفَةَ','أَرْضَهَا'], z:1, h:2, s:'bbad', r:'نَظَّفْتُ أَرْضَهَا', go:['J’ai nettoyé la chambre, le sol.','مَاذَا نَظَّفْتَ؟'], fr:'Le sol est une partie de la chambre.', arr:'الْأَرْضُ جُزْءٌ مِنَ الْغُرْفَةِ.'}
];
const LAB = [
  {k:'tap', ref:'26:106', words:['قَالَ','لَهُمْ','أَخُوهُمْ','نُوحٌ'], h:3, z:2, s:'raf', fr:'« Leur frère, Noé, leur dit… » Leur frère, c’est Noé. Le premier est sujet, au رَفْعٌ par le و.', arr:'«نُوحٌ» بَدَلٌ مِنْ «أَخُو»، وَهُوَ فَاعِلٌ.'},
  {k:'tap', ref:'5:97', words:['جَعَلَ','اللَّهُ','الْكَعْبَةَ','الْبَيْتَ','الْحَرَامَ'], h:3, z:2, s:'nasb', fr:'« Allah a fait de la Kaaba, la Maison sacrée… » La Kaaba, c’est la Maison. الْحَرَامَ, lui, décrit : c’est un نَعْتٌ.', arr:'«الْبَيْتَ» بَدَلٌ مِنَ «الْكَعْبَةَ»، وَ«الْحَرَامَ» نَعْتٌ.'},
  {k:'tap', ref:'7:142', words:['وَقَالَ','مُوسَىٰ','لِأَخِيهِ','هَارُونَ'], h:3, z:2, s:'jarr', fr:'« Moïse dit à son frère, Aaron… » أَخِي est au جَرٌّ après لِـ. La fatḥa de هَارُونَ est aussi un signe du جَرٌّ (leçon 5).', arr:'«هَارُونَ» بَدَلٌ مِنْ «أَخِي» الْمَجْرُورِ بِاللَّامِ، وَعَلَامَتُهُ الْفَتْحَةُ.'},
  {k:'tap', ref:'2:251', words:['وَلَوْلَا','دَفْعُ','اللَّهِ','النَّاسَ','بَعْضَهُمْ','بِبَعْضٍ'], h:4, z:3, s:'nasb', fr:'« Si Allah ne repoussait pas les gens, les uns par les autres… » Une partie des gens : بَعْضٌ مِنْ كُلٍّ.', arr:'«بَعْضَ» بَدَلُ بَعْضٍ مِنَ «النَّاسَ».'},
  {k:'tap', ref:'2:217', words:['يَسْأَلُونَكَ','عَنِ','الشَّهْرِ','الْحَرَامِ','قِتَالٍ','فِيهِ'], h:4, z:2, s:'jarr', fr:'« Ils t’interrogent sur le mois sacré : sur le fait d’y combattre. » Le combat a lieu dans le mois : اشْتِمَالٌ.', arr:'«قِتَالٍ» بَدَلُ اشْتِمَالٍ مِنَ «الشَّهْرِ».'},
  {k:'tap', ref:'8:37', words:['وَيَجْعَلَ','الْخَبِيثَ','بَعْضَهُ','عَلَىٰ','بَعْضٍ'], h:2, z:1, s:'nasb', fr:'« … et qu’Il mette les mauvais les uns sur les autres. » Une partie des mauvais ; le ـهُ ramène à الْخَبِيثَ.', arr:'«بَعْضَ» بَدَلُ بَعْضٍ مِنَ «الْخَبِيثَ».'},
  {k:'tap', ref:'23:45', words:['ثُمَّ','أَرْسَلْنَا','مُوسَىٰ','وَأَخَاهُ','هَارُونَ'], h:4, z:3, s:'nasb', fr:'« Puis Nous envoyâmes Moïse et son frère, Aaron. » أَخَا, relié à Moïse, est au نَصْبٌ par l’alif.', arr:'«هَارُونَ» بَدَلٌ مِنْ «أَخَا» الْمَعْطُوفِ عَلَى «مُوسَىٰ».'},
  {k:'tap', ref:'2:126', words:['وَارْزُقْ','أَهْلَهُ','مِنَ','الثَّمَرَاتِ','مَنْ','آمَنَ','مِنْهُمْ'], h:4, z:1, s:'nasb', fr:'« Accorde des fruits à ses habitants, à ceux d’entre eux qui croient. » مَنْ est figé, mais en position de نَصْبٌ.', arr:'«مَنْ» بَدَلُ بَعْضٍ مِنْ «أَهْلَ»، فِي مَحَلِّ نَصْبٍ.'},
  {k:'tap', ref:'3:97', words:['وَلِلَّهِ','عَلَى','النَّاسِ','حِجُّ','الْبَيْتِ','مَنِ','اسْتَطَاعَ'], h:5, z:2, s:'jarr', fr:'« Le pèlerinage est un devoir des gens envers Allah, pour ceux qui en ont les moyens. » Une partie des gens. مَنِ est figé, en position de جَرٌّ.', arr:'«مَنْ» بَدَلُ بَعْضٍ مِنَ «النَّاسِ»، فِي مَحَلِّ جَرٍّ.'}
];
const DUO = [
  {z:{k:'tap', ref:'26:106', words:['قَالَ','لَهُمْ','أَخُوهُمْ','نُوحٌ'], n:3}, o:{k:'tap', ref:'71:21', words:['قَالَ','نُوحٌ','رَبِّ','إِنَّهُمْ','عَصَوْنِي'], n:1}, r:'fail', fr:'« Leur frère, Noé, leur dit », puis « Noé dit : Seigneur, ils m’ont désobéi ». Dans le second, aucun nom avant lui : il fait l’action.', arr:'هُوَ فِي الْأَوَّلِ بَدَلٌ مِنْ «أَخُو»، وَفِي الثَّانِي فَاعِلٌ.'},
  {z:{k:'tap', ref:'7:142', words:['وَقَالَ','مُوسَىٰ','لِأَخِيهِ','هَارُونَ'], n:3}, o:{k:'tap', ref:'19:28', words:['يَا','أُخْتَ','هَارُونَ'], n:2}, r:'mdfi', fr:'« Ô sœur d’Aaron », puis « Moïse dit à son frère, Aaron ». La sœur n’est pas Aaron, le frère si.', arr:'هُوَ فِي الْأَوَّلِ مُضَافٌ إِلَيْهِ، وَفِي الثَّانِي بَدَلٌ مِنْ «أَخِي».'},
  {z:{k:'tap', ref:'7:85', words:['وَإِلَىٰ','مَدْيَنَ','أَخَاهُمْ','شُعَيْبًا'], n:3}, o:{k:'tap', ref:'7:92', words:['الَّذِينَ','كَذَّبُوا','شُعَيْبًا'], n:2}, r:'mafb', fr:'« Aux gens de Madyan, leur frère, Shuʿayb », puis « ceux qui ont traité Shuʿayb de menteur ». Dans le second, il subit l’action.', arr:'هُوَ فِي الْأَوَّلِ بَدَلٌ مِنْ «أَخَا»، وَفِي الثَّانِي مَفْعُولٌ بِهِ.'},
  {z:{k:'tap', ref:'2:251', words:['دَفْعُ','اللَّهِ','النَّاسَ','بَعْضَهُمْ','بِبَعْضٍ'], n:3}, o:{k:'tap', ref:'2:253', words:['فَضَّلْنَا','بَعْضَهُمْ','عَلَىٰ','بَعْضٍ'], n:1}, r:'mafb', fr:'« Nous avons favorisé certains d’entre eux », puis « repousser les gens, les uns par les autres ». Dans le premier, il est lui-même le complément du verbe.', arr:'هُوَ فِي الْأَوَّلِ مَفْعُولٌ بِهِ، وَفِي الثَّانِي بَدَلٌ مِنَ «النَّاسَ».'},
  {z:{k:'tap', ref:'106:3', words:['فَلْيَعْبُدُوا','رَبَّ','هَٰذَا','الْبَيْتِ'], n:3}, o:{k:'tap', ref:'2:127', words:['يَرْفَعُ','إِبْرَاهِيمُ','الْقَوَاعِدَ','مِنَ','الْبَيْتِ'], n:4}, r:'zmaj', fr:'« Le Seigneur de cette Maison », puis « Abraham élevait les assises de la Maison ». La kasra vient de هَٰذَا d’abord, de مِنْ ensuite.', arr:'هُوَ فِي الْأَوَّلِ بَدَلٌ مِنْ «هَٰذَا»، وَفِي الثَّانِي مَجْرُورٌ بِـ«مِنْ».'},
  {z:{k:'tap', ref:'38:45', words:['وَاذْكُرْ','عِبَادَنَا','إِبْرَاهِيمَ','وَإِسْحَاقَ','وَيَعْقُوبَ'], n:2}, o:{k:'tap', ref:'2:127', words:['وَإِذْ','يَرْفَعُ','إِبْرَاهِيمُ','الْقَوَاعِدَ'], n:2}, r:'fail', fr:'« Quand Abraham élevait les assises », puis « rappelle-toi Nos serviteurs, Abraham, Isaac et Jacob ». La voyelle change avec le rôle.', arr:'هُوَ فِي الْأَوَّلِ فَاعِلٌ، وَفِي الثَّانِي بَدَلٌ مِنْ «عِبَادَ».'}
];
const ROLES = ['fail','mafb','zmaj','mdfi'], STATES = ['raf','nasb','jarr'], SORTS = ['bkul','bbad','bish','bgal'];
const ASK0 = [
  {fr:'Fais le test : touche le mot qui peut partir, pour laisser sa place au mot visé.', ar:'الْمِسِ الْكَلِمَةَ الَّتِي يَصِحُّ حَذْفُهَا لِيَحُلَّ الْبَدَلُ مَحَلَّهَا.'},
  {fr:'Bien ! Quel lien entre les deux mots ?', ar:'أَحْسَنْتَ! فَمَا نَوْعُ الْبَدَلِ؟'}];
const HINT0 = [
  {fr:'Que veut-on vraiment dire ? Garde ce mot-là, et fais partir celui qui le prépare.', ar:'أَبْقِ الْمَقْصُودَ وَاحْذِفْ مَا مَهَّدَ لَهُ.'},
  {fr:'Est-ce le même ? Un morceau ? Une chose liée ? Ou une erreur corrigée ?', ar:'أَهُوَ هُوَ، أَمْ جُزْؤُهُ، أَمْ شَيْءٌ يَتَعَلَّقُ بِهِ، أَمْ خَطَأٌ صُحِّحَ؟'}];
const ASK = [
  {fr:'Question 1 : touche le بَدَلٌ, le mot vraiment visé.', ar:'السُّؤَالُ ١: الْمِسِ الْبَدَلَ.'},
  {fr:'Question 2 : quel mot remplace-t-il ? Touche-le.', ar:'السُّؤَالُ ٢: الْمِسِ الْمُبْدَلَ مِنْهُ.'},
  {fr:'Question 3 : dans quel état sont-ils tous les deux ?', ar:'السُّؤَالُ ٣: مَا حُكْمُهُمَا الْإِعْرَابِيُّ؟'}];
const HINT = [
  {fr:'Cherche le mot qui précise un mot déjà dit : qui exactement, quelle partie, ou quoi à son sujet ?', ar:'اِبْحَثْ عَنْ كَلِمَةٍ تُبَيِّنُ كَلِمَةً سَبَقَتْهَا.'},
  {fr:'Lequel pourrait lui laisser sa place ? Il n’est pas toujours juste avant.', ar:'أَيُّ كَلِمَةٍ يَحُلُّ مَحَلَّهَا؟ قَدْ يُفْصَلُ بَيْنَهُمَا.'},
  {fr:'Quel est le rôle du mot remplacé : sujet, complément, après une particule ?', ar:'مَا مَوْقِعُ الْمُبْدَلِ مِنْهُ؟'}];
const ASK2 = [
  {fr:'Dans quel passage le mot coloré est-il un بَدَلٌ ?', ar:'فِي أَيِّ الْمَقْطَعَيْنِ تَكُونُ الْكَلِمَةُ الْمُلَوَّنَةُ بَدَلًا؟'},
  {fr:'Et dans l’autre passage, quel est son rôle ?', ar:'وَمَا مَوْقِعُهَا فِي الْمَقْطَعِ الْآخَرِ؟'}];
const HINT2 = [
  {fr:'Dans quel passage un mot d’avant pourrait-il lui céder sa place ?', ar:'فِي أَيِّهِمَا يَصِحُّ أَنْ يَحُلَّ مَحَلَّ مَا قَبْلَهُ؟'},
  {fr:'Fait-il l’action ? La subit-il ? Suit-il une petite particule, ou un nom annexé ?', ar:'أَهُوَ فَاعِلٌ، أَمْ مَفْعُولٌ بِهِ، أَمْ مَجْرُورٌ بِحَرْفٍ، أَمْ مُضَافٌ إِلَيْهِ؟'}];
if (saved.lab27){ L27.ui.lab.sk = saved.lab27.sk || {}; L27.ui.lab.st = saved.lab27.st || {}; L27.ui.lab.la = saved.lab27.la || {}; }
const keep = d => { saved.lab27 = {sk:d.sk, st:d.st, la:d.la}; persist(); };
const picker = (n, cur, done, attr) => `<div class="word-pick small5" role="group">${[...Array(n).keys()].map(i=>`<button type="button" ${attr}="${i}" class="${i===cur?'on':''} ${done[i]?'found':''}" aria-label="${T('Passage','الْمَقْطَعُ')} ${AN(i+1)}">${AN(i+1)}</button>`).join('')}</div>`;
const count = (o, n) => `<p class="step-label">${T(`${Object.keys(o).length} / ${n} réussis`,`${AN(Object.keys(o).length)} / ${AN(n)}`)}</p>`;
const nextBtn = () => `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l27next="1">${T('Suivant','التَّالِي')}</button></div>`;
const optBtn = (id, a, fr, d) => `<button type="button" data-l27a="${id}" class="${d.bad===id?'wrong':''}"><span lang="ar">${a}</span>${fr?T(`<small>${fr}</small>`,''):''}</button>`;
const ask = (d, hint, q) => `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(hint)}` : L(q)}</p>`;
const msg = w => `<div class="lab-msg">${T(w.fr, w.arr)}</div>`;
const catBtns = (ks, d) => `<div class="signs ${ks.length===3?'':'c2'}" role="group">${ks.map(k=>optBtn(k, CATS[k].sar||CATS[k].ar, CATS[k].sfr||CATS[k].fr, d)).join('')}</div>`;
const labFill = d => {
  const w = FILL[d.k], full = d.n===2;
  const cls = i => d.n>0 && i===w.z ? 'gone' : d.n>0 && i===w.h ? 'on mar' : d.bad===String(i) ? 'wrong' : '';
  return `${picker(FILL.length, d.k, d.sk, 'data-l27k')}
    <div class="card" style="text-align:center;padding:8px 12px"><p style="margin:0">${T(`<b>« ${w.go[0]} »</b>`, w.go[1])}</p></div>
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" data-l27t="${i}" class="${cls(i)}" ${d.n>0?'disabled':''}>${x}</button>`).join('')}</div>
      <div>${refTag(null)}</div>
      ${d.n>0 ? `<p style="margin:6px 0 0">${T('Il reste : ','يَبْقَى: ')}${ar(w.r)}</p>` : ''}
      ${full ? `<div style="margin-top:6px">${chip(w.s)}</div>${msg(w)}` : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT0[d.n], ASK0[d.n])}${d.n===1 ? catBtns(SORTS, d) : ''}`}
    ${count(d.sk, FILL.length)}`;
};
const labFind = d => {
  const w = LAB[d.w], full = d.n===3;
  const cls = i => (d.n>1 && i===w.z) ? 'on ism' : d.n>0 && i===w.h ? 'on mar' : d.bad===String(i) ? 'wrong' : '';
  return `${picker(LAB.length, d.w, d.st, 'data-l27w')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" data-l27t="${i}" class="${cls(i)}" ${d.n>1?'disabled':''}>${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${full ? `<div style="margin-top:6px">${chip(w.s)}</div>${msg(w)}` : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT[d.n], ASK[d.n])}${d.n===2 ? catBtns(STATES, d) : ''}`}
    ${count(d.st, LAB.length)}`;
};
const duoOrder = x => x%2 ? ['o','z'] : ['z','o'];
const labDuo = d => {
  const w = DUO[d.x], full = d.n===2;
  const tile = (k, i) => { const p = w[k], c = d.n===0 ? 'oth' : k==='z' ? 'mar' : full ? CATS[w.r].col : 'oth';
    return `<div class="tap-words enq">${p.words.map((x,j)=>`<button type="button" lang="ar" disabled class="${j===p.n?`on ${c}`:''}">${x}</button>`).join('')}</div>
      <div><b class="small">${AN(i+1)}.</b> ${refTag(p.ref)} ${d.n>0 && k==='z' ? chip('bdal') : ''}${full && k==='o' ? chip(w.r) : ''}</div>`; };
  return `${picker(DUO.length, d.x, d.la, 'data-l27x')}
    <div class="lab-tile small5" id="tile">${duoOrder(d.x).map(tile).join('')}${full ? msg(w) : ''}</div>
    ${full ? nextBtn() : `${ask(d, HINT2[d.n], ASK2[d.n])}
    ${d.n===0 ? `<div class="signs c2" role="group">${optBtn('p0', T('1','الْأَوَّلُ'), 'le premier', d)}${optBtn('p1', T('2','الثَّانِي'), 'le second', d)}</div>` : catBtns(ROLES, d)}`}
    ${count(d.la, DUO.length)}`;
};
const TABS = [
  {t:['Le test','الضَّابِطُ'], h:['Qui peut partir ?','اِحْذِفْ ثُمَّ انْظُرْ'], p:['Des phrases de tous les jours. Fais partir le mot remplacé, puis nomme le lien.','اِحْذِفِ الْمُبْدَلَ مِنْهُ، ثُمَّ عَيِّنْ نَوْعَ الْبَدَلِ.'], f:labFill},
  {t:['Trouver','الْبَحْثُ'], h:['Qui remplace qui ?','الْبَدَلُ وَالْمُبْدَلُ مِنْهُ'], p:['Trouve le mot visé, puis celui qu’il remplace, puis leur état.','عَيِّنِ الْبَدَلَ، ثُمَّ الْمُبْدَلَ مِنْهُ، ثُمَّ حُكْمَهُمَا.'], f:labFind},
  {t:['Ou pas ?','بَدَلٌ أَمْ لَا؟'], h:['Un mot, deux rôles','كَلِمَةٌ وَمَوْقِعَانِ'], p:['Le même mot, dans deux passages. Un seul est un بَدَلٌ.','الْكَلِمَةُ نَفْسُهَا فِي مَوْضِعَيْنِ، وَهِيَ بَدَلٌ فِي أَحَدِهِمَا فَقَطْ.'], f:labDuo}
];
L27.renderLab = () => {
  const d = L27.ui.lab, t = TABS[d.m];
  return `
    <p class="kicker">${T('Étape 3 · Laboratoire du remplaçant','الْخُطْوَةُ ٣ · مُخْتَبَرُ الْبَدَلِ')}</p>
    <h1>${T(...t.h)}</h1>
    <div class="lab-tabs c3" role="group">${TABS.map((x,i)=>`<button type="button" class="ghost ${d.m===i?'on':''}" aria-pressed="${d.m===i}" data-l27m="${i}">${T(...x.t)}</button>`).join('')}</div>
    <div class="prof">${PROF()}<p>${T(...t.p)}</p></div>
    ${t.f(d)}`;
};
L27.onClick = e => {
  const d = L27.ui.lab, hit = k => { const b = e.target.closest(`[data-l27${k}]`); return b && b.dataset['l27'+k]; };
  const go = o => { Object.assign(d, {n:0, bad:null}, o); render(); return true; };
  const next = (n, cur, done) => { const left = [...Array(n).keys()].map(k=>(cur+1+k)%n); return left.find(k=>!done[k]) ?? left[0]; };
  const m = hit('m'), pk = hit('k'), pw = hit('w'), px = hit('x');
  if (m) return go({m:+m});
  if (pk) return go({k:+pk});
  if (pw) return go({w:+pw});
  if (px) return go({x:+px});
  if (hit('next')) return go([{k:next(FILL.length, d.k, d.sk)}, {w:next(LAB.length, d.w, d.st)}, {x:next(DUO.length, d.x, d.la)}][d.m]);
  const v = hit('t') || hit('a'); if (!v) return false;
  const good = v === [[String(FILL[d.k].z), FILL[d.k].s], [String(LAB[d.w].h), String(LAB[d.w].z), LAB[d.w].s], ['p'+duoOrder(d.x).indexOf('z'), DUO[d.x].r]][d.m][d.n];
  if (good){
    d.n++; d.bad = null;
    if (d.n===[2,3,2][d.m]){ [d.sk, d.st, d.la][d.m][[d.k, d.w, d.x][d.m]] = 1; keep(d); }
  } else d.bad = v;
  render(true); return true;
};

/* ---------- 4. Versets ---------- */
L27.exTitle = {fr:'Le remplaçant dans le Coran', ar:'الْبَدَلُ فِي الْآيَاتِ'};
L27.exProf = {fr:'Dans chaque verset, trouve le mot visé, en turquoise. Puis remonte jusqu’au mot qu’il remplace, en bleu. Il est parfois dans le verset d’avant.',
              ar:'عَيِّنِ الْبَدَلَ، ثُمَّ ارْجِعْ إِلَى الْمُبْدَلِ مِنْهُ، وَقَدْ يَكُونُ فِي الْآيَةِ السَّابِقَةِ.'};
L27.exLegend = () => `<div class="legend">${['mbdl','bdal','fiil','hj','reste'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …]) */
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', note); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], x[2]));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
const LUI = ['Son sujet est caché : هُوَ.','وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «هُوَ».'];
const KUL = ['C’est le même.','كُلٌّ مِنْ كُلٍّ'], BAA = ['C’en est une partie.','بَعْضٌ مِنْ كُلٍّ'], ISH = ['C’est une chose qui s’y rattache.','اشْتِمَالٌ'];
const REM = (w, k, fr='', a='') => [`Il remplace ${w}. ${k[0]}${fr?' '+fr:''}`, `مِنْ «${w}»، وَهُوَ بَدَلُ ${k[1].replace(/ٌ/g,'ٍ')}.${a?' '+a:''}`];
const WA = ['وَ', H('fat'), ['Il relie à ce qui précède.','وَهِيَ عَاطِفَةٌ.']];
const NT = (s, g) => O(U('nat',s,g)), MD = g => O(U('mdf','jarr',g));
L27.verses = [
  {ref:'7:142', tr:'… Moïse dit à son frère, Aaron…', words:[
    M('وَقَالَ', [WA,['قَالَ',V(Q('madi','fat'))]]),
    M('مُوسَىٰ', O(U('fail','raf','dammaq'))),
    M('لِأَخِيهِ', [['لِ',J('kas')],['أَخِي',MB(U('majr','jarr','ya')),['L’un des cinq noms (leçon 5).','لِأَنَّهُ مِنَ الْأَسْمَاءِ الْخَمْسَةِ.']],['هِ',MDX('kas')]]),
    M('هَارُونَ', BD('jarr','fatha'), REM('أَخِي',KUL,'Ce nom propre remplace la kasra par une fatḥa (leçon 5).','وَهُوَ مَمْنُوعٌ مِنَ الصَّرْفِ.'))]},
  {ref:'26:106', tr:'Quand leur frère, Noé, leur dit : « Ne craindrez-vous pas ? »', words:[
    M('إِذْ', O(X('zar','nasb','suk')), ['« Quand ».','بِمَعْنَى «حِينَ».']),
    M('قَالَ', V(Q('madi','fat'))),
    M('لَهُمْ', [['لَ',J('fat')],['هُمْ',PR('suk')]]),
    M('أَخُوهُمْ', [['أَخُو',MB(U('fail','raf','waw'))],['هُمْ',MDX('suk')]]),
    M('نُوحٌ', BD('raf','damma'), REM('أَخُو',KUL,'D’autres livres disent عَطْفُ بَيَانٍ.','وَقِيلَ: عَطْفُ بَيَانٍ.')),
    M('أَلَا', H('suk'), ['Il invite : « ne voulez-vous pas… ? »','وَهِيَ لِلْعَرْضِ.']),
    M('تَتَّقُونَ', V(U('mud','raf','nun')), ['Le و, « vous », est son sujet.','وَالْوَاوُ فَاعِلٌ.'])]},
  {ref:'1:7', tr:'… le chemin de ceux que Tu as comblés…', words:[
    M('صِرَاطَ', BD('nasb','fatha'), ['Il remplace الصِّرَاطَ, au verset 6 : « Guide-nous sur le droit chemin ». C’est le même.','مِنَ «الصِّرَاطَ» فِي الْآيَةِ السَّابِقَةِ، وَهُوَ بَدَلُ كُلٍّ مِنْ كُلٍّ.']),
    M('الَّذِينَ', O(X('mdf','jarr','fat')), ['« Ceux que ».','وَهُوَ اسْمٌ مَوْصُولٌ.']),
    M('أَنْعَمْتَ', [['أَنْعَمْ',V(Q('madi','suk'))],['تَ',FX('fat')]]),
    M('عَلَيْهِمْ', [['عَلَيْ',J('suk')],['هِمْ',PR('suk')]])]},
  {ref:'17:9', tr:'Ce Coran guide vers ce qui est le plus droit…', words:[
    M('إِنَّ', H('fat'), ['« Certes » (leçon 11).','وَهُوَ لِلتَّوْكِيدِ وَالنَّصْبِ.']),
    M('هَٰذَا', MB(X('inna','nasb','suk')), ['« Ce » : un nom qui montre.','وَهُوَ اسْمُ إِشَارَةٍ.']),
    M('الْقُرْآنَ', BD('nasb','fatha'), REM('هَٰذَا',KUL,'D’autres livres disent نَعْتٌ ou عَطْفُ بَيَانٍ.','وَقِيلَ: نَعْتٌ أَوْ عَطْفُ بَيَانٍ.')),
    M('يَهْدِي', V(U('mud','raf','dammaq')), LUI)]},
  {ref:'5:97', tr:'Allah a fait de la Kaaba, la Maison sacrée, un soutien pour les gens…', words:[
    M('جَعَلَ', V(Q('madi','fat'))),
    M('اللَّهُ', O(U('fail','raf','damma'))),
    M('الْكَعْبَةَ', MB(U('maf1','nasb','fatha'))),
    M('الْبَيْتَ', BD('nasb','fatha'), REM('الْكَعْبَةَ',KUL,'Un livre admet aussi عَطْفُ بَيَانٍ.','وَقِيلَ: عَطْفُ بَيَانٍ.')),
    M('الْحَرَامَ', NT('nasb','fatha'), ['Il décrit الْبَيْتَ.','لِـ«الْبَيْتَ».']),
    M('قِيَامًا', O(U('maf2','nasb','fatha')), ['Ou un حَالٌ, si جَعَلَ veut dire « créer ».','وَقِيلَ: حَالٌ، عَلَى أَنَّ «جَعَلَ» بِمَعْنَى «خَلَقَ».']),
    M('لِلنَّاسِ', [['لِ',J('kas')],['لنَّاسِ',MJ('kasra')]])]},
  {ref:'96:16', tr:'Un toupet menteur, pécheur.', words:[
    M('نَاصِيَةٍ', BD('jarr','kasra'), ['Il remplace النَّاصِيَةِ, au verset 15 : « Nous le saisirons par le toupet ». C’est le même.','مِنَ «النَّاصِيَةِ» فِي الْآيَةِ السَّابِقَةِ، وَهُوَ بَدَلُ كُلٍّ مِنْ كُلٍّ.']),
    M('كَاذِبَةٍ', NT('jarr','kasra'), ['Il décrit نَاصِيَةٍ.','لِـ«نَاصِيَةٍ».']),
    M('خَاطِئَةٍ', NT('jarr','kasra'), ['Une seconde description.','وَهُوَ نَعْتٌ ثَانٍ.'])]},
  {ref:'23:45', tr:'Puis Nous envoyâmes Moïse et son frère, Aaron…', words:[
    M('ثُمَّ', H('fat'), ['« Puis » (leçon 25).','وَهِيَ عَاطِفَةٌ.']),
    M('أَرْسَلْنَا', [['أَرْسَلْ',V(Q('madi','suk'))],['نَا',FX('suk')]]),
    M('مُوسَىٰ', O(U('maf','nasb','fathaq'))),
    M('وَأَخَاهُ', [['وَ',H('fat'),['Il relie أَخَا à مُوسَىٰ.','وَهِيَ عَاطِفَةٌ.']],['أَخَا',MB(U('atf','nasb','alif')),['Relié à مُوسَىٰ.','عَلَى «مُوسَىٰ».']],['هُ',MDX('dam')]]),
    M('هَارُونَ', BD('nasb','fatha'), REM('أَخَا',KUL,'Ici, la fatḥa est son signe ordinaire. D’autres disent عَطْفُ بَيَانٍ.','وَقِيلَ: عَطْفُ بَيَانٍ.'))]},
  {ref:'2:251', tr:'… Si Allah ne repoussait pas les gens, les uns par les autres, la terre serait corrompue…', words:[
    M('وَلَوْلَا', [['وَ',H('fat'),['Il ouvre une nouvelle phrase.','وَهِيَ اسْتِئْنَافِيَّةٌ.']],['لَوْلَا',H('suk'),['« S’il n’y avait pas… ».','وَهِيَ حَرْفُ امْتِنَاعٍ لِوُجُودٍ.']]]),
    M('دَفْعُ', O(U('mub','raf','damma')), ['Son خَبَرٌ est sous-entendu : « existe ».','وَالْخَبَرُ مَحْذُوفٌ.']),
    M('اللَّهِ', MD('kasra')),
    M('النَّاسَ', MB(U('maf','nasb','fatha')), ['Le nom d’action دَفْعُ, « repousser », agit comme son verbe.','لِلْمَصْدَرِ «دَفْعُ».']),
    M('بَعْضَهُمْ', [['بَعْضَ',BD('nasb','fatha'),REM('النَّاسَ',BAA)],['هُمْ',MDX('suk'),['Il ramène aux gens.','يَعُودُ عَلَى «النَّاسَ».']]]),
    M('بِبَعْضٍ', [['بِ',J('kas')],['بَعْضٍ',MJ('kasra')]]),
    M('لَفَسَدَتِ', [['لَ',H('fat'),['Il ouvre la réponse à لَوْلَا.','وَهِيَ وَاقِعَةٌ فِي جَوَابِ «لَوْلَا».']],['فَسَدَ',V(Q('madi','fat'))],['تِ',H('suk'),['La marque du féminin. Sa kasra ne sert qu’à la liaison.','وَهِيَ تَاءُ التَّأْنِيثِ، وَالْكَسْرَةُ لِالْتِقَاءِ السَّاكِنَيْنِ.']]]),
    M('الْأَرْضُ', O(U('fail','raf','damma')))]},
  {ref:'8:37', tr:'… et qu’Il mette les mauvais les uns sur les autres…', words:[
    M('وَيَجْعَلَ', [WA,['يَجْعَلَ',V(U('mud','nasb','fatha')),['Relié à un verbe au نَصْبٌ, plus haut.','عَطْفًا عَلَى فِعْلٍ مَنْصُوبٍ قَبْلَهُ.']]]),
    M('الْخَبِيثَ', MB(U('maf','nasb','fatha'))),
    M('بَعْضَهُ', [['بَعْضَ',BD('nasb','fatha'),REM('الْخَبِيثَ',BAA)],['هُ',MDX('dam'),['Il ramène à الْخَبِيثَ.','يَعُودُ عَلَى «الْخَبِيثَ».']]]),
    M('عَلَىٰ', J('suk')),
    M('بَعْضٍ', MJ('kasra'))]},
  {ref:'2:126', tr:'… et accorde des fruits à ses habitants, à ceux d’entre eux qui croient en Allah…', words:[
    M('وَارْزُقْ', [WA,['ارْزُقْ',V(Q('amr','suk')),['Une demande. Son sujet est caché : أَنْتَ.','وَهُوَ لِلدُّعَاءِ، وَالْفَاعِلُ «أَنْتَ».']]]),
    M('أَهْلَهُ', [['أَهْلَ',MB(U('maf','nasb','fatha'))],['هُ',MDX('dam')]]),
    M('مِنَ', J('suk'), ['Sa fatḥa ne sert qu’à la liaison.','وَالْفَتْحَةُ لِالْتِقَاءِ السَّاكِنَيْنِ.']),
    M('الثَّمَرَاتِ', MJ('kasra')),
    M('مَنْ', BX('nasb','suk'), REM('أَهْلَ',BAA,'« Ceux qui ».','وَهُوَ اسْمٌ مَوْصُولٌ.')),
    M('آمَنَ', V(Q('madi','fat')), LUI),
    M('مِنْهُمْ', [['مِنْ',J('suk')],['هُمْ',PR('suk'),['Il ramène aux habitants.','يَعُودُ عَلَى «أَهْلَ».']]]),
    M('بِاللَّهِ', [['بِ',J('kas')],['اللَّهِ',MJ('kasra')]])]},
  {ref:'3:97', tr:'… Le pèlerinage à la Maison est un devoir des gens envers Allah, pour ceux qui en ont les moyens…', words:[
    M('وَلِلَّهِ', [['وَ',H('fat'),['Il ouvre une nouvelle phrase.','وَهِيَ اسْتِئْنَافِيَّةٌ.']],['لِ',J('kas')],['لَّهِ',MJ('kasra')]]),
    M('عَلَى', J('suk')),
    M('النَّاسِ', MB(U('majr','jarr','kasra'))),
    M('حِجُّ', O(U('mubm','raf','damma'))),
    M('الْبَيْتِ', MD('kasra')),
    M('مَنِ', BX('jarr','suk'), REM('النَّاسِ',BAA,'Sa kasra ne sert qu’à la liaison. D’autres analyses existent.','وَالْكَسْرَةُ لِالْتِقَاءِ السَّاكِنَيْنِ، وَفِيهِ أَقْوَالٌ أُخْرَى.')),
    M('اسْتَطَاعَ', V(Q('madi','fat')), LUI),
    M('إِلَيْهِ', [['إِلَيْ',J('suk')],['هِ',PR('kas')]]),
    M('سَبِيلًا', O(U('maf','nasb','fatha')))]},
  {ref:'2:217', tr:'Ils t’interrogent sur le mois sacré : sur le fait d’y combattre…', words:[
    M('يَسْأَلُونَكَ', [['يَسْأَلُونَ',V(U('mud','raf','nun')),['Le و, « ils », est son sujet.','وَالْوَاوُ فَاعِلٌ.']],['كَ',MX('fat')]]),
    M('عَنِ', J('suk'), ['Sa kasra ne sert qu’à la liaison.','وَالْكَسْرَةُ لِالْتِقَاءِ السَّاكِنَيْنِ.']),
    M('الشَّهْرِ', MB(U('majr','jarr','kasra'))),
    M('الْحَرَامِ', NT('jarr','kasra'), ['Il décrit الشَّهْرِ.','لِـ«الشَّهْرِ».']),
    M('قِتَالٍ', BD('jarr','kasra'), REM('الشَّهْرِ',ISH)),
    M('فِيهِ', [['فِي',J('suk')],['هِ',PR('kas'),['Il ramène au mois.','يَعُودُ عَلَى «الشَّهْرِ».']]])]},
  {ref:'85:5', tr:'… du feu plein de combustible.', words:[
    M('النَّارِ', BD('jarr','kasra'), ['Il remplace الْأُخْدُودِ, « le Fossé », au verset 4. Le fossé contenait le feu : une chose qui s’y rattache.','مِنَ «الْأُخْدُودِ» فِي الْآيَةِ السَّابِقَةِ، وَهُوَ بَدَلُ اشْتِمَالٍ.']),
    M('ذَاتِ', NT('jarr','kasra'), ['« Qui possède » : il décrit النَّارِ.','لِـ«النَّارِ».']),
    M('الْوَقُودِ', MD('kasra'))]},
  {ref:'8:7', tr:'Quand Allah vous promettait l’un des deux groupes : qu’il serait à vous…', words:[
    M('وَإِذْ', [['وَ',H('fat'),['Il ouvre une nouvelle phrase.','وَهِيَ اسْتِئْنَافِيَّةٌ.']],['إِذْ',O(X('maf','nasb','suk')),['Complément d’un verbe sous-entendu : « rappelez-vous quand ».','لِفِعْلٍ مَحْذُوفٍ تَقْدِيرُهُ «اذْكُرُوا».']]]),
    M('يَعِدُكُمُ', [['يَعِدُ',V(U('mud','raf','damma'))],['كُمُ',as('mafb',X('maf1','nasb','suk')),['Sa ḍamma ne sert qu’à la liaison.','وَضُمَّتِ الْمِيمُ لِالْتِقَاءِ السَّاكِنَيْنِ.']]]),
    M('اللَّهُ', O(U('fail','raf','damma'))),
    M('إِحْدَى', MB(U('maf2','nasb','fathaq'))),
    M('الطَّائِفَتَيْنِ', MD('ya')),
    M('أَنَّهَا', [['أَنَّ',as('bdal',Q('harf','fat')),['Avec sa phrase, elle vaut un nom, « sa possession », qui remplace إِحْدَى, au نَصْبٌ. C’est une chose qui s’y rattache.','وَالْمَصْدَرُ الْمُؤَوَّلُ مِنْهَا وَمِمَّا بَعْدَهَا فِي مَحَلِّ نَصْبٍ، بَدَلُ اشْتِمَالٍ مِنْ «إِحْدَى».']],['هَا',O(X('ismn','nasb','suk'))]]),
    M('لَكُمْ', [['لَ',J('fat'),['Avec son pronom, il se rattache au خَبَرٌ de أَنَّ, sous-entendu.','وَهُوَ مُتَعَلِّقٌ بِخَبَرِ «أَنَّ» الْمَحْذُوفِ.']],['كُمْ',PR('suk')]])]},
  {ref:'25:69', tr:'Le supplice lui sera doublé, au Jour de la résurrection…', words:[
    M('يُضَاعَفْ', as('bdal', U('mudp','jazm','sukun')), ['Il remplace يَلْقَ, « il trouvera », au verset 68 : un verbe remplace un verbe, et copie son جَزْمٌ.','وَهُوَ بَدَلٌ مِنْ «يَلْقَ» فِي الْآيَةِ السَّابِقَةِ.']),
    M('لَهُ', [['لَ',J('fat')],['هُ',PR('dam')]]),
    M('الْعَذَابُ', O(U('naib','raf','damma'))),
    M('يَوْمَ', O(U('zar','nasb','fatha'))),
    M('الْقِيَامَةِ', MD('kasra'))]}
];

/* ---------- 5. Exercices ---------- */
const C27 = (set,ref,pre,hl,post,a,fr,arr) => ({k:'choice', set, ref, pre, hl, post, a, why:{fr,ar:arr}});
const T27 = (ref, words, a, qf, qa, wf, wa) => ({k:'tap', ref, words, a, q:{fr:qf, ar:qa}, why:{fr:wf, ar:wa}});
/* La bonne réponse en premier : l'ordre est mélangé à l'affichage. */
const S27 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w27 = t => `<span class="ar" lang="ar" dir="rtl">${t}</span>`;
L27.Q = [
  C27('bdrole','26:142','قَالَ لَهُمْ أَخُوهُمْ ','صَالِحٌ','','bdal','« Leur frère, Ṣâliḥ, leur dit… » Le sujet est déjà là : أَخُو. صَالِحٌ dit qui est ce frère, et peut prendre sa place.','بَدَلٌ مِنْ «أَخُو».'),
  C27('bdrole','71:21','قَالَ ','نُوحٌ',' رَبِّ إِنَّهُمْ عَصَوْنِي','fail','« Noé dit : Seigneur, ils m’ont désobéi. » Qui dit ? Noé. Aucun nom avant lui à remplacer.','فَاعِلُ «قَالَ».'),
  C27('bdrole','7:85','وَإِلَىٰ مَدْيَنَ أَخَاهُمْ ','شُعَيْبًا','','bdal','« Aux gens de Madyan, leur frère, Shuʿayb. » « Nous avons envoyé » est sous-entendu ; أَخَا est complément, et شُعَيْبًا le remplace.','بَدَلٌ مِنْ «أَخَا».'),
  C27('bdrole','7:92','الَّذِينَ كَذَّبُوا ','شُعَيْبًا','','mafb','« Ceux qui ont traité Shuʿayb de menteur. » Il subit l’action.','مَفْعُولٌ بِهِ لِـ«كَذَّبُوا».'),
  C27('bdrole','19:28','يَا أُخْتَ ','هَارُونَ','','mdfi','« Ô sœur d’Aaron ! » La sœur n’est pas Aaron : c’est « la sœur de… ». Il est au جَرٌّ par une fatḥa.','مُضَافٌ إِلَيْهِ.'),
  C27('bdrole','19:53','وَوَهَبْنَا لَهُ مِنْ رَحْمَتِنَا أَخَاهُ ','هَارُونَ',' نَبِيًّا','bdal','« Nous lui avons donné, par Notre miséricorde, son frère, Aaron, comme prophète. » Son frère, c’est Aaron.','بَدَلٌ مِنْ «أَخَا».'),
  C27('bdrole','2:127','وَإِذْ يَرْفَعُ إِبْرَاهِيمُ الْقَوَاعِدَ مِنَ ','الْبَيْتِ','','zmaj','« Quand Abraham élevait les assises de la Maison. » La kasra vient de مِنْ.','مَجْرُورٌ بِـ«مِنْ».'),
  C27('bdrole','106:3','فَلْيَعْبُدُوا رَبَّ هَٰذَا ','الْبَيْتِ','','bdal','« Qu’ils adorent le Seigneur de cette Maison. » Le second nom de l’annexion, c’est هَٰذَا ; الْبَيْتِ dit ce qu’il montre.','بَدَلٌ مِنِ اسْمِ الْإِشَارَةِ.'),
  C27('bdrole','2:253','فَضَّلْنَا ','بَعْضَهُمْ',' عَلَىٰ بَعْضٍ','mafb','Piège ! « Nous avons favorisé certains d’entre eux. » Aucun complément avant lui : c’est lui, le complément.','مَفْعُولٌ بِهِ، وَلَيْسَ قَبْلَهُ مُبْدَلٌ مِنْهُ.'),
  C27('bdsuiv','5:97','جَعَلَ اللَّهُ الْكَعْبَةَ ','الْبَيْتَ',' الْحَرَامَ','bdal','« … la Kaaba, la Maison sacrée. » La Maison, c’est la Kaaba elle-même.','بَدَلٌ مِنَ «الْكَعْبَةَ».'),
  C27('bdsuiv','5:97','جَعَلَ اللَّهُ الْكَعْبَةَ الْبَيْتَ ','الْحَرَامَ','','nat','« … la Maison sacrée. » Il donne une qualité : il décrit.','نَعْتٌ لِـ«الْبَيْتَ».'),
  C27('bdsuiv','15:30','فَسَجَدَ الْمَلَائِكَةُ ','كُلُّهُمْ',' أَجْمَعُونَ','tkd','« Les anges se prosternèrent, tous. » كُلّ est l’un des sept mots qui insistent.','تَوْكِيدٌ لِـ«الْمَلَائِكَةُ».'),
  C27('bdsuiv','85:18','فِرْعَوْنَ وَ','ثَمُودَ','','matf','« Pharaon et Thamûd. » Un وَ les relie. C’est فِرْعَوْنَ qui remplace الْجُنُودِ, « les armées », au verset 17.','مَعْطُوفٌ عَلَى «فِرْعَوْنَ».'),
  C27('bdsuiv','96:16','نَاصِيَةٍ ','كَاذِبَةٍ',' خَاطِئَةٍ','nat','« Un toupet menteur. » Il décrit. Le بَدَلٌ, c’est نَاصِيَةٍ.','نَعْتٌ لِـ«نَاصِيَةٍ».'),
  C27('bdsort','42:53','','صِرَاطِ',' اللَّهِ','bkul','Verset 52 : « vers un chemin droit ». Verset 53 : « le chemin d’Allah ». C’est le même chemin.','بَدَلٌ مِنْ «صِرَاطٍ» فِي الْآيَةِ قَبْلَهَا، وَهُمَا وَاحِدٌ.'),
  C27('bdsort','12:38','وَاتَّبَعْتُ مِلَّةَ آبَائِي ','إِبْرَاهِيمَ',' وَإِسْحَاقَ وَيَعْقُوبَ','bkul','« J’ai suivi la religion de mes pères, Abraham, Isaac et Jacob. » Ses pères, ce sont eux, les trois ensemble.','الْآبَاءُ هُمْ إِبْرَاهِيمُ وَمَنْ عُطِفَ عَلَيْهِ.'),
  C27('bdsort','40:37','','أَسْبَابَ',' السَّمَاوَاتِ','bkul','Verset 36 : « peut-être atteindrai-je les voies ». Verset 37 : « les voies des cieux ». Les mêmes, dites plus précisément.','بَدَلٌ مِنَ «الْأَسْبَابَ» فِي الْآيَةِ قَبْلَهَا.'),
  C27('bdsort','2:251','وَلَوْلَا دَفْعُ اللَّهِ النَّاسَ ','بَعْضَهُمْ',' بِبَعْضٍ','bbad','« Si Allah ne repoussait pas les gens, les uns par les autres… » Une partie des gens.','بَعْضُ النَّاسِ جُزْءٌ مِنْهُمْ.'),
  C27('bdsort','8:37','وَيَجْعَلَ الْخَبِيثَ ','بَعْضَهُ',' عَلَىٰ بَعْضٍ','bbad','« … et qu’Il mette les mauvais les uns sur les autres. » Une partie d’entre eux.','بَعْضُ الْخَبِيثِ جُزْءٌ مِنْهُ.'),
  C27('bdsort','2:126','وَارْزُقْ أَهْلَهُ مِنَ الثَّمَرَاتِ ','مَنْ',' آمَنَ مِنْهُمْ','bbad','« … à ses habitants, à ceux d’entre eux qui croient. » Une partie des habitants : مِنْهُمْ le dit.','الْمُؤْمِنُونَ جُزْءٌ مِنْ أَهْلِهِ.'),
  C27('bdsort','2:217','يَسْأَلُونَكَ عَنِ الشَّهْرِ الْحَرَامِ ','قِتَالٍ',' فِيهِ','bish','« … sur le mois sacré : sur le fait d’y combattre. » Le combat se passe dans le mois, il n’en est pas un morceau.','الْقِتَالُ يَقَعُ فِي الشَّهْرِ، وَلَيْسَ جُزْءًا مِنْهُ.'),
  C27('bdsort','85:5','','النَّارِ',' ذَاتِ الْوَقُودِ','bish','Verset 4 : « les gens du Fossé ». Verset 5 : « du feu… ». Le fossé contenait le feu.','بَدَلٌ مِنَ «الْأُخْدُودِ»، وَالنَّارُ فِيهِ.'),
  C27('bdsort','39:17','وَالَّذِينَ اجْتَنَبُوا الطَّاغُوتَ ','أَنْ يَعْبُدُوهَا','','bish','« Ceux qui se sont écartés des fausses divinités : de les adorer. » « Les adorer » est une chose qui se rattache à elles.','أَيْ: عِبَادَتَهَا، وَهِيَ تَتَعَلَّقُ بِالطَّاغُوتِ.'),
  C27('bdetat','38:45','وَاذْكُرْ عِبَادَنَا ','إِبْرَاهِيمَ',' وَإِسْحَاقَ وَيَعْقُوبَ','nasb','« Rappelle-toi Nos serviteurs, Abraham, Isaac et Jacob. » عِبَادَ est complément du verbe.','بَدَلٌ مِنْ «عِبَادَ»، وَهُوَ مَفْعُولٌ بِهِ.'),
  C27('bdetat','89:7','','إِرَمَ',' ذَاتِ الْعِمَادِ','jarr','Piège ! « Iram aux colonnes » remplace عَادٍ, au جَرٌّ après بِـ, au verset 6. Sa fatḥa est ici un signe du جَرٌّ : regarde ذَاتِ, qui le décrit avec une kasra.','بَدَلٌ مِنْ «عَادٍ»، مَجْرُورٌ بِالْفَتْحَةِ لِأَنَّهُ مَمْنُوعٌ مِنَ الصَّرْفِ.'),
  C27('bdetat','25:69','','يُضَاعَفْ',' لَهُ الْعَذَابُ','jazm','Il remplace يَلْقَ, au verset 68, réponse de « qui fait cela » : au جَزْمٌ. Le sukûn le montre.','بَدَلٌ مِنْ «يَلْقَ» الْمَجْزُومِ.'),
  C27('bdetat','78:32','','حَدَائِقَ',' وَأَعْنَابًا','nasb','Verset 31 : « pour les pieux, une réussite ». Verset 32 : « des jardins et des vignes ». Il remplace مَفَازًا, nom de إِنَّ.','بَدَلٌ مِنْ «مَفَازًا»، وَهُوَ اسْمُ «إِنَّ».'),
  T27('7:142',['وَقَالَ','مُوسَىٰ','لِأَخِيهِ','هَارُونَ'],2,'Quel mot contient le nom que هَارُونَ remplace ? Touche-le.','الْمِسِ الْكَلِمَةَ الَّتِي فِيهَا الْمُبْدَلُ مِنْهُ.','« Moïse dit à son frère, Aaron. » Aaron est le frère, pas Moïse.','«هَارُونَ» بَدَلٌ مِنْ «أَخِي».'),
  T27('23:45',['ثُمَّ','أَرْسَلْنَا','مُوسَىٰ','وَأَخَاهُ','هَارُونَ'],4,'Touche le <b>بَدَلٌ</b>.','الْمِسِ <b>الْبَدَلَ</b>.','« … Moïse et son frère, Aaron. » أَخَا est relié par وَ ; هَارُونَ dit qui est ce frère.','«هَارُونَ» بَدَلٌ مِنْ «أَخَا»، وَ«أَخَا» مَعْطُوفٌ.'),
  T27('18:63',['وَمَا','أَنْسَانِيهُ','إِلَّا','الشَّيْطَانُ','أَنْ','أَذْكُرَهُ'],1,`${ar('أَنْ أَذْكُرَهُ')}, « d’en parler », remplace un petit pronom. Quel mot le contient ? Touche-le.`,'«أَنْ أَذْكُرَهُ» بَدَلٌ مِنْ ضَمِيرٍ، فَالْمِسِ الْكَلِمَةَ الَّتِي هُوَ فِيهَا.','« Seul le diable me l’a fait oublier : d’en parler. » C’est le هُ, à la fin de أَنْسَانِيهُ.','هُوَ الْهَاءُ فِي «أَنْسَانِيهُ».'),
  S27(null,`« J’ai lu la lettre… non, le livre. » ${w27('قَرَأْتُ الرِّسَالَةَ الْكِتَابَ')} : quelle sorte de بَدَلٌ ?`,'مَا نَوْعُ الْبَدَلِ فِي «قَرَأْتُ الرِّسَالَةَ الْكِتَابَ»، وَأَنْتَ تُرِيدُ الْكِتَابَ؟',
    [['بَدَلُ غَلَطٍ','une erreur corrigée',''],['بَدَلُ كُلٍّ مِنْ كُلٍّ','le même',''],['بَدَلُ اشْتِمَالٍ','une chose liée','']],'Le livre n’est ni la lettre, ni un morceau d’elle, ni lié à elle : la langue a glissé. Cette sorte n’existe pas dans le Coran.','سَبَقَ اللِّسَانُ إِلَى «الرِّسَالَةَ». وَلَا يَقَعُ هَذَا فِي الْقُرْآنِ.'),
  S27(null,`Complète : « Le quartier m’a plu, par son calme. » ${w27('أَعْجَبَنِي الْحَيُّ …')}`,'أَكْمِلْ: «أَعْجَبَنِي الْحَيُّ …».',
    [['هُدُوءُهُ','',''],['هُدُوءَهُ','',''],['هُدُوئِهِ','','']],'الْحَيُّ est sujet, au رَفْعٌ : le بَدَلٌ copie sa ḍamma. Le calme se rattache au quartier : اشْتِمَالٌ.','بَدَلُ اشْتِمَالٍ مِنَ الْفَاعِلِ، مَرْفُوعٌ.'),
  S27(null,'Comment vérifier qu’un mot est un بَدَلٌ ?','مَا ضَابِطُ الْبَدَلِ؟',
    [['يَصِحُّ حَذْفُ مَا قَبْلَهُ','le mot d’avant peut partir, et lui prendre sa place',''],['يَسْبِقُهُ حَرْفُ عَطْفٍ','une particule le relie',''],['هُوَ مِنَ الْأَلْفَاظِ السَّبْعَةِ','il est l’un des sept mots','']],'Le بَدَلٌ est le mot visé : il peut prendre la place du premier. La particule annonce un مَعْطُوفٌ, les sept mots un تَوْكِيدٌ.','الْبَدَلُ هُوَ الْمَقْصُودُ، فَيَحُلُّ مَحَلَّ الْمُبْدَلِ مِنْهُ.'),
  S27(null,`Dans ${w27('مَنْ يُسَاعِدْ أَخَاهُ يَحْمِلْ مَتَاعَهُ يُشْكَرْ')}, « qui aide son frère, qui porte son bagage, est remercié », qu’est ${w27('يَحْمِلْ')} ?`,'مَا إِعْرَابُ «يَحْمِلْ» فِي «مَنْ يُسَاعِدْ أَخَاهُ يَحْمِلْ مَتَاعَهُ يُشْكَرْ»؟',
    [['بَدَلٌ مِنْ «يُسَاعِدْ»','il dit de quelle aide on parle',''],['نَعْتٌ لِـ«أَخَاهُ»','il décrit le frère',''],['مَعْطُوفٌ عَلَى «يُسَاعِدْ»','il est relié à lui','']],'Porter le bagage, voilà l’aide dont on parle : يَحْمِلْ remplace يُسَاعِدْ et copie son جَزْمٌ. Aucune particule ne les relie.','يَقَعُ الْبَدَلُ فِي الْفِعْلِ أَيْضًا، وَهُوَ مَجْزُومٌ مِثْلُهُ.')
];
L27.ui.quiz = newQuiz(L27.Q.length);

/* ---------- 6. Fiche ---------- */
/* Exemple d'école : référence null, affichée « Hors Coran » */
const FT = (head, rows) => `<div class="tbl-wrap"><table>
    <thead><tr>${head.map(h=>`<th>${T(...h)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(r=>`<tr class="${r[0]}"><td class="fam">${ar(r[1])}</td><td>${T(r[2],r[3])}</td><td>${ar(r[4][0])} ${r[4][1] ? `<small>${AN(r[4][1])}</small>` : refTag(null)}</td></tr>`).join('')}</tbody>
  </table></div>`;
L27.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="card"><p style="margin:0">${T(`<b>Le بَدَلٌ est le suiveur que la phrase vise vraiment.</b> Le mot d’avant, le ${ar('مُبْدَلٌ مِنْهُ')}, peut partir et lui laisser sa place. Le بَدَلٌ copie son état.`,'<b>الْبَدَلُ</b> تَابِعٌ هُوَ الْمَقْصُودُ، يَصِحُّ أَنْ يُحْذَفَ <b>الْمُبْدَلُ مِنْهُ</b> قَبْلَهُ، وَيَأْخُذُ إِعْرَابَهُ.')}</p></div>
  <p class="step-label">${T('Les quatre sortes','أَنْوَاعُهُ الْأَرْبَعَةُ')}</p>
  ${FT([['Sorte','النَّوْعُ'],['Le lien','الصِّلَةُ'],['Exemple','الْمِثَالُ']],[
    ['nak','كُلٌّ مِنْ كُلٍّ','c’est le même','هُمَا وَاحِدٌ',['أَخُوهُمْ نُوحٌ','26:106']],
    ['harf','بَعْضٌ مِنْ كُلٍّ','c’est un morceau','جُزْءٌ مِنْهُ',['النَّاسَ بَعْضَهُمْ','2:251']],
    ['fiil','اشْتِمَالٌ','c’est lié à lui','يَتَعَلَّقُ بِهِ',['الشَّهْرِ الْحَرَامِ قِتَالٍ فِيهِ','2:217']],
    ['oth','غَلَطٌ','on se corrige','خَطَأٌ صُحِّحَ',['شَرِبْتُ الشَّايَ الْقَهْوَةَ',null]]])}
  <p class="step-label">${T('Il copie l’état','يَتْبَعُ مَا قَبْلَهُ')}</p>
  ${FT([['État','الْحُكْمُ'],['Le mot remplacé est…','الْمُبْدَلُ مِنْهُ'],['Exemple','الْمِثَالُ']],[
    ['raf','رَفْعٌ','sujet','فَاعِلٌ',['أَخُوهُمْ صَالِحٌ','26:142']],
    ['nasb','نَصْبٌ','complément du verbe','مَفْعُولٌ بِهِ',['الْكَعْبَةَ الْبَيْتَ','5:97']],
    ['jarr','جَرٌّ','second nom d’une annexion','مُضَافٌ إِلَيْهِ',['هَٰذَا الْبَيْتِ','106:3']],
    ['jazm','جَزْمٌ','un verbe, au verset d’avant','فِعْلٌ فِي الْآيَةِ قَبْلَهَا',['يُضَاعَفْ لَهُ الْعَذَابُ','25:69']]])}
  <div class="note">${T(`Trois pièges. <b>1.</b> Un nom propre n’est pas toujours un بَدَلٌ, par exemple ${ar('يَا أُخْتَ هَارُونَ')} (19:28). <b>2.</b> Une fatḥa peut cacher un جَرٌّ, comme dans ${ar('لِأَخِيهِ هَارُونَ')} (7:142). <b>3.</b> Le mot remplacé peut être loin, ou dans le verset d’avant : ${ar('صِرَاطَ الَّذِينَ')} (1:7).`,
                         'اِنْتَبِهْ: <b>١.</b> لَيْسَ كُلُّ عَلَمٍ بَدَلًا: «يَا أُخْتَ هَارُونَ». <b>٢.</b> قَدْ تَكُونُ الْفَتْحَةُ عَلَامَةَ جَرٍّ: «لِأَخِيهِ هَارُونَ». <b>٣.</b> قَدْ يَكُونُ الْمُبْدَلُ مِنْهُ فِي الْآيَةِ السَّابِقَةِ: «صِرَاطَ الَّذِينَ».')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Trouve le mot visé, puis celui dont il peut prendre la place, nomme leur lien, et copie l’état.',
        'عَيِّنِ الْبَدَلَ، ثُمَّ الْمُبْدَلَ مِنْهُ، ثُمَّ النَّوْعَ، ثُمَّ أَعْطِهِ إِعْرَابَهُ.')}
  </div>
  ${finishBlock(L27)}
  ${nextBlock(27)}`;

registerLesson(L27);
})();
