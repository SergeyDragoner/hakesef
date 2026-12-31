/* שכבת נתונים עצמאית: Supabase + עותק במכשיר, כך שהאפליקציה נפתחת ורושמת גם בלי אינטרנט */
const SOLO=(()=>{
const URL_='https://wgkjwykiooblynunrdlj.supabase.co',KEY='sb_publishable_Yi4GH1q4mE8rppm4CeBLUg_T-PX8s7X';
const COLS=['shifts','expenses','fixed','meta','inbox'],ls=window.localStorage,rd=(k,d)=>{try{return JSON.parse(ls.getItem(k))??d}catch{return d}},wr=(k,v)=>{try{ls.setItem(k,JSON.stringify(v))}catch{}};
const sb=(window.SBMOCK||window.supabase).createClient(URL_,KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false,storageKey:'hk-auth'}});
/* כניסת מנהל לחשבון שאושר: הנתונים בזיכרון בלבד, לא נשמרים בטלפון ולא נוגעים בשלו. נסגר עם האפליקציה */
const VIS=(()=>{try{const v=JSON.parse(sessionStorage.getItem('hk-visit'));return v&&v.id&&ls.getItem('hk-auth')?v:null}catch{return null}})();
const visit=v=>{try{v?sessionStorage.setItem('hk-visit',JSON.stringify(v)):sessionStorage.removeItem('hk-visit');sessionStorage.setItem('hk-q','1');history.scrollRestoration='manual'}catch{}location.reload()};
const blank=()=>Object.fromEntries(COLS.map(c=>[c,{}]));
let ME=VIS?{me:'p-1',home:'visit',claimed:['p-1'],admin:false}:rd('hk-me',{me:'',claimed:[]});
let D={...blank(),...(VIS?{}:rd('hk-data',{}))},Q=VIS?[]:rd('hk-queue',[]),L={},gen=0,busy=false,state='',email='',chan=null,lastPull=0,open_,opened=new Promise(r=>open_=r);
const fire=c=>L[c]?.({docs:Object.entries(D[c]).map(([id,d])=>({id,data:()=>structuredClone(d)})),metadata:{fromCache:false}});
const keep=()=>{if(VIS)return;wr('hk-data',D);wr('hk-queue',Q)};
const put=(c,id,d)=>{if(!D[c])return;if(d)D[c][id]=d;else delete D[c][id]};
const setState=t=>{state=t;const e=document.getElementById('solost');if(e)e.textContent=stText()};
const stText=()=>Q.length?`${Q.length===1?'שינוי אחד מחכה':`${Q.length} שינויים מחכים`} לשמירה, יישמר כשיהיה חיבור`:state==='off'?'אין חיבור כרגע. מוצג העותק שבטלפון':state==='ok'?'הכל שמור ומעודכן':'מתחבר…';
async function flush(){if(busy)return;busy=true;try{while(Q.length){const o=Q[0];let r;
  try{r=o.m?await sb.rpc('home_fix',{p_id:o.i,p_data:o.d}):VIS?await sb.rpc('admin_save',{p_user:VIS.id,p_col:o.c,p_id:o.i,p_data:o.d}):o.d?await sb.from('docs').upsert({col:o.c,id:o.i,data:o.d}):await sb.from('docs').delete().eq('col',o.c).eq('id',o.i)}catch(e){r={error:e,status:0}}
  if(r.error){const s=r.status||0;if(s===400||s===403||s===409||s===422){Q=Q.filter(x=>x!==o);keep();toast('שינוי אחד לא נשמר. נסה שוב');gen++;pull(true);continue}setState('off');return}
  gen++;Q=Q.filter(x=>x!==o);keep();setState('ok')}}finally{busy=false}}
