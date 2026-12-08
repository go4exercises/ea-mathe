"use strict";
/* ======================= 3.1 Potenzgesetze ======================= */
const sciT=(a,n)=>R`${nf(a,6)}\cdot10^{${n}}`;
function sciOf(x){let n=Math.floor(Math.log10(Math.abs(x)));let a=Number((x/10**n).toPrecision(10));if(Math.abs(a)>=10){a/=10;n++}if(Math.abs(a)<1){a*=10;n--}return{a:Number(a.toPrecision(10)),n}}

/* ---------------- 1 Potenztreppe ---------------- */
(function(){
  let b=2,shown=4;const E=[4,3,2,1,0,-1,-2,-3,-4];
  function row(e){let bed,val;
    if(e>0){bed=Array(e).fill(b).join(R`\cdot `);val=sep(b**e)}
    else if(e===0){bed='1';val='1'}
    else{bed=R`\dfrac{1}{${b}^{${-e}}}=\dfrac{1}{${sep(b**-e).replace(/′/g,R`\,`)}}`;const d=1/b**-e;val=(b===3)?'0.'+String(Math.floor(d*1e5+1e-9)).padStart(5,'0')+'…':sep(Number(d.toPrecision(10)))}
    return`<tr data-e="${e}"><td>\\(${b}^{${e}}\\)</td><td>\\(${bed}\\)</td><td>${val}</td><td class="hint" style="white-space:nowrap">${e<4?'↓ : '+b:''}</td></tr>`}
  function show(){document.querySelectorAll('#p1tab tr[data-e]').forEach((r,i)=>{r.style.display=i<shown?'':'none';r.classList.toggle('on',i===shown-1&&shown>4)})}
  function build(){$('p1tab').innerHTML='<tr><th>Potenz</th><th>Bedeutung</th><th>Wert</th><th></th></tr>'+E.map(row).join('');typesetEl($('p1tab'));show()}
  btnGroup('#potenz [data-b]','b',v=>{b=+v;shown=4;build()});
  $('p1step').addEventListener('click',()=>{if(shown<E.length){shown++;show()}});
  $('p1back').addEventListener('click',()=>{shown=4;show()});
  build();
})();

/* ---------------- 2 Potenzgesetze ---------------- */
stepper('p2',[
  {name:'x³ · x⁴   gleiche Basis, mal',lines:[[R`x^3\cdot x^4`],[R`(x\cdot x\cdot x)\cdot(x\cdot x\cdot x\cdot x)`,'ausschreiben: 3 und 4 Faktoren'],[R`x^{3+4}`,'zusammen 7 Faktoren: Exponenten addieren'],[R`x^7`,'']]},
  {name:'a⁵ : a²   gleiche Basis, durch',lines:[[R`a^5:a^2`],[R`\dfrac{a\cdot a\cdot a\cdot a\cdot a}{a\cdot a}`,'als Bruch ausschreiben'],[R`a^{5-2}`,'zwei Faktoren kürzen: Exponenten subtrahieren'],[R`a^3`,'']]},
  {name:'(y²)³   Potenz einer Potenz',lines:[[R`\left(y^2\right)^3`],[R`y^2\cdot y^2\cdot y^2`,'drei gleiche Faktoren'],[R`y^{2\cdot3}`,'Exponenten multiplizieren'],[R`y^6`,'']]},
  {name:'(2x)³   Potenz eines Produkts',lines:[[R`(2x)^3`],[R`2x\cdot2x\cdot2x`,'ausschreiben'],[R`2^3\cdot x^3`,'jeden Faktor einzeln potenzieren'],[R`8x^3`,'']]},
  {name:'x² : x⁵   negativer Exponent',lines:[[R`x^2:x^5`],[R`x^{2-5}`,'Exponenten subtrahieren'],[R`x^{-3}`,''],[R`\dfrac{1}{x^3}`,'negativer Exponent: Kehrwert']]},
  {name:'(3a²b)² · a⁻³',lines:[[R`\left(3a^2b\right)^2\cdot a^{-3}`],[R`3^2\cdot a^{2\cdot2}\cdot b^2\cdot a^{-3}`,'jeden Faktor der Klammer potenzieren'],[R`9a^4b^2\cdot a^{-3}`,''],[R`9a^{4-3}b^2`,'gleiche Basis: Exponenten addieren'],[R`9ab^2`,'']]},
  {name:'12a⁵b² : (8a²b⁶)',lines:[[R`\dfrac{12a^5b^2}{8a^2b^6}`],[R`\dfrac{12}{8}\cdot a^{5-2}\cdot b^{2-6}`,'Zahlen, a und b getrennt'],[R`\dfrac{3}{2}\,a^3\,b^{-4}`,'Zahlen kürzen'],[R`\dfrac{3a^3}{2b^4}`,'ohne negative Exponenten schreiben']]},
  {name:'(2x⁻²y³)⁻²',lines:[[R`\left(2x^{-2}y^3\right)^{-2}`],[R`2^{-2}\cdot x^{(-2)\cdot(-2)}\cdot y^{3\cdot(-2)}`,'jeden Faktor mit −2 potenzieren'],[R`2^{-2}\,x^4\,y^{-6}`,'Exponenten multiplizieren'],[R`\dfrac{x^4}{4y^6}`,'negative Exponenten in den Nenner']]},
  {name:'(2/3)⁻² · (3/4)²',lines:[[R`\left(\dfrac23\right)^{-2}\cdot\left(\dfrac34\right)^{2}`],[R`\left(\dfrac32\right)^{2}\cdot\left(\dfrac34\right)^{2}`,'negativer Exponent: Kehrwert des Bruchs'],[R`\left(\dfrac32\cdot\dfrac34\right)^{2}`,'gleicher Exponent: Basen multiplizieren'],[R`\left(\dfrac98\right)^{2}`,''],[R`\dfrac{81}{64}`,'']]}]);

