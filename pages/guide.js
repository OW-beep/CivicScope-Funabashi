import Seo from "../components/Seo";
import Link from "next/link";
import { siteConfig } from "../data/siteConfig";

// 数字ダッシュボード案内（/guide）の役割：
//   ・/collections … 手続き・困りごとから記事を探す「暮らしの手続きガイド」（主入口）
//   ・/guide       … 人口・保育・財政などの「数字ダッシュボード」で何が分かり、
//                    市民の判断にどう使えるかの一覧（補助資料の案内）
// 両ページの役割を取り違えないよう、冒頭で相互に案内する。

const DASHBOARD_GUIDE = [
  {
    title: "人口ダッシュボード",
    href: "/dashboard",
    featured: true,
    body: "毎月常住人口の推移と前月比・前年同月比、近隣市との増加数・人口密度の比較、将来人口推計。まちが伸びている局面か落ち着いた局面か、住まい選びや行政需要の先行きを読む材料に。"
  },
  {
    title: "保育園ダッシュボード",
    href: "/childcare",
    featured: true,
    body: "保育施設の定員数・入所児童数・待機数の推移、一時預かり・病児保育の利用実績、公立保育所の地図と周辺環境。定員と入所の差がそのまま「空き」ではない点も解説しています。"
  },
  {
    title: "保育園 空き・受入れ予定・昨年ボーダー 園別一覧",
    href: "/nursery-vacancy",
    featured: true,
    body: "市公表の受入れ予定と昨年4月1次の最低点数（ボーダー）を園別・年齢別に掲載し、自分の点数で絞り込めます。評判や口コミではなく、市の公表データのみです。"
  },
  {
    title: "町会・自治会一覧・マップ",
    href: "/chokai",
    featured: true,
    body: "町会・自治会を町会名・地区名で検索できる一覧と、加入世帯数の推移。自分の町会の探し方と、加入を判断するときに聞いておきたいこともまとめています。"
  },
  {
    title: "防災ダッシュボード",
    href: "/disaster-prevention",
    featured: true,
    body: "避難場所・避難所・帰宅困難者支援施設・AED設置施設・公衆無線LANを1つの地図に重ねて表示。避難場所と避難所の役割の違い、災害種別ごとの対応確認に。"
  }
];

export default function Guide() {
  return (
    <>
      <Seo
        title={`数字ダッシュボード案内｜船橋市の人口・保育・財政などの数字で何が分かるか｜${siteConfig.name}`}
        description="CivicScope船橋の数字ダッシュボード（人口・保育・財政・鉄道・町会・防災など）の一覧と、それぞれで何が分かり、市民の判断にどう使えるかをまとめた案内です。手続きの記事は暮らしの手続きガイドから探せます。"
        path="/guide"
      />

      <section className="mx-auto max-w-5xl px-5 py-14">
        <p className="font-mono text-xs uppercase tracking-widest text-brass-dark">数字で確かめる（補助資料）</p>
        <h1 className="mt-2 font-display text-3xl text-ink md:text-4xl">数字ダッシュボード案内</h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">
          このページは、船橋市の公式データをもとにした「数字ダッシュボード」で何が分かり、
          住まい選び・保育園申込・加入の判断などにどう使えるかを一覧にした案内です。
          転入届・マイナンバー・ごみ・保育園の申込といった手続きそのものは、
          <Link href="/collections" className="underline hover:text-brass-dark">暮らしの手続きガイド</Link>
          から、期限と窓口つきで探せます。
        </p>

        {/* 用事に直結する代表5本だけ説明つきで大きく見せ、その他は補助資料として
            一覧のみに留める（統計の可視化がサイトの主役に見えないようにするため）。 */}
        <h2 className="mt-10 font-display text-xl font-bold text-ink">まず見る5本（用事に直結する数字）</h2>
        <div className="mt-4 divide-y divide-ink/10 border-t border-ink/10">
          {DASHBOARD_GUIDE.map((d) => (
            <Link key={d.href} href={d.href} className="group flex flex-col gap-1 py-5 hover:bg-ink/[0.02]">
              <h3 className="font-display text-lg text-ink group-hover:text-brass-dark">{d.title}</h3>
              <p className="text-sm text-ink-soft">{d.body}</p>
            </Link>
          ))}
        </div>

        <h2 className="mt-12 font-display text-xl font-bold text-ink">その他の数字について</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
          上の5本以外の数字は、記事の根拠データとして各記事の中から案内しています。
          一覧から探すより、知りたい用事の記事を開いて、そこから数字を確認するほうが、
          期限や窓口とあわせて判断できます。手続きそのものは
          <Link href="/collections" className="underline hover:text-brass-dark">暮らしの手続きガイド</Link>
          からどうぞ。
        </p>

        <p className="mt-10 text-sm text-ink-soft">
          数字の取得・加工方法は<Link href="/data-methodology" className="underline hover:text-brass-dark">データの扱い方</Link>にまとめています。
          「このデータも見てみたい」というご要望があれば、<Link href="/contact" className="underline hover:text-brass-dark">お問い合わせページ</Link>からぜひお寄せください。
        </p>
      </section>
    </>
  );
}
