"use strict";
/* ======================= 4.4 Geometrie: Körperberechnungen ======================= */
const r2=x=>nf(x,2);
const ap=x=>Math.abs(x-Math.round(x*100)/100)<1e-9?'=':'\\approx';
const lab=(f,p,t,col,st)=>f.text(p,t,'ann',Object.assign({fontSize:'14px',fill:col||C.ink,fontWeight:'700'},st||{}));
/* Schrägbild: y zeigt nach hinten (verkürzt), z nach oben */
const pr=(x,y,z)=>({x:x+0.38*y,y:z+0.32*y});
const HID={c:C.grau,w:1.3,d:'5 4'};
/* Ellipse (ganz, vordere oder hintere Hälfte) */
function ell(f,c,rx,ry,o,part='full'){const[cx,cy]=f.S(c),RX=rx*f.s,RY=ry*f.s;const h=sw=>`M${cx-RX},${cy} A${RX},${RY} 0 0 ${sw} ${cx+RX},${cy}`;
  return f.path(part==='front'?h(0):part==='back'?h(1):h(0)+' '+`A${RX},${RY} 0 0 0 ${cx-RX},${cy}`,o)}

/* ---------------- 1 Quader ---------------- */
(function(){
  const f=new Fig($('f1'),{w:640,h:420,s:44,ox:80,oy:385,grid:false});const D={a:6,b:4,c:3};
  f.draw=()=>{const {a,b,c}=D;const P=(x,y,z)=>pr(x*a,y*b,z*c);
    f.poly([P(0,0,0),P(1,0,0),P(1,0,1),P(0,0,1)],{c:C.ink,f:C.hell,w:2});f.poly([P(0,0,1),P(1,0,1),P(1,1,1),P(0,1,1)],{c:C.ink,f:'#dcecf6',w:2});f.poly([P(1,0,0),P(1,1,0),P(1,1,1),P(1,0,1)],{c:C.ink,f:'#a9cde3',w:2});
    for(const q of[P(0,0,0),P(1,1,0),P(0,1,1)])f.seg(P(0,1,0),q,HID);
    f.seg(P(0,0,0),P(1,1,0),{c:C.rot,w:1.3,d:'3 3'});f.seg(P(0,0,0),P(1,1,1),{c:C.rot,w:2.2});
    lab(f,{x:a/2,y:-0.4},`a = ${nf(a)}`,C.blau);const m=P(1,0.5,0);lab(f,{x:m.x+0.3,y:m.y-0.3},`b = ${nf(b)}`,'#a65b12',{textAnchor:'start'});const k=P(1,1,0.5);lab(f,{x:k.x+0.25,y:k.y},`c = ${nf(c)}`,C.gr,{textAnchor:'start'});
    const dm=P(0.5,0.5,0.5);lab(f,{x:dm.x-0.1,y:dm.y+0.4},'d',C.rot)};
  function upd(){f.render();const {a,b,c}=D;$('r1').innerHTML=`\\(V=${nf(a)}\\cdot${nf(b)}\\cdot${nf(c)}${ap(a*b*c)}${r2(a*b*c)}\\text{ cm}^3\\)<br>\\(O=2\\,(${r2(a*b)}+${r2(a*c)}+${r2(b*c)})=${r2(2*(a*b+a*c+b*c))}\\text{ cm}^2\\)<br>\\(d=\\sqrt{${r2(a*a)}+${r2(b*b)}+${r2(c*c)}}${ap(Math.hypot(a,b,c))}${r2(Math.hypot(a,b,c))}\\text{ cm}\\)`;typesetEl($('r1'))}
  for(const k of['a','b','c'])slider('q1'+k,v=>{D[k]=v;upd()});
  $('q1w').addEventListener('click',()=>{D.a=D.b=D.c=4;for(const k of['a','b','c'])$('q1'+k).value=4;upd()});upd();
})();