/* ---------------- 3 Einsetzprobe ---------------- */
(function(){
  const CL=[
    {l:R`a^2\cdot a^3`,r:R`a^6`,fl:a=>a**2*a**3,fr:a=>a**6,fix:R`a^2\cdot a^3=a^{2+3}=a^5`,why:'Exponenten addieren, nicht multiplizieren.'},
    {l:R`a^2+a^3`,r:R`a^5`,fl:a=>a**2+a**3,fr:a=>a**5,fix:R`a^2+a^3\text{ bleibt stehen}`,why:'Für Summen gibt es kein Potenzgesetz.'},
    {l:R`(a+b)^2`,r:R`a^2+b^2`,fl:(a,b)=>(a+b)**2,fr:(a,b)=>a*a+b*b,fix:R`(a+b)^2=a^2+2ab+b^2`,why:'Binomische Formel: Das gemischte Glied fehlt.'},
    {l:R`\left(a^2\right)^3`,r:R`a^5`,fl:a=>(a**2)**3,fr:a=>a**5,fix:R`\left(a^2\right)^3=a^{2\cdot3}=a^6`,why:'Potenz einer Potenz: Exponenten multiplizieren.'},
    {l:R`(ab)^2`,r:R`a^2b^2`,fl:(a,b)=>(a*b)**2,fr:(a,b)=>a*a*b*b,ok:true,why:'Potenz eines Produkts: jeden Faktor potenzieren.'},
    {l:R`-a^2`,r:R`(-a)^2`,fl:a=>-(a**2),fr:a=>(-a)**2,fix:R`-a^2=-(a\cdot a),\quad(-a)^2=a^2`,why:'Ohne Klammer gehört das Minus nicht zur Basis.'},
    {l:R`a^{-2}`,r:R`-a^2`,fl:a=>a**-2,fr:a=>-(a**2),fix:R`a^{-2}=\dfrac{1}{a^2}`,why:'Negativer Exponent heisst Kehrwert, nicht negative Zahl.'},
    {l:R`a^6:a^2`,r:R`a^3`,fl:a=>a**6/a**2,fr:a=>a**3,fix:R`a^6:a^2=a^{6-2}=a^4`,why:'Exponenten subtrahieren, nicht dividieren.'},
    {l:R`(2a)^3`,r:R`2a^3`,fl:a=>(2*a)**3,fr:a=>2*a**3,fix:R`(2a)^3=2^3a^3=8a^3`,why:'Auch die Zahl 2 wird potenziert.'},
    {l:R`a^3\cdot b^3`,r:R`(ab)^3`,fl:(a,b)=>a**3*b**3,fr:(a,b)=>(a*b)**3,ok:true,why:'Gleicher Exponent: Basen multiplizieren.'},
    {l:R`a^5:a^5`,r:R`0`,fl:a=>a**5/a**5,fr:()=>0,fix:R`a^5:a^5=a^{0}=1`,why:'Eine Zahl durch sich selbst gibt 1.'}];
  const sel=$('p3sel');sel.innerHTML=CL.map((c,j)=>`<option value="${j}">Behauptung ${j+1}</option>`).join('');
  function load(){const c=CL[+sel.value];$('p3t').innerHTML=`\\(${c.l}\\;\\overset{?}{=}\\;${c.r}\\)`;$('p3r').innerHTML='';typesetEl($('p3t'))}
  $('p3go').addEventListener('click',()=>{const c=CL[+sel.value],a=2,b=3;const L=c.fl(a,b),Rr=c.fr(a,b);const two=c.fl.length>1||c.fr.length>1;
    $('p3r').innerHTML=`<p>Mit \\(a=2\\)${two?' und \\(b=3\\)':''}: &nbsp; links \\(${nf(L,4)}\\), rechts \\(${nf(Rr,4)}\\)</p>`+
      (c.ok?`<div class="verdict ja">Gleiche Werte: Die Probe widerlegt die Umformung nicht. Sie ist tatsächlich richtig: ${c.why}</div>`:`<div class="verdict nein">Verschiedene Werte. Die Umformung ist falsch: ${c.why}</div><p>Richtig: \\(${c.fix}\\)</p>`);typesetEl($('p3r'))});
  sel.addEventListener('change',load);load();
})();

