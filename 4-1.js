"use strict";
/* ======================= 4.1 Lineare Funktionen ======================= */
const KO={w:640,h:520,s:40,ox:320,oy:260,grid:false};
const pT=(x,y)=>R`(${nf(x)}\,|\,${nf(y)})`;
const pH=(x,y)=>`(${nfm(x)} | ${nfm(y)})`;
const kl=v=>v<0?`(${nf(v)})`:nf(v);
/* Geradengleichung als HTML (für Anzeigen, die sich beim Ziehen laufend ändern) */
function lineH(m,q){m=m instanceof Q?m:qOf(m);q=q instanceof Q?q:qOf(q);if(m.n===0)return q.html();const mx=m.d===1&&Math.abs(m.n)===1?(m.n<0?'−':'')+'<i>x</i>':m.html()+'<i>x</i>';return mx+(q.n?(q.n>0?' + ':' − ')+new Q(Math.abs(q.n),q.d).html():'')}
const lab=(f,p,t,col,st)=>f.text(p,t,'ann',Object.assign({fontSize:'14px',fill:col||C.ink,fontWeight:'700'},st||{}));

/* ---------------- 1 Koordinatensystem ---------------- */
(function(){
  const f=new Fig($('f1'),Object.assign({snap:0.5},KO));const P={p:{x:3,y:2}};let target=null;
  f.draw=()=>{axes(f);const p=P.p;for(const [t,x,y] of [['I',6.5,5.5],['II',-6.5,5.5],['III',-6.5,-5.5],['IV',6.5,-5.5]])f.text({x,y},t,'ann',{fontSize:'22px',fill:'#c3cfd8'});
    f.seg({x:p.x,y:0},p,{c:C.blau,w:1.6,d:'5 4'});f.seg({x:0,y:p.y},p,{c:C.or,w:1.6,d:'5 4'});f.dot({x:p.x,y:0},4,C.blau);f.dot({x:0,y:p.y},4,C.or);f.dot(p,5,C.ink);
    lab(f,{x:p.x+0.3,y:p.y+0.45},`P${pH(p.x,p.y)}`,C.ink,{textAnchor:'start',fontSize:'15px'});out()};
  function out(){const p=P.p;const qd=p.x===0||p.y===0?(p.x===0&&p.y===0?'im Ursprung':p.y===0?'auf der <i>x</i>-Achse':'auf der <i>y</i>-Achse'):'im '+(p.x>0?(p.y>0?'I.':'IV.'):(p.y>0?'II.':'III.'))+' Quadranten';
    $('r1').innerHTML=`P${pH(p.x,p.y)}: <span style="color:#2f78a8"><i>x</i> = ${nfm(p.x)}</span>, <span style="color:#a65b12"><i>y</i> = ${nfm(p.y)}</span>. Der Punkt liegt ${qd}.`;
    if(target){const ok=p.x===target.x&&p.y===target.y;$('k1task').innerHTML=`Setze P auf ${pH(target.x,target.y)} ${ok?'<span class="ok">✓ richtig</span>':''}`}}
  f.handle(P,'p');$('k1rnd').addEventListener('click',()=>{do{target={x:rnd(-7,7),y:rnd(-5,5)}}while(target.x===P.p.x&&target.y===P.p.y);out()});f.render();
})();

