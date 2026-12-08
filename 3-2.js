"use strict";
/* ======================= 3.2 Ungleichungen, Gleichungssysteme ======================= */
const sysT=(a,b)=>R`\left|\begin{array}{l}\text{I}\quad ${a}\\[2pt]\text{II}\quad ${b}\end{array}\right|`;
const relT={'<':'<','≤':R`\le`,'>':'>','≥':R`\ge`};
/* Zahlenstrahl von -L bis L */
function zstrahl(f,L=7){f.seg({x:-L-0.6,y:0},{x:L+0.6,y:0},{c:C.ink,w:1.6,me:'k'});
  for(let x=-L;x<=L;x++){f.seg({x,y:-0.14},{x,y:0.14},{c:C.ink,w:1.3});f.text({x,y:-0.5},mn(x),'ann',{fontSize:'13px'})}}

/* ---------------- 1 Lösungsmenge auf dem Zahlenstrahl ---------------- */
(function(){
  const f=new Fig($('f1'),{w:640,h:170,s:40,ox:320,oy:85,grid:false});let rel='<',a=2;
  f.draw=()=>{zstrahl(f);const left=rel==='<'||rel==='≤',closed=rel==='≤'||rel==='≥';const end={x:left?-7.5:7.5,y:0.55};
    f.seg({x:a,y:0.55},end,{c:C.gr,w:6,o:0.75,me:null});f.seg({x:a,y:0},{x:a,y:0.55},{c:C.gr,w:1.4,d:'4 3'});
    f.circ({x:a,y:0.55},0.17,{c:C.gr,w:2.4,f:closed?C.gr:'#fff'});
    f.text({x:left?-7.4:7.4,y:1.05},left?'← alle kleineren Zahlen':'alle grösseren Zahlen →','ann',{fill:C.gr,textAnchor:left?'start':'end'})};
  function upd(){f.render();const ex=left=>left?[a-1,a-3.5]:[a+1,a+3.5];const l=rel==='<'||rel==='≤';const cl=rel==='≤'||rel==='≥';
    $('r1').innerHTML=`\\(\\mathbb{L}=\\{x\\in\\mathbb{R}\\mid x${relT[rel]}${nf(a)}\\}\\)<br>Lösungen sind zum Beispiel ${ex(l).map(v=>nfm(v)).join(' und ')}. Der Randwert ${nfm(a)} gehört ${cl?'<b>dazu</b>':'<b>nicht</b> dazu'}.`;typesetEl($('r1'))}
  btnGroup('#f1 [data-r]','r',v=>{rel=v;upd()});slider('u1a',v=>{a=v;upd()});upd();
})();

/* ---------------- 2 Warum dreht sich das Zeichen? ---------------- */
(function(){
  const f=new Fig($('f2'),{w:640,h:190,s:40,ox:320,oy:110,grid:false});let P={a:1,b:3},busy=false,note='';
  f.draw=()=>{zstrahl(f);for(const [k,c,l] of [['a',C.blau,'blau'],['b',C.or,'orange']]){f.seg({x:P[k],y:0},{x:P[k],y:0.75},{c,w:1.6,d:'4 3'});f.dot({x:P[k],y:0},6,c);f.text({x:P[k],y:1.05},nfm(P[k],1),'ann',{fill:c,fontSize:'16px',fontWeight:'700'})}
    if(note)f.text({x:0,y:-1.5},note,'ann',{fontSize:'14px',fill:C.ink})};
  function out(){const lt=P.a<P.b;$('r2').innerHTML=`\\(${nf(P.a)}${lt?'<':'>'}${nf(P.b)}\\) &nbsp; ${lt?'Die Reihenfolge ist geblieben.':'<b class="warn">Die Reihenfolge hat sich umgekehrt: Zeichen umdrehen!</b>'}`;typesetEl($('r2'))}
  const OPS={p3:[v=>v+3,'auf beiden Seiten 3 addiert: alles verschiebt sich nach rechts'],m2:[v=>v*2,'beide Seiten mit 2 multipliziert: alles wird gestreckt'],n1:[v=>-v,'beide Seiten mit −1 multipliziert: am Nullpunkt gespiegelt'],n2:[v=>-2*v,'beide Seiten mit −2 multipliziert: gespiegelt und gestreckt'],0:[v=>v,'']};
  document.querySelectorAll('#f2 [data-o]').forEach(b=>b.addEventListener('click',()=>{if(busy)return;busy=true;const [fn,t]=OPS[b.dataset.o];const from={a:1,b:3},to={a:fn(1),b:fn(3)};P=from;note='';f.render();
    tween(1100,u=>{const e=ease(u);P={a:from.a+(to.a-from.a)*e,b:from.b+(to.b-from.b)*e};f.render()},()=>{P=to;note=t;f.render();out();busy=false})}));
  f.render();out();
})();

