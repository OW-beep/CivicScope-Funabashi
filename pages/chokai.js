import Seo from "../components/Seo";
import dynamic from "next/dynamic";
import SectionLabel from "../components/SectionLabel";
import StatCard from "../components/StatCard";
import SearchableTable from "../components/SearchableTable";
import AdSlot from "../components/AdSlot";
import DashboardFooterLinks from "../components/DashboardFooterLinks";
import ChartErrorBoundary from "../components/ChartErrorBoundary";
import DataUnavailableNotice from "../components/DataUnavailableNotice";
import { siteConfig, datasets } from "../data/siteConfig";
import { getDatasetRecords } from "../lib/bodik";
import {
  getFunabashiTownIndex,
  guessAddressField,
  guessCategoryField,
  aggregateByTown,
  aggregateByField,
  buildDistributionInsights
} from "../lib/geo";
import { getFunabashiBoundaryRings } from "../lib/geoBoundary";
import { getChokaiHouseholdSeries, buildChokaiTrendInsights } from "../data/chokaiTrend";
import { buildDatasetJsonLd } from "../lib/datasetSchema";

const TownBubbleMap = dynamic(() => import("../components/TownBubbleMap"), { ssr: false });
const CategoryBarChart = dynamic(() => import("../components/CategoryBarChart"), { ssr: false });
const PopulationChart = dynamic(() => import("../components/PopulationChart"), { ssr: false });

const MIN_MATCH_RATIO = 0.2;
const CATEGORY_FIELD_PATTERNS = [/地区/, /町丁目/, /町名/, /エリア/];

export async function getStaticProps() {
  let fields = [];
  let records = [];
  let error = null;
  let points = [];
  let boundary = [];
  let insights = null;
  let mapAvailable = false;
  let categoryData = [];
  let categoryFieldLabel = null;

  try {
    const data = await getDatasetRecords(datasets.chokai.id);
    fields = data.fields;
    records = data.records;

    if (!data.datastoreActive) {
      error = "このデータセットは検索可能な形式（DataStore）が未設定のため、原典サイトをご覧ください。";
    } else {
      const addressField = guessAddressField(fields, records);
      if (addressField) {
        const index = await getFunabashiTownIndex();
        const agg = aggregateByTown(records, addressField, index);
        if (agg.points.length && agg.matched / agg.total >= MIN_MATCH_RATIO) {
          points = agg.points;
          mapAvailable = true;
          insights = buildDistributionInsights(points, records.length);
          try {
            boundary = await getFunabashiBoundaryRings();
          } catch (e) {
            boundary = [];
          }
        }
      }

      // 地図表示に十分な精度で位置が特定できなかった場合、
      // 「地区」など、より粗いカテゴリ列での集計・ランキング表示にフォールバックする。
      if (!mapAvailable) {
        const categoryField = guessCategoryField(fields, CATEGORY_FIELD_PATTERNS, records);
        if (categoryField) {
          categoryData = aggregateByField(records, categoryField);
          categoryFieldLabel = categoryField;
          insights = buildDistributionInsights(categoryData, records.length);
        }
      }
    }
  } catch (e) {
    error = "データの取得に失敗しました。しばらくしてから再度お試しください。";
  }

  return {
    props: {
      fields,
      records,
      error,
      points,
      boundary,
      insights,
      mapAvailable,
      categoryData,
      categoryFieldLabel,
      chokaiTrendSeries: getChokaiHouseholdSeries(),
      chokaiTrendInsights: buildChokaiTrendInsights()
    },
    revalidate: 60 * 60 * 24
  };
}