/* ---------------- 2 Prisma, Zylinder ---------------- */
(function(){
  const f=new Fig($('f2'),{w:640,h:420,s:38,ox:110,oy:372,grid:false});const D={a:4,b:3,h:6};let mode='dp';
  f.draw=()=>{const {a,b,h}=D;
    if(mode==='dp'){const T=[[0,0],[a,0],[0,b]],F=T.map(([x,z])=>pr(x,0,z)),B=T.map(([x,z])=>pr(x,h,z));
      f.seg(F[0],B[0],HID);f.seg(B[0],B[1],HID);f.seg(B[0],B[2],HID);
      f.poly([F[1],B[1],B[2],F[2]],{c:C.ink,f:'#dcecf6',w:2,o:0.9});f.poly(F,{c:C.ink,f:C.orh,w:2,o:0.92});f.rmark(F[0],0,0.4);
      lab(f,{x:a/3,y:b/3},'G','#a65b12',{fontSize:'17px'});lab(f,{x:a/2,y:-0.4},`a = ${nf(a)}`);lab(f,{x:-0.3,y:b/2},`b = ${nf(b)}`,C.ink,{textAnchor:'end'});const m=V.mid(F[1],B[1]);lab(f,{x:m.x+0.3,y:m.y-0.3},`h = ${nf(h)}`,C.gr,{textAnchor:'start'})}
    else{const r=a,c0={x:6,y:0.3},c1={x:6,y:0.3+h},ry=0.3*r;
      f.poly([{x:c0.x-r,y:c0.y},{x:c0.x+r,y:c0.y},{x:c1.x+r,y:c1.y},{x:c1.x-r,y:c1.y}],{c:'none',f:'#dcecf6',w:0});ell(f,c0,r,ry,{c:'none',f:'#dcecf6',w:0});
      ell(f,c0,r,ry,HID,'back');ell(f,c0,r,ry,{c:C.ink,w:2},'front');f.seg({x:c0.x-r,y:c0.y},{x:c1.x-r,y:c1.y},{w:2});f.seg({x:c0.x+r,y:c0.y},{x:c1.x+r,y:c1.y},{w:2});
      ell(f,c1,r,ry,{c:C.ink,f:C.orh,w:2});f.seg(c1,{x:c1.x+r,y:c1.y},{c:C.rot,w:2});f.dot(c1,3);lab(f,{x:c1.x+r/2,y:c1.y+0.3},`r = ${nf(r)}`,C.rot);lab(f,{x:c1.x-r/2,y:c1.y-0.1},'G','#a65b12',{fontSize:'17px'});
      lab(f,{x:c0.x+r+0.3,y:c0.y+h/2},`h = ${nf(h)}`,C.gr,{textAnchor:'start'})}};
  function upd(){f.render();const {a,b,h}=D;let t;
    if(mode==='dp'){const c=Math.hypot(a,b),G=a*b/2,u=a+b+c,M=u*h;t=`\\(G=\\dfrac{${nf(a)}\\cdot${nf(b)}}{2}${ap(G)}${r2(G)}\\text{ cm}^2\\), &nbsp; \\(V=G\\cdot h=${r2(G)}\\cdot${nf(h)}${ap(G*h)}${r2(G*h)}\\text{ cm}^3\\)<br>Hypotenuse \\(\\sqrt{${r2(a*a)}+${r2(b*b)}}${ap(c)}${r2(c)}\\), &nbsp; \\(u${ap(u)}${r2(u)}\\text{ cm}\\)<br>\\(M=u\\cdot h${ap(M)}${r2(M)}\\text{ cm}^2\\), &nbsp; \\(O=2G+M${ap(2*G+M)}${r2(2*G+M)}\\text{ cm}^2\\)`}
    else{const r=a,G=PI*r*r,M=2*PI*r*h;t=`\\(G=\\pi\\cdot${nf(r)}^2${ap(G)}${r2(G)}\\text{ cm}^2\\), &nbsp; \\(V=G\\cdot h${ap(G*h)}${r2(G*h)}\\text{ cm}^3\\)<br>\\(M=2\\pi\\cdot${nf(r)}\\cdot${nf(h)}${ap(M)}${r2(M)}\\text{ cm}^2\\)<br>\\(O=2G+M${ap(2*G+M)}${r2(2*G+M)}\\text{ cm}^2\\)`}
    $('r2').innerHTML=t;typesetEl($('r2'))}
  btnGroup('#f2 [data-k]','k',v=>{mode=v;$('l2b').style.display=v==='dp'?'':'none';$('t2a').innerHTML=v==='dp'?'Kathete \\(a\\)':'Radius \\(r\\)';typesetEl($('t2a'));if(v==='zy'&&D.a>4){D.a=4;$('p2a').value=4}upd()});
  for(const k of['a','b','h'])slider('p2'+k,v=>{if(mode==='zy'&&k==='a'&&v>4.5){v=4.5;$('p2a').value=4.5}D[k]=v;upd()});upd();
})();