function write(c,id,d){gen++;d=d?JSON.parse(JSON.stringify(d)):null;/* קנייה של מי שמחובר בעצמו: רק המנהל, ודרך פונקציה שרושמת כל תיקון */const m=!VIS&&ME.admin&&c==='expenses'&&[D[c][id],d].some(x=>x&&!free(ownerOf(c,id,x)))?1:0;put(c,id,d);Q=Q.filter((x,n)=>!(x.c===c&&x.i===id&&!(busy&&n===0)));Q.push(m?{c,i:id,d,m}:{c,i:id,d});keep();fire(c);setState(state);flush()}
async function who(){if(VIS)return;let w=null;try{w=(await sb.rpc('whoami')).data}catch{}if(!w?.me)return;const n={me:w.me,home:w.home||'h1',claimed:w.claimed||[],admin:!!w.admin,managed:!!w.managed};if(JSON.stringify(n)!==JSON.stringify(ME)){ME=n;wr('hk-me',ME);fire('meta')}}
async function pull(force){if(!force&&Date.now()-lastPull<4000)return;lastPull=Date.now();who().then(reqPull);const g=gen,N=blank();let from=0;
  for(;;){let r;try{r=VIS?await sb.rpc('admin_docs',{p_user:VIS.id}):await sb.from('docs').select('col,id,data').order('col').order('id').range(from,from+999)}catch(e){r={error:e}}
    if(r.error){if(VIS&&r.status>=400&&r.status<500){visit(null);return false}setState('off');return false}for(const x of r.data)if(N[x.col])N[x.col][x.id]=x.data;if(VIS||r.data.length<1000)break;from+=1000}
  if(g!==gen){setTimeout(()=>pull(true),600);return true}
  const old=D;D=N;for(const o of Q)put(o.c,o.i,o.d);keep();for(const c of COLS)if(JSON.stringify(old[c])!==JSON.stringify(D[c]))fire(c);setState('ok');return true}
function live(){if(VIS){setInterval(()=>{if(!document.hidden&&!Q.length)pull()},20000);return}chan?.unsubscribe?.();chan=sb.channel('docs').on('postgres_changes',{event:'*',schema:'public',table:'docs'},p=>{const n=p.eventType==='DELETE'?p.old:p.new;/* מחיקה של בית אחר לא נוגעת בנתונים כאן */if(n?.home&&n.home!==(ME.home||'h1'))return;if(!n?.col||!D[n.col]||Q.some(o=>o.c===n.col&&o.i===n.id))return;gen++;const d=p.eventType==='DELETE'?null:n.data;if(JSON.stringify(D[n.col][n.id]??null)===JSON.stringify(d))return;put(n.col,n.id,d);keep();fire(n.col)}).subscribe(s=>{if(s==='SUBSCRIBED')pull(true)})}
const last=()=>rd('hk-last',null);
function remember(){if(VIS)return;const q=D.meta[ME.me];if(!q||!email)return;wr('hk-last',{email,name:q.name,img:/^data:image\/jpeg;base64,[\w+/=]+$/.test(q.img||'')?q.img:''})}
const face_=l=>l?.img?`<img class="me" src="${l.img}" alt="">`:'<img src="netveu-192.png" alt="" width="96" height="96">';
/* טלפון שנכנס אליו אדם אחר: העותק של הקודם נמחק לפני שמשהו מוצג */
const uidNow=()=>rd('hk-auth',null)?.user?.id||'';
function sameUser(){const u=uidNow(),p=rd('hk-uid','');if(!u)return true;if(p&&p!==u){for(const k of['hk-data','hk-queue','hk-me','hk-lock2','hk-undo','who','scope'])ls.removeItem(k);wr('hk-uid',u);location.reload();return false}wr('hk-uid',u);return true}
async function start(){if(!sameUser())return;visBar();if(!ME.me){await who();if(!ME.me){const r=await sb.rpc('my_status').then(x=>x,()=>({error:1})),q=r.data;if(r.error&&!Object.keys(D.meta).length)return waiting('off');if(q&&q.status!=='member'&&!r.error)return waiting(q.status==='rejected'?'rejected':'pending',q.name)}}document.getElementById('gate')?.remove();topColor();if(Object.values(D).some(c=>Object.keys(c).length))open_(true);const r=await sb.auth.getSession().catch(()=>null);email=r?.data?.session?.user?.email||email;await who();reqPull();await flush();await pull(true);open_(true);live();remember()}
const api={collection:c=>({onSnapshot(f){L[c]=f;setTimeout(()=>fire(c),0);return()=>delete L[c]}}),doc:p=>{const i=p.indexOf('/'),c=p.slice(0,i),id=p.slice(i+1);return{set:async d=>write(c,id,d),delete:async()=>write(c,id,null)}}};
window.claude={use:async n=>n==='db'?(await opened,api):null};