/* ---------------- 3 Ungleichungen lösen ---------------- */
const Lm=(r,v)=>[R`\mathbb{L}=\{x\in\mathbb{R}\mid x${r}${v}\}`,'Lösungsmenge'];
stepper('u3',[
  {name:'3x − 5 < 7',lines:[[R`3x-5<7\qquad\big|+5`],[R`3x<12\qquad\big|\,:3`,'Zahlen nach rechts'],[R`x<4`,'durch +3 dividieren: Zeichen bleibt'],Lm('<',4)]},
  {name:'−2x + 3 ≥ 9   Zeichen dreht',lines:[[R`-2x+3\ge9\qquad\big|-3`],[R`-2x\ge6\qquad\big|\,:(-2)`,'Zahlen nach rechts'],[R`x\;{\color{#c0463f}{\le}}\;-3`,'durch eine negative Zahl dividiert: Zeichen umdrehen!'],Lm(R`\le`,-3),[R`\text{Probe mit }x=-4:\;-2\cdot(-4)+3=11\ge9\;\checkmark`,'']]},
  {name:'5x − 2 > 7x + 6',lines:[[R`5x-2>7x+6\qquad\big|-7x`],[R`-2x-2>6\qquad\big|+2`,'x-Terme nach links'],[R`-2x>8\qquad\big|\,:(-2)`,''],[R`x\;{\color{#c0463f}{<}}\;-4`,'Zeichen umdrehen!'],Lm('<',-4)]},
  {name:'5x − 2 > 7x + 6   ohne Umdrehen',lines:[[R`5x-2>7x+6\qquad\big|-5x`],[R`-2>2x+6\qquad\big|-6`,'x-Terme nach rechts: Koeffizient bleibt positiv'],[R`-8>2x\qquad\big|\,:2`,''],[R`-4>x`,'durch +2: Zeichen bleibt'],[R`x<-4`,'von rechts nach links gelesen'],Lm('<',-4)]},
  {name:'2(x − 3) ≤ 5x + 3',lines:[[R`2(x-3)\le5x+3`],[R`2x-6\le5x+3\qquad\big|-5x`,'Klammer auflösen'],[R`-3x-6\le3\qquad\big|+6`,''],[R`-3x\le9\qquad\big|\,:(-3)`,''],[R`x\;{\color{#c0463f}{\ge}}\;-3`,'Zeichen umdrehen!'],Lm(R`\ge`,-3)]},
  {name:'x/2 − 1 < x/3 + 1',lines:[[R`\dfrac{x}{2}-1<\dfrac{x}{3}+1\qquad\big|\cdot6`],[R`3x-6<2x+6\qquad\big|-2x`,'mit dem Hauptnenner 6 (positiv) multiplizieren'],[R`x-6<6\qquad\big|+6`,''],[R`x<12`,''],Lm('<',12)]},
  {name:'3(x + 1) > 3x − 2   Sonderfall',lines:[[R`3(x+1)>3x-2`],[R`3x+3>3x-2\qquad\big|-3x`,'Klammer auflösen'],[R`3>-2`,'x fällt weg, wahre Aussage'],[R`\mathbb{L}=\mathbb{R}`,'jede Zahl ist Lösung']]},
  {name:'4 − x ≤ 2 − x   Sonderfall',lines:[[R`4-x\le2-x\qquad\big|+x`],[R`4\le2`,'x fällt weg, falsche Aussage'],[R`\mathbb{L}=\{\,\}`,'keine Zahl ist Lösung']]}],{noEq:true});

