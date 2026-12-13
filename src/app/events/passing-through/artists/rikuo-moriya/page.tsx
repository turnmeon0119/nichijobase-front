import Link from "next/link";
import { createMetadata } from "@/lib/metadata";

const eventPath = "/events/passing-through";
const artistPath = `${eventPath}/artists/rikuo-moriya`;

export const metadata = createMetadata({
  title: "Rikuo Moriya｜通過するもの 変容するもの",
  description:
    "その場の音や雰囲気に乗り、交わる筆跡の変容から完成を見つけるRikuo Moriyaのプロフィール。",
  path: artistPath,
  image: "/images/events/passing-through-hero.jpg",
});

const timeline = [
  ["1992", "神奈川県に生まれる。"],
  ["AGE 19", "絵を描き始め、クラブイベントなどで展示する。"],
  ["TOKYO", "数年のブランクを経て東京へ。フリースペースを借りて展示を行う。"],
  ["VENICE BEACH", "二週間渡米し、道端で似顔絵屋を開く。"],
  ["BONOBO", "ギャラリースペースで展示し、が⭐︎ジェームズと出会う。"],
  ["ZANLUCKYS", "各地でライブペイントを重ね、その場の音と雰囲気のなかで絵を変容させていく。"],
] as const;

export default function RikuoMoriyaArtistPage() {
  return (
    <main className="overflow-hidden bg-[#eeff00] text-black">
      <header className="border-b-2 border-black px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <Link href={eventPath} className="font-bold transition hover:opacity-55">
            ← 展示会トップへ
          </Link>
          <p className="font-mono text-xs uppercase tracking-[0.22em]">Artist profile / 2F D–E</p>
        </div>
      </header>

      <section className="relative border-b-2 border-black px-5 py-14 sm:px-8 sm:py-24">
        <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rotate-12 rounded-[48%_52%_36%_64%] border-[3rem] border-[#f0441f] opacity-90 sm:h-[30rem] sm:w-[30rem]" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-28 right-1/3 h-80 w-20 -rotate-[54deg] bg-[#0877d9]" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl">
          <div className="flex flex-wrap gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em]">
            <span className="rounded-full border-2 border-black bg-[#eeff00] px-4 py-2">2F / D–E</span>
            <span className="rounded-full bg-black px-4 py-2 text-white">Painting / Live painting</span>
          </div>
          <p className="mt-16 font-mono text-xs uppercase tracking-[0.28em]">Artist</p>
          <h1 className="mt-4 max-w-5xl break-words text-[clamp(4rem,14vw,11rem)] font-black leading-[0.78] tracking-[-0.085em]">
            Rikuo
            <br />
            Moriya
          </h1>
          <p className="mt-14 max-w-4xl text-3xl font-black leading-tight tracking-[-0.045em] sm:text-6xl sm:leading-[1.05]">
            変容の途中の良い部分を、
            <br className="hidden sm:block" />
            完成と呼んでいる。
          </p>
        </div>
      </section>

      <section className="border-b-2 border-black bg-[#f3f1e9] px-5 py-14 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.65fr_1.35fr]">
          <aside>
            <p className="font-mono text-xs uppercase tracking-[0.26em]">Biography / Japanese</p>
            <div className="mt-7 border-2 border-black bg-[#eeff00]">
              {timeline.map(([year, text]) => (
                <div key={year} className="grid grid-cols-[7rem_1fr] border-b-2 border-black last:border-b-0">
                  <strong className="border-r-2 border-black p-4 font-mono text-sm">{year}</strong>
                  <span className="p-4 text-sm leading-6">{text}</span>
                </div>
              ))}
            </div>
          </aside>

          <article className="text-lg leading-9 sm:text-xl sm:leading-10">
            <p>1992年、神奈川県生まれ。19歳頃から絵を描き始め、クラブイベントなどで展示する。</p>
            <p className="mt-8">
              大人になり、数年のブランクを経て東京へ。フリースペースを借りて展示を行う。カリフォルニアに、路上でパフォーマンスや絵を描けるベニスビーチという場所があると知り、二週間渡米して道端で似顔絵屋をやる。
            </p>
            <p className="mt-8">
              帰国して少し経ち、時代はコロナ禍へ突入。悩みに悩んだが、絵を描くときはその悩みが活かせたり、どうでもいいことになったりして、絵に救われる。
            </p>
            <p className="mt-8">
              bonoboというクラブのギャラリースペースで展示。そこで出会った、が⭐︎ジェームズと、流れで絵を描くことになる。
            </p>
            <div className="my-12 border-y-2 border-black py-9 text-3xl font-black leading-tight tracking-[-0.035em] sm:text-5xl">
              世界には普遍的なものはそんなに多くなく、その場には、その場に合った表現がある。
            </div>
            <p>
              前々からそう思っていた。ザンラッキーズを結成し、いろいろな場所でライブペイントを行う。その場の音や雰囲気に乗り、絵はどんどん変わっていった。
            </p>
            <p className="mt-8 font-bold">
              いろいろな時間を通過して、筆跡が交わり、変容していく。変容の途中の良い部分を、完成と呼んでいる。
            </p>
          </article>
        </div>
      </section>

      <section lang="en" className="border-b-2 border-black bg-black px-5 py-14 text-white sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.65fr_1.35fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#eeff00]">Biography / English</p>
            <h2 className="mt-5 text-5xl font-black leading-[0.9] tracking-[-0.06em] sm:text-7xl">
              A moment
              <br />
              within change.
            </h2>
          </div>
          <article className="text-base leading-8 text-white/70 sm:text-lg sm:leading-9">
            <p>
              Born in Kanagawa in 1992, Rikuo Moriya began painting around the age of nineteen and exhibiting at
              club events. After several years away from painting, he moved to Tokyo and organized an exhibition
              in a rented free space.
            </p>
            <p className="mt-6">
              Learning that Venice Beach in California offered a place for street performance and art, he spent
              two weeks there drawing portraits by the roadside. Not long after returning to Japan, the pandemic
              began. Painting gave his worries a place to become useful—or to become unimportant—and helped carry
              him through that time.
            </p>
            <p className="mt-6">
              An exhibition at the gallery space of the club bonobo led to meeting Ga⭐︎james and, naturally, to
              painting together. Moriya had long felt that very few things are truly universal: each place calls
              for its own form of expression.
            </p>
            <p className="mt-6">
              They formed zanluckys and began live painting in different settings. Moving with the sound and
              atmosphere of each place, the painting kept changing. Time passes through it, brushstrokes cross,
              and the image transforms. He calls a good moment found within that transformation “complete.”
            </p>
          </article>
        </div>
      </section>

      <section className="bg-[#f3f1e9] px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs uppercase tracking-[0.24em]">Continue exploring</p>
          <div className="mt-6 grid border-2 border-black sm:grid-cols-3">
            <Link href={eventPath} className="flex min-h-32 items-end border-b-2 border-black p-6 text-xl font-black transition hover:bg-[#eeff00] sm:border-b-0 sm:border-r-2">展示会トップ</Link>
            <Link href={`${eventPath}#floor-guide`} className="flex min-h-32 items-end border-b-2 border-black p-6 text-xl font-black transition hover:bg-[#eeff00] sm:border-b-0 sm:border-r-2">1F / 2F案内</Link>
            <Link href={`${eventPath}#artists`} className="flex min-h-32 items-end p-6 text-xl font-black transition hover:bg-[#eeff00]">参加アーティスト一覧</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