/* ---------------- 2 m und q ---------------- */
(function(){
  const f=new Fig($('f2'),KO);let m=0.5,q=1;
  f.draw=()=>{axes(f);gLine(f,m,q,{c:C.blau,w:2.6});const A={x:0,y:q},B={x:2,y:q},D={x:2,y:q+2*m};
    if(m!==0){f.poly([A,B,D],{c:C.or,f:C.orh,w:1.5,o:0.85});lab(f,{x:1,y:q+(m>0?-0.3:0.3)},'Δx = 2','#a65b12');lab(f,{x:2.2,y:q+m},`Δy = ${nfm(2*m)}`,'#a65b12',{textAnchor:'start'})}
    f.dot(A,5.5,C.gr);lab(f,{x:-0.3,y:q+0.4},`q = ${nfm(q)}`,C.gr,{textAnchor:'end'})};
  function upd(){f.render();let h=`<i>y</i> = ${lineH(m,q)} &nbsp; (<i>m</i> = ${nfm(m)}, <i>q</i> = ${nfm(q)})<div class="tw"><table class="hn"><tr><th><i>x</i></th>`;
    for(let x=-2;x<=3;x++)h+=`<td>${mn(x)}</td>`;h+='</tr><tr><th><i>y</i></th>';for(let x=-2;x<=3;x++)h+=`<td>${nfm(m*x+q)}</td>`;
    $('r2').innerHTML=h+`</tr></table></div><span class="hint" style="margin:0">Von Spalte zu Spalte (1 nach rechts) ändert sich <i>y</i> immer um ${nfm(m)}. Im Steigungsdreieck der Figur: Δ<i>y</i> : Δ<i>x</i> = ${nfm(2*m)} : 2 = ${nfm(m)}.</span>`}
  slider('g2m',v=>{m=v;upd()});slider('g2q',v=>{q=v;upd()});upd();
})();

/* ---------------- 3 Graph zeichnen ---------------- */
(function(){
  const f=new Fig($('f3'),Object.assign({},KO,{h:440,oy:220}));let E=null,st=0;
  const EX=[{name:'y = 2/3 x − 1',q:-1,dx:3,dy:2,t:R`y=\dfrac23x-1`},{name:'y = 2x − 3',q:-3,dx:1,dy:2,t:R`y=2x-3`},{name:'y = −1/2 x + 2',q:2,dx:2,dy:-1,t:R`y=-\dfrac12x+2`},{name:'y = −3x + 4',q:4,dx:1,dy:-3,t:R`y=-3x+4`},{name:'y = 1/3 x',q:0,dx:3,dy:1,t:R`y=\dfrac13x`}];
  EX.forEach(e=>{const m=new Q(e.dy,e.dx);e.lines=[[`Zeichne den Graphen von \\(${e.t}\\).`,'',{html:true}],
    [`<b>1.</b> \\(q=${e.q}\\): Punkt \\((0\\,|\\,{${e.q}})\\) auf der \\(y\\)-Achse markieren.`,'',{html:true}],
    [`<b>2.</b> \\(m=${qT(m)}${m.d===1?`=\\dfrac{${m.n}}{1}`:''}\\): vom Punkt aus <b>${e.dx}</b> nach rechts …`,'',{html:true}],
    [`… und <b>${Math.abs(e.dy)}</b> nach ${e.dy>0?'oben':'unten'}: zweiter Punkt \\((${e.dx}\\,|\\,${e.q+e.dy})\\).`,'',{html:true}],
    [`<b>3.</b> Gerade durch beide Punkte zeichnen. Kontrolle: \\((${2*e.dx}\\,|\\,${e.q+2*e.dy})\\) liegt auch darauf.`,'',{html:true}]]});
  f.draw=()=>{axes(f);if(!E)return;const A={x:0,y:E.q},B={x:E.dx,y:E.q},D={x:E.dx,y:E.q+E.dy};
    if(st>=4)gLine(f,E.dy/E.dx,E.q,{c:C.blau,w:2.6});
    if(st>=2)f.seg(A,B,{c:C.or,w:2.6,me:'o'});if(st>=3)f.seg(B,D,{c:C.or,w:2.6,me:'o'});
    if(st>=2)lab(f,{x:E.dx/2,y:E.q+(E.dy>0?-0.35:0.35)},String(E.dx),'#a65b12');if(st>=3)lab(f,{x:E.dx+0.35,y:E.q+E.dy/2},String(Math.abs(E.dy)),'#a65b12');
    if(st>=1)f.dot(A,5.5,C.gr);if(st>=3)f.dot(D,5.5,C.gr);if(st>=4)f.dot({x:2*E.dx,y:E.q+2*E.dy},4,C.grau)};
  stepper('z3',EX,{noEq:true,onLoad:e=>{E=e;st=0;f.render()},onStep:(e,n)=>{st=n;f.render()}});
})();

