import Seo from "../components/Seo";
import Link from "next/link";
import ScopeMark from "../components/ScopeMark";
import SectionLabel from "../components/SectionLabel";
import AdSlot from "../components/AdSlot";
import FunabashiMapMotif from "../components/FunabashiMapMotif";
import ArticleThumbnail from "../components/ArticleThumbnail";
import CategoryIntroBoxes from "../components/CategoryIntroBoxes";
import { siteConfig } from "../data/siteConfig";
import { CATEGORY_LIST, CATEGORY_CLASSES } from "../data/categories";
import { getArticlesSortedByDate, getFeaturedArticles, getArticleBySlug } from "../data/articles";
import OperatorNote from "../components/OperatorNote";
// トップに載せる補助資料は、用事に直結する代表3本だけに絞る。
// その他のダッシュボードは /guide から辿れる（統計の可視化が主役に見えないようにするため）。
const DASHBOARD_LINKS = [
  {
    href: "/nursery-vacancy",
    category: "kids",
    title: "保育園 空き・受入れ予定・昨年ボーダー 園別一覧",
    description: "市公表の受入れ予定と昨年4月1次の最低点数を園別・年齢別に掲載。自分の点数で絞り込めます。"
  },
  {
    href: "/childcare",
    category: "kids",
    title: "保育園ダッシュボード",
    description: "保育施設の定員数・入所児童数・待機数の推移を可視化。"
  },
  {
    href: "/disaster-prevention",
    category: "safety",
    title: "防災ダッシュボード",
    description: "避難場所・避難所・帰宅困難者支援施設・AED・公衆無線LANの位置を地図に重ねて可視化。"
  }
];

// 「よく読まれている記事」は、Search Consoleで表示・クリックの実績がある記事を
// 実績順に並べたもの（2026年12月時点）。見出しと中身を一致させるため、手動で管理する。
const POPULAR_SLUGS = [
  "funabashi-my-number-card-guide",
  "funabashi-garbage-rules-guide",
  "after-school-room-guide"
];

