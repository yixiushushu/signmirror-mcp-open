export interface LenormandCardMeta {
  readonly id: number;
  readonly slug: string;
  readonly name: string;
  readonly nameZh: string;
}

export interface LenormandSpreadDef {
  readonly id:
    | "single"
    | "line3"
    | "line5"
    | "line7"
    | "relationship5"
    | "box9"
    | "grand"
    | "grand8"
    | "custom";
  readonly name: string;
  readonly count: number | null;
  readonly positions: readonly string[] | null;
  readonly layout: readonly (readonly [number, number])[] | null;
}

/**
 * Minimal structural index of the traditional 36-card Lenormand deck.
 * Contains only card identifiers, slugs, and traditional names.
 */
export const LENORMAND_CARDS: readonly LenormandCardMeta[] = [
  {
    "id": 1,
    "slug": "rider",
    "name": "Rider",
    "nameZh": "骑士"
  },
  {
    "id": 2,
    "slug": "clover",
    "name": "Clover",
    "nameZh": "三叶草"
  },
  {
    "id": 3,
    "slug": "ship",
    "name": "Ship",
    "nameZh": "船"
  },
  {
    "id": 4,
    "slug": "house",
    "name": "House",
    "nameZh": "房子"
  },
  {
    "id": 5,
    "slug": "tree",
    "name": "Tree",
    "nameZh": "树"
  },
  {
    "id": 6,
    "slug": "clouds",
    "name": "Clouds",
    "nameZh": "云"
  },
  {
    "id": 7,
    "slug": "snake",
    "name": "Snake",
    "nameZh": "蛇"
  },
  {
    "id": 8,
    "slug": "coffin",
    "name": "Coffin",
    "nameZh": "棺材"
  },
  {
    "id": 9,
    "slug": "bouquet",
    "name": "Bouquet",
    "nameZh": "花束"
  },
  {
    "id": 10,
    "slug": "scythe",
    "name": "Scythe",
    "nameZh": "镰刀"
  },
  {
    "id": 11,
    "slug": "whip",
    "name": "Whip",
    "nameZh": "鞭子"
  },
  {
    "id": 12,
    "slug": "birds",
    "name": "Birds",
    "nameZh": "鸟"
  },
  {
    "id": 13,
    "slug": "child",
    "name": "Child",
    "nameZh": "孩子"
  },
  {
    "id": 14,
    "slug": "fox",
    "name": "Fox",
    "nameZh": "狐狸"
  },
  {
    "id": 15,
    "slug": "bear",
    "name": "Bear",
    "nameZh": "熊"
  },
  {
    "id": 16,
    "slug": "stars",
    "name": "Stars",
    "nameZh": "星星"
  },
  {
    "id": 17,
    "slug": "stork",
    "name": "Stork",
    "nameZh": "鹳"
  },
  {
    "id": 18,
    "slug": "dog",
    "name": "Dog",
    "nameZh": "狗"
  },
  {
    "id": 19,
    "slug": "tower",
    "name": "Tower",
    "nameZh": "塔"
  },
  {
    "id": 20,
    "slug": "garden",
    "name": "Garden",
    "nameZh": "花园"
  },
  {
    "id": 21,
    "slug": "mountain",
    "name": "Mountain",
    "nameZh": "山"
  },
  {
    "id": 22,
    "slug": "crossroads",
    "name": "Crossroads",
    "nameZh": "岔路"
  },
  {
    "id": 23,
    "slug": "mice",
    "name": "Mice",
    "nameZh": "老鼠"
  },
  {
    "id": 24,
    "slug": "heart",
    "name": "Heart",
    "nameZh": "心"
  },
  {
    "id": 25,
    "slug": "ring",
    "name": "Ring",
    "nameZh": "戒指"
  },
  {
    "id": 26,
    "slug": "book",
    "name": "Book",
    "nameZh": "书"
  },
  {
    "id": 27,
    "slug": "letter",
    "name": "Letter",
    "nameZh": "信"
  },
  {
    "id": 28,
    "slug": "man",
    "name": "Man",
    "nameZh": "男人"
  },
  {
    "id": 29,
    "slug": "woman",
    "name": "Woman",
    "nameZh": "女人"
  },
  {
    "id": 30,
    "slug": "lilies",
    "name": "Lilies",
    "nameZh": "百合"
  },
  {
    "id": 31,
    "slug": "sun",
    "name": "Sun",
    "nameZh": "太阳"
  },
  {
    "id": 32,
    "slug": "moon",
    "name": "Moon",
    "nameZh": "月亮"
  },
  {
    "id": 33,
    "slug": "key",
    "name": "Key",
    "nameZh": "钥匙"
  },
  {
    "id": 34,
    "slug": "fish",
    "name": "Fish",
    "nameZh": "鱼"
  },
  {
    "id": 35,
    "slug": "anchor",
    "name": "Anchor",
    "nameZh": "锚"
  },
  {
    "id": 36,
    "slug": "cross",
    "name": "Cross",
    "nameZh": "十字架"
  }
] as const;

export const LENORMAND_CARDS_BY_ID: ReadonlyMap<number, LenormandCardMeta> = new Map(
  LENORMAND_CARDS.map((card) => [card.id, card]),
);

export const LENORMAND_CARDS_BY_SLUG: ReadonlyMap<string, LenormandCardMeta> = new Map(
  LENORMAND_CARDS.map((card) => [card.slug, card]),
);

