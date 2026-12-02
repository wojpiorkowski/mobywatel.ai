/* ---------- Moja praca: e-teczka, kwalifikacje, sprawy pracownika albo przedsiębiorcy (dane fikcyjne) ----------
   Ładowany po gmina.js, przed core.js, tak samo jak gmina.js: karta do portfela teraz, scenariusze po DOMContentLoaded.
   Menu karty pochodzi z danych osoby: Ewa ma etat w szkole, Jan prowadzi firmę, więc pokazują inne sprawy. */
const PRACE={
 ewa:{
  // te same pola, co u każdego pracownika (ZUS, umowa); stopień awansu jest w kwalifikacjach, nie tutaj
  pracodawca:'Szkoła Podstawowa w Lipowcu',stanowisko:'nauczycielka matematyki',od:'01.09.1993',staz:'33 lata',
  f:[['Stanowisko','nauczycielka matematyki'],['Staż','33 lata']],
  rows:[['Pracodawca','Szkoła Podstawowa w Lipowcu'],['Stanowisko','nauczycielka matematyki'],['Podstawa zatrudnienia','mianowanie (Karta Nauczyciela)'],['Zatrudnienie od','01.09.2001 (staż od 01.09.1993)'],['Wymiar','pełny etat'],
   ['Umowa zlecenia','Lingwa Plus sp. z o.o., korepetycje online z matematyki, od 01.10.2026']],
  zrodlo:'ZUS, System Informacji Oświatowej (dane fikcyjne)',
  menu:[['doc','E-teczka',[
    ['pHistoria','clock','Historia zatrudnienia','4 okresy z ZUS, świadectwa pracy','Pokaż moją historię zatrudnienia'],
    ['pKwalif','id','Kwalifikacje i uprawnienia','4 pozycje · przekażesz znakiem mObywatela','Jakie mam kwalifikacje?'],
    ['pEmerytura','coin','Emerytura','wiek emerytalny 60 lat, 03.02.2029','Ile będę miała emerytury?']]],
   ['shield','Gdy coś się zmienia',[
    ['pUtrata','alert','Gdy szkoła rozwiąże stosunek pracy','Karta Nauczyciela: odprawa albo stan nieczynny','Co zrobić, gdy stracę pracę?']]]],
  historia:[['09.1993–08.2001','SP nr 24 w Lublinie, umowa o pracę, od 1997 r. mianowanie'],['09.2001–obecnie','SP w Lipowcu, mianowanie'],['07.2015–08.2015','Biuro Turystyki Lato sp. z o.o., umowa zlecenia'],['10.2026–obecnie','Lingwa Plus sp. z o.o., umowa zlecenia']],
  historiaNote:'Świadectwa pracy z obu szkół są w Twoich plikach. Nowe świadectwo pracodawca doda tu sam, a umowy zlecenia widać ze zgłoszeń do ZUS.',
  kwalif:[['Magister matematyki','UMCS, 1993, z przygotowaniem pedagogicznym'],['Studia podyplomowe z informatyki','UMCS, 2005, uprawniają do nauczania informatyki'],
   ['Nauczyciel dyplomowany','akt nadania, Lubelski Kurator Oświaty, 2011'],['Egzaminator maturalny','matematyka, ewidencja OKE w Krakowie, od 2012']],
  kwalifSrc:'POL-on (dyplomy uczelni), System Informacji Oświatowej, ewidencja egzaminatorów OKE (dane fikcyjne)',
  przekazLabel:'Przekaż pracodawcy',przekazOdbiorca:'Akademia Matura sp. z o.o. (przykład)',
  emerytura:{rows:[['Wiek emerytalny','60 lat, 03.02.2029'],['Składki','512 300 zł'],['Kapitał początkowy','98 700 zł'],['W wieku 60 lat','ok. 3 980 zł brutto'],['W wieku 62 lat','ok. 4 730 zł brutto'],['W wieku 65 lat','ok. 6 120 zł brutto']],
   note:'Każdy rok dłużej podnosi emeryturę, bo rośnie kapitał i skraca się średnie dalsze trwanie życia.',
   skladki:[['2026 (I–X)','18 260 zł'],['2025','21 480 zł'],['2024','20 310 zł'],['2023','18 750 zł'],['2022','16 900 zł']],
   skladkiNote:'Składki na emeryturę płaci szkoła od pensji. Z umowy zlecenia w Lingwa Plus ich nie ma, bo pensja z etatu jest wyższa od minimalnej; jest tylko zdrowotna.'}
 },
 /* Jan: jednoosobowa firma instalacyjna z dwoma pracownikami; dane zgodne z serwer/persony.py (CEIDG, emerytura) */
 jan:{
  pracodawca:'Wiśniewski Instalacje',stanowisko:'własna firma, instalacje sanitarne i grzewcze',
  alert:'Świadectwo G3 do 12.01',f:[['Forma','jednoosobowa działalność'],['Od','03.2012']],
  rows:[['Firma','Wiśniewski Instalacje Jan Wiśniewski'],['Forma','jednoosobowa działalność (CEIDG)'],['Działa od','03.2012'],['NIP','679 234 56 79'],['Podatek','liniowy od 01.2026'],['Pracownicy','2 osoby']],
  zrodlo:'CEIDG, ZUS, KSeF (dane fikcyjne)',
  menu:[['doc','E-teczka firmy',[
    ['pHistoria','clock','Historia zawodowa','etat, potem własna firma · z ZUS','Pokaż moją historię zawodową'],
    ['pKwalif','id','Kwalifikacje i uprawnienia','4 pozycje · jedna wygasa w styczniu','Jakie mam uprawnienia?'],
    ['pPracownicy','check','Twoi pracownicy','2 osoby zgłoszone w ZUS','Kogo mam zgłoszonego w ZUS?'],
    ['pEmerytura','coin','Emerytura','prognoza przy składkach przedsiębiorcy','Ile będę miał emerytury?']]],
   ['shield','Gdy coś się zmienia',[
    ['pChoroba','alert','Gdy zachorujesz','zasiłek, składki, kto poprowadzi firmę','Co, jeśli zachoruję i nie będę mógł pracować?']]],
   // zlecenia od miasta przeniesione z „Mojej gminy”: to sprawa firmy, nie mieszkańca
   ['bell','Zlecenia dla Twojej firmy',[
    ['gZam','bell','Zlecenia od miasta','3 zamówienia z Twojej branży · najbliższy termin ofert 12.12','Jakie zlecenia od miasta są dla mojej firmy?']]]],
  historia:[['09.2002–06.2005','Instal-Bud sp. z o.o., monter instalacji, umowa o pracę'],['07.2005–02.2012','Ciepło-Serwis s.c., monter, od 2009 r. brygadzista'],['03.2012–obecnie','własna firma: Wiśniewski Instalacje']],
  historiaNote:'Świadectwa pracy z obu firm są w Twoich plikach. Okres prowadzenia firmy ZUS liczy z Twoich deklaracji.',
  kwalif:[['Świadectwo kwalifikacyjne G1 (elektryczne), eksploatacja','ważne do 14.06.2029'],['Świadectwo kwalifikacyjne G3 (gazowe), eksploatacja i dozór','ważne do 12.01.2027'],['Certyfikat F-gazowy (klimatyzacje)','UDT, wydany 2018; nowe rozporządzenie UE 2024/573 wprowadza szkolenia przypominające, sprawdź swój termin w UDT'],['Mistrz w zawodzie monter instalacji','Izba Rzemieślnicza w Krakowie, 2014']],
  kwalifSrc:'Twoje skany świadectw i dyplomu (G1, G3, mistrz), Centralny Rejestr Operatorów UDT (F-gazy) (dane fikcyjne)',
  kwalifFlag:'Świadectwo G3 wygasa 12.01.2027. Bez niego nie zrobisz przeglądów instalacji gazowych ani nie złożysz oferty w takim przetargu.',
  kwalifAkcja:['Jak przedłużyć G3?','pEgzamin'],przekazLabel:'Przekaż zamawiającemu',przekazOdbiorca:'Zarząd Budynków Komunalnych w Krakowie (przykład)',
  pracownicy:[['Paweł Mazur','zgłoszony do ubezpieczeń od 04.2019, umowa o pracę'],['Kamil Nowicki','zgłoszony do ubezpieczeń od 09.2026, umowa zlecenia']],
  emerytura:{rows:[['Wiek emerytalny','65 lat, 12.05.2048'],['Konto w ZUS','386 940 zł'],['Subkonto','72 410 zł'],['Składki od 2012 r.','od najniższej podstawy dla firm'],['W wieku 65 lat','ok. 4 380 zł brutto'],['W wieku 67 lat','ok. 5 200 zł brutto'],['W wieku 70 lat','ok. 6 740 zł brutto']],
   note:'Prognoza zakłada, że do końca płacisz składki od najniższej podstawy. Wyższa podstawa to wyższa emerytura, ale też wyższe składki teraz. Wpłaty na IKZE odliczysz od dochodu także przy podatku liniowym, a przedsiębiorca ma wyższy limit.',
   skladki:[['2026 (I–X)','10 100 zł'],['2025','11 000 zł'],['2024','9 750 zł'],['2023','9 330 zł'],['2022','7 860 zł']],
   skladkiNote:'Płacisz od najniższej podstawy dla firm, więc co roku wpływa mniej więcej tyle samo; rośnie tylko z płacą minimalną.',
   przyp:['Przypomnij o wpłacie na IKZE',[['Kiedy',DATY.ikze().przyp+', 9:00'],['O czym','wpłata na IKZE do @31.12, odliczysz ją w PIT za '+DATY.ikze().rok+' r.']]]}
 }
};
const PR=PRACE[OS.id]||null;
if(PR)OS.docs.push({id:'praca',name:'Moja praca',img:'assets/card-praca.svg',sub:PR.pracodawca,alert:PR.alert,holder:(OS.imie+' '+OS.nazwisko).toUpperCase(),line:PR.stanowisko,
 f:PR.f,rows:[]});