/*i18n-off*/
/* כניסה */
const MSG={code:'הקוד לא נכון, פג תוקף או כבר נוצל.',password:'הסיסמה צריכה להיות לפחות 6 ספרות, ולא קלה מדי.',input:'בדוק את הקוד ואת המייל.',taken:'המייל הזה, או האדם שהקוד שלו, כבר מחובר לחשבון אחר.',server:'משהו השתבש. נסה שוב עוד רגע.',net:'אין חיבור לאינטרנט. נסה שוב.',bad:'הטלפון, המייל או הסיסמה לא נכונים.'};
@@LANG@@
@@SIGNUP@@
function gate(join){const l=join?null:last();topColor();/* טלפון שכבר היה בו חשבון נשאר בעברית */if(!lg&&!ls.getItem('hk-last')&&!join)return pickLang();const g=gateEl();
 g.innerHTML=`<form class="card">${l?face_(l):'<img src="netveu-192.png" alt="" width="84" height="84">'}<h1>${l?tr('היי {0}',esc(l.name)):'@@NAME@@'}</h1><p class="mute">${tr(join?'כניסה ראשונה, או סיסמה חדשה, עם קוד הזמנה':'כניסה לחשבון')}</p>
 ${join?`<label>${tr('קוד הזמנה')}<input name="code" required autocomplete="off" autocapitalize="characters" spellcheck="false" dir="ltr"></label>`:''}
 <label>${tr(join?'מייל':'טלפון או מייל')}<input name="email" type="${join?'email':'text'}" ${join?'':'autocapitalize="none" spellcheck="false"'} required autocomplete="username" dir="ltr" value="${esc(String(l?.email||'').replace(/^972(\d+)@phone\.invalid$/,'0$1'))}"></label><label>${tr(join?'סיסמה חדשה (לפחות 6 ספרות)':'סיסמה')}<input name="password" type="password" inputmode="numeric" required minlength="6" autocomplete="${join?'new-password':'current-password'}" dir="ltr"></label><button type="button" class="kb">${tr('הסיסמה עם אותיות? למקלדת רגילה')}</button>
 <p class="red" role="alert"></p><button class="btn big">${tr(join?'יצירת חשבון וכניסה':'כניסה')}</button>${join?'':`<button type="button" class="btn soft new">${tr('הרשמה, פעם ראשונה כאן')}</button>`}<button type="button" class="btn soft alt">${tr(join?'כבר יש לי חשבון':'יש לי קוד הזמנה')}</button>${join?'':insBox()}${langBar()}</form>`;insOn(g);langOn(g,()=>gate(join));
 const f=g.firstChild,pw=f.querySelector('[name=password]'),kb=f.querySelector('.kb');kb.onclick=()=>{const n=pw.inputMode==='numeric';pw.inputMode=n?'text':'numeric';kb.textContent=tr(n?'למקלדת מספרים':'הסיסמה עם אותיות? למקלדת רגילה');pw.blur();setTimeout(()=>pw.focus(),30)};const er=f.querySelector('.red'),bt=f.querySelector('.big');f.querySelector('.alt').onclick=()=>gate(!join);f.querySelector('.new')?.addEventListener('click',()=>{SG.i=0;signup(1)});
 f.onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));er.textContent='';if(join&&easy(v.password)){er.textContent=tr('זו סיסמה קלה מדי לניחוש. בחר רצף אחר.');return}bt.disabled=true;let bad='';
  try{if(join){const r=await fetch(URL_+'/functions/v1/join',{method:'POST',headers:{'Content-Type':'application/json',apikey:KEY},body:JSON.stringify(v)});if(!r.ok)bad=(await r.json().catch(()=>({}))).error||'server'}
   if(!bad){const r=await sb.auth.signInWithPassword({email:v.email.includes('@')?v.email.trim():telMail(telOf(v.email)||'0'),password:v.password});if(r.error)bad=r.error.status===400?'bad':r.error.status?'server':'net'}}catch{bad='net'}
  bt.disabled=false;if(bad){er.textContent=tr(MSG[bad]||MSG.server);return}bye=false;start()}}
/*i18n-on*/
let bye=false;
sb.auth.onAuthStateChange(ev=>{if(ev==='SIGNED_OUT'&&!bye){bye=true;setTimeout(()=>gate(false),0)}});

/* נעילת מסך עם Face ID: מפתח גישה שנשמר במכשיר, ובדיקה בכל פתיחה ואחרי דקה ברקע */
ls.removeItem('hk-lock');ls.removeItem('hk-noface');const LKEY='hk-lock2',GRACE=60000,b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))),un64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0)),rnd=n=>crypto.getRandomValues(new Uint8Array(n));
let hidAt=0,asking=false;
const lockOn=()=>!!rd(LKEY,null)?.id&&!!ls.getItem('hk-auth');
async function mail(){if(!email){const r=await sb.auth.getSession().catch(()=>null);email=r?.data?.session?.user?.email||''}return email}
async function faceOn(){try{if(!window.PublicKeyCredential||!await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable())return toast('המכשיר הזה לא תומך בנעילה עם Face ID');
  const c=await navigator.credentials.create({publicKey:{challenge:rnd(32),rp:{name:'Netveu',id:location.hostname},user:{id:rnd(16),name:email||'Netveu',displayName:'Netveu'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'preferred'},timeout:60000,attestation:'none'}});
  wr(LKEY,{id:b64(c.rawId)});fire('meta');toast('הנעילה פועלת. בפתיחה הבאה יתבקש Face ID')}catch{toast('הנעילה לא הופעלה. נסה שוב')}}
