# Sources et versets vérifiés

- Texte coranique : [Tanzil](https://tanzil.net), édition « quran-simple », via l'API
  `https://api.alquran.cloud/v1/ayah/S:V/quran-simple`.
- Nature et fonction des mots : [Quranic Arabic Corpus](https://corpus.quran.com)
  (`wordbyword.jsp?chapter=S&verse=V`).
- Récitation : Mahmoud Khalil Al-Husary, par [EveryAyah](https://everyayah.com)
  (`https://everyayah.com/data/Husary_64kbps/SSSAAA.mp3`). Vérifiée pour les 39 versets des leçons 1-2.
- Traductions françaises : rédigées pour l'app, marquées « sens approché ».

## Versets déjà vérifiés et utilisés (leçons 1-2)

1:2 · 1:5 · 1:6 · 1:7 · 2:2 · 2:35 · 2:97 · 2:185 · 5:24 · 11:44 · 12:31 · 12:99 · 19:16 · 19:26 ·
20:25 · 48:29 · 53:49 · 73:15 · 73:16 · 81:1 · 81:2 · 81:3 · 82:1 · 94:1 · 96:1 · 96:4 · 96:5 ·
97:1 · 97:3 · 103:1 · 103:2 · 103:3 · 105:1 · 108:1 · 108:2 · 110:1 · 112:1 · 112:3 · 113:1

Sourates complètes relevées : 1, 94, 97, 103, 108, 110, 112, 113 ; début de 81 (v. 1-6), 96 (v. 1-5), 105 (v. 1-2).

## Points délicats déjà tranchés (Corpus)
- `إِذَا` (81:1, 110:1) : ظَرْفُ زَمَانٍ, donc un **nom**, pas une particule.
- `كَيْفَ` (105:1) : nom interrogatif.
- `الشِّعْرَىٰ` (53:49) : nom propre (عَلَمٌ) ; son ال fait partie du nom.
- `تَرَ` (105:1) : مُضَارِعٌ مَجْزُومٌ après لَمْ (la dernière lettre tombe : تَرَى → تَرَ).
- `أَلْفِ شَهْرٍ` (97:3) : annexé à une نَكِرَةٌ, donc reste نَكِرَةٌ.

Si tu ajoutes une sourate, ajoute aussi son nom dans `SURA` (js/core.js), sinon la référence
s'affiche mal en mode arabe.

## Sources des cours complets (étape « Le cours »)

**al-'Uyûnî, شرح النحو الصغير** : ses séances orales sur le livre même que suit l'app, transcrites (190 pages, 8 séances).
PDF : https://archive.org/download/lis_m39/lisanarb.com_m3905.pdf. La transcription précise qu'il a permis sa diffusion mais
ne l'a pas relue. Sa couche texte est illisible : lire les pages **comme images** (`pdftoppm -r 110`). Page du PDF = page imprimée.
On l'explique avec nos mots, sans la recopier. Leçon 1 : p. 14-21. Leçon 2 : p. 22-31.

**Ibn Hishâm (m. 761 H / 1360), شرح قطر الندى وبل الصدى**, éd. M. M. 'Abd al-Hamîd : https://shamela.ws/book/6970
(la page imprimée est dans le titre de chaque page web, elle diffère du numéro dans l'adresse). Domaine public, donc citable.
La numérisation contient des fautes et une vocalisation automatique : ne citer que des phrases sûres, et les vocaliser soi-même.
Leçon 1 : p. 11-12 (mot, nom), 26-36 (verbe, particule), 37 (مهما), 43 (particules invariables). Leçon 2 : à partir de la page web 74.

**al-Harîrî (m. 516 H / 1122), ملحة الإعراب** : vers sur la particule, https://shamela.ws/book/7840/4.

Vérifications faites pour la leçon 1 :
- les versets et les mots cités, par `tools/check_quran.py` ;
- لَيْسَتِ (2:113), لَنَسْفَعًا (96:15), فَلْيَعْبُدُوا (106:3), يَئِسُوا (60:13), نَزَّلَ (25:1), تَبَّتْ (111:1), نَعَمْ (7:44), sur le Corpus : d'accord ;
- مَهْمَا (7:132) : le Corpus dit particule, Ibn Hishâm et la majorité disent nom. Le cours donne les deux avis ;
- هَلُمَّ (33:18) : le Corpus dit impératif, Ibn Hishâm y voit un nom de verbe dans l'usage du Hedjaz. Le cours suit Ibn Hishâm.