/* ---------------- 4 Zwei Punkte ---------------- */
(function(){
  const f=new Fig($('f4'),Object.assign({snap:1},KO));const P={a:{x:-2,y:-1},b:{x:4,y:2}};
  f.draw=()=>{axes(f);const a=P.a,b=P.b;if(a.x!==b.x){gLine(f,(b.y-a.y)/(b.x-a.x),a.y-(b.y-a.y)/(b.x-a.x)*a.x,{c:C.blau,w:2.4});const k={x:b.x,y:a.y};
      f.seg(a,k,{c:C.or,w:2,d:'6 4'});f.seg(k,b,{c:C.or,w:2,d:'6 4'});lab(f,{x:(a.x+b.x)/2,y:a.y+(b.y>=a.y?-0.35:0.35)},`Δx = ${mn(b.x-a.x)}`,'#a65b12');lab(f,{x:b.x+(b.x>a.x?0.3:-0.3),y:(a.y+b.y)/2},`Δy = ${mn(b.y-a.y)}`,'#a65b12',{textAnchor:b.x>a.x?'start':'end'})}
    else if(a.y!==b.y)f.line(a,{x:0,y:1},{c:C.rot,w:2.4,d:'8 6'});
    f.dot(a,5,C.ink);f.dot(b,5,C.ink);lab(f,{x:a.x-0.3,y:a.y+0.45},'P₁',C.ink,{fontSize:'15px'});lab(f,{x:b.x-0.3,y:b.y+0.45},'P₂',C.ink,{fontSize:'15px'});out()};
  function out(){const a=P.a,b=P.b;if(a.x===b.x){$('r4').innerHTML=a.y===b.y?'Die beiden Punkte liegen aufeinander. Ziehe sie auseinander.':`<span class="warn">Δx = 0: Die Steigung ist nicht definiert.</span> Senkrechte Gerade <i>x</i> = ${mn(a.x)}.`;return}
    const m=new Q(b.y-a.y,b.x-a.x),q=new Q(a.y*(b.x-a.x)-(b.y-a.y)*a.x,b.x-a.x);
    $('r4').innerHTML=`P₁${pH(a.x,a.y)}, P₂${pH(b.x,b.y)}<br><i>m</i> = ${frH(`${mn(b.y)} − ${a.y<0?'('+mn(a.y)+')':a.y}`,`${mn(b.x)} − ${a.x<0?'('+mn(a.x)+')':a.x}`)} = ${frH(b.y-a.y,b.x-a.x)}${m.d===1||Math.abs(b.x-a.x)!==m.d||b.x-a.x<0?' = '+m.html():''}<br>P₁ einsetzen: ${mn(a.y)} = ${m.html()} · ${a.x<0?'('+mn(a.x)+')':a.x} + <i>q</i>, also <i>q</i> = ${q.html()}<br><b><i>y</i> = ${lineH(m,q)}</b>`}
  f.handle(P,'a');f.handle(P,'b');f.render();
})();
stepper('e5',[
  {name:'Gleichung aus zwei Punkten',lines:[[R`P(1\,|\,1),\;Q(3\,|\,5):\quad y=mx+q\,?`],[R`m=\dfrac{\Delta y}{\Delta x}=\dfrac{5-1}{3-1}=\dfrac42=2`,'Steigung aus den beiden Punkten'],[R`1=2\cdot1+q`,'P in y = 2x + q einsetzen'],[R`q=-1`,''],[R`y=2x-1`,''],[R`\text{Probe mit }Q:\;2\cdot3-1=5\;\checkmark`,'']]},
  {name:'Zwei Punkte, Steigung als Bruch',lines:[[R`A(-2\,|\,4),\;B(4\,|\,1):\quad y=mx+q\,?`],[R`m=\dfrac{1-4}{4-(-2)}=\dfrac{-3}{6}=-\dfrac12`,'Vorzeichen beachten'],[R`4=-\dfrac12\cdot(-2)+q=1+q`,'A einsetzen'],[R`q=3`,''],[R`y=-\dfrac12x+3`,''],[R`\text{Probe mit }B:\;-\dfrac12\cdot4+3=1\;\checkmark`,'']]},
  {name:'Punkt und Steigung gegeben',lines:[[R`m=3,\;P(2\,|\,-1):\quad y=mx+q\,?`],[R`-1=3\cdot2+q`,'P in y = 3x + q einsetzen'],[R`q=-1-6=-7`,''],[R`y=3x-7`,'']]},
  {name:'Punktprobe',lines:[[R`\text{Liegen }P(3\,|\,5)\text{ und }Q(-1\,|\,-2)\text{ auf }y=2x-1\,?`],[R`P:\;2\cdot3-1=5\;\checkmark`,'x einsetzen und mit y vergleichen'],[R`P\text{ liegt auf der Geraden.}`,''],[R`Q:\;2\cdot(-1)-1=-3\neq-2`,''],[R`Q\text{ liegt nicht auf der Geraden (sondern darüber).}`,'']]},
  {name:'Nullstelle von y = 2x − 6',lines:[[R`y=2x-6:\quad\text{Nullstelle?}`],[R`0=2x-6\qquad\big|+6`,'auf der x-Achse ist y = 0'],[R`6=2x\;\Rightarrow\;x=3`,''],[R`N(3\,|\,0)`,'Schnittpunkt mit der x-Achse']]},
  {name:'Nullstelle von y = −3/4 x + 3',lines:[[R`y=-\dfrac34x+3:\quad\text{Nullstelle?}`],[R`0=-\dfrac34x+3\qquad\big|+\dfrac34x`,''],[R`\dfrac34x=3\qquad\big|\cdot\dfrac43`,''],[R`x=4,\quad N(4\,|\,0)`,'']]},
  {name:'Parallele durch einen Punkt',lines:[[R`\text{Parallele zu }y=2x+1\text{ durch }P(1\,|\,5)\,?`],[R`m=2`,'parallel: gleiche Steigung'],[R`5=2\cdot1+q\;\Rightarrow\;q=3`,'P einsetzen'],[R`y=2x+3`,'']]}],{noEq:true});

