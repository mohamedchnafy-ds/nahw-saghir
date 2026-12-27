/* lessons/19-at-tamyiz.js
   Leçon 19 — التَّمْيِيزُ (livre p. 27 · PDF p. 47, moitié haute)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre donne : la définition (nom indéfini qui lève un flou, au sens de مِنْ), le test (مِنْ ou مِنْ جِهَةِ),
   et deux sortes : celle qui précise un mot, celle qui précise un lien (verbe et nom, ou comparaison).
   La règle des nombres, le mot déplacé (تَحْوِيلٌ) et les sosies sont des ajouts, signalés à l'élève. */
(function(){
const L19 = { id:'l19', idx:18, title:{fr:'De quoi ? En quoi ?', ar:'التَّمْيِيزُ'}, titleAr:'التَّمْيِيزُ',
  labName:{fr:'Le flou', ar:'الْمُخْتَبَرُ'},
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{m:0, k:0, w:0, x:0, n:0, bad:null, sk:{}, st:{}, la:{}} } };
const {Q, U, X, phrase, line, CARDS} = IRAB;

/* Raccourcis. V verbe ; FX, FU son sujet (pronom, nom) ; MX, MU son complément ;
   TM le تَمْيِيزٌ d'un mot, TN celui d'un lien ; O : tout autre mot ; H : particule. */
const as = (c, o) => Object.assign({}, o, {c});
const V = o => as('fiil', o);
const FX = b => as('fail', X('fail','raf',b)), FU = g => as('fail', U('fail','raf',g));
const MU = g => as('mafb', U('maf','nasb',g)), MX = b => as('mafb', X('maf','nasb',b));
const TM = () => as('tmuf', U('tmy','nasb','fatha')), TN = () => as('tnis', U('tmy','nasb','fatha'));
const O = o => as('reste', o), H = b => O(Q('harf', b));
const MJ = g => O(U('majr','jarr',g)), PR = b => O(X('pron','jarr',b));
const MDF = g => O(U('mdf','jarr',g)), MDX = b => O(X('mdf','jarr',b));

/* ---------- 1. Carte ---------- */
L19.schema = {
  h1:{fr:'La carte : lever le flou', ar:'الْخَرِيطَةُ: التَّمْيِيزُ'},
  prof:{fr:'« J’en ai vu onze. » Onze quoi ? « Il est meilleur. » Meilleur en quoi ? Le تَمْيِيزٌ répond, et le flou disparaît.',
        ar:'«رَأَيْتُ أَحَدَ عَشَرَ»، فَمَا هِيَ؟ «هُوَ أَحْسَنُ»، فَفِي أَيِّ شَيْءٍ؟ التَّمْيِيزُ يُجِيبُ وَيُزِيلُ الْإِبْهَامَ.'}
};
L19.tree = N('التَّمْيِيزُ','le mot qui lève le flou','zah',I('Un nom indéfini, au نَصْبٌ, qui éclaire ce qui était vague juste avant lui.','اسْمٌ نَكِرَةٌ مَنْصُوبٌ، يُوَضِّحُ شَيْئًا مُبْهَمًا سَبَقَهُ.'),null,[
  N('ضَابِطُهُ','le test','harf',I('Glisse مِنْ, « de », ou مِنْ جِهَةِ, « du côté de, en », devant le mot. Si le sens est bon, c’est lui.','ضَعْ قَبْلَهُ «مِنْ» أَوْ «مِنْ جِهَةِ»، فَإِنِ اسْتَقَامَ الْمَعْنَى فَهُوَ تَمْيِيزٌ.'),null,[
    N('مِنْ','« de »',null,I('Quarante, <b>de</b> nuits : le mot précise un nombre ou une quantité.','أَرْبَعِينَ مِنَ اللَّيَالِي.'),[['أَرْبَعِينَ لَيْلَةً','7:142']]),
    N('مِنْ جِهَةِ','« en, du côté de »',null,I('Meilleur <b>en</b> parole : le mot précise de quel côté on regarde.','أَحْسَنُ مِنْ جِهَةِ الْقَوْلِ.'),[['أَحْسَنُ قَوْلًا','41:33']])
  ]),
  N('تَمْيِيزُ مُفْرَدٍ','il précise un mot','zah',I('Le flou est dans un seul mot, juste avant : un nombre, une mesure, une quantité.','الْإِبْهَامُ فِي كَلِمَةٍ وَاحِدَةٍ: عَدَدٍ أَوْ مِقْدَارٍ.'),null,[
    N('بَعْدَ الْعَدَدِ','après un nombre',null,I('De 11 à 99, la chose comptée est un تَمْيِيزٌ : au singulier et au نَصْبٌ.','مِنْ ١١ إِلَى ٩٩ يَكُونُ الْمَعْدُودُ مُفْرَدًا مَنْصُوبًا.'),[['أَحَدَ عَشَرَ كَوْكَبًا','12:4'],['سَبْعُونَ ذِرَاعًا','69:32']]),
    N('بَعْدَ الْمِقْدَارِ','après une quantité',null,I('« De quoi remplir la terre »… de quoi ? D’or.','مِلْءُ الْأَرْضِ مِنْ أَيِّ شَيْءٍ؟ مِنْ ذَهَبٍ.'),[['مِلْءُ الْأَرْضِ ذَهَبًا','3:91']])
  ]),
  N('تَمْيِيزُ نِسْبَةٍ','il précise un lien','muq',I('Chaque mot est clair, mais pas ce qui les relie : en quoi l’action touche-t-elle ce nom ? En quoi l’un dépasse-t-il l’autre ?','الْكَلِمَاتُ وَاضِحَةٌ، وَالْإِبْهَامُ فِي نِسْبَةِ بَعْضِهَا إِلَى بَعْضٍ.'),null,[
    N('بَعْدَ الْفِعْلِ','après un verbe',null,I('La tête « s’est enflammée ». En quoi ? En cheveux blancs.','اِشْتَعَلَ الرَّأْسُ، مِنْ أَيِّ جِهَةٍ؟ مِنْ جِهَةِ الشَّيْبِ.'),[['وَاشْتَعَلَ الرَّأْسُ شَيْبًا','19:4'],['وَضَاقَ بِهِمْ ذَرْعًا','11:77']]),
    N('فِي الْمُقَارَنَةِ','dans une comparaison',null,I('« Plus que toi »… en quoi ? En richesse.','أَكْثَرُ مِنْكَ، فِي أَيِّ شَيْءٍ؟ فِي الْمَالِ.'),[['أَكْثَرُ مِنْكَ مَالًا','18:34'],['أَشَدُّ خَلْقًا','79:27']])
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
/* Deux cases face à face : [mot, couleur, sens fr, sens ar] de chaque côté */
const PAIR = (a, b) => { const box = x => `<div class="${x[1]}"><span lang="ar"><b>${x[0]}</b></span><small${T('',' dir="rtl"')}>${T(x[2],x[3])}</small></div>`;
  return `<div class="voix" style="margin-bottom:12px"><div class="vx" style="--i:0">${box(a)}<i aria-hidden="true">≠</i>${box(b)}</div></div>`; };
/* Les trois tailles de nombre ; en français, l'intervalle se lit de gauche à droite même dans un bloc arabe */
const ZONES = [['3 – 10','٣ – ١٠'],['11 – 99','١١ – ٩٩'],['100, 1000','١٠٠، ١٠٠٠']];
const zone = f => T(`<bdi dir="ltr">${ZONES[f][0]}</bdi>`, ZONES[f][1]);
const TMY = 'تَمْيِيزٌ', MUF = 'تَمْيِيزُ مُفْرَدٍ', NIS = 'تَمْيِيزُ نِسْبَةٍ', HAL = 'حَالٌ', MDI = 'مُضَافٌ إِلَيْهِ';
L19.prof = [
  () => `${K2()}
    <h1>${T('Onze… quoi ?','أَحَدَ عَشَرَ مَاذَا؟')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Joseph raconte son rêve à son père : « J’en ai vu onze. » Tant qu’il s’arrête là, tout est flou. Un mot arrive, et tu vois le ciel.','يَقُصُّ يُوسُفُ رُؤْيَاهُ عَلَى أَبِيهِ: رَأَى أَحَدَ عَشَرَ. فَمَاذَا رَأَى؟ كَلِمَةٌ وَاحِدَةٌ تُزِيلُ الْإِبْهَامَ.')}</p>
    </div>
    ${SENT([['رَأَيْتُ','12:4','fiil','فِعْلٌ وَفَاعِلٌ'],['أَحَدَ عَشَرَ','12:4','nasb','مَفْعُولٌ بِهِ'],['كَوْكَبًا','12:4','zah',TMY]],'… j’ai vu onze étoiles…')}
    ${CARDS([['كَوْكَبًا','12:4',TM()]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`${ar('كَوْكَبًا')} est un <b>${ar('تَمْيِيزٌ')}</b> : un <b>nom indéfini</b>, au ${ar('نَصْبٌ')}, qui <b>lève le flou</b> laissé par ce qui précède. ${ar('مَيَّزَ')} veut dire « distinguer ».`,'«كَوْكَبًا» <b>تَمْيِيزٌ</b>: <b>اسْمٌ نَكِرَةٌ</b> مَنْصُوبٌ، <b>يُوَضِّحُ الْمُبْهَمَ</b> الَّذِي قَبْلَهُ.')}</p></div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Le test : « de » ou « en »','الضَّابِطُ: مِنْ، أَوْ مِنْ جِهَةِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Le تَمْيِيزٌ cache toujours l’idée de مِنْ. Glisse donc un petit mot devant lui, dans ta tête, et écoute si le sens tient.','التَّمْيِيزُ عَلَى مَعْنَى «مِنْ». فَضَعْ قَبْلَهُ فِي ذِهْنِكَ كَلِمَةً صَغِيرَةً، وَانْظُرْ: هَلْ يَسْتَقِيمُ الْمَعْنَى؟')}</p>
    </div>
    ${PAIR(['مِنْ','zah','« de »','مَا جِنْسُهُ؟'],['مِنْ جِهَةِ','muq','« en, du côté de »','مِنْ أَيِّ جِهَةٍ؟'])}
    ${ROWS([['zah',['ثَلَاثِينَ لَيْلَةً','7:142'],MUF,{fr:'« trente nuits » : trente, <b>de</b> nuits. مِنْ convient.',ar:'ثَلَاثِينَ <b>مِنَ</b> اللَّيَالِي.'}],
            ['muq',['وَمَنْ أَحْسَنُ قَوْلًا','41:33'],NIS,{fr:'« Et qui est meilleur en parole… ? » Meilleur <b>du côté de</b> la parole. مِنْ جِهَةِ convient.',ar:'أَحْسَنُ <b>مِنْ جِهَةِ</b> الْقَوْلِ.'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`<b>Le test donne aussi la sorte.</b> ${ar('مِنْ')} : il précise <b>un mot</b>. ${ar('مِنْ جِهَةِ')} : il précise <b>un lien</b>. Ces petits mots restent dans ta tête : on ne les ajoute jamais au verset.`,'<b>وَالضَّابِطُ يُبَيِّنُ النَّوْعَ:</b> «مِنْ» لِتَمْيِيزِ الْمُفْرَدِ، وَ«مِنْ جِهَةِ» لِتَمْيِيزِ النِّسْبَةِ. وَهَذَا تَقْدِيرٌ فِي الذِّهْنِ فَقَطْ.')}</p></div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Première sorte : un mot est flou','النَّوْعُ الْأَوَّلُ: تَمْيِيزُ مُفْرَدٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Un nombre, une mesure, une quantité : seuls, ces mots ne disent pas <b>de quoi</b> on parle. Pose la question juste après eux.','الْعَدَدُ وَالْمِقْدَارُ كَلِمَاتٌ مُبْهَمَةٌ وَحْدَهَا. فَاسْأَلْ بَعْدَهَا: مِنْ أَيِّ شَيْءٍ؟')}</p>
    </div>
    ${ROWS([['zah',['لَهُ تِسْعٌ وَتِسْعُونَ نَعْجَةً','38:23'],MUF,{fr:'« Il a quatre-vingt-dix-neuf brebis. » Un nombre.',ar:'بَعْدَ عَدَدٍ.'}],
            ['zah',['ذَرْعُهَا سَبْعُونَ ذِرَاعًا','69:32'],MUF,{fr:'« … longue de soixante-dix coudées. » Un nombre encore. La coudée est elle-même une mesure.',ar:'بَعْدَ عَدَدٍ أَيْضًا.'}],
            ['zah',['مِلْءُ الْأَرْضِ ذَهَبًا','3:91'],MUF,{fr:'« … de quoi remplir la terre, en or. » Une quantité.',ar:'بَعْدَ مِقْدَارٍ.'}],
            ['zah',['أَوْ عَدْلُ ذَٰلِكَ صِيَامًا','5:95'],MUF,{fr:'« … ou l’équivalent de cela, en jeûne. » L’équivalent en quoi ? En jours jeûnés.',ar:'«عَدْلُ ذَٰلِكَ» مُبْهَمٌ، وَ«صِيَامًا» يُوَضِّحُهُ.'}]])}
    <div class="note">${T(`${ar('مِثْقَالَ ذَرَّةٍ خَيْرًا')} (99:7), « le poids d’un atome, en bien ». Tu connais ce verset ! Beaucoup de livres disent ${ar('تَمْيِيزٌ')} ; d’autres disent ${ar('بَدَلٌ')}, un mot qui reprend « le poids ». Les deux sont admis.`,'«مِثْقَالَ ذَرَّةٍ خَيْرًا» (الزَّلْزَلَة): «خَيْرًا» تَمْيِيزٌ، وَيَجُوزُ أَنْ يَكُونَ بَدَلًا مِنْ «مِثْقَالَ».')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Compter en arabe','الْمَعْدُودُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Attention : après un nombre, la chose comptée n’est pas toujours un تَمْيِيزٌ au نَصْبٌ. Tout dépend de la taille du nombre.','لَيْسَ كُلُّ مَعْدُودٍ مَنْصُوبًا، فَالْأَمْرُ يَتَوَقَّفُ عَلَى الْعَدَدِ.')}</p>
    </div>
    ${ROWS([['jarr',['سَبْعِ بَقَرَاتٍ','12:46'],zone(0),{fr:'« sept vaches » : <b>pluriel</b>, au جَرٌّ.',ar:'<b>جَمْعٌ</b> مَجْرُورٌ: مُضَافٌ إِلَيْهِ.'}],
            ['zah',['ثَلَاثُونَ شَهْرًا','46:15'],zone(1),{fr:'« trente mois » : <b>singulier</b>, au نَصْبٌ. Voilà notre تَمْيِيزٌ.',ar:'<b>مُفْرَدٌ</b> مَنْصُوبٌ: تَمْيِيزٌ.'}],
            ['jarr',['مِائَةُ حَبَّةٍ','2:261'],zone(2),{fr:'« cent grains » : <b>singulier</b>, au جَرٌّ.',ar:'<b>مُفْرَدٌ</b> مَجْرُورٌ: مُضَافٌ إِلَيْهِ.'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`<b>Un verset, les deux règles.</b> Noé resta parmi son peuple ${ar('أَلْفَ سَنَةٍ إِلَّا خَمْسِينَ عَامًا')}, « mille ans moins cinquante années » (29:14). Après mille : ${ar('سَنَةٍ')}, au ${ar('جَرٌّ')}. Après cinquante : ${ar('عَامًا')}, au ${ar('نَصْبٌ')}.`,'<b>آيَةٌ وَاحِدَةٌ فِيهَا الْقَاعِدَتَانِ:</b> «أَلْفَ سَنَةٍ إِلَّا خَمْسِينَ عَامًا» (الْعَنْكَبُوت ١٤): «سَنَةٍ» مَجْرُورٌ بَعْدَ الْأَلْفِ، وَ«عَامًا» مَنْصُوبٌ بَعْدَ الْخَمْسِينَ.')}</p></div>
    <div class="note">${T('Cette règle des nombres complète le livre. Au جَرٌّ, l’app dit مُضَافٌ إِلَيْهِ, « complément du nom » ; certains livres disent « تَمْيِيزٌ au جَرٌّ ».','وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ. وَالْمَجْرُورُ مُضَافٌ إِلَيْهِ، وَبَعْضُهُمْ يُسَمِّيهِ تَمْيِيزًا مَجْرُورًا.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Seconde sorte : le lien est flou','النَّوْعُ الثَّانِي: تَمْيِيزُ نِسْبَةٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Zacharie, très âgé, parle à son Seigneur. « La tête s’est enflammée » : chaque mot est clair, et pourtant tu te demandes <b>en quoi</b>.','يَدْعُو زَكَرِيَّا رَبَّهُ وَقَدْ كَبِرَ. «اِشْتَعَلَ الرَّأْسُ»: الْكَلِمَتَانِ وَاضِحَتَانِ، وَلَكِنْ مِنْ أَيِّ جِهَةٍ اشْتَعَلَ؟')}</p>
    </div>
    ${SENT([['وَاشْتَعَلَ','19:4','fiil','فِعْلٌ'],['الرَّأْسُ','19:4','raf','فَاعِلٌ'],['شَيْبًا','19:4','muq',TMY]],'… et ma tête s’est enflammée de cheveux blancs…')}
    ${ROWS([['muq',['وَضَاقَ بِهِمْ ذَرْعًا','11:77'],NIS,{fr:'« … et il se sentit impuissant à les protéger. » Mot à mot : il fut à l’étroit <b>en</b> portée de bras. C’est Loth, inquiet pour ses hôtes.',ar:'ضَاقَ مِنْ جِهَةِ الذَّرْعِ، أَيِ الطَّاقَةِ.'}],
            ['muq',['وَسِعْتَ كُلَّ شَيْءٍ رَحْمَةً وَعِلْمًا','40:7'],NIS,{fr:'« Tu embrasses toute chose <b>en</b> miséricorde et en savoir. »',ar:'مِنْ جِهَةِ الرَّحْمَةِ وَالْعِلْمِ.'}]])}
    <div class="card" style="margin-top:12px"><p style="margin:0">${T(`Ici le flou n’est pas dans un mot. Il est dans le <b>lien entre l’action et le nom</b>. Voilà pourquoi on dit ${ar('نِسْبَةٌ')}, « rapport, lien ».`,'لَيْسَ الْإِبْهَامُ فِي كَلِمَةٍ، بَلْ فِي <b>نِسْبَةِ الْفِعْلِ إِلَى الِاسْمِ</b>.')}</p></div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Plus que… en quoi ?','أَفْعَلُ مِنْ أَيِّ جِهَةٍ؟')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Dès que tu lis « plus », « meilleur », « plus fort », attends-toi à un تَمْيِيزٌ. C’est là que tu en trouveras le plus souvent.','إِذَا قَرَأْتَ «أَكْثَرَ» أَوْ «أَحْسَنَ» أَوْ «أَشَدَّ» فَانْتَظِرِ التَّمْيِيزَ.')}</p>
    </div>
    ${ROWS([['muq',['أَنَا أَكْثَرُ مِنْكَ مَالًا وَأَعَزُّ نَفَرًا','18:34'],NIS,{fr:'« J’ai plus de biens que toi, et des gens plus puissants. » Plus <b>en</b> biens, plus puissant <b>en</b> hommes. L’orgueil du propriétaire des deux jardins.',ar:'مِنْ جِهَةِ الْمَالِ، وَمِنْ جِهَةِ النَّفَرِ.'}],
            ['muq',['أَأَنْتُمْ أَشَدُّ خَلْقًا أَمِ السَّمَاءُ','79:27'],NIS,{fr:'« Êtes-vous plus difficiles <b>à créer</b>, ou le ciel ? »',ar:'أَشَدُّ مِنْ جِهَةِ الْخَلْقِ.'}],
            ['muq',['أَيُّكُمْ أَحْسَنُ عَمَلًا','67:2'],NIS,{fr:'« … lequel de vous est le meilleur <b>en</b> œuvre. »',ar:'أَحْسَنُ مِنْ جِهَةِ الْعَمَلِ.'}],
            ['muq',['خَيْرٌ مُسْتَقَرًّا','25:24'],NIS,{fr:'« … meilleurs <b>quant à</b> la demeure. » خَيْرٌ, « meilleur », compare lui aussi, même sans la forme أَفْعَل.',ar:'«خَيْرٌ» اسْمُ تَفْضِيلٍ أَيْضًا.'}]])}
    <div class="note">${T(`Dans ${ar('أَكْثَرُ مِنْكَ مَالًا')}, le ${ar('مِنْ')} écrit veut dire « que » : plus <b>que</b> toi. Ce n’est pas le ${ar('مِنْ')} du test.`,'«مِنْ» فِي «أَكْثَرُ مِنْكَ» لِلْمُقَارَنَةِ، وَلَيْسَتْ «مِنْ» الَّتِي فِي الضَّابِطِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Un mot qui a changé de place','التَّمْيِيزُ الْمُحَوَّلُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Souvent, tu peux redire la phrase plus simplement, et le تَمْيِيزٌ y retrouve un rôle que tu connais. L’arabe l’a déplacé, et la phrase gagne en force.','كَثِيرًا مَا يَكُونُ التَّمْيِيزُ مُحَوَّلًا عَنْ مَوْقِعٍ آخَرَ عَرَفْتَهُ، وَفِي التَّحْوِيلِ قُوَّةٌ فِي الْمَعْنَى.')}</p>
    </div>
    ${ROWS([['raf',['وَاشْتَعَلَ الرَّأْسُ شَيْبًا','19:4'],'عَنِ الْفَاعِلِ',{fr:'Le sens simple : اِشْتَعَلَ شَيْبُ الرَّأْسِ, « les cheveux blancs de la tête se sont répandus ». Il était <b>sujet</b>. Déplacé, il fait voir toute la tête en feu.',ar:'الْمَعْنَى: اِشْتَعَلَ شَيْبُ الرَّأْسِ.'}],
            ['nasb',['وَفَجَّرْنَا الْأَرْضَ عُيُونًا','54:12'],'عَنِ الْمَفْعُولِ بِهِ',{fr:'« Et Nous avons fait jaillir la terre en sources. » Le sens simple : فَجَّرْنَا عُيُونَ الْأَرْضِ, « les sources de la terre ». Il était <b>complément</b>. Déplacé, la terre entière devient source.',ar:'الْمَعْنَى: فَجَّرْنَا عُيُونَ الْأَرْضِ.'}],
            ['mar',['أَنَا أَكْثَرُ مِنْكَ مَالًا','18:34'],'عَنِ الْمُبْتَدَإِ',{fr:'Le sens simple : مَالِي أَكْثَرُ مِنْ مَالِكَ, « ma richesse dépasse la tienne ». Il <b>ouvrait</b> la phrase.',ar:'الْمَعْنَى: مَالِي أَكْثَرُ مِنْ مَالِكَ.'}]])}
    <div class="note">${T('Les phrases « simples » sont des explications, pas des versets. Ce point complète le livre : il t’aide à comprendre, et le mot reste toujours un تَمْيِيزٌ au نَصْبٌ.','وَالْجُمَلُ الْمَذْكُورَةُ لِبَيَانِ الْمَعْنَى، وَلَيْسَتْ مِنَ الْقُرْآنِ. وَهَذَا زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Les sosies, puis la méthode','الْأَشْبَاهُ وَالطَّرِيقَةُ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Le حَالٌ de la leçon 18 est, lui aussi, indéfini et au نَصْبٌ. Demande-toi : ce mot <b>décrit</b>-il quelqu’un, ou <b>nomme</b>-t-il une chose ?','الْحَالُ أَيْضًا نَكِرَةٌ مَنْصُوبَةٌ. فَاسْأَلْ: أَهُوَ <b>وَصْفٌ</b> يُبَيِّنُ الْهَيْئَةَ، أَمِ <b>اسْمٌ</b> يُزِيلُ الْإِبْهَامَ؟')}</p>
    </div>
    ${ROWS([['nak',['فَتَبَسَّمَ ضَاحِكًا','27:19'],HAL,{fr:'« Il sourit alors, riant. » Il décrit Salomon : « alors qu’il était… » convient, « du côté de » non.',ar:'حَالَةَ كَوْنِهِ ضَاحِكًا.'}],
            ['nasb',['رَأَىٰ كَوْكَبًا','6:76'],'مَفْعُولٌ بِهِ',{fr:'« Il vit une étoile. » Rien de flou avant lui : il dit ce qu’Abraham a vu.',ar:'لَا إِبْهَامَ قَبْلَهُ، بَلْ هُوَ جَوَابُ «مَاذَا رَأَى؟».'}],
            ['jarr',['أَسَاوِرَ مِنْ ذَهَبٍ','18:31'],'مَجْرُورٌ بِـ«مِنْ»',{fr:'« … des bracelets d’or. » مِنْ est écrit : le nom passe au جَرٌّ (compare avec 3:91).',ar:'ظَهَرَتْ «مِنْ» فَجَرَّتِ الِاسْمَ.'}]])}
    <div class="note">${T(`Parfois les deux conviennent. ${ar('وَحَسُنَ أُولَٰئِكَ رَفِيقًا')} (4:69), « et quels bons compagnons que ceux-là ! » : la plupart des livres disent ${ar('تَمْيِيزٌ')}, certains admettent ${ar('حَالٌ')}. Les sosies complètent le livre.`,'وَقَدْ يَجُوزُ الْوَجْهَانِ: «وَحَسُنَ أُولَٰئِكَ رَفِيقًا» (النِّسَاء ٦٩)، فَأَكْثَرُهُمْ عَلَى أَنَّهُ تَمْيِيزٌ، وَقِيلَ: حَالٌ. وَهَذِهِ الْأَشْبَاهُ زِيَادَةٌ عَلَى الْكِتَابِ.')}</div>
    <div class="card" style="margin-top:12px">
      <p style="margin:0 0 8px">${T(`<b>1. Est-ce un nom indéfini, au ${ar('نَصْبٌ')} ?</b> Sinon, cherche ailleurs.`,'<b>١. أَهُوَ اسْمٌ نَكِرَةٌ مَنْصُوبٌ؟</b>')}</p>
      <p style="margin:0 0 8px">${T('<b>2. Qu’est-ce qui est flou avant lui ?</b> Un nombre, une quantité, une action, une comparaison.','<b>٢. مَا الْمُبْهَمُ قَبْلَهُ؟</b> عَدَدٌ، أَوْ مِقْدَارٌ، أَوْ نِسْبَةٌ.')}</p>
      <p style="margin:0">${T(`<b>3. Quel petit mot convient ?</b> ${ar('مِنْ')} : il précise un mot. ${ar('مِنْ جِهَةِ')} : il précise un lien.`,'<b>٣. أَيُّهُمَا يَصِحُّ؟</b> «مِنْ» لِلْمُفْرَدِ، وَ«مِنْ جِهَةِ» لِلنِّسْبَةِ.')}</p>
    </div>${REPLAY()}`
];

/* ---------- 3. Laboratoire ----------
   Atelier 1, le compteur (phrase d'école) : NUMS = [nombre, sa lecture, forme attendue, [passage, 'S:V'], sens].
     Formes : 0 = pluriel au جَرٌّ (3 à 10), 1 = singulier au نَصْبٌ (11 à 99), 2 = singulier au جَرٌّ (100, 1000).
   Atelier 2, deux touches : h = place du تَمْيِيزٌ ; s = sa sorte, donnée par le test.
   Atelier 3 (duoOrder place le تَمْيِيزٌ en bas une fois sur deux) : z = passage où le mot est تَمْيِيزٌ, o = l'autre passage, r = son rôle dans l'autre.
     Les explications citent les passages dans l'ordre affiché : autre passage d'abord pour les indices impairs. */
const NUMS = [
  [11,'أَحَدَ عَشَرَ',1,['أَحَدَ عَشَرَ كَوْكَبًا','12:4'],'onze étoiles'],
  [3,'ثَلَاثَةُ',0,['ثَلَاثَةَ أَيَّامٍ','3:41'],'trois jours'],
  [100,'مِائَةُ',2,['مِائَةُ حَبَّةٍ','2:261'],'cent grains'],
  [30,'ثَلَاثُونَ',1,['ثَلَاثُونَ شَهْرًا','46:15'],'trente mois'],
  [12,'اثْنَا عَشَرَ',1,['اثْنَا عَشَرَ شَهْرًا','9:36'],'douze mois'],
  [7,'سَبْعَةُ',0,['سَبْعِ بَقَرَاتٍ','12:46'],'sept vaches'],
  [99,'تِسْعَةٌ وَتِسْعُونَ',1,['تِسْعٌ وَتِسْعُونَ نَعْجَةً','38:23'],'quatre-vingt-dix-neuf brebis'],
  [1000,'أَلْفُ',2,['أَلْفِ شَهْرٍ','97:3'],'mille mois'],
  [70,'سَبْعُونَ',1,['سَبْعِينَ رَجُلًا','7:155'],'soixante-dix hommes']
];
const FORMS = ['كُتُبٍ','كِتَابًا','كِتَابٍ'];
const FORMFR = ['pluriel, au جَرٌّ','singulier, au نَصْبٌ','singulier, au جَرٌّ'];
const LAB = [
  {k:'tap', ref:'7:142', words:['وَوَاعَدْنَا','مُوسَىٰ','ثَلَاثِينَ','لَيْلَةً'], h:3, s:'tmuf', fr:'« Et Nous fixâmes à Moïse trente nuits. » Trente, <b>de</b> nuits. مُوسَىٰ et ثَلَاثِينَ sont les deux compléments du verbe.', arr:'ثَلَاثِينَ مِنَ اللَّيَالِي.'},
  {k:'tap', ref:'19:4', words:['وَاشْتَعَلَ','الرَّأْسُ','شَيْبًا'], h:2, s:'tnis', fr:'« Et ma tête s’est enflammée de cheveux blancs. » Enflammée <b>du côté des</b> cheveux blancs.', arr:'اِشْتَعَلَ مِنْ جِهَةِ الشَّيْبِ.'},
  {k:'tap', ref:'38:23', words:['لَهُ','تِسْعٌ','وَتِسْعُونَ','نَعْجَةً'], h:3, s:'tmuf', fr:'« Il a quatre-vingt-dix-neuf brebis. » Quatre-vingt-dix-neuf, <b>de</b> brebis.', arr:'تِسْعٌ وَتِسْعُونَ مِنَ النِّعَاجِ.'},
  {k:'tap', ref:'67:2', words:['أَيُّكُمْ','أَحْسَنُ','عَمَلًا'], h:2, s:'tnis', fr:'« … lequel de vous est le meilleur en œuvre. » Meilleur <b>du côté de</b> l’œuvre.', arr:'أَحْسَنُ مِنْ جِهَةِ الْعَمَلِ.'},
  {k:'tap', ref:'54:12', words:['وَفَجَّرْنَا','الْأَرْضَ','عُيُونًا'], h:2, s:'tnis', fr:'« Et Nous avons fait jaillir la terre en sources. » الْأَرْضَ est le complément, et il porte أَلْ. Jaillir <b>du côté des</b> sources.', arr:'فَجَّرْنَاهَا مِنْ جِهَةِ الْعُيُونِ.'},
  {k:'tap', ref:'3:91', words:['مِلْءُ','الْأَرْضِ','ذَهَبًا'], h:2, s:'tmuf', fr:'« … de quoi remplir la terre, en or. » En français on dit « en or », mais c’est bien une quantité <b>d’</b>or. C’est elle, مِلْءُ الْأَرْضِ, qui était floue.', arr:'مِلْءُ الْأَرْضِ مِنَ الذَّهَبِ.'},
  {k:'tap', ref:'79:27', words:['أَأَنْتُمْ','أَشَدُّ','خَلْقًا','أَمِ','السَّمَاءُ'], h:2, s:'tnis', fr:'« Êtes-vous plus difficiles à créer, ou le ciel ? » Plus difficiles <b>du côté de</b> la création.', arr:'أَشَدُّ مِنْ جِهَةِ الْخَلْقِ.'},
  {k:'tap', ref:'69:32', words:['ذَرْعُهَا','سَبْعُونَ','ذِرَاعًا'], h:2, s:'tmuf', fr:'« … longue de soixante-dix coudées. » Soixante-dix, <b>de</b> coudées.', arr:'سَبْعُونَ مِنَ الْأَذْرُعِ.'},
  {k:'tap', ref:'11:77', words:['وَضَاقَ','بِهِمْ','ذَرْعًا'], h:2, s:'tnis', fr:'« … et il se sentit impuissant à les protéger. » À l’étroit <b>du côté de</b> la capacité.', arr:'ضَاقَ مِنْ جِهَةِ الذَّرْعِ.'}
];
const DUO = [
  {z:{k:'tap', ref:'12:4', words:['رَأَيْتُ','أَحَدَ','عَشَرَ','كَوْكَبًا'], n:3}, o:{k:'tap', ref:'6:76', words:['رَأَىٰ','كَوْكَبًا'], n:1}, r:'mafb', fr:'« J’ai vu onze étoiles », puis « il vit une étoile ». Le même verbe. Dans le premier passage, le complément est « onze », et le mot l’éclaire. Dans le second, il est lui-même le complément.', arr:'الْمَفْعُولُ بِهِ فِي الْأُولَى «أَحَدَ عَشَرَ»، وَفِي الثَّانِيَةِ «كَوْكَبًا».'},
  {z:{k:'tap', ref:'9:36', words:['اثْنَا','عَشَرَ','شَهْرًا'], n:2}, o:{k:'tap', ref:'97:3', words:['خَيْرٌ','مِنْ','أَلْفِ','شَهْرٍ'], n:3}, r:'mdfi', fr:'« … meilleure que mille mois », puis « douze mois ». Après mille, جَرٌّ ; après douze, نَصْبٌ.', arr:'بَعْدَ الْأَلْفِ يَكُونُ الْمَعْدُودُ مُضَافًا إِلَيْهِ.'},
  {z:{k:'tap', ref:'41:33', words:['وَمَنْ','أَحْسَنُ','قَوْلًا'], n:2}, o:{k:'tap', ref:'33:70', words:['وَقُولُوا','قَوْلًا','سَدِيدًا'], n:1}, r:'mtl', fr:'« Et qui est meilleur en parole ? », puis « et dites une parole droite ». Dans le second passage, il fait écho à son verbe قُولُوا (leçon 17).', arr:'«قَوْلًا» فِي الثَّانِيَةِ مَفْعُولٌ مُطْلَقٌ لِـ«قُولُوا».'},
  {z:{k:'tap', ref:'3:91', words:['مِلْءُ','الْأَرْضِ','ذَهَبًا'], n:2}, o:{k:'tap', ref:'18:31', words:['أَسَاوِرَ','مِنْ','ذَهَبٍ'], n:2}, r:'zmaj', fr:'« … des bracelets d’or », puis « de quoi remplir la terre, en or ». Quand مِنْ est écrit, le nom passe au جَرٌّ : ce n’est plus un تَمْيِيزٌ.', arr:'ظَهَرَتْ «مِنْ» فِي الْأُولَى فَجَرَّتِ الِاسْمَ.'},
  {z:{k:'tap', ref:'20:98', words:['وَسِعَ','كُلَّ','شَيْءٍ','عِلْمًا'], n:3}, o:{k:'tap', ref:'27:15', words:['آتَيْنَا','دَاوُودَ','وَسُلَيْمَانَ','عِلْمًا'], n:3}, r:'mafb', fr:'« Il embrasse toute chose en savoir », puis « Nous avons donné à David et à Salomon un savoir ». Donner quoi ? Un savoir : c’est le second complément.', arr:'«عِلْمًا» فِي الثَّانِيَةِ مَفْعُولٌ بِهِ ثَانٍ لِـ«آتَيْنَا».'},
  {z:{k:'tap', ref:'46:15', words:['وَبَلَغَ','أَرْبَعِينَ','سَنَةً'], n:2}, o:{k:'tap', ref:'29:14', words:['فَلَبِثَ','فِيهِمْ','أَلْفَ','سَنَةٍ'], n:3}, r:'mdfi', fr:'« Il demeura parmi eux mille ans », puis « … et qu’il atteint quarante ans ». Mille, puis quarante : la règle change.', arr:'بَعْدَ الْأَلْفِ يَكُونُ الْمَعْدُودُ مُضَافًا إِلَيْهِ.'},
  {z:{k:'tap', ref:'18:34', words:['أَنَا','أَكْثَرُ','مِنْكَ','مَالًا'], n:3}, o:{k:'tap', ref:'104:2', words:['الَّذِي','جَمَعَ','مَالًا'], n:2}, r:'mafb', fr:'« J’ai plus de biens que toi », puis « celui qui a amassé une fortune ». Amasser quoi ? Une fortune.', arr:'«مَالًا» فِي الثَّانِيَةِ مَفْعُولٌ بِهِ لِـ«جَمَعَ».'},
  {z:{k:'tap', ref:'58:4', words:['فَإِطْعَامُ','سِتِّينَ','مِسْكِينًا'], n:2}, o:{k:'tap', ref:'76:8', words:['وَيُطْعِمُونَ','الطَّعَامَ','عَلَىٰ','حُبِّهِ','مِسْكِينًا'], n:4}, r:'mafb', fr:'« Ils offrent la nourriture, malgré l’amour qu’ils en ont, à un pauvre », puis « nourrir soixante pauvres ». Dans le premier passage, aucun nombre : le verbe a deux compléments.', arr:'«مِسْكِينًا» فِي الْأُولَى مَفْعُولٌ بِهِ ثَانٍ لِـ«يُطْعِمُونَ».'},
  {z:{k:'tap', ref:'29:14', words:['إِلَّا','خَمْسِينَ','عَامًا'], n:2}, o:{k:'tap', ref:'2:259', words:['فَأَمَاتَهُ','اللَّهُ','مِائَةَ','عَامٍ'], n:3}, r:'mdfi', fr:'« … moins cinquante années », puis « Allah le fit alors mourir pendant cent ans ». Cinquante, puis cent.', arr:'بَعْدَ الْمِائَةِ يَكُونُ الْمَعْدُودُ مُضَافًا إِلَيْهِ.'}
];
const ROLES = ['mafb','mdfi','mtl','zmaj'];
const ASK0 = [
  {fr:'Question 1 : quelle forme du mot « livre » complète la phrase ?', ar:'السُّؤَالُ ١: أَيُّ الصُّوَرِ تُكْمِلُ الْجُمْلَةَ؟'},
  {fr:'Question 2 : et quel est son rôle ?', ar:'السُّؤَالُ ٢: وَمَا مَوْقِعُهَا؟'}];
const HINT0 = [
  {fr:'De 3 à 10 : pluriel, au جَرٌّ. De 11 à 99 : singulier, au نَصْبٌ. Pour 100 et 1000 : singulier, au جَرٌّ.', ar:'مِنْ ٣ إِلَى ١٠: جَمْعٌ مَجْرُورٌ. مِنْ ١١ إِلَى ٩٩: مُفْرَدٌ مَنْصُوبٌ. وَمَعَ ١٠٠ وَ١٠٠٠: مُفْرَدٌ مَجْرُورٌ.'},
  {fr:'Regarde la fin du mot : ـًا ou ـٍ ?', ar:'اُنْظُرْ إِلَى آخِرِ الْكَلِمَةِ: أَمَنْصُوبَةٌ أَمْ مَجْرُورَةٌ؟'}];
const ASK = [
  {fr:'Question 1 : quel mot lève le flou ? Touche-le.', ar:'السُّؤَالُ ١: أَيْنَ التَّمْيِيزُ؟ الْمِسْهُ.'},
  {fr:'Question 2 : quel petit mot peux-tu glisser devant lui, dans ta tête ?', ar:'السُّؤَالُ ٢: مَا الَّذِي يَصِحُّ تَقْدِيرُهُ قَبْلَهُ؟'}];
const HINT = [
  {fr:'Cherche un nom indéfini, au نَصْبٌ, qui répond à « de quoi ? » ou « en quoi ? ».', ar:'اِبْحَثْ عَنِ اسْمٍ نَكِرَةٍ مَنْصُوبٍ يُوَضِّحُ مَا قَبْلَهُ.'},
  {fr:'Y a-t-il un nombre ou une quantité juste avant ? Ou bien une action, une comparaison ?', ar:'هَلْ قَبْلَهُ عَدَدٌ أَوْ مِقْدَارٌ؟ أَمْ فِعْلٌ أَوْ مُقَارَنَةٌ؟'}];
const ASK2 = [
  {fr:'Dans quel passage le mot coloré est-il un تَمْيِيزٌ ?', ar:'فِي أَيِّ الْمَقْطَعَيْنِ تَكُونُ الْكَلِمَةُ الْمُلَوَّنَةُ تَمْيِيزًا؟'},
  {fr:'Et dans l’autre passage, quel est son rôle ?', ar:'وَمَا مَوْقِعُهَا فِي الْمَقْطَعِ الْآخَرِ؟'}];
const HINT2 = [
  {fr:'Le تَمْيِيزٌ est au نَصْبٌ, et il y a quelque chose de flou avant lui : un nombre de 11 à 99, une quantité, une comparaison, une action.', ar:'التَّمْيِيزُ مَنْصُوبٌ، وَقَبْلَهُ شَيْءٌ مُبْهَمٌ.'},
  {fr:'Regarde sa fin, puis le mot juste avant. Un verbe de même racine ? Une préposition ? Cent ou mille ?', ar:'اُنْظُرْ إِلَى آخِرِهَا وَإِلَى مَا قَبْلَهَا: أَفِعْلٌ مِنْ لَفْظِهَا، أَمْ حَرْفُ جَرٍّ، أَمْ مِائَةٌ أَوْ أَلْفٌ؟'}];
if (saved.lab19){ L19.ui.lab.sk = saved.lab19.sk || {}; L19.ui.lab.st = saved.lab19.st || {}; L19.ui.lab.la = saved.lab19.la || {}; }
const keep = d => { saved.lab19 = {sk:d.sk, st:d.st, la:d.la}; persist(); };
const picker = (n, cur, done, attr) => `<div class="word-pick small5" role="group">${[...Array(n).keys()].map(i=>`<button type="button" ${attr}="${i}" class="${i===cur?'on':''} ${done[i]?'found':''}" aria-label="${T('Passage','الْمَقْطَعُ')} ${AN(i+1)}">${AN(i+1)}</button>`).join('')}</div>`;
const count = (o, n) => `<p class="step-label">${T(`${Object.keys(o).length} / ${n} réussis`,`${AN(Object.keys(o).length)} / ${AN(n)}`)}</p>`;
const nextBtn = () => `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l19next="1">${T('Suivant','التَّالِي')}</button></div>`;
const optBtn = (id, a, fr, d) => `<button type="button" data-l19a="${id}" class="${d.bad===id?'wrong':''}"><span lang="ar">${a}</span>${fr?T(`<small>${fr}</small>`,''):''}</button>`;
const ask = (d, hint, q) => `<p class="step-label" role="status">${d.bad!==null ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(hint)}` : L(q)}</p>`;
const msg = w => `<div class="lab-msg">${T(w.fr, w.arr)}</div>`;
const catBtns = (ks, d) => `<div class="signs ${ks.length===3?'':'c2'}" role="group">${ks.map(k=>optBtn(k, CATS[k].sar||CATS[k].ar, CATS[k].sfr||CATS[k].fr, d)).join('')}</div>`;
const labCount = d => {
  const [num, read, f, ex, exFr] = NUMS[d.k], full = d.n===2, col = f===1 ? 'zah' : 'jarr';
  return `${picker(NUMS.length, d.k, d.sk, 'data-l19k')}
    <div class="lab-tile small5" id="tile">
      <div class="lab-word" dir="ltr" style="font-family:var(--f-body);font-weight:700">${AN(num)}</div>
      <div class="tap-words enq"><button type="button" lang="ar" disabled>عِنْدِي</button><button type="button" lang="ar" disabled>${read}</button><button type="button" lang="ar" disabled class="${d.n>0?`on ${col}`:''}">${d.n>0 ? FORMS[f] : '؟'}</button></div>
      <div>${refTag(null)}</div>
      ${full ? `<div style="margin-top:6px"><span class="chip ${col}">${zone(f)}</span> <span class="chip ${col}">${ar(f===1 ? TMY : MDI)}</span></div>
      <div class="lab-msg">${T(`La même règle dans le Coran, « ${exFr} » : `,'وَمِثْلُهُ فِي الْقُرْآنِ: ')}<span class="ar" lang="ar" dir="rtl" style="font-size:24px">${ex[0]}</span> ${refTag(ex[1])}</div>` : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT0[d.n], ASK0[d.n])}
    ${d.n===0 ? `<div class="signs" role="group">${FORMS.map((x,i)=>optBtn('f'+i, x, FORMFR[i], d)).join('')}</div>` : catBtns(['tmy','mdfi'], d)}`}
    ${count(d.sk, NUMS.length)}`;
};
const labFind = d => {
  const w = LAB[d.w], full = d.n===2, c = CATS[w.s];
  const cls = i => d.n>0 && i===w.h ? `on ${full ? c.col : 'zah'}` : d.bad===String(i) ? 'wrong' : '';
  return `${picker(LAB.length, d.w, d.st, 'data-l19w')}
    <div class="lab-tile small5" id="tile">
      <div class="tap-words enq">${w.words.map((x,i)=>`<button type="button" lang="ar" data-l19t="${i}" class="${cls(i)}" ${d.n>0?'disabled':''}>${x}</button>`).join('')}</div>
      <div>${refTag(w.ref)}</div>
      ${full ? `<div style="margin-top:6px"><span class="chip ${c.col}">${ar(c.ar)}</span></div><span class="formule" lang="ar" dir="rtl">${phrase(TM())}</span>${msg(w)}` : ''}
    </div>
    ${full ? nextBtn() : `${ask(d, HINT[d.n], ASK[d.n])}${d.n===1 ? `<div class="signs c2" role="group">${optBtn('tmuf','مِنْ','« de » : un mot était flou',d)}${optBtn('tnis','مِنْ جِهَةِ','« en, du côté de » : un lien était flou',d)}</div>` : ''}`}
    ${count(d.st, LAB.length)}`;
};
const duoOrder = x => x%2 ? ['o','z'] : ['z','o'];
const labDuo = d => {
  const w = DUO[d.x], full = d.n===2, zc = CATS.tmy;
  const tile = (k, i) => { const p = w[k], c = d.n===0 ? 'oth' : k==='z' ? zc.col : full ? CATS[w.r].col : 'oth';
    return `<div class="tap-words enq">${p.words.map((x,j)=>`<button type="button" lang="ar" disabled class="${j===p.n?`on ${c}`:''}">${x}</button>`).join('')}</div>
      <div><b class="small">${AN(i+1)}.</b> ${refTag(p.ref)} ${d.n>0 && k==='z' ? `<span class="chip ${zc.col}">${ar(zc.ar)}</span>` : ''}${full && k==='o' ? `<span class="chip ${CATS[w.r].col}">${ar(CATS[w.r].sar||CATS[w.r].ar)}</span>` : ''}</div>`; };
  return `${picker(DUO.length, d.x, d.la, 'data-l19x')}
    <div class="lab-tile small5" id="tile">${duoOrder(d.x).map(tile).join('')}${full ? msg(w) : ''}</div>
    ${full ? nextBtn() : `${ask(d, HINT2[d.n], ASK2[d.n])}
    ${d.n===0 ? `<div class="signs c2" role="group">${optBtn('p0', T('1','الْأَوَّلُ'), 'le premier', d)}${optBtn('p1', T('2','الثَّانِي'), 'le second', d)}</div>` : catBtns(ROLES, d)}`}
    ${count(d.la, DUO.length)}`;
};
const TABS = [
  {t:['Compter','الْعَدَدُ'], h:['Combien de livres ?','كَمْ كِتَابًا عِنْدِي؟'], p:['Le nombre change, et le mot compté change avec lui. Trouve sa forme, puis son rôle.','يَتَغَيَّرُ الْعَدَدُ فَيَتَغَيَّرُ الْمَعْدُودُ. اِخْتَرْ صُورَتَهُ، ثُمَّ مَوْقِعَهُ.'], f:labCount},
  {t:['De ou en ?','الضَّابِطُ'], h:['Le petit mot caché','مِنْ، أَوْ مِنْ جِهَةِ؟'], p:['Trouve le mot qui lève le flou, puis le petit mot qui se cache devant lui.','اِبْحَثْ عَنِ التَّمْيِيزِ، ثُمَّ عَنِ الضَّابِطِ الَّذِي يَصِحُّ قَبْلَهُ.'], f:labFind},
  {t:['Ou pas ?','هُوَ أَمْ لَا؟'], h:['Le même mot, deux rôles','كَلِمَةٌ وَاحِدَةٌ وَمَوْقِعَانِ'], p:['Le même mot revient dans deux passages du Coran. Une seule fois, il est تَمْيِيزٌ.','كَلِمَةٌ وَاحِدَةٌ فِي مَوْضِعَيْنِ مِنَ الْقُرْآنِ، وَهِيَ تَمْيِيزٌ فِي أَحَدِهِمَا فَقَطْ.'], f:labDuo}
];
L19.renderLab = () => {
  const d = L19.ui.lab, t = TABS[d.m];
  return `
    <p class="kicker">${T('Étape 3 · Laboratoire du flou','الْخُطْوَةُ ٣ · مُخْتَبَرُ التَّمْيِيزِ')}</p>
    <h1>${T(...t.h)}</h1>
    <div class="lab-tabs c3" role="group">${TABS.map((x,i)=>`<button type="button" class="ghost ${d.m===i?'on':''}" aria-pressed="${d.m===i}" data-l19m="${i}">${T(...x.t)}</button>`).join('')}</div>
    <div class="prof">${PROF()}<p>${T(...t.p)}</p></div>
    ${t.f(d)}`;
};
L19.onClick = e => {
  const d = L19.ui.lab, hit = k => { const b = e.target.closest(`[data-l19${k}]`); return b && b.dataset['l19'+k]; };
  const go = o => { Object.assign(d, {n:0, bad:null}, o); render(); return true; };
  const next = (n, cur, done) => { const left = [...Array(n).keys()].map(k=>(cur+1+k)%n); return left.find(k=>!done[k]) ?? left[0]; };
  const m = hit('m'), pk = hit('k'), pw = hit('w'), px = hit('x');
  if (m) return go({m:+m});
  if (pk) return go({k:+pk});
  if (pw) return go({w:+pw});
  if (px) return go({x:+px});
  if (hit('next')) return go([{k:next(NUMS.length, d.k, d.sk)}, {w:next(LAB.length, d.w, d.st)}, {x:next(DUO.length, d.x, d.la)}][d.m]);
  const v = hit('t') || hit('a'); if (!v) return false;
  const f = NUMS[d.k][2];
  const steps = d.m===0 ? ['f'+f, f===1 ? 'tmy' : 'mdfi'] : d.m===1 ? [String(LAB[d.w].h), LAB[d.w].s] : ['p'+duoOrder(d.x).indexOf('z'), DUO[d.x].r];
  if (v === steps[d.n]){
    d.n++; d.bad = null;
    if (d.n===steps.length){ [d.sk, d.st, d.la][d.m][[d.k, d.w, d.x][d.m]] = 1; keep(d); }
  } else d.bad = v;
  render(true); return true;
};

/* ---------- 4. Versets ---------- */
L19.exTitle = {fr:'Le flou, puis la lumière', ar:'التَّمْيِيزُ فِي الْآيَاتِ'};
L19.exProf = {fr:'Dans chaque verset, cherche d’abord ce qui est flou. En vert, le mot qui précise un mot ; en mauve, celui qui précise un lien. Le dernier verset est un sosie.',
              ar:'اِبْحَثْ فِي كُلِّ آيَةٍ عَنِ الْمُبْهَمِ وَمَا يُوَضِّحُهُ، ثُمَّ الْمِسِ الْكَلِمَاتِ. وَانْتَبِهْ لِلْآيَةِ الْأَخِيرَةِ.'};
L19.exLegend = () => `<div class="legend">${['fiil','fail','mafb','tmuf','tnis','reste'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …]) */
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', note); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], x[2]));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
const CACHE = p => [`Son sujet est caché : ${p}.`, `وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ «${p}».`];
const LIAISON = ['Sa voyelle ne sert qu’à la liaison.','وَحُرِّكَ لِالْتِقَاءِ السَّاكِنَيْنِ.'];
const NOUS = ['نَا', FX('suk'), ['« Nous ».','وَهِيَ «نَا» الدَّالَّةُ عَلَى الْفَاعِلِ.']];
/* Seconde moitié de « douze » : ni rôle ni état */
const DIX = {c:'reste', p:['الْجُزْءُ الثَّانِي مِنَ الْعَدَدِ','مَبْنِيٌّ عَلَى الْفَتْحِ','لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ'], fr:'Seconde moitié du nombre, figée sur la fatḥa, aucun état.'};
L19.verses = [
  {ref:'12:4', tr:'… j’ai vu onze étoiles…', words:[
    M('رَأَيْتُ', [['رَأَيْـ',V(Q('madi','suk'))],['ـتُ',FX('dam'),['« Je » : Joseph.','وَهِيَ تَاءُ الْمُتَكَلِّمِ.']]]),
    M('أَحَدَ عَشَرَ', as('mafb',X('maf','nasb','fat2')), ['« Onze » : un seul nombre en deux moitiés. Voilà le mot flou.','وَهُوَ عَدَدٌ مُرَكَّبٌ، وَهُوَ الْمُبْهَمُ.']),
    M('كَوْكَبًا', TM(), ['Onze quoi ? Onze, <b>de</b> étoiles.','أَيْ: مِنَ الْكَوَاكِبِ.'])]},
  {ref:'7:142', tr:'Et Nous fixâmes à Moïse trente nuits…', words:[
    M('وَوَاعَدْنَا', [['وَ',H('fat')],['وَاعَدْ',V(Q('madi','suk'))],NOUS]),
    M('مُوسَىٰ', MU('fathaq'), ['Le premier complément.','وَهُوَ الْمَفْعُولُ الْأَوَّلُ.']),
    M('ثَلَاثِينَ', MU('ya'), ['Le second complément. Il prend le ي, comme un pluriel en ـِينَ.','وَهُوَ الْمَفْعُولُ الثَّانِي، مُلْحَقٌ بِجَمْعِ الْمُذَكَّرِ السَّالِمِ.']),
    M('لَيْلَةً', TM(), ['Trente, <b>de</b> nuits. Le mot reste au singulier.','أَيْ: مِنَ اللَّيَالِي.'])]},
  {ref:'38:23', tr:'… il a quatre-vingt-dix-neuf brebis…', words:[
    M('لَهُ', [['لَـ',H('fat')],['ـهُ',PR('dam'),['Avec لَـ, il forme le خَبَرٌ, passé devant.','وَشِبْهُ الْجُمْلَةِ خَبَرٌ مُقَدَّمٌ.']]]),
    M('تِسْعٌ', O(U('mubm','raf','damma'))),
    M('وَتِسْعُونَ', [['وَ',H('fat')],['تِسْعُونَ',O(U('atf','raf','waw')),['Relié à تِسْعٌ : « neuf et quatre-vingt-dix ».','عَلَى «تِسْعٌ».']]]),
    M('نَعْجَةً', TM(), ['Il éclaire le nombre entier, pas seulement « quatre-vingt-dix ».','وَهُوَ تَمْيِيزُ الْعَدَدِ.'])]},
  {ref:'9:36', tr:'Le nombre des mois, auprès d’Allah, est de douze mois…', words:[
    M('إِنَّ', H('fat')),
    M('عِدَّةَ', O(U('inna','nasb','fatha'))),
    M('الشُّهُورِ', MDF('kasra')),
    M('عِنْدَ', O(U('zam','nasb','fatha'))),
    M('اللَّهِ', MDF('kasra')),
    M('اثْنَا عَشَرَ', [['اثْنَا',O(U('khin','raf','alif')),['Il se décline comme un duel.','وَهُوَ مُلْحَقٌ بِالْمُثَنَّى.']],['عَشَرَ',DIX]]),
    M('شَهْرًا', TM(), ['Douze, <b>de</b> mois. Avec أَلْفِ (97:3), le même mot est au جَرٌّ.','أَيْ: مِنَ الشُّهُورِ.'])]},
  {ref:'3:91', tr:'… il ne sera accepté d’aucun d’eux de quoi remplir la terre, en or…', words:[
    M('فَلَنْ', [['فَـ',H('fat')],['لَنْ',H('suk')]]),
    M('يُقْبَلَ', V(U('mudp','nasb','fatha'))),
    M('مِنْ', H('suk')),
    M('أَحَدِهِمْ', [['أَحَدِ',MJ('kasra')],['هِمْ',MDX('suk')]]),
    M('مِلْءُ', O(U('naib','raf','damma')), ['« De quoi remplir » : une quantité. Voilà le mot flou.','وَهُوَ مِقْدَارٌ مُبْهَمٌ.']),
    M('الْأَرْضِ', MDF('kasra')),
    M('ذَهَبًا', TM(), ['Remplir de quoi ? D’or.','أَيْ: مِنَ الذَّهَبِ.'])]},
  {ref:'99:7', tr:'Et celui qui fait le poids d’un atome de bien…', words:[
    M('فَمَنْ', [['فَـ',H('fat')],['مَنْ',O(X('mub','raf','suk')),['« Celui qui » : il pose une condition.','وَهُوَ اسْمُ شَرْطٍ.']]]),
    M('يَعْمَلْ', V(U('mud','jazm','sukun')), CACHE('هُوَ')),
    M('مِثْقَالَ', MU('fatha'), ['Un poids : de quoi ? C’est le mot flou.','وَهُوَ مِقْدَارٌ مُبْهَمٌ.']),
    M('ذَرَّةٍ', MDF('kasra')),
    M('خَيْرًا', TM(), ['Le poids d’un atome, <b>de</b> bien. Autre analyse admise : بَدَلٌ, un mot qui reprend مِثْقَالَ.','وَيَجُوزُ أَنْ يَكُونَ بَدَلًا مِنْ «مِثْقَالَ».'])]},
  {ref:'19:4', tr:'… et ma tête s’est enflammée de cheveux blancs…', words:[
    M('وَاشْتَعَلَ', [['وَ',H('fat')],['اشْتَعَلَ',V(Q('madi','fat'))]]),
    M('الرَّأْسُ', FU('damma')),
    M('شَيْبًا', TN(), ['Enflammée <b>du côté des</b> cheveux blancs. C’est l’avis de la plupart des livres ; quelques-uns y voient aussi un nom d’action (مَفْعُولٌ مُطْلَقٌ) ou un حَالٌ.','وَهُوَ مُحَوَّلٌ عَنِ الْفَاعِلِ، وَقِيلَ: مَصْدَرٌ أَوْ حَالٌ.'])]},
  {ref:'4:4', tr:'… et si, de bon cœur, elles vous en laissent une part…', words:[
    M('فَإِنْ', [['فَـ',H('fat')],['إِنْ',H('suk'),['« Si ».','وَهُوَ حَرْفُ شَرْطٍ.']]]),
    M('طِبْنَ', [['طِبْـ',V(Q('madi','suk'))],['ـنَ',FX('fat'),['« Elles ».','وَهِيَ نُونُ النِّسْوَةِ.']]]),
    M('لَكُمْ', [['لَـ',H('fat')],['ـكُمْ',PR('suk')]]),
    M('عَنْ', H('suk')),
    M('شَيْءٍ', MJ('kasra')),
    M('مِنْهُ', [['مِنْـ',H('suk')],['ـهُ',PR('dam')]]),
    M('نَفْسًا', TN(), ['« Si elles sont bonnes, <b>du côté de</b> l’âme » : de bon cœur. Il est au singulier, bien qu’elles soient plusieurs.','أَيْ: مِنْ جِهَةِ النَّفْسِ. وَهُوَ مُحَوَّلٌ عَنِ الْفَاعِلِ.'])]},
  {ref:'54:12', tr:'Et Nous avons fait jaillir la terre en sources…', words:[
    M('وَفَجَّرْنَا', [['وَ',H('fat')],['فَجَّرْ',V(Q('madi','suk'))],NOUS]),
    M('الْأَرْضَ', MU('fatha')),
    M('عُيُونًا', TN(), ['Jaillir <b>du côté des</b> sources. Ici il est au pluriel : seul le تَمْيِيزٌ d’un nombre reste toujours au singulier.','وَهُوَ مُحَوَّلٌ عَنِ الْمَفْعُولِ بِهِ.'])]},
  {ref:'40:7', tr:'… Seigneur, Tu embrasses toute chose en miséricorde et en savoir…', words:[
    M('رَبَّنَا', [['رَبَّـ',O(U('mnd','nasb','fatha'))],['ـنَا',MDX('suk')]]),
    M('وَسِعْتَ', [['وَسِعْـ',V(Q('madi','suk'))],['ـتَ',FX('fat'),['« Tu ».','وَهِيَ تَاءُ الْمُخَاطَبِ.']]]),
    M('كُلَّ', MU('fatha')),
    M('شَيْءٍ', MDF('kasra')),
    M('رَحْمَةً', TN(), ['Tu embrasses toute chose, <b>du côté de</b> la miséricorde.','أَيْ: مِنْ جِهَةِ الرَّحْمَةِ.']),
    M('وَعِلْمًا', [['وَ',H('fat')],['عِلْمًا',as('tnis',U('atf','nasb','fatha')),['Relié à رَحْمَةً, il lève le même flou.','عَلَى «رَحْمَةً».']]])]},
  {ref:'18:34', tr:'… « J’ai plus de biens que toi, et des gens plus puissants »…', words:[
    M('أَنَا', O(X('mub','raf','suk'))),
    M('أَكْثَرُ', O(U('khab','raf','damma')), ['« Plus » : en quoi ?','وَهُوَ اسْمُ تَفْضِيلٍ.']),
    M('مِنْكَ', [['مِنْـ',H('suk'),['« Que » : il compare.','وَهُوَ لِلْمُقَارَنَةِ.']],['ـكَ',PR('fat')]]),
    M('مَالًا', TN(), ['Plus que toi, <b>en</b> biens.','أَيْ: مِنْ جِهَةِ الْمَالِ.']),
    M('وَأَعَزُّ', [['وَ',H('fat')],['أَعَزُّ',O(U('atf','raf','damma')),['Relié à أَكْثَرُ.','عَلَى «أَكْثَرُ».']]]),
    M('نَفَرًا', TN(), ['Plus puissant, <b>en</b> hommes.','أَيْ: مِنْ جِهَةِ النَّفَرِ.'])]},
  {ref:'79:27', tr:'Êtes-vous plus difficiles à créer, ou le ciel ?…', words:[
    M('أَأَنْتُمْ', [['أَ',H('fat'),['Il pose la question.','وَهِيَ هَمْزَةُ الِاسْتِفْهَامِ.']],['أَنْتُمْ',O(X('mub','raf','suk'))]]),
    M('أَشَدُّ', O(U('khab','raf','damma')), ['« Plus fort, plus difficile » : en quoi ?','وَهُوَ اسْمُ تَفْضِيلٍ.']),
    M('خَلْقًا', TN(), ['Plus difficiles <b>du côté de</b> la création.','أَيْ: مِنْ جِهَةِ الْخَلْقِ.']),
    M('أَمِ', H('suk'), LIAISON),
    M('السَّمَاءُ', O(U('atf','raf','damma')), ['Relié à أَنْتُمْ. Autre analyse admise : un مُبْتَدَأٌ dont le خَبَرٌ est sous-entendu.','عَلَى «أَنْتُمْ»، وَقِيلَ: مُبْتَدَأٌ خَبَرُهُ مَحْذُوفٌ.'])]},
  {ref:'41:33', tr:'Et qui est meilleur en parole…', words:[
    M('وَمَنْ', [['وَ',H('fat')],['مَنْ',O(X('mub','raf','suk')),['« Qui ? »','وَهُوَ اسْمُ اسْتِفْهَامٍ.']]]),
    M('أَحْسَنُ', O(U('khab','raf','damma')), ['« Meilleur » : en quoi ?','وَهُوَ اسْمُ تَفْضِيلٍ.']),
    M('قَوْلًا', TN(), ['Meilleur <b>du côté de</b> la parole.','أَيْ: مِنْ جِهَةِ الْقَوْلِ.'])]},
  {ref:'2:259', tr:'… Allah le fit alors mourir pendant cent ans…', words:[
    M('فَأَمَاتَهُ', [['فَـ',H('fat')],['أَمَاتَـ',V(Q('madi','fat'))],['ـهُ',MX('dam')]]),
    M('اللَّهُ', FU('damma')),
    M('مِائَةَ', O(U('zar','nasb','fatha')), ['« Cent » : il dit combien de temps.','وَهُوَ الْعَدَدُ الْمُبْهَمُ.']),
    M('عَامٍ', as('mdfi',U('mdf','jarr','kasra')), ['Le sosie ! Il dit bien « cent quoi », mais après cent le nom est au جَرٌّ. Après cinquante, tu lis خَمْسِينَ عَامًا (29:14).','وَلَيْسَ مَنْصُوبًا، لِأَنَّ «مِائَةَ» مُضَافَةٌ إِلَيْهِ.'])]}
];

/* ---------- 5. Exercices ---------- */
const C19 = (set,ref,pre,hl,post,a,fr,arr) => ({k:'choice', set, ref, pre, hl, post, a, why:{fr,ar:arr}});
const T19 = (ref, words, a, qf, qa, wf, wa) => ({k:'tap', ref, words, a, q:{fr:qf, ar:qa}, why:{fr:wf, ar:wa}});
/* La bonne réponse en premier : l'ordre est mélangé à l'affichage. */
const S19 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w19 = t => `<span class="ar" lang="ar" dir="rtl">${t}</span>`;
const TAPT = ['Touche le <b>تَمْيِيزٌ</b>.','الْمِسِ <b>التَّمْيِيزَ</b>.'];
L19.Q = [
  C19('tms','2:60','فَانْفَجَرَتْ مِنْهُ اثْنَتَا عَشْرَةَ ','عَيْنًا','','tmuf','« Et il en jaillit douze sources. » Douze, <b>de</b> sources : le flou était dans le nombre.','الْإِبْهَامُ فِي الْعَدَدِ.'),
  C19('tms','5:12','وَبَعَثْنَا مِنْهُمُ اثْنَيْ عَشَرَ ','نَقِيبًا','','tmuf','« Et Nous suscitâmes parmi eux douze chefs. » Il éclaire un nombre.','الْإِبْهَامُ فِي الْعَدَدِ.'),
  C19('tms','3:91','مِلْءُ الْأَرْضِ ','ذَهَبًا','','tmuf','« … de quoi remplir la terre, en or. » Il éclaire une quantité : مِلْءُ الْأَرْضِ, remplie <b>d’</b>or.','الْإِبْهَامُ فِي الْمِقْدَارِ «مِلْءُ الْأَرْضِ».'),
  C19('tms','5:95','أَوْ عَدْلُ ذَٰلِكَ ','صِيَامًا','','tmuf','« … ou l’équivalent de cela, en jeûne. » Il éclaire le mot عَدْلُ, « équivalent », qui mesure.','الْإِبْهَامُ فِي «عَدْلُ ذَٰلِكَ».'),
  C19('tms','40:7','رَبَّنَا وَسِعْتَ كُلَّ شَيْءٍ ','رَحْمَةً',' وَعِلْمًا','tnis','« Seigneur, Tu embrasses toute chose en miséricorde et en savoir. » Aucun nombre, aucune mesure : il éclaire l’action.','الْمَعْنَى: مِنْ جِهَةِ الرَّحْمَةِ.'),
  C19('tms','2:165','وَالَّذِينَ آمَنُوا أَشَدُّ ','حُبًّا',' لِلَّهِ','tnis','« Et ceux qui croient sont plus forts en amour pour Allah. » Une comparaison : plus forts <b>du côté de</b> l’amour.','الْمَعْنَى: أَشَدُّ مِنْ جِهَةِ الْحُبِّ.'),
  C19('tms','18:103','هَلْ نُنَبِّئُكُمْ بِالْأَخْسَرِينَ ','أَعْمَالًا','','tnis','« Voulez-vous que Nous vous apprenions qui perd le plus, en œuvres ? » Une comparaison. Le mot est au pluriel, et c’est permis ici.','الْمَعْنَى: مِنْ جِهَةِ الْأَعْمَالِ.'),
  C19('tms','11:77','وَضَاقَ بِهِمْ ','ذَرْعًا','','tnis','« … et il se sentit impuissant à les protéger. » Mot à mot : à l’étroit <b>du côté de</b> la capacité.','الْمَعْنَى: مِنْ جِهَةِ الذَّرْعِ.'),
  C19('trole','25:24','أَصْحَابُ الْجَنَّةِ يَوْمَئِذٍ خَيْرٌ ','مُسْتَقَرًّا','','tmy','« Les gens du Paradis, ce jour-là, seront meilleurs quant à la demeure. » خَيْرٌ compare : meilleurs en quoi ?','«خَيْرٌ» اسْمُ تَفْضِيلٍ، وَ«مُسْتَقَرًّا» تَمْيِيزُهُ.'),
  C19('trole','5:50','وَمَنْ أَحْسَنُ مِنَ اللَّهِ ','حُكْمًا','','tmy','« Et qui est meilleur qu’Allah en jugement ? » Meilleur <b>du côté du</b> jugement.','الْمَعْنَى: مِنْ جِهَةِ الْحُكْمِ.'),
  C19('trole','20:98','وَسِعَ كُلَّ شَيْءٍ ','عِلْمًا','','tmy','« Il embrasse toute chose en savoir. » Le complément est كُلَّ. عِلْمًا dit de quel côté.','الْمَفْعُولُ بِهِ «كُلَّ»، وَ«عِلْمًا» تَمْيِيزٌ.'),
  C19('trole','29:14','أَلْفَ سَنَةٍ إِلَّا خَمْسِينَ ','عَامًا','','tmy','« … mille ans moins cinquante années. » Cinquante est entre 11 et 99 : singulier, au نَصْبٌ.','بَعْدَ «خَمْسِينَ» يَكُونُ مُفْرَدًا مَنْصُوبًا.'),
  C19('trole','29:14','فَلَبِثَ فِيهِمْ أَلْفَ ','سَنَةٍ',' إِلَّا خَمْسِينَ عَامًا','mdfi','« Il demeura parmi eux mille ans moins cinquante années. » Après mille, le nom est au جَرٌّ. (Certains livres disent alors « تَمْيِيزٌ au جَرٌّ ».)','بَعْدَ «أَلْفَ» يَكُونُ مَجْرُورًا بِالْإِضَافَةِ.'),
  C19('trole','2:261','فِي كُلِّ سُنْبُلَةٍ مِائَةُ ','حَبَّةٍ','','mdfi','« … dans chaque épi, cent grains. » Après cent, le nom est au جَرٌّ.','بَعْدَ «مِائَةُ» يَكُونُ مَجْرُورًا بِالْإِضَافَةِ.'),
  C19('trole','27:19','فَتَبَسَّمَ ','ضَاحِكًا','','hal','« Il sourit alors, riant. » Il décrit Salomon : « alors qu’il était riant ». C’est la leçon 18.','وَصْفٌ يُبَيِّنُ هَيْئَةَ صَاحِبِهِ.'),
  C19('trole','28:21','فَخَرَجَ مِنْهَا ','خَائِفًا','','hal','« Il en sortit donc, craintif. » Un mot qui décrit Moïse, pas une chose qui précise.','وَصْفٌ يُبَيِّنُ هَيْئَةَ صَاحِبِهِ.'),
  C19('trole','6:76','رَأَىٰ ','كَوْكَبًا','','mafb','« Il vit une étoile. » Il vit quoi ? Rien n’était flou avant lui.','جَوَابُ «مَاذَا رَأَى؟».'),
  C19('trole','18:74','أَقَتَلْتَ ','نَفْسًا',' زَكِيَّةً','mafb','« As-tu tué une personne innocente ? » Tué qui ? En 4:4, le même mot est un تَمْيِيزٌ : طِبْنَ… نَفْسًا.','وَقَعَ عَلَيْهِ الْفِعْلُ.'),
  C19('torig','19:4','وَاشْتَعَلَ الرَّأْسُ ','شَيْبًا','','fail','Le sens simple : « les cheveux blancs de la tête se sont répandus ». Ce sont eux qui faisaient l’action.','الْمَعْنَى: اِشْتَعَلَ شَيْبُ الرَّأْسِ.'),
  C19('torig','54:12','وَفَجَّرْنَا الْأَرْضَ ','عُيُونًا','','mafb','« Et Nous avons fait jaillir la terre en sources. » Le sens simple : « Nous avons fait jaillir les sources de la terre ». Elles étaient le complément.','الْمَعْنَى: فَجَّرْنَا عُيُونَ الْأَرْضِ.'),
  C19('torig','18:34','أَنَا أَكْثَرُ مِنْكَ ','مَالًا','','mubt','« J’ai plus de biens que toi. » Le sens simple : « ma richesse dépasse la tienne ». Elle ouvrait une phrase nominale.','الْمَعْنَى: مَالِي أَكْثَرُ مِنْ مَالِكَ.'),
  C19('torig','4:4','فَإِنْ طِبْنَ لَكُمْ عَنْ شَيْءٍ مِنْهُ ','نَفْسًا','','fail','« Si, de bon cœur, elles vous en laissent une part. » Le sens simple : « si leurs âmes sont bonnes ». Les âmes étaient le sujet.','الْمَعْنَى: طَابَتْ أَنْفُسُهُنَّ.'),
  T19('69:32',['ذَرْعُهَا','سَبْعُونَ','ذِرَاعًا'],2,...TAPT,'« … longue de soixante-dix coudées. » سَبْعُونَ est le خَبَرٌ, et il était flou. ذِرَاعًا l’éclaire.','«ذِرَاعًا» تَمْيِيزُ «سَبْعُونَ».'),
  T19('46:15',['وَحَمْلُهُ','وَفِصَالُهُ','ثَلَاثُونَ','شَهْرًا'],3,...TAPT,'« Sa gestation et son sevrage durent trente mois. » Trente, <b>de</b> mois.','«شَهْرًا» تَمْيِيزُ «ثَلَاثُونَ».'),
  T19('73:6',['هِيَ','أَشَدُّ','وَطْئًا'],2,...TAPT,'« … elle est plus forte en empreinte. » La prière de la nuit marque davantage. Plus forte <b>du côté de</b> l’empreinte.','«وَطْئًا» تَمْيِيزُ «أَشَدُّ».'),
  T19('7:155',['وَاخْتَارَ','مُوسَىٰ','قَوْمَهُ','سَبْعِينَ','رَجُلًا'],3,'رَجُلًا lève un flou. Touche le mot <b>flou</b>.','«رَجُلًا» تَمْيِيزٌ، فَمَا الْكَلِمَةُ <b>الْمُبْهَمَةُ</b>؟ الْمِسْهَا.','« Et Moïse choisit, dans son peuple, soixante-dix hommes. » Soixante-dix quoi ? Des hommes.','الْمُبْهَمُ هُوَ الْعَدَدُ «سَبْعِينَ».'),
  T19('41:15',['مَنْ','أَشَدُّ','مِنَّا','قُوَّةً'],3,...TAPT,'« Qui est plus puissant que nous en force ? » C’est l’orgueil des ʿÂd. مِنَّا veut dire « que nous » : ce مِنْ-là compare.','«قُوَّةً» تَمْيِيزُ «أَشَدُّ».'),
  S19('12:4',`Quelle est la formule de ${w19('كَوْكَبًا')} dans ${w19('رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا')} ?`,'مَا إِعْرَابُ «كَوْكَبًا» فِي «رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا»؟',
    [[phrase(TM()),'',''],[phrase(MU('fatha')),'',''],[phrase(as('hal',U('hal','nasb','fatha'))),'','']],'Le complément du verbe est « onze », أَحَدَ عَشَرَ. كَوْكَبًا dit onze quoi.','الْمَفْعُولُ بِهِ «أَحَدَ عَشَرَ»، وَ«كَوْكَبًا» تَمْيِيزٌ.'),
  S19('67:2',`Que peut-on glisser, dans sa tête, devant ${w19('عَمَلًا')} dans ${w19('أَيُّكُمْ أَحْسَنُ عَمَلًا')} ?`,'مَا التَّقْدِيرُ قَبْلَ «عَمَلًا» فِي «أَيُّكُمْ أَحْسَنُ عَمَلًا»؟',
    [['مِنْ جِهَةِ','« en, du côté de »',''],['حَالَةَ كَوْنِهِ','« alors qu’il était… »',''],['لِأَجْلِ','« à cause de »','']],'« … lequel de vous est le meilleur <b>en</b> œuvre. » « Alors qu’il était… » est le test du حَالٌ.','أَحْسَنُ مِنْ جِهَةِ الْعَمَلِ: تَمْيِيزُ نِسْبَةٍ.'),
  S19('18:31',`Pourquoi ${w19('ذَهَبٍ')} n’est-il pas un ${w19('تَمْيِيزٌ')} dans ${w19('أَسَاوِرَ مِنْ ذَهَبٍ')} ?`,'لِمَاذَا لَمْ يَكُنْ «ذَهَبٍ» تَمْيِيزًا فِي «أَسَاوِرَ مِنْ ذَهَبٍ»؟',
    [['لِأَنَّ «مِنْ» ظَهَرَتْ فَجَرَّتْهُ','مِنْ est écrit, et met le nom au جَرٌّ',''],['لِأَنَّهُ مَعْرِفَةٌ','il est défini',''],['لِأَنَّهُ فِعْلٌ','c’est un verbe','']],'« … des bracelets d’or. » Le تَمْيِيزٌ a seulement le <b>sens</b> de مِنْ. Quand مِنْ est écrit, c’est un nom après une préposition.','التَّمْيِيزُ عَلَى مَعْنَى «مِنْ» دُونَ لَفْظِهَا.'),
  S19(null,`Complète la phrase d’école : ${w19('قَرَأْتُ خَمْسَ عَشْرَةَ …')} (« J’ai lu quinze pages »).`,'أَكْمِلْ: «قَرَأْتُ خَمْسَ عَشْرَةَ …».',
    [['صَفْحَةً','singulier, au نَصْبٌ','مُفْرَدٌ مَنْصُوبٌ'],['صَفَحَاتٍ','pluriel, au جَرٌّ','جَمْعٌ مَجْرُورٌ'],['صَفْحَةٍ','singulier, au جَرٌّ','مُفْرَدٌ مَجْرُورٌ']],'Quinze est entre 11 et 99 : la chose comptée est au singulier et au نَصْبٌ.','مِنْ ١١ إِلَى ٩٩ يَكُونُ الْمَعْدُودُ مُفْرَدًا مَنْصُوبًا.'),
  S19('99:7',`${w19('خَيْرًا')} dans ${w19('فَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا')} : quelles analyses sont admises ?`,'مَا الْإِعْرَابُ الْجَائِزُ لِـ«خَيْرًا» فِي «فَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا»؟',
    [['تَمْيِيزٌ، أَوْ بَدَلٌ مِنْ «مِثْقَالَ»','il précise « le poids », ou il le reprend',''],['حَالٌ لَا غَيْرُ','seulement un état',''],['فَاعِلُ «يَعْمَلْ»','le sujet du verbe','']],'« Le poids d’un atome, <b>de</b> bien » : تَمْيِيزٌ. On peut aussi y voir un mot qui reprend مِثْقَالَ ; tu étudieras le بَدَلٌ à la leçon 27.','يَجُوزُ فِيهِ الْوَجْهَانِ، وَهُوَ مَنْصُوبٌ فِيهِمَا.'),
  S19('27:19',`Quelle est la différence entre ${w19('وَضَاقَ بِهِمْ ذَرْعًا')} (11:77) et ${w19('فَتَبَسَّمَ ضَاحِكًا')} (27:19) ?`,'مَا الْفَرْقُ بَيْنَ «وَضَاقَ بِهِمْ ذَرْعًا» وَ«فَتَبَسَّمَ ضَاحِكًا»؟',
    [['الْأَوَّلُ تَمْيِيزٌ وَالثَّانِي حَالٌ','le premier lève un flou, le second décrit un état',''],['كِلَاهُمَا حَالٌ','les deux décrivent un état',''],['الْأَوَّلُ حَالٌ وَالثَّانِي تَمْيِيزٌ','le premier décrit un état, le second lève un flou','']],'ذَرْعًا nomme une chose, « la portée, la capacité » : il dit en quoi. ضَاحِكًا décrit quelqu’un, « riant » : il dit dans quel état.','«ذَرْعًا» اسْمٌ يُزِيلُ الْإِبْهَامَ، وَ«ضَاحِكًا» وَصْفٌ يُبَيِّنُ الْهَيْئَةَ.')
];
L19.ui.quiz = newQuiz(L19.Q.length);

/* ---------- 6. Fiche ---------- */
L19.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  <div class="card"><p style="margin:0">${T(`<b>${ar('التَّمْيِيزُ')}</b> : un nom <b>indéfini</b>, au ${ar('نَصْبٌ')}, qui <b>lève le flou</b> laissé avant lui. Il a le sens de ${ar('مِنْ')}, sans que ce mot soit écrit.`,'<b>التَّمْيِيزُ</b>: اسْمٌ <b>نَكِرَةٌ</b> مَنْصُوبٌ، <b>يُزِيلُ إِبْهَامَ</b> مَا قَبْلَهُ، وَهُوَ عَلَى مَعْنَى «مِنْ».')}</p></div>
  <div class="tbl-wrap" style="margin-top:12px"><table>
    <thead><tr><th>${T('Sorte','النَّوْعُ')}</th><th>${T('Ce qui est flou','الْمُبْهَمُ')}</th><th>${T('Le test','الضَّابِطُ')}</th><th>${T('Exemple','الْمِثَالُ')}</th></tr></thead>
    <tbody>
      ${[['zah',MUF,'un nombre','عَدَدٌ','مِنْ',['أَحَدَ عَشَرَ كَوْكَبًا','12:4']],['zah',MUF,'une quantité','مِقْدَارٌ','مِنْ',['مِلْءُ الْأَرْضِ ذَهَبًا','3:91']],['muq',NIS,'le lien entre une action et un nom','نِسْبَةُ الْفِعْلِ إِلَى الِاسْمِ','مِنْ جِهَةِ',['وَاشْتَعَلَ الرَّأْسُ شَيْبًا','19:4']],['muq',NIS,'une comparaison','مُقَارَنَةٌ','مِنْ جِهَةِ',['أَكْثَرُ مِنْكَ مَالًا','18:34']]]
        .map(r=>`<tr class="${r[0]}"><td class="fam">${ar(r[1])}</td><td>${T(r[2],r[3])}</td><td>${ar(r[4])}</td><td>${ar(r[5][0])} <small>${AN(r[5][1])}</small></td></tr>`).join('')}
    </tbody>
  </table></div>
  <p class="step-label">${T('La chose comptée','الْمَعْدُودُ')}</p>
  <div class="naw">${[['jarr',0,'pluriel, au جَرٌّ','جَمْعٌ مَجْرُورٌ',['سَبْعِ بَقَرَاتٍ','12:46']],['zah',1,'singulier, au نَصْبٌ','مُفْرَدٌ مَنْصُوبٌ',['ثَلَاثُونَ شَهْرًا','46:15']],['jarr',2,'singulier, au جَرٌّ','مُفْرَدٌ مَجْرُورٌ',['مِائَةُ حَبَّةٍ','2:261']]].map(r=>`<div dir="rtl"><span class="chip ${r[0]}" style="justify-self:center">${zone(r[1])}</span><span class="small"${T(' dir="ltr"','')}>${T(r[2],r[3])}</span><span>${ar(r[4][0])} <small>${AN(r[4][1])}</small></span></div>`).join('')}</div>
  <div class="note">${T(`Trois pièges. <b>1.</b> ${ar('مِنْ')} écrit devant le nom : ce n’est plus un ${ar('تَمْيِيزٌ')}, ${ar('أَسَاوِرَ مِنْ ذَهَبٍ')} (18:31). <b>2.</b> Un mot qui décrit quelqu’un est un ${ar('حَالٌ')} : ${ar('فَتَبَسَّمَ ضَاحِكًا')} (27:19). <b>3.</b> Après cent et mille, le nom est au ${ar('جَرٌّ')} : ${ar('أَلْفِ شَهْرٍ')} (97:3).`,
                         'اِنْتَبِهْ: <b>١.</b> إِذَا ظَهَرَتْ «مِنْ» جَرَّتِ الِاسْمَ: «أَسَاوِرَ مِنْ ذَهَبٍ». <b>٢.</b> الْوَصْفُ الَّذِي يُبَيِّنُ الْهَيْئَةَ حَالٌ: «فَتَبَسَّمَ ضَاحِكًا». <b>٣.</b> بَعْدَ الْمِائَةِ وَالْأَلْفِ يُجَرُّ الْمَعْدُودُ: «أَلْفِ شَهْرٍ».')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Devant un nom indéfini au نَصْبٌ, essaie « de » (مِنْ) puis « du côté de » (مِنْ جِهَةِ) : si l’un des deux éclaire ce qui était flou, c’est un تَمْيِيزٌ.',
        'إِذَا رَأَيْتَ نَكِرَةً مَنْصُوبَةً فَقَدِّرْ قَبْلَهَا «مِنْ» أَوْ «مِنْ جِهَةِ»، فَإِنْ زَالَ الْإِبْهَامُ فَهِيَ تَمْيِيزٌ.')}
  </div>
  ${finishBlock(L19)}
  ${nextBlock(19)}`;

registerLesson(L19);
})();
