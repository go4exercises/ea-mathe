/* ======================= Quiz-Fragen Kapitel 3.2 Ungleichungen, Gleichungssysteme ======================= */
(function(){
  const T=t=>`\\(${t}\\)`;const sg=v=>v<0?`-${-v}`:`+${v}`;const co=(a,v='x')=>a===1?v:a===-1?'-'+v:a+v;
  const lin=(a,b)=>a===0?String(b):co(a)+(b?sg(b):'');
  const sys=(a,b)=>`\\left|\\begin{array}{l}${a}\\\\${b}\\end{array}\\right|`;
  const G=[
  /* ---------- Ungleichungen ---------- */
  {a:'un',top:'Ungleichung lösen',gen(){const a=rnd(2,6),s=rnd(-4,6),b=rnd(-8,8);return{q:`Löse: \\(${lin(a,b)}<${a*s+b}\\)`,opts:[T(`x<${s}`),T(`x>${s}`),T(`x<${s+1}`),T(`x<${-s===s?s-1:-s}`)],expl:`\\(${a}x<${a*s}\\), durch \\(+${a}\\) dividieren: Das Zeichen bleibt. \\(x<${s}\\).`}}},
  {a:'un',top:'Zeichen umdrehen',gen(){const a=rnd(2,6),s=rnd(-4,6),b=rnd(-8,8);return{q:`Löse: \\(${lin(-a,b)}\\ge${-a*s+b}\\)`,opts:[T(`x\\le${s}`),T(`x\\ge${s}`),T(`x\\le${-s===s?s+1:-s}`),T(`x\\ge${-s===s?s-1:-s}`)],expl:`\\(-${a}x\\ge${-a*s}\\). Division durch \\(-${a}\\): Zeichen umdrehen. \\(x\\le${s}\\).`}}},
  {a:'un',top:'Regeln',gen:fact([
    ['Wann muss man das Ungleichheitszeichen umdrehen?',['beim Multiplizieren oder Dividieren mit einer negativen Zahl','beim Subtrahieren einer Zahl','beim Addieren einer negativen Zahl','beim Dividieren durch eine positive Zahl'],'Multiplikation mit einer negativen Zahl spiegelt am Nullpunkt und kehrt die Reihenfolge um.'],
    ['Es gilt \\(a&lt;b\\). Welche Aussage ist dann sicher richtig?',[T('-a>-b'),T('-a<-b'),T('a^2\\lt b^2'),T('a-b>0')],'Mit \\(-1\\) multiplizieren dreht das Zeichen um.'],
    ['Auf dem Zahlenstrahl ist bei 3 ein <b>voller</b> Kreis, der Strahl zeigt nach links. Welche Ungleichung ist dargestellt?',[T('x\\le3'),T('x<3'),T('x\\ge3'),T('x>3')],'Voller Kreis: 3 gehört dazu. Nach links: kleinere Zahlen.'],
    ['Welche Zahl ist <b>keine</b> Lösung von \\(2x-1>5\\)?',['3','4','3.5','10'],'\\(x>3\\). Die 3 selbst gehört nicht dazu: \\(2\\cdot3-1=5\\) ist nicht grösser als 5.'],
    ['Was ist die Lösungsmenge von \\(x+2>x\\)?',[T('\\mathbb{L}=\\mathbb{R}'),T('\\mathbb{L}=\\{\\,\\}'),T('x>2'),T('x>-2')],'\\(|-x\\): \\(2>0\\) ist immer wahr.'],
    ['Was ist die Lösungsmenge von \\(2x&lt;2x-3\\)?',[T('\\mathbb{L}=\\{\\,\\}'),T('\\mathbb{L}=\\mathbb{R}'),T('x<-3'),T('x>3')],'\\(|-2x\\): \\(0<-3\\) ist falsch.']])},
  /* ---------- Grafische Lösung ---------- */
  {a:'gr',top:'Lösung ablesen',gen(){let m1,m2;do{m1=pick([-2,-1,1,2]);m2=pick([-2,-1,-0.5,0.5,1])}while(m1===m2);const x=rnd(-3,3),y=rnd(-2,3);if(m2%1&&x%2)return this.gen();const q1=y-m1*x,q2=y-m2*x;if(Math.abs(q1)>4.5||Math.abs(q2)>4.5)return this.gen();
    return{q:'Lies die Lösung des Gleichungssystems aus der Figur ab.',draw(f){axes(f);gLine(f,m1,q1,{c:C.blau,w:2.4});gLine(f,m2,q2,{c:C.or,w:2.4})},
      opts:[`(${mn(x)} | ${mn(y)})`,`(${mn(y)} | ${mn(x)})`,`(${mn(x+1)} | ${mn(y)})`,`(0 | ${mn(q1)})`].map((o,i,A)=>A.indexOf(o)<i?`(${mn(x-1)} | ${mn(y+i)})`:o),expl:`Die Geraden schneiden sich im Punkt \\((${x}\\,|\\,${y})\\). Zuerst die \\(x\\)-Koordinate, dann die \\(y\\)-Koordinate.`}}},
  {a:'gr',top:'Anzahl Lösungen',gen:fact([
    ['Wie viele Lösungen hat das System \\(y=2x+1\\), \\(y=2x-3\\)?',['keine','genau eine','genau zwei','unendlich viele'],'Gleiche Steigung, verschiedene Achsenabschnitte: parallele Geraden.'],
    ['Wie viele Lösungen hat das System \\(y=3x-1\\), \\(y=-x+4\\)?',['genau eine','keine','genau zwei','unendlich viele'],'Verschiedene Steigungen: Die Geraden schneiden sich in genau einem Punkt.'],
    ['Wie viele Lösungen hat das System \\(x+y=2\\), \\(3x+3y=6\\)?',['unendlich viele','keine','genau eine','genau drei'],'Die zweite Gleichung ist das Dreifache der ersten: dieselbe Gerade.'],
    ['Was bedeutet die Lösung eines linearen Gleichungssystems grafisch?',['Schnittpunkt der beiden Geraden','Schnittpunkt mit der \\(x\\)-Achse','Steigung der Geraden','Abstand der Geraden'],'Nur der Schnittpunkt liegt auf beiden Geraden und erfüllt beide Gleichungen.'],
    ['Zwei Geraden schneiden sich in \\((3\\,|\\,-1)\\). Was ist die Lösung des Systems?',[T('x=3,\;y=-1'),T('x=-1,\;y=3'),T('x=3'),T('y=-1')],'Die Lösung ist das Zahlenpaar: zuerst \\(x\\), dann \\(y\\).']])},
  /* ---------- Verfahren ---------- */
  {a:'ve',top:'Gleichsetzen',gen(){let m1,m2;do{m1=rnd(-3,4);m2=rnd(-3,4)}while(m1===m2||!m1||!m2);const x=rnd(-3,4),y=rnd(-4,6);if(x===y)return this.gen();const q1=y-m1*x,q2=y-m2*x;
    return{q:`Löse: \\(${sys('y='+lin(m1,q1),'y='+lin(m2,q2))}\\)`,opts:[`(${mn(x)} | ${mn(y)})`,`(${mn(y)} | ${mn(x)})`,`(${mn(x+1)} | ${mn(y+m1)})`,`(${mn(-x||2)} | ${mn(y)})`],expl:`Gleichsetzen: \\(${lin(m1,q1)}=${lin(m2,q2)}\\Rightarrow${co(m1-m2)}=${q2-q1}\\Rightarrow x=${x}\\), dann \\(y=${y}\\).`}}},
  {a:'ve',top:'Addieren',gen(){const x=rnd(-3,5),y=rnd(-3,5),a=rnd(1,4),c=rnd(1,4),b=rnd(1,3);if(x===y)return this.gen();
    return{q:`Löse: \\(${sys(`${co(a)}+${co(b,'y')}=${a*x+b*y}`,`${co(c)}-${co(b,'y')}=${c*x-b*y}`)}\\)`,opts:[`(${mn(x)} | ${mn(y)})`,`(${mn(y)} | ${mn(x)})`,`(${mn(x)} | ${mn(-y||1)})`,`(${mn(x+1)} | ${mn(y-1)})`],expl:`Addieren: \\(${a+c}x=${(a+c)*x}\\Rightarrow x=${x}\\). Einsetzen: \\(y=${y}\\).`}}},
  {a:'ve',top:'Verfahren verstehen',gen:fact([
    ['\\(y=2x+1\\) wird in \\(3x+2y=16\\) eingesetzt. Was entsteht?',[T('3x+2(2x+1)=16'),T('3x+2\\cdot2x+1=16'),T('3(2x+1)+2y=16'),T('3x+2x+1=16')],'Der ganze Term für \\(y\\) kommt in eine Klammer.'],
    ['\\(\\text{I: }2x+3y=8\\), \\(\\text{II: }5x-3y=6\\). Was ergibt I + II?',[T('7x=14'),T('7x+6y=14'),T('3x=2'),T('7x=2')],'\\(+3y\\) und \\(-3y\\) heben sich auf.'],
    ['\\(\\text{I: }x+2y=7\\), \\(\\text{II: }3x-y=7\\). Womit multipliziert man II, damit beim Addieren \\(y\\) wegfällt?',['mit 2','mit −2','mit 3','mit −3'],'\\(2\\cdot(-y)=-2y\\) hebt sich mit \\(+2y\\) auf.'],
    ['Beim Lösen eines Systems entsteht \\(0=5\\). Was bedeutet das?',['Das System hat keine Lösung.','Die Lösung ist \\(x=0\\), \\(y=5\\).','Es gibt unendlich viele Lösungen.','Man hat sich sicher verrechnet.'],'Eine falsche Aussage: Kein Zahlenpaar erfüllt beide Gleichungen.'],
    ['Beim Lösen eines Systems entsteht \\(0=0\\). Was bedeutet das?',['Es gibt unendlich viele Lösungen.','Das System hat keine Lösung.','Die Lösung ist \\((0\\,|\\,0)\\).','Man muss ein anderes Verfahren nehmen.'],'Beide Gleichungen beschreiben dieselbe Gerade.']])},
  /* ---------- Textaufgaben ---------- */
  {a:'te',top:'System aufstellen',gen:fact([
    ['3 Kaffee und 2 Gipfeli kosten 17 Fr., 1 Kaffee und 4 Gipfeli kosten 11.50 Fr. Welches Gleichungssystem passt? (\\(x\\): Preis eines Kaffees, \\(y\\): Preis eines Gipfelis, in Fr.)',[T(sys('3x+2y=17','x+4y=11.5')),T(sys('3x+2y=11.5','x+4y=17')),T(sys('2x+3y=17','4x+y=11.5')),T(sys('5xy=17','5xy=11.5'))],'Jeder Einkauf gibt eine Gleichung: Anzahl mal Preis, addiert.'],
    ['20 Tiere, Hühner (\\(x\\)) und Schafe (\\(y\\)), haben zusammen 56 Füsse. Welches Gleichungssystem passt?',[T(sys('x+y=20','2x+4y=56')),T(sys('x+y=56','2x+4y=20')),T(sys('x+y=20','4x+2y=56')),T(sys('2x+4y=20','x+y=56'))],'Köpfe zählen einfach, Füsse zählen 2 und 4.'],
    ['Die Summe zweier Zahlen ist 30, die erste (\\(x\\)) ist um 4 grösser als die zweite (\\(y\\)). Welches Gleichungssystem passt?',[T(sys('x+y=30','x=y+4')),T(sys('x+y=30','y=x+4')),T(sys('x+y=4','x-y=30')),T(sys('xy=30','x=4y'))],'«um 4 grösser»: \\(x=y+4\\).'],
    ['«Höchstens 50 Fr. ausgeben» für \\(x\\) Hefte zu 4 Fr. und eine Mappe zu 12 Fr. Welche Ungleichung passt?',[T('4x+12\\le50'),T('4x+12<50'),T('4x+12\\ge50'),T('4(x+12)\\le50')],'«Höchstens» schliesst 50 mit ein: \\(\\le\\).']])},
  {a:'te',top:'Textaufgabe',gen(){const y=rnd(4,20),d=rnd(2,12),x=y+d;return{q:`Die Summe zweier Zahlen ist ${x+y}, ihre Differenz ${d}. Wie heisst die grössere Zahl?`,opts:[String(x),String(y),String((x+y)/2),String(x+d)],expl:`\\(x+y=${x+y}\\) und \\(x-y=${d}\\) addieren: \\(2x=${2*x}\\Rightarrow x=${x}\\).`}}}
  ];
  qzRegister('32',{un:'Ungleichungen',gr:'Grafische Lösung',ve:'Rechnerische Verfahren',te:'Textaufgaben'},G);
})();
