# mObywatel.ai: pełna wersja prototypu do uruchomienia u siebie

To prototyp aplikacji, w której zamiast menu i formularzy jest asystent AI: rozmawiasz z nim tekstem albo głosem,
a on sprawdza dane w (fikcyjnych) rejestrach i załatwia sprawy, każdą czynność potwierdzasz na karcie.
Wersja na stronie mobywatel.ai działa bez asystenta AI (scenariusze ze skryptu). Ta paczka zawiera pełną wersję:
serwer w Pythonie z asystentem, rozpoznawaniem i syntezą mowy oraz front aplikacji.

**Ważne:** to prototyp z fikcyjnymi danymi (osoby, numery PESEL, dokumenty, pojazdy i płatności są zmyślone).
To nie jest usługa administracji publicznej ani aplikacja mObywatel, nie łączy się z żadnym rejestrem państwowym
i nie wolno w nim wpisywać prawdziwych danych osobowych. Teksty z kart usług gov.pl i biznes.gov.pl w katalogu
`serwer/wiedza/` to kopia publicznych stron z dnia ich pobrania, mogą być nieaktualne.

## Co jest w paczce

- `serwer/`: serwer HTTP w Pythonie (sama biblioteka standardowa, bez `pip install`), asystent, narzędzia, fikcyjne dane.
  - `serwer/i18n/`: słowniki interfejsu (15 języków poza polskim),
  - `serwer/glosariusz/`: słowniczek dla tłumaczenia rozmowy z asystentem,
  - `serwer/wiedza/`: baza wiedzy z kart usług gov.pl (wyszukiwanie lokalne, bez sieci).
- `mockup/`: front aplikacji (HTML, CSS, JavaScript, grafiki).
- `Dockerfile`, `docker-compose.yml`, `.env.example`.

## Wymagania

- Python 3.9 lub nowszy (Linux, macOS albo Windows), bez dodatkowych bibliotek, albo Docker.
- Przeglądarka. Głos wymaga dostępu do mikrofonu, a przeglądarki dają go tylko pod adresem `localhost`/`127.0.0.1` albo przez HTTPS.
- Klucze API (patrz niżej). Wywołania modeli są płatne według cennika dostawcy i obciążają Twoje konto.

## Klucze API: co jest obowiązkowe, a co opcjonalne

| Zmienna | Czy potrzebna | Do czego |
|---|---|---|
| `OPENAI_API_KEY` | zalecana (domyślny dostawca) | asystent (`PROVIDER=openai`), rozpoznawanie i synteza mowy, tłumaczenie rozmowy na inne języki |
| `ELEVENLABS_API_KEY` | opcjonalna | lepszy polski głos i rozpoznawanie mowy; bez klucza albo po błędzie serwer używa OpenAI |
| `ANTHROPIC_API_KEY` | opcjonalna | asystent na modelu Claude (`PROVIDER=anthropic`) |
| `MODEL_API_KEY` | opcjonalna | klucz do API zgodnego z OpenAI (`PROVIDER=zgodny`), jeśli serwer modelu go wymaga |

Co działa bez kluczy:

- **Bez żadnego klucza** aplikacja się uruchomi w trybie skryptowym, tak jak na stronie: gotowe scenariusze, bez asystenta i bez głosu.
- **Tylko `OPENAI_API_KEY`**: wszystko (asystent, głos, tłumaczenie rozmowy).
- **Tylko `ANTHROPIC_API_KEY` z `PROVIDER=anthropic`**: asystent działa po polsku, ale bez głosu i bez tłumaczenia rozmowy na inne języki (interfejs dalej jest tłumaczony ze słowników).
- **Tylko model zgodny z OpenAI (`PROVIDER=zgodny`)**: jak wyżej, asystent tak, głos i tłumaczenie rozmowy nie.

Na macOS, gdy zmiennej nie ma, serwer próbuje jeszcze odczytać klucz z pęku kluczy (pozycje `openai_api_key`,
`elevenlabs_api_key`, `anthropic_api_key`). Na Linuksie i w Dockerze liczą się tylko zmienne środowiskowe.

