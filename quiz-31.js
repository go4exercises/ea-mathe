/* ======================= Quiz-Fragen Kapitel 3.1 Potenzgesetze ======================= */
(function(){
  const T=t=>`\\(${t}\\)`;const pw=(v,e)=>e===1?v:`${v}^{${e}}`;
  const G=[
  /* ---------- Potenzen ---------- */
  {a:'po',top:'Negativer Exponent',gen(){const b=pick([2,3,4,5,10]),e=rnd(1,3);return{q:`Was ist \\(${b}^{-${e}}\\)?`,opts:[T(`\\dfrac{1}{${b**e}}`),T(`-${b**e}`),T(`-${b*e}`),T(`\\dfrac{1}{${b*e+1}}`)],expl:`Negativer Exponent heisst Kehrwert: \\(${b}^{-${e}}=\\dfrac{1}{${b}^{${e}}}=\\dfrac{1}{${b**e}}\\).`}}},
  {a:'po',top:'Vorzeichen',gen(){const b=rnd(2,5),e=pick([2,4]);return{q:`Was ist \\(-${b}^{${e}}\\)?`,opts:[String(-(b**e)).replace('-','−'),String(b**e),String(-b*e).replace('-','−'),String(b*e)],expl:`Ohne Klammer gehört das Minus nicht zur Basis: \\(-${b}^{${e}}=-(${b}^{${e}})=-${b**e}\\). Dagegen ist \\((-${b})^{${e}}=${b**e}\\).`}}},
  {a:'po',top:'Grundbegriffe',gen:fact([
    ['Was ist \\(7^0\\)?',['1','0','7','nicht definiert'],'Für jede Basis \\(a\\neq0\\) gilt \\(a^0=1\\).'],
    ['Wie heisst die Zahl 5 in \\(2^5\\)?',['Exponent','Basis','Faktor','Radikand'],'In \\(a^n\\) ist \\(a\\) die Basis und \\(n\\) der Exponent.'],
    ['Was ist \\(\\left(\\dfrac23\\right)^{-1}\\)?',[T('\\dfrac32'),T('-\\dfrac23'),T('\\dfrac23'),T('-\\dfrac32')],'Exponent \\(-1\\) bildet den Kehrwert.'],
    ['Welche Zahl ist negativ?',[T('(-2)^3'),T('(-2)^4'),T('2^{-3}'),T('(-3)^{-2}')],'Negative Basis und ungerader Exponent: \\((-2)^3=-8\\). Ein negativer Exponent macht die Zahl nicht negativ.'],
    ['Was ist \\(\\left(\\dfrac12\\right)^{-3}\\)?',['8',T('\\dfrac18'),T('-\\dfrac18'),'−8'],'Kehrwert, dann potenzieren: \\(2^3=8\\).']])},
  /* ---------- Potenzgesetze ---------- */
  {a:'ge',top:'Gleiche Basis',gen(){const v=pick(['x','a','y']),m=rnd(2,7),n=rnd(2,6);return{q:`Vereinfache \\(${v}^{${m}}\\cdot ${v}^{${n}}\\).`,opts:[T(pw(v,m+n)),T(pw(v,m*n)),T(`2${v}^{${m+n}}`),T(`${v}^{${m+n}}+${v}`)].map((o,i)=>i===1&&m*n===m+n?T(pw(v,m*n+1)):o),expl:`Gleiche Basis, mal: Exponenten addieren. \\(${m}+${n}=${m+n}\\).`}}},
  {a:'ge',top:'Dividieren',gen(){const v=pick(['x','a','b']);let m=rnd(2,6),n=rnd(3,9);if(m===n)n++;const e=m-n;const res=e>0?pw(v,e):`\\dfrac{1}{${pw(v,-e)}}`;const w1=e>0?`\\dfrac{1}{${pw(v,e)}}`:pw(v,-e);
    return{q:`Vereinfache \\(${v}^{${m}}:${v}^{${n}}\\).`,opts:[T(res),T(w1),T(pw(v,m+n)),T(pw(v,m*n))],expl:`Exponenten subtrahieren: \\(${m}-${n}=${e}\\)${e<0?`, und \\(${v}^{${e}}=\\dfrac{1}{${pw(v,-e)}}\\)`:''}.`}}},
  {a:'ge',top:'Potenz einer Potenz',gen(){const v=pick(['x','a','y']),m=rnd(2,5),n=rnd(3,4);if(m*n===m+n)return this.gen();return{q:`Vereinfache \\(\\left(${v}^{${m}}\\right)^{${n}}\\).`,opts:[T(pw(v,m*n)),T(pw(v,m+n)),T(pw(v,m**n)),T(`${n}${v}^{${m}}`)],expl:`Exponenten multiplizieren: \\(${m}\\cdot${n}=${m*n}\\).`}}},
  {a:'ge',top:'Potenz eines Produkts',gen(){const k=rnd(2,5),n=rnd(2,3),m=rnd(2,4);return{q:`Vereinfache \\(\\left(${k}x^{${m}}\\right)^{${n}}\\).`,opts:[T(`${k**n}x^{${m*n}}`),T(`${k}x^{${m*n}}`),T(`${k*n}x^{${m*n}}`),T(`${k**n}x^{${m+n}}`)],expl:`Jeden Faktor potenzieren: \\(${k}^{${n}}=${k**n}\\) und \\(x^{${m}\\cdot${n}}=x^{${m*n}}\\).`}}},
  {a:'ge',top:'Fehler finden',gen:fact([
    ['Welche Umformung ist richtig?',[T('a^3\\cdot a^4=a^7'),T('a^3\\cdot a^4=a^{12}'),T('a^3+a^4=a^7'),T('(a^3)^4=a^7')],'Nur beim Multiplizieren gleicher Basen werden die Exponenten addiert.'],
    ['Welche Umformung ist richtig?',[T('(ab)^3=a^3b^3'),T('(a+b)^3=a^3+b^3'),T('(3a)^2=3a^2'),T('a^2b^3=(ab)^5')],'Potenz eines Produkts: jeden Faktor potenzieren. Für Summen gilt das nicht.'],
    ['Vereinfache \\(\\dfrac{6x^5}{2x^2}\\).',[T('3x^3'),T('4x^3'),T('3x^7'),T('3x^{2.5}')],'Zahlen dividieren, Exponenten subtrahieren.'],
    ['Vereinfache \\(x^{-2}\\cdot x^5\\).',[T('x^3'),T('x^{-10}'),T('x^{-7}'),T('x^7')],'\\(-2+5=3\\).'],
    ['Schreibe \\(\\dfrac{a^2}{b^{-3}}\\) ohne negativen Exponenten.',[T('a^2b^3'),T('\\dfrac{a^2}{b^3}'),T('-a^2b^3'),T('\\dfrac{b^3}{a^2}')],'\\(\\dfrac{1}{b^{-3}}=b^3\\). Ein Faktor mit negativem Exponenten wechselt die Seite des Bruchstrichs.']])},
  /* ---------- Wissenschaftliche Darstellung ---------- */
  {a:'wi',top:'Umwandeln',gen(){const a=pick([1.5,2.4,3.7,4.2,5.6,6.3,8.9]),n=pick([3,4,5,6,7]);const x=Math.round(a*10**n);return{q:`Schreibe ${sep(x)} in wissenschaftlicher Darstellung.`,opts:[T(`${a}\\cdot10^{${n}}`),T(`${a*10}\\cdot10^{${n-1}}`),T(`${a}\\cdot10^{${n+1}}`),T(`${a}\\cdot10^{-${n}}`)],expl:`Der Punkt wandert ${n} Stellen nach links. \\(${a*10}\\cdot10^{${n-1}}\\) hat denselben Wert, aber der Vorfaktor liegt nicht zwischen 1 und 10.`}}},
  {a:'wi',top:'Kleine Zahlen',gen(){const a=pick([1.5,2.4,3.7,4.2,5.6,6.3,8.9]),n=pick([3,4,5,6]);const x='0.'+'0'.repeat(n-1)+String(a).replace('.','');return{q:`Schreibe ${x} in wissenschaftlicher Darstellung.`,opts:[T(`${a}\\cdot10^{-${n}}`),T(`${a}\\cdot10^{-${n-1}}`),T(`${a}\\cdot10^{${n}}`),T(`${a}\\cdot10^{-${n+1}}`)],expl:`Der Punkt wandert ${n} Stellen nach rechts: Exponent \\(-${n}\\).`}}},
  {a:'wi',top:'Rechnen',gen(){const a=pick([2,3,4]),b=a===4?2:pick([2,3]),m=rnd(2,6),n=rnd(-8,-2);return{q:`Berechne \\(\\left(${a}\\cdot10^{${m}}\\right)\\cdot\\left(${b}\\cdot10^{${n}}\\right)\\).`,opts:[T(`${a*b}\\cdot10^{${m+n}}`),T(`${a*b}\\cdot10^{${m*n}}`),T(`${a+b}\\cdot10^{${m+n}}`),T(`${a*b}\\cdot10^{${m-n}}`)],expl:`Vorfaktoren multiplizieren, Exponenten addieren: \\(${m}+(${n})=${m+n}\\).`}}},
  {a:'wi',top:'Vorsätze und Grössen',gen:fact([
    ['Wie viele Meter sind 3 µm?',[T('3\\cdot10^{-6}\\text{ m}'),T('3\\cdot10^{-3}\\text{ m}'),T('3\\cdot10^{6}\\text{ m}'),T('3\\cdot10^{-9}\\text{ m}')],'Mikro bedeutet \\(10^{-6}\\).'],
    ['Wie viele Watt sind 2.5 GW?',[T('2.5\\cdot10^{9}\\text{ W}'),T('2.5\\cdot10^{6}\\text{ W}'),T('2.5\\cdot10^{12}\\text{ W}'),T('2.5\\cdot10^{3}\\text{ W}')],'Giga bedeutet \\(10^{9}\\).'],
    ['Welche Zahl ist am grössten?',[T('2\\cdot10^{7}'),T('9\\cdot10^{6}'),T('85\\cdot10^{5}'),T('0.1\\cdot10^{8}')],'In gleicher Zehnerpotenz: \\(20\\cdot10^6\\), \\(9\\cdot10^6\\), \\(8.5\\cdot10^6\\), \\(10\\cdot10^6\\).'],
    ['Der Taschenrechner zeigt <code>4.5E-3</code>. Welche Zahl ist das?',['0.0045','4500','0.00045','−4.5'],'<code>E-3</code> bedeutet \\(\\cdot10^{-3}\\).'],
    ['Was ist \\(5\\cdot10^3+5\\cdot10^2\\)?',[T('5.5\\cdot10^3'),T('10\\cdot10^5'),T('5\\cdot10^5'),T('10\\cdot10^3')],'\\(5000+500=5500\\). Zum Addieren braucht es gleiche Zehnerpotenzen.']])},
  /* ---------- Wurzeln ---------- */
  {a:'wu',top:'Wurzel als Potenz',gen(){const n=pick([3,4,5]),m=pick([2,3,4,5,7].filter(z=>gcd(z,n)===1));return{q:`Schreibe \\(\\sqrt[${n}]{x^{${m}}}\\) als Potenz.`,opts:[T(`x^{\\frac{${m}}{${n}}}`),T(`x^{\\frac{${n}}{${m}}}`),T(`x^{${m*n}}`),T(`x^{${m}-${n}}`)],expl:`Der Wurzelexponent ${n} steht im Nenner, der Exponent ${m} im Zähler.`}}},
  {a:'wu',top:'Berechnen',gen(){const [b,r,k]=pick([[8,2,3],[27,3,3],[16,2,4],[4,2,2],[9,3,2],[125,5,3]]);const z=pick([2,3].filter(q=>gcd(q,k)===1));return{q:`Berechne \\(${b}^{\\frac{${z}}{${k}}}\\).`,opts:[String(r**z),String(Math.round(b*z/k)),String(r*z),String(r**z*2)].map((o,i,A)=>A.indexOf(o)<i?String(r**z+i):o),expl:`\\(${b}^{\\frac{${z}}{${k}}}=\\left(\\sqrt[${k}]{${b}}\\right)^{${z}}=${r}^{${z}}=${r**z}\\).`}}},
  {a:'wu',top:'Wurzeln verstehen',gen:fact([
    ['Was ist \\(\\sqrt{9+16}\\)?',['5','7','25','12.5'],'Zuerst die Summe: \\(\\sqrt{25}=5\\). Aus Summen darf man nicht einzeln die Wurzel ziehen.'],
    ['Schreibe \\(\\dfrac{1}{\\sqrt{a}}\\) als Potenz.',[T('a^{-\\frac12}'),T('a^{\\frac12}'),T('a^{-2}'),T('-a^{\\frac12}')],'\\(\\sqrt a=a^{\\frac12}\\), der Kehrwert hat den Exponenten \\(-\\tfrac12\\).'],
    ['Vereinfache \\(\\sqrt{x}\\cdot\\sqrt{x}\\) für \\(x\\ge0\\).',[T('x'),T('x^2'),T('2\\sqrt{x}'),T('\\sqrt{2x}')],'\\(x^{\\frac12}\\cdot x^{\\frac12}=x^1\\).'],
    ['Was ist \\(\\sqrt{72}\\) teilweise radiziert?',[T('6\\sqrt2'),T('2\\sqrt6'),T('36\\sqrt2'),T('8\\sqrt9')],'\\(72=36\\cdot2\\), also \\(\\sqrt{36}\\cdot\\sqrt2=6\\sqrt2\\).'],
    ['Zwischen welchen ganzen Zahlen liegt \\(\\sqrt{50}\\)?',['7 und 8','6 und 7','24 und 26','8 und 9'],'\\(7^2=49\\) und \\(8^2=64\\).'],
    ['Vereinfache \\(\\sqrt[3]{a}\\cdot\\sqrt[3]{a^2}\\).',[T('a'),T('a^2'),T('\\sqrt[3]{a^2}'),T('\\sqrt[6]{a^3}')],'\\(a^{\\frac13+\\frac23}=a^1\\).']])},
  /* ---------- Textaufgaben ---------- */
  {a:'te',top:'Verdoppeln',gen(){const s=pick([100,200,300,500]),n=rnd(3,6);return{q:`Eine Bakterienkultur mit ${s} Bakterien verdoppelt sich jede Stunde. Wie viele sind es nach ${n} Stunden?`,opts:[sep(s*2**n),sep(s*2*n),sep(s*n*n),sep(s*2**(n-1))],expl:`\\(${s}\\cdot2^{${n}}=${s}\\cdot${2**n}=${s*2**n}\\).`}}},
  {a:'te',top:'Würfel',gen(){const k=rnd(2,6);return{q:`Ein Würfel hat das Volumen ${k**3} cm³. Wie lang ist eine Kante?`,opts:[`${k} cm`,`${nf(k**3/3,1)} cm`,`${nf(Math.sqrt(k**3),1)} cm`,`${k+1} cm`],expl:`\\(s=\\sqrt[3]{${k**3}}=${k}\\), denn \\(${k}^3=${k**3}\\).`}}},
  {a:'te',top:'Grössenordnungen',gen:fact([
    ['Ein Lichtjahr sind etwa \\(9.5\\cdot10^{15}\\) m. Wie weit ist ein Stern in 4 Lichtjahren Entfernung?',[T('3.8\\cdot10^{16}\\text{ m}'),T('3.8\\cdot10^{15}\\text{ m}'),T('38\\cdot10^{16}\\text{ m}'),T('9.5\\cdot10^{60}\\text{ m}')],'\\(4\\cdot9.5=38\\), also \\(38\\cdot10^{15}=3.8\\cdot10^{16}\\).'],
    ['Ein Blatt ist \\(10^{-4}\\) m dick. Wie hoch ist ein Stapel aus \\(5\\cdot10^3\\) Blättern?',['0.5 m','5 m','0.05 m','50 m'],'\\(5\\cdot10^3\\cdot10^{-4}=5\\cdot10^{-1}\\) m.'],
    ['Eine Zelle ist \\(2\\cdot10^{-5}\\) m lang. Wie viele Zellen haben auf 1 cm nebeneinander Platz?',['500','5000','200','50'],'\\(10^{-2}:(2\\cdot10^{-5})=0.5\\cdot10^{3}=500\\).'],
    ['Ein Kapital verdreifacht sich alle 20 Jahre. Um welchen Faktor wächst es in 60 Jahren?',['27','9','60','3'],'Drei Verdreifachungen: \\(3^3=27\\).']])}
  ];
  qzRegister('31',{po:'Potenzen',ge:'Potenzgesetze',wi:'Wissenschaftliche Darstellung',wu:'Wurzeln',te:'Textaufgaben'},G);
})();
