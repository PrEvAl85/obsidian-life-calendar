import { App, TFile } from "obsidian";
import {
  BackupData, BackupYearNote, JournalEntry, LifeCalendarSettings, LifeEvent, WeekStyle, YearNotes,
} from "./types";

/** Экспорт в формат приложения Life Calendar (Android) — BackupManager. */
export class ExportManager {
  constructor(
    private app: App,
    private getSettings: () => LifeCalendarSettings,
  ) {}

  /**
   * @param entries записи дневника
   * @param events события
   * @param yearNotes планы и итоги года
   * @returns строка JSON в формате BackupData
   */
  buildJson(
    entries: JournalEntry[],
    events: LifeEvent[],
    yearNotes: Map<number, YearNotes> = new Map(),
  ): string {
    const s = this.getSettings();
    const notes: BackupYearNote[] = [];
    const sortedYears = [...yearNotes.entries()].sort((a, b) => a[0] - b[0]);
    for (const [year, note] of sortedYears) {
      if (note.plan.trim()) notes.push({ year, kind: "plan", text: note.plan });
      if (note.summary.trim()) notes.push({ year, kind: "summary", text: note.summary });
    }
    const custom: Record<string, WeekStyle> = {};
    for (const [key, style] of Object.entries(s.custom)) {
      const copy: WeekStyle = {};
      if (style.color) copy.color = style.color;
      if (style.ring) copy.ring = style.ring;
      if (copy.color || copy.ring) custom[key] = copy;
    }
    const data: BackupData = {
      version: 1,
      birthDate: s.birthDate,
      lifespanYears: s.lifespanYears,
      entries: entries.map((e) => ({ date: e.date, text: e.rawText || e.text })),
      events: events.map((e) => ({ date: e.date, title: e.title, color: argb(e.color) })),
      zones: s.zones.map((z) => ({ title: z.title, start: z.start, end: z.end, color: argb(z.color) })),
      yearNotes: notes,
      custom,
      settings: {
        journalFolder: s.journalFolder,
        yearNotesFolder: s.yearNotesFolder,
        eventsFile: s.eventsFile,
        exportFile: s.exportFile,
        language: s.language,
      },
    };
    return JSON.stringify(data, null, 2) + "\n";
  }

  async writeBackup(json: string): Promise<string> {
    const path = this.getSettings().exportFile;
    const file = this.app.vault.getAbstractFileByPath(path) as TFile | null;
    if (file) {
      await this.app.vault.modify(file, json);
      return path;
    }
    const dir = path.replace(/[^/]+$/, "").replace(/\/$/, "");
    if (dir && !this.app.vault.getAbstractFileByPath(dir)) {
      try {
        await this.app.vault.createFolder(dir);
      } catch {
        // уже создана
      }
    }
    await this.app.vault.create(path, json);
    return path;
  }
}

/** "#rrggbb" -> 0xFFrrggbb (ARGB Long, как хранит Android). */
export function argb(hex: string): number {
  let c = hex.trim().replace(/^#/, "");
  if (c.length === 3) c = c.split("").map((x) => x + x).join("");
  return 0xff000000 | (parseInt(c, 16) || 0);
}
