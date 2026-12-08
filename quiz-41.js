/* ======================= Quiz-Fragen Kapitel 4.1 Lineare Funktionen ======================= */
(function(){
  const T=t=>`\\(${t}\\)`;const pt=(x,y)=>`(${mn(x)} | ${mn(y)})`;const fr=(n,d)=>{const q=new Q(n,d);return q.d===1?String(q.n):(q.n<0?'-':'')+`\\dfrac{${Math.abs(q.n)}}{${q.d}}`};
  const G=[
  /* ---------- Koordinatensystem ---------- */
  {a:'ko',top:'Punkt ablesen',gen(){const x=rnd(-6,6)||2,y=rnd(-4,4)||-3;if(Math.abs(x)===Math.abs(y))return this.gen();return{q:'Welche Koordinaten hat der Punkt P?',draw(f){axes(f);f.dot({x,y},5.5,C.rot);f.text({x:x+0.5,y:y+0.5},'P','lbl sm')},opts:[pt(x,y),pt(y,x),pt(-x,y),pt(x,-y)],expl:`Zuerst die \\(x\\)-Koordinate (waagrecht): ${mn(x)}, dann die \\(y\\)-Koordinate (senkrecht): ${mn(y)}.`}}},
  {a:'ko',top:'Quadranten',gen:fact([
    ['In welchem Quadranten liegt \\(P(-3\\,|\\,2)\\)?',['II','I','III','IV'],'\\(x\\) negativ (links), \\(y\\) positiv (oben): II. Quadrant.'],
    ['In welchem Quadranten liegt \\(P(4\\,|\\,-1)\\)?',['IV','I','II','III'],'\\(x\\) positiv (rechts), \\(y\\) negativ (unten): IV. Quadrant.'],
    ['Wo liegt der Punkt \\(P(0\\,|\\,-5)\\)?',['auf der \\(y\\)-Achse','auf der \\(x\\)-Achse','im III. Quadranten','im Ursprung'],'\\(x=0\\): Der Punkt liegt auf der \\(y\\)-Achse.'],
    ['\\(P(2\\,|\\,-3)\\) wird an der \\(x\\)-Achse gespiegelt. Bildpunkt?',[pt(2,3),pt(-2,-3),pt(-2,3),pt(-3,2)],'Beim Spiegeln an der \\(x\\)-Achse wechselt \\(y\\) das Vorzeichen.']])},
  /* ---------- Funktion und Graph ---------- */
  {a:'fu',top:'Gleichung zum Graphen',gen(){const m=pick([-2,-1,-0.5,0.5,1,2]),q=pick([-2,-1,1,2,3]);const e=(mm,qq)=>T('y='+lineT(mm,qq));return{q:'Welche Gleichung gehört zu dieser Geraden?',draw(f){axes(f);gLine(f,m,q,{c:C.blau,w:2.6})},opts:[e(m,q),e(-m,q),e(m,-q),e(q,m)].map((o,i,A)=>A.indexOf(o)<i?e(m*2,q+1):o),expl:`Achsenabschnitt: Die Gerade schneidet die \\(y\\)-Achse bei \\(q=${q}\\). Steigung: Geht man 1 nach rechts, ändert sich \\(y\\) um ${mn(m)}, also \\(m=${fr(m*2,2)}\\).`}}},
  {a:'fu',top:'Funktionswert',gen(){const m=rnd(-4,5)||2,q=rnd(-6,6),x=rnd(-3,4);return{q:`\\(f(x)=${lineT(m,q)}\\). Wie gross ist \\(f(${x})\\)?`,opts:[String(m*x+q),String(m*x-q),String(m+x+q),String(m*(x+q))].map((o,i,A)=>mn(A.indexOf(o)<i?String(m*x+q+i):o)),expl:`\\(${m}\\cdot${x<0?`(${x})`:x}${q<0?q:q>0?'+'+q:''}=${m*x+q}\\).`}}},
  {a:'fu',top:'m und q verstehen',gen:fact([
    ['Was bedeutet \\(q\\) in \\(y=mx+q\\)?',['\\(y\\)-Wert, bei dem die Gerade die \\(y\\)-Achse schneidet','\\(x\\)-Wert, bei dem die Gerade die \\(x\\)-Achse schneidet','Steigung','Funktionswert an der Stelle \\(x=1\\)'],'Für \\(x=0\\) ist \\(y=q\\).'],
    ['Wie verläuft die Gerade \\(y=-2x+1\\)?',['sie fällt','sie steigt','sie ist waagrecht','sie ist senkrecht'],'\\(m=-2&lt;0\\): fallend.'],
    ['Welche Steigung und welchen Achsenabschnitt hat \\(y=5-3x\\)?',[T('m=-3,\;q=5'),T('m=5,\;q=-3'),T('m=3,\;q=5'),T('m=-3,\;q=-5')],'Umstellen: \\(y=-3x+5\\).'],
    ['Welche Gerade geht durch den Ursprung?',[T('y=4x'),T('y=4'),T('y=x+4'),T('y=4x-4')],'\\(q=0\\): proportionale Funktion.'],
    ['Die Steigung ist \\(m=\\dfrac34\\). Wie zeichnet man das Steigungsdreieck?',['4 nach rechts, 3 nach oben','3 nach rechts, 4 nach oben','4 nach rechts, 3 nach unten','3 nach links, 4 nach oben'],'\\(m=\\dfrac{\\Delta y}{\\Delta x}\\): Nenner waagrecht, Zähler senkrecht.'],
    ['Ein Abo kostet 15 Fr. Grundgebühr und 0.20 Fr. pro Minute. Welche Funktion beschreibt die Kosten \\(y\\) für \\(x\\) Minuten?',[T('y=0.2x+15'),T('y=15x+0.2'),T('y=15.2x'),T('y=0.2(x+15)')],'Preis pro Minute ist die Steigung, die Grundgebühr der Achsenabschnitt.']])},
  /* ---------- Gleichung bestimmen ---------- */
  {a:'gl',top:'Steigung aus zwei Punkten',gen(){let x1,x2;do{x1=rnd(-4,4);x2=rnd(-4,5)}while(x1===x2);const y1=rnd(-5,5),y2=rnd(-5,5);if(y1===y2||Math.abs(y2-y1)===Math.abs(x2-x1))return this.gen();
    return{q:`Steigung der Geraden durch \\(P_1(${x1}\\,|\\,${y1})\\) und \\(P_2(${x2}\\,|\\,${y2})\\)?`,opts:[T(fr(y2-y1,x2-x1)),T(fr(x2-x1,y2-y1)),T(fr(y1-y2,x2-x1)),T(fr(y2+y1,x2+x1||1))].map((o,i,A)=>A.indexOf(o)<i?T(fr(y2-y1+i,x2-x1)):o),expl:`\\(m=\\dfrac{${y2}-${y1<0?`(${y1})`:y1}}{${x2}-${x1<0?`(${x1})`:x1}}=\\dfrac{${y2-y1}}{${x2-x1}}=${fr(y2-y1,x2-x1)}\\).`}}},
  {a:'gl',top:'Nullstelle',gen(){const m=pick([-3,-2,2,3,4]),x=rnd(-4,5)||1;const q=-m*x;return{q:`Nullstelle von \\(y=${lineT(m,q)}\\)?`,opts:[T(`x=${x}`),T(`x=${-x}`),T(`x=${q}`),T(`x=${m}`)].map((o,i,A)=>A.indexOf(o)<i?T(`x=${x+i+1}`):o),expl:`\\(0=${lineT(m,q)}\\Rightarrow${m}x=${-q}\\Rightarrow x=${x}\\).`}}},
  {a:'gl',top:'Punktprobe',gen(){const m=rnd(-3,3)||2,q=rnd(-5,5),x=rnd(-3,4);const y=m*x+q;if(m*(y+7)+q===x)return this.gen();return{q:`Welcher Punkt liegt auf der Geraden \\(y=${lineT(m,q)}\\)?`,opts:[pt(x,y),pt(x,y+1),pt(x+1,y),pt(y+7,x)],expl:`Einsetzen: \\(${m}\\cdot${x<0?`(${x})`:x}${q<0?q:q>0?'+'+q:''}=${y}\\).`}}},
  {a:'gl',top:'Gleichung aufstellen',gen:fact([
    ['Gerade mit \\(m=2\\) durch \\(P(1\\,|\\,5)\\). Gleichung?',[T('y=2x+3'),T('y=2x+5'),T('y=2x-3'),T('y=5x+2')],'\\(5=2\\cdot1+q\\Rightarrow q=3\\).'],
    ['Gerade durch \\(A(0\\,|\\,-1)\\) und \\(B(2\\,|\\,3)\\). Gleichung?',[T('y=2x-1'),T('y=\\dfrac12x-1'),T('y=2x+3'),T('y=-x+2')],'\\(q=-1\\) (Punkt auf der \\(y\\)-Achse), \\(m=\\dfrac{3-(-1)}{2-0}=2\\).'],
    ['Welche Gerade ist parallel zu \\(y=3x-2\\)?',[T('y=3x+5'),T('y=-3x-2'),T('y=\\dfrac13x-2'),T('y=-\\dfrac13x+1')],'Parallele Geraden haben die gleiche Steigung.'],
    ['Was gilt für die Steigung einer waagrechten Geraden?',[T('m=0'),T('m=1'),'sie ist nicht definiert',T('m=-1')],'\\(\\Delta y=0\\), also \\(m=0\\). Nicht definiert ist die Steigung der <b>senkrechten</b> Geraden.']])},
  /* ---------- Schnittpunkt ---------- */
  {a:'sc',top:'Schnittpunkt berechnen',gen(){let m1,m2;do{m1=rnd(-2,3);m2=rnd(-2,3)}while(m1===m2);const x=rnd(-3,4),y=rnd(-3,5);if(x===y||x===0)return this.gen();const q1=y-m1*x,q2=y-m2*x;
    return{q:`Schnittpunkt von \\(y=${lineT(m1,q1)}\\) und \\(y=${lineT(m2,q2)}\\)?`,opts:[pt(x,y),pt(y,x),pt(-x,y),pt(x,q1)].map((o,i,A)=>A.indexOf(o)<i?pt(x+1,y+i):o),expl:`Gleichsetzen: \\(${lineT(m1,q1)}=${lineT(m2,q2)}\\Rightarrow x=${x}\\), einsetzen: \\(y=${y}\\).`}}},
  {a:'sc',top:'Schnittpunkt verstehen',gen:fact([
    ['Wie berechnet man den Schnittpunkt zweier Geraden \\(y=m_1x+q_1\\) und \\(y=m_2x+q_2\\)?',['die beiden Terme gleichsetzen','die beiden Terme addieren','\\(x=0\\) einsetzen','die Steigungen multiplizieren'],'Im Schnittpunkt haben beide Funktionen denselben \\(y\\)-Wert.'],
    ['Wo schneidet \\(y=2x-8\\) die \\(x\\)-Achse?',[pt(4,0),pt(0,-8),pt(-4,0),pt(0,4)],'\\(y=0\\): \\(2x=8\\).'],
    ['Wo schneidet \\(y=2x-8\\) die \\(y\\)-Achse?',[pt(0,-8),pt(4,0),pt(-8,0),pt(0,8)],'\\(x=0\\): \\(y=q=-8\\).'],
    ['Die Geraden \\(y=\\dfrac12x+1\\) und \\(y=0.5x-3\\) …',['sind parallel und schneiden sich nicht','schneiden sich in einem Punkt','sind identisch','stehen senkrecht aufeinander'],'Gleiche Steigung, verschiedene Achsenabschnitte.']])},
  /* ---------- Senkrechte ---------- */
  {a:'se',top:'Steigung der Senkrechten',gen(){const n=pick([1,2,3,4,5]),d=pick([1,2,3,4,5].filter(z=>z!==n&&gcd(z,n)===1)),s=pick([1,-1]);
    return{q:`Eine Gerade hat die Steigung \\(m_1=${fr(s*n,d)}\\). Welche Steigung hat die Senkrechte dazu?`,opts:[T(fr(-s*d,n)),T(fr(s*d,n)),T(fr(-s*n,d)),T(fr(s*n,d))],expl:`Kehrwert bilden und Vorzeichen wechseln: \\(m_2=${fr(-s*d,n)}\\). Kontrolle: \\(m_1\\cdot m_2=-1\\).`}}},
  {a:'se',top:'Senkrecht oder parallel?',gen:fact([
    ['Welche Gerade steht senkrecht auf \\(y=2x+1\\)?',[T('y=-\\dfrac12x+3'),T('y=\\dfrac12x+3'),T('y=-2x+1'),T('y=2x-1')],'\\(2\\cdot\\left(-\\dfrac12\\right)=-1\\).'],
    ['Wann stehen zwei Geraden senkrecht aufeinander?',[T('m_1\\cdot m_2=-1'),T('m_1=m_2'),T('m_1+m_2=0'),T('m_1\\cdot m_2=1')],'Das Steigungsdreieck wird um 90° gedreht: Kehrwert mit umgekehrtem Vorzeichen.'],
    ['Senkrechte zu \\(y=-\\dfrac13x+2\\) durch den Ursprung?',[T('y=3x'),T('y=-3x'),T('y=\\dfrac13x'),T('y=3x+2')],'\\(m_2=+3\\), durch den Ursprung: \\(q=0\\).'],
    ['Wie liegen \\(y=\\dfrac23x\\) und \\(y=\\dfrac32x\\) zueinander?',['weder parallel noch senkrecht','senkrecht','parallel','identisch'],'\\(\\dfrac23\\cdot\\dfrac32=+1\\), nicht \\(-1\\). Die Steigungen sind auch nicht gleich.'],
    ['Welche Gleichung hat die Senkrechte zu \\(y=4\\) durch \\(P(2\\,|\\,1)\\)?',[T('x=2'),T('y=1'),T('y=-\\dfrac14x'),T('y=2')],'Senkrecht zu einer waagrechten Geraden ist eine senkrechte Gerade \\(x=c\\).']])}
  ];
  qzRegister('41',{ko:'Koordinatensystem',fu:'Funktion und Graph',gl:'Gleichung bestimmen',sc:'Schnittpunkt',se:'Senkrechte'},G);
})();