/* ---------------- 4 Wissenschaftliche Darstellung ---------------- */
(function(){
  function go(){const raw=$('w4n').value;const x=parseNum(raw);
    if(!isFinite(x)||x<=0){$('w4t').innerHTML='<span class="warn">Gib eine positive Zahl ein, z. B. 0.00042 oder 5600000.</span>';$('w4c').innerHTML='';return}
    const {a,n}=sciOf(x);$('w4t').innerHTML=`${sep(x)} = <b>${nf(a,9)} · 10<sup>${mn(n)}</sup></b>`;
    $('w4c').innerHTML=n===0?'<p>Die Zahl liegt schon zwischen 1 und 10. Der Exponent ist 0.</p>':n>0?`<p>Der Dezimalpunkt wandert um <b>${n}</b> ${n===1?'Stelle':'Stellen'} nach <b>links</b>, bis nur noch eine Ziffer vor dem Punkt steht. Der Exponent ist <b>+${n}</b>.</p>`:
      `<p>Der Dezimalpunkt wandert um <b>${-n}</b> ${n===-1?'Stelle':'Stellen'} nach <b>rechts</b>, bis die erste Ziffer, die nicht null ist, vor dem Punkt steht. Der Exponent ist <b>−${-n}</b>.</p>`}
  $('w4go').addEventListener('click',go);$('w4n').addEventListener('keydown',e=>{if(e.key==='Enter')go()});
  document.querySelectorAll('#wiss [data-n]').forEach(b=>b.addEventListener('click',()=>{$('w4n').value=b.dataset.n;go()}));go();
})();
stepper('w5',[
  {name:'(3 · 10⁴) · (2 · 10⁵)',lines:[[R`\left(3\cdot10^4\right)\cdot\left(2\cdot10^5\right)`],[R`(3\cdot2)\cdot\left(10^4\cdot10^5\right)`,'Vorfaktoren und Zehnerpotenzen getrennt'],[R`6\cdot10^{4+5}`,'Exponenten addieren'],[R`6\cdot10^9`,'']]},
  {name:'(4 · 10⁵) · (6 · 10³)',lines:[[R`\left(4\cdot10^5\right)\cdot\left(6\cdot10^3\right)`],[R`24\cdot10^{8}`,'4 · 6 = 24, Exponenten addieren'],[R`2.4\cdot10^1\cdot10^{8}`,'24 liegt nicht zwischen 1 und 10'],[R`2.4\cdot10^9`,'Punkt eine Stelle nach links, Exponent +1']]},
  {name:'(8 · 10⁻³) : (2 · 10⁴)',lines:[[R`\dfrac{8\cdot10^{-3}}{2\cdot10^{4}}`],[R`\dfrac82\cdot10^{-3-4}`,'Vorfaktoren dividieren, Exponenten subtrahieren'],[R`4\cdot10^{-7}`,'']]},
  {name:'(1.2 · 10⁻⁵) : (4 · 10⁻²)',lines:[[R`\dfrac{1.2\cdot10^{-5}}{4\cdot10^{-2}}`],[R`0.3\cdot10^{-5-(-2)}`,'1.2 : 4 = 0.3'],[R`0.3\cdot10^{-3}`,''],[R`3\cdot10^{-4}`,'Punkt eine Stelle nach rechts, Exponent −1']]},
  {name:'(4 · 10³)²',lines:[[R`\left(4\cdot10^3\right)^2`],[R`4^2\cdot10^{3\cdot2}`,'beide Faktoren potenzieren'],[R`16\cdot10^6`,''],[R`1.6\cdot10^7`,'Punkt eine Stelle nach links, Exponent +1']]},
  {name:'3 · 10⁴ + 5 · 10³',lines:[[R`3\cdot10^4+5\cdot10^3`],[R`3\cdot10^4+0.5\cdot10^4`,'auf die gleiche Zehnerpotenz bringen'],[R`(3+0.5)\cdot10^4`,'Vorfaktoren addieren'],[R`3.5\cdot10^4`,'']]},
  {name:'7.2 · 10⁶ − 4 · 10⁵',lines:[[R`7.2\cdot10^6-4\cdot10^5`],[R`7.2\cdot10^6-0.4\cdot10^6`,'auf die gleiche Zehnerpotenz bringen'],[R`6.8\cdot10^6`,'Vorfaktoren subtrahieren']]}]);