/* ---------------- 6 Schnittpunkt ---------------- */
(function(){
  const f=new Fig($('f6'),Object.assign({},KO,{h:440,oy:240}));let E=null,done=false;
  const EX=[
    {name:'y = 2x − 1 und y = −x + 5',g:[[2,-1],[-1,5]],S:[2,3],lines:[[R`y=2x-1\quad\text{und}\quad y=-x+5`],[R`2x-1=-x+5\qquad\big|+x+1`,'gleichsetzen'],[R`3x=6\;\Rightarrow\;x=2`,''],[R`y=2\cdot2-1=3`,'in die erste Gleichung einsetzen'],[R`\text{Probe: }-2+5=3\;\checkmark`,'zweite Gleichung'],[R`S(2\,|\,3)`,'',{S:1}]]},
    {name:'y = 1/2 x + 1 und y = −3/2 x + 7',g:[[0.5,1],[-1.5,7]],S:[3,2.5],lines:[[R`y=\dfrac12x+1\quad\text{und}\quad y=-\dfrac32x+7`],[R`\dfrac12x+1=-\dfrac32x+7\qquad\big|+\dfrac32x-1`,'gleichsetzen'],[R`2x=6\;\Rightarrow\;x=3`,''],[R`y=\dfrac12\cdot3+1=\dfrac52`,''],[R`S\left(3\,\Big|\,\dfrac52\right)`,'',{S:1}]]},
    {name:'y = 3x − 4 und y = x + 2',g:[[3,-4],[1,2]],S:[3,5],lines:[[R`y=3x-4\quad\text{und}\quad y=x+2`],[R`3x-4=x+2\qquad\big|-x+4`,'gleichsetzen'],[R`2x=6\;\Rightarrow\;x=3`,''],[R`y=3+2=5`,''],[R`S(3\,|\,5)`,'',{S:1}]]},
    {name:'y = −2x + 3 und y = −2x − 1   Sonderfall',g:[[-2,3],[-2,-1]],lines:[[R`y=-2x+3\quad\text{und}\quad y=-2x-1`],[R`-2x+3=-2x-1\qquad\big|+2x`,'gleichsetzen'],[R`3=-1`,'falsche Aussage'],[R`\text{kein Schnittpunkt: parallele Geraden}`,'gleiche Steigung −2']]},
    {name:'y = 2/3 x − 2 und die x-Achse',g:[[2/3,-2],[0,0]],S:[3,0],lines:[[R`y=\dfrac23x-2\quad\text{und}\quad y=0`],[R`\dfrac23x-2=0\qquad\big|+2`,'Nullstelle: Schnitt mit der x-Achse'],[R`\dfrac23x=2\qquad\big|\cdot\dfrac32`,''],[R`x=3`,''],[R`N(3\,|\,0)`,'',{S:1}]]}];
  f.draw=()=>{axes(f);if(!E)return;gLine(f,E.g[0][0],E.g[0][1],{c:C.blau,w:2.5});gLine(f,E.g[1][0],E.g[1][1],{c:C.or,w:2.5});
    if(done&&E.S){const p={x:E.S[0],y:E.S[1]};f.seg({x:p.x,y:0},p,{c:C.gr,w:1.4,d:'5 4'});f.seg({x:0,y:p.y},p,{c:C.gr,w:1.4,d:'5 4'});f.dot(p,6,C.gr);lab(f,{x:p.x+0.3,y:p.y+0.5},`S${pH(p.x,p.y)}`,C.gr,{textAnchor:'start',fontSize:'15px'})}};
  stepper('s6',EX,{noEq:true,onLoad:e=>{E=e;done=false;f.render()},onStep:(e,n,L)=>{done=n>=L.length-1;f.render()}});
})();

