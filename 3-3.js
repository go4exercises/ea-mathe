"use strict";
/* ======================= 3.3 Geometrie: Berechnungen ======================= */
const r2=x=>nf(x,2);
const lab=(f,p,t,col,st)=>f.text(p,t,'ann',Object.assign({fontSize:'14px',fill:col||C.ink,fontWeight:'700'},st||{}));
/* Quadrat über der Strecke PQ, auf der von «weg» abgewandten Seite */
function sqOn(P,Q,weg){let n=V.perp(V.sub(Q,P));if(V.dot(n,V.sub(weg,P))>0)n=V.mul(n,-1);return[P,Q,V.add(Q,n),V.add(P,n)]}
const cen=pts=>({x:pts.reduce((s,p)=>s+p.x,0)/pts.length,y:pts.reduce((s,p)=>s+p.y,0)/pts.length});

/* ---------------- 1 Pythagoras-Figur ---------------- */
(function(){
  const f=new Fig($('f1'),{w:640,h:560,s:32,ox:210,oy:370,grid:false});let a=4,b=3;
  f.draw=()=>{const Cc={x:0,y:0},B={x:a,y:0},A={x:0,y:b},c=Math.hypot(a,b);
    const qa=[Cc,B,{x:a,y:-a},{x:0,y:-a}],qb=[Cc,A,{x:-b,y:b},{x:-b,y:0}],qc=[A,B,{x:a+b,y:a},{x:b,y:a+b}];
    f.poly(qa,{c:C.blau,f:C.hell,w:1.6});f.poly(qb,{c:C.or,f:C.orh,w:1.6});f.poly(qc,{c:C.gr,f:C.grh,w:1.6});
    f.poly([Cc,B,A],{c:C.ink,f:'#fff',w:2.4});f.rmark(Cc,0,0.5);
    lab(f,cen(qa),`a² = ${r2(a*a)}`,C.blau,{fontSize:'16px'});lab(f,cen(qb),`b² = ${r2(b*b)}`,'#a65b12',{fontSize:'16px'});lab(f,cen(qc),`c² = ${r2(c*c)}`,C.gr,{fontSize:'16px'});
    f.text({x:a/2,y:0.3},'a','lbl sm',{fill:C.blau});f.text({x:0.3,y:b/2},'b','lbl sm',{fill:'#a65b12'});const m=V.mid(A,B);f.text({x:m.x-0.28,y:m.y-0.28},'c','lbl sm',{fill:C.gr})};
  function upd(){f.render();const c=Math.hypot(a,b);$('r1').innerHTML=`\\(a^2+b^2=${r2(a*a)}+${r2(b*b)}=${r2(a*a+b*b)}\\)<br>\\(c^2=${r2(c*c)}\\), also \\(c=\\sqrt{${r2(c*c)}}${Number.isInteger(c)?'=':'\\approx'}${r2(c)}\\)`;typesetEl($('r1'))}
  slider('p1a',v=>{a=v;upd()});slider('p1b',v=>{b=v;upd()});upd();
})();

/* ---------------- 2 Beweis durch Umlegen ---------------- */
(function(){
  const a=2.5,b=4,s=a+b;const f=new Fig($('f2'),{w:640,h:440,s:56,ox:138,oy:404,grid:false});let t=0,busy=false;
  const P=(x,y)=>({x,y});
  const A1=[[P(0,0),P(a,0),P(0,b)],[P(s,0),P(a,0),P(s,a)],[P(s,s),P(s,a),P(b,s)],[P(0,s),P(b,s),P(0,b)]];
  const A2=[[P(0,0),P(a,0),P(0,b)],[P(a,b),P(a,0),P(0,b)],[P(s,s),P(a,s),P(s,b)],[P(a,b),P(s,b),P(a,s)]];
  f.draw=()=>{f.poly(rectPts(P(0,0),P(s,s)),{c:C.ink,f:'#fff',w:2});
    if(t===0)f.poly([P(a,0),P(s,a),P(b,s),P(0,b)],{c:C.vi,f:C.vih,w:1.4});
    if(t===1){f.poly(rectPts(P(0,b),P(a,s)),{c:C.vi,f:C.vih,w:1.4});f.poly(rectPts(P(a,0),P(s,b)),{c:C.vi,f:C.vih,w:1.4})}
    const col=[[C.blau,C.hell],[C.or,C.orh],[C.gr,C.grh],[C.grau,'#e4e9ed']];
    A1.forEach((T,i)=>f.poly(T.map((p,j)=>V.lerp(p,A2[i][j],t)),{c:col[i][0],f:col[i][1],w:1.8,o:0.92}));
    if(t===0){f.text(P(s/2,s/2),'c²','lbl',{fill:C.vi,fontSize:'26px'});f.text(P(a/2,-0.25),'a','lbl sm');f.text(P(a+b/2,-0.25),'b','lbl sm');f.text(P(-0.25,b/2),'b','lbl sm');f.text(P(-0.25,b+a/2),'a','lbl sm')}
    if(t===1){f.text(P(a/2,b+a/2),'a²','lbl',{fill:C.vi,fontSize:'26px'});f.text(P(a+b/2,b/2),'b²','lbl',{fill:C.vi,fontSize:'26px'});f.text(P(a/2,-0.25),'a','lbl sm');f.text(P(a+b/2,-0.25),'b','lbl sm');f.text(P(-0.25,b/2),'b','lbl sm');f.text(P(-0.25,b+a/2),'a','lbl sm')}};
  const cap=h=>{$('c2').innerHTML=`<p>${h}</p>`;typesetEl($('c2'))};
  function go(to){if(busy||t===to)return;busy=true;const from=t;tween(1800,u=>{t=from+(to-from)*ease(u);f.render()},()=>{t=to;f.render();busy=false;
    cap(to?'Anordnung 2: Frei bleiben die Quadrate \\(a^2\\) und \\(b^2\\). Die freie Fläche ist gleich gross wie vorher: \\(a^2+b^2=c^2\\).':'Anordnung 1: Die freie Fläche ist das Quadrat \\(c^2\\).')})}
  $('b2go').addEventListener('click',()=>go(1));$('b2back').addEventListener('click',()=>go(0));f.render();
})();

