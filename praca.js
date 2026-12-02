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
    ['pSkladki','db','Składki i konto w ZUS','ostatnia składka za 10.2026 · 653 tys. zł na koncie','Pokaż moje składki w ZUS'],
    ['pEmerytura','coin','Emerytura','wiek emerytalny 60 lat, 03.02.2029','Ile będę miała emerytury?']]],
   ['shield','Gdy coś się zmienia',[
    ['pPrzejscie','coin','Chcę przejść na emeryturę','świadczenie kompensacyjne już teraz albo emerytura w 2029','Kiedy mogę przejść na emeryturę?'],
    ['pZdrowie','alert','Choroba i urlop dla poratowania zdrowia','zwolnienie lekarskie, zasiłek, do roku urlopu','Co mi przysługuje, gdy zachoruję?'],
    ['pSzkola','dom','Zmiana szkoły albo łączenie etatów','przeniesienie z mianowaniem, uzupełnienie etatu','Czy mogę zmienić szkołę albo uczyć w dwóch?'],
    ['pUtrata','alert','Gdy szkoła rozwiąże stosunek pracy','Karta Nauczyciela: odprawa albo stan nieczynny','Co zrobić, gdy stracę pracę?']]],
   // same ogłoszenia z kuratorium i urzędu pracy; aplikuje się u pracodawcy, nie przez portal
   ['bell','Praca dla nauczycieli',[
    ['pOferty','bell','Oferty w gminie i powiecie','3 oferty z matematyki i informatyki · kuratorium, urząd pracy','Jakie są oferty pracy dla nauczycieli w okolicy?']]]],
  historia:[['09.1993–08.2001','SP nr 24 w Lublinie, umowa o pracę, od 1997 r. mianowanie'],['09.2001–obecnie','SP w Lipowcu, mianowanie'],['07.2015–08.2015','Biuro Turystyki Lato sp. z o.o., umowa zlecenia'],['10.2026–obecnie','Lingwa Plus sp. z o.o., umowa zlecenia']],
  historiaNote:'Świadectwa pracy z obu szkół są w Twoich plikach. Nowe świadectwo pracodawca doda tu sam, a umowy zlecenia widać ze zgłoszeń do ZUS.',
  kwalif:[['Magister matematyki','UMCS, 1993, z przygotowaniem pedagogicznym'],['Studia podyplomowe z informatyki','UMCS, 2005, uprawniają do nauczania informatyki'],
   ['Nauczyciel dyplomowany','akt nadania, Lubelski Kurator Oświaty, 2011'],['Egzaminator maturalny','matematyka, ewidencja OKE w Krakowie, od 2012']],
  kwalifSrc:'POL-on (dyplomy uczelni), System Informacji Oświatowej, ewidencja egzaminatorów OKE (dane fikcyjne)',
  przekazLabel:'Przekaż pracodawcy',przekazOdbiorca:'Akademia Matura sp. z o.o. (przykład)',
  emerytura:{rows:[['Wiek emerytalny','60 lat, 03.02.2029'],['Składki','512 300 zł'],['Kapitał początkowy','98 700 zł'],['W wieku 60 lat','ok. 3 980 zł brutto'],['W wieku 62 lat','ok. 4 730 zł brutto'],['W wieku 65 lat','ok. 6 120 zł brutto']],
   note:'Każdy rok dłużej podnosi emeryturę, bo rośnie kapitał i skraca się średnie dalsze trwanie życia.',
   // konto i ostatnie miesiące; całą historię (od 1999 r. miesiąc po miesiącu) pokazuje eZUS
   konto:[['Konto w ZUS','512 300 zł'],['Subkonto','41 900 zł'],['Kapitał początkowy','98 700 zł<small class="gsm">za pracę przed 1999 r.</small>'],['Razem<small class="gsm">po waloryzacji 01.06.2026</small>','652 900 zł']],
   // pensja brutto z miesiąca; rozbicie na składki i podatek liczy rozbij() niżej
   etat:true,miesiace:[['10.2026',10230,'z nagrodą na Dzień Edukacji'],['09.2026',9257],['08.2026',9257],['07.2026',9257],['06.2026',9257],['05.2026',9257]],prognoza:[['W wieku 60 lat, 03.02.2029','ok. 3 980 zł brutto']],
   skladkiNote:'Składkę na emeryturę (19,52% pensji) odprowadza szkoła; za listopad wpłaci ją do @15 grudnia. Z umowy zlecenia w Lingwa Plus jest tylko składka zdrowotna, bo pensja z etatu przekracza płacę minimalną.',
   // w 2026 r. kobieta może przejść na świadczenie kompensacyjne od 56 lat (próg rośnie co 2 lata); wylicza się je jak emeryturę z kapitału
   przejscie:[['Emerytura','od 03.02.2029, gdy skończysz 60 lat; wniosek złożysz od 04.01.2029'],
    ['Świadczenie kompensacyjne','wcześniejsze świadczenie dla nauczycieli; spełniasz warunki już teraz: masz ponad 56 lat i 33 lata pracy, wszystkie w szkole, na ponad pół etatu'],
    ['Jak','rozwiązujesz stosunek pracy na własną prośbę (3 miesiące wypowiedzenia, szkoły zwykle uzgadniają koniec roku szkolnego) i składasz wniosek do ZUS'],
    ['Ile','od 09.2027 ok. 2 800 zł brutto, bo kapitał przestaje rosnąć; od 60 lat ZUS z urzędu przyzna emeryturę, ok. 3 300 zł zamiast ok. 3 980 zł przy pracy do końca'],
    ['Dorabianie','możesz, także na zleceniu w Lingwa Plus, ale powyżej limitów przychodu ZUS zmniejszy albo zawiesi świadczenie'],
    ['Odprawa','6 pensji (ok. 56 tys. zł brutto), bo masz ponad 20 lat pracy w szkole; tak samo przy świadczeniu i przy emeryturze'],
    ['Kto odpowiada','dyrektor szkoły: rozwiązanie stosunku pracy, odprawa, świadectwo pracy i zaświadczenie do wniosku; ZUS: przyznanie i wypłata']],
   zdrowie:[['Zwolnienie lekarskie','lekarz wystawia e-ZLA, szkoła i ZUS dostają je same; zobaczysz je tutaj'],
    ['Pierwsze 14 dni w roku','wynagrodzenie chorobowe od szkoły (krócej niż 33 dni, bo masz ponad 50 lat), 80% pensji'],
    ['Od 15. dnia','zasiłek chorobowy z ZUS, 80% pensji, do 182 dni; wypłaca go szkoła jako płatnik'],
    ['Zlecenie w Lingwa Plus','na zwolnieniu nie prowadź korepetycji, bo stracisz zasiłek; ze zlecenia zasiłku nie ma, bo nie płacisz z niego składki chorobowej'],
    ['Urlop dla poratowania zdrowia','do roku naraz, w sumie do 3 lat w całej pracy, gdy wymaga tego leczenie albo sanatorium; przysługuje Ci, bo masz ponad 7 lat pracy w szkole na pełnym etacie'],
    ['Pensja na urlopie','wynagrodzenie zasadnicze, dodatek za wysługę lat i dodatek wiejski; w tym czasie nie możesz pracować zarobkowo, także na zleceniu'],
    ['Przed emeryturą','gdy do emerytury zostanie mniej niż rok, urlop skończy się z końcem miesiąca przed jej nabyciem'],
    ['Kto odpowiada','dyrektor szkoły kieruje na badanie i udziela urlopu; lekarz medycyny pracy orzeka, czy jest potrzebny; ZUS kontroluje zwolnienia']],
   szkola:[['Przeniesienie do innej szkoły','na własną prośbę, za zgodą dyrektora nowej szkoły; zachowujesz mianowanie, stopień dyplomowany i staż'],
    ['Gdy brakuje godzin','gmina może uzupełnić Ci etat w innej szkole w gminie, np. w SP w Woli Lipowieckiej; pensja liczy się z obu szkół jak z jednego etatu'],
    ['Zamiast zwolnienia','przy braku godzin dyrektor może też za Twoją zgodą ograniczyć etat, ale nie mniej niż do połowy'],
    ['Druga szkoła','możesz uczyć dodatkowo w innej szkole na osobnej umowie, jeśli nie koliduje to z planem lekcji'],
    ['Kto odpowiada','dyrektor szkoły (przydział godzin, zgoda na przeniesienie), Wójt Gminy Lipowiec jako organ prowadzący (uzupełnienie etatu), Lubelski Kurator Oświaty (nadzór)']],
   oferty:[{s:'Nauczyciel matematyki',g:'Szkoła Podstawowa w Woli Lipowieckiej, gmina Lipowiec',wym:'6/18 etatu od @01.02.2027, na stałe',do:'18.12.2026',zr:'Lubelski Kurator Oświaty, oferty pracy'},
    {s:'Nauczyciel informatyki',g:'Zespół Szkół Ponadpodstawowych w Lipowcu, powiat lubelski',wym:'8/18 etatu od @01.02.2027',do:'08.01.2027',zr:'Lubelski Kurator Oświaty, oferty pracy'},
    {s:'Nauczyciel matematyki w kursach maturalnych',g:'Centrum Edukacji Plus, Lublin (szkoła niepubliczna)',wym:'umowa zlecenia, weekendy',do:'31.01.2027',zr:'Powiatowy Urząd Pracy w Lublinie'}]}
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
    ['pSkladki','db','Składki i konto w ZUS','ostatnia składka za 10.2026 · 459 tys. zł na koncie','Pokaż moje składki w ZUS'],
    ['pPracownicy','check','Twoi pracownicy','2 osoby zgłoszone w ZUS','Kogo mam zgłoszonego w ZUS?'],
    ['pEmerytura','coin','Emerytura','prognoza przy składkach przedsiębiorcy','Ile będę miał emerytury?']]],
   ['shield','Gdy coś się zmienia',[
    ['pChoroba','alert','Gdy zachorujesz','zasiłek, składki, kto poprowadzi firmę','Co, jeśli zachoruję i nie będę mógł pracować?'],
    ['pZawieszenie','clock','Gdy chcesz zawiesić firmę','składki, na jak długo, co z pracownikami','Czy mogę zawiesić firmę?'],
    ['pBrakNaSkladki','coin','Gdy brakuje pieniędzy na składki','wakacje składkowe, odroczenie, raty','Co zrobić, gdy nie mam na składki?'],
    ['pRodzic','baby','Gdy w rodzinie pojawi się dziecko','zasiłek ojcowski i rodzicielski dla przedsiębiorcy','Co mi przysługuje, gdy urodzi mi się dziecko?']]],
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
   // Jan zaczął pracę w 2002 r., więc nie ma kapitału początkowego; płaci od najniższej podstawy (60% prognozowanej przeciętnej pensji)
   konto:[['Konto w ZUS','386 940 zł'],['Subkonto','72 410 zł'],['Kapitał początkowy','brak<small class="gsm">pracujesz od 2002 r., wszystko jest na koncie</small>'],['Razem<small class="gsm">po waloryzacji 01.06.2026</small>','459 350 zł']],
   // dochód firmy z miesiąca (przychód minus koszty); od niego zależą zdrowotna i zaliczka na PIT
   miesiace:[['10.2026',13500],['09.2026',15200],['08.2026',9800],['07.2026',12100],['06.2026',14600],['05.2026',11300]],
   lata:[['2026 (I–X)','11 030 zł'],['2025','11 000 zł'],['2024','9 750 zł']],
   prognoza:[['W wieku 65 lat, 12.05.2048','ok. 4 380 zł brutto'],['Z podstawą o 1 000 zł wyższą','ok. 4 750 zł<small class="gsm">składka +195 zł</small>']],
   skladkiNote:'Płacisz od najniższej podstawy dla firm, w 2026 r. 5 652 zł, więc na emeryturę idzie co miesiąc 1 103 zł (19,52%). Od stycznia podstawa rośnie razem z prognozowaną przeciętną pensją. Składkę za listopad, razem ze składkami pracowników, zapłacisz do @15 grudnia. Składki pracowników są na ich kontach, nie na Twoim.',
   przyp:['Przypomnij o wpłacie na IKZE',[['Kiedy',DATY.ikze().przyp+', 9:00'],['O czym','wpłata na IKZE do @31.12, odliczysz ją w PIT za '+DATY.ikze().rok+' r.']]]}
 }
};
const PR=PRACE[OS.id]||null;
if(PR)OS.docs.push({id:'praca',name:'Moja praca',img:'assets/card-praca.svg',sub:PR.pracodawca,alert:PR.alert,holder:(OS.imie+' '+OS.nazwisko).toUpperCase(),line:PR.stanowisko,
 f:PR.f,rows:[]});

