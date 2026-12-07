// 船橋市 保育所等の受入れ可能性・昨年ボーダー一覧
// 出典はすべて船橋市公式サイト（市が 2026-11-20 に公表したデータ）。
//  - 令和9年4月 受入れ可能性一覧（R09_04_ukeirelist.xlsx）
//  - 令和9年1月 受入れ可能性一覧（R09_01_ukeirelist.xlsx）
//  - 令和8年4月1次 利用承諾者の人数・最低点数一覧表（0804ichijiborder.pdf）
// 点数ルールは「令和9年度（2027年度）保育所等利用調整基準 早見表」
// （https://www.city.funabashi.lg.jp/kodomo/hoiku/002/p093501.html 掲載、R09kijun.pdf）、
// 月次日程は「2027年 保育所等の利用調整に関する日程表」（2026/12/1公表、chosei-nitei-R9.pdf）による。
// 数値は市公表のまま。評判スコア・口コミは方針で載せない。

export const NURSERY_META = {
  sourceDate: "2026-11-20",
  sourceDateLabel: "令和8年11月20日時点の市公表データ",
  aprListLabel: "令和9年4月 受入れ可能性一覧",
  janListLabel: "令和9年1月 受入れ可能性一覧",
  borderListLabel: "令和8年4月1次 利用承諾者の人数・最低点数一覧表",
  aprSourceUrl: "https://www.city.funabashi.lg.jp/kodomo/hoiku/002/p060892.html",
  borderSourceUrl: "https://www.city.funabashi.lg.jp/kodomo/hoiku/002/p093501.html",
  scheduleSourceUrl: "https://www.city.funabashi.lg.jp/kodomo/hoiku/002/p054970.html",
  pointRuleUrl: "https://www.city.funabashi.lg.jp/kodomo/hoiku/002/p093501.html",
  contactPhone: "047-436-2330",
  contactName: "船橋市役所 保育入園課 入園係",
  aprDeadline: "2026-11-30",
  aprDeadlineLabel: "令和9年4月入所の申込締切は 2026年11月30日（月）で終了しました",
  totalApr: 3537,
  totalAprLabel: "令和9年4月の受入れ予定は全市で 3,537人（家庭的保育事業者を除くと 3,530人）",
};

// 2027年5月以降の月次入所の申込日程（市「2027年 保育所等の利用調整に関する日程表」2026/12/1公表）。
// 受付終了日は郵送・オンライン（マイナポータル）・窓口共通。受付開始日は申込書の受付開始。
export const MONTHLY_SCHEDULE = [
  { entry: "2027年5月1日", applyFrom: "2027年2月1日（月）", deadline: "2027年3月25日（木）", meeting: "2027年4月12日（月）" },
  { entry: "2027年6月1日", applyFrom: "2027年3月1日（月）", deadline: "2027年4月23日（金）", meeting: "2027年5月13日（木）" },
  { entry: "2027年7月1日", applyFrom: "2027年4月1日（木）", deadline: "2027年5月25日（火）", meeting: "2027年6月10日（木）" },
  { entry: "2027年8月1日", applyFrom: "2027年5月6日（木）", deadline: "2027年6月25日（金）", meeting: "2027年7月12日（月）" },
  { entry: "2027年9月1日", applyFrom: "2027年6月1日（火）", deadline: "2027年7月23日（金）", meeting: "2027年8月12日（木）" },
  { entry: "2027年10月1日", applyFrom: "2027年7月1日（木）", deadline: "2027年8月25日（水）", meeting: "2027年9月10日（金）" },
  { entry: "2027年11月1日", applyFrom: "2027年8月2日（月）", deadline: "2027年9月24日（金）", meeting: "2027年10月13日（水）" },
  { entry: "2027年12月1日", applyFrom: "2027年9月1日（水）", deadline: "2027年10月25日（月）", meeting: "2027年11月11日（木）" },
];

// 基本点（保護者1人分。市「令和9年度 保育所等利用調整基準 早見表」より）
// 労働（休憩時間を含む）の月労働時間ごとの点数。夫婦2人分の合計が基本点。
export const BASE_POINTS = [
  { hours: "月160時間以上", points: 100 },
  { hours: "月150時間以上", points: 95 },
  { hours: "月140時間以上", points: 90 },
  { hours: "月130時間以上", points: 85 },
  { hours: "月120時間以上", points: 80 },
  { hours: "月110時間以上", points: 75 },
  { hours: "月100時間以上", points: 70 },
  { hours: "月90時間以上", points: 65 },
  { hours: "月80時間以上", points: 60 },
  { hours: "月70時間以上", points: 55 },
  { hours: "月64時間以上", points: 50 },
];

export const NURSERY_AREAS = [
  "船橋駅周辺",
  "南船橋駅周辺",
  "新船橋駅周辺",
  "市場・宮本周辺",
  "東船橋周辺",
  "夏見周辺",
  "本中山周辺",
  "西船橋駅周辺",
  "塚田駅・行田周辺",
  "馬込沢駅・藤原周辺",
  "船橋法典駅周辺",
  "前原周辺",
  "三山周辺",
  "薬円台周辺",
  "習志野台周辺",
  "芝山・飯山満周辺",
  "坪井周辺",
  "高根台・新高根周辺",
  "金杉周辺",
  "二和・三咲周辺",
  "神保町・豊富町周辺",
  "小室周辺",
  "家庭的保育事業者（市内各地）"
];

