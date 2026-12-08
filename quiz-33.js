/* ======================= Quiz-Fragen Kapitel 3.3 Geometrie: Berechnungen ======================= */
(function(){
  const T=t=>`\\(${t}\\)`;const r2=x=>String(Number(x.toFixed(2)));
  /* rechtwinkliges Dreieck mit Beschriftung der Seiten */
  function tri(f,la,lb,lc){const A={x:-4,y:-3},B={x:4,y:-3},Cc={x:4,y:3};f.poly([A,B,Cc],{c:C.ink,w:2.4,f:'#f2f7fb'});f.rmark(B,PI/2,0.6);
    f.text({x:0,y:-3.5},la,'ann',{fontSize:'16px',fill:C.ink});f.text({x:4.9,y:0},lb,'ann',{fontSize:'16px',fill:C.ink});f.text({x:-0.7,y:0.6},lc,'ann',{fontSize:'16px',fill:C.rot})}
  const TR=[[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[7,24,25],[12,16,20],[20,21,29]];
  const G=[
  /* ---------- Pythagoras ---------- */
  {a:'py',top:'Hypotenuse',gen(){const [a,b,c]=pick(TR);return{q:'Wie lang ist die Seite mit dem roten Fragezeichen (in cm)? Die Figur ist nicht massstäblich.',draw:f=>tri(f,`${a} cm`,`${b} cm`,'?'),opts:[String(c),String(a+b),r2(Math.sqrt(a*b)),String(c+2)],expl:`\\(c^2=${a}^2+${b}^2=${c*c}\\), also \\(c=${c}\\) cm.`}}},
  {a:'py',top:'Kathete',gen(){const [a,b,c]=pick(TR);return{q:'Wie lang ist die Seite mit dem Fragezeichen (in cm)? Die Figur ist nicht massstäblich.',draw:f=>tri(f,'?',`${b} cm`,`${c} cm`),opts:[String(a),String(c-b),r2(Math.hypot(b,c)),String(a+1)].map((o,i,A)=>A.indexOf(o)<i?String(a+i+1):o),expl:`Kathete gesucht: \\(a^2=${c}^2-${b}^2=${a*a}\\), also \\(a=${a}\\) cm.`}}},
  {a:'py',top:'Rechtwinklig?',gen(){const ok=Math.random()<0.5;const [a,b,c]=pick(TR.slice(0,6));const c2=ok?c:c+1;return{q:`Ein Dreieck hat die Seiten ${a} cm, ${b} cm und ${c2} cm. Ist es rechtwinklig?`,
    opts:ok?[`ja, denn ${a}² + ${b}² = ${c2}²`,`nein, denn ${a}² + ${b}² ≠ ${c2}²`,`ja, denn ${a} + ${b} > ${c2}`,'das lässt sich nicht entscheiden']:[`nein, denn ${a}² + ${b}² ≠ ${c2}²`,`ja, denn ${a}² + ${b}² = ${c2}²`,`ja, denn ${a} + ${b} > ${c2}`,'das lässt sich nicht entscheiden'],
    expl:`\\(${a}^2+${b}^2=${a*a+b*b}\\) und \\(${c2}^2=${c2*c2}\\). ${ok?'Gleich: rechtwinklig (Umkehrung des Satzes).':'Nicht gleich: nicht rechtwinklig.'}`}}},
  {a:'py',top:'Begriffe',gen:fact([
    ['Welche Seite ist im rechtwinkligen Dreieck die Hypotenuse?',['die Seite gegenüber dem rechten Winkel','die kürzeste Seite','die Seite, die am rechten Winkel anliegt','die waagrechte Seite'],'Die Hypotenuse liegt dem rechten Winkel gegenüber und ist immer die längste Seite.'],
    ['Im Dreieck \\(PQR\\) liegt der rechte Winkel bei \\(Q\\). Wie lautet der Satz des Pythagoras?',[T('\\overline{PQ}^2+\\overline{QR}^2=\\overline{PR}^2'),T('\\overline{PQ}^2+\\overline{PR}^2=\\overline{QR}^2'),T('\\overline{PR}^2+\\overline{QR}^2=\\overline{PQ}^2'),T('\\overline{PQ}+\\overline{QR}=\\overline{PR}')],'Die Hypotenuse \\(PR\\) liegt gegenüber von \\(Q\\) und steht allein.'],
    ['Was ist \\(\\sqrt{3^2+4^2}\\)?',['5','7','3.5','25'],'\\(\\sqrt{9+16}=\\sqrt{25}=5\\). Die Wurzel darf nicht einzeln aus den Summanden gezogen werden.'],
    ['Die Katheten werden beide verdoppelt. Was passiert mit der Hypotenuse?',['sie verdoppelt sich','sie vervierfacht sich','sie wird um 2 länger','sie wird \\(\\sqrt2\\)-mal so lang'],'\\(\\sqrt{(2a)^2+(2b)^2}=\\sqrt{4(a^2+b^2)}=2c\\).']])},
  /* ---------- Höhensatz, Kathetensatz ---------- */
  {a:'hk',top:'Höhensatz',gen(){const [p,q]=pick([[1,4],[2,8],[4,9],[3,12],[1,9],[4,16],[2,18],[9,16]]);const h=Math.sqrt(p*q);return{q:`Im rechtwinkligen Dreieck sind die Hypotenusenabschnitte \\(p=${p}\\) cm und \\(q=${q}\\) cm. Wie lang ist die Höhe \\(h\\)?`,opts:[`${h} cm`,`${p*q} cm`,`${(p+q)/2} cm`,`${r2(Math.hypot(p,q))} cm`],expl:`\\(h^2=p\\cdot q=${p*q}\\), also \\(h=${h}\\) cm.`}}},
  {a:'hk',top:'Kathetensatz',gen(){const [c,p]=pick([[9,4],[16,4],[25,9],[25,16],[20,5],[18,2],[12,3]]);const a=Math.sqrt(c*p);return{q:`Hypotenuse \\(c=${c}\\) cm, anliegender Hypotenusenabschnitt \\(p=${p}\\) cm. Wie lang ist die Kathete \\(a\\)?`,opts:[`${a} cm`,`${c*p} cm`,`${c-p} cm`,`${r2(Math.sqrt(c*c-p*p))} cm`],expl:`\\(a^2=c\\cdot p=${c*p}\\), also \\(a=${a}\\) cm.`}}},
  {a:'hk',top:'Sätze kennen',gen:fact([
    ['Welche Gleichung ist der Höhensatz?',[T('h^2=p\\cdot q'),T('h^2=p+q'),T('h=p\\cdot q'),T('h^2=c\\cdot p')],'Das Quadrat über der Höhe ist gleich gross wie das Rechteck aus den beiden Hypotenusenabschnitten.'],
    ['Welche Gleichung ist ein Kathetensatz?',[T('b^2=c\\cdot q'),T('b^2=p\\cdot q'),T('b^2=c\\cdot h'),T('b=c\\cdot q')],'Kathetenquadrat = Hypotenuse mal anliegender Abschnitt.'],
    ['Wie lässt sich die Höhe \\(h\\) auf die Hypotenuse aus \\(a\\), \\(b\\), \\(c\\) berechnen?',[T('h=\\dfrac{a\\cdot b}{c}'),T('h=\\dfrac{a+b}{c}'),T('h=\\dfrac{c}{a\\cdot b}'),T('h=\\sqrt{a\\cdot b}')],'Die Fläche ist \\(\\dfrac{ab}{2}=\\dfrac{ch}{2}\\).'],
    ['\\(p=3\\) cm, \\(q=9\\) cm. Wie lang ist die Hypotenuse?',['12 cm','27 cm',r2(Math.sqrt(27))+' cm',r2(Math.sqrt(90))+' cm'],'\\(c=p+q\\).']])},
  /* ---------- Anwendungen ---------- */
  {a:'an',top:'Diagonale',gen(){const [a,b,c]=pick(TR);return{q:`Ein Rechteck ist ${b} cm lang und ${a} cm breit. Wie lang ist die Diagonale?`,opts:[`${c} cm`,`${a+b} cm`,`${a*b/2} cm`,`${c-1} cm`],expl:`\\(d=\\sqrt{${b}^2+${a}^2}=\\sqrt{${c*c}}=${c}\\) cm.`}}},
  {a:'an',top:'Versteckte Dreiecke',gen:fact([
    ['Wie lang ist die Diagonale eines Quadrats mit der Seite \\(s\\)?',[T('s\\sqrt2'),T('2s'),T('s\\sqrt3'),T('\\dfrac{s}{2}\\sqrt2')],'\\(d^2=s^2+s^2=2s^2\\).'],
    ['Wie hoch ist ein gleichseitiges Dreieck mit der Seite 2 cm?',[T('\\sqrt3\\text{ cm}'),T('2\\text{ cm}'),T('\\sqrt5\\text{ cm}'),T('1\\text{ cm}')],'\\(h^2=2^2-1^2=3\\).'],
    ['Eine 5 m lange Leiter steht 3 m von der Wand entfernt. Wie hoch reicht sie?',['4 m','2 m',r2(Math.sqrt(34))+' m','8 m'],'\\(h^2=25-9=16\\).'],
    ['Wie weit ist der Punkt \\(P(3\\,|\\,4)\\) vom Nullpunkt entfernt?',['5','7','3.5','12'],'\\(\\sqrt{3^2+4^2}=5\\).'],
    ['Ein gleichschenkliges Dreieck hat die Basis 6 cm und die Schenkel 5 cm. Wie gross ist die Höhe auf die Basis?',['4 cm','3 cm',r2(Math.sqrt(11))+' cm',r2(Math.sqrt(61))+' cm'],'Die Höhe halbiert die Basis: \\(h^2=5^2-3^2=16\\).'],
    ['Ein Rhombus hat die Diagonalen 6 cm und 8 cm. Wie lang ist eine Seite?',['5 cm','7 cm','10 cm','4.8 cm'],'Die Diagonalen halbieren sich rechtwinklig: \\(\\sqrt{3^2+4^2}=5\\).']])},
  /* ---------- Flächen ---------- */
  {a:'fl',top:'Trapez',gen(){const a=rnd(6,14),c=rnd(2,a-2),h=rnd(2,4)*2;return{q:`Trapez mit \\(a=${a}\\) cm, \\(c=${c}\\) cm (parallel) und der Höhe \\(h=${h}\\) cm. Wie gross ist die Fläche?`,opts:[`${(a+c)/2*h} cm²`,`${(a+c)*h} cm²`,`${a*c*h/2} cm²`,`${a*h} cm²`],expl:`\\(A=\\dfrac{${a}+${c}}{2}\\cdot${h}=${(a+c)/2*h}\\text{ cm}^2\\).`}}},
  {a:'fl',top:'Kreis',gen(){const r=rnd(2,9);return{q:`Wie gross ist die Fläche eines Kreises mit dem <b>Durchmesser</b> ${2*r} cm?`,opts:[T(`${r*r}\\pi\\text{ cm}^2`),T(`${4*r*r}\\pi\\text{ cm}^2`),T(`${2*r}\\pi\\text{ cm}^2`),T(`${r}\\pi\\text{ cm}^2`)],expl:`Radius \\(r=${r}\\) cm, \\(A=\\pi r^2=${r*r}\\pi\\approx${r2(PI*r*r)}\\text{ cm}^2\\).`}}},
  {a:'fl',top:'Formeln und Zerlegen',gen:fact([
    ['Wie gross ist die Fläche eines rechtwinkligen Dreiecks mit den Katheten 6 cm und 8 cm?',['24 cm²','48 cm²','14 cm²','30 cm²'],'\\(A=\\dfrac{6\\cdot8}{2}\\). Die Katheten sind Grundseite und Höhe.'],
    ['Ein Rhombus hat die Diagonalen 10 cm und 6 cm. Fläche?',['30 cm²','60 cm²','16 cm²','32 cm²'],'\\(A=\\dfrac{e\\cdot f}{2}=30\\).'],
    ['Aus einem Rechteck 10 cm × 6 cm wird in einer Ecke ein Quadrat mit der Seite 2 cm weggeschnitten. Fläche des Rests?',['56 cm²','64 cm²','58 cm²','52 cm²'],'\\(60-4=56\\). Ergänzen und subtrahieren.'],
    ['Welchen Anteil der Kreisfläche hat ein Sektor mit dem Winkel 90°?',['einen Viertel','einen Drittel','die Hälfte','einen Neuntel'],'\\(\\dfrac{90^\\circ}{360^\\circ}=\\dfrac14\\).'],
    ['Die Seitenlänge eines Quadrats wird verdreifacht. Wie ändert sich die Fläche?',['sie wird 9-mal so gross','sie wird 3-mal so gross','sie wird 6-mal so gross','sie wird 27-mal so gross'],'\\((3s)^2=9s^2\\).'],
    ['Wie viele cm² sind 1 m²?',['10′000','100','1000','1′000′000'],'\\(100\\text{ cm}\\cdot100\\text{ cm}\\).']])}
  ];
  qzRegister('33',{py:'Pythagoras',hk:'Höhensatz, Kathetensatz',an:'Anwendungen',fl:'Flächen'},G);
})();
