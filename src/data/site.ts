export interface CityClockItem {
  city: string;
  timeZone: string;
}

export interface ResearchItem {
  slug: string;
  index: string;
  title: string;
  discipline: string;
  year: string;
  summary: string;
  href: string;
  external?: boolean;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  detail: string;
}

export interface LanguageGroup {
  group: string;
  items: string;
}

export interface MottoItem {
  index: string;
  text: string;
  emphasis?: boolean;
}

export interface SocialLink {
  label: string;
  href: string;
  external?: boolean;
}

/**
 * 個人網站核心設定檔（Vyutpatti 視覺風格 · 已脫敏）
 */
export const siteConfig = {
  // 品牌字標與基本資料
  wordmark: 'xiajie',
  name: 'Guo Xiajie',
  cjkName: '郭夏婕',
  role: 'Tibetology · Indology · Tangutology',
  affiliation: 'Universität Hamburg · Nanjing University',
  email: 'xiajie.guo@studium.uni-hamburg.de',
  tagline:
    'Text-critical philology and the cross-regional transmission of Tantric Buddhist manuscripts across the Trans-Himalayan sphere.',
  year: '2026',

  // SEO 與 Metadata
  metaTitle: 'Guo Xiajie (郭夏婕) — Tibetology, Indology & Tangut Philology',
  metaDescription:
    'Academic portfolio of Xiajie Guo (郭夏婕), M.A. student in Indology and Tibetology at Universität Hamburg. Research in Tibetology, Indology, Tangut manuscript studies, and Buddhist textual transmission.',

  // 主視覺西夏文木刻佛經扉畫（位於 public/images/）
  coverImage: '/images/tangut-frontispiece.jpg',
  coverAlt: 'Tangut woodblock Buddhist frontispiece depicting a wrathful guardian deity with Tangut script cartouches',
  coverCaption: 'Tangut Woodblock Frontispiece · National Library of China',

  // 頁尾瑪尼石影像（位於 public/images/）
  footerImage: '/images/mani-stone-footer.jpg',
  footerImageAlt: 'Carved Tibetan mani stone inscribed with turquoise-pigmented mantra',

  // 底部互動式多城市即時時鐘（點擊可循環切換）
  cities: [
    { city: 'Hamburg', timeZone: 'Europe/Berlin' },
    { city: 'Nanjing', timeZone: 'Asia/Shanghai' },
    { city: 'Vienna', timeZone: 'Europe/Vienna' },
    { city: 'Dublin', timeZone: 'Europe/Dublin' },
  ] as CityClockItem[],

  // 首頁導言（含斜體古金強調詞）
  introLeadBefore: 'Anchored in rigorous ',
  introLeadAccent: 'philology',
  introLeadAfter:
    ' — tracing Tantric Buddhist manuscripts, ritual lineages, and multilingual textual transmission across Classical Tibetan, Tangut, and Sanskrit.',

  // 個人治學銘言 — 藏文烏梅體（Sa skya Paṇḍita）
  tibetanEpigraph: [
    'རིག་པ་ནངས་པར་འཆི་ཡང་བསླབ། །',
    'ཚེ་འདིར་མཁས་པར་མ་གྱུར་ཀྱང་། །',
    'སྐྱེ་བ་ཕྱི་མར་བཅོལ་བ་ཡི། །',
    'ནོར་ལ་རང་གིས་ལེན་དང་མཚུངས། །',
  ],

  // 個人治學銘言 — 西夏文
  tangutEpigraph: [
    '𗿻𘜾𗲠𘇂𗿼𗋚𗍊',
    '𗀘𗤋𘓁𗅉𗰖𗨨𗤋',
    '𘐩𗳆𗅋𗆼𘎟𗦇𗤋',
  ],

  // 個人治學銘言 — 漢文語錄
  chineseEpigraphs: [
    {
      index: 'I',
      text: '「凡解釋一字即是作一部文化史。」',
      emphasis: true,
    },
    {
      index: 'II',
      text: '「讀史之難，難於熟知史乘用語之當時涵義，其雜有異文殊俗者爲尤甚。」',
    },
    {
      index: 'III',
      text: '「故比勘異同印證文句之際，常因有一字之羨餘，或一言之缺少，亦須竟置此篇，別尋他品。往往掩卷躊躇，廢書嘆息。故即此區區檢閱之機械工作，雖絕難與昔賢翻譯誦讀之勤苦精誠相比並，然此中甘苦，如人飲水，冷暖自知，亦有未易為外人道者也。」',
    },
  ] as MottoItem[],

  // 首頁區塊顯示開關
  sections: {
    inscriptions: true,
    studies: true,
    atelier: true,
    marginalia: true,
    vita: true,
  },

  // 02 — Atelier（數位語文學工坊與開源專案導言）
  atelierLead:
    'Open-source digital philology instruments, cross-script reading environments, multilingual LaTeX typesetting & HMST editorial tooling, and computational workflows crafted for Tangut, Classical Tibetan, and Sanskrit manuscript work.',

  // 數位語文學旗艦專案推廣 — Vyutpatti
  vyutpatti: {
    name: 'Vyutpatti',
    tibetan: 'ཚིག་དོན་རིག་པ།',
    eyebrow: 'Digital Philology · Open-Source Web App',
    headline: 'Multilingual Philological Reading & Tangut Knowledge Base',
    description:
      'An integrated scholarly workspace (v1.55.0) bridging primary manuscript reading, cross-script collation (Tangut · Classical Tibetan · Sanskrit · Classical Chinese), online Tangut lexicon & CHIMERA reconstructed phonology with unified Verified / Scholar-cited / Machine provenance badges and stable entry citations, online IME, font conversion, Jūyōngguān parallels, and 11 unified extant Tangut manuscript catalogs (28,045 entries).',
    highlights: [
      'Online Tangut Lexicon, Entry Citations & CHIMERA Pronunciation',
      'Multilingual Reader, Provenance Badges & Interlinear Glossing',
      'Tangut Online IME, Font Converter & Native Desktop Installers',
      'Jūyōngguān Parallels & 11-Catalog Manuscript Search (28,045 Entries)',
    ],
    appUrl: 'https://leonieguo.github.io/vyutpatti/',
    repoUrl: 'https://github.com/LeonieGUO/vyutpatti',
    doiUrl: 'https://doi.org/10.5281/zenodo.25386035',
  },

  // 數位語文學旗艦專案二 — Vyutpatti-Tangut 4B v3.1
  vyutpattiTangut: {
    name: 'Vyutpatti-Tangut',
    tangut: '𗼇𗟲',
    eyebrow: 'Tangut-Native LLM (4B v3.1) · Lexicon & Few-Shot Buddhist RAG Grounding',
    headline: 'Open-Source Tangut-Native 4B LLM with Deterministic Lexicon & Buddhist Few-Shot Grounding',
    description:
      'Built from the tokenizer up on Qwen3-4B with +6,176 atomic Unicode Tangut tokens (3.975 → 1.000 tokens/char, −74.84% compression). The recommended 4B v3.1 checkpoint (A100, unfrozen embed_tokens) is designed to run with deterministic lexicon / Buddhist-term / Verbinator RAG cards, a 780-sentence Buddhist Few-Shot bank and GX2024.11 \\glb repair. On small, automatically scored test sets it reaches 98.25% on 40 hallucination probes (2.5% fabrication, 0% fake U+1792D), 58.25% on 80 Buddhist sentences with Few-Shot RAG (54.22% zero-shot) and 61.80% on the Buddhist Lexicon. Known weaknesses: Tibetan-origin texts remain at roughly 35–50%, lacuna restoration is not yet learned, and compound prompts can still trigger fabricated parallels. An experimental 8B scale-up is published but is currently weaker than 4B.',
    repoUrl: 'https://github.com/LeonieGUO/vyutpatti-tangut',
    hfUrl: 'https://huggingface.co/collections/XiajieGuo/vyutpatti-tangut-philology-suite-6b2f81106960db7e8e54f00f',
    modelCardUrl: 'https://github.com/LeonieGUO/vyutpatti-tangut/blob/main/MODEL_CARD.md',
    benchUrl: 'https://github.com/LeonieGUO/vyutpatti-tangut/blob/main/eval_reports/v3_1_4b_summary.json',
    workbenchUrl: 'https://leonieguo.github.io/vyutpatti/',
  },

  // 數位語文學旗艦專案三 — Vyutpatti-Tangut-OCR v5.1
  vyutpattiOcr: {
    name: 'Vyutpatti-Tangut-OCR',
    label: '識字',
    eyebrow: 'Clean-Room Multi-Script OCR v5.1 + Hybrid DocVLM-7B · MIT Open-Source Suite',
    headline: 'Independent Clean-Room Multi-Dynasty Woodblock Han, Historical Vertical Tangut, Semi-Cursive Manuscript, Defocus-Restoring & XeLaTeX OCR Suite',
    description:
      'A 100% clean-room, zero-third-party-OCR-dependency MIT-licensed Tangut OCR suite (~366.6 MB pure-CPU ONNX across 9 neural models, ~0.42 s cold load, verified with zero signed-int8 ConvInteger on Python 3.10 + ORT 1.17–1.32, --doctor self-check, EXIF/16-bit TIFF/CMYK loader & grayscale-domain StrokeRestore-v5.1 with Stage-2 restored-ink propagation) with auto-deskew layout, CTC phase-calibrated dual-specialist 3-stage cascade decoding, multi-char & majority-Han vertical rescue, context-aware homoglyph normalization, work-isolated active-learning flywheel, optional GPU Hybrid DocVLM-7B, and standalone XeLaTeX (.tex) export: (1) Vyutpatti-StrokeRestore-v5.1 (4.13 MB FP32 BatchNorm-free SE-ResUNet trained on pixel-registered raw-grayscale degradations + multi-scale OCR CNN perceptual loss, propagating restored strokes into Stage-2 glyph verification: slashing 16 px extreme defocus CER 26.48% → 17.89% / −32.4% errors and lifting Vert-Tg Macro 74.53% → 83.70% / +9.17 pts with zero clean regression); (2) Vyutpatti-Line-Historical-V-v4.8 + Line-Manuscript-V-v4.9 + Multi-Dynasty Line-Han-V-v5.0 + Line-H-v4.7 + HanGlyph-v5.0 (ByteDance/AncientDoc CC0 16.9k real Song–Qing woodblock cols + 46.9k 1–4 char glosses + 93.1k glyphs + Huiwen-mincho & BabelStone Han + KL anchor; 90.94% unseen BlindAncientDoc cols & 90.00% unseen woodblock Han Top-1, 0.00% border FPR — achieving 7.91% Strict CER / 7.85% Unihan Variant-Normalized CER, 76.58% Exact Match / 76.81% Unihan, 94.85% Tangut Micro, and 86.97% Han across all 8,675 TangutOCR-Bench rows, winning 6/8 subsets strictly with 10.29% vs 11.17% CER on all 7 historical subsets combined — 212 fewer historical errors & 929 fewer total errors vs mixocr-v4.9: jinglu 98.97% / 1.11% CER, jingang 98.06% / 1.97% CER, luo_preface 95.16% / 4.84% CER, zzz_wb 81.03% Han / 13.14% CER, luo_glossary 78.90% Han / 13.06% CER, zzz_typeset 3.50% CER, plus 100.0% on unseen Inv. 799 woodblocks); (3) Vyutpatti-Glyph-v5.0 (73.5 MB Radical-Aware ConvNeXt + ArcFace + 402 IDS radicals over 36.9k real historical glyphs incl. Inv. 799 & Lotus Sūtra: 5/5 blind historical sweep — 95.65% woodblock, 94.49% Vimalakīrti, 86.60% Inv. 574, 99.04% Inv. 799, 91.63% Tang. 5116 Top-24); (4) Vyutpatti-BiLM-v5 (6-layer 13.08M bidirectional masked Transformer + 5-gram on 721k leak-filtered Tangut chars, PPL 25.01, native □ restoration); and (5) Vyutpatti-Line-v3.3 + Hybrid DocVLM-7B-v3 (Real-PDF Rhyme 0.00%, IAST 0.06%, IPA 1.08%, CASS4 1.97%, Dhāraṇī3 1.32%).',
    repoUrl: 'https://github.com/LeonieGUO/vyutpatti-tangut-ocr',
    hfUrl: 'https://huggingface.co/XiajieGuo/vyutpatti-tangut-ocr',
    docvlmHfUrl: 'https://huggingface.co/XiajieGuo/vyutpatti-tangut-docvlm-7b-v3',
    benchUrl: 'https://github.com/LeonieGUO/vyutpatti-tangut-ocr/blob/main/eval_reports/tangutocr_bench_v5_1_full_eval.json',
    lineBenchUrl: 'https://github.com/LeonieGUO/vyutpatti-tangut-ocr/blob/main/eval_reports/line_hist_v4_7_eval.json',
    bilmBenchUrl: 'https://github.com/LeonieGUO/vyutpatti-tangut-ocr/blob/main/eval_reports/bilm_v4_eval.json',
  },

  // 數位語文學旗艦專案四 — Tangut-Dhvani
  tangutDhvani: {
    name: 'Tangut-Dhvani',
    sanskrit: 'ध्वनि',
    eyebrow: 'Historical Phonology · 1.3 MB WebAssembly Speech Synth',
    headline: 'Lightweight Articulatory Speech Synthesizer for Reconstructed Tangut',
    description:
      'Extracted and open-sourced from Vyutpatti — a zero-dependency 1.3 MB WebAssembly articulatory speech synthesizer for reconstructed Tangut (GX202411 & GHC across 5,878 characters) pairing Gong Xun (2025) “First-Ping-Highest” prosodic tones with CHIMERA physical vocal-tract modeling and studio DSP vocal mastering for browser, Node.js, and CLI.',
    appUrl: 'https://leonieguo.github.io/tangut-dhvani/',
    repoUrl: 'https://github.com/LeonieGUO/tangut-dhvani',
    docsUrl: 'https://github.com/LeonieGUO/tangut-dhvani#readme',
  },

  // 數位語文學旗艦專案五 — Tangut-dictionary
  tangutDictionary: {
    name: 'Tangut-dictionary',
    label: '詞典',
    eyebrow: 'Tangut Lexicography · CC BY-SA 4.0 · v1.0.0 Open Dataset',
    headline: 'Structured Tangut Dictionary, Phonology & Specialized Lexicons (6,074 Chars · 19,797 Words)',
    description:
      'Co-maintained with @FlagRain and two-way synced with Vyutpatti — a CC BY-SA 4.0 UTF-8 JSON Tangut lexical dataset pairing core Unicode-sorted characters.json (6,074 chars) and words.json (19,797 words, including +1,157 curated Buddhist & scholarly terms and 4,099 two-wave revised English glosses) with six extended scholarly sources/: 6,175-char phonology index (GHC/GX 2024.11/Wenhai/Homophones), Han Xiaomang (5,819 chars / 19,035 words), Li Fanwen (4,420 chars, 2,607 OCR repairs), Tangut Buddhist Lexicon v2.5.0 (1,901 entries), and Verb Dictionary v3.4 (834 verbs), backed by CI validation and core/full release bundles.',
    repoUrl: 'https://github.com/FlagRain/Tangut-dictionary',
    releaseUrl: 'https://github.com/FlagRain/Tangut-dictionary/releases/tag/v1.0.0',
    charsUrl: 'https://github.com/FlagRain/Tangut-dictionary/blob/main/characters.json',
    wordsUrl: 'https://github.com/FlagRain/Tangut-dictionary/blob/main/words.json',
    sourcesUrl: 'https://github.com/FlagRain/Tangut-dictionary/tree/main/sources',
    docsUrl: 'https://github.com/FlagRain/Tangut-dictionary#readme',
  },

  // 數位語文學旗艦專案六 — LipiTeX v0.7.0
  lipiTex: {
    name: 'LipiTeX',
    sanskrit: 'लिपि',
    eyebrow: 'Multilingual Philological LaTeX · Embedded HMST & UHH AAI M.A. Thesis Suite v0.7.0',
    headline: '8-Script Academic LaTeX Suite with Embedded HMST Standards, UHH AAI M.A. Template & Obsidian Studio',
    description:
      'A LuaLaTeX-first, XeLaTeX-compatible philological and linguistic typesetting suite for Sanskrit (Devanagari & IAST), Classical Tibetan, Tangut (西夏文), Chinese (Traditional/Simplified), IPA, German, English, and Russian. Embeds the full Hamburg Manual of Style for Tibetology (HMST) rule linter & LaTeX package (lipitex lint · lipitex-hmst.sty) alongside a ready-to-compile Universität Hamburg · Asien-Afrika-Institut (AAI) Master’s Thesis LaTeX template (uhh-ma-thesis, featuring official Deckblatt, bilingual Abstract/Zusammenfassung, AI-tool disclosure, and bilingual Eidesstattliche Versicherung), zero-config scholarly font cascades (lipitex-fonts.sty), multi-layer critical edition footnotes (lipitex-crit.sty), a zero-dependency Python CLI, and Hallmark Almanac LipiTeX Studio (offline CodeMirror 6, bidirectional SyncTeX, selectable/searchable PDF.js, font-cache & chapter-only preview, inline HMST Proofreader, Editable Standards Lexicon, Obsidian-matched Markdown workbench with drag-and-drop folder management, Back/Forward history, dynamic .obsidian/ config & upright ling-gloss, a 6-chapter LaTeX desk handbook, and one-click GitHub Cloud Sync).',
    repoUrl: 'https://github.com/LeonieGUO/LipiTeX',
    critUrl: 'https://github.com/LeonieGUO/LipiTeX/blob/main/tex/latex/lipitex/lipitex-crit.sty',
    hmstUrl: 'https://github.com/LeonieGUO/LipiTeX/blob/main/tex/latex/lipitex/lipitex-hmst.sty',
    templatesUrl: 'https://github.com/LeonieGUO/LipiTeX/tree/main/templates',
    docsUrl: 'https://github.com/LeonieGUO/LipiTeX#readme',
  },

  // 數位語文學旗艦專案七 — Śruti
  sruti: {
    name: 'Śruti',
    sanskrit: 'श्रुति',
    eyebrow: 'v1.2 · Native macOS Tahoe Liquid Glass · Apple Speech + Ollama Gemma 4 · MIT',
    headline: '100% Local-First macOS Liquid Glass Voice Assistant, Context-Aware Typeless Polisher, Speak-to-Edit & Gemma 4 Toolkit',
    description:
      'A featherweight zero-dependency native macOS menu-bar app pairing Apple on-device Speech Recognition with local Ollama Google Gemma 4 (gemma4:e2b-it-q4_K_M) for 100% private, zero-token scholarly workflows. Features a native macOS Tahoe Apple Liquid Glass floating HUD (NSGlassEffectView & NSGlassEffectContainerView with adaptive Light/Dark appearance, interactive glass capsules, segmented mode switcher, 45fps acoustic waveform, and custom obsidian-and-gold lotus-microphone icon), Siri-style on-device hands-free wake word (“Hi Śruti” → instant cached neural greeting → auto-listen, plus one-shot commands & customizable wake phrases), global hotkeys (⌥Space voice chat & commands, ⌥⇧Space context-aware Typeless dictation with mid-sentence self-correction & clipboard preservation, ⌥E Speak-to-Edit on selected text, ⌥⌘Space HUD), personal dictionary & instant voice snippets, zero-idle-RAM intra-sentence mixed-language trilingual neural female voices (Xiaoxiao ZH · Sonia UK · Seraphina DE), smart voice routing (clipboard DE/EN/ZH translation, academic polishing, BibTeX conversion, clipboard screenshot Vision OCR → Markdown/LaTeX, direct Obsidian Inbox note saving), plus a zero-dependency Python CLI (sruti / gemma) and 6 native macOS Finder & text Quick Actions.',
    repoUrl: 'https://github.com/LeonieGUO/sruti',
    cliUrl: 'https://github.com/LeonieGUO/sruti/blob/main/cli/sruti',
    quickActionsUrl: 'https://github.com/LeonieGUO/sruti/blob/main/scripts/install_quick_actions.py',
    docsUrl: 'https://github.com/LeonieGUO/sruti#readme',
  },

  // 01 — 代表研究與學術專案
  research: [
    {
      slug: 'candi-practice-tangut-state',
      index: '01',
      title: 'Cāṇḍī Practice in the Tangut State',
      discipline: 'B.A. Thesis · IATS XVII',
      year: '2026',
      summary:
        'Critical edition, iconographical study, and lineage reconstruction of Khara-Khoto Tangut manuscript Инв. No. 6776 — the earliest known Tangut Bka’ brgyud Mahākāla ritual manual.',
      href: '/marginalia/candi-practice-tangut-state',
      external: false,
    },
  ] as ResearchItem[],

  // 02 — 寫作與研究筆記導言
  writingLead:
    'Working notes, thesis summaries, and methodological essays on Tangut–Tibetan–Sanskrit manuscript collation, ritual hermeneutics, and multilingual textual history.',
  doubanUrl: 'https://www.douban.com/people/ESAurora0726/',
  huggingfaceUrl: 'https://huggingface.co/XiajieGuo',

  // 03 — 首頁關於我（雙色編輯敘述）
  aboutPrimary: 'Any doctrinal inquiry must be strictly anchored in primary manuscript evidence — ',
  aboutSecondary:
    'it is only by starting from rigorous philology that one can validly arrive at philosophy.',

  // /vita 頁面詳細介紹（已脫敏）
  aboutBio: [
    'I am Xiajie Guo, an M.A. student in Indology and Tibetology at the Abteilung für Kultur und Geschichte Indiens und Tibets, Universität Hamburg, holding a B.A. from the Center for Chinese Ethnic Minorities and Frontier Studies, School of History at Nanjing University. My work centers on the text-critical analysis, critical editing, and cross-regional transmission of Tantric Buddhist literature within the Trans-Himalayan sphere.',
    'My approach is strictly multilingual and problem-oriented: approaching manuscripts across Classical and Old Tibetan, Tangut, Sanskrit, and Classical Chinese reveals historical shifts and textual lineages that remain invisible through any single linguistic lens.',
    'Building on my thesis research into Tangut Bka’ brgyud Mahākāla ritual manuals from Khara-Khoto, my broader research explores Nyingma Rezeptionsgeschichte, the comparative value of Tangut witnesses for early Rdzogs chen literature, and the hermeneutical justification of tantric ritual practices.',
  ],

  // 學術經歷、暑期學校、研討會與讀書會
  experience: [
    {
      period: '2026 — Present',
      role: 'M.A. Student in Indology and Tibetology',
      organization: 'Abteilung für Kultur und Geschichte Indiens und Tibets, Universität Hamburg',
      detail:
        'Graduate studies in Indology and Tibetology, focusing on Tantric Buddhist manuscript philology, Tangut–Tibetan–Sanskrit textual collation, and Trans-Himalayan ritual traditions.',
    },
    {
      period: '2026.02',
      role: 'Paper Selected — 17th Seminar of the IATS',
      organization: 'International Association for Tibetan Studies',
      detail:
        'Selected paper: “Cāṇḍī Practice in the Tangut State: Tracing a Bka’ brgyud Transmission of the Mahākāla Tradition.”',
    },
    {
      period: '2025.06',
      role: 'Summer School for Ancient Trans-Himalayan Languages',
      organization: 'Trinity College Dublin',
      detail:
        'Intensive coursework in Old Tibetan, Tangut, Classical Newar, and Old Chinese Historical Phonology.',
    },
    {
      period: '2025.04',
      role: 'Symposium on Tibetan Textual Sources & Multicultural Exchange',
      organization: 'Nanjing University',
      detail:
        '“New Banquet of the Worthies” symposium commemorating Prof. Yao Wang; coordinated conference logistics and manuscript curation.',
    },
    {
      period: '2024.09',
      role: 'Invited Discussant — Tangut Phonology & Digital Tools',
      organization: 'Department of History, Nanjing University',
      detail:
        'Panel discussant on phonological reconstruction, finite-state transducers (FST), Wenhai, and graph-to-sound mapping.',
    },
    {
      period: '2024.08',
      role: 'Summer School: Language & Culture of the Eastern Silk Road',
      organization: 'University of Vienna',
      detail:
        'Trained in Tocharian, Gāndhārī, Bactrian, and Tangut phonology and syntax.',
    },
    {
      period: '2024.07',
      role: 'Ancient Languages & Language Technology Summer Programs',
      organization: 'Shanghai Normal University · Shanghai Jiao Tong University',
      detail:
        'Intensive Sanskrit grammar and philology alongside computational language technologies for humanities research.',
    },
    {
      period: '2023 — 2026',
      role: 'Philological Seminars & Primary-Text Reading Groups',
      organization: 'Nanjing University',
      detail:
        'Advanced Tibetan Textual Studies (Atiśa, Lde’u chos ’byung, Mi nyag ’Jam dbyangs grags pa), Tangut Philology Reading Group (Jinglü yixiang, Wubu fajie zhi du xu, Mahāsāhasrapramardana), and Manchu Grand Council Archives (Lama Shuo).',
    },
    {
      period: '2022 — 2026',
      role: 'Bachelor of Arts in History',
      organization: 'Center for Chinese Ethnic Minorities and Frontier Studies, School of History, Nanjing University',
      detail:
        'Focus in Tibetology, Indology, Chinese paleography (Shuowen Jiezi), historical linguistics, and ancient Trans-Himalayan languages.',
    },
  ] as ExperienceItem[],

  // 研究方向
  interests: [
    'Tantric Buddhist Manuscript Philology',
    'Tangut–Tibetan–Sanskrit Textual Collation',
    'Nyingma Rezeptionsgeschichte & Rdzogs chen',
    'Mahākāla & Ritual Hermeneutics (Mtha’ drug)',
    'Multilingual Epigraphy & Sanskrit Cosmopolis',
    'Digital Philology & Historical Phonology',
  ],

  // 語言能力與數位工具
  languages: [
    {
      group: 'Primary Ancient Languages',
      items: 'Classical Tibetan · Tangut (西夏文) · Sanskrit · Old Tibetan · Classical Chinese',
    },
    {
      group: 'Comparative & Paleographical Training',
      items:
        'Classical Newar · Kharoṣṭhī script · Gāndhārī · Tocharian · Bactrian · Manchu · Classical Mongolian · Ancient Greek',
    },
    {
      group: 'Modern Working Languages',
      items: 'Chinese (Native) · English · German',
    },
    {
      group: 'Digital Philology & Typesetting',
      items: 'LaTeX (LuaLaTeX / LipiTeX) · HTML / CSS · Python · Computational Philology Workflows',
    },
  ] as LanguageGroup[],

  // 外部與聯絡連結
  socials: [
    { label: 'Email', href: 'mailto:xiajie.guo@studium.uni-hamburg.de', external: false },
    { label: 'GitHub', href: 'https://github.com/LeonieGUO', external: true },
    { label: 'Hugging Face', href: 'https://huggingface.co/XiajieGuo', external: true },
    { label: 'Vyutpatti', href: 'https://leonieguo.github.io/vyutpatti/', external: true },
    { label: 'Studies', href: '/studies', external: false },
    { label: 'Atelier', href: '/atelier', external: false },
    { label: 'Marginalia', href: '/marginalia', external: false },
    { label: 'Vita', href: '/vita', external: false },
  ] as SocialLink[],

  // 頁尾備註
  footerNote: 'Tibetology · Indology · Tangutology',
};
