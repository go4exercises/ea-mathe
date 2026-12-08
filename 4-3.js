"use strict";
/* ======================= 4.3 Geometrie: Ähnlichkeit ======================= */
const r2=x=>nf(x,2),r2m=x=>nfm(x,2);
const ap=x=>Math.abs(x-Math.round(x*100)/100)<1e-9?'=':'\\approx';
const lab=(f,p,t,col,st)=>f.text(p,t,'ann',Object.assign({fontSize:'14px',fill:col||C.ink,fontWeight:'700'},st||{}));
const img=(Z,P,k)=>V.add(Z,V.mul(V.sub(P,Z),k));

/* ---------------- 1 Zentrische Streckung ---------------- */
(function(){
  const f=new Fig($('f1'),{w:640,h:520,s:40,snap:0.5});const P={Z:{x:-6,y:-4},A:{x:-4,y:-3},B:{x:-2,y:-3.5},C:{x:-3,y:-1.5}};let k=2,kk=2,stop=null;
  f.draw=()=>{const Q={};for(const n of['A','B','C']){Q[n]=img(P.Z,P[n],kk);const far=img(P.Z,P[n],Math.max(kk,1)*1.15+0.2),near=img(P.Z,P[n],Math.min(kk,0)*1.15);f.seg(near,far,{c:C.grau,w:1.1,d:'5 4'})}
    f.poly([P.A,P.B,P.C],{c:C.blau,f:C.hell,w:2.2,o:0.9});f.poly([Q.A,Q.B,Q.C],{c:C.or,f:C.orh,w:2.2,o:0.75});
    const G=TRI.S(P.A,P.B,P.C),G2=TRI.S(Q.A,Q.B,Q.C);
    for(const n of['A','B','C']){f.text(V.add(P[n],V.mul(V.norm(V.sub(P[n],G)),0.45)),n,'lbl sm',{fill:C.blau});f.dot(Q[n],3.5,C.or);if(Math.abs(kk-1)>0.05)f.text(V.add(Q[n],V.mul(V.norm(V.sub(Q[n],G2)),0.5)),n+'′','lbl sm',{fill:'#a65b12'})}
    f.dot(P.Z,5,C.rot);f.text({x:P.Z.x-0.35,y:P.Z.y-0.35},'Z','lbl sm',{fill:C.rot});out()};
  function out(){const s=TRI.sides(P.A,P.B,P.C),ar=Math.abs(TRI.area2(P.A,P.B,P.C))/2,a=Math.abs(kk);
    $('r1').innerHTML=`<i>k</i> = ${r2m(kk)}<br>AB = ${r2(s.c)} → A′B′ = ${r2(s.c*a)} &nbsp; BC = ${r2(s.a)} → B′C′ = ${r2(s.a*a)}<br>Fläche ${r2(ar)} → ${r2(ar*kk*kk)} &nbsp; (Faktor <i>k</i>² = ${r2(kk*kk)})`}
  for(const n of['Z','A','B','C'])f.handle(P,n);
  slider('s1k',v=>{if(stop){stop();stop=null}k=kk=v;f.render()});
  $('s1play').addEventListener('click',()=>{if(stop)stop();stop=tween(2200,t=>{kk=1+(k-1)*ease(t);f.render()},()=>{kk=k;stop=null;f.render()})});
  f.render();
})();

