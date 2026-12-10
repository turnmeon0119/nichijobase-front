"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BasementPost, updateBasementPost } from "@/lib/api";

const EDIT_TOKEN_STORAGE_KEY = "nichijobase:basement-edit-tokens";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit",
  }).format(new Date(value));
}

export default function BasementNoteList({ posts }: { posts: BasementPost[] }) {
  const router = useRouter();
  const [tokens, setTokens] = useState<Record<string, string>>({});
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      setTokens(JSON.parse(localStorage.getItem(EDIT_TOKEN_STORAGE_KEY) ?? "{}"));
    } catch {
      setTokens({});
    }
  }, [posts]);

  async function handleUpdate(event: FormEvent<HTMLFormElement>, post: BasementPost) {
    event.preventDefault();
    const token = tokens[String(post.id)];
    if (!token) return;

    const form = new FormData(event.currentTarget);
    setError("");
    setIsSaving(true);
    try {
      await updateBasementPost(post.id, {
        edit_token: token,
        name: String(form.get("name") ?? "").trim(),
        topic: String(form.get("topic") ?? "").trim(),
        body: String(form.get("body") ?? "").trim(),
      });
      setEditingId(null);
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "更新できませんでした。");
    } finally {
      setIsSaving(false);
    }
  }

  if (posts.length === 0) {
    return <p className="text-[#f7f0e7]/50">まだメモはありません。最初のPodcastの種を残してみてください。</p>;
  }

  return (
    <div className="grid gap-5">
      {posts.map((post) => {
        const canEdit = Boolean(tokens[String(post.id)]);
        const isEditing = editingId === post.id;
        const wasUpdated = new Date(post.updated_at).getTime() - new Date(post.created_at).getTime() > 1000;

        return (
          <article key={post.id} className="rounded-2xl border border-[#f7f0e7]/15 bg-[#f7f0e7]/[0.035] p-5 sm:p-6">
            {isEditing ? (
              <form onSubmit={(event) => handleUpdate(event, post)} className="grid gap-4">
                <label className="grid gap-2 text-sm font-bold">仮タイトル／議題
                  <input name="topic" required maxLength={120} defaultValue={post.topic ?? "無題のメモ"} className="min-h-12 rounded-xl border border-[#f7f0e7]/20 bg-black/50 px-4 text-[#f7f0e7] outline-none focus:border-[#e88972]" />
                </label>
                <label className="grid gap-2 text-sm font-bold">書いた人・参加者
                  <input name="name" maxLength={80} defaultValue={post.name ?? ""} className="min-h-12 rounded-xl border border-[#f7f0e7]/20 bg-black/50 px-4 text-[#f7f0e7] outline-none focus:border-[#e88972]" />
                </label>
                <label className="grid gap-2 text-sm font-bold">着想・議事メモ
                  <textarea name="body" required maxLength={5000} defaultValue={post.body} className="min-h-52 rounded-xl border border-[#f7f0e7]/20 bg-black/50 px-4 py-3 leading-8 text-[#f7f0e7] outline-none focus:border-[#e88972]" />
                </label>
                {error ? <p className="text-sm text-red-200">{error}</p> : null}
                <div className="flex flex-wrap gap-3">
                  <button type="submit" disabled={isSaving} className="min-h-11 rounded-full bg-[#e88972] px-5 font-bold text-[#111] disabled:opacity-50">{isSaving ? "保存中…" : "変更を保存"}</button>
                  <button type="button" onClick={() => setEditingId(null)} className="min-h-11 rounded-full border border-[#f7f0e7]/25 px-5 font-bold">キャンセル</button>
                </div>
              </form>
            ) : (
              <>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#e88972]">idea / meeting note</p>
                    <h3 className="display-font mt-2 text-3xl leading-tight sm:text-4xl">{post.topic || "無題のメモ"}</h3>
                  </div>
                  {canEdit ? <button type="button" onClick={() => { setError(""); setEditingId(post.id); }} className="rounded-full border border-[#f7f0e7]/25 px-4 py-2 text-sm font-bold hover:border-[#e88972] hover:text-[#e88972]">編集する</button> : null}
                </div>
                <p className="mt-5 whitespace-pre-wrap text-base leading-8 text-[#f7f0e7]/85">{post.body}</p>
                <p className="mt-5 text-sm text-[#f7f0e7]/45">{post.name || "匿名"}・{formatDate(post.created_at)}{wasUpdated ? "・編集済み" : ""}</p>
              </>
            )}
          </article>
        );
      })}
    </div>
  );
}
