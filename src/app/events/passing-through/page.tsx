import Image from "next/image";
import Link from "next/link";
import { createMetadata } from "@/lib/metadata";

const eventPath = "/events/passing-through";

const firstFloorArtists = [
  { zone: "1", name: "順平", nameEn: "Jumpei", kind: "ムービー", href: `${eventPath}/artists/jumpei` },
  { zone: "2", name: "ザンラッキーズ", nameEn: "zanluckys", kind: "ライブペイント", href: `${eventPath}/artists/zanluckys` },
  { zone: "3-1", name: "清水海星", nameEn: "Shimizu Kaisei", kind: "ライブサウンド", href: `${eventPath}/artists/shimizu-kaisei` },
  { zone: "3-2", name: "jachella", kind: "ライブサウンド", href: null },
  { zone: "3-3", name: "下町boys", nameEn: "Shitamachi Boys", kind: "ライブサウンド", href: `${eventPath}/artists/shitamachi-boyz` },
  { zone: "4", name: "epices", kind: "アパレル", href: `${eventPath}/artists/epices` },
  {
    zone: "5",
    name: "カフェ“ポエム”",
    nameEn: 'Coffee "Poem"',
    kind: "ドリンク",
    href: `${eventPath}/artists/cafe-poem`,
  },
] as const;

const secondFloorArtists = [
  { zone: "A", name: "Daddy.wav", kind: "展示", fixed: true, href: `${eventPath}/artists/daddy-wav` },
  { zone: "B", name: "Air", kind: "展示", fixed: true, href: `${eventPath}/artists/air` },
  { zone: "C", name: "が⭐︎ジェームズ", nameEn: "Ga⭐︎james", kind: "展示", fixed: true, href: `${eventPath}/artists/ga-james` },
  { zone: "D", name: "が⭐︎ジェームズ", nameEn: "Ga⭐︎james", kind: "展示", fixed: true, href: `${eventPath}/artists/ga-james` },
  { zone: "E", name: "Rikuo Moriya", kind: "展示", fixed: true, href: `${eventPath}/artists/rikuo-moriya` },
] as const;

const zoneColors: Record<string, string> = {
  "1": "#f0441f",
  A: "#f0441f",
  "2": "#0877d9",
  B: "#0877d9",
  "3": "#f0d900",
  C: "#f0d900",
  "4": "#63a83b",
  D: "#63a83b",
  "5": "#7c3597",
  E: "#7c3597",
};

const kindEnglish: Record<string, string> = {
  ムービー: "Movie",
  ライブペイント: "Live painting",
  ライブサウンド: "Live sound",
  アパレル: "Apparel",
  ドリンク: "Drink",
  展示: "Exhibition",
  配置調整中: "Placement TBD",
};

