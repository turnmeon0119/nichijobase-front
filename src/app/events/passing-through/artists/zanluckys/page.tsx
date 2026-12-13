import Link from "next/link";
import { createMetadata } from "@/lib/metadata";

const eventPath = "/events/passing-through";
const artistPath = `${eventPath}/artists/zanluckys`;

export const metadata = createMetadata({
  title: "ザンラッキーズ｜通過するもの 変容するもの",
  description:
    "rikuo.moriya、nna、が⭐︎ジェームズによるライブペイントユニット、ザンラッキーズ。内容を決めず、さまざまな画材を使って全て即興で描く。",
  path: artistPath,
  image: "/images/events/passing-through-hero.jpg",
});

const members = ["rikuo.moriya", "nna", "が⭐︎ジェームズ"] as const;

export default function ZanluckysArtistPage() {
  return (
    <main className="overflow-hidden bg-[#ffef00] text-black">
      <header className="border-b-2 border-black px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <Link href={eventPath} className="font-bold transition hover:text-[#7c3597]">
            ← 展示会トップへ
          </Link>
          <p className="font-mono text-xs uppercase tracking-[0.22em]">Artist profile / 1F 2</p>
        </div>
      </header>

      <section className="relative border-b-2 border-black px-5 py-14 sm:px-8 sm:py-24">
        <div className="pointer-events-none absolute -right-24 -top-10 h-72 w-72 rotate-12 rounded-full border-[3.5rem] border-[#7c3597] sm:h-[28rem] sm:w-[28rem]" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-24 left-[55%] h-64 w-20 -rotate-45 bg-[#f0441f]" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl">
          <div className="flex flex-wrap gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em]">
            <span className="rounded-full bg-[#0877d9] px-4 py-2 text-white">1F / 2</span>
            <span className="rounded-full bg-black px-4 py-2 text-white">Live painting</span>
          </div>
          <p className="mt-16 font-mono text-xs uppercase tracking-[0.28em]">Artist unit</p>
          <h1 className="mt-4 max-w-6xl break-words text-[clamp(3.2rem,11vw,9rem)] font-black leading-[0.86] tracking-[-0.085em]">
            ザンラッキーズ
          </h1>
          <p className="mt-7 font-mono text-sm uppercase tracking-[0.3em]">zanluckys</p>
          <p className="mt-14 max-w-4xl text-3xl font-black leading-tight tracking-[-0.045em] sm:text-6xl sm:leading-[1.05]">
            カオスなのに、
            <br />
            あたたかい。
          </p>
        </div>
      </section>

      <section className="border-b-2 border-black bg-[#f5f2e9] px-5 py-14 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs uppercase tracking-[0.26em]">Members</p>
          <div className="mt-7 grid border-2 border-black sm:grid-cols-3">
            {members.map((member, index) => (
              <div
                key={member}
                className={`flex min-h-36 items-end p-6 text-2xl font-black tracking-[-0.04em] sm:min-h-48 sm:text-3xl ${
                  index < members.length - 1 ? "border-b-2 border-black sm:border-b-0 sm:border-r-2" : ""
                }`}
              >
                {member}
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-14 lg:grid-cols-[1.2fr_0.8fr]">
            <article className="text-lg leading-9 sm:text-xl sm:leading-10">
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#7c3597]">Profile / Japanese</p>
              <p className="mt-7 text-2xl font-black leading-relaxed tracking-[-0.035em] sm:text-4xl">
                rikuo.moriya、nna、が⭐︎ジェームズ、3名のアーティストからなるライブペイントユニット。
              </p>
              <p className="mt-10">
                2024年から活動を開始し、主に都内のBARやクラブなどを中心に活動している。2025年には48時間、今年の8月には49時間以上ものライブペイントをやり切った絶倫ユニット。
              </p>
              <p className="mt-8 font-bold">
                内容は決めず、全て即興。画材もさまざま。
              </p>
              <p className="mt-8 text-3xl font-black tracking-[-0.04em] sm:text-5xl">カオスなのにあたたかい。</p>
            </article>

            <aside className="grid content-start grid-cols-2 border-2 border-black bg-[#ffef00]">
              <div className="border-b-2 border-r-2 border-black p-6 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.18em]">Started</p>
                <p className="mt-4 text-4xl font-black sm:text-6xl">2024</p>
              </div>
              <div className="border-b-2 border-black p-6 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.18em]">Members</p>
                <p className="mt-4 text-4xl font-black sm:text-6xl">3</p>
              </div>
              <div className="border-r-2 border-black p-6 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.18em]">2025</p>
                <p className="mt-4 text-4xl font-black sm:text-6xl">48h</p>
              </div>
              <div className="p-6 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.18em]">This August</p>
                <p className="mt-4 text-4xl font-black sm:text-6xl">49h+</p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section lang="en" className="border-b-2 border-black bg-black px-5 py-14 text-white sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.65fr_1.35fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#ffef00]">Profile / English</p>
            <h2 className="mt-5 text-5xl font-black leading-[0.9] tracking-[-0.06em] sm:text-7xl">
              Chaotic,
              <br />
              yet warm.
            </h2>
          </div>
          <article className="text-base leading-8 text-white/70 sm:text-lg sm:leading-9">
            <p className="font-bold text-white">
              Zanluckys is a live-painting unit formed by three artists: rikuo.moriya, nna, and Ga⭐︎james.
            </p>
            <p className="mt-7">
              Active since 2024, the group works mainly in bars and clubs around Tokyo. They completed a
              forty-eight-hour live-painting session in 2025, followed by another lasting more than forty-nine
              hours in August this year—an inexhaustible unit in every sense.
            </p>
            <p className="mt-7">
              Nothing is planned; everything is improvised. The materials change from one performance to the next.
              Chaotic, yet warm.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-[#f5f2e9] px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs uppercase tracking-[0.24em]">Continue exploring</p>
          <div className="mt-6 grid border-2 border-black sm:grid-cols-3">
            <Link href={eventPath} className="flex min-h-32 items-end border-b-2 border-black p-6 text-xl font-black transition hover:bg-[#ffef00] sm:border-b-0 sm:border-r-2">
              展示会トップ
            </Link>
            <Link href={`${eventPath}#floor-guide`} className="flex min-h-32 items-end border-b-2 border-black p-6 text-xl font-black transition hover:bg-[#0877d9] hover:text-white sm:border-b-0 sm:border-r-2">
              1F / 2F案内
            </Link>
            <Link href={`${eventPath}#artists`} className="flex min-h-32 items-end p-6 text-xl font-black transition hover:bg-[#7c3597] hover:text-white">
              参加アーティスト一覧
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