/* ---------------- 4 Grafische Lösung ---------------- */
(function(){
  const f=new Fig($('f4'),{w:640,h:520,s:40,ox:320,oy:260,grid:false});const g={m1:1,q1:-1,m2:-0.5,q2:2};
  f.draw=()=>{axes(f);gLine(f,g.m1,g.q1,{c:C.blau,w:2.6});gLine(f,g.m2,g.q2,{c:C.or,w:2.6,d:g.m1===g.m2&&g.q1===g.q2?'10 8':null});
    f.dot({x:0,y:g.q1},4,C.blau);f.dot({x:0,y:g.q2},4,C.or);
    if(g.m1!==g.m2){const x=(g.q2-g.q1)/(g.m1-g.m2),y=g.m1*x+g.q1;if(x>f.xmin&&x<f.xmax&&y>f.ymin&&y<f.ymax){f.seg({x,y:0},{x,y},{c:C.gr,w:1.4,d:'5 4'});f.seg({x:0,y},{x,y},{c:C.gr,w:1.4,d:'5 4'});f.dot({x,y},6,C.gr);
      f.text({x:x+0.25,y:y+0.5},`S${Math.abs(x*100-Math.round(x*100))>1e-9||Math.abs(y*100-Math.round(y*100))>1e-9?' ≈ ':''}(${nfm(x)} | ${nfm(y)})`,'ann',{fill:C.gr,fontSize:'15px',fontWeight:'700',textAnchor:'start'})}}};
  function upd(){f.render();let h=`\\(\\color{#2f78a8}{y=${linT(g.m1,g.q1)}}\\) &nbsp; und &nbsp; \\(\\color{#a65b12}{y=${linT(g.m2,g.q2)}}\\)<br>`;
    if(g.m1!==g.m2){const x=(g.q2-g.q1)/(g.m1-g.m2),y=g.m1*x+g.q1;const xq=qT(qOf(x,24)),yq=qT(qOf(y,48)),xk=x<0?`\\left(${xq}\\right)`:xq;h+=`Verschiedene Steigungen: genau eine Lösung. \\(\\mathbb{L}=\\left\\{\\left(${xq}\\,\\Big|\\,${yq}\\right)\\right\\}\\)<br><span class="hint" style="margin:0">Probe: \\(${nf(g.m1)}\\cdot${xk}${g.q1?sgT(g.q1):''}=${yq}\\) und \\(${nf(g.m2)}\\cdot${xk}${g.q2?sgT(g.q2):''}=${yq}\\) ✓</span>`}
    else if(g.q1!==g.q2)h+='Gleiche Steigung, verschiedene Achsenabschnitte: Die Geraden sind parallel. \\(\\mathbb{L}=\\{\\,\\}\\)';
    else h+='Beide Gleichungen beschreiben dieselbe Gerade: Jeder Punkt der Geraden ist eine Lösung, es gibt unendlich viele.';
    $('r4').innerHTML=h;typesetEl($('r4'))}
  for(const k of['m1','q1','m2','q2'])slider('g4'+k,v=>{g[k]=v;upd()});
  const PRE={1:{m1:1,q1:-1,m2:-0.5,q2:2},2:{m1:0.5,q1:2,m2:0.5,q2:-1},3:{m1:-1,q1:3,m2:-1,q2:3}};
  document.querySelectorAll('#f4 [data-p]').forEach(b=>b.addEventListener('click',()=>{Object.assign(g,PRE[b.dataset.p]);for(const k in g)$('g4'+k).value=g[k];upd()}));
  upd();
})();

