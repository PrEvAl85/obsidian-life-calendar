import type { App } from "obsidian";
import {
  BackupData,
  BackupSettings,
  BackupYearNote,
  BackupZone,
  LIFESPAN_MAX,
  LIFESPAN_MIN,
  LifeCalendarSettings,
  LifeEvent,
  WeekStyle,
} from "./types";
import { isValidKey } from "./date";
import type { JournalStore } from "./journal";
import type { EventsStore } from "./events";
import type { YearNotesStore } from "./services/YearNotesStore";

/** Ошибка неверного формата файла резервной копии. */
export class InvalidBackupError extends Error {}

export interface ImportResult {
  entriesRestored: number;
  entriesSkipped: number;
  eventsRestored: number;
  eventsSkipped: number;
  notesRestored: number;
  zonesRestored: number;
  metaApplied: boolean;
}

/**
 * Импорт резервной копии (формат приложения Life Calendar — BackupManager).
 * Файл, созданный кнопкой «Экспорт», можно импортировать и в Android,
 * и в другой vault Obsidian.
 */
export class ImportManager {
  constructor(
    private app: App,
    private getSettings: () => LifeCalendarSettings,
    private saveSettings: () => Promise<void>,
    private journal: JournalStore,
    private events: EventsStore,
    private yearNotes: YearNotesStore,
    private applyLanguage: () => void,
  ) {}

  /**
   * Разбор и валидация JSON-файла резервной копии.
   * @throws InvalidBackupError при неверном формате.
   */
  parse(json: string): BackupData {
    let obj: unknown;
    try {
      obj = JSON.parse(json);
    } catch {
      throw new InvalidBackupError();
    }
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) throw new InvalidBackupError();
    const d = obj as Record<string, unknown>;
    if (!Array.isArray(d.entries) || !Array.isArray(d.events)) throw new InvalidBackupError();

