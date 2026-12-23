/* js/audio.js — Nahw Saghîr
   Écouter un verset : tout élément [data-play="S:V"] lance sa récitation, un second toucher l'arrête.
   Récitation : Mahmoud Khalil Al-Husary, choisie pour ses voyelles très nettes (everyayah.com, 50 Ko par verset).
   Un verset déjà écouté est gardé sur l'appareil et marche hors ligne. Chargé après core.js. */
const AUDIO_BASE = window.NAHW_AUDIO || 'https://everyayah.com/data/Husary_64kbps/';
const audioUrl = ref => AUDIO_BASE + ref.split(':').map(n => n.padStart(3,'0')).join('') + '.mp3';
const player = new Audio();
let playing = '', wanted = 0;

/* Bouton d'écoute en toutes lettres. */
const playBtn = ref => `<button class="btn" type="button" data-play="${ref}">${ico('son','i-off')}${ico('stop','i-on')}<span class="i-off">${T('Écouter','اسْتَمِعْ')}</span><span class="i-on">${T('Arrêter','إِيقَافٌ')}</span></button>`;
function markPlaying(){ document.querySelectorAll('[data-play]').forEach(b=>b.classList.toggle('playing', b.dataset.play===playing)); }
function stopAudio(){ wanted++; player.pause(); playing = ''; markPlaying(); }

async function keep(url){
  try { const c = await caches.open('nahw-audio'); if (!(await c.match(url))){ const r = await fetch(url); if (r.ok) await c.put(url, r); } } catch(e){}
}
async function playVerse(ref){
  if (playing===ref){ stopAudio(); return; }
  const turn = ++wanted, url = audioUrl(ref);
  playing = ref; markPlaying();
  // lecture directe d'abord : sur iPhone, le son doit partir dans le geste lui-même
  try { player.src = url; await player.play(); keep(url); return; }
  catch(e){ if (turn!==wanted || e.name==='AbortError') return; }
  try { const hit = await (await caches.open('nahw-audio')).match(url);
    if (hit && turn===wanted){ player.src = URL.createObjectURL(await hit.blob()); await player.play(); return; } } catch(e){}
  if (turn===wanted){ stopAudio(); toast(T('Impossible de lire ce verset. L’écoute demande internet la première fois.','تَعَذَّرَ الِاسْتِمَاعُ. يَحْتَاجُ إِلَى الْإِنْتَرْنِتِ أَوَّلَ مَرَّةٍ.')); }
}
player.addEventListener('ended', ()=>{ playing = ''; markPlaying(); });
document.addEventListener('click', e=>{ const b = e.target.closest('[data-play]'); if (b) playVerse(b.dataset.play); });
