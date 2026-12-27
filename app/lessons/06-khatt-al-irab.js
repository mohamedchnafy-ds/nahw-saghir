/* lessons/06-khatt-al-irab.js
   Leçon 6 — خَطُّ الْإِعْرَابِ (فَصْلٌ, livre p. 13-16 · PDF p. 19-25)
   Chargé après js/core.js et avant js/app.js. Le contenu reste privé à ce bloc ;
   seule la leçon est enregistrée avec registerLesson(). Voir docs/guide-lecon.md.
   Le livre conseille aux grands débutants de repousser ce chapitre : ici, le rôle du mot dans la
   phrase (فَاعِلٌ, مَفْعُولٌ بِهِ…) est donc toujours donné, jamais demandé. */
(function(){
const L6 = { id:'l6', idx:5, title:{fr:'La ligne de l’iʿrâb', ar:'خَطُّ الْإِعْرَابِ'}, titleAr:'خَطُّ الْإِعْرَابِ',
  labName:{fr:'Atelier', ar:'الْوَرْشَةُ'},
  corpus:false, // analyse pas encore comparée au Quranic Arabic Corpus
  ui:{ sel:'r', open:{r:true}, ex:{v:0,rev:{},open:{},seen:{0:true}}, lab:{w:0, p:[], bad:null, st:{}} } };

/* ---------- Fabrique d'analyses ----------
   Chaque analyse a trois piliers. Avant la ligne : Q(type, construction).
   Après la ligne : U(rôle, état, signe) pour un mot déclinable, X(rôle, état, construction) pour un mot figé. */
const BIN = {suk:['السُّكُونِ','le sukûn'], fat:['الْفَتْحِ','la fatḥa'], dam:['الضَّمِّ','la ḍamma'], kas:['الْكَسْرِ','la kasra'], ill:['حَذْفِ حَرْفِ الْعِلَّةِ','la chute de la lettre faible']};
const SGN = {damma:['الضَّمَّةُ','la ḍamma'], dammaq:['الضَّمَّةُ الْمُقَدَّرَةُ','la ḍamma supposée'], fatha:['الْفَتْحَةُ','la fatḥa'], kasra:['الْكَسْرَةُ','la kasra'], sukun:['السُّكُونُ','le sukûn'],
  waw:['الْوَاوُ','le و'], alif:['الْأَلِفُ','l’alif'], ya:['الْيَاءُ','le ي'], nun:['ثُبُوتُ النُّونِ','le ن qui reste'], nonun:['حَذْفُ النُّونِ','le ن qui tombe']};
const ST = {raf:['مَرْفُوعٌ','رَفْعِهِ','رَفْعٍ'], nasb:['مَنْصُوبٌ','نَصْبِهِ','نَصْبٍ'], jarr:['مَجْرُورٌ','جَرِّهِ','جَرٍّ'], jazm:['مَجْزُومٌ','جَزْمِهِ','جَزْمٍ']};
const TYP = {harf:['حَرْفٌ','particule'], madi:['فِعْلٌ مَاضٍ','verbe au passé'], amr:['فِعْلُ أَمْرٍ','verbe à l’impératif']};
const ROLE = {mud:['فِعْلٌ مُضَارِعٌ','verbe مُضَارِعٌ'], mub:['مُبْتَدَأٌ','mot qui ouvre la phrase nominale'], fail:['فَاعِلٌ','sujet du verbe'], maf:['مَفْعُولٌ بِهِ','complément du verbe'],
  majr:['اسْمٌ','nom après une préposition'], pron:['ضَمِيرٌ','pronom après une préposition'], mdf:['مُضَافٌ إِلَيْهِ','complément du nom'], inna:['اسْمُ إِنَّ','nom de إِنَّ'], nat:['نَعْتٌ','qualificatif'], atf:['مَعْطُوفٌ','coordonné'], bad:['بَدَلٌ','mot qui précise le précédent'], zar:['ظَرْفُ زَمَانٍ','indication de temps']};
const MAJ = s => s.charAt(0).toUpperCase() + s.slice(1);
const Q = (t, b) => ({c:'kqabl', p:[TYP[t][0], `مَبْنِيٌّ عَلَى ${BIN[b][0]}`, 'لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ'], fr:`${MAJ(TYP[t][1])}, ${t==='harf'?'figée':'figé'} sur ${BIN[b][1]}, aucun état.`});
const byPrep = r => r==='majr' || r==='pron' ? ' بِحَرْفِ الْجَرِّ' : '';
const U = (r, s, g) => ({c:'kmurab', p:[ROLE[r][0], ST[s][0] + byPrep(r), `وَعَلَامَةُ ${ST[s][1]} ${SGN[g][0]}`], fr:`${MAJ(ROLE[r][1])}, au ${CATS[s].ar}, signe : ${SGN[g][1]}.`});
const X = (r, s, b) => ({c:'kmabni', p:[ROLE[r][0], `فِي مَحَلِّ ${ST[s][2]}` + byPrep(r), `مَبْنِيٌّ عَلَى ${BIN[b][0]}`], fr:`${MAJ(ROLE[r][1])}, en position de ${CATS[s].ar}, figé sur ${BIN[b][1]}.`});
const phrase = o => o.p.join('، ').replace(/^اسْمٌ، /, 'اسْمٌ ') + '.';

/* ---------- 1. Carte ---------- */
L6.schema = {
  h1:{fr:'La carte : une ligne, deux côtés', ar:'الْخَرِيطَةُ: خَطٌّ وَجَانِبَانِ'},
  prof:{fr:'Imagine une ligne tracée au milieu des mots. D’un côté, ceux qui n’ont <b>aucun</b> état. De l’autre, ceux qui en ont un. Selon le côté, on analyse le mot avec une formule différente, toujours en <b>trois piliers</b>.',
        ar:'تَخَيَّلْ خَطًّا يَفْصِلُ بَيْنَ الْكَلِمَاتِ: قَبْلَهُ مَا لَا حُكْمَ لَهُ، وَبَعْدَهُ مَا لَهُ حُكْمٌ. وَلِكُلِّ جَانِبٍ صِيغَةٌ فِي الْإِعْرَابِ لَهَا <b>ثَلَاثَةُ أَرْكَانٍ</b>.'}
};
L6.tree = N('خَطُّ الْإِعْرَابِ','la ligne de l’iʿrâb','',I('Une ligne imaginaire qui sépare les mots sans état des mots qui ont un état.','خَطٌّ مُتَخَيَّلٌ يَفْصِلُ مَا لَا حُكْمَ لَهُ عَمَّا لَهُ حُكْمٌ.'),null,[
  N('قَبْلَ الْخَطِّ','avant la ligne','oth',I('Aucun de ces mots ne reçoit d’état. Ils sont tous figés.','كَلِمَاتٌ لَا تَدْخُلُهَا الْأَحْكَامُ، وَكُلُّهَا مَبْنِيَّةٌ.'),null,[
    N('مَنْ هُنَاكَ؟','qui est là ?',null,I('Trois familles, vues à la leçon 4.','ثَلَاثَةُ أَقْسَامٍ.'),null,[
      N('الْحُرُوفُ','les particules',null,null,[['قَدْ','23:1'],['فِي','97:1']]),
      N('الْأَفْعَالُ الْمَاضِيَةُ','les verbes au passé',null,null,[['خَلَقَ','96:1'],['أَفْلَحَ','23:1']]),
      N('أَفْعَالُ الْأَمْرِ','les impératifs',null,null,[['اقْرَأْ','96:1'],['قُلْ','114:1']])
    ]),
    N('ثَلَاثَةُ أَرْكَانٍ','ses trois piliers',null,I('Le type, la fin figée, puis la formule « aucune place ».','النَّوْعُ، ثُمَّ مَا بُنِيَ عَلَيْهِ، ثُمَّ «لَا مَحَلَّ لَهُ».'),null,[
      N('١ · النَّوْعُ','le type',null,I('Particule, verbe au passé ou impératif ?','حَرْفٌ أَوْ مَاضٍ أَوْ أَمْرٌ.')),
      N('٢ · مَبْنِيٌّ عَلَى …','figé sur…',null,I('Sur quoi finit-il ? Sukûn, fatḥa, ḍamma ou kasra.','السُّكُونُ أَوِ الْفَتْحُ أَوِ الضَّمُّ أَوِ الْكَسْرُ.')),
      N('٣ · لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ','aucune place',null,I('La même fin pour tous les mots de ce côté.','تُقَالُ لِكُلِّ مَا قَبْلَ الْخَطِّ.'))
    ])
  ]),
  N('بَعْدَ الْخَطِّ','après la ligne','mur',I('Tous ces mots ont un état : رَفْعٌ, نَصْبٌ, جَرٌّ ou جَزْمٌ.','كَلِمَاتٌ تَدْخُلُهَا الْأَحْكَامُ.'),null,[
    N('مَنْ هُنَاكَ؟','qui est là ?',null,I('Deux familles seulement.','قِسْمَانِ فَقَطْ.'),null,[
      N('الْأَسْمَاءُ','les noms',null,null,[['الْمُؤْمِنُونَ','23:1'],['هَٰذَا','106:3']]),
      N('الْأَفْعَالُ الْمُضَارِعَةُ','les مُضَارِعٌ',null,null,[['يَلِدْ','112:3'],['يَتَرَبَّصْنَ','2:228']])
    ]),
    N('ثَلَاثَةُ أَرْكَانٍ','ses trois piliers',null,I('Le rôle, l’état, puis le signe.','الْمَوْقِعُ، ثُمَّ الْحُكْمُ، ثُمَّ الْحَرَكَةُ.'),null,[
      N('١ · الْمَوْقِعُ','le rôle',null,I('Pour un nom : sa place dans la phrase (sujet, complément…). Pour un verbe, on dit simplement فِعْلٌ مُضَارِعٌ.','مَوْقِعُ الِاسْمِ فِي الْجُمْلَةِ، أَوْ «فِعْلٌ مُضَارِعٌ».')),
      N('٢ · الْحُكْمُ','l’état',null,I('Déclinable : مَرْفُوعٌ, مَنْصُوبٌ… Figé : فِي مَحَلِّ رَفْعٍ, فِي مَحَلِّ نَصْبٍ…','مَرْفُوعٌ وَنَحْوُهُ لِلْمُعْرَبِ، وَفِي مَحَلِّ رَفْعٍ وَنَحْوُهُ لِلْمَبْنِيِّ.')),
      N('٣ · الْحَرَكَةُ','la fin du mot',null,null,null,[
        N('مُعْرَبٌ','déclinable','mur',I('On nomme le signe : وَعَلَامَةُ رَفْعِهِ الضَّمَّةُ.','وَعَلَامَةُ رَفْعِهِ كَذَا.'),[['الْحَمْدُ','1:2']]),
        N('مَبْنِيٌّ','figé','mab',I('On dit sur quoi il est figé : مَبْنِيٌّ عَلَى السُّكُونِ.','مَبْنِيٌّ عَلَى كَذَا.'),[['الَّذِي','107:1']])
      ])
    ])
  ])
]);

/* ---------- 2. Le prof ---------- */
/* Le verset rangé des deux côtés de la ligne : [[texte], [texte, sorte]] */
const LINE = (before, after) => `<div class="khat" role="img" aria-label="${T('Avant la ligne : ','قَبْلَ الْخَطِّ: ')}${before.join('، ')}. ${T('Après la ligne : ','بَعْدَ الْخَطِّ: ')}${after.map(a=>a[0]).join('، ')}">
  <div class="side oth"><small>${T('avant · aucun état','قَبْلَ الْخَطِّ')}</small>${before.map((w,i)=>`<span class="kw" lang="ar" style="--i:${i}">${w}</span>`).join('')}</div>
  <i class="kline" aria-hidden="true"></i>
  <div class="side"><small>${T('après · un état','بَعْدَ الْخَطِّ')}</small>${after.map((w,i)=>`<span class="kw ${w[1]}" lang="ar" style="--i:${before.length+i}">${w[0]}</span>`).join('')}</div>
</div>`;
/* Une analyse en trois piliers : [mot, 'S:V', analyse] */
const CARD = (r, i) => `<div class="irab ${CATS[r[2].c].col}" style="--i:${i}"><div class="iw"><span lang="ar">${r[0]}</span>${refTag(r[1])}</div>
  <div class="pil">${r[2].p.map((x,j)=>`<span lang="ar"><i>${AN(j+1)}</i>${x}</span>`).join('')}</div>${T(`<p>${r[2].fr}</p>`,'')}</div>`;
const CARDS = rows => `<div class="irabs">${rows.map(CARD).join('')}</div>`;
L6.prof = [
  () => `${K2()}
    <h1>${T('Une ligne entre les mots','خَطٌّ بَيْنَ الْكَلِمَاتِ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Analyser un mot, c’est <b>dire son ${ar('إِعْرَابٌ')}</b> avec une formule précise. Avant de parler, une seule question : ce mot peut-il recevoir un état ? La réponse le place d’un côté ou de l’autre de la ligne.`,
             'قَبْلَ أَنْ تُعْرِبَ كَلِمَةً اسْأَلْ: هَلْ يَدْخُلُهَا حُكْمٌ إِعْرَابِيٌّ؟ فَإِنْ لَمْ يَدْخُلْهَا فَهِيَ قَبْلَ الْخَطِّ، وَإِلَّا فَهِيَ بَعْدَهُ.')}</p>
    </div>
    ${LINE(['حَرْفٌ','مَاضٍ','أَمْرٌ'],[['مُضَارِعٌ','mur'],['اسْمٌ','mur']])}
    <p class="step-label">${T('Le même tri sur un verset','وَهَذَا مِثَالٌ مِنَ الْقُرْآنِ')} ${refTag('23:1')}</p>
    ${LINE(['قَدْ','أَفْلَحَ'],[['الْمُؤْمِنُونَ','mur']])}
    <p class="trans">${T('« Les croyants ont réussi. »','')}</p>
    <div class="note">${T('Les deux côtés correspondent exactement au tableau de la leçon 4 : trois familles n’ont aucun état, deux en ont toujours un.','هَذَا مَا عَرَفْتَهُ فِي الدَّرْسِ الرَّابِعِ: ثَلَاثَةُ أَقْسَامٍ لَا حُكْمَ لَهَا، وَقِسْمَانِ لَهُمَا حُكْمٌ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Avant la ligne : trois piliers','قَبْلَ الْخَطِّ: ثَلَاثَةُ أَرْكَانٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Pour un mot sans état, dis toujours, dans cet ordre : <b>1.</b> son type, <b>2.</b> sur quoi il est figé, <b>3.</b> qu’il n’a aucune place dans l’analyse.',
             'تَقُولُ: <b>١.</b> نَوْعَهُ، <b>٢.</b> وَمَا بُنِيَ عَلَيْهِ، <b>٣.</b> وَأَنَّهُ لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ.')}</p>
    </div>
    ${CARDS([['قَدْ','23:1',Q('harf','suk')],['خَلَقَ','96:1',Q('madi','fat')],['اقْرَأْ','96:1',Q('amr','suk')]])}
    <div class="note">${T('Le troisième pilier ne change jamais. Il ne te reste donc que deux choses à trouver.','الرُّكْنُ الثَّالِثُ ثَابِتٌ، فَلَا تَبْحَثْ إِلَّا عَنِ الْأَوَّلَيْنِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Figé sur quoi ?','عَلَامَ بُنِيَ؟')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Regarde simplement la <b>dernière lettre</b> du mot, sans ce qui est collé après lui. Quatre réponses possibles :`,
             'انْظُرْ إِلَى <b>آخِرِ</b> الْكَلِمَةِ نَفْسِهَا، دُونَ مَا اتَّصَلَ بِهَا:')}</p>
    </div>
    <div class="hk-grid">
      ${[['قَ<b>دْ</b>','السُّكُون','23:1',{fr:'sukûn',ar:'سُكُونٌ'}],['سَوْ<b>فَ</b>','الْفَتْح','102:3',{fr:'fatḥa',ar:'فَتْحٌ'}],['آمَ<b>نُ</b>وا','الضَّمّ','103:3',{fr:'ḍamma',ar:'ضَمٌّ'}],['<b>بِ</b>رَبِّ','الْكَسْر','114:1',{fr:'kasra',ar:'كَسْرٌ'}]]
        .map((h,i)=>`<div class="hk mab" style="--i:${i}"><span class="k" lang="ar">عَلَى ${h[1]}ِ</span><span class="hw" lang="ar">${h[0]}</span><span>${L(h[3])}</span><span class="r">${refTag(h[2])}</span></div>`).join('')}
    </div>
    <div class="note">${T(`Écoute la différence : pour un mot figé on dit ${ar('الْفَتْحُ، الضَّمُّ، الْكَسْرُ')}, sans ${ar('ة')}. Pour un signe d’état on dit ${ar('الْفَتْحَةُ، الضَّمَّةُ، الْكَسْرَةُ')}, avec ${ar('ة')}. Un seul petit ${ar('ة')} montre que tu as compris.`,
                           'لِلْمَبْنِيِّ نَقُولُ: الْفَتْحُ وَالضَّمُّ وَالْكَسْرُ، وَلِلْمُعْرَبِ نَقُولُ: الْفَتْحَةُ وَالضَّمَّةُ وَالْكَسْرَةُ.')}</div>
    <p class="small muted">${T(`Certains impératifs sont figés sur la chute d’une lettre : ${ar('فَصَلِّ')} (108:2) vient de ${ar('يُصَلِّي')}, son ${ar('ي')} est tombé.`,'وَمِنَ الْأَمْرِ مَا يُبْنَى عَلَى حَذْفِ حَرْفِ الْعِلَّةِ، نَحْوُ «فَصَلِّ».')}</p>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Après la ligne : trois autres piliers','بَعْدَ الْخَطِّ: ثَلَاثَةُ أَرْكَانٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Pour un mot qui a un état : <b>1.</b> son rôle dans la phrase (ou ${ar('فِعْلٌ مُضَارِعٌ')} si c’est un verbe), <b>2.</b> son état, <b>3.</b> ce que montre sa fin.`,
             'تَقُولُ: <b>١.</b> مَوْقِعَ الِاسْمِ، أَوْ «فِعْلٌ مُضَارِعٌ»، <b>٢.</b> وَالْحُكْمَ الْإِعْرَابِيَّ، <b>٣.</b> وَالْحَرَكَةَ.')}</p>
    </div>
    ${CARDS([['يَلِدْ','112:3',U('mud','jazm','sukun')],['الْمُؤْمِنُونَ','23:1',U('fail','raf','waw')],['هَٰذَا','106:3',X('mdf','jarr','suk')]])}
    <div class="note">${T(`Le <b>rôle</b> des noms (${ar('فَاعِلٌ، مَفْعُولٌ بِهِ')}…) s’apprend dans les prochaines leçons. Dans celle-ci, je te le donnerai toujours. Concentre-toi sur les piliers 2 et 3.`,
                           'مَوَاقِعُ الْأَسْمَاءِ تَأْتِي فِي الدُّرُوسِ الْقَادِمَةِ، وَسَأَذْكُرُهَا لَكَ هُنَا، فَرَكِّزْ عَلَى الرُّكْنَيْنِ الثَّانِي وَالثَّالِثِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Mot déclinable : je nomme le signe','الْمُعْرَبُ: أَذْكُرُ الْعَلَامَةَ')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Si la fin du mot change (${ar('مُعْرَبٌ')}), l’état se dit en un mot, puis tu ajoutes « et le signe de son… est… ». C’est ici que la leçon 5 te sert.`,
             'إِذَا كَانَتِ الْكَلِمَةُ مُعْرَبَةً ذَكَرْتَ حُكْمَهَا ثُمَّ عَلَامَتَهُ، كَمَا عَرَفْتَ فِي الدَّرْسِ الْخَامِسِ.')}</p>
    </div>
    ${CARDS([['الْحَمْدُ','1:2',U('mub','raf','damma')],['عَيْنَيْنِ','90:8',U('maf','nasb','ya')],['الْقَدْرِ','97:1',U('mdf','jarr','kasra')],['نَجْعَلْ','90:8',U('mud','jazm','sukun')]])}
    ${REPLAY()}`,
  () => `${K2()}
    <h1>${T(`Mot figé : ${ar('فِي مَحَلِّ')}…`,'الْمَبْنِيُّ: فِي مَحَلِّ كَذَا')}</h1>
    <div class="prof">${PROF()}
      <p>${T(`Si la fin est figée (${ar('مَبْنِيٌّ')}), l’état ne se voit pas : dis « en position de… », puis sur quoi le mot est figé.`,
             'إِذَا كَانَتِ الْكَلِمَةُ مَبْنِيَّةً قُلْتَ: فِي مَحَلِّ كَذَا، مَبْنِيٌّ عَلَى كَذَا.')}</p>
    </div>
    ${CARDS([['مَنْ','87:10',X('fail','raf','suk')],['الَّذِي','107:1',X('maf','nasb','suk')],['هَٰذَا','106:3',X('mdf','jarr','suk')],['تَخْضَعْنَ','33:32',X('mud','jazm','suk')]])}
    <div class="note">${T(`Dans ${ar('تَخْضَعْنَ')}, le verbe s’arrête au ${ar('ع')} : le ${ar('نَ')} est un pronom féminin collé. C’est ce ${ar('ن')} qui fige le ${ar('مُضَارِعٌ')} sur le sukûn (leçon 3).`,
                           'الْفِعْلُ فِي «تَخْضَعْنَ» هُوَ «تَخْضَعْ»، بُنِيَ عَلَى السُّكُونِ لِاتِّصَالِهِ بِنُونِ النِّسْوَةِ.')}</div>${REPLAY()}`,
  () => `${K2()}
    <h1>${T('Un verset entier','إِعْرَابُ آيَةٍ كَامِلَةٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Range d’abord les mots, puis dis chaque formule. Voici le début de la sourate an-Nâs :','رَتِّبِ الْكَلِمَاتِ أَوَّلًا، ثُمَّ أَعْرِبْهَا كَلِمَةً كَلِمَةً:')}</p>
    </div>
    ${LINE(['قُلْ','بِـ'],[['أَعُوذُ','mur'],['رَبِّ','mur'],['النَّاسِ','mur']])}
    <p class="trans">${T('« Dis : je cherche protection auprès du Seigneur des hommes. »','')}</p>
    ${CARDS([['قُلْ','114:1',Q('amr','suk')],['أَعُوذُ','114:1',U('mud','raf','damma')],['بِـ','114:1',Q('harf','kas')],['رَبِّ','114:1',U('majr','jarr','kasra')],['النَّاسِ','114:1',U('mdf','jarr','kasra')]])}
    ${REPLAY()}`,
  () => `${K2()}
    <h1>${T('La méthode : trois questions','الطَّرِيقَةُ: ثَلَاثَةُ أَسْئِلَةٍ')}</h1>
    <div class="prof">${PROF()}
      <p>${T('Devant n’importe quel mot du Coran, pose-toi ces questions dans l’ordre. La formule vient toute seule.','أَمَامَ كُلِّ كَلِمَةٍ اسْأَلْ هَذِهِ الْأَسْئِلَةَ بِالتَّرْتِيبِ:')}</p>
    </div>
    <div class="card">
      <p style="margin:0 0 8px">${T(`<b>1. Peut-il avoir un état ?</b> Particule, passé, impératif : non, ${ar('لَا مَحَلَّ لَهُ')}. Nom ou ${ar('مُضَارِعٌ')} : oui.`,'<b>١. هَلْ لَهُ حُكْمٌ؟</b> الْحَرْفُ وَالْمَاضِي وَالْأَمْرُ: لَا مَحَلَّ لَهُ. وَالِاسْمُ وَالْمُضَارِعُ: نَعَمْ.')}</p>
      <p style="margin:0 0 8px">${T(`<b>2. Sa fin change-t-elle ?</b> Oui : ${ar('مَرْفُوعٌ')}… Non : ${ar('فِي مَحَلِّ رَفْعٍ')}…`,'<b>٢. هَلْ يَتَغَيَّرُ آخِرُهُ؟</b> نَعَمْ: مَرْفُوعٌ... لَا: فِي مَحَلِّ رَفْعٍ...')}</p>
      <p style="margin:0">${T(`<b>3. Que montre sa fin ?</b> Déclinable : ${ar('وَعَلَامَةُ رَفْعِهِ')}… Figé : ${ar('مَبْنِيٌّ عَلَى')}…`,'<b>٣. مَاذَا فِي آخِرِهِ؟</b> الْمُعْرَبُ: وَعَلَامَةُ رَفْعِهِ... وَالْمَبْنِيُّ: مَبْنِيٌّ عَلَى...')}</p>
    </div>
    <div class="note">${T('Ne cherche pas à tout maîtriser aujourd’hui. L’auteur du livre conseille lui-même aux grands débutants de revenir à ce chapitre plus tard. Tu utiliseras ces formules dans toutes les leçons suivantes, elles deviendront naturelles.',
                           'لَا تَسْتَعْجِلْ: سَتَعُودُ إِلَى هَذِهِ الصِّيَغِ فِي كُلِّ دَرْسٍ قَادِمٍ حَتَّى تَصِيرَ سَهْلَةً عَلَيْكَ.')}</div>${REPLAY()}`
];

