/* lessons/01-cours.js — le cours complet de la leçon 1 : أَنْوَاعُ الْكَلِمَةِ
   Sources (voir docs/sources.md) :
   - U = Sulaymân al-'Uyûnî, explication orale d'an-Nahw as-Saghîr, transcription, séance 1, p. 8-21.
     Expliquée avec nos mots, page donnée.
   - H = Ibn Hishâm al-Ansârî (m. 761 H / 1360), Sharh Qatr an-Nadâ, éd. M. M. ‘Abd al-Hamîd, p. 11-43.
     Domaine public, cité mot pour mot ; la vocalisation et la traduction sont les nôtres.
   Tous les versets de vs() sont vérifiés par tools/check_quran.py. */
(function(){
const H = p => ({fr:`Ibn Hishâm, Sharh Qatr an-Nadâ, p. ${p}`, ar:`ابْنُ هِشَامٍ، شَرْحُ قَطْرِ النَّدَى، ص ${p.replace(/\d/g, d=>'٠١٢٣٤٥٦٧٨٩'[d])}`});
const src = (u, h) => { const n = s => s.replace(/\d/g, d=>'٠١٢٣٤٥٦٧٨٩'[d]);
  return {fr:[u && `al-‘Uyûnî, séance 1, p. ${u}`, h && `Ibn Hishâm, p. ${h}`].filter(Boolean).join(' ; ').replace(/-(?=\d)/g,'\u2011').replace(/p\. /g,'p.\u00a0'),
          ar:[u && `الْعُيُونِيُّ، الْمَجْلِسُ الْأَوَّلُ، ص ${n(u)}`, h && `ابْنُ هِشَامٍ، ص ${n(h)}`].filter(Boolean).join('؛ ')}; };

COURS.l1 = {
  intro: {
    fr:'Le prof t’a montré l’idée. Ici, tu prends le temps de la comprendre à fond : les définitions, les preuves, les cas difficiles et les discussions des grammairiens. Lis une partie à la fois, l’app retient où tu en es.',
    ar:'عَرَفْتَ الْفِكْرَةَ مَعَ الْأُسْتَاذِ، وَهُنَا تَفْهَمُهَا فَهْمًا تَامًّا: التَّعْرِيفَاتُ وَالْأَدِلَّةُ وَالْكَلِمَاتُ الْمُشْكِلَةُ وَخِلَافُ النُّحَاةِ. اقْرَأْ جُزْءًا بَعْدَ جُزْءٍ، وَالتَّطْبِيقُ يَحْفَظُ مَوْضِعَكَ.'
  },
  sources: [
    {u:'https://archive.org/details/lis_m39',
     t:{fr:'Sulaymân al-‘Uyûnî, explication d’an-Nahw as-Saghîr',ar:'سُلَيْمَانُ الْعُيُونِيُّ، شَرْحُ النَّحْوِ الصَّغِيرِ'},
     d:{fr:'L’auteur du livre explique lui-même son texte. Transcription de ses séances, diffusée avec son accord mais non relue par lui. Son cours est expliqué ici avec nos mots.',ar:'شَرْحُ الْمُؤَلِّفِ نَفْسِهِ. مَجَالِسُ مُفَرَّغَةٌ أَذِنَ بِنَشْرِهَا وَلَمْ يُرَاجِعْهَا، وَقَدْ صُغْنَا مَعَانِيَهَا بِعِبَارَتِنَا.'}},
    {u:'https://shamela.ws/book/6970',
     t:{fr:'Ibn Hishâm al-Ansârî, Sharh Qatr an-Nadâ',ar:'ابْنُ هِشَامٍ الْأَنْصَارِيُّ، شَرْحُ قَطْرِ النَّدَى'},
     d:{fr:'Un classique, écrit par un maître égyptien mort en 1360. Il est cité en arabe, puis traduit par nous.',ar:'مِنْ أَشْهَرِ كُتُبِ النَّحْوِ، تُوُفِّيَ مُؤَلِّفُهُ سَنَةَ ٧٦١ هـ. نَنْقُلُ عِبَارَتَهُ بِنَصِّهَا.'}}
  ],
  parts: [

/* ---------------------------------------------------------------- 1 */
{ t:{fr:'Le mot et la phrase',ar:'الْكَلِمَةُ وَالْكَلَامُ'}, src:src('8-13','11'),
  fr:() => `
    <p>Le نَحْوُ n’étudie que deux choses : la الْكَلِمَةُ (le mot) et le الْكَلَامُ (la phrase). Il ne s’occupe pas des gens ni des objets, seulement des mots qui les désignent.</p>
    <p>Prends جَاءَ مُحَمَّدٌ, « Muhammad est venu ». Dans la vie, celui qui agit est un homme. En grammaire, l’agent (الْفَاعِلُ) est le <b>mot</b> مُحَمَّدٌ. Garde cette idée : elle évite beaucoup de confusions plus tard.</p>
    <h2>Ce qu’un mot possède tout seul</h2>
    <p>Un mot a déjà des propriétés avant d’entrer dans une phrase. بَابٌ (une porte) est un nom, que tu le lises seul ou au milieu d’un verset. Al-‘Uyûnî compte trois de ces propriétés fixes :</p>
    <ol class="num"><li>son <b>type</b> : nom, verbe ou particule. C’est cette leçon ;</li><li>pour un nom, s’il est <b>indéfini ou défini</b> : leçon 2 ;</li><li>si sa fin <b>change ou reste fixe</b> : leçon 3.</li></ol>
    <p>Tout le reste de la grammaire (agent, objet, attribut…) n’apparaît que dans la phrase. Ces trois bases sont peu nombreuses, mais tout repose dessus.</p>
    <h2>Qu’est-ce qu’un mot, exactement ?</h2>
    ${cite('الْكَلِمَةُ قَوْلٌ مُفْرَدٌ','Le mot est une parole simple.',H('11'))}
    <p>La définition est courte, mais ses deux derniers mots comptent.</p>
    <p><b>قَوْلٌ</b> : un son articulé <b>qui a un sens</b>. Ibn Hishâm prend le nom زَيْدٌ et le renverse : دَيْزٌ. Ça se prononce, mais ça ne veut rien dire : ce n’est donc pas un mot.</p>
    <p><b>مُفْرَدٌ</b> : ses morceaux, pris à part, ne disent rien. Ni le ز, ni le ي, ni le د ne portent un bout du sens de زَيْدٌ. Au contraire, غُلَامُ زَيْدٍ (le serviteur de Zayd) se coupe en deux parties qui ont chacune leur sens : ce sont deux mots.</p>
    <h2>Quand « mot » veut dire « discours »</h2>
    <p>Dans la langue courante, كَلِمَةٌ peut désigner toute une phrase. Ibn Hishâm le montre par ce passage : un homme, à l’heure de la mort, supplie qu’on le renvoie sur terre, et sa longue demande est appelée كَلِمَةٌ.</p>
    ${vs('23:100','كَلَّا ۚ إِنَّهَا <b class="ism">كَلِمَةٌ</b> هُوَ قَائِلُهَا','Non ! Ce n’est qu’une parole qu’il prononce')}
    <p>C’est le sens de tous les jours. Le grammairien, lui, réserve كَلِمَةٌ au mot isolé.</p>
    ${qr(['Combien de mots dans رَبِّكَ (108:2) ?','Deux : رَبِّ (Seigneur) et ـكَ (ton). Chaque morceau a son propre sens.'],
         ['Le م de مَسْجِدٌ est-il un mot ?','Non. Seul, il ne porte aucune partie du sens : c’est une simple lettre.'])}`,
  ar:() => `
    <p>النَّحْوُ يَدْرُسُ شَيْئَيْنِ: الْكَلِمَةَ وَالْكَلَامَ. فَلَا شَأْنَ لَهُ بِالْأَشْخَاصِ وَالْأَشْيَاءِ، وَإِنَّمَا يَنْظُرُ فِي الْأَلْفَاظِ الدَّالَّةِ عَلَيْهَا.</p>
    <p>إِذَا قُلْتَ: جَاءَ مُحَمَّدٌ، فَالْفَاعِلُ عِنْدَ النُّحَاةِ هُوَ <b>اللَّفْظُ</b> «مُحَمَّدٌ»، لَا الرَّجُلُ الَّذِي جَاءَ.</p>
    <h2>أَحْكَامُ الْكَلِمَةِ الْمُفْرَدَةِ</h2>
    <p>لِلْكَلِمَةِ أَحْكَامٌ ثَابِتَةٌ قَبْلَ أَنْ تَدْخُلَ فِي جُمْلَةٍ. فَكَلِمَةُ «بَابٌ» اسْمٌ، سَوَاءٌ أَكَانَتْ وَحْدَهَا أَمْ فِي جُمْلَةٍ. وَهَذِهِ الْأَحْكَامُ ثَلَاثَةٌ:</p>
    <ol class="num"><li><b>نَوْعُ الْكَلِمَةِ</b>: اسْمٌ أَوْ فِعْلٌ أَوْ حَرْفٌ، وَهُوَ هَذَا الدَّرْسُ؛</li><li><b>التَّنْكِيرُ وَالتَّعْرِيفُ</b>: الدَّرْسُ الثَّانِي؛</li><li><b>الْإِعْرَابُ وَالْبِنَاءُ</b>: الدَّرْسُ الثَّالِثُ.</li></ol>
    <p>وَأَمَّا سَائِرُ الْأَحْكَامِ فَلَا تَظْهَرُ إِلَّا فِي الْجُمْلَةِ، وَكُلُّهَا مَبْنِيَّةٌ عَلَى هَذِهِ الْأُصُولِ الثَّلَاثَةِ.</p>
    <h2>تَعْرِيفُ الْكَلِمَةِ</h2>
    ${cite('الْكَلِمَةُ قَوْلٌ مُفْرَدٌ','',H('11'))}
    <p><b>الْقَوْلُ</b>: لَفْظٌ دَلَّ عَلَى مَعْنًى. فَلَفْظُ «دَيْزٍ»، وَهُوَ مَقْلُوبُ زَيْدٍ، يُنْطَقُ بِهِ وَلَا مَعْنَى لَهُ، فَلَيْسَ بِكَلِمَةٍ.</p>
    <p><b>الْمُفْرَدُ</b>: مَا لَا يَدُلُّ جُزْؤُهُ عَلَى جُزْءِ مَعْنَاهُ. فَالزَّايُ وَالْيَاءُ وَالدَّالُ لَا يَدُلُّ شَيْءٌ مِنْهَا عَلَى جُزْءٍ مِنْ مَعْنَى زَيْدٍ. وَأَمَّا «غُلَامُ زَيْدٍ» فَكُلُّ جُزْءٍ مِنْهُ لَهُ مَعْنًى، فَهُوَ كَلِمَتَانِ.</p>
    <h2>الْكَلِمَةُ فِي اللُّغَةِ</h2>
    <p>قَدْ تُطْلَقُ الْكَلِمَةُ فِي اللُّغَةِ عَلَى الْجُمَلِ الْمُفِيدَةِ، كَمَا فِي هَذِهِ الْآيَةِ: فَهِيَ إِشَارَةٌ إِلَى قَوْلِهِ «رَبِّ ارْجِعُونِ» وَمَا بَعْدَهُ.</p>
    ${vs('23:100','كَلَّا ۚ إِنَّهَا <b class="ism">كَلِمَةٌ</b> هُوَ قَائِلُهَا','')}
    <p>وَهَذَا مَعْنَاهَا فِي اللُّغَةِ، وَأَمَّا فِي اصْطِلَاحِ النُّحَاةِ فَهِيَ الْقَوْلُ الْمُفْرَدُ.</p>
    ${qr(['كَمْ كَلِمَةً فِي «رَبِّكَ»؟','كَلِمَتَانِ: «رَبِّ» وَالْكَافُ، وَلِكُلٍّ مِنْهُمَا مَعْنًى.'],
         ['هَلِ الْمِيمُ مِنْ «مَسْجِدٌ» كَلِمَةٌ؟','لَا، لِأَنَّهَا لَا تَدُلُّ وَحْدَهَا عَلَى جُزْءٍ مِنَ الْمَعْنَى.'])}` },

/* ---------------------------------------------------------------- 2 */
{ t:{fr:'Pourquoi trois familles ?',ar:'لِمَاذَا ثَلَاثَةُ أَنْوَاعٍ؟'}, src:src('15-16','12'),
  fr:() => `
    <p>Tout mot arabe est un اسْمٌ, un فِعْلٌ ou un حَرْفٌ. Il n’y a pas de quatrième famille. Comment peut-on en être sûr ? Parce que les savants ont vérifié.</p>
    ${cite('وَالدَّلِيلُ عَلَى انْحِصَارِ أَنْوَاعِهَا فِي هَذِهِ الثَّلَاثَةِ الِاسْتِقْرَاءُ، فَإِنَّ عُلَمَاءَ هَذَا الْفَنِّ تَتَبَّعُوا كَلَامَ الْعَرَبِ فَلَمْ يَجِدُوا إِلَّا ثَلَاثَةَ أَنْوَاعٍ، وَلَوْ كَانَ ثَمَّ نَوْعٌ رَابِعٌ لَعَثَرُوا عَلَى شَيْءٍ مِنْهُ','La preuve qu’il n’y a que ces trois types est l’observation complète : les savants de cette discipline ont suivi la parole des Arabes et n’y ont trouvé que trois types. S’il en existait un quatrième, ils en auraient rencontré un exemple.',H('12'))}
    <p>Cette méthode s’appelle الِاسْتِقْرَاءُ : on examine tous les cas, puis on tire la règle.</p>
    <h2>La première nécessité</h2>
    <p>Al-‘Uyûnî donne à cette étape le nom de « première nécessité ». Devant n’importe quel mot, avant toute analyse, demande-toi son type, même si personne ne te le demande. Chaque famille a ses propres règles, sa façon d’être analysée et son vocabulaire.</p>
    <p>L’élève qui saute cette étape n’a plus qu’une solution : apprendre les analyses par cœur, et tomber juste par chance.</p>
    <h2>Le sens ne suffit pas</h2>
    <p>Pour la plupart des mots, c’est facile : كِتَابٌ (livre) est un nom, ذَهَبَ (il est parti) un verbe, فِي (dans) une particule. Mais certains mots trompent, parce qu’ils sentent l’action sans être des verbes.</p>
    ${vs('39:9','أَمَّنْ هُوَ <b class="ism">قَانِتٌ</b> آنَاءَ اللَّيْلِ <b class="ism">سَاجِدًا</b> وَ<b class="ism">قَائِمًا</b>','Celui qui, aux heures de la nuit, est en dévotion, prosterné ou debout')}
    <p>Se dévouer, se prosterner, se tenir debout : trois actions. Et pourtant قَانِتٌ, سَاجِدًا et قَائِمًا sont trois <b>noms</b>. Ce qui le prouve n’est pas leur sens, c’est leur terminaison : tous les trois portent le tanwîn.</p>
    <h2>La solution : les signes</h2>
    <p>Les grammairiens n’interrogent donc pas le sens. Ils font passer un <b>test</b> au mot, à l’aide de signes, الْعَلَامَاتُ. Il accepte un signe du nom ? C’est un nom. Un signe du verbe ? C’est un verbe. Aucun ? C’est une particule.</p>
    ${retenir('<p>Le type d’un mot se prouve par un signe, pas par une impression.</p>')}
    ${qr(['جُلُوسٌ, « le fait de s’asseoir » : nom ou verbe ?','Un nom. Il parle d’une action, mais il accepte le tanwîn (جُلُوسٌ) et أَلْ (الْجُلُوسُ).'],
         ['Que veut dire الِاسْتِقْرَاءُ ?','L’examen de tous les cas, un par un, pour établir une règle.'])}`,
  ar:() => `
    <p>كُلُّ كَلِمَةٍ فِي الْعَرَبِيَّةِ اسْمٌ أَوْ فِعْلٌ أَوْ حَرْفٌ، وَلَا رَابِعَ لَهَا. فَمَا الدَّلِيلُ؟</p>
    ${cite('وَالدَّلِيلُ عَلَى انْحِصَارِ أَنْوَاعِهَا فِي هَذِهِ الثَّلَاثَةِ الِاسْتِقْرَاءُ، فَإِنَّ عُلَمَاءَ هَذَا الْفَنِّ تَتَبَّعُوا كَلَامَ الْعَرَبِ فَلَمْ يَجِدُوا إِلَّا ثَلَاثَةَ أَنْوَاعٍ، وَلَوْ كَانَ ثَمَّ نَوْعٌ رَابِعٌ لَعَثَرُوا عَلَى شَيْءٍ مِنْهُ','',H('12'))}
    <p>وَالِاسْتِقْرَاءُ: تَتَبُّعُ الْأَمْثِلَةِ كُلِّهَا لِاسْتِخْرَاجِ الْقَاعِدَةِ.</p>
    <h2>الضَّرُورَةُ الْأُولَى</h2>
    <p>يُسَمِّي الْعُيُونِيُّ مَعْرِفَةَ نَوْعِ الْكَلِمَةِ «الضَّرُورَةَ الْأُولَى»، فَلَا بُدَّ مِنْهَا قَبْلَ كُلِّ إِعْرَابٍ وَإِنْ لَمْ تُسْأَلْ عَنْهَا؛ لِأَنَّ لِكُلِّ نَوْعٍ أَحْكَامَهُ وَطَرِيقَةَ إِعْرَابِهِ وَمُصْطَلَحَاتِهِ.</p>
    <p>وَمَنْ تَرَكَهَا لَمْ يَبْقَ لَهُ إِلَّا حِفْظُ الْإِعْرَابِ بِلَا فَهْمٍ.</p>
    <h2>الْمَعْنَى وَحْدَهُ لَا يَكْفِي</h2>
    <p>أَكْثَرُ الْكَلِمَاتِ وَاضِحٌ: كِتَابٌ اسْمٌ، وَذَهَبَ فِعْلٌ، وَفِي حَرْفٌ. وَلَكِنَّ بَعْضَ الْأَسْمَاءِ فِيهَا رَائِحَةُ الْفِعْلِ فَتَلْتَبِسُ بِهِ.</p>
    ${vs('39:9','أَمَّنْ هُوَ <b class="ism">قَانِتٌ</b> آنَاءَ اللَّيْلِ <b class="ism">سَاجِدًا</b> وَ<b class="ism">قَائِمًا</b>','')}
    <p>فَالْقُنُوتُ وَالسُّجُودُ وَالْقِيَامُ أَحْدَاثٌ، وَمَعَ ذَلِكَ فَالْكَلِمَاتُ الثَّلَاثُ <b>أَسْمَاءٌ</b>، وَالدَّلِيلُ أَنَّهَا مُنَوَّنَةٌ.</p>
    <h2>الْحَلُّ: الْعَلَامَاتُ</h2>
    <p>لِذَلِكَ وَضَعَ النُّحَاةُ عَلَامَاتٍ لَفْظِيَّةً نَخْتَبِرُ بِهَا الْكَلِمَةَ: فَإِنْ قَبِلَتْ عَلَامَةً مِنْ عَلَامَاتِ الِاسْمِ فَهِيَ اسْمٌ، أَوْ مِنْ عَلَامَاتِ الْفِعْلِ فَهِيَ فِعْلٌ، وَإِلَّا فَهِيَ حَرْفٌ.</p>
    ${retenir('<p>نَوْعُ الْكَلِمَةِ يَثْبُتُ بِالْعَلَامَةِ لَا بِالظَّنِّ.</p>')}
    ${qr(['«جُلُوسٌ» اسْمٌ أَمْ فِعْلٌ؟','اسْمٌ، لِأَنَّهُ يَقْبَلُ التَّنْوِينَ وَأَلْ: الْجُلُوسُ.'],
         ['مَا الِاسْتِقْرَاءُ؟','تَتَبُّعُ الْأَمْثِلَةِ كُلِّهَا لِاسْتِخْرَاجِ الْقَاعِدَةِ.'])}` },

/* ---------------------------------------------------------------- 3 */
{ t:{fr:'Le nom et ses quatre signes',ar:'الِاسْمُ وَعَلَامَاتُهُ الْأَرْبَعُ'}, src:src('16-17','12'),
  fr:() => `
    <p>Le livre donne quatre signes. <b>Un seul suffit</b> : si le mot en accepte un, c’est un nom, même s’il refuse les trois autres.</p>
    <p>« Accepter » ne veut pas dire que le signe est là sous tes yeux. Cela veut dire que tu <b>peux</b> l’ajouter et que l’arabe reste correct.</p>
    <h2>Premier signe : le tanwîn</h2>
    ${cite('التَّنْوِينُ، وَهُوَ نُونٌ زَائِدَةٌ سَاكِنَةٌ تَلْحَقُ الْآخِرَ لَفْظًا لَا خَطًّا لِغَيْرِ تَوْكِيدٍ','Le tanwîn est un noun ajouté, sans voyelle, qui suit la dernière lettre dans la prononciation et non dans l’écriture, sans servir à insister.',H('12'))}
    <p>On entend un « n », on ne l’écrit pas : on double seulement la voyelle. Ce signe résout des cas étonnants, comme ce petit mot d’agacement :</p>
    ${vs('17:23','فَلَا تَقُلْ لَهُمَا <b class="ism">أُفٍّ</b>','Ne leur dis pas “fi !”')}
    <p>أُفٍّ ressemble à un simple bruit. Mais il porte le tanwîn : c’est un nom.</p>
    ${piege(`<p>Dans لَنَسْفَعًا (96:15), tu vois un tanwîn, et pourtant c’est un verbe. Ce « n » est celui de l’insistance (نُونُ التَّوْكِيدِ), écrit ici avec un alif. C’est pour écarter ce cas que la définition se termine par لِغَيْرِ تَوْكِيدٍ.</p>`)}
    <h2>Deuxième signe : أَلْ</h2>
    ${vs('2:2','ذَٰلِكَ <b class="ism">الْكِتَابُ</b> لَا رَيْبَ ۛ فِيهِ','Ce Livre, aucun doute à son sujet')}
    <p>Tout mot qui accepte أَلْ est un nom : الْبَابُ, الْمَسْجِدُ, الْجَالِسُ.</p>
    <h2>Troisième signe : l’appel</h2>
    <p>Un mot qu’on peut appeler avec يَا est un nom. Ce signe sauve ceux qui refusent les deux premiers. مَرْيَمُ n’accepte ni tanwîn ni أَلْ, mais on peut l’appeler :</p>
    ${vs('3:43','يَا <b class="ism">مَرْيَمُ</b> اقْنُتِي لِرَبِّكِ','Ô Maryam, sois dévouée à ton Seigneur')}
    <h2>Quatrième signe : la préposition</h2>
    <p>Un حَرْفُ جَرٍّ (فِي, عَلَى, لِـ, بِـ…) ne se place que devant un nom. C’est le signe des noms minuscules, ceux d’une seule lettre :</p>
    ${vs('94:1','أَلَمْ نَشْرَحْ لَـ<b class="ism">كَ</b> صَدْرَكَ','N’avons-Nous pas ouvert pour toi ta poitrine ?')}
    <p>Ce كَ (toi) vient après la préposition لَ : c’est un nom à part entière, malgré sa taille.</p>
    <h2>Le test, mot par mot</h2>
    ${tab([['Mot','تَنْوِينٌ','أَلْ','يَا','حَرْفُ جَرٍّ'],
      ['كِتَابٌ',oui(),oui(),oui(),oui()],
      ['مُحَمَّدٌ',oui(),non(),oui(),oui()],
      ['مَرْيَمُ',non(),non(),oui(),oui()],
      ['هَٰذَا',non(),non(),oui(),oui()],
      ['ـكَ',non(),non(),non(),oui()],
      ['أُفٍّ',oui(),non(),non(),non()]],'marks')}
    <p>Regarde les deux dernières lignes : un seul signe accepté, et le verdict est aussi sûr que pour كِتَابٌ.</p>
    ${qr(['Quel signe prouve que هَٰذَا est un nom ?','La préposition : on dit عَلَى هَٰذَا. Et l’appel : يَا هَٰذَا.'],
         ['Dans لِرَبِّكَ (108:2), combien de noms ?','Deux : رَبِّ, placé après la préposition لِـ, et ـكَ, le pronom « ton ».'])}`,
  ar:() => `
    <p>ذَكَرَ الْمُصَنِّفُ لِلِاسْمِ أَرْبَعَ عَلَامَاتٍ، <b>وَتَكْفِي وَاحِدَةٌ مِنْهَا</b>: فَإِذَا قَبِلَتْهَا الْكَلِمَةُ فَهِيَ اسْمٌ وَإِنْ لَمْ تَقْبَلْ غَيْرَهَا.</p>
    <p>وَمَعْنَى الْقَبُولِ أَنَّهُ <b>يَصِحُّ</b> دُخُولُ الْعَلَامَةِ عَلَيْهَا، وَلَا يَلْزَمُ أَنْ تَكُونَ ظَاهِرَةً أَمَامَكَ.</p>
    <h2>الْأُولَى: التَّنْوِينُ</h2>
    ${cite('التَّنْوِينُ، وَهُوَ نُونٌ زَائِدَةٌ سَاكِنَةٌ تَلْحَقُ الْآخِرَ لَفْظًا لَا خَطًّا لِغَيْرِ تَوْكِيدٍ','',H('12'))}
    <p>فَهُوَ نُونٌ نَسْمَعُهَا وَلَا نَكْتُبُهَا، وَبِهِ نَحْكُمُ عَلَى كَلِمَاتٍ مُشْكِلَةٍ:</p>
    ${vs('17:23','فَلَا تَقُلْ لَهُمَا <b class="ism">أُفٍّ</b>','')}
    <p>فَكَلِمَةُ «أُفٍّ» اسْمٌ لِأَنَّهَا مُنَوَّنَةٌ.</p>
    ${piege('<p>«لَنَسْفَعًا» (٩٦:١٥) فِعْلٌ، وَلَيْسَ هَذَا تَنْوِينًا، وَإِنَّمَا هُوَ نُونُ التَّوْكِيدِ كُتِبَتْ أَلِفًا؛ وَلِذَلِكَ قَالَ فِي التَّعْرِيفِ: لِغَيْرِ تَوْكِيدٍ.</p>')}
    <h2>الثَّانِيَةُ: أَلْ</h2>
    ${vs('2:2','ذَٰلِكَ <b class="ism">الْكِتَابُ</b> لَا رَيْبَ ۛ فِيهِ','')}
    <p>كُلُّ كَلِمَةٍ تَقْبَلُ أَلْ فَهِيَ اسْمٌ: الْبَابُ، الْمَسْجِدُ، الْجَالِسُ.</p>
    <h2>الثَّالِثَةُ: النِّدَاءُ</h2>
    <p>«مَرْيَمُ» لَا تَقْبَلُ التَّنْوِينَ وَلَا أَلْ، وَلَكِنَّهَا تُنَادَى:</p>
    ${vs('3:43','يَا <b class="ism">مَرْيَمُ</b> اقْنُتِي لِرَبِّكِ','')}
    <h2>الرَّابِعَةُ: حَرْفُ الْجَرِّ</h2>
    <p>حَرْفُ الْجَرِّ لَا يَدْخُلُ إِلَّا عَلَى الِاسْمِ، وَبِهِ نَعْرِفُ الْأَسْمَاءَ الَّتِي عَلَى حَرْفٍ وَاحِدٍ:</p>
    ${vs('94:1','أَلَمْ نَشْرَحْ لَـ<b class="ism">كَ</b> صَدْرَكَ','')}
    <p>فَالْكَافُ اسْمٌ مَعَ أَنَّهَا حَرْفٌ وَاحِدٌ فِي الْكِتَابَةِ، لِأَنَّهَا قَبِلَتْ حَرْفَ الْجَرِّ.</p>
    <h2>اخْتِبَارُ الْكَلِمَاتِ</h2>
    ${tab([['الْكَلِمَةُ','تَنْوِينٌ','أَلْ','يَا','حَرْفُ جَرٍّ'],
      ['كِتَابٌ',oui(),oui(),oui(),oui()],
      ['مُحَمَّدٌ',oui(),non(),oui(),oui()],
      ['مَرْيَمُ',non(),non(),oui(),oui()],
      ['هَٰذَا',non(),non(),oui(),oui()],
      ['ـكَ',non(),non(),non(),oui()],
      ['أُفٍّ',oui(),non(),non(),non()]],'marks')}
    <p>انْظُرْ إِلَى السَّطْرَيْنِ الْأَخِيرَيْنِ: عَلَامَةٌ وَاحِدَةٌ تَكْفِي.</p>
    ${qr(['مَا الدَّلِيلُ عَلَى أَنَّ «هَٰذَا» اسْمٌ؟','يَقْبَلُ حَرْفَ الْجَرِّ: عَلَى هَٰذَا، وَالنِّدَاءَ: يَا هَٰذَا.'],
         ['كَمِ اسْمًا فِي «لِرَبِّكَ»؟','اسْمَانِ: «رَبِّ» بَعْدَ اللَّامِ، وَالْكَافُ.'])}` },

/* ---------------------------------------------------------------- 4 */
{ t:{fr:'Le signe le plus utile',ar:'أَنْفَعُ الْعَلَامَاتِ'}, src:src('21','12'),
  fr:() => `
    <p>Ibn Hishâm ajoute un signe d’une autre nature. Il ne s’entend pas et ne s’écrit pas : il se comprend. C’est الْحَدِيثُ عَنْهُ, le fait qu’<b>on dise quelque chose à son sujet</b>.</p>
    <p>Dans قَامَ زَيْدٌ (Zayd s’est levé), tu informes sur Zayd : tu dis de lui qu’il s’est levé. Donc زَيْدٌ est un nom.</p>
    ${cite('وَهَذِهِ الْعَلَامَةُ أَنْفَعُ الْعَلَامَاتِ الْمَذْكُورَةِ لِلِاسْمِ، وَبِهَا اسْتُدِلَّ عَلَى اسْمِيَّةِ التَّاءِ فِي ضَرَبْتَ','Ce signe est le plus utile de ceux qu’on cite pour le nom. C’est par lui qu’on a prouvé que le ت de ضَرَبْتَ est un nom.',H('12'))}
    <h2>Le mot que les autres signes ne voient pas</h2>
    <p>Prends le ت de la Fâtiha :</p>
    ${vs('1:7','صِرَاطَ الَّذِينَ أَنْعَمْـ<b class="ism">تَ</b> عَلَيْهِمْ','Le chemin de ceux que Tu as comblés de bienfaits')}
    <p>Essaie les quatre signes : ce تَ n’accepte ni tanwîn, ni أَلْ, ni يَا, ni préposition. Pourtant on parle bien de lui : c’est Lui qui a accordé le bienfait. Ce تَ (Toi) est donc un nom, un pronom.</p>
    ${piege(`<p>Ne confonds pas deux ت :</p>
      <ul class="dots"><li>أَنْعَمْتَ : le ت porte une <b>voyelle</b> et désigne quelqu’un. C’est un nom ;</li><li>كُوِّرَتْ (81:1) : le تْ porte un <b>soukoun</b> et indique seulement que le sujet est féminin. C’est une particule.</li></ul>`)}
    <h2>Combien y a-t-il de signes ?</h2>
    <p>À un élève qui l’interroge sur les signes, al-‘Uyûnî répond que les grammairiens en ont relevé plus de quarante pour le nom. Le livre en garde quatre, parce qu’ils suffisent à un débutant. Le reste se découvre dans les ouvrages plus avancés.</p>
    ${qr(['Dans فَعَلَ رَبُّكَ (105:1), de qui parle-t-on ?','De رَبُّ (Seigneur) : on dit de Lui qu’Il a agi. C’est donc un nom.'],
         ['Le و de قَالُوا (« ils ont dit ») est-il un nom ?','Oui. C’est de ces gens que l’on dit « ont dit ». Ce و est le pronom « ils ».'])}`,
  ar:() => `
    <p>زَادَ ابْنُ هِشَامٍ عَلَامَةً مَعْنَوِيَّةً، لَا تُسْمَعُ وَلَا تُكْتَبُ، وَهِيَ <b>الْحَدِيثُ عَنْهُ</b>، أَيْ أَنْ تُخْبِرَ عَنِ الْكَلِمَةِ بِشَيْءٍ.</p>
    <p>إِذَا قُلْتَ: قَامَ زَيْدٌ، فَقَدْ حَدَّثْتَ عَنْ زَيْدٍ بِالْقِيَامِ، فَهُوَ اسْمٌ.</p>
    ${cite('وَهَذِهِ الْعَلَامَةُ أَنْفَعُ الْعَلَامَاتِ الْمَذْكُورَةِ لِلِاسْمِ، وَبِهَا اسْتُدِلَّ عَلَى اسْمِيَّةِ التَّاءِ فِي ضَرَبْتَ','',H('12'))}
    <h2>كَلِمَةٌ لَا تَكْشِفُهَا الْعَلَامَاتُ الْأُخْرَى</h2>
    ${vs('1:7','صِرَاطَ الَّذِينَ أَنْعَمْـ<b class="ism">تَ</b> عَلَيْهِمْ','')}
    <p>هَذِهِ التَّاءُ لَا تَقْبَلُ التَّنْوِينَ وَلَا أَلْ وَلَا النِّدَاءَ وَلَا حَرْفَ الْجَرِّ، وَلَكِنَّنَا نُحَدِّثُ عَنْهَا بِالْإِنْعَامِ، فَهِيَ اسْمٌ، وَهِيَ ضَمِيرٌ.</p>
    ${piege(`<p>فَرِّقْ بَيْنَ تَاءَيْنِ:</p>
      <ul class="dots"><li>أَنْعَمْتَ: تَاءٌ <b>مُتَحَرِّكَةٌ</b> تَدُلُّ عَلَى الْمُخَاطَبِ، وَهِيَ اسْمٌ؛</li><li>كُوِّرَتْ: تَاءٌ <b>سَاكِنَةٌ</b> تَدُلُّ عَلَى التَّأْنِيثِ فَقَطْ، وَهِيَ حَرْفٌ.</li></ul>`)}
    <h2>كَمْ عَلَامَةً لِلِاسْمِ؟</h2>
    <p>سُئِلَ الْعُيُونِيُّ عَنِ الْعَلَامَاتِ فَذَكَرَ أَنَّ النُّحَاةَ أَوْصَلُوهَا إِلَى أَكْثَرَ مِنْ أَرْبَعِينَ، وَأَنَّهُ اقْتَصَرَ عَلَى مَا يَكْفِي الْمُبْتَدِئَ.</p>
    ${qr(['عَمَّنْ نُخْبِرُ فِي «فَعَلَ رَبُّكَ»؟','عَنْ «رَبُّ»، فَقَدْ حَدَّثْنَا عَنْهُ بِالْفِعْلِ، فَهُوَ اسْمٌ.'],
         ['هَلِ الْوَاوُ فِي «قَالُوا» اسْمٌ؟','نَعَمْ، لِأَنَّنَا حَدَّثْنَا عَنْهَا بِالْقَوْلِ، وَهِيَ ضَمِيرٌ.'])}` },

/* ---------------------------------------------------------------- 5 */
{ t:{fr:'Le verbe au passé',ar:'الْفِعْلُ الْمَاضِي'}, src:src('17-18','27-28'),
  fr:() => `
    <p>Savoir qu’un mot est un verbe ne suffit pas : il faut savoir lequel des trois. Le مَاضٍ, le مُضَارِعٌ et le أَمْرٌ ne s’analysent pas de la même façon. Chacun a donc son propre signe.</p>
    <h2>Son signe : le تْ du féminin</h2>
    <p>Le passé accepte تَاءُ التَّأْنِيثِ السَّاكِنَةُ, un ت sans voyelle, à la fin, qui annonce un sujet féminin. سَجَدَ devient سَجَدَتْ, « elle s’est prosternée ». Voici Maryam, avec deux verbes au passé :</p>
    ${vs('66:12','وَ<b class="fiil">صَدَّقَتْ</b> بِكَلِمَاتِ رَبِّهَا وَكُتُبِهِ وَ<b class="fiil">كَانَتْ</b> مِنَ الْقَانِتِينَ','Elle a cru aux paroles de son Seigneur et à Ses Livres, et elle était du nombre des dévoués')}
    <p>Le deuxième est instructif. كَانَ (être) ne décrit aucune action visible, et l’on hésite souvent. Mais on dit كَانَتْ : c’est un verbe au passé, au même titre que دَخَلَ (entrer).</p>
    <h2>« Sans voyelle » : un détail qui change tout</h2>
    <ul class="dots">
      <li>رَحْمَةٌ : un ة à la fin d’un <b>nom</b>, et il porte une voyelle ;</li>
      <li>تُحَدِّثُ (99:4) : un تُ au <b>début</b>, avec une voyelle. C’est un مُضَارِعٌ ;</li>
      <li>كُوِّرَتْ (81:1) : à la fin, avec soukoun. Voilà le bon.</li></ul>
    ${piege(`<p>Dans قَالَتِ الْأَعْرَابُ (49:14), le ت porte une kasra. Il est pourtant sans voyelle à l’origine : قَالَتْ. La kasra vient seulement faciliter la rencontre avec le soukoun du mot suivant.</p>`)}
    <h2>Quatre mots qui ont divisé les grammairiens</h2>
    <p>نِعْمَ (quel bon… !), بِئْسَ (quel mauvais… !), عَسَى (il se peut que) et لَيْسَ (n’est pas) ne se conjuguent presque pas. Certains grammairiens de Koufa ont pris les deux premiers pour des noms et عَسَى pour une particule. Al-Fârisî a dit la même chose de لَيْسَ.</p>
    ${cite('وَالصَّحِيحُ أَنَّ الْأَرْبَعَةَ أَفْعَالٌ، بِدَلِيلِ اتِّصَالِ تَاءِ التَّأْنِيثِ السَّاكِنَةِ بِهِنَّ','L’avis juste est que tous les quatre sont des verbes, et la preuve est que le ت du féminin sans voyelle s’attache à eux.',H('28'))}
    <p>Pour لَيْسَ, la preuve est dans le Coran, deux fois dans le même verset :</p>
    ${vs('2:113','وَقَالَتِ الْيَهُودُ <b class="fiil">لَيْسَتِ</b> النَّصَارَىٰ عَلَىٰ شَيْءٍ','Les juifs ont dit : “Les chrétiens ne reposent sur rien”')}
    <p>Tu vois la force de la méthode : un seul signe tranche la discussion.</p>
    <h2>Et إِنَّ ?</h2>
    <p>On l’étudie à côté de كَانَ, et l’on croit parfois que c’est un verbe. Fais le test : إِنَّتْ n’existe pas. C’est une particule.</p>
    ${qr(['قَدْ أَفْلَحَ : comment prouver que أَفْلَحَ (il a réussi) est au passé ?','On peut dire أَفْلَحَتْ, « elle a réussi ».'],
         ['Pourquoi تُحَدِّثُ (99:4) n’est-il pas au passé ?','Son ت est au début et porte une voyelle. Le signe du passé est un تْ final sans voyelle.'])}`,
  ar:() => `
    <p>لَا يَكْفِي أَنْ تَعْرِفَ أَنَّ الْكَلِمَةَ فِعْلٌ، بَلْ لَا بُدَّ أَنْ تَعْرِفَ: أَمَاضٍ هُوَ أَمْ مُضَارِعٌ أَمْ أَمْرٌ؟ لِأَنَّ إِعْرَابَهَا مُخْتَلِفٌ.</p>
    <h2>عَلَامَتُهُ: تَاءُ التَّأْنِيثِ السَّاكِنَةُ</h2>
    <p>تَقُولُ فِي سَجَدَ: سَجَدَتْ. وَانْظُرْ إِلَى الْفِعْلَيْنِ فِي هَذِهِ الْآيَةِ:</p>
    ${vs('66:12','وَ<b class="fiil">صَدَّقَتْ</b> بِكَلِمَاتِ رَبِّهَا وَكُتُبِهِ وَ<b class="fiil">كَانَتْ</b> مِنَ الْقَانِتِينَ','')}
    <p>وَ«كَانَ» فِعْلٌ مَاضٍ كَدَخَلَ وَخَرَجَ، لِأَنَّكَ تَقُولُ: كَانَتْ.</p>
    <h2>السَّاكِنَةُ لَا الْمُتَحَرِّكَةُ</h2>
    <ul class="dots">
      <li>رَحْمَةٌ: تَاءٌ مُتَحَرِّكَةٌ فِي آخِرِ <b>الِاسْمِ</b>؛</li>
      <li>تُحَدِّثُ: تَاءٌ مُتَحَرِّكَةٌ فِي <b>أَوَّلِ</b> الْمُضَارِعِ؛</li>
      <li>كُوِّرَتْ: تَاءٌ سَاكِنَةٌ فِي آخِرِ الْفِعْلِ، وَهِيَ الْعَلَامَةُ.</li></ul>
    ${piege('<p>التَّاءُ فِي «قَالَتِ الْأَعْرَابُ» (٤٩:١٤) سَاكِنَةٌ فِي الْأَصْلِ، وَإِنَّمَا كُسِرَتْ لِالْتِقَاءِ السَّاكِنَيْنِ.</p>')}
    <h2>أَرْبَعُ كَلِمَاتٍ اخْتَلَفَ فِيهَا النُّحَاةُ</h2>
    <p>هِيَ نِعْمَ وَبِئْسَ وَعَسَى وَلَيْسَ. فَقَدْ ذَهَبَ الْفَرَّاءُ وَجَمَاعَةٌ مِنَ الْكُوفِيِّينَ إِلَى أَنَّ نِعْمَ وَبِئْسَ اسْمَانِ، وَذَهَبَ الْكُوفِيُّونَ إِلَى أَنَّ عَسَى حَرْفٌ، وَذَهَبَ الْفَارِسِيُّ إِلَى أَنَّ لَيْسَ حَرْفٌ.</p>
    ${cite('وَالصَّحِيحُ أَنَّ الْأَرْبَعَةَ أَفْعَالٌ، بِدَلِيلِ اتِّصَالِ تَاءِ التَّأْنِيثِ السَّاكِنَةِ بِهِنَّ','',H('28'))}
    ${vs('2:113','وَقَالَتِ الْيَهُودُ <b class="fiil">لَيْسَتِ</b> النَّصَارَىٰ عَلَىٰ شَيْءٍ','')}
    <p>فَالْعَلَامَةُ تَحْسِمُ الْخِلَافَ.</p>
    <h2>وَمَاذَا عَنْ «إِنَّ»؟</h2>
    <p>لَا نَقُولُ: إِنَّتْ، فَلَيْسَتْ فِعْلًا، بَلْ هِيَ حَرْفٌ وَإِنْ دُرِسَتْ مَعَ كَانَ.</p>
    ${qr(['مَا الدَّلِيلُ عَلَى أَنَّ «أَفْلَحَ» فِعْلٌ مَاضٍ؟','يَقْبَلُ التَّاءَ: أَفْلَحَتْ.'],
         ['لِمَاذَا لَيْسَ «تُحَدِّثُ» مَاضِيًا؟','لِأَنَّ تَاءَهُ فِي أَوَّلِهِ وَهِيَ مُتَحَرِّكَةٌ.'])}` },

/* ---------------------------------------------------------------- 6 */
{ t:{fr:'Le مُضَارِعٌ, présent et futur',ar:'الْفِعْلُ الْمُضَارِعُ'}, src:src('18-19','33-35'),
  fr:() => `
    <p>Son signe est la négation لَمْ. Tout verbe qui l’accepte devant lui est un مُضَارِعٌ, et tous les مُضَارِعٌ l’acceptent. Ibn Hishâm l’illustre par la sourate al-Ikhlâs :</p>
    ${vs('112:3','لَمْ <b class="fiil">يَلِدْ</b> وَلَمْ <b class="fiil">يُولَدْ</b>','Il n’a pas engendré et n’a pas été engendré')}
    ${vs('112:4','وَلَمْ <b class="fiil">يَكُنْ</b> لَهُ كُفُوًا أَحَدٌ','Et nul n’est égal à Lui')}
    <p>Essaie avec les autres : لَمْ جَلَسَ (passé) et لَمْ اجْلِسْ (impératif) sont impossibles. Et attention : c’est le mot <b>après</b> لَمْ qui est le verbe. لَمْ elle-même est une particule.</p>
    <h2>Les quatre lettres du début</h2>
    <p>Le مُضَارِعٌ commence toujours par l’une de ces lettres. On les retient avec le mot نَأَيْتُ (« je me suis éloigné ») :</p>
    ${tab([['Lettre','Qui ?','Exemple'],
      ['أ','je',`أَعُوذُ ${rf('113:1')}`],
      ['ن','nous',`نَعْبُدُ ${rf('1:5')}`],
      ['ي','il, ils',`يَدْخُلُونَ ${rf('110:2')}`],
      ['ت','tu, vous, elle',`تَعْبُدُونَ ${rf('109:2')}`]])}
    <h2>Mais cette lettre n’est pas une preuve</h2>
    <p>C’est la grande erreur des débutants. Des verbes au <b>passé</b> commencent aussi par ces lettres. Le Coran en donne un pour chacune :</p>
    ${tab([['Lettre','Verbe au passé','Sens'],
      ['أ',`أَنْعَمْتَ ${rf('1:7')}`,'Tu as comblé'],
      ['ن',`نَزَّلَ ${rf('25:1')}`,'Il a fait descendre'],
      ['ي',`يَئِسَ ${rf('60:13')}`,'il a désespéré'],
      ['ت',`تَبَّتْ ${rf('111:1')}`,'ont péri']])}
    <p>Le dernier est un beau piège : تَبَّتْ commence par ت comme un présent, mais il se termine par le تْ du passé.</p>
    ${cite('وَإِنَّمَا الْعُمْدَةُ فِي تَعْرِيفِ الْمُضَارِعِ دُخُولُ لَمْ عَلَيْهِ','Ce sur quoi on s’appuie pour reconnaître le مُضَارِعٌ, c’est uniquement qu’il accepte لَمْ.',H('34'))}
    <h2>Pour aller plus loin : أَ ou أُ ?</h2>
    <p>Faut-il lire يَـ ou يُـ au début ? Ibn Hishâm donne la règle : compte les lettres du <b>passé</b>. S’il y en a exactement quatre, la première lettre du مُضَارِعٌ prend une damma. Sinon, une fatha.</p>
    ${tab([['Passé','Lettres','مُضَارِعٌ'],
      ['وَسْوَسَ','4',`يُوَسْوِسُ ${rf('114:5')}`],
      ['دَخَلَ','3',`يَدْخُلُونَ ${rf('110:2')}`],
      ['اسْتَعَانَ','6',`نَسْتَعِينُ ${rf('1:5')}`]])}
    <p>Cette règle t’aidera à lire un texte sans voyelles.</p>
    ${qr(['أَلْهَاكُمُ (102:1), « vous a distraits » : passé ou مُضَارِعٌ ?','Passé. On ne peut pas dire لَمْ أَلْهَى, mais on dit أَلْهَتْ. Le أ du début ne prouve rien.'],
         ['Dans لَمْ يَلِدْ, quel est le type de لَمْ ?','Une particule. Elle sert de signe au verbe qui la suit, mais elle n’accepte aucun signe elle-même.'])}`,
  ar:() => `
    <p>عَلَامَةُ الْمُضَارِعِ أَنْ يَقْبَلَ «لَمْ». وَقَدْ مَثَّلَ لَهُ ابْنُ هِشَامٍ بِسُورَةِ الْإِخْلَاصِ:</p>
    ${vs('112:3','لَمْ <b class="fiil">يَلِدْ</b> وَلَمْ <b class="fiil">يُولَدْ</b>','')}
    ${vs('112:4','وَلَمْ <b class="fiil">يَكُنْ</b> لَهُ كُفُوًا أَحَدٌ','')}
    <p>وَلَا يَصِحُّ أَنْ تَقُولَ: لَمْ جَلَسَ، وَلَا: لَمِ اجْلِسْ. وَالْفِعْلُ هُوَ مَا <b>بَعْدَ</b> «لَمْ»، وَأَمَّا «لَمْ» نَفْسُهَا فَحَرْفٌ.</p>
    <h2>أَحْرُفُ الْمُضَارَعَةِ</h2>
    <p>لَا بُدَّ أَنْ يَبْدَأَ الْمُضَارِعُ بِحَرْفٍ مِنْ حُرُوفِ «نَأَيْتُ»:</p>
    ${tab([['الْحَرْفُ','لِمَنْ؟','الْمِثَالُ'],
      ['أ','الْمُتَكَلِّمُ',`أَعُوذُ ${rf('113:1')}`],
      ['ن','الْمُتَكَلِّمُونَ',`نَعْبُدُ ${rf('1:5')}`],
      ['ي','الْغَائِبُ',`يَدْخُلُونَ ${rf('110:2')}`],
      ['ت','الْمُخَاطَبُ وَالْغَائِبَةُ',`تَعْبُدُونَ ${rf('109:2')}`]])}
    <h2>هَذِهِ الْأَحْرُفُ لَيْسَتْ دَلِيلًا</h2>
    <p>لِأَنَّهَا تَقَعُ فِي أَوَّلِ <b>الْمَاضِي</b> أَيْضًا، وَفِي الْقُرْآنِ مِثَالٌ لِكُلِّ حَرْفٍ:</p>
    ${tab([['الْحَرْفُ','الْفِعْلُ الْمَاضِي'],
      ['أ',`أَنْعَمْتَ ${rf('1:7')}`],
      ['ن',`نَزَّلَ ${rf('25:1')}`],
      ['ي',`يَئِسَ ${rf('60:13')}`],
      ['ت',`تَبَّتْ ${rf('111:1')}`]])}
    <p>وَانْظُرْ إِلَى «تَبَّتْ»: أَوَّلُهَا تَاءٌ كَالْمُضَارِعِ، وَآخِرُهَا تَاءُ التَّأْنِيثِ السَّاكِنَةُ، فَهِيَ فِعْلٌ مَاضٍ.</p>
    ${cite('وَإِنَّمَا الْعُمْدَةُ فِي تَعْرِيفِ الْمُضَارِعِ دُخُولُ لَمْ عَلَيْهِ','',H('34'))}
    <h2>زِيَادَةُ فَائِدَةٍ: حَرَكَةُ أَوَّلِ الْمُضَارِعِ</h2>
    <p>يُضَمُّ أَوَّلُ الْمُضَارِعِ إِنْ كَانَ مَاضِيهِ عَلَى أَرْبَعَةِ أَحْرُفٍ، وَيُفْتَحُ فِي غَيْرِ ذَلِكَ.</p>
    ${tab([['الْمَاضِي','عَدَدُ أَحْرُفِهِ','الْمُضَارِعُ'],
      ['وَسْوَسَ','٤',`يُوَسْوِسُ ${rf('114:5')}`],
      ['دَخَلَ','٣',`يَدْخُلُونَ ${rf('110:2')}`],
      ['اسْتَعَانَ','٦',`نَسْتَعِينُ ${rf('1:5')}`]])}
    ${qr(['«أَلْهَاكُمُ» (١٠٢:١) مَاضٍ أَمْ مُضَارِعٌ؟','مَاضٍ، لِأَنَّهُ يَقْبَلُ التَّاءَ: أَلْهَتْ، وَلَا يَقْبَلُ لَمْ.'],
         ['مَا نَوْعُ «لَمْ»؟','حَرْفٌ، لِأَنَّهَا لَا تَقْبَلُ شَيْئًا مِنَ الْعَلَامَاتِ.'])}` },

/* ---------------------------------------------------------------- 7 */
{ t:{fr:'L’impératif, un signe double',ar:'فِعْلُ الْأَمْرِ وَعَلَامَتُهُ الْمُرَكَّبَةُ'}, src:src('19-20','30-32'),
  fr:() => `
    <p>Jusqu’ici, un signe suffisait. L’impératif en demande <b>deux, réunis</b> :</p>
    <ol class="num"><li>il exprime une demande (الطَّلَبُ) ;</li><li>il accepte le ي de la femme à qui l’on parle (يَاءُ الْمُخَاطَبَةِ).</li></ol>
    <p>Trois impératifs se suivent dans ce verset, et chacun porte ce ي :</p>
    ${vs('3:43','يَا مَرْيَمُ <b class="fiil">اقْنُتِي</b> لِرَبِّكِ وَ<b class="fiil">اسْجُدِي</b> وَ<b class="fiil">ارْكَعِي</b> مَعَ الرَّاكِعِينَ','Ô Maryam, sois dévouée à ton Seigneur, prosterne-toi et incline-toi avec ceux qui s’inclinent')}
    <h2>Pourquoi deux signes ?</h2>
    <p>Parce que chacun, seul, laisse passer des intrus :</p>
    ${tab([['Mot','Demande ?','Accepte ي ?','Verdict'],
      ['قُمْ (lève-toi)',oui(),`${oui()} قُومِي`,'أَمْرٌ'],
      ['صَهْ (chut !)',oui(),non(),'nom'],
      ['تَقُومِينَ (tu te lèves)',non(),oui(),'مُضَارِعٌ']],'marks')}
    ${cite('فَلَوْ دَلَّتِ الْكَلِمَةُ عَلَى الطَّلَبِ وَلَمْ تَقْبَلْ يَاءَ الْمُخَاطَبَةِ، نَحْوُ صَهْ بِمَعْنَى اسْكُتْ … أَوْ قَبِلَتْ يَاءَ الْمُخَاطَبَةِ وَلَمْ تَدُلَّ عَلَى الطَّلَبِ، نَحْوُ أَنْتِ يَا هِنْدُ تَقُومِينَ وَتَأْكُلِينَ، لَمْ يَكُنْ فِعْلَ أَمْرٍ','Si le mot exprime une demande sans accepter le ي, comme صَهْ qui veut dire “tais-toi”, ou s’il accepte le ي sans exprimer de demande, comme dans “toi, Hind, tu te lèves et tu manges”, ce n’est pas un impératif.',H('30'))}
    <p>صَهْ s’appelle اسْمُ فِعْلٍ, un nom qui a le sens d’un verbe.</p>
    <h2>La demande doit venir du mot lui-même</h2>
    ${vs('106:3','فَلْـ<b class="fiil">يَعْبُدُوا</b> رَبَّ هَٰذَا الْبَيْتِ','Qu’ils adorent donc le Seigneur de cette Maison')}
    <p>C’est un ordre, sans aucun doute. Mais qui donne l’ordre dans ce mot ? Le لْ, appelé لَامُ الْأَمْرِ. Retire-le : يَعْبُدُونَ ne commande plus rien. Le verbe reste donc un مُضَارِعٌ. Dans اعْبُدُوا, au contraire, l’ordre est dans le verbe.</p>
    <h2>اسْجُدْ ou أَسْجُدُ ?</h2>
    <p>Une hamza sépare deux verbes. اسْجُدْ, avec une hamza de liaison, est un ordre : « prosterne-toi ». أَسْجُدُ, avec une vraie hamza et une fatha, est un مُضَارِعٌ : « je me prosterne ». Le test le confirme : on dit لَمْ أَسْجُدْ, « je ne me suis pas prosterné ».</p>
    <h2>Trois mots discutés</h2>
    <p>Dans قُلْ هَاتُوا بُرْهَانَكُمْ (2:111), « Dis : apportez votre preuve », et قُلْ تَعَالَوْا (6:151), « Dis : venez », certains ont vu des noms. Ibn Hishâm répond par le signe : on dit هَاتِي et تَعَالَيْ, donc ce sont des impératifs.</p>
    <p>Le troisième, هَلُمَّ, est plus étonnant. Sa réponse dépend de la tribu :</p>
    ${vs('33:18','وَالْقَائِلِينَ لِإِخْوَانِهِمْ <b class="ism">هَلُمَّ</b> إِلَيْنَا','Et ceux qui disent à leurs frères : “Venez à nous”')}
    <p>On s’adresse ici à plusieurs personnes, et le mot ne change pas. C’est l’usage du Hedjaz, celui du Coran : هَلُمَّ y est un nom de verbe. Chez les Banû Tamîm, on disait هَلُمِّي à une femme et هَلُمُّوا à un groupe : là, c’est un impératif.</p>
    ${qr(['فَكُلِي (19:26) : prouve que c’est un impératif.','Il demande (« mange ») et il porte le ي de l’interlocutrice. Les deux conditions sont réunies.'],
         ['آمِينَ veut dire « exauce ». Pourquoi n’est-ce pas un impératif ?','Il exprime une demande, mais il n’accepte pas le ي. C’est un nom de verbe, comme صَهْ.'])}`,
  ar:() => `
    <p>عَلَامَةُ فِعْلِ الْأَمْرِ <b>مُرَكَّبَةٌ مِنْ شَيْئَيْنِ</b> لَا بُدَّ مِنِ اجْتِمَاعِهِمَا:</p>
    <ol class="num"><li>الدَّلَالَةُ عَلَى الطَّلَبِ؛</li><li>قَبُولُ يَاءِ الْمُخَاطَبَةِ.</li></ol>
    ${vs('3:43','يَا مَرْيَمُ <b class="fiil">اقْنُتِي</b> لِرَبِّكِ وَ<b class="fiil">اسْجُدِي</b> وَ<b class="fiil">ارْكَعِي</b> مَعَ الرَّاكِعِينَ','')}
    <h2>لِمَاذَا شَيْئَانِ؟</h2>
    ${tab([['الْكَلِمَةُ','الطَّلَبُ','الْيَاءُ','الْحُكْمُ'],
      ['قُمْ',oui(),`${oui()} قُومِي`,'أَمْرٌ'],
      ['صَهْ',oui(),non(),'اسْمٌ'],
      ['تَقُومِينَ',non(),oui(),'مُضَارِعٌ']],'marks')}
    ${cite('فَلَوْ دَلَّتِ الْكَلِمَةُ عَلَى الطَّلَبِ وَلَمْ تَقْبَلْ يَاءَ الْمُخَاطَبَةِ، نَحْوُ صَهْ بِمَعْنَى اسْكُتْ … أَوْ قَبِلَتْ يَاءَ الْمُخَاطَبَةِ وَلَمْ تَدُلَّ عَلَى الطَّلَبِ، نَحْوُ أَنْتِ يَا هِنْدُ تَقُومِينَ وَتَأْكُلِينَ، لَمْ يَكُنْ فِعْلَ أَمْرٍ','',H('30'))}
    <p>وَ«صَهْ» اسْمُ فِعْلٍ.</p>
    <h2>الطَّلَبُ مِنَ الْكَلِمَةِ نَفْسِهَا</h2>
    ${vs('106:3','فَلْـ<b class="fiil">يَعْبُدُوا</b> رَبَّ هَٰذَا الْبَيْتِ','')}
    <p>الْأَمْرُ هُنَا مَفْهُومٌ مِنَ اللَّامِ، وَهِيَ لَامُ الْأَمْرِ، لَا مِنَ الْفِعْلِ؛ فَالْفِعْلُ «يَعْبُدُوا» مُضَارِعٌ. وَأَمَّا «اعْبُدُوا» فَالطَّلَبُ فِيهِ مِنَ الْفِعْلِ نَفْسِهِ.</p>
    <h2>اسْجُدْ وَأَسْجُدُ</h2>
    <p>«اسْجُدْ» بِهَمْزَةِ وَصْلٍ فِعْلُ أَمْرٍ، وَ«أَسْجُدُ» بِهَمْزَةِ قَطْعٍ مَفْتُوحَةٍ فِعْلٌ مُضَارِعٌ، لِأَنَّكَ تَقُولُ: لَمْ أَسْجُدْ.</p>
    <h2>كَلِمَاتٌ اخْتُلِفَ فِيهَا</h2>
    <p>«هَاتِ» وَ«تَعَالَ» فِعْلَا أَمْرٍ عَلَى الصَّوَابِ، كَمَا فِي قَوْلِهِ تَعَالَى: قُلْ هَاتُوا بُرْهَانَكُمْ (٢:١١١)، وَقَوْلِهِ: قُلْ تَعَالَوْا (٦:١٥١)؛ لِأَنَّكَ تَقُولُ: هَاتِي وَتَعَالَيْ.</p>
    <p>وَأَمَّا «هَلُمَّ» فَفِيهَا لُغَتَانِ:</p>
    ${vs('33:18','وَالْقَائِلِينَ لِإِخْوَانِهِمْ <b class="ism">هَلُمَّ</b> إِلَيْنَا','')}
    <p>فَهِيَ عِنْدَ أَهْلِ الْحِجَازِ تَلْزَمُ لَفْظًا وَاحِدًا، فَهِيَ اسْمُ فِعْلٍ، وَبِلُغَتِهِمْ جَاءَ الْقُرْآنُ. وَهِيَ عِنْدَ بَنِي تَمِيمٍ فِعْلُ أَمْرٍ، لِأَنَّهُمْ يَقُولُونَ: هَلُمِّي وَهَلُمُّوا.</p>
    ${qr(['مَا الدَّلِيلُ عَلَى أَنَّ «فَكُلِي» فِعْلُ أَمْرٍ؟','دَلَّ عَلَى الطَّلَبِ وَاتَّصَلَتْ بِهِ يَاءُ الْمُخَاطَبَةِ.'],
         ['لِمَاذَا لَيْسَ «آمِينَ» فِعْلَ أَمْرٍ؟','لِأَنَّهُ لَا يَقْبَلُ يَاءَ الْمُخَاطَبَةِ، فَهُوَ اسْمُ فِعْلٍ.'])}` },

/* ---------------------------------------------------------------- 8 */
{ t:{fr:'La particule, celle qui n’a pas de signe',ar:'الْحَرْفُ: مَا لَيْسَ لَهُ عَلَامَةٌ'}, src:src('20','36, 43'),
  fr:() => `
    <p>Le nom et le verbe se reconnaissent à ce qu’ils acceptent. Le حَرْفٌ se reconnaît à ce qu’il <b>refuse</b> : tout. Son signe est de n’en avoir aucun.</p>
    <p>Pour le retenir, al-‘Uyûnî cite un vers célèbre d’al-Harîrî (mort en 1122) :</p>
    ${cite('وَالْحَرْفُ مَا لَيْسَتْ لَهُ عَلَامَهْ<br>فَقِسْ عَلَى قَوْلِي تَكُنْ عَلَّامَهْ','La particule est ce qui n’a pas de signe ; raisonne d’après ma parole, et tu deviendras un grand savant.',{fr:'al-Harîrî, Mulhat al-I‘râb',ar:'الْحَرِيرِيُّ، مُلْحَةُ الْإِعْرَابِ'})}
    <p>Le poète joue sur deux mots presque identiques : عَلَامَةٌ, le signe, et عَلَّامَةٌ, le grand savant.</p>
    <h2>Prouver par élimination</h2>
    <p>Comment être sûr que هَلْ (est-ce que) et بَلْ (mais plutôt) sont des particules ? Ibn Hishâm raisonne comme un enquêteur :</p>
    ${cite('فَانْتَفَى أَنْ يَكُونَا اسْمَيْنِ وَأَنْ يَكُونَا فِعْلَيْنِ، وَتَعَيَّنَ أَنْ يَكُونَا حَرْفَيْنِ، إِذْ لَيْسَ إِلَّا ثَلَاثَةُ أَقْسَامٍ، وَقَدِ انْتَفَى اثْنَانِ فَتَعَيَّنَ الثَّالِثُ','Il est donc exclu qu’ils soient des noms, et exclu qu’ils soient des verbes. Ils sont forcément des particules : il n’y a que trois familles, deux sont écartées, reste la troisième.',H('36'))}
    ${vs('88:1','<b class="harf">هَلْ</b> أَتَاكَ حَدِيثُ الْغَاشِيَةِ','T’est-il parvenu, le récit de Celle qui enveloppe ?')}
    ${vs('87:16','<b class="harf">بَلْ</b> تُؤْثِرُونَ الْحَيَاةَ الدُّنْيَا','Mais vous préférez la vie d’ici-bas')}
    <p>Tu comprends maintenant pourquoi la partie 2 insistait sur « trois, et pas quatre ». Sans cette certitude, l’élimination ne prouverait rien.</p>
    <h2>Quelques familles de particules</h2>
    ${tab([['Rôle','Particules','Dans le Coran'],
      ['Préposition, جَرٌّ','فِي، مِنْ، عَنْ، بِـ، لِـ',`فِي لَيْلَةِ الْقَدْرِ ${rf('97:1')}`],
      ['Appel, نِدَاءٌ','يَا',`يَا أَرْضُ ${rf('11:44')}`],
      ['Liaison, عَطْفٌ','وَ، فَـ، ثُمَّ، أَوْ',`فَصَلِّ لِرَبِّكَ وَانْحَرْ ${rf('108:2')}`],
      ['Réponse, جَوَابٌ','نَعَمْ، لَا، أَجَلْ',`قَالُوا نَعَمْ ${rf('7:44')}`]])}
    <p>Ces familles auront chacune leur leçon. Une bonne nouvelle en attendant : toutes les particules gardent la même terminaison, partout. Elles sont مَبْنِيَّةٌ, comme tu le verras à la leçon 3.</p>
    ${piege('<p>حَرْفٌ veut dire deux choses en arabe : « lettre » et « particule ». Le بـ de بَابٌ est une lettre, il ne veut rien dire seul. Le بِـ de بِرَبِّ (113:1) est une particule : il veut dire « auprès de, par ». En grammaire, on parle toujours du second.</p>')}
    ${qr(['Comment prouver que قَدْ est une particule ?','On ne dit ni قَدٌ, ni الْقَدْ, ni قَدَتْ, ni لَمْ قَدْ. Il refuse tout : c’est une particule.'],
         ['Le وَ de وَالْعَصْرِ (103:1) : lettre ou particule ?','Particule. Il a un sens : ici, il sert à jurer, « par le temps ».'])}`,
  ar:() => `
    <p>يُعْرَفُ الِاسْمُ وَالْفِعْلُ بِمَا يَقْبَلَانِ، وَيُعْرَفُ الْحَرْفُ بِأَنَّهُ <b>لَا يَقْبَلُ شَيْئًا</b> مِنْ عَلَامَاتِهِمَا، فَعَلَامَتُهُ عَدَمِيَّةٌ.</p>
    <p>وَفِي ذَلِكَ يَقُولُ الْحَرِيرِيُّ، وَقَدِ اسْتَشْهَدَ بِهِ الْعُيُونِيُّ:</p>
    ${cite('وَالْحَرْفُ مَا لَيْسَتْ لَهُ عَلَامَهْ<br>فَقِسْ عَلَى قَوْلِي تَكُنْ عَلَّامَهْ','',{fr:'',ar:'الْحَرِيرِيُّ، مُلْحَةُ الْإِعْرَابِ'})}
    <h2>الْإِثْبَاتُ بِالنَّفْيِ</h2>
    <p>قَالَ ابْنُ هِشَامٍ فِي «هَلْ» وَ«بَلْ»:</p>
    ${cite('فَانْتَفَى أَنْ يَكُونَا اسْمَيْنِ وَأَنْ يَكُونَا فِعْلَيْنِ، وَتَعَيَّنَ أَنْ يَكُونَا حَرْفَيْنِ، إِذْ لَيْسَ إِلَّا ثَلَاثَةُ أَقْسَامٍ، وَقَدِ انْتَفَى اثْنَانِ فَتَعَيَّنَ الثَّالِثُ','',H('36'))}
    ${vs('88:1','<b class="harf">هَلْ</b> أَتَاكَ حَدِيثُ الْغَاشِيَةِ','')}
    ${vs('87:16','<b class="harf">بَلْ</b> تُؤْثِرُونَ الْحَيَاةَ الدُّنْيَا','')}
    <h2>مِنْ أَنْوَاعِ الْحُرُوفِ</h2>
    ${tab([['النَّوْعُ','الْحُرُوفُ','مِنَ الْقُرْآنِ'],
      ['الْجَرُّ','فِي، مِنْ، عَنْ، الْبَاءُ، اللَّامُ',`فِي لَيْلَةِ الْقَدْرِ ${rf('97:1')}`],
      ['النِّدَاءُ','يَا',`يَا أَرْضُ ${rf('11:44')}`],
      ['الْعَطْفُ','الْوَاوُ، الْفَاءُ، ثُمَّ، أَوْ',`فَصَلِّ لِرَبِّكَ وَانْحَرْ ${rf('108:2')}`],
      ['الْجَوَابُ','نَعَمْ، لَا، أَجَلْ',`قَالُوا نَعَمْ ${rf('7:44')}`]])}
    <p>وَالْحُرُوفُ كُلُّهَا مَبْنِيَّةٌ، أَيْ يَلْزَمُ آخِرُهَا حَالَةً وَاحِدَةً، وَسَيَأْتِي ذَلِكَ فِي الدَّرْسِ الثَّالِثِ.</p>
    ${piege('<p>الْبَاءُ فِي «بَابٌ» حَرْفٌ مِنْ حُرُوفِ الْهِجَاءِ لَا مَعْنَى لَهُ وَحْدَهُ، وَالْبَاءُ فِي «بِرَبِّ» كَلِمَةٌ لَهَا مَعْنًى. وَالْمُرَادُ فِي النَّحْوِ هُوَ الثَّانِي.</p>')}
    ${qr(['مَا الدَّلِيلُ عَلَى أَنَّ «قَدْ» حَرْفٌ؟','أَنَّهَا لَا تَقْبَلُ التَّنْوِينَ وَلَا أَلْ وَلَا التَّاءَ وَلَا لَمْ.'],
         ['الْوَاوُ فِي «وَالْعَصْرِ» كَلِمَةٌ أَمْ حَرْفُ هِجَاءٍ؟','كَلِمَةٌ، وَهِيَ حَرْفُ قَسَمٍ.'])}` },

/* ---------------------------------------------------------------- 9 */
{ t:{fr:'Dix mots qui trompent',ar:'عَشْرُ كَلِمَاتٍ مُشْكِلَةٍ'}, src:src('15-21','12-37'),
  fr:() => `
    <p>Voici les mots sur lesquels on hésite le plus. Donne ta réponse à voix haute, avec sa preuve, puis touche pour vérifier.</p>
    ${qrList([
      [`سَاجِدًا ${rf('39:9')}`,'ism','<b>Nom.</b> Il parle d’une action, mais il porte le tanwîn.'],
      [`كَانَتْ ${rf('66:12')}`,'fiil','<b>Verbe au passé.</b> Il porte le تْ du féminin.'],
      [`إِنَّ ${rf('103:2')}`,'harf','<b>Particule.</b> Aucun signe accepté : إِنَّتْ et لَمْ إِنَّ n’existent pas.'],
      [`لَكَ ${rf('94:1')}`,'','<b>Deux mots.</b> لَ est une particule, ـكَ un nom : il vient après une préposition.'],
      [`أُفٍّ ${rf('17:23')}`,'ism','<b>Nom.</b> Il porte le tanwîn.'],
      [`لَيْسَتِ ${rf('2:113')}`,'fiil','<b>Verbe au passé.</b> Le تْ du féminin s’y attache, ici avec une kasra de liaison.'],
      [`تَبَّتْ ${rf('111:1')}`,'fiil','<b>Verbe au passé.</b> Son ت du début ne prouve rien, son تْ de la fin prouve tout.'],
      [`لَنَسْفَعًا ${rf('96:15')}`,'fiil','<b>Verbe مُضَارِعٌ</b>, entouré de deux particules : لَـ devant, et le نْ d’insistance derrière. On dit لَمْ نَسْفَعْ.'],
      [`فَلْيَعْبُدُوا ${rf('106:3')}`,'fiil','<b>Verbe مُضَارِعٌ</b>, et non impératif : l’ordre vient du لْ.'],
      [`مَهْمَا ${rf('7:132')}`,'ism','<b>Nom</b>, selon la plupart des grammairiens. La preuve est juste en dessous.']
    ])}
    <h2>مَهْمَا, une enquête</h2>
    ${vs('7:132','<b class="ism">مَهْمَا</b> تَأْتِنَا بِهِ مِنْ آيَةٍ لِتَسْحَرَنَا بِهَا','Quoi que tu nous apportes comme signe pour nous ensorceler')}
    <p>Aucun signe habituel ne s’applique à مَهْمَا (quoi que). Ibn Hishâm regarde alors le reste de la phrase. Dans بِهِ, le pronom هِ renvoie à مَهْمَا : « quoi que tu nous apportes ». Or un pronom ne peut renvoyer qu’à un nom. Donc مَهْمَا est un nom (p. 37).</p>
    <p>Deux grammairiens, as-Suhaylî et Ibn Yas‘ûn, ont soutenu que c’était une particule, et certaines analyses modernes du Coran la classent encore ainsi. Tu peux donc rencontrer les deux avis.</p>`,
  ar:() => `
    <p>أَجِبْ بِصَوْتٍ مَسْمُوعٍ مَعَ ذِكْرِ الدَّلِيلِ، ثُمَّ الْمِسِ الْكَلِمَةَ لِتَتَحَقَّقَ.</p>
    ${qrList([
      [`سَاجِدًا ${rf('39:9')}`,'ism','<b>اسْمٌ</b>، لِأَنَّهُ مُنَوَّنٌ.'],
      [`كَانَتْ ${rf('66:12')}`,'fiil','<b>فِعْلٌ مَاضٍ</b>، لِاتِّصَالِ تَاءِ التَّأْنِيثِ السَّاكِنَةِ بِهِ.'],
      [`إِنَّ ${rf('103:2')}`,'harf','<b>حَرْفٌ</b>، لِأَنَّهُ لَا يَقْبَلُ شَيْئًا مِنَ الْعَلَامَاتِ.'],
      [`لَكَ ${rf('94:1')}`,'','<b>كَلِمَتَانِ</b>: اللَّامُ حَرْفٌ، وَالْكَافُ اسْمٌ لِدُخُولِ حَرْفِ الْجَرِّ عَلَيْهَا.'],
      [`أُفٍّ ${rf('17:23')}`,'ism','<b>اسْمٌ</b>، لِأَنَّهُ مُنَوَّنٌ.'],
      [`لَيْسَتِ ${rf('2:113')}`,'fiil','<b>فِعْلٌ مَاضٍ</b>، وَكُسِرَتِ التَّاءُ لِالْتِقَاءِ السَّاكِنَيْنِ.'],
      [`تَبَّتْ ${rf('111:1')}`,'fiil','<b>فِعْلٌ مَاضٍ</b>، وَالدَّلِيلُ التَّاءُ الَّتِي فِي آخِرِهِ لَا الَّتِي فِي أَوَّلِهِ.'],
      [`لَنَسْفَعًا ${rf('96:15')}`,'fiil','<b>فِعْلٌ مُضَارِعٌ</b> بَيْنَ حَرْفَيْنِ: اللَّامِ وَنُونِ التَّوْكِيدِ. تَقُولُ: لَمْ نَسْفَعْ.'],
      [`فَلْيَعْبُدُوا ${rf('106:3')}`,'fiil','<b>فِعْلٌ مُضَارِعٌ</b>، وَالْأَمْرُ مَفْهُومٌ مِنَ اللَّامِ.'],
      [`مَهْمَا ${rf('7:132')}`,'ism','<b>اسْمٌ</b> عِنْدَ الْجُمْهُورِ، وَالدَّلِيلُ فِيمَا يَلِي.']
    ])}
    <h2>«مَهْمَا»</h2>
    ${vs('7:132','<b class="ism">مَهْمَا</b> تَأْتِنَا بِهِ مِنْ آيَةٍ لِتَسْحَرَنَا بِهَا','')}
    <p>اسْتَدَلَّ ابْنُ هِشَامٍ عَلَى اسْمِيَّتِهَا بِأَنَّ الْهَاءَ فِي «بِهِ» عَائِدَةٌ عَلَيْهَا، وَالضَّمِيرُ لَا يَعُودُ إِلَّا عَلَى الْأَسْمَاءِ (ص ٣٧).</p>
    <p>وَذَهَبَ السُّهَيْلِيُّ وَابْنُ يَسْعُونَ إِلَى أَنَّهَا حَرْفٌ، فَقَدْ تَجِدُ الْقَوْلَيْنِ فِي كُتُبِ الْإِعْرَابِ.</p>` },

/* ---------------------------------------------------------------- 10 */
{ t:{fr:'La méthode complète, sur un verset',ar:'الطَّرِيقَةُ كَامِلَةً فِي آيَةٍ'}, src:src('15-21','12-36'),
  fr:() => `
    <p>Tu as tous les outils. Voici l’ordre à suivre devant un mot inconnu.</p>
    <ol class="num big"><li><b>Découpe.</b> Sépare les mots collés : chaque morceau qui a un sens compte.</li>
      <li><b>Teste le nom.</b> Tanwîn, أَلْ, appel, préposition. Sinon : dit-on quelque chose à son sujet ?</li>
      <li><b>Teste le verbe.</b> تْ final : مَاضٍ. لَمْ devant : مُضَارِعٌ. Demande et ي réunis : أَمْرٌ.</li>
      <li><b>Conclus.</b> Rien n’a marché ? C’est un حَرْفٌ.</li>
      <li><b>Donne ta preuve.</b> Sans elle, ce n’est qu’une devinette.</li></ol>
    <h2>À l’œuvre</h2>
    ${vs('97:1','إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ','Nous l’avons fait descendre pendant la nuit du Destin')}
    <p>Cinq mots à l’œil, huit pour le grammairien :</p>
    ${tab([['Mot','Type','Preuve'],
      ['<b class="harf">إِنَّ</b>','particule','aucun signe'],
      ['<b class="ism">نَا</b>','nom','c’est de Lui que l’on parle'],
      ['<b class="fiil">أَنْزَلْ</b>','passé','أَنْزَلَتْ'],
      ['<b class="ism">نَا</b>','nom','on dit de Lui qu’Il a fait descendre'],
      ['<b class="ism">هُ</b>','nom','accepte la préposition : لَهُ'],
      ['<b class="harf">فِي</b>','particule','aucun signe'],
      ['<b class="ism">لَيْلَةِ</b>','nom','après فِي ; لَيْلَةٌ'],
      ['<b class="ism">الْقَدْرِ</b>','nom','porte أَلْ']])}
    <h2>Les questions des élèves</h2>
    <div class="qrs">
      ${qa('Faut-il que le nom accepte les quatre signes ?','Non, un seul suffit. Al-‘Uyûnî le dit dans son cours, puis le répète à un élève en fin de séance.')}
      ${qa('Le مُضَارِعٌ n’a-t-il que لَمْ comme signe ?','Il en a d’autres. Mais celui-ci les reconnaît tous, sans exception : on peut s’en contenter.')}
      ${qa('كَانَ, يَكُونُ, كُنْ : quel type ?','Les trois sont des verbes. كَانَ est au passé, يَكُونُ est un مُضَارِعٌ et كُنْ un impératif, car on dit كُونِي à une femme.')}
      ${qa('Faut-il une phrase pour connaître le type d’un mot ?','Non. C’est une propriété du mot lui-même (partie 1). La phrase aide seulement quand deux mots s’écrivent pareil.')}
    </div>
    ${retenir('<p>Trois familles, prouvées par l’observation. Le nom et le verbe se reconnaissent à ce qu’ils acceptent, la particule à ce qu’elle refuse. Et toujours une preuve.</p>')}
    <p>Passe maintenant à la pratique : à l’étape suivante, c’est toi qui fais passer le test aux mots.</p>`,
  ar:() => `
    <p>إِذَا عَرَضَتْ لَكَ كَلِمَةٌ لَا تَعْرِفُ نَوْعَهَا فَاتَّبِعْ هَذِهِ الْخُطُوَاتِ:</p>
    <ol class="num big"><li><b>افْصِلْ</b> الْكَلِمَاتِ الْمُتَّصِلَةَ.</li>
      <li><b>اخْتَبِرْ عَلَامَاتِ الِاسْمِ</b>: التَّنْوِينَ، وَأَلْ، وَالنِّدَاءَ، وَحَرْفَ الْجَرِّ، وَالْحَدِيثَ عَنْهُ.</li>
      <li><b>اخْتَبِرْ عَلَامَاتِ الْفِعْلِ</b>: تَاءُ التَّأْنِيثِ السَّاكِنَةُ لِلْمَاضِي، وَلَمْ لِلْمُضَارِعِ، وَالطَّلَبُ مَعَ الْيَاءِ لِلْأَمْرِ.</li>
      <li><b>احْكُمْ</b>: فَإِنْ لَمْ تَقْبَلْ شَيْئًا فَهِيَ حَرْفٌ.</li>
      <li><b>اذْكُرِ الدَّلِيلَ</b>، فَلَا حُكْمَ بِلَا دَلِيلٍ.</li></ol>
    <h2>التَّطْبِيقُ</h2>
    ${vs('97:1','إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ','')}
    <p>خَمْسُ كَلِمَاتٍ فِي الْكِتَابَةِ، وَثَمَانٍ عِنْدَ النَّحْوِيِّ:</p>
    ${tab([['الْكَلِمَةُ','النَّوْعُ','الدَّلِيلُ'],
      ['<b class="harf">إِنَّ</b>','حَرْفٌ','لَا تَقْبَلُ عَلَامَةً'],
      ['<b class="ism">نَا</b>','اسْمٌ','الْحَدِيثُ عَنْهُ'],
      ['<b class="fiil">أَنْزَلْ</b>','مَاضٍ','أَنْزَلَتْ'],
      ['<b class="ism">نَا</b>','اسْمٌ','الْحَدِيثُ عَنْهُ'],
      ['<b class="ism">هُ</b>','اسْمٌ','يَقْبَلُ حَرْفَ الْجَرِّ: لَهُ'],
      ['<b class="harf">فِي</b>','حَرْفٌ','لَا تَقْبَلُ عَلَامَةً'],
      ['<b class="ism">لَيْلَةِ</b>','اسْمٌ','دَخَلَ عَلَيْهِ حَرْفُ الْجَرِّ'],
      ['<b class="ism">الْقَدْرِ</b>','اسْمٌ','دَخَلَتْ عَلَيْهِ أَلْ']])}
    <h2>أَسْئِلَةُ الطُّلَّابِ</h2>
    <div class="qrs">
      ${qa('هَلْ يَجِبُ أَنْ يَقْبَلَ الِاسْمُ الْعَلَامَاتِ كُلَّهَا؟','لَا، بَلْ تَكْفِي وَاحِدَةٌ.')}
      ${qa('هَلْ لِلْمُضَارِعِ عَلَامَةٌ غَيْرُ «لَمْ»؟','نَعَمْ، وَلَكِنَّ «لَمْ» تَكْفِي، لِأَنَّ كُلَّ مُضَارِعٍ يَقْبَلُهَا.')}
      ${qa('مَا نَوْعُ كَانَ وَيَكُونُ وَكُنْ؟','كُلُّهَا أَفْعَالٌ: كَانَ مَاضٍ، وَيَكُونُ مُضَارِعٌ، وَكُنْ أَمْرٌ لِأَنَّكَ تَقُولُ: كُونِي.')}
      ${qa('هَلْ نَحْتَاجُ إِلَى جُمْلَةٍ لِنَعْرِفَ نَوْعَ الْكَلِمَةِ؟','لَا، فَهُوَ حُكْمٌ ثَابِتٌ لِلْكَلِمَةِ وَحْدَهَا.')}
    </div>
    ${retenir('<p>الْكَلِمَةُ ثَلَاثَةُ أَنْوَاعٍ بِالِاسْتِقْرَاءِ. يُعْرَفُ الِاسْمُ وَالْفِعْلُ بِمَا يَقْبَلَانِ، وَيُعْرَفُ الْحَرْفُ بِأَنَّهُ لَا يَقْبَلُ شَيْئًا، وَلَا بُدَّ مِنَ الدَّلِيلِ.</p>')}
    <p>وَالْآنَ إِلَى التَّطْبِيقِ فِي الْخُطْوَةِ التَّالِيَةِ.</p>` }
  ]
};
})();