export default function Home() {
  const latestArticles = getArticlesSortedByDate().slice(0, 3);
  const featuredArticles = POPULAR_SLUGS.map((slug) => getArticleBySlug(slug)).filter(Boolean);
  const pickupArticles = getFeaturedArticles(5);
  return (
    <>
      <Seo
        title={`船橋市の手続き・暮らしガイド｜転入届・マイナンバー・ごみ・保育園｜${siteConfig.name}`}
        description="船橋市で暮らす人のための手続き・生活ガイド。転入届は14日以内、マイナンバーカードの更新、ごみの出し方、保育園・学童の申込期限など、期限と窓口が決まっている用事を「いつまでに・どこで・何を持っていくか」まで整理します。船橋市の人口は654,039人（2026年11月）。"
        path=""
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: siteConfig.name,
          url: siteConfig.url,
          potentialAction: {
            "@type": "SearchAction",
            target: `${siteConfig.url}/search?q={search_term_string}`,
            "query-input": "required name=search_term_string"
          }
        }}
      />

      {/* --- Hero ------------------------------------------------------ */}
      <section className="relative overflow-hidden border-b border-ink/10 bg-paper-dark">
        <FunabashiMapMotif className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16]" />
        <div className="relative mx-auto max-w-5xl px-5 py-20 md:py-28">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brass px-4 py-1.5 text-white shadow-pop-brass">
            <ScopeMark className="h-4 w-4" strokeWidth={4} />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.15em]">
              船橋市 手続き・暮らしガイド ／ 非公式
            </span>
          </div>

          <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-tight text-ink md:text-5xl">
            {siteConfig.tagline}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft">
            {siteConfig.description}
            引っ越してきたばかりの方、子育てや介護で手続きが増えた方、期限を逃したくない方のために、
            市の公式情報を確認したうえで、窓口・持ち物・電話番号まで1記事にまとめています。
          </p>
          <p className="mt-3 max-w-xl font-mono text-xs text-ink-soft">
            数字は公式データの公表に合わせて運営者が確認・更新しています（
            <Link href="/data-methodology" className="underline hover:text-brass-dark">
              データの取得・加工方法について
            </Link>
            ）
          </p>
          <div className="mt-3 max-w-xl">
            <OperatorNote tone="light" />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/articles"
              className="rounded-full bg-ink px-5 py-3 text-sm font-bold text-paper shadow-pop transition-transform hover:-translate-y-0.5 hover:bg-ink-light"
            >
              暮らしの手続き・解説記事を読む
            </Link>
            <Link
              href="/collections"
              className="rounded-full border-2 border-ink/15 bg-white px-5 py-3 text-sm font-bold text-ink transition-colors hover:border-brass hover:text-brass-dark"
            >
              暮らしの手続きを期限順に見る
            </Link>
            <Link
              href="/articles/funabashi-moving-in-checklist"
              className="rounded-full border-2 border-ink/15 bg-white px-5 py-3 text-sm font-bold text-ink transition-colors hover:border-brass hover:text-brass-dark"
            >
              引っ越し・転入の期限を確認する
            </Link>
          </div>

          {/* カテゴリ帯：分野ごとに色分けしたタグ。飛び先は各分野の記事タグページで、
              手続き・暮らしの記事へ直接入れるようにしている。 */}
          <div className="mt-10 flex flex-wrap gap-2.5">
            {CATEGORY_LIST.map((cat) => {
              const cls = CATEGORY_CLASSES[cat.key];
              return (
                <a
                  key={cat.key}
                  href={`/articles/tag/${encodeURIComponent(cat.articleTag)}`}
                  className={`inline-flex items-center gap-1.5 rounded-full ${cls.bgSoft} px-4 py-2 text-sm font-bold ${cls.text} transition-transform hover:-translate-y-0.5`}
                >
                  <span aria-hidden="true">{cat.emoji}</span>
                  {cat.label}
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- 運営者ライン（ヒーロー直下） ------------------------------- */}
      <p className="mx-auto max-w-5xl px-5 pt-8 text-xs text-ink-soft">
        運営者：元自治体職員・データサイエンティスト（
        <Link href="/about#operator" className="underline hover:text-brass-dark">運営者について →</Link>
        ）
      </p>

      {/* --- 新着記事 ------------------------------------------------- */}
      <section className="mx-auto max-w-5xl px-5 py-14">
        <div className="flex items-baseline justify-between">
          <SectionLabel code="01" category="kids">新着記事</SectionLabel>
          <Link href="/articles" className="font-mono text-xs text-brass-dark hover:underline">
            すべての記事を見る →
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {latestArticles.map((a) => (
            <Link
              key={a.slug}
              href={`/articles/${a.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-pop transition-transform hover:-translate-y-0.5"
            >
              <ArticleThumbnail tag={a.tag} slug={a.slug} title={a.title} className="h-32 w-full" />
              <div className="flex flex-1 flex-col p-5">
                <span className="w-fit rounded-full bg-brass/15 px-3 py-1 font-mono text-xs font-bold text-brass-dark">{a.tag}</span>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug text-ink group-hover:text-brass-dark">
                  {a.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm text-ink-soft">{a.excerpt}</p>
                <span className="mt-4 text-xs font-bold text-brass-dark">続きを読む →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* --- 近い期限（需要直結の導線） ----------------------------------
          期限が決まっている用事を日付順に並べる。過ぎたものは外すこと。 */}
      <section className="mx-auto max-w-5xl px-5 pb-14">
        <SectionLabel code="01b" category="safety">近い期限の手続き</SectionLabel>
        <ul className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
          <li><Link href="/articles/funabashi-garbage-year-end-2026-guide" className="group flex flex-wrap items-baseline gap-x-4 py-3"><span className="font-mono text-sm font-bold text-brass-dark">12月22日16時</span><span className="font-display text-base font-bold text-ink group-hover:text-brass-dark">粗大ごみの年内収集申込期限</span><span className="text-sm text-ink-soft">可燃ごみの最終収集は12月28日〜30日</span></Link></li>
          <li><Link href="/articles/funabashi-wage-subsidy-expert-fee-guide" className="group flex flex-wrap items-baseline gap-x-4 py-3"><span className="font-mono text-sm font-bold text-brass-dark">12月31日</span><span className="font-display text-base font-bold text-ink group-hover:text-brass-dark">賃上げ補助（専門家費用4分の3・上限15万円）申請期限</span><span className="text-sm text-ink-soft">4月以降に払った分も対象</span></Link></li>
          <li><Link href="/articles/funabashi-facility-reservation-system-2027-guide" className="group flex flex-wrap items-baseline gap-x-4 py-3"><span className="font-mono text-sm font-bold text-brass-dark">1月11日〜21日</span><span className="font-display text-base font-bold text-ink group-hover:text-brass-dark">体育施設3月分抽選（前倒し）</span><span className="text-sm text-ink-soft">2月1日〜3日は予約停止</span></Link></li>
          <li><Link href="/articles/funabashi-public-comment-2026-12-guide" className="group flex flex-wrap items-baseline gap-x-4 py-3"><span className="font-mono text-sm font-bold text-brass-dark">1月14日必着</span><span className="font-display text-base font-bold text-ink group-hover:text-brass-dark">パブリックコメント12件の締切</span><span className="text-sm text-ink-soft">自分に関係する1〜2件に絞って読めます</span></Link></li>
          <li><Link href="/articles/after-school-room-guide" className="group flex flex-wrap items-baseline gap-x-4 py-3"><span className="font-mono text-sm font-bold text-brass-dark">3月5日17時</span><span className="font-display text-base font-bold text-ink group-hover:text-brass-dark">放課後ルーム（学童）二次申請</span><span className="text-sm text-ink-soft">就労証明書の依頼は早めに</span></Link></li>
        </ul>
        <p className="mt-3 text-xs text-ink-soft">下の「よく読まれている記事」は、検索で実際に表示・クリックされている記事を実績順に並べたものです（2026年12月時点）。</p>
      </section>

      {/* --- カテゴリ紹介ボックス（ヒーロー内のタグ一覧のすぐ下に表示） -------- */}
      <CategoryIntroBoxes />

      {/* --- ピックアップ記事（静的リストに一本化） -----------------------
          以前は自動送りカルーセルと同内容のリストを二重表示していた。
          カルーセルは1件ずつしかタイトルが見えず、静的HTMLにも全件の
          タイトル・要約が並ばないため、リスト表示のみに統一した。 */}
      <section className="mx-auto max-w-5xl px-5 py-14">
        <p className="font-mono text-xs uppercase tracking-widest text-brass-dark">ピックアップ</p>
        <h2 className="mt-2 font-display text-2xl font-bold text-ink">ピックアップ記事</h2>
        <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
          {pickupArticles.map((a) => (
            <li key={a.slug}>
              <Link href={`/articles/${a.slug}`} className="group block py-4">
                <span className="font-mono text-xs font-bold text-brass-dark">{a.tag}</span>
                <span className="mt-1 block font-display text-base font-bold leading-snug text-ink group-hover:text-brass-dark">
                  {a.title}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{a.excerpt}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-6">
        <AdSlot slotId={process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME} className="h-24" />
      </section>

      {/* --- よく読まれている記事（編集部おすすめ） --------------------- */}
      {featuredArticles.length ? (
        <section className="border-t border-ink/10 bg-paper-dark/50">
          <div className="mx-auto max-w-5xl px-5 py-14">
            <SectionLabel code="02" category="social">よく読まれている記事</SectionLabel>
            <p className="max-w-2xl text-sm leading-relaxed text-ink-soft">
              検索で実際に読まれている記事です。マイナンバーカード、ごみの出し方、学童（放課後ルーム）の申込など、期限のある用事からどうぞ。
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {featuredArticles.map((a) => (
                <Link
                  key={a.slug}
                  href={`/articles/${a.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-pop transition-transform hover:-translate-y-0.5"
                >
                  <ArticleThumbnail tag={a.tag} slug={a.slug} title={a.title} className="h-32 w-full" />
                  <div className="flex flex-1 flex-col p-5">
                    <span className="w-fit rounded-full bg-brass/15 px-3 py-1 font-mono text-xs font-bold text-brass-dark">{a.tag}</span>
                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-ink group-hover:text-brass-dark">
                      {a.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm text-ink-soft">{a.excerpt}</p>
                    <span className="mt-4 text-xs font-bold text-brass-dark">続きを読む →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* --- 補助資料（用事直結の代表3本のみ） ------------------------------ */}
      <section id="dashboards" className="mx-auto max-w-5xl px-5 py-14 scroll-mt-20">
        <SectionLabel code="03" category="town">数字で確かめる（補助資料）</SectionLabel>
        <p className="mb-6 max-w-2xl text-sm leading-relaxed text-ink-soft">手続きの判断材料になる保育・防災の数字を、グラフと一覧で確認できます。記事の根拠データとしても使っています。その他の数字は<Link href="/guide" className="underline hover:text-brass-dark">数字ダッシュボード案内</Link>からどうぞ。</p>
        <div className="space-y-10">
          {CATEGORY_LIST.map((cat) => {
            const cls = CATEGORY_CLASSES[cat.key];
            const items = DASHBOARD_LINKS.filter((d) => d.category === cat.key);
            if (!items.length) return null;
            return (
              <div key={cat.key}>
                <h3 className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 shadow-pop">
                  <span className={`h-2.5 w-2.5 rounded-full ${cls.dot}`} aria-hidden="true" />
                  <span className={`text-sm font-bold ${cls.text}`}>
                    {cat.emoji} {cat.label}
                  </span>
                </h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  {items.map((d) => (
                    <Link
                      key={d.href}
                      href={d.href}
                      className="group relative overflow-hidden rounded-2xl bg-white p-5 pl-6 shadow-pop transition-transform hover:-translate-y-0.5"
                    >
                      <span className={`absolute inset-y-0 left-0 w-1.5 ${cls.dot}`} aria-hidden="true" />
                      <h4 className={`font-display text-lg font-bold text-ink ${cls.groupHoverText}`}>
                        {d.title}
                      </h4>
                      <p className="mt-2 text-sm text-ink-soft">{d.description}</p>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

    </>
  );
}