/* ---------- 3. L'atelier : construire la formule pilier par pilier ---------- */
/* [mot, verset, 'S:V', côté, réponse 1, réponse 2, rôle] ; avant : type + construction ; après : état + fin */
const WL = [
  ['قَدْ','قَدْ أَفْلَحَ الْمُؤْمِنُونَ','23:1','q','harf','suk'],
  ['الْمُؤْمِنُونَ','قَدْ أَفْلَحَ الْمُؤْمِنُونَ','23:1','u','raf','waw','fail'],
  ['خَلَقَ','اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ','96:1','q','madi','fat'],
  ['اقْرَأْ','اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ','96:1','q','amr','suk'],
  ['يَلِدْ','لَمْ يَلِدْ وَلَمْ يُولَدْ','112:3','u','jazm','sukun','mud'],
  ['هَٰذَا','فَلْيَعْبُدُوا رَبَّ هَٰذَا الْبَيْتِ','106:3','x','jarr','suk','mdf'],
  ['رَبَّ','فَلْيَعْبُدُوا رَبَّ هَٰذَا الْبَيْتِ','106:3','u','nasb','fatha','maf'],
  ['سَوْفَ','كَلَّا سَوْفَ تَعْلَمُونَ','102:3','q','harf','fat'],
  ['تَعْلَمُونَ','كَلَّا سَوْفَ تَعْلَمُونَ','102:3','u','raf','nun','mud'],
  ['الَّذِي','أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ','107:1','x','nasb','suk','maf'],
  ['يُكَذِّبُ','أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ','107:1','u','raf','damma','mud'],
  ['الْقَدْرِ','إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ','97:1','u','jarr','kasra','mdf'],
  ['عَيْنَيْنِ','أَلَمْ نَجْعَلْ لَهُ عَيْنَيْنِ','90:8','u','nasb','ya','maf'],
  ['مَنْ','سَيَذَّكَّرُ مَنْ يَخْشَىٰ','87:10','x','raf','suk','fail']
];
const analysis = w => w[3]==='q' ? Q(w[4],w[5]) : (w[3]==='u' ? U : X)(w[6],w[4],w[5]);
const STEPS = {
  side: () => [['q',T('avant la ligne','قَبْلَ الْخَطِّ'),T('aucun état','لَا حُكْمَ لَهُ')],['b',T('après la ligne','بَعْدَ الْخَطِّ'),T('il a un état','لَهُ حُكْمٌ')]],
  q1: () => Object.keys(TYP).map(k=>[k,TYP[k][0],T(TYP[k][1],'')]),
  bin: () => ['suk','fat','dam','kas'].map(k=>[k,`عَلَى ${BIN[k][0]}`,T(BIN[k][1],'')]),
  b1: () => ['raf','nasb','jarr','jazm'].map(k=>['u'+k,ST[k][0],T('déclinable','')]).concat(['raf','nasb','jarr','jazm'].map(k=>['x'+k,`فِي مَحَلِّ ${ST[k][2]}`,T('figé','')])),
  sgn: () => ['damma','fatha','kasra','sukun','waw','alif','ya','nun','nonun'].map(k=>[k,SGN[k][0],T(SGN[k][1],'')])
};
const stepOf = (w, n) => n===0 ? 'side' : n===1 ? (w[3]==='q'?'q1':'b1') : (w[3]==='u'?'sgn':'bin');
const answer = (w, n) => n===0 ? (w[3]==='q'?'q':'b') : n===1 ? (w[3]==='q'?w[4]:w[3]+w[4]) : w[5];
const ASK = {
  side:{fr:'De quel côté de la ligne est ce mot ?',ar:'أَقَبْلَ الْخَطِّ هُوَ أَمْ بَعْدَهُ؟'}, q1:{fr:'Pilier 1 : quel est son type ?',ar:'الرُّكْنُ ١: مَا نَوْعُهُ؟'},
  b1:{fr:'Le rôle est donné. Pilier 2 : quel est son état ?',ar:'الْمَوْقِعُ مَذْكُورٌ. الرُّكْنُ ٢: مَا حُكْمُهُ؟'}, bin:{fr:'Sur quoi est-il figé ?',ar:'عَلَامَ بُنِيَ؟'}, sgn:{fr:'Pilier 3 : quel est le signe ?',ar:'الرُّكْنُ ٣: مَا الْعَلَامَةُ؟'}};
