# Nahw Saghîr — instructions pour Claude

Application web d'apprentissage de la grammaire arabe (nahw), construite leçon par leçon
à partir du livre **« النحو الصغير »** de Sulaymân al-'Uyûnî. Utilisateur : Mohamed, francophone,
qui veut un vrai prof animé, avec beaucoup d'exemples et d'exercices **tirés du Coran**.

- App installable (PWA, GitHub Pages) : https://mohamedchnafy-ds.github.io/nahw-saghir/ — dépôt `mohamedchnafy-ds/nahw-saghir`
- Aperçu Claude (artifact) : https://claude.ai/artifact/GzMaWrhdJ2eM3kVgrRXpCv
- État et prochaine leçon : voir `ROADMAP.md`
- Comment écrire une leçon : voir `docs/guide-lecon.md` et `app/lessons/_modele.js`

## Règles de travail (à respecter)

1. **Une leçon par conversation.** Ne lis que les pages PDF de la leçon visée (tableau dans
   `ROADMAP.md`). Le PDF n'est pas dans ce dossier : demande à l'utilisateur de le joindre.
   Sa couche texte est inutilisable (voyelles éclatées) : lis les pages **comme images**
   avec l'outil Read et le paramètre `pages`. Page PDF = 2 × page du livre − 7 ; les pages
   PDF paires sont blanches.
2. **Droits d'auteur.** Le livre interdit la reproduction. On suit son plan et ses définitions,
   mais on **reformule** avec nos propres mots ; on ne recopie pas le matn.
3. **Coran : jamais de mémoire.** Chaque verset cité est vérifié avant d'être écrit :
   - texte vocalisé : `https://api.alquran.cloud/v1/ayah/S:V/quran-simple` (édition Tanzil simple) ;
   - nature et fonction des mots en cas de doute : `https://corpus.quran.com/wordbyword.jsp?chapter=S&verse=V`.
   Les traductions françaises sont les nôtres, marquées « sens approché ».
   Ajoute chaque nouveau verset à `docs/sources.md`.
4. **Questions à l'utilisateur** : toujours via le widget à choix multiples (AskUserQuestion),
   jamais en texte libre dans la réponse.
5. **Langues** : interface en français avec tous les termes en arabe vocalisé ; un bouton
   bascule l'app entière en arabe (RTL). Tout texte affiché passe par `T(fr, ar)` ou `{fr, ar}`.
6. **Tester avant de publier** : `python3 tools/smoke_test.py` et, si un cours a changé, `python3 tools/check_quran.py`
   doivent afficher « OK ».

## Architecture (app/)

| Fichier | Rôle |
|---|---|
| `index.html` | Coquille HTML ; charge les scripts **dans cet ordre** : core → audio → exercices → cours → leçons → app |
| `css/app.css` | Jetons de couleur (Nuit par défaut, Jour), polices, tous les styles |
| `fonts/` | Toutes les polices, dans l'app (hors ligne) ; licences dans `OFL.txt` |
| `fonts/nahw-voyelles.woff2` | Amiri dont les voyelles sont en or (`tools/build_font.py`), pour les titres `harakat()` |
| `js/core.js` | Outils partagés : `T`, `L`, `AN`, `ar`, `arWrap`, `refTag`, `rf`, `ico`, `harakat`, `CATS`, `SETS`, `SURA`, moteurs communs (carte en arbre, explorateur de versets), `COURSE`, `registerLesson` |
| `js/audio.js` | Écouter un verset : `[data-play="S:V"]`, `playBtn(ref)`. `refTag('S:V')` est déjà un bouton d'écoute |
| `js/exercices.js` | Séries de 10 reprises où on les a laissées, et révision des questions ratées (1, 3, 7, 21 jours) |
| `js/cours.js` | Le cours complet d'une leçon : sommaire, parties, et ses briques `vs`, `cite`, `piege`, `retenir`, `qr`, `tab` |
| `lessons/NN-cours.js` | Contenu du cours complet de la leçon NN (`COURS.lN`). Facultatif : sans lui, la leçon a six étapes |
| `lessons/NN-slug.js` | **Une leçon par fichier**, dans un bloc privé, terminée par `registerLesson(Lx)` |
| `js/app.js` | Onglets Leçon / Parcours / Réviser, leçon plein écran et ses étapes (repérées par identifiant : `carte`, `prof`, `cours`, `labo`, `coran`, `exos`, `fiche`), réglages, langue, délégation des clics |

Scripts classiques (pas de modules) : les `const` de haut niveau de `core.js` sont visibles
dans les leçons. Chaque leçon s'enveloppe dans `(function(){ … })();` pour ne rien exposer.

