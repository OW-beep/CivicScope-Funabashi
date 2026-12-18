import Link from "next/link";
import { siteConfig } from "../data/siteConfig";
import { CATEGORY_LIST, CATEGORY_CLASSES } from "../data/categories";
import OperatorNote from "./OperatorNote";

const SITE_LINKS = [
  { href: "/articles", label: "解説記事" },
  { href: "/collections", label: "暮らしの手続き（期限順）" },
  { href: "/nursery-vacancy", label: "保育園 空き・ボーダー一覧" },
  { href: "/childcare", label: "保育園ダッシュボード" },
  { href: "/chokai", label: "町会・自治会ダッシュボード" },
  { href: "/disaster-prevention", label: "防災ダッシュボード" },
  { href: "/dashboard", label: "人口ダッシュボード" },
  { href: "/guide", label: "数字ダッシュボード案内" },
  { href: "/about", label: "About / 運営者について" },
  { href: "/contact", label: "お問い合わせ" },
  { href: "/feed.xml", label: "新着記事RSS" }
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="rounded-t-3xl border-t border-ink/10 bg-ink text-paper">
      {/* Fukuoka Factsのフッターと同様、ヘッダー下のタグバーと同じカテゴリ一覧をここにも
          繰り返し表示し、ページの最後まで読んだ人にも別カテゴリへの導線を用意する */}
      <div className="flex flex-wrap justify-center gap-2 border-b border-paper/10 px-5 py-4">
        {CATEGORY_LIST.map((cat) => {
          const cls = CATEGORY_CLASSES[cat.key];
          return (
            <Link
              key={cat.key}
              href={`/articles/tag/${encodeURIComponent(cat.articleTag)}`}
              className={`inline-flex items-center gap-1.5 rounded-full ${cls.bgSoft} px-3 py-1 text-xs font-bold ${cls.text}`}
            >
              <span aria-hidden="true">{cat.emoji}</span>
              {cat.label}
            </Link>
          );
        })}
      </div>

      {/* 運営者の紹介への導線。フッター最上部に一行で置き、誰が運営しているかをすぐ分かるようにする */}
      <div className="border-b border-paper/10 px-5 py-5">
        <div className="mx-auto max-w-5xl">
          <OperatorNote tone="dark" />
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-5 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="md:col-span-1">
            <p className="font-display text-lg font-bold">
              Civic<span className="text-brass-light">Scope</span> 船橋
            </p>
            <p className="mt-3 text-sm leading-relaxed text-paper/70">
              {siteConfig.description}
            </p>
          </div>

          {/* サイト内リンク：項目数が多いため、縦一列ではなく複数列に折り返して
              フッター全体の高さを抑える（columns-*でCSS段組みにしている） */}
          <div className="md:col-span-2">
            <p className="mb-3 text-xs uppercase tracking-widest text-paper/50">サイト内</p>
            <ul className="columns-2 gap-x-6 text-sm text-paper/80 sm:columns-3">
              {SITE_LINKS.map((link) => (
                <li key={link.href} className="mb-2 break-inside-avoid">
                  <Link href={link.href} className="hover:text-brass-light">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 grid gap-6 border-t border-paper/10 pt-6 sm:grid-cols-2">
          <div>
            <p className="mb-3 text-xs uppercase tracking-widest text-paper/50">運営情報</p>
            <ul className="space-y-2 text-sm text-paper/80">
              <li><Link href="/guide" className="hover:text-brass-light">数字ダッシュボード案内</Link></li>
              <li><Link href="/data-methodology" className="hover:text-brass-light">データの取得・加工方法について</Link></li>
              <li><Link href="/editorial-policy" className="hover:text-brass-light">編集方針</Link></li>
              <li><Link href="/sitemap" className="hover:text-brass-light">サイトマップ</Link></li>
              <li><Link href="/contact" className="hover:text-brass-light">お問い合わせ</Link></li>
              <li><Link href="/privacy" className="hover:text-brass-light">プライバシーポリシー</Link></li>
              <li><Link href="/terms" className="hover:text-brass-light">利用規約・データの出典</Link></li>
              <li>
                <a href={siteConfig.bodik.orgCatalogUrl} target="_blank" rel="noreferrer" className="hover:text-brass-light">
                  船橋市オープンデータカタログ（原典）
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-end gap-2 text-xs text-paper/50 sm:items-end sm:text-right">
            <p>© {year} {siteConfig.name}. 本サイトは船橋市の公式サイトではありません。</p>
            <p>データ出典：船橋市オープンデータカタログ（{siteConfig.bodik.license}）</p>
          </div>
        </div>

        {/* 本サイトは船橋市の非公式メディアのため、公式サイトへの導線をひときわ
            目立つボタンとして最下部に用意する（Fukuoka Factsのフッターにある
            「福岡市のウェブサイト」導線を参考にした構成） */}
        <div className="mt-8 flex justify-center border-t border-paper/10 pt-8">
          <a
            href={siteConfig.cityWebsiteUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-sm font-bold text-ink shadow-pop transition-transform hover:-translate-y-0.5"
          >
            🏛️ 船橋市公式ホームページはこちら
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