/* ---------------- 2 Ähnliche Figuren ---------------- */
stepper('a2',[
  {name:'Ähnlichkeitsfaktor bestimmen',q:'Dreieck 1 hat die Seiten 3 cm, 4 cm, 5 cm. Dreieck 2 hat die Seiten 7.5 cm, 10 cm, 12.5 cm. Sind die Dreiecke ähnlich?',lines:[[R`\dfrac{7.5}{3}=2.5,\quad\dfrac{10}{4}=2.5,\quad\dfrac{12.5}{5}=2.5`,'entsprechende Seiten: kürzeste zu kürzester usw.'],[R`\text{alle drei Verhältnisse gleich}\;\Rightarrow\;\text{ähnlich mit }k=2.5`,'']]},
  {name:'Fehlende Seiten berechnen',q:'Zwei Dreiecke sind ähnlich. Das erste hat die Seiten \\(a=4\\) cm, \\(b=6\\) cm, \\(c=8\\) cm. Im zweiten ist \\(a\'=6\\) cm. Berechne \\(b\'\\) und \\(c\'\\).',lines:[[R`k=\dfrac{a'}{a}=\dfrac64=1.5`,'Faktor aus dem bekannten Seitenpaar'],[R`b'=k\cdot b=1.5\cdot6=9\text{ cm}`,''],[R`c'=k\cdot c=1.5\cdot8=12\text{ cm}`,'']]},
  {name:'Nicht ähnlich',q:'Sind die Rechtecke 4 cm × 6 cm und 6 cm × 8 cm ähnlich?',lines:[[R`\dfrac64=1.5\qquad\dfrac86\approx1.33`,'entsprechende Seiten vergleichen'],[R`1.5\neq1.33\;\Rightarrow\;\text{nicht ähnlich}`,'beide Seiten um 2 cm verlängern ändert die Form'],[R`\text{ähnlich wäre }6\text{ cm}\times9\text{ cm}`,'beide Seiten mal 1.5']]},
  {name:'Fläche bei ähnlichen Figuren',q:'Ein Dreieck hat die Fläche 12 cm². Es wird mit dem Faktor \\(k=1.5\\) vergrössert. Wie gross ist die neue Fläche?',lines:[[R`A'=k^2\cdot A`,'Grundseite und Höhe werden beide mit k multipliziert'],[R`A'=1.5^2\cdot12=2.25\cdot12`,''],[R`A'=27\text{ cm}^2`,'']]},
  {name:'Zwei gleiche Winkel',q:'Dreieck 1 hat die Winkel 50° und 60°, Dreieck 2 die Winkel 60° und 70°. Sind sie ähnlich?',lines:[[R`\text{Dreieck 1: }180^\circ-50^\circ-60^\circ=70^\circ`,'dritten Winkel berechnen'],[R`\text{Dreieck 2: }180^\circ-60^\circ-70^\circ=50^\circ`,''],[R`\text{beide: }50^\circ,\;60^\circ,\;70^\circ\;\Rightarrow\;\text{ähnlich}`,'gleiche Winkel: gleiche Form']]},
  {name:'Massstab',q:'Auf einer Karte im Massstab 1 : 25 000 sind zwei Orte 6.4 cm voneinander entfernt. Wie weit ist es in Wirklichkeit?',lines:[[R`6.4\text{ cm}\cdot25\,000=160\,000\text{ cm}`,'Kartenlänge mal Massstabszahl'],[R`160\,000\text{ cm}=1600\text{ m}=1.6\text{ km}`,'umrechnen']]}],{noEq:true});