const HINT = {
  side:{fr:'Seuls les noms et les مُضَارِعٌ ont un état. Particule, passé et impératif restent avant la ligne.',ar:'لَا يَدْخُلُ الْحُكْمُ إِلَّا الِاسْمَ وَالْمُضَارِعَ.'},
  q1:{fr:'Une action déjà faite, un ordre, ou un petit mot qui relie ?',ar:'أَهُوَ حَدَثٌ مَضَى أَمْ طَلَبٌ أَمْ حَرْفٌ؟'},
  b1:{fr:'Deux choses à vérifier : sa fin change-t-elle (déclinable) ou non (figé) ? Et que demande sa place dans le verset ?',ar:'هَلْ هُوَ مُعْرَبٌ أَمْ مَبْنِيٌّ؟ وَمَا الَّذِي يَطْلُبُهُ مَوْقِعُهُ؟'},
  bin:{fr:'Regarde la dernière lettre. Une voyelle longue à la fin compte comme un sukûn.',ar:'انْظُرْ إِلَى الْحَرْفِ الْأَخِيرِ، وَحَرْفُ الْمَدِّ سَاكِنٌ.'},
  sgn:{fr:'Pense à sa famille (leçon 5) : duel, pluriel régulier et « cinq verbes » ont leurs propres signes.',ar:'تَذَكَّرْ بَابَهُ مِنَ الدَّرْسِ الْخَامِسِ.'}};