/* ---------------- 3 Pyramide, Kegel ---------------- */
(function(){
  const f=new Fig($('f3'),{w:640,h:420,s:34,ox:40,oy:380,grid:false});const D={a:6,h:4};let mode='py',fill=0,busy=false;
  f.draw=()=>{const {a,h}=D;
    if(mode==='py'){const B=[pr(0,0,0),pr(a,0,0),pr(a,a,0),pr(0,a,0)],S=pr(a/2,a/2,h),M=pr(a/2,a/2,0),F=pr(a/2,0,0);
      f.seg(B[3],B[0],HID);f.seg(B[3],B[2],HID);f.seg(B[3],S,HID);f.poly([B[0],B[1],S],{c:C.ink,f:C.hell,w:2,o:0.85});f.poly([B[1],B[2],S],{c:C.ink,f:'#a9cde3',w:2,o:0.85});
      f.seg(M,S,{c:C.rot,w:2.2});f.seg(M,F,{c:C.grau,w:1.4,d:'4 3'});f.seg(F,S,{c:C.gr,w:2.2});f.dot(M,3);
      lab(f,{x:M.x+0.3,y:M.y+h*0.45},'h',C.rot,{textAnchor:'start'});lab(f,{x:F.x-0.3,y:F.y+h*0.4},'hₛ',C.gr,{textAnchor:'end'});lab(f,{x:a/2,y:-0.45},`a = ${nf(a)}`)}
    else{const r=a/2,c0={x:4.6,y:0.9},S={x:4.6,y:0.9+h},ry=0.3*r;
      f.poly([{x:c0.x-r,y:c0.y},{x:c0.x+r,y:c0.y},S],{c:'none',f:C.hell,w:0,o:0.85});ell(f,c0,r,ry,{c:'none',f:C.hell,w:0,o:0.85});ell(f,c0,r,ry,HID,'back');ell(f,c0,r,ry,{c:C.ink,w:2},'front');
      f.seg({x:c0.x-r,y:c0.y},S,{w:2});f.seg({x:c0.x+r,y:c0.y},S,{c:C.gr,w:2.4});f.seg(c0,S,{c:C.rot,w:2.2});f.seg(c0,{x:c0.x+r,y:c0.y},{c:C.blau,w:2});f.dot(c0,3);
      lab(f,{x:c0.x-0.3,y:c0.y+h*0.45},'h',C.rot,{textAnchor:'end'});lab(f,{x:c0.x+r/2+0.45,y:c0.y+h/2+0.2},'s',C.gr,{textAnchor:'start'});lab(f,{x:c0.x+r/2,y:c0.y-0.35},`r = ${nf(r)}`,C.blau)}
    /* Vergleichsgefäss */
    const x0=13.4,x1=16.6,y0=0.9,H=6;f.poly(rectPts({x:x0,y:y0},{x:x1,y:y0+H*fill/3}),{c:'none',f:'#9cc8e6',w:0});f.path(`M${f.S({x:x0,y:y0+H}).join(',')} L${f.S({x:x0,y:y0}).join(',')} L${f.S({x:x1,y:y0}).join(',')} L${f.S({x:x1,y:y0+H}).join(',')}`,{w:2.2});
    for(const k of[1,2])f.seg({x:x0,y:y0+H*k/3},{x:x0+0.35,y:y0+H*k/3},{w:1.3});
    lab(f,{x:15,y:y0+H+0.9},mode==='py'?'Prisma':'Zylinder');lab(f,{x:15,y:y0+H+0.35},'gleiches G und h',C.grau,{fontSize:'12px'});lab(f,{x:15,y:0.35},`${Math.round(fill)} von 3 Füllungen`,C.blau,{fontSize:'13px'})};
  function upd(){f.render();const {a,h}=D;let t;
    if(mode==='py'){const hs=Math.hypot(h,a/2),M=2*a*hs;t=`\\(V=\\dfrac13\\cdot${nf(a)}^2\\cdot${nf(h)}${ap(a*a*h/3)}${r2(a*a*h/3)}\\text{ cm}^3\\)<br>\\(h_s=\\sqrt{${nf(h)}^2+${nf(a/2)}^2}${ap(hs)}${r2(hs)}\\text{ cm}\\)<br>\\(M=2\\cdot${nf(a)}\\cdot${r2(hs)}${ap(M)}${r2(M)}\\text{ cm}^2\\), &nbsp; \\(O=${r2(a*a)}+${r2(M)}${ap(a*a+M)}${r2(a*a+M)}\\text{ cm}^2\\)`}
    else{const r=a/2,s=Math.hypot(h,r),M=PI*r*s;t=`\\(V=\\dfrac13\\pi\\cdot${nf(r)}^2\\cdot${nf(h)}${ap(PI*r*r*h/3)}${r2(PI*r*r*h/3)}\\text{ cm}^3\\)<br>\\(s=\\sqrt{${nf(h)}^2+${nf(r)}^2}${ap(s)}${r2(s)}\\text{ cm}\\)<br>\\(M=\\pi\\cdot${nf(r)}\\cdot${r2(s)}${ap(M)}${r2(M)}\\text{ cm}^2\\), &nbsp; \\(O${ap(PI*r*r+M)}${r2(PI*r*r+M)}\\text{ cm}^2\\)`}
    $('r3').innerHTML=t;typesetEl($('r3'))}
  btnGroup('#f3 [data-k]','k',v=>{mode=v;fill=0;$('t3a').innerHTML=v==='py'?'Grundkante \\(a\\)':'Durchmesser \\(d\\)';typesetEl($('t3a'));upd()});
  slider('s3a',v=>{D.a=v;upd()});slider('s3h',v=>{D.h=v;upd()});
  $('s3fill').addEventListener('click',()=>{if(busy||fill>=3)return;busy=true;const f0=fill;tween(900,t=>{fill=f0+ease(t);f.render()},()=>{fill=f0+1;busy=false;f.render()})});
  $('s3leer').addEventListener('click',()=>{if(busy)return;fill=0;f.render()});upd();
})();

