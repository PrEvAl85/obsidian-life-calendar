# My Life Calendar

🌐 [English](README.md) · [Русский](README.ru.md) · [简体中文](README.zh-CN.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Türkçe](README.tr.md) · [Tiếng Việt](README.vi.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Bahasa Indonesia](README.id.md) · [Nederlands](README.nl.md)

# Mijn Levenkalender

## Installatie

### Uit de community-plug-incatalogus

1. In Obsidian: **Instellingen → Community-plugins → Bladeren**.
2. Zoek **My Life Calendar** — in de plugin-catalog staat deze plugin precies onder deze naam, niet alleen Life Calendar — en installeer het.
3. Schakel de plugin in en schakel indien nodig **Beperkte modus** uit.

> Handmatige installatie (als de plugin nog niet zichtbaar is in de catalogus — bijvoorbeeld tijdens de beoordeling):
>
> 1. Download de laatste release of bouw van de bron (zie hieronder).
> 2. Kopieer de map met `main.js`, `manifest.json`, `styles.css` naar je vault:
>    `<JouwVault>/.obsidian/plugins/my-life-calendar/`
> 3. In Obsidian: **Instellingen → Community-plugins → Plugins bijwerken** (of herstart Obsidian), daarna schakel **My Life Calendar** in.

### Eerste start (onboarding)

Na inschakelen van de plugin vraagt hij om **geboortedatum** (vereist — vanaf hier begint het rooster). Na opslaan maakt de plugin zijn eigen mappen, zodat ze nooit conflict raken met je andere notities:

- `Life Calendar/Dagboek/` — dagelijkse entries, dagbestand (`DD.MM.YYYY.md`);
- `Life Calendar/Evenementen.md` — evenementen in YAML-frontmatter (`datum`, `kleur`, `titel`);
- `Life Calendar/backup.json` — JSON-backup-bestand (import/export).

Alle paden zijn configurerbaar in de plugin-instellingen.

#### Mogelijkheden

- **Levensrooster**: harten voor elke week vanaf je geboortedatum voor je hele levensduur (default 100 years, configurerbaar 50–120).
- **Legenda**: geboortedatum, vandaag, leeftijd (jaren + weken), aantal weken met entries.
- **Toolips**: over een hart hoveren om de weeknotitie te zien. Voor weken met entries verschijnt een interactieve tooltip met kleurenpalet (8 kleuren) en ringenpalet (8 kleuren) — klik op het kleurswatcher om de hartsleur te veranderen, klik opnieuw (of de ✕-knop) om te resetten. Instellingen worden onmiddellijk toegepast.
- **Klik op een hart**: opent het weekscherm met die week's journal-entries en evenementen. Elke entry heeft een **📄 Open notitie**-knop om het dagbestand te openen.
- **Plannen en jaarresultaten**: klik op de leeftijd links om het jaarplannen-notitie te openen, of klik op het jaar rechts om de jaarresultaten-notitie te openen. Notities worden opgeslagen als Markdown-bestanden `YYYY-plan.md` en `YYYY-resultaten.md` in `Life Calendar/Jaren/`, en een vinkje naast de naam markeert een gevulde notitie.
- **📤 Export backup**: Maakt `Life Calendar/backup.json` aan met alle plugingegevens: `version`, `birthDate`, `lifespanYears`, `entries`, `events` (het exacte JSON-formaat dat de Android-app BackupManager importeert), plus extra sleutels die de Android-app negeert (`ignoreUnknownKeys`): `zones`, `yearNotes` (jaarplannen en -resultaten), `custom` (per-week kleuren en ringen) en `settings` (mappen, evenement/export bestandspaden, taal). Importeer het bestand in de Android-app (Profiel → backup) of in een andere Obsidian-vault.
- **📥 Import backup**: Herstelt de backup als volledige kopie van de bron-vault — geboortedatum en levensduur, instellingen (mappen, bestandspaden, taal), journaal-entry's, evenementen, jaarplannen en -resultaten, zones en weekkleuren/ringen worden alle gereproduceerd uit het bestand; bestaande dagboek-entry's, evenementen, jaarnotities en weekkleuren/ringen worden vervangen door gegevens uit het bestand. Oudere backups zonder de nieuwe extra sleutels (`zones`, `yearNotes`, `custom`, `settings`) worden nog steeds ondersteund: deze secties worden dan niet overschreven, terwijl journaal-entry's, evenementen en geboortedatum/levensduur worden hersteld. Handig bij verplaatsen van je kalender naar een nieuwe Obsidian-account of herstel vanuit een Android-export.

### Levenzones (life periods)

Levenzones laten je levensfasen markeren — school, universiteit, werk, huwelijk enzovoorts — met een continuous pastel achtergrondstreep over de weken die ze dekken, zodat je direct kunt zien welke levensfase bij welke week hoort.

#### Hoe een zone te maken

