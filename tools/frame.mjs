// The first experiment calculated with today's simulator: node tools/frame.mjs (a few seconds). See T07 in memory/trust.md
// One of four equal columns of the Tang frame (Wang and others, 2025). Everything from the paper: column 210 x 210 x 1680, E along 10237 (the paper prints 102370, taken as a misprint), block on top 224 x 224 x 140 pressed across the grain, E 799 or 321; weights 45 kN and the frame's own 2.5
import { Look } from '../engine/look.js';
const H=1680,b=210,N=47500/4,Ea=10237;
function column(Ec,lean=true){const l=new Look({sticks:{a:{at:[[0,0,0],[0,H,0]],kind:'s'}},kinds:{s:{size:[b,b],E:Ea}}},{fine:100});const lo=l.X.findIndex(p=>p[1]<1),hi=l.X.findIndex(p=>p[1]>H-1),m=20,rows=[];
 // both ends: 20 strips that only push. foot: end grain on stone, as deep as the column is wide. head: the block, 140 mm across the grain. The block above stays level
 for(const [n,k,s] of [[lo,Ea*b*b/b,1],[hi,Ec*b*b/140,-1]])for(let i=0;i<m;i++){const z=-b/2+b*(i+.5)/m;rows.push([[[n,1,1],[n,3,-z]],s>0?[0,0,0,0,k/m,0]:[0,k/m,0,0,0,0],s])}
 // sideways: foot held by its peg, x and turns about other ways held; the head rows push down through a level plate that carries N: solved by its own height h below
 const ptr=[0],idx=[],val=[],lim=[];for(const [e,li] of rows){for(const [n,q,w] of e){idx.push(6*n+q);val.push(w)}ptr.push(idx.length);lim.push(...li)}
 for(const [n,q] of [[lo,0],[lo,2],[lo,4],[lo,5],[hi,0],[hi,4],[hi,5]]){idx.push(6*n+q);val.push(1);ptr.push(idx.length);lim.push(0,1e8,0,0,1e8,0)}
 l.sys.springs(Int32Array.from(ptr),Int32Array.from(idx),Float64Array.from(val),Float64Array.from(lim));const head=rows.length/2,push=[];
 return (F)=>{ // the plate: find how far it sinks so that it presses with N
  let a=-5,c=60,U;const at=h=>{for(let i=0;i<m;i++)l.sys.lim[6*(head+i)]=-h;const f=new Float64Array(6*l.X.length);f[6*hi+2]=F;const r=lean?l.settle(f,{tol:1,extra:1e-9}):l.sys.rest(f,{tol:1,extra:1e-9});U=r.U;let P=0;for(let i=0;i<m;i++){const z=-b/2+b*(i+.5)/m;P+=Math.max(0,U[6*hi+1]-z*U[6*hi+3]+h)*Ec*b*b/140/m}return r.ok?P:NaN};
  for(let k=0;k<34;k++){const h=(a+c)/2,P=at(h);if(!(P<N))c=h;else a=h}const P=at((a+c)/2);return Math.abs(P-N)<200?U[6*hi+2]:NaN}}
for(const Ec of [799,321])for(const lean of [true,false]){const g=column(Ec,lean),o=[];for(const F of [.5,1,1.5,2,2.5,3,3.5,4,4.5,5]){const d=g(F*1000/4);o.push(F+' kN: '+(Number.isNaN(d)?'falls':d.toFixed(1)))}console.log('across the grain',Ec,lean?'with lean   ':'without lean',o.join(' | '))}
