/* ======================= Quiz-Fragen Kapitel 4.3 Ähnlichkeit ======================= */
(function(){
  const T=t=>`\\(${t}\\)`;const n2=x=>String(Number(x.toFixed(2)));const uq=A=>A.map((o,i)=>A.indexOf(o)<i?o+' ':o);
  /* Strahlensatzfigur mit Beschriftung */
  function strahl(f,L){const Z={x:-7,y:-3.5},d=V.dir(0.6),A={x:-2,y:-3.5},A2={x:4,y:-3.5},B=V.add(Z,V.mul(d,4.2)),B2=V.add(Z,V.mul(d,4.2*11/5));
    f.seg(Z,{x:6.5,y:-3.5},{c:C.ink,w:1.6});f.seg(Z,V.add(Z,V.mul(d,11)),{c:C.ink,w:1.6});f.seg(A,B,{c:C.blau,w:3});f.seg(A2,B2,{c:C.or,w:3});f.dot(Z,4.5,C.rot);
    const t=(p,s,c)=>{if(s)f.text(p,s,'ann',{fontSize:'15px',fill:c||C.ink,fontWeight:'700'})};t({x:-7.4,y:-3.9},'Z',C.rot);
    t({x:-4.5,y:-4},L.za);t({x:1,y:-4},L.aa);t({x:-1.5,y:-4.8},L.za2);t({x:-1.6,y:-1.6},L.ab,C.blau);t({x:5,y:0},L.a2b2,'#a65b12');
    const n=V.perp(d);t(V.add(V.add(Z,V.mul(d,2.1)),V.mul(n,0.5)),L.zb);t(V.add(V.add(Z,V.mul(d,6.7)),V.mul(n,0.5)),L.bb)}
  const G=[
  /* ---------- Zentrische Streckung ---------- */
  {a:'st',top:'Streckfaktor',gen(){const a=rnd(2,8),k=pick([1.5,2,2.5,3,0.5]);return{q:`Eine Strecke von ${a} cm wird auf eine Strecke von ${n2(a*k)} cm abgebildet. Wie gross ist der Streckfaktor?`,opts:uq([n2(k),n2(1/k),n2(a*k-a),n2(k*k)]),expl:`\\(k=\\dfrac{${n2(a*k)}}{${a}}=${n2(k)}\\) (Bild durch Original).`}}},
  {a:'st',top:'Bildpunkt',gen(){const x=rnd(1,4),y=rnd(1,4),k=pick([2,3,-1,-2]);if(x===y)return this.gen();return{q:`Der Punkt \\(P(${x}\\,|\\,${y})\\) wird am Ursprung mit dem Faktor \\(k=${k}\\) gestreckt. Wo liegt \\(P'\\)?`,opts:[`(${mn(k*x)} | ${mn(k*y)})`,`(${mn(x+k)} | ${mn(y+k)})`,`(${mn(k*y)} | ${mn(k*x)})`,`(${mn(-k*x)} | ${mn(k*y)})`],expl:`Beide Koordinaten mit \\(k\\) multiplizieren: \\((${k}\\cdot${x}\\,|\\,${k}\\cdot${y})\\).`}}},
  {a:'st',top:'Eigenschaften',gen:fact([
    ['Was bleibt bei einer zentrischen Streckung mit \\(k=3\\) gleich?',['die Winkel','die Seitenlängen','die Fläche','der Umfang'],'Die Form bleibt erhalten: Alle Winkel bleiben gleich gross.'],
    ['Eine Figur wird mit \\(k=3\\) gestreckt. Wie ändert sich ihre Fläche?',['sie wird 9-mal so gross','sie wird 3-mal so gross','sie wird 6-mal so gross','sie bleibt gleich'],'Flächen wachsen mit \\(k^2\\).'],
    ['Was bewirkt der Streckfaktor \\(k=\\dfrac12\\)?',['eine Verkleinerung auf die Hälfte','eine Vergrösserung auf das Doppelte','eine Spiegelung','nichts'],'\\(|k|&lt;1\\): Verkleinerung.'],
    ['Was bewirkt der Streckfaktor \\(k=-1\\)?',['eine Punktspiegelung am Zentrum','eine Achsenspiegelung','eine Verkleinerung','nichts'],'Das Bild liegt gleich weit auf der anderen Seite von \\(Z\\).'],
    ['Wie liegen eine Strecke und ihre Bildstrecke bei einer zentrischen Streckung zueinander?',['parallel','senkrecht','immer auf derselben Geraden','beliebig'],'Bildstrecken sind parallel zu den Originalstrecken.'],
    ['Ein Würfel wird mit \\(k=2\\) vergrössert. Wie ändert sich sein Volumen?',['es wird 8-mal so gross','es wird 2-mal so gross','es wird 4-mal so gross','es wird 6-mal so gross'],'Volumen wachsen mit \\(k^3=8\\).']])},
  /* ---------- Ähnliche Figuren ---------- */
  {a:'ae',top:'Fehlende Seite',gen(){const a=rnd(2,6),b=a+rnd(1,4),k=pick([1.5,2,3,2.5]);return{q:`Zwei Dreiecke sind ähnlich. \\(a=${a}\\) cm, \\(b=${b}\\) cm und \\(a'=${n2(a*k)}\\) cm. Wie lang ist \\(b'\\)?`,opts:uq([n2(b*k),n2(b+a*k-a),n2(b*k*k),n2(b/k)]).map(o=>o.trim()+' cm'+(o.endsWith(' ')?' ':'')),expl:`\\(k=${n2(a*k)}:${a}=${n2(k)}\\), also \\(b'=${n2(k)}\\cdot${b}=${n2(b*k)}\\) cm.`}}},
  {a:'ae',top:'Ähnlichkeit erkennen',gen:fact([
    ['Welches Dreieck ist ähnlich zum Dreieck mit den Seiten 3, 4, 5?',['6, 8, 10','4, 5, 6','3, 4, 6','5, 6, 7'],'Alle Seiten mal 2. Addieren derselben Zahl erhält die Form nicht.'],
    ['Wann sind zwei Dreiecke sicher ähnlich?',['wenn sie in zwei Winkeln übereinstimmen','wenn sie eine gleich lange Seite haben','wenn sie den gleichen Umfang haben','wenn sie die gleiche Fläche haben'],'Zwei gleiche Winkel: Der dritte ist auch gleich, die Form stimmt überein.'],
    ['Welche Figuren sind <b>immer</b> ähnlich zueinander?',['zwei Quadrate','zwei Rechtecke','zwei gleichschenklige Dreiecke','zwei Rhomben'],'Alle Quadrate haben dieselbe Form. Auch alle Kreise und alle gleichseitigen Dreiecke.'],
    ['Massstab 1 : 50 000. Wie lang sind 4 cm auf der Karte in Wirklichkeit?',['2 km','200 m','20 km','12.5 km'],'\\(4\\cdot50\\,000\\text{ cm}=200\\,000\\text{ cm}=2\\text{ km}\\).'],
    ['Zwei ähnliche Dreiecke haben den Ähnlichkeitsfaktor \\(k=2\\). Das kleine hat die Fläche 5 cm². Fläche des grossen?',['20 cm²','10 cm²','25 cm²','40 cm²'],'\\(k^2\\cdot5=20\\).'],
    ['Ein Foto 10 cm × 15 cm wird so vergrössert, dass die kurze Seite 30 cm misst. Wie lang ist die lange Seite?',['45 cm','35 cm','40 cm','60 cm'],'\\(k=3\\), also \\(3\\cdot15=45\\).']])},
  /* ---------- Strahlensätze ---------- */
  {a:'sr',top:'1. Strahlensatz',gen(){const za=rnd(2,6),k=pick([1.5,2,2.5]),zb=pick([4,6,8]);return{q:'Die blaue und die orange Strecke sind parallel. Berechne \\(x\\). Die Figur ist nicht massstäblich.',draw:f=>strahl(f,{za:String(za),za2:`ZA′ = ${n2(za*k)}`,zb:String(zb),bb:`ZB′ = x`}),opts:uq([n2(zb*k),n2(zb+za*k-za),n2(zb*k-zb),n2(za*k*zb)]),expl:`1. Strahlensatz: \\(\\dfrac{x}{${zb}}=\\dfrac{${n2(za*k)}}{${za}}\\Rightarrow x=${n2(zb*k)}\\).`}}},
  {a:'sr',top:'2. Strahlensatz',gen(){const za=pick([2,4,5]),aa=pick([2,3,4,6]),ab=pick([2,3,4]);const x=ab*(za+aa)/za;return{q:'Die blaue und die orange Strecke sind parallel. Berechne \\(x\\). Die Figur ist nicht massstäblich.',draw:f=>strahl(f,{za:String(za),aa:String(aa),ab:String(ab),a2b2:'x'}),opts:uq([n2(x),n2(ab*aa/za),n2(ab+aa),n2(ab*(za+aa))]),expl:`Von \\(Z\\) aus messen: \\(${za}+${aa}=${za+aa}\\). 2. Strahlensatz: \\(\\dfrac{x}{${ab}}=\\dfrac{${za+aa}}{${za}}\\Rightarrow x=${n2(x)}\\).`}}},
  {a:'sr',top:'Sätze verstehen',gen:fact([
    ['Was ist die Voraussetzung für die Strahlensätze?',['Die beiden schneidenden Geraden sind parallel.','Die beiden Strahlen stehen senkrecht aufeinander.','Die Strecken sind gleich lang.','Der Winkel bei Z ist 45°.'],'Zwei Strahlen von \\(Z\\) aus, geschnitten von zwei <b>Parallelen</b>.'],
    ['Welche Gleichung ist der 2. Strahlensatz?',[T("\\dfrac{\\overline{A'B'}}{\\overline{AB}}=\\dfrac{\\overline{ZA'}}{\\overline{ZA}}"),T("\\dfrac{\\overline{A'B'}}{\\overline{AB}}=\\dfrac{\\overline{AA'}}{\\overline{ZA}}"),T("\\dfrac{\\overline{ZA'}}{\\overline{ZA}}=\\dfrac{\\overline{ZB}}{\\overline{ZB'}}"),T("\\overline{A'B'}\\cdot\\overline{AB}=\\overline{ZA'}\\cdot\\overline{ZA}")],'Die Parallelstrecken verhalten sich wie die Abstände von \\(Z\\).'],
    ['\\(\\overline{ZA}=3\\), \\(\\overline{ZA\'}=6\\). Wie verhalten sich die Parallelstrecken \\(\\overline{AB}\\) und \\(\\overline{A\'B\'}\\)?',['1 : 2','1 : 3','2 : 3','1 : 1'],'Gleicher Faktor wie auf dem Strahl: \\(6:3=2\\).'],
    ['Gelten die Strahlensätze auch, wenn die Parallelen auf verschiedenen Seiten von \\(Z\\) liegen?',['ja (X-Figur)','nein','nur der erste','nur bei rechtem Winkel'],'Das entspricht einer zentrischen Streckung mit negativem Faktor.']])},
  /* ---------- Anwendungen ---------- */
  {a:'an',top:'Schatten',gen(){const st=pick([1,1.5,2]),ss=pick([1,2,3]),bs=pick([6,9,12,18]);return{q:`Ein ${st} m hoher Stab wirft einen ${ss} m langen Schatten, ein Baum zur gleichen Zeit einen ${bs} m langen. Wie hoch ist der Baum?`,opts:uq([n2(st*bs/ss),n2(ss*bs/st),n2(bs-ss+st),n2(st*bs)]).map(o=>o.trim()+' m'+(o.endsWith(' ')?' ':'')),expl:`\\(\\dfrac{h}{${bs}}=\\dfrac{${st}}{${ss}}\\Rightarrow h=${n2(st*bs/ss)}\\) m.`}}},
  {a:'an',top:'Anwenden',gen:fact([
    ['Warum kann man mit Schatten Höhen bestimmen?',['Sonnenstrahlen sind parallel, es entstehen ähnliche Dreiecke.','Schatten sind immer gleich lang wie der Gegenstand.','Weil der Schatten senkrecht steht.','Weil die Sonne im Zentrum steht.'],'Stab und Baum bilden mit ihren Schatten ähnliche rechtwinklige Dreiecke.'],
    ['Ein Plan hat den Massstab 1 : 100. Ein Zimmer ist auf dem Plan 4 cm × 5 cm gross. Wie gross ist es wirklich?',['20 m²','20 cm²','2000 cm²','200 m²'],'4 m × 5 m = 20 m². Flächen wachsen mit \\(k^2=10\\,000\\).'],
    ['Zwei Orte sind 6 km voneinander entfernt. Wie weit auf einer Karte 1 : 25 000?',['24 cm','2.4 cm','15 cm','150 cm'],'\\(600\\,000\\text{ cm}:25\\,000=24\\text{ cm}\\).'],
    ['Der 2 cm breite Daumen am 60 cm langen Arm deckt genau ein 10 m breites Haus. Entfernung?',['300 m','120 m','30 m','600 m'],'\\(x=0.6\\cdot\\dfrac{10}{0.02}=300\\) m.']])}
  ];
  qzRegister('43',{st:'Zentrische Streckung',ae:'Ähnliche Figuren',sr:'Strahlensätze',an:'Anwendungen'},G);
})();