1. Open de **Levenkalender** weergave.
2. Klik op de **🎨 Zonen**-knop in de werkbalk of open het commando `My Life Calendar: Zones (toevoegen / bewerken / verwijderen)`.
3. In het venster "Zones" op je op **➕** (Toevoegen).
4. Vul het formulier in:
   - **Naam** — bijvoorbeeld, "Universiteit" (verplicht);
   - **Startdatum** — de dag waarop het tijdperk begon;
   - **Einddatum** — de dag waarop het tijdperk eindigde (moet niet eerder zijn dan de startdatum);
   - **Kleur** — kies één van de 8 pastelkleuren van de palet.
5. Klik op **Opslaan**. De zone wordt geschilderd als een achtergrondstreep op het rooster: van het hart dat de startdatum bevat, tot het hart met de einddatum.

#### Bewerken en verwijderen

- **Bewerken**: open het venster "Zones" en klik op de regel met de zone — opent het formulier met dezelfde velden.
- **Verwijderen**: in het venster "Zones" klik op **🗑** naast de zone.

### Hoe het eruitziet

- Streep — **volledige achtergrond** achter de harten: zonder gaten tussen de cellen en tussen de jaren.
- De achtergrond ligt op de **onderste laag** — verandering van kleur of highlighting van een hart verborgt de zone eronder nooit.
- **Levenzones die overlapten**: als twee zonen dezelfde wekken dekken, toont de bovenste de kleur van de zone met de latere startdatum; bij hover over een dergelijke week in de tooltip worden alle overlappende zones (met hun datumbereiken) vermeld.
- Zone-streep — alleen een **visuele aanduiding**: het creëert geen notities of evenementen.

### Waar zones worden opgeslagen

Zones worden opgeslagen in de plugin-instellingen. Bij **export van backup** worden zones opgeslagen in `backup.json` in de sleutel `zones` (kleur als ARGB, net als evenementen). **Import** vervangt de zones in de vault met de zones uit het backup-bestand. De Android-app negeert de sleutel `zones`, dus het bestand blijft compatibel.

### 📜 Feed (Feed)

De Feed is een chronologische lijst van alle dagboek-entry's van `Life Calendar/Dagboek/`. Handig om de hele geschiedenis één keer te bekijken, een entry te vinden op basis van tekst of afbeeldingen, en deze te bewerken zonder de bestanden manueel open te hoeven klappen.

#### Hoe te openen

1. Open de **Levenkalender** weergave.
2. Klik op de **📜 Feed**-knop in de werkbalk.

#### Wat het kan

- **Groepeer**: entries worden gegroepeerd naar jaar → maand → dag; elke dag-header toont de datum en dag van de week.
- **Tekstzoektocht**: het zoekveld filtert entries op inhoud (wiki-links en afbeelding-ondertekeningen zijn meegeteld).
- **Datumfilter**: de velden 'Van' / 'Tot' beperken het zichtbare bereik.
- **Alleen met afbeeldingen**: een keuzevak houdt alleen entries die `![[afbeelding]]` bevatten.
- **Sortering**: de ⬇/⬆-schakelaar schakelt tussen nieuwste eerst en oudste eerst.
- **Acties met entries** (rechthoek bovenkant elke kaart):
  - **�4** — open dagnotitie (bestand `DD.MM.YYYY.md`);
  - **▲ / ▼** — verplaats entry omhoog/omlaag binnen de dag (verandert de volgorde van blokken in het dagbestand);
  - **✏️** — edit de datum en tekst (wiki-links en afbeeldingen worden behouden);
  - **🗑** — verwijder entry (met bevestiging).

Entries worden gerenderd als levend Markdown: wiki-links zijn klikbaar en afbeeldingen zijn zichtbaar direct in de lijst.

### Instellingen

- Geboortedatum
- Levensduur (50–120 jaar)
- Taal: auto (taal Obsidian) / Russisch / Engels
- Dagboek-map, evenementen-bestand, export-bestandpaden
- Levenzones (toevoegen / bewerken / verwijderen via het venster "Zones")
- Kleuren/ringen resetten

### Ontwikkeling

Vereisten: Node.js ≥ 18.

```bash
npm install
npm run dev     # watch mode
npm run build   # production build -> main.js
```

### Project ondersteunen

De applicatie is gratis en zonder reclame, wordt ontwikkeld in mijn vrije tijd. Je kunt het ondersteunen door:

- ⭐ de repository te sterren;
- vertel er over je vrienden;
- meld bugs en ideeën in Issues.

**Financiële steun:**

- ☕ **Boosty** — https://boosty.to/pws/donate
- 🍩 **DonationAlerts** — https://www.donationalerts.com/r/photowithoutstudio

**Cryptovaluta:**

- USDT (TRC20): `TRcWS42MhyFRGdGSc6LqTH8CdTy6pLUMn6`
- USDT (BEP20): `0x0905134db34d8d54abf5b60a55406821ed7b8de0`
- BTC: `17hDrZL62DBpTjK6xNCGFFG682jN9PiVF1`
- TON: `UQCzoPJlYLHSoFGmRyh_-_ox1nOMCzx3LwG79xPR5pbjs3Aq`

### Contact

- **Telegram:** [GraphiCoreOne](https://t.me/GraphiCoreOne) — vragen, suggesties en opmerkingen.

### Licentie

MIT
