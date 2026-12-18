import { siteConfig } from "../data/siteConfig";
import { articles } from "../data/articles";
import { noindexArticles } from "../data/noindexArticles";

const STATIC_PATHS = [
  "",
  "/dashboard",
  "/childcare",
  "/nursery-vacancy",
  "/chokai",
  "/disaster-prevention",
  "/articles",
  "/collections",
  "/guide",
  "/data-methodology",
  "/about",
  "/editorial-policy",
  "/sitemap",
  "/contact",
  "/privacy",
  "/terms"
];

function generateSitemap() {
  const staticUrls = STATIC_PATHS.map((p) => ({ loc: `${siteConfig.url}${p}` }));
  const articleUrls = articles.filter((a) => !(a.slug in noindexArticles)).map((a) => ({
    loc: `${siteConfig.url}/articles/${a.slug}`,
    lastmod: a.updated || a.date
  }));
  // タグ別アーカイブ（/articles/tag/*）は sitemap に入れない。
  // 記事一覧の並び替えにすぎず、記事数が少ないタグは薄いアーカイブになるため。
  // 内部リンク（記事一覧・サイトマップページ）からは辿れるので発見性は保たれる。
  // 記事数5本未満のタグページ自体にも noindex を付けている（pages/articles/tag/[tag].js）。
  const urls = [...staticUrls, ...articleUrls];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) =>
      `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}</url>`
  )
  .join("\n")}
</urlset>`;
}

export async function getServerSideProps({ res }) {
  res.setHeader("Content-Type", "text/xml");
  res.write(generateSitemap());
  res.end();
  return { props: {} };
}

export default function Sitemap() {
  return null;
}