function faceOff(){box('לכבות את הנעילה?','<b>האפליקציה תיפתח בלי Face ID</b><small>רק במכשיר הזה</small>','כיבוי',()=>{ls.removeItem(LKEY);fire('meta');toast('הנעילה כבויה')})}
let miss=0;
async function face(){if(asking)return;asking=true;const t0=performance.now(),q=x=>document.querySelector('#lock '+x);if(q('.red'))q('.red').textContent='';try{
  const c=await navigator.credentials.get({publicKey:{challenge:rnd(32),rpId:location.hostname,allowCredentials:[{type:'public-key',id:un64(rd(LKEY,{}).id),transports:['internal']}],userVerification:'required',timeout:60000}});
  if(c&&new Uint8Array(c.response.authenticatorData)[32]&4)return unlock();throw 0}catch{if(!q('.red'))return;
  /* סירוב מיידי הוא של הדפדפן ולא של הפנים, ולכן לא נספר */
  if(performance.now()-t0<250){q('.red').textContent='';q('#lkf').hidden=false;return}
  if(++miss>=2)return pass('לא זיהינו אותך. הכנס סיסמה.');q('#lkf').hidden=false;q('.red').textContent='לא זוהה. נסה שוב.'}finally{asking=false}}
function pass(t){const d=document.getElementById('lock');if(!d)return;d.querySelector('.red').textContent=t||'';d.querySelector('#lkf').hidden=d.querySelector('#lkp').hidden=true;const f=d.querySelector('form');f.hidden=false;f.password.focus()}
function unlock(){miss=0;const d=document.getElementById('lock');if(d){d.close();d.remove()}topColor()}
function lock(auto){if(!lockOn())return;let d=document.getElementById('lock');if(!d){d=document.createElement('dialog');d.id='lock';d.oncancel=e=>e.preventDefault();d.addEventListener('keydown',e=>{if(e.key==='Escape')e.preventDefault()});
  d.innerHTML=`<div>${face_(last())}<h2 tabindex="-1" autofocus>${last()?'היי '+esc(last().name):'Netveu'}</h2><p class="mute" dir="ltr">${esc(last()?.email||'')}</p><p class="red" role="alert"></p><button class="btn big" id="lkf">פתיחה עם Face ID</button><button class="btn soft" id="lkp">כניסה עם סיסמה</button><form hidden><input name="username" type="email" autocomplete="username" value="${esc(last()?.email||'')}" readonly tabindex="-1" class="hid" aria-hidden="true"><input name="password" type="password" inputmode="numeric" autocomplete="current-password" aria-label="סיסמה" placeholder="סיסמה" dir="ltr" required><button class="btn">פתיחה</button></form></div>`;
  document.body.append(d);const f=d.querySelector('form'),er=d.querySelector('.red');d.querySelector('#lkf').onclick=face;d.querySelector('#lkp').onclick=()=>pass();
  f.onsubmit=async e=>{e.preventDefault();er.textContent='';const b=f.querySelector('button');b.disabled=true;const m=last()?.email||await mail(),r=await sb.auth.signInWithPassword({email:m,password:f.password.value}).catch(()=>({error:{}}));b.disabled=false;f.password.value='';if(r.error)er.textContent=r.error.status===400?'הסיסמה לא נכונה.':'אין חיבור. נסה Face ID, או סיסמה כשיהיה אינטרנט.';else unlock()}}
 if(!d.open)d.showModal();topColor();if(auto)setTimeout(()=>{if(!document.hidden&&document.getElementById('lock'))face()},350)}
