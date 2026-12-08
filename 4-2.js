"use strict";
/* ======================= 4.2 Einfache kombinatorische Probleme ======================= */
const ABC='ABCDEFGHIJ';
const prodT=(n,k)=>Array.from({length:k},(_,i)=>n-i).join(R`\cdot `);
const fallend=(n,k)=>{let r=1;for(let i=0;i<k;i++)r*=n-i;return r};
function perms(a){if(a.length<=1)return[a];const r=[];a.forEach((x,i)=>perms(a.slice(0,i).concat(a.slice(i+1))).forEach(p=>r.push([x].concat(p))));return r}
function auswahl(n,k,mode){const r=[];(function go(cur,start){if(cur.length===k){r.push(cur.join(''));return}
  for(let i=mode==='ko'?start:0;i<n;i++){if(mode!=='vw'&&cur.includes(ABC[i]))continue;go(cur.concat(ABC[i]),i+1)}})([],0);return r}

/* ---------------- 1 Baumdiagramm ---------------- */
(function(){
  const f=new Fig($('f1'),{w:640,h:440,s:1,ox:0,oy:440,grid:false});const N={a:2,b:3,c:2};
  f.draw=()=>{const {a,b,c}=N,X=[36,210,390,580],Y=(i,n)=>18+384*(i+0.5)/n,root={x:X[0],y:210};const col=[C.blau,C.or,C.gr];
    [['Vorspeise',1],['Hauptgang',2],['Dessert',3]].forEach(([t,i])=>f.text({x:X[i],y:426},t,'ann',{fill:col[i-1],fontSize:'14px',fontWeight:'700'}));
    for(let i=0;i<a;i++){const p1={x:X[1],y:Y(i,a)};f.seg(root,p1,{c:col[0],w:1.8});
      for(let j=0;j<b;j++){const p2={x:X[2],y:Y(i*b+j,a*b)};f.seg(p1,p2,{c:col[1],w:1.5});
        for(let k=0;k<c;k++){const p3={x:X[3],y:Y((i*b+j)*c+k,a*b*c)};f.seg(p2,p3,{c:col[2],w:1.2});f.dot(p3,a*b*c>24?2.2:3.2,col[2]);if(a*b*c<=16)f.text({x:p3.x+22,y:p3.y},'D'+(k+1),'ann',{fill:col[2]})}
        f.dot(p2,3.4,col[1]);if(a*b<=12)f.text({x:p2.x-4,y:p2.y+13},'H'+(j+1),'ann',{fill:'#a65b12'})}
      f.dot(p1,4,col[0]);f.text({x:p1.x-4,y:p1.y+14},'V'+(i+1),'ann',{fill:col[0]})}
    f.dot(root,5,C.ink)};
  function upd(){f.render();const {a,b,c}=N;$('r1').innerHTML=`\\(${a}\\cdot${b}\\cdot${c}=${a*b*c}\\) verschiedene Menüs<br><span class="hint" style="margin:0">Der Baum hat ${a} Äste in der 1. Stufe, an jedem hängen ${b} Äste, an jedem davon ${c}: ${a*b*c} Endpunkte.</span>`;typesetEl($('r1'))}
  for(const k of['a','b','c'])slider('b1'+k,v=>{N[k]=v;upd()});upd();
})();

