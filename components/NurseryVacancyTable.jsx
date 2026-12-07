import { useMemo, useState } from "react";

const AGE_LABELS = ["0歳", "1歳", "2歳", "3歳", "4歳", "5歳"];

function fmt(n) {
  return n === null || n === undefined ? "―" : String(n);
}

// 昨年ボーダーに対する自分の点数の判定
function pointVerdict(minPoints, myPoints) {
  if (myPoints === null || myPoints === "") return null;
  if (minPoints === null || minPoints === undefined) return "nodata";
  return Number(myPoints) >= minPoints ? "within" : "over";
}

export default function NurseryVacancyTable({ facilities, areas }) {
  const [age, setAge] = useState(1);
  const [area, setArea] = useState("all");
  const [query, setQuery] = useState("");
  const [myPoints, setMyPoints] = useState("");
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [sort, setSort] = useState("area");

  const rows = useMemo(() => {
    const key = String(age);
    let list = facilities.filter((f) => {
      if (area !== "all" && f.area !== area) return false;
      if (query && !f.name.includes(query.trim()) && !f.address.includes(query.trim())) return false;
      if (onlyOpen && !(f.apr[key] > 0 || f.jan[key] > 0)) return false;
      return true;
    });
    const areaOrder = new Map(areas.map((a, i) => [a, i]));
    list = [...list].sort((a, b) => {
      if (sort === "apr") return (b.apr[key] || 0) - (a.apr[key] || 0);
      if (sort === "border") {
        const av = a.border[key].minPoints ?? 9999;
        const bv = b.border[key].minPoints ?? 9999;
        return av - bv;
      }
      const ao = areaOrder.get(a.area) ?? 99;
      const bo = areaOrder.get(b.area) ?? 99;
      if (ao !== bo) return ao - bo;
      return a.name.localeCompare(b.name, "ja");
    });
    return list;
  }, [facilities, areas, age, area, query, onlyOpen, sort]);

  const summary = useMemo(() => {
    const key = String(age);
    const openApr = rows.filter((f) => f.apr[key] > 0).length;
    const openJan = rows.filter((f) => f.jan[key] > 0).length;
    const withBorder = rows.filter((f) => f.border[key].minPoints !== null).length;
    return { openApr, openJan, withBorder, total: rows.length };
  }, [rows, age]);

  const hasPoints = myPoints !== "" && myPoints !== null;

  return (
    <div>
      {/* フィルタ */}
      <div className="border border-ink/10 bg-white/60 p-4">
        <div className="flex flex-wrap items-end gap-4">
          <div>
            <label className="block text-xs text-ink-soft">年齢（入所時の年齢）</label>
            <div className="mt-1 flex flex-wrap gap-1">
              {AGE_LABELS.map((label, i) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setAge(i)}
                  className={`rounded-full border px-3 py-1 text-sm ${
                    age === i
                      ? "border-ink bg-ink text-paper"
                      : "border-ink/20 bg-white text-ink hover:border-ink"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="nursery-area" className="block text-xs text-ink-soft">エリア（市の22地区）</label>
            <select
              id="nursery-area"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="mt-1 rounded border border-ink/20 bg-white px-2 py-1.5 text-sm"
            >
              <option value="all">全エリア</option>
              {areas.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>
          <div className="min-w-[180px] flex-1">
            <label htmlFor="nursery-query" className="block text-xs text-ink-soft">園名・地名で検索</label>
            <input
              id="nursery-query"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="例：湊町、中央、船橋駅"
              className="mt-1 w-full rounded border border-ink/20 bg-white px-2 py-1.5 text-sm"
            />
          </div>
          <div>
            <label htmlFor="nursery-points" className="block text-xs text-ink-soft">自分の点数（基本点＋調整点1）</label>
            <input
              id="nursery-points"
              type="number"
              min="0"
              max="400"
              value={myPoints}
              onChange={(e) => setMyPoints(e.target.value)}
              placeholder="例：220"
              className="mt-1 w-24 rounded border border-ink/20 bg-white px-2 py-1.5 text-sm"
            />
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
          <label className="inline-flex cursor-pointer items-center gap-1.5">
            <input type="checkbox" checked={onlyOpen} onChange={(e) => setOnlyOpen(e.target.checked)} />
            受入れ予定がある園だけ表示
          </label>
          <label className="inline-flex items-center gap-1.5">
            並び替え
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded border border-ink/20 bg-white px-2 py-1 text-sm">
              <option value="area">エリア順</option>
              <option value="apr">4月受入れが多い順</option>
              <option value="border">昨年ボーダーが低い順</option>
            </select>
          </label>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-ink-soft">
          {summary.total}園中、{AGE_LABELS[age]}の4月受入れ予定がある園 {summary.openApr}園・1月受入れ予定がある園 {summary.openJan}園・
          昨年ボーダーが分かる園 {summary.withBorder}園。
          {hasPoints ? "「自分の点数」を入れると、昨年ボーダーと比べた結果が各行に表示されます。" : "「自分の点数」を入れると、昨年ボーダーと比べた結果が各行に表示されます。"}
        </p>
      </div>

      {/* 一覧表 */}
      <div className="mt-4 overflow-x-auto border border-ink/10">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead>
            <tr className="bg-ink text-paper">
              <th className="px-3 py-2 font-normal">園名</th>
              <th className="whitespace-nowrap px-3 py-2 font-normal">地区</th>
              <th className="whitespace-nowrap px-3 py-2 font-normal">2027年4月<br />受入れ予定</th>
              <th className="whitespace-nowrap px-3 py-2 font-normal">2027年1月<br />受入れ予定</th>
              <th className="whitespace-nowrap px-3 py-2 font-normal">昨年4月1次<br />承諾人数</th>
              <th className="whitespace-nowrap px-3 py-2 font-normal">昨年ボーダー<br />（基本点＋調整点1）</th>
              {hasPoints ? <th className="whitespace-nowrap px-3 py-2 font-normal">自分の点数との比較</th> : null}
            </tr>
          </thead>
          <tbody>
            {rows.map((f, i) => {
              const key = String(age);
              const b = f.border[key];
              const verdict = pointVerdict(b.minPoints, myPoints);
              return (
                <tr key={`${f.name}-${i}`} className={i % 2 === 0 ? "bg-white/70" : "bg-paper-dark/40"}>
                  <td className="px-3 py-2">
                    <span className="font-medium text-ink">{f.name}</span>
                    <span className="ml-2 whitespace-nowrap text-xs text-ink-soft">{f.type}{f.linked ? "・連携施設" : ""}</span>
                    <span className="block text-xs text-ink-soft">{f.address}{f.capacity ? `（定員 ${f.capacity}人）` : ""}</span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 text-ink-soft">{f.area}</td>
                  <td className="whitespace-nowrap px-3 py-2 text-center">
                    {f.apr[key] > 0 ? <span className="font-medium text-ink">{f.apr[key]}人</span> : <span className="text-ink-soft">―</span>}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 text-center">
                    {f.jan[key] > 0 ? <span className="font-medium text-ink">{f.jan[key]}人</span> : <span className="text-ink-soft">―</span>}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 text-center">
                    {b.accepted !== null && b.accepted !== undefined ? `${b.accepted}人` : <span className="text-ink-soft">―</span>}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 text-center">
                    {b.minPoints !== null && b.minPoints !== undefined ? (
                      <span className="font-medium text-ink">{b.minPoints}点</span>
                    ) : (
                      <span className="text-ink-soft">―</span>
                    )}
                  </td>
                  {hasPoints ? (
                    <td className="whitespace-nowrap px-3 py-2 text-center">
                      {verdict === "within" && <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800">昨年なら入れた点数</span>}
                      {verdict === "over" && <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-800">昨年は届かなかった点数</span>}
                      {verdict === "nodata" && <span className="text-xs text-ink-soft">昨年データなし</span>}
                    </td>
                  ) : null}
                </tr>
              );
            })}
          </tbody>
        </table>
        {rows.length === 0 && (
          <p className="p-5 text-sm text-ink-soft">条件に合う園がありませんでした。エリアや検索条件を変えてお試しください。</p>
        )}
      </div>

      <p className="mt-3 text-xs leading-relaxed text-ink-soft">
        「―」は、その年齢の受入れ予定がない、または昨年ボーダーの公表がない（承諾人数が1人の場合は点数を公表しない市の決まり、または昨年度は募集がなかった）ことを示します。
        昨年ボーダーは「その園・その年齢で、昨年4月1次に承諾された人のうち一番低かった点数」です。同点の場合は調整点2（祖父母の状況など）で決まります。
      </p>
    </div>
  );
}