/* ---------------- 4 Kugel ---------------- */
(function(){
  const f=new Fig($('f4'),{w:640,h:420,s:36,grid:false});let r=3;
  f.draw=()=>{const O={x:0,y:0},ry=0.3*r;
    f.seg({x:-r,y:-r},{x:-r,y:r},HID);f.seg({x:r,y:-r},{x:r,y:r},HID);ell(f,{x:0,y:r},r,ry,HID);ell(f,{x:0,y:-r},r,ry,HID);
    f.circ(O,r,{c:C.ink,f:C.hell,w:2.2,o:0.9});ell(f,O,r,ry,HID,'back');ell(f,O,r,ry,{c:C.ink,w:1.6},'front');
    f.seg(O,{x:r,y:0},{c:C.rot,w:2.2});f.dot(O,3.2);lab(f,{x:r/2,y:0.3},`r = ${nf(r)}`,C.rot);lab(f,{x:r+0.3,y:r*0.7},'Zylinder',C.grau,{textAnchor:'start',fontSize:'12px'});lab(f,{x:-r-0.3,y:0},`2r = ${nf(2*r)}`,C.grau,{textAnchor:'end',fontSize:'12px'})};
  function upd(){f.render();const V=4/3*PI*r**3,O=4*PI*r*r,Z=2*PI*r**3;$('r4').innerHTML=`\\(V=\\dfrac43\\pi\\cdot${nf(r)}^3${ap(V)}${r2(V)}\\text{ cm}^3\\)<br>\\(O=4\\pi\\cdot${nf(r)}^2${ap(O)}${r2(O)}\\text{ cm}^2\\)<br>Zylinder: \\(2\\pi\\cdot${nf(r)}^3${ap(Z)}${r2(Z)}\\text{ cm}^3\\), Anteil der Kugel: \\(${r2(V)}:${r2(Z)}=\\dfrac23\\)`;typesetEl($('r4'))}
  slider('k4r',v=>{r=v;upd()});upd();
})();

