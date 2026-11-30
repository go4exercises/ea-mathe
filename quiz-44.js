/* ======================= Quiz-Fragen Kapitel 4.4 Körperberechnungen ======================= */
(function(){
  const T=t=>`\\(${t}\\)`;const n2=x=>String(Number(x.toFixed(2)));const uq=(A,u)=>A.map((o,i)=>(A.indexOf(o)<i?String(Number(o)+i+1):o)+' '+u);
  const G=[
  /* ---------- Quader, Würfel ---------- */
  {a:'qu',top:'Volumen',gen(){const a=rnd(2,9),b=rnd(2,7),c=rnd(2,6);return{q:`Ein Quader hat die Kanten ${a} cm, ${b} cm und ${c} cm. Wie gross ist das Volumen?`,opts:uq([a*b*c,2*(a*b+a*c+b*c),a+b+c,a*b+c].map(String),'cm³'),expl:`\\(V=${a}\\cdot${b}\\cdot${c}=${a*b*c}\\text{ cm}^3\\).`}}},
  {a:'qu',top:'Oberfläche',gen(){const a=rnd(2,8),b=rnd(2,6),c=rnd(2,5);const O=2*(a*b+a*c+b*c);return{q:`Ein Quader hat die Kanten ${a} cm, ${b} cm und ${c} cm. Wie gross ist die Oberfläche?`,opts:uq([O,O/2,a*b*c,4*(a+b+c)].map(String),'cm²'),expl:`\\(O=2\\,(${a*b}+${a*c}+${b*c})=${O}\\text{ cm}^2\\).`}}},
  {a:'qu',top:'Würfel und Einheiten',gen:fact([
    ['Ein Würfel hat die Kante 3 cm. Volumen und Oberfläche?',['27 cm³ und 54 cm²','9 cm³ und 54 cm²','27 cm³ und 36 cm²','27 cm³ und 27 cm²'],'\\(V=3^3=27\\), \\(O=6\\cdot3^2=54\\).'],
    ['Wie viele Liter fasst ein Würfel mit der Kante 1 m?',['1000','100','10','1'],'\\(1\\text{ m}^3=1000\\text{ dm}^3=1000\\text{ Liter}\\).'],
    ['Wie viele cm³ sind 1 Liter?',['1000','100','10','10′000'],'\\(1\\text{ Liter}=1\\text{ dm}^3=10\\cdot10\\cdot10\\text{ cm}^3\\).'],
    ['Die Kante eines Würfels wird verdoppelt. Wie ändert sich das Volumen?',['es wird 8-mal so gross','es wird 2-mal so gross','es wird 4-mal so gross','es wird 6-mal so gross'],'\\((2a)^3=8a^3\\).'],
    ['Wie lang ist die Raumdiagonale eines Würfels mit der Kante \\(a\\)?',[T('a\\sqrt3'),T('a\\sqrt2'),T('3a'),T('2a')],'\\(\\sqrt{a^2+a^2+a^2}=a\\sqrt3\\).'],
    ['Ein Würfel hat die Oberfläche 96 cm². Wie lang ist eine Kante?',['4 cm','16 cm','8 cm','6 cm'],'\\(6a^2=96\\Rightarrow a^2=16\\).']])},
  /* ---------- Prisma, Zylinder ---------- */
  {a:'pz',top:'Zylinder',gen(){const r=rnd(2,6),h=rnd(3,10);return{q:`Ein Zylinder hat den Radius ${r} cm und die Höhe ${h} cm. Wie gross ist das Volumen?`,opts:[T(`${r*r*h}\\pi\\text{ cm}^3`),T(`${2*r*h}\\pi\\text{ cm}^3`),T(`${r*h}\\pi\\text{ cm}^3`),T(`${r*r*h*2}\\pi\\text{ cm}^3`)],expl:`\\(V=\\pi r^2h=\\pi\\cdot${r*r}\\cdot${h}=${r*r*h}\\pi\\approx${n2(PI*r*r*h)}\\text{ cm}^3\\).`}}},
  {a:'pz',top:'Prisma',gen(){const G0=rnd(5,30),h=rnd(3,12);return{q:`Ein Prisma hat die Grundfläche ${G0} cm² und die Höhe ${h} cm. Wie gross ist das Volumen?`,opts:uq([G0*h,G0*h/3,G0+h,2*G0*h].map(n=>n2(n)),'cm³'),expl:`\\(V=G\\cdot h=${G0}\\cdot${h}=${G0*h}\\text{ cm}^3\\).`}}},
  {a:'pz',top:'Mantel und Formeln',gen:fact([
    ['Welche Form hat der abgewickelte Mantel eines Zylinders?',['Rechteck','Kreis','Kreissektor','Trapez'],'Ein Rechteck mit den Seiten \\(2\\pi r\\) (Umfang) und \\(h\\).'],
    ['Wie berechnet man den Mantel eines Prismas?',['Umfang der Grundfläche mal Höhe','Grundfläche mal Höhe','zweimal Grundfläche','Grundfläche mal Umfang'],'\\(M=u\\cdot h\\): Alle Seitenrechtecke nebeneinander ergeben ein grosses Rechteck.'],
    ['Formel für die Oberfläche eines Zylinders?',[T('2\\pi r^2+2\\pi rh'),T('\\pi r^2+2\\pi rh'),T('\\pi r^2h'),T('2\\pi r^2h')],'Zwei Kreise plus Mantel.'],
    ['Ein Zylinder und ein Prisma haben dieselbe Grundfläche und dieselbe Höhe. Was gilt für ihre Volumen?',['sie sind gleich','der Zylinder ist grösser','das Prisma ist grösser','das hängt von der Form ab'],'\\(V=G\\cdot h\\) gilt für beide.'],
    ['Der Radius eines Zylinders wird verdoppelt, die Höhe bleibt. Das Volumen wird …',['4-mal so gross','2-mal so gross','8-mal so gross','6-mal so gross'],'\\(r\\) steht im Quadrat: \\((2r)^2=4r^2\\).']])},
  /* ---------- Pyramide, Kegel ---------- */
  {a:'pk',top:'Pyramide',gen(){const a=pick([3,6,9,12]),h=rnd(2,10);return{q:`Eine quadratische Pyramide hat die Grundkante ${a} cm und die Höhe ${h} cm. Volumen?`,opts:uq([a*a*h/3,a*a*h,a*h/3,a*a*h/2].map(n=>n2(n)),'cm³'),expl:`\\(V=\\dfrac13\\cdot${a}^2\\cdot${h}=${a*a*h/3}\\text{ cm}^3\\).`}}},
  {a:'pk',top:'Kegel',gen(){const r=pick([3,6]),h=rnd(2,9);return{q:`Ein Kegel hat den Radius ${r} cm und die Höhe ${h} cm. Volumen?`,opts:[T(`${r*r*h/3}\\pi\\text{ cm}^3`),T(`${r*r*h}\\pi\\text{ cm}^3`),T(`${r*h}\\pi\\text{ cm}^3`),T(`${r*r*h/3*2}\\pi\\text{ cm}^3`)],expl:`\\(V=\\dfrac13\\pi r^2h=\\dfrac13\\pi\\cdot${r*r}\\cdot${h}=${r*r*h/3}\\pi\\approx${n2(PI*r*r*h/3)}\\text{ cm}^3\\).`}}},
  {a:'pk',top:'Schräge Längen',gen(){const [r,h,s]=pick([[3,4,5],[5,12,13],[6,8,10],[8,15,17]]);return{q:`Ein Kegel hat den Radius ${r} cm und die Höhe ${h} cm. Wie lang ist die Mantellinie \\(s\\)?`,opts:uq([s,r+h,h-r+1,s+2].map(String),'cm'),expl:`\\(s=\\sqrt{${h}^2+${r}^2}=${s}\\) cm (Pythagoras).`}}},
  {a:'pk',top:'Ein Drittel',gen:fact([
    ['Wie oft muss man einen Kegel füllen, um einen Zylinder mit gleicher Grundfläche und Höhe zu füllen?',['3-mal','2-mal','4-mal','π-mal'],'\\(V_{\\text{Kegel}}=\\dfrac13V_{\\text{Zylinder}}\\).'],
    ['Eine Pyramide und ein Prisma haben gleiche Grundfläche und Höhe. Das Prisma hat 90 cm³. Volumen der Pyramide?',['30 cm³','45 cm³','270 cm³','60 cm³'],'Ein Drittel.'],
    ['Formel für den Mantel eines Kegels?',[T('\\pi rs'),T('2\\pi rh'),T('\\pi r^2s'),T('\\dfrac13\\pi rs')],'\\(s\\) ist die Mantellinie.'],
    ['Aus wie vielen Flächen besteht die Oberfläche einer quadratischen Pyramide?',['5: ein Quadrat und vier Dreiecke','4 Dreiecke','6','5: zwei Quadrate und drei Dreiecke'],'Grundfläche plus vier Seitendreiecke.'],
    ['Wie berechnet man die Seitenhöhe \\(h_s\\) einer quadratischen Pyramide?',[T('h_s^2=h^2+\\left(\\tfrac a2\\right)^2'),T('h_s^2=h^2+a^2'),T('h_s=h+\\tfrac a2'),T('h_s^2=h^2-\\left(\\tfrac a2\\right)^2')],'Rechtwinkliges Dreieck aus Höhe, halber Grundkante und Seitenhöhe.']])},
  /* ---------- Kugel ---------- */
  {a:'ku',top:'Kugel',gen(){const r=pick([6,9]);return{q:`Eine Kugel hat den Radius ${r} cm. Volumen?`,opts:[T(`${4*r**3/3}\\pi\\text{ cm}^3`),T(`${4*r*r}\\pi\\text{ cm}^3`),T(`${r**3}\\pi\\text{ cm}^3`),T(`${4*r**3}\\pi\\text{ cm}^3`)],expl:`\\(V=\\dfrac43\\pi r^3=\\dfrac43\\pi\\cdot${r**3}=${4*r**3/3}\\pi\\approx${n2(4/3*PI*r**3)}\\text{ cm}^3\\).`}}},
  {a:'ku',top:'Kugel verstehen',gen:fact([
    ['Formel für die Oberfläche der Kugel?',[T('4\\pi r^2'),T('\\dfrac43\\pi r^3'),T('2\\pi r^2'),T('\\pi r^2')],'Viermal die Fläche des Grosskreises.'],
    ['Der Radius einer Kugel wird verdoppelt. Wie ändert sich das Volumen?',['8-mal so gross','2-mal so gross','4-mal so gross','6-mal so gross'],'\\(r\\) steht in der dritten Potenz.'],
    ['Welchen Anteil des umbeschriebenen Zylinders füllt eine Kugel?',['zwei Drittel','einen Drittel','die Hälfte','drei Viertel'],'\\(\\dfrac43\\pi r^3:2\\pi r^3=\\dfrac23\\).'],
    ['Eine Kugel hat den <b>Durchmesser</b> 10 cm. Oberfläche?',[T('100\\pi\\text{ cm}^2'),T('400\\pi\\text{ cm}^2'),T('25\\pi\\text{ cm}^2'),T('50\\pi\\text{ cm}^2')],'\\(r=5\\): \\(4\\pi\\cdot25=100\\pi\\).']])},
  /* ---------- Rechnen ---------- */
  {a:'re',top:'Umkehraufgabe',gen(){const a=rnd(3,8),b=rnd(2,6),c=rnd(2,9);return{q:`Ein Quader mit der Grundfläche ${a} cm × ${b} cm hat das Volumen ${a*b*c} cm³. Wie hoch ist er?`,opts:uq([c,a*b*c-a*b,c+1,a*b].map(String),'cm'),expl:`\\(c=\\dfrac{${a*b*c}}{${a}\\cdot${b}}=${c}\\) cm.`}}},
  {a:'re',top:'Anwenden',gen:fact([
    ['Ein Aquarium ist 50 cm lang, 30 cm breit und 40 cm hoch. Wie viele Liter fasst es?',['60','6','600','120'],'\\(50\\cdot30\\cdot40=60\\,000\\text{ cm}^3=60\\text{ Liter}\\).'],
    ['Ein Eisenwürfel mit der Kante 10 cm hat die Dichte 7.9 g/cm³. Masse?',['7.9 kg','79 kg','790 g','0.79 kg'],'\\(1000\\text{ cm}^3\\cdot7.9\\text{ g/cm}^3=7900\\text{ g}\\).'],
    ['Wofür braucht man die Oberfläche eines Körpers?',['für die Menge Farbe zum Anstreichen','für den Inhalt in Litern','für die Masse','für die Raumdiagonale'],'Die Oberfläche ist die Summe aller Begrenzungsflächen.'],
    ['Ein Turm besteht aus einem Zylinder und einem Kegel als Dach. Wie berechnet man sein Volumen?',['beide Volumen addieren','beide Volumen multiplizieren','Zylinder minus Kegel','Mantel mal Höhe'],'Zusammengesetzte Körper: Teilvolumen addieren.'],
    ['In welcher Einheit gibt man ein Volumen an?',['cm³','cm²','cm','kg'],'Länge mal Länge mal Länge.']])}
  ];
  qzRegister('44',{qu:'Quader, Würfel',pz:'Prisma, Zylinder',pk:'Pyramide, Kegel',ku:'Kugel (freiwillig)',re:'Rechnen mit Körpern'},G);
})();