/* ---------------- 3 Rechnen mit Pythagoras ---------------- */
stepper('p3',[
  {name:'Hypotenuse: a = 3 cm, b = 4 cm',lines:[[R`a=3\text{ cm},\;b=4\text{ cm},\;c=\,?`],[R`c^2=a^2+b^2`,'c ist die Hypotenuse'],[R`c^2=3^2+4^2=9+16=25`,'einsetzen'],[R`c=\sqrt{25}\text{ cm}=5\text{ cm}`,'Wurzel ziehen']]},
  {name:'Hypotenuse: a = 5 cm, b = 6 cm',lines:[[R`a=5\text{ cm},\;b=6\text{ cm},\;c=\,?`],[R`c^2=5^2+6^2=25+36=61`,''],[R`c=\sqrt{61}\text{ cm}\approx7.81\text{ cm}`,'Kontrolle: c ist die längste Seite']]},
  {name:'Kathete: c = 10 cm, a = 6 cm',lines:[[R`c=10\text{ cm},\;a=6\text{ cm},\;b=\,?`],[R`a^2+b^2=c^2\qquad\big|-a^2`,''],[R`b^2=c^2-a^2=100-36=64`,'Kathete gesucht: subtrahieren'],[R`b=\sqrt{64}\text{ cm}=8\text{ cm}`,'']]},
  {name:'Kathete: c = 7 cm, a = 4 cm',lines:[[R`c=7\text{ cm},\;a=4\text{ cm},\;b=\,?`],[R`b^2=c^2-a^2=49-16=33`,''],[R`b=\sqrt{33}\text{ cm}\approx5.74\text{ cm}`,'']]},
  {name:'Rechtwinklig? 7 cm, 24 cm, 25 cm',lines:[[R`\text{Seiten }7,\;24,\;25\text{: rechtwinklig?}`],[R`7^2+24^2=49+576=625`,'Quadrate der beiden kürzeren Seiten'],[R`25^2=625`,'Quadrat der längsten Seite'],[R`7^2+24^2=25^2\;\Rightarrow\;\text{rechtwinklig}`,'Umkehrung des Satzes: rechter Winkel gegenüber der Seite 25']]},
  {name:'Rechtwinklig? 5 cm, 6 cm, 8 cm',lines:[[R`\text{Seiten }5,\;6,\;8\text{: rechtwinklig?}`],[R`5^2+6^2=25+36=61`,''],[R`8^2=64`,''],[R`61\neq64\;\Rightarrow\;\text{nicht rechtwinklig}`,'der grösste Winkel ist etwas grösser als 90°']]}],{noEq:true});

