import Link from "next/link";
import { notFound } from "next/navigation";
import { getMeetingNoteBySlug } from "@/lib/api";
import { createMetadata } from "@/lib/metadata";
import MeetingNoteForm from "../../../meeting-note-form";

type Props = {
  params: Promise<{ slug: string }>;
};

export const metadata = createMetadata({
  title: "MTG記録を編集 | 地下通路",
  description: "地下室のミーティング記録を編集します。",
  path: "/secret",
});

export default async function EditMeetingNotePage({ params }: Props) {
  const { slug } = await params;
  const note = await getMeetingNoteBySlug(slug).catch(() => null);

  if (!note) {
    notFound();
  }

  return (
    <main className="min-h-[calc(100vh-5.5rem)] bg-[#050505] px-5 py-12 text-[#f7f0e7] sm:py-20">
      <section className="mx-auto max-w-3xl rounded-[2rem] border border-[#f7f0e7]/15 bg-[#f7f0e7]/[0.05] p-6 sm:p-10">
        <Link
          href={`/secret/meetings/${note.slug}`}
          className="inline-flex min-h-11 items-center rounded-full border border-[#f7f0e7]/25 px-5 text-sm font-bold transition hover:border-[#e88972] hover:text-[#e88972]"
        >
          ← 記録へ戻る
        </Link>
        <p className="mt-9 text-xs font-extrabold uppercase tracking-[0.24em] text-[#e88972]">
          edit meeting note
        </p>
        <h1 className="display-font mt-3 text-4xl tracking-[-0.05em] sm:text-6xl">MTG内容を編集</h1>
        <MeetingNoteForm note={note} />
      </section>
    </main>
  );
}