document.addEventListener('visibilitychange',()=>{if(!lockOn()||asking)return;if(document.hidden){if(!document.getElementById('lock')){hidAt=Date.now();lock(false)}}else if(document.getElementById('lock')){if(hidAt&&Date.now()-hidAt<GRACE)unlock();else if(!document.querySelector('#dlg[open]')&&navigator.onLine)location.reload();else lock(true);hidAt=0}});
function boot0(){if(ls.getItem('hk-auth')){lock(true);start()}else gate(false)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ls.getItem('hk-auth')){flush().then(()=>pull())}});
addEventListener('online',()=>flush().then(()=>pull(true)));setInterval(()=>{if(Q.length&&!document.hidden)flush()},20000);
let upNow=()=>toast('אין אפשרות לבדוק עכשיו');
if('serviceWorker'in navigator&&location.protocol==='https:'){const W=navigator.serviceWorker,had=!!W.controller;let fresh=false,at=Date.now(),reg=null;const go=q=>{fresh=false;if(q)try{sessionStorage.setItem('hk-q','1')}catch{}location.reload()},free=()=>!document.querySelector('dialog[open]');
 /* נפתח מהעותק שבטלפון, וגרסה חדשה יורדת מאחור: נכנסת לבד במסך הפתיחה או כשחוזרים לאפליקציה, ובאמצע שימוש מופיע כפתור */
 W.register('sw.js',{updateViaCache:'none'}).then(r=>{reg=r;r.update().catch(()=>{})}).catch(()=>{});
 W.addEventListener('controllerchange',()=>{if(!had)return;if(window.hkSp)return go(1);fresh=true;toast('יש גרסה חדשה','עדכון',()=>go())});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)return;if(fresh&&free())return go();if(Date.now()-at>2e4){at=Date.now();reg?.update().catch(()=>{})}});
 upNow=async()=>{if(fresh)return go();if(!navigator.onLine)return toast('אין אינטרנט כרגע');toast('בודק אם יש גרסה חדשה…');try{const r=await reg.update();if(!r.installing&&!r.waiting&&!fresh)toast('יש לך את הגרסה הכי חדשה')}catch{toast('הבדיקה לא הצליחה, נסה שוב')}}}
document.readyState==='loading'?addEventListener('DOMContentLoaded',boot0):boot0();

/* האזור של השעון נשאר תמיד בכחול שבו מתחיל המסך: האייפון לא עוקב בזמן אחרי צבע שמשתנה בגלילה */
function topColor(){}
/* חשבון, גיבוי והזמנה */
const mng=()=>ME.managed?`<p class="mute mng" lang="${lg||'he'}" dir="auto">${tr(MNG)}</p>`:'';
const VERS='@@VER@@';
const card=()=>VIS?`<p class="sum" id="solost">${stText()}</p>`:`<section class="card"><div class="head"><h2>עדכון האפליקציה</h2><button class="btn soft" data-a="solo-up">בדיקה</button></div><p class="mute" style="margin-top:6px">הגרסה שלך: ${VERS}</p></section><section class="card"><h2>החשבון והגיבוי</h2><p class="mute" style="margin-top:6px"><span dir="ltr">${esc(email)}</span></p><p class="sum" id="solost">${stText()}</p><div class="acts" style="margin-top:10px"><button class="btn" data-a="solo-backup">גיבוי לקובץ</button><button class="btn soft" data-a="solo-restore">שחזור מגיבוי</button></div><div class="acts" style="margin-top:10px"><button class="btn soft" data-a="solo-invite">קוד הזמנה</button><button class="btn soft" data-a="solo-out">יציאה</button></div></section><section class="card"><h2>נעילה עם Face ID</h2><p class="mute" style="margin-top:6px">${lockOn()?'פועלת. האפליקציה ננעלת בכל פתיחה, ואחרי דקה ברקע.':'האפליקציה תבקש Face ID בכל פתיחה, ואחרי דקה ברקע. צריך להפעיל בכל טלפון בנפרד.'}</p><button class="btn ${lockOn()?'soft':''}" style="width:100%;margin-top:12px" data-a="solo-face">${lockOn()?'כיבוי הנעילה':'הפעלת Face ID'}</button></section>${mng()}`;
const box=(h,b,y,fn)=>{const d=document.getElementById('ask');d.innerHTML=`<h2 id="askt" tabindex="-1" autofocus>${h}</h2><div class="what">${b}</div><div class="acts">${y?`<button class="btn soft" id="askn">ביטול</button><button class="btn" id="asky">${y}</button>`:'<button class="btn" id="askn" style="grid-column:1/-1">סגירה</button>'}</div>`;document.getElementById('askn').onclick=()=>d.close();if(y)document.getElementById('asky').onclick=()=>{d.close();fn()};d.open||d.showModal()};
async function backup(){const t=new Date().toLocaleDateString('sv'),f=new File([JSON.stringify({app:'hakesef',v:1,at:new Date().toISOString(),docs:Object.fromEntries(COLS.filter(c=>c!=='inbox').map(c=>[c,D[c]]))})],`hakesef-backup-${t}.json`,{type:'application/json'});
 if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]})}catch{}return}const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function restore(){const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=async()=>{let j;try{j=JSON.parse(await i.files[0].text())}catch{}
 const n=c=>Object.keys(j?.docs?.[c]||{}).length;if(!j?.docs||!n('meta'))return toast('זה לא קובץ גיבוי של האפליקציה');
 box('לשחזר מהגיבוי?',`<b>${n('shifts')} משמרות, ${n('expenses')} הוצאות, ${n('fixed')} שורות קבועות</b><small>${ME.claimed.length>1?'רק הנתונים שלך יוחלפו במה שבקובץ':'מה שיש עכשיו באפליקציה יוחלף במה שבקובץ'}</small>`,'שחזור',()=>{const ok=(c,id,d)=>!d||free(ownerOf(c,id,d));for(const c of ['meta','shifts','expenses','fixed']){for(const id of Object.keys(D[c]))if(!j.docs[c]?.[id]&&id!=='settings'&&id!=='pay'&&ok(c,id,D[c][id]))write(c,id,null);for(const[id,d]of Object.entries(j.docs[c]||{}))if(JSON.stringify(D[c][id])!==JSON.stringify(d)&&ok(c,id,D[c][id])&&ok(c,id,d))write(c,id,d)}toast('הגיבוי שוחזר')})};i.click()}