## Uruchomienie lokalne

```bash
cd mobywatel-ai
export OPENAI_API_KEY="..."          # Twój klucz; pozostałe zmienne opcjonalnie
python3 serwer/server.py             # albo: python3 serwer/server.py 8080
```

Otwórz http://127.0.0.1:8790/aplikacja (adres `/` też pokazuje aplikację, `/komputer` to ekran „komputera” do przekazywania danych znakiem).

Możesz też trzymać ustawienia w pliku: `cp .env.example .env` i uzupełnij. Serwer sam wczytuje `.env` z katalogu repozytorium (zmienne ustawione w powłoce mają pierwszeństwo).

## Podgląd online (GitHub Pages)

Workflow `.github/workflows/podglad.yml` publikuje statyczną wersję prototypu (tryb skryptowy, bez asystenta AI, mowy
i znaku mObywatela) po każdym pushu do `main`, a każdy pull request dostaje własny podgląd pod `/pr-preview/pr-<numer>/`
(link pojawia się w komentarzu PR-a). Stronę buduje `python3 testy/strona_statyczna.py`. Jednorazowo trzeba włączyć
Pages: Settings → Pages → Source: „Deploy from a branch”, gałąź `gh-pages`, katalog `/ (root)`.
Uwaga: strona jest publiczna, razem z grafikami mObywatela i zdjęciami osób, których nie obejmuje licencja MIT.

## Uruchomienie w Dockerze

```bash
cd mobywatel-ai
cp .env.example .env                 # uzupełnij klucze
docker compose up --build
```

Aplikacja będzie pod http://127.0.0.1:8790/aplikacja. Bez Compose:
`docker build -t mobywatel-ai . && docker run --rm --env-file .env -p 127.0.0.1:8790:8790 mobywatel-ai`.

## Ustawienia (zmienne środowiskowe)

| Zmienna | Domyślnie | Opis |
|---|---|---|
| `PROVIDER` | `openai` | dostawca modelu rozmowy: `openai`, `anthropic` albo `zgodny` |
| `OPENAI_MODEL` | `gpt-6-luna` | model asystenta przy `PROVIDER=openai` (API Responses) |
| `OPENAI_TIER`, `OPENAI_EFFORT` | `fast`, `low` | poziom usługi i wysiłek rozumowania; gdy konto ich nie obsługuje, serwer ponawia zapytanie bez nich |
| `MODEL` | | model asystenta przy `PROVIDER=zgodny` (wymagany) albo pierwszy model do wypróbowania przy `PROVIDER=anthropic` |
| `OPENAI_BASE_URL` | `https://api.openai.com/v1` | adres API zgodnego z OpenAI przy `PROVIDER=zgodny` |
| `MODEL_MAX_TOKENS`, `MODEL_TIMEOUT` | `1500`, `120` | limit długości odpowiedzi i czas oczekiwania (s) przy `PROVIDER=zgodny` |
| `TLUMACZ_MODEL` | `gpt-6-luna` | model OpenAI do tłumaczenia rozmowy na język interfejsu |
| `STT_MODEL`, `TTS_MODEL`, `TTS_VOICE` | `gpt-4o-mini-transcribe`, `gpt-4o-mini-tts`, `coral` | mowa przez OpenAI |
| `EL_VOICE`, `EL_TTS_MODEL`, `EL_STT_MODEL` | głos z biblioteki ElevenLabs, `eleven_flash_v2_5`, `scribe_v2` | mowa przez ElevenLabs; wybrany głos może wymagać płatnego planu, wtedy ustaw własny `EL_VOICE` |
| `HOST`, `PORT` | `127.0.0.1`, `8790` | adres i port serwera (w Dockerze `HOST=0.0.0.0`) |
| `AGENT_LOG` | `serwer/agent.log` | plik dziennika |
| `POPRAWKI` | wyłączone | `1` włącza panel „Poprawki do portalu” (narzędzie autora, opis niżej) |
| `GITHUB_TOKEN`, `POPRAWKI_REPO`, `POPRAWKI_ETYKIETA`, `POPRAWKI_MODEL` | , repozytorium prototypu, `z-portalu`, `claude-opus-5-5` | panel poprawek: token GitHuba, gdzie i z jaką etykietą zakładać zgłoszenia, model rozmowy (wymaga `ANTHROPIC_API_KEY`) |

