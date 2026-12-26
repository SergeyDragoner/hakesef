"""Opening screen: coins stack up, the big coin flips in, snow lands on it, then it opens into the app."""
W,GAP,P=50,10,10.5
hs=[2,3,5,7];x0=(300-(len(hs)*W+(len(hs)-1)*GAP))/2
def coin(x,y,d):
    c=x+W/2;return f'<g style="animation-delay:{d:.3f}s"><path d="M{x:g} {y:g}v9a{W/2:g} 8 0 0 0 {W} 0v-9z" fill="#c9820c"/><path d="M{x+7:g} {y+6:.1f}v9M{x+W/2:g} {y+8.500:.1f}v9M{x+W-7:g} {y+6:.1f}v9" stroke="#e9a828" stroke-width="2.500"/><ellipse cx="{c:g}" cy="{y:g}" rx="{W/2:g}" ry="8" fill="#fbc64a"/><ellipse cx="{c:g}" cy="{y:g}" rx="{W/2-6:g}" ry="5" fill="none" stroke="#ffeab0" stroke-width="1.600"/></g>'
st=''.join(coin(x0+i*(W+GAP),148-k*P,.10+i*.09+k*.075) for i,h in enumerate(hs) for k in range(h))
fl=''.join(f'<i style="left:{l}%;top:{t}%;--s:{s}px;animation-delay:-{d}s"></i>' for l,t,s,d in[(8,12,6,0),(20,30,4,1.1),(31,8,5,2),(46,18,4,.6),(63,9,6,1.6),(76,27,4,.2),(88,14,5,2.4),(93,40,6,1),(12,48,5,1.9),(82,52,4,.9)])
CSS='''@property --r{syntax:"<length>";inherits:false;initial-value:-2px}
#sp{position:fixed;inset:0;z-index:60;overflow:hidden;background:linear-gradient(#4f9bd8,#8ecbf0 48%,#dff1fc);--y:34%;touch-action:none;direction:ltr}
#sp>*{position:absolute}#sp .hill{inset:auto 0 0;width:100%;height:31%}
#sp .fl i{position:absolute;width:var(--s);height:var(--s);border-radius:50%;background:#fff;opacity:.85;animation:spf 3s linear infinite}#sp .fl{inset:0}
#sp .st{left:50%;bottom:20%;width:300px;height:170px;margin-left:-150px;overflow:visible}
#sp .st g{animation:spd .42s cubic-bezier(.3,.1,.35,1) backwards}
#sp .cb{left:50%;top:var(--y);width:190px;height:190px;margin:-95px 0 0 -95px;perspective:900px}
#sp .cb>*{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
#sp .dr{animation:spc .95s .25s cubic-bezier(.3,.7,.3,1) backwards}
#sp .co{position:absolute;inset:0;width:100%;height:100%;overflow:visible;animation:spr .95s .25s cubic-bezier(.2,.7,.3,1) backwards}
#sp .rg{border-radius:50%;border:3px solid #fff;opacity:0;animation:spg .7s 1.12s ease-out}
#sp .cap{animation:sps .42s 1.2s cubic-bezier(.3,1.5,.5,1) backwards}
#sp b{left:0;right:0;top:calc(var(--y) + 118px);text-align:center;font:700 30px/1.2 Rubik,-apple-system,system-ui,sans-serif;color:#10294d;direction:rtl;animation:spt .4s 1.15s ease-out backwards}
#sp.w .co{animation:spw 1.6s ease-in-out infinite}#sp.w .cap{opacity:0;transition:opacity .15s}
#sp.q *{animation-duration:.01s!important;animation-delay:0s!important}
#sp.x{pointer-events:none;-webkit-mask:radial-gradient(circle at 50% var(--y),#0000 var(--r),#000 calc(var(--r) + 1.500px));mask:radial-gradient(circle at 50% var(--y),#0000 var(--r),#000 calc(var(--r) + 1.500px));animation:spx .55s cubic-bezier(.6,0,.75,.6) forwards}
#sp.f{pointer-events:none;opacity:0;transition:opacity .3s}
@keyframes spf{from{transform:translateY(-30px);opacity:0}20%,80%{opacity:.85}to{transform:translate(12px,70px);opacity:0}}
@keyframes spd{0%{transform:translateY(-260px);opacity:0}30%{opacity:1}72%{transform:none}86%{transform:translateY(-7px)}}
@keyframes spc{0%{transform:translateY(-75vh)}62%{transform:translateY(0)}78%{transform:translateY(-22px)}to{transform:none}}
@keyframes spr{from{transform:rotateY(-900deg) rotateZ(-14deg)}}
@keyframes spg{from{opacity:.9;transform:scale(.95)}to{opacity:0;transform:scale(1.7)}}
@keyframes sps{from{transform:translateY(-120px);opacity:0}}
@keyframes spt{from{transform:translateY(14px);opacity:0}}
@keyframes spw{from{transform:rotateY(0)}to{transform:rotateY(360deg)}}
@keyframes spx{to{--r:130vmax}}
@media(prefers-reduced-motion:reduce){#sp *{animation:none!important}}
'''
HTML='''<div id="sp" role="status" aria-label="טוען"><div class="fl" aria-hidden="true">'''+fl+'''</div>
<svg class="hill" viewBox="0 0 400 260" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40C90-8 170 26 250 34S360 8 400 22V260H0z" fill="#c6e2f5"/><path d="M0 96C80 62 150 84 230 92S350 66 400 84V260H0z" fill="#fff"/></svg>
<svg class="st" viewBox="0 0 300 170" aria-hidden="true">'''+st+'''</svg>
<div class="cb" aria-hidden="true"><span class="rg"></span><div class="dr"><svg class="co" viewBox="0 0 272 290"><defs><linearGradient id="spG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffdc84"/><stop offset="1" stop-color="#f2a71b"/></linearGradient></defs><circle cx="136" cy="153" r="136" fill="#c07c0c"/><circle cx="136" cy="141" r="136" fill="url(#spG)"/><circle cx="136" cy="141" r="111" fill="none" stroke="#fff0c0" stroke-width="5"/><path d="M82 198V93h56q21 0 21 22v48M114 125v73h54q22 0 22-22V93" fill="none" stroke="#10294d" stroke-width="21" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
<svg class="cap" viewBox="0 0 272 290"><path d="M15 85C24 26 78-3 136-3S248 26 257 85c-12-14-28-22-45-17-14-16-37-21-55-9-19-12-42-10-55 4-20-10-37-7-49 5-14-2-28 4-38 17z" fill="#fff"/></svg></div>
<b>הכסף שלי</b></div>
<script>(()=>{const s=document.getElementById('sp'),t0=performance.now();let q=0;try{q=sessionStorage.getItem('hk-q');sessionStorage.removeItem('hk-q')}catch{}
if(q)s.classList.add('q');const still=matchMedia('(prefers-reduced-motion:reduce)').matches,min=q?250:still?600:1900;let gone=0;
/* נפתח כשעברו כ־2 שניות והנתונים מוכנים. אם אין נתונים המטבע מסתובב, ולא יותר מ־8 שניות */
const out=()=>{if(gone)return;gone=1;window.hkSp=0;const ok=!still&&window.CSS&&CSS.registerProperty;s.classList.remove('w');s.classList.add(ok?'x':'f');setTimeout(()=>s.remove(),ok?600:320)};
window.hkSp=1;const tick=()=>{if(gone)return;const t=performance.now()-t0,ok=window.hkReady||document.getElementById('gate');if(t>=min&&ok||t>8000)return out();if(t>min+250&&!ok)s.classList.add('w');setTimeout(tick,60)};tick()})()</script>
'''