/* ---------------- 7 Senkrechte ---------------- */
(function(){
  const f=new Fig($('f7'),Object.assign({snap:0.5},KO));let m=0.5;const P={p:{x:-2,y:4}};
  f.draw=()=>{axes(f);gLine(f,m,0,{c:C.blau,w:2.5});const p=P.p;let F;
    if(m===0){F={x:p.x,y:0};f.line(p,{x:0,y:1},{c:C.or,w:2.5})}else{const m2=-1/m,q2=p.y-m2*p.x;gLine(f,m2,q2,{c:C.or,w:2.5});const x=q2/(m-m2);F={x,y:m*x};
      f.poly([F,{x:F.x+2,y:F.y},{x:F.x+2,y:F.y+2*m}],{c:C.blau,f:C.hell,w:1.3,o:0.8});f.poly([F,{x:F.x,y:F.y+2},{x:F.x-2*m,y:F.y+2}],{c:C.or,f:C.orh,w:1.3,o:0.8})}
    const a=Math.atan(m);f.rmark(F,a,0.5);f.dot(p,5,C.ink);lab(f,{x:p.x+0.35,y:p.y+0.4},'P',C.ink,{fontSize:'15px'});
    lab(f,{x:6.2,y:clamp(m*6.2+0.5,-6,6)},'g',C.blau,{fontSize:'17px'});out()};
  function out(){const p=P.p;if(m===0){$('r7').innerHTML=`<span style="color:#2f78a8">g: <i>y</i> = 0</span> (waagrecht). Die Senkrechte durch P ist <span style="color:#a65b12">h: <i>x</i> = ${nfm(p.x)}</span>, ihre Steigung ist nicht definiert.`;return}
    const m1=qOf(m),m2=new Q(-m1.d,m1.n),q2=new Q(p.y*2,2).sub(m2.mul(new Q(p.x*2,2)));
    $('r7').innerHTML=`<span style="color:#2f78a8">g: <i>y</i> = ${lineH(m,0)}</span>, also <i>m</i>₁ = ${m1.html()}<br><i>m</i>₂ = −1 : ${m1.n<0?'('+m1.html()+')':m1.html()} = ${m2.html()} &nbsp; Kontrolle: ${m1.n<0?'('+m1.html()+')':m1.html()} · ${m2.n<0?'('+m2.html()+')':m2.html()} = −1<br><span style="color:#a65b12">h durch P${pH(p.x,p.y)}: <b><i>y</i> = ${lineH(m2,q2)}</b></span>`}
  slider('n7m',v=>{m=v;f.render()});f.handle(P,'p');f.render();
})();
stepper('n8',[
  {name:'Senkrechte zu y = 2x + 1 durch P(4 | 1)',lines:[[R`g:\;y=2x+1,\quad P(4\,|\,1),\quad h\perp g\text{ durch }P\,?`],[R`m_1=2`,'Steigung von g ablesen'],[R`m_2=-\dfrac{1}{m_1}=-\dfrac12`,'Kehrwert, Vorzeichen wechseln'],[R`1=-\dfrac12\cdot4+q=-2+q`,'P in y = −½x + q einsetzen'],[R`q=3`,''],[R`h:\;y=-\dfrac12x+3`,'']]},
  {name:'Senkrechte zu y = −3/4 x + 2 durch P(3 | 5)',lines:[[R`g:\;y=-\dfrac34x+2,\quad P(3\,|\,5),\quad h\perp g\text{ durch }P\,?`],[R`m_1=-\dfrac34\;\Rightarrow\;m_2=+\dfrac43`,'Kehrwert, Vorzeichen wechseln'],[R`5=\dfrac43\cdot3+q=4+q`,'P einsetzen'],[R`q=1`,''],[R`h:\;y=\dfrac43x+1`,''],[R`\text{Kontrolle: }-\dfrac34\cdot\dfrac43=-1\;\checkmark`,'']]},
  {name:'Parallele zu y = −3x + 2 durch P(−1 | 4)',lines:[[R`g:\;y=-3x+2,\quad P(-1\,|\,4),\quad p\parallel g\text{ durch }P\,?`],[R`m=-3`,'parallel: gleiche Steigung'],[R`4=-3\cdot(-1)+q=3+q`,'P einsetzen'],[R`q=1`,''],[R`p:\;y=-3x+1`,'']]},
  {name:'Stehen zwei Geraden senkrecht?',lines:[[R`y=\dfrac25x-1\quad\text{und}\quad y=-2.5x+4\text{: senkrecht?}`],[R`m_1=\dfrac25,\quad m_2=-2.5=-\dfrac52`,'Steigungen ablesen'],[R`m_1\cdot m_2=\dfrac25\cdot\left(-\dfrac52\right)=-1`,''],[R`\text{Ja, die Geraden stehen senkrecht aufeinander.}`,'']]}],{noEq:true});

