import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { siteConfig } from '../data/site';
import { withBase } from '../utils/paths';
import { TOPIC_TAGS, classifyTags } from '../utils/tags';
import readingNotes from '../data/douban/reading-notes.json';
import statuses from '../data/douban/statuses.json';
import moments from '../data/moments.json';
import booksData from '../data/douban/books.json';

/**
 * Static search index for the ⌘K command palette.
 * Fetched lazily on first open so it never weighs on initial page load.
 */

type Entry = {
  g: 'page' | 'writing' | 'note' | 'broadcast' | 'book' | 'link';
  t: string; // title
  s?: string; // subtitle / meta
  h: string; // href
  x?: 1; // external
  k?: string; // extra keywords
};

const clean = (v: string, n = 90) => {
  const chars = Array.from((v || '').replace(/\s+/g, ' ').trim());
  return chars.length > n ? `${chars.slice(0, n).join('')}…` : chars.join('');
};

const seed = (v: string) => Array.from((v || '').replace(/\s+/g, ' ').trim()).slice(0, 14).join('');

export const GET: APIRoute = async () => {
  const posts = (await getCollection('writing', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );

  const entries: Entry[] = [];

  entries.push(
    ...TOPIC_TAGS.map<Entry>((t) => ({
      g: 'page',
      t: `#${t.label}`,
      s: `Marginalia Topic · ${t.en}`,
      h: withBase(`/marginalia?tag=${encodeURIComponent(t.id)}`),
      k: `${t.label} ${t.en} tag topic 標籤`,
    }))
  );

  entries.push(
    ...posts.map<Entry>((p) => ({
      g: 'writing',
      t: p.data.title,
      s: `${p.data.category} · ${p.data.date.toISOString().slice(0, 7).replace('-', '.')}`,
      h: withBase(`/marginalia/${p.id}`),
      k: [p.data.bookTitle, p.data.bookAuthor, p.data.summary, ...classifyTags([p.data.title, p.data.bookTitle, p.data.summary], p.id)].filter(Boolean).join(' '),
    }))
  );

  entries.push(
    ...readingNotes.map<Entry>((n) => ({
      g: 'note',
      t: n.title ? `${n.bookTitle} · ${n.title}` : `《${n.bookTitle}》`,
      s: `Reading Note · ${n.dateDisplay || n.date.slice(0, 10)}`,
      h: withBase(`/marginalia?tab=notes&q=${encodeURIComponent(n.title || n.bookTitle)}`),
      k: [clean(n.text, 120), ...classifyTags([n.bookTitle, n.title, n.text], n.id)].join(' '),
    }))
  );

  entries.push(
    ...[...moments, ...statuses].map<Entry>((st: any) => ({
      g: 'broadcast',
      t: clean(st.title || st.text, 64),
      s: `${st.category || 'Broadcast'} · ${st.dateDisplay || (st.date || '').slice(0, 10)}`,
      h: withBase(`/marginalia?tab=statuses&q=${encodeURIComponent(seed(st.title || st.text))}`),
      k: [clean(st.text, 140), ...classifyTags([st.title, st.text, st.quotedText], st.id)].join(' '),
    }))
  );

  entries.push(
    ...booksData.books.map<Entry>((b: any) => ({
      g: 'book',
      t: b.title,
      s: `${b.status === 'read' ? 'Read' : 'Reading'}${b.pub ? ` · ${clean(b.pub, 48)}` : ''}`,
      h: withBase(`/marginalia?tab=books&q=${encodeURIComponent(b.title)}`),
    }))
  );

  entries.push(
    { g: 'link', t: 'Vyutpatti — Live Web App', s: 'leonieguo.github.io/vyutpatti', h: siteConfig.vyutpatti.appUrl, x: 1, k: 'tangut lexicon reader ime' },
    { g: 'link', t: 'Vyutpatti — GitHub Repository', s: 'github.com/LeonieGUO/vyutpatti', h: siteConfig.vyutpatti.repoUrl, x: 1 },
    { g: 'link', t: 'Vyutpatti — Zenodo DOI', s: '10.5281/zenodo.25386035', h: siteConfig.vyutpatti.doiUrl, x: 1 },
    { g: 'link', t: 'Vyutpatti-Tangut 4B v3.1 — Tangut-Native LLM with Lexicon & Few-Shot Buddhist RAG Grounding', s: 'github.com/LeonieGUO/vyutpatti-tangut', h: siteConfig.vyutpattiTangut.repoUrl, x: 1, k: 'llm v3.1 8b qwen rag few-shot anti-hallucination buddhist tangut-bench rlvr grpo sft cpt mlx 西夏 大模型 佛典 反幻覺' },
    { g: 'link', t: 'Vyutpatti-Tangut-OCR v5.1 — Clean-Room Multi-Script Tangut & Multi-Dynasty Woodblock Han OCR (7.91% Strict / 7.85% Unihan CER · 10.29% Hist-7 · StrokeRestore-v5.1) & Hybrid DocVLM-7B', s: 'github.com/LeonieGUO/vyutpatti-tangut-ocr', h: siteConfig.vyutpattiOcr.repoUrl, x: 1, k: 'ocr v5 v5.1 clean-room strokerestore defocus convnext arcface svtr ctc bilm docvlm cursive caoshu cass table interlinear leipzig expex gb4e onnx xelatex ancientdoc 西夏 草書 豎排古籍 散焦修復 四行對譯 表格 辨識 雙引擎校勘' },
    { g: 'link', t: 'Tangut-Dhvani — Live Speech Synth Playground', s: 'leonieguo.github.io/tangut-dhvani', h: siteConfig.tangutDhvani.appUrl, x: 1, k: 'dhvani speech synth wasm chimera gx202411 ghc ipa phonology 西夏 語音 擬音 合成' },
    { g: 'link', t: 'Tangut-Dhvani — GitHub Repository', s: 'github.com/LeonieGUO/tangut-dhvani', h: siteConfig.tangutDhvani.repoUrl, x: 1, k: 'dhvani speech synth wasm cli node' },
    { g: 'link', t: 'Tangut-dictionary — Structured Tangut Dictionary, Phonology & Specialized Lexicons', s: 'github.com/FlagRain/Tangut-dictionary', h: siteConfig.tangutDictionary.repoUrl, x: 1, k: 'tangut dictionary lexicon json characters words phonology buddhist verb 6074 19850 6175 1937 837 cc-by-sa flagrain 西夏 詞典 字典 詞彙 音韻 佛教 動詞' },
    { g: 'link', t: 'LipiTeX v0.7.0 — Embedded HMST Standards, UHH AAI M.A. Thesis Template, SyncTeX & Obsidian Studio', s: 'github.com/LeonieGUO/LipiTeX', h: siteConfig.lipiTex.repoUrl, x: 1, k: 'lipitex latex lualatex xelatex sanskrit devanagari iast tibetan tangut ipa critical edition apparatus footnotes hmst hamburg uhh aai masterarbeit thesis template deckblatt eidesstattliche versicherung linter proofreader ming gzhi lexicon codemirror synctex pdfjs obsidian markdown ling-gloss handbook cloud sync cli studio 漢堡大學 亞非學院 碩士論文 模板 排版 校勘 註腳 多語 古籍 規範 校對 手冊 筆記' },
    { g: 'link', t: 'Śruti (श्रुति) v1.2 — Native macOS Tahoe Liquid Glass Voice Assistant, “Hi Śruti” Wake Word, Speak-to-Edit & Trilingual TTS', s: 'github.com/LeonieGUO/sruti', h: siteConfig.sruti.repoUrl, x: 1, k: 'sruti shruti v1.2 liquid glass tahoe wake word hi sruti hands-free siri voice assistant typeless dictation speak-to-edit trilingual mixed-language xiaoxiao sonia seraphina dictionary snippets gemma4 ollama offline macos menu bar quick actions ocr latex bibtex obsidian 液態玻璃 語音喚醒 免鍵盤 語音 助手 離線 聽寫 潤飾 選字改寫 三語 翻譯' },
    { g: 'link', t: 'GitHub Profile', s: 'github.com/LeonieGUO', h: 'https://github.com/LeonieGUO', x: 1 },
    { g: 'link', t: 'Hugging Face Profile', s: 'huggingface.co/XiajieGuo', h: siteConfig.huggingfaceUrl, x: 1, k: 'huggingface hf models weights llm vlm ocr 西夏 模型' },
    { g: 'link', t: 'Vyutpatti Tangut Philology Suite — Hugging Face', s: 'huggingface.co/collections/XiajieGuo/vyutpatti-tangut-philology-suite', h: siteConfig.vyutpattiTangut.hfUrl, x: 1, k: 'huggingface hf collection 4b sft rlvr vlm ocr 西夏 模型 合集' },
    { g: 'link', t: 'Douban Profile', s: 'douban.com/people/ESAurora0726', h: siteConfig.doubanUrl, x: 1, k: '豆瓣' }
  );

  return new Response(JSON.stringify(entries), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
