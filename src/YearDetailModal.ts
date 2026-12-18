import { App, Component, MarkdownRenderer, Modal, Notice } from "obsidian";
import { JournalEntry, LifeEvent, LifeZone, YearNoteKind, YearNotes } from "./types";
import { t } from "./i18n";
import { keyToDmy, weekdayName } from "./util";
import { formatKey } from "./date";
import { YearNoteModal } from "./YearNoteModal";

export interface YearDetailData {
  notes: YearNotes;
  entries: JournalEntry[];
  events: LifeEvent[];
  zones: LifeZone[];
}

export interface YearDetailModalOptions {
  year: number;
  age: number;
  load: () => Promise<YearDetailData>;
  saveNote: (kind: YearNoteKind, text: string) => Promise<void>;
  onChanged?: () => void | Promise<void>;
  openDayNote: (path: string) => Promise<void>;
  noteSourcePath?: (kind: YearNoteKind) => string;
}

export class YearDetailModal extends Modal {
  private data: YearDetailData | null = null;
  private components: Component[] = [];

  constructor(
    app: App,
    private options: YearDetailModalOptions,
  ) {
    super(app);
  }

  async onOpen(): Promise<void> {
    this.modalEl.addClass("lc-modal-wide", "lc-modal-year-detail");
    this.contentEl.addClass("lc-modal", "lc-year-detail-modal");
    try {
      await this.reload();
    } catch (err: unknown) {
      console.error("Life Calendar: load year detail", err);
      new Notice(t("genericError", { error: err instanceof Error ? err.message : String(err) }));
    }
  }

  private clearComponents(): void {
    for (const component of this.components) component.unload();
    this.components = [];
  }

  private async reload(): Promise<void> {
    this.clearComponents();
    this.data = await this.options.load();
    await this.render();
  }

  private async renderMarkdown(el: HTMLElement, text: string, sourcePath: string): Promise<void> {
    const component = new Component();
    component.load();
    this.components.push(component);
    await MarkdownRenderer.render(this.app, text, el, sourcePath, component);
  }

