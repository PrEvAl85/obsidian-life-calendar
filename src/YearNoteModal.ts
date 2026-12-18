import { App, Modal, Notice } from "obsidian";
import { YearNoteKind } from "./types";
import { t } from "./i18n";

export interface YearNoteModalOptions {
  year: number;
  age: number;
  kind: YearNoteKind;
  text: string;
  onSave: (text: string) => Promise<void>;
}

export class YearNoteModal extends Modal {
  private saving = false;

  constructor(
    app: App,
    private options: YearNoteModalOptions,
  ) {
    super(app);
  }

  onOpen(): void {
    const { contentEl } = this;
    const { year, age, kind, text, onSave } = this.options;
    this.modalEl.addClass("lc-modal-wide");
    contentEl.addClass("lc-modal", "lc-year-note-modal");

    const titleKey = kind === "plan" ? "yearPlanTitle" : "yearSummaryTitle";
    const labelKey = kind === "plan" ? "yearPlanLabel" : "yearSummaryLabel";
    const placeholderKey = kind === "plan" ? "yearPlanPlaceholder" : "yearSummaryPlaceholder";

    contentEl.createEl("h3", { text: t(titleKey, { year }) });
    contentEl.createDiv({ cls: "lc-year-note-subtitle", text: t("yearNoteAge", { age }) });

    const field = contentEl.createDiv({ cls: "lc-modal-field" });
    field.createEl("label", { text: t(labelKey) });
    const ta = field.createEl("textarea", {
      cls: "lc-modal-textarea lc-year-note-textarea",
      attr: { rows: "12", placeholder: t(placeholderKey) },
    });
    ta.value = text;

    const actions = contentEl.createDiv({ cls: "lc-modal-row lc-modal-row-between lc-year-note-actions" });
    const clearBtn = actions.createEl("button", {
      cls: "lc-modal-cancel",
      text: t("yearNoteClear"),
      attr: { type: "button", title: t("yearNoteClearTitle") },
    });
    const right = actions.createDiv({ cls: "lc-modal-row" });
    const cancelBtn = right.createEl("button", {
      cls: "lc-modal-cancel",
      text: t("cancel"),
      attr: { type: "button" },
    });
    const saveBtn = right.createEl("button", {
      cls: "mod-cta",
      text: t("save"),
      attr: { type: "button" },
    });

    const syncClear = () => {
      clearBtn.disabled = ta.value.trim().length === 0;
    };
    syncClear();
    ta.addEventListener("input", syncClear);

    clearBtn.addEventListener("click", () => {
      ta.value = "";
      syncClear();
      ta.focus();
    });
    cancelBtn.addEventListener("click", () => this.close());

    const doSave = async () => {
      if (this.saving) return;
      this.saving = true;
      saveBtn.disabled = true;
      try {
        await onSave(ta.value);
        this.close();
      } catch (err: unknown) {
        console.error("Life Calendar: save year note", err);
        new Notice(t("genericError", { error: err instanceof Error ? err.message : String(err) }));
        this.saving = false;
        saveBtn.disabled = false;
      }
    };

    saveBtn.addEventListener("click", () => void doSave());
    ta.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        void doSave();
      }
    });

    window.setTimeout(() => {
      ta.focus();
      ta.setSelectionRange(ta.value.length, ta.value.length);
    }, 0);
  }

  onClose(): void {
    this.contentEl.empty();
  }
}