/* ---------------- 4 Höhensatz, Kathetensatz ---------------- */
(function(){
  const f=new Fig($('f4'),{w:640,h:600,s:44,ox:320,oy:326,grid:false});let mode='h',q=2;const c=6;
  f.draw=()=>{const A={x:-3,y:0},B={x:3,y:0},H={x:-3+q,y:0},p=c-q,h=Math.sqrt(p*q),Cc={x:H.x,y:h};
    f.arc({x:0,y:0},0,PI,3,{c:C.grau,w:1.2,d:'5 4'});
    let sq,re,cs,cr;
    if(mode==='h'){sq=[H,Cc,{x:H.x+h,y:h},{x:H.x+h,y:0}];re=rectPts(H,{x:3,y:-q});cs='h²';cr='p · q'}
    else if(mode==='a'){sq=sqOn(B,Cc,A);re=rectPts(H,{x:3,y:-c});cs='a²';cr='c · p'}
    else{sq=sqOn(A,Cc,B);re=rectPts(A,{x:H.x,y:-c});cs='b²';cr='c · q'}
    f.poly(re,{c:C.or,f:C.orh,w:1.6});f.poly(sq,{c:C.blau,f:C.hell,w:1.6,o:0.85});
    f.poly([A,B,Cc],{c:C.ink,w:2.4});f.seg(H,Cc,{c:C.rot,w:2});f.rmark(H,0,0.4,C.rot);
    const w=ang2(Cc,A,B);f.rmark(Cc,w.a1,0.45);
    lab(f,cen(sq),cs,C.blau,{fontSize:'17px'});lab(f,cen(re),cr,'#a65b12',{fontSize:'17px'});
    f.text({x:(A.x+H.x)/2,y:0.28},'q','lbl sm');f.text({x:(H.x+3)/2,y:0.28},'p','lbl sm');f.text({x:H.x-0.25,y:h/2},'h','lbl sm',{fill:C.rot});
    const ma=V.mid(B,Cc),mb=V.mid(A,Cc);f.text({x:ma.x+0.3,y:ma.y+0.25},'a','lbl sm');f.text({x:mb.x-0.3,y:mb.y+0.25},'b','lbl sm');
    f.text({x:-3.3,y:-0.05},'A','lbl sm');f.text({x:3.3,y:-0.05},'B','lbl sm');f.text({x:Cc.x,y:h+0.35},'C','lbl sm');
    if(mode!=='h')f.text({x:mode==='a'?3.3:-3.3,y:-c/2},'c','lbl sm')};
  function upd(){f.render();const p=c-q,h=Math.sqrt(p*q),a=Math.sqrt(c*p),b=Math.sqrt(c*q);
    $('r4').innerHTML=`\\(c=6,\\;p=${r2(p)},\\;q=${r2(q)}\\)<br>`+(mode==='h'?`\\(h\\approx${r2(h)}\\): \\(h^2=${r2(h*h)}\\) und \\(p\\cdot q=${r2(p)}\\cdot${r2(q)}=${r2(p*q)}\\)`:
      mode==='a'?`\\(a\\approx${r2(a)}\\): \\(a^2=${r2(a*a)}\\) und \\(c\\cdot p=6\\cdot${r2(p)}=${r2(c*p)}\\)`:`\\(b\\approx${r2(b)}\\): \\(b^2=${r2(b*b)}\\) und \\(c\\cdot q=6\\cdot${r2(q)}=${r2(c*q)}\\)`);typesetEl($('r4'))}
  btnGroup('#f4 [data-s]','s',v=>{mode=v;upd()});slider('s4q',v=>{q=v;upd()});upd();
})();
stepper('s5',[
  {name:'gegeben p und q',q:'\\(p=4\\) cm, \\(q=9\\) cm. Berechne \\(h\\), \\(c\\), \\(a\\) und \\(b\\).',lines:[[R`h^2=p\cdot q=4\cdot9=36\;\Rightarrow\;h=6\text{ cm}`,'Höhensatz'],[R`c=p+q=13\text{ cm}`,''],[R`a^2=c\cdot p=13\cdot4=52\;\Rightarrow\;a\approx7.21\text{ cm}`,'Kathetensatz'],[R`b^2=c\cdot q=13\cdot9=117\;\Rightarrow\;b\approx10.82\text{ cm}`,'Kathetensatz'],[R`\text{Kontrolle: }a^2+b^2=52+117=169=13^2\;\checkmark`,'Pythagoras']]},
  {name:'gegeben c und p',q:'\\(c=10\\) cm, \\(p=3.6\\) cm. Berechne \\(a\\), \\(q\\), \\(b\\) und \\(h\\).',lines:[[R`a^2=c\cdot p=10\cdot3.6=36\;\Rightarrow\;a=6\text{ cm}`,'Kathetensatz'],[R`q=c-p=6.4\text{ cm}`,''],[R`b^2=c\cdot q=10\cdot6.4=64\;\Rightarrow\;b=8\text{ cm}`,'Kathetensatz'],[R`h^2=p\cdot q=3.6\cdot6.4=23.04\;\Rightarrow\;h=4.8\text{ cm}`,'Höhensatz']]},
  {name:'gegeben a und c',q:'\\(a=5\\) cm, \\(c=13\\) cm. Berechne \\(b\\), \\(p\\), \\(q\\) und \\(h\\).',lines:[[R`b^2=c^2-a^2=169-25=144\;\Rightarrow\;b=12\text{ cm}`,'Pythagoras'],[R`a^2=c\cdot p\;\Rightarrow\;p=\dfrac{a^2}{c}=\dfrac{25}{13}\text{ cm}\approx1.92\text{ cm}`,'Kathetensatz nach p auflösen'],[R`q=c-p\approx11.08\text{ cm}`,''],[R`h=\dfrac{a\cdot b}{c}=\dfrac{60}{13}\text{ cm}\approx4.62\text{ cm}`,'aus der Fläche: ab/2 = ch/2']]},
  {name:'gegeben h und p',q:'\\(h=6\\) cm, \\(p=3\\) cm. Berechne \\(q\\), \\(c\\), \\(a\\) und \\(b\\).',lines:[[R`h^2=p\cdot q\;\Rightarrow\;q=\dfrac{h^2}{p}=\dfrac{36}{3}\text{ cm}=12\text{ cm}`,'Höhensatz nach q auflösen'],[R`c=p+q=15\text{ cm}`,''],[R`a^2=c\cdot p=45\;\Rightarrow\;a\approx6.71\text{ cm}`,'Kathetensatz'],[R`b^2=c\cdot q=180\;\Rightarrow\;b\approx13.42\text{ cm}`,'Kathetensatz']]}],{noEq:true});

