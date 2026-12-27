# Sources et versets vérifiés

- Texte coranique : [Tanzil](https://tanzil.net), édition « quran-simple », via l'API
  `https://api.alquran.cloud/v1/ayah/S:V/quran-simple`.
- Nature et fonction des mots : [Quranic Arabic Corpus](https://corpus.quran.com)
  (`wordbyword.jsp?chapter=S&verse=V` : nature, cas, mode, pronoms ; `grammar.jsp?chapter=S&verse=V` : rôles des mots notables, en arabe).
- Autres analyses d'un mot : cinq livres d'iʿrâb réunis sur `https://quranpedia.net/e3rab/<sourate>/<verset>`.
- Traductions françaises : rédigées pour l'app, marquées « sens approché ».

## Versets déjà vérifiés et utilisés (leçons 1-2)

1:2 · 1:5 · 1:6 · 1:7 · 2:2 · 2:35 · 2:97 · 2:185 · 5:24 · 11:44 · 12:31 · 12:99 · 19:16 · 19:26 ·
20:25 · 48:29 · 53:49 · 73:15 · 73:16 · 81:1 · 81:2 · 81:3 · 82:1 · 94:1 · 96:1 · 96:4 · 96:5 ·
97:1 · 97:3 · 103:1 · 103:2 · 103:3 · 105:1 · 108:1 · 108:2 · 110:1 · 112:1 · 112:3 · 113:1

Sourates complètes relevées : 1, 94, 97, 103, 108, 110, 112, 113 ; début de 81 (v. 1-6), 96 (v. 1-5), 105 (v. 1-2).

## Leçons 3-4
Versets ajoutés : 2:71 · 2:216 · 2:228 · 9:36 · 12:4 · 16:125 · 17:23 · 22:77 · 23:36 · 28:27 · 74:30 · 82:8 · 90:5 ·
99:7 · 102:3 · 104:4 · 106:3 · 107:1 · 112:4. Texte contrôlé par `tools/check_coran.py`.

## Vérification des leçons 5 à 15 (27/12/2026)
**Comparé** : les 149 passages de l'étape 4, mot par mot, avec `wordbyword.jsp` (pages lues par l'outil WebFetch, qui les résume : une valeur isolée peut être mal lue) ;
les rôles discutables, avec `grammar.jsp` ; les mots discutés de la leçon 15, avec les livres d'iʿrâb.
**Relu sans comparaison systématique au Corpus** : cartes, écrans du prof, ateliers, fiches, et les versets cités seulement dans les exercices.
**Corrigé** : 19:33 (leçon 8), les deux `وَيَوْمَ` sont مَعْطُوفٌ sur le premier `يَوْمَ`, plus ظَرْفُ زَمَانٍ ; leçon 15, voir plus bas.
**Écarts avec le Corpus, laissés tels quels** :
- étiquettes contraires à la fin écrite, ou au rôle, du mot : 28:10 `مُوسَىٰ`, 36:26 `قَوْمِي`, 14:35 `رَبِّ` dits au رَفْعٌ ; 54:41 `فِرْعَوْنَ` dit au نَصْبٌ ; 9:71 `الْمُؤْمِنَاتُ` dit au جَرٌّ ; 35:28 `يَخْشَى` dit au نَصْبٌ ; 79:32, verbe dit مُضَارِعٌ ;
- pluriels en ـَات au نَصْبٌ par kasra, classés au جَرٌّ d'après leur forme (9:72, 11:114) ;
- classement différent : 19:31 `مَا` et 86:5 `مِمَّ` dits relatifs (l'app : particule, interrogatif) ; `مَعَ` préposition en 94:6, nom de lieu en 74:45 et 28:88 ; `رَحِيم` adjectif en 2:173 et 4:96 (l'app : second خَبَرٌ) ; 17:100 `إِذًا` ; le nom de `لَا` (2:256, 3:160) dit au نَصْبٌ (l'app : figé sur la fatḥa, à une place de نَصْبٌ).

## Leçon 5
Versets ajoutés : 2:24 · 2:120 · 2:125 · 2:127 · 4:26 · 7:178 · 9:18 · 9:71 · 9:72 · 12:8 · 17:9 · 18:14 · 18:33 · 19:5 · 19:41 · 19:90 · 20:108 · 23:1 · 28:23 · 28:88 · 29:44 · 30:41 · 33:37 · 48:18 · 48:24 · 55:46 · 59:2 · 64:11 · 67:5 · 68:14 · 75:26 · 81:20 · 82:12 · 84:11 · 87:10 · 89:29 · 89:30 · 90:8 · 90:10 · 92:15 · 93:4 · 96:6 · 96:11 · 96:14 · 105:2 · 107:6 · 107:7 · 109:1 · 111:1 · 113:4.
Texte contrôlé par `tools/check_coran.py`.

## Leçon 6
Versets ajoutés : 33:32 · 114:1.

## Leçon 7
Versets ajoutés : 2:124 · 2:251 · 4:28 · 5:23 · 12:16 · 12:36 · 12:94 · 30:4 · 35:28 · 54:1 · 63:1 · 78:40 · 87:14 · 90:4 ·
93:3 · 93:5 · 96:5 · 98:4 · 99:2 · 99:3 · 110:2.
12:36 : `السِّجْنَ` n'est pas analysé dans l'app (complément du verbe ou de lieu, avis partagés) ; seul le sujet `فَتَيَانِ` est demandé.

## Leçon 8
Versets ajoutés : 2:183 · 2:210 · 3:3 · 3:65 · 3:90 · 3:169 · 4:48 · 6:14 · 7:204 · 8:2 · 8:31 · 8:38 · 9:111 · 13:35 · 16:20 · 16:98 ·
16:112 · 19:33 · 21:23 · 21:37 · 22:73 · 26:90 · 28:44 · 28:59 · 28:78 · 30:2 · 39:12 · 39:71 · 42:25 · 54:11 · 55:41 · 69:14 ·
81:9 · 86:5 · 86:9 · 88:17 · 88:18 · 96:2 · 98:5 · 99:1 · 100:9 · 100:10.
Atelier : chaque passage actif est relié à un passage passif du même verbe, tous deux cités tels quels.
81:1 et 81:8 (nom entre `إِذَا` et un verbe passif) sont évités ici : l'analyse de ce nom est discutée.

## Leçon 9
Versets ajoutés : 2:25 · 2:115 · 2:173 · 2:218 · 2:229 · 2:257 · 3:18 · 3:136 · 3:185 · 4:96 · 4:121 · 6:59 · 8:42 · 8:66 · 8:73 · 12:90 · 18:36 · 18:46 · 24:35 · 24:45 · 30:11 · 33:6 · 36:38 · 36:63 · 39:23 · 39:67 · 49:10 · 51:22 · 55:5 · 55:6 · 57:4 · 82:19 · 85:20 · 87:17 · 88:12 · 88:13 · 107:2 · 109:6 · 112:2.
Choix d'analyse, à montrer au professeur qui relira :
- la quasi-phrase est dite elle-même `خَبَرٌ`, en position de رَفْعٌ, comme dans le livre (sans mot sous-entendu) ;
- `ذَٰلِكَ` est figé sur le sukûn (ذَا seul), `أُولَٰئِكَ` sur la kasra (أُولَاءِ seul) ;
- 9:71, 8:73, 2:257, 4:121, 3:136 : le second nom est un second مُبْتَدَأٌ, et la petite phrase est le خَبَرٌ.
112:1 et 2:2 sont évités ici : leur analyse est discutée.

## Leçon 10
Versets ajoutés : 2:143 · 2:187 · 2:213 · 2:284 · 3:36 · 3:103 · 3:113 · 4:17 · 4:94 · 4:135 · 5:1 · 5:96 · 8:54 · 9:119 · 11:118 · 12:85 · 16:58 · 16:71 · 16:97 · 16:113 · 18:79 · 18:80 · 18:82 · 19:4 · 19:28 · 19:31 · 19:55 · 20:91 · 21:69 · 25:64 · 26:4 · 26:71 · 28:10 · 30:47 · 33:27 · 39:60 · 39:66 · 42:53 · 56:7 · 61:14 · 67:30 · 73:14 · 74:45 · 78:3 · 78:19 · 78:20 · 78:21 · 88:6 · 95:8 · 101:4 · 101:5 · 110:3.
Atelier : chaque phrase nominale est reliée à un autre verset où un verbe de la famille est entré, tous deux cités tels quels.
Choix d'analyse, à montrer au professeur qui relira :
- le verbe est dit `نَاقِصٌ` (terme absent de ce chapitre du livre) ; son nom et son خَبَرٌ sont rapportés au verbe au passé (« اسْمُ زَالَ » pour `يَزَالُونَ`) ;
- l'app dit que `أَضْحَى`, `أَمْسَى`, `صَارَ` et `مَا انْفَكَّ` ne sont pas employés ainsi dans le Coran : `تُمْسُونَ` (30:17) et `تَصِيرُ` (42:53) sont pris comme تَامَّةٌ, `مُنْفَكِّينَ` (98:1) n'est pas un verbe ;
- 25:64 : `يَبِيتُونَ` est pris comme نَاقِصٌ, `سُجَّدًا` étant son خَبَرٌ ;
- 95:8 : `بِـ` est زَائِدَةٌ لِلتَّوْكِيدِ, `أَحْكَمِ` est مَجْرُورٌ لَفْظًا مَنْصُوبٌ مَحَلًّا ;
- 112:4 : `كُفُوًا` est le خَبَرٌ placé devant, `أَحَدٌ` le nom ; `لَهُ` se rattache à `كُفُوًا` ;
- 30:47 : `حَقًّا` est le خَبَرٌ placé devant, `نَصْرُ` le nom.

## Leçon 11
Versets ajoutés : 2:32 · 2:102 · 2:197 · 2:235 · 2:254 · 2:256 · 3:160 · 4:101 · 4:145 · 5:81 · 5:103 · 6:27 · 6:37 · 8:17 · 8:46 · 9:40 · 10:62 · 11:75 · 11:114 · 12:92 · 19:38 · 20:15 · 21:30 · 21:94 · 22:2 · 26:50 · 31:7 · 36:26 · 36:40 · 37:47 · 37:49 · 39:30 · 42:17 · 47:19 · 51:15 · 52:23 · 54:7 · 54:46 · 57:16 · 60:10 · 63:4 · 69:7 · 78:17 · 78:31 · 80:3 · 82:13 · 82:14 · 83:18 · 85:12 · 88:25 · 89:14 · 89:24 · 94:6 · 96:3 · 98:7 · 99:5 · 100:6 · 100:8 · 104:3 · 104:8.
Atelier : chaque phrase nominale est reliée à un autre passage où une particule de la famille est entrée, tous deux cités tels quels.
Hors Coran, un seul exemple, signalé comme tel : « سَافَرَ بِلَا زَادٍ » (لَا après une préposition).
Choix d'analyse, à montrer au professeur qui relira :
- le nom de `لَا` النَّافِيَةُ لِلْجِنْسِ est dit مَبْنِيٌّ عَلَى الْفَتْحِ فِي مَحَلِّ نَصْبٍ ; le livre dit seulement qu'il ne prend pas de tanwîn ;
- la répétition de `لَا` permet de ne pas la faire agir, sans l'imposer (2:197 comparé à 52:23) : nuance ajoutée au livre ;
- 47:19 : le خَبَرٌ sous-entendu de `لَا إِلَٰهَ` est « حَقٌّ » ; le nom après `إِلَّا` n'est pas analysé (leçon 20) ;
- 94:6, 78:31, 88:25, 31:7 : la quasi-phrase placée devant est le خَبَرٌ ;
- 5:81 : `مِنْهُمْ` est un نَعْتٌ de `كَثِيرًا` ;
- 36:26 : `يَا` est une particule d'éveil (تَنْبِيهٌ), pas un appel ;
- 42:17 : `لَعَلَّ` est rangée sous التَّوَقُّعُ, 80:3 sous التَّرَجِّي ;
- `إِنَّا` vient de « إِنَّنَا », un ن étant tombé ; `إِنَّمَا` et `لَٰكِنْ` sans chadda n'agissent pas (complément au livre).

## Leçon 12
Versets ajoutés : 2:60 · 2:126 · 2:128 · 2:133 · 2:273 · 4:110 · 4:125 · 5:13 · 6:1 · 6:6 · 6:76 · 10:5 · 14:35 · 17:12 · 17:101 · 18:18 · 21:32 · 21:72 · 24:11 · 24:15 · 24:39 · 25:23 · 25:45 · 27:44 · 27:88 · 29:41 · 37:69 · 38:62 · 58:16 · 59:14 · 68:35 · 70:6 · 70:7 · 71:16 · 71:19 · 73:9 · 73:18 · 75:28 · 76:19 · 78:6 · 78:9 · 78:10 · 78:11 · 105:5.
Atelier : chaque phrase nominale est reliée à un passage où un verbe de la famille est entré, tous deux cités tels quels.
Hors Coran, trois exemples, signalés comme tels : `خَالَ`, `صَيَّرَ`, `تَخِذَ` (absents du texte Tanzil avec ce sens).
Choix d'analyse, à montrer au professeur qui relira :
- `وَجَدَ` (4:110) est ajouté à la liste du livre, avec le sens de `أَلْفَى` ; `رَحِيمًا` n'est pas analysé ;
- `عَدَّ` est rangé avec `عَلِمَ`, comme dans le livre ; en 38:62 d'autres le rangent avec `ظَنَّ`, donc aucune question ne porte sur son sens ;
- 70:6 : `يَرَوْنَهُ` est pris au sens de `ظَنَّ`, 70:7 : `نَرَاهُ` au sens de `عَلِمَ` ;
- `أَنَّ` et sa suite tiennent lieu des deux compléments (75:28, 104:3) : complément au livre ; en 75:28 `ظَنَّ` vaut « être sûr » ;
- le test « enlève le verbe » et les emplois à un seul complément (6:1, 6:76, 29:41, 2:60) sont ajoutés ;
- 68:35, 105:5, 38:62 : la quasi-phrase est dite elle-même second complément, en position de نَصْبٌ ;
- 6:6 : la phrase `تَجْرِي` est le second complément ; 21:72 : `كُلًّا` est le premier complément placé devant ;
- 21:32 : `مَحْفُوظًا` est un نَعْتٌ de `سَقْفًا` ; 14:35 : `الْبَلَدَ` est dit بَدَلٌ de `هَٰذَا`.

## Leçon 13
Versets ajoutés : 2:87 · 3:32 · 3:134 · 4:78 · 6:41 · 9:32 · 11:10 · 12:17 · 12:19 · 12:65 · 12:69 · 16:36 · 17:26 · 17:44 · 17:81 · 26:45 · 26:78 · 26:106 · 27:16 · 35:12 · 36:52 · 54:41 · 55:19 · 59:21 · 67:2 · 74:4 · 74:5 · 74:31 · 76:8 · 93:9 · 94:4 · 104:2 · 105:3 · 106:4 · 109:2.
Atelier 2 : chaque mot au رَفْعٌ est relié à un autre passage où il est complément, tous deux cités tels quels. Aucun exemple hors Coran.
Choix d'analyse, à montrer au professeur qui relira :
- la place du complément, le repère du pronom `نَا` (sukûn ou fatḥa avant) et les « sosies » sont ajoutés au livre ;
- 12:16 : `أَبَاهُمْ` est dit مَفْعُولٌ بِهِ de `جَاءُوا`, comme `آلَ` en 54:41 ; `عِشَاءً` est ظَرْفُ زَمَانٍ ;
- 39:66 : le nom d'Allah est مَفْعُولٌ بِهِ placé devant ; la formule de respect « مَنْصُوبٌ عَلَى التَّعْظِيمِ » est signalée ;
- 6:41, 1:5 : `إِيَّاهُ` et `إِيَّاكَ` sont pris en entier comme pronoms figés (d'autres séparent `إِيَّا` de la lettre qui suit) ;
- 11:114 : `يُذْهِبْنَ` est dit فِي مَحَلِّ رَفْعٍ, figé sur le sukûn ;
- 109:2 : `مَا` est pris comme relatif, avec un pronom sous-entendu (تَعْبُدُونَهُ) ;
- 59:21 : `الْقُرْآنَ` est dit بَدَلٌ de `هَٰذَا` ; 90:4, 54:41 : le `لَـ` de `لَقَدْ` répond à un serment sous-entendu ;
- 17:26 : `ذَا` et `حَقَّهُ` sont les deux compléments de `آتِ`.

## Leçon 14
Versets ajoutés : 2:48 · 2:186 · 2:233 · 3:37 · 3:39 · 5:3 · 7:130 · 8:63 · 10:92 · 12:12 · 12:42 · 12:51 · 14:26 · 17:1 · 18:19 · 19:68 · 20:69 · 24:37 · 26:18 · 37:21 · 50:39 · 59:18 · 62:9 · 71:5 · 76:25 · 76:27 · 78:12 · 79:30 · 81:26 · 84:10 · 86:7.
Atelier 2 : le même mot dans deux passages, une fois ظَرْفٌ, une fois non, tous deux cités tels quels. Hors Coran, seulement des mots isolés (`صَبَاحًا`, `أَمْسِ`, `خَلْفَ`…) dans les deux grilles, sans phrase.
Choix d'analyse, à montrer au professeur qui relira :
- l'app dit « ظَرْفُ زَمَانٍ » ou « ظَرْفُ مَكَانٍ » dans les formules, et présente ces mots comme synonymes de « مَفْعُولٌ فِيهِ » ;
- les signes, la durée, le mot qui suit le ظَرْفٌ, `أَيْنَ`, `الْآنَ`, `إِذْ`, les lieux précis qui gardent `فِي` et les « sosies » sont ajoutés au livre ;
- 48:18 : `إِذْ` est rattaché à `رَضِيَ`, `تَحْتَ` à `يُبَايِعُونَكَ` ;
- 110:1, 2:186 : `إِذَا` est ظَرْفُ زَمَانٍ, figé sur le sukûn ; son sens de condition n'est pas abordé ;
- 81:26 : `أَيْنَ` est ظَرْفُ مَكَانٍ, figé sur la fatḥa (d'autres sous-entendent `إِلَى`) ;
- 2:48, 24:37, 76:27 : `يَوْمًا` est مَفْعُولٌ بِهِ ; 78:10 : `اللَّيْلَ` est le premier complément de `جَعَلَ` ;
- 71:5 : `نَهَارًا` est dit مَعْطُوفٌ, pas ظَرْفٌ ; 8:63, 49:10 : `بَيْنَ` est ظَرْفُ مَكَانٍ au sens figuré ;
- 26:18 : `سِنِينَ` est ظَرْفُ زَمَانٍ, avec le ي (مُلْحَقٌ بِجَمْعِ الْمُذَكَّرِ السَّالِمِ) ; 12:42 : le ظَرْفٌ est `بِضْعَ` ;
- 2:35 : `رَغَدًا` n'est pas analysé (avis partagés).

## Leçon 15
Versets ajoutés : 2:19 · 2:74 · 2:109 · 2:207 · 2:243 · 2:264 · 2:265 · 2:272 · 3:7 · 3:8 · 3:19 · 4:38 · 4:114 · 4:160 · 4:164 · 6:146 · 6:151 · 8:25 · 9:82 · 9:92 · 10:90 · 13:22 · 17:31 · 17:59 · 17:100 · 21:35 · 21:107 · 32:16 · 33:19 · 35:34 · 40:39 · 76:9 · 79:33.
Atelier 2 : le même mot dans deux passages, une fois مَفْعُولٌ لَهُ, une fois non, tous deux cités tels quels. Hors Coran, seulement les neuf noms isolés de la grille, sans phrase.
Choix d'analyse, à montrer au professeur qui relira :
- le nom `مَفْعُولٌ لِأَجْلِهِ`, le partage motif / but (دَافِعٌ / غَايَةٌ), le مَصْدَرٌ, le tanwîn, la préposition et les « sosies » sont ajoutés au livre ;
- mots à plusieurs analyses (livres d'iʿrâb lus le 27/12/2026) ; l'app garde مَفْعُولٌ لَهُ et signale l'autre avis (`AUTRE` dans le fichier, un écran du prof, la fiche) :
  - حَالٌ ou مَفْعُولٌ مُطْلَقٌ aussi : 32:16 `خَوْفًا`, 21:35 `فِتْنَةً`, 9:92 `حَزَنًا` ;
  - حَالٌ aussi : 21:107 `رَحْمَةً`, 10:90 `بَغْيًا`, 2:264 `رِئَاءَ`, 17:59 `تَخْوِيفًا` ;
  - مَفْعُولٌ مُطْلَقٌ aussi : 9:82 `جَزَاءً`, 79:33 `مَتَاعًا` (premier choix de محمود صافي) ;
  - 4:38 `رِئَاءَ` : avis partagés, حَالٌ d'abord chez صافي et الخراط ; gardé avec cet avertissement, mais plus dans l'atelier ni les exercices ;
  - 27:14 `ظُلْمًا` : retiré (remplacé par 3:19 et 6:146), la plupart y voient d'abord un حَالٌ ;
  - 13:22 `ابْتِغَاءَ` et 17:100 `خَشْيَةَ` : حَالٌ n'est qu'un avis secondaire, non signalé à l'élève ;
- le partage motif / but est une lecture du sens, sans effet sur l’analyse ;
- 2:265 : `تَثْبِيتًا` est dit مَعْطُوفٌ sur `ابْتِغَاءَ` ; 32:16 : `طَمَعًا` sur `خَوْفًا` ;
- 2:19 : `مِنَ الصَّوَاعِقِ` est compris comme une cause ; 17:59 : le `بِـ` de `بِالْآيَاتِ` est traité comme une préposition ordinaire ;
- 76:9 : `إِنَّمَا` est analysé comme un seul mot ; 79:33 : l'action est cherchée dans les versets 79:30 à 79:32.

## Leçon 16
Versets ajoutés : 10:71 · 12:14 · 34:10 · 59:9 · 67:2 (autre passage) · 73:11 · 75:9 · 78:38 · 92:1 · 93:1 · 95:1. Texte contrôlé par `tools/check_coran.py`.
Les 12 passages de l'étape 4 ont été comparés au Quranic Arabic Corpus le 27/12/2026 (pages lues avec l'outil WebFetch, qui y accède alors que `curl` est bloqué).
Écarts avec le Corpus : `مَعَ` y est une préposition (2:43), l'app dit ظَرْفُ مَكَانٍ et signale l'autre avis ; en 59:9, 34:10 et 73:11 il lit وَاوُ الْعَطْفِ,
en 10:71 وَاوُ الْمَعِيَّةِ ; il donne `تَبَوَّءُوا` (59:9) comme un impératif, l'app comme un verbe au passé.
Hors Coran : les exemples de la règle sont des phrases d'école écrites pour l'app (pas celles du livre), marquées « Hors Coran » à l'écran, car chaque verset cité pour ce chapitre a plusieurs analyses.
Choix d'analyse, à montrer au professeur qui relira :
- 10:71, 59:9, 34:10, 73:11 : مَفْعُولٌ مَعَهُ, avec l'autre lecture donnée à l'élève à chaque fois ; les questions sur ces versets ne demandent jamais de trancher ;
- les autres `وَ`, la paire `الْجَيْشُ` / `الْجَيْشَ`, les signes et la comparaison avec `مَعَ` sont ajoutés au livre ;
- « بِلَا قَصْدٍ » (seconde sorte du livre) est illustré par un nourrisson et des animaux ;
- 20:42 : `أَنْتَ` est تَوْكِيدٌ du sujet caché, `أَخُو` est مَعْطُوفٌ sur ce sujet ;
- 4:43, 12:14 : la phrase après `وَ` est حَالٌ ; 95:1 : le premier `وَ` jure, le second relie.

## Leçon 17
Versets ajoutés : 2:45 · 2:250 · 3:120 · 4:102 · 4:129 · 5:119 · 11:102 · 17:106 · 17:111 · 25:2 · 25:52 · 29:45 · 33:33 · 33:41 · 33:56 · 33:71 · 48:1 · 52:10 · 54:42 · 56:4 · 56:5 · 67:4 · 69:13 · 70:5 · 71:7 · 71:9 · 71:17 · 73:4 · 73:10 · 76:23 · 78:27 · 78:28 · 80:25 · 80:26 · 84:8 · 86:15 · 89:19. Texte contrôlé par `tools/check_coran.py`.
Les 15 passages de l'étape 4 ont été comparés au Quranic Arabic Corpus le 27/12/2026 (nature et cas, pages lues avec WebFetch) ; aucun écart sur les cas.
Livres d'iʿrâb (`quranpedia.net/e3rab/<sourate en lettres latines>/<verset>`, par exemple `al-mulk/4`) lus pour 4:102, 4:129, 11:102, 17:1, 24:4, 39:1, 48:18, 54:42, 67:4, 71:17, 84:8, 89:20.
Les autres versets des ateliers et des exercices n'ont pas été comparés un par un.
Hors Coran : une phrase d'école, `سَجَدْتُ سَجْدَتَيْنِ`, et des verbes isolés avec leurs participes (atelier 1).
Choix d'analyse, à montrer au professeur qui relira :
- les moules du مَصْدَرٌ, les indices de chaque service (seul, décrit ou complété, compté), le ـَة de « une fois », les remplaçants, le verbe absent et les « sosies » sont ajoutés au livre ;
- 67:4 `كَرَّتَيْنِ`, 71:17 `نَبَاتًا`, 4:129 `كُلَّ` : dits مَفْعُولٌ مُطْلَقٌ dans la formule, avec la mention نَائِبٌ عَنِ الْمَفْعُولِ الْمُطْلَقِ (terme de صافي et الخراط) ; le duel de 67:4 est aussi compris comme « encore et encore » ;
- 30:17 `سُبْحَانَ` : مَفْعُولٌ مُطْلَقٌ d'un verbe sous-entendu, d'après les livres lus pour 17:1 ;
- 9:82 `جَزَاءً` : les deux analyses de la leçon 15 sont reprises et expliquées ;
- 99:1 `زِلْزَالَهَا` : aucune question sur son service (renforcement ou sorte) ;
- 89:20 `حُبًّا` et 39:1 `تَنْزِيلُ` écartés : le premier est un اسْمُ مَصْدَرٍ, le second a deux analyses ; 24:4 n'est pas repris ;
- 69:14, 4:102 : `وَاحِدَةً` est un نَعْتٌ, et le service retenu est le nombre ;
- 48:18 : `فَتْحًا` est second complément de `أَثَابَ` ; 11:102 : `أَخْذُ` est مُبْتَدَأٌ placé après son خَبَرٌ.

## Leçon 18
Versets ajoutés : 2:36 · 2:238 · 3:96 · 3:191 · 4:76 · 4:142 · 6:126 · 7:150 · 11:48 · 12:100 · 14:33 · 15:46 · 19:52 · 20:86 · 21:16 · 21:87 · 25:48 · 27:10 · 27:19 · 28:18 · 28:21 · 28:79 · 33:45 · 36:20 · 36:61 · 39:68 · 40:28 · 50:9 · 62:11 · 66:6 · 68:30 · 78:18 · 80:8 · 80:9 · 83:31 · 84:9 · 84:13 · 89:28 · 99:6 · 111:5. Texte contrôlé par `tools/check_coran.py`.
Consultés le 27/12/2026 avec WebFetch, qui résume les pages :
- commentaire d'iʿrâb du Quranic Arabic Corpus (`grammar.jsp`), le mot étudié y est nommé, en accord avec l'app : 2:36, 2:238, 3:96, 3:191, 4:28, 4:43, 4:142, 6:126, 11:48, 12:16, 12:100, 14:33, 15:46, 19:52, 20:86, 21:16, 27:10, 27:19, 28:79, 33:45, 36:20, 62:11, 66:6, 68:30, 78:18, 80:8, 80:9, 83:31, 84:9, 89:28, 99:6, 111:5 ;
- `wordbyword.jsp`, nature et cas seulement : 2:126, 3:39 (وَاوُ الْحَالِ), 4:76, 25:48, 50:9 ;
- livres d'iʿrâb de quranpedia.net, rôle du mot écrit en toutes lettres : 1:6, 2:126, 2:36, 3:39, 4:76, 6:126, 7:150, 18:36, 21:87, 25:48, 28:18, 28:21, 36:61, 40:28, 50:9, 84:13.
39:68 : `قِيَامٌ` premier خَبَرٌ, déduit (deux livres disent `يَنْظُرُونَ` « second خَبَرٌ »). 32:16 a été vu à la leçon 15.
Autres analyses trouvées dans ces livres :
- signalées à l'élève : 2:36, la phrase `بَعْضُكُمْ لِبَعْضٍ عَدُوٌّ` est aussi dite مُسْتَأْنَفَةٌ (العكبري, صافي) ; 3:39, `يُصَلِّي` est aussi dit حَالٌ (العكبري) ;
- non signalée, avis isolé : 84:13 `مَسْرُورًا`, que ابن النحاس dit خَبَرُ كَانَ, tout en admettant un حَالٌ qu'il juge peu probable.
Hors Coran : trois phrases d'école écrites pour l'app (atelier 1), pas celles du livre.
Choix d'analyse, à montrer au professeur qui relira :
- les signes du نَصْبٌ, le حَالٌ sans verbe de 6:126 (dit مُؤَكِّدَةٌ), les « sosies » (خَبَرُ كَانَ, second complément de ظَنَّ) et le nom d'action (32:16) sont ajoutés au livre ;
- la quasi-phrase est dite elle-même `حَالٌ` ou `نَعْتٌ`, comme dans le livre ; le Corpus la rattache à un mot sous-entendu (28:79, 15:46, 11:48, 111:5) ;
- 28:21 : `يَتَرَقَّبُ` est un second حَالٌ ; la citation s'arrête avant, pour n'avoir qu'une réponse ;
- 27:10 : `مُدْبِرًا` est dit حَالٌ مُؤَكِّدَةٌ par le Corpus ; l'app dit seulement حَالٌ ;
- 3:39 : le porteur est le pronom de `نَادَتْهُ` ; `يُصَلِّي` est un second خَبَرٌ ;
- 3:191 : `وَعَلَىٰ جُنُوبِهِمْ` est relié au premier حَالٌ ; le Corpus dit `قُعُودًا` nom verbal, l'app pluriel de `قَاعِد` ;
- 3:96 : le porteur de `مُبَارَكًا` est un pronom sous-entendu, celui de la Maison ;
- 32:16 `خَوْفًا` : مَفْعُولٌ لَهُ, حَالٌ ou مَفْعُولٌ مُطْلَقٌ, comme à la leçon 15.

## Leçon 19
Versets ajoutés : 2:165 · 2:259 · 2:261 · 3:41 · 3:91 · 4:4 · 4:69 · 5:12 · 5:50 · 5:95 · 7:142 · 7:155 · 11:77 · 12:46 · 18:31 · 18:34 · 18:74 · 18:103 · 20:98 · 25:24 · 27:15 · 29:14 · 33:70 · 38:23 · 40:7 · 41:15 · 41:33 · 46:15 · 54:12 · 58:4 · 69:32 · 73:6 · 79:27. Texte contrôlé par `tools/check_coran.py`.
Consultés le 27/12/2026 avec WebFetch, qui résume les pages ; le rôle du mot étudié y est écrit en toutes lettres, en accord avec l'app :
- commentaire d'iʿrâb du Quranic Arabic Corpus (`grammar.jsp`) : 2:165, 3:91, 5:12, 5:50, 5:95, 7:142, 7:155, 9:36, 18:31, 18:103, 25:24, 27:15, 33:70, 41:15, 41:33, 58:4, 67:2, 69:32, 73:6, 79:27 ;
- livres d'iʿrâb de quranpedia.net : 2:60, 2:259, 4:4, 4:69, 5:95, 6:76, 11:77, 12:4, 18:34, 18:103, 19:4, 20:98, 25:24, 29:14, 38:23, 40:7, 41:33, 46:15, 54:12, 73:6, 76:8, 79:27, 97:3, 99:7 ;
- `wordbyword.jsp`, nature et cas : 3:91, 4:4, 7:142, 9:36, 18:34, 38:23, 40:7, 99:7.
Non trouvés dans ces livres, analyse déduite de la règle : 2:261 et 12:46 (nom compté au جَرٌّ), 3:41, 18:74, 104:2 (complément du verbe).
Autres analyses trouvées, signalées à l'élève : 99:7 `خَيْرًا`, بَدَلٌ de `مِثْقَالَ` ; 19:4 `شَيْبًا`, مَصْدَرٌ (الأخفش) ou حَالٌ (cités par العكبري) ; 4:69 `رَفِيقًا`, حَالٌ ; 79:27 `السَّمَاءُ`, مُبْتَدَأٌ au خَبَرٌ sous-entendu.
Écartés parce que discutés : 12:30 `حُبًّا` (aussi حَالٌ), 18:109 `مَدَدًا` (un livre dit مَفْعُولٌ بِهِ), 20:114 `عِلْمًا` (second complément), 2:138 `صِبْغَةَ` (plusieurs analyses du premier mot).
Hors Coran : `عِنْدِي … كِتَابًا` (atelier 1) et `قَرَأْتُ خَمْسَ عَشْرَةَ صَفْحَةً` (une question), écrits pour l'app.
Choix d'analyse, à montrer au professeur qui relira :
- la règle des nombres, le mot déplacé (مُحَوَّلٌ) et les « sosies » sont ajoutés au livre ; les phrases « de sens simple » sont signalées comme des explications, pas des versets ;
- le nom compté au جَرٌّ (après 3 à 10, 100, 1000) est dit مُضَافٌ إِلَيْهِ ; l'app signale que certains livres disent « تَمْيِيزٌ au جَرٌّ » ;
- la comparaison (`أَكْثَرُ مِنْكَ مَالًا`) est rangée sous تَمْيِيزُ نِسْبَةٍ, comme l'exemple du livre ;
- 5:95 : `صِيَامًا` est rangé sous تَمْيِيزُ مُفْرَدٍ, car il précise `عَدْلُ` ;
- 2:259 : `مِائَةَ` est ظَرْفُ زَمَانٍ (le verbe étant compris comme « le laissa mort ») ;
- 40:7 : `عِلْمًا` est مَعْطُوفٌ sur `رَحْمَةً`.

## Leçon 20
Versets ajoutés : 2:9 · 2:34 · 2:83 · 2:246 · 2:249 · 3:144 · 4:66 · 5:99 · 7:83 · 11:101 · 18:22 · 24:6 · 33:39 · 34:17 · 36:29 · 43:67 · 46:35 · 51:36 · 52:43 · 53:28 · 55:60 · 73:2 · 74:39 · 83:12. Texte contrôlé par `tools/check_coran.py`.
Consultés le 27/12/2026 avec WebFetch, qui résume les pages ; rôle du mot étudié en accord avec l'app :
- commentaire d'iʿrâb du Quranic Arabic Corpus (`grammar.jsp`) : 2:246, 2:249, 3:144, 4:66, 5:99, 11:101, 12:31, 17:59, 18:22, 24:6, 29:14, 33:39, 47:19, 51:36, 52:43 (`غَيْرُ` نَعْتٌ), 73:2, 74:39, 83:12 ;
- livres d'iʿrâb de quranpedia.net : 2:9, 2:34, 2:83, 4:66, 5:99, 7:83, 9:40, 11:101, 18:22, 24:6, 29:14, 33:39, 34:17, 36:29, 43:67, 46:35, 47:19, 51:36, 53:28, 55:60, 73:2, 92:15, 95:6, 103:3 ;
- `wordbyword.jsp`, nature et cas seulement : 2:34, 3:7 (rôle de sujet déduit du رَفْعٌ).
Écart : 9:40 `إِلَّا` est étiqueté « restriction » et le verbe « منصوب » dans `wordbyword.jsp` ; un livre (إعراب القرآن, collectif) dit إِنْ شَرْطِيَّة + لَا et verbe مَجْزُومٌ, ابن النحاس dit « شرط », et le Corpus lui-même écrit « إن لا » pour 8:73. L'app suit les livres.
Autres analyses trouvées, signalées à l'élève : 2:34 (exception « coupée » ou non, العكبري) ; 24:6 `أَنْفُسُهُمْ`, aussi نَعْتٌ (العكبري) ; 33:39, بَدَلٌ (الخراط) ou مُسْتَثْنًى (صافي) ; 4:66, lecture d'Ibn ʿÂmir au نَصْبٌ (nommé par quran.com, page « qiraat » de 4:66).
Non signalée : 73:2, العكبري rattache l'exception à `نِصْفَهُ` (verset 3) ; les trois autres livres lus disent `قَلِيلًا` مُسْتَثْنًى.
Écartés parce que discutés ou non confirmés : 4:95 et 1:7 (`غَيْر`, plusieurs analyses), 3:135, 11:81, 4:157 et 19:62 (exception « coupée »), 26:77, 30:55.
Hors Coran : les phrases avec `الطُّلَّابُ`, `الضُّيُوفَ` et `الْجِيرَانِ`, écrites pour l'app, pas celles du livre. `عَدَا`, `خَلَا`, `حَاشَا` n'ont que ces exemples.
Choix d'analyse, à montrer au professeur qui relira :
- la question qui nie (`هَلْ`), l'exception « coupée », le `غَيْرُ` qui décrit et le sosie `إِنْ` + `لَا` sont ajoutés au livre ;
- dans le cas نَاقِصٌ, `إِلَّا` est dite أَدَاةُ حَصْرٍ ; le livre parle seulement d'exception incomplète ;
- dans le cas تَامٌّ مَنْفِيٌّ, plusieurs livres disent aussi `إِلَّا` « للحصر » ; l'app garde « outil d'exception » ;
- 47:19 : `اللَّهُ` est بَدَلٌ du pronom caché dans le خَبَرٌ sous-entendu ;
- 73:2 : `اللَّيْلَ` est ظَرْفُ زَمَانٍ.

## Leçon 21
Versets ajoutés : 2:40 · 2:201 · 3:43 · 3:64 · 3:110 · 5:59 · 10:10 · 11:45 · 11:46 · 11:76 · 12:11 · 12:29 · 12:39 · 18:86 · 18:94 · 19:7 · 20:19 · 20:92 · 20:95 · 21:51 · 21:62 · 26:116 · 33:13 · 34:13 · 36:30 · 38:26 · 39:53 · 40:36 · 43:77 · 55:33 · 65:10 · 71:28 · 82:6 · 89:27. Texte contrôlé par `tools/check_coran.py`.
Consultés le 27/12/2026 avec WebFetch, qui résume les pages :
- livres d'iʿrâb de quranpedia.net, rôle ou construction du mot appelé écrits en toutes lettres, en accord avec l'app : 2:35, 2:40, 2:201, 10:10, 11:44, 11:76, 12:11, 12:29, 12:39, 12:46, 18:94, 19:7, 19:28, 20:92, 20:95, 21:69, 26:116, 33:13, 33:32, 34:13, 36:30, 38:26, 39:53, 40:36, 43:77, 55:33, 65:10, 71:28, 82:6, 89:27 ; `يَا` de 78:40 dite للتنبيه ; `يُوسُفُ` sujet en 12:4, مُبْتَدَأٌ en 12:8 ;
- 20:19 : la page renvoie à 20:17, où `مُوسَى` est dit مَبْنِيٌّ عَلَى الضَّمِّ ;
- `wordbyword.jsp`, nature et cas seulement : 3:110 (`أَهْلُ` au رَفْعٌ, rôle de sujet déduit).
Pages lues sans le mot cherché, ou inaccessibles ; analyse déduite de la règle : 3:64 et 5:59 (`أَهْلَ`, comme en 33:13), 11:46 (`نُوحُ`, comme en 26:116), 11:45 (`نُوحٌ` sujet, comme en 11:42), 21:51 (`إِبْرَاهِيمَ` complément), 89:24 (comme 78:40).
Non comparés un par un : 3:43, 11:48, 14:35 (vu à la leçon 12), 18:86 (comme 18:94), 20:25, 21:62, 34:10 (vu à la leçon 16).
Écart : les étiquettes automatiques du Corpus et de quranpedia disent « مرفوع » pour l'appelé figé sur la ḍamma (20:92, 20:95, 20:19) ; l'app suit les livres, مَبْنِيٌّ عَلَى الضَّمِّ فِي مَحَلِّ نَصْبٍ.
Autres analyses, signalées à l'élève : 36:30 `حَسْرَةً`, شَبِيهٌ بِالْمُضَافِ (صافي, الخراط, collectif), نَكِرَةٌ (ابن النحاس), ou مَصْدَرٌ avec un appelé sous-entendu (العكبري) ; aucun exercice noté ne porte dessus. Le nom après `أَيُّهَا` : بَدَلٌ, عَطْفُ بَيَانٍ ou نَعْتٌ.
Écartés parce que discutés : 3:26 `مَالِكَ`, 12:101 `فَاطِرَ`, 17:3 `ذُرِّيَّةَ` (second appel ou autre rôle), 5:116 `عِيسَى ابْنَ مَرْيَمَ`.
Hors Coran : `مُعَلِّم`, `مُسَافِر`, `طَالِب`, `قَارِئ`, `سَائِق`, `حَارِس` et les mots de l'atelier 3, écrits pour l'app, pas les exemples du livre. Aucun verset clair trouvé pour l'appelé figé sur l'alif ou le و, ni pour la نَكِرَةٌ غَيْرُ مَقْصُودَةٍ.
Choix d'analyse, à montrer au professeur qui relira :
- le verbe « j'appelle » sous-entendu, les noms des sortes, les signes du نَصْبٌ, l'appel sans `يَا`, `اللَّهُمَّ`, `أَيُّهَا` et le sosie `يَا لَيْتَ` sont ajoutés au livre ;
- l'app dit que `يَا` est la particule que l'élève lira dans le Coran ; la lecture `أَمَنْ` de 39:9, où certains voient une هَمْزَةُ نِدَاءٍ, n'est pas abordée ;
- `رَبِّ`, `عِبَادِيَ` : نَصْبٌ par une fatḥa supposée, devant le ي de « mon », écrit ou tombé ;
- `بَنِي`, `أُولِي` : مُلْحَقٌ بِجَمْعِ الْمُذَكَّرِ السَّالِمِ.

## Leçon 22
Versets ajoutés : 1:1 · 2:5 · 2:22 · 2:30 · 3:138 · 3:164 · 4:7 · 5:19 · 6:23 · 11:113 · 12:21 · 12:63 · 12:81 · 12:91 · 19:42 · 23:22 · 28:4 · 28:82 · 33:43 · 37:109 · 38:82 · 41:9 · 41:17 · 78:1 · 78:2 · 79:17 · 83:1 · 85:1 · 88:10 · 88:20 · 88:22 · 91:1 · 91:9 · 94:8 · 96:8 · 97:5 · 104:9 · 106:2 · 113:3 · 114:4. Texte contrôlé par `tools/check_coran.py`.
Consultés le 27/12/2026 avec WebFetch, qui résume les pages :
- livres d'iʿrâb de quranpedia.net, en accord avec l'app : 12:91 (serment, `اللَّهُ` sujet), 23:22 (`تُحْمَلُونَ` passif, `وَ` نَائِبُ فَاعِلٍ), 38:82 (`بِـ` du serment), 41:17 (`الْعَمَى` مَفْعُولٌ بِهِ), 55:46 (`لِمَنْ` خَبَرٌ placé en tête), 97:5, 105:5, 106:4 ;
- commentaire d'iʿrâb du Quranic Arabic Corpus (`grammar.jsp`) : 5:19 (`بَشِيرٍ` فَاعِلٌ, `مِنْ` زَائِدَةٌ), 88:22 (`بِـ` زَائِدَةٌ dans le خَبَرٌ de `لَيْسَ`) ;
- `wordbyword.jsp`, nature et cas : 2:2, 2:5, 2:30, 2:187, 3:96, 3:138, 6:23, 11:113, 12:21, 12:63, 12:81, 12:91, 17:1, 17:9, 19:42, 28:4, 28:82, 33:43, 37:109, 41:9, 41:17, 55:46, 78:1, 78:2, 79:17, 83:1, 85:1, 85:20, 88:10, 88:20, 91:1, 93:4, 95:1, 96:8, 100:6, 101:4, 101:5, 104:9, 106:2, 106:4, 111:5, 113:1, 113:3.
Non comparés un par un : 1:1, 1:2, 2:22, 2:284, 3:164 (même verbe qu'en 28:82), 4:7, 62:9, 84:9, 87:14 (vu à la leçon 7), 91:9 (même tour), 92:1, 94:8, 96:1, 97:1, 99:1, 114:1, 114:4, 18:82 (vu à la leçon 10).
Écarts : `wordbyword.jsp` étiquette `الْعَمَى` (41:17) « مجرور » et `الْأَقْصَى` (17:1) « مرفوع », deux mots en alif dont le cas ne s'entend pas ; l'app dit مَفْعُولٌ بِهِ (livre collectif) et نَعْتٌ مَجْرُورٌ de `الْمَسْجِدِ`.
Autres analyses, signalées à l'élève : 105:5 `كَـ`, nom et second complément (ابن النحاس, العكبري) ; 106:4 `الَّذِي`, نَعْتٌ ou بَدَلٌ. Non signalées : 97:5, `حَتَّى` rattaché à `سَلَامٌ` ou à `تَنَزَّلُ` (le جَرٌّ ne change pas) ; 106:4, sens de `مِنْ` (cause ou point de départ).
Écartés : 85:22 `مَحْفُوظٌ` (deux lectures), 114:6 `وَالنَّاسِ` (plusieurs analyses), 3:62 et 35:3 (`مِنْ` زَائِدَةٌ, rôles discutés), `حَتَّى` et `لِـ` devant un verbe (particules du جَرٌّ avec أَنْ sous-entendue pour beaucoup de livres : à voir à la leçon 28).
Hors Coran : toutes les phrases de l'atelier 1, celles de `رُبَّ`, `مُنْذُ`, `عَدَا`, et deux questions, écrites pour l'app, pas les exemples du livre. Le verset 23:22 est aussi cité par le livre.
Choix d'analyse, à montrer au professeur qui relira :
- le sens des particules, les signes du جَرٌّ, les mots figés, les sosies et la particule زَائِدَةٌ sont ajoutés au livre ;
- le `بِـ` de la basmala est une particule du جَرٌّ simple ; le verbe sous-entendu auquel elle se rattache n'est pas abordé ;
- `أُولَٰئِكَ` : figé sur la kasra, le `كَ` s'adressant à l'auditeur.

## Leçon 23
Versets ajoutés : 1:4 · 2:46 · 2:49 · 2:196 · 2:226 · 5:27 · 9:2 · 9:61 · 9:120 · 12:9 · 18:60 · 19:2 · 20:12 · 22:10 · 22:35 · 22:78 · 34:33 · 37:38 · 48:26 · 49:3 · 50:19 · 53:15 · 54:27 · 55:17 · 61:5 · 76:21 · 81:19 · 82:17 · 83:7 · 85:4 · 85:15 · 88:1 · 91:13 · 93:6 · 97:2 · 98:6 · 102:5 · 104:6 · 107:3 · 113:5. Texte contrôlé par `tools/check_coran.py`, qui lit maintenant aussi les questions « touche le mot » écrites `T23(…)`.
Consultés le 27/12/2026 avec WebFetch, qui résume les pages :
- livres d'iʿrâb de quranpedia.net : 1:4, 1:7, 2:46, 2:196, 2:226, 3:185, 5:27, 9:2, 9:120, 12:9, 12:39, 18:60, 19:2, 19:28, 22:10, 22:35, 22:78, 34:33, 37:38, 48:26, 53:15, 54:27, 55:17, 76:21, 81:19, 83:7, 85:4, 91:13, 93:3, 95:8, 97:3, 102:5, 102:7, 104:6, 105:1, 106:3, 111:1 ;
- `wordbyword.jsp` du Quranic Arabic Corpus, nature et cas : 2:40, 9:61, 20:12, 29:41, 50:19, 61:5, 88:1, 98:6, 107:3, 110:1, 110:2, 1:2, 2:49, 49:3, 82:17, 85:22, 93:6, 94:4, 96:2, 97:2, 99:2, 113:5, 114:4.
Non comparé : 85:15 (seulement `ذُو الْعَرْشِ`). 97:5 a été vu à la leçon 22. En 85:22, la question porte sur `لَوْحٍ` ; les deux lectures de `مَحْفُوظٍ` ne la touchent pas.
Sens de l'annexion : شرح ابن عقيل (règle pour choisir ; 2:226 et 34:33 pour `فِي`), شرح ابن الناظم (2:196, 2:226, 12:39, 34:33 pour `فِي`, avis de « certains savants »), et l'étude de عضيمة sur jamharah.net (76:21 pour `مِنْ`). Le sens `لِـ` de 91:13 est notre application de la règle d'Ibn ʿAqîl.
Écarts : le Corpus et le tableau de quranpedia étiquettent `الْمَشْرِقَيْنِ` (55:17) « مرفوع » ; les livres et la forme en ـَيْنِ donnent مُضَافٌ إِلَيْهِ مَجْرُورٌ. En 5:27, 9:2 et 2:46, la chute du ن vient de l'annexion (livre collectif) ; Ibn an-Naḥḥâs dit « par allègement » (2:46, 54:27).
Autres analyses, signalées à l'élève : `رَبِّ` et `مَالِكِ` (نَعْتٌ ou بَدَلٌ), `كَيْفَ` (105:1), `فِتْنَةً` (54:27), 19:2 (`ذِكْرُ`, `عَبْدَهُ`, `زَكَرِيَّا`), le sens `فِي`. Non signalées, car la question ne porte pas dessus : `عِلْمَ` (102:5, مَفْعُولٌ مُطْلَقٌ ou مَفْعُولٌ بِهِ), `مِلَّةَ` (22:78), `رَبُّ` (55:17), `نَارُ` (104:6).
Hors Coran : toutes les phrases de l'atelier 1 et trois questions, écrites pour l'app, pas les exemples du livre.
Choix d'analyse, à montrer au professeur qui relira :
- les signes du جَرٌّ, les chaînes, les trois places du pronom, la chute de `أَلْ`, l'exception de 22:35, les mots presque toujours annexés et le test « de / qui est » sont ajoutés au livre ;
- la différence entre إِضَافَةٌ مَحْضَةٌ et لَفْظِيَّةٌ (3:185, 54:27…) n'est pas expliquée, seulement effleurée à propos de 22:35 ;
- `الْعَالَمِينَ` : مُلْحَقٌ بِجَمْعِ الْمُذَكَّرِ السَّالِمِ.

## Leçon 24
Versets ajoutés : 2:21 · 2:75 · 2:142 · 2:163 · 2:217 · 2:281 · 3:133 · 4:75 · 5:31 · 6:97 · 7:120 · 9:108 · 10:15 · 11:71 · 12:43 · 12:109 · 14:7 · 14:24 · 15:30 · 19:66 · 24:1 · 29:64 · 34:46 · 48:25 · 50:1 · 55:27 · 55:66 · 55:78 · 56:77 · 68:4 · 79:16 · 83:5 · 85:11 · 85:21 · 95:3 · 98:2 · 101:11 · 105:4 · 111:3. Texte contrôlé par `tools/check_coran.py`, sauf 4:75, cité dans une note et relu à la main dans le même texte.
Consultés le 27/12/2026 avec WebFetch, qui résume les pages :
- livres d'iʿrâb de quranpedia.net : 2:19, 2:21, 2:48, 2:75, 2:163, 2:217, 4:75, 5:31, 6:97, 7:120, 7:142, 9:108, 11:71, 12:43, 12:109, 14:7, 14:24, 15:30, 18:46, 19:31, 19:33, 19:66, 21:30, 24:15, 24:35, 29:64, 48:25, 55:27, 55:78, 79:16, 85:11, 95:3, 98:5, 104:6, 105:3, 105:4, 111:3 ;
- commentaire du Quranic Arabic Corpus (`grammar.jsp`) : 2:281, 3:133, 14:24, 55:27, 105:4 ;
- `wordbyword.jsp` du Corpus, nature et cas : 2:142, 3:113, 10:15, 24:1, 33:70, 34:46, 50:1, 55:66, 56:77, 68:4, 83:5, 85:21, 88:10, 88:12, 88:13, 89:27, 101:11, 105:5, 114:4.
Vus à la leçon 18 : 1:6, 36:61. Non comparé : 98:2 (`صُحُفًا مُطَهَّرَةً` seulement). 110:1 a été vu à la leçon 23.
Écarts : le Corpus étiquette `الصَّالِحَاتُ` (18:46) « مجرور » et `مُبَارَكَةٍ` (24:35) « nom » ; les livres disent نَعْتٌ. L'arbre de quranpedia dit `أَجْمَعُونَ` (15:30) خَبَرٌ, les livres تَوْكِيدٌ ; l'app ne cite que `كُلُّهُمْ`.
Autres analyses signalées à l'élève : `مِنَ السَّمَاءِ` (2:19), aussi rattaché à `صَيِّبٍ` (العكبري) ; `ذِي` (55:78), lu `ذُو` par Ibn ʿÂmir.
Versets écartés, car les livres se partagent : 80:38 (`مُسْفِرَةٌ`, خَبَرٌ ou نَعْتٌ), 30:30 (`الْقَيِّمُ`), et 98:2 pour `مِنَ اللَّهِ`.
Hors Coran : les phrases de l'atelier 1 et trois questions, écrites pour l'app, pas les exemples du livre.
Choix d'analyse, à montrer au professeur qui relira :
- l'accord en genre et en nombre, le féminin singulier après un pluriel de choses, `الَّذِي` après un défini, le pronom de rappel, l'adjectif séparé de son nom (55:27, 55:78), la comparaison avec l'annexion et le نَعْتٌ سَبَبِيٌّ (4:75) sont ajoutés au livre ;
- la quasi-phrase est dite elle-même نَعْتٌ, comme dans le livre ; d'autres la rattachent à un نَعْتٌ sous-entendu (105:4) ;
- `هَارُونَ` (7:142) est dit بَدَلٌ ; plusieurs livres admettent aussi عَطْفُ بَيَانٍ. `طُوًى` (79:16) : de même ;
- `الصِّرَاطَ` (1:6) est dit second complément du verbe, sans parler de la préposition retirée.

## Leçon 25
Versets ajoutés : 1:5 · 2:28 · 2:45 · 2:245 · 2:255 · 3:190 · 4:12 · 5:6 · 6:1 · 8:19 · 9:3 · 9:60 · 10:5 · 12:4 · 12:55 · 12:90 · 14:33 · 16:78 · 16:90 · 18:19 · 25:15 · 26:88 · 28:15 · 29:15 · 33:22 · 33:35 · 35:28 · 37:2 · 37:62 · 41:11 · 54:1 · 55:22 · 57:3 · 71:19 · 76:24 · 78:38 · 79:46 · 80:21 · 80:22 · 80:29 · 98:6 · 108:2. Texte contrôlé par `tools/check_coran.py`, sauf 41:11, cité dans une note et relu à la main dans le même texte.
Consultés le 27/12/2026 avec WebFetch, qui résume les pages :
- livres d'iʿrâb de quranpedia.net, lien écrit en toutes lettres : 2:28, 2:35, 2:45, 2:245, 2:255, 3:190, 4:12, 5:6, 6:1, 7:122, 9:60, 12:4, 12:39, 12:90, 14:33, 16:78, 16:90, 18:19, 25:15, 26:88, 28:15, 29:15, 33:22, 33:35, 37:2, 37:62, 41:11, 54:1, 55:22, 76:24, 78:38, 79:46, 80:21, 80:29, 98:6, 108:2 ; autres rôles : 4:43 (`وَ` du حَالٌ), 8:19 et 35:28 (فَاعِلٌ), 71:19 (مَفْعُولٌ بِهِ) ;
- `wordbyword.jsp` du Quranic Arabic Corpus, nature et cas : 3:190, 62:9.
Lus sans le lien écrit mot pour mot, analyse déduite : 57:3 (phrase dite مُبْتَدَأٌ et خَبَرٌ), 2:196 (`أَوْ` du choix), 1:5 (`وَ` عَاطِفَةٌ entre deux phrases). 80:22 ne sert qu'au sens de `ثُمَّ`.
Non comparés un par un : 10:5 (vu à la leçon 12), 12:55, 15:30 (vu à la leçon 24), 18:46 (leçon 9), 19:28 et 106:2 (leçons 22 et 23), 20:42 et 75:9 (leçon 16), 95:1 et 97:5 (leçon 22), 110:1.
Particules rares : l'étude de عضيمة, reprise sur jamharah.net, écrit que `حَتَّى` et `لَكِنْ` عَاطِفَةٌ entre deux noms ne se trouvent pas dans le Coran. Pour `بَلْ` et `لَا`, nous n'avons pas trouvé de verset sans discussion : les quatre sont apprises hors Coran.
Écart : la page de quranpedia étiquette le premier `فَ` de 28:15 « استئناف » ; les livres disent عَاطِفَةٌ ; la question porte sur le second.
Autres analyses signalées à l'élève : 9:3 `رَسُولُهُ` (مُبْتَدَأٌ au خَبَرٌ sous-entendu, ou relié au pronom de `بَرِيءٌ`) ; 3:43, l'ordre des mots (plusieurs explications). Non signalées, car la question ne porte pas dessus : 2:35 `زَوْجُكَ` (Ibn Mâlik : sujet d'un verbe sous-entendu), 33:35 (رَفْعٌ admis par les Basriens), 5:6 `إِلَى` (rattaché au verbe ou à un حَالٌ).
Écartés : 2:6 (`أَمْ` de l'égalité, liée à une phrase), 97:4 `وَالرُّوحُ`, 79:27 `أَمِ السَّمَاءُ` et 21:109 (rôles discutés).
Hors Coran : les phrases de l'atelier 1, celles des quatre particules rares et deux questions, écrites pour l'app, pas les exemples du livre.
Choix d'analyse, à montrer au professeur qui relira :
- le sens des particules, le mot relié de loin, le lien avec un pronom, les sosies du `وَ` et les autres emplois de `حَتَّى` et `بَلْ` sont ajoutés au livre ; le lien entre deux verbes vient de sa remarque p. 32 ;
- avec `وَ`, les mots d'une chaîne sont tous reliés au premier (57:3) ;
- `ذَٰلِكَ` (25:15) : figé sur le sukûn de `ذَا` ;
- deux verbes au passé ou à l'impératif : l'app dit que le `وَ` ou le `فَ` relie deux phrases.

## Leçon 26
Versets ajoutés : 2:29 · 2:31 · 3:28 · 3:119 · 3:154 · 6:149 · 8:39 · 9:33 · 10:99 · 11:119 · 11:123 · 12:93 · 15:39 · 16:35 · 19:95 · 20:56 · 21:54 · 22:27 · 26:37 · 28:39 · 33:51 · 36:36 · 37:134 · 38:73 · 43:12 · 45:28 · 55:26 · 56:10 · 56:26 · 86:17 · 88:21 · 89:21. Texte contrôlé par `tools/check_coran.py`. `أَحَدُهُمَا أَوْ كِلَاهُمَا` (17:23), cité dans une note, a été relu à la main dans le même texte.
Consultés le 27/12/2026 avec WebFetch, qui résume les pages :
- livres d'iʿrâb de quranpedia.net (pour la sourate 3, l'adresse est `aal-imran`), analyse du mot étudié écrite en toutes lettres : 2:29, 2:31, 2:35, 2:60, 3:28, 3:119, 3:154, 5:24, 6:146, 6:149, 8:39, 9:33, 10:99, 11:119, 11:123, 12:93, 15:30, 15:39, 16:35, 17:23, 18:33, 19:95, 20:56, 21:54, 22:2, 22:27, 23:36, 26:37, 28:39, 33:51, 36:36, 37:134, 43:12, 45:28, 54:42, 55:26, 56:10, 56:26, 86:17, 88:21, 89:21, 94:6 ;
- `wordbyword.jsp` du Quranic Arabic Corpus, nature et cas : 3:28, 3:154. Les autres versets n'ont pas été comparés au Corpus.
Non comparé : 38:73, même texte que 15:30. Seul le mot étudié a été comparé partout ; les autres mots des versets de l'étape 4 l'ont été quand la page les donnait.
Écarts : pour `كُلُّهُمْ` (15:30), la page prête à un livre « مرفوع بالواو », ce qui vaut pour `أَجْمَعُونَ` ; l'app dit la ḍamma. Pour `أَجْمَعِينَ` (11:119), le tableau du site dit « منصوب », les livres « مجرور ».
Autres analyses signalées à l'élève : 3:154 (`بَدَلٌ`, et la lecture `كُلُّهُ`), 15:39 (حَالٌ admis par un livre), 17:23, 23:36 (`لِـ` et `مَا`), 33:51 (lecture au نَصْبٌ), 56:10, 56:26 (premier `سَلَامًا`), 86:17 (`رُوَيْدًا`), 89:21, 94:6.
Non signalées, car la question ne porte pas dessus : 8:39 (`يَكُونَ` complet ou incomplet), 37:134 (`أَهْلَهُ`, مَعْطُوفٌ ou مَفْعُولٌ مَعَهُ), 45:28 (`جَاثِيَةً`), 3:28 (mot sous-entendu devant `نَفْسَهُ`, ou préposition retirée).
Écartés : 21:77 (`أَجْمَعِينَ`, un livre dit d'abord حَالٌ), 26:95 (mot renforcé discuté), 7:27 (de même pour `هُوَ`), 78:5 (les livres consultés disent مَعْطُوفٌ), 89:22 (surtout حَالٌ), 14:34 (`مِنْ` et `كُلِّ` discutés).
Hors Coran : les phrases de l'atelier 1, celles de `نَفْسٌ`, `كِلْتَا` et du verbe répété, et quatre questions, écrites pour l'app, pas les exemples du livre. Pour `نَفْسٌ`, `عَيْنٌ`, `كِلَا`, `كِلْتَا` et `جَمِيعٌ`, nous n'avons pas trouvé de verset sans discussion.
Choix d'analyse, à montrer au professeur qui relira :
- le pronom de rappel, les signes de `كِلَا` et `أَجْمَعُونَ`, le pronom séparé qui renforce, la phrase répétée, les sosies et les répétitions discutées sont ajoutés au livre ; la répétition d'un verbe vient de sa remarque p. 32 ;
- `أَنْتَ`, `هُوَ`, `نَحْنُ` sont dits تَوْكِيدٌ sans préciser la sorte ;
- `أَمْهِلْهُمْ` (86:17) : la phrase renforce la précédente ; certains livres la disent aussi مُسْتَأْنَفَةٌ.

## Leçon 27
Versets ajoutés : 2:126 · 2:127 · 2:217 · 2:251 · 2:253 · 3:97 · 5:71 · 5:97 · 7:85 · 7:92 · 8:7 · 8:37 · 12:38 · 17:9 · 18:63 · 19:28 · 19:53 · 23:45 · 25:69 · 26:106 · 26:142 · 38:45 · 39:17 · 40:37 · 42:53 · 71:21 · 73:3 · 78:32 · 85:5 · 85:18 · 89:7 · 96:16 · 98:2 · 106:3 (certains déjà cités dans d'autres leçons). Texte contrôlé par `tools/check_coran.py`. Les versets d'avant, seulement résumés en français (1:6, 25:68, 40:36, 42:52, 78:31, 85:4, 85:17, 89:6, 96:15, 98:1), ont été relus dans le même texte.
Consultés le 27/12/2026 avec WebFetch, qui résume les pages :
- livres d'iʿrâb de quranpedia.net, mot étudié : tous les versets ci-dessus, et 1:7. Déjà comparés : 7:142 (leçon 24), 15:30 (leçon 26) ;
- Quranic Arabic Corpus : 2:126 (`grammar.jsp`, `مَنْ` : بَدَلٌ de `أَهْلَهُ`) et 2:217 (`wordbyword.jsp`, nature et cas). Les autres versets n'ont pas été comparés au Corpus.
Seul le mot étudié a été comparé partout ; les autres mots des versets de l'étape 4 l'ont été quand la page les donnait.
Sorte du بَدَلٌ écrite en toutes lettres par au moins un livre : 1:7, 78:32 (كُلٌّ) ; 2:126, 2:251, 3:97, 8:37 (بَعْضٌ) ; 2:217, 8:7, 18:63, 39:17, 85:5 (اشْتِمَالٌ). Pour les autres, rangés dans « كُلٌّ مِنْ كُلٍّ », les livres disent seulement بَدَلٌ : la sorte est déduite du sens.
Autres analyses signalées à l'élève : عَطْفُ بَيَانٍ (5:97, 17:9, 23:45, 26:106) ; نَعْتٌ après un اسْمُ إِشَارَةٍ (17:9) ; 3:97 `مَنِ` ; 5:97 `قِيَامًا` (حَالٌ) ; 25:69 (lecture au رَفْعٌ) ; 5:71, 73:3, 98:2, montrés seulement comme versets discutés.
Non signalées : 12:38 (l'arbre du site dit بَيَانٌ), 38:45 (lecture `عَبْدَنَا`, et عَطْفُ بَيَانٍ), 42:53 (رَفْعٌ et نَصْبٌ permis selon ابن النحاس), 85:18 (`أَعْنِي` sous-entendu, العكبري ; `جُنُودِ` sous-entendu, صافي et الخراط), 89:7 (عَطْفُ بَيَانٍ) ; 8:37 et 2:127, la suite de la phrase.
Écartés : 80:25 (ابن النحاس refuse le بَدَلٌ), 2:27 (mot remplacé discuté), 26:133 (phrase explicative selon العكبري), 43:33 et 4:11 (préposition répétée), 14:2 (lecture au رَفْعٌ, mot remplacé discuté), 14:35 (نَعْتٌ selon العكبري).
Hors Coran : les phrases de l'atelier 1, les exemples de بَدَلُ الْغَلَطِ et quatre questions, écrits pour l'app, pas les exemples du livre.
Choix d'analyse, à montrer au professeur qui relira :
- le pronom de rappel, le nom après `هَٰذَا`, les groupes avec `أَنْ` et `أَنَّ`, le عَطْفُ بَيَانٍ, la comparaison des suiveurs et les versets discutés sont ajoutés au livre ; le بَدَلٌ entre verbes vient de sa remarque p. 32 ;
- l'app dit que le بَدَلُ الْغَلَطِ n'existe pas dans le Coran ;
- `الْبَيْتَ` (5:97) est classé بَدَلٌ dans les exercices, face à نَعْتٌ, مَعْطُوفٌ et تَوْكِيدٌ ;
- `أَنَّهَا لَكُمْ` (8:7) : la couleur du بَدَلٌ est posée sur `أَنَّ`, mais c'est tout le groupe qui remplace `إِحْدَى`.

## Leçon 28
Versets ajoutés : 2:55 · 2:120 · 2:143 · 2:184 · 2:187 · 2:228 · 3:92 · 3:128 · 3:142 · 4:28 · 4:73 · 4:137 · 6:27 · 7:53 · 8:33 · 13:11 · 14:1 · 17:76 · 20:33 · 20:34 · 20:40 · 20:61 · 20:81 · 20:84 · 20:91 · 22:73 · 26:82 · 35:36 · 36:40 · 36:82 · 48:2 · 49:9 · 57:16 · 57:23 · 65:7 · 73:20 · 75:3 · 75:4 · 77:36 · 78:15 · 98:1 · 99:6 (certains déjà cités dans d'autres leçons). Texte contrôlé par `tools/check_coran.py`. Les versets d'avant, seulement résumés en français (3:127, 78:14, 99:4), ne sont pas cités en arabe.
Consultés le 27/12/2026 avec WebFetch, qui résume les pages :
- livres d'iʿrâb de quranpedia.net, verbe ou particule étudiés : tous les versets ci-dessus sauf 20:34 et 57:16 ;
- `wordbyword.jsp` du Quranic Arabic Corpus, nature et mode : 20:40, 57:16, 65:7, 64:4 (non retenu). Les autres versets n'ont pas été comparés au Corpus.
Non comparés : 20:34 (relié à 20:33, déduit) ; 2:24, 18:14 (leçon 5), 5:97 (leçon 27), 97:5 (leçon 22), 106:3 (leçon 4) déjà cités ailleurs. Dans les versets de l'étape 4, les mots autres que le verbe et sa particule ne l'ont été que quand la page les donnait.
Écart : l'étiquette automatique de quranpedia dit « لام التعليل » pour 4:137 ; trois livres de la même page disent لَامُ الْجُحُودِ.
Autres analyses signalées à l'élève : 3:142 (جَزْمٌ avec fatḥa de liaison) et 3:128 (sens de `أَوْ`), montrés seulement comme cas discutés ; 6:27 et 36:82 (autres lectures) ; `يَا` devant `لَيْتَ` ; 20:33 `كَثِيرًا` ; 35:36 (remplaçant du sujet) ; 99:6 `يَوْمَئِذٍ`.
Non signalées : 20:81 (العكبري admet aussi un جَزْمٌ par عَطْفٌ), 4:73 (lecture au رَفْعٌ), 17:76 (autres lectures), 77:36 (le `فَ` relie, ou ouvre une phrase : le رَفْعٌ est le même).
Pas de verset sans discussion pour `إِذَنْ` et pour `أَوْ` : appris sur des phrases « Hors Coran ». Écartés aussi : 2:35, 6:108, 8:46, 2:42 (نَصْبٌ ou جَزْمٌ).
Hors Coran : les phrases de l'atelier 1 et cinq questions, écrites pour l'app, pas les exemples du livre ; `لَا تَنْهَ عَنْ خُلُقٍ وَتَأْتِيَ مِثْلَهُ` est un vers ancien, exemple classique du chapitre.
Choix d'analyse, à montrer au professeur qui relira :
- le livre compte dix particules ; l'app le suit, et signale que beaucoup de livres supposent `أَنْ` après les six dernières ;
- le sens et les conditions des particules, les sosies et les cas discutés sont ajoutés au livre ; les signes reprennent la leçon 5 ;
- `كَيْ` est dite particule du نَصْبٌ (مَصْدَرِيَّةٌ), sans parler de l'avis qui en fait une préposition ;
- `نَكُونَ` (6:27) est dit relié à `نُكَذِّبَ`.

## Leçon 29
Versets ajoutés : 2:106 · 2:144 · 2:148 · 2:186 · 2:197 · 2:233 · 2:255 · 2:272 · 3:160 · 4:78 · 4:123 · 7:132 · 8:19 · 8:29 · 8:73 · 9:18 · 9:40 · 12:22 · 17:7 · 17:37 · 17:110 · 24:22 · 28:77 · 28:88 · 31:18 · 33:32 · 34:9 · 35:16 · 38:8 · 40:60 · 47:7 · 48:2 · 49:11 · 49:14 · 53:28 · 64:11 · 65:2 · 65:3 · 65:7 · 75:16 · 80:23 · 80:24 · 81:26 · 94:1 · 96:14 · 105:2 · 112:3 (certains déjà cités dans d'autres leçons). Texte contrôlé par `tools/check_coran.py`.
Consultés le 27/12/2026 avec WebFetch, qui résume les pages :
- livres d'iʿrâb de quranpedia.net, verbe ou outil étudié : 2:106, 2:144, 2:148, 2:186, 2:197, 2:233, 2:272, 3:160, 4:78, 4:123, 7:132, 8:29, 8:73, 9:40, 12:22, 17:7, 17:110, 28:77, 33:32, 35:16, 40:60, 47:7, 49:14, 65:2, 80:23, 112:3 ;
- `wordbyword.jsp` du Quranic Arabic Corpus, nature et mode : 2:197, 2:233, 2:255, 4:78, 7:132, 8:19, 17:110, 24:22, 31:18, 34:9, 35:16, 38:8, 49:11, 53:28, 64:11, 65:3, 75:16, 80:23, 80:24, 81:26, 94:1.
Non comparés pour cette leçon : 17:37, 96:14, 105:2 (analyse sans difficulté, déduite) ; 9:18, 28:88 (leçon 5), 48:2, 65:7 (leçon 28). Dans l'étape 4, les mots autres que le verbe et son outil ne l'ont été que quand la page les donnait.
Écarts avec les sites, laissés tels quels : le Corpus dit `تَدْعُوا` (17:110) au نَصْبٌ et le premier `لَا` de 31:18 simple négation (non cité) ; les étiquettes automatiques de quranpedia disent `وَيَأْتِ` (35:16) au رَفْعٌ et `تَفْعَلُوهُ` (8:73) au نَصْبٌ. Les livres de ces pages disent جَزْمٌ.
Autres analyses signalées à l'élève : خَبَرٌ de `مَنْ` (65:2, 4:123) ; `لَكُمْ` et `لَهُ` après `يَجْعَلْ` (8:29, 65:2) ; `أَيْنَمَا` en un ou deux mots, `تَكُونُوا` complet ou incomplet (4:78) ; `مِنَ الدُّنْيَا` (28:77) ; `فَ` de 2:186.
Non signalées : 2:106 (`مَا` dite مَصْدَرِيَّةٌ par certains), 8:73 (الكسائي admet `تَكُنْ فِتْنَةً`), 7:132 (rôle de `مَهْمَا`), 2:197 (rattachement de `مِنْ خَيْرٍ`), 112:3 (rôle de la phrase).
Écarté : 9:40 `إِلَّا تَنْصُرُوهُ` (la réponse est discutée), remplacé par 8:73.
Pas de verset trouvé avec deux مُضَارِعٌ au جَزْمٌ pour `مَتَى`, `أَيَّانَ`, `أَنَّى`, `حَيْثُمَا`, `إِذْمَا`, `كَيْفَمَا` : phrases « Hors Coran », écrites pour l'app comme celles de l'atelier 1 et des questions, pas les exemples du livre.
Choix d'analyse, à montrer au professeur qui relira :
- le livre compte `كَيْفَمَا` parmi les outils du جَزْمٌ ; l'app le suit, et signale que beaucoup de livres ne l'acceptent pas ;
- le sens des outils, la réponse avec `فَ`, le verbe au passé, `جَوَابُ الطَّلَبِ` (40:60) et les sosies sont ajoutés au livre ; les signes reprennent la leçon 5 ;
- 17:7 : les deux verbes au passé sont dits « en position de جَزْمٌ » ; un des livres dit que la phrase de réponse n'a pas de position ;
- la réponse introduite par `فَ` est dite « en position de جَزْمٌ ».

## Leçon 30
Versets cités : 1:5 · 2:9 · 2:24 · 2:26 · 2:144 · 2:185 · 2:216 · 2:228 · 2:233 · 2:237 · 3:129 · 9:15 · 9:78 · 10:25 · 10:99 · 11:73 · 12:32 · 12:33 · 13:39 · 16:20 · 17:9 · 17:37 · 19:90 · 20:46 · 20:63 · 21:23 · 22:5 · 22:37 · 22:73 · 24:60 · 27:33 · 28:23 · 28:25 · 33:18 · 33:33 · 35:28 · 39:9 · 39:53 · 48:2 · 48:14 · 49:12 · 55:6 · 55:41 · 55:50 · 56:65 · 56:70 · 61:8 · 67:14 · 72:19 · 78:4 · 80:8 · 82:12 · 83:13 · 83:34 · 87:6 · 89:4 · 90:5 · 92:21 · 93:5 · 96:6 · 96:9 · 96:14 · 96:17 · 96:19 · 104:4 · 107:6 · 109:2 · 113:1 · 114:5 (certains déjà cités dans d'autres leçons). Texte contrôlé par `tools/check_coran.py`.
Consultés le 27/12/2026 avec WebFetch, qui résume les pages :
- livres d'iʿrâb de quranpedia.net, verbe étudié : 1:5, 2:228, 2:237, 9:15, 9:78, 10:25, 11:73, 12:32, 12:33, 19:90, 22:5, 24:60, 27:33, 48:14, 55:6, 55:41, 78:4, 80:8, 82:12, 87:6, 89:4, 93:5, 96:6, 96:9, 104:4, 109:2 ;
- `wordbyword.jsp` du Quranic Arabic Corpus, nature et mode : 2:9, 2:26, 2:144, 2:185, 2:216, 2:233, 10:99, 13:39, 17:9, 20:46, 20:63, 21:23, 22:37, 28:23, 28:25, 33:18, 33:33, 35:28, 39:9, 39:53, 49:12, 56:65, 61:8, 67:14, 72:19, 83:13, 83:34, 87:13 (non retenu), 90:5, 92:21, 96:19. Le Corpus ne nomme que le نَصْبٌ et le جَزْمٌ : un verbe sans mention est au رَفْعٌ.
Non comparés pour cette leçon : 3:129, 16:20, 55:50, 56:70, 96:17, 107:6, 113:1, 114:5 (fin écrite sans ambiguïté, analyse déduite) ; 2:24, 17:37, 22:73, 48:2, 96:14 (leçons 28 et 29). Dans l'étape 4, les mots autres que le verbe ne l'ont été que quand la page les donnait.
Écarts avec les sites, laissés tels quels : le Corpus dit `يَخْشَى` (35:28) au نَصْبٌ, `امْرَأَتَيْنِ` (28:23) au رَفْعٌ, et prend le `نَ` de `يَرْجُونَ` (24:60) et de `يَدْعُونَنِي` (12:33) pour un masculin ; الجدول y voit un verbe figé avec le pronom نَ. Les étiquettes automatiques de quranpedia disent مَرْفُوعٌ les verbes figés (2:228, 2:237, 104:4, 12:32) ; les livres disent مَبْنِيٌّ.
Autres analyses signalées à l'élève : 87:6 (`لَا` négation ou interdiction ; rôle du `فَ`) ; 22:5 (lecture au نَصْبٌ) ; 82:12 et 109:2 (`مَا` nom ou particule) ; 55:6 (sens de `النَّجْمُ`) ; 93:5 (nom du `لَ`, rôle du `وَ`) ; 2:228 (rôle du `وَ`) ; 96:9 (second complément de `أَرَأَيْتَ`).
Non signalées : 9:15 (lecture au نَصْبٌ rapportée par العكبري) ; 82:12 (la phrase est نَعْتٌ ou حَالٌ) ; 55:41 (rattachement de `بِسِيمَاهُمْ`) ; 1:5 (`إِيَّاكَ` en un ou deux morceaux) ; 104:4 (certains livres ne donnent pas de position au verbe figé).
Hors Coran : les phrases de l'atelier 1 et quatre questions, écrites pour l'app, pas les exemples du livre.
Choix d'analyse, à montrer au professeur qui relira :
- le livre donne la règle et trois exemples ; les mots sans effet, `لَوْ` et `إِذَا`, les verbes figés, les pièges et le bilan des trois états sont ajoutés, les signes reprennent la leçon 5 ;
- le verbe figé par نُونُ التَّوْكِيدِ est dit « en position de رَفْعٌ » (comme الجدول).

## Leçon 31
Versets cités : 1:1 · 1:4 · 1:6 · 2:8 · 2:19 · 2:34 · 2:60 · 2:63 · 2:124 · 2:125 · 2:133 · 2:173 · 2:183 · 2:201 · 2:207 · 2:218 · 2:243 · 2:249 · 3:64 · 3:185 · 4:17 · 4:28 · 4:66 · 4:96 · 4:110 · 4:164 · 5:27 · 7:11 · 7:65 · 7:142 · 7:150 · 11:45 · 11:46 · 11:114 · 12:4 · 12:7 · 12:94 · 15:30 · 15:45 · 16:120 · 17:11 · 17:12 · 18:103 · 19:12 · 19:31 · 23:18 · 24:35 · 28:21 · 32:16 · 33:40 · 33:41 · 33:56 · 38:73 · 39:62 · 39:69 · 40:28 · 54:1 · 56:5 · 62:5 · 62:11 · 64:15 · 71:5 · 71:19 · 73:2 · 75:9 · 76:7 · 76:25 · 77:38 · 78:2 · 78:10 · 85:12 · 85:21 · 88:12 · 88:25 · 90:4 · 97:3 · 99:3 · 99:6 · 100:6 · 101:7 · 104:4 · 110:1 · 110:2 · 111:2 · 112:2 · 113:3 · 114:1 (beaucoup déjà cités dans d'autres leçons). Texte contrôlé par `tools/check_coran.py`.
Consultés le 27/12/2026 avec WebFetch, qui résume les pages :
- livres d'iʿrâb de quranpedia.net : 2:60, 2:63, 2:133, 2:207, 2:249, 7:65, 12:7, 16:120, 17:12, 19:12, 28:21, 33:40, 40:28, 71:19, 76:7, 99:6, 100:6 ;
- `wordbyword.jsp` du Quranic Arabic Corpus, nature et cas : 2:8, 7:11, 12:7, 15:45, 17:11, 23:18, 24:35, 39:62, 39:69, 56:5, 62:5, 64:15, 76:7, 77:38, 101:7, 111:2.
Repris de leçons précédentes, sans nouvelle consultation (détail dans la section de la leçon) : tous les autres.
Autres analyses signalées à l'élève : 40:28 (`مِنْ آلِ` نَعْتٌ ou rattaché à `يَكْتُمُ`) ; 2:63 (`وَ` de liaison ou de حَالٌ) ; 4:96 (`رَحِيمًا` second خَبَرٌ ou نَعْتٌ) ; 28:21 (`يَتَرَقَّبُ` second حَالٌ, ou بَدَلٌ du premier selon العكبري) ; 7:65 (`هُودًا` بَدَلٌ, ou عَطْفُ بَيَانٍ selon الجدول).
Non signalées : 24:35 et 56:5 (rôles déduits du cas donné par le Corpus) ; 19:12 (rattachement de `بِقُوَّةٍ`) ; 2:249 (lecture rare au رَفْعٌ) ; `وَ` et `فَ` de tête, dits « de liaison ou de reprise ».
Évités : 99:6 `يَوْمَئِذٍ` et 16:120 `قَانِتًا` (analyse partagée, mots non cités) ; 3:154 `كُلَّهُ` et 19:4 `شَيْبًا` (autre analyse admise), remplacés par 15:30 et 7:142.
Hors Coran : le مَفْعُولٌ مَعَهُ (voir leçon 16), les phrases de l'atelier 2 et trois questions, écrites pour l'app, pas les exemples du livre.
Choix d'analyse, à montrer au professeur qui relira :
- le livre donne trois listes ; la méthode en trois questions, le tableau des quatre phrases, « la fin ne dit pas tout » et les sosies sont ajoutés ;
- « ailleurs, il est au نَصْبٌ » vaut pour les places du livre ; la nuance du مُسْتَثْنًى et du مُنَادًى figé est donnée à l'écran 5 ;
- les deux compléments de `ظَنَّ` sont rangés dans le مَفْعُولٌ بِهِ, comme dans le livre, qui ne les compte pas à part.

## Points délicats déjà tranchés (Corpus)
- `إِذَا` (81:1, 110:1) : ظَرْفُ زَمَانٍ, donc un **nom**, pas une particule.
- `كَيْفَ` (105:1) : nom interrogatif.
- `الشِّعْرَىٰ` (53:49) : nom propre (عَلَمٌ) ; son ال fait partie du nom.
- `تَرَ` (105:1) : مُضَارِعٌ مَجْزُومٌ après لَمْ (la dernière lettre tombe : تَرَى → تَرَ).
- `أَلْفِ شَهْرٍ` (97:3) : annexé à une نَكِرَةٌ, donc reste نَكِرَةٌ.

Si tu ajoutes une sourate, ajoute aussi son nom dans `SURA` (js/core.js), sinon la référence
s'affiche mal en mode arabe.

## Polices
Amiri, Atkinson Hyperlegible, Noto Naskh Arabic et Young Serif, sous licence SIL Open Font License 1.1
(fichiers des paquets npm `@fontsource/*`), copiées dans `app/fonts/`.