if (saved.lab6) L6.ui.lab.st = saved.lab6;
L6.renderLab = () => {
  const d = L6.ui.lab, w = WL[d.w], n = d.p.length, full = n===3, a = analysis(w), step = full ? null : stepOf(w,n);
  const before = w[3]==='q';
  /* Piliers déjà trouvés : le rôle est donné dès que le mot est « après la ligne » ; « لا محل له » dès la fin. */
  const known = before ? [n>1, full, full] : [n>0, n>1, full];
  const cols = {side:2,q1:3,bin:2,b1:4,sgn:3}[step];
  return `
    <p class="kicker">${T('Étape 3 · L’atelier','الْخُطْوَةُ ٣ · الْوَرْشَةُ')}</p>
    <h1>${T('Construis la formule','ابْنِ الْإِعْرَابَ')}</h1>
    <div class="prof">${PROF()}<p>${T('Choisis un mot et réponds à trois questions. Sa formule se construit sous tes yeux.','اخْتَرْ كَلِمَةً وَأَجِبْ عَنْ ثَلَاثَةِ أَسْئِلَةٍ، فَيَكْتَمِلَ إِعْرَابُهَا.')}</p></div>
    <div class="word-pick small5" role="group">${WL.map((x,i)=>`<button type="button" lang="ar" data-l6w="${i}" class="${i===d.w?'on':''} ${d.st[i]?'found':''}">${x[0]}</button>`).join('')}</div>
    <div class="lab-tile small5 ${full?'case '+CATS[a.c].col:''}" id="tile">
      <div class="lab-word" lang="ar" dir="rtl">${w[1].split(' ').map(t=>t===w[0]?`<b>${t}</b>`:`<span class="muted">${t}</span>`).join(' ')}</div>
      <div>${refTag(w[2])}</div>
      ${n ? `<div class="pil">${a.p.map((x,j)=>`<span lang="ar" class="${known[j]?'':'todo'}"><i>${AN(j+1)}</i>${known[j]?x:'…'}</span>`).join('')}</div>` : ''}
      ${full ? T(`<div class="lab-msg">${a.fr}</div>`,'') : ''}
    </div>
    ${full ? `<div class="center" style="margin-top:12px"><button class="btn" type="button" data-l6next="1">${T('Mot suivant','الْكَلِمَةُ التَّالِيَةُ')}</button></div>`
      : `<p class="step-label" role="status">${d.bad ? `<span style="color:var(--bad)">${T('Pas encore.','لَيْسَ كَذَلِكَ.')}</span> ${L(HINT[step])}` : L(ASK[step])}</p>
    <div class="signs c${cols}" role="group">${STEPS[step]().map(o=>`<button type="button" data-l6a="${o[0]}" class="${d.bad===o[0]?'wrong':''}"><span>${o[1]}</span>${o[2]?`<small>${o[2]}</small>`:''}</button>`).join('')}</div>`}
    <p class="step-label">${T(`${Object.keys(d.st).length} / ${WL.length} mots analysés`,`${AN(Object.keys(d.st).length)} / ${AN(WL.length)}`)}</p>`;
};
L6.onClick = e => {
  const d = L6.ui.lab, go = i => { d.w = i; d.p = []; d.bad = null; render(); return true; };
  const lw = e.target.closest('[data-l6w]'); if (lw) return go(+lw.dataset.l6w);
  if (e.target.closest('[data-l6next]')){
    const left = [...WL.keys()].map(k=>(d.w+1+k)%WL.length); return go(left.find(k=>!d.st[k]) ?? left[0]);
  }
  const la = e.target.closest('[data-l6a]');
  if (la){
    const v = la.dataset.l6a;
    if (v === answer(WL[d.w], d.p.length)){
      d.p.push(v); d.bad = null;
      if (d.p.length===3){ d.st[d.w] = 1; saved.lab6 = d.st; persist(); }
    } else d.bad = v;
    render(true); return true;
  }
  return false;
};

