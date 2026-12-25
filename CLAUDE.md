# Don't Stop 東石大樂團 官網

Astro 7 靜態網站，部署在 Cloudflare Pages（https://dsband.pages.dev），GitHub repo：StanLinCat/DontStop。
push 到 `main` 自動部署；其他分支會產生預覽網址。

## 常用指令

- `npm run dev`：本機開發（http://localhost:4321）
- `npm run build`：建置到 `dist/`。**每次修改後都要跑一次，確認沒有錯誤再 commit。**

## 日常維護：只改內容檔，不動版面

| 要做的事 | 改哪裡 |
|---|---|
| 新增演出 | 在 `src/content/events/` 新增 `YYYY-MM-DD-英文代稱.md`，格式照現有檔案 |
| 新增影片 | 在 `src/content/videos.json` 加一筆（`id` 是 YouTube 影片 ID） |
| 換首頁主打影片 | 把舊的 `featured: true` 拿掉，給新影片加上 `featured: true`（全站只能有一支） |
| 樂團大事記（關於頁） | `src/data/timeline.ts`，新的加在最上面；有演出或新歌時也要加一筆 |
| 新增/修改團員 | `src/content/members/英文名.md`，照片放 `src/assets/members/` |
| 社群連結、信箱、標語 | `src/data/site.ts` |

欄位定義與必填項目在 `src/content.config.ts`，建置時會自動檢查格式。

### 影片分類 `category`

- `band`：Don't Stop 樂團作品（MV、歌詞 MV）
- `cbk`：CBK 個人作品
- `talk`：《Don't Stop Talk》節目
- `other`：其他（例如協會紀錄片），首頁「最新影音」不會顯示

YouTube 頻道 ID：`UCLictlSXR0zwwbWmMnxhLkw`。要查最新影片與發布日期，可以讀 RSS：
`https://www.youtube.com/feeds/videos.xml?channel_id=UCLictlSXR0zwwbWmMnxhLkw`

### 演出的「近期／過往」

依建置當下（台灣時間）自動判斷，還沒結束的算近期。`time` 寫成 `15:00–17:00` 時，過了結束時間就算過往；沒填就算到當天結束。演出結束後，網站要重新部署才會移到「過往演出」，隨便 push 一次就會更新。

## 圖片

- 一律放 `src/assets/`，用 frontmatter 相對路徑引用，Astro 會自動壓縮成 webp。
- 不要把大圖放進 `public/`，那裡的檔案不會被壓縮。
- 目前 `src/assets/logo.png` 只有 320×320，拿到高解析度或 SVG 原檔要替換掉。

## 設計規則

- 配色取自 logo，定義在 `src/styles/global.css` 的 `:root`。不要在元件裡寫死新顏色。
- 標題用 `.display`（Anton 加斜體），中文標題用 `<span class="zh">` 包起來。
- 新頁面一律套 `src/layouts/Base.astro`，要出現在主選單的話，在 `src/data/site.ts` 的 `nav` 加項目。

## 待樂團確認的內容

- `src/pages/about.astro` 的樂團介紹（成立年份、團名由來、成員組成）
- 其他團員資料與照片
- CBK「忍耐Freestyle」影片連結（尚未取得影片 ID）
- 關於頁的團名由來（東石大＝Don't Stop）和「生鏽敬拜團」故事，出自 2025/10《基督教今日報》專訪
- `src/assets/live/` 的現場照片出自協會 2025 年活動相簿，要取得團員同意（未成年要家長同意）

## 首頁提案（還沒決定）

`src/pages/proposal/` 是四個首頁方向的提案（目前建議 D），設了 noindex。選定之後把內容搬進 `src/pages/index.astro`，再刪掉整個資料夾，**不要連同提案頁一起合併到 `main`**。提案用的歌單在 `src/data/songs.ts`，播放器加歌單是 `src/components/SongList.astro`。選定 C 或 D 後，把歌單欄位併進 `src/content/videos.json`，不要同時維護兩份。