  private async render(): Promise<void> {
    const { contentEl } = this;
    contentEl.empty();
    const data = this.data;
    if (!data) return;

    const { year, age } = this.options;
    contentEl.createEl("h3", { text: t("yearDetailTitle", { year }) });
    contentEl.createDiv({ cls: "lc-year-note-subtitle", text: t("yearNoteAge", { age }) });

    if (data.zones.length > 0) {
      const zoneRow = contentEl.createDiv({
        cls: "lc-year-detail-zones",
        attr: { "aria-label": t("yearDetailZones") },
      });
      for (const z of data.zones) {
        const chip = zoneRow.createSpan({
          cls: "lc-year-zone-chip",
          attr: { title: `${z.title} (${formatKey(z.start)}–${formatKey(z.end)})` },
        });
        chip.style.background = z.color;
        chip.createSpan({ cls: "lc-year-zone-chip-title", text: z.title });
        chip.createSpan({
          cls: "lc-year-zone-chip-range",
          text: `${formatKey(z.start)}–${formatKey(z.end)}`,
        });
      }
    }

    const notesGrid = contentEl.createDiv({ cls: "lc-year-detail-notes" });
    await this.renderNoteBlock(notesGrid, "plan", data.notes.plan);
    await this.renderNoteBlock(notesGrid, "summary", data.notes.summary);

    // --- Записи дневника
    const entriesBlock = contentEl.createDiv({ cls: "lc-week-block" });
    const entriesHead = entriesBlock.createDiv({ cls: "lc-week-block-head" });
    entriesHead.createSpan({
      cls: "lc-week-block-title",
      text: `${t("yearDetailEntries")} (${data.entries.length})`,
    });
    const entriesList = entriesBlock.createDiv({ cls: "lc-year-detail-list" });
    for (const e of data.entries) {
      const item = entriesList.createDiv({ cls: "lc-week-item lc-year-detail-entry" });
      const head = item.createDiv({ cls: "lc-week-item-head" });
      head.createSpan({
        cls: "lc-week-item-date",
        text: keyToDmy(e.date) + " (" + weekdayName(e.date) + ")",
      });
      const btns = head.createDiv({ cls: "lc-week-item-btns" });
      const openBtn = btns.createEl("button", {
        cls: "lc-week-btn",
        text: "📄",
        attr: { type: "button", title: t("openDayNote") },
      });
      openBtn.addEventListener("click", () => {
        void this.options.openDayNote(e.path);
      });
      const tags = e.tags ?? [];
      if (tags.length > 0) {
        const tagRow = item.createDiv({ cls: "lc-tag-row" });
        for (const tag of tags) tagRow.createSpan({ cls: "lc-tag-chip", text: "#" + tag });
      }
      const rendered = item.createDiv({ cls: "lc-week-item-rendered lc-year-detail-entry-rendered" });
      await this.renderMarkdown(rendered, e.rawText || e.text, e.path);
    }
    if (data.entries.length === 0) {
      entriesList.createDiv({ cls: "lc-week-empty", text: t("noEntries") });
    }

    // --- События
    const eventsBlock = contentEl.createDiv({ cls: "lc-week-block" });
    const eventsHead = eventsBlock.createDiv({ cls: "lc-week-block-head" });
    eventsHead.createSpan({
      cls: "lc-week-block-title",
      text: `${t("yearDetailEvents")} (${data.events.length})`,
    });
    const eventsList = eventsBlock.createDiv({ cls: "lc-year-detail-list" });
    for (const ev of data.events) {
      const item = eventsList.createDiv({ cls: "lc-week-item lc-year-detail-event" });
      const head = item.createDiv({ cls: "lc-week-item-head" });
      const dot = head.createSpan({ cls: "lc-event-dot" });
      dot.style.background = ev.color;
      head.createSpan({
        cls: "lc-week-item-date",
        text: keyToDmy(ev.date) + " (" + weekdayName(ev.date) + ")",
      });
      head.createSpan({ cls: "lc-week-item-title", text: ev.title });
    }
    if (data.events.length === 0) {
      eventsList.createDiv({ cls: "lc-week-empty", text: t("noEventsWeek") });
    }

    const footer = contentEl.createDiv({ cls: "lc-modal-row" });
    footer.createEl("button", {
      cls: "lc-modal-cancel",
      text: t("close"),
      attr: { type: "button" },
    }).addEventListener("click", () => this.close());
  }

  private async renderNoteBlock(
    container: HTMLElement,
    kind: YearNoteKind,
    text: string,
  ): Promise<void> {
    const { year, age } = this.options;
    const block = container.createDiv({ cls: "lc-year-detail-note-block lc-year-detail-note-" + kind });
    const head = block.createDiv({ cls: "lc-week-block-head" });
    head.createSpan({
      cls: "lc-week-block-title",
      text: t(kind === "plan" ? "yearPlanTitle" : "yearSummaryTitle", { year }),
    });
    const editBtn = head.createEl("button", {
      cls: "lc-modal-cancel lc-year-detail-edit",
      text: t("edit"),
      attr: { type: "button" },
    });
    editBtn.addEventListener("click", () => {
      new YearNoteModal(this.app, {
        year,
        age,
        kind,
        text,
        onSave: async (next) => {
          await this.options.saveNote(kind, next);
          await this.reload();
          if (this.options.onChanged) await this.options.onChanged();
        },
      }).open();
    });

    const body = block.createDiv({ cls: "lc-year-detail-note-body" });
    const trimmed = text.trim();
    if (!trimmed) {
      body.createDiv({
        cls: "lc-year-detail-empty",
        text: t(kind === "plan" ? "yearDetailNoPlan" : "yearDetailNoSummary"),
      });
      return;
    }
    const sourcePath = this.options.noteSourcePath ? this.options.noteSourcePath(kind) : "";
    await this.renderMarkdown(body, trimmed, sourcePath);
  }

  onClose(): void {
    this.clearComponents();
    this.contentEl.empty();
  }
}