/* ---------- 4. Versets ---------- */
L6.exTitle = {fr:'Dis la formule de chaque mot', ar:'أَعْرِبْ كُلَّ كَلِمَةٍ'};
L6.exProf = {fr:'Pour chaque mot : avant ou après la ligne ? Essaie de dire les trois piliers à voix haute, puis touche le mot pour lire la formule complète. Les mots collés ont une formule par morceau.',
             ar:'لِكُلِّ كَلِمَةٍ: أَقَبْلَ الْخَطِّ هِيَ أَمْ بَعْدَهُ؟ قُلْ أَرْكَانَهَا الثَّلَاثَةَ ثُمَّ الْمِسْهَا.'};
L6.exLegend = () => `<div class="legend">${['kqabl','kmurab','kmabni'].map(k=>`<span class="chip ${CATS[k].col}">${T(CATS[k].fr, ar(CATS[k].ar))}</span>`).join('')}</div>`;
const line = (o, w, note) => ({fr:`${w?`<b lang="ar" class="ar">${w}</b> : `:''}${o.fr}${note?' '+note[0]:''}<span class="formule" lang="ar" dir="rtl">${phrase(o)}</span>`, ar:`${w?`<b>${w}</b>: `:''}${phrase(o)}${note?' '+note[1]:''}`});
/* Mot simple : M('texte', analyse, [note fr, note ar]). Mot collé : M('texte', [['morceau', analyse, note], …]). */
const M = (t, o, note) => {
  if (!Array.isArray(o)){ const l = line(o, '', note); return W(t, o.c, l.fr, l.ar); }
  const ls = o.map(x => line(x[1], x[0], x[2]));
  return W(t, 'multi', ls.map(l=>l.fr).join(''), ls.map(l=>l.ar).join('<br>'), o.map(x=>[x[0], x[1].c]));
};
L6.verses = [
  {ref:'23:1', tr:'Les croyants ont réussi.', words:[
    M('قَدْ', Q('harf','suk')),
    M('أَفْلَحَ', Q('madi','fat')),
    M('الْمُؤْمِنُونَ', U('fail','raf','waw'), ['Pluriel masculin régulier.','لِأَنَّهُ جَمْعُ مُذَكَّرٍ سَالِمٌ.'])]},
  {ref:'114:1', tr:'Dis : je cherche protection auprès du Seigneur des hommes.', words:[
    M('قُلْ', Q('amr','suk')),
    M('أَعُوذُ', U('mud','raf','damma')),
    M('بِرَبِّ', [['بِـ',Q('harf','kas')],['رَبِّ',U('majr','jarr','kasra')]]),
    M('النَّاسِ', U('mdf','jarr','kasra'))]},
  {ref:'112:3', tr:'Il n’a pas engendré et n’a pas été engendré.', words:[
    M('لَمْ', Q('harf','suk')),
    M('يَلِدْ', U('mud','jazm','sukun')),
    M('وَلَمْ', [['وَ',Q('harf','fat')],['لَمْ',Q('harf','suk')]]),
    M('يُولَدْ', U('mud','jazm','sukun'))]},
  {ref:'1:2', tr:'La louange est à Allah, Seigneur des mondes.', words:[
    M('الْحَمْدُ', U('mub','raf','damma')),
    M('لِلَّهِ', [['لِـ',Q('harf','kas')],['اللَّهِ',U('majr','jarr','kasra')]]),
    M('رَبِّ', U('nat','jarr','kasra')),
    M('الْعَالَمِينَ', U('mdf','jarr','ya'), ['Il se décline comme un pluriel masculin régulier.','يُعْرَبُ إِعْرَابَ جَمْعِ الْمُذَكَّرِ السَّالِمِ.'])]},
  {ref:'96:1', tr:'Lis, au nom de ton Seigneur qui a créé.', words:[
    M('اقْرَأْ', Q('amr','suk')),
    M('بِاسْمِ', [['بِـ',Q('harf','kas')],['اسْمِ',U('majr','jarr','kasra')]]),
    M('رَبِّكَ', [['رَبِّـ',U('mdf','jarr','kasra')],['ـكَ',X('mdf','jarr','fat')]]),
    M('الَّذِي', X('nat','jarr','suk')),
    M('خَلَقَ', Q('madi','fat'))]},
  {ref:'97:1', tr:'Nous l’avons fait descendre pendant la nuit d’al-Qadr.', words:[
    M('إِنَّا', [['إِنَّ',Q('harf','fat')],['نَا',X('inna','nasb','suk')]]),
    M('أَنْزَلْنَاهُ', [['أَنْزَلْـ',Q('madi','suk'),['Le pronom نَا fige le passé sur le sukûn.','لِاتِّصَالِهِ بِنَا الْفَاعِلِينَ.']],['ـنَا',X('fail','raf','suk')],['ـهُ',X('maf','nasb','dam')]]),
    M('فِي', Q('harf','suk')),
    M('لَيْلَةِ', U('majr','jarr','kasra')),
    M('الْقَدْرِ', U('mdf','jarr','kasra'))]},
  {ref:'110:1', tr:'Quand viennent le secours d’Allah et la victoire…', words:[
    M('إِذَا', X('zar','nasb','suk'), ['C’est un nom, pas une particule.','وَهُوَ اسْمٌ لَا حَرْفٌ.']),
    M('جَاءَ', Q('madi','fat')),
    M('نَصْرُ', U('fail','raf','damma')),
    M('اللَّهِ', U('mdf','jarr','kasra')),
    M('وَالْفَتْحُ', [['وَ',Q('harf','fat')],['الْفَتْحُ',U('atf','raf','damma')]])]},
  {ref:'102:3', tr:'Mais non ! Vous saurez bientôt.', words:[
    M('كَلَّا', Q('harf','suk'), ['L’alif final compte comme un sukûn.','وَالْأَلِفُ سَاكِنَةٌ.']),
    M('سَوْفَ', Q('harf','fat')),
    M('تَعْلَمُونَ', [['تَعْلَمُونَ',U('mud','raf','nun')],['ـو',X('fail','raf','suk'),['C’est le pronom « vous ».','وَهِيَ وَاوُ الْجَمَاعَةِ.']]])]},
  {ref:'90:8', tr:'Ne lui avons-Nous pas donné deux yeux ?', words:[
    M('أَلَمْ', [['أَ',Q('harf','fat')],['لَمْ',Q('harf','suk')]]),
    M('نَجْعَلْ', U('mud','jazm','sukun')),
    M('لَهُ', [['لَـ',Q('harf','fat')],['ـهُ',X('pron','jarr','dam')]]),
    M('عَيْنَيْنِ', U('maf','nasb','ya'), ['C’est un duel.','لِأَنَّهُ مُثَنًّى.'])]},
  {ref:'106:3', tr:'Qu’ils adorent donc le Seigneur de cette Maison.', words:[
    M('فَلْيَعْبُدُوا', [['فَـ',Q('harf','fat')],['لْـ',Q('harf','suk')],['يَعْبُدُوا',U('mud','jazm','nonun')],['ـو',X('fail','raf','suk')]]),
    M('رَبَّ', U('maf','nasb','fatha')),
    M('هَٰذَا', X('mdf','jarr','suk')),
    M('الْبَيْتِ', U('bad','jarr','kasra'), ['Il précise هَٰذَا.','مِنْ «هَٰذَا».'])]},
  {ref:'107:1', tr:'As-tu vu celui qui traite de mensonge la Rétribution ?', words:[
    M('أَرَأَيْتَ', [['أَ',Q('harf','fat')],['رَأَيْـ',Q('madi','suk')],['ـتَ',X('fail','raf','fat')]]),
    M('الَّذِي', X('maf','nasb','suk')),
    M('يُكَذِّبُ', U('mud','raf','damma')),
    M('بِالدِّينِ', [['بِـ',Q('harf','kas')],['الدِّينِ',U('majr','jarr','kasra')]])]},
  {ref:'108:2', tr:'Prie donc pour ton Seigneur et sacrifie.', words:[
    M('فَصَلِّ', [['فَـ',Q('harf','fat')],['صَلِّ',Q('amr','ill')]]),
    M('لِرَبِّكَ', [['لِـ',Q('harf','kas')],['رَبِّـ',U('majr','jarr','kasra')],['ـكَ',X('mdf','jarr','fat')]]),
    M('وَانْحَرْ', [['وَ',Q('harf','fat')],['انْحَرْ',Q('amr','suk')]])]},
  {ref:'2:228', tr:'Les femmes divorcées observent une attente…', words:[
    M('وَالْمُطَلَّقَاتُ', [['وَ',Q('harf','fat')],['الْمُطَلَّقَاتُ',U('mub','raf','damma')]]),
    M('يَتَرَبَّصْنَ', [['يَتَرَبَّصْـ',X('mud','raf','suk'),['Le ن du féminin le fige.','لِاتِّصَالِهِ بِنُونِ النِّسْوَةِ.']],['ـنَ',X('fail','raf','fat')]]),
    M('بِأَنْفُسِهِنَّ', [['بِـ',Q('harf','kas')],['أَنْفُسِـ',U('majr','jarr','kasra')],['ـهِنَّ',X('mdf','jarr','fat')]])]}
];

