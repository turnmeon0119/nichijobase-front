import Image from "next/image";
import Link from "next/link";
import { createMetadata } from "@/lib/metadata";

const eventPath = "/events/passing-through";
const artistPath = `${eventPath}/artists/daddy-wav`;
const thumbnail = "/images/events/artists/daddy-wav-34414.jpg";

export const metadata = createMetadata({
  title: "Daddy.wav｜GX1002022-2026｜通過するもの 変容するもの",
  description:
    "東京、千葉、静岡、名古屋、大阪。そこで流れていた時間の追憶と現在地を、写真表現で確かめるDaddy.wavの作品ページ。",
  path: artistPath,
  image: thumbnail,
});

const workNames = [
  "下町の叙情",
  "駆ける",
  "あー様",
  "上野で尻上がり",
  "有楽町にて",
];

export default function DaddyWavArtistPage() {
  return (
    <main className="bg-[#f0f0ed] text-[#171717]">
      <header className="border-b border-black px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <Link href={eventPath} className="font-bold transition hover:text-[#f0441f]">
            ← 展示会トップへ
          </Link>
          <p className="font-mono text-xs uppercase tracking-[0.22em]">Artist / exhibition / 2F A</p>
        </div>
      </header>

      <section className="border-b border-black px-5 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em]">
            <span className="rounded-full border border-black px-4 py-2">2F / A</span>
            <span className="rounded-full bg-black px-4 py-2 text-white">Photography / Exhibition</span>
          </div>
          <div className="mt-12 border-y border-black py-7">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-black/45">Artist</p>
            <p className="mt-2 text-3xl font-black">Daddy.wav</p>
          </div>
          <h1 className="mt-7 font-black leading-[0.9] tracking-[-0.075em]">
            <span className="block font-mono text-xs uppercase tracking-[0.24em] text-black/45">Works</span>
            <span className="mt-5 block break-words text-[clamp(3rem,9vw,7rem)]">GX1002022-2026</span>
          </h1>
          <p className="mt-6 max-w-3xl text-xl font-bold leading-relaxed sm:text-3xl">
            そこで流れていた時間の追憶と、現在地を確かめる。
          </p>
        </div>
      </section>

      <section className="border-b border-black px-5 py-14 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <figure className="lg:sticky lg:top-28">
            <div className="border border-black bg-white p-3 shadow-[16px_16px_0_#171717] sm:p-5">
              <Image
                src={thumbnail}
                alt="鏡面の通路に立つ人物を写したDaddy.wavのモノクロ写真"
                width={1108}
                height={1478}
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="h-auto w-full"
                priority
              />
            </div>
            <figcaption className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-black/50">
              Daddy.wav / Exhibition thumbnail
            </figcaption>
          </figure>

          <article>
            <p className="font-mono text-xs uppercase tracking-[0.26em]">Statement / Japanese</p>
            <div className="mt-7 text-lg leading-9 sm:text-xl sm:leading-10">
              <p className="text-3xl font-black leading-tight tracking-[-0.04em] sm:text-5xl">
                東京・千葉・静岡・名古屋・大阪……
              </p>
              <p className="mt-10">
                そこで流れていた時間の追憶と現在地を、写真表現で確かめます。
              </p>
              <p className="mt-8">
                2022年、コロナ禍を境に変容する日常生活から抜け出し、普遍を取り戻していく過程。2026年、喜怒哀楽の作品群が文脈を超えて個々人に返還される。
              </p>
            </div>

            <div className="mt-14 border-t border-black pt-8">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-black/50">Works / Selection</p>
              <ul className="mt-5 divide-y divide-black border-y border-black">
                {workNames.map((name) => (
                  <li key={name} className="py-4 text-2xl font-black tracking-[-0.03em] sm:text-3xl">
                    {name}
                  </li>
                ))}
              </ul>
              <p className="mt-10 display-font text-5xl tracking-[-0.06em] sm:text-7xl">思いのままに。</p>
            </div>
          </article>
        </div>
      </section>

      <section lang="en" className="border-b border-black bg-[#171717] px-5 py-14 text-white sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.55fr_1.45fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#ee8871]">Statement / English</p>
            <h2 className="mt-5 text-5xl font-black leading-[0.92] tracking-[-0.065em] sm:text-7xl">
              As the
              <br />
              heart leads.
            </h2>
          </div>
          <article className="text-base leading-8 text-white/70 sm:text-lg sm:leading-9">
            <p className="font-bold text-white">Tokyo, Chiba, Shizuoka, Nagoya, Osaka…</p>
            <p className="mt-6">
              Through photography, I trace the memory of time as it flowed through these places and confirm where
              I stand now.
            </p>
            <p className="mt-6">
              In 2022, as the pandemic transformed everyday life, the work followed a process of breaking away and
              reclaiming something universal. In 2026, this body of work—carrying joy, anger, sorrow, and
              pleasure—is returned to each individual beyond its original context.
            </p>
            <p className="mt-8 text-white">
              <em>Lyricism of the Old Downtown</em>, <em>Running</em>, <em>Aa-sama</em>,
              <em> Picking Up Steam in Ueno</em>, <em>In Yurakucho</em>, and more.
            </p>
          </article>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs uppercase tracking-[0.24em]">Continue exploring</p>
          <div className="mt-6 grid border border-black sm:grid-cols-3">
            <Link href={eventPath} className="flex min-h-32 items-end border-b border-black p-6 text-xl font-black transition hover:bg-[#f0441f] sm:border-b-0 sm:border-r">
              展示会トップ
            </Link>
            <Link href={`${eventPath}#floor-guide`} className="flex min-h-32 items-end border-b border-black p-6 text-xl font-black transition hover:bg-[#f0441f] sm:border-b-0 sm:border-r">
              1F / 2F案内
            </Link>
            <Link href={`${eventPath}#artists`} className="flex min-h-32 items-end p-6 text-xl font-black transition hover:bg-[#f0441f]">
              参加アーティスト一覧
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
