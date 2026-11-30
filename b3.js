"use strict";
/* ======================= Hilfen für Unterrichtsblock 3 und 4 (nach common.js und b2.js laden) ======================= */
/* Zahl ohne überflüssige Nullen, Dezimalpunkt */
const nf=(x,d=2)=>{const v=Number(Number(x).toFixed(d));return String(Object.is(v,-0)?0:v)};
const nfm=(x,d=2)=>nf(x,d).replace('-','−');
const sgT=(v,d=2)=>v<0?`-${nf(-v,d)}`:`+${nf(v,d)}`;
/* Koeffizient vor einer Variablen: 1x -> x, -1x -> -x */
const coT=(a,v='x')=>a===1?v:a===-1?'-'+v:nf(a)+v;
/* Term ax + b als TeX (a ≠ 0) */
const linT=(a,b,v='x')=>a===0?nf(b):coT(a,v)+(b?sgT(b):'');
/* Beispiel-Auswahl mit Schrittfolge: ids p+'sel', p+'step', p+'all', p (Box), p+'q' (Aufgabentext) */
function stepper(p,EX,o={}){
  const sb=stepBox(p,p+'step',$(p+'all')?p+'all':null),sel=$(p+'sel');
  function load(){const e=EX[+sel.value];const L=typeof e.lines==='function'?e.lines():e.lines;
    if($(p+'q')){$(p+'q').innerHTML=e.q?'<b>Aufgabe:</b> '+e.q:'';typesetEl($(p+'q'))}
    sb.set(L,{noEq:e.noEq??o.noEq,onStep:n=>{if(o.onStep)o.onStep(e,n,L)}});if(o.onLoad)o.onLoad(e)}
  sel.innerHTML=EX.map((e,j)=>`<option value="${j}">${e.name}</option>`).join('');sel.addEventListener('change',load);load();
  return{sb,cur:()=>EX[+sel.value],load}}
/* Lösungsweg für den Trainer aus Zeilen [TeX, Begründung] */
const solSteps=L=>L.map(l=>l[2]&&l[2].html?`<p>${l[0]}</p>`:`<p>\\(${l[0]}\\)${l[1]?` <span class="hint" style="margin:0">← ${l[1]}</span>`:''}</p>`).join('');
/* Zahlen-Antwort prüfen (Einheiten und «x =» werden ignoriert) */
function numCheck(v,tol=1e-9,msg){return s=>{const t=String(s).replace(/\s/g,'').replace(/^[a-zA-Z]\w*=/,'').replace(/[a-zA-Z°%²³]+\.?$/,'');const x=parseNum(t);
  if(isNaN(x))return{ok:false,msg:'Gib eine Zahl ein, z. B. 3, −2.5 oder 7/4.'};
  return Math.abs(x-v)<=tol+1e-9?{ok:true}:{ok:false,msg:msg||'Noch nicht richtig.'}}}
/* Koordinatensystem in eine Figur zeichnen (in f.draw aufrufen) */
function axes(f,o={}){const st=o.step||1,x0=Math.ceil(f.xmin),x1=Math.floor(f.xmax),y0=Math.ceil(f.ymin),y1=Math.floor(f.ymax);
  for(let x=x0;x<=x1;x++)f.seg({x,y:f.ymin},{x,y:f.ymax},{c:'#e3edf3',w:1});
  for(let y=y0;y<=y1;y++)f.seg({x:f.xmin,y},{x:f.xmax,y},{c:'#e3edf3',w:1});
  f.seg({x:f.xmin,y:0},{x:f.xmax-0.12,y:0},{c:C.ink,w:1.5,me:'k'});f.seg({x:0,y:f.ymin},{x:0,y:f.ymax-0.12},{c:C.ink,w:1.5,me:'k'});
  const sx=o.sx||1,sy=o.sy||1;
  for(let x=x0;x<=x1;x++){if(x===0||x%st||x>f.xmax-0.7||x<f.xmin+0.4)continue;f.seg({x,y:-0.1},{x,y:0.1},{c:C.ink,w:1.2});f.text({x,y:-0.42},mn(nf(x*sx)),'ann')}
  for(let y=y0;y<=y1;y++){if(y===0||y%st||y>f.ymax-0.7||y<f.ymin+0.4)continue;f.seg({x:-0.1,y},{x:0.1,y},{c:C.ink,w:1.2});f.text({x:-0.42,y},mn(nf(y*sy)),'ann')}
  f.text({x:f.xmax-0.35,y:-0.45},o.xl||'x','lbl sm');f.text({x:-0.45,y:f.ymax-0.35},o.yl||'y','lbl sm')}
/* Gerade durch p mit Richtung d, auf den sichtbaren Bereich zugeschnitten */
function clipLine(f,p,d,m=0){let t0=-1e9,t1=1e9;const B=[[f.xmin+m,f.xmax-m,p.x,d.x],[f.ymin+m,f.ymax-m,p.y,d.y]];
  for(const [lo,hi,q,e] of B){if(Math.abs(e)<1e-12){if(q<lo||q>hi)return null;continue}let a=(lo-q)/e,b=(hi-q)/e;if(a>b)[a,b]=[b,a];t0=Math.max(t0,a);t1=Math.min(t1,b)}
  if(t0>=t1)return null;return[V.add(p,V.mul(d,t0)),V.add(p,V.mul(d,t1))]}