/* ---------------- 6 Rechnen ---------------- */
stepper('k6',[
  {name:'Quader',q:'Ein Quader ist 8 cm lang, 5 cm breit und 3 cm hoch. Berechne Volumen, Oberfläche und Raumdiagonale.',lines:[[R`V=8\cdot5\cdot3=120\text{ cm}^3`,'Länge mal Breite mal Höhe'],[R`O=2\,(8\cdot5+8\cdot3+5\cdot3)=2\cdot79=158\text{ cm}^2`,'drei Paare gleicher Rechtecke'],[R`d=\sqrt{8^2+5^2+3^2}=\sqrt{98}\approx9.90\text{ cm}`,'']]},
  {name:'Zylinder',q:'Eine Dose hat den Radius 4 cm und die Höhe 10 cm. Berechne Volumen, Mantel und Oberfläche.',lines:[[R`V=\pi r^2h=\pi\cdot16\cdot10=160\pi\approx502.65\text{ cm}^3`,'Grundfläche mal Höhe'],[R`M=2\pi rh=2\pi\cdot4\cdot10=80\pi\approx251.33\text{ cm}^2`,'Umfang mal Höhe'],[R`O=2\pi r^2+M=32\pi+80\pi=112\pi\approx351.86\text{ cm}^2`,'zwei Kreise und der Mantel']]},
  {name:'Dreiecksprisma',q:'Die Grundfläche eines 12 cm hohen Prismas ist ein rechtwinkliges Dreieck mit den Katheten 6 cm und 8 cm. Berechne Volumen und Oberfläche.',lines:[[R`G=\dfrac{6\cdot8}{2}=24\text{ cm}^2`,''],[R`V=G\cdot h=24\cdot12=288\text{ cm}^3`,''],[R`\sqrt{6^2+8^2}=10\text{ cm}`,'dritte Seite der Grundfläche: Pythagoras'],[R`M=u\cdot h=(6+8+10)\cdot12=288\text{ cm}^2`,'Umfang mal Höhe'],[R`O=2G+M=48+288=336\text{ cm}^2`,'']]},
  {name:'Quadratische Pyramide',q:'Eine Pyramide hat eine quadratische Grundfläche mit der Kante 6 cm und die Höhe 4 cm. Berechne Volumen und Oberfläche.',lines:[[R`V=\dfrac13a^2h=\dfrac13\cdot36\cdot4=48\text{ cm}^3`,''],[R`h_s=\sqrt{4^2+3^2}=5\text{ cm}`,'Seitenhöhe: Pythagoras mit h und a/2'],[R`M=4\cdot\dfrac{6\cdot5}{2}=60\text{ cm}^2`,'vier gleiche Dreiecke'],[R`O=36+60=96\text{ cm}^2`,'Grundfläche plus Mantel']]},
  {name:'Kegel',q:'Ein Kegel hat den Radius 3 cm und die Höhe 4 cm. Berechne Volumen, Mantel und Oberfläche.',lines:[[R`V=\dfrac13\pi r^2h=\dfrac13\pi\cdot9\cdot4=12\pi\approx37.70\text{ cm}^3`,''],[R`s=\sqrt{4^2+3^2}=5\text{ cm}`,'Mantellinie: Pythagoras'],[R`M=\pi rs=15\pi\approx47.12\text{ cm}^2`,''],[R`O=\pi r^2+M=9\pi+15\pi=24\pi\approx75.40\text{ cm}^2`,'']]},
  {name:'Umkehraufgabe: Höhe gesucht',q:'Ein zylinderförmiges Gefäss mit dem Radius 5 cm soll genau 1 Liter fassen. Wie hoch muss es sein?',lines:[[R`V=1\text{ Liter}=1000\text{ cm}^3`,'Einheit umrechnen'],[R`V=\pi r^2h\qquad\big|\,:\left(\pi r^2\right)`,'Formel nach h auflösen'],[R`h=\dfrac{V}{\pi r^2}=\dfrac{1000}{25\pi}`,''],[R`h\approx12.73\text{ cm}`,'']]},
  {name:'Zusammengesetzter Körper: Silo',q:'Ein Silo besteht aus einem Zylinder (Radius 2 m, Höhe 6 m) und einem aufgesetzten Kegel (Höhe 1.5 m). Wie gross ist sein Volumen?',lines:[[R`V_{\text{Zylinder}}=\pi\cdot2^2\cdot6=24\pi\text{ m}^3`,''],[R`V_{\text{Kegel}}=\dfrac13\pi\cdot2^2\cdot1.5=2\pi\text{ m}^3`,'gleicher Radius'],[R`V=24\pi+2\pi=26\pi\approx81.68\text{ m}^3`,'Teilvolumen addieren']]},
  {name:'Masse aus Volumen und Dichte',q:'Ein zylinderförmiger Betonpfeiler hat den Radius 20 cm und die Höhe 3 m. Beton hat die Dichte 2400 kg/m³. Wie schwer ist der Pfeiler?',lines:[[R`r=0.2\text{ m}`,'gleiche Einheiten'],[R`V=\pi\cdot0.2^2\cdot3=0.12\pi\approx0.377\text{ m}^3`,''],[R`m=\rho\cdot V=2400\cdot0.377\approx905\text{ kg}`,'Dichte mal Volumen']]},
  {name:'Kugel (freiwillig)',q:'Eine Kugel hat den Radius 6 cm. Berechne Volumen und Oberfläche.',lines:[[R`V=\dfrac43\pi r^3=\dfrac43\pi\cdot216=288\pi\approx904.78\text{ cm}^3`,''],[R`O=4\pi r^2=4\pi\cdot36=144\pi\approx452.39\text{ cm}^2`,'']]}],{noEq:true});