function invite(){const l=people().filter(q=>free(q.id)),one=async pid=>{const q=people().find(x=>x.id===pid),r=await sb.rpc('new_invite',{p_person:pid});if(r.error)return toast('לא הצלחתי ליצור קוד. בדוק חיבור');
 box('הקוד של '+esc(q.name),`<b class="num" style="font-size:24px;user-select:all;-webkit-user-select:all">${esc(r.data)}</b><small>${pid===ME.me?'לכניסה ממכשיר נוסף עם סיסמה חדשה, באותו מייל.':`מי שנכנס עם הקוד יוכל לערוך רק את הנתונים של ${esc(q.name)}, ולראות את הכל.`} לשימוש אחד, תקף ל־3 ימים.</small>`)};
 const others=l.filter(q=>q.id!==ME.me);if(!others.length)return box('קוד הזמנה','<b>כל האנשים כבר מחוברים</b><small>כדי להזמין עוד מישהו, הוסף קודם אדם חדש: עבודה, לחיצה על השם, ״אדם חדש״. שכחת סיסמה? אפשר ליצור קוד לעצמך.</small>','קוד לעצמי',()=>one(ME.me));
 box('למי הקוד?',`<div style="display:grid;gap:8px">${others.map(q=>`<button class="btn soft" style="background:#fff" data-pid="${esc(q.id)}">${esc(q.name)}</button>`).join('')}</div>`);for(const b of document.querySelectorAll('#ask [data-pid]'))b.onclick=()=>{document.getElementById('ask').close();one(b.dataset.pid)}}
