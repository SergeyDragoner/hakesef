import re,hashlib,shutil,os,sys
sys.path.insert(0,'/home/claude/solo');import splash
R='/home/claude/solo/';O=R+'site/'
s=open('/home/claude/app/index.html').read()
import datetime,zoneinfo;VER=datetime.datetime.now(zoneinfo.ZoneInfo('Asia/Jerusalem')).strftime('%-d.%-m, %H:%M')
SIZES=[(440,956,3),(430,932,3),(428,926,3),(420,912,3),(414,896,3),(414,896,2),(402,874,3),(393,852,3),(390,844,3),(375,812,3),(375,667,2)]
START=''.join(f'<link rel="apple-touch-startup-image" media="(device-width:{w}px) and (device-height:{h}px) and (-webkit-device-pixel-ratio:{d}) and (orientation:portrait)" href="start/{w}x{h}x{d}.png">' for w,h,d in SIZES)
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
s=re.sub(r'<meta name="claude:search"[^>]*>\n','',s)
r('<title>Netveu</title>','''<title>Netveu</title>
<link rel="apple-touch-icon" sizes="180x180" href="https://sergeydragoner.github.io/hakesef/apple-touch-icon.png"><link rel="icon" type="image/png" sizes="192x192" href="https://sergeydragoner.github.io/hakesef/netveu-192.png"><link rel="manifest" href="manifest.webmanifest?v=2">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' https://wgkjwykiooblynunrdlj.supabase.co wss://wgkjwykiooblynunrdlj.supabase.co https://fonts.googleapis.com https://fonts.gstatic.com; base-uri 'none'; form-action 'none'">
<meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Netveu"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="theme-color" content="#dcf2e9">''')
r('#ask{margin:auto;','''#top{position:fixed;inset:0 0 auto;height:env(safe-area-inset-top);z-index:8;background:var(--s0)}
#gate{position:fixed;inset:0;z-index:50;overflow:auto;display:grid;place-items:center;padding:calc(24px + env(safe-area-inset-top)) 18px 24px;background:var(--sky)}.sg{width:100%;max-width:440px;display:grid;gap:14px;text-align:start}.sg h1{font-size:28px;font-weight:700;margin:0;outline:0;text-align:center}.sg>.mute{text-align:center;margin:-6px 0 2px}.sg label{display:grid;gap:6px;min-width:0}.sg label small{font-size:14.5px;color:var(--mute);line-height:1.4}.sg .duo{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:end}.sgh{display:grid;grid-template-columns:44px 1fr 44px;align-items:center}.sgb{width:44px;height:44px;border-radius:50%;background:var(--card2);display:grid;place-items:center}.sgb svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}.sgd{display:flex;gap:7px;justify-content:center}.sgd i{width:8px;height:8px;border-radius:4px;background:var(--edge);transition:.3s}.sgd .c{width:26px;background:var(--ice)}.sgd .d{background:var(--ice);opacity:.45}.sg fieldset{border:0;padding:0;margin:0;min-width:0;display:grid;gap:8px}.sg legend{font-weight:600;padding:0;margin-bottom:8px}.sg fieldset .mute{font-size:15px;margin:-4px 0 0}.sgp{display:flex;flex-wrap:wrap;gap:8px}.sgp button{flex:1 1 auto;min-width:58px;min-height:50px;padding:8px 10px;border-radius:16px;background:var(--card2);border:2px solid transparent;font-size:17px;display:grid;place-items:center;align-content:center;line-height:1.25;transition:background .15s,transform .15s}.sgp button:active{transform:scale(.96)}.sgp button[aria-pressed=true]{background:var(--ice);color:#fff;font-weight:600}.sgp small{font-size:14px;font-weight:400;opacity:.85}.sgx{background:var(--card2);border-radius:14px;padding:11px 14px;font-size:16px;line-height:1.5;margin:0}.sgx:empty{display:none}.sgs{display:grid}.sgs button{display:flex;justify-content:space-between;gap:14px;padding:11px 2px;text-align:start;border-bottom:1px solid var(--line);font-size:17px;min-height:46px}.sgs button:last-child{border:0}.sgs span{color:var(--mute)}.sgs b{font-weight:600;text-align:end;overflow-wrap:anywhere;min-width:0}.sg .red{margin:0;text-align:center}.sg .red:empty{display:none}.wt{justify-items:center;text-align:center}.wt p{margin:0;line-height:1.55}.wt .btn{width:100%}.wtc img{animation:wtc 2.4s ease-in-out infinite}@keyframes wtc{50%{transform:rotateY(180deg)}to{transform:rotateY(360deg)}}@media(prefers-reduced-motion:no-preference){.sg:not(.wt,.st)>:not(.sgh){animation:sgi .28s ease-out backwards}@keyframes sgi{from{opacity:0;transform:translateX(-16px)}}.sg.bk>:not(.sgh){animation-name:sgj}@keyframes sgj{from{opacity:0;transform:translateX(16px)}}}.insp{text-align:center;font-size:15px}.fx.yr{grid-template-columns:minmax(0,1fr) 100px 72px}[dir=ltr] .dl b{text-align:right}[dir=ltr] svg.fl{transform:scaleX(-1)}[dir=ltr] .top h2{white-space:normal;font-size:18px;line-height:1.2}[dir=ltr] .sl>span{text-align:start}.sl b{flex:none}[dir=ltr] nav button{text-align:center}[dir=ltr] nav button span{display:block}[dir=ltr] nav button span::first-letter{text-transform:uppercase}[dir=ltr] dialog #df input[dir=auto]{text-align:left}[dir=ltr] #prev svg,[dir=ltr] #next svg{transform:scaleX(-1)}[dir=ltr] .rqs .g small[dir]{text-align:left}.lgc{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}.lgc .btn{padding:0 6px;font-size:17px}.lgc [aria-pressed=true]{background:var(--ice);color:#fff}.rqh{font-size:17px;font-weight:600;margin:16px 0 0}.mng{text-align:center;font-size:15px;padding:0 12px}#vis{position:fixed;z-index:8;top:env(safe-area-inset-top);inset-inline:0;height:48px;background:#8a5a00;color:#fff;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 max(16px,calc(50vw - 344px));font-size:17px}#vis span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#vis button{flex:none;min-height:36px;padding:0 14px;border-radius:18px;background:#fff;color:#6b4500;font-size:16px;font-weight:600}.vis #top{background:#8a5a00}.vis #sw{top:calc(56px + env(safe-area-inset-top));margin-top:calc(88px + env(safe-area-inset-top));margin-bottom:calc(-142px - env(safe-area-inset-top))}.vis #sw::before{top:calc(-56px - env(safe-area-inset-top));height:calc(119px + env(safe-area-inset-top))}.vis #sw.stk.stt::before{height:calc(156px + env(safe-area-inset-top))}.vis #tag{top:calc(114px + env(safe-area-inset-top))}.vis #hero{padding-top:calc(48px + env(safe-area-inset-top))}.vis #lights,.vis #glow{top:calc(48px + env(safe-area-inset-top))}.rq{display:grid;gap:4px;padding:14px 0 4px;border-top:1px solid var(--line);margin-top:12px}.rq>b{font-size:20px}.rq a{justify-self:start;color:var(--ice);font-size:18px;min-height:32px;display:flex;align-items:center}.rq small{color:var(--mute);font-size:15px}.rq .acts{margin-top:8px}.rqn{background:#c5222b;color:#fff;border-radius:99px;min-width:28px;height:28px;display:grid;place-items:center;padding:0 8px;font-size:16px}.rqo{margin-top:12px}.rqo summary{color:var(--ice);min-height:44px;display:flex;align-items:center}.rqo .row{align-items:center}.rqs .g small[dir]{text-align:right}#gear{position:relative}#gear.nw::after{content:'';position:absolute;top:2px;inset-inline-end:2px;width:12px;height:12px;border-radius:50%;background:#c5222b;border:2px solid #fff;box-sizing:content-box}.lgb{display:flex;justify-content:center;gap:4px;border-top:1px solid var(--line);padding-top:10px}.lgb button{min-height:44px;padding:0 12px;font-size:16px;color:var(--mute);border-radius:12px}.lgb [aria-pressed=true]{color:var(--ice);font-weight:600}#gate .lgh{display:grid;gap:2px;font-size:22px;line-height:1.35}.lgp:nth-of-type(n+2){background:var(--card2);color:var(--ink)}#gate[dir=ltr] .sgb svg{transform:scaleX(-1)}#gate[dir=ltr] .sg input[dir=ltr]{text-align:start}#gate[dir=ltr] .sg:not(.wt,.st)>:not(.sgh){animation-name:sgj}#gate[dir=ltr] .sg.bk>:not(.sgh){animation-name:sgi}#gate .sg{text-align:start;max-width:440px;gap:14px}#gate .sg.wt{text-align:center}#gate .sg input:not([dir=ltr]){text-align:start}#gate .sg input[dir=ltr]{text-align:end}#gate .new{background:var(--card2);color:var(--ice);font-weight:600}#gate form{width:100%;max-width:400px;display:grid;gap:13px;justify-items:stretch;text-align:center}#gate img{margin:auto;border-radius:20px}#gate h1{font-size:26px;font-weight:700}#gate label{text-align:start}#gate input{text-align:left}#gate .red:empty{display:none}body{background-color:var(--s0);position:relative;min-height:100dvh}body::before{content:"";position:absolute;inset:200px 0 0;z-index:-1;background:var(--ground)}html{background:none}img.me{width:104px;height:104px;border-radius:50%!important;object-fit:cover;border:4px solid #fff;box-shadow:0 8px 24px #23527f55}.ro [data-to=now]:not(.live){display:none}.lnk{display:block;margin:2px auto -6px;min-height:44px;padding:0 14px;background:none;border:0;font:inherit;font-weight:600;color:var(--ice);cursor:pointer}#lock .hid{position:absolute;opacity:0;pointer-events:none;height:1px;min-height:0;padding:0}#lock [hidden]{display:none}#lock{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;border:0;border-radius:0;padding:calc(24px + env(safe-area-inset-top)) 28px 24px;background:var(--sky)}#lock[open]{display:grid;place-items:center}#lock>div{display:grid;gap:14px;width:100%;max-width:340px;text-align:center}#lock img{margin:auto;border-radius:22px}#lock h2{font-size:24px;outline:0}#lock .red:empty{display:none}#lock form:not([hidden]){display:grid;gap:10px}#lock input{text-align:center;font-size:22px;letter-spacing:4px}#lock .btn.soft{background:#ffffffb8}#gate .kb{min-height:36px;padding:4px;color:var(--ice);font-size:15px;justify-self:center}#gate [name=password]{font-size:22px;letter-spacing:4px}
#ask{margin:auto;''')
r('<div id="snow" aria-hidden="true"></div>','<div id="top" aria-hidden="true"></div>\n<div id="snow" aria-hidden="true"></div>')
r("window.__t={","window.__t={SOLO,")
i=s.rindex('<script');j=s.index('>',i)+1
# in a manager visit the app's own small settings and undo list live in memory only
s=s[:i]+'<script src="supabase.js"></script>\n'+s[i:j]+'''
const LS=(()=>{let v=null;try{v=sessionStorage.getItem('hk-visit')&&localStorage.getItem('hk-auth')}catch{}if(!v)try{return localStorage}catch{return{}}const m={},p=k=>k==='hk-look',api={getItem:k=>p(k)?localStorage.getItem(k):m[k]??null,setItem:(k,x)=>{p(k)?localStorage.setItem(k,x):m[k]=String(x)},removeItem:k=>{p(k)?localStorage.removeItem(k):delete m[k]}};return new Proxy(api,{get:(t,k)=>t[k]||(t.getItem(k)??undefined),set:(t,k,x)=>(t.setItem(k,x),true)})})();
'''+s[j:].replace('localStorage','LS')
r("$=i=>document.getElementById(i),esc=","$=i=>document.getElementById(i),esc=")
# storage layer goes in right before loading starts
r("/* טעינה */",open(R+'solo.js').read().replace('@@LANG@@',open(R+'lang.js').read()).replace('@@SIGNUP@@',open(R+'signup.js').read()).replace('@@NAME@@',splash.NAME).replace('@@LOOP@@',splash.LOOP).replace('@@VER@@',VER)+"\ncan=SOLO.canEdit;meP=SOLO.me;SOLO.onInbox(()=>{if(ready)paint()});\n/* טעינה */")
assert s.count('return `${seaCard()}<section')==2;s=s.replace('return `${seaCard()}<section','return `${SOLO.reqs()}${SOLO.langs()}${seaCard()}<section')
r('+ עבודה נוספת ל${esc(me.name)}</button>`}','+ עבודה נוספת ל${esc(me.name)}</button>${SOLO.mng()}`}')
r("apQ.filter(x=>can(x.p)&&","apQ.filter(x=>can(x.p)&&!SOLO.ofOther(x.p)&&")
r("ro=vw&&!can(vw.id);","ro=(SOLO.shut(vw?.id),vw&&!can(vw.id));")
r("הנתונים של ${esc(vw.name)}</p>`:'')","הנתונים של ${esc(vw.name)}${SOLO.canOpen(vw.id)?'<button class=\"lnk\" data-a=\"solo-open\" data-id=\"'+esc(vw.id)+'\">פתיחה זמנית לעריכה</button>':''}</p>`:SOLO.isOpen(vw?.id)?`<p class=\"card note rob\">העריכה של ${esc(vw.name)} פתוחה<button class=\"lnk\" data-a=\"solo-shut\">נעילה</button></p>`:'')")
r("$('main').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const d=b.dataset;","$('main').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const d=b.dataset;if(SOLO.act(d))return;")
# Apple Pay straight from the phone, no mail
i=s.index("async function apSync(force)");j=s.index("const apNew=()=>{",i)
s=s[:i]+"""function apSync(){}
const apFill=()=>{apQ=SOLO.inbox().filter(x=>people().some(q=>q.id===x.p)).map(x=>({id:x.id,p:x.p,amount:apNum(x.amount),fx:/\\$|usd|€|eur|£|gbp/i.test(x.amount),raw:x.amount,name:x.name,ct:x.ct,date:dstr(x.at)}))};
"""+s[j:]
r("const apNew=()=>{const d=PAY().done","const apNew=()=>{apFill();const d=PAY().done")
r("function apBox(){if(!PAY().on)return'';","function apBox(){")
i=s.index("const apSetup=()=>{");j=s.index("function apAct(d){",i)
s=s[:i]+"""const apSetup=()=>SOLO.visiting()||_and?SOLO.card():SOLO.card()+`<section class="card"><h2>קניות אוטומטיות מאפל פיי</h2><p class="mute" style="margin-top:6px">אחרי כל תשלום האייפון שולח את הקנייה לכאן, והיא מחכה לאישור במסך הקניות. לכל טלפון צריך מפתח משלו.</p><div style="margin-top:8px">${mineP().map(q=>`<div class="row"><span class="g">${esc(q.name)}<small>${PAY().keys?.[q.id]?'מפתח נוצר':'עוד אין מפתח'}</small></span><button class="btn soft" data-a="apkey" data-id="${esc(q.id)}">${PAY().keys?.[q.id]?'מפתח חדש':'יצירת מפתח'}</button></div>`).join('')}</div></section>`;
"""+s[j:]
i=s.index(" if(d.a==='apon'){");j=s.index(" if(d.a==='apall')",i)
s=s[:i]+" if(d.a==='apkey')return SOLO.payKey(d.id).then(ok=>ok&&savePay({keys:{...PAY().keys,[d.id]:true}}));\n"+s[j:]
# opening screen, first thing in the body, so it paints before the scripts load
def pre(css):
    css=re.sub(r'/\*.*?\*/','',css,flags=re.S);o=[]
    for sel,body in re.findall(r'([^{}]+)\{([^{}]*)\}',css):
        P='html[data-season=net]';o.append(','.join(P if q.strip()==':root' else P+q.strip() if q.strip().startswith('[data-tab') else P+' '+q.strip() for q in re.split(r',(?![^(]*\))',sel))+'{'+body+'}')
    return '\n'.join(o)
