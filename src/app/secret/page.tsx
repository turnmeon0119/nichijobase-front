import Link from "next/link";
import { getBasementPosts } from "@/lib/api";
import { createMetadata } from "@/lib/metadata";
import BasementPostForm from "./basement-post-form";

export const metadata = createMetadata({
  title: "地下室",
  description: "見つけた人が、一言を置いていく場所。",
  path: "/secret",
});

function formatDate(value: string) {
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit",
  }).format(new Date(value));
}

export default async function SecretPage() {
  const posts = await getBasementPosts().catch(() => []);

  return (
    <main className="relative min-h-[calc(100vh-5.5rem)] overflow-hidden bg-[#050505] px-5 py-16 text-[#f7f0e7] sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_24%,rgba(229,74,43,0.18),transparent_20rem),linear-gradient(180deg,#050505_0%,#10100f_52%,#050505_100%)]" />
      <div className="secret-noise" aria-hidden="true" />

      <section className="relative z-10 mx-auto max-w-3xl rounded-[2rem] border border-[#f7f0e7]/20 bg-[#f7f0e7]/[0.06] p-7 shadow-[0_2rem_7rem_rgba(0,0,0,0.45)] backdrop-blur sm:p-12">
        <p className="text-xs font-extrabold uppercase tracking-[0.26em] text-[#e88972]">under nichijo base</p>
        <h1 className="display-font mt-5 text-[clamp(4rem,12vw,8rem)] leading-[0.9] tracking-[-0.08em]">地下室</h1>
        <p className="mt-7 max-w-2xl text-[clamp(1rem,2vw,1.25rem)] leading-loose text-[#f7f0e7]/75">
          見つけた人が、一言を置いていく場所。名前はなくても構いません。
        </p>
        <BasementPostForm />
        <Link href="/" className="mt-7 inline-flex min-h-12 items-center rounded-full border border-[#f7f0e7]/25 px-5 font-bold transition hover:border-[#e88972] hover:text-[#e88972]">
          地上へ戻る
        </Link>
      </section>

      <section className="relative z-10 mx-auto mt-8 max-w-3xl rounded-[2rem] border border-[#f7f0e7]/15 bg-black/35 p-7 backdrop-blur sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.26em] text-[#e88972]">left here</p>
        <h2 className="display-font mt-3 text-4xl tracking-[-0.05em] sm:text-5xl">置いていったもの</h2>
        <div className="mt-7">
          {posts.length > 0 ? posts.map((post) => (
            <article key={post.id} className="border-t border-[#f7f0e7]/15 py-6 first:border-t-0 first:pt-0">
              <p className="whitespace-pre-wrap text-lg leading-8">{post.body}</p>
              <p className="mt-3 text-sm text-[#f7f0e7]/45">{post.name || "匿名"}・{formatDate(post.created_at)}</p>
            </article>
          )) : <p className="text-[#f7f0e7]/50">まだ何も置かれていません。</p>}
        </div>
      </section>
    </main>
  );
}