/* ---------------- 6 Anwendungen ---------------- */
(function(){
  const f=new Fig($('f6'),{w:640,h:300,s:30,ox:70,oy:262,grid:false});const P=(x,y)=>({x,y});let cur=null;
  const EX=[
    {name:'Diagonale im Rechteck 8 cm × 6 cm',draw(){f.poly(rectPts(P(0,0),P(8,6)),{w:2});f.seg(P(0,0),P(8,6),{c:C.rot,w:2.4});f.rmark(P(8,0),PI/2,0.5);lab(f,P(4,-0.4),'8 cm');lab(f,P(8.75,3),'6 cm');lab(f,P(3.6,3.5),'d',C.rot)},
      lines:[[R`d^2=8^2+6^2=64+36=100`,'die Diagonale ist die Hypotenuse'],[R`d=\sqrt{100}\text{ cm}=10\text{ cm}`,'']]},
    {name:'Diagonale im Quadrat, s = 5 cm',draw(){f.poly(rectPts(P(0,0),P(5,5)),{w:2});f.seg(P(0,0),P(5,5),{c:C.rot,w:2.4});f.rmark(P(5,0),PI/2,0.5);lab(f,P(2.5,-0.4),'5 cm');lab(f,P(5.8,2.5),'5 cm');lab(f,P(2.1,2.8),'d',C.rot)},
      lines:[[R`d^2=s^2+s^2=2s^2`,''],[R`d=\sqrt{2s^2}=s\sqrt2`,'teilweise Wurzel ziehen'],[R`d=5\sqrt2\text{ cm}\approx7.07\text{ cm}`,'']]},
    {name:'Höhe im gleichseitigen Dreieck, s = 6 cm',draw(){const h=3*Math.sqrt(3);f.poly([P(0,0),P(6,0),P(3,h)],{w:2});f.seg(P(3,0),P(3,h),{c:C.rot,w:2.4});f.rmark(P(3,0),0,0.45,C.rot);lab(f,P(1.5,-0.4),'3 cm');lab(f,P(5.2,2.9),'6 cm');lab(f,P(3.35,2.2),'h',C.rot)},
      lines:[[R`h^2+3^2=6^2`,'die Höhe halbiert die Grundseite'],[R`h^2=36-9=27`,''],[R`h=\sqrt{27}\text{ cm}=3\sqrt3\text{ cm}\approx5.20\text{ cm}`,''],[R`A=\dfrac{6\cdot3\sqrt3}{2}\text{ cm}^2=9\sqrt3\text{ cm}^2\approx15.59\text{ cm}^2`,'Fläche mit Grundseite und Höhe']]},
    {name:'Gleichschenkliges Dreieck: Basis 10 cm, Schenkel 13 cm',draw(){const k=0.6;f.poly([P(0,0),P(10*k,0),P(5*k,12*k)],{w:2});f.seg(P(5*k,0),P(5*k,12*k),{c:C.rot,w:2.4});f.rmark(P(5*k,0),0,0.45,C.rot);lab(f,P(1.5,-0.4),'5 cm');lab(f,P(5.6,4),'13 cm');lab(f,P(3.35,3),'h',C.rot)},
      lines:[[R`h^2+5^2=13^2`,'halbe Basis, Höhe und Schenkel bilden ein rechtwinkliges Dreieck'],[R`h^2=169-25=144\;\Rightarrow\;h=12\text{ cm}`,''],[R`A=\dfrac{10\cdot12}{2}\text{ cm}^2=60\text{ cm}^2`,'']]},
    {name:'Leiter an der Wand',draw(){f.seg(P(0,0),P(6,0),{w:2});f.seg(P(0,0),P(0,7.6),{w:3});f.seg(P(2.25,0),P(0,7.155),{c:C.or,w:3});f.rmark(P(0,0),0,0.5);lab(f,P(1.1,-0.4),'1.5 m');lab(f,P(2.1,4),'5 m','#a65b12');lab(f,P(-0.5,3.6),'h',C.rot)},
      lines:[[R`\text{Leiter }5\text{ m, Fuss }1.5\text{ m von der Wand. Wie hoch reicht sie?}`,''],[R`h^2+1.5^2=5^2`,'die Leiter ist die Hypotenuse'],[R`h^2=25-2.25=22.75`,''],[R`h=\sqrt{22.75}\text{ m}\approx4.77\text{ m}`,'']]},
    {name:'Abstand der Punkte P(1 | 2) und Q(7 | 10)',draw(){const k=0.7;const A=P(1*k,2*k),B=P(7*k,10*k),Cc=P(7*k,2*k);f.seg(P(0,0),P(8,0),{w:1.3,me:'k'});f.seg(P(0,0),P(0,8),{w:1.3,me:'k'});f.seg(A,Cc,{c:C.blau,w:2,d:'6 4'});f.seg(Cc,B,{c:C.blau,w:2,d:'6 4'});f.seg(A,B,{c:C.rot,w:2.4});f.dot(A);f.dot(B);f.rmark(Cc,PI/2,0.45,C.blau);
        lab(f,P(A.x-0.4,A.y+0.3),'P');lab(f,P(B.x+0.4,B.y),'Q');lab(f,P(2.8,1),'Δx = 6',C.blau);lab(f,P(6,4.2),'Δy = 8',C.blau);lab(f,P(2.4,4.4),'d',C.rot)},
      lines:[[R`\Delta x=7-1=6,\quad\Delta y=10-2=8`,'Katheten parallel zu den Achsen'],[R`d^2=6^2+8^2=100`,''],[R`d=10`,'']]},
    {name:'Raumdiagonale im Quader 12 cm × 4 cm × 3 cm',draw(){const o=P(1.6,1.6),w=12,h=3;f.poly(rectPts(P(0,0),P(w,h)),{w:2});f.poly(rectPts(o,P(w+o.x,h+o.y)),{w:1.2,c:C.grau});for(const q of[P(0,0),P(w,0),P(w,h),P(0,h)])f.seg(q,V.add(q,o),{w:1.2,c:C.grau});
        f.seg(P(0,0),P(w+o.x,o.y),{c:C.blau,w:2,d:'6 4'});f.seg(P(0,0),P(w+o.x,h+o.y),{c:C.rot,w:2.4});lab(f,P(6,-0.4),'12 cm');lab(f,P(13.3,0.5),'4 cm');lab(f,P(14.3,3.2),'3 cm');lab(f,P(8,1.6),'e',C.blau);lab(f,P(6,2.7),'d',C.rot)},
      lines:[[R`e^2=12^2+4^2=160`,'Diagonale e der Grundfläche'],[R`d^2=e^2+3^2=160+9=169`,'e, die Höhe und d bilden wieder ein rechtwinkliges Dreieck'],[R`d=13\text{ cm}`,''],[R`d=\sqrt{12^2+4^2+3^2}\text{ cm}`,'in einem Schritt']]}];
  f.draw=()=>{if(cur)cur.draw()};
  stepper('a6',EX,{noEq:true,onLoad:e=>{cur=e;f.render()}});
})();