const free=pid=>!pid||pid===ME.me||!ME.claimed.includes(pid);
/* הנתונים של אדם אחר תמיד לצפייה בלבד. כל עוד הוא לא התחבר בעצמו אפשר לפתוח אותם זמנית בכוונה */
let OPEN='';const canEdit=pid=>!!VIS||!pid||pid===(ME.me||people()[0]?.id)||!D.meta[pid]||isOpen(pid);
/* מי שמחובר בעצמו: רק המנהל יכול לפתוח, ורק את מסך הקניות */
const mayOpen=pid=>free(pid)||(!VIS&&ME.admin&&tab==='exp'),canOpen=pid=>mayOpen(pid)&&!canEdit(pid),shut1=pid=>{if(OPEN&&(OPEN!==pid||!mayOpen(OPEN)))OPEN=''},isOpen=pid=>!!pid&&pid===OPEN&&mayOpen(pid);
function open1(pid){const q=people().find(x=>x.id===pid);if(q&&canOpen(pid))box('לערוך את הנתונים של '+esc(q.name)+'?',free(pid)?'<b>העריכה תיפתח זמנית</b><small>היא ננעלת שוב כשעוברים לאדם אחר או יוצאים מהאפליקציה</small>':`<b>רק הקניות ייפתחו, זמנית</b><small>כל שינוי נשמר ישר אצל ${esc(q.name)}. זה ננעל שוב כשעוברים למסך או לאדם אחר</small>`,'פתיחה',()=>{OPEN=pid;fire('meta')})}
/* יציאה קצרה, למשל לאפליקציה של הבנק, לא נועלת באמצע תיקון */
let hidO=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)hidO=Date.now();else if(OPEN&&Date.now()-hidO>18e4){OPEN='';fire('meta')}});
function out(){box('לצאת מהחשבון?',Q.length?'<b>יש שינויים שעוד לא נשמרו</b><small>אם תצא עכשיו הם יימחקו</small>':'<b>הנתונים נשארים שמורים</b><small>תצטרך להיכנס שוב עם המייל והסיסמה</small>','יציאה',async()=>{bye=true;await sb.auth.signOut({scope:'local'}).catch(()=>{});for(const k of['hk-data','hk-queue','hk-auth','hk-me','hk-uid','hk-req','hk-lock2','hk-undo','who','scope'])ls.removeItem(k);location.reload()})}
/* בקשות הצטרפות: רק למנהל, והשרת בודק את זה שוב */
let RQ=[];
function visBar(){if(!VIS||document.getElementById('vis'))return;document.documentElement.classList.add('vis');const d=document.createElement('div');d.id='vis';d.innerHTML=`<span>בחשבון של <b>${esc(VIS.name)}</b></span><button type="button">חזרה אליי</button>`;d.querySelector('button').onclick=leave;document.body.append(d)}
async function leave(){if(Q.length)await Promise.race([flush(),new Promise(r=>setTimeout(r,2500))]);if(Q.length)return box('יש תיקון שעוד לא נשמר','<b>אין חיבור לשרת כרגע</b><small>אם תחזור עכשיו התיקון האחרון יאבד</small>','לחזור בכל זאת',()=>visit(null));visit(null)}
function enter(id){const x=RQ.find(q=>q.id===id);if(x)box(`להיכנס לחשבון של ${esc(x.name)}?`,'<b>כל תיקון נשמר ישר בחשבון הזה</b><small>כדי לחזור לחשבון שלך לוחצים על ״חזרה אליי״ למעלה, או סוגרים את האפליקציה.</small>','כניסה',()=>visit({id,name:x.name}))}
const wait=()=>RQ.filter(x=>x.status==='pending'),tel=p=>p.replace(/^972(\d{2})(\d{3})(\d{4})$/,'0$1-$2-$3');
async function reqPull(){if(!ME.admin)return;const r=await sb.rpc('signup_list').then(x=>x,()=>({error:1}));if(r.error||!Array.isArray(r.data))return;const ch=JSON.stringify(r.data)!==JSON.stringify(RQ);RQ=r.data;dot();if(ch&&document.querySelector('.rqs'))fire('meta');
 const w=wait(),seen=rd('hk-req',[]),nw=w.filter(x=>!seen.includes(x.id));if(nw.length){wr('hk-req',w.map(x=>x.id));setTimeout(()=>toast(nw.length===1?`בקשה חדשה: ${nw[0].name}`:`${nw.length} בקשות חדשות`,'לצפייה',()=>{if(!document.querySelector('.rqs'))document.getElementById('gear')?.click();document.querySelector('.rqs')?.scrollIntoView({block:'center'})}),window.hkSp?2600:300)}}