function openPraca(){
 const det=$('#detail'),top=getComputedStyle($('.status')).display!=='none'?50:6,d=DOCS.find(x=>x.id==='praca');
 const it=(k,ic,h,s)=>`<button class="it" data-k="${k}"><span class="gi">${svg(ic)}</span><span class="x"><b>${h}</b><small>${s}</small></span>${svg('chev')}</button>`;
 const Q={};
 // każda grupa w innym kolorze: e-teczka zielona, zmiany żółte, zlecenia niebieskie
 const kolor={shield:' gzm',bell:' gakt'};
 const grupy=PR.menu.map(([ic,h,a])=>`<div class="ui list glist${kolor[ic]||''}">${hd(ic,h)}
   ${a.filter(([k])=>GM||k[0]!=='g').map(([k,i,t,s,q])=>{Q[k]=q;return it(k,i,t,s)}).join('\n   ')}</div>`).join('\n  ');
 det.innerHTML=`<div style="height:${top}px;flex:none"></div><div class="nav"><button class="back" id="dclose">${svg('back')}Wróć</button><b>Moja praca</b><span></span></div>
  <div class="body"><div class="bigcard" style="background-image:url(${d.img})">${faceHTML(d)}</div>
  <div class="ui"><div class="rows" style="padding-top:4px">${rowsH(PR.rows)}</div>${srcH(PR.zrodlo)}</div>
  ${grupy}</div>`;
 tick();det.classList.add('on');
 $('#dclose').onclick=()=>det.classList.remove('on');
 det.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{det.classList.remove('on');setTimeout(()=>startTopic(Q[b.dataset.k],()=>S[b.dataset.k]()),180)});
}