/* ---------------- 5 Rechnerische Verfahren ---------------- */
stepper('v5',[
  {name:'Gleichsetzen: y = 2x − 1, y = −x + 5',lines:[[sysT('y=2x-1','y=-x+5')],[R`2x-1=-x+5\qquad\big|+x`,'beide rechten Seiten sind gleich y: gleichsetzen'],[R`3x-1=5\qquad\big|+1`,''],[R`3x=6\;\Rightarrow\;x=2`,''],[R`y=2\cdot2-1=3`,'x in I einsetzen'],[R`\text{Probe in II: }-2+5=3\;\checkmark`,''],[R`\mathbb{L}=\{(2\,|\,3)\}`,'']]},
  {name:'Einsetzen: y = 3x − 2, 2x + y = 8',lines:[[sysT('y=3x-2','2x+y=8')],[R`2x+(3x-2)=8`,'I in II einsetzen: y durch den Term ersetzen'],[R`5x-2=8\qquad\big|+2`,'nur noch eine Unbekannte'],[R`5x=10\;\Rightarrow\;x=2`,''],[R`y=3\cdot2-2=4`,'x in I einsetzen'],[R`\text{Probe in II: }2\cdot2+4=8\;\checkmark`,''],[R`\mathbb{L}=\{(2\,|\,4)\}`,'']]},
  {name:'Einsetzen: x = 2y + 1, 3x − 4y = 7',lines:[[sysT('x=2y+1','3x-4y=7')],[R`3(2y+1)-4y=7`,'I in II einsetzen, Klammer setzen!'],[R`6y+3-4y=7`,'Klammer auflösen'],[R`2y=4\;\Rightarrow\;y=2`,''],[R`x=2\cdot2+1=5`,'y in I einsetzen'],[R`\text{Probe in II: }3\cdot5-4\cdot2=7\;\checkmark`,''],[R`\mathbb{L}=\{(5\,|\,2)\}`,'']]},
  {name:'Addieren: 3x + 2y = 13, 5x − 2y = 11',lines:[[sysT('3x+2y=13','5x-2y=11')],[R`\text{I}+\text{II}:\quad8x=24`,'+2y und −2y heben sich auf'],[R`x=3`,''],[R`3\cdot3+2y=13\;\Rightarrow\;2y=4\;\Rightarrow\;y=2`,'x in I einsetzen'],[R`\text{Probe in II: }5\cdot3-2\cdot2=11\;\checkmark`,''],[R`\mathbb{L}=\{(3\,|\,2)\}`,'']]},
  {name:'Addieren mit Multiplizieren: 2x + 3y = 12, 3x − 2y = 5',lines:[[sysT(R`2x+3y=12\qquad\big|\cdot2`,R`3x-2y=5\qquad\big|\cdot3`)],[sysT('4x+6y=24','9x-6y=15'),'so multiplizieren, dass +6y und −6y entstehen'],[R`\text{I}+\text{II}:\quad13x=39\;\Rightarrow\;x=3`,'y fällt weg'],[R`2\cdot3+3y=12\;\Rightarrow\;3y=6\;\Rightarrow\;y=2`,'x in die ursprüngliche Gleichung I'],[R`\text{Probe in II: }3\cdot3-2\cdot2=5\;\checkmark`,''],[R`\mathbb{L}=\{(3\,|\,2)\}`,'']]},
  {name:'Subtrahieren: 4x + 3y = 25, 4x − y = 13',lines:[[sysT('4x+3y=25','4x-y=13')],[R`\text{I}-\text{II}:\quad3y-(-y)=25-13`,'gleiche Koeffizienten bei x: subtrahieren'],[R`4y=12\;\Rightarrow\;y=3`,'Achtung Vorzeichen: 3y + y'],[R`4x-3=13\;\Rightarrow\;x=4`,'y in II einsetzen'],[R`\text{Probe in I: }4\cdot4+3\cdot3=25\;\checkmark`,''],[R`\mathbb{L}=\{(4\,|\,3)\}`,'']]},
  {name:'Sonderfall: 2x − y = 3, 4x − 2y = 10',lines:[[sysT(R`2x-y=3\qquad\big|\cdot(-2)`,'4x-2y=10')],[sysT('-4x+2y=-6','4x-2y=10'),''],[R`\text{I}+\text{II}:\quad0=4`,'beide Unbekannten fallen weg, falsche Aussage'],[R`\mathbb{L}=\{\,\}`,'parallele Geraden: keine Lösung']]},
  {name:'Sonderfall: x + 2y = 4, 3x + 6y = 12',lines:[[sysT(R`x+2y=4\qquad\big|\cdot(-3)`,'3x+6y=12')],[sysT('-3x-6y=-12','3x+6y=12'),''],[R`\text{I}+\text{II}:\quad0=0`,'wahre Aussage'],[R`\text{unendlich viele Lösungen}`,'II ist das Dreifache von I: dieselbe Gerade']]}],{noEq:true});

