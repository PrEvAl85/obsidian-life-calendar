# My Life Calendar

🌐 [English](README.md) · [Русский](README.ru.md) · [简体中文](README.zh-CN.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Türkçe](README.tr.md) · [Tiếng Việt](README.vi.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Bahasa Indonesia](README.id.md) · [Nederlands](README.nl.md)

# Instalacja

## Z katalogu/pluginsów społeczności

1. W Obsidian: **Ustawienia → Dodatki społeczności → Przegląd**.
2. Wyszukaj **My Life Calendar** — w katalogu wtyczek znaczy się dokładnie pod tą nazwą, a nie tylko Life Calendar — i zainstaluj.
3. Włącz wtyczkę i przy konieczności wyłącz **Tryb ogranczony**.

> Ręczna instalacja (jeśli wtyczka nie jest jeszcze widoczna w katalogu — np. podczas rozpatrywania zgłoszenia):
>
> 1. Pobierz najnowszy release lub zbuduj ze źródeł (patrz poniżej).
> 2. Skopiuj folder zawierający `main.js`, `manifest.json`, `styles.css` do swojego vaultu:
>    `<TwójVault>/.obsidian/plugins/my-life-calendar/`
> 3. W Obsidian: **Ustawienia → Dodatki społeczności → Zaktualizuj wtyczki** (lub zrestartuj Obsidian), następnie włącz **My Life Calendar**.

## Pierwsze uruchomienie (onboarding)

Po włączeniu wtyczka prośba o **datę urodzenia** (obowiązkowa — od niej buduje się siatka). Po zapamiętaniu plugin tworzy własne foldery, aby nigdy nie kolidowały z Twoimi notatkami:

- `Life Calendar/Dziennik/` — dzienniki codzienne, plik na dzień (`DD.MM.YYYY.md`);
- `Life Calendar/Zdarzenia.md` — zdarzenia w YAML-frontmatter (`data`, `kolor`, `tytuł`);
- `Life Calendar/backup.json` — plik backupu JSON (import/eksport).

Wszystkie ścieżki są konfigurowane w ustawieniach wtyczki.

### Możliwości

- **Siatka życia**: serca dla każdej notatki od daty urodzenia na całość życia (domyślnie 100 lat, konfigurujalne 50–120).
- **Legenda**: data urodzenia, dziś, wiek (lata + tygodnie), liczba tygodni z notatkami.
- **Podpowiedzi**: najedzenie na serduszko wyświetla tekst notatki tygodnia. Dla tygodni z notatkami pojawia się interaktywna podpowiedź z paletą kolorów (8 kolorów) i paletą obwódek (8 kolorów) — kliknij obrazek, aby zmienić kolor serduszka, ponownie kliknij (lub przycisk ✕), aby zresetować. Ustawienia zachowują się i są stosowane na żywo.
- **Kliknięcie w serduszko**: otwiera okno tygodnia z notatkami tygodnia i zdarzeniami. Każda notatka ma przycisk **📄 Otwórz notatkę** — otwiera plik dnia.
- **Plan i wyniki roku**: kliknięcie w wiek po lewej otwiera notatkę „Plan na rok”, kliknięcie w rok po prawej — „Wyniki roku”. Notatki przechowywane są jako pliki Markdown `YYYY-plan.md` i `YYYY-wyniki.md` w `Life Calendar/Lata/`; zapełnione zaznaczone są kropką obok podpisu.
- **📤 Eksport backupu**: tworzy `Life Calendar/backup.json` ze wszystkimi danymi wtyczki: `version`, `birthDate`, `lifespanYears`, `entries`, `events` (dokładny JSON, który importuje Android-application BackupManager), plus dodatkowe klucze, które Android-application ignoruje (`ignoreUnknownKeys`): `zones`, `yearNotes` (plany i wyniki roku), `custom` (kolory i obwódki tygodni) i `settings` (foldery, ścieżki plików zdarzeń i eksportu, język). Importuj plik do aplikacji Android (Profil → backup) lub do innego vault Obsidian.
- **📥 Import backupu**: przywraca backup jako pełną kopię źródłowego vaulta — data urodzenia i okres życia, ustawienia (foldery, ścieżki plików, język), notatki dziennika, zdarzenia, plany i wyniki roku, zony i kolory/obwódki tygodni są wszystkie reprodukowane z pliku; istniejące dni dziennika, zdarzenia, notatki planów i wyniki, zony i kolory tygodni zastępowane danymi z backupu. Starsze backupy bez nowszych kluczy (`zones`, `yearNotes`, `custom`, `settings`) wciąż są wspierane: te sekcje wtedy nie są zażartowane, a notatki, zdarzenia i data urodzenia/okres życia są przywracane. Przydatne przy przenoszeniu kalendarza na nowy konto Obsidian lub przywracanie z eksportu Android.

### Zony życia

Zony życia pozwalają oznaczać okresy życia — szkoła, university, praca, małżeństwo itp. — ciągłą pasterką po tygodniach, które one obejmują, aby od razu widzieć, który etap życia przypada na każde tygodnie.

#### Jak stworzyć zonę

