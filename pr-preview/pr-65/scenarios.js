/* tryb skryptowy (bez serwera): wszystkie dane biorą się z bieżącej osoby (OS w osoby.js).
   Zgłoszenie utraty dowodu od razu go unieważnia i zastrzega PESEL (tak jak w mObywatelu); tego nie da się cofnąć. */
const OFF={uniew:false,peselZ:!!OS.pesel.zastrz};
const dPlus=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toLocaleDateString('pl-PL',{day:'2-digit',month:'2-digit',year:'numeric'})};
// „DD.MM.RRRR” minus n dni (przypomnienia przed terminem)
const przed=(t,n)=>{const [d,m,y]=t.split('.').map(Number),x=new Date(y,m-1,d-n);return x.toLocaleDateString('pl-PL',{day:'2-digit',month:'2-digit',year:'numeric'})};
const JA=OS.imie+' '+OS.nazwisko;
const S={
 async portfel(){
  await say('Przykro mi. Najpierw zadbajmy, żeby nikt nie użył Twoich dokumentów. Co było w portfelu?');
  multi(['Dowód osobisty','Prawo jazdy','Karty płatnicze','Karta Dużej Rodziny'],async sel=>{
   const dowod=sel.includes('Dowód osobisty'),pj=sel.includes('Prawo jazdy'),kdr=sel.includes('Karta Dużej Rodziny'),cards=sel.includes('Karty płatnicze');
   S.reszta={pj,kdr,cards};
   if(!dowod){await S.reszty();await say('Gotowe.');return}
   await S.utrata();
  });
 },
 async utrata(){
  if(OFF.uniew){await say('Utratę dowodu już '+rodz('zgłosiłaś','zgłosiłeś')+'. Dowód jest unieważniony.');await S.reszty();await S.koniec();return}
  await say('Zgłoszę utratę dowodu. Od tej chwili będzie unieważniony, więc nikt się nim nie posłuży, ale też nie da się go przywrócić, nawet gdy się znajdzie.');
  await confirmCard({icon:'shield',title:'Zgłoszenie utraty dowodu osobistego',source:'Rejestr Dowodów Osobistych, Rejestr Zastrzeżeń PESEL',
   rows:[['Dowód osobisty',OS.dow.nr],['Skutek','unieważnienie od razu, na stałe'],['PESEL',OFF.peselZ?'zastrzeżony od '+OS.pesel.zastrz+', bez zmian':'zastrzeżony automatycznie'],['Zaświadczenie o utracie','do skrzynki, ważne 2 miesiące']],
   note:'Banki i urzędy od razu zobaczą, że dowód jest unieważniony. Zaświadczenie o utracie nie jest dokumentem tożsamości. Jeśli dowód ukradziono, zgłoś też kradzież na policji.',label:'Zgłoś utratę',then:async()=>{
   OFF.uniew=true;const bylZ=OFF.peselZ;OFF.peselZ=true;
   await result({title:'Utrata zgłoszona',source:'Rejestr Dowodów Osobistych, godz. '+now(),rows:[['Dowód '+OS.dow.nr,'unieważniony'],['PESEL',bylZ?'zastrzeżony (bez zmian)':'zastrzeżony']]});
   await S.reszty();
   await S.koniec();
  }});
 },
 async reszty(){
  const r=S.reszta||{};S.reszta=null;
  if(r.pj)await say('Prawa jazdy nie zastrzeżesz w aplikacji. Utratę zgłosisz razem z wnioskiem o wtórnik przez ePUAP albo w wydziale komunikacji, opłata 100 zł.');
  if(r.kdr)await say('Karta Dużej Rodziny w telefonie działa dalej. Duplikat karty plastikowej zamówisz w gminie za 16 zł.');
  if(r.cards)await S.cards();
 },
 async koniec(){
  await say('Co dalej?');
  chips([{label:'Wniosek o nowy dowód',go:()=>S.renew('utrata')},{label:'Na razie wystarczy',go:()=>say('Gotowe. Zaświadczenie o utracie znajdziesz w skrzynce.')}]);
 },
 async znaleziony(){
  if(OFF.uniew){await say('Ten dowód jest już unieważniony i nie da się go przywrócić. Oddaj go w dowolnym urzędzie gminy. Nowy wniosek złożysz tutaj.');chips([{label:'Wniosek o nowy dowód',go:()=>S.renew('utrata')}]);return}
  await say('Świetnie. Utrata nie była zgłoszona, więc dowód jest ważny i nic nie trzeba cofać.');
 },
 async cards(after){await say((after?'Zostały karty płatnicze. ':'')+'Kart nie zastrzegę za Ciebie, zrobi to bank. Najszybciej w aplikacji banku albo pod numerem <b>+48 828 828 828</b>, jeśli Twój bank jest w systemie Zastrzegam.pl. Zastrzeżonej karty nie da się odblokować, bank wyda nową.')},
 async pesel(next){
  if(OFF.peselZ){
   await say(OFF.uniew&&!OS.pesel.zastrz?'Twój PESEL jest zastrzeżony od dziś, razem ze zgłoszeniem utraty dowodu.':'Twój PESEL jest zastrzeżony od '+OS.pesel.zastrz+'. Jeśli bierzesz kredyt albo podpisujesz umowę z operatorem, możesz cofnąć zastrzeżenie na określony czas.');
   chips([{label:'Cofnij zastrzeżenie na czas',go:S.peselOdbl},{label:'Nie trzeba'}]);return;
  }
  await confirmCard({icon:'shield',title:'Zastrzeżenie numeru PESEL',source:'Rejestr Zastrzeżeń PESEL',rows:[['PESEL',OS.pesel.mask],['Od','teraz'],['Do','do odwołania']],note:'Bank czy firma pożyczkowa muszą sprawdzić zastrzeżenie przed udzieleniem kredytu. Do lekarza, apteki czy urzędu pójdziesz jak dotąd. Czasowe cofnięcie zrobisz tutaj w kilka sekund.',label:'Zastrzeż PESEL',then:async()=>{OFF.peselZ=true;await result({title:'PESEL zastrzeżony',source:'Rejestr Zastrzeżeń PESEL',rows:[['Status','zastrzeżony od '+now()],['Historia sprawdzeń','zobaczysz tutaj, kto i kiedy sprawdzał']]});if(typeof next==='function')await next()}});
 },
 async peselOdbl(){
  if(!OFF.peselZ){await say('Twój PESEL nie jest zastrzeżony, więc nie ma czego cofać. Chcesz go zastrzec?');chips([{label:'Zastrzeż PESEL',go:()=>S.pesel()},{label:'Nie teraz'}]);return}
  await say('Na jak długo cofnąć zastrzeżenie? Potem wróci samo.');
  const odbl=async(ile,dni)=>confirmCard({icon:'shield',title:'Czasowe cofnięcie zastrzeżenia PESEL',source:'Rejestr Zastrzeżeń PESEL',rows:[['PESEL',OS.pesel.mask],['Od','teraz'],['Do',dPlus(dni)+' ('+ile+')']],note:'W tym czasie bank sprawdzi, że PESEL nie jest zastrzeżony, i może udzielić kredytu. Po tym terminie zastrzeżenie wróci samo, bez Twojego udziału.',label:'Cofnij na '+ile,then:async()=>{
   await result({title:'Zastrzeżenie cofnięte na '+ile,source:'Rejestr Zastrzeżeń PESEL, godz. '+now(),rows:[['PESEL','niezastrzeżony do '+dPlus(dni)],['Potem','zastrzeżenie wraca samo']]});
   await say('Gotowe. Historię sprawdzeń Twojego PESEL zobaczysz w tej samej usłudze.');
  }});
  chips([{label:'Na 1 dzień',go:()=>odbl('1 dzień',1)},{label:'Na 7 dni',go:()=>odbl('7 dni',7)},{label:'Na 30 dni',go:()=>odbl('30 dni',30)}]);
 },
 async renew(powod){
  const pw=powod==='utrata'?'utrata dowodu':'kończy się ważność';
  await say('Wniosek wyślę stąd. Dowód będzie gotowy zwykle w ciągu 30 dni. Odbierzesz go osobiście w urzędzie i wtedy pobiorą Ci odciski palców.');
  await confirmCard({icon:'id',title:'Wniosek o dowód osobisty',source:'Rejestr PESEL, Rejestr Dowodów Osobistych',rows:[[rodz('Wnioskodawczyni','Wnioskodawca'),JA],['Powód',pw],['Zdjęcie','z aparatu, urząd może poprosić o inne'],['Urząd odbioru',OS.dow.urzad],['Odciski palców i podpis','przy odbiorze'],['Opłata','bezpłatnie']],label:'Podpisz i wyślij',then:async()=>{
   await result({title:'Wniosek złożony',source:'Twoje sprawy',rows:[['Numer wniosku','DO/2026/104 552'],['Gotowy','zwykle do 30 dni, dostaniesz powiadomienie'],['Odbiór','osobiście, '+OS.dow.urzad.split(',')[0]],['Przy odbiorze','odciski palców i podpis']]});
   await say('Powiadomię Cię, gdy dowód będzie do odbioru. Stary dowód oddasz w urzędzie przy odbiorze.'+(powod==='utrata'?'':' Do tego czasu jest ważny.'));
  }});
 },
 async stluczka(){
  await say('Najpierw najważniejsze: czy ktoś jest ranny?');
  chips([{label:'Tak',go:()=>info({icon:'alert',tone:'warn',title:'Zadzwoń pod 112',body:'Przy rannych nie spisujemy oświadczenia. Zadbaj o bezpieczeństwo, włącz światła awaryjne i ustaw trójkąt.'})},
   {label:'Nie, nikt nie jest ranny',go:S.stl2}]);
 },
 async stl2(){
  const a=OS.auta[0],st=OS.stl;
  await say('Dobrze. mStłuczka zadziała, jeśli oboje macie mObywatela, oba auta mają polską rejestrację i zgadzacie się, kto zawinił. Pokażę Twój znak, a drugi kierowca zeskanuje go w swoim mObywatelu i przekaże Ci swoje dane.');
  await sleep(500);przyjmijFlow({cel:'mstluczka'}).then(async()=>{
   await say('Mam dane obu stron z CEPiK i rejestru PESEL.');
   await info({icon:'car',title:'Uczestnicy zdarzenia',source:'CEPiK, rejestr PESEL, lokalizacja: '+st.miejsce,rows:[['Ty',a.n+', '+a.nr+', OC '+a.oc],['Drugi kierowca',st.drugi+', '+st.auto]]});
   await say('Kto spowodował zdarzenie?');
   chips([{label:'Drugi kierowca',go:()=>S.stl3(st.drugi+', '+st.auto.split(', ')[1],true)},{label:'Ja',go:()=>S.stl3(JA+', '+a.nr,false)},{label:'Nie jesteśmy zgodni',go:()=>say('Wtedy mStłuczka nie zadziała. Wezwij policję pod numer <b>112</b>. Dane obu pojazdów mam zapisane, przekażę je funkcjonariuszom.')}]);
  });
 },
 async stl3(sprawca,poszkodowany){
  await say('Co się stało? Wybierz albo opisz własnymi słowami.');
  const fin=async opis=>{await say('Dodaj zdjęcia uszkodzeń, dołączę je do oświadczenia.');
   chips([{label:'Dodaj 3 zdjęcia',say:'📷 3 zdjęcia',go:async()=>{
    await confirmCard({icon:'doc',title:'Oświadczenie o zdarzeniu drogowym',source:'mStłuczka, CEPiK, rejestr PESEL',rows:[['Data',today()+', '+now()],['Miejsce',OS.stl.miejsce],['Sprawca',sprawca],['Okoliczności',opis],['Zdjęcia','3'],['Potwierdzenie','obie strony w mObywatelu']],note:'Dostaniecie oboje PDF z pieczęcią elektroniczną ministra cyfryzacji.',label:'Potwierdź oświadczenie',then:async()=>{
     await result({title:'Oświadczenie potwierdzone',source:'Zapisane w mStłuczce',rows:[['Numer','mS/2026/88 410'],['PDF','u obu kierowców']]});
     if(!poszkodowany){await say('Szkodę zgłosi drugi kierowca do Twojego ubezpieczyciela ('+OS.auta[0].oc+'). Oświadczenie już ma.');return}
     await say('Zgłosić szkodę do ubezpieczyciela sprawcy? Przekażę oświadczenie i zdjęcia.');
     chips([{label:'Zgłoś szkodę',go:()=>result({title:'Szkoda zgłoszona',source:'Przekazane do ubezpieczyciela',rows:[['Numer szkody','2026/11/553 017'],['Dalej','ubezpieczyciel potwierdzi i zacznie likwidację w 7 dni'],['Wypłata','zwykle do 30 dni']]})},{label:'Nie teraz'}]);
    }});
   }}]);
  };
  chips(['Cofał z miejsca parkingowego','Nie zachował odstępu','Wymusił pierwszeństwo'].map(o=>({label:o,go:()=>fin(o)})));
  pending=t=>fin(t);
 },
 async auto(){
  await say('Sprawdzę historię auta, OC i badania. Potrzebuję numeru rejestracyjnego, VIN i daty pierwszej rejestracji. Najprościej zrób zdjęcie dowodu rejestracyjnego.');
  chips([{label:'Zrób zdjęcie dowodu rejestracyjnego',say:'📷 zdjęcie dowodu rejestracyjnego',go:S.auto2},{label:'WE 4K221',go:S.autoNr}]);
  pending=()=>S.autoNr();
 },
 async autoNr(){
  await say('Do historii pojazdu potrzebuję jeszcze VIN i daty pierwszej rejestracji. Poproś sprzedającego o zdjęcie dowodu rejestracyjnego.');
  chips([{label:'Mam zdjęcie dowodu rejestracyjnego',say:'📷 zdjęcie dowodu rejestracyjnego',go:S.auto2}]);
 },
 async auto2(){
  await say('Odczytałem: <b>WE 4K221</b>, VIN WVWZZZAUZKW118204, pierwsza rejestracja 14.03.2019. Sprawdzam historię pojazdu i bazę UFG.');
  await info({icon:'car',title:'Volkswagen Golf 1.5 TSI, 2019',source:'Historia pojazdu (CEPiK), UFG',rows:[['Właściciele','3, ostatnia zmiana 08.2026'],['OC','ważne do 02.2027'],['Badanie techniczne','ważne do 05.2027'],['Szkoda istotna','1 (2022), zgłosił ubezpieczyciel'],['Kradzież, wyrejestrowanie','brak']],flag:'Przebieg się nie zgadza: w 2024 r. 112 300 km, w 2025 r. 87 400 km. Możliwe cofnięcie licznika.'});
  await say('Zapytaj sprzedającego o różnicę w przebiegu. Coś jeszcze?');
  chips([{label:'Ile zapłacę PCC?',go:()=>say('Podatek PCC to 2% wartości rynkowej auta. Przy wartości 62 000 zł wyjdzie <b>1 240 zł</b>, płatne w 14 dni od umowy. Nie płacisz go, gdy kupujesz od firmy na fakturę. PCC-3 złożę tutaj, w e-Urzędzie Skarbowym.')},
   {label:'Przygotuj umowę kupna-sprzedaży',go:async()=>{await say('Przygotuję umowę. Podpiszecie ją oboje w mObywatelu, podpisem zaufanym albo osobistym. Potem złożysz tutaj PCC-3, a auto zarejestrujesz w wydziale komunikacji w ciągu 30 dni. Tablice i dowód rejestracyjny odbierzesz w urzędzie.');
    await confirmCard({icon:'doc',title:'Umowa kupna-sprzedaży pojazdu',source:'CEPiK, rejestr PESEL',rows:[['Pojazd','VW Golf, WE 4K221'],['Sprzedający','Marek Zieliński'],[rodz('Kupująca','Kupujący'),JA],['Cena','62 000 zł'],['Podpis','podpis zaufany lub osobisty, Twój i sprzedającego']],label:'Wyślij do podpisu',then:()=>result({title:'Umowa wysłana do sprzedającego',source:'Czeka na podpis sprzedającego',rows:[['Dalej','PCC-3 w 14 dni, tutaj'],['Rejestracja','w wydziale komunikacji w 30 dni']]})})}}]);
 },
 async dziecko(){
  const D=OS.dziecko;
  if(!D){await say('W Twoich danych nie ma karty urodzenia wystawionej przez szpital, więc nie mam czego zgłosić. Urodzenie zgłasza rodzic dziecka w ciągu 21 dni od wystawienia karty urodzenia.');return}
  await say('Gratulacje! Na zgłoszenie urodzenia masz 21 dni od wystawienia karty urodzenia. Zrobimy to teraz. Jak dziecko będzie miało na imię?');
  chips([{label:'Helena',go:()=>S.dz2('Helena')},{label:'Ignacy',go:()=>S.dz2('Ignacy')},{label:rodz('Wpiszę sama','Wpiszę sam'),go:async()=>{await say('Napisz imię poniżej. Najwyżej dwa imiona, w pełnej formie, nie zdrobnienie.');pending=t=>S.dz2(t.trim());input.focus()}}]);
  pending=t=>S.dz2(t.trim());
 },
 async dz2(name){
  const D=OS.dziecko,nm=name.charAt(0).toUpperCase()+name.slice(1),fem=/a$/i.test(nm);
  await say('Sprawdź dane. Szpital przekazuje kartę urodzenia prosto do USC.');
  await confirmCard({icon:'baby',title:'Zgłoszenie urodzenia dziecka',source:'Rejestr PESEL, USC',rows:[['Dziecko',nm+' '+D.nazw[fem?0:1]],['Data urodzenia','13.11.2026'],['Miejsce',D.szpital],['Drugi rodzic',D.drugi],['Zameldowanie',D.adres],['Odpis aktu','elektronicznie, do skrzynki'],['Termin','21 dni od wystawienia karty urodzenia'],['Opłata','bezpłatnie']],label:'Podpisz i wyślij',then:async()=>{
   await result({title:'Zgłoszenie wysłane do USC',source:'Twoje sprawy',rows:[['Status','zgłoszenie wysłane do USC'],['PESEL i akt','zwykle następnego dnia roboczego'],['Odpis skrócony aktu','bezpłatnie, do Twojej skrzynki'],['Ubezpieczenie zdrowotne',D.zcna]]});
   await say('Mogę też złożyć wniosek o 800+ i dorobić Kartę Dużej Rodziny dla '+(fem?'córki':'syna')+'.');
   chips([{label:'Złóż wniosek o 800+',go:()=>confirmCard({icon:'coin',title:'Wniosek o świadczenie 800+',source:'ZUS, rejestr PESEL',rows:[['Dziecko',nm],['Kwota','800 zł miesięcznie'],['Od kiedy','od dnia urodzenia, jeśli wyślesz w ciągu 3 miesięcy'],['Okres','do 31.05.2027, potem nowy wniosek od 1 lutego'],['Konto do wypłaty',D.konto]],label:'Wyślij do ZUS',then:()=>result({title:'Wniosek wysłany do ZUS',rows:[['Odpowiedź','na Twoje konto w eZUS, zwykle w ciągu miesiąca'],['Wypłata','z wyrównaniem od dnia urodzenia']]})})},
    {label:'Karta Dużej Rodziny',go:()=>confirmCard({icon:'doc',title:'Karta Dużej Rodziny dla dziecka',source:D.kdr,rows:[['Dla',nm],['Rodzaj','karta w mObywatelu'],['Karty dzieci w Twoim mObywatelu','tak'],['Opłata','bezpłatnie']],label:'Podpisz i wyślij',then:()=>result({title:'Wniosek wysłany do gminy',source:'Emp@tia',rows:[['Karta dziecka','w portfelu po przyznaniu przez gminę'],['Karta plastikowa','odbiór w urzędzie, dostaniesz SMS']]})})}]);
  }});
 },
 // skrzynka i „Do załatwienia”: sprawy bieżącej osoby (OS.tiles), każda prowadzi do swojego scenariusza
 async todo(){
  await say('Oto, co czeka na Ciebie:');
  const c=await card(`<div class="ui list">${hd('bell','Do załatwienia')}
   ${TILES.map((x,i)=>`<button class="it" data-i="${i}"><span class="pip"></span><span class="x"><b>${x.h}</b><small>${x.d}</small></span><span class="go">Otwórz</span></button>`).join('')}${srcH('Skrzynka, ePłatności, CEPiK, ZUS')}</div>`);
  c.querySelectorAll('.it').forEach(b=>b.onclick=()=>act(()=>{const x=TILES[+b.dataset.i];addUser(x.q||x.h);S[x.k](x.p)}));
 },
 async letter(){
  const L=OS.pismo;
  if(!L){const z=TILES.find(x=>x.i==='mail');if(z)return S[z.k](z.p);return say('W skrzynce nie masz nowych pism.')}
  await info({icon:'mail',title:'Wezwanie do złożenia wyjaśnień (VAT)',source:'e-Doręczenia, '+L.od+', odebrane '+L.odebrane,body:L.tresc+' Termin odpowiedzi: <b>'+L.termin+'</b>.'});
  await say('W Twoich plikach są '+L.pliki+'. Przygotować odpowiedź z załącznikami?'+(L.protokol?' Protokołu dostawy nie widzę, dołączysz go z telefonu.':''));
  chips([{label:'Przygotuj odpowiedź',go:async()=>{
   await info({icon:'doc',title:'Szkic odpowiedzi',body:L.szkic});
   await confirmCard({icon:'mail',title:'Wysyłka przez e-Doręczenia',source:'Do: '+L.od,rows:[['Załączniki',L.zal],['Podpis','podpis zaufany']],label:'Podpisz i wyślij',then:()=>result({title:'Pismo doręczone',source:'e-Doręczenia, dowód otrzymania',rows:[['Dowód otrzymania','godz. '+now()],['Sprawa','w Twoich sprawach']]})});
  }},{label:'Później'}]);
 },
 async oc(i){
  const a=OS.auta[i||0];
  await info({icon:'car',title:'OC: '+a.n+', '+a.nr,source:'UFG, CEPiK',rows:[['Ubezpieczyciel',a.oc],['Koniec okresu',a.ocDo]].concat(a.leasing?[['Właściciel',a.leasing+' (leasing)']]:[]),
   note:a.leasing?'Auto jest w leasingu, więc OC zawiera albo przedłuża '+a.leasing+'. Sprawdź u leasingodawcy, czy polisa na kolejny okres jest już zawarta; w UFG zobaczysz ją tutaj zaraz po zawarciu.':'Umowa OC zwykle przedłuża się sama na kolejny rok, jeśli jej nie wypowiesz. Sprawdź to u ubezpieczyciela.'});
  await S.przypTermin(a.ocDo);
 },
 async badanie(i){
  const a=OS.auta[i||0];
  await info({icon:'car',title:'Badanie techniczne: '+a.n+', '+a.nr,source:'CEPiK',rows:[['Ważne do',a.bad],['Gdzie','dowolna stacja kontroli pojazdów'],['OC','ważne do '+a.ocDo+', '+a.oc]],note:'Bez ważnego badania nie wolno jeździć autem, a policja może zatrzymać dowód rejestracyjny. Wynik badania stacja wpisze do CEPiK, zobaczysz go tutaj.'});
  await S.przypTermin(a.bad);
 },
 async przypTermin(termin){
  await say('Przypomnieć Ci kilka dni przed terminem?');
  chips([{label:'Przypomnij '+przed(termin,3).slice(0,5),go:()=>result({title:'Przypomnienie ustawione',rows:[['Kiedy',przed(termin,3)+', 9:00']]})},{label:'Nie trzeba'}]);
 },
 async pay(p){
  if(p==='zus'&&OS.zus){
   await info({icon:'coin',title:'Składki ZUS za '+DATY.zus().za,source:'ZUS, Twój rachunek składkowy',rows:[['Kwota',OS.zus.kw+' zł'],['Termin',DATY.zus().pelna],['Zapłata','przelewem na Twój numer rachunku składkowego']],note:'Składki społeczne płacisz razem z rozliczeniem w ZUS. Składka zdrowotna jest naliczana osobno, od dochodu.'});
   return S.przypTermin(DATY.zus().pelna);
  }
  const P=OS.pod,kw=P.kw.toFixed(2).replace('.',',')+' zł';
  await confirmCard({icon:'coin',title:'Podatek od nieruchomości',source:'ePłatności, '+P.urz,rows:[['Rata',DATY.rata().rataKr],['Kwota',kw],['Termin',DATY.rata().pelna],['Płatność',P.met]],label:'Zapłać '+P.kw+' zł',then:()=>result({title:'Zapłacono',source:'ePłatności',rows:[['Kwota',kw],['Potwierdzenie','EP/2026/7 214 088'],['Prowizja','brak']]})});
 },
 async wyjazd(){
  const W=OS.wyjazd;
  if(!W){await say('Twój paszport jest nieważny, a do wielu krajów spoza Unii trzeba go mieć. Wniosek o nowy złożysz osobiście w urzędzie paszportowym.');return}
  await info({icon:'doc',title:'Dokumenty na wyjazd do Egiptu',source:'Rejestr Dokumentów Paszportowych',rows:[['Ty',W.ja]].concat(W.dzieci),
   flag:'Do Egiptu potrzebny jest paszport ważny co najmniej 6 miesięcy od dnia wjazdu. Igor nie ma paszportu.'});
  await say('Paszport dla dziecka wyrabia się osobiście w urzędzie paszportowym, razem z dzieckiem. Potrzebna jest zgoda obojga rodziców: '+W.drugi+' może przyjść z Tobą albo podpisać zgodę u notariusza. Z Kartą Dużej Rodziny zapłacisz 35 zł zamiast 70 zł. Paszport jest gotowy zwykle w ciągu 30 dni.');
  chips([{label:'Zarezerwuj wizytę dla Igora',go:()=>confirmCard({icon:'id',title:'Wizyta w punkcie paszportowym',source:W.urzad,rows:[['Kto','Igor z rodzicem'],['Termin',dPlus(6)+', 10:20'],['Zabierz','dowody rodziców, zdjęcie Igora, KDR'],['Opłata','35 zł z KDR']],label:'Zarezerwuj',then:()=>result({title:'Wizyta zarezerwowana',source:W.urzad,rows:[['Termin',dPlus(6)+', 10:20'],['Przypomnienie','dzień wcześniej']]})})},
   {label:'Ostrzeżenia MSZ',go:()=>info({icon:'alert',title:'Przed wyjazdem do Egiptu',source:'Ministerstwo Spraw Zagranicznych',body:'Aktualne ostrzeżenia, wizy i zasady wjazdu dla Egiptu publikuje MSZ: <a href="https://www.gov.pl/web/dyplomacja/egipt" target="_blank" rel="noopener">gov.pl/web/dyplomacja/egipt</a>. Podróż możesz zgłosić w systemie <a href="https://odyseusz.msz.gov.pl" target="_blank" rel="noopener">Odyseusz</a>, żeby konsul mógł się z Wami skontaktować w razie zagrożenia.'})}]);
 },
 async sms(){
  await say('Wklej treść albo zrzut ekranu wiadomości.');
  chips([{label:'Wklej z SMS-a',say:'„Poczta: paczka zatrzymana z powodu braku opłaty 1,20 zł. Opłać: poczta-dostawa24.top/pl”',go:S.sms2}]);
  pending=()=>S.sms2();
 },
 async sms2(){
  await info({icon:'alert',tone:'warn',title:'To oszustwo (phishing)',source:'Lista Ostrzeżeń CERT Polska',rows:[['Domena','poczta-dostawa24.top'],['Zarejestrowana','3 dni temu'],['Na Liście Ostrzeżeń','tak, od wczoraj'],['Wzorzec','fałszywa dopłata do przesyłki']]});
  await say('Nie otwieraj linku. Czy '+rodz('podałaś','podałeś')+' na tej stronie dane karty albo logowania do banku?');
  chips([{label:rodz('Nie, tylko przeczytałam','Nie, tylko przeczytałem'),go:S.cert},{label:rodz('Tak, podałam dane karty','Tak, podałem dane karty'),go:async()=>{await S.cards();await S.cert()}}]);
 },
 async cert(){
  await confirmCard({icon:'shield',title:'Zgłoszenie do CERT Polska',source:'Bezpiecznie w sieci',rows:[['Kategoria','Złośliwa strona internetowa'],['Adres','poczta-dostawa24.top'],['Skąd','link z SMS-a']],label:'Wyślij zgłoszenie',then:async()=>{await result({title:'Zgłoszenie wysłane',source:'Bezpiecznie w sieci',rows:[['Status','przekazane do CERT Polska'],['SMS','prześlij go jeszcze na bezpłatny numer 8080']]});await say('Zgłosiłem stronę do CERT Polska. Prześlij jeszcze tego SMS-a na bezpłatny numer <b>8080</b>, wtedy operatorzy szybciej zablokują nadawcę.')}});
 },
 async punkty(){
  await info({icon:'clock',title:'Punkty karne: 0',source:'CEPiK',rows:[['Limit','24 pkt'],['Wykroczenia z punktami','brak']],note:'Punkty wygasają po roku od opłacenia mandatu.'});
 },
 async docShow(id){
  const d=DOCS.find(x=>x.id===id)||DOCS[0];
  const c=await card(`<div class="ui"><div style="padding:12px 12px 0"><div class="bigcard" style="background-image:url(${d.img});box-shadow:none">${faceHTML(d)}</div></div><div class="rows" style="padding-top:6px">${rowsH(d.rows)}</div><div class="actions"><button class="btn primary">Potwierdź swoje dane</button></div></div>`);
  c.querySelector('.btn').onclick=()=>qrFlow({doc:id});
 },
 async dowodWaz(){
  const D=OS.dow;
  if(OFF.uniew){await say('Twój dowód jest unieważniony po zgłoszeniu utraty. Złóż wniosek o nowy.');chips([{label:'Wniosek o nowy dowód',go:()=>S.renew('utrata')}]);return}
  if(D.wkrotce){await say('Twój dowód jest ważny do <b>'+D.do+'</b>. Złóż wniosek o nowy już teraz, bo wyrobienie trwa do 30 dni. Wniosek wyślę stąd, a odciski palców pobiorą przy odbiorze.');chips([{label:'Złóż wniosek o nowy dowód',go:()=>S.renew()},{label:'Później'}]);return}
  const rok=D.do.slice(-4);
  await say('Twój dowód jest ważny do <b>'+D.do+'</b>.'+(D.e?' To e-dowód z warstwą elektroniczną.':'')+' Na nowy wniosek masz jeszcze czas, przypomnę Ci o nim wcześniej.');
  chips([{label:'Przypomnij w marcu '+rok,go:()=>result({title:'Przypomnienie ustawione',rows:[['Kiedy','20.03.'+rok+', 9:00']]})},{label:'Nie trzeba'}]);
 },
 async kdr(){await say('Z Kartą Dużej Rodziny masz ulgę 37% na pociągi (49% na bilet miesięczny), bezpłatny wstęp do parków narodowych i zniżki u partnerów. Pokazać partnerów w Twojej okolicy?');chips([{label:'Pokaż w okolicy',go:()=>info({icon:'doc',title:'Partnerzy KDR w pobliżu',source:'Wyszukiwarka partnerów KDR (empatia.gov.pl)',rows:[['Muzeum w okolicy','zniżka na bilet rodzinny'],['Basen miejski','zniżka na wejście'],['Orlen','8 gr/l, paliwa premium 10 gr/l']]})}])},
 async fallback(){await say('Tego w tej wersji jeszcze nie załatwię. Najbliżej pasuje:');chips([{label:'Co mam do załatwienia?',go:S.todo},{label:rodz('Zgubiłam portfel','Zgubiłem portfel'),go:S.portfel},{label:'Kupuję używane auto',go:S.auto}])}
};

