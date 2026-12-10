"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createBasementPost } from "@/lib/api";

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
      await createBasementPost({
        name: String(form.get("name") ?? "").trim(),
        body: String(form.get("body") ?? "").trim(),
      });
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
      <label className="grid gap-2 font-bold">
        名前 <span className="font-normal text-[#f7f0e7]/45">（書かなくても構いません）</span>
        <input name="name" maxLength={80} autoComplete="nickname" className="min-h-12 rounded-xl border border-[#f7f0e7]/20 bg-black/40 px-4 font-normal text-[#f7f0e7] outline-none focus:border-[#e88972]" />
      </label>
      <label className="grid gap-2 font-bold">
        今日、ここに何を置いていきますか？
        <textarea name="body" required maxLength={500} placeholder="一言を残す" className="min-h-32 rounded-xl border border-[#f7f0e7]/20 bg-black/40 px-4 py-3 font-normal leading-8 text-[#f7f0e7] outline-none focus:border-[#e88972]" />
      </label>
      {error ? <p className="text-sm text-red-200">{error}</p> : null}
      {sent ? <p className="text-sm text-[#f2a18d]">地下室に置きました。</p> : null}
      <button type="submit" disabled={isSubmitting} className="min-h-14 rounded-full bg-[#e88972] px-7 font-extrabold text-[#111] transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-50">
        {isSubmitting ? "投稿中…" : "一言を置く"}
      </button>
    </form>
  );
}