/* ---------------- 9 Parabel und Hyperbel ---------------- */
(function(){
  const f=new Fig($('f9'),KO);let mode='quad',a=1,c=-2,k=6;
  f.draw=()=>{axes(f);if(mode==='quad'){gCurve(f,x=>a*x*x+c,{c:C.blau,w:2.6});f.dot({x:0,y:c},5.5,C.gr);lab(f,{x:0.35,y:c+(a>=0?-0.45:0.45)},`S(0 | ${nfm(c)})`,C.gr,{textAnchor:'start'})}
    else if(k!==0){gCurve(f,x=>k/x,{c:C.blau,w:2.6},0.05,f.xmax);gCurve(f,x=>k/x,{c:C.blau,w:2.6},f.xmin,-0.05);const x=2,y=k/2;f.poly(rectPts({x:0,y:0},{x,y}),{c:C.or,f:C.orh,w:1.4,o:0.7});f.dot({x,y},5,C.or);lab(f,{x:1,y:y/2},`A = ${nfm(Math.abs(k))}`,'#a65b12')}
    else gLine(f,0,0,{c:C.blau,w:2.6})};
  function upd(){f.render();const xs=mode==='quad'?[-3,-2,-1,0,1,2,3]:[-4,-2,-1,1,2,4,8];const fn=mode==='quad'?x=>a*x*x+c:x=>k/x;
    let h=mode==='quad'?`<i>y</i> = ${a===1?'':a===-1?'−':nfm(a)}<i>x</i>²${c?(c>0?' + ':' − ')+nf(Math.abs(c)):''}${a===0?' &nbsp; (<i>a</i> = 0: keine Parabel, sondern eine waagrechte Gerade)':''}`:`<i>y</i> = ${frH(nfm(k),'<i>x</i>')}`;
    h+='<div class="tw"><table class="hn"><tr><th><i>x</i></th>'+xs.map(x=>`<td>${mn(x)}</td>`).join('')+'</tr><tr><th><i>y</i></th>'+xs.map(x=>`<td>${nfm(fn(x),3)}</td>`).join('')+'</tr></table></div>';
    if(mode==='inv')h+=`<span class="hint" style="margin:0">In jeder Spalte ist <i>x</i> · <i>y</i> = ${nfm(k)}.</span>`;$('r9').innerHTML=h}
  btnGroup('#f9 [data-f]','f',v=>{mode=v;$('l9a').style.display=$('l9c').style.display=v==='quad'?'':'none';$('l9k').style.display=v==='inv'?'':'none';$('m9quad').classList.toggle('on',v==='quad');$('m9inv').classList.toggle('on',v==='inv');upd()});
  slider('q9a',v=>{a=v;upd()});slider('q9c',v=>{c=v;upd()});slider('q9k',v=>{k=v;upd()});upd();
})();

