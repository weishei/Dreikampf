# Baut docs/raketen-test.html aus genau dem Code, der im Spiel steckt.
# Aufruf im Projektordner: python3 tools/raketen-testseite.py
import re, os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s=open(os.path.join(ROOT,'index.html'),encoding='utf-8').read()
i=s.index('const RAK=(function(){'); i=s.rindex('/* ========== GIPFELRAKETE',0,i)
j=s.index('/* ========== Ende GESCHICK ========== */',i)
mod=s[i:j].rstrip()+'\n'
a=s.index('.rakhud{align-items:center}'); b=s.index('\n',s.index('.rakgo{',a))
css=s[a:b]
assert ':has(' not in css and css.count('\n')==8, css
page='''<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Gipfelrakete – Test</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@600;800;900&family=Figtree:wght@400;600;800&display=swap" rel="stylesheet">
<style>
/* Grundlook wie im Spiel (Auszug aus index.html) */
:root{--bg:#17133a;--bg2:#211b52;--panel:#2a2365;--line:#4a3f9a;--fg:#f6f2ff;--muted:#b9b1e6;--ink:#1a1442;--p0:#ff7a59;--p1:#3ed6c0;--p2:#ffc93c;--good:#4ade80;--bad:#ff5a78;--display:"Unbounded","Arial Black",system-ui,sans-serif;--body:"Figtree",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color-scheme:dark}
html,body{height:100%;margin:0}
body{background:var(--bg);background-image:radial-gradient(ellipse 90% 45% at 50% -8%,#3b2f8f 0%,rgba(59,47,143,0) 70%);background-attachment:fixed;color:var(--fg);font-family:var(--body);font-size:16px;line-height:1.45;-webkit-tap-highlight-color:transparent}
#main{max-width:480px;margin:0 auto;box-sizing:border-box;padding-block:12px 28px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));display:flex;flex-direction:column;gap:14px}
button{font:inherit;color:inherit;cursor:pointer;-webkit-user-select:none;user-select:none;touch-action:manipulation}
.card{background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:12px 16px;display:flex;flex-direction:column;gap:6px}
.eyebrow{font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.12em;color:var(--muted)}
.btn{display:block;width:100%;border:0;border-radius:16px;padding:12px 18px;font-family:var(--display);font-weight:700;font-size:16px;background:linear-gradient(180deg,#ffd45c,#ffb52e);color:var(--ink);box-shadow:0 10px 24px -10px rgba(255,180,40,.7),inset 0 1px 0 rgba(255,255,255,.5);transition:transform .08s,box-shadow .08s}
.btn:active{transform:scale(.98)}
.btn.alt{background:transparent;color:var(--fg);border:2px solid var(--line);box-shadow:none}
.skbox{display:flex;flex-direction:column;gap:8px;touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.skhud{display:flex;justify-content:space-between;font-family:var(--display);font-size:18px}
.skhide{display:none!important}
[hidden]{display:none!important}
/* ===== Gipfelrakete: wörtlich aus index.html ===== */
'''+css+'''
/* ===== nur Testseite ===== */
.tools{display:flex;gap:8px;flex-wrap:wrap}.tools .btn{flex:1 1 140px;width:auto;font-size:14px}
.tot{font-family:var(--display);font-size:24px}
#line{font-family:ui-monospace,Menlo,monospace;font-size:13px;word-break:break-word;background:var(--bg2);border-radius:10px;padding:8px 10px;-webkit-user-select:text;user-select:text}
.small{margin:0;font-size:13px;color:var(--muted)}
</style>
</head>
<body>
<main id="main">
<div class="card"><div class="eyebrow">Geschicklichkeit · 🚀 Gipfelrakete</div><p class="small">Testseite mit demselben Code wie im Spiel.</p></div>
<div class="skbox rakbox"><div class="skhud rakhud"><span id="raksc">0 Punkte</span><span id="rakrow" class="rakrow"></span></div><div class="rakst"><canvas id="rakcv" aria-label="Spielfeld: Tippe, wenn die Rakete ganz oben ist"></canvas><button class="btn skbtn rakgo" id="skb">Start</button></div></div>
<div class="card" id="res" hidden><div class="eyebrow">Dein Ergebnis</div><div class="tot" id="tot"></div><div id="line"></div><button class="btn alt" id="cp">Ergebnis kopieren</button></div>
<div class="tools"><button class="btn alt" id="again">Nochmal</button><button class="btn alt" id="fresh">Neue Raketen</button><button class="btn alt" id="snd">Ton: an</button></div>
</main>
<script>
/* ---------- Ersatz für das Spiel (nur Testseite) ---------- */
let SK={key:"t0",g:"rak",ph:"idle"},soundOn=true,ac=null,seed=Math.floor(Math.random()*1e9),runs=0;
const G={phase:"play",reveal:false,idx:0},ME="du",REDUCED=matchMedia("(prefers-reduced-motion: reduce)").matches;
function step(){return {t:"skill",g:"rak",seed:seed};}
function qKey(){return SK.key;}
function inGame(){return true;}
function getAns(){return null;}
function expired(){return false;}
function fxAllowed(){return !REDUCED;}
function unlockAudio(){try{if(navigator.audioSession&&navigator.audioSession.type!=="playback")navigator.audioSession.type="playback";}catch(e){}try{if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(C)ac=new C();}if(ac&&ac.state==="suspended")ac.resume();}catch(e){}}
'''+mod+'''/* ---------- Ablauf wie im Spiel: Start, Bild für Bild, Ende ---------- */
{
const $=id=>document.getElementById(id);
function reset(newSeed){if(newSeed)seed=Math.floor(Math.random()*1e9);SK={key:"t"+(++runs),g:"rak",ph:"idle"};$("res").hidden=true;$("skb").classList.remove("skhide");$("raksc").textContent="0 Punkte";$("rakrow").innerHTML="";RAK.bind(step(),SK);}
function loop(){if(SK.ph!=="run")return;if(RAK.tick(SK,performance.now())){done();return;}requestAnimationFrame(loop);}
function done(){SK.ph="done";const f=d=>(d>0?"+":d<0?"−":"±")+(Math.abs(d)/1000).toFixed(2).replace(".",",");
  $("tot").textContent=SK.sc+" von 500 Punkten";
  $("line").textContent="Gipfelrakete "+seed+": "+SK.sc+" Punkte ("+SK.res.map(x=>x.d===null?"verpasst":f(x.d)).join(" / ")+")";
  $("res").hidden=false;}
$("skb").addEventListener("pointerdown",e=>{e.preventDefault();if(SK.ph!=="idle")return;unlockAudio();RAK.start(SK,step(),performance.now());$("skb").classList.add("skhide");requestAnimationFrame(loop);});
$("again").addEventListener("click",()=>reset(false));
$("fresh").addEventListener("click",()=>reset(true));
$("snd").addEventListener("click",e=>{soundOn=!soundOn;e.currentTarget.textContent="Ton: "+(soundOn?"an":"aus");});
$("cp").addEventListener("click",e=>{const b=e.currentTarget,t=$("line").textContent,sel=()=>{const r=document.createRange();r.selectNodeContents($("line"));const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent="Markiert – jetzt kopieren";};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(()=>{b.textContent="Kopiert ✓";setTimeout(()=>b.textContent="Ergebnis kopieren",1800);}).catch(sel);else sel();});
reset(false);
window.__rk={state:()=>SK,seed:()=>seed};
}
</script>
</body>
</html>
'''
open(os.path.join(ROOT,'docs','raketen-test.html'),'w',encoding='utf-8').write(page)
print('Seite', len(page.encode()), 'Bytes')