/* ---------------- 6 Quadrat und Wurzel ---------------- */
(function(){
  const f=new Fig($('f6'),{w:640,h:440,s:60,ox:70,oy:400});let A=16,stop=null;
  f.draw=()=>{const s=Math.sqrt(A),sq=Number.isInteger(s);const col=sq?C.gr:C.blau,fill=sq?C.grh:C.hell;
    f.poly(rectPts({x:0,y:0},{x:s,y:s}),{c:col,f:fill,w:2.2});
    f.text({x:s/2,y:Math.max(s/2,0.3)},`A = ${A}`,'ann',{fontSize:'17px',fill:C.ink});
    f.text({x:s/2,y:-0.32},sq?`√${A} = ${s}`:`√${A} ≈ ${s.toFixed(3)}`,'ann',{fontSize:'15px',fill:col,fontWeight:'700'});
    f.text({x:s+0.2,y:s/2},sq?String(s):s.toFixed(3),'ann',{fontSize:'15px',fill:col,textAnchor:'start'});
    for(let k=1;k<=6;k++)f.seg({x:k,y:-0.06},{x:k,y:0.06},{c:C.grau,w:1.2})};
  function upd(){const s=Math.sqrt(A),sq=Number.isInteger(s);$('r6').innerHTML=sq?`Fläche ${A}, Seite \\(\\sqrt{${A}}=${s}\\). ${A} ist eine <b>Quadratzahl</b>.`:`Fläche ${A}, Seite \\(\\sqrt{${A}}\\approx${s.toFixed(4)}\\). Kontrolle: \\(${s.toFixed(4)}^2\\approx${(Number(s.toFixed(4))**2).toFixed(3)}\\)`;typesetEl($('r6'));f.render()}
  slider('q6a',v=>{if(stop){stop();stop=null}A=v;upd()});
  $('q6play').addEventListener('click',()=>{if(stop)stop();stop=tween(9000,t=>{const v=1+Math.round(35*t);if(v!==A){A=v;$('q6a').value=v;upd()}},()=>{stop=null})});
  upd();
})();

