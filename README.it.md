# My Life Calendar

🌐 [English](README.md) · [Русский](README.ru.md) · [简体中文](README.zh-CN.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Türkçe](README.tr.md) · [Tiếng Việt](README.vi.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Bahasa Indonesia](README.id.md) · [Nederlands](README.nl.md)

Una vista della vita in settimane per Obsidian: tutta la tua vita come una griglia di celle a forma di cuore (52 colonne = settimane dell'anno, ogni riga = un anno), con un diario integrato, eventi e backup JSON (importazione/esportazione) compatibile con l'app Android **Life Calendar**.

> Basato sull'idea di [Life in Weeks](https://waitbutwhy.com/2014/05/life-weeks.html) di WaitButWhy. Lo stile visivo corrisponde: le settimane vissute sono cuori rossi ♥, le settimane future sono cuori grigi ♡, le settimane del compleanno sono verdi, gli eventi sono cuori del proprio colore e le settimane con voci di diario hanno un puntino giallo.

## Installazione

### Dal catalogo dei plugin della community

1. In Obsidian: **Settings → Community plugins → Browse**.
2. Cerca **My Life Calendar** — il plugin è elencato nel catalogo di Obsidian con questo nome, non solo come Life Calendar — e installalo.
3. Abilita il plugin e disattiva **Restricted mode** se richiesto.

> Installazione manuale (se il plugin non è ancora visibile nel catalogo, ad esempio mentre la candidatura è in fase di revisione):
>
> 1. Scarica l'ultima release o compila dal sorgente (vedi sotto).
> 2. Copia la cartella con `main.js`, `manifest.json`, `styles.css` nel tuo vault:
>    `<YourVault>/.obsidian/plugins/my-life-calendar/`
> 3. In Obsidian: **Settings → Community plugins → Reload plugins** (oppure riavvia Obsidian), poi abilita **My Life Calendar**.

## Primo avvio (onboarding)

Quando abiliti il plugin per la prima volta, ti chiede la **data di nascita** (obbligatoria: la griglia parte da lì). Dopo il salvataggio, il plugin crea le proprie cartelle in modo che non entrino mai in conflitto con le tue altre note:

- `Life Calendar/Journal/` — voci di diario giornaliere, un file al giorno (`DD.MM.YYYY.md`);
- `Life Calendar/Events.md` — eventi nel frontmatter YAML (`date`, `color`, `title`);
- `Life Calendar/backup.json` — file di backup JSON (importazione/esportazione).

Tutti i percorsi sono configurabili nelle impostazioni del plugin.

## Funzionalità

- **Griglia della vita**: cuori per ogni settimana dalla data di nascita per l'intera durata della vita (predefinita 100 anni, configurabile da 50 a 120).
- **Legenda**: data di nascita, oggi, età (anni + settimane), numero di settimane con voci.
- **Tooltip**: passa il cursore su un cuore per vedere le voci della settimana. Per le settimane con voci compare un tooltip interattivo con una tavolozza dei colori (8 colori) e una tavolozza degli anelli (8 colori per gli anelli): fai clic su un campione per ricolorare il cuore, fai clic di nuovo (o sul pulsante ✕) per ripristinare. Le impostazioni vengono salvate e applicate subito.
- **Clic su una settimana**: apre la finestra della settimana con le voci di diario e gli eventi di quella settimana. Ogni voce ha **📄 Open note** per aprire il file del giorno.
- **Piani e bilanci annuali**: fai clic sull'età a sinistra per modificare il piano dell'anno, oppure sull'anno a destra per scriverne il bilancio. Le note sono file Markdown `YYYY-plan.md` e `YYYY-summary.md` in `Life Calendar/Years/`, e un puntino accanto all'etichetta segnala una nota compilata.
- **🗓 Modalità griglia annuale**: il pulsante **🗓 Years** nella barra degli strumenti trasforma la griglia settimanale in una griglia con una cella per anno (10 colonne, 5 sugli schermi stretti) colorata per zone di vita (transizioni di colore diagonali quando le zone cambiano all'interno di un anno), con l'etichetta dell'anno e della zona corrente e puntini indicatori per piani, bilanci, voci di diario ed eventi. **📅 Weeks** riporta alla griglia standard dei cuori. Fai clic su un anno qualsiasi per aprire la sua vista dettagliata: piano e bilancio con pulsanti di modifica, zone di vita, voci di diario (Markdown visualizzato con chip dei tag e un pulsante per aprire la nota del giorno) ed eventi.
- **➕ Aggiungi voce di diario**: data + testo → aggiunge al file del giorno in `Life Calendar/Journal/`.
- **Eventi**: aggiungi / modifica / elimina (data, titolo, colore) tramite la finestra Events o la palette dei comandi. Gli eventi appaiono come cuori colorati sulla griglia.
- **🎨 Zone di vita**: contrassegna periodi della vita (ad esempio scuola, università, carriera) con uno sfondo pastello lungo le settimane che coprono. Si aprono tramite il pulsante **Zones** nella barra degli strumenti o la palette dei comandi: aggiungi un titolo, una data di inizio e una data di fine e scegli un colore pastello. Quando le zone si sovrappongono, viene mostrato il colore della zona più recente; il tooltip elenca tutte le zone sovrapposte. Le zone sono salvate nelle impostazioni e incluse nel backup.
- **📤 Esporta backup**: crea `Life Calendar/backup.json` con tutti i dati del plugin: `version`, `birthDate`, `lifespanYears`, `entries`, `events` (l'esatto formato JSON importato dal BackupManager dell'app Android), più chiavi aggiuntive ignorate dall'app Android (`ignoreUnknownKeys`): `zones`, `yearNotes` (piani e bilanci annuali), `custom` (colori e anelli per settimana) e `settings` (cartelle, percorsi dei file di eventi/esportazione, lingua). Importa il file nell'app Android (Profile → backup) o in un altro vault Obsidian.
- **📥 Importa backup**: ripristina il backup come istantanea completa del vault di origine: data di nascita e durata della vita, impostazioni (cartelle, percorsi dei file, lingua), voci di diario, eventi, piani e bilanci annuali, zone e colori/anelli delle settimane vengono tutti riprodotti dal file; i giorni di diario, gli eventi, le note annuali, le zone e gli stili personalizzati delle settimane esistenti vengono sostituiti. I backup più vecchi privi delle nuove chiavi aggiuntive (`zones`, `yearNotes`, `custom`, `settings`) sono comunque supportati: quelle sezioni restano invariate, mentre voci, eventi e data di nascita/durata della vita vengono ripristinati. Usalo per spostare il calendario su un nuovo account Obsidian o per ripristinare da un'esportazione Android.
- **📜 Feed**: l'intero diario in un'unica lista — il pulsante **Feed** della barra degli strumenti apre una finestra con tutte le voci raggruppate per anno, mese e giorno. Ricerca testuale, filtro per intervallo di date, filtro "solo con immagini", attivazione/disattivazione dell'ordinamento (prima i più recenti / prima i più vecchi), più apertura della nota del giorno (**📄**), modifica, eliminazione e riordino delle voci direttamente dalla lista.
- **Comandi** (palette dei comandi):
  - `My Life Calendar: Open Life Calendar`
  - `My Life Calendar: Add entry to journal`
  - `My Life Calendar: Events (add / edit / delete)`
  - `My Life Calendar: Zones (add / edit / delete)`
  - `My Life Calendar: Export backup (JSON)`
  - `My Life Calendar: Import from backup (JSON)`

## Zone di vita (periodi della vita)

Le zone di vita ti permettono di contrassegnare periodi della vita — scuola, università, lavoro, matrimonio, ecc. — con una fascia pastello continua lungo le settimane che coprono, così vedi a colpo d'occhio a quale fase della vita apparteneva ogni settimana.

### Come creare una zona

1. Apri la vista **Life Calendar**.
2. Fai clic sul pulsante **🎨 Zones** nella barra degli strumenti oppure esegui il comando `My Life Calendar: Zones (add / edit / delete)`.
3. Nella finestra **Zones** fai clic su **➕** (Add).
4. Compila il modulo:
   - **Name** — ad esempio "University" (obbligatorio);
   - **Start date** — il giorno in cui è iniziato il periodo;
   - **End date** — il giorno in cui è terminato il periodo (non deve essere anteriore all'inizio);
   - **Color** — scegli uno degli 8 colori pastello dalla tavolozza.
5. Fai clic su **Save**. La zona viene dipinta sulla griglia come una fascia piena che inizia dalla settimana contenente la data di inizio e termina alla settimana contenente la data di fine.

### Modifica ed eliminazione

- **Edit**: apri la finestra Zones e fai clic sulla riga della zona — si apre il modulo di modifica con gli stessi campi.
- **Delete**: nella finestra Zones fai clic su **🗑** accanto alla zona.

### Come appare

- La fascia è un **riempimento continuo** dietro i cuori: nessuno spazio vuoto tra le celle dei cuori né tra gli anni.
- Il riempimento si trova sul **livello più basso**: cambiare il colore o l'anello di un cuore non nasconde mai la zona sottostante.
- **Zone sovrapposte**: quando due zone coprono le stesse settimane, viene mostrato in primo piano il colore della zona con la **data di inizio più recente**; passando il cursore su una settimana di questo tipo, il tooltip elenca **tutte** le zone sovrapposte (con i rispettivi intervalli di date).
- La fascia della zona è solo un indicatore visivo: non crea note né eventi.

### Dove sono salvate le zone

Le zone sono salvate nelle impostazioni del plugin. Quando **📤 esporti** un backup, le zone vengono scritte in `backup.json` sotto la chiave `zones` (colore in ARGB, come per gli eventi). **📥 Import** sostituisce le zone del vault con quelle del backup. L'app Android ignora la chiave `zones`, quindi il file resta compatibile.

## 📜 Feed delle voci

Il Feed è un'unica lista cronologica di tutte le voci di diario da `Life Calendar/Journal/`. È comodo per sfogliare l'intera cronologia in una volta, trovare una voce per testo o immagini e modificarla senza aprire manualmente i file.

### Come aprirlo

1. Apri la vista **Life Calendar**.
2. Fai clic sul pulsante **📜 Feed** nella barra degli strumenti.

### Cosa può fare

- **Raggruppamento**: le voci sono raggruppate per anno → mese → giorno; l'intestazione di ogni giorno mostra la data e il giorno della settimana.
- **Ricerca testuale**: il campo di ricerca filtra le voci per contenuto (sono inclusi i wiki link e le didascalie delle immagini).
- **Filtro per intervallo di date**: i campi **From** / **To** limitano l'intervallo visibile.
- **Solo con immagini**: una casella di controllo mantiene solo le voci contenenti `![[images]]`.
- **Ordinamento**: l'interruttore ⬇/⬆ alterna tra prima i più recenti e prima i più vecchi.
- **Azioni sulle voci** (in alto a destra in ogni scheda):
  - **📄** — apre la nota del giorno (il file `DD.MM.YYYY.md`);
  - **▲ / ▼** — sposta la voce su/giù all'interno del giorno (riordina i blocchi nel file del giorno);
  - **✏️** — modifica la data e il testo (wiki link e immagini vengono preservati);
  - **🗑** — elimina la voce (con conferma).

Le voci sono visualizzate come Markdown attivo: i wiki link sono cliccabili e le immagini sono visibili direttamente nella lista.

## Impostazioni

- Data di nascita
- Durata della vita (50–120 anni)
- Lingua: automatica (lingua di Obsidian) / russo / inglese
- Cartella del diario, file degli eventi, percorsi del file di esportazione
- Zone di vita (aggiungi / modifica / elimina tramite la finestra Zones)
- Reimposta colori/anelli dei cuori

## Sviluppo

Requisiti: Node.js ≥ 18.

```
npm install
npm run dev     # watch mode
npm run build   # production build -> main.js
```

## Supporta il progetto

L'app è gratuita e senza pubblicità, sviluppata nel mio tempo libero. Puoi supportarla:

- ⭐ mettendo una stella al repository;
- parlando del progetto ai tuoi amici;
- segnalando bug e idee nelle Issues.

**Supporto finanziario:**

- ☕ **Boosty** — https://boosty.to/pws/donate
- 🍩 **DonationAlerts** — https://www.donationalerts.com/r/photowithoutstudio

**Criptovaluta:**

- USDT (TRC20): `TRcWS42MhyFRGdGSc6LqTH8CdTy6pLUMn6`
- USDT (BEP20): `0x0905134db34d8d54abf5b60a55406821ed7b8de0`
- BTC: `17hDrZL62DBpTjK6xNCGFFG682jN9PiVF1`
- TON: `UQCzoPJlYLHSoFGmRyh_-_ox1nOMCzx3LwG79xPR5pbjs3Aq`

## Contatti

- **Telegram:** [GraphiCoreOne](https://t.me/GraphiCoreOne) — domande, feedback e idee.

## Licenza

MIT
