const highlights = [
  "VBAで30分かかっていた申請・チェック作業を5分に短縮した経験をWebアプリに発展",
  "管理画面と公開ページを分離し、個人情報や内部メモを公開しない設計",
  "CRUD、検索、CSV、noteリンク管理、ステータス管理、テストを含むSaaS型ポートフォリオ"
];

export default function PortfolioStoryPage() {
  return (
    <main className="min-h-screen bg-paper px-5 py-8 text-ink">
      <div className="mx-auto grid w-full max-w-5xl gap-8">
        <header className="grid gap-3 border-b border-line pb-6">
          <p className="text-xs font-bold uppercase text-rose">Portfolio Story</p>
          <h1 className="max-w-3xl text-3xl font-bold leading-tight md:text-5xl">
            Creator Perk CRMを作った理由
          </h1>
          <p className="max-w-3xl leading-8 text-ink/70">
            業務改善の経験を、個人クリエイター向けの特典管理SaaSとして再設計した
            ポートフォリオです。
          </p>
        </header>

        <section className="grid gap-3">
          {highlights.map((highlight) => (
            <article key={highlight} className="rounded-lg border border-line bg-white p-4 shadow-soft">
              <p className="leading-7">{highlight}</p>
            </article>
          ))}
        </section>

        <section className="rounded-lg border border-line bg-mist p-5">
          <h2 className="mb-3 text-xl font-bold">面接での説明</h2>
          <p className="leading-8 text-ink/75">
            VBAで部署内の申請・チェック業務を改善し、30分かかっていた作業を5分に
            短縮した経験があります。その経験をWebアプリ開発に発展させ、
            個人クリエイター向けに特典対象者、noteリンク、配布状況、個別メッセージを
            管理できるCreator CRMを設計・実装しました。
          </p>
        </section>
      </div>
    </main>
  );
}