Nazwy modeli mogą się zmieniać u dostawców: jeśli domyślny model nie jest dostępny na Twoim koncie, ustaw własny.

## Panel „Poprawki do portalu” (tylko dla autora)

Tymczasowe narzędzie do pracy nad prototypem, nie część zgłoszenia. Przycisk „Poprawki” w rogu otwiera panel:
opisujesz zmianę, celownikiem wskazujesz element na ekranie (powstaje zrzut z zaznaczeniem), spinaczem dodajesz obrazek.
**Domyślnie bez AI**: każda wiadomość od razu trafia do koszyka jako poprawka (z ekranem, elementem, adresem i fragmentem
tekstu ekranu), więc panel nie zużywa tokenów API. Doprecyzowanie i wdrożenie robi potem Claude Code na subskrypcji
(„sprawdź zgłoszenia”). Subskrypcją claude.ai nie da się zalogować w samym panelu: regulamin Anthropic pozwala na to
tylko w Claude Code i aplikacjach Anthropic, a cudze aplikacje muszą używać klucza API.
Przełącznik **„Czat z Claude”** (widoczny, gdy serwer albo Worker ma `ANTHROPIC_API_KEY`) włącza rozmowę z modelem przez płatne API:
Claude dopytuje i sam układa poprawki w koszyku. „Wyślij” zakłada z każdej poprawki issue na GitHubie z etykietą `z-portalu`
(zrzuty trafiają na gałąź `zgloszenia-zalaczniki`). Zakładka „Historia zgłoszeń” pokazuje wysłane issues.
Instrukcja i narzędzia dla Claude są w `serwer/poprawki.json` (wspólne dla obu wariantów poniżej).

**Na podglądzie online (GitHub Pages)** czat działa przez Workera Cloudflare (`worker/`), który trzyma klucze.
Wdraża go workflow „Worker poprawek” przy zmianie `worker/` albo ręcznie (Actions → Worker poprawek → Run workflow).
Sekrety repozytorium (Settings → Secrets and variables → Actions): `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`,
`ANTHROPIC_API_KEY` (tylko dla czatu z Claude; bez niego panel działa bez AI), `GH_TOKEN_POPRAWKI` (token fine-grained tylko do tego repozytorium: Issues i Contents, read and write)
i `KOD_DOSTEPU` (dowolne hasło do panelu). Worker przyjmuje tylko zapytania z `https://wojpiorkowski.github.io` (i serwera lokalnego)
z poprawnym kodem. Przycisk pokazuje się po wejściu na podgląd z `?poprawki=1` (przeglądarka to zapamiętuje, `?poprawki=0` chowa);
przy pierwszym otwarciu panel prosi o adres Workera i kod dostępu.

