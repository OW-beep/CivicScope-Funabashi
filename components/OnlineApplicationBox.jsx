// 手続き記事の要点・目次の直後に置く「オンラインで申請する」ボタン。
// 読者のゴールは「申請する」こと。市の公式ページへのリンクだけだと、申請フォームまで
// あと2〜3クリック残るため、手続き単位の申請ページへ直結させる。
// 申請できない条件（代理人不可など）は申請ページ側に書いてあるため、ここでは
// 「本人確認書類が必要」等の要点だけ添える。
export default function OnlineApplicationBox({ application }) {
  if (!application) return null;
  return (
    <aside className="mt-8 rounded-2xl border border-brass/40 bg-brass/10 px-5 py-5">
      <p className="font-mono text-xs uppercase tracking-widest text-brass-dark">
        オンラインで申請する
      </p>
      <a
        href={application.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-ink px-5 py-4 text-paper transition-colors hover:bg-brass-dark"
      >
        <span className="font-display text-base leading-snug">{application.label}</span>
        <span aria-hidden className="flex-shrink-0 transition-transform">
          →
        </span>
      </a>
      {application.note ? (
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{application.note}</p>
      ) : null}
      {application.secondary?.length ? (
        <ul className="mt-3 space-y-1.5">
          {application.secondary.map((s) => (
            <li key={s.url}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-brass-dark underline underline-offset-2 hover:text-ink"
              >
                {s.label} →
              </a>
            </li>
          ))}
        </ul>
      ) : null}
      <p className="mt-3 font-mono text-[11px] leading-relaxed text-ink-soft">
        {application.providerNote} 申請には、本人確認書類などが必要な場合があります。
      </p>
    </aside>
  );
}