/* ---------------- 3 Strahlensatz-Figur ---------------- */
(function(){
  const f=new Fig($('f3'),{w:640,h:520,s:40,snap:0.5,grid:false});const Z={x:-2,y:-1.5};const P={A:{x:1,y:-1.5},B:{x:0.5,y:1}};let t=1.8;
  const ok=p=>V.dist(p,Z)>0.8;
  f.draw=()=>{const A=P.A,B=P.B,A2=img(Z,A,t),B2=img(Z,B,t);
    f.line(Z,V.sub(A,Z),{c:C.ink,w:1.6});f.line(Z,V.sub(B,Z),{c:C.ink,w:1.6});
    if(V.dist(A,B)>0.01){f.line(A,V.sub(B,A),{c:C.blau,w:1.2,o:0.45});f.line(A2,V.sub(B,A),{c:C.or,w:1.2,o:0.45})}
    f.seg(A,B,{c:C.blau,w:3});f.seg(A2,B2,{c:C.or,w:3});
    for(const [p,n,c] of [[A2,'A′','#a65b12'],[B2,'B′','#a65b12']]){f.dot(p,4.5,C.or);f.text(V.add(p,V.mul(V.norm(V.sub(p,Z)),0.5)),n,'lbl sm',{fill:c})}
    f.text(V.add(A,{x:0.1,y:-0.45}),'A','lbl sm',{fill:C.blau});f.text(V.add(B,{x:-0.4,y:0.35}),'B','lbl sm',{fill:C.blau});
    f.dot(Z,5,C.rot);f.text({x:Z.x-0.4,y:Z.y-0.4},'Z','lbl sm',{fill:C.rot});out()};
  function out(){const A=P.A,B=P.B,a=Math.abs(t),za=V.dist(Z,A),zb=V.dist(Z,B),ab=V.dist(A,B);if(a<0.03){$('r3').innerHTML='Die zweite Parallele geht durch Z.';return}
    $('r3').innerHTML=`ZA = ${r2(za)}, ZA′ = ${r2(za*a)} &nbsp; ZB = ${r2(zb)}, ZB′ = ${r2(zb*a)}<br>AB = ${r2(ab)}, A′B′ = ${r2(ab*a)}<br>1. Satz: ${frH(r2(za*a),r2(za))} = ${r2(a)} und ${frH(r2(zb*a),r2(zb))} = ${r2(a)}<br>2. Satz: ${frH(r2(ab*a),r2(ab))} = ${r2(a)}${t<0?'<br><span class="hint" style="margin:0">X-Figur: Die Parallelen liegen auf verschiedenen Seiten von Z.</span>':''}`}
  f.handle(P,'A',{check:ok});f.handle(P,'B',{check:ok});slider('t3t',v=>{t=v;f.render()});f.render();
})();

