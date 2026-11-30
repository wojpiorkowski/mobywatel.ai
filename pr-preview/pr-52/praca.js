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
   ['id','Twoje prawa jako nauczycielki',[
    ['pKompens','coin','Świadczenie kompensacyjne','spełniasz warunki, możesz przejść przed sześćdziesiątką','Czy mogę przejść na świadczenie kompensacyjne?'],
    ['pKN','check','Odprawa, nagroda, urlop zdrowotny','co daje Karta Nauczyciela przed emeryturą','Co mi przysługuje z Karty Nauczyciela?'],
    ['pOpieka','clock','Opieka nad mamą','zwolnienie, urlop opiekuńczy, zasiłek z ZUS','Jakie mam prawa, gdy opiekuję się mamą?'],
    ['pPit','doc','PIT za 2026','dwa PIT-11 trafią do Twój e-PIT','Co z moim PIT za ten rok?']]],
   ['shield','Zanim podpiszesz, gdy coś się zmienia',[
    ['pUmowa','doc','Sprawdź pracodawcę i umowę','rejestry i ile dostaniesz na rękę','Dostałam ofertę pracy, sprawdź umowę'],
    ['pUtrata','alert','Gdy szkoła rozwiąże stosunek pracy','Karta Nauczyciela: odprawa albo stan nieczynny','Co zrobić, gdy stracę pracę?']]]],
  historia:[['09.1993–08.2001','SP nr 24 w Lublinie, umowa o pracę, od 1997 r. mianowanie'],['09.2001–obecnie','SP w Lipowcu, mianowanie'],['07.2015–08.2015','Biuro Turystyki Lato sp. z o.o., umowa zlecenia'],['10.2026–obecnie','Lingwa Plus sp. z o.o., umowa zlecenia']],
  historiaNote:'Świadectwa pracy z obu szkół są w Twoich plikach. Nowe świadectwo pracodawca doda tu sam, a umowy zlecenia widać ze zgłoszeń do ZUS.',
  kwalif:[['Magister matematyki','UMCS, 1993, z przygotowaniem pedagogicznym'],['Studia podyplomowe z informatyki','UMCS, 2005, uprawniają do nauczania informatyki'],
   ['Nauczyciel dyplomowany','akt nadania, Lubelski Kurator Oświaty, 2011'],['Egzaminator maturalny','matematyka, ewidencja OKE w Krakowie, od 2012']],
  kwalifSrc:'POL-on (dyplomy uczelni), System Informacji Oświatowej, ewidencja egzaminatorów OKE (dane fikcyjne)',
  przekazLabel:'Przekaż pracodawcy',przekazOdbiorca:'Akademia Matura sp. z o.o. (przykład)',
  oferta:{firma:'Akademia Matura sp. z o.o.',co:'zajęcia przygotowujące do matury z matematyki',umowa:'umowa zlecenia',stawka:'80 zł za godzinę',zl:80,godz:20,brutto:1600,zdrowotna:144,pit:154,netto:1300,
   krs:[['KRS','aktywna od 2015 r., bez upadłości i likwidacji'],['Biała lista VAT','czynny podatnik, rachunek z umowy jest na liście'],['Zaległości','brak wpisów w rejestrach dłużników (stan na dziś)']]},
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
   ['shield','Zanim podpiszesz, gdy coś się zmienia',[
    ['pKontrahent','doc','Sprawdź kontrahenta','dodaj umowę, sprawdzę firmę w KRS i rejestrach','Dostałem zlecenie, sprawdź kontrahenta'],
    ['pChoroba','alert','Gdy zachorujesz','zasiłek, składki, kto poprowadzi firmę','Co, jeśli zachoruję i nie będę mógł pracować?']]],
   ['coin','Obowiązki i ulgi firmy',[
    ['pKalendarz','clock','Kalendarz pracodawcy','ZUS, PIT-11, badania, BHP w jednym miejscu','Jakie mam terminy jako pracodawca?'],
    ['pWakacje','coin','Wakacje składkowe','miesiąc bez składek ZUS raz w roku','Czy mogę skorzystać z wakacji składkowych?'],
    ['pKsef','doc','KSeF i uprawnienia','obowiązkowy od 1.04.2026, kto wystawia faktury','Kto ma dostęp do KSeF mojej firmy?']]],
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
  oferta:{firma:'Budmax Inwestycje sp. z o.o.',co:'instalacje wodne i c.o. w budynku mieszkalnym na Prokocimiu, jako podwykonawca',kwota:'48 000 zł netto',termin:'płatność 90 dni od faktury',inwestor:'Prokocim Park sp. z o.o.',
   krs:[['KRS','aktywna od 2021 r., kapitał 5 000 zł, zarząd zmieniany 2 razy w 2026 r.'],['Biała lista VAT','czynny podatnik, rachunek jest na liście'],['Krajowy Rejestr Zadłużonych','<b>otwarte postępowanie restrukturyzacyjne</b> (09.2026)']]},
  emerytura:{rows:[['Wiek emerytalny','65 lat, 12.05.2048'],['Konto w ZUS','386 940 zł'],['Subkonto','72 410 zł'],['Składki od 2012 r.','od najniższej podstawy dla firm'],['W wieku 65 lat','ok. 4 380 zł brutto'],['W wieku 67 lat','ok. 5 200 zł brutto'],['W wieku 70 lat','ok. 6 740 zł brutto']],
   note:'Prognoza zakłada, że do końca płacisz składki od najniższej podstawy. Wyższa podstawa to wyższa emerytura, ale też wyższe składki teraz. Wpłaty na IKZE odliczysz od dochodu także przy podatku liniowym, a przedsiębiorca ma wyższy limit.',
   skladki:[['2026 (I–X)','10 100 zł'],['2025','11 000 zł'],['2024','9 750 zł'],['2023','9 330 zł'],['2022','7 860 zł']],
   skladkiNote:'Płacisz od najniższej podstawy dla firm, więc co roku wpływa mniej więcej tyle samo; rośnie tylko z płacą minimalną.',
   przyp:['Przypomnij o wpłacie na IKZE',[['Kiedy',DATY.ikze().przyp+', 9:00'],['O czym','wpłata na IKZE do @31.12, odliczysz ją w PIT za '+DATY.ikze().rok+' r.']]]}
 }
};
const PR=PRACE[OS.id]||null;
// mObywatel nie zna cudzych ofert ani umów: użytkownik sam dodaje plik (w pokazie można wziąć przykładową umowę)
function dodajUmowe(tekst){return new Promise(async ok=>{
 await say(tekst);
 const plik=()=>{const f=document.createElement('input');f.type='file';f.accept='image/*,application/pdf';f.onchange=()=>{if(f.files[0]){addUser('Załącznik: '+f.files[0].name);ok(true)}};f.click()};
 chips([{label:'Dodaj plik z umową',go:plik},{label:'Użyj przykładowej umowy (pokaz)',go:()=>ok(true)}]);
})}
if(PR)OS.docs.push({id:'praca',name:'Moja praca',img:'assets/card-praca.svg',sub:PR.pracodawca,alert:PR.alert,holder:(OS.imie+' '+OS.nazwisko).toUpperCase(),line:PR.stanowisko,
 f:PR.f,rows:[]});