/* ---------- 5. Exercices ---------- */
const C6 = (ref,pre,hl,post,a,fr,arr) => ({k:'choice', set:'khat', ref, pre, hl, post, a, why:{fr,ar:arr}});
/* Question « complète la formule » : la bonne réponse en premier, mélangée à l'affichage */
const S6 = (ref, fr, arr, opts, wf, wa) => ({k:'sign', ref, q:{fr, ar:arr}, opts, a:0, why:{fr:wf, ar:wa}});
const w6 = t => `<span class="ar" lang="ar">${t}</span>`;
L6.Q = [
  C6('23:1','','قَدْ',' أَفْلَحَ الْمُؤْمِنُونَ','kqabl','Une particule n’a aucun état.','حَرْفٌ لَا مَحَلَّ لَهُ.'),
  C6('23:1','قَدْ ','أَفْلَحَ',' الْمُؤْمِنُونَ','kqabl','Un verbe au passé n’a aucun état.','مَاضٍ لَا مَحَلَّ لَهُ.'),
  C6('23:1','قَدْ أَفْلَحَ ','الْمُؤْمِنُونَ','','kmurab','Un nom dont la fin change : مُؤْمِنُونَ, مُؤْمِنِينَ.','اسْمٌ مُعْرَبٌ.'),
  C6('114:1','','قُلْ',' أَعُوذُ بِرَبِّ النَّاسِ','kqabl','Un impératif n’a aucun état : son sukûn n’est pas un جَزْمٌ.','أَمْرٌ لَا مَحَلَّ لَهُ، وَسُكُونُهُ بِنَاءٌ.'),
  C6('114:1','قُلْ ','أَعُوذُ',' بِرَبِّ النَّاسِ','kmurab','Un مُضَارِعٌ déclinable, ici مَرْفُوعٌ.','مُضَارِعٌ مُعْرَبٌ مَرْفُوعٌ.'),
  C6('107:1','أَرَأَيْتَ ','الَّذِي',' يُكَذِّبُ بِالدِّينِ','kmabni','Un relatif : c’est un nom, il a donc un état, mais sa fin est figée.','اسْمٌ مَوْصُولٌ مَبْنِيٌّ فِي مَحَلِّ نَصْبٍ.'),
  C6('106:3','فَلْيَعْبُدُوا رَبَّ ','هَٰذَا',' الْبَيْتِ','kmabni','Un démonstratif : figé, mais en position de جَرٌّ.','اسْمُ إِشَارَةٍ فِي مَحَلِّ جَرٍّ.'),
  C6('106:3','فَلْيَعْبُدُوا رَبَّ هَٰذَا ','الْبَيْتِ','','kmurab','Nom déclinable : مَجْرُورٌ, signe la kasra.','مَجْرُورٌ وَعَلَامَةُ جَرِّهِ الْكَسْرَةُ.'),
  C6('102:3','كَلَّا ','سَوْفَ',' تَعْلَمُونَ','kqabl','Une particule du futur.','حَرْفٌ.'),
  C6('87:10','سَيَذَّكَّرُ ','مَنْ',' يَخْشَىٰ','kmabni','مَنْ (« celui qui ») est un nom figé, en position de رَفْعٌ.','اسْمٌ مَوْصُولٌ فِي مَحَلِّ رَفْعٍ.'),
  C6('2:228','وَالْمُطَلَّقَاتُ ','يَتَرَبَّصْنَ',' بِأَنْفُسِهِنَّ','kmabni','Un مُضَارِعٌ a toujours un état ; le ن du féminin fige sa fin.','مُضَارِعٌ مَبْنِيٌّ لِاتِّصَالِهِ بِنُونِ النِّسْوَةِ.'),
  C6('110:1','','إِذَا',' جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ','kmabni','Piège ! إِذَا est un nom de temps, pas une particule : figé, en position de نَصْبٌ.','ظَرْفٌ مَبْنِيٌّ فِي مَحَلِّ نَصْبٍ.'),
  C6('96:1','اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي ','خَلَقَ','','kqabl','Verbe au passé.','فِعْلٌ مَاضٍ.'),
  C6('97:1','إِنَّا أَنْزَلْنَاهُ ','فِي',' لَيْلَةِ الْقَدْرِ','kqabl','Une préposition est une particule.','حَرْفُ جَرٍّ.'),
  {k:'tap', ref:'96:1', words:['اقْرَأْ','بِاسْمِ','رَبِّكَ','الَّذِي','خَلَقَ'], a:[0,4], q:{fr:'Touche un verbe qui reste <b>avant la ligne</b>.', ar:'الْمِسْ فِعْلًا يَقَعُ قَبْلَ الْخَطِّ.'}, why:{fr:'اقْرَأْ (impératif) et خَلَقَ (passé) : aucun état.', ar:'اقْرَأْ أَمْرٌ، وَخَلَقَ مَاضٍ.'}},
  {k:'tap', ref:'114:1', words:['قُلْ','أَعُوذُ','بِرَبِّ','النَّاسِ'], a:1, q:{fr:'Touche le verbe qui se place <b>après la ligne</b>.', ar:'الْمِسِ الْفِعْلَ الَّذِي يَقَعُ بَعْدَ الْخَطِّ.'}, why:{fr:'أَعُوذُ est un مُضَارِعٌ : le seul verbe qui a un état. قُلْ est un impératif.', ar:'أَعُوذُ مُضَارِعٌ، وَقُلْ أَمْرٌ.'}},
  {k:'tap', ref:'107:1', words:['أَرَأَيْتَ','الَّذِي','يُكَذِّبُ','بِالدِّينِ'], a:1, q:{fr:'Pour quel mot dit-on « <b>فِي مَحَلِّ نَصْبٍ</b> » ?', ar:'أَيُّ كَلِمَةٍ نَقُولُ فِيهَا: فِي مَحَلِّ نَصْبٍ؟'}, why:{fr:'الَّذِي : complément de رَأَيْتَ, mais figé.', ar:'الَّذِي مَفْعُولٌ بِهِ مَبْنِيٌّ.'}},
  {k:'tap', ref:'110:1', words:['إِذَا','جَاءَ','نَصْرُ','اللَّهِ','وَالْفَتْحُ'], a:1, q:{fr:'Pour quel mot dit-on « <b>لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ</b> » ?', ar:'أَيُّ كَلِمَةٍ لَا مَحَلَّ لَهَا مِنَ الْإِعْرَابِ؟'}, why:{fr:'جَاءَ, verbe au passé. إِذَا est un nom : il a une place.', ar:'جَاءَ فِعْلٌ مَاضٍ، وَأَمَّا إِذَا فَاسْمٌ.'}},
  {k:'tap', ref:'112:3', words:['لَمْ','يَلِدْ','وَلَمْ','يُولَدْ'], a:[1,3], q:{fr:'Pour quel mot dit-on « <b>وَعَلَامَةُ جَزْمِهِ السُّكُونُ</b> » ?', ar:'أَيُّ كَلِمَةٍ عَلَامَةُ جَزْمِهَا السُّكُونُ؟'}, why:{fr:'يَلِدْ et يُولَدْ. Le sukûn de لَمْ, lui, ne marque aucun état : لَمْ est figé dessus.', ar:'يَلِدْ وَيُولَدْ، وَأَمَّا لَمْ فَمَبْنِيٌّ عَلَى السُّكُونِ.'}},
  S6('23:1',`Complète : ${w6('قَدْ')}, particule, figée sur…`,'أَكْمِلْ: قَدْ حَرْفٌ مَبْنِيٌّ عَلَى …',
    [['السُّكُونِ','le sukûn',''],['الْفَتْحِ','la fatḥa',''],['الضَّمِّ','la ḍamma','']],'Sa dernière lettre porte un sukûn.','آخِرُهُ سَاكِنٌ.'),
  S6('102:3',`Complète : ${w6('سَوْفَ')}, particule, figée sur…`,'أَكْمِلْ: سَوْفَ حَرْفٌ مَبْنِيٌّ عَلَى …',
    [['الْفَتْحِ','la fatḥa, mot figé',''],['الْفَتْحَةِ','la fatḥa, signe d’état',''],['السُّكُونِ','le sukûn','']],'Mot figé : on dit الْفَتْحُ, sans ة. الْفَتْحَةُ est réservé au signe du نَصْبٌ.','لِلْمَبْنِيِّ نَقُولُ «الْفَتْحُ» لَا «الْفَتْحَةُ».'),
  S6('96:1',`Quelle est la formule complète de ${w6('خَلَقَ')} ?`,'مَا إِعْرَابُ «خَلَقَ»؟',
    [[phrase(Q('madi','fat')),'',''],['فِعْلٌ مَاضٍ، مَنْصُوبٌ، وَعَلَامَةُ نَصْبِهِ الْفَتْحَةُ.','',''],['فِعْلٌ مَاضٍ، فِي مَحَلِّ نَصْبٍ، مَبْنِيٌّ عَلَى الْفَتْحِ.','','']],'Un passé n’a ni état visible, ni état « en position ». Sa fatḥa est seulement la voyelle sur laquelle il est figé.','الْمَاضِي مَبْنِيٌّ لَا مَحَلَّ لَهُ.'),
  S6('114:1',`Quelle est la formule complète de ${w6('قُلْ')} ?`,'مَا إِعْرَابُ «قُلْ»؟',
    [[phrase(Q('amr','suk')),'',''],['فِعْلُ أَمْرٍ، مَجْزُومٌ، وَعَلَامَةُ جَزْمِهِ السُّكُونُ.','',''],['فِعْلُ أَمْرٍ، فِي مَحَلِّ جَزْمٍ، مَبْنِيٌّ عَلَى السُّكُونِ.','','']],'L’impératif reste avant la ligne : figé, sans aucune place.','الْأَمْرُ مَبْنِيٌّ لَا مَحَلَّ لَهُ.'),
  S6('112:3',`Dans « لَمْ يَلِدْ », quelle est la formule de ${w6('يَلِدْ')} ?`,'مَا إِعْرَابُ «يَلِدْ»؟',
    [[phrase(U('mud','jazm','sukun')),'',''],['فِعْلٌ مُضَارِعٌ، مَبْنِيٌّ عَلَى السُّكُونِ، لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ.','',''],['فِعْلٌ مُضَارِعٌ، مَرْفُوعٌ، وَعَلَامَةُ رَفْعِهِ السُّكُونُ.','','']],'لَمْ met le مُضَارِعٌ au جَزْمٌ ; le signe est le sukûn.','مُضَارِعٌ مُعْرَبٌ مَجْزُومٌ بِلَمْ.'),
  S6('106:3',`${w6('هَٰذَا')} est ici مُضَافٌ إِلَيْهِ. Quelle est la suite de la formule ?`,'«هَٰذَا» مُضَافٌ إِلَيْهِ. أَكْمِلِ الْإِعْرَابَ:',
    [['فِي مَحَلِّ جَرٍّ، مَبْنِيٌّ عَلَى السُّكُونِ.','',''],['مَجْرُورٌ، وَعَلَامَةُ جَرِّهِ الْكَسْرَةُ.','',''],['مَبْنِيٌّ عَلَى السُّكُونِ، لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ.','','']],'Un nom a toujours une place. Comme il est figé, on dit « en position de جَرٌّ ». Son alif final compte comme un sukûn.','اسْمٌ مَبْنِيٌّ، فَنَقُولُ: فِي مَحَلِّ جَرٍّ.'),
  S6('90:8',`${w6('عَيْنَيْنِ')} est ici مَفْعُولٌ بِهِ. Quelle est la suite de la formule ?`,'«عَيْنَيْنِ» مَفْعُولٌ بِهِ. أَكْمِلِ الْإِعْرَابَ:',
    [['مَنْصُوبٌ، وَعَلَامَةُ نَصْبِهِ الْيَاءُ.','',''],['مَجْرُورٌ، وَعَلَامَةُ جَرِّهِ الْكَسْرَةُ.','',''],['مَنْصُوبٌ، وَعَلَامَةُ نَصْبِهِ الْفَتْحَةُ.','','']],'Duel au نَصْبٌ : le signe est le ي. La kasra du ن ne compte pas.','مُثَنًّى يُنْصَبُ بِالْيَاءِ.'),
  S6('102:3',`Quelle est la formule de ${w6('تَعْلَمُونَ')} ?`,'مَا إِعْرَابُ «تَعْلَمُونَ»؟',
    [[phrase(U('mud','raf','nun')),'',''],['فِعْلٌ مُضَارِعٌ، مَرْفُوعٌ، وَعَلَامَةُ رَفْعِهِ الْوَاوُ.','',''],['فِعْلٌ مُضَارِعٌ، مَبْنِيٌّ عَلَى الْفَتْحِ.','','']],'Un des cinq verbes : le signe du رَفْعٌ est le ن qui reste. Le و est le pronom sujet.','مِنَ الْأَفْعَالِ الْخَمْسَةِ.'),
  S6('97:1',`Dans ${w6('أَنْزَلْنَاهُ')}, le pronom ${w6('ـهُ')} est مَفْعُولٌ بِهِ. Quelle est la suite ?`,'الْهَاءُ فِي «أَنْزَلْنَاهُ» مَفْعُولٌ بِهِ. أَكْمِلْ:',
    [['فِي مَحَلِّ نَصْبٍ، مَبْنِيٌّ عَلَى الضَّمِّ.','',''],['مَرْفُوعٌ، وَعَلَامَةُ رَفْعِهِ الضَّمَّةُ.','',''],['فِي مَحَلِّ رَفْعٍ، مَبْنِيٌّ عَلَى الضَّمِّ.','','']],'Sa ḍamma n’indique pas un رَفْعٌ : un pronom est figé. Complément du verbe, il est en position de نَصْبٌ.','الضَّمِيرُ مَبْنِيٌّ، وَضَمَّتُهُ لَيْسَتْ عَلَامَةَ رَفْعٍ.'),
  S6('1:2',`Quel est le premier pilier pour un <b>nom</b>, comme ${w6('الْحَمْدُ')} ?`,'مَا الرُّكْنُ الْأَوَّلُ فِي إِعْرَابِ الِاسْمِ؟',
    [['مَوْقِعُهُ مِنَ الْجُمْلَةِ','son rôle dans la phrase',''],['حَرَكَةُ بِنَائِهِ','la voyelle sur laquelle il est figé',''],['نَوْعُهُ: مَاضٍ أَوْ أَمْرٌ','passé ou impératif','']],'Rôle, état, signe : ici مُبْتَدَأٌ، مَرْفُوعٌ، وَعَلَامَةُ رَفْعِهِ الضَّمَّةُ.','الْمَوْقِعُ، ثُمَّ الْحُكْمُ، ثُمَّ الْعَلَامَةُ.'),
  S6('97:1',`Quel pilier est <b>le même</b> pour ${w6('فِي')} et pour tous les mots avant la ligne ?`,'أَيُّ رُكْنٍ لَا يَتَغَيَّرُ قَبْلَ الْخَطِّ؟',
    [['لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ','aucune place',''],['مَبْنِيٌّ عَلَى الْفَتْحِ','figé sur la fatḥa',''],['حَرْفٌ','particule','']],'Le type et la voyelle changent selon le mot, pas la fin de la formule.','يُقَالُ لِكُلِّ مَا قَبْلَ الْخَطِّ.')
];
L6.ui.quiz = newQuiz(L6.Q.length);