/* ---------------- 6 Textaufgaben ---------------- */
stepper('t6',[
  {name:'Summe und Differenz',q:'Die Summe zweier Zahlen ist 40, ihre Differenz ist 12. Wie heissen die Zahlen?',lines:[[R`x:\text{ grössere Zahl},\quad y:\text{ kleinere Zahl}`],[sysT('x+y=40','x-y=12'),'jede Bedingung gibt eine Gleichung'],[R`\text{I}+\text{II}:\quad2x=52\;\Rightarrow\;x=26`,'Additionsverfahren'],[R`26+y=40\;\Rightarrow\;y=14`,''],[R`\text{Die Zahlen heissen 26 und 14.}`,'Probe: 26 + 14 = 40, 26 − 14 = 12']]},
  {name:'Eintrittspreise',q:'3 Erwachsene und 2 Kinder bezahlen zusammen 64 Fr. Eintritt, 2 Erwachsene und 5 Kinder bezahlen 72 Fr. Was kostet ein Eintritt für Erwachsene, was für Kinder?',lines:[[R`x:\text{ Preis Erwachsene},\quad y:\text{ Preis Kinder (in Fr.)}`],[sysT(R`3x+2y=64\qquad\big|\cdot2`,R`2x+5y=72\qquad\big|\cdot(-3)`),''],[sysT('6x+4y=128','-6x-15y=-216'),'x soll wegfallen'],[R`\text{I}+\text{II}:\quad-11y=-88\;\Rightarrow\;y=8`,''],[R`3x+16=64\;\Rightarrow\;x=16`,'in I einsetzen'],[R`\text{Erwachsene 16 Fr., Kinder 8 Fr.}`,'Probe: 2 · 16 + 5 · 8 = 72']]},
  {name:'Hühner und Kaninchen',q:'In einem Stall leben Hühner und Kaninchen. Zusammen haben sie 35 Köpfe und 94 Füsse. Wie viele Hühner und wie viele Kaninchen sind es?',lines:[[R`x:\text{ Anzahl Hühner},\quad y:\text{ Anzahl Kaninchen}`],[sysT('x+y=35','2x+4y=94'),'Köpfe; Füsse'],[R`x=35-y`,'I nach x auflösen'],[R`2(35-y)+4y=94`,'in II einsetzen'],[R`70+2y=94\;\Rightarrow\;y=12`,''],[R`x=35-12=23`,''],[R`\text{23 Hühner und 12 Kaninchen}`,'Probe: 46 + 48 = 94 Füsse']]},
  {name:'Mischung',q:'Aus einer 20%igen und einer 50%igen Salzlösung sollen 30 Liter einer 30%igen Lösung gemischt werden. Wie viele Liter braucht es von jeder Sorte?',lines:[[R`x:\text{ Liter der 20\%igen},\quad y:\text{ Liter der 50\%igen Lösung}`],[sysT('x+y=30','0.2x+0.5y=0.3\\cdot30'),'Gesamtmenge; Salzmenge'],[R`0.2(30-y)+0.5y=9`,'I nach x auflösen und in II einsetzen'],[R`6+0.3y=9\;\Rightarrow\;y=10`,''],[R`x=30-10=20`,''],[R`\text{20 Liter der 20\%igen und 10 Liter der 50\%igen Lösung}`,'Probe: 4 + 5 = 9 Liter Salz']]},
  {name:'Ungleichung: Welches Abo lohnt sich?',q:'Abo A kostet 20 Fr. im Monat und 10 Rp. pro Minute. Abo B kostet pauschal 35 Fr. Ab wie vielen Minuten im Monat ist B günstiger?',lines:[[R`x:\text{ Anzahl Minuten pro Monat}`],[R`20+0.1x>35\qquad\big|-20`,'A ist teurer als B'],[R`0.1x>15\qquad\big|\cdot10`,''],[R`x>150`,''],[R`\text{Bei mehr als 150 Minuten ist Abo B günstiger.}`,'bei genau 150 Minuten kosten beide 35 Fr.']]}],{noEq:true});

/* ---------------- Trainer ---------------- */
function checkIneq(s,op,v){const t=String(s).replace(/\s/g,'').replace(/−/g,'-').replace(/≤|=</g,'<=').replace(/≥|=>/g,'>=');const m=t.match(/^x(<=|>=|<|>)(.+)$/);
  if(!m)return{ok:false,msg:'Eingabe in der Form x<4 oder x>=-3.'};const x=parseNum(m[2]);if(isNaN(x))return{ok:false,msg:'Rechts muss eine Zahl stehen.'};
  if(Math.abs(x-v)>1e-9)return{ok:false,msg:'Der Randwert stimmt noch nicht.'};if(m[1]!==op)return{ok:false,msg:'Der Randwert stimmt. Prüfe das Ungleichheitszeichen: Hast du durch eine negative Zahl dividiert?'};return{ok:true}}