/* ---------------- 2 Anordnen ---------------- */
(function(){
  function upd(n){const P=perms(ABC.slice(0,n).split(''));$('a2t').innerHTML=`\\(${n}!=${n>1?prodT(n,n)+'=':''}${fak(n)}\\)`;typesetEl($('a2t'));
    $('a2l').innerHTML=P.slice(0,24).map(p=>`<span>${p.join('')}</span>`).join('')+(P.length>24?'<span>…</span>':'');
    $('a2h').textContent=n===1?'Eine Person, eine Möglichkeit.':n<=4?`Alle ${P.length} Reihenfolgen von ${ABC.slice(0,n).split('').join(', ')}. Mit jedem Buchstaben am Anfang gibt es gleich viele: ${n} Blöcke zu je ${fak(n-1)}.`:`Gezeigt sind die 24 Reihenfolgen, die mit A beginnen. Mit B, C, D und E gibt es je gleich viele: 5 · 24 = 120.`}
  slider('a2n',upd);upd(3);
})();
stepper('a3',[
  {name:'ANNA: gleiche Buchstaben',q:'Wie viele verschiedene «Wörter» lassen sich aus den Buchstaben von ANNA bilden?',lines:[[R`4!=24`,'wären alle vier Buchstaben verschieden'],[R`\text{Die beiden A vertauschen: }2!=2\text{ gleiche Wörter}`,'A₁NNA₂ und A₂NNA₁ sind nicht unterscheidbar'],[R`\text{Die beiden N vertauschen: }2!=2`,''],[R`\dfrac{4!}{2!\cdot2!}=\dfrac{24}{4}=6`,'durch die Vertauschungen dividieren'],[R`\text{AANN, ANAN, ANNA, NAAN, NANA, NNAA}`,'Kontrolle durch Auflisten']]},
  {name:'LIEBE: ein Buchstabe doppelt',q:'Wie viele verschiedene Anordnungen der Buchstaben von LIEBE gibt es?',lines:[[R`5!=120`,'fünf Buchstaben'],[R`\dfrac{5!}{2!}=\dfrac{120}{2}=60`,'das E kommt zweimal vor']]},
  {name:'Zwei wollen nebeneinander stehen',q:'5 Personen stellen sich für ein Foto in eine Reihe. Das Brautpaar will nebeneinander stehen. Wie viele Aufstellungen gibt es?',lines:[[R`\text{Brautpaar = 1 Block}\;\Rightarrow\;4\text{ «Elemente»}`,'Block und drei Gäste'],[R`4!=24`,'Anordnungen der vier Elemente'],[R`2!=2`,'im Block: Braut links oder rechts'],[R`4!\cdot2!=48`,'Produktregel'],[R`\text{von insgesamt }5!=120\text{ Aufstellungen}`,'']]},
  {name:'Bücher nach Fächern',q:'3 verschiedene Mathematikbücher und 2 verschiedene Physikbücher kommen ins Regal. Die Bücher eines Fachs sollen nebeneinander stehen.',lines:[[R`3!=6`,'Reihenfolgen der Mathematikbücher'],[R`2!=2`,'Reihenfolgen der Physikbücher'],[R`2`,'Mathematik links oder rechts'],[R`3!\cdot2!\cdot2=24`,'Produktregel']]},
  {name:'Fakultäten kürzen',q:'Berechne \\(\\dfrac{10!}{8!}\\) ohne Taschenrechner.',lines:[[R`\dfrac{10!}{8!}=\dfrac{10\cdot9\cdot8!}{8!}`,'10! = 10 · 9 · 8!'],[R`=10\cdot9=90`,'8! kürzen']]}],{noEq:true});

/* ---------------- 4 Auswählen ---------------- */
(function(){
  let mode='vw',n=4,k=2;
  function upd(){if(mode!=='vw'&&k>n){k=n;$('w4k').value=k}const L=auswahl(n,k,mode);let t,h;const els=ABC.slice(0,n).split('').join(', ');
    if(mode==='vw'){t=`${n}^{${k}}=${k>1?Array(k).fill(n).join(R`\cdot `)+'=':''}${n**k}`;h=`${k}-mal aus ${els} wählen, Wiederholung erlaubt: Für jede Stelle gibt es ${n} Möglichkeiten.`}
    else if(mode==='vo'){t=`${prodT(n,k)}=${fallend(n,k)}`;h=`${k} verschiedene aus ${els}, die Reihenfolge zählt: AB und BA sind zwei verschiedene Ergebnisse.`}
    else{t=R`\dfrac{${prodT(n,k)}}{${k}!}=\dfrac{${fallend(n,k)}}{${fak(k)}}=${binom(n,k)}`;h=`${k} verschiedene aus ${els}, die Reihenfolge ist egal: Jede Auswahl wird nur einmal aufgeschrieben (Buchstaben alphabetisch).`}
    $('w4t').innerHTML=`\\(${t}\\)`;typesetEl($('w4t'));$('w4l').innerHTML=L.slice(0,60).map(s=>`<span>${s}</span>`).join('')+(L.length>60?`<span>… (${L.length})</span>`:'');$('w4h').textContent=h;
    document.querySelectorAll('#auswahl tr[data-w]').forEach(r=>r.classList.toggle('on',r.dataset.w===mode))}
  btnGroup('#auswahl button[data-w]','w',v=>{mode=v;upd()});slider('w4n',v=>{n=v;upd()});slider('w4k',v=>{k=v;upd()});upd();
})();

