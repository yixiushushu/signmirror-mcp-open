export interface HexagramMeta {
  readonly id: number;
  readonly key: string;
  readonly symbol: string;
  readonly pinyin: string;
  readonly name: string;
  readonly nameZh: string;
}

/**
 * Minimal public-domain index of the 64 I Ching hexagrams (King Wen sequence).
 * Binary keys run bottom-to-top (position 1 -> position 6; "1" = yang, "0" = yin).
 */
export const HEXAGRAMS: readonly HexagramMeta[] = [
  {
    "id": 1,
    "key": "111111",
    "symbol": "䷀",
    "pinyin": "qian",
    "name": "The Creative",
    "nameZh": "乾为天"
  },
  {
    "id": 2,
    "key": "000000",
    "symbol": "䷁",
    "pinyin": "kun",
    "name": "The Receptive",
    "nameZh": "坤为地"
  },
  {
    "id": 3,
    "key": "100010",
    "symbol": "䷂",
    "pinyin": "zhun",
    "name": "Difficulty at the Beginning",
    "nameZh": "水雷屯"
  },
  {
    "id": 4,
    "key": "010001",
    "symbol": "䷃",
    "pinyin": "meng",
    "name": "Youthful Folly",
    "nameZh": "山水蒙"
  },
  {
    "id": 5,
    "key": "111010",
    "symbol": "䷄",
    "pinyin": "xu",
    "name": "Waiting",
    "nameZh": "水天需"
  },
  {
    "id": 6,
    "key": "010111",
    "symbol": "䷅",
    "pinyin": "song",
    "name": "Conflict",
    "nameZh": "天水讼"
  },
  {
    "id": 7,
    "key": "010000",
    "symbol": "䷆",
    "pinyin": "shi",
    "name": "The Army",
    "nameZh": "地水师"
  },
  {
    "id": 8,
    "key": "000010",
    "symbol": "䷇",
    "pinyin": "bi",
    "name": "Holding Together",
    "nameZh": "水地比"
  },
  {
    "id": 9,
    "key": "111011",
    "symbol": "䷈",
    "pinyin": "xiao-xu",
    "name": "The Taming Power of the Small",
    "nameZh": "风天小畜"
  },
  {
    "id": 10,
    "key": "110111",
    "symbol": "䷉",
    "pinyin": "lu",
    "name": "Treading",
    "nameZh": "天泽履"
  },
  {
    "id": 11,
    "key": "111000",
    "symbol": "䷊",
    "pinyin": "tai",
    "name": "Peace",
    "nameZh": "地天泰"
  },
  {
    "id": 12,
    "key": "000111",
    "symbol": "䷋",
    "pinyin": "pi",
    "name": "Standstill",
    "nameZh": "天地否"
  },
  {
    "id": 13,
    "key": "101111",
    "symbol": "䷌",
    "pinyin": "tong-ren",
    "name": "Fellowship",
    "nameZh": "天火同人"
  },
  {
    "id": 14,
    "key": "111101",
    "symbol": "䷍",
    "pinyin": "da-you",
    "name": "Great Possession",
    "nameZh": "火天大有"
  },
  {
    "id": 15,
    "key": "001000",
    "symbol": "䷎",
    "pinyin": "qian",
    "name": "Modesty",
    "nameZh": "地山谦"
  },
  {
    "id": 16,
    "key": "000100",
    "symbol": "䷏",
    "pinyin": "yu",
    "name": "Enthusiasm",
    "nameZh": "雷地豫"
  },
  {
    "id": 17,
    "key": "100110",
    "symbol": "䷐",
    "pinyin": "sui",
    "name": "Following",
    "nameZh": "泽雷随"
  },
  {
    "id": 18,
    "key": "011001",
    "symbol": "䷑",
    "pinyin": "gu",
    "name": "Work on What Has Been Spoiled",
    "nameZh": "山风蛊"
  },
  {
    "id": 19,
    "key": "110000",
    "symbol": "䷒",
    "pinyin": "lin",
    "name": "Approach",
    "nameZh": "地泽临"
  },
  {
    "id": 20,
    "key": "000011",
    "symbol": "䷓",
    "pinyin": "guan",
    "name": "Contemplation",
    "nameZh": "风地观"
  },
  {
    "id": 21,
    "key": "100101",
    "symbol": "䷔",
    "pinyin": "shi-ke",
    "name": "Biting Through",
    "nameZh": "火雷噬嗑"
  },
  {
    "id": 22,
    "key": "101001",
    "symbol": "䷕",
    "pinyin": "bi",
    "name": "Grace",
    "nameZh": "山火贲"
  },
  {
    "id": 23,
    "key": "000001",
    "symbol": "䷖",
    "pinyin": "bo",
    "name": "Splitting Apart",
    "nameZh": "山地剥"
  },
  {
    "id": 24,
    "key": "100000",
    "symbol": "䷗",
    "pinyin": "fu",
    "name": "Return",
    "nameZh": "地雷复"
  },
  {
    "id": 25,
    "key": "100111",
    "symbol": "䷘",
    "pinyin": "wu-wang",
    "name": "Innocence",
    "nameZh": "天雷无妄"
  },
  {
    "id": 26,
    "key": "111001",
    "symbol": "䷙",
    "pinyin": "da-chu",
    "name": "The Taming Power of the Great",
    "nameZh": "山天大畜"
  },
  {
    "id": 27,
    "key": "100001",
    "symbol": "䷚",
    "pinyin": "yi",
    "name": "Nourishment",
    "nameZh": "山雷颐"
  },
  {
    "id": 28,
    "key": "011110",
    "symbol": "䷛",
    "pinyin": "da-guo",
    "name": "Preponderance of the Great",
    "nameZh": "泽风大过"
  },
  {
    "id": 29,
    "key": "010010",
    "symbol": "䷜",
    "pinyin": "kan",
    "name": "The Abysmal",
    "nameZh": "坎为水"
  },
  {
    "id": 30,
    "key": "101101",
    "symbol": "䷝",
    "pinyin": "li",
    "name": "The Clinging",
    "nameZh": "离为火"
  },
  {
    "id": 31,
    "key": "001110",
    "symbol": "䷞",
    "pinyin": "xian",
    "name": "Influence",
    "nameZh": "泽山咸"
  },
  {
    "id": 32,
    "key": "011100",
    "symbol": "䷟",
    "pinyin": "heng",
    "name": "Duration",
    "nameZh": "雷风恒"
  },
  {
    "id": 33,
    "key": "001111",
    "symbol": "䷠",
    "pinyin": "dun",
    "name": "Retreat",
    "nameZh": "天山遁"
  },
  {
    "id": 34,
    "key": "111100",
    "symbol": "䷡",
    "pinyin": "da-zhuang",
    "name": "The Power of the Great",
    "nameZh": "雷天大壮"
  },
  {
    "id": 35,
    "key": "000101",
    "symbol": "䷢",
    "pinyin": "jin",
    "name": "Progress",
    "nameZh": "火地晋"
  },
  {
    "id": 36,
    "key": "101000",
    "symbol": "䷣",
    "pinyin": "ming-yi",
    "name": "Darkening of the Light",
    "nameZh": "地火明夷"
  },
  {
    "id": 37,
    "key": "101011",
    "symbol": "䷤",
    "pinyin": "jia-ren",
    "name": "The Family",
    "nameZh": "风火家人"
  },
  {
    "id": 38,
    "key": "110101",
    "symbol": "䷥",
    "pinyin": "kui",
    "name": "Opposition",
    "nameZh": "火泽睽"
  },
  {
    "id": 39,
    "key": "001010",
    "symbol": "䷦",
    "pinyin": "jian",
    "name": "Obstruction",
    "nameZh": "水山蹇"
  },
  {
    "id": 40,
    "key": "010100",
    "symbol": "䷧",
    "pinyin": "jie",
    "name": "Deliverance",
    "nameZh": "雷水解"
  },
  {
    "id": 41,
    "key": "110001",
    "symbol": "䷨",
    "pinyin": "sun",
    "name": "Decrease",
    "nameZh": "山泽损"
  },
  {
    "id": 42,
    "key": "100011",
    "symbol": "䷩",
    "pinyin": "yi",
    "name": "Increase",
    "nameZh": "风雷益"
  },
  {
    "id": 43,
    "key": "111110",
    "symbol": "䷪",
    "pinyin": "guai",
    "name": "Breakthrough",
    "nameZh": "泽天夬"
  },
  {
    "id": 44,
    "key": "011111",
    "symbol": "䷫",
    "pinyin": "gou",
    "name": "Coming to Meet",
    "nameZh": "天风姤"
  },
  {
    "id": 45,
    "key": "000110",
    "symbol": "䷬",
    "pinyin": "cui",
    "name": "Gathering Together",
    "nameZh": "泽地萃"
  },
  {
    "id": 46,
    "key": "011000",
    "symbol": "䷭",
    "pinyin": "sheng",
    "name": "Pushing Upward",
    "nameZh": "地风升"
  },
  {
    "id": 47,
    "key": "010110",
    "symbol": "䷮",
    "pinyin": "kun",
    "name": "Oppression",
    "nameZh": "泽水困"
  },
  {
    "id": 48,
    "key": "011010",
    "symbol": "䷯",
    "pinyin": "jing",
    "name": "The Well",
    "nameZh": "水风井"
  },
  {
    "id": 49,
    "key": "101110",
    "symbol": "䷰",
    "pinyin": "ge",
    "name": "Revolution",
    "nameZh": "泽火革"
  },
  {
    "id": 50,
    "key": "011101",
    "symbol": "䷱",
    "pinyin": "ding",
    "name": "The Cauldron",
    "nameZh": "火风鼎"
  },
  {
    "id": 51,
    "key": "100100",
    "symbol": "䷲",
    "pinyin": "zhen",
    "name": "The Arousing",
    "nameZh": "震为雷"
  },
  {
    "id": 52,
    "key": "001001",
    "symbol": "䷳",
    "pinyin": "gen",
    "name": "Keeping Still",
    "nameZh": "艮为山"
  },
  {
    "id": 53,
    "key": "001011",
    "symbol": "䷴",
    "pinyin": "jian",
    "name": "Development",
    "nameZh": "风山渐"
  },
  {
    "id": 54,
    "key": "110100",
    "symbol": "䷵",
    "pinyin": "gui-mei",
    "name": "The Marrying Maiden",
    "nameZh": "雷泽归妹"
  },
  {
    "id": 55,
    "key": "101100",
    "symbol": "䷶",
    "pinyin": "feng",
    "name": "Abundance",
    "nameZh": "雷火丰"
  },
  {
    "id": 56,
    "key": "001101",
    "symbol": "䷷",
    "pinyin": "lu",
    "name": "The Wanderer",
    "nameZh": "火山旅"
  },
  {
    "id": 57,
    "key": "011011",
    "symbol": "䷸",
    "pinyin": "xun",
    "name": "The Gentle",
    "nameZh": "巽为风"
  },
  {
    "id": 58,
    "key": "110110",
    "symbol": "䷹",
    "pinyin": "dui",
    "name": "The Joyous",
    "nameZh": "兑为泽"
  },
  {
    "id": 59,
    "key": "010011",
    "symbol": "䷺",
    "pinyin": "huan",
    "name": "Dispersion",
    "nameZh": "风水涣"
  },
  {
    "id": 60,
    "key": "110010",
    "symbol": "䷻",
    "pinyin": "jie",
    "name": "Limitation",
    "nameZh": "水泽节"
  },
  {
    "id": 61,
    "key": "110011",
    "symbol": "䷼",
    "pinyin": "zhong-fu",
    "name": "Inner Truth",
    "nameZh": "风泽中孚"
  },
  {
    "id": 62,
    "key": "001100",
    "symbol": "䷽",
    "pinyin": "xiao-guo",
    "name": "Preponderance of the Small",
    "nameZh": "雷山小过"
  },
  {
    "id": 63,
    "key": "101010",
    "symbol": "䷾",
    "pinyin": "ji-ji",
    "name": "After Completion",
    "nameZh": "水火既济"
  },
  {
    "id": 64,
    "key": "010101",
    "symbol": "䷿",
    "pinyin": "wei-ji",
    "name": "Before Completion",
    "nameZh": "火水未济"
  }
] as const;

export const HEXAGRAMS_BY_KEY: ReadonlyMap<string, HexagramMeta> = new Map(
  HEXAGRAMS.map((entry) => [entry.key, entry]),
);

export const HEXAGRAMS_BY_ID: ReadonlyMap<number, HexagramMeta> = new Map(
  HEXAGRAMS.map((entry) => [entry.id, entry]),
);
