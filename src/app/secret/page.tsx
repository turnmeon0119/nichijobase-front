import Link from "next/link";
import { getBasementPosts } from "@/lib/api";
import { createMetadata } from "@/lib/metadata";
import BasementPostForm from "./basement-post-form";
import BasementNoteList from "./basement-note-list";

export const metadata = createMetadata({
  title: "地下室",
  description: "Podcastになる前の着想と議事録を残し、育てる場所。",
  path: "/secret",
});

export default async function SecretPage() {
  const posts = await getBasementPosts().catch(() => []);

  return (
    <main className="relative min-h-[calc(100vh-5.5rem)] overflow-hidden bg-[#050505] px-5 py-16 text-[#f7f0e7] sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_24%,rgba(229,74,43,0.18),transparent_20rem),linear-gradient(180deg,#050505_0%,#10100f_52%,#050505_100%)]" />
      <div className="secret-noise" aria-hidden="true" />

      <section className="relative z-10 mx-auto max-w-3xl rounded-[2rem] border border-[#f7f0e7]/20 bg-[#f7f0e7]/[0.06] p-7 shadow-[0_2rem_7rem_rgba(0,0,0,0.45)] backdrop-blur sm:p-12">
        <p className="text-xs font-extrabold uppercase tracking-[0.26em] text-[#e88972]">idea room / under nichijo base</p>
        <h1 className="display-font mt-5 text-[clamp(4rem,12vw,8rem)] leading-[0.9] tracking-[-0.08em]">地下室</h1>
        <p className="mt-7 max-w-2xl text-[clamp(1rem,2vw,1.25rem)] leading-loose text-[#f7f0e7]/75">
          Podcastになる前の着想や、打ち合わせで話したことを残す場所です。書きかけの考えを保存して、あとから編集しながら企画へ育てていきます。
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3 text-sm font-extrabold tracking-[0.08em] text-[#f2a18d]" aria-label="Podcastができるまでの流れ">
          <span className="rounded-full border border-[#e88972]/40 px-4 py-2">着想</span><span aria-hidden="true">→</span>
          <span className="rounded-full border border-[#e88972]/40 px-4 py-2">議事メモ</span><span aria-hidden="true">→</span>
          <span className="rounded-full border border-[#e88972]/40 px-4 py-2">Podcast</span>
        </div>
        <BasementPostForm />
        <Link href="/" className="mt-7 inline-flex min-h-12 items-center rounded-full border border-[#f7f0e7]/25 px-5 font-bold transition hover:border-[#e88972] hover:text-[#e88972]">
          地上へ戻る
        </Link>
      </section>

      <section className="relative z-10 mx-auto mt-8 max-w-3xl rounded-[2rem] border border-[#f7f0e7]/15 bg-black/35 p-7 backdrop-blur sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.26em] text-[#e88972]">idea & meeting log</p>
        <h2 className="display-font mt-3 text-4xl tracking-[-0.05em] sm:text-5xl">Podcastになる前の記録</h2>
        <p className="mt-4 leading-7 text-[#f7f0e7]/55">着想、話し合いの断片、次のアクションを蓄積します。自分がこのブラウザから保存したメモには編集ボタンが表示されます。</p>
        <div className="mt-7">
          <BasementNoteList posts={posts} />
        </div>
      </section>
    </main>
  );
}
