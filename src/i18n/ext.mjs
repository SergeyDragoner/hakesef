// Finds every Hebrew text unit inside the page's scripts. Shared by the extractor and the compiler.
import * as acorn from 'acorn';import * as walk from 'acorn-walk';import fs from 'fs';
export const HE=/[\u0590-\u05FF]/;
/* splits a string (with \u0001n\u0002 placeholders) into units: text between tags, or attribute values */
export function units(s){const out=[];let i=0;const push=(a,b)=>{let t=s.slice(a,b);const l=t.match(/^\s*/)[0].length,r=t.match(/\s*$/)[0].length;const isTxt=t.replace(/\u0001\d+\u0002/g,'');if(HE.test(isTxt))out.push([a,b])};
 let p=0;while(p<s.length){const o=s.slice(p).search(/<[a-zA-Z\/!]/);if(o<0){push(p,s.length);break}push(p,p+o);let q=p+o+1,qt='';const st=q;for(;q<s.length;q++){const c=s[q];if(qt){if(c===qt){push(qs,q);qt=''}}else if(c==='"'||c==="'"){qt=c;var qs=q+1}else if(c==='>')break}
  if(qt)push(qs,s.length);p=q+1}return out}
export function nodes(js){const ast=acorn.parse(js,{ecmaVersion:'latest',sourceType:'script',ranges:true});const L=[];walk.fullAncestor(ast,(n,_,anc)=>{if(n.type==='Literal'&&typeof n.value==='string'&&HE.test(n.value))L.push({n,anc:[...anc]});if(n.type==='TemplateLiteral'&&n.quasis.some(q=>HE.test(q.value.cooked)))L.push({n,anc:[...anc]});if(n.type==='Literal'&&n.regex&&HE.test(n.raw))L.push({n,anc:[...anc],re:1})});return L}
export function flat(n){return n.type==='Literal'?n.value:n.quasis.map((q,i)=>q.value.cooked+(i<n.expressions.length?`\u0001${i}\u0002`:'')).join('')}