export const NURSERY_FACILITIES = [
  {
    "area": "船橋駅周辺",
    "type": "公立 保育園",
    "linked": true,
    "name": "湊町保育園",
    "address": "湊町１",
    "capacity": 271,
    "apr": {
      "0": 3,
      "1": 29,
      "2": 2,
      "3": 9,
      "4": 7,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": 1,
      "4": null,
      "5": 13
    },
    "border": {
      "0": {
        "accepted": 5,
        "minPoints": 220,
        "adj2": 50
      },
      "1": {
        "accepted": 25,
        "minPoints": 220,
        "adj2": 35
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 6,
        "minPoints": 200,
        "adj2": 50
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "船橋駅周辺",
    "type": "公立 保育園",
    "linked": false,
    "name": "千鳥保育園",
    "address": "南本町１３",
    "capacity": 213,
    "apr": {
      "0": 3,
      "1": 23,
      "2": 0,
      "3": 4,
      "4": 13,
      "5": 3
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": 16,
      "4": 8,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 23,
        "minPoints": 200,
        "adj2": 40
      },
      "2": {
        "accepted": 2,
        "minPoints": 230,
        "adj2": 50
      },
      "3": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": 2,
        "minPoints": 200,
        "adj2": 40
      },
      "5": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "船橋駅周辺",
    "type": "公立 保育園",
    "linked": false,
    "name": "中央保育園",
    "address": "本町４",
    "capacity": 209,
    "apr": {
      "0": 3,
      "1": 30,
      "2": 0,
      "3": 1,
      "4": 2,
      "5": 0
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 29,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 6,
        "minPoints": 180,
        "adj2": 50
      },
      "3": {
        "accepted": 5,
        "minPoints": 150,
        "adj2": 40
      },
      "4": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 40
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "船橋駅周辺",
    "type": "公立 保育園",
    "linked": true,
    "name": "本町保育園",
    "address": "本町６",
    "capacity": 140,
    "apr": {
      "0": 3,
      "1": 12,
      "2": 0,
      "3": 7,
      "4": 0,
      "5": 5
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 13,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 2,
        "minPoints": 195,
        "adj2": 45
      },
      "4": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "船橋駅周辺",
    "type": "公立 保育園",
    "linked": true,
    "name": "海神第一保育園",
    "address": "海神２",
    "capacity": 244,
    "apr": {
      "0": 3,
      "1": 19,
      "2": 0,
      "3": 10,
      "4": 10,
      "5": 10
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 240,
        "adj2": 50
      },
      "1": {
        "accepted": 29,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 5,
        "minPoints": 220,
        "adj2": 50
      },
      "3": {
        "accepted": 4,
        "minPoints": 230,
        "adj2": 50
      },
      "4": {
        "accepted": 2,
        "minPoints": 130,
        "adj2": 40
      },
      "5": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "船橋駅周辺",
    "type": "公立 保育園",
    "linked": true,
    "name": "海神第二保育園",
    "address": "本町１",
    "capacity": 73,
    "apr": {
      "0": 3,
      "1": 7,
      "2": 1,
      "3": 1,
      "4": 3,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 35
      },
      "1": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "船橋駅周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "船橋どろんこ保育園",
    "address": "本町６",
    "capacity": 110,
    "apr": {
      "0": 6,
      "1": 4,
      "2": 2,
      "3": 3,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": 1,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 4,
        "minPoints": 240,
        "adj2": 50
      },
      "2": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 50
      },
      "3": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 50
      },
      "4": {
        "accepted": 2,
        "minPoints": 200,
        "adj2": 40
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "船橋駅周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "船橋どろんこ保育園 分園",
    "address": "本町５",
    "capacity": 30,
    "apr": {
      "0": 6,
      "1": 4,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 185,
        "adj2": 50
      },
      "1": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "船橋駅周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "ここみ保育園",
    "address": "海神１",
    "capacity": 40,
    "apr": {
      "0": 3,
      "1": 5,
      "2": null,
      "3": null,
      "4": 2,
      "5": 1
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": 2,
      "4": 1,
      "5": 1
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 130,
        "adj2": 40
      },
      "1": {
        "accepted": 5,
        "minPoints": 185,
        "adj2": 50
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "船橋駅周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "共同保育所　子どもの家",
    "address": "本町５",
    "capacity": 50,
    "apr": {
      "0": 5,
      "1": 5,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 5,
        "minPoints": 130,
        "adj2": 40
      },
      "1": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "船橋駅周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "（仮称）AIAI　NURSERY 東海神",
    "address": "海神２",
    "capacity": 60,
    "apr": {
      "0": 3,
      "1": 10,
      "2": 11,
      "3": 12,
      "4": 12,
      "5": 12
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "船橋駅周辺",
    "type": "私立 認定こども園",
    "linked": true,
    "name": "そらまめこども園 船橋駅前",
    "address": "本町１",
    "capacity": 99,
    "apr": {
      "0": 9,
      "1": 3,
      "2": 6,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 9,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 3,
        "minPoints": 250,
        "adj2": 40
      },
      "2": {
        "accepted": 6,
        "minPoints": 200,
        "adj2": 50
      },
      "3": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 50
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "船橋駅周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "パルパステル保育園",
    "address": "本町５",
    "capacity": 12,
    "apr": {
      "0": null,
      "1": 5,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 6,
        "minPoints": 210,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "船橋駅周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "うみのほいくえん",
    "address": "湊町２",
    "capacity": 19,
    "apr": {
      "0": 6,
      "1": 0,
      "2": 1,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "船橋駅周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "京進のほいくえん　HOPPA船橋駅園",
    "address": "本町４",
    "capacity": 12,
    "apr": {
      "0": 4,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "船橋駅周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "保育ルーム　サンライズ船橋",
    "address": "本町１",
    "capacity": 18,
    "apr": {
      "0": 4,
      "1": 3,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 130,
        "adj2": 50
      },
      "1": {
        "accepted": 4,
        "minPoints": 195,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "船橋駅周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "プチリック船橋駅北口園",
    "address": "本町６",
    "capacity": 19,
    "apr": {
      "0": 3,
      "1": 5,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": 1,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 6,
        "minPoints": 130,
        "adj2": 40
      },
      "2": {
        "accepted": 6,
        "minPoints": 120,
        "adj2": 50
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "船橋駅周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "プチリック本町通り園",
    "address": "本町４",
    "capacity": 19,
    "apr": {
      "0": 3,
      "1": 5,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": 1,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 210,
        "adj2": 40
      },
      "1": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 3,
        "minPoints": 130,
        "adj2": 50
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "南船橋駅周辺",
    "type": "公立 保育園",
    "linked": false,
    "name": "若松保育園",
    "address": "若松2",
    "capacity": 168,
    "apr": {
      "0": 3,
      "1": 17,
      "2": 3,
      "3": 2,
      "4": 3,
      "5": 6
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": 10,
      "4": 11,
      "5": 5
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 14,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 3,
        "minPoints": 185,
        "adj2": 40
      },
      "4": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "南船橋駅周辺",
    "type": "公立 保育園",
    "linked": false,
    "name": "浜町保育園",
    "address": "浜町１",
    "capacity": 134,
    "apr": {
      "0": 3,
      "1": 12,
      "2": 0,
      "3": 8,
      "4": 11,
      "5": 7
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 11,
        "minPoints": 130,
        "adj2": 50
      },
      "2": {
        "accepted": 3,
        "minPoints": 210,
        "adj2": 35
      },
      "3": {
        "accepted": 2,
        "minPoints": 175,
        "adj2": 50
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "南船橋駅周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "南船橋保育園",
    "address": "若松２",
    "capacity": 130,
    "apr": {
      "0": 6,
      "1": 8,
      "2": 3,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 8,
        "minPoints": 230,
        "adj2": 35
      },
      "2": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 50
      },
      "3": {
        "accepted": 2,
        "minPoints": 230,
        "adj2": 50
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "南船橋駅周辺",
    "type": "私立 認定こども園",
    "linked": false,
    "name": "若松幼稚園",
    "address": "若松２",
    "capacity": 24,
    "apr": {
      "0": null,
      "1": null,
      "2": null,
      "3": 8,
      "4": 5,
      "5": 3
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": 5,
      "4": 3,
      "5": 3
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "新船橋駅周辺",
    "type": "私立 保育園",
    "linked": true,
    "name": "プレスクール・ベル",
    "address": "海神４",
    "capacity": 60,
    "apr": {
      "0": null,
      "1": null,
      "2": null,
      "3": 1,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 4,
        "minPoints": 200,
        "adj2": 50
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "新船橋駅周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "ベル・ナーサリー・アスール",
    "address": "海神３",
    "capacity": 60,
    "apr": {
      "0": 3,
      "1": 4,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 9,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "新船橋駅周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "ゆいまーる保育園",
    "address": "北本町１",
    "capacity": 130,
    "apr": {
      "0": 6,
      "1": 6,
      "2": null,
      "3": 6,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": 4,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 9,
        "minPoints": 185,
        "adj2": 50
      },
      "1": {
        "accepted": 9,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "新船橋駅周辺",
    "type": "私立 保育園",
    "linked": true,
    "name": "ミアヘルサ保育園ひびき新船橋",
    "address": "海神３",
    "capacity": 100,
    "apr": {
      "0": 6,
      "1": 8,
      "2": 1,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 8,
        "minPoints": 230,
        "adj2": 50
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 3,
        "minPoints": 215,
        "adj2": 40
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "新船橋駅周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "そらまめ保育園 新船橋",
    "address": "北本町１",
    "capacity": 90,
    "apr": {
      "0": 9,
      "1": null,
      "2": 9,
      "3": 1,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 9,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": 9,
        "minPoints": 195,
        "adj2": 50
      },
      "3": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "新船橋駅周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "新船橋ここわ保育園",
    "address": "海神５",
    "capacity": 70,
    "apr": {
      "0": 5,
      "1": 7,
      "2": 0,
      "3": 0,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 200,
        "adj2": 40
      },
      "1": {
        "accepted": 7,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "新船橋駅周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "ポポラー千葉新船橋園",
    "address": "北本町１",
    "capacity": 40,
    "apr": {
      "0": 3,
      "1": 4,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 4,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "新船橋駅周辺",
    "type": "私立 保育園",
    "linked": true,
    "name": "ミアヘルサ保育園ひびき新船橋北",
    "address": "山手１",
    "capacity": 75,
    "apr": {
      "0": 6,
      "1": 6,
      "2": 1,
      "3": 4,
      "4": null,
      "5": null
    },
    "jan": {
      "0": 2,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 4,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 3,
        "minPoints": 175,
        "adj2": 50
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "新船橋駅周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "ミアヘルサ保育園ひびき新船橋第二",
    "address": "山手１",
    "capacity": 19,
    "apr": {
      "0": 6,
      "1": 1,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "新船橋駅周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "ひなぎく保育園",
    "address": "海神４",
    "capacity": 17,
    "apr": {
      "0": null,
      "1": 6,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": 1,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 6,
        "minPoints": 130,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "市場・宮本周辺",
    "type": "公立 保育園",
    "linked": true,
    "name": "宮本第一保育園",
    "address": "宮本６",
    "capacity": 126,
    "apr": {
      "0": 3,
      "1": 4,
      "2": 0,
      "3": null,
      "4": 6,
      "5": 11
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 7,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 40
      },
      "3": {
        "accepted": 2,
        "minPoints": 200,
        "adj2": 50
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "市場・宮本周辺",
    "type": "公立 保育園",
    "linked": false,
    "name": "宮本第二保育園",
    "address": "宮本８",
    "capacity": 168,
    "apr": {
      "0": 3,
      "1": 9,
      "2": 0,
      "3": 13,
      "4": 2,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": 1,
      "4": 1,
      "5": 1
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 10,
        "minPoints": 180,
        "adj2": 50
      },
      "2": {
        "accepted": 6,
        "minPoints": 180,
        "adj2": 50
      },
      "3": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "市場・宮本周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "みどり保育園",
    "address": "市場４",
    "capacity": 110,
    "apr": {
      "0": 5,
      "1": 3,
      "2": 6,
      "3": 5,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": 2,
      "2": null,
      "3": null,
      "4": 1,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 30
      },
      "1": {
        "accepted": 5,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 3,
        "minPoints": 230,
        "adj2": 50
      },
      "3": {
        "accepted": 2,
        "minPoints": 250,
        "adj2": 40
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "市場・宮本周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "船橋ピコレール保育園",
    "address": "宮本２",
    "capacity": 60,
    "apr": {
      "0": 3,
      "1": 10,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": 1,
      "4": null,
      "5": 1
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "市場・宮本周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "AIAI NURSERY 宮本",
    "address": "宮本３",
    "capacity": 74,
    "apr": {
      "0": 9,
      "1": 6,
      "2": null,
      "3": null,
      "4": 2,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": 1,
      "3": 2,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 190,
        "adj2": 40
      },
      "1": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "市場・宮本周辺",
    "type": "私立 保育園",
    "linked": true,
    "name": "まなびの森保育園 船橋競馬場駅前",
    "address": "宮本９",
    "capacity": 140,
    "apr": {
      "0": 6,
      "1": 19,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": 1,
      "4": null,
      "5": 2
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 50
      },
      "1": {
        "accepted": 16,
        "minPoints": 130,
        "adj2": 35
      },
      "2": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 30
      },
      "3": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "4": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "市場・宮本周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "ブルゥミング保育園",
    "address": "宮本１",
    "capacity": 70,
    "apr": {
      "0": 6,
      "1": 6,
      "2": null,
      "3": null,
      "4": null,
      "5": 1
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": 3,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 210,
        "adj2": 40
      },
      "1": {
        "accepted": 6,
        "minPoints": 165,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "東船橋周辺",
    "type": "私立 保育園",
    "linked": true,
    "name": "敬心ゆめ保育園",
    "address": "東船橋３",
    "capacity": 120,
    "apr": {
      "0": 14,
      "1": 6,
      "2": 2,
      "3": null,
      "4": null,
      "5": 2
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": 1,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 15,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 7,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 2,
        "minPoints": 240,
        "adj2": 60
      },
      "3": {
        "accepted": 3,
        "minPoints": 245,
        "adj2": 40
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "東船橋周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "東船橋ちとせ保育園",
    "address": "東船橋１",
    "capacity": 100,
    "apr": {
      "0": 15,
      "1": 1,
      "2": 1,
      "3": null,
      "4": 1,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 14,
        "minPoints": 150,
        "adj2": 50
      },
      "1": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": 2,
        "minPoints": 240,
        "adj2": 50
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "東船橋周辺",
    "type": "私立 保育園",
    "linked": true,
    "name": "グリュック保育園",
    "address": "東船橋１",
    "capacity": 60,
    "apr": {
      "0": 4,
      "1": 6,
      "2": 0,
      "3": 0,
      "4": 2,
      "5": 3
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": 3,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 4,
        "minPoints": 220,
        "adj2": 50
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "東船橋周辺",
    "type": "私立 保育園",
    "linked": true,
    "name": "まなびの森保育園 東船橋",
    "address": "東船橋１",
    "capacity": 80,
    "apr": {
      "0": 3,
      "1": 14,
      "2": null,
      "3": 2,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 14,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 3,
        "minPoints": 255,
        "adj2": 40
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "東船橋周辺",
    "type": "私立 保育園",
    "linked": true,
    "name": "まなびの森りんごのき保育園",
    "address": "東船橋１",
    "capacity": 30,
    "apr": {
      "0": 2,
      "1": 4,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "東船橋周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "東船橋雲母保育園",
    "address": "東船橋３",
    "capacity": 60,
    "apr": {
      "0": 6,
      "1": 4,
      "2": 1,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": 1,
      "4": null,
      "5": 3
    },
    "border": {
      "0": {
        "accepted": 4,
        "minPoints": 185,
        "adj2": 40
      },
      "1": {
        "accepted": 4,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 40
      },
      "3": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "東船橋周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "東船橋色葉保育園",
    "address": "東船橋４",
    "capacity": 11,
    "apr": {
      "0": 2,
      "1": 2,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 4,
        "minPoints": 180,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "東船橋周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "こりんご保育園",
    "address": "東船橋１",
    "capacity": 12,
    "apr": {
      "0": 2,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "東船橋周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "キッズフィールド東船橋駅前園",
    "address": "東船橋４",
    "capacity": 19,
    "apr": {
      "0": 3,
      "1": 6,
      "2": 1,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 5,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "夏見周辺",
    "type": "公立 保育園",
    "linked": false,
    "name": "夏見第一保育園",
    "address": "夏見４",
    "capacity": 147,
    "apr": {
      "0": 3,
      "1": 15,
      "2": 2,
      "3": 10,
      "4": 12,
      "5": 3
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 240,
        "adj2": 50
      },
      "1": {
        "accepted": 16,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 2,
        "minPoints": 240,
        "adj2": 40
      },
      "3": {
        "accepted": 2,
        "minPoints": 200,
        "adj2": 50
      },
      "4": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "夏見周辺",
    "type": "公立 保育園",
    "linked": false,
    "name": "夏見第二保育園",
    "address": "夏見台４",
    "capacity": 150,
    "apr": {
      "0": 3,
      "1": 2,
      "2": 0,
      "3": 11,
      "4": 6,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 12,
        "minPoints": 195,
        "adj2": 40
      },
      "2": {
        "accepted": 3,
        "minPoints": 250,
        "adj2": 40
      },
      "3": {
        "accepted": 3,
        "minPoints": 200,
        "adj2": 40
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "夏見周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "ククルなかよし保育園",
    "address": "夏見２",
    "capacity": 130,
    "apr": {
      "0": 6,
      "1": 6,
      "2": 6,
      "3": 1,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 230,
        "adj2": 50
      },
      "1": {
        "accepted": 6,
        "minPoints": 230,
        "adj2": 40
      },
      "2": {
        "accepted": 4,
        "minPoints": 220,
        "adj2": 40
      },
      "3": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "夏見周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "Milky Way International Nursery School 新船橋校",
    "address": "夏見３",
    "capacity": 80,
    "apr": {
      "0": 6,
      "1": 6,
      "2": 0,
      "3": 4,
      "4": 2,
      "5": 0
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "夏見周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "夏見台保育園",
    "address": "夏見台２",
    "capacity": 60,
    "apr": {
      "0": 10,
      "1": 1,
      "2": 1,
      "3": 4,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 10,
        "minPoints": 160,
        "adj2": 50
      },
      "1": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 50
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "夏見周辺",
    "type": "私立 認定こども園",
    "linked": false,
    "name": "船橋旭こども園",
    "address": "夏見台５",
    "capacity": 90,
    "apr": {
      "0": 6,
      "1": 4,
      "2": 3,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": 1,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 4,
        "minPoints": 120,
        "adj2": 40
      },
      "1": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "3": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "本中山周辺",
    "type": "公立 保育園",
    "linked": false,
    "name": "本中山保育園",
    "address": "本中山５",
    "capacity": 155,
    "apr": {
      "0": 3,
      "1": 12,
      "2": 0,
      "3": 12,
      "4": 4,
      "5": 0
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 235,
        "adj2": 50
      },
      "1": {
        "accepted": 14,
        "minPoints": 175,
        "adj2": 40
      },
      "2": {
        "accepted": 4,
        "minPoints": 190,
        "adj2": 50
      },
      "3": {
        "accepted": 2,
        "minPoints": 150,
        "adj2": 40
      },
      "4": {
        "accepted": 2,
        "minPoints": 190,
        "adj2": 50
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "本中山周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "中山あけぼの保育園",
    "address": "本中山３",
    "capacity": 170,
    "apr": {
      "0": 17,
      "1": 15,
      "2": 1,
      "3": 1,
      "4": null,
      "5": 2
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 17,
        "minPoints": 120,
        "adj2": 40
      },
      "1": {
        "accepted": 13,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 2,
        "minPoints": 200,
        "adj2": 40
      },
      "3": {
        "accepted": 3,
        "minPoints": 180,
        "adj2": 50
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "本中山周辺",
    "type": "私立 保育園",
    "linked": true,
    "name": "弥生保育園",
    "address": "本中山３",
    "capacity": 130,
    "apr": {
      "0": 10,
      "1": 10,
      "2": 1,
      "3": 2,
      "4": 2,
      "5": 2
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 9,
        "minPoints": 120,
        "adj2": 40
      },
      "1": {
        "accepted": 12,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "本中山周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "みそら保育園",
    "address": "東中山２",
    "capacity": 90,
    "apr": {
      "0": 5,
      "1": 4,
      "2": 4,
      "3": 1,
      "4": 0,
      "5": 0
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 5,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 5,
        "minPoints": 230,
        "adj2": 30
      },
      "2": {
        "accepted": 3,
        "minPoints": 200,
        "adj2": 40
      },
      "3": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "本中山周辺",
    "type": "私立 保育園",
    "linked": true,
    "name": "さくら保育園",
    "address": "二子町４７４",
    "capacity": 120,
    "apr": {
      "0": 6,
      "1": 9,
      "2": 5,
      "3": 1,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": 1
    },
    "border": {
      "0": {
        "accepted": 9,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 5,
        "minPoints": 200,
        "adj2": 40
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "本中山周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "すくすくの杜コトニア西船橋園",
    "address": "東中山１",
    "capacity": 90,
    "apr": {
      "0": 6,
      "1": 8,
      "2": 1,
      "3": null,
      "4": 2,
      "5": 5
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": 3,
      "4": 4,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 175,
        "adj2": 50
      },
      "1": {
        "accepted": 7,
        "minPoints": 200,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "西船橋駅周辺",
    "type": "公立 保育園",
    "linked": true,
    "name": "西船保育園",
    "address": "西船６",
    "capacity": 150,
    "apr": {
      "0": 3,
      "1": 7,
      "2": 0,
      "3": 6,
      "4": 0,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 20,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 5,
        "minPoints": 200,
        "adj2": 50
      },
      "3": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "西船橋駅周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "西船みどり保育園",
    "address": "西船１",
    "capacity": 55,
    "apr": {
      "0": 1,
      "1": 3,
      "2": 2,
      "3": 1,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 40
      },
      "3": {
        "accepted": 2,
        "minPoints": 190,
        "adj2": 40
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "西船橋駅周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "海神南保育園",
    "address": "海神町南１",
    "capacity": 70,
    "apr": {
      "0": null,
      "1": 10,
      "2": 4,
      "3": 2,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 10,
        "minPoints": 210,
        "adj2": 50
      },
      "2": {
        "accepted": 2,
        "minPoints": 215,
        "adj2": 40
      },
      "3": {
        "accepted": 2,
        "minPoints": 260,
        "adj2": 50
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "西船橋駅周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "リサ保育園",
    "address": "海神町南１",
    "capacity": 90,
    "apr": {
      "0": 10,
      "1": 4,
      "2": null,
      "3": null,
      "4": null,
      "5": 1
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": 1,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 10,
        "minPoints": 185,
        "adj2": 40
      },
      "1": {
        "accepted": 5,
        "minPoints": 220,
        "adj2": 50
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 2,
        "minPoints": 230,
        "adj2": 45
      },
      "4": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "西船橋駅周辺",
    "type": "私立 保育園",
    "linked": true,
    "name": "えがおの森保育園・にしふなばし",
    "address": "本郷町４３０",
    "capacity": 90,
    "apr": {
      "0": 6,
      "1": 9,
      "2": null,
      "3": 2,
      "4": 2,
      "5": 1
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": 2,
      "4": 1,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 9,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 40
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "西船橋駅周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "AIAI NURSERY 西船橋",
    "address": "西船５",
    "capacity": 60,
    "apr": {
      "0": 4,
      "1": 3,
      "2": 4,
      "3": null,
      "4": 1,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 3,
        "minPoints": 240,
        "adj2": 50
      },
      "2": {
        "accepted": 4,
        "minPoints": 195,
        "adj2": 50
      },
      "3": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "西船橋駅周辺",
    "type": "私立 保育園",
    "linked": true,
    "name": "西船橋すきっぷ保育園",
    "address": "西船４",
    "capacity": 65,
    "apr": {
      "0": 6,
      "1": 6,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "西船橋駅周辺",
    "type": "私立 保育園",
    "linked": true,
    "name": "たんぽぽ西船橋駅前保育園",
    "address": "印内町６３１",
    "capacity": 80,
    "apr": {
      "0": 6,
      "1": 4,
      "2": 2,
      "3": 2,
      "4": 2,
      "5": 2
    },
    "jan": {
      "0": null,
      "1": 1,
      "2": null,
      "3": 2,
      "4": 2,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 50
      },
      "2": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 40
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "西船橋駅周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "たんぽぽ海神町南保育園",
    "address": "海神町南１",
    "capacity": 60,
    "apr": {
      "0": 6,
      "1": 4,
      "2": null,
      "3": 1,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 150,
        "adj2": 40
      },
      "1": {
        "accepted": 4,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "西船橋駅周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "西船橋雲母保育園",
    "address": "本郷町４５６",
    "capacity": 60,
    "apr": {
      "0": 6,
      "1": 4,
      "2": 1,
      "3": null,
      "4": 1,
      "5": 3
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": 2,
      "4": 3,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 4,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 2,
        "minPoints": 190,
        "adj2": 50
      },
      "3": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "西船橋駅周辺",
    "type": "私立 保育園",
    "linked": true,
    "name": "そらまめ保育園 西船橋",
    "address": "海神６",
    "capacity": 75,
    "apr": {
      "0": 9,
      "1": 3,
      "2": null,
      "3": 2,
      "4": 1,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": 1,
      "4": null,
      "5": 1
    },
    "border": {
      "0": {
        "accepted": 7,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 3,
        "minPoints": 240,
        "adj2": 50
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "西船橋駅周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "Gakkenほいくえん西船橋",
    "address": "二子町６１０",
    "capacity": 19,
    "apr": {
      "0": 5,
      "1": 4,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 2,
        "minPoints": 120,
        "adj2": 40
      },
      "1": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "西船橋駅周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "リップル保育園西船橋",
    "address": "葛飾町２",
    "capacity": 19,
    "apr": {
      "0": 3,
      "1": 6,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 35
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "塚田駅・行田周辺",
    "type": "公立 保育園",
    "linked": false,
    "name": "行田保育園",
    "address": "行田３",
    "capacity": 200,
    "apr": {
      "0": 3,
      "1": 16,
      "2": 0,
      "3": 6,
      "4": 1,
      "5": 4
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": 4,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 230,
        "adj2": 50
      },
      "1": {
        "accepted": 22,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 10,
        "minPoints": 200,
        "adj2": 50
      },
      "3": {
        "accepted": 12,
        "minPoints": 130,
        "adj2": 50
      },
      "4": {
        "accepted": 2,
        "minPoints": 200,
        "adj2": 40
      },
      "5": {
        "accepted": 2,
        "minPoints": 200,
        "adj2": 50
      }
    }
  },
  {
    "area": "塚田駅・行田周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "しらゆり保育園",
    "address": "北本町２",
    "capacity": 100,
    "apr": {
      "0": 2,
      "1": 5,
      "2": 6,
      "3": 5,
      "4": 4,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 230,
        "adj2": 40
      },
      "1": {
        "accepted": 5,
        "minPoints": 240,
        "adj2": 50
      },
      "2": {
        "accepted": 7,
        "minPoints": 200,
        "adj2": 50
      },
      "3": {
        "accepted": 5,
        "minPoints": 170,
        "adj2": 40
      },
      "4": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 50
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "塚田駅・行田周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "ベル・ナーサリー",
    "address": "行田１",
    "capacity": 50,
    "apr": {
      "0": 3,
      "1": 11,
      "2": 1,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 4,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 10,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "塚田駅・行田周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "アリスなかよし保育園",
    "address": "西船２",
    "capacity": 70,
    "apr": {
      "0": 5,
      "1": 4,
      "2": 6,
      "3": 3,
      "4": 1,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "塚田駅・行田周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "印内保育園",
    "address": "印内２",
    "capacity": 60,
    "apr": {
      "0": 3,
      "1": 3,
      "2": 0,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 5,
        "minPoints": 160,
        "adj2": 40
      },
      "1": {
        "accepted": 4,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "塚田駅・行田周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "なないろ保育園",
    "address": "行田１",
    "capacity": 100,
    "apr": {
      "0": 6,
      "1": 9,
      "2": 3,
      "3": 3,
      "4": null,
      "5": 1
    },
    "jan": {
      "0": 2,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 215,
        "adj2": 35
      },
      "1": {
        "accepted": 7,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "3": {
        "accepted": 2,
        "minPoints": 125,
        "adj2": 50
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "塚田駅・行田周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "あまねの杜保育園",
    "address": "行田２",
    "capacity": 160,
    "apr": {
      "0": 13,
      "1": 6,
      "2": 5,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 15,
        "minPoints": 200,
        "adj2": 40
      },
      "1": {
        "accepted": 6,
        "minPoints": 240,
        "adj2": 50
      },
      "2": {
        "accepted": 5,
        "minPoints": 220,
        "adj2": 40
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "塚田駅・行田周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "塚田ここわ保育園",
    "address": "北本町２",
    "capacity": 70,
    "apr": {
      "0": 6,
      "1": 9,
      "2": 0,
      "3": 0,
      "4": 0,
      "5": 0
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 9,
        "minPoints": 220,
        "adj2": 50
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "塚田駅・行田周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "太陽の子 塚田保育園",
    "address": "行田町３５２",
    "capacity": 75,
    "apr": {
      "0": 6,
      "1": 6,
      "2": null,
      "3": 5,
      "4": null,
      "5": 1
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 45
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 4,
        "minPoints": 210,
        "adj2": 40
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "塚田駅・行田周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "ラブキッズ",
    "address": "行田３",
    "capacity": 70,
    "apr": {
      "0": 3,
      "1": 7,
      "2": 0,
      "3": 1,
      "4": 4,
      "5": 1
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 240,
        "adj2": 50
      },
      "1": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "塚田駅・行田周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "ベル・ナーサリー 塚田",
    "address": "行田１",
    "capacity": 110,
    "apr": {
      "0": 3,
      "1": 6,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 12,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "塚田駅・行田周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "新船橋みつぼし保育園",
    "address": "北本町２",
    "capacity": 35,
    "apr": {
      "0": 3,
      "1": 2,
      "2": 2,
      "3": 4,
      "4": 7,
      "5": 2
    },
    "jan": {
      "0": null,
      "1": null,
      "2": 2,
      "3": 2,
      "4": 2,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "塚田駅・行田周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "（仮称）船橋塚田雲母保育園",
    "address": "前貝塚町",
    "capacity": 60,
    "apr": {
      "0": 3,
      "1": 9,
      "2": 9,
      "3": 13,
      "4": 13,
      "5": 13
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "塚田駅・行田周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "リトル・清和",
    "address": "前貝塚町",
    "capacity": 15,
    "apr": {
      "0": null,
      "1": 5,
      "2": 5,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 5,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 5,
        "minPoints": 220,
        "adj2": 40
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "塚田駅・行田周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "ハートフルキッズ塚田保育園",
    "address": "前貝塚町",
    "capacity": 19,
    "apr": {
      "0": 4,
      "1": 4,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": 1,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 9,
        "minPoints": 205,
        "adj2": 40
      },
      "2": {
        "accepted": 4,
        "minPoints": 125,
        "adj2": 50
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "塚田駅・行田周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "（仮称）みつぼしルーム塚田",
    "address": "北本町２",
    "capacity": 19,
    "apr": {
      "0": 3,
      "1": 8,
      "2": 8,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "馬込沢駅・藤原周辺",
    "type": "公立 保育園",
    "linked": false,
    "name": "若葉保育園",
    "address": "藤原７",
    "capacity": 163,
    "apr": {
      "0": 3,
      "1": 22,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 230,
        "adj2": 50
      },
      "1": {
        "accepted": 26,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "3": {
        "accepted": 2,
        "minPoints": 230,
        "adj2": 50
      },
      "4": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "馬込沢駅・藤原周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "てまり保育園",
    "address": "藤原５",
    "capacity": 100,
    "apr": {
      "0": 6,
      "1": 5,
      "2": 3,
      "3": 1,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 5,
        "minPoints": 240,
        "adj2": 50
      },
      "1": {
        "accepted": 6,
        "minPoints": 240,
        "adj2": 50
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "馬込沢駅・藤原周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "ロータス保育園",
    "address": "藤原５",
    "capacity": 60,
    "apr": {
      "0": 5,
      "1": 3,
      "2": 3,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 4,
        "minPoints": 150,
        "adj2": 50
      },
      "1": {
        "accepted": 3,
        "minPoints": 240,
        "adj2": 50
      },
      "2": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 45
      },
      "3": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "馬込沢駅・藤原周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "丸山旭保育園",
    "address": "丸山５",
    "capacity": 60,
    "apr": {
      "0": 3,
      "1": null,
      "2": 2,
      "3": 1,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": 1,
      "3": 1,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 50
      },
      "1": {
        "accepted": 4,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "馬込沢駅・藤原周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "船橋光の子保育園",
    "address": "丸山１",
    "capacity": 50,
    "apr": {
      "0": 3,
      "1": 8,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 5,
        "minPoints": 140,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "馬込沢駅・藤原周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "船橋法典小学校前雲母保育園",
    "address": "上山町２",
    "capacity": 60,
    "apr": {
      "0": 4,
      "1": 4,
      "2": 1,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 4,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 5,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 3,
        "minPoints": 125,
        "adj2": 50
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "馬込沢駅・藤原周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "オーチャード・キッズ船橋馬込沢園",
    "address": "藤原７",
    "capacity": 43,
    "apr": {
      "0": 3,
      "1": 6,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 5,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 2,
        "minPoints": 140,
        "adj2": 50
      },
      "3": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 40
      },
      "4": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "馬込沢駅・藤原周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "船橋馬込公園前雲母保育園",
    "address": "馬込西２",
    "capacity": 60,
    "apr": {
      "0": 3,
      "1": 8,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 8,
        "minPoints": 220,
        "adj2": 50
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "馬込沢駅・藤原周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "船橋馬込沢西雲母保育園",
    "address": "上山町３",
    "capacity": 40,
    "apr": {
      "0": 3,
      "1": 6,
      "2": 1,
      "3": 4,
      "4": 2,
      "5": 5
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 9,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 9,
        "minPoints": 160,
        "adj2": 50
      },
      "3": {
        "accepted": 9,
        "minPoints": 230,
        "adj2": 50
      },
      "4": {
        "accepted": 8,
        "minPoints": 130,
        "adj2": 40
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "馬込沢駅・藤原周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "健伸むぎの子保育園",
    "address": "丸山５",
    "capacity": 19,
    "apr": {
      "0": 2,
      "1": 8,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 4,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "馬込沢駅・藤原周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "ハートフルキッズ馬込沢保育園",
    "address": "藤原7",
    "capacity": 19,
    "apr": {
      "0": 3,
      "1": 9,
      "2": 0,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 2,
        "minPoints": 130,
        "adj2": 50
      },
      "1": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "船橋法典駅周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "ローゼンかみやま保育園",
    "address": "上山町２",
    "capacity": 90,
    "apr": {
      "0": 8,
      "1": 5,
      "2": 2,
      "3": 2,
      "4": 2,
      "5": 1
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 200,
        "adj2": 40
      },
      "1": {
        "accepted": 4,
        "minPoints": 230,
        "adj2": 50
      },
      "2": {
        "accepted": 4,
        "minPoints": 180,
        "adj2": 40
      },
      "3": {
        "accepted": 3,
        "minPoints": 200,
        "adj2": 50
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "船橋法典駅周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "こでまり保育園",
    "address": "藤原２",
    "capacity": 50,
    "apr": {
      "0": 4,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "船橋法典駅周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "船橋法典すきっぷ保育園",
    "address": "藤原１",
    "capacity": 65,
    "apr": {
      "0": 6,
      "1": 6,
      "2": null,
      "3": 2,
      "4": 0,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 120,
        "adj2": 40
      },
      "1": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 50
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "船橋法典駅周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "AIAI NURSERY 船橋法典",
    "address": "上山町１",
    "capacity": 60,
    "apr": {
      "0": 6,
      "1": 5,
      "2": null,
      "3": 3,
      "4": 1,
      "5": 1
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 4,
        "minPoints": 140,
        "adj2": 50
      },
      "1": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 50
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 4,
        "minPoints": 140,
        "adj2": 50
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "船橋法典駅周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "COSMOS　kids campus 船橋（旧：船橋うめのき保育園）",
    "address": "上山町１",
    "capacity": 60,
    "apr": {
      "0": 6,
      "1": 2,
      "2": 2,
      "3": null,
      "4": 1,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": 1
    },
    "border": {
      "0": {
        "accepted": 7,
        "minPoints": 120,
        "adj2": 50
      },
      "1": {
        "accepted": 2,
        "minPoints": 240,
        "adj2": 50
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "前原周辺",
    "type": "公立 保育園",
    "linked": true,
    "name": "二宮保育園",
    "address": "前原西６",
    "capacity": 195,
    "apr": {
      "0": 3,
      "1": 20,
      "2": 10,
      "3": 4,
      "4": 1,
      "5": 3
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 16,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "3": {
        "accepted": 4,
        "minPoints": 220,
        "adj2": 40
      },
      "4": {
        "accepted": 2,
        "minPoints": 185,
        "adj2": 50
      },
      "5": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "前原周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "前原保育園",
    "address": "前原西８",
    "capacity": 50,
    "apr": {
      "0": 3,
      "1": 2,
      "2": 2,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": 2,
      "2": 2,
      "3": 3,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "前原周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "前原ひまわり保育園",
    "address": "前原西４",
    "capacity": 110,
    "apr": {
      "0": 9,
      "1": 8,
      "2": 4,
      "3": 4,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 9,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 5,
        "minPoints": 230,
        "adj2": 40
      },
      "2": {
        "accepted": 4,
        "minPoints": 220,
        "adj2": 40
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "前原周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "たちばな保育園",
    "address": "前原西２",
    "capacity": 130,
    "apr": {
      "0": 9,
      "1": 15,
      "2": 0,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": 1,
      "2": 1,
      "3": null,
      "4": null,
      "5": 2
    },
    "border": {
      "0": {
        "accepted": 9,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 15,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": 2,
        "minPoints": 200,
        "adj2": 50
      },
      "5": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "前原周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "船橋ハーモニー保育園",
    "address": "前原東５",
    "capacity": 105,
    "apr": {
      "0": 9,
      "1": 9,
      "2": null,
      "3": 3,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 9,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 9,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 3,
        "minPoints": 230,
        "adj2": 40
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "前原周辺",
    "type": "私立 保育園",
    "linked": true,
    "name": "ゆめのもり保育園",
    "address": "前原西７",
    "capacity": 60,
    "apr": {
      "0": 8,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 8,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "前原周辺",
    "type": "私立 保育園",
    "linked": true,
    "name": "ゆめわかば保育園",
    "address": "前原東２",
    "capacity": 70,
    "apr": {
      "0": 8,
      "1": 4,
      "2": null,
      "3": 1,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 5,
        "minPoints": 180,
        "adj2": 40
      },
      "1": {
        "accepted": 2,
        "minPoints": 240,
        "adj2": 50
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "前原周辺",
    "type": "私立 保育園",
    "linked": true,
    "name": "京進のほいくえん　HOPPA前原西",
    "address": "前原西４",
    "capacity": 70,
    "apr": {
      "0": 5,
      "1": 5,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 5,
        "minPoints": 185,
        "adj2": 40
      },
      "1": {
        "accepted": 5,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "前原周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "東船橋ひなた保育園",
    "address": "中野木２",
    "capacity": 60,
    "apr": {
      "0": 3,
      "1": 6,
      "2": 3,
      "3": 1,
      "4": 2,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": 1,
      "3": 2,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 4,
        "minPoints": 210,
        "adj2": 50
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "前原周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "つだぬま保育園",
    "address": "前原東１",
    "capacity": 40,
    "apr": {
      "0": 6,
      "1": 4,
      "2": 2,
      "3": 3,
      "4": 1,
      "5": 3
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": 1,
      "4": 1,
      "5": 1
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "前原周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "AIAI NURSERY 船橋前原",
    "address": "前原西７",
    "capacity": 40,
    "apr": {
      "0": 3,
      "1": 5,
      "2": 1,
      "3": 1,
      "4": null,
      "5": 1
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": 1,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 210,
        "adj2": 50
      },
      "1": {
        "accepted": 10,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 11,
        "minPoints": 125,
        "adj2": 50
      },
      "3": {
        "accepted": 12,
        "minPoints": 130,
        "adj2": 40
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "前原周辺",
    "type": "私立 認定こども園",
    "linked": false,
    "name": "認定こども園おひさま",
    "address": "前原西６",
    "capacity": 60,
    "apr": {
      "0": 3,
      "1": 4,
      "2": 3,
      "3": 4,
      "4": 3,
      "5": 1
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": 1,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 2,
        "minPoints": 200,
        "adj2": 40
      },
      "1": {
        "accepted": 4,
        "minPoints": 220,
        "adj2": 50
      },
      "2": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "3": {
        "accepted": 3,
        "minPoints": 200,
        "adj2": 50
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "前原周辺",
    "type": "私立 認定こども園",
    "linked": false,
    "name": "モンテッソーリたんぽぽ子供の家",
    "address": "前原西４",
    "capacity": 25,
    "apr": {
      "0": null,
      "1": null,
      "2": null,
      "3": 10,
      "4": 1,
      "5": 1
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 8,
        "minPoints": 90,
        "adj2": 50
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "前原周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "保育ルームキューティー",
    "address": "前原東５",
    "capacity": 19,
    "apr": {
      "0": 3,
      "1": 5,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 3,
        "minPoints": 110,
        "adj2": 60
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "前原周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "京進のほいくえん　HOPPA津田沼園",
    "address": "前原西２",
    "capacity": 19,
    "apr": {
      "0": 3,
      "1": 5,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 5,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "前原周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "りりぱっとナーサリー津田沼園",
    "address": "前原西２",
    "capacity": 19,
    "apr": {
      "0": 3,
      "1": 5,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": 1,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 6,
        "minPoints": 180,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "前原周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "前原ベイビーズ保育園",
    "address": "前原東５",
    "capacity": 19,
    "apr": {
      "0": 3,
      "1": 3,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 2,
        "minPoints": 180,
        "adj2": 40
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "前原周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "中台リトルナーサリー",
    "address": "前原東４",
    "capacity": 12,
    "apr": {
      "0": null,
      "1": 6,
      "2": 2,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": 1,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 5,
        "minPoints": 130,
        "adj2": 50
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "前原周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "（仮称）ハートフルキッズ前原保育園",
    "address": "前原西７",
    "capacity": 19,
    "apr": {
      "0": 3,
      "1": 9,
      "2": 10,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "三山周辺",
    "type": "公立 保育園",
    "linked": true,
    "name": "三山保育園",
    "address": "三山６",
    "capacity": 162,
    "apr": {
      "0": 3,
      "1": 17,
      "2": 6,
      "3": 12,
      "4": 4,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": 0,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 11,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 7,
        "minPoints": 110,
        "adj2": 40
      },
      "4": {
        "accepted": 2,
        "minPoints": 215,
        "adj2": 40
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "三山周辺",
    "type": "私立 保育園",
    "linked": true,
    "name": "三山つくし保育園",
    "address": "三山９",
    "capacity": 90,
    "apr": {
      "0": 9,
      "1": 3,
      "2": null,
      "3": 1,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": 0,
      "3": 2,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 5,
        "minPoints": 170,
        "adj2": 40
      },
      "1": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "三山周辺",
    "type": "私立 認定こども園",
    "linked": false,
    "name": "田喜野井旭こども園",
    "address": "田喜野井４",
    "capacity": 60,
    "apr": {
      "0": 6,
      "1": 6,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 230,
        "adj2": 50
      },
      "1": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "三山周辺",
    "type": "私立 認定こども園",
    "linked": false,
    "name": "（仮称）幼保連携型認定こども園　たきのい幼稚園",
    "address": "田喜野井６",
    "capacity": 29,
    "apr": {
      "0": null,
      "1": 5,
      "2": 6,
      "3": 6,
      "4": 6,
      "5": 6
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "三山周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "すずらん保育園",
    "address": "三山３",
    "capacity": 19,
    "apr": {
      "0": 3,
      "1": 3,
      "2": 3,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": 1,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 210,
        "adj2": 50
      },
      "1": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 35
      },
      "2": {
        "accepted": 2,
        "minPoints": 90,
        "adj2": 40
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "薬円台周辺",
    "type": "私立 保育園",
    "linked": true,
    "name": "めぐみ保育園",
    "address": "薬円台４",
    "capacity": 222,
    "apr": {
      "0": 6,
      "1": 8,
      "2": 10,
      "3": 3,
      "4": 8,
      "5": 2
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 230,
        "adj2": 40
      },
      "1": {
        "accepted": 7,
        "minPoints": 240,
        "adj2": 50
      },
      "2": {
        "accepted": 12,
        "minPoints": 200,
        "adj2": 50
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "薬円台周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "薬園台・学びの保育園",
    "address": "薬円台５",
    "capacity": 71,
    "apr": {
      "0": 7,
      "1": 3,
      "2": 6,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 7,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 3,
        "minPoints": 240,
        "adj2": 50
      },
      "2": {
        "accepted": 7,
        "minPoints": 220,
        "adj2": 40
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "薬円台周辺",
    "type": "私立 保育園",
    "linked": true,
    "name": "にじいろ保育園薬円台",
    "address": "薬円台１",
    "capacity": 77,
    "apr": {
      "0": 6,
      "1": 5,
      "2": 1,
      "3": 1,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 5,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "薬円台周辺",
    "type": "私立 認定こども園",
    "linked": true,
    "name": "認定こども園大浜幼稚園",
    "address": "薬円台４",
    "capacity": 130,
    "apr": {
      "0": null,
      "1": 15,
      "2": null,
      "3": 18,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 15,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 11,
        "minPoints": 210,
        "adj2": 50
      },
      "4": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": 2,
        "minPoints": 210,
        "adj2": 50
      }
    }
  },
  {
    "area": "薬円台周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "ひだまり滝台保育園",
    "address": "滝台１",
    "capacity": 18,
    "apr": {
      "0": 4,
      "1": 3,
      "2": 1,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "薬円台周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "ひだまり保育園",
    "address": "薬円台６",
    "capacity": 18,
    "apr": {
      "0": 4,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 165,
        "adj2": 35
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 35
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "習志野台周辺",
    "type": "公立 保育園",
    "linked": true,
    "name": "習志野台第一保育園",
    "address": "習志野台２",
    "capacity": 248,
    "apr": {
      "0": 2,
      "1": 29,
      "2": 1,
      "3": 3,
      "4": 2,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 30,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 8,
        "minPoints": 220,
        "adj2": 35
      },
      "3": {
        "accepted": 5,
        "minPoints": 230,
        "adj2": 45
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "習志野台周辺",
    "type": "公立 保育園",
    "linked": true,
    "name": "習志野台第二保育園",
    "address": "習志野台６",
    "capacity": 152,
    "apr": {
      "0": 3,
      "1": 18,
      "2": 0,
      "3": 7,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 21,
        "minPoints": 200,
        "adj2": 40
      },
      "2": {
        "accepted": 5,
        "minPoints": 220,
        "adj2": 35
      },
      "3": {
        "accepted": 2,
        "minPoints": 230,
        "adj2": 50
      },
      "4": {
        "accepted": 2,
        "minPoints": 230,
        "adj2": 50
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "習志野台周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "アンデルセン保育園",
    "address": "習志野台７",
    "capacity": 120,
    "apr": {
      "0": 12,
      "1": 2,
      "2": 4,
      "3": 3,
      "4": 1,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 130,
        "adj2": 40
      },
      "1": {
        "accepted": 7,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 3,
        "minPoints": 210,
        "adj2": 40
      },
      "3": {
        "accepted": 5,
        "minPoints": 230,
        "adj2": 50
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "習志野台周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "アンデルセン第二保育園",
    "address": "習志野台５",
    "capacity": 70,
    "apr": {
      "0": 3,
      "1": 1,
      "2": 1,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 195,
        "adj2": 40
      },
      "1": {
        "accepted": 3,
        "minPoints": 240,
        "adj2": 50
      },
      "2": {
        "accepted": 2,
        "minPoints": 210,
        "adj2": 50
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "習志野台周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "まこと保育園 分園",
    "address": "習志野台２",
    "capacity": 29,
    "apr": {
      "0": 2,
      "1": 4,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 2,
        "minPoints": 150,
        "adj2": 35
      },
      "1": {
        "accepted": 4,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "習志野台周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "アポロンの丘",
    "address": "習志野台２",
    "capacity": 48,
    "apr": {
      "0": 8,
      "1": 6,
      "2": 3,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 7,
        "minPoints": 175,
        "adj2": 50
      },
      "1": {
        "accepted": 5,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "習志野台周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "AIAI NURSERY 北習志野",
    "address": "西習志野３",
    "capacity": 56,
    "apr": {
      "0": 6,
      "1": 4,
      "2": 1,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 4,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "習志野台周辺",
    "type": "私立 保育園",
    "linked": true,
    "name": "船橋こどもの木保育園",
    "address": "西習志野２",
    "capacity": 60,
    "apr": {
      "0": 3,
      "1": 7,
      "2": 2,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 240,
        "adj2": 50
      },
      "1": {
        "accepted": 7,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "習志野台周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "（仮称）プチリック習志野台園",
    "address": "習志野台１",
    "capacity": 60,
    "apr": {
      "0": 3,
      "1": 12,
      "2": 14,
      "3": 17,
      "4": 17,
      "5": 17
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "習志野台周辺",
    "type": "私立 認定こども園",
    "linked": false,
    "name": "（仮称）認定こども園 瑞穂幼稚園",
    "address": "習志野台４",
    "capacity": 30,
    "apr": {
      "0": null,
      "1": null,
      "2": null,
      "3": 10,
      "4": 10,
      "5": 10
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "習志野台周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "クレヨンキッズ北習志野園",
    "address": "習志野台１",
    "capacity": 19,
    "apr": {
      "0": null,
      "1": 11,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "習志野台周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "ひかり保育園",
    "address": "習志野台４",
    "capacity": 18,
    "apr": {
      "0": 4,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 4,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "習志野台周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "すくすく北習志野ほいくえん",
    "address": "習志野台３",
    "capacity": 19,
    "apr": {
      "0": 3,
      "1": 5,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 6,
        "minPoints": 140,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "習志野台周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "保育ステーション　ハミングバード",
    "address": "習志野台３",
    "capacity": 19,
    "apr": {
      "0": null,
      "1": 9,
      "2": 1,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 8,
        "minPoints": 215,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "習志野台周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "スクルドエンジェル 船橋日大前園",
    "address": "習志野台７",
    "capacity": 19,
    "apr": {
      "0": 3,
      "1": 5,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 2,
        "minPoints": 130,
        "adj2": 45
      },
      "1": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 30
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "習志野台周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "ハートフルキッズ習志野台保育園",
    "address": "習志野台２",
    "capacity": 19,
    "apr": {
      "0": 3,
      "1": 6,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 5,
        "minPoints": 130,
        "adj2": 40
      },
      "2": {
        "accepted": 6,
        "minPoints": 130,
        "adj2": 35
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "芝山・飯山満周辺",
    "type": "公立 保育園",
    "linked": true,
    "name": "芝山第一保育園",
    "address": "芝山３",
    "capacity": 183,
    "apr": {
      "0": 3,
      "1": 24,
      "2": 3,
      "3": 4,
      "4": 1,
      "5": 3
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 25,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 40
      },
      "3": {
        "accepted": 3,
        "minPoints": 230,
        "adj2": 50
      },
      "4": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": 2,
        "minPoints": 140,
        "adj2": 50
      }
    }
  },
  {
    "area": "芝山・飯山満周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "かもめ保育園 分園",
    "address": "芝山３",
    "capacity": 29,
    "apr": {
      "0": 3,
      "1": 3,
      "2": 1,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 4,
        "minPoints": 230,
        "adj2": 40
      },
      "2": {
        "accepted": 3,
        "minPoints": 140,
        "adj2": 40
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "芝山・飯山満周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "はさま保育園",
    "address": "飯山満町３",
    "capacity": 115,
    "apr": {
      "0": 9,
      "1": 6,
      "2": 2,
      "3": 6,
      "4": 2,
      "5": null
    },
    "jan": {
      "0": 1,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 9,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 3,
        "minPoints": 240,
        "adj2": 50
      },
      "2": {
        "accepted": 2,
        "minPoints": 250,
        "adj2": 40
      },
      "3": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "芝山・飯山満周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "なの花保育園",
    "address": "飯山満町１",
    "capacity": 90,
    "apr": {
      "0": 4,
      "1": 3,
      "2": 3,
      "3": null,
      "4": null,
      "5": 2
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 225,
        "adj2": 40
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "芝山・飯山満周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "シーガル保育園",
    "address": "飯山満町２",
    "capacity": 100,
    "apr": {
      "0": 9,
      "1": 3,
      "2": null,
      "3": null,
      "4": 2,
      "5": 1
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": 2,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 9,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 4,
        "minPoints": 240,
        "adj2": 50
      },
      "2": {
        "accepted": 3,
        "minPoints": 230,
        "adj2": 50
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": 3,
        "minPoints": 190,
        "adj2": 40
      },
      "5": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "芝山・飯山満周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "まなびの森保育園 飯山満",
    "address": "二宮１",
    "capacity": 60,
    "apr": {
      "0": 3,
      "1": 10,
      "2": 1,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 240,
        "adj2": 50
      },
      "1": {
        "accepted": 10,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 3,
        "minPoints": 230,
        "adj2": 50
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "芝山・飯山満周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "トット保育園　はさま",
    "address": "飯山満町３",
    "capacity": 67,
    "apr": {
      "0": 3,
      "1": 7,
      "2": 2,
      "3": 2,
      "4": null,
      "5": 2
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "芝山・飯山満周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "（仮称）船橋飯山満雲母保育園",
    "address": "飯山満町２",
    "capacity": 60,
    "apr": {
      "0": 3,
      "1": 9,
      "2": 9,
      "3": 13,
      "4": 13,
      "5": 13
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "芝山・飯山満周辺",
    "type": "私立 認定こども園",
    "linked": true,
    "name": "認定こども園　不二幼稚園",
    "address": "飯山満町２",
    "capacity": 110,
    "apr": {
      "0": 6,
      "1": 12,
      "2": null,
      "3": 10,
      "4": 3,
      "5": 3
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 4,
        "minPoints": 155,
        "adj2": 50
      },
      "1": {
        "accepted": 12,
        "minPoints": 210,
        "adj2": 50
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 8,
        "minPoints": 125,
        "adj2": 50
      },
      "4": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "芝山・飯山満周辺",
    "type": "私立 認定こども園",
    "linked": false,
    "name": "栄光幼稚園",
    "address": "芝山３",
    "capacity": 105,
    "apr": {
      "0": null,
      "1": null,
      "2": null,
      "3": 20,
      "4": 0,
      "5": 1
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 15,
        "minPoints": 165,
        "adj2": 40
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "芝山・飯山満周辺",
    "type": "私立 認定こども園",
    "linked": false,
    "name": "（仮称）みのり第二幼稚園",
    "address": "芝山２",
    "capacity": 33,
    "apr": {
      "0": null,
      "1": null,
      "2": null,
      "3": 9,
      "4": 0,
      "5": 0
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "芝山・飯山満周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "神明キッズナーサリー",
    "address": "飯山満町1",
    "capacity": 18,
    "apr": {
      "0": null,
      "1": 8,
      "2": 0,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 35
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "芝山・飯山満周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "キッズルームはさまわかば",
    "address": "飯山満町2",
    "capacity": 15,
    "apr": {
      "0": 3,
      "1": 3,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 175,
        "adj2": 50
      },
      "1": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "芝山・飯山満周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "プチリック飯山満町園",
    "address": "飯山満町3",
    "capacity": 19,
    "apr": {
      "0": 3,
      "1": 5,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 5,
        "minPoints": 210,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "芝山・飯山満周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "プチリック芝山園",
    "address": "芝山1",
    "capacity": 19,
    "apr": {
      "0": 3,
      "1": 5,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 5,
        "minPoints": 130,
        "adj2": 35
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "坪井周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "美しが丘保育園",
    "address": "坪井東５",
    "capacity": 70,
    "apr": {
      "0": 6,
      "1": 6,
      "2": 3,
      "3": null,
      "4": 2,
      "5": 3
    },
    "jan": {
      "0": null,
      "1": null,
      "2": 1,
      "3": 1,
      "4": 1,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 7,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "坪井周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "ナーサリー木の実",
    "address": "坪井東４",
    "capacity": 90,
    "apr": {
      "0": 6,
      "1": 6,
      "2": null,
      "3": 2,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 130,
        "adj2": 50
      },
      "1": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 50
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 2,
        "minPoints": 240,
        "adj2": 40
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "坪井周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "アートチャイルドケア船橋くれよん保育園",
    "address": "坪井東２",
    "capacity": 60,
    "apr": {
      "0": null,
      "1": 10,
      "2": null,
      "3": 2,
      "4": null,
      "5": 1
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 40
      },
      "3": {
        "accepted": 5,
        "minPoints": 200,
        "adj2": 40
      },
      "4": {
        "accepted": 2,
        "minPoints": 125,
        "adj2": 50
      },
      "5": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "坪井周辺",
    "type": "私立 認定こども園",
    "linked": true,
    "name": "木の実幼稚園",
    "address": "坪井東４",
    "capacity": 30,
    "apr": {
      "0": null,
      "1": null,
      "2": null,
      "3": 1,
      "4": 1,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "坪井周辺",
    "type": "私立 認定こども園",
    "linked": false,
    "name": "（仮称）坪井幼稚園",
    "address": "坪井町",
    "capacity": 20,
    "apr": {
      "0": null,
      "1": null,
      "2": null,
      "3": 6,
      "4": 7,
      "5": 7
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "坪井周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "小規模保育所　リトルキディ",
    "address": "坪井東３",
    "capacity": 19,
    "apr": {
      "0": 2,
      "1": 6,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 35
      },
      "1": {
        "accepted": 6,
        "minPoints": 195,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "坪井周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "プリスクール木の実",
    "address": "坪井東４",
    "capacity": 18,
    "apr": {
      "0": null,
      "1": 8,
      "2": 2,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": 0,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 8,
        "minPoints": 220,
        "adj2": 35
      },
      "2": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "高根台・新高根周辺",
    "type": "公立 保育園",
    "linked": false,
    "name": "高根保育園",
    "address": "新高根４",
    "capacity": 165,
    "apr": {
      "0": 3,
      "1": 15,
      "2": 5,
      "3": 8,
      "4": 6,
      "5": 3
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 230,
        "adj2": 50
      },
      "1": {
        "accepted": 9,
        "minPoints": 200,
        "adj2": 40
      },
      "2": {
        "accepted": 2,
        "minPoints": 230,
        "adj2": 50
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "高根台・新高根周辺",
    "type": "公立 保育園",
    "linked": true,
    "name": "高根台保育園",
    "address": "高根台２",
    "capacity": 200,
    "apr": {
      "0": 3,
      "1": 6,
      "2": 0,
      "3": 8,
      "4": 2,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": 1
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 20,
        "minPoints": 195,
        "adj2": 50
      },
      "2": {
        "accepted": 5,
        "minPoints": 220,
        "adj2": 45
      },
      "3": {
        "accepted": 11,
        "minPoints": 195,
        "adj2": 50
      },
      "4": {
        "accepted": 3,
        "minPoints": 90,
        "adj2": 40
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "高根台・新高根周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "ひばり保育園",
    "address": "松が丘１",
    "capacity": 90,
    "apr": {
      "0": 6,
      "1": 5,
      "2": 5,
      "3": null,
      "4": null,
      "5": 1
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 4,
        "minPoints": 230,
        "adj2": 50
      },
      "1": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 3,
        "minPoints": 210,
        "adj2": 40
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "高根台・新高根周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "杉の子保育園",
    "address": "新高根３",
    "capacity": 90,
    "apr": {
      "0": 9,
      "1": 1,
      "2": 5,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 210,
        "adj2": 40
      },
      "1": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": 5,
        "minPoints": 220,
        "adj2": 50
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "高根台・新高根周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "たかね台ベビーホーム",
    "address": "高根台１",
    "capacity": 30,
    "apr": {
      "0": 6,
      "1": 2,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 7,
        "minPoints": 130,
        "adj2": 40
      },
      "1": {
        "accepted": 5,
        "minPoints": 150,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "高根台・新高根周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "かもめ保育園",
    "address": "新高根６",
    "capacity": 90,
    "apr": {
      "0": 3,
      "1": 3,
      "2": null,
      "3": 1,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 4,
        "minPoints": 220,
        "adj2": 35
      },
      "1": {
        "accepted": 2,
        "minPoints": 225,
        "adj2": 50
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "高根台・新高根周辺",
    "type": "私立 保育園",
    "linked": true,
    "name": "高根台グリーンキディ保育園",
    "address": "高根台２",
    "capacity": 78,
    "apr": {
      "0": 6,
      "1": 6,
      "2": 1,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 45
      },
      "1": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 50
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "高根台・新高根周辺",
    "type": "私立 認定こども園",
    "linked": true,
    "name": "高根台文化こども園",
    "address": "高根台３",
    "capacity": 132,
    "apr": {
      "0": null,
      "1": 15,
      "2": 1,
      "3": 15,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 15,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 13,
        "minPoints": 255,
        "adj2": 45
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "高根台・新高根周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "太陽の子 船橋三咲保育園",
    "address": "南三咲１",
    "capacity": 19,
    "apr": {
      "0": 6,
      "1": 2,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 140,
        "adj2": 40
      },
      "1": {
        "accepted": 4,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "金杉周辺",
    "type": "公立 保育園",
    "linked": false,
    "name": "金杉台保育園",
    "address": "金杉台１",
    "capacity": 120,
    "apr": {
      "0": 3,
      "1": 14,
      "2": 1,
      "3": 1,
      "4": 3,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": 1,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 200,
        "adj2": 40
      },
      "1": {
        "accepted": 16,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 2,
        "minPoints": 260,
        "adj2": 40
      },
      "3": {
        "accepted": 4,
        "minPoints": 195,
        "adj2": 40
      },
      "4": {
        "accepted": 3,
        "minPoints": 200,
        "adj2": 50
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "金杉周辺",
    "type": "公立 保育園",
    "linked": true,
    "name": "緑台保育園",
    "address": "緑台２",
    "capacity": 120,
    "apr": {
      "0": 3,
      "1": 9,
      "2": 1,
      "3": 9,
      "4": 10,
      "5": 8
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": 5,
      "4": 0,
      "5": 5
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 200,
        "adj2": 50
      },
      "1": {
        "accepted": 11,
        "minPoints": 140,
        "adj2": 50
      },
      "2": {
        "accepted": 2,
        "minPoints": 190,
        "adj2": 50
      },
      "3": {
        "accepted": 5,
        "minPoints": 130,
        "adj2": 40
      },
      "4": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "金杉周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "サンヴェルデ保育園",
    "address": "緑台２",
    "capacity": 19,
    "apr": {
      "0": null,
      "1": 11,
      "2": 3,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 10,
        "minPoints": 195,
        "adj2": 50
      },
      "2": {
        "accepted": 2,
        "minPoints": 195,
        "adj2": 40
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "二和・三咲周辺",
    "type": "公立 保育園",
    "linked": false,
    "name": "二和保育園",
    "address": "二和東５",
    "capacity": 147,
    "apr": {
      "0": 3,
      "1": 17,
      "2": 2,
      "3": 6,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 18,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 7,
        "minPoints": 200,
        "adj2": 40
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "二和・三咲周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "あすなろ保育園",
    "address": "二和西２",
    "capacity": 100,
    "apr": {
      "0": 4,
      "1": 6,
      "2": 3,
      "3": 4,
      "4": 4,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 2,
        "minPoints": 240,
        "adj2": 50
      },
      "1": {
        "accepted": 2,
        "minPoints": 240,
        "adj2": 50
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "二和・三咲周辺",
    "type": "私立 保育園",
    "linked": true,
    "name": "三咲小鳩保育園",
    "address": "三咲３",
    "capacity": 300,
    "apr": {
      "0": 12,
      "1": 36,
      "2": 12,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": 1,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 6,
        "minPoints": 230,
        "adj2": 50
      },
      "1": {
        "accepted": 29,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 14,
        "minPoints": 220,
        "adj2": 35
      },
      "3": {
        "accepted": 4,
        "minPoints": 200,
        "adj2": 40
      },
      "4": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "二和・三咲周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "やまびこ保育園",
    "address": "咲が丘２",
    "capacity": 160,
    "apr": {
      "0": 12,
      "1": 14,
      "2": 3,
      "3": 3,
      "4": 0,
      "5": 0
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 11,
        "minPoints": 170,
        "adj2": 50
      },
      "1": {
        "accepted": 15,
        "minPoints": 170,
        "adj2": 30
      },
      "2": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 50
      },
      "3": {
        "accepted": 4,
        "minPoints": 125,
        "adj2": 50
      },
      "4": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "二和・三咲周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "船橋あおぞら保育園",
    "address": "三咲３",
    "capacity": 60,
    "apr": {
      "0": 3,
      "1": 3,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 50
      },
      "1": {
        "accepted": 3,
        "minPoints": 240,
        "adj2": 50
      },
      "2": {
        "accepted": 2,
        "minPoints": 230,
        "adj2": 45
      },
      "3": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "二和・三咲周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "船橋あおぞら保育園 分園",
    "address": "二和東６",
    "capacity": 15,
    "apr": {
      "0": 2,
      "1": 1,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "二和・三咲周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "（仮称）AIAI　NURSERY 二和向台",
    "address": "咲が丘３",
    "capacity": 60,
    "apr": {
      "0": 3,
      "1": 10,
      "2": 11,
      "3": 12,
      "4": 12,
      "5": 12
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "二和・三咲周辺",
    "type": "私立 認定こども園",
    "linked": true,
    "name": "二和ひつじこども園",
    "address": "二和東６",
    "capacity": 70,
    "apr": {
      "0": null,
      "1": null,
      "2": null,
      "3": 4,
      "4": 1,
      "5": 2
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": 1,
      "4": 1,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": 13,
        "minPoints": 200,
        "adj2": 50
      },
      "4": {
        "accepted": 2,
        "minPoints": 200,
        "adj2": 40
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "二和・三咲周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "キッズランド未来",
    "address": "二和東６",
    "capacity": 19,
    "apr": {
      "0": 5,
      "1": 3,
      "2": 1,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 5,
        "minPoints": 230,
        "adj2": 40
      },
      "1": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 50
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "二和・三咲周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "やきがやなかよし保育園",
    "address": "八木が谷２",
    "capacity": 19,
    "apr": {
      "0": null,
      "1": 9,
      "2": 1,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 9,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "二和・三咲周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "エンゼルありあ保育園二和向台",
    "address": "二和東６",
    "capacity": 12,
    "apr": {
      "0": 1,
      "1": 4,
      "2": 1,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 3,
        "minPoints": 220,
        "adj2": 40
      },
      "2": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "二和・三咲周辺",
    "type": "私立 小規模保育事業所",
    "linked": false,
    "name": "プチリック二和向台園",
    "address": "二和東６",
    "capacity": 19,
    "apr": {
      "0": 3,
      "1": 5,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 2,
        "minPoints": 220,
        "adj2": 40
      },
      "1": {
        "accepted": 7,
        "minPoints": 130,
        "adj2": 35
      },
      "2": {
        "accepted": 8,
        "minPoints": 130,
        "adj2": 40
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "神保町・豊富町周辺",
    "type": "私立 保育園",
    "linked": false,
    "name": "まこと保育園",
    "address": "神保町２７５",
    "capacity": 150,
    "apr": {
      "0": 8,
      "1": 9,
      "2": 5,
      "3": 10,
      "4": 1,
      "5": 2
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 7,
        "minPoints": 130,
        "adj2": 45
      },
      "1": {
        "accepted": 8,
        "minPoints": 220,
        "adj2": 35
      },
      "2": {
        "accepted": 4,
        "minPoints": 140,
        "adj2": 50
      },
      "3": {
        "accepted": 2,
        "minPoints": 200,
        "adj2": 40
      },
      "4": {
        "accepted": 3,
        "minPoints": 130,
        "adj2": 40
      },
      "5": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "小室周辺",
    "type": "公立 保育園",
    "linked": false,
    "name": "小室保育園",
    "address": "小室町３３０５",
    "capacity": 120,
    "apr": {
      "0": 3,
      "1": 8,
      "2": 0,
      "3": 1,
      "4": 3,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 3,
        "minPoints": 240,
        "adj2": 50
      },
      "1": {
        "accepted": 13,
        "minPoints": 130,
        "adj2": 40
      },
      "2": {
        "accepted": 3,
        "minPoints": 195,
        "adj2": 50
      },
      "3": {
        "accepted": 4,
        "minPoints": 175,
        "adj2": 50
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "家庭的保育事業者（市内各地）",
    "type": "私立 家庭的保育事業者",
    "linked": false,
    "name": "片渕",
    "address": "新高根１",
    "capacity": 3,
    "apr": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "家庭的保育事業者（市内各地）",
    "type": "私立 家庭的保育事業者",
    "linked": false,
    "name": "飯田",
    "address": "田喜野井２",
    "capacity": 5,
    "apr": {
      "0": 4,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  },
  {
    "area": "家庭的保育事業者（市内各地）",
    "type": "私立 家庭的保育事業者",
    "linked": false,
    "name": "桑原",
    "address": "松が丘５",
    "capacity": 5,
    "apr": {
      "0": 3,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "jan": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null
    },
    "border": {
      "0": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "1": {
        "accepted": 1,
        "minPoints": null,
        "adj2": null
      },
      "2": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "3": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "4": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      },
      "5": {
        "accepted": null,
        "minPoints": null,
        "adj2": null
      }
    }
  }
];
