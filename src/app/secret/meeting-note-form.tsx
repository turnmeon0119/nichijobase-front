"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import {
  createMeetingNote,
  MeetingNoteDetail,
  MeetingNoteInput,
  updateMeetingNote,
} from "@/lib/api";

type Props = {
  note?: MeetingNoteDetail;
};

function today() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

export default function MeetingNoteForm({ note }: Props) {
  const router = useRouter();
  const isEditing = Boolean(note);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const form = new FormData(event.currentTarget);
    const input: MeetingNoteInput = {
      title: String(form.get("title") ?? "").trim(),
      meeting_date: String(form.get("meeting_date") ?? ""),
      participants: String(form.get("participants") ?? "").trim(),
      summary: String(form.get("summary") ?? "").trim(),
      decisions: String(form.get("decisions") ?? "").trim(),
      stage: String(form.get("stage") ?? "planning") as MeetingNoteInput["stage"],
      podcast_url: String(form.get("podcast_url") ?? "").trim(),
    };

    try {
      const saved = note
        ? await updateMeetingNote(note.slug, input)
        : await createMeetingNote(input);
      router.push(`/secret/meetings/${saved.slug}`);
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "保存できませんでした。もう一度お試しください。");
    } finally {
      setIsSubmitting(false);
    }
  }

  const form = (
    <form onSubmit={handleSubmit} className="mt-7 grid gap-5">
      {error ? (
        <p className="rounded-2xl border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm leading-6 text-red-200">
          {error}
        </p>
      ) : null}

      <label className="grid gap-2 font-bold">
        仮タイトル
        <input
          name="title"
          required
          maxLength={255}
          defaultValue={note?.title ?? ""}
          placeholder="次のPodcastで話したいこと"
          className="min-h-12 rounded-xl border border-[#f7f0e7]/20 bg-black/40 px-4 font-normal text-[#f7f0e7] outline-none focus:border-[#e88972]"
        />
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 font-bold">
          ミーティング日
          <input
            type="date"
            name="meeting_date"
            required
            defaultValue={note?.meeting_date ?? today()}
            className="min-h-12 rounded-xl border border-[#f7f0e7]/20 bg-black/40 px-4 font-normal text-[#f7f0e7] outline-none focus:border-[#e88972]"
          />
        </label>
        <label className="grid gap-2 font-bold">
          進行状況
          <select
            name="stage"
            defaultValue={note?.stage ?? "planning"}
            className="min-h-12 rounded-xl border border-[#f7f0e7]/20 bg-black/80 px-4 font-normal text-[#f7f0e7] outline-none focus:border-[#e88972]"
          >
            <option value="planning">企画中</option>
            <option value="recording">収録予定</option>
            <option value="published">Podcast公開済み</option>
          </select>
        </label>
      </div>

      <label className="grid gap-2 font-bold">
        参加者
        <input
          name="participants"
          maxLength={500}
          defaultValue={note?.participants ?? ""}
          placeholder="参加者名を区切って入力"
          className="min-h-12 rounded-xl border border-[#f7f0e7]/20 bg-black/40 px-4 font-normal text-[#f7f0e7] outline-none focus:border-[#e88972]"
        />
      </label>

      <label className="grid gap-2 font-bold">
        話した内容
        <textarea
          name="summary"
          required
          defaultValue={note?.summary ?? ""}
          placeholder="話題、意見、気になったことなど"
          className="min-h-48 rounded-xl border border-[#f7f0e7]/20 bg-black/40 px-4 py-3 font-normal leading-8 text-[#f7f0e7] outline-none focus:border-[#e88972]"
        />
      </label>

      <label className="grid gap-2 font-bold">
        決まったこと・次にすること
        <textarea
          name="decisions"
          defaultValue={note?.decisions ?? ""}
          placeholder="収録テーマ、宿題、次回までの準備など"
          className="min-h-32 rounded-xl border border-[#f7f0e7]/20 bg-black/40 px-4 py-3 font-normal leading-8 text-[#f7f0e7] outline-none focus:border-[#e88972]"
        />
      </label>

      <label className="grid gap-2 font-bold">
        Podcast URL（公開後・任意）
        <input
          type="url"
          name="podcast_url"
          defaultValue={note?.podcast_url ?? ""}
          placeholder="https://..."
          className="min-h-12 rounded-xl border border-[#f7f0e7]/20 bg-black/40 px-4 font-normal text-[#f7f0e7] outline-none focus:border-[#e88972]"
        />
      </label>

      <button
        type="submit"
        disabled={isSubmitting}
        className="min-h-14 rounded-full bg-[#e88972] px-7 font-extrabold text-[#111] transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-50"
      >
        {isSubmitting ? "保存中…" : isEditing ? "変更を保存" : "地下室に投稿"}
      </button>
      <p className="text-center text-xs leading-6 text-[#f7f0e7]/45">
        保存するとすぐに地下室へ公開されます。
      </p>
    </form>
  );

  if (isEditing) {
    return form;
  }

  return (
    <details className="mt-7 rounded-[1.5rem] border border-[#e88972]/35 bg-[#e88972]/[0.06] p-5 open:bg-black/25 sm:p-7">
      <summary className="cursor-pointer list-none font-extrabold text-[#f2a18d] marker:hidden">
        ＋ MTG内容を投稿
      </summary>
      {form}
    </details>
  );
}
