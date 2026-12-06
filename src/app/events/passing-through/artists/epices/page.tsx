import Image from "next/image";
import Link from "next/link";
import { createMetadata } from "@/lib/metadata";

const eventPath = "/events/passing-through";
const artistPath = `${eventPath}/artists/epices`;

export const metadata = createMetadata({
  title: "epices｜通過するもの 変容するもの",
  description:
    "東南アジアの山岳地帯に暮らす少数民族や世界の美しい手仕事に魅了され、土地や人の営みが感じられるものをセレクトするepicesのプロフィール。",
  path: artistPath,
  image: "/images/events/artists/epices-hands.jpg",
});

export default function EpicesArtistPage() {
  return (
    <main className="overflow-hidden bg-[#f5f1e8] text-black">
      <header className="border-b border-black px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <Link href={eventPath} className="font-bold transition hover:text-[#f000cc]">
            ← 展示会トップへ
          </Link>
          <p className="font-mono text-xs uppercase tracking-[0.22em]">Artist profile / 1F ④</p>
        </div>
      </header>

      <section className="relative border-b border-black px-5 py-10 sm:px-8 sm:py-16">
        <div className="pointer-events-none absolute -right-10 top-0 select-none text-[12rem] font-black leading-none text-[#00efd1] opacity-45 mix-blend-multiply sm:text-[22rem]">
          ④
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
          <div>
            <div className="flex flex-wrap gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em]">
              <span className="rounded-full border border-black px-4 py-2">1F / ④</span>
              <span className="rounded-full bg-black px-4 py-2 text-white">Apparel</span>
            </div>
            <p className="mt-12 font-mono text-xs uppercase tracking-[0.28em]">Profile</p>
            <h1 className="mt-3 text-[clamp(4.5rem,13vw,11rem)] font-black leading-[0.78] tracking-[-0.09em]">
              epices
            </h1>
            <p className="mt-8 max-w-md text-lg font-bold leading-8">
              土地や人の営みが感じられるものをセレクトし、異なる背景を自由にミックスする。
            </p>
          </div>

          <figure className="border border-black bg-white p-2 shadow-[14px_14px_0_#ff2de2] sm:p-3">
            <Image
              src="/images/events/artists/epices-hands.jpg"
              alt="手仕事で天然素材を編む様子"
              width={1045}
              height={1567}
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="max-h-[52rem] w-full object-cover object-center"
            />
            <figcaption className="border-t border-black px-2 py-3 font-mono text-xs uppercase tracking-[0.14em]">
              Handwork / epices archive
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="border-b border-black bg-black px-5 py-16 text-white sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="text-lg leading-9 text-white/80 sm:text-xl sm:leading-10">
            <p>
              東南アジアの山岳地帯に暮らす少数民族や世界の美しい手仕事に魅了され、現地へ足を運び、彼らの暮らしや文化に触れ、土地や人の営みが感じられるものをセレクト。
            </p>
            <p className="mt-7">
              そこに時代や背景の異なるものをミックスした自由なスタイリングを提案しています。
            </p>
            <p className="mt-7">
              民族や古着という枠にとらわれず、異なるものが混ざり合うことで生まれる装いの楽しみをお届けします。
            </p>

            <div
              lang="en"
              className="mt-12 border-t border-white/30 pt-9 text-base leading-8 text-white/55 sm:text-lg sm:leading-9"
            >
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#00efd1]">English</p>
              <p className="mt-5">
                Fascinated by the ethnic minority communities of Southeast Asia&apos;s mountainous regions and
                by beautiful handcrafts from around the world, epices travels to these places, encounters their
                ways of life and cultures, and selects pieces that carry a sense of the land and the people who
                live there.
              </p>
              <p className="mt-6">
                By mixing them with items from different eras and backgrounds, epices proposes a free-spirited
                approach to styling.
              </p>
              <p className="mt-6">
                Moving beyond categories such as ethnic dress or vintage clothing, epices shares the joy of
                dressing that emerges when different elements come together.
              </p>
            </div>
          </div>

          <figure className="border border-white/40 bg-white p-2">
            <Image
              src="/images/events/artists/epices-landscape.jpg"
              alt="東南アジアの山岳地帯に広がる棚田と集落"
              width={1045}
              height={1567}
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="h-auto w-full"
            />
            <figcaption className="px-2 py-3 font-mono text-xs uppercase tracking-[0.14em] text-black">
              Landscape / encounter / selection
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs uppercase tracking-[0.24em]">Continue exploring</p>
          <div className="mt-6 grid border border-black sm:grid-cols-3">
            <Link
              href={eventPath}
              className="group flex min-h-32 items-end justify-between border-b border-black p-6 text-xl font-black transition hover:bg-[#00efd1] sm:border-b-0 sm:border-r"
            >
              展示会トップ
              <span className="transition group-hover:translate-x-1">→</span>
            </Link>
            <Link
              href={`${eventPath}#floor-guide`}
              className="group flex min-h-32 items-end justify-between border-b border-black p-6 text-xl font-black transition hover:bg-[#b8ff00] sm:border-b-0 sm:border-r"
            >
              1F / 2F案内
              <span className="transition group-hover:translate-x-1">→</span>
            </Link>
            <Link
              href={`${eventPath}#artists`}
              className="group flex min-h-32 items-end justify-between p-6 text-xl font-black transition hover:bg-[#ff2de2]"
            >
              参加アーティスト一覧
              <span className="transition group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
