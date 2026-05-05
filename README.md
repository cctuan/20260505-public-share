# 一人公司 × AI 45 分鐘投影片（HTML 版）

純 HTML / CSS / Vanilla JS 實作的 35 張投影片，瀏覽器即可播放，無需 build。
規格依據：`20.2 - 45分鐘投影片大綱 v4.2.md` + `26 - HTML 投影片視覺系統.md`。

---

## 啟動

直接用瀏覽器（建議 Chrome / Edge / Safari）打開：

```
slides/index.html
```

無 npm install、無 build step、無 dev server。
若要避免 `file://` 限制（目前無 fetch 依賴，可直接用），也可以：

```bash
cd "slides"
python3 -m http.server 8080
# 或 npx serve .
```

然後開 `http://localhost:8080/`。

> **注意**：字型走 Google Fonts CDN（Noto Sans TC / Inter / JetBrains Mono / Newsreader）。
> 離線時會 fallback 到系統字型（PingFang TC、Heiti TC、system-ui），版面不會壞但字重會略不同。

---

## 鍵盤操作

| Key | 動作 |
|-----|------|
| `→` / `Space` / `PageDown` | 下一張 |
| `←` / `PageUp` | 上一張 |
| `Home` / `End` | 第一張 / 最後一張 |
| `S` | Speaker note 顯示／隱藏 |
| `P` | Presenter mode（背景半透明 + 永久顯示 note） |
| `G` + 數字 + `Enter` | Jump 到第 N 張 |
| `D` | Demo cue toggle（標記 live） |
| `F` | Demo fallback（標記用截圖） |
| `1` / `2` / `3` | 當前互動頁切版本：30s / 90s / 3min |
| `?` 或 `H` | Help overlay |
| `Esc` | 關閉 overlay / speaker note |

滑鼠：點右側 60% 下一張，左側 40% 上一張。
URL 支援 `#slide-N`（直接跳）和 `?mode=speaker`（強制 speaker mode）。

---

## 列印 / PDF 匯出

`Cmd+P` → 紙張選 **Custom 1920×1080 px**（或 A3 Landscape 縮放） → Save as PDF。
`styles/print.css` 已套 `@page { size: 1920px 1080px; margin: 0 }` + `page-break-after: always`，
每張 slide 會自成一頁，speaker-note / hud / toolbar / help-overlay 全隱藏。

匯出建議：
- Chrome → 紙張大小 → 「自訂」→ 寬 1920、高 1080；邊界選「無」；勾選「背景圖形」
- 結果是 35 頁 16:9 PDF，可上傳作為備用版本

---

## 檔案結構

```
slides/
├── index.html              ← UI chrome + dynamic slide shell
├── content/
│   ├── manifest.js         ← slide order; add/replace pages here
│   └── slides/             ← one slide per file, with title/segment/html/notes
├── styles/
│   ├── tokens.css          ← Design tokens（cream / slate / terracotta + 語義色）
│   ├── main.css            ← Layout + components + 8 種 page types
│   └── print.css           ← @page + page-break 規則
├── scripts/
│   └── app.js              ← Navigation / speaker notes / version switch / scaling
├── data/                   ← 預留
└── README.md
```

---

## 新增 / 替換頁面

每頁內容都拆在 `content/slides/slide-XX.js`，`index.html` 不放投影片內容，也不手寫頁碼。

1. 複製一個 `content/slides/slide-XX.js` 當新頁面
2. 修改 `title`、`segment`、`html`、`notes`
3. 在 `content/manifest.js` 調整順序或替換檔名
4. Reload 瀏覽器；頁碼、總頁數、segment range 會自動重算

---

## Speaker Notes 改寫

打開對應的 `content/slides/slide-XX.js`，修改 `notes` 欄位即可。

格式支援：
- `**粗體**` → `<strong>`
- `` `code` `` → `<em>`
- 段落用空白行分隔

修改後直接 reload 瀏覽器即可。

---

## Demo cue 顏色

每個 Slide 上的 demo 步驟有三種狀態，按 `D` / `F` 切換：

- `data-state="ready"`（預設）→ 灰底虛線
- `data-state="live"` → 綠底實線（demo 進行中）
- `data-state="fallback"` → 警示橘（要切到截圖）

正式 demo 前可預設 `live`，或當場按 `D` 標記。

---

## 互動切版本

互動頁有三個版本：

- `1` → 30 秒（單問即收）
- `2` → 90 秒（一輪舉手 + 1 句分享）
- `3` → 3 分鐘（2 分鐘討論 + 1 分鐘總結；依各互動頁內容而定）

未按時預設顯示 90s。狀態存於 DOM `data-version` attribute，下一張 slide 會自動 reset。

---

## 已完成

- [x] 30 張 slide 完整內容（依 v4.2 大綱）
- [x] 每頁內容拆到 `content/slides/`，頁碼與總頁數由 runtime 自動產生
- [x] 8 種 page type + 8 個 reusable components
- [x] 鍵盤導航（↔ / Space / Home / End / G+數字）
- [x] Speaker note toggle (S) + Presenter mode (P)
- [x] 進度條 + 段落 G0–G7 indicator
- [x] Demo cue 三狀態切換 (D / F)
- [x] 互動三版本切換 (1 / 2 / 3)
- [x] Help overlay (? / H)
- [x] Hash routing `#slide-N` + History API
- [x] 16:9 viewport scaling（fit 1920×1080）
- [x] 列印 / PDF 樣式（30 頁）
- [x] Reduced-motion 支援（main.css）
- [x] Inverse-tone 支援

---

## 待 polish（時間夠再做）

- [ ] 載入 5 件事 framework grid 圖示（目前是 emoji 占位）
- [ ] landing page QR code（佔位 placeholder，需先確認 landing URL）
- [ ] Demo B/C 截圖塞進 fallback 狀態（目前 fallback 顯示「screenshot-X.png」字樣）
- [ ] 動畫 polish：cross-fade transition 使用 `view-transition-name`（Chrome 限定，可選）
- [ ] Speaker notes 的 markdown 解析支援 `[[wikilink]]` (目前忽略)
- [ ] 自動 timing 提示（每張預期秒數 vs 實際停留）

---

## 已知限制

- 字型 CDN 依賴：離線會 fallback，但建議現場有 wifi
- `file://` 直接打開時，若瀏覽器阻擋本地 script 載入，改用 `python3 -m http.server`
- 1920×1080 縮放：在低於 1280×720 的螢幕上字會變很小，建議現場至少 1080p 投影
- 列印目前在 Chrome 100+ 測試良好，Safari PDF 匯出需自行確認

---

## 自我檢查清單（demo 前 30 分鐘）

1. 先用 `Cmd+P` 預覽 → 確認 30 頁全部出現、無切版錯誤
2. 在互動頁按 `1` `2` `3` → 確認三版本都能切
3. 按 `S` 確認 speaker note 開關正常
4. 按 `G` + 任一頁碼 + `Enter` → 確認跳轉正常
5. 投影機解析度檢查：1920×1080 最佳；其他解析度會自動縮放，但記得先掃過一次

---

## Credits

- 內容大綱：`20.2 - 45分鐘投影片大綱 v4.2.md`（v4.2 / 2026-05-03）
- 視覺系統：`26 - HTML 投影片視覺系統.md`
- Demo 腳本：`Demo 素材/45分鐘實戰 Demo 設計.md`
- 互動設計：`24 - 觀眾討論題設計.md`