/* ---------------- 7 Zusammengesetzte Figuren ---------------- */
(function(){
  const f=new Fig($('f7'),{w:640,h:300,s:30,ox:70,oy:262,grid:false});const P=(x,y)=>({x,y});let cur=null,st=0;
  const EX=[
    {name:'L-Form: zerlegen oder ergänzen',draw(){f.poly([P(0,0),P(8,0),P(8,3),P(4,3),P(4,6),P(0,6)],{w:2,f:C.grh});if(st>=1)f.seg(P(4,0),P(4,3),{c:C.blau,w:1.6,d:'6 4'});if(st>=3)f.poly(rectPts(P(4,3),P(8,6)),{c:C.rot,w:1.6,d:'6 4',f:C.roth,o:0.6});
        lab(f,P(4,-0.4),'8 cm');lab(f,P(-0.8,3),'6 cm');lab(f,P(2,6.4),'4 cm');lab(f,P(8.8,1.5),'3 cm')},
      lines:[[R`A=\,?`,''],[R`A=4\cdot6+4\cdot3`,'zerlegen in zwei Rechtecke',{st:1}],[R`A=24+12=36\text{ cm}^2`,'',{st:1}],[R`A=8\cdot6-4\cdot3=48-12=36\text{ cm}^2`,'oder ergänzen: grosses Rechteck minus Ecke',{st:3}]]},
    {name:'Haus: Rechteck und Dreieck',draw(){f.poly([P(0,0),P(6,0),P(6,4),P(3,8),P(0,4)],{w:2,f:C.grh});f.seg(P(0,4),P(6,4),{c:C.blau,w:1.6,d:'6 4'});if(st>=2){f.seg(P(3,4),P(3,8),{c:C.rot,w:2});f.rmark(P(3,4),0,0.4,C.rot);lab(f,P(3.35,5.6),'h',C.rot)}
        lab(f,P(3,-0.4),'6 cm');lab(f,P(-0.8,2),'4 cm');lab(f,P(5.5,6.4),'5 cm')},
      lines:[[R`A=A_{\text{Rechteck}}+A_{\text{Dreieck}}`,''],[R`A_{\text{Rechteck}}=6\cdot4=24\text{ cm}^2`,'',{st:1}],[R`h^2=5^2-3^2=16\;\Rightarrow\;h=4\text{ cm}`,'Höhe des Dachdreiecks mit Pythagoras',{st:2}],[R`A_{\text{Dreieck}}=\dfrac{6\cdot4}{2}=12\text{ cm}^2`,'',{st:2}],[R`A=24+12=36\text{ cm}^2`,'',{st:2}]]},
    {name:'Fenster: Rechteck mit Halbkreis',draw(){const d=f.arcD(P(2,3),0,PI,2);const[x0,y0]=f.S(P(4,0)),[x1,y1]=f.S(P(0,0));const[x2,y2]=f.S(P(0,3)),[x3,y3]=f.S(P(4,3));f.path(`M${x2},${y2} L${x1},${y1} L${x0},${y0} L${x3},${y3} `+d.replace('M','L')+' Z',{w:2,f:C.grh});f.seg(P(0,3),P(4,3),{c:C.blau,w:1.6,d:'6 4'});
        if(st>=2){f.seg(P(2,3),P(4,3),{c:C.rot,w:2});lab(f,P(3,3.35),'r = 2',C.rot)}lab(f,P(2,-0.4),'4 m');lab(f,P(-0.7,1.5),'3 m')},
      lines:[[R`A=A_{\text{Rechteck}}+A_{\text{Halbkreis}}`,''],[R`A_{\text{Rechteck}}=4\cdot3=12\text{ m}^2`,'',{st:1}],[R`r=4:2=2\text{ m}`,'der Durchmesser ist die Rechteckbreite',{st:2}],[R`A_{\text{Halbkreis}}=\dfrac{\pi\cdot2^2}{2}=2\pi\approx6.28\text{ m}^2`,'',{st:2}],[R`A\approx12+6.28=18.28\text{ m}^2`,'',{st:2}]]},
    {name:'Restfläche: Quadrat minus Kreis',draw(){f.poly(rectPts(P(0,0),P(6,6)),{w:2,f:C.grh});f.circ(P(3,3),3,{w:2,f:'#fff'});if(st>=2){f.seg(P(3,3),P(6,3),{c:C.rot,w:2});lab(f,P(4.5,3.35),'r = 3',C.rot)}lab(f,P(3,-0.4),'6 cm')},
      lines:[[R`A=A_{\text{Quadrat}}-A_{\text{Kreis}}`,'ergänzen: die vier Ecken sind der Rest'],[R`A_{\text{Quadrat}}=6^2=36\text{ cm}^2`,'',{st:1}],[R`A_{\text{Kreis}}=\pi\cdot3^2=9\pi\approx28.27\text{ cm}^2`,'Radius = halbe Quadratseite',{st:2}],[R`A\approx36-28.27=7.73\text{ cm}^2`,'',{st:2}]]},
    {name:'Gleichschenkliges Trapez',draw(){f.poly([P(0,0),P(10,0),P(7,4),P(3,4)],{w:2,f:C.grh});if(st>=1){f.seg(P(3,0),P(3,4),{c:C.rot,w:2});f.rmark(P(3,0),PI/2,0.4,C.rot);lab(f,P(3.35,2),'h',C.rot);lab(f,P(1.5,0.35),'3',C.blau)}
        lab(f,P(5,-0.4),'a = 10 cm');lab(f,P(5,4.4),'c = 4 cm');lab(f,P(9.5,2.2),'5 cm')},
      lines:[[R`A=\dfrac{a+c}{2}\cdot h,\quad h=\,?`,''],[R`(10-4):2=3\text{ cm}`,'Überstand auf jeder Seite',{st:1}],[R`h^2=5^2-3^2=16\;\Rightarrow\;h=4\text{ cm}`,'Pythagoras im Randdreieck',{st:1}],[R`A=\dfrac{10+4}{2}\cdot4=28\text{ cm}^2`,'',{st:1}]]},
    {name:'Kreisring',draw(){f.circ(P(4,4),4,{w:2,f:C.grh});f.circ(P(4,4),2.4,{w:2,f:'#fff'});f.seg(P(4,4),P(8,4),{c:C.rot,w:2});f.seg(P(4,4),P(4,6.4),{c:C.blau,w:2});lab(f,P(6.6,4.35),'R = 5 cm',C.rot);lab(f,P(4.2,5.2),'r = 3 cm',C.blau,{textAnchor:'start'})},
      lines:[[R`A=A_{\text{gross}}-A_{\text{klein}}`,''],[R`A=\pi R^2-\pi r^2=\pi\left(R^2-r^2\right)`,'π ausklammern'],[R`A=\pi\,(25-9)=16\pi\approx50.27\text{ cm}^2`,'']]}];
  f.draw=()=>{if(cur)cur.draw()};
  stepper('z7',EX,{noEq:true,onLoad:e=>{cur=e;st=0;f.render()},onStep:(e,n,L)=>{let s=0;for(let j=0;j<=n;j++){const o=L[j][2]||{};if(o.st)s=Math.max(s,o.st)}st=s;f.render()}});
})();

