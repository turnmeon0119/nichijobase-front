import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAuthorBySlug } from "@/lib/api";
import { createMetadata } from "@/lib/metadata";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const author = await getAuthorBySlug(slug).catch(() => null);

  if (!author) {
    return createMetadata({ title: "Authors", path: "/articles" });
  }

  return createMetadata({
    title: author.name,
    description: `${author.name}の記事一覧。`,
    path: `/authors/${author.slug}`,
  });
}

export default async function AuthorPage({ params }: Props) {
  const { slug } = await params;
  const author = await getAuthorBySlug(slug).catch(() => null);

  if (!author) notFound();

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href="/articles"
        className="inline-flex rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--muted)] transition hover:border-stone-900 hover:text-stone-900"
      >
        ← Articles
      </Link>

      <header className="mt-6 rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] p-7 shadow-[0_22px_80px_rgba(54,45,34,0.07)] sm:p-10">
        <p className="editorial-label">Author</p>
        <h1 className="display-font mt-3 text-4xl leading-tight sm:text-6xl">{author.name}</h1>
        {author.bio ? <p className="mt-5 max-w-2xl leading-8 text-[var(--muted)]">{author.bio}</p> : null}
        <p className="mt-5 text-sm text-[var(--muted)]">公開記事 {author.articles_count}件</p>
      </header>

      <section className="mt-10">
        <h2 className="mb-5 text-2xl font-semibold">Articles</h2>
        {author.articles.length ? (
          <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {author.articles.map((article) => (
              <li key={article.id}>
                <Link
                  href={`/articles/${article.slug}`}
                  className="group grid grid-cols-[1fr_auto] gap-5 py-7 transition hover:bg-white/45"
                >
                  <div className="min-w-0">
                    <time className="text-sm text-[var(--muted)]" dateTime={article.published_at}>
                      {new Date(article.published_at).toLocaleDateString("ja-JP")}
                    </time>
                    <h3 className="mt-2 text-2xl font-bold leading-tight group-hover:text-[var(--accent)]">
                      {article.title}
                    </h3>
                    {article.excerpt ? (
                      <p className="mt-3 line-clamp-2 text-sm leading-7 text-[var(--muted)]">{article.excerpt}</p>
                    ) : null}
                  </div>
                  {article.image_url ? (
                    <Image
                      src={article.image_url}
                      alt=""
                      width={240}
                      height={160}
                      className="h-20 w-28 rounded-2xl border border-[var(--line)] object-cover sm:h-28 sm:w-44"
                    />
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-[2rem] border border-dashed border-stone-300 bg-white/50 px-6 py-12 text-center text-stone-500">
            公開中の記事はまだありません。
          </div>
        )}
      </section>
    </main>
  );
}