/* ---------------- 4 Rechnen mit den Strahlensätzen ---------------- */
(function(){
  const f=new Fig($('f4'),{w:640,h:250,s:30,ox:60,oy:215,grid:false});let E=null;const d=V.dir(35/DEG);
  const EX=[
    {name:'1. Strahlensatz: Abschnitt gesucht',a:4,a2:6,b:5,L:{za:'4',aa:'2',zb:'5',bb:'x'},lines:[[R`\overline{ZA}=4,\;\overline{AA'}=2,\;\overline{ZB}=5,\;\overline{BB'}=x`],[R`\overline{ZA'}=4+2=6`,'ganze Strecke von Z aus'],[R`\dfrac{5+x}{5}=\dfrac{6}{4}`,'1. Strahlensatz'],[R`5+x=\dfrac{6\cdot5}{4}=7.5`,'mal 5'],[R`x=2.5`,'']]},
    {name:'2. Strahlensatz: Parallelstrecke gesucht',a:3,a2:7.5,b:3.2,L:{za:'3',za2:'7.5',ab:'2',a2b2:'x'},lines:[[R`\overline{ZA}=3,\;\overline{ZA'}=7.5,\;\overline{AB}=2,\;\overline{A'B'}=x`],[R`\dfrac{x}{2}=\dfrac{7.5}{3}`,'2. Strahlensatz, gesuchte Strecke im Zähler'],[R`x=\dfrac{7.5\cdot2}{3}=5`,'mal 2']]},
    {name:'Achtung Falle: Teilstrecke gegeben',a:4,a2:10,b:4,L:{za:'4',aa:'6',ab:'3',a2b2:'x'},lines:[[R`\overline{ZA}=4,\;\overline{AA'}=6,\;\overline{AB}=3,\;\overline{A'B'}=x`],[R`\overline{ZA'}=4+6=10`,'zuerst die ganze Strecke von Z aus berechnen'],[R`\dfrac{x}{3}=\dfrac{10}{4}`,'2. Strahlensatz'],[R`x=7.5`,''],[R`{\color{#c0463f}{\text{falsch wäre: }\dfrac{x}{3}=\dfrac{6}{4}}}`,'die Teilstrecke AA′ gehört nicht in den 2. Strahlensatz']]},
    {name:'X-Figur',a:2,a2:-5,b:2.4,zx:6,L:{za:'2',za2:'5',ab:'3',a2b2:'x'},lines:[[R`\overline{ZA}=2,\;\overline{ZA'}=5,\;\overline{AB}=3,\;\overline{A'B'}=x`],[R`\dfrac{x}{3}=\dfrac{5}{2}`,'2. Strahlensatz gilt auch bei sich kreuzenden Geraden'],[R`x=7.5`,'']]},
    {name:'Strecke auf dem Strahl gesucht',a:6,a2:10,b:5,L:{za:'x',aa:'4',ab:'3',a2b2:'5'},lines:[[R`\overline{ZA}=x,\;\overline{AA'}=4,\;\overline{AB}=3,\;\overline{A'B'}=5`],[R`\dfrac{x+4}{x}=\dfrac{5}{3}`,'2. Strahlensatz'],[R`3(x+4)=5x`,'übers Kreuz multiplizieren'],[R`3x+12=5x\;\Rightarrow\;x=6`,'']]}];
  f.draw=()=>{if(!E)return;const Z={x:E.zx||0,y:E.zx?2.2:0},k=E.a2/E.a,A=V.add(Z,{x:E.a,y:0}),A2=V.add(Z,{x:E.a2,y:0}),B=V.add(Z,V.mul(d,E.b)),B2=V.add(Z,V.mul(d,E.b*k)),L=E.L;
    const e1=k<0?V.add(Z,{x:E.a2-1,y:0}):Z,e2=k<0?V.add(Z,V.mul(d,E.b*k*1.15)):Z;
    f.seg(e1,V.add(Z,{x:Math.max(E.a,E.a2)+1.2,y:0}),{w:1.6});f.seg(e2,V.add(Z,V.mul(d,Math.max(E.b,E.b*k)*1.12+0.6)),{w:1.6});
    f.seg(A,B,{c:C.blau,w:3});f.seg(A2,B2,{c:C.or,w:3});f.dot(Z,4.5,C.rot);
    lab(f,V.add(Z,{x:k<0?0:-0.4,y:k<0?0.45:-0.1}),'Z',C.rot);lab(f,V.add(A,{x:0.1,y:-0.4}),'A',C.blau);lab(f,V.add(B,{x:-0.2,y:0.45}),'B',C.blau);lab(f,V.add(A2,{x:0.1,y:k<0?0.4:-0.4}),'A′','#a65b12');lab(f,V.add(B2,{x:-0.2,y:k<0?-0.45:0.45}),'B′','#a65b12');
    const T=(p,t,c)=>{if(t)f.text(p,t,'lbl sm',{fill:t==='x'?C.rot:c||C.ink,fontWeight:t==='x'?'700':'400',fontStyle:t==='x'?'italic':'normal'})};
    T(V.add(V.mid(Z,A),{x:0,y:k<0?0.4:-0.42}),L.za);T(V.add(V.mid(A,A2),{x:0,y:-0.42}),L.aa);T(V.add(V.mid(Z,A2),{x:0,y:k<0?-0.42:-1}),L.za2);
    const n=V.perp(d);T(V.add(V.mid(Z,B),V.mul(n,0.42)),L.zb);T(V.add(V.mid(B,B2),V.mul(n,0.42)),L.bb);
    T(V.add(V.mid(A,B),{x:0.4,y:0}),L.ab,C.blau);T(V.add(V.mid(A2,B2),{x:k<0?-0.4:0.4,y:0}),L.a2b2,'#a65b12')};
  stepper('r4',EX,{noEq:true,onLoad:e=>{E=e;f.render()}});
})();

