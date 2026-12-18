# My Life Calendar

🌐 [English](README.md) · [Русский](README.ru.md) · [简体中文](README.zh-CN.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Türkçe](README.tr.md) · [Tiếng Việt](README.vi.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Bahasa Indonesia](README.id.md) · [Nederlands](README.nl.md)

A life-in-weeks view for Obsidian: your whole life as a grid of heart-shaped cells (52 columns = weeks of the year, each row = one year), with a built-in journal, events, and JSON backup (import/export) compatible with the **Life Calendar** Android app.

> Based on the idea of [Life in Weeks](https://waitbutwhy.com/2014/05/life-weeks.html) from WaitButWhy. Visual style matches: lived weeks are red hearts ♥, future weeks are grey ♡, birthday weeks are green, events are hearts in their own color, and weeks that have journal entries get a yellow dot.

## Installation

### From the Community plugins catalog

1. In Obsidian: **Settings → Community plugins → Browse**.
2. Search for **My Life Calendar** — the plugin is listed in the Obsidian catalog under this name, not just Life Calendar — and install it.
3. Enable the plugin and turn off **Restricted mode** if prompted.

> Manual installation (if the plugin is not yet visible in the catalog — e.g. while the submission is in review):
>
> 1. Download the latest release or build from source (see below).
> 2. Copy the folder with `main.js`, `manifest.json`, `styles.css` into your vault:
>    `<YourVault>/.obsidian/plugins/my-life-calendar/`
> 3. In Obsidian: **Settings → Community plugins → Reload plugins** (or restart Obsidian), then enable **My Life Calendar**.

## First launch (onboarding)

When you enable the plugin for the first time, it asks for your **date of birth** (required — the grid starts from it). After saving, the plugin creates its own folders so they never conflict with your other notes:

- `Life Calendar/Journal/` — daily journal entries, one file per day (`DD.MM.YYYY.md`);
- `Life Calendar/Events.md` — events in YAML-frontmatter (`date`, `color`, `title`);
- `Life Calendar/backup.json` — JSON backup file (import/export).

All paths are configurable in the plugin settings.

## Features

- **Life grid**: hearts for every week from your birth date for the whole lifespan (default 100 years, configurable 50–120).
- **Legend**: birth date, today, age (years + weeks), number of weeks with entries.
- **Tooltips**: hover a heart to see the week's entries. For weeks with entries an interactive tooltip appears with a color palette (8 colors) and ring palette (8 ring colors) — click a swatch to recolor the heart, click again (or the ✕ button) to reset. Settings persist and apply on the fly.
- **Click a week**: opens the week window with that week's journal entries and events. Each entry has **📄 Open note** to open the day's file.
- **Year plans and results**: click the age on the left to edit the year's plan, or the year on the right to write its results. Notes are Markdown files `YYYY-plan.md` and `YYYY-summary.md` in `Life Calendar/Years/`, and a dot next to the label marks a filled note.
- **🗓 Year grid mode**: the **🗓 Years** button in the toolbar switches the week grid to a one-cell-per-year grid (10 columns, 5 on narrow screens) colored by life zones (diagonal color transitions when zones change within a year), with the year and current zone label plus marker dots for plans, results, journal entries and events. **📅 Weeks** switches back to the standard heart grid. Click any year to open its detailed view: plan and results with edit buttons, life zones, journal entries (rendered Markdown with tag chips and an open-day-note button) and events.
- **➕ Add journal entry**: date + text → appends to the day's file in `Life Calendar/Journal/`.
- **Events**: add / edit / delete (date, title, color) via the Events window or the command palette. Events show as colored hearts on the grid.
- **🎨 Life zones**: mark periods of life (e.g. school, university, career) with a pastel background across the weeks they cover. Open via the **Zones** button in the toolbar or the command palette: add a title, start and end dates, and pick a pastel color. When zones overlap, the more recent zone's color is shown; the tooltip lists all overlapping zones. Zones are stored in settings and included in the backup.
- **📤 Export backup**: builds `Life Calendar/backup.json` with all plugin data: `version`, `birthDate`, `lifespanYears`, `entries`, `events` (the exact JSON format the Android app's BackupManager imports), plus extra keys the Android app ignores (`ignoreUnknownKeys`): `zones`, `yearNotes` (year plans and results), `custom` (per-week colors and rings) and `settings` (folders, events/export file paths, language). Import the file into the Android app (Profile → backup) or into another Obsidian vault.
⚠️ **Важно:** при бэкапе изображения не включаются в архив. Необходимо вручную скопировать файлы изображений из папки `Life Calendar/Journal` в папку `attachment` на новом vault, иначе они не отобразятся.
- **📥 Import backup**: restores the backup as a full snapshot of the source vault — birth date and lifespan, settings (folders, file paths, language), journal entries, events, year plans and results, zones and week colors/rings are all reproduced from the file; existing journal days, events, year notes, zones and custom week styles are replaced. Older backups without the newer extra keys (`zones`, `yearNotes`, `custom`, `settings`) are still supported: those sections are left untouched, while entries, events and birth date/lifespan are restored. Use it to move your calendar to a new Obsidian account or restore from an Android export.
- **📜 Feed**: the whole journal in one list — the **Feed** toolbar button opens a window with all entries grouped by year, month, and day. Text search, date range filter, "only with images" filter, sort toggle (newest first / oldest first), plus opening the day's note (**📄**), editing, deleting, and reordering entries right from the list.
- **Commands** (Command palette):
  - `My Life Calendar: Open Life Calendar`
  - `My Life Calendar: Add entry to journal`
  - `My Life Calendar: Events (add / edit / delete)`
  - `My Life Calendar: Zones (add / edit / delete)`
  - `My Life Calendar: Export backup (JSON)`
  - `My Life Calendar: Import from backup (JSON)`

## Life Zones (life periods)

Life Zones let you mark periods of life — school, university, work, marriage, etc. — with a continuous pastel band across the weeks they cover, so you can see at a glance which stage of life every week belonged to.

### How to create a zone

1. Open the **Life Calendar** view.
2. Click the **🎨 Zones** button in the toolbar, or run the command `My Life Calendar: Zones (add / edit / delete)`.
3. In the **Zones** window click **➕** (Add).
4. Fill in the form:
   - **Name** — e.g. "University" (required);
   - **Start date** — the day the period began;
   - **End date** — the day the period ended (must not be earlier than the start);
   - **Color** — pick one of the 8 pastel colors from the palette.
5. Click **Save**. The zone is painted on the grid as a solid band that starts at the week containing the start date and ends at the week containing the end date.

### Editing and deleting

- **Edit**: open the Zones window and click the zone row — the edit form opens with the same fields.
- **Delete**: in the Zones window click **🗑** next to the zone.

### How it looks

- The band is a **continuous fill** behind the hearts: no gaps between heart cells or between years.
- The fill is on the **lowest layer** — changing a heart's color or ring never hides the zone behind it.
- **Overlapping zones**: when two zones cover the same weeks, the color of the zone with the **later start date** is shown on top; hovering such a week lists **all** overlapping zones in the tooltip (with their date ranges).
- The zone band is only a visual marker: it does not create notes or events.

### Where zones are stored

Zones are saved in the plugin settings. When you **📤 export** a backup, zones are written to `backup.json` under the `zones` key (color as ARGB, like events). **📥 Import** replaces the vault's zones with the zones from the backup. The Android app ignores the `zones` key, so the file stays compatible.

## 📜 Entry Feed

The Feed is a single chronological list of all journal entries from `Life Calendar/Journal/`. It's handy for browsing the whole history at once, finding an entry by text or images, and editing it without opening files manually.

### How to open

1. Open the **Life Calendar** view.
2. Click the **📜 Feed** button in the toolbar.

### What it can do

- **Grouping**: entries are grouped by year → month → day; each day header shows the date and weekday.
- **Text search**: the search field filters entries by content (wiki links and image captions are included).
- **Date range filter**: the **From** / **To** fields limit the visible range.
- **Only with images**: a checkbox keeps only entries containing `![[images]]`.
- **Sorting**: the ⬇/⬆ toggle switches between newest first and oldest first.
- **Entry actions** (top-right of each card):
  - **📄** — open the day's note (the `DD.MM.YYYY.md` file);
  - **▲ / ▼** — move the entry up/down within the day (reorders blocks in the day file);
  - **✏️** — edit the date and text (wiki links and images are preserved);
  - **🗑** — delete the entry (with confirmation).

Entries are rendered as live Markdown: wiki links are clickable and images are visible right in the list.

## Settings

- Birth date
- Lifespan (50–120 years)
- Language: auto (Obsidian language) / Russian / English
- Journal folder, events file, export file paths
- Life zones (add / edit / delete via the Zones window)
- Reset heart colors/rings

## Development

Requirements: Node.js ≥ 18.

```
npm install
npm run dev     # watch mode
npm run build   # production build -> main.js
```

## Support the Project

The app is free and without ads, developed in my free time. You can support it by:

- ⭐ starring the repository;
- telling your friends about the project;
- reporting bugs and ideas in Issues.

**Financial support:**

- ☕ **Boosty** — https://boosty.to/pws/donate
- 🍩 **DonationAlerts** — https://www.donationalerts.com/r/photowithoutstudio

**Cryptocurrency:**

- USDT (TRC20): `TRcWS42MhyFRGdGSc6LqTH8CdTy6pLUMn6`
- USDT (BEP20): `0x0905134db34d8d54abf5b60a55406821ed7b8de0`
- BTC: `17hDrZL62DBpTjK6xNCGFFG682jN9PiVF1`
- TON: `UQCzoPJlYLHSoFGmRyh_-_ox1nOMCzx3LwG79xPR5pbjs3Aq`

## Contacts

- **Telegram:** [GraphiCoreOne](https://t.me/GraphiCoreOne) — questions, feedback and ideas.

## License

MIT
