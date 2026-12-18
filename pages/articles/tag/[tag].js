import Seo from "../../../components/Seo";
import Link from "next/link";
import ArticleThumbnail from "../../../components/ArticleThumbnail";
import { siteConfig } from "../../../data/siteConfig";
import { getAllTags, tagToSlug, getArticlesByTagSlug } from "../../../data/articles";

// タグごとに固有のURL（/articles/tag/xxx）を持たせたアーカイブページ。
// 記事一覧ページ（/articles）のタグ絞り込みはクライアント側のstateのみで、
// 検索エンジンがタグ単位のページとしてインデックスできなかったため、
// SSGで生成する静的ページとして切り出した。
//
// ただしアーカイブは記事一覧の並び替えにすぎないため、
//   ・sitemap.xml には入れない（pages/sitemap.xml.js）
//   ・記事数が5本未満の薄いタグは noindex,follow にする（下の Seo）
// ことで、薄いページが検索対象に残らないようにしている。
// 各タグには、その分野で何が分かるかの導入文（TAG_INTROS）を付けて、
// 単なるリンク集にならないようにしている。

const TAG_INTROS = {
  "暮らし・安全":
    "転入届、マイナンバーカード、ごみの出し方、夜間の急病など、期限と窓口が決まっている暮らしの手続きを中心にまとめています。市の公式ページで確認した「いつまでに・どこで・何を持っていくか」を記事ごとに整理しています。",
  "地域・コミュニティ":
    "町会・自治会、地域の行事、まちの成り立ちなど、船橋市で暮らすうえでの地域とのつながりに関する記事です。加入の判断や、引っ越し先の地域を知る手がかりとして使えます。",
  "行政・財政":
    "市の税収・歳出・ふるさと納税の影響など、船橋市のお金と行政の仕組みを公式資料から読み解く記事です。見出しの金額だけでなく、制度の仕組みまで含めて確認できます。",
  "教育・子育て":
    "保育園・学童の申込、学区、入学の流れ、手当や医療費の助成など、子育てと教育の手続き・環境に関する記事です。時期と締切が決まっているものが多いため、早めの確認が役立ちます。",
  "人口・世帯":
    "常住人口、出生率、高齢化、世帯構成など、船橋市の人口の動きを公式データから読み解く記事です。住まい選びや、行政サービスの先行きを考える材料になります。",
  "防災・安全":
    "避難場所・避難所、災害情報の受け取り方、耐震の助成、AEDの場所など、いざというときに慌てないための記事です。平時のうちに確認しておきたい電話番号や場所をまとめています。",
  "サイト案内":
    "CivicScope船橋の運営や、データの取得・加工方法に関する案内です。数字の出典と確認方法を明記しています。",
  "住まい・交通":
    "駅の利用者数、地価、住まい選びの参考になる交通・エリアのデータに関する記事です。",
  "福祉・介護":
    "介護や福祉の制度・窓口に関する記事です。要件や申請方法は状況によって異なるため、記事とあわせて市の公式窓口でも確認してください。"
};
export async function getStaticPaths() {
  const tags = getAllTags();
  return {
    paths: tags.map(({ tag }) => ({ params: { tag: tagToSlug(tag) } })),
    fallback: false
  };
}

export async function getStaticProps({ params }) {
  const { tag, articles } = getArticlesByTagSlug(params.tag);
  if (articles.length === 0) return { notFound: true };
  return { props: { tag, articles } };
}

export default function ArticlesByTag({ tag, articles }) {
  const allTags = getAllTags();

  return (
    <>
      <Seo
        title={`「${tag}」の解説記事一覧｜${siteConfig.name}`}
        description={`船橋市の公式情報をもとにした「${tag}」に関する解説記事${articles.length}本の一覧です。`}
        path={`/articles/tag/${tagToSlug(tag)}`}
        noindex={articles.length < 5}
      />

      <section className="mx-auto max-w-5xl px-5 py-14">
        <p className="font-mono text-xs uppercase tracking-widest text-brass-dark">Articles</p>
        <h1 className="mt-2 font-display text-3xl text-ink md:text-4xl">「{tag}」の解説記事</h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">
          {TAG_INTROS[tag] ||
            `船橋市の公式情報をもとにした「${tag}」に関する解説記事、全${articles.length}本の一覧です。`}
        </p>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
          全{articles.length}本。困りごとから探すときは
          <Link href="/collections" className="underline hover:text-brass-dark">暮らしの手続きガイド</Link>
          、数字そのものを確かめるときは
          <Link href="/guide" className="underline hover:text-brass-dark">数字ダッシュボード案内</Link>
          もご覧ください。
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            href="/articles"
            className="border border-ink/20 px-3 py-1 text-xs text-ink-soft hover:border-brass-dark"
          >
            すべての記事へ
          </Link>
          {allTags.map(({ tag: t, count }) => (
            <Link
              key={t}
              href={`/articles/tag/${tagToSlug(t)}`}
              className={`border px-3 py-1 text-xs ${
                t === tag ? "border-brass bg-brass text-white" : "border-ink/20 text-ink-soft hover:border-brass-dark"
              }`}
            >
              {t}（{count}）
            </Link>
          ))}
        </div>

        <div className="mt-8 divide-y divide-ink/10 border-t border-ink/10">
          {articles.map((a) => (
            <Link
              key={a.slug}
              href={`/articles/${a.slug}`}
              className="group flex flex-col gap-4 py-6 sm:flex-row sm:items-center"
            >
              <ArticleThumbnail tag={a.tag} slug={a.slug} title={a.title} className="h-20 w-32 flex-shrink-0 rounded-xl" />
              <div className="flex flex-1 flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
                <div>
                  <h2 className="font-display text-xl text-ink group-hover:text-brass-dark">{a.title}</h2>
                  <p className="mt-2 max-w-2xl text-sm text-ink-soft">{a.excerpt}</p>
                </div>
                <span className="whitespace-nowrap font-mono text-xs text-ink-soft">{a.date}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