/* ---------------- 5 Anwendungen ---------------- */
(function(){
  const f=new Fig($('f5'),{w:640,h:300,s:26,ox:50,oy:270,grid:false});const P=(x,y)=>({x,y});let E=null;
  const EX=[
    {name:'Baumhöhe aus dem Schatten',q:'Ein 1.5 m langer Stab wirft einen 2 m langen Schatten. Zur gleichen Zeit ist der Schatten eines Baums 12 m lang. Wie hoch ist der Baum?',
      draw(){f.seg(P(-0.5,0),P(13,0),{w:1.6});f.seg(P(0,0),P(12,9),{c:C.or,w:1.4,d:'6 4'});f.seg(P(2,0),P(2,1.5),{c:C.blau,w:3});f.seg(P(12,0),P(12,9),{c:C.gr,w:4});f.circ(P(12,8.2),1.3,{c:C.gr,f:C.grh,w:1.5,o:0.8});
        f.rmark(P(2,0),PI/2,0.35);f.rmark(P(12,0),PI/2,0.45);lab(f,P(1,-0.5),'2 m');lab(f,P(7.6,-0.5),'ganzer Schatten des Baums: 12 m');lab(f,P(2.9,0.75),'1.5 m',C.blau);lab(f,P(12.6,4),'h',C.rot,{fontSize:'17px'})},
      lines:[[R`\dfrac{h}{12}=\dfrac{1.5}{2}`,'Höhe zu Schatten ist bei beiden gleich'],[R`h=\dfrac{1.5\cdot12}{2}`,'mal 12'],[R`h=9\text{ m}`,'']]},
    {name:'Flussbreite',q:'Am anderen Ufer steht ein Baum T, genau gegenüber von P. Man geht dem Ufer entlang 30 m bis zum Pfahl Z, dann 12 m weiter bis R, und von dort rechtwinklig 16 m vom Fluss weg bis S. Von S aus liegen Z und T auf einer Linie. Wie breit ist der Fluss?',
      draw(){f.poly(rectPts(P(-1.5,3),P(20,9.15)),{c:'none',f:'#dcecf6',w:0});f.seg(P(-1.5,3),P(20,3),{w:1.6});f.seg(P(-1.5,9.15),P(20,9.15),{w:1.6});const T=P(1,9.15),Pp=P(1,3),Z=P(5.62,3),Rr=P(7.46,3),S=P(7.46,0.54);
        f.seg(T,S,{c:C.or,w:1.6,d:'6 4'});f.seg(T,Pp,{c:C.rot,w:2.6});f.seg(Rr,S,{c:C.blau,w:2.6});f.rmark(Pp,0,0.4);f.rmark(Rr,PI,0.4);for(const [p,n,dx,dy] of [[T,'T',0,0.45],[Pp,'P',-0.5,-0.4],[Z,'Z',0,0.5],[Rr,'R',0.5,0.45],[S,'S',0.5,-0.2]]){f.dot(p,4);lab(f,P(p.x+dx,p.y+dy),n)}
        lab(f,P(3.3,2.55),'30 m');lab(f,P(6.5,2.55),'12 m');lab(f,P(8.6,1.7),'16 m',C.blau);lab(f,P(0.45,6),'x',C.rot,{fontSize:'17px'});lab(f,P(13,6),'Fluss','#6b9cc0')},
      lines:[[R`\triangle ZPT\sim\triangle ZRS`,'X-Figur mit Z: PT und RS sind parallel (beide senkrecht zum Ufer)'],[R`\dfrac{x}{16}=\dfrac{30}{12}`,'2. Strahlensatz'],[R`x=\dfrac{30\cdot16}{12}=40\text{ m}`,'']]},
    {name:'Daumenpeilung',q:'Mit ausgestrecktem Arm (60 cm) deckt der 2 cm breite Daumen genau ein 8 m breites Haus ab. Wie weit ist das Haus entfernt?',
      draw(){const A=P(0,4);f.seg(A,P(18,7),{c:C.or,w:1.4,d:'6 4'});f.seg(A,P(18,1),{c:C.or,w:1.4,d:'6 4'});f.seg(P(4,3.33),P(4,4.67),{c:C.blau,w:4});f.seg(P(18,1),P(18,7),{c:C.gr,w:5});f.dot(A,5,C.ink);
        lab(f,P(0,4.7),'Auge');lab(f,P(4,5.2),'2 cm',C.blau);lab(f,P(2,3.1),'60 cm');lab(f,P(19.3,4),'8 m',C.gr);lab(f,P(10,0.4),'x',C.rot,{fontSize:'17px'});f.seg(P(0,1),P(18,1),{c:C.rot,w:1.2,d:'3 3'})},
      lines:[[R`2\text{ cm}=0.02\text{ m},\quad60\text{ cm}=0.6\text{ m}`,'gleiche Einheiten'],[R`\dfrac{x}{0.6}=\dfrac{8}{0.02}`,'2. Strahlensatz: Abstände verhalten sich wie die Breiten'],[R`x=0.6\cdot400=240\text{ m}`,'']]},
    {name:'Stütze unter dem Dach',q:'Ein Dach ist am First 4 m hoch, die halbe Hausbreite beträgt 5 m. 2 m vom Dachrand entfernt soll eine senkrechte Stütze eingebaut werden. Wie lang wird sie?',
      draw(){const k=1.9;f.poly([P(0,0),P(5*k,0),P(5*k,4*k)],{w:2,f:'#f2f7fb'});f.seg(P(2*k,0),P(2*k,1.6*k),{c:C.rot,w:3});f.rmark(P(2*k,0),PI/2,0.35);f.rmark(P(5*k,0),PI/2,0.45);
        lab(f,P(1.9,-0.5),'2 m');lab(f,P(4.75,-1.3),'5 m');lab(f,P(10.4,3.8),'4 m');lab(f,P(4.4,1.3),'x',C.rot,{fontSize:'17px'});f.seg(P(0,-0.95),P(5*k,-0.95),{c:C.grau,w:1.2})},
      lines:[[R`\dfrac{x}{4}=\dfrac{2}{5}`,'2. Strahlensatz, Z ist der Dachrand'],[R`x=\dfrac{2\cdot4}{5}=1.6\text{ m}`,'']]},
    {name:'Karte: Länge und Fläche',q:'Auf einer Wanderkarte 1 : 50 000 ist ein Weg 3.6 cm lang und ein See 2 cm² gross. Wie lang ist der Weg, wie gross der See in Wirklichkeit?',
      draw(){f.text(P(9,5),'1 : 50 000','ann',{fontSize:'34px',fill:'#c3cfd8'});lab(f,P(9,2.6),'1 cm auf der Karte = 500 m in der Natur',C.grau)},
      lines:[[R`3.6\text{ cm}\cdot50\,000=180\,000\text{ cm}=1.8\text{ km}`,'Längen: mal Massstabszahl'],[R`1\text{ cm}\;\widehat{=}\;0.5\text{ km}\;\Rightarrow\;1\text{ cm}^2\;\widehat{=}\;0.25\text{ km}^2`,'Flächen: mal Quadrat der Massstabszahl'],[R`2\text{ cm}^2\;\widehat{=}\;2\cdot0.25\text{ km}^2=0.5\text{ km}^2`,'']]}];
  f.draw=()=>{if(E)E.draw()};
  stepper('w5',EX,{noEq:true,onLoad:e=>{E=e;f.render()}});
})();

