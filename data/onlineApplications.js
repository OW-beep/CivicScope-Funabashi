// 手続き記事からオンライン申請へ直結するリンク集。
// 「オンラインで申請する」ボタンは、記事ページの要点・目次の直後に表示される。
// URLはすべて市の公式ページがリンクしているものを採用している。
// Grafferの手続きページ自体はJavaScriptアプリのため、HTTPステータスでは存在確認が
// できない（存在しない別名でも200を返す）。そのため、市の公式ページからのリンクを
// 根拠とし、2026-12-07に各URLを市の公式ページで確認した。
// マイナポータル（ぴったりサービス）の手続き（児童手当、保育園入所申込、
// マイナンバーカードの交付申請）は、手続き単位の安定したURLがなく、市の公式ページ
// 経由でしか開けないため、ここには載せていない。転入届・マイナンバーカードの更新は
// 窓口だけで、オンラインではできないため、ボタンはない。

export const onlineApplications = {
  "after-school-room-guide": {
    provider: "船橋市スマート申請（Graffer）",
    providerNote:
      "船橋市スマート申請（Graffer）は、船橋市公式のオンライン申請サービスです。",
    label: "放課後ルームの入所申請をオンラインで出す",
    url: "https://ttzk.graffer.jp/city-funabashi/smart-apply/apply-procedure-alias/nyusho0804",
    note: "令和9年4月入所の一次申請は、12月9日（水）午後5時まで。申請にはメールアドレスが必要です。迷惑メールの設定をしている方は、「@mail.graffer.jp」からのメールを受け取れるようにしてください。",
    secondary: [
      {
        label: "船っ子教室の登録（令和9年度新1年生）",
        url: "https://ttzk.graffer.jp/city-funabashi/smart-apply/apply-procedure-alias/FunakkoR9shin1"
      },
      {
        label: "不備・不足書類の提出",
        url: "https://ttzk.graffer.jp/city-funabashi/smart-apply/apply-procedure-alias/fubifusoku080401"
      }
    ]
  },
  "funabashi-after-school-short-use-guide": {
    provider: "船橋市スマート申請（Graffer）",
    providerNote:
      "船橋市スマート申請（Graffer）は、船橋市公式のオンライン申請サービスです。",
    label: "ショート利用の申込み（放課後ルームの入所申請の中で申し込む）",
    url: "https://ttzk.graffer.jp/city-funabashi/smart-apply/apply-procedure-alias/nyusho0804",
    note: "ショート利用は、放課後ルームの入所申請の中で申し込みます。令和9年4月入所の一次申請は、12月9日（水）午後5時まで。船っ子教室は、申請の中で同意すれば同時に申請できます。",
    secondary: [
      {
        label: "船っ子教室の登録（令和9年度新1年生）",
        url: "https://ttzk.graffer.jp/city-funabashi/smart-apply/apply-procedure-alias/FunakkoR9shin1"
      }
    ]
  },
  "funabashi-child-medical-subsidy-guide": {
    provider: "船橋市スマート申請（Graffer）",
    providerNote:
      "船橋市スマート申請（Graffer）は、船橋市公式のオンライン申請サービスです。",
    label: "子ども医療費助成の受給券をオンラインで申請する（新規申請）",
    url: "https://ttzk.graffer.jp/city-funabashi/smart-apply/apply-procedure-alias/sinki",
    note: "県外で受診したときの「償還払い」の申請は、オンラインではできません。窓口か郵送で出してください（期限は払った日の翌日から2年以内）。",
    secondary: [
      {
        label: "変更届（市内転居・加入保険の変更など）",
        url: "https://ttzk.graffer.jp/city-funabashi/smart-apply/apply-procedure-alias/henko"
      },
      {
        label: "再交付申請（受給券を紛失したとき）",
        url: "https://ttzk.graffer.jp/city-funabashi/smart-apply/apply-procedure-alias/saikoufu"
      }
    ]
  },
  "funabashi-dog-registration-procedure-guide": {
    provider: "船橋市スマート申請（Graffer）",
    providerNote:
      "船橋市スマート申請（Graffer）は、船橋市公式のオンライン申請サービスです。",
    label: "犬の登録事項の変更届をオンラインで出す",
    url: "https://ttzk.graffer.jp/city-funabashi/smart-apply/apply-procedure/6207428591451914626/door",
    note: "市外からの転入の変更届は、オンラインではできません。犬の鑑札を持って、窓口で手続きしてください。マイクロチップの登録・変更は、環境省の「犬と猫のマイクロチップ情報登録」サイトで行います。",
    secondary: [
      {
        label: "犬の死亡届をオンラインで出す",
        url: "https://ttzk.graffer.jp/city-funabashi/smart-apply/apply-procedure/7250611618535722665/door"
      }
    ]
  },
  "funabashi-oversized-waste-guide": {
    provider: "粗大ごみインターネット受付（船橋市公式の受付サイト）",
    providerNote:
      "粗大ごみインターネット受付は、船橋市公式の受付サイトです。Grafferではありません。",
    label: "粗大ごみをインターネットで申し込む",
    url: "https://www.sodai-funabashi.jp/",
    note: "品目の一覧に載っていない品目は、インターネットでは申し込めず、電話になります。手数料の免除と、家の中から運び出す「クリーンサポート収集」は、電話での申込みだけです。"
  }
};

export function getOnlineApplication(slug) {
  return onlineApplications[slug] || null;
}
