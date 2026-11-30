/* ======================= Quiz-Fragen Kapitel 4.2 Kombinatorik ======================= */
(function(){
  const T=t=>`\\(${t}\\)`;const F=n=>{let r=1;for(let i=2;i<=n;i++)r*=i;return r};const uniq=(A,ok)=>A.map((o,i)=>A.indexOf(o)<i?String(ok+i+1):o).map(o=>sep(o));
  const G=[
  /* ---------- Produktregel ---------- */
  {a:'pr',top:'Produktregel',gen(){const a=rnd(2,5),b=rnd(2,5),c=rnd(2,4);return{q:`${a} Hosen, ${b} T-Shirts und ${c} Paar Schuhe: Wie viele verschiedene Outfits sind möglich?`,opts:uniq([a*b*c,a+b+c,a*b+c,a*b*c*2].map(String),a*b*c),expl:`Produktregel: \\(${a}\\cdot${b}\\cdot${c}=${a*b*c}\\).`}}},
  {a:'pr',top:'Baumdiagramm',gen(){const a=rnd(2,4),b=rnd(2,3);return{q:'Wie viele Wege führen im Baumdiagramm von links nach rechts?',draw(f){const R0={x:-7,y:0};for(let i=0;i<a;i++){const p={x:-1,y:(i-(a-1)/2)*9/a};f.seg(R0,p,{c:C.blau,w:1.8});for(let j=0;j<b;j++){const q={x:6,y:p.y+(j-(b-1)/2)*8/(a*b)};f.seg(p,q,{c:C.or,w:1.5});f.dot(q,3.5,C.or)}f.dot(p,4,C.blau)}f.dot(R0,5,C.ink)},
    opts:uniq([a*b,a+b,a*b+a,a**b].map(String),a*b),expl:`${a} Äste in der ersten Stufe, an jedem ${b} weitere: \\(${a}\\cdot${b}=${a*b}\\) Wege.`}}},
  {a:'pr',top:'Zählen',gen:fact([
    ['Eine Münze wird dreimal geworfen. Wie viele verschiedene Abfolgen von Kopf und Zahl gibt es?',['8','6','3','9'],'\\(2\\cdot2\\cdot2=2^3=8\\).'],
    ['Zwei Würfel (rot und blau) werden geworfen. Wie viele verschiedene Ergebnisse gibt es?',['36','12','21','6'],'\\(6\\cdot6=36\\). Rot 2, Blau 5 ist ein anderes Ergebnis als Rot 5, Blau 2.'],
    ['Von A nach B führen 3 Wege, von B nach C führen 4 Wege. Wie viele Wege gibt es von A über B nach C?',['12','7','81','64'],'Für jeden der 3 Wege gibt es 4 Fortsetzungen.'],
    ['Wann werden in der Kombinatorik Anzahlen multipliziert?',['bei Entscheidungen nacheinander («und»)','bei Entscheidungen entweder-oder','immer','wenn die Reihenfolge egal ist'],'«Und» heisst multiplizieren, «oder» heisst addieren.'],
    ['Auf einer Karte stehen 5 Pizzas und 3 Pastagerichte. Man bestellt <b>ein</b> Gericht. Wie viele Möglichkeiten?',['8','15','125','2'],'Pizza <b>oder</b> Pasta: addieren.']])},
  /* ---------- Anordnen ---------- */
  {a:'an',top:'Fakultät',gen(){const n=rnd(3,6);return{q:`Auf wie viele Arten lassen sich ${n} verschiedene Bücher nebeneinander ins Regal stellen?`,opts:uniq([F(n),n*n,n*(n-1),n**n>9999?n*(n+1)/2:n**n].map(String),F(n)),expl:`\\(${n}!=${Array.from({length:n},(_,i)=>n-i).join('\\cdot ')}=${F(n)}\\).`}}},
  {a:'an',top:'Anordnungen',gen:fact([
    ['Was bedeutet \\(5!\\)?',[T('5\\cdot4\\cdot3\\cdot2\\cdot1'),T('5+4+3+2+1'),T('5^5'),T('5\\cdot5')],'Fakultät: Produkt aller natürlichen Zahlen von 1 bis 5.'],
    ['Was ist \\(\\dfrac{8!}{6!}\\)?',['56','2',T('\\dfrac43'),'48'],'\\(\\dfrac{8\\cdot7\\cdot6!}{6!}=56\\).'],
    ['Wie viele verschiedene Anordnungen der Buchstaben von OTTO gibt es?',['6','24','12','4'],'\\(\\dfrac{4!}{2!\\cdot2!}=6\\).'],
    ['4 Personen setzen sich auf eine Bank. Anna will ganz links sitzen. Wie viele Sitzordnungen gibt es?',['6','24','4','12'],'Annas Platz ist fest, die anderen drei: \\(3!=6\\).'],
    ['Was ist \\(0!\\)?',['1','0','nicht definiert','10'],'Festlegung: \\(0!=1\\).'],
    ['Wie viele dreistellige Zahlen lassen sich aus den Ziffern 1, 2, 3 bilden, wenn jede genau einmal vorkommt?',['6','3','9','27'],'\\(3!=6\\): 123, 132, 213, 231, 312, 321.']])},
  /* ---------- Auswählen ---------- */
  {a:'au',top:'Mit Wiederholung',gen(){const n=pick([2,3,4,5,10]),k=rnd(2,3);return{q:`Ein Code hat ${k} Stellen, für jede Stelle gibt es ${n} Zeichen (Wiederholung erlaubt). Wie viele Codes gibt es?`,opts:uniq([n**k,n*k,k**n===n**k?n**k+n:k**n,n*(n-1)].map(String),n**k),expl:`\\(${n}^{${k}}=${n**k}\\).`}}},
  {a:'au',top:'Podest',gen(){const n=rnd(5,9);return{q:`${n} Schwimmer starten. Wie viele Möglichkeiten gibt es für Gold, Silber und Bronze?`,opts:uniq([n*(n-1)*(n-2),n**3,n*(n-1)*(n-2)/6,3*n].map(String),n*(n-1)*(n-2)),expl:`Reihenfolge wichtig, ohne Wiederholung: \\(${n}\\cdot${n-1}\\cdot${n-2}=${n*(n-1)*(n-2)}\\).`}}},
  {a:'au',top:'Ohne Reihenfolge',gen(){const n=rnd(4,9);return{q:`Aus ${n} Personen werden 2 für den Abwasch ausgelost. Wie viele verschiedene Zweiergruppen sind möglich?`,opts:uniq([n*(n-1)/2,n*(n-1),n*n,2*n].map(String),n*(n-1)/2),expl:`\\(\\dfrac{${n}\\cdot${n-1}}{2}=${n*(n-1)/2}\\). Die Reihenfolge spielt keine Rolle, darum durch \\(2!=2\\).`}}},
  {a:'au',top:'Welcher Fall?',gen:fact([
    ['Bei welcher Aufgabe spielt die Reihenfolge <b>keine</b> Rolle?',['6 Lottozahlen ankreuzen','PIN-Code wählen','Podest eines Rennens','Wort aus Buchstaben bilden'],'Beim Lotto zählt nur, welche Zahlen gezogen werden.'],
    ['Bei welcher Aufgabe ist Wiederholung erlaubt?',['vierstelliger PIN-Code','Rangliste eines Rennens','Sitzordnung','Mannschaft aus einer Klasse wählen'],'Eine Ziffer darf im Code mehrmals vorkommen.'],
    ['Aus 5 Kandidaten werden Präsidentin und Kassier gewählt. Wie viele Möglichkeiten?',['20','10','25','9'],'Zwei verschiedene Ämter: Reihenfolge wichtig. \\(5\\cdot4=20\\).'],
    ['Aus 5 Kandidaten werden 2 gleichberechtigte Delegierte gewählt. Wie viele Möglichkeiten?',['10','20','25','7'],'Reihenfolge egal: \\(\\dfrac{5\\cdot4}{2}=10\\).'],
    ['Warum dividiert man beim Auswählen ohne Reihenfolge durch \\(k!\\)?',['weil jede Auswahl in \\(k!\\) Reihenfolgen gezählt wurde','weil \\(k\\) Elemente fehlen','weil Wiederholung verboten ist','damit das Resultat kleiner als \\(n\\) wird'],'Die \\(k\\) gewählten Elemente lassen sich auf \\(k!\\) Arten anordnen.']])},
  /* ---------- Terme und Gleichungen ---------- */
  {a:'te',top:'Term aufstellen',gen:fact([
    ['\\(n\\) Personen geben sich alle gegenseitig die Hand. Wie viele Händedrücke?',[T('\\dfrac{n(n-1)}{2}'),T('n(n-1)'),T('n^2'),T('2n')],'Jede Person \\(n-1\\) Hände, jeder Händedruck doppelt gezählt.'],
    ['\\(n\\) Mannschaften spielen mit Hin- und Rückspiel jede gegen jede. Wie viele Spiele?',[T('n(n-1)'),T('\\dfrac{n(n-1)}{2}'),T('n^2'),T('2n')],'Jede Mannschaft hat \\(n-1\\) Heimspiele.'],
    ['Wie viele Codes hat ein Schloss mit \\(k\\) Rädchen zu je 10 Ziffern?',[T('10^k'),T('10k'),T('k^{10}'),T('10!')],'Für jedes Rädchen 10 Möglichkeiten: \\(10\\cdot10\\cdot\\ldots\\)'],
    ['Wie viele Diagonalen hat ein \\(n\\)-Eck?',[T('\\dfrac{n(n-3)}{2}'),T('\\dfrac{n(n-1)}{2}'),T('n(n-3)'),T('n-3')],'Von jeder Ecke \\(n-3\\) Diagonalen, jede doppelt gezählt.'],
    ['\\(x\\) Sorten Glace, 3 Sorten Sauce, 2 Bechergrössen: Wie viele Kombinationen?',[T('6x'),T('x+5'),T('x^6'),T('5x')],'Produktregel: \\(x\\cdot3\\cdot2\\).']])},
  {a:'te',top:'Gleichung lösen',gen(){const n=rnd(4,12);const z=n*(n-1)/2;return{q:`Jede Person gibt jeder anderen einmal die Hand. Es sind ${z} Händedrücke. Wie viele Personen sind es?`,opts:uniq([n,n+1,n-1,2*n].map(String),n),expl:`\\(\\dfrac{n(n-1)}{2}=${z}\\Rightarrow n(n-1)=${2*z}=${n}\\cdot${n-1}\\), also \\(n=${n}\\).`}}},
  {a:'te',top:'Menü-Gleichung',gen(){const a=rnd(2,4),b=rnd(2,4),x=rnd(3,8);return{q:`${a} Vorspeisen, \\(x\\) Hauptgänge und ${b} Desserts ergeben ${a*b*x} Menüs. Wie gross ist \\(x\\)?`,opts:uniq([x,a*b*x-a-b,x+1,a*b].map(String),x),expl:`\\(${a}\\cdot x\\cdot${b}=${a*b*x}\\Rightarrow${a*b}x=${a*b*x}\\Rightarrow x=${x}\\).`}}}
  ];
  qzRegister('42',{pr:'Produktregel',an:'Anordnen',au:'Auswählen',te:'Terme und Gleichungen'},G);
})();
