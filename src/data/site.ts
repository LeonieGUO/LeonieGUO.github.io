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
    'Open-source digital philology instruments, cross-script reading environments, and computational workflows crafted for Tangut, Classical Tibetan, and Sanskrit manuscript work.',

  // 數位語文學旗艦專案推廣 — Vyutpatti
  vyutpatti: {
    name: 'Vyutpatti',
    tibetan: 'ཚིག་དོན་རིག་པ།',
    eyebrow: 'Digital Philology · Open-Source Web App',
    headline: 'Multilingual Philological Reading & Tangut Knowledge Base',
    description:
      'An integrated scholarly workspace bridging primary manuscript reading, cross-script collation (Tangut · Classical Tibetan · Sanskrit · Classical Chinese), online Tangut lexicon & CHIMERA reconstructed phonology, online IME, font conversion, Jūyōngguān parallels, and the 2024 Khara-Khoto catalog.',
    highlights: [
      'Online Tangut Lexicon & CHIMERA Pronunciation',
      'Multilingual Reader & Interlinear Glossing',
      'Tangut Online IME & Font Converter',
      'Jūyōngguān Parallels & 2024 Khara-Khoto Catalog',
    ],
    appUrl: 'https://leonieguo.github.io/vyutpatti/',
    repoUrl: 'https://github.com/LeonieGUO/vyutpatti',
    doiUrl: 'https://doi.org/10.5281/zenodo.25386035',
  },

  // 數位語文學旗艦專案二 — Vyutpatti-Tangut v2.0
  vyutpattiTangut: {
    name: 'Vyutpatti-Tangut',
    tangut: '𗼇𗟲',
    eyebrow: 'Tangut-Native LLM v2.0 · Apache-2.0 Open-Safe Pipeline',
    headline: 'Open-Source Tangut-Native Base, V4 Unified SFT & 6-Verifier GRPO Pipeline (4B v2.0)',
    description:
      'Built from the tokenizer up on Qwen3-4B with +6,176 atomic Unicode Tangut tokens (3.975 → 1.000 tokens/char, −74.84% compression, 1.84× faster inference). The v2.0 flagship (rlvr-v2 & sft-v2) retrains cleanly across 19,356 open-safe examples unifying V4 Rgyalrongic-adapted Leipzig boundaries (-, =, ~), Modern-Chinese syntax, 829 Verbinator verbs, and 1,791 Buddhist terms (Tibetan/Sanskrit parallels) with 6-verifier GRPO — reaching 43.73% Tangut-Bench (80.67% phonology, 55.49% translation), 0.00% legacy V3 tags / 97.50% V4 compliance, 58.53% verb morphology, and 52.65% Buddhist lexicon.',
    repoUrl: 'https://github.com/LeonieGUO/vyutpatti-tangut',
    hfUrl: 'https://huggingface.co/collections/XiajieGuo/vyutpatti-tangut-philology-suite-6b2f81106960db7e8e54f00f',
    modelCardUrl: 'https://github.com/LeonieGUO/vyutpatti-tangut/blob/main/MODEL_CARD.md',
    benchUrl: 'https://github.com/LeonieGUO/vyutpatti-tangut/blob/main/eval_reports/v2_0_summary.json',
    workbenchUrl: 'https://leonieguo.github.io/vyutpatti/',
  },

  // 數位語文學旗艦專案三 — Vyutpatti-Tangut-OCR v3.3
  vyutpattiOcr: {
    name: 'Vyutpatti-Tangut-OCR',
    label: '識字',
    eyebrow: 'Clean-Room Multi-Script OCR v3.3 + DocVLM-7B · MIT Open-Source Suite',
    headline: '100% Independent Historical Manuscript, Border-Robust Real-PDF & Standalone XeLaTeX OCR Suite',
    description:
      'A 100% clean-room, zero-third-party-OCR-dependency MIT-licensed Tangut OCR suite (~64.5 MB pure-CPU INT8 ONNX, 0.14 s cold load) plus optional GPU DocVLM-7B and layout-preserving XeLaTeX (.tex) export: (1) Vyutpatti-Glyph-v3.1 (28.3 MB Radical-Aware ConvNeXt + ArcFace across all 6,176 Unicode 16.0 Tangut chars + 402 IDS radicals: 99.2%–100% printed/woodblock, 53.52% Top-1 / 67.61% Top-5 unseen BabelStone cursive, and 51.77% raw Top-1 / 86.20% Top-24 on strictly blind Khara-Khoto Tang. 5116); (2) Vyutpatti-Line-v3.3 (19.5 MB Border-Robust + Manuscript + Real-PDF SVTR-CTC across 69 open fonts & 7 philological scripts with upright per-character CTC slicing: slashing non-text border/spine FPR 162× from 67.9% to 0.42%, border-injected CER 3.64× from 7.87% to 2.16%, blind Tang. 5116 stitched columns -39.56 pts, while preserving Real-PDF Rhyme 0.00%, IAST 0.06%, IPA 1.08%, Tangut-V 0.41%); (3) Vyutpatti-BiLM-v3 (8.7 MB joint bidirectional masked Transformer + 5-gram lifting blind manuscript Top-1 by +10.85 to +14.11 pts with native lacuna □ restoration); and (4) Vyutpatti-Tangut-DocVLM-7B-v3 (Qwen2.5-VL-7B ViT+LLM LoRA r=64 whole-page & interlinear-table PDF OCR: 105.35% -> 6.07% whole-page CER, 1.97% CASS4, 1.32% Dhāraṇī3, 0.86% IPA/IAST CER).',
    repoUrl: 'https://github.com/LeonieGUO/vyutpatti-tangut-ocr',
    hfUrl: 'https://huggingface.co/XiajieGuo/vyutpatti-tangut-ocr',
    docvlmHfUrl: 'https://huggingface.co/XiajieGuo/vyutpatti-tangut-docvlm-7b-v3',
    benchUrl: 'https://github.com/LeonieGUO/vyutpatti-tangut-ocr/blob/main/eval_reports/glyph_v3_1_woodblock_eval.json',
    lineBenchUrl: 'https://github.com/LeonieGUO/vyutpatti-tangut-ocr/blob/main/eval_reports/line_v3_3_border_manuscript_eval.json',
    bilmBenchUrl: 'https://github.com/LeonieGUO/vyutpatti-tangut-ocr/blob/main/eval_reports/docvlm_7b_v3_eval.json',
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
    headline: 'Structured Tangut Dictionary, Phonology & Specialized Lexicons (6,074 Chars · 19,221 Words)',
    description:
      'Co-maintained with @FlagRain and two-way synced with Vyutpatti — a CC BY-SA 4.0 UTF-8 JSON Tangut lexical dataset pairing core Unicode-sorted characters.json (6,074 chars) and words.json (19,221 words, including +1,179 curated Buddhist terms and 4,099 two-wave revised English glosses) with six extended scholarly sources/: 6,175-char phonology index (GHC/GX 2024.11/Wenhai/Homophones), Han Xiaomang (5,819 chars / 19,035 words), Li Fanwen (4,420 chars, 2,607 OCR repairs), Tangut Buddhist Lexicon (1,791 entries), and Verb Dictionary (829 verbs), backed by CI validation and core/full v1.0.0 release bundles.',
    repoUrl: 'https://github.com/FlagRain/Tangut-dictionary',
    releaseUrl: 'https://github.com/FlagRain/Tangut-dictionary/releases/tag/v1.0.0',
    charsUrl: 'https://github.com/FlagRain/Tangut-dictionary/blob/main/characters.json',
    wordsUrl: 'https://github.com/FlagRain/Tangut-dictionary/blob/main/words.json',
    sourcesUrl: 'https://github.com/FlagRain/Tangut-dictionary/tree/main/sources',
    docsUrl: 'https://github.com/FlagRain/Tangut-dictionary#readme',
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
      items: 'LaTeX · HTML / CSS · Python · Computational Philology Workflows',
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
