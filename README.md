# Guo Xiajie · 郭夏婕

個人學術主頁源碼倉庫，部署於 **[https://leonieguo.github.io/](https://leonieguo.github.io/)**。

網站記錄我在藏學（Tibetology）、印度學（Indology）與西夏學（Tangutology）領域的研究、數位語文學專案、讀書筆記與日常學術札記，整體視覺延續個人開源專案 [Vyutpatti](https://leonieguo.github.io/vyutpatti/) 的黑曜石與古金色調，並整合藏文烏梅體、天城文、西夏文（Unicode N4694）與繁體中文襯線排版。

## 網站板塊

### 首屏 · Introduction
- 個人研究定位、學術聯絡信箱與多城市即時時鐘（Hamburg / Nanjing / Vienna / Dublin，點擊切換）。
- 右側為中國國家圖書館藏西夏文木刻佛經扉畫，點擊可 3D 翻轉檢視背面館藏卡片與閱覽連結。
- 全站底層融入 Vyutpatti 藏文藍底泥金寫本氛圍背景，首屏搭配隨指標微亮的古金點陣。

### 00 — Inscriptions
- 以 3D 疊層輪播（Deck）呈現四則個人治學銘言，支援左右拖曳、點選側翼卡片與底部細金葉序軌道切換：
  - **01**：薩迦班智達（Sa skya Paṇḍita）《薩迦格言》藏文烏梅體偈頌，內建可拖曳的彈性捲簾，於素石墨拓與古金光澤間切換。
  - **I – III**：三則漢文治學語錄，懸停字句時顯示具折射光暈的圓形放大鏡。

### 01 — Studies（`/studies`）
- 收錄代表性研究與論文介紹，包括 IATS XVII 入選論文暨本科畢業論文 *Cāṇḍī Practice in the Tangut State*（黑水城西夏文文獻 Инв. No. 6776 之對勘與傳承考述）。
- 下方附有以 Vyutpatti《碎金》豎排西夏文版式呈現的互動摺本，支援任意方向 3D 拖曳旋轉、摺疊展開與深色／宣紙版式切換。

### 02 — Atelier（`/atelier`）
- 數位語文學工具與開源專案展示：
  - **[Vyutpatti（ཚིག་དོན་རིག་པ།）](https://leonieguo.github.io/vyutpatti/)**：線上西夏文字典與擬音、多語種閱讀與萊比錫逐詞標註、線上西夏文輸入法與字體轉換、居庸關多語對勘與黑水城目錄，附互動導覽與 Zenodo DOI。
  - **[Vyutpatti-Tangut（𗼇𗟲）4B v3.1 & 8B v1.0](https://github.com/LeonieGUO/vyutpatti-tangut)**：開源西夏語原生 4B / 8B 大模型家族（`Qwen3-4B / 8B` + 6,176 原生西夏字詞表擴充、雙解凍佛典段落 CPT、780 條相似佛典 Few-Shot RAG 檢索卡片與 `GX2024.11` 修復、七驗證器反幻覺 GRPO，`4B v3.1` 80 句多體裁佛典 Few-Shot RAG 達 `58.25%`（`0.00%` 幻覺）、反幻覺 `98.25%`、佛學詞庫 v2.3 達 `62.03%`、`《類林》V4` 100% 對齊；`8B v1.0` 於《華嚴經》達 `87.31%`、《捺囉六法》達 `67.21%`，並提供 Apple Silicon 4-bit MLX 版）。
  - **[Tangut-dictionary（詞典）](https://github.com/FlagRain/Tangut-dictionary)**：CC BY-SA 4.0 結構化西夏文辭典與專題詞庫（核心 6,074 單字、19,765 詞彙含 1,125 佛典詞與 4,099 條英譯校訂，另含 6,175 字音韻表、韓小忙／李范文辭書、佛教詞彙庫 v2.4.0 1,866 條與動詞詞典 831 條），與 Vyutpatti 雙向同步。
  - **[LipiTeX（लिपि）v0.7.0](https://github.com/LeonieGUO/LipiTeX)**：MIT 開源多語語文學與語言學 LaTeX 排版套件（原生支援梵文天城文／IAST、藏文、西夏文、繁簡漢語、IPA、德英俄語八語混排），**內嵌漢堡藏學體例（HMST）完整檢查器與排版標準（`lipitex lint`、`lipitex-hmst.sty`）**與**漢堡大學亞非學院（UHH · AAI）碩士論文標準 LaTeX 模板（`uhh-ma-thesis`，含官方格式封面、雙語摘要、AI 聲明與德英雙語 *Eidesstattliche Versicherung*）**，並整合跨平台字體級聯、多層校勘註腳系統（`lipitex-crit.sty`）、零依賴 Python CLI、5 套學術模板，以及採用 Hallmark Almanac 設計的 LipiTeX Studio（離線 CodeMirror 6、雙向 SyncTeX、可選取搜尋 PDF.js、字體快取與單章快編、支援拖曳整理與前進／退回歷程的 Obsidian 風格雙機同步筆記工作區、以及六章可搜尋 LaTeX 語文學工具書）。
  - **[Śruti（श्रुति）v1.2](https://github.com/LeonieGUO/sruti)**：MIT 開源原生 **macOS Tahoe 液態玻璃（Apple Liquid Glass）** 本機語音副駕（附專屬黑曜石古金蓮花麥克風圖標），支援 **類 Siri 本機免鍵盤語音喚醒（「Hi Śruti」→ 語音詢問自動接聽或一句話直達指令）**、情境感知 Typeless 學術聽寫潤飾器、**選字語音改寫（Speak-to-Edit，`⌥E`）**、個人詞典與語音片段、**零常駐記憶體句內中英德三語混說自動切換神經女聲（曉曉／Sonia／Seraphina）**、多模態 Gemma 4 命令列工具箱（`sruti` / `gemma`）與 6 個原生 macOS 快速動作。

### 03 — Marginalia（`/marginalia`）
- 按時間倒序整合論文摘要、書評、讀書筆記、學術札記與書單（含已讀／在讀書目，附豆瓣與 Goodreads 連結及個人豆瓣主頁入口）。
- 支援依六大研究標籤篩選：**`#古文字學`**、**`#藏學`**、**`#西夏學`**、**`#印度學`**、**`#語言學`**、**`#數位人文`**，並可搭配分類分頁、年份與即時關鍵字檢索。

### 04 — Vita（`/vita`）
- 個人學術簡介、教育背景（漢堡大學印度與西藏文化歷史系碩士在讀、南京大學歷史學院學士）、暑期學校與研討會經歷、研究方向、古今語言能力及數位語文學工具清單。
- 首頁板塊右側附有隨滑鼠劃過浮現《碎金》西夏文字跡的點陣球體。

### Colophon 與全站檢索
- **全站快速檢索（`⌘K`）**：於任意頁面按 `⌘K`（Windows/Linux 為 `Ctrl K`）、`/` 或直接輸入文字，即可開啟檢索面板，即時篩選頁面、主題標籤、書評、筆記、廣播與書單。
- **頁尾（Colophon）**：收錄信箱、GitHub、Hugging Face、Vyutpatti 與站內導覽連結、藏文瑪尼石影像，以及懸停時浮現西夏文字跡的古金點陣山脈。

## 專案結構

```text
src/
├── components/     # 導覽列、頁尾、⌘K 檢索、3D 銘言輪播、《碎金》摺本、西夏點陣球與山脈等元件
├── content/        # Markdown 論文摘要與書評（writing collection）
├── data/           # site.ts 全站設定、douban/ 讀書筆記與書單、moments.json 札記、suijin-columns.json
├── layouts/        # BaseLayout.astro（字型載入、寫本背景、視差與滾動互動）
├── pages/          # 首頁、/studies、/atelier、/marginalia、/vita 與 /search-index.json
├── styles/         # global.css 全站樣式
└── utils/          # 路徑工具與 tags.ts 主題標籤分類規則
```

## 本地預覽與部署

本網站使用 **Astro 5** 建置為靜態站點，推送至 `main` 分支後由 `.github/workflows/deploy.yml` 自動建置並部署至 GitHub Pages。

```bash
npm install
npm run dev      # 本地開發預覽（http://localhost:4321）
npm run build    # 建置靜態檔案至 dist/
```
