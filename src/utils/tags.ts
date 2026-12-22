/**
 * Curated scholarly topic taxonomy & classifier for Reading & Marginalia.
 * Organized strictly by philological & linguistic discipline:
 * 古文字學 · 藏學 · 西夏學 · 印度學 · 語言學 · 數位人文
 */

export interface TopicTagDef {
  id: string;
  label: string;
  en: string;
  pattern: RegExp;
}

export const TOPIC_TAGS: TopicTagDef[] = [
  {
    id: '古文字學',
    label: '古文字學',
    en: 'Chinese Paleography',
    pattern:
      /古文字|說文|说文|甲骨|金文|戰國文字|战国文字|戰國竹簡|战国竹简|秦漢璽印|秦汉玺印|璽印|玺印|出土文獻|出土文献|訓詁|训诂|通假|隸定|隶定|裘錫圭|裘先生|魏宜輝|魏老師|魏老师|蔣文|蔣老師|蒋老师|程老師|程老师|陳劍|陈剑|蔣玉斌|崎川隆|于省吾|文字學概要|文字学概要|古文字學簡論|古文字学简论|文字編|文字编|漢字的文化史|汉字的文化史|形體源流|形体源流|聲符|声符|偏旁|小篆|楚簡|楚简|清華簡|清华简|包山|上博|銀雀山|郭店|睡虎地|居延漢簡|居延汉简|馬王堆|马王堆|商代周祭|殷墟|婦好|中山王|字詞關係|字词关系|抽象字|一字分化|讀為|读为|六書|六书|郭夏婕|造字本義|方術正考|方术正考|數術方技|数术方技|田獵動詞|全形拓|全角拓|\{齣\}/i,
  },
  {
    id: '藏學',
    label: '藏學',
    en: 'Tibetology',
    pattern:
      /藏文|藏語|藏语|藏學|藏学|藏傳|藏传|tibetan|tibet|bka['’]|rdzogs|nyingma|sde dge|pelliot|伯希和|王堯|王尧|木雅|八思巴|da drag|thon mi|smra sgo|མི་ཉག་|bialek|hahn|schwieger|schneider|吐蕃|格薩爾|達蘭薩拉|jäschke|dba['’]?\s*bzhed|khye['’]u|ye shes|тибетск|milarepa|鎖喃嚷結|圖齊|瑪尼|[\u0F00-\u0FFF]{2,}/i,
  },
  {
    id: '西夏學',
    label: '西夏學',
    en: 'Tangutology',
    pattern:
      /西夏|tangut|khara-khoto|黑水城|俄藏|碎金|文海|同音|掌中珠|居庸關|居庸关|jūyōngguān|cāṇḍī|mahākāla|инв\.|qianguique|qiangic|vyutpatti|孫伯君|史金波|聶鴻音|韓小忙|向柏霖|jacques|gong xun|龔勳|araka|lcdtt|聶歷山|nevsky|孟列夫|menshikov|賀蘭山下|[\u{17000}-\u{187FF}]/iu,
  },
  {
    id: '印度學',
    label: '印度學',
    en: 'Indology',
    pattern:
      /梵文|梵語|梵语|sanskrit|indolog|印度|altindisch|pāṇini|panini|devanāgarī|天城|巴利|\bpali\b|pāli|gāndhārī|犍陀羅|kharoṣṭhī|佉盧|pratibimba|zimmerman|長老偈|长老偈|中觀|中观|瑜伽行|唯識|唯识|因明|atiśa|阿底峽|密教|tantra|tantric|sādhana|vidyādhara|vedic|吠陀|upaniṣad|vessantara|原始佛教|部派仏教|部派佛教|佛教的傳播|佛教的传播|何謂密教|何谓密教|佛學|佛学|東方佛教|东方佛教|金陵刻經處|gai jatra|[\u0900-\u097F]{2,}/i,
  },
  {
    id: '語言學',
    label: '語言學',
    en: 'Linguistics',
    pattern:
      /語言學|语言学|音韻|音韵|語音學|语音学|句法學|句法学|phonolog|syntax|morpholog|grammar|grammatik|語法|语法|詞族|词族|詞源|词源|etymolog|古音|上古音|中古音|同源詞|同源词|漢藏|汉藏|sino-tibetan|trans-himalayan|converb|ergativ|vowel|tone value|聲調|声调|\brime\b|韻部|韵部|historical linguistics|mathematical methods|newar|尼瓦爾|嘉絨|嘉绒|japhug|tocharian|吐火羅|bactrian|粟特|sogdian|yaghnobi|愛爾蘭語|爱尔兰语|old irish|希臘語|拉丁語|拉丁语|滿文|满文|滿語|满语|蒙古|manchu|回鶻語|wortarten|finalpartikel|syllable|priscian|onomatopoetikum|akkadian|阿卡德語|嗩㖠雜考/i,
  },
  {
    id: '數位人文',
    label: '數位人文',
    en: 'Digital Humanities',
    pattern:
      /vyutpatti|latex|typst|obsidian|rime|yaml|\bocr\b|python|github|\bime\b|輸入法|输入法|字體|字体|unicode|n4694|database|corpus|語料庫|语料库|數位|数字|計算|计算|\bmlx\b|\bllm\b|gemini|prompts?|markdown|font|\bfst\b|finite-state|lcdtt|歷史地圖數位典藏/i,
  },
];

// Explicit curated overrides for essays & moments
const MANUAL_OVERRIDES: Record<string, string[]> = {
  'candi-practice-tangut-state': ['西夏學', '藏學', '印度學'],
  'review-dakai-xixia-wenzi-zhimen': ['西夏學'],
  'review-xixiawen-zaozi-moshi': ['西夏學', '語言學'],
  'review-moji-no-bunkashi': ['古文字學'],
  'review-mathematical-methods-in-linguistics': ['語言學', '數位人文'],
  'review-minguo-shehui-diaocha': [],
  'moment-2026-09-10': [],
  'moment-2026-09-05': [],
  'moment-2026-08-30': ['印度學'],
  'moment-2026-08-04': [],
  'moment-2026-04-14': ['古文字學'],
  'moment-2025-06-29': ['語言學'],
  'moment-2025-06-27': ['藏學', '西夏學', '語言學'],
  'moment-2025-06-15': ['語言學', '西夏學', '藏學'],
  'moment-2025-06-07': ['古文字學'],
  'moment-2025-05-26': ['西夏學', '藏學'],
  'moment-2025-05-16': ['古文字學'],
  'moment-2025-04-09': ['古文字學'],
  'moment-2024-12-20': ['古文字學'],
  'moment-2024-12-13': ['古文字學'],
  'status-6351138792': ['數位人文'],
};

export function classifyTags(fields: (string | undefined | null)[], id?: string): string[] {
  if (id && id in MANUAL_OVERRIDES) {
    return MANUAL_OVERRIDES[id];
  }
  const text = fields.filter(Boolean).join(' ');
  if (!text.trim()) return [];

  const matched: string[] = [];
  for (const tag of TOPIC_TAGS) {
    if (tag.pattern.test(text)) {
      matched.push(tag.id);
    }
  }
  return matched.slice(0, 3);
}