/* ---------------- Trainer ---------------- */
const TOL=0.006;
runTrainer({
  hyp:{label:'Hypotenuse berechnen',gen(){const a=rnd(2,12),b=rnd(2,12),c=Math.hypot(a,b);return{q:`Rechtwinkliges Dreieck mit den Katheten \\(a=${a}\\) cm und \\(b=${b}\\) cm. Berechne die Hypotenuse \\(c\\).`,ziel:'\\(c=\\)',ph:'cm',check:numCheck(c,TOL),sol:`<p>\\(c^2=${a}^2+${b}^2=${a*a+b*b}\\), also \\(c=\\sqrt{${a*a+b*b}}\\text{ cm}${Number.isInteger(c)?'=':'\\approx'}${r2(c)}\\text{ cm}\\)</p>`}}},
  kat:{label:'Kathete berechnen',gen(){const a=rnd(2,10),c=a+rnd(1,8),b=Math.sqrt(c*c-a*a);return{q:`Rechtwinkliges Dreieck mit der Hypotenuse \\(c=${c}\\) cm und der Kathete \\(a=${a}\\) cm. Berechne \\(b\\).`,ziel:'\\(b=\\)',ph:'cm',check:numCheck(b,TOL),sol:`<p>\\(b^2=${c}^2-${a}^2=${c*c-a*a}\\), also \\(b=\\sqrt{${c*c-a*a}}\\text{ cm}${Number.isInteger(b)?'=':'\\approx'}${r2(b)}\\text{ cm}\\)</p>`}}},
  hs:{label:'Höhensatz',gen(){const p=rnd(2,9),q=rnd(2,12),h=Math.sqrt(p*q);return{q:`Die Hypotenusenabschnitte sind \\(p=${p}\\) cm und \\(q=${q}\\) cm. Berechne die Höhe \\(h\\).`,ziel:'\\(h=\\)',ph:'cm',check:numCheck(h,TOL),sol:`<p>\\(h^2=p\\cdot q=${p*q}\\), also \\(h=\\sqrt{${p*q}}\\text{ cm}${Number.isInteger(h)?'=':'\\approx'}${r2(h)}\\text{ cm}\\)</p>`}}},
  ks:{label:'Kathetensatz',gen(){const c=rnd(6,15),p=rnd(1,c-2),a=Math.sqrt(c*p);return{q:`Hypotenuse \\(c=${c}\\) cm, Hypotenusenabschnitt \\(p=${p}\\) cm (bei der Kathete \\(a\\)). Berechne \\(a\\).`,ziel:'\\(a=\\)',ph:'cm',check:numCheck(a,TOL),sol:`<p>\\(a^2=c\\cdot p=${c*p}\\), also \\(a=\\sqrt{${c*p}}\\text{ cm}${Number.isInteger(a)?'=':'\\approx'}${r2(a)}\\text{ cm}\\)</p>`}}},
  diag:{label:'Diagonale und Höhe',gen(){if(Math.random()<0.5){const a=rnd(3,12),b=rnd(2,9),d=Math.hypot(a,b);return{q:`Ein Rechteck ist ${a} cm lang und ${b} cm breit. Wie lang ist die Diagonale?`,ziel:'\\(d=\\)',ph:'cm',check:numCheck(d,TOL),sol:`<p>\\(d=\\sqrt{${a}^2+${b}^2}=\\sqrt{${a*a+b*b}}\\text{ cm}\\approx${r2(d)}\\text{ cm}\\)</p>`}}
    const s=rnd(2,7)*2,h=s/2*Math.sqrt(3);return{q:`Ein gleichseitiges Dreieck hat die Seitenlänge ${s} cm. Wie lang ist die Höhe?`,ziel:'\\(h=\\)',ph:'cm',check:numCheck(h,TOL),sol:`<p>\\(h^2=${s}^2-${s/2}^2=${s*s-s*s/4}\\), also \\(h=\\sqrt{${s*s-s*s/4}}\\text{ cm}\\approx${r2(h)}\\text{ cm}\\)</p>`}}},
  gs:{label:'Fläche: gleichschenkliges Dreieck',gen(){const [e,h,s]=pick([[3,4,5],[5,12,13],[6,8,10],[8,15,17],[4,3,5],[12,5,13],[8,6,10]]);return{q:`Ein gleichschenkliges Dreieck hat die Basis ${2*e} cm und die Schenkel ${s} cm. Berechne die Fläche.`,ziel:'\\(A=\\)',ph:'cm²',check:numCheck(e*h,TOL),sol:`<p>\\(h^2=${s}^2-${e}^2=${h*h}\\Rightarrow h=${h}\\text{ cm}\\). \\(A=\\dfrac{${2*e}\\cdot${h}}{2}=${e*h}\\text{ cm}^2\\)</p>`}}},
  trap:{label:'Fläche: gleichschenkliges Trapez',gen(){const [e,h,s]=pick([[3,4,5],[5,12,13],[6,8,10],[4,3,5],[8,6,10]]),c=rnd(2,8),a=c+2*e,A=(a+c)/2*h;return{q:`Ein gleichschenkliges Trapez hat die parallelen Seiten \\(a=${a}\\) cm und \\(c=${c}\\) cm, die Schenkel sind ${s} cm lang. Berechne die Fläche.`,ziel:'\\(A=\\)',ph:'cm²',check:numCheck(A,TOL),
    sol:`<p>Überstand: \\((${a}-${c}):2=${e}\\text{ cm}\\). \\(h^2=${s}^2-${e}^2=${h*h}\\Rightarrow h=${h}\\text{ cm}\\).</p><p>\\(A=\\dfrac{${a}+${c}}{2}\\cdot${h}=${A}\\text{ cm}^2\\)</p>`}}},
  komb:{label:'Zusammengesetzte Fläche',gen(){if(Math.random()<0.5){const w=rnd(1,5)*2,h=rnd(2,8),A=w*h+PI*(w/2)**2/2;return{q:`Ein Fenster besteht aus einem Rechteck (Breite ${w} dm, Höhe ${h} dm) und einem aufgesetzten Halbkreis über der ganzen Breite. Berechne die Fläche.`,ziel:'\\(A=\\)',ph:'dm²',check:numCheck(A,TOL),
      sol:`<p>\\(A=${w}\\cdot${h}+\\dfrac{\\pi\\cdot${w/2}^2}{2}=${w*h}+${r2((w/2)**2/2)}\\pi\\approx${r2(A)}\\text{ dm}^2\\)</p>`}}
    const s=rnd(2,6)*2,A=s*s-PI*(s/2)**2;return{q:`Aus einem Quadrat mit der Seite ${s} cm wird der grösstmögliche Kreis ausgeschnitten. Wie gross ist der Rest?`,ziel:'\\(A=\\)',ph:'cm²',check:numCheck(A,TOL),sol:`<p>\\(r=${s/2}\\text{ cm}\\). \\(A=${s}^2-\\pi\\cdot${s/2}^2=${s*s}-${(s/2)**2}\\pi\\approx${r2(A)}\\text{ cm}^2\\)</p>`}}}
});
runQuiz(['33']);