/* ---------------- Trainer ---------------- */
const fracCheck=q=>numCheck(q.n/q.d,1e-9);
runTrainer({
  steig:{label:'Steigung aus zwei Punkten',gen(){let x1,x2;do{x1=rnd(-5,5);x2=rnd(-5,6)}while(x1===x2);const y1=rnd(-6,6),y2=rnd(-6,6),m=new Q(y2-y1,x2-x1);
    return{q:`Berechne die Steigung der Geraden durch \\(P_1${pT(x1,y1)}\\) und \\(P_2${pT(x2,y2)}\\).`,ziel:'\\(m=\\)',ph:'z. B. -3/4',check:fracCheck(m),sol:`<p>\\(m=\\dfrac{${y2}-${kl(y1)}}{${x2}-${kl(x1)}}=\\dfrac{${y2-y1}}{${x2-x1}}${qT(m)===`\\dfrac{${y2-y1}}{${x2-x1}}`?'':'='+qT(m)}\\)</p>`}}},
  gl:{label:'Funktionsgleichung aus zwei Punkten',gen(){const m=pick([-3,-2,-1,1,2,3,4]),q=rnd(-6,6);let x1,x2;do{x1=rnd(-3,4);x2=rnd(-3,5)}while(x1===x2);const y1=m*x1+q,y2=m*x2+q;
    return{q:`Die Gerade \\(y=mx+q\\) geht durch \\(P_1${pT(x1,y1)}\\) und \\(P_2${pT(x2,y2)}\\). Bestimme \\(m\\) und \\(q\\).`,ziel:'\\(m;\\;q=\\)',ph:'z. B. 2; -1',check:s=>{const r=checkPair(s,m,q);if(!r.ok)r.msg='Gib zuerst m, dann q ein, z. B. 2; -1. Mach die Probe mit beiden Punkten.';return r},
      sol:solSteps([[R`m=\dfrac{${y2}-${kl(y1)}}{${x2}-${kl(x1)}}=\dfrac{${y2-y1}}{${x2-x1}}=${m}`,''],[R`${y1}=${m}\cdot${kl(x1)}+q\;\Rightarrow\;q=${q}`,'P₁ einsetzen'],[R`y=${lineT(m,q)}`,'']])}}},
  wert:{label:'Funktionswert berechnen',gen(){const m=new Q(pick([-3,-2,-1,1,2,3,5]),pick([1,1,2,3,4])),q=rnd(-5,5),x=m.d*rnd(-3,4),y=m.n/m.d*x+q;
    return{q:`Gegeben ist \\(f(x)=${lineT(m,q)}\\). Berechne \\(f(${x})\\).`,ziel:`\\(f(${x})=\\)`,ph:'Zahl',check:numCheck(y),sol:`<p>\\(f(${x})=${qT(m)}\\cdot${kl(x)}${sgT(q)}=${m.n/m.d*x}${sgT(q)}=${y}\\)</p>`}}},
  null:{label:'Nullstelle berechnen',gen(){const m=pick([-4,-3,-2,2,3,4,5]),q=rnd(-9,9)||6,x=new Q(-q,m);
    return{q:`Berechne die Nullstelle von \\(y=${lineT(m,q)}\\).`,ziel:'\\(x=\\)',ph:'z. B. 3/2',check:fracCheck(x),sol:`<p>\\(0=${lineT(m,q)}\\Rightarrow${m}x=${-q}\\Rightarrow x=${qT(x)}\\)</p>`}}},
  schnitt:{label:'Schnittpunkt zweier Geraden',gen(){let m1,m2;do{m1=rnd(-3,4);m2=rnd(-3,4)}while(m1===m2);const x=rnd(-4,5),y=rnd(-5,6),q1=y-m1*x,q2=y-m2*x;
    return{q:`Berechne den Schnittpunkt der Geraden \\(y=${lineT(m1,q1)}\\) und \\(y=${lineT(m2,q2)}\\).`,ziel:'\\(S=\\)',ph:'z. B. 2; 3',check:s=>checkPair(s,x,y),
      sol:solSteps([[R`${lineT(m1,q1)}=${lineT(m2,q2)}`,'gleichsetzen'],[R`${coT(m1-m2)}=${q2-q1}\;\Rightarrow\;x=${x}`,''],[R`y=${m1}\cdot${kl(x)}${sgT(q1)}=${y}`,''],[R`S${pT(x,y)}`,'']])}}},
  senk:{label:'Steigung der Senkrechten',gen(){const m1=new Q(pick([-5,-4,-3,-2,-1,1,2,3,4,5]),pick([1,2,3,4,5])),m2=new Q(-m1.d,m1.n);
    return{q:`Die Gerade \\(g\\) hat die Steigung \\(m_1=${qT(m1)}\\). Welche Steigung hat eine Senkrechte zu \\(g\\)?`,ziel:'\\(m_2=\\)',ph:'z. B. -3/2',check:fracCheck(m2),sol:`<p>Kehrwert bilden und Vorzeichen wechseln: \\(m_2=-\\dfrac{1}{m_1}=${qT(m2)}\\). Kontrolle: \\(${qT(m1)}\\cdot${m2.n<0?`\\left(${qT(m2)}\\right)`:qT(m2)}=-1\\)</p>`}}},
  senkgl:{label:'Senkrechte durch einen Punkt',gen(){const k=pick([2,3,4]),neg=pick([1,-1]),inv=Math.random()<0.5;const m1=inv?new Q(neg,k):new Q(neg*k,1),m2=new Q(-m1.d,m1.n);const px=m2.d*rnd(-2,3)||m2.d,q=rnd(-5,5),py=m2.n/m2.d*px+q,q1=rnd(-4,4);
    return{q:`Bestimme die Gleichung \\(y=mx+q\\) der Senkrechten zu \\(g:\\;y=${lineT(m1,q1)}\\) durch den Punkt \\(P${pT(px,py)}\\).`,ziel:'\\(m;\\;q=\\)',ph:'z. B. -1/2; 3',check:s=>{const r=checkPair(s,m2.n/m2.d,q);if(!r.ok)r.msg='Gib zuerst m, dann q ein, z. B. -1/2; 3.';return r},
      sol:solSteps([[R`m_2=-\dfrac{1}{m_1}=${qT(m2)}`,'Kehrwert, Vorzeichen wechseln'],[R`${py}=${qT(m2)}\cdot${kl(px)}+q\;\Rightarrow\;q=${q}`,'P einsetzen'],[R`y=${lineT(m2,q)}`,'']])}}}
});
runQuiz(['41']);
