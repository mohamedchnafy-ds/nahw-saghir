/* js/cours.js — Nahw Saghîr
   « Le cours » : le cours complet d'une leçon, écrit d'après de vrais livres de grammaire et découpé en parties.
   Le contenu est dans lessons/NN-cours.js, qui remplit COURS[id de la leçon]. Chargé après core.js, avant les leçons.

   COURS.l1 = { sources:[{t, d, u}], parts:[{t:{fr,ar}, src:{fr,ar}, fr:()=>html, ar:()=>html}] }
   Règles : ce qui est protégé est expliqué avec nos mots et la page est donnée ; ce qui est ancien (domaine public)
   peut être cité mot pour mot avec cite(). Chaque verset passe par vs() : tools/check_quran.py les vérifie tous. */
const COURS = {};

/* Verset (ou extrait, avec …) : le mot étudié entre <b class="ism|fiil|harf">. */
// (le liant invisible après « ـ » garde les lettres attachées quand la couleur change au milieu d'un mot)
const vs = (ref, a, fr) => `<div class="vs"><p class="vs-ar" lang="ar" dir="rtl">${a.replace(/ـ(<b[^>]*>)/g,'ـ$1\u200D')}</p>${LANG==='ar' ? '' : `<p class="vs-fr">« ${fr} » <small>(sens approché)</small></p>`}${refTag(ref)}</div>`;
/* Citation d'un livre ancien : le texte arabe, notre traduction, la page. */
const cite = (a, fr, who) => `<figure class="cite"><blockquote lang="ar" dir="rtl">${a}</blockquote>${LANG==='ar' ? '' : `<p>« ${fr} »</p>`}<figcaption>${L(who)}</figcaption></figure>`;
const piege = html => `<div class="note"><b>${T('Piège','انْتَبِهْ')}</b>${html}</div>`;
const retenir = html => `<div class="keep"><b>${T('À retenir','الْخُلَاصَةُ')}</b>${html}</div>`;
/* Question qu'on se pose, réponse au toucher. */
const qa = (q, r, cls='') => `<details class="qr"><summary><span>${q}</span>${ico('bas')}</summary><div class="${cls}">${r}</div></details>`;
const qr = (...items) => `<h2>${T('Vérifie-toi','اخْتَبِرْ نَفْسَكَ')}</h2><div class="qrs">${items.map(([q,r])=>qa(q,r)).join('')}</div>`;
/* Mots à deviner : [mot, couleur de la réponse, réponse]. */
const qrList = items => `<div class="qrs words">${items.map(([m,c,r])=>qa(`<b class="w1">${m}</b>`,r,c)).join('')}</div>`;
/* Petit tableau : la première ligne est l'en-tête. */
const tab = (rows, cls='') => `<div class="ctab ${cls}"><table><thead><tr>${rows[0].map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.slice(1).map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const oui = () => `<span class="yes" role="img" aria-label="${T('oui','نَعَمْ')}">${ico('fait')}</span>`;
const non = () => `<span class="no" role="img" aria-label="${T('non','لَا')}">–</span>`;

function renderCours(Ls, i){
  const C = COURS[Ls.id], n = C.parts.length, read = saved.read[Ls.id] || {};
  if (!i) return `<div class="cours"><h1>${T('Le cours complet','الدَّرْسُ الْمُفَصَّلُ')}</h1>
      <p>${L(C.intro)}</p>
      <ol class="toc">${C.parts.map((p,k)=>`<li><button type="button" data-part="${k+1}"><span class="toc-n ${read[k+1]?'read':''}">${read[k+1] ? ico('fait') : AN(k+1)}</span><span>${L(p.t)}</span>${ico('suite','flip')}</button></li>`).join('')}</ol>
      <h2>${T('Les sources','الْمَصَادِرُ')}</h2>
      <ul class="srcs">${C.sources.map(s=>`<li><a href="${s.u}" target="_blank" rel="noopener">${L(s.t)}</a><br><small>${L(s.d)}</small></li>`).join('')}</ul></div>`;
  const p = C.parts[i-1];
  return `<div class="cours"><div class="part"><span>${T(`Partie ${i} sur ${n}`,`الْجُزْءُ ${AN(i)} مِنْ ${AN(n)}`)}</span><button class="link" type="button" data-part="0">${T('Sommaire','الْفِهْرِسُ')}</button></div>
    <h1>${L(p.t)}</h1>${LANG==='ar' ? p.ar() : typo(p.fr())}
    <p class="from">${T('D’après','الْمَرْجِعُ:')} ${L(p.src)}</p></div>`;
}