export const LENORMAND_SPREADS: readonly LenormandSpreadDef[] = [
  {
    "id": "single",
    "name": "Single Card",
    "count": 1,
    "positions": [
      "Focus"
    ],
    "layout": [
      [
        0,
        0
      ]
    ]
  },
  {
    "id": "line3",
    "name": "Three-card Line",
    "count": 3,
    "positions": [
      "Subject",
      "Development",
      "Outcome"
    ],
    "layout": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        0
      ]
    ]
  },
  {
    "id": "line5",
    "name": "Five-card Line",
    "count": 5,
    "positions": [
      "Position 1",
      "Position 2",
      "Core",
      "Position 4",
      "Position 5"
    ],
    "layout": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        0
      ],
      [
        3,
        0
      ],
      [
        4,
        0
      ]
    ]
  },
  {
    "id": "line7",
    "name": "Seven-card Line",
    "count": 7,
    "positions": [
      "Position 1",
      "Position 2",
      "Position 3",
      "Position 4",
      "Position 5",
      "Position 6",
      "Position 7"
    ],
    "layout": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        0
      ],
      [
        3,
        0
      ],
      [
        4,
        0
      ],
      [
        5,
        0
      ],
      [
        6,
        0
      ]
    ]
  },
  {
    "id": "relationship5",
    "name": "Relationship",
    "count": 5,
    "positions": [
      "Your state",
      "Their state",
      "The connection",
      "The obstacle",
      "The direction"
    ],
    "layout": [
      [
        0,
        0
      ],
      [
        2,
        0
      ],
      [
        1,
        1
      ],
      [
        0,
        2
      ],
      [
        2,
        2
      ]
    ]
  },
  {
    "id": "box9",
    "name": "Nine-card Box",
    "count": 9,
    "positions": [
      "Position 1",
      "Position 2",
      "Position 3",
      "Position 4",
      "Center",
      "Position 6",
      "Position 7",
      "Position 8",
      "Position 9"
    ],
    "layout": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        0
      ],
      [
        0,
        1
      ],
      [
        1,
        1
      ],
      [
        2,
        1
      ],
      [
        0,
        2
      ],
      [
        1,
        2
      ],
      [
        2,
        2
      ]
    ]
  },
  {
    "id": "grand",
    "name": "Grand Tableau · 4 × 9",
    "count": 36,
    "positions": null,
    "layout": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        0
      ],
      [
        3,
        0
      ],
      [
        4,
        0
      ],
      [
        5,
        0
      ],
      [
        6,
        0
      ],
      [
        7,
        0
      ],
      [
        8,
        0
      ],
      [
        0,
        1
      ],
      [
        1,
        1
      ],
      [
        2,
        1
      ],
      [
        3,
        1
      ],
      [
        4,
        1
      ],
      [
        5,
        1
      ],
      [
        6,
        1
      ],
      [
        7,
        1
      ],
      [
        8,
        1
      ],
      [
        0,
        2
      ],
      [
        1,
        2
      ],
      [
        2,
        2
      ],
      [
        3,
        2
      ],
      [
        4,
        2
      ],
      [
        5,
        2
      ],
      [
        6,
        2
      ],
      [
        7,
        2
      ],
      [
        8,
        2
      ],
      [
        0,
        3
      ],
      [
        1,
        3
      ],
      [
        2,
        3
      ],
      [
        3,
        3
      ],
      [
        4,
        3
      ],
      [
        5,
        3
      ],
      [
        6,
        3
      ],
      [
        7,
        3
      ],
      [
        8,
        3
      ]
    ]
  },
  {
    "id": "grand8",
    "name": "Grand Tableau · 8 + 4",
    "count": 36,
    "positions": null,
    "layout": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        0
      ],
      [
        3,
        0
      ],
      [
        4,
        0
      ],
      [
        5,
        0
      ],
      [
        6,
        0
      ],
      [
        7,
        0
      ],
      [
        0,
        1
      ],
      [
        1,
        1
      ],
      [
        2,
        1
      ],
      [
        3,
        1
      ],
      [
        4,
        1
      ],
      [
        5,
        1
      ],
      [
        6,
        1
      ],
      [
        7,
        1
      ],
      [
        0,
        2
      ],
      [
        1,
        2
      ],
      [
        2,
        2
      ],
      [
        3,
        2
      ],
      [
        4,
        2
      ],
      [
        5,
        2
      ],
      [
        6,
        2
      ],
      [
        7,
        2
      ],
      [
        0,
        3
      ],
      [
        1,
        3
      ],
      [
        2,
        3
      ],
      [
        3,
        3
      ],
      [
        4,
        3
      ],
      [
        5,
        3
      ],
      [
        6,
        3
      ],
      [
        7,
        3
      ],
      [
        2,
        4
      ],
      [
        3,
        4
      ],
      [
        4,
        4
      ],
      [
        5,
        4
      ]
    ]
  },
  {
    "id": "custom",
    "name": "Custom",
    "count": null,
    "positions": null,
    "layout": null
  }
] as const;

export const LENORMAND_SPREADS_BY_ID: ReadonlyMap<string, LenormandSpreadDef> = new Map(
  LENORMAND_SPREADS.map((spread) => [spread.id, spread]),
);