/* ---------- 6. Fiche ---------- */
L6.renderFiche = () => `
  <p class="kicker">${T('Étape 6 · La fiche','الْخُطْوَةُ ٦ · الْخُلَاصَةُ')}</p>
  <h1>${T('À retenir','خُلَاصَةُ الدَّرْسِ')}</h1>
  ${LINE(['حَرْفٌ','مَاضٍ','أَمْرٌ'],[['مُضَارِعٌ','mur'],['اسْمٌ','mur']])}
  <div class="tbl-wrap" style="margin-top:12px"><table>
    <thead><tr><th>${T('Le mot','الْكَلِمَةُ')}</th><th>${T('Sa formule','صِيغَةُ الْإِعْرَابِ')}</th><th>${T('Dans le Coran','مِنَ الْقُرْآنِ')}</th></tr></thead>
    <tbody>
      ${[['oth','قَبْلَ الْخَطِّ','النَّوْعُ، مَبْنِيٌّ عَلَى …، لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ',['قَدْ أَفْلَحَ','23:1']],
         ['mur','مُعْرَبٌ مَرْفُوعٌ','… مَرْفُوعٌ، وَعَلَامَةُ رَفْعِهِ الضَّمَّةُ',['الْحَمْدُ لِلَّهِ','1:2']],
         ['mur','مُعْرَبٌ مَنْصُوبٌ','… مَنْصُوبٌ، وَعَلَامَةُ نَصْبِهِ الْفَتْحَةُ',['فَلْيَعْبُدُوا رَبَّ','106:3']],
         ['mur','مُعْرَبٌ مَجْرُورٌ','… مَجْرُورٌ، وَعَلَامَةُ جَرِّهِ الْكَسْرَةُ',['لَيْلَةِ الْقَدْرِ','97:1']],
         ['mur','مُعْرَبٌ مَجْزُومٌ','فِعْلٌ مُضَارِعٌ، مَجْزُومٌ، وَعَلَامَةُ جَزْمِهِ السُّكُونُ',['لَمْ يَلِدْ','112:3']],
         ['mab','مَبْنِيٌّ لَهُ حُكْمٌ','… فِي مَحَلِّ رَفْعٍ (نَصْبٍ، جَرٍّ، جَزْمٍ)، مَبْنِيٌّ عَلَى …',['أَرَأَيْتَ الَّذِي','107:1']]]
        .map(r=>`<tr class="${r[0]}"><td class="fam">${ar(r[1])}</td><td>${ar(r[2])}</td><td>${ar(r[3][0])}<small>${AN(r[3][1])}</small></td></tr>`).join('')}
    </tbody>
  </table></div>
  <div class="note">${T(`Dans ces formules, le signe habituel peut être remplacé par un signe dérivé : ${ar('وَعَلَامَةُ رَفْعِهِ الْوَاوُ')}, ${ar('ثُبُوتُ النُّونِ')}… Piège : pour un mot figé dis ${ar('الْفَتْحُ')}, pour un signe d’état dis ${ar('الْفَتْحَةُ')}.`,
                         'وَقَدْ تَنُوبُ عَنِ الْعَلَامَةِ الْأَصْلِيَّةِ عَلَامَةٌ فَرْعِيَّةٌ. وَلَا تَخْلِطْ بَيْنَ «الْفَتْحِ» لِلْمَبْنِيِّ وَ«الْفَتْحَةِ» لِلْمُعْرَبِ.')}</div>
  <div class="memo"><b>${T('La méthode en une phrase','الطَّرِيقَةُ فِي سَطْرٍ')}</b>
    ${T('Place le mot avant ou après la ligne, puis dis ses trois piliers : type, fin figée, aucune place ; ou bien rôle, état, signe.',
        'ضَعِ الْكَلِمَةَ قَبْلَ الْخَطِّ أَوْ بَعْدَهُ، ثُمَّ اذْكُرْ أَرْكَانَهَا الثَّلَاثَةَ.')}
  </div>
  ${finishBlock(L6)}
  ${nextBlock(6)}`;

registerLesson(L6);
})();
