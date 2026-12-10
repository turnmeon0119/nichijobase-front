"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createBasementPost } from "@/lib/api";

const EDIT_TOKEN_STORAGE_KEY = "nichijobase:basement-edit-tokens";

function rememberEditToken(id: number, token: string) {
  const saved = JSON.parse(localStorage.getItem(EDIT_TOKEN_STORAGE_KEY) ?? "{}") as Record<string, string>;
  saved[String(id)] = token;
  localStorage.setItem(EDIT_TOKEN_STORAGE_KEY, JSON.stringify(saved));
}

export default function BasementPostForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSent(false);
    setIsSubmitting(true);
    const element = event.currentTarget;
    const form = new FormData(element);

    try {
      const post = await createBasementPost({
        name: String(form.get("name") ?? "").trim(),
        topic: String(form.get("topic") ?? "").trim(),
        body: String(form.get("body") ?? "").trim(),
      });
      rememberEditToken(post.id, post.edit_token);
      element.reset();
      setSent(true);
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "投稿できませんでした。もう一度お試しください。");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
      <div className="rounded-2xl border border-[#e88972]/35 bg-[#e88972]/[0.07] p-5">
        <p className="text-sm font-extrabold tracking-[0.08em] text-[#f2a18d]">ここに残すもの</p>
        <p className="mt-2 leading-7 text-[#f7f0e7]/70">完成原稿ではなくて大丈夫です。Podcastになる前の思いつき、話し合ったこと、次に試したいことを記録します。</p>
      </div>
      <label className="grid gap-2 font-bold">
        仮タイトル／議題
        <input name="topic" required maxLength={120} placeholder="例：次回、街の音について話したい" className="min-h-12 rounded-xl border border-[#f7f0e7]/20 bg-black/40 px-4 font-normal text-[#f7f0e7] outline-none placeholder:text-[#f7f0e7]/25 focus:border-[#e88972]" />
      </label>
      <label className="grid gap-2 font-bold">
        書いた人・参加者 <span className="font-normal text-[#f7f0e7]/45">（任意）</span>
        <input name="name" maxLength={80} autoComplete="nickname" placeholder="名前、または参加者名" className="min-h-12 rounded-xl border border-[#f7f0e7]/20 bg-black/40 px-4 font-normal text-[#f7f0e7] outline-none placeholder:text-[#f7f0e7]/25 focus:border-[#e88972]" />
      </label>
      <label className="grid gap-2 font-bold">
        着想・話したこと・次に試すこと
        <textarea name="body" required maxLength={5000} placeholder={'・最初の着想\n・話して見えてきたこと\n・次に調べる／試すこと'} className="min-h-52 rounded-xl border border-[#f7f0e7]/20 bg-black/40 px-4 py-3 font-normal leading-8 text-[#f7f0e7] outline-none placeholder:text-[#f7f0e7]/25 focus:border-[#e88972]" />
      </label>
      {error ? <p className="text-sm text-red-200">{error}</p> : null}
      {sent ? <p className="text-sm text-[#f2a18d]">着想メモを保存しました。下のログからあとで編集できます。</p> : null}
      <button type="submit" disabled={isSubmitting} className="min-h-14 rounded-full bg-[#e88972] px-7 font-extrabold text-[#111] transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-50">
        {isSubmitting ? "保存中…" : "着想メモを保存"}
      </button>
    </form>
  );
}
