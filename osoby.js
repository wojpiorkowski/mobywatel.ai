/* ---------- osoby demonstracyjne (fikcyjne): dokumenty w portfelu, przypomnienia i dane do przekazania ----------
   Wybór: ?osoba=jan w adresie albo w menu „Układ dokumentów”. Zapamiętywane w tej przeglądarce. */
const OSOBY={
 jan:{id:'jan',plec:'M',imie:'Jan',nazwisko:'Wiśniewski',wolacz:'Janie',opis:'Kraków, 43 lata, własna firma, troje dzieci',
  docs:[
   {id:'dowod',name:'mDowód',img:'assets/card-mdowod-bez.png',strip:'assets/strip-mdowod.png',sub:'Dowód ważny do 20.05.2030',photo:1,holder:'JAN WIŚNIEWSKI',line:'PESEL 83051203455',f:[['PESEL','83051203455'],['Data urodzenia','12.05.1983'],['Dowód osobisty','CDE 778812'],['Dowód ważny do','20.05.2030']],rows:[['Imię','Jan'],['Nazwisko','Wiśniewski'],['PESEL','83051203455'],['Data urodzenia','12.05.1983'],['Dowód osobisty','CDE 778812, ważny do 20.05.2030']]}
  ],
  tiles:[
   {i:'mail',h:'Wyjaśnienia VAT dla urzędu',d:'Odpowiedź do 25.11',k:'letter',u:1,s:'Czynności sprawdzające JPK_V7M za sierpień, US Kraków-Podgórze',q:'Co chce ode mnie Urząd Skarbowy?'},
   {i:'car',h:'Koniec okresu OC Transportera',d:'Za 16 dni, 01.12',k:'oc',p:1,u:1,s:'Allianz, KR 2M884, auto w leasingu, OC uzgodnij z VW Leasing',q:'Kończy się OC Transportera, co mam zrobić?'},
   {i:'coin',h:'Składki ZUS za '+DATY.zus().za,d:'1 926,76 zł do '+DATY.zus().kr,k:'pay',p:'zus',s:'Składki społeczne, zdrowotna osobno',q:'Ile mam do zapłaty w ZUS i kiedy?'},
   {i:'coin',h:'Podatek od nieruchomości',d:'186 zł do '+DATY.rata().kr,k:'pay',p:'pod',s:DATY.rata().rata+', Urząd Miasta Krakowa, ePłatności',q:'Jak zapłacić podatek od nieruchomości?'}
  ],
  moje:{imie_nazwisko:'Jan Wiśniewski',data_urodzenia:'12.05.1983',pesel:'83051203455',dowod:'CDE 778812, ważny do 20.05.2030',nr_dowodu:'CDE 778812',
   pelnoletnosc:'tak, ukończone 18 lat',prawo_jazdy:'kat. B, C, ważne do 30.09.2033',pojazd:'Skoda Octavia Combi, KR 7G210',pojazd_model:'Skoda Octavia Combi',pojazd_kolor:'granatowy',oc:'PZU, polisa 1021 448 120',adres:'ul. Wielicka 28 m. 15, Kraków'},
  sugg:[['Zgubiłem portfel','zgłoszenie utraty dowodu'],['Co chce ode mnie Urząd Skarbowy?','pismo w sprawie VAT'],['Chcę na chwilę odblokować PESEL','kredyt na nowe auto'],['Jedziemy z dziećmi do Egiptu','paszport Igora i ostrzeżenia MSZ'],['Miałem stłuczkę','oświadczenie bez druku']],
  ask:{dowod:'Kiedy mój dowód traci ważność?'},
  /* dane do scenariuszy klikalnych (scenarios.js), zgodne z serwer/persony.py */
  dow:{nr:'CDE 778812',do:'20.05.2030',e:1,urzad:'Urząd Miasta Krakowa, pl. Wszystkich Świętych 3–4'},
  pesel:{mask:'830512•••55',zastrz:'18.02.2025'},
  auta:[{n:'Skoda Octavia Combi',nr:'KR 7G210',oc:'PZU',ocDo:'02.03.2027',bad:'12.02.2027'},
   {n:'Volkswagen Transporter',nr:'KR 2M884',oc:'Allianz',ocDo:'01.12.2026',bad:'10.05.2027',leasing:'VW Leasing'}],
  stl:{miejsce:'parking przy ul. Zakopiańskiej 62, Kraków',drugi:'Piotr Zając',auto:'Skoda Fabia, KR 9P412, OC Warta'},
  pod:{kw:186,urz:'Urząd Miasta Krakowa',met:'szybki przelew'},zus:{kw:'1 926,76'},
  pismo:{od:'Urząd Skarbowy Kraków-Podgórze',odebrane:'13.11.2026',termin:'25.11.2026',
   tresc:'Urząd prosi o wyjaśnienie, dlaczego w korekcie JPK_V7M za 08.2026 zwiększono podatek naliczony o 4 140 zł z faktury Hurtowni Instal-Mix (KSeF), oraz o dowód zapłaty i protokół dostawy.',
   pliki:'fakturę FV 2026/08/412 z KSeF, potwierdzenie przelewu z 09.09.2026 i korektę JPK_V7M',
   szkic:'W odpowiedzi na wezwanie z dnia 13.11.2026 wyjaśniam, że korekta JPK_V7M za 08.2026 uwzględnia fakturę FV 2026/08/412 Hurtowni Instal-Mix (KSeF) na materiały instalacyjne, 18 000,00 zł netto, VAT 4 140,00 zł, pominiętą w pierwotnej deklaracji. Zapłata 22 140,00 zł nastąpiła przelewem 09.09.2026.<br><br>Załączniki: FV 2026/08/412, potwierdzenie przelewu, korekta JPK_V7M za 08.2026.',
   zal:'faktura, potwierdzenie przelewu, JPK (PDF i XML)',protokol:1},
  dziecko:{nazw:['Wiśniewska','Wiśniewski'],szpital:'Szpital Uniwersytecki, Kraków',drugi:'Agnieszka Wiśniewska',adres:'ul. Wielicka 28 m. 15, Kraków',
   zcna:'zgłosisz w ZUS (ZUS ZCNA) jako przedsiębiorca, w ciągu 7 dni',kdr:'Emp@tia, Urząd Miasta Krakowa',konto:'PL •• 9031'},
  wyjazd:{ja:'paszport EZ 1180442, ważny do 11.02.2031',dzieci:[['Michał (15)','paszport ważny do 2028'],['Hanna (11)','paszport ważny do 2027'],['Igor (7)','brak paszportu']],
   drugi:'Agnieszka',urzad:'Małopolski Urząd Wojewódzki, Kraków, punkt paszportowy'}
 },
 ewa:{id:'ewa',plec:'K',imie:'Ewa',nazwisko:'Nowak',wolacz:'Ewo',opis:'Gmina Lipowiec, 57 lat, nauczycielka, opiekuje się mamą',
  docs:[
   {id:'dowod',name:'mDowód',img:'assets/card-mdowod-bez.png',strip:'assets/strip-mdowod.png',sub:'Dowód ważny do 02.01.2027',alert:'Ważny jeszcze 48 dni',photo:1,holder:'EWA NOWAK',line:'PESEL 69020312845',f:[['PESEL','69020312845'],['Data urodzenia','03.02.1969'],['Dowód osobisty','AXK 552190'],['Dowód ważny do','02.01.2027']],rows:[['Imię','Ewa'],['Nazwisko','Nowak'],['PESEL','69020312845'],['Data urodzenia','03.02.1969'],['Dowód osobisty','AXK 552190, ważny do 02.01.2027']]}
  ],
  tiles:[
   {i:'alert',h:'Zmiana planu przy Twoim domu',d:'Uwagi do 18.01',k:'plan',u:1,s:'Magazyny 380 m od domu, dojazd ul. Szkolną obok szkoły',q:'Co się zmienia przy moim domu?'},
   {i:'id',h:'Dowód traci ważność',d:'02.01.2027, za 48 dni',k:'renew',u:1,s:'Wniosek złożysz tutaj, odciski palców przy odbiorze w urzędzie',q:'Mój dowód traci ważność, co mam zrobić?'},
   {i:'car',h:'Badanie techniczne Pandy',d:'Do 06.12, za 21 dni',k:'badanie',u:1,s:'LU 5521P, stacja kontroli pojazdów',q:'Kiedy mam badanie techniczne auta?'},
   {i:'coin',h:'Podatek od nieruchomości',d:'164 zł do '+DATY.rata().kr,k:'pay',p:'pod',s:DATY.rata().rata+', Urząd Gminy Lipowiec, BLIK',q:'Chcę zapłacić podatek od nieruchomości'},
   {i:'mail',h:'Informacja z ZUS o emeryturze',d:'Nowa wiadomość',k:'pEmerytura',s:'Wiek emerytalny 03.02.2029, wniosek złożysz od 04.01.2029',q:'Ile będę miała emerytury?'}
  ],
  moje:{imie_nazwisko:'Ewa Nowak',data_urodzenia:'03.02.1969',pesel:'69020312845',dowod:'AXK 552190, ważny do 02.01.2027',nr_dowodu:'AXK 552190',
   pelnoletnosc:'tak, ukończone 18 lat',prawo_jazdy:'kat. B, bezterminowe',pojazd:'Fiat Panda, LU 5521P',pojazd_model:'Fiat Panda',pojazd_kolor:'czerwony',oc:'Link4, polisa L4 0071 226 908',adres:'ul. Szkolna 7, Lipowiec Kolonia'},
  sugg:[['Co się zmienia w mojej gminie?','plan miejscowy, rada, budżet'],['Mój dowód traci ważność','wniosek tutaj, odciski przy odbiorze'],['Ile będę miała emerytury?','prognoza z ZUS'],['Kiedy mam badanie techniczne auta?','Panda, termin 06.12'],['Dostałam dziwnego SMS-a','sprawdzę i zgłoszę'],['Zgubiłam portfel','zgłoszenie utraty dowodu']],
  ask:{dowod:'Mój dowód traci ważność, co mam zrobić?'},
  dow:{nr:'AXK 552190',do:'02.01.2027',e:0,urzad:'Urząd Gminy Lipowiec, ul. Lubelska 12',wkrotce:1},
  pesel:{mask:'690203•••45',zastrz:null},
  auta:[{n:'Fiat Panda',nr:'LU 5521P',oc:'Link4',ocDo:'14.06.2027',bad:'06.12.2026'}],
  stl:{miejsce:'parking przy ul. Lubelskiej 4, Lipowiec',drugi:'Marek Lis',auto:'Opel Astra, LUB 47TK2, OC PZU'},
  pod:{kw:164,urz:'Urząd Gminy Lipowiec',met:'BLIK'}
 }
};
const OSOBA_ID=(()=>{let q=null;try{q=new URLSearchParams(location.search).get('osoba')}catch(e){}
 if(q&&OSOBY[q]){try{localStorage.setItem('mobOsoba',q)}catch(e){}return q}
 try{const s=localStorage.getItem('mobOsoba');if(s&&OSOBY[s])return s}catch(e){}return 'jan'})();
const OS=OSOBY[OSOBA_ID];
const rodz=(k,m)=>OS.plec==='K'?k:m;
document.documentElement.style.setProperty('--foto',`url(assets/foto-${OS.id}.jpg)`);
function zmienOsobe(id){if(!OSOBY[id]||id===OSOBA_ID)return;try{localStorage.setItem('mobOsoba',id)}catch(e){}const u=new URL(location.href);u.searchParams.set('osoba',id);location.replace(u.toString())}
