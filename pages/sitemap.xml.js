import { siteConfig } from "../data/siteConfig";
import { articles, getAllTags, tagToSlug } from "../data/articles";
import { noindexArticles } from "../data/noindexArticles";

const STATIC_PATHS = [
  "",
  "/dashboard",
  "/children",
  "/senior-housing",
  "/welfare",
  "/public-safety",
  "/finance",
  "/gender-participation",
  "/employment",
  "/citizen-consultation",
  "/parks",
  "/library",
  "/area-map",
  "/district-explorer",
  "/rail-ridership",
  "/bus-ridership",
  "/childcare",
  "/nursery-vacancy",
  "/chokai",
  "/food-businesses",
  "/life-sanitation",
  "/disaster-prevention",
  "/dog-registration",
  "/recommended-disaster-goods",
  "/articles",
  "/collections",
  "/advertise",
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
  const tagUrls = getAllTags().map(({ tag }) => ({
    loc: `${siteConfig.url}/articles/tag/${tagToSlug(tag)}`
  }));
  const urls = [...staticUrls, ...articleUrls, ...tagUrls];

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