export default function Chokai({
  fields,
  records,
  error,
  points,
  boundary,
  insights,
  mapAvailable,
  categoryData,
  categoryFieldLabel,
  chokaiTrendSeries,
  chokaiTrendInsights
}) {
  const hasCategoryFallback = !mapAvailable && categoryData.length > 0;

  // 検索では「町会 一覧」「自治会 マップ」で探されることが多いため、
  // タイトル・説明文・見出しに「一覧」「マップ」を含める。
  // ただし地図は位置情報が十分に特定できたときだけ表示されるため、
  // 地図が出ない場合は「マップ」と書かず、地区別ランキングの説明に切り替える。
  const countText = records.length ? `${records.length.toLocaleString("ja-JP")}件の` : "";
  const seoTitle = mapAvailable
    ? `船橋市の町会・自治会 一覧とマップ｜町会名・地区名で検索｜${siteConfig.name}`
    : `船橋市の町会・自治会 一覧｜町会名・地区名で検索｜${siteConfig.name}`;
  const seoDescription = `船橋市内の${countText}町会・自治会を、一覧表（町会名・地区名で検索）と${
    mapAvailable ? "町丁目別の分布マップ" : "地区別のランキング"
  }で確認できます。船橋市オープンデータをもとに、原則24時間ごとに自動更新しています。`;

  return (
    <>
      <Seo
        title={seoTitle}
        description={seoDescription}
        path="/chokai"
        jsonLd={buildDatasetJsonLd({
          name: datasets.chokai.label,
          description: datasets.chokai.description,
          path: "/chokai",
          sourceUrl: datasets.chokai.sourceUrl,
          keywords: ["町会", "自治会", "地域コミュニティ"]
        })}
      />

      <section className="mx-auto max-w-5xl px-5 py-14">
        <p className="font-mono text-xs uppercase tracking-widest text-brass-dark">Dashboard</p>
        <h1 className="mt-2 font-display text-3xl text-ink md:text-4xl">船橋市の町会・自治会 一覧{mapAvailable ? "・マップ" : ""}</h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">
          船橋市オープンデータカタログの「{datasets.chokai.label}」をもとに、地域ごとの分布を地図とランキングで可視化しています。
          {datasets.chokai.description}
        </p>

        {error ? (
          <DataUnavailableNotice message={error} sourceUrl={datasets.chokai.sourceUrl} sourceLabel={datasets.chokai.label} />
        ) : (
          <>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <StatCard label="登録件数" value={records.length.toLocaleString("ja-JP")} unit="件" />
              {insights ? (
                <>
                  <StatCard
                    label={mapAvailable ? "最も件数が多い町丁目" : "最も件数が多いエリア"}
                    value={insights.top.label}
                    delta={`${insights.top.count.toLocaleString("ja-JP")}件`}
                    deltaLabel={`全体の${insights.topShare.toFixed(1)}%`}
                  />
                  <StatCard
                    label={mapAvailable ? "分布している町丁目数" : "分布しているエリア数"}
                    value={insights.areaCount.toLocaleString("ja-JP")}
                    unit={mapAvailable ? "町丁目" : "エリア"}
                  />
                </>
              ) : null}
            </div>

            {mapAvailable ? (
              <>
                <div className="mt-10 border border-ink/10 bg-white/60 p-5">
                  <SectionLabel code="FIG.1">町丁目別分布マップ</SectionLabel>
                  <ChartErrorBoundary>
                    <TownBubbleMap points={points} boundary={boundary} unit="件" />
                  </ChartErrorBoundary>
                </div>

                <div className="mt-8 border border-ink/10 bg-white/60 p-5">
                  <SectionLabel code="FIG.2">町丁目別 件数ランキング</SectionLabel>
                  <ChartErrorBoundary>
                    <CategoryBarChart data={points} unit="件" />
                  </ChartErrorBoundary>
                </div>
              </>
            ) : hasCategoryFallback ? (
              <div className="mt-10 border border-ink/10 bg-white/60 p-5">
                <SectionLabel code="FIG.1">{`エリア別 件数ランキング（${categoryFieldLabel}）`}</SectionLabel>
                <ChartErrorBoundary>
                  <CategoryBarChart data={categoryData} unit="件" />
                </ChartErrorBoundary>
              </div>
            ) : (
              <p className="mt-8 text-sm text-ink-soft">
                このデータセットには可視化に十分な位置・地区情報が含まれていなかったため、下記の一覧からご確認ください。
              </p>
            )}

            {insights ? (
              <div className="mt-8 border-l-2 border-brass/60 bg-white/40 p-5 text-sm leading-relaxed text-ink-soft">
                <p className="font-display text-base text-ink">読み解きメモ</p>
                <p className="mt-2">
                  町会・自治会は市内{insights.areaCount}
                  {mapAvailable ? "の町丁目" : "のエリア"}
                  に分布しており、最も多いのは「{insights.top.label}」で
                  {insights.top.count.toLocaleString("ja-JP")}件（全体の{insights.topShare.toFixed(1)}%）でした。
                  上位3{mapAvailable ? "町丁目" : "エリア"}で全体の{insights.top3Share.toFixed(1)}%を占めています。
                </p>
              </div>
            ) : null}

            <div className="mt-10">
              <SectionLabel code="TABLE">詳細一覧（補助・全件検索）</SectionLabel>
              <SearchableTable fields={fields} records={records} searchPlaceholder="町会名・地区名で検索" />
            </div>
          </>
        )}

        {chokaiTrendInsights ? (
          <div className="mt-10 border-t border-ink/10 pt-10">
            <SectionLabel code="FIG.T">加入世帯数の5年間の推移（船橋市統計書より）</SectionLabel>
            <p className="max-w-2xl text-sm leading-relaxed text-ink-soft">
              上記の地図・一覧は現時点のスナップショットです。経年の変化を見るために、船橋市統計書「O 市民生活」
              に収録されている過去5年分（各年4月1日現在）のデータも参考として掲載します。
            </p>
            <div className="mt-6 border border-ink/10 bg-white/60 p-5">
              <ChartErrorBoundary>
                <PopulationChart data={chokaiTrendSeries} seriesLabel="加入世帯数" unit="世帯" periodLabel="年" />
              </ChartErrorBoundary>
            </div>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">
              町会・自治会数は{chokaiTrendInsights.first.label}の{chokaiTrendInsights.first.count}団体から
              {chokaiTrendInsights.latest.label}の{chokaiTrendInsights.latest.count}団体へと増加した一方、
              加入世帯数は{chokaiTrendInsights.first.households.toLocaleString("ja-JP")}世帯から
              {chokaiTrendInsights.latest.households.toLocaleString("ja-JP")}世帯へと
              {chokaiTrendInsights.householdLongTermDiff < 0 ? "減少" : "増加"}しています
              （{chokaiTrendInsights.householdLongTermRate > 0 ? "+" : ""}
              {chokaiTrendInsights.householdLongTermRate.toFixed(1)}%）。団体数が増えているにもかかわらず加入世帯数が
              減っているということは、1団体あたりの平均加入世帯数が縮小していることを意味します。
            </p>
          </div>
        ) : null}

        <p className="mt-6 text-xs text-ink-soft">
          ※ 加入方法や活動内容など詳細については、必ず船橋市の公式窓口にご確認ください。
        </p>

        <div className="mt-10">
          <DashboardFooterLinks articleHref="/articles/chokai-membership-guide" articleLabel="町会・自治会の加入状況から見る、地域のつながり" />
          </div>

          <div className="mt-8">
          <AdSlot slotId={process.env.NEXT_PUBLIC_ADSENSE_SLOT_CHOKAI} className="h-24" />
          </div>
      </section>
    </>
  );
}
