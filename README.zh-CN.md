# My Life Calendar

🌐 [English](README.md) · [Русский](README.ru.md) · [简体中文](README.zh-CN.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Türkçe](README.tr.md) · [Tiếng Việt](README.vi.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Bahasa Indonesia](README.id.md) · [Nederlands](README.nl.md)

一个用于 Obsidian 的"人生周历"视图：将你的一生呈现为心形格子组成的网格（52 列 = 一年中的周数，每一行 = 一年），并内置日记、事件以及 JSON 备份（导入/导出）功能，与 **Life Calendar** 安卓应用兼容。

> 基于 WaitButWhy 的 [Life in Weeks](https://waitbutwhy.com/2014/05/life-weeks.html) 理念。视觉风格与之对应：已经度过的周是红色的心 ♥，未来的周是灰色的心 ♡，生日的周是绿色，事件是其自身颜色的心形，而有日记条目的周会带有一个黄点。

## 安装

### 从社区插件目录安装

1. 在 Obsidian 中：**Settings → Community plugins → Browse**。
2. 搜索 **My Life Calendar** —— 插件在 Obsidian 目录中以这个名称列出，而不仅仅是 Life Calendar —— 然后安装。
3. 启用插件，如果出现提示，请关闭 **Restricted mode**。

> 手动安装（如果插件尚未在目录中显示 —— 例如提交仍在审核中时）：
>
> 1. 下载最新发行版，或从源码构建（见下文）。
> 2. 将包含 `main.js`、`manifest.json`、`styles.css` 的文件夹复制到你的仓库中：
>    `<YourVault>/.obsidian/plugins/my-life-calendar/`
> 3. 在 Obsidian 中：**Settings → Community plugins → Reload plugins**（或重启 Obsidian），然后启用 **My Life Calendar**。

## 首次启动（引导设置）

首次启用插件时，它会询问你的**出生日期**（必填 —— 网格从这一天开始）。保存后，插件会创建自己的文件夹，因此它们永远不会与你其他的笔记冲突：

- `Life Calendar/Journal/` —— 每日日记条目，每天一个文件（`DD.MM.YYYY.md`）；
- `Life Calendar/Events.md` —— YAML frontmatter 格式的事件（`date`、`color`、`title`）；
- `Life Calendar/backup.json` —— JSON 备份文件（导入/导出）。

所有路径均可在插件设置中配置。

## 功能

- **人生网格**：从你的出生日期开始，以心形显示整个寿命期间（默认 100 年，可配置 50–120 年）的每一周。
- **图例**：出生日期、今天、年龄（年 + 周）、有条目的周数。
- **悬停提示**：将鼠标悬停在某个心上即可查看该周的条目。对于有条目的周，会显示一个交互式提示框，其中包含颜色调色板（8 种颜色）和圆环调色板（8 种圆环颜色）—— 点击色块可为该心形重新着色，再次点击（或点击 ✕ 按钮）即可重置。设置会被保存并即时生效。
- **点击某一周**：打开该周窗口，显示这一周的日记条目和事件。每个条目都有 **📄 Open note**，用于打开当天的文件。
- **年度计划与总结**：点击左侧的年龄可编辑该年的计划，点击右侧的年份可撰写该年的总结。笔记为 Markdown 文件 `YYYY-plan.md` 和 `YYYY-summary.md`，存放在 `Life Calendar/Years/` 中，标签旁的点表示该笔记已填写。
- **🗓 年度网格模式**：工具栏中的 **🗓 Years** 按钮会将周网格切换为每年一格的网格（10 列，窄屏下 5 列），按人生阶段着色（若同一年内阶段发生变化，则出现对角线颜色过渡），并显示年份与当前阶段标签，以及表示计划、总结、日记条目和事件的标记点。**📅 Weeks** 可切换回标准的心形网格。点击任意年份可打开其详细视图：带编辑按钮的计划与总结、人生阶段、日记条目（渲染后的 Markdown，带标签徽章和打开当日笔记的按钮）以及事件。
- **➕ 添加日记条目**：日期 + 文本 → 追加到 `Life Calendar/Journal/` 中当天的文件。
- **事件**：通过事件窗口或命令面板添加 / 编辑 / 删除（日期、标题、颜色）。事件会在网格上显示为彩色的心形。
- **🎨 人生阶段**：用柔和的背景色标记人生的各个时期（例如学校、大学、职业生涯），覆盖其对应的周。可通过工具栏中的 **Zones** 按钮或命令面板打开：填写标题、开始和结束日期，并选择一种柔和的颜色。当阶段重叠时，显示起始时间较晚的阶段颜色；提示框会列出所有重叠的阶段。阶段保存在设置中，并包含在备份里。
- **📤 导出备份**：生成 `Life Calendar/backup.json`，包含插件的全部数据：`version`、`birthDate`、`lifespanYears`、`entries`、`events`（与安卓应用 BackupManager 导入的 JSON 格式完全一致），以及安卓应用会忽略的额外键（`ignoreUnknownKeys`）：`zones`、`yearNotes`（年度计划和总结）、`custom`（每周的颜色和圆环）和 `settings`（文件夹、事件/导出文件路径、语言）。可将该文件导入安卓应用（Profile → backup）或另一个 Obsidian 仓库。
- **📥 导入备份**：将备份作为源仓库的完整快照恢复 —— 出生日期与寿命、设置（文件夹、文件路径、语言）、日记条目、事件、年度计划与总结、阶段以及每周颜色/圆环都会从文件中还原；现有的日记日期、事件、年度笔记、阶段和自定义周样式会被替换。不支持较新额外键（`zones`、`yearNotes`、`custom`、`settings`）的旧备份仍然受支持：这些部分保持原样，而条目、事件以及出生日期/寿命会被恢复。可用于将日历迁移到新的 Obsidian 账户，或从安卓导出文件恢复。
- **📜 动态**：将整个日记汇总为一个列表 —— 工具栏中的 **Feed** 按钮会打开一个窗口，按年、月、日分组显示所有条目。支持文本搜索、日期范围筛选、"仅含图片"筛选、排序切换（最新在前 / 最早在前），并可直接在列表中打开当天笔记（**📄**）、编辑、删除和重新排序条目。
- **命令**（命令面板）：
  - `My Life Calendar: Open Life Calendar`
  - `My Life Calendar: Add entry to journal`
  - `My Life Calendar: Events (add / edit / delete)`
  - `My Life Calendar: Zones (add / edit / delete)`
  - `My Life Calendar: Export backup (JSON)`
  - `My Life Calendar: Import from backup (JSON)`

## 人生阶段（Life Zones）

人生阶段让你可以标记人生的各个时期 —— 学校、大学、工作、婚姻等 —— 用一条连续的柔和色带覆盖它们所对应的周，从而让你一眼看出每一周属于人生的哪个阶段。

### 如何创建阶段

1. 打开 **Life Calendar** 视图。
2. 点击工具栏中的 **🎨 Zones** 按钮，或运行命令 `My Life Calendar: Zones (add / edit / delete)`。
3. 在 **Zones** 窗口中点击 **➕**（Add）。
4. 填写表单：
   - **Name** —— 例如 "University"（必填）；
   - **Start date** —— 该时期开始的日期；
   - **End date** —— 该时期结束的日期（不得早于开始日期）；
   - **Color** —— 从调色板中选择 8 种柔和颜色之一。
5. 点击 **Save**。该阶段会以实心色带的形式绘制在网格上，从包含开始日期的那一周起，到包含结束日期的那一周止。

### 编辑与删除

- **编辑**：打开 Zones 窗口并点击该阶段所在行 —— 编辑表单会以相同的字段打开。
- **删除**：在 Zones 窗口中点击该阶段旁的 **🗑**。

### 显示效果

- 色带是心形背后的**连续填充**：心形格子之间、年份之间都没有间隙。
- 填充位于**最底层** —— 改变心形的颜色或圆环永远不会遮住其后的阶段。
- **重叠的阶段**：当两个阶段覆盖相同的周时，**开始日期较晚**的阶段颜色显示在上层；悬停这样的周时，提示框中会列出**所有**重叠的阶段（及其日期范围）。
- 阶段色带仅是视觉标记：它不会创建笔记或事件。

### 阶段的存储位置

阶段保存在插件设置中。当你**📤 导出**备份时，阶段会以 `zones` 键写入 `backup.json`（颜色为 ARGB，与事件相同）。**📥 导入**会用备份中的阶段替换仓库中的阶段。安卓应用会忽略 `zones` 键，因此文件保持兼容。

## 📜 条目动态（Entry Feed）

动态是 `Life Calendar/Journal/` 中所有日记条目的单一时间顺序列表。它便于一次性浏览全部历史记录、按文本或图片查找条目，以及无需手动打开文件即可进行编辑。

### 如何打开

1. 打开 **Life Calendar** 视图。
2. 点击工具栏中的 **📜 Feed** 按钮。

### 它能做什么

- **分组**：条目按年 → 月 → 日分组；每个日期标题显示日期和星期几。
- **文本搜索**：搜索框按内容筛选条目（包含 wiki 链接和图片说明文字）。
- **日期范围筛选**：**From** / **To** 字段用于限制可见范围。
- **仅含图片**：勾选复选框后仅保留包含 `![[images]]` 的条目。
- **排序**：⬇/⬆ 切换按钮可在最新在前和最早在前之间切换。
- **条目操作**（每张卡片右上角）：
  - **📄** —— 打开当天笔记（即 `DD.MM.YYYY.md` 文件）；
  - **▲ / ▼** —— 在当天内上移/下移条目（会重新排列当天文件中的区块）；
  - **✏️** —— 编辑日期和文本（wiki 链接和图片会保留）；
  - **🗑** —— 删除条目（需确认）。

条目以实时 Markdown 渲染：wiki 链接可点击，图片可直接在列表中显示。

## 设置

- 出生日期（Birth date）
- 寿命（Lifespan，50–120 年）
- 语言（Language）：自动（跟随 Obsidian 语言）/ 俄语 / 英语
- 日记文件夹、事件文件、导出文件的路径（Journal folder、events file、export file）
- 人生阶段（Life zones）：通过 Zones 窗口添加 / 编辑 / 删除
- 重置心形颜色/圆环（Reset heart colors/rings）

## 开发

要求：Node.js ≥ 18。

```
npm install
npm run dev     # watch mode
npm run build   # production build -> main.js
```

## 支持项目

本应用免费且无广告，由我在业余时间开发。你可以通过以下方式支持它：

- ⭐ 给仓库加星；
- 向朋友介绍这个项目；
- 在 Issues 中报告问题和想法。

**资金支持：**

- ☕ **Boosty** — https://boosty.to/pws/donate
- 🍩 **DonationAlerts** — https://www.donationalerts.com/r/photowithoutstudio

**加密货币：**

- USDT (TRC20): `TRcWS42MhyFRGdGSc6LqTH8CdTy6pLUMn6`
- USDT (BEP20): `0x0905134db34d8d54abf5b60a55406821ed7b8de0`
- BTC: `17hDrZL62DBpTjK6xNCGFFG682jN9PiVF1`
- TON: `UQCzoPJlYLHSoFGmRyh_-_ox1nOMCzx3LwG79xPR5pbjs3Aq`

## 联系方式

- **Telegram:** [GraphiCoreOne](https://t.me/GraphiCoreOne) —— 问题、反馈和想法。

## 许可证

MIT
