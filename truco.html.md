<!DOCTYPE html>  
<html lang="es">  
<head>  
<meta charset="utf-8">  
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">  
<title>Truquito con la IA</title>  
<meta name="claude:search" content="Juego de truco argentino contra una máquina con personalidad. Mazo español de 40 cartas, envido, truco, retruco y vale cuatro. Se juega con botones o hablando. Parecido a un juego de cartas de bar.">  
<style>  
:root{--bg:#e9e2cf;--fg:#1d2a22;--cd:#fffdf7;--mu:#5d604f;--ac:#1f6b45;--rd:#b3261e;--bd:#c9bf9f;--ft:#cfe3d2;box-sizing:border-box}  
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#0f2218;--fg:#ece8da;--cd:#1d3226;--mu:#a3b5a8;--ac:#4fc58a;--rd:#ff8a80;--bd:#365042;--ft:#173626}}  
:root[data-theme="dark"]{--bg:#0f2218;--fg:#ece8da;--cd:#1d3226;--mu:#a3b5a8;--ac:#4fc58a;--rd:#ff8a80;--bd:#365042;--ft:#173626}  
html{scroll-padding-top:env(safe-area-inset-top,0px);-webkit-text-size-adjust:100%}  
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.4 system-ui,sans-serif;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);overscroll-behavior-y:contain}  
main,#vz{max-width:480px;margin:0 auto;padding:10px 12px}  
h1{text-align:center;margin:18px 0 4px;font-size:30px;color:var(--ac)}  
.lb{color:var(--mu);font-size:13px;text-align:center;margin:4px 0}  
button,input{font:inherit;color:var(--fg);background:var(--cd);border:1px solid var(--bd);border-radius:10px;padding:10px 12px;touch-action:manipulation}  
button.p{background:var(--ac);color:var(--bg);border-color:var(--ac);font-weight:700}  
button.n{border-color:var(--rd);color:var(--rd)}  
button.s{outline:3px solid var(--ac)}  
button:disabled{opacity:.6}  
.row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:8px 0}  
.top{display:flex;justify-content:space-between;align-items:center;gap:8px}  
.sc{font-size:20px;font-weight:700}  
.bub{background:var(--cd);border:1px solid var(--bd);border-radius:14px;padding:10px 12px;margin:8px 0;min-height:24px}  
.chs{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;font-size:13px}  
.ch{background:var(--cd);border:1px solid var(--bd);border-radius:20px;padding:2px 10px}  
.ch i{color:var(--mu);font-style:normal}  
.tbl{background:var(--ft);border:1px solid var(--bd);border-radius:16px;padding:8px;margin:8px 0;position:relative;transition:outline .15s}  
.cols{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;justify-items:center}  
.c{border-radius:10px;border:1px solid var(--bd);background:var(--cd);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;position:relative}  
.c.m{width:54px;height:76px}.c.m b{font-size:22px}.c.m span{font-size:18px}  
.c.e{background:transparent;border-style:dashed}.c.w{outline:3px solid var(--ac)}  
.hd{width:88px;height:120px}.hd b{font-size:32px}.hd span{font-size:26px}  
.bk{width:40px;height:56px;background:var(--ac);opacity:.75}  
.hint{background:var(--ac);color:var(--bg);padding:10px;border-radius:12px;text-align:center;font-weight:700}  
.acts{display:grid;grid-template-columns:1fr 1fr;gap:8px;min-height:110px;margin:8px 0;align-content:start}  
.w2{grid-column:1/-1}  
.hist{max-height:120px;overflow:auto;background:var(--cd);border:1px solid var(--bd);border-radius:12px;padding:6px 10px;font-size:14px}  
.hist div{padding:2px 0}.hist .h{font-weight:700;color:var(--ac);border-top:1px solid var(--bd);margin-top:4px}  
.on{animation:pu 1s infinite}@keyframes pu{50%{opacity:.5}}  
.tg{display:flex;gap:6px;justify-content:center}.tg button{flex:1}  
body{background:linear-gradient(180deg,var(--bg),var(--ft)) fixed}  
:root[data-th="casino"]{--bg:#0c3b26;--fg:#f1ead2;--cd:#14502f;--mu:#a8c9b4;--ac:#e0b84c;--rd:#ff8a80;--bd:#2d7a50;--ft:#0a5a35}  
:root[data-th="madera"]{--bg:#2b1a10;--fg:#f3e3c8;--cd:#4a2f1c;--mu:#c9ad8a;--ac:#d19a4a;--rd:#ff9a8a;--bd:#6e4a2c;--ft:#5a3b22}  
:root[data-th="bordo"]{--bg:#2a0d14;--fg:#f6e8d8;--cd:#4a1622;--mu:#d2a9a8;--ac:#d4af5a;--rd:#ff9d95;--bd:#7a2a3a;--ft:#5c1a29}  
:root[data-th="oscuro"]{--bg:#101114;--fg:#eceef2;--cd:#1c1e24;--mu:#9aa0ac;--ac:#6ea8ff;--rd:#ff8a80;--bd:#33363f;--ft:#171920}  
:root[data-th="crema"]{--bg:#f3ead6;--fg:#1f2d24;--cd:#fffaf0;--mu:#6a6a58;--ac:#1f6b45;--rd:#b3261e;--bd:#d4c6a0;--ft:#e1dcc0}  
.c:not(.e):not(.bk){box-shadow:0 3px 7px rgba(0,0,0,.35);background:#fffdf7}  
[data-cs="m"] .c:not(.e):not(.bk){border:0;border-radius:14px;background:linear-gradient(160deg,#fff,#ece3cc);box-shadow:0 8px 16px rgba(0,0,0,.4)}  
.bk.b0{background:repeating-linear-gradient(45deg,#7a1f2b,#7a1f2b 6px,#a63446 6px,#a63446 12px);opacity:1}  
.bk.b1{background:repeating-linear-gradient(0deg,#1f4e9c,#1f4e9c 5px,#2f6bc4 5px,#2f6bc4 10px);opacity:1}  
.bk.b2{background:radial-gradient(circle,#d4af5a 20%,#1d3226 22%);opacity:1}  
.av{display:inline-block;font-size:26px;animation:bob 2.5s ease-in-out infinite}  
.hm{animation:bob 3s ease-in-out infinite;text-align:center;font-size:40px;letter-spacing:6px;margin-top:16px}  
@keyframes bob{50%{transform:translateY(-4px)}}  
@keyframes fu{from{transform:translateY(130px) scale(1.25);opacity:0}to{transform:none;opacity:1}}  
@keyframes fd{from{transform:translateY(-130px) scale(1.25);opacity:0}to{transform:none;opacity:1}}  
@keyframes fdf{from{transform:translateY(-130px) rotateY(90deg) scale(1.25);opacity:0}60%{transform:translateY(0) rotateY(0) scale(1.05);opacity:1}to{transform:none;opacity:1}}  
@keyframes dl{from{transform:translateY(-50px) rotate(-10deg);opacity:0}to{transform:none;opacity:1}}  
@keyframes pop{0%{transform:scale(.3) rotate(-6deg);opacity:0}30%{transform:scale(1.2) rotate(3deg);opacity:1}55%{transform:scale(1) rotate(-2deg)}100%{transform:scale(1);opacity:.95}}  
@keyframes gl{50%{box-shadow:0 0 18px 4px var(--ac)}}  
@keyframes spp{50%{transform:scale(1.25)}}  
@keyframes cf{from{transform:translateY(-10vh) rotate(0)}to{transform:translateY(110vh) rotate(360deg)}}  
.fu{animation:fu calc(.45s*var(--sp,1)) ease-out both}.fd{animation:fd calc(.45s*var(--sp,1)) ease-out both}.fdf{animation:fdf calc(.6s*var(--sp,1)) ease-out both}.dl{animation:dl calc(.5s*var(--sp,1)) ease-out both}  
.pop{animation:pop calc(1.2s*var(--sp,1)) ease-out both}.sp{animation:spp .5s}.c.w{animation:gl 1.6s infinite}  
.bn{position:fixed;left:0;right:0;top:28%;text-align:center;font-size:44px;font-weight:900;z-index:8;pointer-events:none;color:#fff;text-shadow:0 3px 12px rgba(0,0,0,.7)}  
.bn.t2{color:#ffd24a}.bn.t3{color:#ff9f43}.bn.t4{color:#ff5252}.bn.te{color:#7ee0ff}  
.cn{position:fixed;top:0;font-style:normal;font-size:24px;animation:cf 3s linear infinite;pointer-events:none}  
[data-k="2"] .c:not(.e):not(.bk){background:transparent;border:0;box-shadow:none;filter:drop-shadow(0 3px 5px rgba(0,0,0,.4))}  
.dots{display:inline-block;animation:pu 1s infinite}  
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}  
.ov{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.7);color:#fff;font-size:26px;font-weight:700;z-index:9;text-align:center;padding:20px;animation:pu 1s infinite}  
.oro{display:inline-block;width:20px;height:20px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3b0,#e6b422 55%,#a67c00);border:1px solid #8a6500}.hd .oro{width:30px;height:30px}  
.s-espada{color:#1f4e9c}.s-basto{color:#2f6b2a}.s-oro{color:#8a6500}.s-copa{color:#b3261e}  
.mano{display:flex;gap:8px;justify-content:center;margin:8px 0;min-height:134px;align-items:flex-end;touch-action:none;user-select:none;-webkit-user-select:none}  
.slotc{position:relative;width:88px;height:120px;flex:0 0 auto;transition:transform .18s ease}  
.slotc .c.hd{width:100%;height:100%;transition:transform .18s ease,box-shadow .18s ease}  
.slotc.sel .c.hd{transform:translateY(-14px);box-shadow:0 10px 20px rgba(0,0,0,.5);outline:3px solid var(--ac)}  
.slotc.dragging{opacity:.35}  
.slotc.dropzone .c.hd{outline:2px dashed var(--ac)}  
.tbl.dropsafe{outline:3px dashed var(--ac);outline-offset:2px}  
.slotc.ghost{opacity:.25}  
.did{background:var(--cd);border:1px solid var(--bd);border-radius:12px;padding:6px 10px;margin:8px 0;font-size:14px}  
.did summary{cursor:pointer;font-weight:700;color:var(--ac);padding:4px 0}  
.did .k{color:var(--mu)}  
.did ul{margin:6px 0 6px 18px;padding:0}  
.did li{margin:2px 0}  
.why{font-size:12px;color:var(--mu);text-align:center;margin:2px 0 6px}  
.warn{color:var(--rd);font-weight:700}  
</style>  
</head>  
<body>  
<main id="app"></main>  
<input type="file" id="fi" accept="image/*" multiple hidden>  
<div id="vz" style="display:none">  
<div class="row" style="flex-wrap:nowrap">  
<input id="vi" placeholder="Hablale o escribile…" style="flex:1;min-width:0">  
<button onclick="sendV()">Decir</button>  
<button onclick="nv()">🔊</button>  
<button onclick="nt()">🎚️</button>  
<button id="mb" onclick="mic()">🎤</button>  
</div>  
<div id="vm" class="lb"></div>  
</div>  
<script>  
"use strict";  
/* ============================================================  
UTILIDADES Y CARTAS  
============================================================ */  
const $=i=>document.getElementById(i);  
const R=n=>Math.random()<n;  
const rnd=(a,b)=>a+Math.random()*(b-a);  
const pick=a=>a[Math.floor(Math.random()*a.length)];  
const IC={espada:'⚔️',basto:'🪵',oro:'🪙',copa:'🍷'},SU=Object.keys(IC);  
const DN=['Fácil','Normal','Pícaro','Experto'];  
const TN=['','','Truco','Retruco','Vale cuatro'];  
const NUMS=[1,2,3,4,5,6,7,10,11,12];  
let GEN=0;  
const TMS=[];  
function later(fn,ms){const g=GEN;const id=setTimeout(()=>{if(g===GEN)fn()},ms);TMS.push(id);return id}  
function clr(){TMS.forEach(clearTimeout);TMS.length=0}  
const USADAS=new Set();  
function pickNoRep(arr){if(!arr||!arr.length)return '';const disp=arr.filter(x=>!USADAS.has(x));const pool=disp.length?disp:arr;const x=pick(pool);USADAS.add(x);if(USADAS.size>80){const f=USADAS.values().next().value;USADAS.delete(f)}return x}  
const ALL=[];SU.forEach(s=>NUMS.forEach(n=>ALL.push({n,s})));  
function mk(){const d=ALL.map(c=>({n:c.n,s:c.s,id:c.n+c.s+'-'+Math.random().toString(36).slice(2,7)}));for(let i=d.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[d[i],d[j]]=[d[j],d[i]]}return d}  
function pw(c){if(!c)return 0;if(c.n==1&&c.s=='espada')return 14;if(c.n==1&&c.s=='basto')return 13;if(c.n==7&&c.s=='espada')return 12;if(c.n==7&&c.s=='oro')return 11;if(c.n==3)return 10;if(c.n==2)return 9;if(c.n==1)return 8;if(c.n==12)return 7;if(c.n==11)return 6;if(c.n==10)return 5;if(c.n==7)return 4;if(c.n==6)return 3;if(c.n==5)return 2;return 1}  
const ev1=c=>c.n>=10?0:c.n;  
function ev(h){if(!h||!h.length)return 0;let b=Math.max(...h.map(ev1));for(let i=0;i<h.length;i++)for(let j=i+1;j<h.length;j++)if(h[i].s==h[j].s)b=Math.max(b,20+ev1(h[i])+ev1(h[j]));return b}  
function esFlor(h){return h.length===3&&h.every(c=>c.s===h[0].s)}  
function florPts(h){return esFlor(h)?20+h.reduce((s,c)=>s+ev1(c),0):0}  
/* ============================================================  
ESTADO GLOBAL  
============================================================ */  
let CFG={d:1,m:'btn',f:0,t:30,k:0,th:'auto',cs:0,bk:0,an:1,sp:1,fx:1,did:0,pac:1};  
let DL=1,TG=30,ST='home';  
let G=null,S={p:0,a:0};  
let LOG=[],HN=0;  
let BUB='',MD='😏',BN=null,BID=0,SH='',THK=0;  
let SEEN=new Set();  
let CONF=false;  
let VI=-1,PT_v=.7;  
let DK={},PK=0,SMP=null,DIC=null,SR=null,LIS=false,BUSY=false;  
let SEL=null,ENDTX='';  
let IDLE_T=null,IDLE_GEN=0,IDLE_DONE=new Set();  
function vs(){try{return speechSynthesis.getVoices().filter(v=>/^es/i.test(v.lang))}catch(e){return[]}}  
const vozOn=()=>CFG.m=='voz'&&typeof speechSynthesis!='undefined'&&!!window.speechSynthesis;  
/* ============================================================  
CONTROLADOR CENTRAL DE DIÁLOGOS  
Prioridades (menor número = más importante):  
0 cantos y respuestas del juego · 1 reacciones al jugador / fin de mano  
2 comentarios de cartas · 3 ambiente (espera, previas)  
Reglas: una sola frase por evento (ev), los comentarios de ambiente  
no interrumpen nada y respetan una pausa mínima, lo importante  
espera su turno en una cola de 1 lugar y lo viejo se descarta.  
============================================================ */  
const DLG={  
cur:null,pend:null,evs:new Set(),last:0,lastT:'',tm:null,  
busy(){return !!this.cur&&Date.now()<this.cur.until},  
newEvent(){this.pend=null},  
reset(){this.stop();this.pend=null;this.evs.clear();this.last=0;this.lastT=''},  
stop(){clearTimeout(this.tm);this.cur=null;try{if(typeof speechSynthesis!='undefined')speechSynthesis.cancel()}catch(e){}},  
say(t,p,ev,force){  
if(!t)return false;  
if(ev&&this.evs.has(ev))return false;  
const now=Date.now();  
if(p>=2&&!force&&now-this.last<7000)return false;  
if(t===this.lastT&&now-this.last<4000)return false;  
if(this.busy()){  
const c=this.cur;  
if(force||(p<c.p&&c.p>=2)||(!vozOn()&&p<=c.p))this.stop();  
else if(p<=1){  
if(ev)this.evs.add(ev);  
if(!this.pend||p<=this.pend.p)this.pend={t,p,ev,at:now};  
return false;  
}else return false;  
}  
return this.play(t,p,ev);  
},  
play(t,p,ev){  
if(ev){if(this.evs.size>300)this.evs.clear();this.evs.add(ev)}  
const voz=vozOn();  
const est=Math.min(15000,voz?1500+t.length*90:900+t.length*45);  
const c={t,p,until:Date.now()+est};  
this.cur=c;this.last=Date.now();this.lastT=t;BUB=t;  
clearTimeout(this.tm);this.tm=setTimeout(()=>this.end(c),est+600);  
if(voz){  
try{  
if(speechSynthesis.speaking||speechSynthesis.pending)speechSynthesis.cancel();  
const u=new SpeechSynthesisUtterance(t),v=vs();  
const m=VI>=0&&v.length?v[VI%v.length]:v.find(x=>/diego|jorge|juan|carlos|pablo|male|masculin/i.test(x.name))||v.find(x=>/AR/i.test(x.lang))||v[0];  
if(m){u.voice=m;u.lang=m.lang}else u.lang='es-AR';  
u.pitch=PT_v;u.rate=.95;  
u.onend=u.onerror=()=>this.end(c);  
speechSynthesis.speak(u);  
}catch(e){}  
}  
if(ST=='game')render();  
return true;  
},  
end(c){  
if(this.cur!==c)return;  
clearTimeout(this.tm);this.cur=null;  
const n=this.pend;this.pend=null;  
if(n&&Date.now()-n.at<5000)this.play(n.t,n.p,n.ev);  
else if(ST=='game')render();  
}  
};  
const MDM={truco:'😈',env:'😈',win:'😎',lose:'😤',no:'😬',parda:'🤝',alta:'😮',pb:'🥱',baja:'🤫',envm:'🧐',flor:'🌸',retruco:'😈',vale:'🔥',raise:'😈',chic:'😏',quiero:'😏'};  
function sayK(k,p,ev,pre){  
const arr=TX[k];if(!arr)return false;  
MD=MDM[k.replace('_int','')]||'😏';  
const pr=pre?(R(.22)?chamuyo():R(.12)?pickNoRep(TX.dud):''):'';  
const t=(pr?pr+' ':'')+pickNoRep(arr);  
return DLG.say(t,p,ev);  
}  
function setB(t){if(!DLG.busy())BUB=t}  
/* Chamuyo: la IA "adivina" o inventa cartas del jugador. Usa SOLO lo que está a la vista  
(la última carta que tiró) y el azar; nunca mira la mano real del jugador. */  
function chamuyo(){  
if(!G)return '';  
const v=G.pl.p[G.pl.p.length-1],s=v?v.s:pick(SU);  
const nom=c=>c.n+' de '+c.s;  
if(R(.3)){  
const f={n:pick([8,9]),s};  
return pickNoRep(['Tirás eso y seguro tenés el '+nom(f)+'… ah no, ese no existe.','Seguro tenés el '+nom(f)+'. Ya sé que no hay, pero con vos todo es posible.','Ese gesto es de quien tiene el '+nom(f)+'. Inventado, pero convencido.']);  
}  
const g=pick([{n:1,s:'espada'},{n:1,s:'basto'},{n:7,s:'espada'},{n:7,s:'oro'},{n:3,s},{n:2,s}].filter(c=>!(v&&c.n==v.n&&c.s==v.s)));  
const l=['Así que tenés el '+nom(g)+', ¿no? Me lo imaginaba.','Seguramente tenés el '+nom(g)+'. Te leo como un diario.','Yo apuesto a que guardás el '+nom(g)+'.','Cara de quien esconde el '+nom(g)+'. No me engañás.'];  
if(v)l.push('Tirás un '+v.n+' y yo sé que atrás viene el '+nom(g)+'. O me equivoco, vamos a ver.');  
return pickNoRep(l);  
}  
function lg(t,k){LOG.unshift({t,k:k||''})}  
/* ============================================================  
DIÁLOGOS  
============================================================ */  
const TX={  
saludo:['¡Repartí nomás, que te espero!','Dale que arrancamos.','Vamos a ver qué tenés hoy.','A ver, che, mostrá lo que sabés.'],  
charla:['Mirá vos, ¿y eso a qué viene? Seguí jugando.','Hablá lo que quieras, que igual te gano.','Me gusta la charla, pero las cartas no se tiran solas.','Sos simpático… para ser alguien que va a perder.','Dale, contame, pero no aflojes.','Uy, qué mano. O qué actuación.','Se me está ocurriendo algo picante.','Ese gesto lo conozco: estás de farol.','Dale, hermano, no te me achiques ahora.','Estás más perdido que turco en la neblina.','¿Qué pasa, te quedaste sin nafta?','Te veo medio flojito hoy, eh.','No te hagas el guapo que todavía no empezó lo bueno.','Dale, pensá tranquilo, que no te tengo miedo.','Mirá cómo te tiembla el pulso, maestro.'],  
alta:['¿Y ese ancho de dónde lo sacaste, de la manga?','Uh, mirá lo que tenía guardado el señor.','Esa carta pesa más que una promesa electoral.','Ojo con esa, che.'],  
pb:['¿Eso es todo lo que tenés? Me estás cargando.','Tirás un cuatro y te ponés serio, qué cara dura.','Con esa carta no hacés ni cosquillas, pibe.','Ahí va una de las flojas, ¿no?'],  
baja:['Empezamos bajito, como en la cancha de barrio.','Salgo con un mango, a ver qué hacés.','Arranco de abajo, che. Sin apuro.','Una tranquila para empezar.'],  
envm:['Envido en mesa. Los tantos no mienten, la cara sí.','A la mesa los tantos, che.','Se mostraron los tantos. Hora de llorar o de festejar.'],  
parda:['¡Parda la mejor, che!','Parda… ahora se pone bueno.','Parda la mejor. Tirá la que tengas.'],  
quiero_int:['Quiero. Dale nomás.','Quiero, no me asustás.','Quiero, y después no llorés.','Bueno, ya fue. Quiero.','Te voy a aceptar, pero después no me vengas a llorar.','Quiero. Y que Dios reparta suerte.'],  
no_int:['No quiero. Esta te la regalo.','Andá, llevátela. No quiero.','No quiero. Pero la próxima no te salvás.','Paso. Si estás mintiendo te voy a hacer pagar.','No quiero. Pero no te agrandés.'],  
truco_int:['¡Truco! A ver si te la bancás.','Truco, che. Pensalo bien.','¡Truco! Y no me mires así.','Truco. Me estoy divirtiendo.','Truco, pibe. Dale que te animás.'],  
retruco_int:['¡Retruco! Y que se escuche.','Retruco, campeón. ¿Y ahora?','Retruco, a ver si te animás.'],  
vale_int:['¡Vale cuatro! Todo o nada.','Vale cuatro. Acá se define.','¡Vale cuatro, che! Te la juego.'],  
envido_int:['¡Envido! Tengo algo guardado.','Envido. ¿Te animás?','Envido, campeón. Contá tus tantos.','Envido, y que gane el que menos miente.'],  
win:['Ja, esa fue mía.','Te dije que sabía jugar.','Otra para la máquina.','Esa es la mía. Anotá en la libretita.'],  
lose:['Bien jugado… la próxima no.','Uh, me ganaste. Revancha.','Suerte de principiante, che.','Ay, me dolió. Pero sigo en carrera.'],  
huh:['No te entendí, campeón. Hablá claro o tirá una carta.','Eso ahora no se puede. Estás más perdido que turco en la neblina.','Pará, no te sigo. Repetí o jugá.'],  
espera:['¿Y? Tenés tres cartas nomás, no pienses tanto.','¿Estás jugando al Truco o resolviendo una ecuación diferencial?','Dale, campeón, que las cartas no se van a jugar solas.','¿Qué tanto pensás? ¿Las estás consultando con un abogado?','Me estás haciendo envejecer acá.','Si querés te doy un ratito más, total tampoco tengo nada.','¿Te quedaste sin batería o sin ideas?'],  
dud:['Mmm… no sé qué tenés.','Pará… dejame pensar.','Mmm… te estás haciendo el vivo.','Te veo muy confiado. Eso me preocupa.'],  
cant:['Otra vez truco… ¿tenés algo o es costumbre?','Cantás truco como quien pide un café. Desconfío.','Tanto truco me huele a puro cuento.'],  
raise_int:['No tengo un carajo, pero quiero subir la apuesta.','No tengo nada. Pero tengo una dignidad que defender. Subo.','¿Querés guerra? Entonces subo, che.'],  
pre:{duda:['Mmm… no sé qué tirar.','Dejame pensar, que esto no es tan simple.','No me gusta nada esta mano. Pero tampoco me gusta perder.'],canchera:['Esta la juego con los ojos cerrados.','Mirá y aprendé, pibe.','Tengo todo bajo control. Casi.'],misterio:['...','Tené paciencia, que lo bueno se hace esperar.'],desc:['Te veo muy tranquilo. Demasiado.','¿Y es a cara? Parece que tenés algo.']},  
sorp:['¡No puede ser! Con la mano que tenía…','Pará, pará. ¿Cómo me ganaste esa?'],  
gran:['¡Y con retruco encima! Te hice pelota, campeón.','Eso, eso, eso. Se acabó el chiste.'],  
chic:['¿Ya te achicaste? Esperaba más de vos.','Uy, qué rápido te arrugaste.','Sabía que no te la bancabas.'],  
flor_int:['¡Flor! Y no es cuento.','Flor, che. A ver quién me la discute.','¡Flor! La suerte me sonríe.']  
};  
/* ============================================================  
ESTRATEGIA DE ENVIDO (probabilidad exacta, sin ver tus cartas)  
Se enumeran las manos posibles del rival a partir de las cartas  
que la IA NO ve: el resto del mazo menos las propias y las que  
el jugador ya tiró a la mesa.  
============================================================ */  
function pGanaEnvido(mine,known,soyMano){  
const v=ev(mine),used=new Set(mine.concat(known).map(c=>c.n+c.s));  
const rest=ALL.filter(c=>!used.has(c.n+c.s)),k=3-known.length;  
let w=0,t=0;  
const chk=h=>{t++;const o=ev(h);if(v>o||(v==o&&soyMano))w++};  
if(k<=0)chk(known);  
else if(k==1)rest.forEach(a=>chk(known.concat(a)));  
else if(k==2){for(let i=0;i<rest.length;i++)for(let j=i+1;j<rest.length;j++)chk(known.concat(rest[i],rest[j]))}  
else{for(let i=0;i<rest.length;i++)for(let j=i+1;j<rest.length;j++)for(let l=j+1;l<rest.length;l++)chk([rest[i],rest[j],rest[l]])}  
return t?w/t:.5;  
}  
let PEC={k:'',v:.5};  
function pEnv(){  
const k=HN+':'+G.pl.p.length;  
if(PEC.k!=k)PEC={k,v:pGanaEnvido(G.o.a,G.pl.p,G.mano=='a')};  
return PEC.v;  
}  
/* valor de aceptar vs. rechazar: gana/pierde "total" si acepta, pierde "acum" si rechaza.  
Si aceptar puede cerrar la partida (a favor o en contra), se pondera. */  
function valorAceptar(p,total,acum){  
let evA=p*total-(1-p)*total;  
if(S.p+total>=TG)evA-=(1-p)*3;  
if(S.a+total>=TG)evA+=p*3;  
return {ev:evA-(-acum),p};  
}  
function iaCantaEnvido(){  
const p=pEnv(),d=DL,v=ev(G.o.a);  
const dif=S.a-S.p;  
let prob;  
if(p>=.70)prob=.85;else if(p>=.55)prob=.60;else if(p>=.42)prob=.35;else prob=.05;  
if(p<.42){ // farol: más probable en niveles altos y cuando va perdiendo  
prob=[.04,.10,.18,.26][d]||.10;  
if(dif<=-6)prob+=.10;  
if(dif>=6)prob-=.08;  
}  
if(d==0&&v<=4)prob=Math.min(prob,.08);  
return R(Math.max(0,Math.min(1,prob)));  
}  
function iaRespondeEnvido(apuesta,ctx){  
const d=DL,p=pEnv();  
const r=valorAceptar(p,ctx.total,ctx.acum);  
let sesgo=(S.a-S.p>=8?-.4:0)+(S.p-S.a>=8?.4:0);  
const ruido=[1.6,.7,.25,0][d]||.7;  
let acepta=r.ev+sesgo+rnd(-ruido,ruido)>0;  
if(acepta&&p>=.88&&ctx.puedeSubir&&R([.12,.22,.32,.42][d]||.22))return 'r';  
if(!acepta&&p<.30&&d>=2&&ctx.puedeSubir&&R(d==3?.07:.04))return 'r'; // farol  
return acepta?'q':'n';  
}  
/* ============================================================  
ESTRATEGIA DE TRUCO (usa solo lo que la IA puede ver)  
============================================================ */  
function fz(){  
const h=G.h.a,r=G.res,op=G.tb.p;  
if(!h.length)return 0;  
const ps=h.map(pw).sort((a,b)=>b-a);  
let s;  
if(r.length==0){  
const w=ps.length>=3?[.45,.35,.2]:ps.length==2?[.6,.4]:[1];  
s=ps.reduce((a,x,i)=>a+x*(w[i]||0),0)/14;  
}else if(r.length==1){  
if(r[0]=='t')s=ps[0]/14+.12;  
else if(r[0]=='a')s=.25+ps[0]/14*.6;  
else s=Math.min(ps[0],ps[1]||ps[0])/14*.8;  
}else s=ps[0]/14;  
if(op)s+=ps[0]>pw(op)?.08:-.15;  
return Math.max(0,Math.min(1,s));  
}  
function iaRespondeTruco(v){  
const s=fz(),d=DL,dif=S.a-S.p;  
const cercaGanar=S.a>=TG-3,cercaPerder=S.p>=TG-3;  
let umbral=[.44,.50,.54,.58][d]||.5;  
umbral+=(v-2)*.06;  
if(cercaPerder&&dif<0)umbral-=.05;  
if(cercaGanar&&dif>0)umbral+=.03;  
if(dif<=-8)umbral-=.04;  
let acepta=s>=umbral;  
if(d==0&&R(.18))acepta=!acepta;  
if(d==1&&R(.07))acepta=!acepta;  
if(!acepta&&d>=2&&R(d==3?.07:.04))acepta=true; // aguanta un farol  
if(acepta&&v<4){  
if(s>=.78&&R([.10,.25,.35,.45][d]||.25))return 'r';  
if(s<.40&&d>=2&&R(.04))return 'r'; // re-farol  
}  
return acepta?'q':'n';  
}  
/* ============================================================  
PARSER DE COMANDOS  
============================================================ */  
function norm(t){return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim()}  
const BAD=/quiero|truco|envido|mazo|vale cuatro|acepto/i;  
function parseCmd(raw){  
const t=norm(raw).replace(/[.,;:!?¡¿"'()]/g,' ').replace(/\s+/g,' ').trim();  
if(!t||!G)return{accion:'ninguna'};  
const w=t.split(' ').length,q=G.pend,has=r=>r.test(t);  
const no=has(/\bno (quiero|acepto|lo quiero|va)\b|\bpaso\b|\bme achico\b|\bno gracias\b/);  
const si=!no&&w<=9&&has(/\b(quiero|acepto|vamos|bueno ya fue)\b/)&&!has(/\bte quiero (ver|conocer)\b/);  
if(has(/\b(me voy|al mazo|me retiro|abandono)\b/)&&w<=6)return{accion:'mazo'};  
const et=has(/\bfalta envido\b|\bla falta\b/)?'falta_envido':has(/\breal envido\b/)?'real_envido':(has(/\benvido\b/)&&w<=6&&!has(/\b(el|al|del|ese|este) envido\b/))?'envido':null;  
const tr=has(/\bretruco\b/)?'retruco':has(/\bvale (cuatro|4)\b/)?'vale_cuatro':(has(/\btruco\b/)&&w<=7&&!has(/\b(el|al|del|este|ese|un) truco\b/))?'truco':null;  
if(q&&q.by=='a'){  
if(no&&w<=9)return{accion:'no_quiero'};  
if(et&&(q.k=='e'||q.k=='t'))return{accion:et};  
if(tr&&q.k=='t'&&tr!='truco')return{accion:tr};  
if(si)return{accion:'quiero'};  
return{accion:'ninguna',motivo:'charla'};  
}  
if(et)return{accion:et};  
if(tr)return{accion:tr};  
if(/\bprimera\b|\bla 1\b|\bcarta 1\b/.test(t)&&G.h.p.length)return{accion:'carta',carta:0};  
if(/\bsegunda\b|\bla 2\b|\bcarta 2\b/.test(t)&&G.h.p.length>1)return{accion:'carta',carta:1};  
if(/\btercera\b|\bla 3\b|\bcarta 3\b/.test(t)&&G.h.p.length>2)return{accion:'carta',carta:2};  
return{accion:'ninguna',motivo:'charla'};  
}  
/* ============================================================  
VOZ: reproducción y reconocimiento  
============================================================ */  
function nv(){const v=vs(),m=$('vm');if(!v.length){m.textContent='Sin voces en español.';return}VI=(VI+1)%v.length;m.textContent='Voz: '+v[VI].name;DLG.say('Así sueno ahora, campeón.',0,'voice_test_'+Date.now(),true)}  
function nt(){PT_v=PT_v<=.5?.7:PT_v<=.7?.9:PT_v<=.9?1.1:.5;$('vm').textContent='Tono: '+(PT_v<=.5?'muy grave':PT_v<=.7?'grave':PT_v<=.9?'medio':'agudo');DLG.say('Así suena este tono.',0,'tone_test_'+Date.now(),true)}  
function rm(){  
const b=$('mb');if(!b)return;  
b.textContent=LIS?'🎤 Escuchando…':BUSY?'🎤 Procesando…':'🎤';  
b.className=LIS||BUSY?'p on':'';  
}  
let lastHeard='',lastHeardT=0;  
async function hear(t){  
t=(t||'').trim();  
if(!t||ST!='game'||!G)return;  
const tl=norm(t);  
if(tl.replace(/[^a-z0-9]/g,'').length<2)return; // ruido  
if(tl===lastHeard&&Date.now()-lastHeardT<2500)return; // transcripción repetida  
const ls=norm(DLG.lastT||'');  
if(ls&&Date.now()-DLG.last<8000&&tl.length>4&&(ls.includes(tl)||(ls.length>15&&tl.includes(ls.slice(0,15)))))return; // eco de la propia voz  
if(BUSY){$('vm').textContent='Esperá un segundo…';return}  
lastHeard=tl;lastHeardT=Date.now();  
$('vm').textContent='Dijiste: '+t;  
DLG.newEvent(); // descarta lo viejo, sin cortar lo que está sonando  
if(!SMP){  
const p=parseCmd(t);  
ejecutarCoord(p.accion,p.carta,t);  
return;  
}  
const q=G.pend;  
const sit={  
turno:G.turn=='p'?'jugador':'maquina',  
pendiente:q?(q.by=='a'?'la maquina canto '+(q.k=='e'?EN[q.chain[q.chain.length-1]]:TN[q.v])+' y espera respuesta':'el jugador canto y espera a la maquina'):'ninguno',  
acciones_validas:Object.keys(al()),  
cartas_jugador:G.h.p.map((c,i)=>i+': '+c.n+' de '+c.s),  
marcador:'jugador '+S.p+', maquina '+S.a  
};  
BUSY=true;rm();  
try{  
const r=await SMP.json('Sos la maquina rival en un truco argentino. El jugador dijo: "'+t+'". Situacion: '+JSON.stringify(sit)+'. IMPORTANTE: si la frase es charla/chicana/casual, accion="ninguna". Solo si es un pedido claro de jugar, cantar o responder, devolve accion. Responde SOLO JSON: { "accion": "quiero|no_quiero|truco|retruco|vale_cuatro|envido|real_envido|falta_envido|mazo|carta|ninguna", "carta": indice o null, "respuesta": "reaccion breve con humor (max 25 palabras), sin revelar cartas" }',{modelTier:'quick',cache:false});  
BUSY=false;rm();  
if(ST!='game'||!G)return;  
ejecutarCoord(r.accion,typeof r.carta=='number'?r.carta:-1,t,r.respuesta);  
}catch(e){BUSY=false;rm();if(ST!='game'||!G)return;const p=parseCmd(t);ejecutarCoord(p.accion,p.carta,t)}  
}  
/* Una sola intervención por comando:  
charla → responde con la frase conversacional, sin tocar el juego  
acción → manda el juego; la frase conversacional se descarta y habla la acción */  
function ejecutarCoord(accion,carta,rawTexto,respuestaClaude){  
const esCharla=!accion||accion=='ninguna';  
if(esCharla){  
DLG.say(respuestaClaude||pickNoRep(TX.charla),1,'chat_'+Date.now());  
return;  
}  
ejecutar(accion,carta);  
}  
function sendV(){const i=$('vi');const t=i.value;i.value='';hear(t)}  
async function mic(){  
const m=$('vm');  
if(LIS){try{DIC?await DIC.stop():SR&&SR.stop()}catch(e){}return}  
if(DIC){try{await DIC.start()}catch(e){m.textContent='No pude abrir el micrófono.'}return}  
const SRc=window.SpeechRecognition||window.webkitSpeechRecognition;  
if(!SRc){m.textContent='Este navegador no permite reconocimiento de voz. Escribí, o usá el micrófono del teclado.';return}  
try{  
SR=new SRc();SR.lang='es-AR';SR.continuous=false;SR.interimResults=false;SR.maxAlternatives=1;  
SR.onresult=e=>{  
let txt='';  
for(let i=e.resultIndex;i<e.results.length;i++){if(e.results[i].isFinal)txt+=' '+e.results[i][0].transcript}  
txt=txt.trim();  
if(txt){m.textContent='Procesando…';hear(txt)}  
};  
SR.onend=()=>{LIS=false;rm();if(/Escuchando/.test(m.textContent))m.textContent='No te escuché, probá de nuevo.'};  
SR.onerror=e=>{LIS=false;rm();m.textContent=e&&e.error=='no-speech'?'No te escuché, probá de nuevo.':e&&e.error=='not-allowed'?'Falta el permiso del micrófono.':'No pude usar el micrófono.'};  
SR.start();LIS=true;rm();m.textContent='Escuchando…';  
}catch(e){m.textContent='No pude usar el micrófono.';LIS=false;rm()}  
}  
/* ============================================================  
FLUJO DE PARTIDA  
============================================================ */  
function resetTimers(){GEN++;clr();stopIdleTimer();THK=0}  
function play(){  
resetTimers();DL=CFG.d;TG=CFG.t||30;S={p:0,a:0};G=null;LOG=[];HN=0;SEEN=new Set();USADAS.clear();ENDTX='';PEC={k:'',v:.5};IDLE_DONE.clear();  
ST='game';DLG.reset();  
BUB='';  
nh();  
SH='🃏 Barajando y repartiendo…';render();  
later(()=>{SH='';render()},1500);  
}  
function nh(){  
resetTimers();  
CONF=false;HN++;SEL=null;  
const m=G?(G.mano=='p'?'a':'p'):'p';  
const d=mk();  
const o={p:d.slice(0,3),a:d.slice(3,6)};  
G={o,h:{p:o.p.slice(),a:o.a.slice()},tb:{p:null,a:null},pl:{p:[],a:[]},res:[],mano:m,lead:m,turn:m,pts:1,lc:null,pend:null,sv:null,env:false,over:false,rev:0,er:null,ec:[]};  
DLG.newEvent();  
lg('Mano '+HN+' · es mano: '+who(m),'h');  
if(CFG.f){  
const fp=florPts(o.p),fa=florPts(o.a);  
if(fp||fa){  
G.env=true;  
let x,n;  
if(fp&&fa){x=fp>fa?'p':fa>fp?'a':m;n=6}  
else if(fp){x='p';n=3}  
else{x='a';n=3}  
S[x]+=n;  
G.er='🌸 Flor: '+(fp?'vos '+fp:'vos no')+(fa?' · la IA '+fa:' · la IA no')+' → +'+n+' para '+who(x);  
lg('🌸 Flor: '+(fp?'vos '+fp:'vos no')+(fa?', la IA '+fa:', la IA no')+' (+'+n+' para '+who(x)+')');  
sayK('flor_int',1,'flor_'+HN);  
if(S.p>=TG||S.a>=TG)G.over=true;  
}  
}  
setB(m=='a'?'Mano mía. Arranco yo.':'Mano tuya. Tirá.');  
const l=sit();if(l&&R(.3))setB(l);  
render();  
if(m=='a'&&!G.over)later(aiTurn,400);  
if(!G.over)startIdleTimer();  
}  
function siguiente(){nh()}  
function hw(){  
const r=G.res,a=r[0],b=r[1],c=r[2];  
if(r.length<2)return null;  
if(a!='t'){if(b==a||b=='t')return a;if(r.length<3)return null;return c=='t'?a:c}  
if(b!='t')return b;if(r.length<3)return null;return c=='t'?G.mano:c  
}  
function playC(w,idx){  
if(G.over||G.pend||(G.tb.p&&G.tb.a))return;  
if(w=='p'&&(G.turn!='p'||idx===undefined))return;  
if(w=='a'&&G.turn!='a')return;  
const c=G.h[w].splice(idx,1)[0];  
if(!c)return;  
if(w=='p')stopIdleTimer();  
G.tb[w]=c;G.pl[w].push(c);  
SEL=null;  
lg('🃏 '+(w=='p'?'Jugaste':'La IA jugó')+' el '+c.n+' de '+c.s);  
// Un solo comentario posible por carta, y casi siempre juega en silencio.  
const pv=pw(c),cid='carta_'+HN+' '+G.res.length+' '+w;  
if(w=='a'){  
if(G.res.length==0&&!G.tb.p&&pv<=4&&R(.10))sayK('baja',2,cid);  
}else{  
if(pv>=11&&R(.12))sayK('alta',2,cid);  
else if(G.res.length==0&&pv<=3&&R(.08))sayK('pb',2,cid);  
else if(R(.07))DLG.say(chamuyo(),2,cid);  
}  
if(G.tb.p&&G.tb.a){  
render();later(trick,1000);  
}else{  
G.turn=w=='p'?'a':'p';render();  
if(G.turn=='a')later(aiTurn,300);  
else startIdleTimer();  
}  
}  
function trick(){  
if(!G||G.over)return;  
DLG.newEvent();  
const a=pw(G.tb.p),b=pw(G.tb.a);  
const r=a>b?'p':b>a?'a':'t';  
G.res.push(r);  
lg(r=='t'?'⚖️ Parda.':'✅ Baza '+G.res.length+' para '+who(r)+'.');  
G.tb={p:null,a:null};  
if(r=='t'&&G.res.length==1&&R(.5))sayK('parda',2,'parda_'+HN);  
const w=hw();  
if(w)return fin(w,G.pts,'Mano para '+who(w));  
G.lead=r=='t'?G.mano:r;  
G.turn=G.lead;  
render();  
if(G.turn=='a')later(aiTurn,400); else startIdleTimer();  
}  
function mazo(){if(G.over)return;fin('a',G.pts,'Te fuiste al mazo')}  
/* ============================================================  
ENVIDO  
============================================================ */  
const EN={E:'envido',R:'real envido',F:'falta envido'};  
function eVals(l){  
let s=0;  
for(const x of l){  
if(x=='E')s+=2;else if(x=='R')s+=3;else if(x=='F')return Math.max(1,TG-Math.max(S.p,S.a));  
}  
return s;  
}  
function opcionesEnvido(){  
const c=G.ec||[];const o=[];  
if(!c.includes('R')&&!c.includes('F')){  
if(c.filter(x=>x=='E').length<2)o.push('E');  
o.push('R');  
}  
if(!c.includes('F'))o.push('F');  
return o;  
}  
function puedeSubirEnvido(){return opcionesEnvido().length>0}  
function callE(w,t){  
if(G.over||G.env)return;  
if(!(G.pend&&G.pend.k=='e')&&G.pts>1)return;  
t=t||'E';  
if(w=='p')stopIdleTimer();  
ban(EN[t].toUpperCase()+'!','te');  
DLG.newEvent();  
if(G.pend&&G.pend.k=='t')G.sv=G.pend;  
G.ec.push(t);  
G.pend={k:'e',by:w,chain:G.ec.slice()};  
lg('🗣️ '+(w=='p'?'Cantaste ':'La IA canta ')+EN[t]+'.');  
if(w=='a'){sayK('envido_int',0,'ce_'+HN+'_'+G.ec.length);render()}  
else{render();later(()=>aiRespE(),900)}  
}  
function aiRespE(){  
if(!G||!G.pend||G.pend.k!='e'||G.pend.by!='p')return;  
THK=1;render(); // piensa en silencio (puntitos), habla una sola vez al responder  
later(()=>{  
THK=0;  
if(!G||!G.pend||G.pend.k!='e')return;  
const chain=G.pend.chain,last=chain[chain.length-1];  
const ctx={total:eVals(chain),acum:chain.length>1?eVals(chain.slice(0,-1)):1,puedeSubir:puedeSubirEnvido()};  
const r=iaRespondeEnvido(last,ctx);  
if(r=='r'){  
const opts=opcionesEnvido();  
callE('a',opts.includes('F')&&R(.4)?'F':opts.includes('R')?'R':opts[0]);  
}else resE('a',r=='q');  
},rnd(900,2200));  
}  
function resE(w,q){  
if(!G||!G.pend)return;  
const p=G.pend,chain=p.chain||['E'];  
G.pend=null;G.env=true;  
const cid='re_'+HN;  
if(!q){  
const n=chain.length>1?eVals(chain.slice(0,-1)):1;  
S[p.by]+=n;  
G.er='Envido: no quiero (+'+n+' para '+who(p.by)+')';  
lg('🗣️ No quiero envido (+'+n+' para '+who(p.by)+')');  
if(w=='a')sayK('no_int',0,cid,true); else if(R(.6))sayK('chic',1,cid);  
}else{  
const a=ev(G.o.p),b=ev(G.o.a);  
const x=a>b?'p':b>a?'a':G.mano;  
const n=eVals(chain);  
S[x]+=n;  
G.er='Envido: vos '+a+' · la IA '+b+' → gana '+who(x)+' (+'+n+')';  
lg('🗣️ Envido: vos '+a+', la IA '+b+' (+'+n+' para '+who(x)+')');  
if(w=='a')sayK('quiero_int',0,cid,true); else if(R(.5))sayK('envm',1,cid);  
}  
G.ec=[];  
if(S.p>=TG||S.a>=TG){G.over=true;G.sv=null;stopIdleTimer();return render()}  
if(G.sv){  
G.pend=G.sv;G.sv=null;render();  
if(G.pend.by=='p')later(()=>aiRespT(),600);  
return;  
}  
render();  
if(G.turn=='a')later(aiTurn,500); else startIdleTimer();  
}  
/* ============================================================  
TRUCO  
============================================================ */  
function callT(w,key){  
if(G.over)return;  
const v=G.pts+1;  
if(v>4)return;  
if(w=='p')stopIdleTimer();  
ban(TN[v].toUpperCase()+'!','t'+v);  
DLG.newEvent();  
G.pend={k:'t',by:w,v};  
lg('🗣️ '+(w=='p'?'Cantaste ':'La IA canta ')+TN[v].toLowerCase()+'.');  
if(w=='a'){sayK(key||(v==2?'truco_int':v==3?'retruco_int':'vale_int'),0,'ct_'+HN+'_'+v);render()}  
else{render();later(()=>aiRespT(),1000)}  
}  
function aiRespT(){  
if(!G||!G.pend||G.pend.k!='t'||G.pend.by!='p')return;  
THK=1;render(); // piensa en silencio, una sola frase al decidir  
later(()=>{  
THK=0;  
if(!G||!G.pend||G.pend.k!='t')return;  
const v=G.pend.v;  
const r=iaRespondeTruco(v);  
if(r=='r'&&v<4){  
if(!G.env&&G.res.length==0&&G.pts==1&&R(.3)){callE('a','E');return}  
resT('a','r',fz()<.45&&R(.5)?'raise_int':null);  
}else resT('a',r);  
},rnd(1100,2400));  
}  
function resT(w,r,key){  
if(!G||!G.pend)return;  
const p=G.pend;  
if(r=='n'){  
if(w=='a')sayK('no_int',0,'rt_'+HN,true); else if(R(.6))sayK('chic',1,'rt_'+HN);  
return fin(p.by,G.pts,'No quiero de '+who(w),true);  
}  
G.pts=p.v;G.lc=p.by;G.pend=null;  
if(r!='r'){  
if(w=='a')sayK('quiero_int',0,'rt_'+HN+'_'+p.v,true); else lg('🗣️ Quiero de '+who(w)+'. La mano vale '+G.pts+'.');  
}  
if(r=='r')return callT(w,key); // el canto ya habla por sí solo: sin "quiero" extra  
render();  
if(G.turn=='a')later(aiTurn,500); else startIdleTimer();  
}  
/* ============================================================  
IA — turno de juego  
============================================================ */  
function aiTurn(){  
if(!G||G.over||G.turn!='a'||G.pend||(G.tb.p&&G.tb.a)||THK)return;  
THK=1;  
if(R(.05))DLG.say(pickNoRep(TX.pre[pick(['duda','canchera','misterio','desc'])]),3,'pre_'+HN+'_'+G.res.length);  
render();  
later(()=>{  
THK=0;  
if(G&&ST=='game')aiDecide();  
},rnd(600,1600));  
}  
function aiDecide(){  
if(!G||G.over||G.turn!='a'||G.pend||(G.tb.p&&G.tb.a))return;  
const h=G.h.a;  
if(!G.env&&G.res.length==0&&puedeSubirEnvido()&&G.pts==1&&iaCantaEnvido()){  
const opts=opcionesEnvido();  
return callE('a',opts.includes('R')&&R(DL>=2?.35:.15)?'R':'E');  
}  
if(G.lc!='a'&&G.pts<4){  
const s=fz(),dif=S.a-S.p;  
let need=([.52,.60,.66,.70][DL]||.6)+(G.pts-1)*.08;  
if(dif<=-6)need-=.05;  
if(dif>=8)need+=.03;  
const frec=[.25,.45,.60,.72][DL]||.45;  
if(s>need&&R(frec))return callT('a');  
if(s<.30&&(G.res.length==0||G.res[0]!='p')&&R([0,.02,.04,.07][DL]||0))return callT('a','truco_int'); // farol: nunca cuando ya perdió la primera baza  
}  
const idx=h.map((c,k)=>k).sort((x,y)=>pw(h[x])-pw(h[y]));  
const op=G.tb.p;  
let i;  
if(op){  
const win=idx.filter(k=>pw(h[k])>pw(op));  
if(G.res[0]=='t')i=idx[idx.length-1]; // parda en la primera: hay que ganar  
else if(win.length)i=win[0]; // gana con la carta mínima necesaria  
else i=idx[0]; // no llega: guarda las fuertes  
}else{  
i=G.res.length==0?(DL>=2&&R(.4)?idx[0]:idx[Math.min(1,idx.length-1)]):idx[idx.length-1];  
}  
playC('a',i);  
}  
/* ============================================================  
RESOLUCIÓN DE MANO  
============================================================ */  
function fin_o(w,n,m,yaHablo){  
G.pend=null;G.sv=null;  
S[w]+=n;  
lg('🏆 '+m+' (+'+n+' para '+who(w)+')');  
G.over=true;  
stopIdleTimer();  
if(!yaHablo){  
const grande=n>=3||S.p>=TG||S.a>=TG;  
if(grande||R(.5))sayK(w=='p'?'lose':'win',1,'fin_'+HN);  
}  
render();  
}  
function fin(w,n,m,yaHablo){  
fin_o(w,n,m,yaHablo);  
if(S.p<TG&&S.a<TG){  
clr();THK=0;  
later(auto,3500);  
}  
}  
function auto(){  
GEN++;clr();  
SH='🃏 Barajando…';render();  
later(()=>{SH='🂠 Repartiendo… Es mano: '+(G.mano=='p'?'la máquina':'vos');render()},1300);  
later(()=>{SH='';nh()},2700);  
}  
function goHome(){resetTimers();DLG.reset();S={p:0,a:0};G=null;ST='home';SH='';render()}  
function inicio(){if(!G||G.over||CONF)return goHome();CONF=true;render()}  
/* ============================================================  
TEMPORIZADOR DE ESPERA: una sola provocación por turno  
============================================================ */  
function turnKey(){return G?HN+':'+G.res.length+':'+(G.tb.a?1:0):''}  
function esperaJugador(){return G&&!G.over&&G.turn=='p'&&!G.pend&&!(G.tb.p&&G.tb.a)}  
function startIdleTimer(){  
stopIdleTimer();  
if(ST!='game'||!esperaJugador())return;  
const key=turnKey();  
if(IDLE_DONE.has(key))return;  
const g=++IDLE_GEN;  
const ms=([30000,26000,22000,20000][DL]||24000)+rnd(0,6000);  
IDLE_T=setTimeout(()=>{  
IDLE_T=null;  
if(g!==IDLE_GEN||ST!='game'||turnKey()!==key||!esperaJugador())return;  
if(THK||BUSY||LIS||SH||DLG.busy())return; // no pisa nada  
IDLE_DONE.add(key);  
DLG.say(pickNoRep(TX.espera),3,'idle_'+key);  
},ms);  
}  
function stopIdleTimer(){clearTimeout(IDLE_T);IDLE_T=null;IDLE_GEN++}  
/* ============================================================  
ACCIONES DEL JUGADOR  
============================================================ */  
function jugarCarta(cid){  
if(!G||G.over||G.turn!='p'||G.pend||(G.tb.p&&G.tb.a))return;  
const i=G.h.p.findIndex(c=>c.id===cid);  
if(i<0)return;  
playC('p',i);  
}  
function jugarCartaIdx(i){  
if(!G||G.over||G.turn!='p'||G.pend||(G.tb.p&&G.tb.a))return;  
if(i<0||i>=G.h.p.length)return;  
playC('p',i);  
}  
function rq(){if(!G||!G.pend||G.pend.by!='a')return;if(G.pend.k=='e')resE('p',true);else resT('p','q')}  
function rn(){if(!G||!G.pend||G.pend.by!='a')return;if(G.pend.k=='e')resE('p',false);else resT('p','n')}  
function rr(){if(!G||!G.pend||G.pend.k!='t'||G.pend.by!='a')return;resT('p','r')}  
function subirE(t){  
if(!G||!G.pend||G.pend.k!='e'||G.pend.by!='a')return;  
const opts=opcionesEnvido();  
if(!opts.includes(t))return;  
callE('p',t);  
}  
function ejecutar_o(accion,carta){  
if(!G||G.over)return false;  
const q=G.pend;  
if(accion=='quiero'&&q){rq();return true}  
if(accion=='no_quiero'&&q){rn();return true}  
if(accion=='mazo'){mazo();return true}  
if(accion=='carta'){jugarCartaIdx(typeof carta=='number'&&carta>=0?carta:0);return true}  
return false;  
}  
function ejecutar(ac,carta){  
if(!G||G.over){DLG.say(pickNoRep(TX.huh),1,'huh_'+Date.now());return}  
const a=al(),q=G.pend;  
const no=m=>{setB(m);render();$('vm').textContent=m};  
if(!ac||ac=='ninguna'){DLG.say(pickNoRep(TX.charla),1,'chat_'+Date.now());return}  
if(ac=='quiero'||ac=='no_quiero'){if(a.q)return ejecutar_o(ac);return no('No hay nada para aceptar o rechazar ahora.')}  
if(ac=='mazo'){if(a.m)return ejecutar_o(ac);return no('Ahora no podés irte al mazo.')}  
if(ac=='carta'){if(a.c)return ejecutar_o(ac,carta);return no(q?'Primero respondé lo que está pendiente.':'No es tu turno de jugar una carta.')}  
if(ac=='envido'||ac=='real_envido'||ac=='falta_envido'){  
const t={envido:'E',real_envido:'R',falta_envido:'F'}[ac];  
if(a.e&&opcionesEnvido().includes(t))return q&&q.by=='a'&&q.k=='e'?subirE(t):callE('p',t);  
return no(G.pts>1?'El envido ya no se puede cantar: el truco está aceptado.':G.res.length||G.env?'El envido ya pasó en esta mano.':'Ese canto de envido no se puede hacer ahora.')  
}  
if(ac=='truco'||ac=='retruco'||ac=='vale_cuatro'){  
const need={truco:1,retruco:2,vale_cuatro:3}[ac];  
if(q&&q.by=='a'&&q.k=='t'&&a.r&&q.v==need)return rr();  
if(!q&&a.t&&G.pts==need)return callT('p');  
return no(q?'Primero respondé lo que está pendiente.':G.turn!='p'?'No es tu turno para cantar.':G.pts>need?'Ese canto ya se hizo.':G.lc=='p'?'No podés subir vos mismo: tiene que subir la IA.':'Todavía no se puede cantar eso.')  
}  
return no('No entendí esa acción.')  
}  
/* ============================================================  
HINTS Y ACCIONES DISPONIBLES  
============================================================ */  
function al(){  
const o={};  
if(!G||G.over||G.rev||(G.tb.p&&G.tb.a))return o;  
const q=G.pend;  
if(q&&q.by=='a'){  
o.q=1;o.n=1;  
if(q.k=='t'&&q.v<4)o.r=1;  
if(q.k=='e'&&puedeSubirEnvido())o.e=1;  
if(q.k=='t'&&G.pts==1&&!G.env&&G.res.length==0&&opcionesEnvido().length)o.e=1;  
return o;  
}  
if(q)return o;  
if(G.turn=='p'){  
if(!G.env&&G.res.length==0&&G.pts==1&&opcionesEnvido().length)o.e=1;  
if(G.lc!='p'&&G.pts<4)o.t=1;  
o.m=1;o.c=1;  
}  
return o;  
}  
function hint(){  
if(G.rev)return 'Mostrando los tantos…';  
if(G.over)return S.p>=TG||S.a>=TG?'¡Terminó la partida!':'Bazas: '+(G.res.map(r=>r=='t'?'parda':r=='p'?'vos':'la IA').join(' · ')||'—')+'. Se baraja de nuevo en un momento.';  
const q=G.pend;  
if(q&&q.by=='a'){  
if(q.k=='e')return 'Te cantó '+EN[q.chain[q.chain.length-1]]+': ¿querés o no? Tus tantos: '+ev(G.o.p);  
return 'Te cantó '+TN[q.v].toLowerCase()+'. Respondé'+(!G.env&&G.res.length==0?' (o cantá envido primero).':'.');  
}  
if(q)return 'Esperando que responda…';  
return G.turn=='p'?'Tu turno: tirá una carta o cantá.':'Juega la máquina…';  
}  
/* ============================================================  
RENDER  
============================================================ */  
let NEEDR=false;  
function render(){  
if(PDOWN&&PDOWN.moved){NEEDR=true;return} // no destruir la carta que se está arrastrando  
applyCfg();  
$('vz').style.display=ST=='game'?'block':'none';  
const app=$('app');  
if(ST=='opts'){app.innerHTML=optsUI();return}  
if(ST=='deck'){app.innerHTML=deckUI();return}  
if(ST=='home'){app.innerHTML=home();return}  
if(!G){app.innerHTML=home();return}  
const end=S.p>=TG||S.a>=TG;  
const q=G.pend;  
const env=G.env?'jugado':(q&&q.k=='e'?'pendiente':'sin cantar');  
const tru=q&&q.k=='t'?'pendiente: '+TN[q.v]:(G.pts>1?'vale '+G.pts:'sin cantar');  
const cols=[0,1,2].map(i=>`<div><div class="lb">Baza ${i+1}</div>${slot(G.pl.a[i],G.res[i]=='a')}<div style="height:6px"></div>${slot(G.pl.p[i],G.res[i]=='p')}</div>`).join('');  
app.innerHTML=`${end?endUI():''}${BN?`<div class="bn ${BN.c}${an('bn'+BN.id,' pop')}">${BN.t}</div>`:''}${SH?`<div class="ov">${SH}</div>`:''}  
<div class="top">  
<div class="sc${an('sc'+S.p+'-'+S.a,' sp')}">Vos ${S.p} · IA ${S.a} <span class="lb">/ ${TG}</span></div>  
<button onclick="inicio()">${CONF?'¿Salir? Tocá otra vez':'Inicio'}</button>  
</div>  
<div class="chs">  
<span class="ch"><i>Mano</i> ${who(G.mano)}</span>  
<span class="ch"><i>Turno</i> ${G.over?'—':who(G.turn)}</span>  
<span class="ch"><i>Envido</i> ${env}</span>  
<span class="ch"><i>Truco</i> ${tru}</span>  
<span class="ch"><i>Nivel</i> ${DN[DL]}</span>  
</div>  
<div class="bub"><span class="av">${MD}</span> ${end?(S.p>=TG?'¡Ganaste la partida! Me la debés.':'¡Gané yo! Revancha cuando quieras.'):BUB+(THK?' <span class="dots">🤔</span>':'')}</div>  
<div class="row" style="margin:4px">${G.h.a.map((c,i)=>G.over?slot(c,false):bk(i)).join('')}</div>  
<div class="tbl" id="tbl">  
<div class="lb" style="color:var(--fg);font-weight:600">Tus tantos de envido: ${ev(G.o.p)}${G.er?'<br>'+G.er:''}</div>  
<div class="cols">${cols}</div>  
<div class="lb">Arriba: máquina · abajo: vos · La mano vale ${G.pts}</div>  
</div>  
${CFG.did?didUI():''}  
<div class="hint">${hint()}</div>  
<div class="mano" id="mano">${G.h.p.map((c,i)=>{  
const puede=G.turn=='p'&&!G.pend&&!G.over&&!(G.tb.p&&G.tb.a);  
const sel=SEL===c.id?' sel':'';  
return`<div class="slotc${sel}" data-id="${c.id}" data-i="${i}"  
onpointerdown="pDown(event,'${c.id}',${i})"  
onpointercancel="pCancel(event)">  
<button class="c hd s-${c.s}${an('h'+HN+i,'dl')}" style="animation-delay:${i*.15}s" ${puede?'':'disabled'} onclick="tapCarta(event,'${c.id}')">${inner(c)}</button>  
</div>`;  
}).join('')}</div>  
<div class="acts">${acts()}</div>  
<div class="lb">Historial</div><div class="hist">${LOG.map(l=>`<div class="${l.k}">${l.t}</div>`).join('')}</div>`;  
}  
function acts(){  
const a=al(),q=G.pend;  
let b='';  
if(G.over)return S.p>=TG||S.a>=TG?'<button class="p w2" onclick="goHome()">Volver al inicio</button>':'<button class="p w2" onclick="siguiente()">Siguiente mano</button>';  
if(a.q){  
b+='<button class="p" onclick="rq()">Quiero</button><button class="n" onclick="rn()">No quiero</button>';  
if(a.r)b+=`<button onclick="rr()">${q.v==2?'Retruco':'Vale cuatro'}</button>`;  
if(a.e)b+=opcionesEnvido().map(t=>`<button onclick="${q.k=='e'?`subirE('${t}')`:`callE('p','${t}')`}">${EN[t]}</button>`).join('');  
}else{  
if(a.e)b+=opcionesEnvido().map(t=>`<button onclick="callE('p','${t}')">${EN[t]}</button>`).join('');  
if(a.t)b+=`<button onclick="callT('p')">${['','Truco','Retruco','Vale cuatro'][G.pts]}</button>`;  
if(a.m)b+='<button class="n" onclick="mazo()">Al mazo</button>';  
}  
return b;  
}  
/* ============================================================  
DRAG & DROP Y SELECCIÓN  
============================================================ */  
let PDOWN=null,LASTPE=0;  
function pDown(e,cid,i){  
if(!G||G.over||G.turn!='p'||G.pend||(G.tb.p&&G.tb.a))return;  
const el=e.currentTarget;  
PDOWN={cid,i,x:e.clientX,y:e.clientY,t:Date.now(),el,moved:false};  
el.setPointerCapture&&el.setPointerCapture(e.pointerId);  
el.addEventListener('pointermove',pMove);  
el.addEventListener('pointerup',pEnd);  
}  
function overTable(e){  
const t=$('tbl');if(!t)return false;  
const r=t.getBoundingClientRect();  
return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;  
}  
function pMove(e){  
if(!PDOWN)return;  
const dx=e.clientX-PDOWN.x,dy=e.clientY-PDOWN.y;  
if(Math.abs(dx)>8||Math.abs(dy)>8)PDOWN.moved=true;  
if(PDOWN.moved){  
PDOWN.el.style.transform=`translate(${dx}px,${dy}px)`;  
PDOWN.el.classList.add('dragging');  
const t=$('tbl');  
if(t){if(overTable(e))t.classList.add('dropsafe');else t.classList.remove('dropsafe')}  
}  
}  
function pEnd(e){  
if(!PDOWN)return;  
const el=PDOWN.el,cid=PDOWN.cid,moved=PDOWN.moved;  
el.removeEventListener('pointermove',pMove);  
el.removeEventListener('pointerup',pEnd);  
const t=$('tbl');  
if(t)t.classList.remove('dropsafe');  
el.style.transform='';  
el.classList.remove('dragging');  
const over=moved&&overTable(e);  
PDOWN=null;NEEDR=false;  
if(moved){  
if(over){jugarCarta(cid);return}  
render();return;  
}  
LASTPE=Date.now(); // el click que viene después se ignora (evita doble toque)  
tapCarta(e,cid);  
}  
function pCancel(){  
if(PDOWN){  
PDOWN.el.removeEventListener('pointermove',pMove);  
PDOWN.el.removeEventListener('pointerup',pEnd);  
PDOWN.el.style.transform='';PDOWN.el.classList.remove('dragging');  
}  
const t=$('tbl');if(t)t.classList.remove('dropsafe');  
PDOWN=null;  
if(NEEDR){NEEDR=false;render()}  
}  
function tapCarta(e,cid){  
if(e&&e.stopPropagation)e.stopPropagation();  
if(e&&e.type=='click'&&Date.now()-LASTPE<500)return;  
if(!G||G.over||G.turn!='p'||G.pend||(G.tb.p&&G.tb.a))return;  
if(SEL===cid){jugarCarta(cid);SEL=null;render();return}  
SEL=cid;render();  
}  
/* ============================================================  
SLOTS Y DIBUJO  
============================================================ */  
const sy=s=>s=='oro'?'<i class="oro"></i>':IC[s];  
function slot(c,w){return c?`<div class="c m s-${c.s}${w?' w':''}">${inner(c)}</div>`:'<div class="c m e"></div>'}  
function inner(c){  
const k=c.n+c.s;  
if(CFG.k==2)return svgCard(c);  
if(CFG.k==1&&DK[k])return`<img src="${DK[k]}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:9px;display:block"><span style="position:absolute;left:3px;top:3px;background:rgba(0,0,0,.7);color:#fff;font-size:11px;border-radius:6px;padding:0 4px">${c.n}${c.s=='oro'?'🟡':IC[c.s]}</span>`;  
return`<b>${c.n}</b><span>${sy(c.s)}</span>`;  
}  
function bk(i){  
if(CFG.k==2)return`<div class="c bk${an('b'+HN+i,' dl')}" style="background:${bkURI(CFG.bk)} center/cover;opacity:1;animation-delay:${i*.15}s"></div>`;  
if(CFG.k==1&&DK.back)return`<div class="c bk" style="background:url(${DK.back}) center/cover;opacity:1"></div>`;  
return`<div class="c bk b${CFG.bk||0}${an('b'+HN+i,' dl')}" style="animation-delay:${i*.15}s"></div>`;  
}  
/* ============================================================  
CARGA DE FOTOS Y PANTALLAS  
============================================================ */  
const ORD=[];SU.forEach(s=>NUMS.forEach(n=>ORD.push(n+s)));ORD.push('back');  
function dsave(){try{localStorage.setItem('tdk',JSON.stringify(DK));return true}catch(e){return false}}  
function rz(f){return new Promise(r=>{const i=new Image(),u=URL.createObjectURL(f);i.onload=()=>{const h=200,w=Math.round(i.width*h/i.height),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(i,0,0,w,h);URL.revokeObjectURL(u);r(c.toDataURL('image/jpeg',.7))};i.onerror=()=>r(null);i.src=u})}  
function pickAt(i){PK=i;$('fi').click()}  
function nk(n){n=n.toLowerCase();if(/dorso|reverso|back/.test(n))return 'back';const s=/oro|coin/.test(n)?'oro':/espad|sword/.test(n)?'espada':/basto|club/.test(n)?'basto':/copa|cup/.test(n)?'copa':null,m=n.match(/(\d{1,2})/);if(!s||!m)return null;const k=+m[1];return NUMS.includes(k)?k+s:null}  
$('fi').onchange=async e=>{  
const fs=[...e.target.files];let i=PK;  
for(const f of fs){const d=await rz(f);if(!d)continue;const k=fs.length>1?nk(f.name):null;if(k)DK[k]=d;else{if(i>=ORD.length)continue;DK[ORD[i]]=d;i++}}  
e.target.value='';dsave();render();  
};  
function home(){  
const sb=(k,v,l)=>`<button class="${CFG[k]==v?'p':''}" onclick="CFG.${k}=${typeof v=='number'?v:`'${v}'`};render()">${l}</button>`;  
return`<h1>🃏 Truquito con la IA</h1><div class="lb">Truco argentino · mazo español · a ${CFG.t||30} puntos</div>  
<div class="tbl hm">⚔️🪵🪙🍷</div>  
<div class="lb">Dificultad</div><div class="tg">${DN.map((n,i)=>sb('d',i,n)).join('')}</div>  
<div class="lb">Cartas</div><div class="tg">${sb('k',2,'Ilustradas')}${sb('k',0,'Simples')}${sb('k',1,'Mis fotos')}</div>  
<div class="row"><button onclick="ST='deck';render()">Cargar mis fotos (${Object.keys(DK).length}/41)</button></div>  
<div class="lb">Puntos</div><div class="tg">${sb('t',15,'A 15')}${sb('t',30,'A 30')}</div>  
<div class="lb">Flor</div><div class="tg">${sb('f',0,'Sin flor')}${sb('f',1,'Con flor')}</div>  
<div class="lb">Cómo querés jugar</div><div class="tg">${sb('m','btn','Botones')}${sb('m','voz','Con voz')}</div>  
<div class="lb">Modo didáctico</div><div class="tg">${sb('did',0,'No')}${sb('did',1,'Sí')}</div>  
<div class="lb">${CFG.m=='voz'?'Hablás o escribís y la máquina te responde con voz.':'Todo con botones.'}</div>  
<div class="row"><button class="p w2" style="width:100%;padding:14px" onclick="play()">Jugar</button></div>  
<div class="row"><button onclick="ST='opts';render()">🎨 Personalizar</button></div>`;  
}  
function optsUI(){  
const ob=(f,l,on)=>`<button class="${on?'p':''}" onclick="${f};render()">${l}</button>`;  
const T=[['auto','Auto'],['casino','Casino'],['madera','Bar'],['bordo','Bordó'],['oscuro','Oscuro'],['crema','Crema']];  
return`<h1>Personalizar</h1>  
<div class="lb">Tema de mesa</div><div class="row">${T.map(t=>ob(`CFG.th='${t[0]}'`,t[1],CFG.th==t[0])).join('')}</div>  
<div class="lb">Cartas</div><div class="row">${ob('CFG.k=2','Ilustradas',CFG.k==2)}${ob('CFG.k=0;CFG.cs=0','Simples',CFG.k==0&&!CFG.cs)}${ob('CFG.k=0;CFG.cs=1','Modernas',CFG.k==0&&CFG.cs)}${ob('CFG.k=1','Mis fotos',CFG.k==1)}</div>  
<div class="row"><button onclick="ST='deck';render()">Cargar mis fotos (${Object.keys(DK).length}/41)</button></div>  
<div class="lb">Dorso</div><div class="tg">${[0,1,2].map(i=>ob('CFG.bk='+i,'Dorso '+(i+1),CFG.bk==i)).join('')}</div>  
<div class="lb">Animaciones</div><div class="tg">${ob('CFG.an=1','Sí',CFG.an)}${ob('CFG.an=0','No',!CFG.an)}</div>  
<div class="lb">Velocidad</div><div class="tg">${['Lenta','Normal','Rápida'].map((n,i)=>ob('CFG.sp='+i,n,CFG.sp==i)).join('')}</div>  
<div class="lb">Efectos</div><div class="tg">${ob('CFG.fx=1','Sí',CFG.fx)}${ob('CFG.fx=0','No',!CFG.fx)}</div>  
<div class="row"><button class="p" style="width:100%" onclick="ST='home';render()">Listo</button></div>`;  
}  
function deckUI(){  
const cell=(k,i)=>{const im=DK[k],n=parseInt(k),s=k.replace(/^\d+/,'');return`<button onclick="pickAt(${i})" style="padding:0;position:relative;height:88px;overflow:hidden;${im?`background:url(${im}) center/cover`:''}"><span style="position:absolute;left:0;right:0;bottom:0;background:rgba(0,0,0,.7);color:#fff;font-size:12px;padding:2px">${k=='back'?'Dorso':n+' '+(s=='oro'?'🟡':IC[s])}</span></button>`};  
return`<h1>Mis cartas</h1><div class="lb">${Object.keys(DK).length} de 41 cargadas</div>  
<div class="lb">Tocá una carta y elegí su foto. Si elegís varias fotos juntas, se asignan en orden desde esa carta.</div>  
<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin:10px 0">${ORD.map(cell).join('')}</div>  
<div class="row"><button class="p" onclick="if(Object.keys(DK).length)CFG.k=1;ST='home';render()">Listo</button><button class="n" onclick="DK={};dsave();render()">Borrar todas</button></div>`;  
}  
function didUI(){  
return`<details class="did">  
<summary>📖 Modo didáctico: tocá para ver reglas y jerarquía</summary>  
<ul>  
<li><span class="k">Jerarquía:</span> 1 espada > 1 basto > 7 espada > 7 oro > 3 > 2 > 1 > 12 > 11 > 10 > 7 > 6 > 5 > 4.</li>  
<li><span class="k">Envido:</span> cartas del mismo palo suman 20 más sus valores; figuras (10,11,12) valen 0. Si tenés 3 y 7 del mismo palo: 30. Si son de distinto palo: tu carta más alta (7).</li>  
<li><span class="k">Mano:</span> quien es mano juega primero y gana las pardas y los empates de envido.</li>  
<li><span class="k">Truco:</span> se canta antes de tirar. Truco vale 2, Retruco 3, Vale cuatro 4. Si no querés, el rival se lleva lo que valía la mano antes.</li>  
<li><span class="k">Bazas:</span> gana la carta más alta. Se juega a 2 de 3 bazas; si hay parda en la primera, la segunda define.</li>  
</ul>  
</details>`;  
}  
function endUI(){  
const w=S.p>=TG;  
if(!ENDTX)ENDTX=pickNoRep(w?TX.lose:TX.win);  
return`<div class="ov" style="flex-direction:column;gap:12px;animation:none">  
<div style="font-size:42px">${w?'🏆 ¡GANASTE!':'😎 GANÉ YO'}</div>  
<div>${S.p} a ${S.a}</div>  
<div style="font-size:16px;font-weight:400;max-width:300px">${ENDTX}</div>  
<div class="row">  
<button class="p" onclick="play()">Revancha</button>  
<button onclick="goHome()">Menú</button>  
</div>  
${w&&CFG.fx&&CFG.an?Array.from({length:16},(_,i)=>`<i class="cn" style="left:${(i*37)%100}%;animation-delay:${(i%6)*.3}s">${['🎉','✨','🪙','🍷'][i%4]}</i>`).join(''):''}  
</div>`;  
}  
/* ============================================================  
HELPERS DE ANIMACIÓN Y CONFIG  
============================================================ */  
function an(k,c){if(!CFG.an||SEEN.has(k))return '';SEEN.add(k);return ' '+c}  
function ban(t,c){if(!CFG.an||!CFG.fx)return;BN={t,c,id:++BID};setTimeout(()=>{BN=null;if(ST=='game')render()},1400*([1.6,1,.6][CFG.sp]||1))}  
function applyCfg(){  
const d=document.documentElement;  
if(CFG.th&&CFG.th!='auto')d.setAttribute('data-th',CFG.th);else d.removeAttribute('data-th');  
d.setAttribute('data-cs',CFG.cs?'m':'c');  
d.setAttribute('data-k',CFG.k);  
d.style.setProperty('--sp',[1.6,1,.6][CFG.sp]||1);  
try{localStorage.setItem('tcfg',JSON.stringify(CFG))}catch(e){}  
}  
function who(w){return w=='p'?'vos':'la IA'}  
(function sanitizarTX(){  
const ok=/^(truco|env|quiero|no|raise|retruco|vale)/;  
Object.keys(TX).forEach(k=>{  
if(ok.test(k))return;  
const v=TX[k];  
if(Array.isArray(v)){  
const f=v.filter(l=>!BAD.test(l));  
if(f.length)TX[k]=f;  
}else if(v&&typeof v==='object'){  
Object.keys(v).forEach(j=>{  
if(Array.isArray(v[j])){  
const f=v[j].filter(l=>!BAD.test(l));  
if(f.length)v[j]=f;  
}  
});  
}  
});  
})();  
/* ============================================================  
DIBUJO SVG DE CARTAS ILUSTRADAS  
============================================================ */  
const SC={espada:['#1f4e9c'],basto:['#2f6b2a'],oro:['#a67c00'],copa:['#b3261e']},CM={};  
function sym(s,x,y,k){  
let g;  
if(s=='oro')g=`<circle r="9" fill="#e9b824" stroke="#8a6500" stroke-width="1.3"/><circle r="5.6" fill="none" stroke="#8a6500" stroke-width=".9"/><circle r="2" fill="#8a6500"/>`;  
else if(s=='copa')g=`<path d="M-7,-9H7C7,0 3,3 1.5,4.5V7.5H5.5V10H-5.5V7.5H-1.5V4.5C-3,3 -7,0 -7,-9Z" fill="#d8443a" stroke="#6e1612" stroke-width="1.2"/><path d="M-4.5,-6.5Q-4,-1 -1.5,1" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1"/>`;  
else if(s=='espada')g=`<path d="M0,-12L3.2,-7V4.5H-3.2V-7Z" fill="#dfe6f2" stroke="#1f3f7a" stroke-width="1.2"/><rect x="-7" y="4.5" width="14" height="2.6" rx="1" fill="#c9a227" stroke="#7a5d00" stroke-width=".8"/><rect x="-1.4" y="7" width="2.8" height="5" fill="#7a1f2b"/>`;  
else g=`<path d="M-2.8,-12Q3.4,-11 3.4,-5L2.4,10Q0,12.5 -2.2,10L-3.4,-5Q-4,-10 -2.8,-12Z" fill="#9aae2e" stroke="#3d4a10" stroke-width="1.2"/><circle cx="-3" cy="-3" r="1.6" fill="#6f8020"/><circle cx="3" cy="3" r="1.6" fill="#6f8020"/>`;  
return`<g transform="translate(${x} ${y}) scale(${k})">${g}</g>`;  
}  
const PP={1:[[50,68,2.8]],2:[[50,36],[50,100]],3:[[50,30],[50,68],[50,106]],4:[[32,40],[68,40],[32,96],[68,96]],5:[[32,40],[68,40],[50,68],[32,96],[68,96]],6:[[32,32],[68,32],[32,68],[68,68],[32,104],[68,104]],7:[[32,32],[68,32],[50,50],[32,68],[68,68],[32,104],[68,104]]};  
function fig(s,n){  
const m=SC[s][0],k='#2b1a10',sk='#f0c89c',S=(x,y,z)=>sym(s,x,y,z);  
if(n==10)return`<g transform="translate(50 68)"><rect x="-13" y="6" width="9" height="30" rx="3" fill="#3b2a1a"/><rect x="4" y="6" width="9" height="30" rx="3" fill="#3b2a1a"/><path d="M-17,-16H17L21,10H-21Z" fill="${m}" stroke="${k}" stroke-width="1.2"/><rect x="-21" y="3" width="42" height="4" fill="#c9a227"/><circle cy="-26" r="9" fill="${sk}" stroke="${k}" stroke-width="1.2"/><path d="M-11,-29Q0,-46 11,-29Z" fill="${m}" stroke="${k}" stroke-width="1.2"/>${S(0,-5,.9)}</g>`;  
if(n==11)return`<g transform="translate(50 70)"><rect x="-19" y="20" width="6" height="18" rx="2" fill="#6b4220"/><rect x="10" y="20" width="6" height="18" rx="2" fill="#6b4220"/><ellipse cy="10" rx="25" ry="13" fill="#8a5a2b" stroke="${k}" stroke-width="1.2"/><path d="M14,4L24,-16L34,-13L31,1L22,8Z" fill="#8a5a2b" stroke="${k}" stroke-width="1.2"/><rect x="-8" y="-22" width="15" height="28" rx="5" fill="${m}" stroke="${k}" stroke-width="1.2"/><circle cx="-1" cy="-30" r="7" fill="${sk}" stroke="${k}" stroke-width="1.2"/><path d="M-9,-33H7L3,-44H-5Z" fill="${m}" stroke="${k}" stroke-width="1.2"/>${S(-1,-8,.8)}</g>`;  
return`<g transform="translate(50 68)"><path d="M-22,38L-15,-14H15L22,38Z" fill="${m}" stroke="${k}" stroke-width="1.2"/><ellipse cy="-14" rx="16" ry="5" fill="#fff" stroke="${k}"/><circle cy="-26" r="9" fill="${sk}" stroke="${k}" stroke-width="1.2"/><path d="M-8,-22Q0,-6 8,-22Z" fill="#fff" stroke="${k}"/><path d="M-10,-31L-10,-44L-5,-37L0,-46L5,-37L10,-44L10,-31Z" fill="#e9b824" stroke="#7a5d00" stroke-width="1.2"/><line x1="24" y1="-20" x2="24" y2="34" stroke="#7a5d00" stroke-width="2"/>${S(24,-26,.7)}${S(0,12,1)}</g>`;  
}  
function svgCard(c){  
const q=c.n+c.s;if(CM[q])return CM[q];  
const m=SC[c.s][0];let b='';  
if(c.n<=7)PP[c.n].forEach(p=>b+=sym(c.s,p[0],p[1],p[2]||1.6));else b=fig(c.s,c.n);  
const cor=`<text x="13" y="20" font-size="15" font-weight="700" font-family="Georgia,serif" fill="${m}" text-anchor="middle">${c.n}</text>${sym(c.s,13,30,.55)}`;  
return CM[q]=`<svg viewBox="0 0 100 136" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block"><rect x="1.5" y="1.5" width="97" height="133" rx="9" fill="#fbf3dc" stroke="#3b2a1a" stroke-width="2.5"/><rect x="6" y="6" width="88" height="124" rx="5" fill="none" stroke="${m}" stroke-width="1.2"/><rect x="9" y="9" width="82" height="118" rx="3" fill="none" stroke="#c9a227" stroke-width=".6"/>${b}${cor}<g transform="rotate(180 50 68)">${cor}</g></svg>`;  
}  
function bkURI(v){  
const P=[['#7a1f2b','#d4af5a'],['#1f4e9c','#e8d28a'],['#1d3226','#d4af5a']],[a,g]=P[v||0]||P[0];  
const s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 136"><defs><pattern id="p" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M5,0L10,5L5,10L0,5Z" fill="none" stroke="${g}" stroke-width=".7"/></pattern></defs><rect x="1.5" y="1.5" width="97" height="133" rx="9" fill="${a}" stroke="#fbf3dc" stroke-width="3"/><rect x="7" y="7" width="86" height="122" rx="4" fill="url(#p)" stroke="${g}" stroke-width="1.5"/><circle cx="50" cy="68" r="22" fill="${a}" stroke="${g}" stroke-width="2"/><circle cx="50" cy="68" r="15" fill="none" stroke="${g}" stroke-width="1"/><path d="M50,52L54,64L66,68L54,72L50,84L46,72L34,68L46,64Z" fill="${g}"/></svg>`;  
return"url('data:image/svg+xml,"+encodeURIComponent(s)+"')";  
}  
/* ============================================================  
SITUACIÓN DE CHARLA Y ARRANQUE  
============================================================ */  
function sit(){  
const d=S.p-S.a,m=Math.max(S.p,S.a);  
if(m>=TG-3&&m==S.a)return pickNoRep(['Ojo que estoy a '+(TG-S.a)+' de ganar... dale que se pone linda.','Se viene el final, che. Ya me huele la victoria.']);  
if(m>=TG-3&&m==S.p)return pickNoRep(['Uy, estás a '+(TG-S.p)+' de ganar. Ahora sí se pone peliaguda.','Última rueda... si me ganás esta, me mandás a casa.']);  
if(HN>1&&d>=TG*.3)return pickNoRep(['Me estás partiendo el lomo, pero dale que la remonto.','Estuve en peores y la di vuelta, no cantés victoria.','Tranquilo, que lo bueno viene al final.']);  
if(d<=-TG*.3)return pickNoRep(['Voy ganando, pero no te duermas que el truco da vueltas.','Ya te saqué ventaja, pibe. ¿Te rendís o seguimos?']);  
return null;  
}  
try{Object.assign(CFG,JSON.parse(localStorage.getItem('tcfg')||'{}'))}catch(e){}  
if(CFG.v!=2){CFG.k=2;CFG.v=2}  
try{if(!localStorage.getItem('tcfg')&&matchMedia('(prefers-reduced-motion: reduce)').matches)CFG.an=0}catch(e){}  
try{DK=JSON.parse(localStorage.getItem('tdk')||'{}')}catch(e){DK={}}  
if(window.claude&&claude.use){  
claude.use('sample').then(s=>{SMP=s}).catch(()=>{});  
claude.use('dictation').then(d=>{if(d){DIC=d;d.onFinal(({text})=>hear(text));d.onState(({state})=>{LIS=state=='listening';rm()})}}).catch(()=>{});  
}  
render();  
window.testEnvido=function(){  
const casos=[  
{mano:[{n:3,s:'oro'},{n:7,s:'copa'},{n:5,s:'espada'}],esp:7,titulo:'3 y 7 distintos = 7'},  
{mano:[{n:3,s:'oro'},{n:7,s:'oro'},{n:5,s:'espada'}],esp:30,titulo:'3 y 7 mismo palo = 30'},  
{mano:[{n:10,s:'oro'},{n:11,s:'copa'},{n:12,s:'espada'}],esp:0,titulo:'tres figuras = 0'},  
{mano:[{n:1,s:'oro'},{n:2,s:'oro'},{n:3,s:'oro'}],esp:25,titulo:'1+2+3 mismo palo = 25 (mejor par 2+3)'},  
{mano:[{n:7,s:'espada'},{n:6,s:'espada'},{n:5,s:'oro'}],esp:33,titulo:'7+6 mismo palo = 33'},  
];  
let ok=0;  
for(const c of casos){const v=ev(c.mano);const pass=v===c.esp;if(pass)ok++;console.log((pass?'✓':'✗')+' '+c.titulo+' → '+v+(pass?'':' (esperaba '+c.esp+')'))}  
const p7=pGanaEnvido([{n:3,s:'oro'},{n:7,s:'copa'},{n:5,s:'espada'}],[],false);  
const p33=pGanaEnvido([{n:7,s:'espada'},{n:6,s:'espada'},{n:5,s:'oro'}],[],false);  
console.log('P(ganar) con 7 tantos: '+p7.toFixed(2)+' · con 33 tantos: '+p33.toFixed(2));  
console.log(ok+'/'+casos.length+' casos de envido OK');  
};  
</script>  
</body>  
</html>  
