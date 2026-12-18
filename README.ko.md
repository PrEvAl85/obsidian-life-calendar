# My Life Calendar

🌐 [English](README.md) · [Русский](README.ru.md) · [简体中文](README.zh-CN.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Türkçe](README.tr.md) · [Tiếng Việt](README.vi.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Bahasa Indonesia](README.id.md) · [Nederlands](README.nl.md)

Obsidian을 위한 인생 주 단위 뷰: 당신의 인생 전체를 하트 모양 칸으로 이루어진 그리드(52열 = 한 해의 주, 각 행 = 1년)로 보여주며, 내장 일지, 이벤트, 그리고 **Life Calendar** Android 앱과 호환되는 JSON 백업(가져오기/내보내기)을 제공합니다.

> WaitButWhy의 [Life in Weeks](https://waitbutwhy.com/2014/05/life-weeks.html) 아이디어를 바탕으로 합니다. 시각 스타일도 일치합니다: 살아온 주는 빨간 하트 ♥, 앞으로의 주는 회색 ♡, 생일이 있는 주는 초록색, 이벤트는 고유한 색의 하트, 일지 항목이 있는 주에는 노란 점이 표시됩니다.

## 설치

### 커뮤니티 플러그인 카탈로그에서

1. Obsidian에서: **Settings → Community plugins → Browse**.
2. **My Life Calendar**를 검색하세요 — 이 플러그인은 Life Calendar가 아니라 이 이름으로 Obsidian 카탈로그에 등록되어 있습니다 — 그리고 설치하세요.
3. 플러그인을 활성화하고, 요청이 표시되면 **Restricted mode**를 끄세요.

> 수동 설치 (플러그인이 아직 카탈로그에 보이지 않는 경우 — 예를 들어 제출물이 검토 중일 때):
>
> 1. 최신 릴리스를 다운로드하거나 소스에서 빌드하세요(아래 참고).
> 2. `main.js`, `manifest.json`, `styles.css`가 들어 있는 폴더를 보관함의 다음 위치에 복사하세요:
>    `<YourVault>/.obsidian/plugins/my-life-calendar/`
> 3. Obsidian에서: **Settings → Community plugins → Reload plugins** (또는 Obsidian 재시작) 후 **My Life Calendar**를 활성화하세요.

## 첫 실행 (온보딩)

플러그인을 처음 활성화하면 **생년월일**을 묻습니다(필수 — 그리드가 이 날짜부터 시작됩니다). 저장 후 플러그인은 다른 노트와 절대 충돌하지 않도록 자체 폴더를 만듭니다:

- `Life Calendar/Journal/` — 일일 일지 항목, 하루에 파일 하나(`DD.MM.YYYY.md`);
- `Life Calendar/Events.md` — YAML 프런트매터(`date`, `color`, `title`)로 작성된 이벤트;
- `Life Calendar/backup.json` — JSON 백업 파일(가져오기/내보내기).

모든 경로는 플러그인 설정에서 변경할 수 있습니다.

## 기능

- **인생 그리드**: 생년월일부터 전체 수명(기본 100년, 50~120년으로 설정 가능)까지 모든 주를 하트로 표시합니다.
- **범례**: 생년월일, 오늘, 나이(년 + 주), 일지가 있는 주 수.
- **툴팁**: 하트 위에 마우스를 올리면 해당 주의 일지 항목을 볼 수 있습니다. 일지가 있는 주에는 8색 색상 팔레트와 8색 링 팔레트가 있는 대화형 툴팁이 나타납니다 — 색상을 클릭하면 하트 색이 바뀌고, 다시 클릭하거나(또는 ✕ 버튼) 초기화됩니다. 설정은 즉시 저장되고 바로 적용됩니다.
- **주 클릭**: 해당 주의 일지 항목과 이벤트가 담긴 주 창이 열립니다. 각 항목에는 해당 날짜의 파일을 여는 **📄 Open note**가 있습니다.
- **연도 계획 및 결과**: 왼쪽의 나이를 클릭해 그 해의 계획을 편집하거나, 오른쪽의 연도를 클릭해 결과를 작성할 수 있습니다. 노트는 `Life Calendar/Years/`의 `YYYY-plan.md` 및 `YYYY-summary.md` Markdown 파일이며, 라벨 옆의 점은 노트가 작성되었음을 표시합니다.
- **🗓 연도 그리드 모드**: 툴바의 **🗓 Years** 버튼을 누르면 주 그리드가 1년에 한 칸인 그리드(10열, 좁은 화면에서는 5열)로 전환되며 인생 구역별로 색이 칠해집니다(한 해 안에서 구역이 바뀌면 대각선으로 색이 전환됨). 연도와 현재 구역 라벨, 그리고 계획·결과·일지·이벤트용 마커 점이 표시됩니다. **📅 Weeks**를 누르면 기본 하트 그리드로 돌아갑니다. 아무 연도나 클릭하면 상세 보기가 열립니다: 편집 버튼이 있는 계획과 결과, 인생 구역, 일지 항목(태그 칩과 해당 날짜 노트 열기 버튼이 있는 렌더링된 Markdown), 이벤트.
- **➕ 일지 항목 추가**: 날짜 + 텍스트 → `Life Calendar/Journal/`의 해당 날짜 파일에 추가됩니다.
- **이벤트**: Events 창이나 명령 팔레트를 통해 추가/편집/삭제(날짜, 제목, 색상)할 수 있습니다. 이벤트는 그리드에 색이 있는 하트로 표시됩니다.
- **🎨 인생 구역**: 인생의 시기(예: 학교, 대학교, 커리어)를 해당 주들을 가로지르는 파스텔 배경으로 표시합니다. 툴바의 **Zones** 버튼이나 명령 팔레트에서 엽니다: 제목, 시작일, 종료일을 추가하고 파스텔 색상을 고르세요. 구역이 겹치면 더 최근 구역의 색상이 표시되며, 툴팁에 겹치는 모든 구역이 나열됩니다. 구역은 설정에 저장되며 백업에도 포함됩니다.
- **📤 백업 내보내기**: 모든 플러그인 데이터로 `Life Calendar/backup.json`을 생성합니다: `version`, `birthDate`, `lifespanYears`, `entries`, `events` (Android 앱의 BackupManager가 가져오는 정확한 JSON 형식), 그리고 Android 앱이 무시하는(`ignoreUnknownKeys`) 추가 키: `zones`, `yearNotes` (연도 계획 및 결과), `custom` (주별 색상 및 링), `settings` (폴더, 이벤트/내보내기 파일 경로, 언어). 이 파일을 Android 앱(Profile → backup)이나 다른 Obsidian 보관함으로 가져올 수 있습니다.
- **📥 백업 가져오기**: 백업을 원본 보관함의 전체 스냅샷으로 복원합니다 — 생년월일과 수명, 설정(폴더, 파일 경로, 언어), 일지 항목, 이벤트, 연도 계획 및 결과, 구역, 주 색상/링이 모두 파일에서 복원되며, 기존 일지 날짜, 이벤트, 연도 노트, 구역, 사용자 지정 주 스타일은 대체됩니다. 새로운 추가 키(`zones`, `yearNotes`, `custom`, `settings`)가 없는 이전 백업도 지원됩니다: 해당 섹션은 그대로 두고 일지 항목, 이벤트, 생년월일/수명만 복원합니다. 캘린더를 새 Obsidian 계정으로 옮기거나 Android 내보내기에서 복원할 때 사용하세요.
- **📜 피드**: 전체 일지를 하나의 목록으로 — 툴바의 **Feed** 버튼을 누르면 모든 항목이 연도, 월, 일별로 묶인 창이 열립니다. 텍스트 검색, 날짜 범위 필터, "이미지가 있는 항목만" 필터, 정렬 전환(최신순/오래된순), 그리고 목록에서 바로 해당 날짜 노트 열기(**📄**), 편집, 삭제, 항목 순서 변경이 가능합니다.
- **명령어** (명령 팔레트):
  - `My Life Calendar: Open Life Calendar`
  - `My Life Calendar: Add entry to journal`
  - `My Life Calendar: Events (add / edit / delete)`
  - `My Life Calendar: Zones (add / edit / delete)`
  - `My Life Calendar: Export backup (JSON)`
  - `My Life Calendar: Import from backup (JSON)`

## 인생 구역 (인생 시기)

인생 구역을 사용하면 학교, 대학교, 직장, 결혼 등의 인생 시기를 해당 주들을 가로지르는 연속된 파스텔 띠로 표시할 수 있어, 각 주가 인생의 어느 단계에 속했는지 한눈에 볼 수 있습니다.

### 구역 만드는 방법

1. **Life Calendar** 뷰를 엽니다.
2. 툴바에서 **🎨 Zones** 버튼을 클릭하거나 `My Life Calendar: Zones (add / edit / delete)` 명령을 실행합니다.
3. **Zones** 창에서 **➕**(Add)를 클릭합니다.
4. 양식을 작성합니다:
   - **Name** — 예: "University" (필수);
   - **Start date** — 시기가 시작된 날;
   - **End date** — 시기가 끝난 날(시작일보다 빠를 수 없음);
   - **Color** — 팔레트에서 8가지 파스텔 색상 중 하나를 선택합니다.
5. **Save**를 클릭합니다. 구역은 시작일이 포함된 주에서 시작해 종료일이 포함된 주에서 끝나는 단색 띠로 그리드에 칠해집니다.

### 편집 및 삭제

- **편집**: Zones 창을 열고 구역 행을 클릭하면 동일한 필드가 있는 편집 양식이 열립니다.
- **삭제**: Zones 창에서 구역 옆의 **🗑**를 클릭합니다.

### 표시 방식

- 띠는 하트 뒤의 **연속 채우기**입니다: 하트 칸 사이, 연도 사이에 빈틈이 없습니다.
- 채우기는 **가장 아래 레이어**에 있습니다 — 하트의 색이나 링을 바꿔도 그 뒤의 구역이 가려지지 않습니다.
- **겹치는 구역**: 두 구역이 같은 주를 덮을 때는 **시작일이 더 늦은** 구역의 색이 위에 표시됩니다. 그런 주 위에 마우스를 올리면 툴팁에 겹치는 **모든** 구역이 (날짜 범위와 함께) 나열됩니다.
- 구역 띠는 시각적 표시일 뿐이며 노트나 이벤트를 생성하지 않습니다.

### 구역 저장 위치

구역은 플러그인 설정에 저장됩니다. 백업을 **📤 내보내기**하면 구역은 `zones` 키 아래 `backup.json`에 기록됩니다(이벤트처럼 ARGB 형식의 색상으로 저장). **📥 가져오기**는 보관함의 구역을 백업의 구역으로 대체합니다. Android 앱은 `zones` 키를 무시하므로 파일 호환성이 유지됩니다.

## 📜 일지 피드

피드는 `Life Calendar/Journal/`의 모든 일지 항목을 시간순으로 보여주는 단일 목록입니다. 전체 기록을 한 번에 둘러보거나, 텍스트나 이미지로 항목을 찾거나, 파일을 직접 열지 않고 편집할 때 유용합니다.

### 여는 방법

1. **Life Calendar** 뷰를 엽니다.
2. 툴바에서 **📜 Feed** 버튼을 클릭합니다.

### 사용할 수 있는 기능

- **그룹화**: 항목은 연도 → 월 → 일별로 묶이며, 각 일 헤더에는 날짜와 요일이 표시됩니다.
- **텍스트 검색**: 검색 필드가 내용으로 항목을 필터링합니다(위키 링크와 이미지 캡션 포함).
- **날짜 범위 필터**: **From** / **To** 필드로 표시 범위를 제한합니다.
- **이미지가 있는 항목만**: 체크박스를 선택하면 `![[images]]`가 포함된 항목만 유지합니다.
- **정렬**: ⬇/⬆ 토글로 최신순과 오래된순을 전환합니다.
- **항목 작업** (각 카드의 오른쪽 상단):
  - **📄** — 해당 날짜 노트(`DD.MM.YYYY.md` 파일) 열기;
  - **▲ / ▼** — 하루 안에서 항목을 위/아래로 이동(날짜 파일의 블록 순서 변경);
  - **✏️** — 날짜와 텍스트 편집(위키 링크와 이미지는 유지);
  - **🗑** — 항목 삭제(확인 후).

항목은 실시간 Markdown으로 렌더링됩니다: 위키 링크를 클릭할 수 있고 이미지는 목록에서 바로 보입니다.

## 설정

- 생년월일
- 수명 (50~120년)
- 언어: 자동 (Obsidian 언어) / Russian / English
- 일지 폴더, 이벤트 파일, 내보내기 파일 경로
- 인생 구역 (Zones 창에서 추가/편집/삭제)
- 하트 색상/링 초기화

## 개발

요구 사항: Node.js ≥ 18.

```
npm install
npm run dev     # watch mode
npm run build   # production build -> main.js
```

## 프로젝트 후원

이 앱은 무료이며 광고가 없고, 제 여가 시간에 개발됩니다. 다음과 같은 방법으로 후원할 수 있습니다:

- ⭐ 저장소에 별 주기;
- 친구에게 프로젝트 소개하기;
- Issues에 버그와 아이디어 제보하기.

**재정적 후원:**

- ☕ **Boosty** — https://boosty.to/pws/donate
- 🍩 **DonationAlerts** — https://www.donationalerts.com/r/photowithoutstudio

**암호화폐:**

- USDT (TRC20): `TRcWS42MhyFRGdGSc6LqTH8CdTy6pLUMn6`
- USDT (BEP20): `0x0905134db34d8d54abf5b60a55406821ed7b8de0`
- BTC: `17hDrZL62DBpTjK6xNCGFFG682jN9PiVF1`
- TON: `UQCzoPJlYLHSoFGmRyh_-_ox1nOMCzx3LwG79xPR5pbjs3Aq`

## 연락처

- **Telegram:** [GraphiCoreOne](https://t.me/GraphiCoreOne) — 질문, 피드백 및 아이디어.

## 라이선스

MIT