/* ---------------- 5 Terme und Gleichungen ---------------- */
stepper('m5',[
  {name:'Turnier: Term und Gleichung',q:'In einem Turnier spielt jede Mannschaft gegen jede andere ein Hin- und ein Rückspiel. a) Wie viele Spiele gibt es bei \\(n\\) Mannschaften? b) Es finden 132 Spiele statt. Wie viele Mannschaften sind es?',lines:[[R`n=3:\;\text{AB, BA, AC, CA, BC, CB}\;\Rightarrow\;6\text{ Spiele}`,'kleiner Fall von Hand'],[R`\text{Anzahl}=n\cdot(n-1)`,'jede der n Mannschaften empfängt die n − 1 anderen'],[R`n=3:\;3\cdot2=6\;\checkmark`,'Kontrolle des Terms'],[R`n\cdot(n-1)=132`,'b) Gleichung aufstellen'],[R`12\cdot11=132\;\Rightarrow\;n=12`,'zwei aufeinanderfolgende Zahlen, √132 ≈ 11.5'],[R`\text{Es sind 12 Mannschaften.}`,'']]},
  {name:'Händeschütteln rückwärts',q:'An einer Feier gibt jede Person jeder anderen einmal die Hand. Es werden 28 Händedrücke gezählt. Wie viele Personen sind da?',lines:[[R`\text{Anzahl}=\dfrac{n\cdot(n-1)}{2}`,'jeder Händedruck wird sonst doppelt gezählt'],[R`\dfrac{n\cdot(n-1)}{2}=28\qquad\big|\cdot2`,'Gleichung'],[R`n\cdot(n-1)=56`,''],[R`8\cdot7=56\;\Rightarrow\;n=8`,'√56 ≈ 7.5: die Zahlen 7 und 8'],[R`\text{Es sind 8 Personen.}`,'Probe: 8 · 7 : 2 = 28']]},
  {name:'Menükarte: lineare Gleichung',q:'Ein Restaurant bietet 3 Vorspeisen, \\(x\\) Hauptgänge und 2 Desserts an. Es wirbt mit «30 verschiedene Menüs». Wie viele Hauptgänge stehen auf der Karte?',lines:[[R`\text{Anzahl Menüs}=3\cdot x\cdot2=6x`,'Produktregel: Term'],[R`6x=30\qquad\big|\,:6`,'Gleichung'],[R`x=5`,''],[R`\text{Es gibt 5 Hauptgänge.}`,'Probe: 3 · 5 · 2 = 30']]},
  {name:'Zahlenschloss: Potenz',q:'Ein Zahlenschloss hat \\(k\\) Rädchen mit je den Ziffern 0 bis 9. a) Wie viele Codes gibt es? b) Wie viele Rädchen braucht es für mindestens eine Million Codes? c) Wie lange dauert es höchstens, ein Schloss mit 3 Rädchen zu knacken (2 Sekunden pro Versuch)?',lines:[[R`\text{Anzahl}=10^k`,'a) Reihenfolge wichtig, Wiederholung erlaubt'],[R`10^k\ge1\,000\,000=10^6\;\Rightarrow\;k\ge6`,'b) Ungleichung mit Zehnerpotenzen'],[R`10^3=1000\text{ Codes}`,'c) drei Rädchen'],[R`1000\cdot2\text{ s}=2000\text{ s}\approx33\text{ min}`,'']]},
  {name:'Diagonalen im Vieleck',q:'a) Wie viele Diagonalen hat ein \\(n\\)-Eck? b) Welches Vieleck hat 20 Diagonalen?',lines:[[R`\text{von jeder Ecke: }n-3\text{ Diagonalen}`,'nicht zu sich selbst und nicht zu den beiden Nachbarn'],[R`\text{Anzahl}=\dfrac{n\cdot(n-3)}{2}`,'jede Diagonale wurde von beiden Enden gezählt'],[R`n=4:\;\dfrac{4\cdot1}{2}=2\;\checkmark\qquad n=5:\;\dfrac{5\cdot2}{2}=5\;\checkmark`,'Kontrolle: Viereck und Fünfeck'],[R`\dfrac{n\cdot(n-3)}{2}=20\;\Rightarrow\;n\cdot(n-3)=40`,'b) Gleichung'],[R`8\cdot5=40\;\Rightarrow\;n=8`,'zwei Zahlen mit Abstand 3'],[R`\text{Das Achteck hat 20 Diagonalen.}`,'']]},
  {name:'Autokennzeichen',q:'Ein Kennzeichen besteht aus 2 Buchstaben (je 26 mögliche, auch zweimal derselbe) und danach 4 Ziffern. Wie viele Kennzeichen sind möglich?',lines:[[R`26\cdot26=26^2=676`,'Buchstaben: Reihenfolge wichtig, Wiederholung erlaubt'],[R`10^4=10\,000`,'Ziffern'],[R`26^2\cdot10^4=6\,760\,000`,'Produktregel: Buchstaben und Ziffern'],[R`\approx6.76\cdot10^6`,'']]},
  {name:'PIN ohne gleiche Ziffern',q:'Wie viele vierstellige PIN-Codes gibt es, a) wenn alles erlaubt ist, b) wenn keine Ziffer zweimal vorkommen darf? c) Welcher Anteil der Codes hat lauter verschiedene Ziffern?',lines:[[R`10^4=10\,000`,'a) mit Wiederholung'],[R`10\cdot9\cdot8\cdot7=5040`,'b) für jede Stelle eine Ziffer weniger'],[R`\dfrac{5040}{10\,000}=50.4\,\%`,'c) gut die Hälfte']]}],{noEq:true});

