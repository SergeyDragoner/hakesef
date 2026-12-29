"""Opening: the ring races to close, the green dot stops it, and the name is painted with a brush. It opens into the app from the dot."""
import sys;sys.path.insert(0,'/home/claude/solo/mock')

import brush as B
AUR="radial-gradient(64% 36% at 92% 2%,#b4e9d1 0,#b4e9d100 100%),radial-gradient(66% 40% at 0 20%,#d5e8f8 0,#d5e8f800 100%),radial-gradient(64% 36% at 100% 60%,#e6e4f8 0,#e6e4f800 100%),radial-gradient(84% 40% at 6% 96%,#bdecd9 0,#bdecd900 100%),#f5faf8"
CSS='''@property --r{syntax:"<length>";inherits:false;initial-value:-2px}
#aur{display:none;position:fixed;inset:0;z-index:0;pointer-events:none;background:'''+AUR+'''}
#sp{position:fixed;inset:0;z-index:60;overflow:hidden;background:'''+AUR+''';display:grid;place-content:center;justify-items:center;gap:20px;padding-bottom:6vh;box-sizing:border-box;touch-action:none;direction:ltr;--cx:50%;--cy:44%}
.nvl{overflow:visible;display:block}.nvl .r{fill:none;stroke:url(#nvG);stroke-width:23;stroke-linecap:round;transform:rotate(9deg);transform-origin:100px 100px;stroke-dasharray:288 400}.nvl .o,.nvl .all{transform-origin:100px 100px}.nvl .d,.nvl .w1{transform-box:fill-box;transform-origin:center}.nvl .w1{fill:none;stroke:#3fb384;stroke-width:3;opacity:0}
#sp .nvl{width:220px;height:220px}
#sp .r{animation:nr 1.55s backwards linear}
@keyframes nr{0%{stroke-dasharray:.1 400;opacity:0;animation-timing-function:linear}4%{opacity:1;stroke-dasharray:3 400;animation-timing-function:cubic-bezier(.45,.02,.75,.75)}64%{stroke-dasharray:300 400;animation-timing-function:cubic-bezier(.1,.7,.4,1)}76%{stroke-dasharray:279 400;animation-timing-function:ease-in-out}87%{stroke-dasharray:291 400;animation-timing-function:ease-in-out}100%{stroke-dasharray:288 400}}
#sp .o{animation:np .62s .985s backwards}@keyframes np{0%{transform:rotate(0);animation-timing-function:cubic-bezier(.1,.8,.4,1)}26%{transform:rotate(9deg);animation-timing-function:ease-in-out}58%{transform:rotate(-2.500deg);animation-timing-function:ease-in-out}100%{transform:none}}
#sp .d{animation:nd .42s .5s cubic-bezier(.3,1.9,.5,1) backwards,nh .5s .985s}@keyframes nd{from{transform:scale(0)}}@keyframes nh{20%{transform:scale(1.32)}55%{transform:scale(.93)}}
#sp .w1{animation:nw .75s 1s cubic-bezier(.1,.7,.3,1)}@keyframes nw{0%{opacity:.75;transform:scale(1)}100%{opacity:0;transform:scale(3.600)}}
#sp .all{animation:nn .5s .99s}@keyframes nn{22%{transform:rotate(3deg)}60%{transform:rotate(-1deg)}}
.nm{width:262px;height:auto;fill:#20262b;display:block}.wr{fill:none;stroke:#fff;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1 2;animation:wr 1s both}@keyframes wr{from{stroke-dashoffset:1.02}to{stroke-dashoffset:0}}
/* הנתונים עוד לא הגיעו: הטבעת מנסה שוב */
#sp.w .r,.nvl.lp .r{animation:lr 2.1s infinite}@keyframes lr{0%{stroke-dasharray:288 400;stroke-dashoffset:0;animation-timing-function:cubic-bezier(.5,0,.6,1)}26%{stroke-dasharray:3 700;stroke-dashoffset:-285;opacity:1;animation-timing-function:step-end}27%{stroke-dasharray:3 700;stroke-dashoffset:0;animation-timing-function:cubic-bezier(.45,.02,.75,.75)}66%{stroke-dasharray:300 700;stroke-dashoffset:0;animation-timing-function:cubic-bezier(.1,.7,.4,1)}74%{stroke-dasharray:279 700}81%{stroke-dasharray:291 700}88%,100%{stroke-dasharray:288 700;stroke-dashoffset:0}}
#sp.w .o,.nvl.lp .o{animation:lo 2.1s infinite}@keyframes lo{0%,66%{transform:none}73%{transform:rotate(9deg)}83%{transform:rotate(-2.500deg)}92%,100%{transform:none}}
#sp.w .d,.nvl.lp .d{animation:ld 2.1s infinite}@keyframes ld{0%,66%{transform:none}71%{transform:scale(1.3)}80%{transform:scale(.94)}88%,100%{transform:none}}
#sp.w .w1,.nvl.lp .w1{animation:lw 2.1s infinite}@keyframes lw{0%,66%{opacity:0;transform:scale(1)}67%{opacity:.7}98%,100%{opacity:0;transform:scale(3.600)}}
#sp.q *{animation-duration:.01s!important;animation-delay:0s!important}
#sp.x::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at var(--cx) var(--cy),#0000 var(--r),#c9f3de calc(var(--r) + 1px),#49b98b calc(var(--r) + 14px),#0000 calc(var(--r) + 15px));animation:spx .55s cubic-bezier(.6,0,.75,.6) forwards}
#sp.x{pointer-events:none;-webkit-mask:radial-gradient(circle at var(--cx) var(--cy),#0000 var(--r),#000 calc(var(--r) + 1.500px));mask:radial-gradient(circle at var(--cx) var(--cy),#0000 var(--r),#000 calc(var(--r) + 1.500px));animation:spx .55s cubic-bezier(.6,0,.75,.6) forwards}
#sp.f{pointer-events:none;opacity:0;transition:opacity .3s}@keyframes spx{to{--r:140vmax}}
@media(prefers-reduced-motion:reduce){#sp *,.nvl *{animation:none!important}}
.nvw{height:46px;width:auto;fill:currentColor;display:block;margin:2px auto 0}
'''
G='<g class="all"><circle class="r" cx="100" cy="100" r="59" pathLength="360"/><g class="o"><circle class="w1" cx="152.500" cy="73" r="13"/><circle class="d" cx="152.500" cy="73" r="13" fill="url(#nvE)"/></g></g>'
DEFS='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="nvG" gradientUnits="userSpaceOnUse" x1="40" y1="160" x2="160" y2="40"><stop offset="0" stop-color="#14171b"/><stop offset="1" stop-color="#4b525c"/></linearGradient><linearGradient id="nvE" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#8fe3bd"/><stop offset="1" stop-color="#2f9e6e"/></linearGradient><path id="nv1" fill-rule="evenodd" d="'+B.shape(B.c1,B.w1)+'"/><path id="nv2" d="'+B.shape(B.c2,B.w2)+'"/></defs></svg>'
import re
WORD=re.sub(r'<path mask="url\(#m(\d)\)"[^>]*/>',r'<use href="#nv\1" mask="url(#m\1)"/>',B.svg())
HTML=DEFS+'<div id="aur" aria-hidden="true"></div>\n<div id="sp" role="status" aria-label="טוען"><svg class="nvl" viewBox="0 0 200 200" aria-hidden="true">'+G+'</svg>'+WORD.replace('class="nm"','class="nm" aria-hidden="true"')+'''</div>
<script>(()=>{const s=document.getElementById('sp'),t0=performance.now();let q=0;try{q=sessionStorage.getItem('hk-q');sessionStorage.removeItem('hk-q')}catch{}
if(q)s.classList.add('q');const still=matchMedia('(prefers-reduced-motion:reduce)').matches,min=q?250:still?600:2000;let gone=0;
/* נפתח כשעברו כ־2 שניות והנתונים מוכנים. אם אין נתונים הטבעת מנסה שוב, ולא יותר מ־8 שניות */
const out=()=>{if(gone)return;gone=1;window.hkSp=0;const ok=!still&&window.CSS&&CSS.registerProperty,b=s.querySelector('.d').getBoundingClientRect();s.style.setProperty('--cx',b.x+b.width/2+'px');s.style.setProperty('--cy',b.y+b.height/2+'px');s.classList.add(ok?'x':'f');setTimeout(()=>s.remove(),ok?600:320)};
window.hkSp=1;const tick=()=>{if(gone)return;const t=performance.now()-t0,ok=window.hkReady||document.getElementById('gate');if(t>=min&&ok||t>8000)return out();if(t>min+250&&!ok)s.classList.add('w');setTimeout(tick,60)};tick()})()</script>
'''
LOOP='<svg class="nvl lp" viewBox="0 0 200 200" width="132" height="132" aria-hidden="true">'+G+'</svg>'
NAME='<svg class="nvw" viewBox="-14 -98 390 116" role="img" aria-label="Netveu"><use href="#nv1"/><use href="#nv2"/></svg>'
