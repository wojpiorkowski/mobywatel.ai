# -*- coding: utf-8 -*-
"""Moja gmina: fikcyjne dane gminy dla osób z pokazu (odpowiednik mockup/gmina.js).
Odczyty są w dane.py (r_moja_gmina, r_plan_miejscowy, ...), akcje w akcje.py."""
from persony import P

GMINY = {
    'ewa': dict(
        nazwa='Gmina Lipowiec', dop='Gminy Lipowiec', typ='gmina wiejska, powiat lubelski', mieszkancy=8940,
        solectwo='Lipowiec Kolonia', soltys='Halina Mazur', urzad='Urząd Gminy Lipowiec', bip='BIP Gminy Lipowiec',
        wojt=dict(kto='Zbigniew Kordas', od=2006, kadencja='5. kadencja (od 2006 r.)', wybory_2024='jedyny kandydat, 68% głosów „tak”',
                  limit='obecna kadencja jest ostatnią (limit dwóch kadencji liczonych od 2018 r.), chyba że Sejm zniesie limit'),
        rada=dict(radnych=15, z_komitetu_wojta=13, komitet='KWW Razem dla Lipowca', okregi_z_jednym_kandydatem='9 z 15 (2024)', frekwencja_2024='49%',
                  twoj_radny=dict(kto='Stanisław Wójcik', okreg='okręg nr 4', komitet='KWW Razem dla Lipowca', dyzur='pierwszy poniedziałek miesiąca, 16:00–17:00, urząd gminy, pok. 12',
                                  # szczegóły jak w BIP, te same co w mockup/gmina.js (telefon z nieprzydzielonej puli 000)
                                  kontakt=dict(tel='+48 81 000 04 12', email='stanislaw.wojcik@rada.lipowiec.pl'), wybrany_z_listy='nr 1, KWW Razem dla Lipowca',
                                  klub='Klub Radnych Razem dla Lipowca', dyzur_gdzie='Urząd Gminy Lipowiec, ul. Lubelska 12, pok. 12',
                                  komisje=['Komisja Budżetu i Finansów', 'Komisja Rolnictwa i Ochrony Środowiska (przewodniczący)', 'doraźna komisja ds. zmian w Statucie Gminy'],
                                  interpelacje=[dict(rodzaj='zapytanie', w_sprawie='odbioru odpadów wielkogabarytowych', otrzymana='2026-09-22', odpowiedz='udzielona'),
                                                dict(rodzaj='interpelacja', w_sprawie='remontu drogi gminnej w Lipowcu Kolonii', otrzymana='2026-04-14', odpowiedz='udzielona')],
                                  oswiadczenia_majatkowe=['za 2025 (roczne)', 'za 2024 (roczne)', 'za 2024 (na początek kadencji)'], bip='https://bip.lipowiec.pl (fikcyjny)',
                                  zalaczniki=['Zaświadczenie o wyborze (Gminna Komisja Wyborcza w Lipowcu, 12.04.2024)'],
                                  glosowania=[['Przystąpienie do zmiany planu „Pola Południowe” (03.2025)', 'za'], ['Podwyżka opłaty za odpady do 39 zł (12.2025)', 'za'],
                                              ['Nagrania posiedzeń komisji (09.2026, wniosek radnej spoza klubu wójta)', 'przeciw']])),
        plan=dict(nazwa='Zmiana planu miejscowego „Pola Południowe”', nr='RPP.6721.4.2025', odleglosc='380 m od domu', powierzchnia='42 ha',
                  teraz='tereny rolnicze (R), grunty III klasy', projekt='produkcja, składy i magazyny (P/U), budynki do 18 m',
                  dojazd='ul. Szkolną, obok Szkoły Podstawowej w Lipowcu', skad='na wniosek właściciela gruntów (spółka prawa handlowego)',
                  wylozenie='12.11.2026–18.01.2027', spotkanie='14.01.2027, godz. 17:00, sala GOK', uwagi_do='18.01.2027',
                  za=['ok. 120 miejsc pracy według wnioskodawcy', 'ok. 1,1 mln zł rocznie z podatku od nieruchomości (ok. 4% dochodów gminy)', 'dojazd do drogi wojewódzkiej bez wjazdu do centrum'],
                  przeciw=['prognoza: ok. 60 ciężarówek na dobę ulicą Szkolną', 'praca magazynów także nocą, hałas przy domach', 'utrata 42 ha gruntów rolnych III klasy'],
                  zrodla='uzasadnienie projektu, prognoza oddziaływania na środowisko, uwagi mieszkańców z etapu wniosków'),
        sesja=dict(kiedy='29.12.2026, godz. 10:00', gdzie='sala GOK, transmisja na BIP'),
        uchwaly=[
            dict(id='budzet', tytul='Projekt budżetu na 2027 r.', nr='projekt uchwały budżetowej, pierwsze czytanie',
                 co='wydatki 57,3 mln zł przy dochodach 54,1 mln zł, deficyt 3,2 mln zł pokryje kredyt', kogo='wszystkich mieszkańców; fundusz sołecki Lipowca Kolonii 38 tys. zł',
                 rows=[['Dochody', '54,1 mln zł'], ['Wydatki', '57,3 mln zł'], ['Deficyt', '3,2 mln zł, kredyt'], ['Największa inwestycja', 'droga Lipowiec Kolonia – Wola, 2,4 mln zł'],
                       ['Szkoła w Lipowcu', 'termomodernizacja, 1,1 mln zł'], ['Promocja i biuletyn', '420 tys. zł (w 2026 r. 410 tys. zł)']],
                 za=['droga przy Lipowcu Kolonii, o którą mieszkańcy prosili od 2019 r.', 'termomodernizacja szkoły obniży rachunki o ok. 90 tys. zł rocznie'],
                 przeciw=['dług wzrośnie do ok. 34% dochodów, podobne gminy mają 18%', 'wydatki na promocję rosną, a na pomoc społeczną bez zmian'],
                 komisja='komisja budżetowa: opinia pozytywna, 4 za, 1 przeciw', zrodla='projekt uchwały budżetowej, opinia RIO, protokół komisji budżetowej'),
            dict(id='podatek', tytul='Stawki podatku od nieruchomości na 2027 r.', nr='projekt uchwały, druk nr 141',
                 co='stawki rosną średnio o 9%; domy mieszkalne z 1,05 do 1,15 zł za m², grunty pod domami z 0,58 do 0,63 zł za m²', kogo='właścicieli domów, mieszkań, działek i firm',
                 rows=[['Twój dom', '128 m², +12,80 zł rocznie'], ['Twoja działka', '1 150 m², +57,50 zł rocznie'], ['Razem dla Ciebie', '+70,30 zł rocznie (z 656 zł do 726 zł)'], ['Do budżetu gminy', 'ok. +410 tys. zł rocznie']],
                 za=['inflacja i wyższe koszty utrzymania dróg i szkół', 'stawki nadal niższe niż maksymalne ustawowe'],
                 przeciw=['drugi wzrost z rzędu (w 2026 r. +7%)', 'dla firm ponad dwa razy więcej niż dla domów, co może odstraszać inwestorów'],
                 komisja='komisja budżetowa: opinia pozytywna, 3 za, 2 przeciw', zrodla='projekt uchwały, uzasadnienie, obwieszczenie MF o maksymalnych stawkach, Twoja decyzja podatkowa'),
            dict(id='dzialka', tytul='Sprzedaż działki 214/3 bez przetargu', nr='projekt uchwały, druk nr 142',
                 co='sprzedaż działki 0,21 ha przy ul. Polnej właścicielowi przyległej działki, bez przetargu, za 86 tys. zł według wyceny rzeczoznawcy', kogo='nikogo bezpośrednio; dotyczy majątku gminy',
                 rows=[['Działka', '214/3, 0,21 ha, ul. Polna'], ['Cena', '86 tys. zł (wycena rzeczoznawcy z 08.2026)'], ['Nabywca', 'właściciel przyległej działki (firma usługowa)'], ['Tryb', 'bezprzetargowy, poprawa zagospodarowania sąsiedniej nieruchomości']],
                 za=['działka jest wąska i sama trudno ją zagospodarować', 'tryb przewiduje ustawa o gospodarce nieruchomościami'],
                 przeciw=['bez przetargu nikt inny nie może zaoferować więcej', 'wycena sprzed planowanej zmiany planu w okolicy'],
                 komisja='komisja rewizyjna: brak opinii, sprawa nie trafiła na posiedzenie', zrodla='projekt uchwały, operat szacunkowy (do wglądu w urzędzie)')],
        umowy=[['Drogbud sp. z o.o.', '4,82 mln zł', '3 umowy na drogi, przetargi, po 1 ofercie'], ['Eko-Wywóz sp. z o.o.', '2,10 mln zł', 'odbiór odpadów, przetarg, 2 oferty'],
               ['Remontbud Małopolska sp. z o.o.', '1,38 mln zł', 'remont szkoły w Woli, przetarg, 2 oferty'], ['Zieleń-Serwis sp. z o.o.', '742 tys. zł', 'utrzymanie zieleni i skwerów, przetarg, 3 oferty'],
               ['Inwest-Projekt Biuro Projektowe', '618 tys. zł', 'dokumentacja kanalizacji, zapytanie ofertowe'], ['Energo-Lux sp. z o.o.', '540 tys. zł', 'oświetlenie ulic, przetarg, 1 oferta'],
               ['Zimowe Drogi sp. j.', '402 tys. zł', 'zimowe utrzymanie dróg, przetarg, 2 oferty'], ['Gminny Zakład Komunalny sp. z o.o.', '380 tys. zł', 'spółka gminy, zlecenie in-house'],
               ['Lipa Media', '186 tys. zł', 'biuletyn „Wieści Lipowieckie”, zamówienie z wolnej ręki'], ['Kancelaria radcy prawnego', '96 tys. zł', 'obsługa urzędu, zapytanie ofertowe']],
        darczyncy=dict(komitet='KWW Razem dla Lipowca (wybory 2024)', suma='48 600 zł od 21 osób',
                       najwieksze=[['Członek zarządu Drogbud sp. z o.o.', '12 000 zł'], ['Właściciel Lipa Media', '8 000 zł'], ['Pozostałe 19 wpłat', '28 600 zł']]),
        nabory=[
            dict(stanowisko='Inspektor ds. zamówień publicznych', gdzie='Urząd Gminy Lipowiec', termin='14.12.2026', warunki='pełny etat, umowa o pracę', wynagrodzenie='6 200–6 800 zł brutto', wymagania='wyższe wykształcenie, 2 lata pracy przy zamówieniach publicznych'),
            dict(stanowisko='Nauczyciel matematyki', gdzie='Szkoła Podstawowa w Lipowcu', termin='21.12.2026', warunki='12/18 etatu od 01.02.2027, zastępstwo do końca roku szkolnego', wynagrodzenie='według Karty Nauczyciela', wymagania='kwalifikacje do nauczania matematyki w szkole podstawowej'),
            dict(stanowisko='Kierowca, operator koparki', gdzie='Gminny Zakład Komunalny sp. z o.o.', termin='30.12.2026', warunki='pełny etat, umowa o pracę', wynagrodzenie='5 600 zł brutto i dodatek za dyżury zimowe', wymagania='prawo jazdy kat. C, uprawnienia operatora koparki kl. III'),
            dict(stanowisko='Księgowa albo księgowy', gdzie='Gminny Ośrodek Pomocy Społecznej w Lipowcu', termin='08.01.2027', warunki='pełny etat, umowa o pracę', wynagrodzenie='6 000–6 500 zł brutto', wymagania='wykształcenie ekonomiczne, 3 lata w księgowości jednostki budżetowej'),
            dict(stanowisko='Opiekunka albo opiekun w żłobku', gdzie='Żłobek Gminny „Słoneczko” w Lipowcu', termin='11.01.2027', warunki='pełny etat, praca zmianowa 6:30–17:00', wynagrodzenie='5 100 zł brutto', wymagania='kwalifikacje opiekuna dziecięcego albo pedagog, aktualne szkolenie z pierwszej pomocy'),
            dict(stanowisko='Referent ds. obsługi rady gminy', gdzie='Urząd Gminy Lipowiec', termin='15.01.2027', warunki='1/2 etatu, umowa o pracę', wynagrodzenie='3 300 zł brutto', wymagania='wykształcenie średnie, obsługa komputera, protokołowanie posiedzeń'),
        ],
        inicjatywa=dict(podpisow=200, komitet=['Piotr Sadowski', 'Agnieszka Lis'], sesja_najpozniej='3 miesiące od złożenia'),
        debata=dict(raport='Raport o stanie gminy za 2026 r.', kiedy='czerwiec 2027', podpisow=20),
        wybory=dict(kiedy='wiosna 2029', radny='25 podpisów wyborców z okręgu', wojt='150 podpisów (gmina do 20 tys. mieszkańców)', dieta='ok. 900 zł miesięcznie',
                    soltys='zebranie wiejskie po wyborach samorządowych, kandydata zgłasza się na zebraniu'),
    ),
}

def G():
    """Gmina bieżącej osoby; ValueError, gdy w pokazie nie ma jej danych (narzędzie zwróci błąd z wyjaśnieniem)."""
    g = GMINY.get(P()['id'])
    if not g: raise ValueError('W tej wersji pokazu dane gminy ma tylko Ewa Nowak (gmina Lipowiec). Powiedz, że ta funkcja jest jeszcze niedostępna dla tej gminy.')
    return g
