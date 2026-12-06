import Link from "next/link";
import { getMeetingNotes } from "@/lib/api";
import { createMetadata } from "@/lib/metadata";
import MeetingNoteForm from "./meeting-note-form";

export const metadata = createMetadata({
  title: "地下通路",
  description: "日常BASEの隠し通路。",
  path: "/secret",
});

const stageLabels = {
  planning: "企画中",
  recording: "収録予定",
  published: "Podcast公開済み",
} as const;

function formatDate(value: string) {
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(`${value}T00:00:00+09:00`));
}

export default async function SecretPage() {
  const notes = await getMeetingNotes().catch(() => []);

  return (
    <main className="relative min-h-[calc(100vh-5.5rem)] overflow-hidden bg-[#050505] px-5 py-20 text-[#f7f0e7] sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(229,74,43,0.18),transparent_18rem),radial-gradient(circle_at_78%_18%,rgba(255,255,255,0.08),transparent_12rem),linear-gradient(180deg,#050505_0%,#10100f_52%,#050505_100%)]" />
      <div className="secret-noise" aria-hidden="true" />
      <div className="secret-tunnel" aria-hidden="true">
        <span className="secret-tunnel-line secret-tunnel-line-left" />
        <span className="secret-tunnel-line secret-tunnel-line-right" />
        <span className="secret-tunnel-step secret-tunnel-step-1" />
        <span className="secret-tunnel-step secret-tunnel-step-2" />
        <span className="secret-tunnel-step secret-tunnel-step-3" />
        <span className="secret-tunnel-step secret-tunnel-step-4" />
        <span className="secret-tunnel-light" />
      </div>

      <section className="relative z-10 mx-auto max-w-4xl rounded-[2rem] border border-[#f7f0e7]/20 bg-[#f7f0e7]/[0.06] p-8 shadow-[0_2rem_7rem_rgba(0,0,0,0.45)] backdrop-blur sm:rounded-[2.4rem] sm:p-14">
        <p className="text-xs font-extrabold uppercase tracking-[0.26em] text-[#e88972]">
          secret tunnel / under base
        </p>
        <h1 className="display-font mt-5 text-[clamp(4rem,12vw,9rem)] leading-[0.9] tracking-[-0.08em]">
          地下通路
        </h1>
        <p className="mt-8 max-w-2xl text-[clamp(1rem,2vw,1.25rem)] leading-loose text-[#f7f0e7]/75">
          表のページから少しだけ外れた、見つけた人だけの裏側です。
          ここにはまだ名前のないメモ、途中の企画、あとで育てる入口を置いていきます。
        </p>
        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            href="/"
            className="inline-flex min-h-14 items-center justify-center rounded-full bg-[#f7f0e7] px-6 font-extrabold text-[#111] transition hover:-translate-y-0.5"
          >
            地上へ戻る
          </Link>
          <Link
            href="/board"
            className="inline-flex min-h-14 items-center justify-center rounded-full border border-[#f7f0e7]/30 px-6 font-extrabold text-[#f7f0e7] transition hover:-translate-y-0.5 hover:border-[#e88972] hover:text-[#e88972]"
          >
            boardを見る
          </Link>
        </div>
      </section>

      <section className="relative z-10 mx-auto mt-10 max-w-4xl rounded-[2rem] border border-[#f7f0e7]/15 bg-black/35 p-6 backdrop-blur sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.26em] text-[#e88972]">
          meeting notes / before podcast
        </p>
        <h2 className="display-font mt-4 text-4xl tracking-[-0.05em] sm:text-6xl">
          Podcastになる前
        </h2>
        <p className="mt-4 max-w-2xl leading-8 text-[#f7f0e7]/65">
          収録より前に交わした話、まだ形になっていない企画、次に持っていく宿題の記録です。
        </p>
        <MeetingNoteForm />

        <div className="mt-8 border-t border-[#f7f0e7]/15">
          {notes.length > 0 ? (
            notes.map((note, index) => (
              <div
                key={note.id}
                className="group grid gap-3 border-b border-[#f7f0e7]/15 py-6 transition hover:border-[#e88972]/60 sm:grid-cols-[7rem_1fr_auto] sm:items-center"
              >
                <span className="font-mono text-sm text-[#f7f0e7]/45">
                  {String(index + 1).padStart(2, "0")} / {formatDate(note.meeting_date)}
                </span>
                <Link href={`/secret/meetings/${note.slug}`}>
                  <strong className="block text-xl transition group-hover:text-[#e88972] sm:text-2xl">
                    {note.title}
                  </strong>
                  {note.participants ? (
                    <span className="mt-2 block text-sm text-[#f7f0e7]/50">参加：{note.participants}</span>
                  ) : null}
                </Link>
                <span className="flex flex-wrap items-center gap-2">
                  <span className="w-fit rounded-full border border-[#f7f0e7]/20 px-3 py-1 text-xs text-[#f7f0e7]/60">
                    {stageLabels[note.stage]}
                  </span>
                  <Link
                    href={`/secret/meetings/${note.slug}/edit`}
                    className="rounded-full border border-[#e88972]/45 px-3 py-1 text-xs font-bold text-[#f2a18d] transition hover:bg-[#e88972] hover:text-[#111]"
                  >
                    編集
                  </Link>
                </span>
              </div>
            ))
          ) : (
            <p className="py-10 leading-8 text-[#f7f0e7]/50">
              最初のミーティング記録を準備しています。
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