**Claude Code na subskrypcji do zgłoszeń** (workflow `.github/workflows/claude.yml`, oficjalna akcja `anthropics/claude-code-action@v1`):
każde nowe issue `z-portalu` uruchamia Claude Code, który w razie wątpliwości pyta w komentarzu, a gdy wszystko jasne, wdraża poprawkę jako PR.
Odpowiedź w komentarzu zaczynająca się od `@claude` (w issue albo PR) wznawia pracę. Zużywa limity subskrypcji, nie API.
Jednorazowo: zainstaluj aplikację [Claude na GitHubie](https://github.com/apps/claude) w tym repozytorium, w terminalu z Claude Code
uruchom `claude setup-token` (loguje przez przeglądarkę i wypisuje token) i dodaj go jako sekret repozytorium `CLAUDE_CODE_OAUTH_TOKEN`.
Bez sekretu workflow niczego nie robi.

**Lokalnie** w `.env`: `POPRAWKI=1`, `GITHUB_TOKEN` i (dla czatu z Claude) `ANTHROPIC_API_KEY`; wtedy panel rozmawia z serwerem prototypu.

## Polskie modele (Bielik, PLLuM i inne)

Asystenta można podpiąć do dowolnego API zgodnego z OpenAI Chat Completions (`/v1/chat/completions`), na przykład
do polskiego modelu uruchomionego lokalnie (vLLM, Ollama) albo u dostawcy chmurowego:

```bash
export PROVIDER=zgodny
export OPENAI_BASE_URL="http://127.0.0.1:8000/v1"   # adres serwera modelu (wzór; vLLM domyślnie: port 8000, Ollama: http://127.0.0.1:11434/v1)
export MODEL="<nazwa-modelu-na-tym-serwerze>"
export MODEL_API_KEY="..."                         # tylko jeśli serwer wymaga klucza
python3 serwer/server.py
```

W Dockerze serwer modelu działający na Twoim komputerze jest pod adresem `http://host.docker.internal:<port>/v1`.

Zastrzeżenia, zanim zaczniesz:

- Asystent działa przez **wywoływanie narzędzi** (tool calling): ma do dyspozycji kilkadziesiąt narzędzi i sam decyduje, które wywołać.
  Model i serwer muszą to obsługiwać (w vLLM trzeba włączyć automatyczny wybór narzędzi i parser wywołań właściwy dla modelu, zgodnie z dokumentacją).
  Model bez tej obsługi będzie tylko rozmawiał, bez sprawdzania danych i bez załatwiania spraw.
- Opisy narzędzi i instrukcje zajmują sporo kontekstu (kilkanaście tysięcy tokenów), więc model potrzebuje odpowiednio dużego okna kontekstu.
- Instrukcje i narzędzia były dopracowywane pod modele OpenAI i Anthropic. Na innych modelach jakość rozmów,
  trafność wyboru narzędzi i polszczyzna mogą być wyraźnie inne, w obie strony.
- Przy `PROVIDER=zgodny` przez wskazane API idzie tylko rozmowa z asystentem. Głos i tłumaczenie rozmowy dalej korzystają z OpenAI,
  jeśli podasz `OPENAI_API_KEY`, a bez tego klucza są wyłączone.

## Bezpieczeństwo i prywatność

- Serwer nie ma logowania ani limitów. Każdy, kto dostanie się do jego adresu, korzysta z Twoich kluczy API.
  Domyślnie słucha tylko na `127.0.0.1`, a `docker-compose.yml` wystawia port tylko lokalnie. Nie wystawiaj go do internetu bez własnej ochrony.
- Serwer zapisuje dziennik (`serwer/agent.log`): wiadomości wpisane do asystenta, rozpoznany tekst nagrań, użyte narzędzia i czasy odpowiedzi.
  Nagrania głosu nie są zapisywane na dysku, ale trafiają do dostawcy rozpoznawania mowy.
- Treść rozmów trafia do wybranego dostawcy modelu na jego zasadach.

## Licencja

Kod prototypu (pliki `.py`, `.js`, `.html`, `.css`, słowniki interfejsu i pliki konfiguracyjne) jest udostępniony na licencji MIT.
Pełny tekst jest w pliku `LICENSE`. Możesz go używać, zmieniać i rozpowszechniać, także komercyjnie,
pod warunkiem zachowania informacji o autorze i treści licencji.

Licencja MIT nie obejmuje:
- godła Rzeczypospolitej Polskiej, nazwy, logo i oznaczeń mObywatela ani wyglądu dokumentów
  (m.in. `mockup/assets/icon-mobywatel.svg`, `logo-mobywatel*`, `card-*`, `strip-*`, `mdowod-ekran.png`).
  Są w prototypie wyłącznie w celach pokazowych, a ich użycie podlega odrębnym przepisom i prawom ich właścicieli;
- zdjęć osób z pokazu (`mockup/assets/foto-*.jpg`);
- opisów usług w `serwer/wiedza/`, które pochodzą z serwisu gov.pl. Przy ich ponownym wykorzystaniu sprawdź warunki podane na gov.pl.

Osoby i dane w prototypie są fikcyjne. Projekt nie jest usługą administracji publicznej ani oficjalną aplikacją mObywatel.
