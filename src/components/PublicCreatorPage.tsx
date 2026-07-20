import type { Benefit, Song, StreamSchedule } from "@/lib/types";
import { rankLabels } from "@/lib/status";

type PublicCreatorPageProps = {
  benefits: Benefit[];
  noteHomeUrl: string;
  schedules: StreamSchedule[];
  songs: Song[];
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("ja-JP", {
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}

export function PublicCreatorPage({
  benefits,
  noteHomeUrl,
  schedules,
  songs
}: PublicCreatorPageProps) {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <header className="border-b border-line bg-white/90 px-5 py-5">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase text-rose">Creator Perk CRM</p>
            <h1 className="mt-1 text-2xl font-bold md:text-4xl">歌と特典の案内ページ</h1>
          </div>
          <nav className="flex flex-wrap gap-2 text-sm font-bold" aria-label="公開ページナビゲーション">
            <a className="rounded-lg border border-line px-3 py-2" href="#benefits">
              特典
            </a>
            <a className="rounded-lg border border-line px-3 py-2" href="#songs">
              曲リスト
            </a>
            <a className="rounded-lg border border-line px-3 py-2" href="#schedule">
              予定
            </a>
            <a className="rounded-lg bg-ink px-3 py-2 text-white" href="/admin">
              管理画面
            </a>
          </nav>
        </div>
      </header>

      <section className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div className="grid gap-5">
          <p className="text-xs font-bold uppercase text-rose">Public page</p>
          <h2 className="text-3xl font-bold leading-tight md:text-5xl">
            ColorSingプロフィールから、特典とnote導線へ迷わず案内。
          </h2>
          <p className="max-w-2xl leading-8 text-ink/70">
            今月の歌推し特典、メンバーシップ特典、歌える曲、配信予定をまとめる公開ページです。
            管理メモや個別URLは公開せず、ファン向けに必要な情報だけを表示します。
          </p>
          <div className="flex flex-wrap gap-3">
            <a className="rounded-lg bg-ink px-4 py-3 font-bold text-white" href={noteHomeUrl}>
              note特典ホームへ
            </a>
            <a className="rounded-lg border border-line bg-white px-4 py-3 font-bold" href="#benefits">
              今月の特典を見る
            </a>
          </div>
        </div>

        <aside className="rounded-lg border border-line bg-mist p-5 shadow-soft">
          <p className="text-xs font-bold uppercase text-teal">Membership</p>
          <h3 className="mt-2 text-2xl font-bold">ASMR配信</h3>
          <p className="mt-3 leading-7 text-ink/70">
            メンバーシップ特典としてASMR配信を予定しています。日程は調整中です。
          </p>
        </aside>
      </section>

      <section id="benefits" className="border-t border-line px-5 py-10">
        <div className="mx-auto w-full max-w-6xl">
          <div className="mb-5">
            <p className="text-xs font-bold uppercase text-rose">Benefits</p>
            <h2 className="mt-1 text-2xl font-bold md:text-3xl">1k / 5k / 10k 特典</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {benefits.map((benefit) => (
              <article key={benefit.id} className="rounded-lg border border-line bg-white p-5">
                <p className="text-sm font-bold text-teal">{rankLabels[benefit.rank]}</p>
                <h3 className="mt-2 text-xl font-bold">{benefit.name}</h3>
                <p className="mt-3 leading-7 text-ink/70">{benefit.description}</p>
                <p className="mt-4 rounded-lg bg-mist px-3 py-2 text-sm font-bold text-ink/70">
                  今月のテーマ: {benefit.monthTheme}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="songs" className="border-t border-line px-5 py-10">
        <div className="mx-auto w-full max-w-6xl">
          <div className="mb-5">
            <p className="text-xs font-bold uppercase text-rose">Song List</p>
            <h2 className="mt-1 text-2xl font-bold md:text-3xl">歌える曲リスト</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {songs
              .filter((song) => song.isPublic)
              .map((song) => (
                <article key={song.id} className="rounded-lg border border-line bg-white p-5">
                  <h3 className="text-lg font-bold">{song.title}</h3>
                  <p className="mt-2 text-sm text-ink/60">{song.artist}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {song.mood.map((mood) => (
                      <span key={mood} className="rounded-full bg-mist px-3 py-1 text-xs font-bold text-ink/65">
                        {mood}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
          </div>
        </div>
      </section>

      <section id="schedule" className="border-t border-line px-5 py-10">
        <div className="mx-auto w-full max-w-6xl">
          <div className="mb-5">
            <p className="text-xs font-bold uppercase text-rose">Schedule</p>
            <h2 className="mt-1 text-2xl font-bold md:text-3xl">配信予定</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {schedules.map((schedule) => (
              <article key={schedule.id} className="rounded-lg border border-line bg-white p-5">
                <p className="text-sm font-bold text-teal">{formatDate(schedule.startsAt)}</p>
                <h3 className="mt-2 text-xl font-bold">{schedule.title}</h3>
                <p className="mt-3 leading-7 text-ink/70">{schedule.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