function openPraca(){
 const det=$('#detail'),top=getComputedStyle($('.status')).display!=='none'?50:6,d=DOCS.find(x=>x.id==='praca');
 const it=(k,ic,h,s)=>`<button class="it" data-k="${k}"><span class="gi">${svg(ic)}</span><span class="x"><b>${h}</b><small>${s}</small></span>${svg('chev')}</button>`;
 const Q={};
 const grupy=PR.menu.map(([ic,h,a])=>`<div class="ui list glist">${hd(ic,h)}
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
 const O=PR.oferta,emerQ='Ile będę '+rodz('miała','miał')+' emerytury?';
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
   chips([{label:'Historia składek',go:S.pSkladki},S.pKompens&&OS.id==='ewa'&&{label:'Świadczenie kompensacyjne przed sześćdziesiątką',go:S.pKompens},E.przyp&&{label:E.przyp[0],go:()=>result({title:'Przypomnienie ustawione',rows:E.przyp[1]})},{label:'Umów e-wizytę w ZUS',go:()=>say('Najbliższy wolny termin e-wizyty w ZUS to 7 grudnia o 10:30. Napisz „umów”, a zarezerwuję.')}].filter(Boolean));
  },
  async pSkladki(){
   const E=PR.emerytura;
   await info({icon:'coin',title:'Historia składek na emeryturę',source:'ZUS, konto ubezpieczonego (dane fikcyjne)',rows:E.skladki,
    note:E.skladkiNote+' Wszystkie lata i każdy miesiąc osobno zobaczysz na swoim koncie w <a href="https://www.zus.pl/ezus" target="_blank" rel="noopener">eZUS</a>.'});
   chips([{label:emerQ,go:S.pEmerytura},{label:'Na razie wystarczy'}]);
  },
  async pUmowa(){
   if(!await dodajUmowe('Dodaj umowę albo ofertę, którą dostałaś (zdjęcie, skan albo PDF). Odczytam z niej firmę i warunki, a firmę sprawdzę w publicznych rejestrach.'))return;
   await say(`Z umowy: ${O.firma}, ${O.co}, ${O.umowa}, ${O.stawka}.`);
   await info({icon:'shield',title:O.firma,source:'KRS, Biała lista VAT, rejestry dłużników (dane fikcyjne)',rows:O.krs,tone:'ok'});
   await info({icon:'coin',title:'Ile dostaniesz na rękę',source:'Wyliczenie uproszczone, stawki 2026',
    rows:[['Miesięcznie',O.godz+' h × '+O.zl+' zł = '+O.brutto+' zł brutto'],['Składki emerytalna i rentowa','nie, masz etat z pensją powyżej minimalnej'],['Składka zdrowotna (9%)','−'+O.zdrowotna+' zł'],['Zaliczka na PIT','−'+O.pit+' zł (koszty 20%)'],['Na rękę','<b>ok. '+O.netto+' zł</b>']],
    note:'Karta Nauczyciela: dodatkowa praca nie może utrudniać obowiązków w szkole, a korepetycji dla własnych uczniów lepiej unikać.'});
   await say('Firma wygląda w rejestrach w porządku. W umowie sprawdź jeszcze termin płatności i okres wypowiedzenia.');
   chips([{label:'Przekaż kwalifikacje firmie',go:S.pPrzekaz},{label:'Na razie wystarczy'}]);
  },
  async pKontrahent(){
   if(!await dodajUmowe('Dodaj umowę albo zlecenie od kontrahenta (zdjęcie, skan albo PDF). Odczytam z niej strony i warunki, a kontrahenta sprawdzę w publicznych rejestrach.'))return;
   await say(`Z umowy: ${O.firma}, ${O.co}, ${O.kwota}, ${O.termin}.`);
   await info({icon:'shield',title:O.firma,source:'KRS, Biała lista VAT, Krajowy Rejestr Zadłużonych (dane fikcyjne)',rows:O.krs,
    flag:'Spółka jest w restrukturyzacji. To nie wyklucza współpracy, ale zwiększa ryzyko, że zapłata się opóźni.'});
   await info({icon:'doc',title:'Jak się zabezpieczyć',source:'Kodeks cywilny, ustawa o VAT (uproszczone)',
    rows:[['Zgłoś się inwestorowi','przed rozpoczęciem prac; jeśli inwestor nie sprzeciwi się w 30 dni, odpowiada za Twoje wynagrodzenie razem z wykonawcą (art. 647¹ Kodeksu cywilnego)'],
     ['Termin zapłaty','90 dni to długo przy firmie w restrukturyzacji; zaproponuj 30 dni i płatność po etapach'],
     ['Podzielona płatność','instalacje są w załączniku 15 do ustawy o VAT: przy fakturze powyżej 15 000 zł brutto dopisek „mechanizm podzielonej płatności”'],
     ['Faktura','przez KSeF, kontrahent dostanie ją od razu']]});
   await say('Nie odradzam tego zlecenia, ale zabezpiecz się przed podpisaniem. Mogę przygotować zgłoszenie do inwestora.');
   chips([{label:'Przygotuj zgłoszenie do inwestora',go:()=>confirmCard({icon:'mail',title:'Zgłoszenie podwykonawcy',source:'Do: '+O.inwestor+' (inwestor), przez e-Doręczenia',
     rows:[['Podwykonawca',PR.rows[0][1]],['Wykonawca',O.firma],['Zakres',O.co.split(',')[0]],['Wynagrodzenie',O.kwota],['Skutek','bez sprzeciwu w 30 dni inwestor odpowiada za zapłatę razem z wykonawcą']],
     label:'Podpisz i wyślij',then:()=>result({title:'Zgłoszenie wysłane',source:'e-Doręczenia, dowód otrzymania',rows:[['Dowód otrzymania','godz. '+now()+', '+today()],['Sprzeciw inwestora','możliwy do 30 dni, dam Ci znać']]})})},
    {label:'Przekaż uprawnienia kontrahentowi',go:S.pPrzekaz},{label:'Na razie wystarczy'}]);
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
   chips([{label:'Świadczenie kompensacyjne',go:S.pKompens},{label:'Na razie wystarczy'}]);
  },
  async pChoroba(){
   await info({icon:'alert',title:'Gdy zachorujesz',source:'Ustawa o systemie ubezpieczeń społecznych, CEIDG, karty usług gov.pl',
    rows:[['Zwolnienie lekarskie','lekarz wystawia e-ZLA, trafi do ZUS i tutaj'],['Zasiłek chorobowy','przysługuje, bo od 2012 r. płacisz dobrowolną składkę chorobową; 80% podstawy'],
     ['Ile to będzie','ok. 120 zł za dzień, ok. 3 590 zł za 30 dni (wyliczenie uproszczone)'],['Składki w tym czasie','społeczne proporcjonalnie za dni bez choroby, zdrowotna w całości'],
     ['Zawieszenie firmy','nie możesz, dopóki zatrudniasz pracownika na umowę o pracę'],
     ['Kto poprowadzi sprawy','pełnomocnik, ale osobno w każdym urzędzie: CEIDG, ZUS (PEL), urząd skarbowy (UPL-1) i KSeF'],
     ['Gdy stanie się najgorsze','zarządca sukcesyjny wpisany do CEIDG prowadzi firmę po śmierci właściciela; bez niego umowy z pracownikami wygasają']]});
   await say('Pełnomocników warto ustanowić zawczasu, a nie dopiero w szpitalu. Jedno pełnomocnictwo nie wystarczy, ale podpiszesz wszystkie naraz, a ja wyślę każde tam, gdzie trzeba.');
   const O='Agnieszka Wiśniewska (żona)';
   chips([{label:'Ustanów pełnomocnika do firmy',go:()=>confirmCard({icon:'id',title:'Pełnomocnictwa do spraw firmy',source:'CEIDG, eZUS, e-Urząd Skarbowy, KSeF; tożsamość z mDowodu',
     rows:[['Pełnomocnik',O],['CEIDG','zmiany we wpisie firmy, bezpłatnie'],['ZUS (PEL)','deklaracje i zaświadczenia na eZUS, bezpłatnie'],['Urząd skarbowy (UPL-1)','podpisywanie deklaracji, bezpłatnie w formie elektronicznej'],['KSeF','wystawianie i odbieranie faktur'],['Od','dziś, do odwołania']],
     label:'Podpisz wszystkie',then:()=>result({title:'Pełnomocnictwa złożone',source:'CEIDG, ZUS, urząd skarbowy, KSeF',rows:[['CEIDG','wpisane'],['ZUS','pełnomocnictwo PEL przyjęte'],['Urząd skarbowy','UPL-1 przyjęte'],['KSeF','uprawnienia nadane'],['Powiadomienie','Agnieszka dostała je w swojej aplikacji'],['Odwołanie','w każdej chwili, tutaj']]})})},
    {label:'Wskaż zarządcę sukcesyjnego',go:()=>confirmCard({icon:'id',title:'Zarządca sukcesyjny',source:'CEIDG, tożsamość z mDowodu',
     rows:[['Zarządca',O],['Co robi','po śmierci właściciela prowadzi firmę do 2 lat: wypłaca pensje, kończy zlecenia, zachowuje NIP'],['Zgoda','Agnieszka potwierdzi ją w swojej aplikacji'],['Wpis','CEIDG, bezpłatnie']],
     label:'Podpisz i wyślij',then:()=>result({title:'Wniosek wysłany',source:'CEIDG',rows:[['Zarządca',O],['Wpis','po zgodzie Agnieszki'],['Zmiana','w każdej chwili, tutaj']]})})},
    {label:'Na razie wystarczy'}]);
  },
  // Ewa: świadczenie kompensacyjne (ustawa o nauczycielskich świadczeniach kompensacyjnych); warunki z danych osoby
  async pKompens(){
   await info({icon:'coin',title:'Nauczycielskie świadczenie kompensacyjne',source:'Ustawa o nauczycielskich świadczeniach kompensacyjnych, ZUS (dane fikcyjne)',
    rows:[['Staż pracy','33 lata, wymagane co najmniej 30: <b>spełniasz</b>'],['Praca w szkole','33 lata przy tablicy, wymagane co najmniej 20: <b>spełniasz</b>'],['Wiek','57 lat, wymagany próg dla kobiet jest niższy: <b>spełniasz</b>'],
     ['Warunek','rozwiązanie stosunku pracy, także na własny wniosek'],['Do kiedy','do 60. urodzin (03.02.2029), potem ZUS sam przyzna emeryturę'],
     ['Ile','ok. 3 500 zł brutto miesięcznie (wyliczenie uproszczone; dokładną kwotę poda ZUS)'],['Dorabianie','możesz, ale ponad 70% przeciętnej pensji ZUS zmniejszy świadczenie'],
     ['Odprawa','przejście na świadczenie daje prawo do odprawy z Karty Nauczyciela, jak przy emeryturze']],
    note:'Świadczenie jest niższe niż emerytura w wieku 60 lat, bo przez te lata nie płacisz składek ze szkolnej pensji. Wniosek składasz w ZUS po rozwiązaniu stosunku pracy, najlepiej z końcem roku szkolnego.'});
   chips([{label:'Porównaj z emeryturą',go:S.pEmerytura},{label:'Odprawa i nagroda jubileuszowa',go:S.pKN},{label:'Umów e-wizytę w ZUS',go:()=>say('Najbliższy wolny termin e-wizyty w ZUS to 7 grudnia o 10:30. Napisz „umów”, a zarezerwuję.')}]);
  },
  async pKN(){
   await info({icon:'check',title:'Karta Nauczyciela: co Ci przysługuje',source:'Karta Nauczyciela, System Informacji Oświatowej (dane fikcyjne)',
    rows:[['Odprawa przy przejściu na emeryturę albo świadczenie kompensacyjne','3 pensje (art. 87)'],
     ['Nagroda jubileuszowa','za 35 lat pracy (09.2028) 200% pensji; wypłaca szkoła'],
     ['Urlop dla poratowania zdrowia','do roku płatnego urlopu na podstawie orzeczenia lekarza medycyny pracy; łącznie najwyżej 3 lata w całej karierze (art. 73)'],
     ['Dodatek za wysługę lat','20% pensji, już naliczany'],
     ['Dodatkowa praca','możesz ją podjąć, jeśli nie utrudnia pracy w szkole; przy konflikcie dyrektor może się sprzeciwić (art. 35)']],
    note:'Odprawę i nagrodę wypłaca szkoła z budżetu gminy. Jeśli przejdziesz na świadczenie wcześniej niż 12 miesięcy przed 35-leciem pracy, nagroda za 35 lat przepadnie; przy krótszym odstępie szkoła wypłaci ją przy odejściu. Warto zaplanować termin.'});
   chips([{label:'Świadczenie kompensacyjne',go:S.pKompens},{label:'Na razie wystarczy'}]);
  },
  async pOpieka(){
   await info({icon:'clock',title:'Opieka nad mamą',source:'Kodeks pracy (stosowany do nauczycieli przez Kartę Nauczyciela), ZUS',
    rows:[['Mama','Halina Kamińska, 84 lata'],
     ['Nagła sprawa','2 dni albo 16 godzin w roku zwolnienia od pracy z powodu siły wyższej, płatne 50% (art. 148¹ Kodeksu pracy)'],
     ['Urlop opiekuńczy','5 dni w roku, bezpłatny, gdy mama potrzebuje opieki ze względów medycznych (art. 173¹)'],
     ['Zasiłek opiekuńczy z ZUS','do 14 dni w roku, 80% pensji, jeśli mama mieszka z Tobą; lekarz wystawia e-ZLA na Ciebie'],
     ['Świadczenia mamy','dodatek pielęgnacyjny przysługuje jej od 75. roku życia, wypłacany z emeryturą']],
    note:'W szkole zastępstwo organizuje dyrektor, więc o zwolnieniu daj znać jak najwcześniej. Recepty mamy znajdziesz w zakładce leków.'});
   chips([{label:'Na razie wystarczy'}]);
  },
  async pPit(){
   await info({icon:'doc',title:'PIT za 2026 r.',source:'Ministerstwo Finansów, Twój e-PIT (dane fikcyjne)',
    rows:[['PIT-11 ze szkoły','szkoła wyśle do końca lutego 2027'],['PIT-11 z Lingwa Plus','umowa zlecenia od 10.2026, też do końca lutego'],['Twój e-PIT','od 15.02.2027 zeznanie będzie gotowe z oboma przychodami'],
     ['Ulga','możesz przekazać 1,5% podatku organizacji pożytku publicznego'],['Termin','do @30.04.2027; jeśli nic nie zrobisz, zeznanie zostanie złożone automatycznie']]});
   chips([{label:'Przypomnij, gdy e-PIT będzie gotowy',go:()=>result({title:'Przypomnienie ustawione',rows:[['Kiedy','15.02.2027, 9:00'],['O czym','Twój e-PIT za 2026 r.']]})},{label:'Na razie wystarczy'}]);
  },
  // Jan: terminy, które państwo zna z jego zgłoszeń (ZUS, US); badania i BHP prowadzi sam, więc tylko przypominamy zasady
  async pKalendarz(){
   await info({icon:'clock',title:'Kalendarz pracodawcy',source:'ZUS, urząd skarbowy, Kodeks pracy (stan Twojej firmy z rejestrów, dane fikcyjne)',
    rows:[['Co miesiąc do 15.','deklaracja i składki ZUS za siebie i pracowników'],['Co miesiąc do 20.','zaliczki PIT pracowników i Twoja (liniowy)'],
     ['Do @31.01','PIT-4R za cały rok i PIT-11 pracowników do urzędu skarbowego'],['Do końca lutego','PIT-11 dla Pawła i Kamila'],
     ['Do @20.05','roczne rozliczenie składki zdrowotnej (podatek liniowy)'],['Do @30.04','Twój PIT-36L'],
     ['Nowy pracownik','umowa na piśmie przed dopuszczeniem do pracy, badania wstępne i szkolenie BHP przed pierwszym dniem, zgłoszenie do ZUS w 7 dni'],
     ['Badania okresowe i BHP','terminy z orzeczeń i zaświadczeń pracowników; prowadzisz je w dokumentacji firmy']]});
   chips([{label:'Dodaj terminy do kalendarza',go:()=>result({title:'Terminy dodane',rows:[['Kalendarz','ZUS, PIT, roczne rozliczenie zdrowotnej'],['Przypomnienia','3 dni przed każdym terminem']]})},{label:'Twoi pracownicy',go:S.pPracownicy},{label:'Na razie wystarczy'}]);
  },
  async pWakacje(){
   await info({icon:'coin',title:'Wakacje składkowe',source:'Ustawa o systemie ubezpieczeń społecznych, ZUS (dane fikcyjne)',
    rows:[['Co daje','raz w roku jeden miesiąc bez Twoich składek społecznych; zdrowotną i składki pracowników płacisz jak zwykle'],
     ['Warunki','mniej niż 10 pracowników i przychód do 2 mln euro w zeszłym roku: <b>spełniasz</b>'],['Ile oszczędzisz','ok. 1 900 zł (Twoje składki społeczne z chorobową)'],
     ['Wniosek','RWS na eZUS, w miesiącu przed wybranym miesiącem'],['W 2026 r.','jeszcze nie korzystałeś']],
    note:'Składki za ten miesiąc opłaci budżet państwa, więc okres liczy się do emerytury.'});
   chips([{label:'Złóż wniosek RWS na styczeń',go:()=>confirmCard({icon:'coin',title:'Wniosek o zwolnienie z opłacania składek (RWS)',source:'eZUS, tożsamość z mDowodu',
     rows:[['Płatnik',PR.rows[0][1]],['Miesiąc','styczeń 2027'],['Zwolnienie','składki społeczne przedsiębiorcy'],['Termin wniosku','do końca grudnia']],
     label:'Podpisz i wyślij',then:()=>result({title:'Wniosek RWS wysłany',source:'ZUS',rows:[['Miesiąc','styczeń 2027'],['Odpowiedź','ZUS potwierdzi na eZUS i tutaj']]})})},{label:'Na razie wystarczy'}]);
  },
  async pKsef(){
   await info({icon:'doc',title:'KSeF w Twojej firmie',source:'Krajowy System e-Faktur (dane fikcyjne)',
    rows:[['Obowiązek','dla Twojej firmy od @1.04.2026; faktury wystawiasz i odbierasz tylko w KSeF'],['Uprawnienia','Jan Wiśniewski: pełne'],['Biuro rachunkowe','odczyt faktur, nadane 03.2026'],['Faktury w 2026 r.','wystawione 148, odebrane 212']],
    note:'Gdy KSeF nie działa, wystawiasz fakturę offline i wysyłasz ją do systemu następnego dnia roboczego.'});
   chips([{label:'Ustanów pełnomocnika do firmy',go:S.pChoroba},{label:'Na razie wystarczy'}]);
  }
 });
 // trasy tylko do spraw, które ma bieżąca osoba (np. „zwolnienie” to u Ewy utrata pracy, u Jana choroba)
 const klucze=new Set(PR.menu.flatMap(g=>g[2].map(x=>x[0])));
 const TRASY=[[/kwalifikac|uprawnien|pierwsz\w* pomoc|egzamin|\bg3\b/,'pKwalif'],[/histori\w* (zatrudnienia|zawodow)|swiadectw\w* pracy/,'pHistoria'],
  [/pracownik|badani\w* okresow|skierowani\w* na badani/,'pPracownicy'],[/emerytur|ikze/,'pEmerytura'],
  [/kontrahent|podwykonaw|sprawdz firm|dostalem zleceni/,'pKontrahent'],[/ofert\w* pracy|sprawdz umow|umow\w* zlecen|na reke|pracodawc/,'pUmowa'],
  [/chorob|zachoruj|\bl4\b|zwolnieni\w* lekarsk|pelnomocnik|zawies\w* (firm|dzialaln)|zarzadc\w* sukcesyj/,'pChoroba'],[/strac\w* prac|zwolni|bezroboc|urzad pracy|stan nieczynn/,'pUtrata'],
  [/kompensac|kompensowk|przed emerytur/,'pKompens'],[/karty? nauczyciela|odpraw|nagrod\w* jubileusz|poratowani/,'pKN'],[/opiek\w* nad (mam|matk)|opiekuj|urlop\w* opiekunc|zasilek opiekunczy/,'pOpieka'],
  [/\bpit\b|e.?pit|zeznani/,'pPit'],[/terminy? (jako )?pracodawc|kalendarz|pit.?11|pit.?4r|bhp/,'pKalendarz'],[/wakacj\w* skladkow|\brws\b/,'pWakacje'],[/ksef|e.?faktur/,'pKsef']];
 const _route=route;
 route=function(t){
  if(pending)return _route(t);
  const n=norm(t),tr=TRASY.find(([re,k])=>klucze.has(k)&&re.test(n));
  return tr?S[tr[1]]():_route(t);
 };
}
document.addEventListener('DOMContentLoaded',pracaInit);