function dot(){const e=document.getElementById('gear'),n=wait().length;if(!e)return;e.classList.toggle('nw',!!n);e.setAttribute('aria-label',n?`הגדרות, ${n===1?'בקשה אחת מחכה':`${n} בקשות מחכות`} לאישור`:'הגדרות')}
const LN={he:'עברית',ru:'רוסית',en:'אנגלית'},rqWhen=t=>new Date(t).toLocaleString('he-IL',{day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'}).replace(',',' ·');
const reqs=()=>{if(!ME.admin)return'';const w=wait(),y=RQ.filter(x=>x.status==='approved'),o=RQ.filter(x=>x.status==='rejected');return`<section class="card rqs"><div class="head"><h2>בקשות הצטרפות</h2>${w.length?`<b class="rqn">${w.length}</b>`:''}</div>${w.map(x=>`<div class="rq"><b>${esc(x.name)}</b><a dir="ltr" href="tel:+${esc(x.phone)}">${esc(tel(x.phone))}</a><small>${x.job?esc(x.job):'לא עובדים כרגע'} · ${LN[x.lang]||''} · ${rqWhen(x.at)}</small><div class="acts"><button class="btn" data-a="solo-yes" data-id="${esc(x.id)}">אישור</button><button class="btn soft" data-a="solo-no" data-id="${esc(x.id)}">דחייה</button></div></div>`).join('')||'<p class="mute" style="margin-top:6px">אין בקשות שמחכות.</p>'}${y.length?`<h3 class="rqh">חשבונות שאישרת</h3>${y.map(x=>`<div class="row"><span class="g">${esc(x.name)}<small dir="ltr">${esc(tel(x.phone))}</small></span><button class="btn soft" data-a="solo-in" data-id="${esc(x.id)}">כניסה לחשבון</button></div>`).join('')}`:''}${o.length?`<details class="rqo"><summary>מי שנדחה (${o.length})</summary>${o.map(x=>`<div class="row"><span class="g">${esc(x.name)}<small dir="ltr">${esc(tel(x.phone))}</small></span><button class="btn soft" data-a="solo-yes" data-id="${esc(x.id)}">לאשר</button></div>`).join('')}</details>`:''}</section>`};
function decide(id,ok){const x=RQ.find(q=>q.id===id);if(!x)return;box(ok?`לאשר את ${esc(x.name)}?`:`לדחות את ${esc(x.name)}?`,`<b dir="ltr">${esc(tel(x.phone))}</b><small>${ok?'ייפתח חשבון נפרד, ולא רואים ממנו שום דבר שלך'+(ME.claimed.length>1?' או של מי שאיתך בבית.':'.'):'החשבון לא ייפתח. אפשר לאשר גם אחר כך.'}</small>`,ok?'אישור':'דחייה',async()=>{const r=await sb.rpc('signup_decide',{p_user:id,p_ok:ok}).then(q=>q,()=>({error:1}));if(r.error)return toast('לא הצלחתי. בדוק חיבור ונסה שוב');toast(r.data==='approved'?`${x.name}: אושר, אפשר להיכנס`:r.data==='rejected'?`${x.name}: הבקשה נדחתה`:'הבקשה כבר לא קיימת');await reqPull()})}
setInterval(()=>{if(!document.hidden&&ME.admin)reqPull()},60000);
/* אפל פיי: האוטומציה שולחת ישר לכאן */
async function payKey(pid){const r=await sb.rpc('new_pay_token',{p_person:pid});if(r.error)return toast('לא הצלחתי ליצור מפתח. בדוק חיבור');const L=[['1. הכתובת',URL_+'/functions/v1/pay'],['2. המפתח (token)',r.data]],sel='style="user-select:all;-webkit-user-select:all;overflow-wrap:anywhere;font-size:15px;font-weight:500;display:block" dir="ltr"';
 box('המפתח מוכן',L.map(([t,v],n)=>`<small>${t}</small><span ${sel}>${esc(v)}</span><button type="button" class="btn soft" data-cp="${n}" style="margin:6px 0 14px;width:100%">העתקה</button>`).join('')+'<small>המפתח מוצג רק עכשיו. מפתח חדש מבטל את הקודם. לא לשלוח אותו לאף אחד.</small>');
 for(const b of document.querySelectorAll('#ask [data-cp]'))b.onclick=async()=>{try{await navigator.clipboard.writeText(L[b.dataset.cp][1]);b.textContent='הועתק'}catch{b.textContent='לחץ לחיצה ארוכה על הטקסט והעתק'}};return true}
const inbox=()=>VIS?[]:Object.entries(D.inbox).map(([id,x])=>{const d=new Date(x.date);return{id,p:x.p,amount:x.amount,name:x.name,ct:x.card,at:isNaN(d)?new Date():d}});
function act(d){const f={'solo-backup':backup,'solo-restore':restore,'solo-invite':invite,'solo-out':out,'solo-open':()=>open1(d.id),'solo-shut':()=>{OPEN='';fire('meta')},'solo-face':lockOn()?faceOff:faceOn,'solo-up':()=>upNow(),'solo-yes':()=>decide(d.id,true),'solo-no':()=>decide(d.id,false),'solo-in':()=>enter(d.id),'solo-lang':()=>{if(!Q.length||navigator.onLine){setLang(d.id);flush().finally(reLang)}else{setLang(d.id);reLang()}}}[d.a];if(f)f();return!!f}
return{ofOther:pid=>!VIS&&!free(pid),visiting:()=>!!VIS,mng,canEdit,canOpen,isOpen,shut:shut1,open:open1,me:()=>ME.me,reqs,langs,card,act,payKey,inbox,onInbox:f=>{L.inbox=f;fire('inbox')},_:{D:()=>D,Q:()=>Q,pull,flush}}})();