## Les 7 étapes d'une leçon (ordre voulu par l'utilisateur)

1. **Carte** — arbre horizontal, racine à **droite** (sens arabe), branches qui se déplient
   au toucher ; il se réduit tout seul pour tenir dans l'écran (zoom mini 0,62). L'explication
   de la case choisie s'affiche **sous** l'arbre, pas dans la case.
2. **Le prof** — 5 à 8 écrans animés, une idée par écran, exemples coraniques.
3. **Le cours** — le cours complet, en une dizaine de parties, écrit d'après de vraies sources (voir plus bas).
4. **Laboratoire** — manipulation propre à la leçon (`renderLab` + `onClick`).
5. **Coran** — versets analysés mot par mot (mots collés en doré, découpés au toucher).
6. **Exercices** — 25 à 35 questions, toutes ancrées dans un verset, posées par séries de 10.
7. **Fiche** — tableau récapitulatif + « la méthode en une phrase » + leçon suivante.

## Le cours complet (étape 3)

- **Deux sources, choisies par l'utilisateur** : l'explication orale d'al-'Uyûnî sur ce même livre (transcription), expliquée
  **avec nos mots** et sa page donnée ; et Ibn Hishâm, *Sharh Qatr an-Nadâ* (domaine public), **cité mot pour mot** avec `cite()`,
  vocalisé et traduit par nous. Liens, pages et méthode de lecture dans `docs/sources.md`.
- Rien d'inventé : une anecdote, un avis ou un chiffre attribué à un auteur doit se trouver à la page indiquée.
- Une partie = une idée, un titre qui la dit, au moins un verset, et deux questions « Vérifie-toi ». Les deux langues.
- La leçon 1 est le modèle. Les autres attendent que l'utilisateur ait validé sa forme.

## Design

Même famille que l'app Coran de l'utilisateur (fond noir, or discret, Plus Jakarta Sans, barre flottante).

- **L'interface n'a pas de couleur ; la couleur appartient aux mots.** Une teinte vive veut toujours dire une
  catégorie : `ism` bleu, `fiil` orange, `harf` vert, `nak` violet, `mar` turquoise, `oth` gris. Jamais un bouton,
  un onglet ou un état. L'or (`--gold`) = le Coran, les mots collés, les voyelles des titres et ce qui est fait.
- **Une seule action pleine (`.strong`) par écran**, dans la barre du bas, sous le pouce. Le reste est `.btn`,
  `.ghost` ou `.round`. Pas de boîte dans une boîte, pas de sur-titre : l'en-tête dit déjà l'étape.
- Deux thèmes : Nuit (`:root`, par défaut) et Jour (`:root[data-mode="jour"]`) ; « Auto » est résolu en JS.
  Une nouvelle catégorie = un jeton `--xxx` et `--xxx-bg` dans **ces deux blocs**, plus une classe `.xxx{--c;--cb}`.
- Polices : Plus Jakarta Sans (texte, titres), Amiri (arabe), Noto Naskh (interface arabe).
- **Zéro arabe** : `٠` est un point. Jamais de « · » ni de « . » collé à un chiffre arabe (٢ se lirait ٢٠) :
  écrire `١- …`, `سورة: ٢`, et `rf('S:V')` pour une référence dans une pastille.
- Français : les espaces insécables (« : », « ? », guillemets) sont posées par `T` et `L`, ne pas les écrire.
- Taille de l'arabe réglable : toute police arabe du contenu s'écrit `font-size:calc(… * var(--as))`.
- Mobile d'abord (390 px, et rien ne déborde à 320 px), zones tactiles de 44 px, `prefers-reduced-motion` respecté.

## Publier

**PWA** : committer et pousser sur `main` ; le workflow `.github/workflows/pages.yml` lance
`tools/build_pwa.py` et publie `site/`. Ne jamais éditer `site/` à la main.

**Artifact** (aperçu dans Claude) :

L'artifact est multi-fichiers. Dans une nouvelle conversation, il faut d'abord le **lire**
(`Artifact` action `read` avec l'URL), puis publier avec `url` = l'URL ci-dessus,
`file_path` = `app/index.html` et `files` = tous les fichiers (`css/app.css`, `js/core.js`,
`js/*.js`, `fonts/*.woff2`, chaque `lessons/*.js`), chemins relatifs à `app/` (utiliser `root: "app"`).
Alternative : `python3 tools/bundle.py` produit `dist/nahw-saghir.html` en un seul fichier.