/* ---------------- 7 Wurzelterme ---------------- */
stepper('q7',[
  {name:'√x als Potenz',lines:[[R`\sqrt{x}`],[R`\sqrt[2]{x^1}`,'Wurzelexponent 2 und Exponent 1 sichtbar machen'],[R`x^{\frac12}`,'Wurzelexponent in den Nenner']]},
  {name:'∛(x²) als Potenz',lines:[[R`\sqrt[3]{x^2}`],[R`x^{\frac23}`,'Exponent 2 in den Zähler, Wurzelexponent 3 in den Nenner']]},
  {name:'8^(2/3) berechnen',lines:[[R`8^{\frac23}`],[R`\left(\sqrt[3]{8}\right)^2`,'Nenner 3: dritte Wurzel; Zähler 2: Quadrat'],[R`2^2`,'zuerst die Wurzel, die Zahlen bleiben klein'],[R`4`,'']]},
  {name:'16^(−3/4) berechnen',lines:[[R`16^{-\frac34}`],[R`\dfrac{1}{16^{\frac34}}`,'negativer Exponent: Kehrwert'],[R`\dfrac{1}{\left(\sqrt[4]{16}\right)^3}`,''],[R`\dfrac{1}{2^3}`,'vierte Wurzel aus 16 ist 2'],[R`\dfrac18`,'']]},
  {name:'√a · ∛a',lines:[[R`\sqrt{a}\cdot\sqrt[3]{a}`],[R`a^{\frac12}\cdot a^{\frac13}`,'als Potenzen schreiben'],[R`a^{\frac12+\frac13}`,'gleiche Basis: Exponenten addieren'],[R`a^{\frac56}`,'Hauptnenner 6: 3/6 + 2/6'],[R`\sqrt[6]{a^5}`,'zurück in die Wurzelschreibweise']]},
  {name:'1 / √x',lines:[[R`\dfrac{1}{\sqrt{x}}`],[R`\dfrac{1}{x^{\frac12}}`,'Wurzel als Potenz'],[R`x^{-\frac12}`,'Kehrwert: negativer Exponent']]},
  {name:'√(x⁶)',lines:[[R`\sqrt{x^6}`],[R`x^{\frac62}`,'Wurzel als Potenz'],[R`x^3`,'Exponent kürzen (für x ≥ 0)']]},
  {name:'⁴√(a²)',lines:[[R`\sqrt[4]{a^2}`],[R`a^{\frac24}`,''],[R`a^{\frac12}`,'Exponent kürzen'],[R`\sqrt{a}`,'']]},
  {name:'√(∛x)   Wurzel einer Wurzel',lines:[[R`\sqrt{\sqrt[3]{x}}`],[R`\left(x^{\frac13}\right)^{\frac12}`,'von innen nach aussen als Potenz'],[R`x^{\frac13\cdot\frac12}`,'Potenz einer Potenz'],[R`x^{\frac16}`,''],[R`\sqrt[6]{x}`,'']]},
  {name:'√50   teilweise Wurzel ziehen',lines:[[R`\sqrt{50}`],[R`\sqrt{25\cdot2}`,'grösste Quadratzahl als Faktor suchen'],[R`\sqrt{25}\cdot\sqrt{2}`,'Wurzel eines Produkts'],[R`5\sqrt2`,'']]}]);