const norm=t=>t.toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[̀-ͯ]/g,'');
function route(t){
 if(pending){const p=pending;pending=null;return p(t)}
 const n=norm(t);
 if(/pokaz.*(dowod|mdowod)/.test(n))return S.docShow('dowod');
 if(/dowod.*(waz|traci)|waznosc dowodu|nowy dowod/.test(n))return S.dowodWaz();
 if(/odblok\w* pesel|pesel.*odblok|cofn\w* zastrz/.test(n))return S.peselOdbl();
 if(/zastrz.*pesel|pesel/.test(n))return S.pesel();
 if(/znalaz|odblok\w* dowod/.test(n))return S.znaleziony();
 if(/portfel|zgubil|ukradl|ukradzi|utrat\w* dowod|zastrz/.test(n))return S.portfel();
 if(/stluczk|kolizj|wypadek|stluk|uderzyl|obtar/.test(n))return S.stluczka();
 if(/kupuj|uzywan|historia pojazdu|sprawdz (auto|samoch)|kupic auto/.test(n))return S.auto();
 if(/urodzil|urodzi|noworod|urodzenie/.test(n))return S.dziecko();
 if(/sms|phishing|oszust|dziwn|podejrzan/.test(n))return S.sms();
 if(/punkt\w* karn|ile mam punkt/.test(n))return S.punkty();
 if(/egipt|paszport|wyjazd|wakacj|za granic/.test(n))return S.wyjazd();
 if(/skrzyn[kc]/.test(n))return S.todo();
 if(/urzad skarbow|\bvat\b|pismo|list z urzedu|e-doreczen/.test(n))return S.letter();
 if(/badani\w* techn|przeglad\w* (auta|samoch|techn)/.test(n))return S.badanie();
 if(/\boc\b|ubezpiecz/.test(n))return S.oc(/transport/.test(n)?1:0);
 if(/\bzus\b|skladk/.test(n))return S.pay('zus');
 if(/podatek|zaplac|oplac|oplat/.test(n))return S.pay('pod');
 if(/duzej rodziny|\bkdr\b/.test(n))return S.kdr();
 if(/skrzyn[kc]|do zalatwienia|co mam\b|zaleg|sprawy|powiadom/.test(n))return S.todo();
 return S.fallback();
}