/* Rozbicie miesiąca na składki i podatek (stawki 2026 r.). Etat: od pensji brutto, część płaci pracownik, część szkoła.
   Firma na podatku liniowym: społeczne od najniższej podstawy 5 652 zł, zdrowotna 4,9% dochodu, zaliczka 19%. */
// twarde spacje, żeby kwota nie łamała się w połowie
const zl=v=>v.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0')+'\u00a0zł',zl0=v=>Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0')+'\u00a0zł';
function rozbij(E,[m,k,opis]){
 const P=(x,st)=>Math.round(x*st)/100,sek=t=>[`<b>${t}</b>`,''];
 if(E.etat){
  const em=P(k,9.76),re=P(k,1.5),ch=P(k,2.45),spol=em+re+ch,zd=P(k-spol,9),pit=Math.max(0,Math.round((k-spol-250)*.12-300));
  const s2=[P(k,9.76),P(k,6.5),P(k,1.67),P(k,2.45)];
  return {em:em*2,rows:[sek('Potrącone z pensji '+zl0(k)+' brutto'),['Emerytalna (9,76%)',zl(em)],['Rentowa (1,5%)',zl(re)],['Chorobowa (2,45%)',zl(ch)],['Zdrowotna (9%)',zl(zd)],['Zaliczka na PIT (12%)',zl(pit)+'<small class="gsm">po kosztach 250 zł i kwocie zmniejszającej 300 zł</small>'],['Na Twoje konto w banku',zl(k-spol-zd-pit)],
   sek('Płaci szkoła od siebie'),['Emerytalna (9,76%)',zl(s2[0])],['Rentowa (6,5%)',zl(s2[1])],['Wypadkowa (1,67%)',zl(s2[2])],['Fundusz Pracy i FS (2,45%)',zl(s2[3])],
   ['Na Twoje konto emerytalne','<em>'+zl(em*2)+'</em>']],opis:(opis?opis+' · ':'')+'pensja '+zl0(k)+' brutto, PIT '+zl0(pit)};
 }
 const B=5652,sp=[['Emerytalna (19,52%)',P(B,19.52)],['Rentowa (8%)',P(B,8)],['Chorobowa, dobrowolna (2,45%)',P(B,2.45)],['Wypadkowa (1,67%)',P(B,1.67)],['Fundusz Pracy i FS (2,45%)',P(B,2.45)]];
 const spol=sp.slice(0,4).reduce((a,x)=>a+x[1],0),zus=sp.reduce((a,x)=>a+x[1],0),zd=P(k,4.9),pit=Math.round((k-spol-zd)*.19);
 opis='do ZUS '+zl0(zus+zd)+', PIT '+zl0(pit);
 return {em:sp[0][1],rows:[sek('Składki do ZUS od podstawy '+zl0(B)),...sp.map(([n,v])=>[n,zl(v)]),['Zdrowotna (4,9% dochodu)',zl(zd)],['Razem do ZUS',zl(zus+zd)],
  ['Na Twoje konto emerytalne','<em>'+zl(sp[0][1])+'</em>'],
  sek('Podatek, dochód '+zl0(k)),['Zaliczka na PIT (19%)',zl(pit)+'<small class="gsm">po odjęciu składek społecznych i zdrowotnej</small>']],opis};
}
// miesiąc jako rozwijany wiersz: zwinięty pokazuje składkę na emeryturę, rozwinięty wszystkie składki i podatek
const miesH=E=>E.miesiace.map(x=>{const R=rozbij(E,x);
 return `<details class="mies"><summary class="row"><span>${x[0]}${R.opis?'<small class="gsm">'+R.opis+'</small>':''}</span><b>${zl0(R.em)}</b></summary><div class="mies-in">${R.rows.map(([a,b])=>`<div class="row"><span>${a}</span><b>${b}</b></div>`).join('')}</div></details>`}).join('');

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
   chips([{label:PR.emerytura.konto?'Składki i konto w ZUS':'Historia składek',go:S.pSkladki},E.przyp&&{label:E.przyp[0],go:()=>result({title:'Przypomnienie ustawione',rows:E.przyp[1]})},{label:'Umów e-wizytę w ZUS',go:()=>say('Najbliższy wolny termin e-wizyty w ZUS to 7 grudnia o 10:30. Napisz „umów”, a zarezerwuję.')}].filter(Boolean));
  },
  async pSkladki(){
   const E=PR.emerytura;
   if(E.konto){
    const sek=(t,r)=>`<div class="row pod"><span><b>${t}</b></span></div>`+rowsH(r);
    await info({icon:'db',title:'Składki i konto w ZUS',source:'ZUS, konto ubezpieczonego (dane fikcyjne)',rows:[],
     body:`<div class="rows">${rowsH(E.konto)}<div class="row pod"><span><b>Ostatnie miesiące: składka na emeryturę</b><small class="gsm">Dotknij miesiąca, żeby zobaczyć wszystkie składki i podatek.</small></span></div>${miesH(E)}${E.lata?sek('Rocznie',E.lata):''}${sek('Prognoza emerytury',E.prognoza)}</div>`,
     note:E.skladkiNote+' Starsze miesiące i każdą wpłatę osobno zobaczysz na swoim koncie w <a href="https://www.zus.pl/ezus" target="_blank" rel="noopener">eZUS</a>.'});
    return chips([{label:emerQ,go:S.pEmerytura},PR.emerytura.przejscie?{label:'Chcę przejść na emeryturę',go:S.pPrzejscie}:E.przyp&&{label:E.przyp[0],go:()=>result({title:'Przypomnienie ustawione',rows:E.przyp[1]})}].filter(Boolean));
   }
   await info({icon:'coin',title:'Historia składek na emeryturę',source:'ZUS, konto ubezpieczonego (dane fikcyjne)',rows:E.skladki,
    note:E.skladkiNote+' Wszystkie lata i każdy miesiąc osobno zobaczysz na swoim koncie w <a href="https://www.zus.pl/ezus" target="_blank" rel="noopener">eZUS</a>.'});
   chips([{label:emerQ,go:S.pEmerytura},{label:'Na razie wystarczy'}]);
  },
  async pPrzejscie(){
   await info({icon:'coin',title:'Przejście na emeryturę',source:'Ustawa o nauczycielskich świadczeniach kompensacyjnych, Karta Nauczyciela (art. 87), ZUS (wyliczenia uproszczone, dane fikcyjne)',rows:PR.emerytura.przejscie,
    note:'Wniosek o świadczenie i emeryturę złożysz na <a href="https://www.zus.pl/ezus" target="_blank" rel="noopener">eZUS</a>. Decyzja, kiedy odejść, jest Twoja; tu widać tylko, co Ci przysługuje.'});
   chips([{label:'Składki i konto w ZUS',go:S.pSkladki},{label:'Na razie wystarczy'}]);
  },
  async pZdrowie(){
   await info({icon:'alert',title:'Choroba i urlop dla poratowania zdrowia',source:'Karta Nauczyciela (art. 73), ustawa o świadczeniach z ubezpieczenia chorobowego',rows:PR.emerytura.zdrowie});
   chips([{label:'Na razie wystarczy'}]);
  },
  async pSzkola(){
   await info({icon:'dom',title:'Zmiana szkoły albo łączenie etatów',source:'Karta Nauczyciela (art. 18 i 22)',rows:PR.emerytura.szkola,
    note:'Wolne etaty w szkołach w okolicy są w ofertach pracy dla nauczycieli.'});
   chips([{label:'Oferty dla nauczycieli',go:S.pOferty},{label:'Na razie wystarczy'}]);
  },
  async pOferty(){
   const nb=x=>`<div class="gzbk"><b>${x.s}</b><small>${x.g}</small><small>${x.wym}</small><small class="gzbn">zgłoszenia do <b>${x.do}</b> · ${x.zr}</small></div>`;
   await info({icon:'bell',title:'Oferty pracy dla nauczycieli',source:'Lubelski Kurator Oświaty, Powiatowy Urząd Pracy w Lublinie (dane fikcyjne)',body:PR.emerytura.oferty.map(nb).join(''),
    note:'Pokazuję oferty z matematyki i informatyki, bo do tego masz kwalifikacje. Zgłaszasz się bezpośrednio w szkole. Wszystkie oferty z kraju są w <a href="https://oferty.praca.gov.pl" target="_blank" rel="noopener">Centralnej Bazie Ofert Pracy</a>.'});
   chips([{label:'Kwalifikacje i uprawnienia',go:S.pKwalif},{label:'Na razie wystarczy'}]);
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
  async pZawieszenie(){
   await info({icon:'clock',title:'Gdy chcesz zawiesić firmę',source:'Prawo przedsiębiorców (art. 22–25), ustawa o systemie ubezpieczeń społecznych, karty usług biznes.gov.pl',
    rows:[['Czy możesz teraz','nie, dopóki zatrudniasz Pawła Mazura na umowę o pracę; zlecenie Kamila Nowickiego trzeba by wcześniej zakończyć'],
     ['Na jak długo','od 30 dni do odwołania, bez górnej granicy; wznowić możesz w każdej chwili'],
     ['Składki','nie płacisz ani społecznych, ani zdrowotnej; ZUS dostaje informację z CEIDG sam'],
     ['Ubezpieczenie zdrowotne','wygasa po 30 dniach; potem jako członek rodziny żony, jeśli ona jest ubezpieczona, albo przez urząd pracy'],
     ['Podatki','bez zaliczek na PIT i bez JPK za miesiące bez sprzedaży; VAT dopiero za okres po wznowieniu'],
     ['W czasie zawieszenia','możesz kończyć rozpoczęte zlecenia, przyjmować zapłatę i bronić się w sądzie, ale nie wystawiasz nowych faktur za usługi'],
     ['Kto odpowiada','CEIDG (wniosek o zawieszenie i wznowienie, bezpłatnie), ZUS i urząd skarbowy dostają dane z CEIDG']],
    note:'Zawieszenie i wznowienie zgłosisz w <a href="https://www.biznes.gov.pl" target="_blank" rel="noopener">CEIDG na biznes.gov.pl</a>.'});
   chips([{label:'Twoi pracownicy',go:S.pPracownicy},{label:'Na razie wystarczy'}]);
  },
  async pBrakNaSkladki(){
   await info({icon:'coin',title:'Gdy brakuje pieniędzy na składki',source:'Ustawa o systemie ubezpieczeń społecznych (art. 29, 31a), karty usług ZUS',
    rows:[['Wakacje składkowe','raz w roku jeden miesiąc bez składek społecznych za siebie; przysługują, bo zgłaszasz do ubezpieczeń mniej niż 10 osób; wniosek RWS złożysz w miesiącu wcześniej'],
     ['Czego nie obejmują','składki zdrowotnej i składek za pracowników'],
     ['Ile zyskasz','ok. 1 790 zł za ten miesiąc; składki na emeryturę za Ciebie zapłaci budżet, więc konto w ZUS rośnie dalej'],
     ['Odroczenie terminu','ZUS może przesunąć termin płatności, gdy przejściowo brakuje Ci pieniędzy, z opłatą prolongacyjną zamiast odsetek'],
     ['Układ ratalny','zaległe składki rozłożysz na raty; dopóki płacisz raty, ZUS nie prowadzi egzekucji, a zaświadczenie o niezaleganiu dostaniesz'],
     ['Zaświadczenie a przetargi','zaległość bez układu ratalnego blokuje zaświadczenie o niezaleganiu, którego wymagają zamawiający w przetargach'],
     ['Kto odpowiada','ZUS: wnioski RWS, RDU (odroczenie) i RSR (raty) złożysz na eZUS; pomoże opiekun klienta w ZUS']],
    note:'Wnioski i stan rozliczeń zobaczysz na <a href="https://www.zus.pl/ezus" target="_blank" rel="noopener">eZUS</a>. Lepiej złożyć wniosek o raty przed terminem płatności niż czekać na upomnienie.'});
   chips([{label:'Składki i konto w ZUS',go:S.pSkladki},{label:'Na razie wystarczy'}]);
  },
  async pRodzic(){
   await info({icon:'baby',title:'Gdy w rodzinie pojawi się dziecko',source:'Ustawa o świadczeniach z ubezpieczenia chorobowego, Kodeks pracy (wymiar urlopów), karty usług ZUS',
    rows:[['Czy Ci przysługuje','tak, bo od 2012 r. płacisz dobrowolną składkę chorobową; bez niej przedsiębiorca nie dostaje zasiłku'],
     ['Zasiłek ojcowski','2 tygodnie, 100% podstawy, do ukończenia przez dziecko 12 miesięcy: ok. 2 280 zł'],
     ['Zasiłek rodzicielski','9 tygodni tylko dla ojca, 70% podstawy: ok. 3 410 zł miesięcznie; resztę rodzice dzielą między siebie'],
     ['Od czego zależy','od podstawy składki chorobowej z ostatnich 12 miesięcy; płacisz od najniższej, więc zasiłek też jest najniższy możliwy dla firmy'],
     ['Składki w tym czasie','składki na emeryturę i rentę za Ciebie płaci budżet, zdrowotną płacisz sam'],
     ['Firma','działa dalej; sprawy poprowadzi pełnomocnik albo pracownicy'],
     ['Kto odpowiada','ZUS: wniosek o zasiłek złożysz na eZUS; urząd stanu cywilnego sam nada dziecku PESEL i powiadomi ZUS']],
    note:'Kwoty to wyliczenie uproszczone przy najniższej podstawie w 2026 r. Szczegóły i wnioski są na <a href="https://www.zus.pl/ezus" target="_blank" rel="noopener">eZUS</a>.'});
   chips([{label:'Gdy zachorujesz',go:S.pChoroba},{label:'Na razie wystarczy'}]);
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
 const TRASY=[[/zawies\w* (firm|dzialaln)|wznow\w* (firm|dzialaln)/,'pZawieszenie'],[/wakacj\w* skladkow|nie mam (pieniedzy )?na skladk|brak\w* (pieniedzy )?na skladk|rozloz\w* na raty|uklad ratalny|odroczeni/,'pBrakNaSkladki'],
  [/zasilek (ojcowsk|macierzynsk|rodzicielsk)|urodzi\w* (mi )?(sie )?dzieck|urlop (ojcowsk|rodzicielsk)/,'pRodzic'],
  [/kwalifikac|uprawnien|pierwsz\w* pomoc|egzamin|\bg3\b/,'pKwalif'],[/histori\w* (zatrudnienia|zawodow)|swiadectw\w* pracy/,'pHistoria'],
  [/pracownik|badani\w* okresow|skierowani\w* na badani/,'pPracownicy'],
  [/przejs\w* na emerytur|kompensac|odpraw\w* emerytal|wczesniejsz\w* emerytur/,'pPrzejscie'],[/skladk|konto w zus|kapital/,'pSkladki'],[/emerytur|ikze/,'pEmerytura'],
  [/chorob|zachoruj|\bl4\b|zwolnieni\w* lekarsk|poratowani/,'pZdrowie'],[/zmien\w* szkol|zmian\w* szkoly|przenies|uzupelni\w* etat|lacz\w* etat|dw(och|u) szkol/,'pSzkola'],
  [/ofert\w* pracy|szukam pracy|wolne etaty|prac\w* dla nauczyciel/,'pOferty'],
  [/chorob|zachoruj|\bl4\b|zwolnieni\w* lekarsk|pelnomocnik/,'pChoroba'],[/strac\w* prac|zwolni|bezroboc|urzad pracy|stan nieczynn/,'pUtrata']];
 const _route=route;
 route=function(t){
  if(pending)return _route(t);
  const n=norm(t),tr=TRASY.find(([re,k])=>klucze.has(k)&&re.test(n));
  return tr?S[tr[1]]():_route(t);
 };
}
document.addEventListener('DOMContentLoaded',pracaInit);
