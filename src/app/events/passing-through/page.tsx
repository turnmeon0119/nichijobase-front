import Image from "next/image";
import Link from "next/link";
import { createMetadata } from "@/lib/metadata";

const eventPath = "/events/passing-through";

const firstFloorArtists = [
  { zone: "①", name: "順平", kind: "ムービー", href: null },
  { zone: "②", name: "ザンラッキーズ", kind: "ライブペイント", href: null },
  { zone: "③", name: "清水海星", kind: "ライブ", href: null },
  { zone: "③", name: "Jachella", kind: "ライブ", href: null },
  { zone: "③", name: "下町boys", kind: "ライブ", href: null },
  { zone: "④", name: "epices", kind: "アパレル", href: `${eventPath}/artists/epices` },
  { zone: "⑤", name: 'カフェ"ポエム"', kind: "ドリンク", href: null },
] as const;

const secondFloorArtists = [
  { zone: "A", name: "Daddy.wav", kind: "展示", fixed: true },
  { zone: "B", name: "Air", kind: "展示", fixed: true },
  { zone: "C / D / E", name: "が☆ジェームズ", kind: "配置調整中", fixed: false },
  { zone: "D / E", name: "Rikuo Moriya", kind: "配置調整中", fixed: false },
  { zone: "D / E", name: "順平", kind: "配置調整中", fixed: false },
] as const;

export const metadata = createMetadata({
  title: "通過するもの、変わるもの",
  description: "12月19日・20日に開催する展示会「通過するもの、変わるもの」の案内、参加アーティストと作品の記録。",
  path: eventPath,
  image: "/images/events/passing-through-poster.png",
});

