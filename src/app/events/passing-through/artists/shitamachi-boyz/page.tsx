import Image from "next/image";
import Link from "next/link";
import { createMetadata } from "@/lib/metadata";

const eventPath = "/events/passing-through";
const artistPath = `${eventPath}/artists/shitamachi-boyz`;
const thumbnail = "/images/events/artists/shitamachi-boyz.jpg";

export const metadata = createMetadata({
  title: "下町boys｜通過するもの 変容するもの",
  description: "浅草太郎・kenboy。練馬、板橋出身、下町最後の砦。下町boysのアーティストプロフィール。",
  path: artistPath,
  image: thumbnail,
});

export default function ShitamachiBoyzArtistPage() {
  return (
    <main className="bg-[#05070d] text-white">
      <header className="border-b border-white/30 px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <Link href={eventPath} className="font-bold transition hover:text-[#ff7a18]">
            ← 展示会トップへ
          </Link>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-white/60">Artist profile / 1F 3-3</p>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-white/30 px-5 py-12 sm:px-8 sm:py-20">
        <div className="pointer-events-none absolute -right-32 -top-32 size-[28rem] rounded-full bg-[#ff7a18]/25 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-52 left-0 size-[36rem] rounded-full bg-[#0877d9]/30 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl">
          <div className="flex flex-wrap gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em]">
            <span className="rounded-full border border-white/65 px-4 py-2">1F / 3-3</span>
            <span className="rounded-full bg-white px-4 py-2 text-black">Live sound</span>
          </div>
          <p className="mt-14 font-mono text-xs uppercase tracking-[0.28em] text-[#ff9b50]">Artist</p>
          <h1 className="mt-4 break-words text-[clamp(4rem,15vw,11rem)] font-black leading-[0.78] tracking-[-0.09em]">
            下町
            <span className="font-serif font-normal italic">boys</span>
          </h1>
          <p className="mt-12 text-[clamp(2rem,6vw,5rem)] font-black leading-[0.96] tracking-[-0.055em]">
            練馬、板橋出身。
            <br />
            <span className="text-[#ff7a18]">下町最後の砦。</span>
          </p>
        </div>
      </section>

      <section className="border-b border-white/30 px-5 py-14 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <figure>
            <div className="overflow-hidden border border-white/35 bg-black shadow-[18px_18px_0_#0877d9]">
              <Image
                src={thumbnail}
                alt="東京の夜景を背景にした下町boysの浅草太郎とkenboy"
                width={750}
                height={414}
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="h-auto w-full"
                priority
              />
            </div>
            <figcaption className="mt-7 font-mono text-xs uppercase tracking-[0.2em] text-white/45">
              Shitamachi Boys / Live sound
            </figcaption>
          </figure>

          <article>
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#ff9b50]">Members</p>
            <div className="mt-6 divide-y divide-white/30 border-y border-white/30">
              <div className="py-7">
                <p className="text-4xl font-black tracking-[-0.05em] sm:text-5xl">浅草太郎</p>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-white/45">Asakusa Taro</p>
              </div>
              <div className="py-7">
                <p className="text-4xl font-black tracking-[-0.05em] sm:text-5xl">kenboy</p>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-white/45">Kenboy</p>
              </div>
            </div>
            <a
              href="https://music.apple.com/jp/artist/%E4%B8%8B%E7%94%BAboys/6847414141"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex min-h-14 items-center rounded-full border border-white/50 px-7 font-bold transition hover:border-[#ff7a18] hover:bg-[#ff7a18]"
            >
              iTunes / Apple Musicで聴く
            </a>
          </article>
        </div>
      </section>

      <section lang="en" className="border-b border-white/30 bg-[#0877d9] px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-[0.7fr_1.3fr] sm:items-end">
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-white/65">Profile / English</p>
          <div className="text-3xl font-black leading-tight tracking-[-0.045em] sm:text-5xl">
            <p>Asakusa Taro &amp; kenboy.</p>
            <p className="mt-3 text-[#ffe100]">From Nerima and Itabashi—the last stronghold of shitamachi.</p>
          </div>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-white/55">Continue exploring</p>
          <div className="mt-6 grid border border-white/40 sm:grid-cols-3">
            <Link href={eventPath} className="flex min-h-32 items-end border-b border-white/40 p-6 text-xl font-black transition hover:bg-[#ff7a18] sm:border-b-0 sm:border-r">展示会トップ</Link>
            <Link href={`${eventPath}#floor-guide`} className="flex min-h-32 items-end border-b border-white/40 p-6 text-xl font-black transition hover:bg-[#0877d9] sm:border-b-0 sm:border-r">1F / 2F案内</Link>
            <Link href={`${eventPath}#artists`} className="flex min-h-32 items-end p-6 text-xl font-black transition hover:bg-[#ff7a18]">参加アーティスト一覧</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
