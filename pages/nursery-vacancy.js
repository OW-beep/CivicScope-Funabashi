import Seo from "../components/Seo";
import SectionLabel from "../components/SectionLabel";
import StatCard from "../components/StatCard";
import AdSlot from "../components/AdSlot";
import DashboardFooterLinks from "../components/DashboardFooterLinks";
import NurseryVacancyTable from "../components/NurseryVacancyTable";
import { siteConfig } from "../data/siteConfig";
import {
  NURSERY_META,
  NURSERY_AREAS,
  NURSERY_FACILITIES,
  MONTHLY_SCHEDULE,
  BASE_POINTS
} from "../data/nurseryVacancy";

export default function NurseryVacancy() {
  return (
    <>
      <Seo
        title={`保育園 空き・受入れ予定・昨年ボーダー 園別一覧｜${siteConfig.name}`}
        description="船橋市が公表した令和9年4月・1月の受入れ可能性一覧と、昨年4月1次の最低点数（ボーダー）を園別・年齢別に掲載。自分の点数で入れる園を絞り込めます。令和8年11月20日時点の市公表データ。"
        path="/nursery-vacancy"
      />

      <section className="mx-auto max-w-5xl px-5 py-14">
        <p className="font-mono text-xs uppercase tracking-widest text-brass-dark">Nursery vacancy</p>
        <h1 className="mt-2 font-display text-3xl text-ink md:text-4xl">
          保育園の空き・受入れ予定と昨年ボーダー（園別一覧）
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">
          「うちの子の点数で、どこの園に入れそうか」——保育園探しで一番知りたいのは、その答えです。
          このページは船橋市が公表した受入れ予定と昨年の最低点数（ボーダー）を園ごとに並べ、
          年齢とエリア、自分の点数で絞り込めるようにしたものです。評判や口コミは載せていません。
          数字はすべて市の公表データで、出典と日付を明記しています。
        </p>

        {/* 更新日と締切の注意 */}
        <div className="mt-8 border-2 border-brass/60 bg-brass/10 p-5">
          <p className="font-display text-base text-ink">まず確認：{NURSERY_META.sourceDateLabel}</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            {NURSERY_META.aprDeadlineLabel}。4月入所を逃した方は、月次入所（1月・5月以降）と
            令和10年4月入所の準備が次の選択肢です。このページの数字は市の公表時点のもので、
            受入れ予定は状況により変わります。申し込む前に必ず市の最新ページで確認してください。
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            公式の確認先：{NURSERY_META.contactName}（電話 {NURSERY_META.contactPhone}、市役所本庁舎3階）。
            出張所・連絡所では相談や申請書類は受け付けていません。
          </p>
        </div>

        {/* サマリー */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="令和9年4月 受入れ予定（全市）" value="3,537" unit="人" delta="1歳 1,364人・0歳 859人" deltaLabel="年齢別で最多" />
          <StatCard label="令和9年1月 受入れ予定（全市）" value="200" unit="人" delta="0〜1歳は15人" deltaLabel="3歳以上が中心" />
          <StatCard label="掲載している園" value="202" unit="園" delta="市の受入れ可能性一覧 全園" deltaLabel="公表範囲" />
          <StatCard label="昨年ボーダーが分かる園" value="182" unit="園" delta="令和8年4月1次" deltaLabel="最低点数の一覧表から" />
        </div>

        {/* 数字の読み方 */}
        <div className="mt-14">
          <SectionLabel code="HOW TO READ">数字の読み方 — 3ステップで絞る</SectionLabel>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink-soft">
            <p>
              <span className="font-medium text-ink">ステップ1：自分の点数を知る。</span>
              保育園の利用調整は、まず「基本点＋調整点1」の合計点の高い順に決まります。基本点は保護者1人あたり、
              月の労働時間で決まります（下の表）。夫婦とも月160時間以上働いていれば、基本点だけで200点です。
              そこに調整点1（きょうだいが在園している＋30点、育児休業明け＋20点など）が加わります。
            </p>
            <div className="overflow-x-auto border border-ink/10">
              <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-ink text-paper">
                    <th className="px-3 py-2 font-normal">保護者1人の月労働時間（休憩を含む）</th>
                    <th className="whitespace-nowrap px-3 py-2 font-normal">基本点</th>
                  </tr>
                </thead>
                <tbody>
                  {BASE_POINTS.map((row, i) => (
                    <tr key={row.hours} className={i % 2 === 0 ? "bg-white/70" : "bg-paper-dark/40"}>
                      <td className="px-3 py-2">{row.hours}</td>
                      <td className="px-3 py-2">{row.points}点</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs">
              出典：市「令和9年度（2027年度）保育所等利用調整基準 早見表」。労働以外（出産・疾病・介護・就学など）にも
              基本点の決まりがあります。調整点1の主なもの：きょうだい在園＋30点、きょうだい同時申込＋10点、
              育休明け＋20点、ひとり親世帯＋30点。ただし育児休業の延長を許容できる場合は、調整点1が「−350点」のみ適用されます
              （実質、育休を延長できる家庭は後回しになります）。詳しくは市の早見表をご確認ください。
            </p>
            <p>
              <span className="font-medium text-ink">ステップ2：受入れ予定で絞る。</span>
              下の一覧で年齢とエリアを選び、「受入れ予定がある園だけ表示」にチェックを入れます。
              4月入所の受入れ予定は全市で3,537人ありますが、1歳が1,364人と最も多く、2歳は331人と少ないなど、
              年齢によって枠の数が大きく違います。1月入所は全市で200人、そのうち0〜1歳は15人しかありません。
            </p>
            <p>
              <span className="font-medium text-ink">ステップ3：昨年ボーダーと比べる。</span>
              「自分の点数」を入れると、各行に「昨年なら入れた点数」か「昨年は届かなかった点数」が表示されます。
              昨年ボーダーが220点の園に、自分の点数が220点あれば、昨年なら承諾ラインに届いていたことになります。
              ただし同点の場合は調整点2（祖父母の年齢・居住地など）で決まるため、同じ点数でも結果が分かれることがあります。
            </p>
          </div>
        </div>

        {/* 一覧表 */}
        <div className="mt-14">
          <SectionLabel code="TABLE">園別一覧 — 年齢・エリア・自分の点数で絞り込む</SectionLabel>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
            2027年4月と2027年1月の受入れ予定、昨年（2026年）4月1次の承諾人数と最低点数を、市の公表データから転記しています。
            園名は市の受入れ可能性一覧の表記そのままです。
          </p>
          <div className="mt-6">
            <NurseryVacancyTable facilities={NURSERY_FACILITIES} areas={NURSERY_AREAS} />
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink-soft">
            出典：
            <a href={NURSERY_META.aprSourceUrl} target="_blank" rel="noreferrer" className="underline hover:text-brass-dark">
              市「{NURSERY_META.aprListLabel}」
            </a>
            ・
            <a href={NURSERY_META.borderSourceUrl} target="_blank" rel="noreferrer" className="underline hover:text-brass-dark">
              市「{NURSERY_META.borderListLabel}」
            </a>
            （いずれも市が令和8年11月20日に公表）。1月の一覧は市の同ページで公開されています。
          </p>
        </div>

        {/* 申込締切 */}
        <div className="mt-14">
          <SectionLabel code="DEADLINE">申込締切と申込方法</SectionLabel>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">
            令和9年4月入所の申込は2026年11月30日で締切済みです。月次入所は、入所希望月の約1か月前が締切で、
            申込書の受付は約2か月前から始まります。市の日程表（2026年12月1日公表）によると、2027年5月以降の
            締切は次のとおりです。
          </p>
          <div className="mt-4 overflow-x-auto border border-ink/10">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-ink text-paper">
                  <th className="px-3 py-2 font-normal">入所希望日</th>
                  <th className="whitespace-nowrap px-3 py-2 font-normal">申込書 受付開始日</th>
                  <th className="whitespace-nowrap px-3 py-2 font-normal">受付終了日（郵送・オンライン・窓口）</th>
                  <th className="whitespace-nowrap px-3 py-2 font-normal">利用調整会議日</th>
                </tr>
              </thead>
              <tbody>
                {MONTHLY_SCHEDULE.map((row, i) => (
                  <tr key={row.entry} className={i % 2 === 0 ? "bg-white/70" : "bg-paper-dark/40"}>
                    <td className="px-3 py-2">{row.entry}</td>
                    <td className="whitespace-nowrap px-3 py-2">{row.applyFrom}</td>
                    <td className="whitespace-nowrap px-3 py-2">{row.deadline}</td>
                    <td className="whitespace-nowrap px-3 py-2">{row.meeting}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink-soft">
            申込方法：新規申請はマイナポータル（国が運営する行政手続のオンライン窓口）、転園申請は船橋市スマート申請サービス、
            郵送と窓口（保育入園課のみ）も受け付けています。申込内容の修正・不足書類の提出・取下げには別途期限があります。
            2028年1月分以降のスケジュールは未定で、決まり次第市のホームページで公表されます。
            出典：市「2027年 保育所等の利用調整に関する日程表」（2026年12月1日）。
          </p>
        </div>

        {/* 事実と推察 */}
        <div className="mt-14 border-l-2 border-brass/60 bg-white/40 p-5 text-sm leading-relaxed text-ink-soft">
          <p className="font-display text-base text-ink">事実と推察の区別 — このページの数字の使い方</p>
          <p className="mt-2">
            <span className="font-medium text-ink">事実（市の公表データ）：</span>
            受入れ予定の人数、昨年の承諾人数と最低点数、申込締切、点数の決まりは、すべて船橋市が公表したものです。
            出典と公表日をこのページに明記しています。
          </p>
          <p className="mt-3">
            <span className="font-medium text-ink">推察・注意（このページの解釈）：</span>
            昨年ボーダーは「昨年、その園に入れた人のうち一番低かった点数」であり、今年も同じ点数で入れる保証はありません。
            市も「過去の最低点数は、次年度の利用調整を保証するものではない」と注意しています。受入れ予定も「予定」で、
            定員や枠は変わることがあります。昨年ボーダーが低い園＝入りやすい園、と単純に読むのも危険です。
            ボーダーが低いのは、その年にたまたま枠が多かった・希望者が少なかっただけかもしれません。
            園を選ぶときは、見学して雰囲気を確かめることも大切です（市も事前見学をすすめています）。
          </p>
          <p className="mt-3">
            <span className="font-medium text-ink">このページにないもの：</span>
            保育園の評判スコアや口コミは載せていません。園の良し悪しを点数で決めることはしません。
            各園の保育の内容や雰囲気は、市の「ここdeサーチ」や各園への見学でご確認ください。
          </p>
        </div>

        {/* 公式の確認先 */}
        <div className="mt-10 border border-ink/10 bg-white/60 p-5">
          <SectionLabel code="CONTACT">公式の確認先</SectionLabel>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            {NURSERY_META.contactName} — 電話 {NURSERY_META.contactPhone}（市役所本庁舎3階）。
            申込書類の提出・相談は保育入園課の窓口のみで、出張所・連絡所では受け付けていません。
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink-soft">
            <li>
              <a href={NURSERY_META.aprSourceUrl} target="_blank" rel="noreferrer" className="underline hover:text-brass-dark">
                市「令和9年4月 保育所等の受入れ可能性一覧」
              </a>
            </li>
            <li>
              <a href={NURSERY_META.borderSourceUrl} target="_blank" rel="noreferrer" className="underline hover:text-brass-dark">
                市「令和8年4月 保育所等の利用調整結果（最低点数一覧表）」
              </a>
            </li>
            <li>
              <a href={NURSERY_META.scheduleSourceUrl} target="_blank" rel="noreferrer" className="underline hover:text-brass-dark">
                市「保育所等の利用手続き・日程」
              </a>
            </li>
          </ul>
        </div>

        <div className="mt-10">
          <DashboardFooterLinks
            articleHref="/articles/funabashi-nursery-application-r9-guide"
            articleLabel="令和9年4月 保育園入所申込ガイド — 申込期間・点数の仕組み・必要書類"
          />
        </div>

        <div className="mt-8">
          <AdSlot slotId={process.env.NEXT_PUBLIC_ADSENSE_SLOT_NURSERY_VACANCY} className="h-24" />
        </div>
      </section>
    </>
  );
}
