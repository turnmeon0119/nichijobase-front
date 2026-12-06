import Link from "next/link";
import { notFound } from "next/navigation";
import { getMeetingNoteBySlug } from "@/lib/api";
import { createMetadata, excerptForMetadata } from "@/lib/metadata";

type Props = {
  params: Promise<{ slug: string }>;
};

const stageLabels = {
  planning: "企画中",
  recording: "収録予定",
  published: "Podcast公開済み",
} as const;

function formatDate(value: string) {
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(`${value}T00:00:00+09:00`));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const note = await getMeetingNoteBySlug(slug).catch(() => null);

  if (!note) {
    return createMetadata({
      title: "地下通路",
      description: "日常BASEの隠し通路。",
      path: "/secret",
    });
  }

  return createMetadata({
    title: `${note.title} | 地下通路`,
    description: excerptForMetadata(note.summary),
    path: `/secret/meetings/${note.slug}`,
    type: "article",
  });
}

export default async function MeetingNotePage({ params }: Props) {
  const { slug } = await params;
  const note = await getMeetingNoteBySlug(slug).catch(() => null);

  if (!note) {
    notFound();
  }

  return (
    <main className="min-h-[calc(100vh-5.5rem)] bg-[#050505] px-5 py-12 text-[#f7f0e7] sm:py-20">
      <article className="mx-auto max-w-4xl">
        <Link
          href="/secret"
          className="inline-flex min-h-11 items-center rounded-full border border-[#f7f0e7]/25 px-5 text-sm font-bold transition hover:border-[#e88972] hover:text-[#e88972]"
        >
          ← 地下通路へ戻る
        </Link>

        <header className="mt-8 border-y border-[#f7f0e7]/15 py-9 sm:py-12">
          <div className="flex flex-wrap items-center gap-3 text-sm text-[#f7f0e7]/50">
            <time dateTime={note.meeting_date}>{formatDate(note.meeting_date)}</time>
            <span aria-hidden="true">/</span>
            <span className="rounded-full border border-[#f7f0e7]/20 px-3 py-1">
              {stageLabels[note.stage]}
            </span>
          </div>
          <h1 className="display-font mt-6 text-[clamp(2.8rem,8vw,6.5rem)] leading-[1.02] tracking-[-0.065em]">
            {note.title}
          </h1>
          {note.participants ? (
            <p className="mt-7 text-[#f7f0e7]/55">参加：{note.participants}</p>
          ) : null}
        </header>

        <section className="py-10 sm:py-14">
          <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#e88972]">
            what we talked about
          </p>
          <h2 className="mt-3 text-2xl font-bold">話した内容</h2>
          <div className="mt-7 whitespace-pre-wrap text-base leading-9 text-[#f7f0e7]/78 sm:text-lg sm:leading-10">
            {note.summary}
          </div>
        </section>

        {note.decisions ? (
          <section className="rounded-[1.8rem] border border-[#e88972]/30 bg-[#e88972]/[0.08] p-7 sm:p-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#e88972]">
              next step
            </p>
            <h2 className="mt-3 text-2xl font-bold">決まったこと・次にすること</h2>
            <div className="mt-6 whitespace-pre-wrap leading-9 text-[#f7f0e7]/75">
              {note.decisions}
            </div>
          </section>
        ) : null}

        {note.podcast_url ? (
          <a
            href={note.podcast_url}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex min-h-14 items-center justify-center rounded-full bg-[#f7f0e7] px-7 font-extrabold text-[#111] transition hover:-translate-y-0.5"
          >
            完成したPodcastを聴く ↗
          </a>
        ) : null}
      </article>
    </main>
  );
}