/* ---------------- 6 Händeschütteln ---------------- */
(function(){
  const f=new Fig($('f6'),{w:640,h:400,s:40,grid:false});let n=5;
  f.draw=()=>{const P=Array.from({length:n},(_,i)=>V.mul(V.dir(PI/2-2*PI*i/n),4));
    for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)f.seg(P[i],P[j],{c:i===0?C.or:C.blau,w:i===0?2.4:1.4,o:i===0?1:0.6});
    P.forEach((p,i)=>{f.dot(p,7,i===0?C.or:C.blau);f.text(V.mul(p,1.16),ABC[i]||String(i+1),'ann',{fontSize:'15px',fill:C.ink,fontWeight:'700'})})};
  function upd(){f.render();$('r6').innerHTML=`\\(\\dfrac{${n}\\cdot${n-1}}{2}=\\dfrac{${n*(n-1)}}{2}=${n*(n-1)/2}\\)<br><span class="hint" style="margin:0">Person A (orange) schüttelt ${n-1} ${n===2?'Hand':'Hände'}. Jede Linie verbindet zwei Personen und zählt nur einmal.</span>`;typesetEl($('r6'))}
  slider('h6n',v=>{n=v;upd()});upd();
})();

/* ---------------- Trainer ---------------- */
runTrainer({
  prod:{label:'Produktregel',gen(){const a=rnd(2,6),b=rnd(2,6),c=rnd(2,5);return{q:`Ein Velo gibt es in ${a} Farben, mit ${b} Rahmengrössen und mit ${c} verschiedenen Schaltungen. Wie viele verschiedene Velos kann man bestellen?`,ziel:'Anzahl:',ph:'Zahl',check:numCheck(a*b*c),sol:`<p>Produktregel: \\(${a}\\cdot${b}\\cdot${c}=${a*b*c}\\)</p>`}}},
  fak:{label:'Anordnen',gen(){const n=rnd(3,7);return{q:`Auf wie viele Arten können sich ${n} Personen in einer Reihe aufstellen?`,ziel:'Anzahl:',ph:'Zahl',check:numCheck(fak(n)),sol:`<p>\\(${n}!=${prodT(n,n)}=${fak(n)}\\)</p>`}}},
  mitw:{label:'Code mit Wiederholung',gen(){const n=pick([2,3,4,5,6,10]),k=rnd(2,n>5?4:5);return{q:`Ein Code besteht aus ${k} Zeichen. Für jede Stelle stehen ${n} verschiedene Zeichen zur Verfügung, Wiederholungen sind erlaubt. Wie viele Codes gibt es?`,ziel:'Anzahl:',ph:'Zahl',check:numCheck(n**k),sol:`<p>Für jede der ${k} Stellen ${n} Möglichkeiten: \\(${n}^{${k}}=${n**k}\\)</p>`}}},
  ohnew:{label:'Auswahl mit Reihenfolge',gen(){const n=rnd(5,10),k=rnd(2,3);return{q:`${n} Läuferinnen starten zu einem Rennen. Wie viele Möglichkeiten gibt es für die Plätze 1 bis ${k}?`,ziel:'Anzahl:',ph:'Zahl',check:numCheck(fallend(n,k)),sol:`<p>Reihenfolge wichtig, ohne Wiederholung: \\(${prodT(n,k)}=${fallend(n,k)}\\)</p>`}}},
  komb:{label:'Auswahl ohne Reihenfolge',gen(){const n=rnd(5,10),k=rnd(2,3);return{q:`Aus ${n} Personen wird ein ${k===2?'Zweierteam':'Dreierteam'} ausgewählt. Wie viele verschiedene Teams sind möglich?`,ziel:'Anzahl:',ph:'Zahl',check:numCheck(binom(n,k)),sol:`<p>Mit Reihenfolge: \\(${prodT(n,k)}=${fallend(n,k)}\\). Jedes Team wurde \\(${k}!=${fak(k)}\\)-mal gezählt: \\(\\dfrac{${fallend(n,k)}}{${fak(k)}}=${binom(n,k)}\\)</p>`}}},
  hand:{label:'Term: Händeschütteln und Turnier',gen(){const n=rnd(5,15);if(Math.random()<0.5)return{q:`${n} Personen begrüssen sich, jede gibt jeder anderen einmal die Hand. Wie viele Händedrücke sind es?`,ziel:'Anzahl:',ph:'Zahl',check:numCheck(n*(n-1)/2),sol:`<p>\\(\\dfrac{n(n-1)}{2}=\\dfrac{${n}\\cdot${n-1}}{2}=${n*(n-1)/2}\\)</p>`};
    return{q:`In einer Liga spielen ${n} Mannschaften, jede gegen jede mit Hin- und Rückspiel. Wie viele Spiele gibt es?`,ziel:'Anzahl:',ph:'Zahl',check:numCheck(n*(n-1)),sol:`<p>\\(n(n-1)=${n}\\cdot${n-1}=${n*(n-1)}\\)</p>`}}},
  gl:{label:'Gleichung aufstellen und lösen',gen(){const t=rnd(1,3);
    if(t===1){const n=rnd(5,14),z=n*(n-1)/2;return{q:`Bei einem Fest stösst jede Person mit jeder anderen einmal an. Die Gläser klingen ${z}-mal. Wie viele Personen sind es?`,ziel:'\\(n=\\)',ph:'Zahl',check:numCheck(n),sol:`<p>\\(\\dfrac{n(n-1)}{2}=${z}\\Rightarrow n(n-1)=${2*z}\\). Zwei aufeinanderfolgende Zahlen: \\(${n}\\cdot${n-1}=${2*z}\\), also \\(n=${n}\\).</p>`}}
    if(t===2){const a=rnd(2,5),b=rnd(2,4),x=rnd(3,9);return{q:`Eine Glacekarte bietet ${a} Bechergrössen, \\(x\\) Sorten und ${b} Toppings. Man wählt von allem genau eines und hat so ${a*b*x} Möglichkeiten. Wie viele Sorten gibt es?`,ziel:'\\(x=\\)',ph:'Zahl',check:numCheck(x),sol:`<p>\\(${a}\\cdot x\\cdot${b}=${a*b*x}\\Rightarrow${a*b}x=${a*b*x}\\Rightarrow x=${x}\\)</p>`}}
    const n=rnd(5,12),z=n*(n-3)/2;return{q:`Ein Vieleck hat ${z} Diagonalen. Wie viele Ecken hat es?`,ziel:'\\(n=\\)',ph:'Zahl',check:numCheck(n),sol:`<p>\\(\\dfrac{n(n-3)}{2}=${z}\\Rightarrow n(n-3)=${2*z}\\). Zwei Zahlen mit Abstand 3: \\(${n}\\cdot${n-3}=${2*z}\\), also \\(n=${n}\\).</p>`}}}
});
runQuiz(['42']);