const flip={'<':'>','>':'<','<=':'>=','>=':'<='},opTex={'<':R`\lt `,'>':R`\gt `,'<=':R`\le`,'>=':R`\ge`};
function eqT(a,b,c){return R`${coT(a)}${b===1?'+y':b===-1?'-y':sgT(b)+'y'}=${c}`}
function randSys(){for(;;){const x=rnd(-4,6),y=rnd(-4,6),a=rnd(1,5),b=pick([-3,-2,-1,1,2,3]),c=rnd(1,5),d=pick([-4,-3,-2,-1,1,2,3]);if(a*d-b*c===0)continue;return{x,y,a,b,c,d,e:a*x+b*y,f:c*x+d*y}}}
runTrainer({
  ungl:{label:'Ungleichung lösen',gen(){let a,c;do{a=rnd(-6,6);c=rnd(-4,4)}while(a===c||a===0);const s=rnd(-5,6),b=rnd(-9,9),d=(a-c)*s+b;const op=pick(['<','>','<=','>=']);const A=a-c;const res=A<0?flip[op]:op;
    const L=[[R`${linT(a,b)}${opTex[op]}${linT(c,d)}`,'']];if(c!==0)L.push([R`${linT(A,b)}${opTex[op]}${d}`,`${c>0?'−':'+'}${Math.abs(c)===1?'':Math.abs(c)}x auf beiden Seiten`]);if(b!==0)L.push([R`${coT(A)}${opTex[op]}${d-b}`,'Zahlen nach rechts']);
    if(A!==1)L.push([R`x${opTex[res]}${s}`,A<0?`durch ${mn(A)} dividieren: Zeichen umdrehen!`:`durch ${A} dividieren`]);
    return{q:`Löse die Ungleichung: \\(${L[0][0]}\\)`,ziel:'Lösung:',ph:'z. B. x<4',check:t=>checkIneq(t,res,s),sol:solSteps(L)}}},
  klam:{label:'Ungleichung mit Klammern',gen(){const k=pick([-4,-3,-2,2,3,4]),p=rnd(-5,5)||2,s=rnd(-4,6),m=rnd(1,3);const op=pick(['<','>','<=','>=']);/* k(x+p) op m x + d */
    if(k===m)return this.gen();const d=k*(s+p)-m*s;const A=k-m,res=A<0?flip[op]:op;
    const L=[[R`${k}(x${sgT(p)})${opTex[op]}${linT(m,d)}`,''],[R`${linT(k,k*p)}${opTex[op]}${linT(m,d)}`,'Klammer auflösen'],[R`${coT(A)}${opTex[op]}${d-k*p}`,'x-Terme nach links, Zahlen nach rechts']];
    if(A!==1)L.push([R`x${opTex[res]}${s}`,A<0?`durch ${mn(A)} dividieren: Zeichen umdrehen!`:`durch ${A} dividieren`]);
    return{q:`Löse die Ungleichung: \\(${L[0][0]}\\)`,ziel:'Lösung:',ph:'z. B. x>=-3',check:t=>checkIneq(t,res,s),sol:solSteps(L)}}},
  gleich:{label:'System: gleichsetzen oder einsetzen',gen(){let m1,m2;do{m1=rnd(-3,4);m2=rnd(-3,4)}while(m1===m2||m1===0||m2===0);const x=rnd(-4,5),y=rnd(-5,7),q1=y-m1*x,q2=y-m2*x;
    return{q:`Löse das Gleichungssystem: \\(${sysT('y='+linT(m1,q1),'y='+linT(m2,q2))}\\)`,ziel:'\\((x\\,|\\,y)=\\)',ph:'z. B. 2; -1',check:t=>checkPair(t,x,y),
      sol:solSteps([[R`${linT(m1,q1)}=${linT(m2,q2)}`,'gleichsetzen'],[m1-m2===1?R`x=${x}`:R`${coT(m1-m2)}=${q2-q1}\;\Rightarrow\;x=${x}`,'x-Terme nach links, Zahlen nach rechts'],[R`y=${m1}\cdot${x<0?`(${x})`:x}${q1?sgT(q1):''}=${y}`,'in I einsetzen'],[R`\mathbb{L}=\{(${x}\,|\,${y})\}`,'']])}}},
  add:{label:'System: Additionsverfahren',gen(){const S=randSys();const D=S.a*S.d-S.b*S.c;
    return{q:`Löse das Gleichungssystem: \\(${sysT(eqT(S.a,S.b,S.e),eqT(S.c,S.d,S.f))}\\)`,ziel:'\\((x\\,|\\,y)=\\)',ph:'z. B. 3; 2',check:t=>checkPair(t,S.x,S.y),
      sol:solSteps([S.b===-S.d?[R`\text{I}+\text{II}:\quad${coT(S.a+S.c)}=${S.e+S.f}\;\Rightarrow\;x=${S.x}`,'die y-Terme heben sich auf: direkt addieren']:S.b===S.d?[R`\text{I}-\text{II}:\quad${coT(S.a-S.c)}=${S.e-S.f}\;\Rightarrow\;x=${S.x}`,'gleiche y-Terme: subtrahieren']:[R`\text{I}\cdot${S.d<0?`(${S.d})`:S.d}:\;${eqT(S.a*S.d,S.b*S.d,S.e*S.d)}\qquad\text{II}\cdot${-S.b<0?`(${-S.b})`:-S.b}:\;${eqT(-S.c*S.b,-S.d*S.b,-S.f*S.b)}`,'so multiplizieren, dass y wegfällt'],...(S.b===-S.d||S.b===S.d?[]:[[R`${coT(D)}=${S.e*S.d-S.f*S.b}\;\Rightarrow\;x=${S.x}`,'addieren']]),[R`${S.a}\cdot${S.x<0?`(${S.x})`:S.x}${S.b===1?'+y':S.b===-1?'-y':sgT(S.b)+'y'}=${S.e}\;\Rightarrow\;y=${S.y}`,'in I einsetzen'],[R`\mathbb{L}=\{(${S.x}\,|\,${S.y})\}`,'']])}}},
  text:{label:'Textaufgabe',gen(){const t=rnd(1,3);
    if(t===1){const y=rnd(3,20),d=rnd(2,15),x=y+d;return{q:`Die Summe zweier Zahlen ist ${x+y}, ihre Differenz ist ${d}. Wie heissen die Zahlen? (zuerst die grössere)`,ziel:'Zahlen:',ph:'z. B. 26; 14',check:s=>checkPair(s,x,y),sol:solSteps([[sysT(`x+y=${x+y}`,`x-y=${d}`),''],[R`2x=${2*x}\;\Rightarrow\;x=${x}`,'addieren'],[R`y=${x+y}-${x}=${y}`,'']])}}
    if(t===2){const h=rnd(8,25),k=rnd(5,20);return{q:`In einem Stall leben Hühner und Kaninchen, zusammen ${h+k} Tiere mit ${2*h+4*k} Füssen. Wie viele Hühner und wie viele Kaninchen sind es? (zuerst die Hühner)`,ziel:'Anzahl:',ph:'z. B. 23; 12',check:s=>checkPair(s,h,k),sol:solSteps([[sysT(`x+y=${h+k}`,`2x+4y=${2*h+4*k}`),'x Hühner, y Kaninchen'],[R`2(${h+k}-y)+4y=${2*h+4*k}`,'einsetzen'],[R`2y=${2*k}\;\Rightarrow\;y=${k},\;x=${h}`,'']])}}
    const e=rnd(6,12)*2,k=rnd(3,e/2-1),a=rnd(2,4),b=rnd(1,3),c=rnd(1,2),d=rnd(3,5);if(a*d-b*c===0)return this.gen();return{q:`${a} Erwachsene und ${b} ${b===1?'Kind':'Kinder'} bezahlen ${a*e+b*k} Fr., ${c} ${c===1?'Erwachsener':'Erwachsene'} und ${d} Kinder bezahlen ${c*e+d*k} Fr. Was kostet der Eintritt für Erwachsene, was für Kinder? (zuerst Erwachsene)`,ziel:'Preise in Fr.:',ph:'z. B. 16; 8',check:s=>checkPair(s,e,k),
      sol:solSteps([[sysT(eqT(a,b,a*e+b*k),eqT(c,d,c*e+d*k)),'x: Preis Erwachsene, y: Preis Kinder (in Fr.)'],[R`${coT(a*d-b*c)}=${(a*e+b*k)*d-(c*e+d*k)*b}\;\Rightarrow\;x=${e}`,`I · ${d} minus II · ${b}`],[R`y=${k}`,'einsetzen']])}}}
});
runQuiz(['32']);
