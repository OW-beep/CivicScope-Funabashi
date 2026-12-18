// 検索結果に出さない記事（<meta name="robots" content="noindex,follow">、sitemap.xml からも除外）。
//
// 記事そのものは消していません。ダッシュボードや記事一覧からは、これまでどおり読めます。
// 理由：公開データの要約や、数字の掛け合わせが中心で、体験や手続きの説明など、このサイトならではの
// 付加価値が薄いため。サイト全体の「有用性」を、質の高い記事の割合で見てもらうための整理です。
//
// 内容を充実させて戻したい記事は、このリストから消してください（次のビルドで、検索対象に戻ります）。
// 表示回数・クリックがあった5本（population-growth-comparison-guide、centenarians-guide、
// fertility-and-aging-guide、library-collection-usage-guide、protection-rate-comparison-guide）は、
// 外さずに、内容の改善（体験コメント・手続きの説明の追加）で残す方針です。
// 2026-12-06 AdSense「有用性の低いコンテンツ」却下対応で13本を追加（計33本）。
// 追加分は、データの要約が中心で、ここにしかない価値（手続き案内・横断分析・読者の悩みの解決）に
// つながらない記事。手続き系の姉妹記事がある場合は、そちらを残している。
// 2026-12-12 AdSense改善「信頼・鮮度」段階で第2弾6本を追加（計39本）。
// 開催済みイベントの要約・まとめ型・一覧転載・豆知識型と、図書館2記事の統合元。
// 2026-12-17 AdSense改善ラウンド2で1本追加（計40本）。本文約1,000字で、エリア紹介の
// 数字の要約が中心のため。なお公開記事で本文2,000字未満は実測この1本のみで、
// 2,500字超の記事は考察・手続き説明を含むため残している。
// 2026-12-17 AdSense改善ラウンド3（記事側）では追加なし。再切り分けの結果、
// 表示・クリックがあった残り4本（population-growth-comparison-guide、centenarians-guide、
// fertility-and-aging-guide、protection-rate-comparison-guide。library-collection-usage-guideは
// 図書館4館比較への統合で既にnoindex）と、population-data-guide、area-guide-central-funabashi、
// area-guide-north-narashinodai、parks-guideは、いずれも本文2,500字超で固有の考察・読み解きと
// 読者の次の行動を含み、運営者コメント（事実と推察を分けた判断）を追加して残す判断とした。
// エリア系は南船橋（約1,000字・要約中心）とは厚みが異なり、中心市街地・北部とも駅別数字の
// 読み解きがあるため残置。parks-guideも更新時期の考察と破損連絡先があるため残置。
export const noindexArticles = {
  "area-guide-minamifunabashi-coast": "本文約1,000字。エリアの数字の要約が中心で、独自の分析・手続き説明が薄い",
  "aging-protection-rate-cross-guide": "高齢化率と保護率の掛け合わせ。分析のための分析",
  "three-indicator-cross-analysis-guide": "3指標の掛け合わせ。分析のための分析",
  "establishment-size-daytime-cross-guide": "事業所規模と昼間人口の掛け合わせ。分析のための分析",
  "finance-peer-comparison-guide": "財政指標の他市比較。数字の要約が中心",
  "fertility-rate-comparison-guide": "出生率の他市比較。数字の要約が中心",
  "expenditure-category-shift-guide": "歳出区分の推移。数字の要約が中心",
  "under-65-population-guide": "65歳未満人口。計算で出した数字の紹介",
  "future-child-population-guide": "将来の子ども人口。推計値の要約",
  "job-offers-vs-placements-guide": "求人と就職の件数。数字の要約が中心",
  "bus-efficiency-guide": "バスの効率の数字。要約が中心",
  "teiki-commuter-ratio-guide": "定期券利用率。駅別データの要約",
  "teiki-recovery-guide": "乗車人員の回復。駅別データの要約",
  "gender-center-usage-guide": "施設の利用者数。数字の要約が中心",
  "e-post-requests-guide": "市民相談の件数。数字の要約が中心",
  "economic-census-guide": "経済センサスの数字の要約",
  "finance-household-budget-guide": "財政を家計に例えた説明。数字の要約が中心",
  "population-650k-milestone-guide": "人口65万人の節目。人口の最新記事と内容が重なる",
  "elementary-school-students-guide": "小学生の人数。数字の要約が中心",
  "school-basic-survey-guide": "学校基本調査の数字の要約",
  "funabashi-trivia-quiz": "クイズ。記事としての情報量が少ない",
  "employment-guide": "有効求人倍率は船橋市単独ではなく5市のハローワーク管内の数字。要約が中心",
  "citizen-consultation-guide": "減少の理由は推測のみで特定できず。要約が中心",
  "dog-registration-guide": "手続きの詳細は別記事（登録・注射の手続きガイド）で網羅。データの読み方のみ",
  "gender-participation-guide": "数字の要約が中心。ダッシュボードで確認できる",
  "bus-ridership-guide": "事業者別データの要約が中心。ダッシュボードで確認できる",
  "life-sanitation-facilities-guide": "施設一覧の説明のみ。読者の具体的な悩みにつながらない",
  "food-business-directory-guide": "施設一覧の説明のみ。読者の具体的な悩みにつながらない",
  "voter-turnout-guide": "3選挙分の投票率の要約のみ。内容が薄い",
  "welfare-households-guide": "数字の要約が中心。生活保護の流れの記事・保護率比較の記事と重なる",
  "funabashi-must-know-facts-guide": "他記事のまとめのみ。独自の内容がない",
  "funabashi-keiba-record-guide": "競馬の売上の話題。市民向けサイトの趣旨から外れる",
  "why-funabashi-charm-guide": "他記事のまとめのみ。独自の内容がない",
  "how-to-use-estat-guide": "e-Statの汎用的な使い方。船橋固有の内容ではない",
  "citizens-festival-station-data-guide": "開催済みイベント（2026年9月27日）の駅利用者数の要約。旬が過ぎたデータ要約",
  "funabashi-3min-primer": "他記事のまとめ型。独自の内容が薄い",
  "library-collection-usage-guide": "図書館4館の比較記事（library-branches-guide）へ統合したため",
  "chokai-directory-guide": "町会・自治会一覧の転載的なページ。確認はダッシュボードと市の案内で足りる",
  "funassyi-profile-guide": "豆知識型。市民向けサイトの趣旨から外れる",
  "funabashi-daijingu-lighthouse-guide": "トリビア型。初詣記事で要点は足りる",
  "funabashi-faq-guide": "よくある質問のまとめ型。他記事の内容の再掲が中心で、独自の分析・手続き説明が薄い（2026-12-18 監査反映）",
  "birth-childcare-support-guide": "後継制度へ移行済みの制度の説明。現在の手続き案内としては旬が過ぎた（2026-12-18 監査反映）",
  "funabashi-bousai-kunren-2026-guide": "開催済みイベント（2026年11月29日終了）の記録。次回日程未発表で、検索需要は終了（2026-12-18 監査反映）"
};