$('#histBtn').onclick=()=>app.classList.contains('hist')?closeHist():openHist();
$('#newBtn').onclick=()=>{closeHist();newConv();input.focus()};
$('#hmenu .scrim').onclick=closeHist;
$('#hnew').onclick=()=>{closeHist();newConv();input.focus()};
$('#homeBtn').onclick=()=>{
 // na ekranie głównym orzełek prowadzi na stronę startową (z prefiksem języka, np. /de/)
 if(!app.classList.contains('chatting')&&!$('#detail').classList.contains('on')){const m=location.pathname.match(/^\/([a-z]{2})\//);location.href=m?'/'+m[1]+'/':'/';return}
 $('#detail').classList.remove('on');exitChat();$('#tiles').scrollTo({left:0,behavior:'smooth'})};
// „Wróć” w rozmowie: wraca tam, skąd rozmowa się zaczęła (panel karty, np. Moja gmina), a w innym razie na ekran główny
let PANEL=null,POWROT=null;
document.addEventListener('DOMContentLoaded',()=>{const _o=openDoc;openDoc=function(id){PANEL=id;return _o(id)};
 const _s=startTopic;startTopic=function(t,fn){if(!app.classList.contains('chatting'))POWROT=PANEL;PANEL=null;return _s(t,fn)}});
// panel zamknięty ręcznie (Wróć w panelu albo orzełek) nie jest już miejscem powrotu
document.addEventListener('click',e=>{if(e.target.closest('#dclose,#homeBtn'))PANEL=null},true);
// rozmowa zaczęta od pisania na ekranie głównym wraca na ekran główny (capture: przed enterChat)
document.addEventListener('focusin',e=>{if(e.target===input&&!app.classList.contains('chatting'))POWROT=PANEL=null},true);
$('#backBtn').onclick=()=>{closeHist();exitChat();const p=POWROT;POWROT=null;if(p)openDoc(p)};
$('#mailBtn').onclick=()=>{closeHist();startTopic('Co mam w skrzynce?')};
$('#bellBtn').onclick=()=>{closeHist();startTopic('Co mam do załatwienia?')};
input.addEventListener('focus',enterChat);
$('#composer').onsubmit=e=>{e.preventDefault();const t=input.value.trim();input.value='';send(t)};
$('#mic').onclick=async()=>{enterChat();const bar=$('.bar');bar.classList.add('listening');input.placeholder='Słucham…';await sleep(1600);bar.classList.remove('listening');input.placeholder='Co chcesz załatwić?';send(rodz('Miałam','Miałem')+' stłuczkę na parkingu')};
$('#cam').onclick=()=>{enterChat();act(()=>{addUser('📷 zdjęcie dowodu rejestracyjnego');S.auto2()})};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(app.classList.contains('hist')){closeHist();return}$('#detail').classList.remove('on');exitChat()}});
layout();
document.fonts&&document.fonts.ready.then(layout);
