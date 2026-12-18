import Link from "next/link";
import { CATEGORY_LIST, CATEGORY_CLASSES } from "../data/categories";

// カテゴリごとの紹介ボックス。アイコンがふわっと上下に浮かぶアニメーション付きで、
// トップページの新着記事の下にセクションとして表示する。飛び先は記事タグページ。
// 各カテゴリの説明文はここに直書きしている（description.jsのような別ファイルに
// 分けるほどの分量ではないため）。
const DESCRIPTIONS = {
  life: "転入届・ごみ・マイナンバーなど、暮らしの手続きと期限をまとめました。",
  kids: "保育園・学童・入学など、子育ての申込期限と窓口をまとめました。",
  town: "町会・自治会や公園など、地域の暮らしに関する記事です。",
  transit: "駅や住まい選びなど、交通と住まいに関する記事です。",
  safety: "避難場所や防災情報の登録など、安心・安全の備えをまとめました。",
  social: "税金・財政・市政など、行政のしくみに関する記事です。"
};

export default function CategoryIntroBoxes() {
  return (
    <section className="border-t border-ink/10 bg-white/60">
      <div className="mx-auto max-w-5xl px-5 py-14">
        <p className="font-mono text-xs uppercase tracking-widest text-brass-dark">カテゴリ</p>
        <h2 className="mt-2 font-display text-2xl font-bold text-ink">カテゴリで探す</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {CATEGORY_LIST.map((cat, i) => {
            const cls = CATEGORY_CLASSES[cat.key];
            return (
              <Link
                key={cat.key}
                href={`/articles/tag/${encodeURIComponent(cat.articleTag)}`}
                className="group flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-pop transition-transform hover:-translate-y-1"
              >
                <span
                  className={`animate-float-icon flex h-14 w-14 items-center justify-center rounded-full ${cls.dot} text-2xl shadow-pop`}
                  style={{ animationDelay: `${i * 0.25}s` }}
                  aria-hidden="true"
                >
                  {cat.emoji}
                </span>
                <h3 className={`mt-4 font-display text-base font-bold ${cls.text}`}>{cat.label}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-soft">{DESCRIPTIONS[cat.key]}</p>
                <span className="mt-3 text-xs font-bold text-ink-soft transition-colors group-hover:text-brass-dark">
                  見てみる →
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