function KindLabel({ kind, inverted = false }: { kind: string; inverted?: boolean }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-center text-xs font-bold leading-tight ${
        inverted ? "bg-black text-white" : "border border-black"
      }`}
    >
      <span className="block">{kind}</span>
      <span className={`mt-0.5 block font-mono text-[8px] uppercase tracking-[0.08em] ${inverted ? "text-white/65" : "text-black/45"}`}>
        {kindEnglish[kind]}
      </span>
    </span>
  );
}

function ZoneLabel({ zone, className }: { zone: string; className: string }) {
  const parts = zone.split(" / ");

  return (
    <span className={className} aria-label={`展示位置 ${zone}`}>
      {parts.map((part, index) => {
        const colorKey = part.split("-")[0];

        return (
          <span key={part}>
            {index > 0 && <span className="text-black/30"> / </span>}
            <span style={{ color: zoneColors[colorKey] }}>{part}</span>
          </span>
        );
      })}
    </span>
  );
}

export const metadata = createMetadata({
  title: "通過するもの 変容するもの",
  description: "12月19日・20日に開催する展示会「通過するもの 変容するもの」の案内、参加アーティストと作品の記録。",
  path: eventPath,
  image: "/images/events/passing-through-hero.jpg",
});

export default function PassingThroughEventPage() {
  return (
    <main className="overflow-hidden bg-white text-black">
      <section className="relative border-b border-black px-5 py-8 sm:px-8 lg:py-14">
        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <p className="font-mono text-xs uppercase tracking-[0.28em] sm:text-sm">
              Nichijo Base / Exhibition channel
            </p>
            <h1 className="mt-8 text-[clamp(3rem,5.4vw,4.5rem)] font-black leading-[1.02] tracking-[-0.075em]">
              <span className="block whitespace-nowrap">通過するもの</span>
              <span className="block whitespace-nowrap">変容するもの</span>
            </h1>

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

            <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <p className="text-sm font-semibold">¥1,500-（1 Drink 込）</p>
              <p className="text-xs text-black/60">※コーヒーはドリンクチケットに含まれません。</p>
            </div>

            <Link href="/paradox" className="mt-10 block border-t border-black pt-5 font-mono text-sm uppercase tracking-[0.14em] hover:text-[#ff2de2]">
              Presented by paradox@!!!%.com
            </Link>
          </div>

          <figure className="relative mx-auto w-full max-w-[48rem] border border-black bg-white p-2 sm:p-4">
            <Image
              src="/images/events/passing-through-hero.jpg"
              alt="展示会『通過するもの 変容するもの』のメインビジュアル"
              width={1600}
              height={1595}
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="h-auto w-full"
            />
            <figcaption className="border-t border-black px-2 py-3 font-mono text-xs uppercase tracking-[0.14em]">
              by が⭐︎ジェームズ
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="border-b border-black bg-[#ffe100] px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.55fr_1.45fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.28em]">Live timetable</p>
            <h2 className="mt-3 text-5xl font-black tracking-[-0.065em] sm:text-7xl">12/19</h2>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em]">1F / Live sound</p>
          </div>
          <div className="border-y-2 border-black">
            <Link href={`${eventPath}/artists/shimizu-kaisei`} className="grid grid-cols-[8rem_1fr] border-b-2 border-black py-5 text-xl transition hover:bg-white sm:grid-cols-[11rem_1fr] sm:text-3xl">
              <time className="font-mono font-bold">16:00–17:00</time>
              <strong>清水海星</strong>
            </Link>
            <div className="grid grid-cols-[8rem_1fr] border-b-2 border-black py-5 text-xl sm:grid-cols-[11rem_1fr] sm:text-3xl">
              <time className="font-mono font-bold">17:00–17:30</time>
              <strong>jachella</strong>
            </div>
            <Link href={`${eventPath}/artists/shitamachi-boyz`} className="grid grid-cols-[8rem_1fr] py-5 text-xl transition hover:bg-white sm:grid-cols-[11rem_1fr] sm:text-3xl">
              <time className="font-mono font-bold">17:30–18:00</time>
              <strong>下町boys</strong>
            </Link>
          </div>
        </div>
      </section>

      <section id="floor-guide" className="border-b border-black px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs uppercase tracking-[0.28em]">Floor guide</p>
          <h2 className="mt-3 text-4xl font-black tracking-[-0.06em] sm:text-5xl">会場の歩き方</h2>
          <p className="mt-4 text-sm text-black/55">図をタップすると大きく表示できます。</p>

          <div className="mt-7 grid grid-cols-2 border border-black">
            <article className="border-r border-black p-2 sm:p-5">
              <div>
                <p className="text-4xl font-black tracking-[-0.08em] text-[#00b7ff] sm:text-6xl">1F</p>
                <h3 className="mt-1 text-sm font-bold sm:text-xl">ライブスペース</h3>
                <p className="mt-2 hidden text-xs leading-5 text-black/55 md:block">
                  ライブペイント・ライブサウンド・アパレル・ドリンク
                </p>
              </div>
              <a href="/images/events/passing-through-1f-layout.jpg" target="_blank" rel="noreferrer">
                <figure className="mt-3 border border-black bg-white p-1 sm:mt-5 sm:p-2">
                  <Image
                    src="/images/events/passing-through-1f-layout.jpg"
                    alt="1Fライブスペースの展示レイアウト図"
                    width={999}
                    height={1094}
                    sizes="50vw"
                    className="h-auto w-full"
                  />
                  <figcaption className="border-t border-black px-1 py-2 font-mono text-[9px] uppercase tracking-[0.08em] sm:px-2 sm:text-xs sm:tracking-[0.14em]">
                    1F layout / 1—5 / tap to enlarge
                  </figcaption>
                </figure>
              </a>
            </article>

            <article className="p-2 sm:p-5">
              <div>
                <p className="text-4xl font-black tracking-[-0.08em] text-[#ff2de2] sm:text-6xl">2F</p>
                <h3 className="mt-1 text-sm font-bold sm:text-xl">展示スペース</h3>
                <p className="mt-2 hidden text-xs leading-5 text-black/55 md:block">
                  写真・オブジェクト・ペイント・スケッチ・ZINE
                </p>
              </div>
              <a href="/images/events/passing-through-2f-layout.jpg" target="_blank" rel="noreferrer">
                <figure className="mt-3 border border-black bg-white p-1 sm:mt-5 sm:p-2">
                  <Image
                    src="/images/events/passing-through-2f-layout.jpg"
                    alt="2F展示スペースの展示レイアウト図"
                    width={989}
                    height={1097}
                    sizes="50vw"
                    className="h-auto w-full"
                  />
                  <figcaption className="border-t border-black px-1 py-2 font-mono text-[9px] uppercase tracking-[0.08em] sm:px-2 sm:text-xs sm:tracking-[0.14em]">
                    2F layout / A—E / tap to enlarge
                  </figcaption>
                </figure>
              </a>
            </article>
          </div>
        </div>
      </section>

      <section id="artists" className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-5 border-b border-black pb-7">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.28em]">Artists / Works</p>
              <h2 className="mt-3 text-5xl font-black tracking-[-0.06em] sm:text-7xl">参加者と作品</h2>
            </div>
          </div>

          <div className="grid border-x border-black lg:grid-cols-[9rem_1fr]">
            <div className="border-b border-black bg-[#00b7ff] p-5 lg:border-b-0 lg:border-r">
              <p className="text-6xl font-black tracking-[-0.08em]">1F</p>
              <p className="mt-3 text-sm font-bold">LIVE SPACE</p>
            </div>
            <div className="grid gap-px bg-black sm:grid-cols-2 lg:grid-cols-3">
              {firstFloorArtists.map((artist) => {
                const card = (
                  <article className="h-full min-h-40 bg-white p-6 transition group-hover:bg-[#edfff9]">
                    <div className="flex items-center justify-between gap-4">
                      <ZoneLabel zone={artist.zone} className="text-3xl font-black" />
                      <KindLabel kind={artist.kind} />
                    </div>
                    <p className="mt-7 font-mono text-[10px] tracking-[0.14em] text-black/45">参加者：</p>
                    <h3 className="mt-1 text-2xl font-black">{artist.name}</h3>
                    {"nameEn" in artist && <p className="mt-1 font-mono text-xs text-black/45">{artist.nameEn}</p>}
                    <p className="mt-3 text-sm text-black/45">
                      {artist.href ? "プロフィールを見る →" : "プロフィール・作品ページ準備中"}
                    </p>
                  </article>
                );

                return artist.href ? (
                  <Link key={`${artist.zone}-${artist.name}`} href={artist.href} className="group block h-full">
                    {card}
                  </Link>
                ) : (
                  <div key={`${artist.zone}-${artist.name}`} className="h-full">{card}</div>
                );
              })}
              <div aria-hidden="true" className="hidden min-h-40 bg-white sm:block lg:hidden" />
              <div aria-hidden="true" className="hidden min-h-40 bg-white lg:block" />
              <div aria-hidden="true" className="hidden min-h-40 bg-white lg:block" />
            </div>
          </div>

          <div className="grid border-x border-t border-black lg:grid-cols-[9rem_1fr]">
            <div className="border-b border-black bg-[#ff2de2] p-5 lg:border-b-0 lg:border-r">
              <p className="text-6xl font-black tracking-[-0.08em]">2F</p>
              <p className="mt-3 text-sm font-bold">EXHIBITION</p>
            </div>
            <div className="grid gap-px bg-black sm:grid-cols-2 lg:grid-cols-3">
              {secondFloorArtists.map((artist) => {
                const card = (
                  <article className="h-full min-h-40 bg-white p-6 transition group-hover:bg-[#fff0fb]">
                  <div className="flex items-center justify-between gap-4">
                    <ZoneLabel zone={artist.zone} className="font-mono text-xl font-black" />
                    <KindLabel kind={artist.kind} inverted={!artist.fixed} />
                  </div>
                  <p className="mt-7 font-mono text-[10px] tracking-[0.14em] text-black/45">参加者：</p>
                  <h3 className="mt-1 text-2xl font-black">{artist.name}</h3>
                  {"nameEn" in artist && <p className="mt-1 font-mono text-xs text-black/45">{artist.nameEn}</p>}
                  <p className="mt-3 text-sm text-black/45">
                    作品・プロフィールを見る →
                  </p>
                </article>
                );

                return (
                  <Link key={`${artist.zone}-${artist.name}`} href={artist.href} className="group block h-full">
                    {card}
                  </Link>
                );
              })}
              <div aria-hidden="true" className="hidden min-h-40 bg-white sm:block" />
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