export default function PassingThroughEventPage() {
  return (
    <main className="overflow-hidden bg-white text-black">
      <section className="relative border-b border-black px-5 py-8 sm:px-8 lg:py-14">
        <div className="pointer-events-none absolute -right-8 top-20 select-none text-[7rem] font-black leading-none text-[#00efd1] opacity-60 mix-blend-multiply sm:text-[12rem]">
          変
        </div>
        <div className="pointer-events-none absolute right-10 top-32 select-none text-[7rem] font-black leading-none text-[#ff2de2] opacity-45 mix-blend-multiply sm:right-28 sm:text-[12rem]">
          変
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <p className="font-mono text-xs uppercase tracking-[0.28em] sm:text-sm">
              Nichijo Base / Exhibition channel
            </p>
            <h1 className="mt-8 text-[clamp(4rem,10vw,9rem)] font-black leading-[0.78] tracking-[-0.095em]">
              通過する
              <br />
              もの
            </h1>
            <p className="mt-7 max-w-lg text-2xl font-medium leading-snug sm:text-4xl">
              そして、変わるもの。
            </p>

            <div className="mt-10 grid border-y border-black sm:grid-cols-2">
              <div className="py-5 sm:border-r sm:border-black sm:pr-5">
                <p className="font-mono text-xs uppercase tracking-[0.2em]">Day 01</p>
                <p className="mt-2 text-3xl font-black">DEC. 19</p>
                <p className="mt-1">1:00 pm — 8:00 pm</p>
              </div>
              <div className="border-t border-black py-5 sm:border-t-0 sm:pl-5">
                <p className="font-mono text-xs uppercase tracking-[0.2em]">Day 02</p>
                <p className="mt-2 text-3xl font-black">DEC. 20</p>
                <p className="mt-1">1:00 pm — 6:00 pm</p>
              </div>
            </div>

            <p className="mt-5 text-sm font-semibold">¥1,500-（1 Drink 込）</p>

            <nav className="mt-10 grid gap-2" aria-label="展示会ページ内メニュー">
              <a
                href="#artists"
                className="group flex items-center justify-between border-b border-black py-4 text-lg font-bold hover:text-[#ff2de2]"
              >
                参加アーティスト・作品
                <span className="transition group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#floor-guide"
                className="group flex items-center justify-between border-b border-black py-4 text-lg font-bold hover:text-[#00b7ff]"
              >
                1F / 2F フロアガイド
                <span className="transition group-hover:translate-x-1">→</span>
              </a>
              <Link
                href="/board"
                className="group flex items-center justify-between border-b border-black py-4 text-lg font-bold hover:text-[#74d900]"
              >
                展示会の掲示板
                <span className="transition group-hover:translate-x-1">→</span>
              </Link>
            </nav>
          </div>

          <figure className="relative mx-auto w-full max-w-[48rem] border border-black bg-white p-2 shadow-[18px_18px_0_#00efd1,-10px_-10px_0_#ff2de2] sm:p-4">
            <Image
              src="/images/events/passing-through-poster.png"
              alt="展示会『通過するもの、変わるもの』のポスター"
              width={1080}
              height={1350}
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="h-auto w-full"
            />
            <figcaption className="border-t border-black px-2 py-3 font-mono text-xs uppercase tracking-[0.14em]">
              Official visual / exhibition archive
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="border-b border-black bg-black px-5 py-16 text-white sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#00efd1]">For QR visitors</p>
          <div className="mt-5 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <h2 className="text-5xl font-black leading-[0.95] tracking-[-0.06em] sm:text-7xl">
              作品の横から、
              <br />
              展示全体へ。
            </h2>
            <div className="max-w-2xl text-base leading-9 text-white/70 sm:text-lg">
              <p>
                会場のQRコードから開く作品ページには、作品説明とアーティストプロフィールを掲載します。
                そこからこの展示会トップ、ほかの作品、掲示板へ移動できます。
              </p>
              <p className="mt-5">
                ブラウザの戻る操作ではなく、各ページにある「展示会トップへ」から会場全体を巡れる設計です。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="artists" className="border-b border-black px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-5 border-b border-black pb-7">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.28em]">Artists / Works</p>
              <h2 className="mt-3 text-5xl font-black tracking-[-0.06em] sm:text-7xl">参加者と作品</h2>
            </div>
            <span className="rounded-full border border-black px-4 py-2 text-sm font-bold">11 ARTISTS</span>
          </div>

          <div className="grid border-x border-black lg:grid-cols-[9rem_1fr]">
            <div className="border-b border-black bg-[#b8ff00] p-5 lg:border-b-0 lg:border-r">
              <p className="text-6xl font-black tracking-[-0.08em]">1F</p>
              <p className="mt-3 text-sm font-bold">LIVE SPACE</p>
            </div>
            <div className="grid gap-px bg-black sm:grid-cols-2 lg:grid-cols-3">
              {firstFloorArtists.map((artist) => {
                const card = (
                  <article className="min-h-44 bg-white p-6 transition group-hover:bg-[#edfff9]">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-3xl font-black text-[#00aeea]">{artist.zone}</span>
                      <span className="rounded-full border border-black px-3 py-1 text-xs font-bold">{artist.kind}</span>
                    </div>
                    <h3 className="mt-8 text-2xl font-black">{artist.name}</h3>
                    <p className="mt-3 text-sm text-black/45">
                      {artist.href ? "プロフィールを見る →" : "プロフィール・作品ページ準備中"}
                    </p>
                  </article>
                );

                return artist.href ? (
                  <Link key={`${artist.zone}-${artist.name}`} href={artist.href} className="group block">
                    {card}
                  </Link>
                ) : (
                  <div key={`${artist.zone}-${artist.name}`}>{card}</div>
                );
              })}
            </div>
          </div>

          <div className="grid border-x border-t border-black lg:grid-cols-[9rem_1fr]">
            <div className="border-b border-black bg-[#ff2de2] p-5 lg:border-b-0 lg:border-r">
              <p className="text-6xl font-black tracking-[-0.08em]">2F</p>
              <p className="mt-3 text-sm font-bold">EXHIBITION</p>
            </div>
            <div className="grid gap-px bg-black sm:grid-cols-2 lg:grid-cols-3">
              {secondFloorArtists.map((artist) => (
                <article key={`${artist.zone}-${artist.name}`} className="min-h-44 bg-white p-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xl font-black text-[#f000cc]">{artist.zone}</span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        artist.fixed ? "border border-black" : "bg-black text-white"
                      }`}
                    >
                      {artist.kind}
                    </span>
                  </div>
                  <h3 className="mt-8 text-2xl font-black">{artist.name}</h3>
                  <p className="mt-3 text-sm text-black/45">
                    {artist.fixed ? "展示面確定" : "C・D・E面の確定後に更新します"}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="floor-guide" className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs uppercase tracking-[0.28em]">Floor guide</p>
          <h2 className="mt-3 text-5xl font-black tracking-[-0.06em] sm:text-7xl">会場の歩き方</h2>

          <div className="mt-10 grid border border-black xl:grid-cols-2">
            <article className="p-5 sm:p-8 xl:border-r xl:border-black">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-7xl font-black tracking-[-0.08em] text-[#00b7ff]">1F</p>
                  <h3 className="mt-3 text-2xl font-bold">ライブスペース</h3>
                </div>
                <p className="max-w-xs text-sm leading-6 text-black/55">
                  ライブペイント・ライブ・アパレル・ドリンク
                </p>
              </div>
              <figure className="mt-7 border border-black bg-white p-2">
                <Image
                  src="/images/events/passing-through-1f-layout.jpg"
                  alt="1Fライブスペースの展示レイアウト図"
                  width={999}
                  height={1094}
                  sizes="(min-width: 1280px) 46vw, 100vw"
                  className="h-auto w-full"
                />
                <figcaption className="border-t border-black px-2 py-3 font-mono text-xs uppercase tracking-[0.14em]">
                  1F layout / ①—⑤
                </figcaption>
              </figure>
              <div className="mt-6 grid gap-2">
                {firstFloorArtists.map((artist) => (
                  <div
                    key={`floor-${artist.zone}-${artist.name}`}
                    className="grid grid-cols-[3rem_1fr_auto] items-center gap-3 border-b border-black/20 py-3"
                  >
                    <strong className="text-2xl text-[#00aeea]">{artist.zone}</strong>
                    <span className="font-bold">{artist.name}</span>
                    <span className="text-xs text-black/50">{artist.kind}</span>
                  </div>
                ))}
              </div>
            </article>

            <article className="border-t border-black p-5 sm:p-8 xl:border-t-0">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-7xl font-black tracking-[-0.08em] text-[#ff2de2]">2F</p>
                  <h3 className="mt-3 text-2xl font-bold">展示スペース</h3>
                </div>
                <p className="max-w-xs text-sm leading-6 text-black/55">
                  写真・オブジェクト・ペイント・スケッチ・ZINE
                </p>
              </div>
              <figure className="mt-7 border border-black bg-white p-2">
                <Image
                  src="/images/events/passing-through-2f-layout.jpg"
                  alt="2F展示スペースの展示レイアウト図"
                  width={989}
                  height={1097}
                  sizes="(min-width: 1280px) 46vw, 100vw"
                  className="h-auto w-full"
                />
                <figcaption className="border-t border-black px-2 py-3 font-mono text-xs uppercase tracking-[0.14em]">
                  2F layout / A—E
                </figcaption>
              </figure>
              <div className="mt-6 grid gap-2">
                {secondFloorArtists.map((artist) => (
                  <div
                    key={`floor-${artist.zone}-${artist.name}`}
                    className="grid grid-cols-[5.5rem_1fr_auto] items-center gap-3 border-b border-black/20 py-3"
                  >
                    <strong className="font-mono text-sm text-[#f000cc]">{artist.zone}</strong>
                    <span className="font-bold">{artist.name}</span>
                    <span className="text-xs text-black/50">{artist.kind}</span>
                  </div>
                ))}
              </div>
            </article>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/board"
              className="inline-flex min-h-14 items-center rounded-full bg-black px-7 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#ff2de2] hover:text-black"
            >
              掲示板を見る
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-14 items-center rounded-full border border-black px-7 font-bold transition hover:-translate-y-0.5"
            >
              日常BASEへ戻る
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