/* ---------------- 8 Textaufgaben ---------------- */
stepper('t8',[
  {name:'Licht von der Sonne',q:'Das Licht legt in einer Sekunde \\(3\\cdot10^8\\) m zurück. Die Sonne ist \\(1.5\\cdot10^{11}\\) m von der Erde entfernt. Wie lange ist das Licht unterwegs?',noEq:true,
    lines:[[R`t=\dfrac{s}{v}`],[R`t=\dfrac{1.5\cdot10^{11}\text{ m}}{3\cdot10^{8}\text{ m/s}}`,'einsetzen'],[R`t=0.5\cdot10^{11-8}\text{ s}`,'1.5 : 3 = 0.5, Exponenten subtrahieren'],[R`t=0.5\cdot10^{3}\text{ s}=500\text{ s}`,''],[R`t=8\text{ min }20\text{ s}`,'500 = 8 · 60 + 20']]},
  {name:'Bakterien verdoppeln sich',q:'Eine Bakterienkultur verdoppelt sich alle 20 Minuten. Am Anfang sind es 500 Bakterien. Wie viele sind es nach 3 Stunden?',noEq:true,
    lines:[[R`3\text{ h}=180\text{ min}`],[R`n=180:20=9`,'Anzahl Verdoppelungen'],[R`N=500\cdot2^9`,'jede Verdoppelung ist ein Faktor 2'],[R`N=500\cdot512=256\,000`,''],[R`N=2.56\cdot10^5`,'wissenschaftliche Darstellung']]},
  {name:'Papier falten',q:'Ein Blatt Papier ist 0.1 mm dick. Wie dick wäre der Stapel, wenn man das Blatt 20-mal falten könnte?',noEq:true,
    lines:[[R`d_0=0.1\text{ mm}=10^{-4}\text{ m}`],[R`d=10^{-4}\text{ m}\cdot2^{20}`,'jedes Falten verdoppelt die Dicke'],[R`2^{20}=\left(2^{10}\right)^2=1024^2=1\,048\,576`,'Potenz einer Potenz'],[R`d\approx1.05\cdot10^{6}\cdot10^{-4}\text{ m}`,''],[R`d\approx1.05\cdot10^{2}\text{ m}=105\text{ m}`,'höher als ein 30-stöckiges Hochhaus']]},
  {name:'Fotos auf dem Speicher',q:'Ein Foto braucht 4 MB Speicher. Wie viele Fotos haben auf einem Speicher mit 256 GB Platz?',noEq:true,
    lines:[[R`4\text{ MB}=4\cdot10^{6}\text{ B},\quad256\text{ GB}=2.56\cdot10^{11}\text{ B}`],[R`n=\dfrac{2.56\cdot10^{11}}{4\cdot10^{6}}`,'gleiche Einheit, dann dividieren'],[R`n=0.64\cdot10^{5}`,'2.56 : 4 = 0.64, Exponenten subtrahieren'],[R`n=6.4\cdot10^{4}=64\,000`,'']]},
  {name:'Würfel mit 216 cm³',q:'Ein Würfel hat das Volumen 216 cm³. Wie lang ist eine Kante, und wie gross ist seine Oberfläche?',noEq:true,
    lines:[[R`V=s^3=216\text{ cm}^3`],[R`s=\sqrt[3]{216}\text{ cm}=216^{\frac13}\text{ cm}`,'dritte Wurzel ziehen'],[R`s=6\text{ cm}`,'denn 6 · 6 · 6 = 216'],[R`O=6\cdot s^2=6\cdot36\text{ cm}^2=216\text{ cm}^2`,'sechs Quadrate']]},
  {name:'Masse eines Wassermoleküls',q:'18 g Wasser enthalten \\(6.02\\cdot10^{23}\\) Moleküle. Welche Masse hat ein einzelnes Molekül?',noEq:true,
    lines:[[R`m=\dfrac{18\text{ g}}{6.02\cdot10^{23}}`],[R`m=\dfrac{1.8\cdot10^{1}}{6.02\cdot10^{23}}\text{ g}`,'18 als Zehnerpotenz'],[R`m\approx0.299\cdot10^{1-23}\text{ g}`,'1.8 : 6.02 ≈ 0.299'],[R`m\approx2.99\cdot10^{-23}\text{ g}`,'Punkt eine Stelle nach rechts, Exponent −1']]}]);

/* ---------------- Trainer ---------------- */
function parseSci(s){const t=String(s).replace(/\s/g,'').replace(/−/g,'-').replace(',','.').replace(/[·x×]/g,'*');
  let m=t.match(/^(-?\d+(?:\.\d+)?)(?:\*10\^\(?(-?\d+)\)?|e(-?\d+))?$/i);if(m)return{a:+m[1],n:+(m[2]??m[3]??0)};
  m=t.match(/^10\^\(?(-?\d+)\)?$/);if(m)return{a:1,n:+m[1]};return null}
function checkSci(s,a,n){const p=parseSci(s);if(!p)return{ok:false,msg:'Eingabe in der Form 3.2*10^5 oder 4.1*10^-3.'};const v=a*10**n;
  if(Math.abs(p.a*10**p.n-v)>1e-9*Math.abs(v))return{ok:false,msg:'Der Wert stimmt noch nicht.'};
  if(!(Math.abs(p.a)>=1&&Math.abs(p.a)<10))return{ok:false,msg:'Der Wert stimmt, aber der Vorfaktor muss zwischen 1 und 10 liegen.'};return{ok:true}}
