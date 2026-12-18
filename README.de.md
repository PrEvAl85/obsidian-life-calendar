# My Life Calendar

🌐 [English](README.md) · [Русский](README.ru.md) · [简体中文](README.zh-CN.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Türkçe](README.tr.md) · [Tiếng Việt](README.vi.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Bahasa Indonesia](README.id.md) · [Nederlands](README.nl.md)

Eine Lebens-in-Wochen-Ansicht für Obsidian: dein ganzes Leben als Raster aus herzförmigen Zellen (52 Spalten = Wochen des Jahres, jede Zeile = ein Jahr), mit integriertem Journal, Ereignissen und JSON-Backup (Import/Export), kompatibel mit der Android-App **Life Calendar**.

> Basiert auf der Idee von [Life in Weeks](https://waitbutwhy.com/2014/05/life-weeks.html) von WaitButWhy. Der visuelle Stil entspricht: Gelebte Wochen sind rote Herzen ♥, zukünftige Wochen sind graue ♡, Geburtstagswochen sind grün, Ereignisse sind Herzen in ihrer eigenen Farbe, und Wochen mit Journaleinträgen erhalten einen gelben Punkt.

## Installation

### Aus dem Katalog der Community-Plugins

1. In Obsidian: **Einstellungen → Community-Plugins → Durchsuchen**.
2. Suche nach **My Life Calendar** – das Plugin ist im Obsidian-Katalog unter diesem Namen aufgeführt, nicht nur unter Life Calendar – und installiere es.
3. Aktiviere das Plugin und deaktiviere bei Aufforderung den **Eingeschränkten Modus**.

> Manuelle Installation (falls das Plugin noch nicht im Katalog sichtbar ist – z. B. solange die Einreichung geprüft wird):
>
> 1. Lade die neueste Version herunter oder baue das Plugin aus dem Quellcode (siehe unten).
> 2. Kopiere den Ordner mit `main.js`, `manifest.json`, `styles.css` in deinen Vault:
>    `<YourVault>/.obsidian/plugins/my-life-calendar/`
> 3. In Obsidian: **Einstellungen → Community-Plugins → Plugins neu laden** (oder Obsidian neu starten) und dann **My Life Calendar** aktivieren.

## Erster Start (Onboarding)

Beim ersten Aktivieren des Plugins wirst du nach deinem **Geburtsdatum** gefragt (erforderlich – das Raster beginnt damit). Nach dem Speichern legt das Plugin eigene Ordner an, damit sie nie mit deinen anderen Notizen in Konflikt geraten:

- `Life Calendar/Journal/` — tägliche Journaleinträge, eine Datei pro Tag (`DD.MM.YYYY.md`);
- `Life Calendar/Events.md` — Ereignisse im YAML-Frontmatter (`date`, `color`, `title`);
- `Life Calendar/backup.json` — JSON-Backup-Datei (Import/Export).

Alle Pfade sind in den Plugin-Einstellungen konfigurierbar.

## Funktionen

- **Lebensraster**: Herzen für jede Woche ab deinem Geburtsdatum für die gesamte Lebensspanne (standardmäßig 100 Jahre, konfigurierbar 50–120).
- **Legende**: Geburtsdatum, heute, Alter (Jahre + Wochen), Anzahl der Wochen mit Einträgen.
- **Tooltips**: Fahre mit der Maus über ein Herz, um die Einträge der Woche zu sehen. Für Wochen mit Einträgen erscheint ein interaktiver Tooltip mit einer Farbpalette (8 Farben) und Ringpalette (8 Ringfarben) – klicke auf ein Farbfeld, um das Herz umzufärben, klicke erneut darauf (oder auf die Schaltfläche ✕), um das zurückzusetzen. Die Einstellungen werden gespeichert und sofort angewendet.
- **Klick auf eine Woche**: öffnet das Wochenfenster mit den Journaleinträgen und Ereignissen dieser Woche. Jeder Eintrag hat **📄 Open note**, um die Datei des Tages zu öffnen.
- **Jahrespläne und -ergebnisse**: Klicke auf das Alter links, um den Plan des Jahres zu bearbeiten, oder auf das Jahr rechts, um seine Ergebnisse zu schreiben. Die Notizen sind Markdown-Dateien `YYYY-plan.md` und `YYYY-summary.md` in `Life Calendar/Years/`, und ein Punkt neben der Beschriftung markiert eine ausgefüllte Notiz.
- **🗓 Jahresraster-Modus**: Die Schaltfläche **🗓 Years** in der Symbolleiste schaltet das Wochenraster auf ein Raster mit einer Zelle pro Jahr um (10 Spalten, 5 auf schmalen Bildschirmen), eingefärbt nach Lebenszonen (diagonale Farbübergänge, wenn sich Zonen innerhalb eines Jahres ändern), mit dem Jahr und der aktuellen Zonenbeschriftung sowie Markierungspunkten für Pläne, Ergebnisse, Journaleinträge und Ereignisse. **📅 Weeks** schaltet zurück zum Standard-Herzraster. Klicke auf ein beliebiges Jahr, um seine Detailansicht zu öffnen: Plan und Ergebnisse mit Bearbeitungsschaltflächen, Lebenszonen, Journaleinträge (gerendertes Markdown mit Tag-Chips und einer Schaltfläche zum Öffnen der Tagesnotiz) und Ereignisse.
- **➕ Add journal entry**: Datum + Text → wird an die Tagesdatei in `Life Calendar/Journal/` angehängt.
- **Events**: Hinzufügen / Bearbeiten / Löschen (Datum, Titel, Farbe) über das Fenster **Events** oder die Befehlspalette. Ereignisse werden im Raster als farbige Herzen angezeigt.
- **🎨 Lebenszonen**: Markiere Lebensphasen (z. B. Schule, Studium, Karriere) mit einem pastellfarbenen Hintergrund über die Wochen, die sie abdecken. Öffnen über die Schaltfläche **Zones** in der Symbolleiste oder die Befehlspalette: Titel, Start- und Enddatum hinzufügen und eine pastellfarbene Farbe wählen. Wenn sich Zonen überschneiden, wird die Farbe der neueren Zone angezeigt; der Tooltip listet alle sich überschneidenden Zonen auf. Zonen werden in den Einstellungen gespeichert und in das Backup aufgenommen.
- **📤 Export backup**: erstellt `Life Calendar/backup.json` mit allen Plugin-Daten: `version`, `birthDate`, `lifespanYears`, `entries`, `events` (das genaue JSON-Format, das der BackupManager der Android-App importiert) sowie zusätzliche Schlüssel, die die Android-App ignoriert (`ignoreUnknownKeys`): `zones`, `yearNotes` (Jahrespläne und -ergebnisse), `custom` (Farben und Ringe pro Woche) und `settings` (Ordner, Dateipfade für Ereignisse/Export, Sprache). Importiere die Datei in die Android-App (Profile → backup) oder in einen anderen Obsidian-Vault.
⚠️ **Важно:** при бэкапе изображения не включаются в архив. Необходимо вручную скопировать файлы изображений aus der Ordner `Life Calendar/Journal` in den Ordner `attachment` eines neuen Vaults, andernfalls werden sie nicht angezeigt.
- **📥 Import backup**: stellt das Backup als vollständigen Snapshot des Quell-Vaults wieder her – Geburtsdatum und Lebensspanne, Einstellungen (Ordner, Dateipfade, Sprache), Journaleinträge, Ereignisse, Jahrespläne und -ergebnisse, Zonen sowie Wochenfarben/-ringe werden alle aus der Datei übernommen; vorhandene Journaltage, Ereignisse, Jahresnotizen, Zonen und benutzerdefinierte Wochenstile werden ersetzt. Ältere Backups ohne die neueren zusätzlichen Schlüssel (`zones`, `yearNotes`, `custom`, `settings`) werden weiterhin unterstützt: Diese Bereiche bleiben unverändert, während Einträge, Ereignisse und Geburtsdatum/Lebensspanne wiederhergestellt werden. Nutze dies, um deinen Kalender auf ein neues Obsidian-Konto zu übertragen oder aus einem Android-Export wiederherzustellen.
- **📜 Feed**: das gesamte Journal in einer Liste – die Schaltfläche **Feed** in der Symbolleiste öffnet ein Fenster mit allen Einträgen, gruppiert nach Jahr, Monat und Tag. Textsuche, Datumsbereichsfilter, Filter „Only with images“, Sortierung umschalten (neueste zuerst / älteste zuerst) sowie Öffnen der Tagesnotiz (**📄**), Bearbeiten, Löschen und Umsortieren von Einträgen direkt aus der Liste.
- **Befehle** (Befehlspalette):
  - `My Life Calendar: Open Life Calendar`
  - `My Life Calendar: Add entry to journal`
  - `My Life Calendar: Events (add / edit / delete)`
  - `My Life Calendar: Zones (add / edit / delete)`
  - `My Life Calendar: Export backup (JSON)`
  - `My Life Calendar: Import from backup (JSON)`

## Lebenszonen (Lebensphasen)

Mit Lebenszonen kannst du Lebensphasen – Schule, Studium, Arbeit, Heirat usw. – mit einem durchgehenden pastellfarbenen Band über die Wochen markieren, die sie abdecken, sodass du auf einen Blick siehst, zu welchem Lebensabschnitt jede Woche gehörte.

### So erstellst du eine Zone

1. Öffne die Ansicht **Life Calendar**.
2. Klicke auf die Schaltfläche **🎨 Zones** in der Symbolleiste oder führe den Befehl `My Life Calendar: Zones (add / edit / delete)` aus.
3. Klicke im Fenster **Zones** auf **➕** (Add).
4. Fülle das Formular aus:
   - **Name** — z. B. „Universität“ (erforderlich);
   - **Start date** — der Tag, an dem der Zeitraum begann;
   - **End date** — der Tag, an dem der Zeitraum endete (darf nicht früher als der Start liegen);
   - **Color** — wähle eine der 8 pastellfarbenen Farben aus der Palette.
5. Klicke auf **Save**. Die Zone wird auf dem Raster als durchgehendes Band dargestellt, das bei der Woche mit dem Startdatum beginnt und bei der Woche mit dem Enddatum endet.

### Bearbeiten und Löschen

- **Bearbeiten**: Öffne das Fenster Zones und klicke auf die Zeile der Zone – das Bearbeitungsformular mit denselben Feldern öffnet sich.
- **Löschen**: Klicke im Fenster Zones auf **🗑** neben der Zone.

### So sieht es aus

- Das Band ist eine **durchgehende Füllung** hinter den Herzen: keine Lücken zwischen den Herzzellen oder zwischen den Jahren.
- Die Füllung liegt auf der **untersten Ebene** – eine Änderung der Farbe oder des Rings eines Herzens verdeckt niemals die dahinterliegende Zone.
- **Sich überschneidende Zonen**: Wenn zwei Zonen dieselben Wochen abdecken, wird oben die Farbe der Zone mit dem **späteren Startdatum** angezeigt; beim Überfahren einer solchen Woche listet der Tooltip **alle** sich überschneidenden Zonen (mit ihren Datumsbereichen) auf.
- Das Zonenband ist nur eine visuelle Markierung: Es erstellt keine Notizen oder Ereignisse.

### Wo Zonen gespeichert werden

Zonen werden in den Plugin-Einstellungen gespeichert. Wenn du ein Backup **📤 exportierst**, werden Zonen in `backup.json` unter dem Schlüssel `zones` geschrieben (Farbe als ARGB, wie bei Ereignissen). **📥 Import** ersetzt die Zonen des Vaults durch die Zonen aus dem Backup. Die Android-App ignoriert den Schlüssel `zones`, daher bleibt die Datei kompatibel.

## 📜 Eintrags-Feed

Der Feed ist eine einzige chronologische Liste aller Journaleinträge aus `Life Calendar/Journal/`. Er ist praktisch, um die gesamte Historie auf einmal zu durchsuchen, einen Eintrag nach Text oder Bildern zu finden und ihn zu bearbeiten, ohne Dateien manuell zu öffnen.

### So öffnest du ihn

1. Öffne die Ansicht **Life Calendar**.
2. Klicke auf die Schaltfläche **📜 Feed** in der Symbolleiste.

### Was er kann

- **Gruppierung**: Einträge werden nach Jahr → Monat → Tag gruppiert; jede Tagesüberschrift zeigt das Datum und den Wochentag.
- **Textsuche**: Das Suchfeld filtert Einträge nach Inhalt (Wiki-Links und Bildunterschriften werden einbezogen).
- **Datumsbereichsfilter**: Die Felder **From** / **To** begrenzen den sichtbaren Bereich.
- **Only with images**: Ein Kontrollkästchen behält nur Einträge, die `![[images]]` enthalten.
- **Sortierung**: Der Umschalter ⬇/⬆ wechselt zwischen neueste zuerst und älteste zuerst.
- **Eintragsaktionen** (oben rechts in jeder Karte):
  - **📄** — öffnet die Tagesnotiz (die Datei `DD.MM.YYYY.md`);
  - **▲ / ▼** — verschiebt den Eintrag innerhalb des Tages nach oben/unten (ändert die Reihenfolge der Blöcke in der Tagesdatei);
  - **✏️** — bearbeitet Datum und Text (Wiki-Links und Bilder bleiben erhalten);
  - **🗑** — löscht den Eintrag (mit Bestätigung).

Einträge werden als lebendiges Markdown dargestellt: Wiki-Links sind klickbar und Bilder sind direkt in der Liste sichtbar.

## Einstellungen

- Geburtsdatum
- Lebensspanne (50–120 Jahre)
- Sprache: auto (Obsidian-Sprache) / Russian / English
- Ordner für das Journal, Ereignisdatei, Pfade für die Exportdatei
- Lebenszonen (Hinzufügen / Bearbeiten / Löschen über das Fenster Zones)
- Herzfarben/-ringe zurücksetzen

## Entwicklung

Voraussetzungen: Node.js ≥ 18.

```
npm install
npm run dev     # watch mode
npm run build   # production build -> main.js
```

## Projekt unterstützen

Die App ist kostenlos und werbefrei und wird in meiner Freizeit entwickelt. Du kannst sie unterstützen, indem du:

- ⭐ dem Repository einen Stern gibst;
- deinen Freunden vom Projekt erzählst;
- Fehler und Ideen in den Issues meldest.

**Finanzielle Unterstützung:**

- ☕ **Boosty** — https://boosty.to/pws/donate
- 🍩 **DonationAlerts** — https://www.donationalerts.com/r/photowithoutstudio

**Kryptowährung:**

- USDT (TRC20): `TRcWS42MhyFRGdGSc6LqTH8CdTy6pLUMn6`
- USDT (BEP20): `0x0905134db34d8d54abf5b60a55406821ed7b8de0`
- BTC: `17hDrZL62DBpTjK6xNCGFFG682jN9PiVF1`
- TON: `UQCzoPJlYLHSoFGmRyh_-_ox1nOMCzx3LwG79xPR5pbjs3Aq`

## Kontakte

- **Telegram:** [GraphiCoreOne](https://t.me/GraphiCoreOne) — Fragen, Feedback und Ideen.

## Lizenz

MIT