/* ---------------- Trainer ---------------- */
const TOL=0.006;
runTrainer({
  faktor:{label:'Ähnlichkeitsfaktor',gen(){const a=rnd(2,8),k=pick([1.5,2,2.5,3,0.5,1.25,4]);return{q:`Eine Seite der Originalfigur ist ${a} cm lang, die entsprechende Seite der Bildfigur ${r2(a*k)} cm. Wie gross ist der Streckfaktor \\(k\\)?`,ziel:'\\(k=\\)',ph:'z. B. 1.5',check:numCheck(k,TOL),sol:`<p>\\(k=\\dfrac{\\text{Bildstrecke}}{\\text{Originalstrecke}}=\\dfrac{${r2(a*k)}}{${a}}=${r2(k)}\\)</p>`}}},
  seite:{label:'Fehlende Seite in ähnlichen Dreiecken',gen(){const a=rnd(2,6),b=a+rnd(1,5),k=pick([1.5,2,2.5,3,0.5]);return{q:`Zwei Dreiecke sind ähnlich. Im ersten ist \\(a=${a}\\) cm und \\(b=${b}\\) cm, im zweiten ist \\(a'=${r2(a*k)}\\) cm. Berechne \\(b'\\).`,ziel:"\\(b'=\\)",ph:'cm',check:numCheck(b*k,TOL),sol:`<p>\\(k=\\dfrac{${r2(a*k)}}{${a}}=${r2(k)}\\), also \\(b'=${r2(k)}\\cdot${b}=${r2(b*k)}\\text{ cm}\\)</p>`}}},
  flaeche:{label:'Fläche bei Vergrösserung',gen(){const A=rnd(4,20),k=pick([2,3,1.5,0.5,4]);return{q:`Eine Figur mit der Fläche ${A} cm² wird mit dem Faktor \\(k=${k}\\) zentrisch gestreckt. Wie gross ist die Fläche der Bildfigur?`,ziel:"\\(A'=\\)",ph:'cm²',check:numCheck(A*k*k,TOL),sol:`<p>\\(A'=k^2\\cdot A=${r2(k*k)}\\cdot${A}=${r2(A*k*k)}\\text{ cm}^2\\)</p>`}}},
  s1:{label:'1. Strahlensatz',gen(){const za=rnd(2,6),k=pick([1.5,2,2.5,3]),zb=rnd(2,7);return{q:`Zwei Strahlen von \\(Z\\) werden von zwei Parallelen geschnitten. \\(\\overline{ZA}=${za}\\) cm, \\(\\overline{ZA'}=${r2(za*k)}\\) cm, \\(\\overline{ZB}=${zb}\\) cm. Berechne \\(\\overline{ZB'}\\).`,ziel:"\\(\\overline{ZB'}=\\)",ph:'cm',check:numCheck(zb*k,TOL),sol:`<p>\\(\\dfrac{x}{${zb}}=\\dfrac{${r2(za*k)}}{${za}}\\Rightarrow x=\\dfrac{${r2(za*k)}\\cdot${zb}}{${za}}=${r2(zb*k)}\\text{ cm}\\)</p>`}}},
  s2:{label:'2. Strahlensatz (mit Teilstrecke)',gen(){const za=rnd(2,6),aa=rnd(1,6),ab=rnd(2,6),x=ab*(za+aa)/za;return{q:`Zwei Strahlen von \\(Z\\) werden von zwei Parallelen geschnitten. \\(\\overline{ZA}=${za}\\) cm, \\(\\overline{AA'}=${aa}\\) cm, \\(\\overline{AB}=${ab}\\) cm. Berechne die Parallelstrecke \\(\\overline{A'B'}\\).`,ziel:"\\(\\overline{A'B'}=\\)",ph:'cm',check:numCheck(x,TOL),sol:`<p>Zuerst \\(\\overline{ZA'}=${za}+${aa}=${za+aa}\\text{ cm}\\). Dann \\(\\dfrac{x}{${ab}}=\\dfrac{${za+aa}}{${za}}\\Rightarrow x${ap(x)}${r2(x)}\\text{ cm}\\)</p>`}}},
  schatten:{label:'Höhe aus dem Schatten',gen(){const st=pick([1,1.2,1.5,2]),ss=pick([0.8,1,1.5,2,2.5]),bs=rnd(6,20);const h=st*bs/ss;return{q:`Ein ${st} m langer Stab wirft einen ${ss} m langen Schatten. Zur gleichen Zeit ist der Schatten eines Turms ${bs} m lang. Wie hoch ist der Turm?`,ziel:'\\(h=\\)',ph:'m',check:numCheck(h,TOL),sol:`<p>\\(\\dfrac{h}{${bs}}=\\dfrac{${st}}{${ss}}\\Rightarrow h=\\dfrac{${st}\\cdot${bs}}{${ss}}${ap(h)}${r2(h)}\\text{ m}\\)</p>`}}},
  mass:{label:'Massstab',gen(){const M=pick([10000,25000,50000,100000]),cm=pick([1.2,2.4,3.5,4.8,6,7.5]);const km=cm*M/100000;return{q:`Auf einer Karte im Massstab 1 : ${sep(M)} misst eine Strecke ${cm} cm. Wie lang ist sie in Wirklichkeit (in km)?`,ziel:'Länge:',ph:'km',check:numCheck(km,TOL),sol:`<p>\\(${cm}\\text{ cm}\\cdot${sep(M).replace(/′/g,'\\\\,')}=${sep(Math.round(cm*M)).replace(/′/g,'\\\\,')}\\text{ cm}=${r2(cm*M/100)}\\text{ m}=${r2(km)}\\text{ km}\\)</p>`}}}
});
runQuiz(['43']);