    const data: BackupData = {
      version: 1,
      birthDate: typeof d.birthDate === "string" ? d.birthDate.trim() : "",
      entries: d.entries as BackupData["entries"],
      events: d.events as BackupData["events"],
    };
    if (typeof d.lifespanYears === "number" && Number.isFinite(d.lifespanYears)) {
      data.lifespanYears = d.lifespanYears;
    }
    if (Array.isArray(d.zones)) {
      data.zones = d.zones
        .map((z): BackupZone | null => {
          if (!z || typeof z !== "object") return null;
          const o = z as Partial<BackupZone>;
          const title = typeof o.title === "string" ? o.title.trim() : "";
          const start = o.start;
          const end = o.end;
          if (!title || typeof start !== "string" || typeof end !== "string") return null;
          if (!isValidKey(start) || !isValidKey(end) || end < start) return null;
          return {
            title,
            start,
            end,
            color:
              typeof o.color === "number" && Number.isFinite(o.color) ? o.color : 0xfff5c2,
          };
        })
        .filter((z): z is BackupZone => z !== null);
    }
    if (Array.isArray(d.yearNotes)) {
      const notes = new Map<string, BackupYearNote>();
      for (const item of d.yearNotes) {
        if (!item || typeof item !== "object") continue;
        const o = item as Record<string, unknown>;
        const year = typeof o.year === "number" ? o.year : NaN;
        const kind = o.kind;
        const text = typeof o.text === "string" ? o.text.replace(/\r\n/g, "\n").trim() : "";
        if (!Number.isInteger(year) || year < 1000 || year > 9999) continue;
        if (kind !== "plan" && kind !== "summary") continue;
        if (!text) continue;
        notes.set(year + "-" + kind, { year, kind, text });
      }
      data.yearNotes = [...notes.values()];
    }
    if (d.custom && typeof d.custom === "object" && !Array.isArray(d.custom)) {
      const custom: Record<string, WeekStyle> = {};
      for (const [key, raw] of Object.entries(d.custom as Record<string, unknown>)) {
        if (!isValidKey(key) || !raw || typeof raw !== "object" || Array.isArray(raw)) continue;
        const style = raw as Record<string, unknown>;
        const copy: WeekStyle = {};
        if (typeof style.color === "string" && style.color.trim()) copy.color = style.color.trim();
        if (typeof style.ring === "string" && style.ring.trim()) copy.ring = style.ring.trim();
        if (copy.color || copy.ring) custom[key] = copy;
      }
      data.custom = custom;
    }
    if (d.settings && typeof d.settings === "object" && !Array.isArray(d.settings)) {
      data.settings = parseBackupSettings(d.settings as Record<string, unknown>);
    }
    return data;
  }

  /**
   * Восстановление данных из резервной копии: дата рождения, срок жизни и
   * настройки применяются из файла, дневник и события заменяются содержимым
   * бэкапа, планы/итоги года, цвета недель и зоны — если они есть в файле.
   */
  async importBackup(data: BackupData): Promise<ImportResult> {
    const s = this.getSettings();

    let metaApplied = false;
    if (isValidKey(data.birthDate)) {
      s.birthDate = data.birthDate;
      metaApplied = true;
    }
    if (typeof data.lifespanYears === "number" && Number.isFinite(data.lifespanYears)) {
      s.lifespanYears = Math.min(LIFESPAN_MAX, Math.max(LIFESPAN_MIN, Math.round(data.lifespanYears)));
      metaApplied = true;
    }

    const st = data.settings;
    if (st) {
      if (st.journalFolder !== undefined) s.journalFolder = st.journalFolder;
      if (st.yearNotesFolder !== undefined) s.yearNotesFolder = st.yearNotesFolder;
      if (st.eventsFile !== undefined) s.eventsFile = st.eventsFile;
      if (st.exportFile !== undefined) s.exportFile = st.exportFile;
      if (st.language !== undefined) s.language = st.language;
    }
    if (data.custom !== undefined) s.custom = data.custom;

    let zonesRestored = 0;
    if (data.zones !== undefined) {
      const stamp = Date.now().toString(36);
      s.zones = data.zones.map((z, i) => ({
        id: "z" + stamp + i.toString(36),
        title: z.title,
        start: z.start,
        end: z.end,
        color: argbToHex(z.color),
      }));
      zonesRestored = s.zones.length;
    }

    if (metaApplied || st || data.custom !== undefined || data.zones !== undefined) {
      await this.saveSettings();
    }
    this.applyLanguage();

    const entries = await this.journal.replaceAll(data.entries);

    const evs: LifeEvent[] = [];
    let eventsSkipped = 0;
    for (const b of data.events) {
      const date = b?.date;
      const title = typeof b?.title === "string" ? b.title.trim() : "";
      if (typeof date !== "string" || !isValidKey(date) || !title) {
        eventsSkipped++;
        continue;
      }
      evs.push({ date, title, color: normalizeColor(b?.color) });
    }
    evs.sort((a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title));
    await this.events.write(evs);

    let notesRestored = 0;
    if (data.yearNotes !== undefined) {
      const res = await this.yearNotes.replaceAll(data.yearNotes);
      notesRestored = res.restored;
    }

    return {
      entriesRestored: entries.restored,
      entriesSkipped: entries.skipped,
      eventsRestored: evs.length,
      eventsSkipped,
      notesRestored,
      zonesRestored,
      metaApplied,
    };
  }
}

function parseBackupSettings(raw: Record<string, unknown>): BackupSettings {
  const out: BackupSettings = {};
  const journalFolder = readPath(raw.journalFolder);
  if (journalFolder) out.journalFolder = journalFolder;
  const yearNotesFolder = readPath(raw.yearNotesFolder);
  if (yearNotesFolder) out.yearNotesFolder = yearNotesFolder;
  const eventsFile = readPath(raw.eventsFile);
  if (eventsFile) out.eventsFile = eventsFile;
  const exportFile = readPath(raw.exportFile);
  if (exportFile) out.exportFile = exportFile;
  const language = raw.language;
  if (language === "" || language === "ru" || language === "en") out.language = language;
  return out;
}

function readPath(v: unknown): string | undefined {
  return typeof v === "string" && v.trim() ? v.trim() : undefined;
}

/** 0xFFrrggbb (ARGB Long, как хранит Android) -> "#rrggbb". */
export function argbToHex(color: number): string {
  if (!Number.isFinite(color)) return "#d22";
  return "#" + ((color & 0xffffff) >>> 0).toString(16).padStart(6, "0");
}

function normalizeColor(c: unknown): string {
  if (typeof c === "number") return argbToHex(c);
  if (typeof c === "string") {
    let h = c.trim().replace(/^#/, "");
    if (/^[0-9a-fA-F]{3}$/.test(h)) h = h.split("").map((x) => x + x).join("");
    if (/^[0-9a-fA-F]{6}$/.test(h)) return "#" + h.toLowerCase();
    if (/^[0-9a-fA-F]{8}$/.test(h)) return "#" + h.slice(0, 6).toLowerCase();
  }
  return "#d22";
}