function pracaInit(){
 if(!PR)return;
 const _open=openDoc;openDoc=function(id){id==='praca'?openPraca():_open(id)};
 const emerQ='Ile będę '+rodz('miała','miał')+' emerytury?';
 Object.assign(S,{
  async pHistoria(){
   await info({icon:'clock',title:PR.pracownicy?'Historia zawodowa':'Historia zatrudnienia',source:'ZUS (dane fikcyjne)',rows:PR.historia,note:PR.historiaNote});
   chips([{label:'Kwalifikacje i uprawnienia',go:S.pKwalif},{label:emerQ,go:S.pEmerytura}]);
  },
  async pKwalif(){
   await info({icon:'id',title:'Kwalifikacje i uprawnienia',source:PR.kwalifSrc,rows:PR.kwalif,flag:PR.kwalifFlag});
   chips([{label:PR.przekazLabel,go:S.pPrzekaz},PR.kwalifAkcja&&{label:PR.kwalifAkcja[0],go:S[PR.kwalifAkcja[1]]}].filter(Boolean));
  },
  async pPrzekaz(){
   await say('Co przekazać? Odbiorca zobaczy tylko to, co zaznaczysz.');
   multi(PR.kwalif.map(k=>k[0]),async sel=>{
    await confirmCard({icon:'scan',title:'Przekazanie kwalifikacji',source:'Znak mObywatela, dane z rejestrów',rows:[['Co',sel.join(', ')],['Komu','zeskanujesz znak mObywatela odbiorcy'],['Ważność potwierdzenia','odbiorca sprawdzi je online przez 30 dni']],label:'Przekaż',
     then:()=>result({title:'Kwalifikacje przekazane',rows:[['Pozycji',String(sel.length)],['Odbiorca',PR.przekazOdbiorca],['Historia','w Twoich sprawach']]})});
   });
  },
  async pEgzamin(){
   await say('Świadectwo przedłużysz, zdając egzamin przed komisją kwalifikacyjną. Komisje działają przy stowarzyszeniach technicznych, a zapisujesz się bezpośrednio u nich, z obecnym świadectwem. W aplikacji przypomnę Ci o terminie.');
   chips([{label:'Przypomnij o świadectwie G3',go:()=>result({title:'Przypomnienie ustawione',rows:[['Kiedy','14.12.2026, 9:00, czyli 4 tygodnie przed końcem ważności'],['O czym','świadectwo G3 ważne do 12.01.2027']]})},{label:'Na razie wystarczy'}]);
  },
  async pPracownicy(){
   await info({icon:'check',title:'Twoi pracownicy',source:'ZUS, zgłoszenia do ubezpieczeń (dane fikcyjne)',rows:PR.pracownicy,
    note:'Tu widać to, co jest w ZUS. Badania, urlopy i szkolenia BHP prowadzisz w dokumentacji pracowniczej firmy, państwo tych danych nie zbiera.'});
   chips([{label:'Gdy zachorujesz',go:S.pChoroba},{label:'Na razie wystarczy'}]);
  },
  async pEmerytura(){
   const E=PR.emerytura;
   await info({icon:'coin',title:'Prognoza emerytury',source:'ZUS, informacja o stanie konta (dane fikcyjne)',rows:E.rows,note:E.note});
   chips([{label:'Historia składek',go:S.pSkladki},E.przyp&&{label:E.przyp[0],go:()=>result({title:'Przypomnienie ustawione',rows:E.przyp[1]})},{label:'Umów e-wizytę w ZUS',go:()=>say('Najbliższy wolny termin e-wizyty w ZUS to 7 grudnia o 10:30. Napisz „umów”, a zarezerwuję.')}].filter(Boolean));
  },
  async pSkladki(){
   const E=PR.emerytura;
   await info({icon:'coin',title:'Historia składek na emeryturę',source:'ZUS, konto ubezpieczonego (dane fikcyjne)',rows:E.skladki,
    note:E.skladkiNote+' Wszystkie lata i każdy miesiąc osobno zobaczysz na swoim koncie w <a href="https://www.zus.pl/ezus" target="_blank" rel="noopener">eZUS</a>.'});
   chips([{label:emerQ,go:S.pEmerytura},{label:'Na razie wystarczy'}]);
  },
  // Ewa jest mianowaną nauczycielką: rozwiązanie stosunku pracy reguluje Karta Nauczyciela (art. 20), nie Kodeks pracy
  async pUtrata(){
   await info({icon:'alert',title:'Gdy szkoła rozwiąże stosunek pracy',source:'Karta Nauczyciela, ustawa o rynku pracy, karty usług gov.pl',
    rows:[['Kiedy szkoła może to zrobić','z mianowaną nauczycielką tylko w przypadkach z Karty Nauczyciela, np. przy likwidacji szkoły albo zmianach organizacyjnych, które zmniejszają liczbę godzin (art. 20)'],
     ['Termin','z końcem roku szkolnego, po 3 miesiącach wypowiedzenia'],
     ['Odprawa','6 pensji, gdy szkoła rozwiązuje stosunek pracy z przyczyn organizacyjnych'],
     ['Stan nieczynny','zamiast tego możesz wybrać 6 miesięcy w stanie nieczynnym z zachowaniem pensji; jeśli w tym czasie nie wrócisz do pracy, dostaniesz odprawę'],
     ['Świadczenie kompensacyjne','masz ponad 30 lat pracy, w tym ponad 20 w szkole, więc po rozwiązaniu stosunku pracy możesz od razu przejść na świadczenie z ZUS'],
     ['Odwołanie','do sądu pracy w ciągu 21 dni od doręczenia, bez opłaty'],
     ['Ubezpieczenie zdrowotne','jeszcze 30 dni, potem przez urząd pracy albo ze świadczenia'],
     ['Zasiłek dla bezrobotnych','gdy nie wybierzesz świadczenia: rejestracja online w urzędzie pracy (zalogujesz się mObywatelem); przy ponad 20 latach stażu 120% kwoty podstawowej, po pięćdziesiątce do 12 miesięcy']],
    note:'Zarejestrujesz się na <a href="https://www.praca.gov.pl" target="_blank" rel="noopener">praca.gov.pl</a>. Świadczenie kompensacyjne wypłaca ZUS, wniosek złożysz na <a href="https://www.zus.pl/ezus" target="_blank" rel="noopener">eZUS</a>.'});
   chips([{label:'Na razie wystarczy'}]);
  },
  async pChoroba(){
   await info({icon:'alert',title:'Gdy zachorujesz',source:'Ustawa o systemie ubezpieczeń społecznych, CEIDG, karty usług gov.pl',
    rows:[['Zwolnienie lekarskie','lekarz wystawia e-ZLA, trafi do ZUS i tutaj'],['Zasiłek chorobowy','przysługuje, bo od 2012 r. płacisz dobrowolną składkę chorobową; 80% podstawy'],
     ['Ile to będzie','ok. 120 zł za dzień, ok. 3 590 zł za 30 dni (wyliczenie uproszczone)'],['Składki w tym czasie','społeczne proporcjonalnie za dni bez choroby, zdrowotna w całości'],
     ['Zawieszenie firmy','nie możesz, dopóki zatrudniasz pracownika na umowę o pracę'],
     ['Kto poprowadzi sprawy','pełnomocnik, ale osobno w każdym urzędzie: CEIDG, ZUS (PEL), urząd skarbowy (UPL-1) i KSeF']]});
   await say('Pełnomocników warto ustanowić zawczasu, a nie dopiero w szpitalu. Jedno pełnomocnictwo nie wystarczy, ale podpiszesz wszystkie naraz, a ja wyślę każde tam, gdzie trzeba.');
   const O='Agnieszka Wiśniewska (żona)';
   chips([{label:'Ustanów pełnomocnika do firmy',go:()=>confirmCard({icon:'id',title:'Pełnomocnictwa do spraw firmy',source:'CEIDG, eZUS, e-Urząd Skarbowy, KSeF; tożsamość z mDowodu',
     rows:[['Pełnomocnik',O],['CEIDG','zmiany we wpisie firmy, bezpłatnie'],['ZUS (PEL)','deklaracje i zaświadczenia na eZUS, bezpłatnie'],['Urząd skarbowy (UPL-1)','podpisywanie deklaracji, bezpłatnie w formie elektronicznej'],['KSeF','wystawianie i odbieranie faktur'],['Od','dziś, do odwołania']],
     label:'Podpisz wszystkie',then:()=>result({title:'Pełnomocnictwa złożone',source:'CEIDG, ZUS, urząd skarbowy, KSeF',rows:[['CEIDG','wpisane'],['ZUS','pełnomocnictwo PEL przyjęte'],['Urząd skarbowy','UPL-1 przyjęte'],['KSeF','uprawnienia nadane'],['Powiadomienie','Agnieszka dostała je w swojej aplikacji'],['Odwołanie','w każdej chwili, tutaj']]})})},
    {label:'Na razie wystarczy'}]);
  }
 });
 // trasy tylko do spraw, które ma bieżąca osoba (np. „zwolnienie” to u Ewy utrata pracy, u Jana choroba)
 const klucze=new Set(PR.menu.flatMap(g=>g[2].map(x=>x[0])));
 const TRASY=[[/kwalifikac|uprawnien|pierwsz\w* pomoc|egzamin|\bg3\b/,'pKwalif'],[/histori\w* (zatrudnienia|zawodow)|swiadectw\w* pracy/,'pHistoria'],
  [/pracownik|badani\w* okresow|skierowani\w* na badani/,'pPracownicy'],[/emerytur|ikze/,'pEmerytura'],
  [/chorob|zachoruj|\bl4\b|zwolnieni\w* lekarsk|pelnomocnik|zawies\w* (firm|dzialaln)/,'pChoroba'],[/strac\w* prac|zwolni|bezroboc|urzad pracy|stan nieczynn/,'pUtrata']];
 const _route=route;
 route=function(t){
  if(pending)return _route(t);
  const n=norm(t),tr=TRASY.find(([re,k])=>klucze.has(k)&&re.test(n));
  return tr?S[tr[1]]():_route(t);
 };
}
document.addEventListener('DOMContentLoaded',pracaInit);
