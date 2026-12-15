const C=require('./content.js');
const w=s=>s.trim().split(/\s+/).filter(Boolean).length;
const arr=a=>a.reduce((n,s)=>n+w(s),0);
const tab=t=>arr(t.head)+t.rows.flat().reduce((n,s)=>n+w(s),0)+(t.note?w(t.note):0);
const T1CAP="Table 1. Health-system and diabetes indicators";
const r=[
['1.1',100,arr(C.intro)],['1.2',250,arr(C.method)],
['1.3',470,w(T1CAP)+tab(C.t1)+arr(C.profile)+w(C.fig1cap)],
['1.4a',170,arr(C.qual)],['1.4b',220,arr(C.std)],['1.4c',170,arr(C.eth)],
['1.5',120,w(C.f2cap)+tab(C.f2)+arr(C.challenges)],
['2.1',110,arr(C.framework)],['2.2',540,w(C.t2cap)+tab(C.t2)+arr(C.strat)],
['2.3',130,arr(C.agenda)],['2.4',90,arr(C.trends)],['2.5',60,arr(C.impl)],['2.6',70,arr(C.concl)]];
let tot=0;for(const [n,t,a] of r){tot+=a;console.log(n.padEnd(5),String(t).padStart(4),String(a).padStart(4),(a-t>0?'+':'')+(a-t));}
console.log('total',tot);
console.log('t1 table only',tab(C.t1),'t2 table only',tab(C.t2)+w(C.t2cap),'t2 prose',arr(C.strat));
