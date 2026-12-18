import Seo from "../components/Seo";
import dynamic from "next/dynamic";
import SectionLabel from "../components/SectionLabel";
import StatCard from "../components/StatCard";
import AdSlot from "../components/AdSlot";
import DashboardFooterLinks from "../components/DashboardFooterLinks";
import ChartErrorBoundary from "../components/ChartErrorBoundary";
import DataUnavailableNotice from "../components/DataUnavailableNotice";
import { siteConfig, datasets } from "../data/siteConfig";
import { getDatasetRecords, normalizeDogSeries, buildDogInsights } from "../lib/bodik";

const DualBarChart = dynamic(() => import("../components/DualBarChart"), { ssr: false });

export async function getStaticProps() {
  let series = [];
  let insights = null;
  let error = null;

  try {
    const data = await getDatasetRecords(datasets.dogRegistration.id);
    const normalized = normalizeDogSeries(data);
    if (normalized) {
      series = normalized.series;
      insights = buildDogInsights(normalized);
    } else {
      error = "データの列構成を自動認識できませんでした。原典データセットをご確認ください。";
    }
  } catch (e) {
    error = "データの取得に失敗しました。しばらくしてから再度お試しください。";
  }

  return {
    props: { series, insights, error },
    revalidate: 60 * 60 * 24
  };
}

export default function DogRegistration({ series, insights, error }) {
  return (
    <>
      <Seo title={`犬の登録・予防注射 ダッシュボード｜${siteConfig.name}`} description="船橋市の犬の登録頭数と狂犬病予防注射実施頭数の推移、および接種率を可視化したダッシュボードです。" path="/dog-registration" noindex />

      <section className="mx-auto max-w-5xl px-5 py-14">
        <p className="font-mono text-xs uppercase tracking-widest text-brass-dark">ダッシュボード</p>
        <h1 className="mt-2 font-display text-3xl text-ink md:text-4xl">犬の登録・予防注射 ダッシュボード</h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">
          船橋市オープンデータカタログの「{datasets.dogRegistration.label}」をもとに、登録頭数と予防注射実施頭数の推移、
          およびその比率（接種率の目安）を可視化しています。{datasets.dogRegistration.description}
        </p>

        {error ? (
          <DataUnavailableNotice
            message={error}
            sourceUrl={datasets.dogRegistration.sourceUrl}
            sourceLabel={datasets.dogRegistration.label}
          />
        ) : (
          <>
            {insights ? (
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                <StatCard
                  label="最新の登録頭数"
                  value={insights.latest.registered.toLocaleString("ja-JP")}
                  unit="頭"
                  delta={insights.latest.label}
                  deltaLabel="時点"
                />
                <StatCard
                  label="最新の予防注射実施頭数"
                  value={insights.latest.vaccinated.toLocaleString("ja-JP")}
                  unit="頭"
                />
                <StatCard
                  label="登録頭数に対する接種割合"
                  value={insights.latest.rate !== null ? insights.latest.rate.toFixed(1) : "―"}
                  unit="%"
                  delta={
                    insights.rateDiff !== null
                      ? `${insights.rateDiff > 0 ? "+" : ""}${insights.rateDiff.toFixed(1)}pt`
                      : null
                  }
                  deltaLabel="前期間比"
                  tone={insights.rateDiff > 0 ? "up" : insights.rateDiff < 0 ? "down" : "neutral"}
                />
              </div>
            ) : null}

            <div className="mt-10 border border-ink/10 bg-white/60 p-5">
              <SectionLabel code="図1">登録頭数と予防注射実施頭数の推移</SectionLabel>
              <ChartErrorBoundary>
                <DualBarChart data={series} />
              </ChartErrorBoundary>
            </div>

            {insights ? (
              <div className="mt-8 border-l-2 border-brass/60 bg-white/40 p-5 text-sm leading-relaxed text-ink-soft">
                <p className="font-display text-base text-ink">読み解きメモ</p>
                <p className="mt-2">
                  {insights.latest.label}時点の登録頭数は{insights.latest.registered.toLocaleString("ja-JP")}頭、
                  うち予防注射を実施したのは{insights.latest.vaccinated.toLocaleString("ja-JP")}頭で、
                  登録頭数に対する割合は{insights.latest.rate !== null ? insights.latest.rate.toFixed(1) : "―"}%でした。
                  この割合は実際の接種率そのものではなく、登録済みの頭数のうち届出ベースで注射が確認できた割合の目安である点にご留意ください。
                  登録や注射の手続きについては、
                  <a href="/articles/funabashi-dog-registration-procedure-guide" className="underline hover:text-brass-dark">手続きガイド</a>
                  をご覧ください。
                </p>
              </div>
            ) : null}
          </>
        )}

        <div className="mt-10">
          <DashboardFooterLinks
            articleHref="/articles/dog-registration-guide"
            articleLabel="犬の登録頭数と予防注射率からわかること"
            relatedLinks={[
              { href: "/public-safety", label: "治安・救急ダッシュボード" },
              { href: "/life-sanitation", label: "生活衛生施設ダッシュボード" }
            ]}
          />
        </div>

        <div className="mt-8">
          <AdSlot slotId={process.env.NEXT_PUBLIC_ADSENSE_SLOT_DOG} className="h-24" />
        </div>
      </section>
    </>
  );
}
