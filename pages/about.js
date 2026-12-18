import Seo from "../components/Seo";
import Link from "next/link";
import SectionLabel from "../components/SectionLabel";
import { siteConfig } from "../data/siteConfig";

export default function About() {
  return (
    <>
      <Seo title={`About｜${siteConfig.name}`} description="CivicScope船橋の運営方針、データの出典、免責事項について。" path="/about" />

      <section className="mx-auto max-w-2xl px-5 py-14">
        <p className="font-mono text-xs uppercase tracking-widest text-brass-dark">About</p>
        <h1 className="mt-2 font-display text-3xl text-ink md:text-4xl">CivicScope船橋について</h1>

        <div className="mt-10 space-y-10 text-[15px] leading-[1.9] text-ink-soft">
          <div>
            <SectionLabel code="§1">サイトの目的</SectionLabel>
            <p>
              CivicScope（シビックスコープ）船橋は、船橋市で暮らす人のための手続き・生活ガイドです。
              転入届、マイナンバーカード、ごみの出し方、保育園・学童の申込、介護保険の申請など、
              期限と窓口が決まっている用事を、市の公式情報をもとに「いつまでに・どこで・何を持っていくか」
              まで整理して届けます。人口や町会・自治会などの数字は、引っ越しや子育ての判断材料として
              補助的に添えています。「civic（市民の）」と「scope（観測する道具）」を掛け合わせた名前です。
            </p>
            <p className="mt-4">
              本サイトは船橋市および関連機関が運営する公式サイトではありません。行政手続きや制度の詳細については、
              必ず船橋市の公式サイト・窓口をご確認ください。
            </p>
          </div>

          <div id="operator" className="scroll-mt-24">
            <SectionLabel code="§2">運営者について</SectionLabel>
            <p>
              運営者は船橋市に20年以上住み、かつて千葉県職員として7年間、行政のDX推進やオープンデータの利活用推進に携わっていました。子どもが3人おり、子ども医療費助成や各種届出など、家族に関係する手続きで市の窓口を実際に利用してきました。
              統計や行政データが「公開」されてはいても、専門的な様式のまま担当課の引き出しの中に留まり、
              本来それを必要としている市民や事業者のもとには届いていない――そうした現場をいくつも見てきたことが、
              このサイトを立ち上げた原点になっています。せっかく作られたデータが、誰にも開かれないまま眠っているのは、
              あまりにもったいないと感じていました。
            </p>
            <p className="mt-4">
              その後、データサイエンティストとしてIT企業でのコンサルティング業務に従事し、データ分析・可視化を通じて
              企業や自治体の意思決定を支援する仕事に携わってきました。行政の内側でデータが作られる現場と、
              外側でデータを読み解き意思決定に活かす現場の両方を見てきた経験から、「公開されたデータを、実際に
              価値のある形に翻訳する」ことに強い関心を持っています。
            </p>
            <p className="mt-4">
              船橋市は運営者にとって縁の深い、なじみのあるまちです。人口動態や防災情報といった暮らしに直結する
              データはもちろん、梨畑が広がる田園風景から大型商業施設が並ぶ湾岸エリアまで、まちの多様な魅力についても
              あわせて発信していきたいと考えています。CivicScope船橋は、データという少し無機質に見える切り口を通じて、
              船橋というまちをより解像度高く、そして少し愛着を持って眺めてもらうためのメディアを目指しています。
            </p>
            <p className="mt-4">
              運営者自身、他所から船橋市に引っ越してきて、現在も暮らしています。移り住む際に重視したのは
              駅・交通の便で、実際に暮らしてみても、そこに不満を感じたことはありません。市内では特に北部の里山に近いエリアや、交通の要衝である西船橋方面に思い入れがあり、
              中心市街地とはまた違った暮らしやすさを、この
              サイトの記事でも折に触れて紹介しています。データへの関心は特定の分野に絞らず、人口・子育てから
              防災、ごみ・リサイクルまで幅広く、船橋市に関するデータであれば基本的に何でも掘り下げたいと
              思っています。
            </p>
          </div>

          <div>
            <SectionLabel code="§3">データの出典・ライセンス</SectionLabel>
            <p>
              本サイトで扱うデータは、
              <a href={siteConfig.bodik.orgCatalogUrl} target="_blank" rel="noreferrer" className="underline hover:text-brass-dark">
                船橋市オープンデータカタログ（BODIK ODCS）
              </a>
              にて{siteConfig.bodik.license}のもとで公開されている二次利用可能なデータです。
              ライセンスの詳細は
              <a href={siteConfig.bodik.licenseUrl} target="_blank" rel="noreferrer" className="underline hover:text-brass-dark">
                クリエイティブ・コモンズ 表示4.0国際
              </a>
              をご参照ください。
            </p>
          </div>

          <div>
            <SectionLabel code="§4">分析・可視化の方針</SectionLabel>
            <p>
              グラフ化にあたっては、原データの列構成や定義をできる限りそのまま尊重し、
              前月比・前年同月比などの補助的な指標を自動計算して付加しています。
              コメント・解説記事は編集部による独自の見解であり、船橋市の公式見解ではありません。
              誤りを見つけた場合は、お問い合わせページよりご連絡いただけますと幸いです。
            </p>
          </div>

          <div>
            <SectionLabel code="§5">免責事項</SectionLabel>
            <p>
              本サイトに掲載する情報の正確性・完全性・最新性については万全を期していますが、
              保証するものではありません。本サイトの情報を利用したことにより生じた損害について、
              運営者は一切の責任を負いかねます。重要な判断を行う際は、必ず一次情報をご確認ください。
            </p>
          </div>

          <div>
            <SectionLabel code="§6">広告・アフィリエイトについて</SectionLabel>
            <p>
              本サイトはGoogle AdSenseによる広告を掲載することがあります。アフィリエイト広告は、
              引っ越し手続きの記事末尾の独立した広告欄（A8.net経由）と、防災グッズの選び方のページにある
              Amazonアソシエイト・楽天アフィリエイトの商品リンクに限って掲載しており、
              解説記事の末尾に商品リンクを置く枠は現在掲載していません。
              Amazonのアソシエイトとして、{siteConfig.nameJa}は適格販売により収入を得ています。
              楽天市場の商品リンクも、購入時に紹介料を得ることがあります。
              広告・商品リンクの掲載は、記事の内容や評価に影響を与えないよう努めています。
            </p>
          </div>

          <div>
            <SectionLabel code="§7">データ分析・可視化のご相談</SectionLabel>
            <p>
              運営者は、データサイエンティストとして企業・自治体のデータ分析・可視化による意思決定支援に
              携わっています。本サイトと同様の考え方で、社内データの可視化やダッシュボード構築、
              オープンデータを活用した分析等のご相談を承ることも可能です。ご興味のある方は、
              <Link href="/contact" className="underline hover:text-brass-dark">
                お問い合わせページ
              </Link>
              よりご連絡ください。
            </p>
          </div>

          <div id="policy" className="scroll-mt-24">
            <SectionLabel code="§8">編集方針と訂正について</SectionLabel>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <span className="font-bold text-ink">一次情報を優先します。</span>
                船橋市・国・県など、公的機関が公表している資料を、数字の根拠にします。出典は、各記事の末尾に、リンクつきで記載します。
              </li>
              <li>
                <span className="font-bold text-ink">事実・計算・見解を、分けて書きます。</span>
                公表された数字と、運営者が計算した数字（「筆者が計算」と明記）、運営者の見解（「筆者の見解」「筆者の体験と考え」と明記）を、区別して書きます。
              </li>
              <li>
                <span className="font-bold text-ink">制度・手続きの記事は、公式の更新日を示します。</span>
                手数料や期限は変わることがあるため、実際の手続きの前に、公式サイトで最新の情報を確認していただくよう、記事にも書いています。
              </li>
              <li>
                <span className="font-bold text-ink">誤りは訂正します。</span>
                誤りに気づいた場合、または、ご指摘をいただいた場合は、本文を訂正し、重要な訂正は、記事の末尾に書き添えます。ご連絡は、
                <Link href="/contact" className="underline hover:text-brass-dark">
                  お問い合わせページ
                </Link>
                からお願いします。
              </li>
              <li>
                <span className="font-bold text-ink">広告・アフィリエイトから独立して書きます。</span>
                広告主やアフィリエイト先の意向で、記事の内容や数字を変えることはありません。
              </li>
              <li>
                <span className="font-bold text-ink">個別の専門的な助言ではありません。</span>
                医療・法律・税務などの個別の判断は、専門家や、公式の窓口にご相談ください。
              </li>
            </ul>
          </div>

          <div>
            <SectionLabel code="§9">運営者への連絡先</SectionLabel>
            <p>
              データの誤りのご指摘、記事へのご意見、その他お問い合わせは、メール
              （<a href={`mailto:${siteConfig.contactEmail}`} className="font-mono underline hover:text-brass-dark">{siteConfig.contactEmail}</a>）
              または
              <Link href="/contact" className="underline hover:text-brass-dark">お問い合わせページ</Link>
              からお願いします。内容を確認の上、順次対応いたします。
            </p>
          </div>

          {/* カテゴリカラーの由来は、目立たせる情報ではないため、ページ末尾に小さく補足として記載 */}
          <p className="border-t border-ink/10 pt-6 text-xs leading-relaxed text-ink-soft/70">
            ダッシュボード一覧などで使われている分野別のカラーは、船橋市にゆかりのある配色（南部・三番瀬の海の青、
            人々の心を表す赤紫、商工業の成熟を表すえんじ色、北部の里山の緑、市の花木にちなむひまわり色・サザンカ色）を
            参考にしています。
          </p>
        </div>
      </section>
    </>
  );
}
