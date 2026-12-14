import Image from "next/image";
import Link from "next/link";
import { createMetadata } from "@/lib/metadata";

const eventPath = "/events/passing-through";
const artistPath = `${eventPath}/artists/shimizu-kaisei`;
const imageRoot = "/images/events/artists/shimizu-kaisei";

export const metadata = createMetadata({
  title: "清水海星｜Live Sound｜通過するもの 変容するもの",
  description: "1Fライブサウンドに出演する清水海星の写真と言葉、映像作品への入口。",
  path: artistPath,
  image: `${imageRoot}/thumbnail.jpg`,
});

const captionedWorks = [
  {
    src: `${imageRoot}/01.jpg`,
    width: 1108,
    height: 1477,
    alt: "透明な板に『これは何の為にあるのですか？』と書かれた写真",
    ja: "グサっときますよね、いろんな意味で、、、",
    en: "It hits hard, doesn’t it—in more ways than one…",
  },
  {
    src: `${imageRoot}/04.jpg`,
    width: 1108,
    height: 1477,
    alt: "地下通路の階段に横たわる人物の写真",
    ja: "どんな場所にでも馴染めるようになれたら良いですよね",
    en: "It would be nice if we could learn to blend in anywhere.",
  },
  {
    src: `${imageRoot}/05.jpg`,
    width: 870,
    height: 1882,
    alt: "ゲーム画面に体の痛みを訴える台詞が表示された写真",
    ja: "こういう大人にならないように毎日頑張ってます",
    en: "Every day, I do my best not to become this kind of adult.",
  },
] as const;

export default function ShimizuKaiseiArtistPage() {
  return (
    <main className="bg-[#0b0d10] text-white">
      <header className="border-b border-white/30 px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <Link href={eventPath} className="font-bold transition hover:text-[#00b7ff]">
            ← 展示会トップへ
          </Link>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-white/55">Artist profile / 1F 3-1</p>
        </div>
      </header>

      <section className="border-b border-white/30 px-5 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
          <figure className="relative border border-white/40 bg-white/5 p-3 sm:p-5">
            <Image
              src={`${imageRoot}/thumbnail.jpg`}
              alt="半透明の素材越しに写る人物のシルエット"
              width={693}
              height={813}
              sizes="(max-width: 1024px) 100vw, 44vw"
              className="h-auto w-full"
              priority
            />
            <figcaption className="border-t border-white/30 px-1 pt-4 font-mono text-xs uppercase tracking-[0.2em] text-white/45">
              Shimizu Kaisei / Live sound
            </figcaption>
          </figure>

          <div>
            <div className="flex flex-wrap gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em]">
              <span className="rounded-full bg-[#0877d9] px-4 py-2">1F / 3-1</span>
              <span className="rounded-full border border-white/50 px-4 py-2">Live sound</span>
            </div>
            <p className="mt-14 font-mono text-xs uppercase tracking-[0.28em] text-white/45">Artist</p>
            <h1 className="mt-4 text-[clamp(3.6rem,9vw,7.5rem)] font-black leading-[0.9] tracking-[-0.08em]">
              清水海星
            </h1>
            <p className="mt-6 font-mono text-sm uppercase tracking-[0.28em] text-white/50">Shimizu Kaisei</p>
            <p className="mt-14 max-w-2xl text-3xl font-black leading-tight tracking-[-0.045em] sm:text-5xl">
              Sound, image,
              <br />
              and fragments of life.
            </p>
            <a
              href="https://youtube.com/@rawskin?si=3zwBZw0HWW8v9mtA"
              target="_blank"
              rel="noreferrer"
              className="mt-12 inline-flex min-h-14 items-center rounded-full bg-white px-7 font-bold text-black transition hover:bg-[#00b7ff]"
            >
              映像作品を見る / YouTube
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-white/30 bg-[#f0f0ed] px-5 py-14 text-black sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-5 border-b border-black pb-7">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-black/45">Images / Words</p>
              <h2 className="mt-3 text-4xl font-black tracking-[-0.055em] sm:text-6xl">写真と言葉</h2>
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-black/45">Selection 01—04</p>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <figure className="lg:col-span-2">
              <div className="mx-auto max-w-md border border-black bg-black p-2">
                <Image
                  src={`${imageRoot}/02.jpg`}
                  alt="夜の木造建築と光景に言葉が重なった記録写真"
                  width={870}
                  height={1882}
                  sizes="(max-width: 1024px) 100vw, 28rem"
                  className="h-auto w-full"
                />
              </div>
            </figure>

            {captionedWorks.map((work, index) => (
              <figure key={work.src} className={index === 2 ? "lg:col-span-2 lg:mx-auto lg:max-w-md" : ""}>
                <div className="border border-black bg-white p-2">
                  <Image
                    src={work.src}
                    alt={work.alt}
                    width={work.width}
                    height={work.height}
                    sizes={index === 2 ? "(max-width: 1024px) 100vw, 28rem" : "(max-width: 1024px) 100vw, 50vw"}
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="border-x border-b border-black bg-white p-5 sm:p-7">
                  <p className="text-xl font-bold leading-relaxed tracking-[-0.025em] sm:text-2xl">{work.ja}</p>
                  <p lang="en" className="mt-4 font-mono text-sm leading-6 text-black/50">
                    {work.en}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 border-b border-white/30 pb-14 lg:grid-cols-[0.7fr_1.3fr]">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#00b7ff]">Moving image / YouTube</p>
            <div>
              <h2 className="text-4xl font-black tracking-[-0.055em] sm:text-6xl">映像作品</h2>
              <p className="mt-4 font-mono text-sm uppercase tracking-[0.18em] text-white/45">Moving-image works</p>
              <a
                href="https://youtube.com/@rawskin?si=3zwBZw0HWW8v9mtA"
                target="_blank"
                rel="noreferrer"
                className="mt-9 inline-flex min-h-14 items-center rounded-full border border-white/50 px-7 font-bold transition hover:border-[#00b7ff] hover:bg-[#00b7ff] hover:text-black"
              >
                YouTubeチャンネルを見る
              </a>
            </div>
          </div>

          <p className="mt-14 font-mono text-xs uppercase tracking-[0.24em]">Continue exploring</p>
          <div className="mt-6 grid border border-white/40 sm:grid-cols-3">
            <Link href={eventPath} className="flex min-h-32 items-end border-b border-white/40 p-6 text-xl font-black transition hover:bg-[#0877d9] sm:border-b-0 sm:border-r">
              展示会トップ
            </Link>
            <Link href={`${eventPath}#floor-guide`} className="flex min-h-32 items-end border-b border-white/40 p-6 text-xl font-black transition hover:bg-[#0877d9] sm:border-b-0 sm:border-r">
              1F / 2F案内
            </Link>
            <Link href={`${eventPath}#artists`} className="flex min-h-32 items-end p-6 text-xl font-black transition hover:bg-[#0877d9]">
              参加アーティスト一覧
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