function gLine(f,m,q,o){const s=clipLine(f,{x:0,y:q},{x:1,y:m});if(s)return f.seg(s[0],s[1],o);return null}
/* Funktionsgraph als Linienzug (Lücken ausserhalb des Bildes) */
function gCurve(f,fn,o,a,b){a=a??f.xmin;b=b??f.xmax;let d='',pen=false;const n=240;
  for(let i=0;i<=n;i++){const x=a+(b-a)*i/n,y=fn(x);if(!isFinite(y)||y<f.ymin-0.5||y>f.ymax+0.5){pen=false;continue}const[sx,sy]=f.S({x,y});d+=(pen?'L':'M')+sx.toFixed(1)+','+sy.toFixed(1)+' ';pen=true}
  return d?f.path(d,o):null}
/* Regler: ruft cb bei jeder Änderung, gibt Lesefunktion zurück */
function slider(id,cb){const e=$(id);e.addEventListener('input',()=>cb(+e.value));return()=>+e.value}
/* Rechteck aus zwei Ecken */
const rectPts=(a,b)=>[{x:a.x,y:a.y},{x:b.x,y:a.y},{x:b.x,y:b.y},{x:a.x,y:b.y}];
/* Fakultät, Binomialkoeffizient */
const fak=n=>{let r=1;for(let i=2;i<=n;i++)r*=i;return r};
const binom=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)};
/* Zahlenpaar «x; y» prüfen */
function checkPair(s,x,y){const n=String(s).replace(/−/g,'-').match(/-?\d+(?:\.\d+)?(?:\/\d+)?/g);if(!n||n.length!==2)return{ok:false,msg:'Gib zwei Zahlen ein: zuerst x, dann y, z. B. 2; -1.'};
  const a=parseNum(n[0]),b=parseNum(n[1]);if(Math.abs(a-x)<1e-9&&Math.abs(b-y)<1e-9)return{ok:true};if(Math.abs(a-y)<1e-9&&Math.abs(b-x)<1e-9&&x!==y)return{ok:false,msg:'Reihenfolge: zuerst x, dann y.'};return{ok:false,msg:'Noch nicht richtig. Mach die Probe in beiden Gleichungen!'}}
/* Bruch als TeX-Koeffizient und Geradengleichung y = mx + q mit Brüchen (m, q: Q) */
const qOf=(v,den=12)=>{for(let d=1;d<=den;d++){const n=Math.round(v*d);if(Math.abs(n/d-v)<1e-9)return new Q(n,d)}return new Q(Math.round(v*1000),1000)};
const qT=q=>q.d===1?String(q.n):(q.n<0?'-':'')+`\\dfrac{${Math.abs(q.n)}}{${q.d}}`;
function lineT(m,q){m=m instanceof Q?m:qOf(m);q=q instanceof Q?q:qOf(q);if(m.n===0)return qT(q);const mx=m.d===1&&Math.abs(m.n)===1?(m.n<0?'-x':'x'):qT(m)+'x';return mx+(q.n?(q.n>0?'+':'')+qT(q):'')}
/* Begriffsnetz der Blockübersicht: COLS=[{x,lab,c}], N={key:{c,y,t,h}}, E=[[von,nach,Text,dx,dy]] */
function blockMap(host,COLS,N,E,W=230){const H=46,f=new Fig(host,{w:1040,h:470,s:1,ox:0,oy:470,grid:false});const last=COLS.length-1;
  const box=k=>{const n=N[k];return{x:COLS[n.c].x,y:n.y,w:W,h:H}};
  f.draw=()=>{COLS.forEach(c=>f.text({x:c.x+W/2,y:448},c.lab,'ann',{fill:c.c,fontSize:'17px',fontWeight:'700'}));
    E.forEach(([a,b,lb,dx=0,dy=0])=>{const A=box(a),B=box(b);let p,q;const L2=N[a].c===last;const ox=L2?30:A.w-30;
      if(N[a].c!==N[b].c){p={x:A.x+A.w,y:A.y-H/2};q={x:B.x,y:B.y-H/2}}else if(A.y>B.y){p={x:A.x+ox,y:A.y-H};q={x:B.x+ox,y:B.y}}else{p={x:A.x+ox,y:A.y};q={x:B.x+ox,y:B.y-H}}
      const m={x:(p.x+q.x)/2,y:(p.y+q.y)/2};const same=N[a].c===N[b].c;const cp=same?{x:m.x+(L2?-60:60),y:m.y}:{x:m.x,y:m.y+(q.y-p.y)*0.25};
      f.path(`M${f.S(p).join(',')} Q${f.S(cp).join(',')} ${f.S(q).join(',')}`,{c:'#9fb3c2',w:1.8,me:'k'});
      if(lb)f.text(same?{x:m.x+(L2?-36:36)+dx,y:m.y+dy}:{x:m.x+dx,y:m.y+10+(q.y-p.y)*0.12+dy},lb,'ann',{fontSize:'12.5px',fill:'#55636e',textAnchor:same?(L2?'end':'start'):'middle'})});
    for(const k in N){const n=N[k],b=box(k),col=COLS[n.c].c;const a=mk('a',{href:n.h},f.g);const[x,y]=f.S({x:b.x,y:b.y});
      mk('rect',{x,y,width:b.w,height:b.h,rx:8,fill:'#fff',stroke:col,'stroke-width':2},a);const t=mk('text',{x:x+b.w/2,y:y+b.h/2,'text-anchor':'middle','dominant-baseline':'central',fill:'#1f2a33'},a);t.style.cssText='font:600 15px "Source Sans 3",sans-serif';t.textContent=n.t}};
  f.render()}
