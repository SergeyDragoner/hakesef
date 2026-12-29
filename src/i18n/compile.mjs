// Turns every Hebrew text in the built page into a lookup, with Russian and English beside it.  node compile.mjs in.html out.html
import {units,HE} from './ext.mjs';import * as acorn from 'acorn';import * as walk from 'acorn-walk';import fs from 'fs';
const [,,IN,OUT]=process.argv,here=new URL('.',import.meta.url).pathname;
const v1=fs.readFileSync(here+'units-v1.txt','utf8').split('\n@@\n'),D=new Map(),fix=(k,t)=>{if(t==='')return'';const a=k.match(/^\s*/)[0],b=k.match(/\s*$/)[0];if(a&&!/^[\s,]/.test(t))t=a+t;if(b&&!/\s$/.test(t))t+=b;return t};
for(const l of fs.readFileSync(here+'tr1.txt','utf8').split('\n')){if(!l)continue;const[n,ru,en]=l.split('~');if(en===undefined)throw 'bad '+l;D.set(v1[+n],[fix(v1[+n],ru),fix(v1[+n],en)])}
for(const l of fs.readFileSync(here+'tr2.txt','utf8').split('\n')){if(!l)continue;const[k,ru,en]=l.split('~');if(en===undefined)throw 'bad '+l;D.set(k,[fix(k,ru),fix(k,en)])}
const T=[],ids=new Map(),miss=new Map(),used=new Set();const id=k=>{if(ids.has(k))return ids.get(k);let t=D.get(k);if(!t){const s=k.trim();if(D.has(s))t=D.get(s).map(x=>k.match(/^\s*/)[0]+x.trim()+k.match(/\s*$/)[0])}if(!t){miss.set(k,(miss.get(k)||0)+1);ids.set(k,-1);return-1}used.add(k);T.push([k,...t]);ids.set(k,T.length-1);return T.length-1};
function script(js){const ast=acorn.parse(js,{ecmaVersion:'latest',sourceType:'script'});const o1=js.indexOf('/*i18n-off*/'),o2=js.indexOf('/*i18n-on*/');const L=[],keys=new Set();
 walk.full(ast,n=>{if(n.type==='Property'&&!n.computed)keys.add(n.key.start);if(n.start>o1&&n.start<o2&&o1>0)return;if(n.type==='Literal'&&typeof n.value==='string'&&HE.test(n.value)||n.type==='TemplateLiteral'&&n.quasis.some(q=>HE.test(q.value.cooked)))L.push(n)});
 L.sort((a,b)=>a.start-b.start||b.end-a.end);
 const tx=(s,e)=>{let r='',p=s;for(const n of L){if(n.start<p||n.end>e||n.start<s)continue;if(keys.has(n.start)){console.log('KEY',js.slice(n.start,n.end));continue}r+=js.slice(p,n.start)+(/\w/.test(js[n.start-1]||'')?' ':'')+emit(n);p=n.end}return r+js.slice(p,e)};
 const esc=t=>t.replace(/\\/g,'\\\\').replace(/`/g,'\\`').replace(/\$\{/g,'\\${');
 function emit(n){const tl=n.type==='TemplateLiteral',f=tl?n.quasis.map((q,i)=>q.value.cooked+(i<n.expressions.length?`\u0001${i}\u0002`:'')).join(''):n.value,ex=i=>tx(n.expressions[i].start,n.expressions[i].end);
  const back=t=>t.split(/\u0001(\d+)\u0002/).map((x,i)=>i%2?'${'+ex(+x)+'}':esc(x)).join('');let out='',p=0,any=0;
  for(const[a,b]of units(f)){const args=[],m={};const k=f.slice(a,b).replace(/\u0001(\d+)\u0002/g,(_,d)=>{if(!(d in m)){m[d]=args.length;args.push(d)}return`{${m[d]}}`}),q=id(k);if(q<0)continue;any=1;out+=back(f.slice(p,a))+'${_t('+[q,...args.map(d=>ex(+d))].join(',')+')}';p=b}
  if(!any&&!tl)return js.slice(n.start,n.end);out+=back(f.slice(p));const one=out.match(/^\$\{(_t\(\d+\))\}$/);return one?one[1]:'`'+out+'`'}
 return tx(0,js.length)}
let h=fs.readFileSync(IN,'utf8');h=h.replace(/<script>([\s\S]*?)<\/script>/g,(m,js)=>js.includes('/*i18n-head*/')||!HE.test(js)?m:'<script>'+script(js)+'</script>');
if(!h.includes('/*@@T@@*/[]'))throw 'no head';h=h.replace('/*@@T@@*/[]',()=>JSON.stringify(T).replace(/</g,'\\u003c'));
fs.writeFileSync(OUT,h);console.log('texts',T.length,'missing',miss.size);for(const[k]of miss)console.log('  MISSING',JSON.stringify(k));const un=[...D.keys()].filter(k=>!used.has(k)&&!ids.has(k));console.log('unused',un.length);if(process.env.U)console.log(un.join('\n'));