const expT=(v,e)=>e===1?v:`${v}^{${e}}`;
runTrainer({
  pot:{label:'Potenz berechnen',gen(){const t=rnd(1,4);
    if(t===1){const b=pick([2,3,4,5,10]),e=rnd(1,b===2?5:3);return{q:`Berechne \\(${b}^{-${e}}\\) als Bruch.`,ziel:'=',ph:'z. B. 1/8',check:numCheck(1/b**e,1e-12),sol:`<p>\\(${b}^{-${e}}=\\dfrac{1}{${b}^{${e}}}=\\dfrac{1}{${b**e}}\\)</p>`}}
    if(t===2){const b=rnd(2,5),e=rnd(2,4),kl=Math.random()<0.5;const v=kl?(-b)**e:-(b**e);return{q:`Berechne \\(${kl?`(-${b})^{${e}}`:`-${b}^{${e}}`}\\).`,ziel:'=',ph:'Zahl',check:numCheck(v),
      sol:kl?`<p>Die Basis ist \\(-${b}\\). ${e%2?'Ungerader':'Gerader'} Exponent: Das Resultat ist ${e%2?'negativ':'positiv'}. \\((-${b})^{${e}}=${v}\\)</p>`:`<p>Ohne Klammer gehört das Minus nicht zur Basis: \\(-${b}^{${e}}=-(${b}^{${e}})=${v}\\)</p>`}}
    if(t===3){const p=pick([[1,2],[2,3],[3,4],[1,3],[2,5],[3,2]]),e=rnd(1,3);const v=(p[1]/p[0])**e;return{q:`Berechne \\(\\left(\\dfrac{${p[0]}}{${p[1]}}\\right)^{-${e}}\\) als Bruch.`,ziel:'=',ph:'z. B. 9/4',check:numCheck(v,1e-12),
      sol:`<p>Kehrwert bilden, dann potenzieren: \\(\\left(\\dfrac{${p[1]}}{${p[0]}}\\right)^{${e}}=${new Q(p[1]**e,p[0]**e).tex()}\\)</p>`}}
    const b=rnd(2,9),m=rnd(2,5);return{q:`Berechne \\(${b}^{${m}}:${b}^{${m}}+${b}^0\\).`,ziel:'=',ph:'Zahl',check:numCheck(2),sol:`<p>\\(${b}^{${m}}:${b}^{${m}}=${b}^{0}=1\\) und \\(${b}^0=1\\), zusammen \\(2\\).</p>`}}},
  ges:{label:'Potenzgesetz: Exponent bestimmen',gen(){const t=rnd(1,4),v=pick(['x','a','y','b']);let m=rnd(-5,7),n=rnd(-4,6);if(m===0)m=3;if(n===0)n=2;let T,e,why;
    if(t===1){T=R`${expT(v,m)}\cdot ${expT(v,n)}`;e=m+n;why=R`${m}+${n<0?`(${n})`:n}=${e}`}
    else if(t===2){T=R`${expT(v,m)}:${expT(v,n)}`;e=m-n;why=R`${m}-${n<0?`(${n})`:n}=${e}`}
    else if(t===3){T=R`\left(${expT(v,m)}\right)^{${n}}`;e=m*n;why=R`${m}\cdot${n<0?`(${n})`:n}=${e}`}
    else{const k=rnd(2,4);T=R`\dfrac{${expT(v,m)}\cdot ${expT(v,k)}}{${expT(v,n)}}`;e=m+k-n;why=R`${m}+${k}-${n<0?`(${n})`:n}=${e}`}
    return{q:`Schreibe als eine Potenz: \\(${T}=${v}^{\\,?}\\). Gib den Exponenten an.`,ziel:'Exponent:',ph:'z. B. −3',check:numCheck(e),sol:`<p>Exponent: \\(${why}\\), also \\(${v}^{${e}}\\)${e<0?` \\(=\\dfrac{1}{${expT(v,-e)}}\\)`:e===0?' \\(=1\\)':''}</p>`}}},
  wiss:{label:'Wissenschaftliche Darstellung',gen(){const a=pick([1.2,2.5,3.6,4.07,5.3,6.02,7.5,8.1,9.46]),n=pick([-7,-6,-5,-4,-3,3,4,5,6,7,8]);const x=Number((a*10**n).toPrecision(6));
    return{q:`Schreibe in wissenschaftlicher Darstellung: ${sep(x)}`,ziel:'=',ph:'z. B. 3.2*10^5',check:s=>checkSci(s,a,n),sol:`<p>Punkt um ${Math.abs(n)} Stellen nach ${n>0?'links':'rechts'}: \\(${sciT(a,n)}\\)</p>`}}},
  rech:{label:'Rechnen mit Zehnerpotenzen',gen(){const mul=Math.random()<0.5;let a,b,m=rnd(-6,8),n=rnd(-6,8);
    if(mul){a=pick([2,3,4,5,6]);b=pick([1.5,2,3,4,5]);const p=a*b,sc=sciOf(p*10**0);const e=m+n+sc.n;
      return{q:`Berechne \\(\\left(${sciT(a,m)}\\right)\\cdot\\left(${sciT(b,n)}\\right)\\) und gib das Resultat in wissenschaftlicher Darstellung an.`,ziel:'=',ph:'z. B. 1.2*10^7',check:s=>checkSci(s,sc.a,e),
        sol:`<p>\\(${a}\\cdot${b}=${nf(p)}\\), Exponenten: \\(${m}+${n<0?`(${n})`:n}=${m+n}\\). Also \\(${sciT(p,m+n)}${sc.n?`=${sciT(sc.a,e)}`:''}\\)</p>`}}
    const pr=pick([[8,2],[9,3],[6,4],[1.2,4],[3,6],[4.5,9],[7.2,8]]);a=pr[0];b=pr[1];const q=a/b,sc=sciOf(q),e=m-n+sc.n;
    return{q:`Berechne \\(\\dfrac{${sciT(a,m)}}{${sciT(b,n)}}\\) und gib das Resultat in wissenschaftlicher Darstellung an.`,ziel:'=',ph:'z. B. 4*10^-7',check:s=>checkSci(s,sc.a,e),
      sol:`<p>\\(${a}:${b}=${nf(q,4)}\\), Exponenten: \\(${m}-${n<0?`(${n})`:n}=${m-n}\\). Also \\(${sciT(q,m-n)}${sc.n?`=${sciT(sc.a,e)}`:''}\\)</p>`}}},
  wur:{label:'Potenz mit Bruch als Exponent berechnen',gen(){const [b,r,k]=pick([[4,2,2],[9,3,2],[16,4,2],[25,5,2],[8,2,3],[27,3,3],[64,4,3],[125,5,3],[16,2,4],[81,3,4],[32,2,5]]);const z=pick([1,1,2,3].filter(q=>gcd(q,k)===1)),neg=Math.random()<0.3;const v=neg?1/r**z:r**z;
    return{q:`Berechne \\(${b}^{${neg?'-':''}\\frac{${z}}{${k}}}\\).`,ziel:'=',ph:neg?'z. B. 1/4':'Zahl',check:numCheck(v,1e-12),
      sol:`<p>${neg?'Negativer Exponent: Kehrwert. ':''}\\(${b}^{\\frac{${z}}{${k}}}=\\left(\\sqrt[${k}]{${b}}\\right)^{${z}}=${r}^{${z}}=${r**z}\\)${neg?`, also \\(\\dfrac{1}{${r**z}}\\)`:''}</p>`}}},
  wexp:{label:'Wurzel als Potenz schreiben',gen(){const v=pick(['x','a','y']),n=pick([2,3,4,5,6]);let m;do{m=rnd(1,7)}while(m===n||gcd(m,n)!==1);const inv=Math.random()<0.25;const e=new Q(inv?-m:m,n);
    const W=n===2?R`\sqrt{${expT(v,m)}}`:R`\sqrt[${n}]{${expT(v,m)}}`;
    return{q:`Schreibe als Potenz: \\(${inv?R`\dfrac{1}{${W}}`:W}=${v}^{\\,?}\\). Gib den Exponenten als gekürzten Bruch an.`,ziel:'Exponent:',ph:'z. B. 2/3',check:numCheck(e.n/e.d,1e-12),
      sol:`<p>Exponent ${m} in den Zähler, Wurzelexponent ${n} in den Nenner${inv?', Kehrwert: Minus':''}: \\(${v}^{${e.d===1?e.n:(e.n<0?'-':'')+R`\frac{${Math.abs(e.n)}}{${e.d}}`}}\\)</p>`}}}
});
runQuiz(['31']);