LOOK=pre(open(R+'look.css').read())+'\nhtml[data-season=net].vis #sw{margin-top:calc(64px + env(safe-area-inset-top));margin-bottom:calc(-118px - env(safe-area-inset-top))}html[data-season=net].vis #hero{padding-top:calc(48px + env(safe-area-inset-top))}html[data-season=net].vis #top{background:#8a5a00}\nhtml[data-season=net][lang=ru] body{font-family:Rubik,Arial,sans-serif}'
i=s.index('<div id="toast"') if '<div id="toast"' in s else s.index('<main class="wrap"');s=s[:i]+'<style>'+LOOK+'</style>\n'+s[i:]
r('</head>\n<body>','<style>'+splash.CSS+'</style>\n'+START+'\n</head>\n<body>\n'+splash.HTML)
r("done=()=>{ready=true;failed='';paint();","done=()=>{ready=true;failed='';paint();window.hkReady=1;")
r('&display=swap">','&display=swap" media="print" onload="this.media=\'all\'">')
# languages: a small head script first, then every Hebrew text becomes a lookup
I='/home/claude/i18n/'
i=s.index('<script>');s=s[:i]+'<script>'+open(I+'head.js').read()+'</script>\n'+s[i:]
a='<script>(()=>{const s=document.getElementById(\'sp\')';assert s.count(a)==1;s=s.replace(a,'<script>_sp(document.body)</script>\n'+a)
i=s.rindex('<script src="supabase.js">');s=s[:i]+'<script>_sp(document.body)</script>\n'+s[i:]
open('/tmp/pre.html','w').write(s)
import subprocess as sp;x=sp.run(['node',I+'compile.mjs','/tmp/pre.html','/tmp/post.html'],capture_output=True,text=True);print(x.stdout,x.stderr[-1500:]);assert x.returncode==0
s=open('/tmp/post.html').read()
open(O+'index.html','w').write(s)
shutil.copy(R+'node_modules/@supabase/supabase-js/dist/umd/supabase.js',O+'supabase.js')
from PIL import Image
ic=Image.open('/home/claude/solo/icon.png').convert('RGB')
for n in(180,192,512):ic.resize((n,n),Image.LANCZOS).save(O+{180:'apple-touch-icon.png',192:'netveu-192.png',512:'netveu-512.png'}[n],optimize=True)
open(O+'manifest.webmanifest','w').write('{"name":"Netveu","short_name":"Netveu","lang":"he","dir":"rtl","start_url":"./","scope":"./","display":"standalone","background_color":"#f3f9f6","theme_color":"#dcf2e9","icons":[{"src":"https://sergeydragoner.github.io/hakesef/apple-touch-icon.png?i=4","sizes":"180x180","type":"image/png"},{"src":"https://sergeydragoner.github.io/hakesef/netveu-192.png","sizes":"192x192","type":"image/png"},{"src":"https://sergeydragoner.github.io/hakesef/netveu-512.png","sizes":"512x512","type":"image/png"}]}')
h=hashlib.sha256(b''.join(open(O+f,'rb').read() for f in('index.html','supabase.js','netveu-192.png'))).hexdigest()[:12]
open(O+'sw.js','w').write("""const V='hk-%s',A=['./','supabase.js','manifest.webmanifest','apple-touch-icon.png','netveu-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('hk-')&&x!==V&&x!=='hk-fonts').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(/fonts\\.(googleapis|gstatic)\\.com$/.test(u.hostname))return e.respondWith(caches.open('hk-fonts').then(async c=>await c.match(e.request)||fetch(e.request).then(r=>{if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r})));
 if(u.origin!==location.origin||/\\/(add\\.html|apple-touch-icon[^/]*\\.png|manifest\\.webmanifest)$/.test(u.pathname))return;
 if(e.request.mode==='navigate')return e.respondWith((async()=>{const c=await caches.open(V);return await c.match('./')||fetch(e.request)})());
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
"""%h)
shutil.copy(O+'apple-touch-icon.png',O+'apple-touch-icon-precomposed.png')
open(O+'add.html','w').write('''<!DOCTYPE html>
<html lang="he" dir="rtl"><head><meta charset="utf-8"><title>Netveu</title>
<link rel="apple-touch-icon" href="apple-touch-icon.png?i=4"><link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png?i=4"><link rel="icon" type="image/png" href="netveu-192.png?i=4"><link rel="manifest" href="manifest.webmanifest?v=3">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="apple-mobile-web-app-title" content="Netveu"><meta name="robots" content="noindex">
'''+START+'''<style>body{margin:0;min-height:100vh;display:grid;place-content:center;justify-items:center;gap:16px;text-align:center;padding:24px;box-sizing:border-box;font:18px/1.6 -apple-system,system-ui,sans-serif;color:#10294d;background:linear-gradient(#c9eedd,#f5faf8)}img{width:180px;height:180px;border-radius:40px;box-shadow:0 10px 30px #23527f55}h1{font-size:26px;margin:0}p{margin:0;max-width:300px}</style></head>
<body><img src="apple-touch-icon.png?i=4" alt="האייקון של Netveu"><h1>Netveu</h1><p>כשרואים את הטבעת: שיתוף, ואז <b dir="ltr">Add to Home Screen</b></p>
<script>navigator.serviceWorker&&navigator.serviceWorker.getRegistrations().then(function(r){r.forEach(function(x){x.unregister()})}).catch(function(){})</script></body></html>''')
import base64,io,json
b=io.BytesIO();ic.resize((180,180),Image.LANCZOS).quantize(200,dither=Image.Dither.FLOYDSTEINBERG).convert('RGB').quantize(200).save(b,'PNG',optimize=True)
DATA='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
man=json.load(open(O+'manifest.webmanifest'));man['icons']=[{"src":DATA,"sizes":"180x180","type":"image/png","purpose":"any"}]+[x|{"purpose":"any"} for x in man['icons'][1:]]
man['id']='./?app=2'
man['icons'].append(man['icons'][-1]|{'purpose':'maskable'})
json.dump(man,open(O+'app.webmanifest','w'),ensure_ascii=False)
for l,n in(('ru','Netveu'),('en','Netveu')):json.dump(man|{'name':n,'short_name':n,'lang':l,'dir':'ltr'},open(O+f'app-{l}.webmanifest','w'),ensure_ascii=False)
for f in('index.html','add.html'):
    t=open(O+f).read()
    t=re.sub(r'<link rel="apple-touch-icon"[^>]*>','',t);t=re.sub(r'<link rel="manifest"[^>]*>','<link rel="apple-touch-icon" sizes="180x180" href="'+DATA+'"><link rel="manifest" href="app.webmanifest">',t)
    assert t.count(DATA)==1;open(O+f,'w').write(t)
w=open(O+'sw.js').read().replace("'manifest.webmanifest'","'app.webmanifest'").replace('manifest\\.webmanifest)','app(-ru|-en)?\\.webmanifest)')
w=re.sub(r"hk-[0-9a-f]{12}",'hk-'+hashlib.sha256(open(O+'index.html','rb').read()+open(O+'supabase.js','rb').read()).hexdigest()[:12],w);open(O+'sw.js','w').write(w)
os.remove(O+'manifest.webmanifest');print('icon bytes',len(DATA))
open(O+'.nojekyll','w').write('')
bad=[w for w in('service_role','sb_secret') if w in s]
print('ok',len(s),h,'secrets:',bad)
