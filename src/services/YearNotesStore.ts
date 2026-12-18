import { App, TFile } from "obsidian";
import { LifeCalendarSettings, YearNoteKind, YearNotes } from "../types";
import { ensureFolder } from "../util";
import { t } from "../i18n";

const FILE_RE = /^(\d{4})-(plan|summary)\.md$/;
const TITLE_RE = /^#\s+(?:План на \d{4} год|Итоги \d{4} года|Plan for \d{4}|Results for \d{4})\s*\n*/;

export class YearNotesStore {
  constructor(
    private app: App,
    private getSettings: () => LifeCalendarSettings,
  ) {}

  get folder(): string {
    const raw = (this.getSettings().yearNotesFolder || "").trim().replace(/^\/+|\/+$/g, "");
    return raw || "Life Calendar/Years";
  }

  pathFor(year: number, kind: YearNoteKind): string {
    return this.folder + "/" + year + "-" + kind + ".md";
  }

  async listAll(): Promise<Map<number, YearNotes>> {
    const out = new Map<number, YearNotes>();
    const prefix = this.folder + "/";
    const files = this.app.vault
      .getFiles()
      .filter((f) => f.path.startsWith(prefix) && f.extension === "md" && FILE_RE.test(f.name))
      .sort((a, b) => a.path.localeCompare(b.path));
    const contents = await Promise.all(files.map((f) => this.app.vault.read(f)));
    for (let i = 0; i < files.length; i++) {
      const m = FILE_RE.exec(files[i].name);
      if (!m) continue;
      const year = +m[1];
      const kind = m[2] as YearNoteKind;
      let notes = out.get(year);
      if (!notes) {
        notes = { plan: "", summary: "" };
        out.set(year, notes);
      }
      notes[kind] = parseYearNote(contents[i]);
    }
    return out;
  }

  async get(year: number, kind: YearNoteKind): Promise<string> {
    const file = this.app.vault.getAbstractFileByPath(this.pathFor(year, kind)) as TFile | null;
    if (!file) return "";
    return parseYearNote(await this.app.vault.read(file));
  }

  async save(year: number, kind: YearNoteKind, text: string): Promise<string | null> {
    const path = this.pathFor(year, kind);
    const file = this.app.vault.getAbstractFileByPath(path) as TFile | null;
    const body = text.replace(/\r\n/g, "\n").trim();
    if (!body) {
      if (file) await this.app.fileManager.trashFile(file);
      return null;
    }
    const titleKey = kind === "plan" ? "yearPlanFileTitle" : "yearSummaryFileTitle";
    const content = "# " + t(titleKey, { year }) + "\n\n" + body + "\n";
    if (file) {
      await this.app.vault.modify(file, content);
      return path;
    }
    await ensureFolder(this.app, path);
    await this.app.vault.create(path, content);
    return path;
  }
}

function parseYearNote(content: string): string {
  const text = content.replace(/\r\n/g, "\n").trim();
  return text.replace(TITLE_RE, "").trim();
}