1. Otwórz widok **Life Calendar**.
2. Naciśnij przycisk **🎨 Zony** w pasku narzędzi lub uruchom komendę `My Life Calendar: Zony (dodawanie / edycja / usuwanie)`.
3. W oknie „Zony” naciśnij **➕** (Dodaj).
4. Wypełnij formularz:
   - **Nazwa** — np. „Uniwersytet” (wymagane);
   - **Data начала** — dzień, w którym okres rozpoczął się;
   - **Data zakończenia** — dzień, w którym okres się zakończył (nie może być wcześniejsza niż data początku);
   - **Kolor** — wybierz jeden z 8 pastelowych kolorów z palety.
5. Naciśnij **Zapisz**. Zona zostanie pomalowana na siatce ciągłą pasemą: od serduszka, w które wpaść data początku, do serduszka z datą zakończenia.

#### Edycja i usuwanie

- **Edycja**: Otwórz okno „Zony” i kliknij w wiersz z zoną — otworzy się formularz z tymi samymi polami.
- **Usuwanie**: w oknie „Zony” naciśnij **🗑** obok strefy.

### Jak to wygląda

- Pasek — **spłaszczone zapełnienie** za serduszkami: bez przerw między komórkami i między latami.
- Podszafka leży na **najniższym warstwie** — zmiana koloru lub podświetlenia serduszka nigdy nie ukrywa zon pod nim.
- **Zony nakładające się**: jeśli dwa zony pokrywają te same tygodnie, na wierzchu pokazywany jest kolor strefy z **późniejszą datą początku**; podczas najedzenia na taki tydzień w podpowiedzi wymieniane są **wszystkie** nakładające się zony (z ich zakresami dat).
- Pasek zony — tylko **znacznik wizualny**: nie tworzy notatek ani zdarzeń.

### Gdzie przechowywane są zony

Zony zapisane w ustawieniach wtyczki. Przy **eksportie** backupu zony zapisywane są do `backup.json` w kluczu `zones` (kolor — ARGB, jak zdarzenia). **Import** zastępuje zony w vault zony z backupu. Android-application ignoruje klucz `zones`, więc plik pozostaje zgodny.

### 📜 Wątek (Feed)

Wątek to jeden chronologiczny spis wszystkich notatników dziennika z `Life Calendar/Dziennik/`. Przydatny, aby przeglądnąć całą historię na raz, znaleźć notatkę po treści lub obrazach i edytować ją bez ręcznego otwierania plików.

#### Jak otworzyć

1. Otwórz widok **Life Calendar**.
2. Naciśnij przycisk **📜 Wątek** w pasku narzędzi.

#### Czego umieje

- **Grupowanie**: notatki pogrupowane według lat → miesięcy → dni; nagłówek każdego dnia pokazuje datę i dzień tygodnia.
- **Wyszukiwanie po treści**: pole wyszukiwania filtruje notatki po treści (uwzględniają się również wiki-połączenia i podpisy obrazków).
- **Filtr po zakresie dat**: pola **Od** / **Do** ograniczają widoczny zakres.
- **Tylko z obrazami**: pole wyboru pozostawia tylko notatki zawierające `![[obrazki]]`.
- **Sortowanie**: przełącznik ⬇/⬆ — najnowsze lub najstarsze notatki.
- **Działania z notatkami** (w prawym górnym rogu każdej kartki):
  - **📄** — otwórz notatkę dnia (plik `DD.MM.YYYY.md`);
  - **▲ / ▼** — przesuń notatkę do góry/do wewnątrz dnia (zmienia kolejność bloków w pliku dnia);
  - **✏️** — edytuj datę i treść (uwzględniają się wiki-połączenia i obrazki);
  - **🗑** — usuń notatkę (z potwierdzeniem).

Notatki renderowane są jako żywy Markdown: wiki-połączenia klikalne i obrazki widoczne bezpośrednio na liście.

### Ustawienia

- Data urodzenia
- Czas trwania życia (50–120 lat)
- Język: auto (język Obsidian) / rosyjski / angielski
- Folder dziennika, plik zdarzeń, ścieżki plików eksportu
- Zony życia (dodawanie / edycja / usuwanie przez okno „Zony”)
- Reset kolorów/obwódków serduszek

### Rozwój

Wymagania: Node.js ≥ 18.

```bash
npm install
npm run dev     # tryb obserwacji
npm run build   # budowa produkcyjna -> main.js
```

### Wsparcie projektu

Aplikacja darmowa i bez reklam, rozwijana w wolnym czasie. Możesz wesprzeć je poprzez:

- ⭐ starcie repozytorium;
- opowiedziecie o projekcie znajomym;
- zgłaszajcie błędy i pomysły w Issues.

**Wsparcie finansowe:**

- ☕ **Boosty** — https://boosty.to/pws/donate
- 🍩 **DonationAlerts** — https://www.donationalerts.com/r/photowithoutstudio

**Kryptowaluty:**

- USDT (TRC20): `TRcWS42MhyFRGdGSc6LqTH8CdTy6pLUMn6`
- USDT (BEP20): `0x0905134db34d8d54abf5b60a55406821ed7b8de0`
- BTC: `17hDrZL62DBpTjK6xNCGFFG682jN9PiVF1`
- TON: `UQCzoPJlYLHSoFGmRyh_-_ox1nOMCzx3LwG79xPR5pbjs3Aq`

### Kontakt

- **Telegram:** [GraphiCoreOne](https://t.me/GraphiCoreOne) — pytania, uwagi i pomysły.

### Licencja

MIT