/* ---------------- Trainer ---------------- */
const TOL=0.006;
runTrainer({
  quV:{label:'Quader: Volumen und Oberfläche',gen(){const a=rnd(2,12),b=rnd(2,9),c=rnd(2,8);if(Math.random()<0.5)return{q:`Ein Quader hat die Kanten ${a} cm, ${b} cm und ${c} cm. Berechne das Volumen.`,ziel:'\\(V=\\)',ph:'cm³',check:numCheck(a*b*c,TOL),sol:`<p>\\(V=${a}\\cdot${b}\\cdot${c}=${a*b*c}\\text{ cm}^3\\)</p>`};
    return{q:`Ein Quader hat die Kanten ${a} cm, ${b} cm und ${c} cm. Berechne die Oberfläche.`,ziel:'\\(O=\\)',ph:'cm²',check:numCheck(2*(a*b+a*c+b*c),TOL),sol:`<p>\\(O=2\\,(${a*b}+${a*c}+${b*c})=${2*(a*b+a*c+b*c)}\\text{ cm}^2\\)</p>`}}},
  zyV:{label:'Zylinder: Volumen',gen(){const r=rnd(2,8),h=rnd(3,15);return{q:`Ein Zylinder hat den Radius ${r} cm und die Höhe ${h} cm. Berechne das Volumen.`,ziel:'\\(V=\\)',ph:'cm³',check:numCheck(PI*r*r*h,TOL),sol:`<p>\\(V=\\pi\\cdot${r}^2\\cdot${h}=${r*r*h}\\pi${ap(PI*r*r*h)}${r2(PI*r*r*h)}\\text{ cm}^3\\)</p>`}}},
  zyO:{label:'Zylinder: Oberfläche',gen(){const r=rnd(2,8),h=rnd(3,15);const O=2*PI*r*r+2*PI*r*h;return{q:`Ein Zylinder hat den Radius ${r} cm und die Höhe ${h} cm. Berechne die Oberfläche.`,ziel:'\\(O=\\)',ph:'cm²',check:numCheck(O,TOL),sol:`<p>\\(O=2\\pi r^2+2\\pi rh=${2*r*r}\\pi+${2*r*h}\\pi=${2*r*r+2*r*h}\\pi${ap(O)}${r2(O)}\\text{ cm}^2\\)</p>`}}},
  prV:{label:'Dreiecksprisma: Volumen',gen(){const a=rnd(3,10),b=rnd(2,8),h=rnd(4,15);return{q:`Die Grundfläche eines Prismas ist ein rechtwinkliges Dreieck mit den Katheten ${a} cm und ${b} cm. Das Prisma ist ${h} cm hoch. Berechne das Volumen.`,ziel:'\\(V=\\)',ph:'cm³',check:numCheck(a*b/2*h,TOL),sol:`<p>\\(G=\\dfrac{${a}\\cdot${b}}{2}=${r2(a*b/2)}\\text{ cm}^2\\), \\(V=G\\cdot h=${r2(a*b/2*h)}\\text{ cm}^3\\)</p>`}}},
  pyV:{label:'Pyramide: Volumen',gen(){const a=rnd(3,12),h=rnd(3,15);return{q:`Eine Pyramide hat eine quadratische Grundfläche mit der Kante ${a} cm und die Höhe ${h} cm. Berechne das Volumen.`,ziel:'\\(V=\\)',ph:'cm³',check:numCheck(a*a*h/3,TOL),sol:`<p>\\(V=\\dfrac13\\cdot${a}^2\\cdot${h}=\\dfrac{${a*a*h}}{3}${a*a*h%3?'\\approx':'='}${r2(a*a*h/3)}\\text{ cm}^3\\)</p>`}}},
  pyO:{label:'Pyramide: Oberfläche',gen(){const [e,h,hs]=pick([[3,4,5],[5,12,13],[6,8,10],[4,3,5],[8,15,17],[8,6,10]]),a=2*e;return{q:`Eine quadratische Pyramide hat die Grundkante ${a} cm und die Höhe ${h} cm. Berechne die Oberfläche.`,ziel:'\\(O=\\)',ph:'cm²',check:numCheck(a*a+2*a*hs,TOL),sol:`<p>\\(h_s=\\sqrt{${h}^2+${e}^2}=${hs}\\text{ cm}\\). \\(M=2\\cdot${a}\\cdot${hs}=${2*a*hs}\\text{ cm}^2\\). \\(O=${a*a}+${2*a*hs}=${a*a+2*a*hs}\\text{ cm}^2\\)</p>`}}},
  keV:{label:'Kegel: Volumen',gen(){const r=rnd(2,8),h=rnd(3,15);return{q:`Ein Kegel hat den Radius ${r} cm und die Höhe ${h} cm. Berechne das Volumen.`,ziel:'\\(V=\\)',ph:'cm³',check:numCheck(PI*r*r*h/3,TOL),sol:`<p>\\(V=\\dfrac13\\pi\\cdot${r}^2\\cdot${h}${ap(PI*r*r*h/3)}${r2(PI*r*r*h/3)}\\text{ cm}^3\\)</p>`}}},
  keM:{label:'Kegel: Mantel',gen(){const [r,h,s]=pick([[3,4,5],[5,12,13],[6,8,10],[4,3,5],[8,15,17],[12,5,13]]);return{q:`Ein Kegel hat den Radius ${r} cm und die Höhe ${h} cm. Berechne die Mantelfläche.`,ziel:'\\(M=\\)',ph:'cm²',check:numCheck(PI*r*s,TOL),sol:`<p>\\(s=\\sqrt{${h}^2+${r}^2}=${s}\\text{ cm}\\). \\(M=\\pi rs=${r*s}\\pi${ap(PI*r*s)}${r2(PI*r*s)}\\text{ cm}^2\\)</p>`}}},
  umk:{label:'Umkehraufgabe',gen(){if(Math.random()<0.5){const a=rnd(3,10),b=rnd(2,8),c=rnd(2,9);return{q:`Ein Quader mit der Grundfläche ${a} cm × ${b} cm hat das Volumen ${a*b*c} cm³. Wie hoch ist er?`,ziel:'\\(c=\\)',ph:'cm',check:numCheck(c,TOL),sol:`<p>\\(c=\\dfrac{V}{a\\cdot b}=\\dfrac{${a*b*c}}{${a*b}}=${c}\\text{ cm}\\)</p>`}}
    const r=rnd(3,8),V=pick([500,750,1000,1500,2000]),h=V/(PI*r*r);return{q:`Ein Zylinder mit dem Radius ${r} cm soll das Volumen ${V} cm³ haben. Wie hoch muss er sein?`,ziel:'\\(h=\\)',ph:'cm',check:numCheck(h,TOL),sol:`<p>\\(h=\\dfrac{V}{\\pi r^2}=\\dfrac{${V}}{${r*r}\\pi}${ap(h)}${r2(h)}\\text{ cm}\\)</p>`}}},
  kuV:{label:'Kugel (freiwillig)',gen(){const r=rnd(2,9);if(Math.random()<0.5)return{q:`Eine Kugel hat den Radius ${r} cm. Berechne das Volumen.`,ziel:'\\(V=\\)',ph:'cm³',check:numCheck(4/3*PI*r**3,TOL),sol:`<p>\\(V=\\dfrac43\\pi\\cdot${r}^3${ap(4/3*PI*r**3)}${r2(4/3*PI*r**3)}\\text{ cm}^3\\)</p>`};
    return{q:`Eine Kugel hat den Radius ${r} cm. Berechne die Oberfläche.`,ziel:'\\(O=\\)',ph:'cm²',check:numCheck(4*PI*r*r,TOL),sol:`<p>\\(O=4\\pi\\cdot${r}^2=${4*r*r}\\pi${ap(4*PI*r*r)}${r2(4*PI*r*r)}\\text{ cm}^2\\)</p>`}}}
});
runQuiz(['44']);
