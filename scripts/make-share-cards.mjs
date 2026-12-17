// Link-preview pictures for the six demo sites (the image a text, WhatsApp or social post shows).
// Each card uses the demo's own hero photo, display font, colours and a phone showing its real
// homepage. Run: node scripts/make-share-cards.mjs  (writes public/media/work/<id>/share-v1.jpg).
// Re-run after re-capturing the demo screenshots; bump the file name so caches refresh.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Playwright is installed globally in CI images and dev boxes, not as a project dependency.
const { chromium } = createRequire(import.meta.url)("playwright");
const R = resolve(dirname(fileURLToPath(import.meta.url)), "..") + "/";
const TMP = tmpdir();
const F=R+'src/app/(en)/work/fonts/';
const D={
 beauty:{bar:'#1d2a23',name:'Velvet Room',tag:'Beauty studio',line:'Lashes, brows,<br><i>skin.</i>',font:'Fraunces-latin.woff2',w:400,bg:'#17211c',ink:'#EEF3EF',acc:'#9CC5A6',btnInk:'#17211c',pos:'50% 50%',bright:1.45},
 barbershop:{bar:'#0d0d0d',name:'Ironside Barber Co.',tag:'Barbershop',line:'Sharp cuts.<br>No waiting.',font:'ArchivoBlack-latin.woff2',w:400,bg:'#0e0c0a',ink:'#F4EFE6',acc:'#C9A45C',btnInk:'#0e0c0a',pos:'50% 40%',upper:true},
 salon:{bar:'#f5e9e9',name:'Maison Lumière',tag:'Hair salon',line:'Colour that<br><i>turns heads.</i>',font:'BodoniModa-latin.woff2',fontI:'BodoniModa-Italic-latin.woff2',w:500,bg:'#2c1520',ink:'#FBEFF3',acc:'#E7A9C0',btnInk:'#2c1520',pos:'35% 30%'},
 restaurant:{bar:'#2a0e0b',name:'Ember & Oak',tag:'Restaurant',line:'Wood fire.<br><i>Late tables.</i>',font:'YoungSerif-latin.woff2',w:400,bg:'#1d0f07',ink:'#FBEEDC',acc:'#E0902F',btnInk:'#1d0f07',pos:'40% 78%'},
 contractor:{bar:'#0e2340',name:'Trueframe Builders',tag:'Contractor',line:'Built right<br>the first time.',font:'BarlowCondensed-normal-800-latin.woff2',w:800,bg:'#0f1c2e',ink:'#F2F5F9',acc:'#FF7A1A',btnInk:'#0f1c2e',pos:'45% 55%',upper:true,size:1.1},
 service:{bar:'#eaf6f6',name:'Brightline Home',tag:'Home services',line:'Fixed today.<br>Guaranteed.',font:'Bricolage-latin.woff2',w:800,bg:'#0a2f2c',ink:'#F1FAF8',acc:'#F7CB3D',btnInk:'#0a2f2c',pos:'50% 40%'},
};
const html=(id,d)=>`<!doctype html><html><head><style>
@font-face{font-family:Disp;src:url('file://${F}${d.font}');font-weight:100 900;font-style:normal}
@font-face{font-family:Disp;src:url('file://${F}${d.fontI||d.font}');font-weight:100 900;font-style:italic}
@font-face{font-family:Body;src:url('file://${F}Figtree-latin.woff2');font-weight:300 800}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:${d.bg};font-family:Body;color:${d.ink}}
.photo{position:absolute;inset:0;background:url('file://${R}public/media/work/${id}/hero-wide-v1.webp') ${d.pos}/cover;transform:scale(1.04);filter:saturate(1.08) brightness(${d.bright||1})}
.wash{position:absolute;inset:0;background:linear-gradient(90deg,${d.bg} 0%,${d.bg}f2 30%,${d.bg}b8 52%,${d.bg}40 75%,${d.bg}10 100%),linear-gradient(0deg,${d.bg}cc,transparent 45%)}
.glow{position:absolute;right:120px;top:90px;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle,${d.acc}55,transparent 65%);filter:blur(20px)}
.grain{position:absolute;inset:0;opacity:.07;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E")}
.copy{position:absolute;left:72px;top:64px;bottom:60px;width:640px;display:flex;flex-direction:column}
.chip{display:inline-flex;align-self:flex-start;align-items:center;gap:12px;padding:10px 18px 10px 14px;border-radius:99px;background:${d.ink}14;border:1px solid ${d.ink}30;font-size:18px;font-weight:700;letter-spacing:.14em;text-transform:uppercase}
.dot{width:12px;height:12px;border-radius:50%;background:#3ddc84;box-shadow:0 0 0 5px #3ddc8433,0 0 14px #3ddc84}
.chip span{opacity:.7;font-weight:600}
.name{margin-top:30px;font-size:26px;font-weight:700;letter-spacing:.02em;color:${d.acc}}
h1{margin-top:10px;font-family:Disp;font-weight:${d.w};font-size:${84*(d.size||1)}px;line-height:.98;letter-spacing:${d.upper?'-.01em':'-.025em'};${d.upper?'text-transform:uppercase;':''}text-wrap:balance}
h1 i{color:${d.acc}}
.bottom{margin-top:auto;display:flex;align-items:center;gap:22px}
.btn{display:inline-flex;align-items:center;gap:12px;padding:20px 32px;border-radius:99px;background:${d.acc};color:${d.btnInk};font-size:26px;font-weight:800;box-shadow:0 18px 50px ${d.acc}66}
.by{font-size:18px;opacity:.72;line-height:1.35}.by b{opacity:1;letter-spacing:.18em;font-weight:800}
.phone{position:absolute;right:92px;top:64px;width:300px;height:640px;border-radius:46px;padding:10px;background:linear-gradient(145deg,#3a3a3e,#0b0b0c);transform:rotate(6deg);box-shadow:0 40px 80px #000a,0 0 0 1.5px #ffffff22 inset}
.screen{width:100%;height:100%;border-radius:37px;overflow:hidden;background:${d.bar} url('file://${R}public/media/work/${id}/shot-en-mobile-v4.jpg') 0 34px/100% auto no-repeat}
.island{position:absolute;top:19px;left:50%;width:80px;height:22px;margin-left:-40px;border-radius:20px;background:#000}
</style></head><body><div class="photo"></div><div class="wash"></div><div class="glow"></div>
<div class="phone"><div class="screen"></div><div class="island"></div></div><div class="grain"></div>
<div class="copy"><div class="chip"><i class="dot"></i>Live demo <span>· ${d.tag}</span></div>
<div class="name">${d.name}</div><h1>${d.line}</h1>
<div class="bottom"><div class="btn">Tap to explore →</div><div class="by">Website by<br><b>SERMA</b></div></div></div></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:630}});
for(const [id,d] of Object.entries(D)){writeFileSync(TMP+'/share-card.html',html(id,d));await p.goto('file://'+TMP+'/share-card.html',{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await p.screenshot({path:`${R}public/media/work/${id}/share-v1.jpg`,type:'jpeg',quality:84});}
await b.close();})();
