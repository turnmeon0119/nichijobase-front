import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";

const pagePath = "/paradox";

export const metadata: Metadata = {
  ...createMetadata({
    title: "paradox@!!!%.com",
    description: "日常BASEにつながる、アパレルブランド兼クリエイティブチーム paradox@!!!%.com のアーカイブ。",
    path: pagePath,
    image: "/images/paradox/find-good-play-better-sweatshirt.png",
  }),
  icons: {
    icon: [{ url: "/images/paradox/paradox-favicon.gif", type: "image/gif" }],
  },
};

export default function ParadoxPage() {
  return (
    <main className="overflow-hidden bg-white text-black">
      <section className="grid min-h-[calc(100svh-8rem)] border-b border-black lg:grid-cols-[0.72fr_1.28fr]">
        <div className="flex flex-col justify-between bg-black px-5 py-8 text-white sm:px-10 sm:py-12 lg:px-14">
          <div>
            <p className="font-mono text-sm uppercase tracking-[0.22em]">Nichijo Base / Creative channel</p>
            <h1 className="mt-8 break-all text-[clamp(3.25rem,7vw,7rem)] font-black leading-[0.82] tracking-[-0.08em]">
              paradox@
              <br />
              !!!%.com
            </h1>
            <p className="mt-9 max-w-lg text-lg leading-8 text-white/70">
              アパレルブランド兼クリエイティブチーム。
              <br />
              衣服、出版、展示を通して表現をつないでいきます。
            </p>
          </div>

          <div className="mt-16 flex items-end justify-between gap-5 border-t border-white/35 pt-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/55">Apparel / Zine / Projects</p>
            <div className="relative size-24 shrink-0 overflow-hidden rounded-full bg-white sm:size-32">
              <Image
                src="/images/paradox/paradox-mark.png"
                alt="paradox@!!!%.comの手描きマーク"
                fill
                sizes="128px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="relative flex min-h-[54svh] items-center justify-center overflow-hidden bg-white lg:min-h-[75svh]">
          <p
            aria-label="P for paradox"
            className="select-none text-[clamp(13rem,39vw,38rem)] font-black leading-[0.72] tracking-[-0.14em] text-black"
          >
            P
          </p>
          <p className="absolute bottom-4 left-4 border border-black bg-white px-3 py-2 font-mono text-xs uppercase tracking-[0.14em] sm:bottom-8 sm:left-8">
            P / paradox@!!!%.com
          </p>
        </div>
      </section>

      <section className="border-b border-black px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-sm uppercase tracking-[0.24em]">Apparel archive</p>
          <div className="mt-5 grid border-y border-black py-6 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
            <h2 className="text-5xl font-black leading-none tracking-[-0.06em] sm:text-7xl">APPAREL<br />ARCHIVE</h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-black/60 lg:mt-0">
              paradox@!!!%.com のアパレルアーカイブ。異なるグラフィックとボディを、ひとつずつ記録していきます。
            </p>
          </div>

          <div className="mt-10 flex items-end justify-between border border-black px-4 py-4 sm:px-6">
            <h3 className="text-4xl font-black tracking-[-0.06em] sm:text-6xl">TOPS</h3>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-black/45">Sweatshirts</p>
          </div>
          <div className="grid gap-px border-x border-b border-black bg-black lg:grid-cols-3">
            <figure className="bg-[#f5f5f5] p-3 sm:p-5">
              <Image
                src="/images/paradox/find-good-play-better-sweatshirt.png"
                alt="FIND GOOD PLAY BETTERのグラフィックをプリントした黒いスウェット"
                width={2000}
                height={2000}
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="h-auto w-full"
              />
              <figcaption className="border-t border-black px-2 py-3 font-mono text-xs uppercase tracking-[0.14em]">
                Black / Find Good Play Better
              </figcaption>
            </figure>

            <figure className="bg-[#f7f5ef] p-3 sm:p-5">
              <Image
                src="/images/paradox/off-white-illustration-sweatshirt.png"
                alt="カラフルな手描きイラストをプリントしたオフホワイトのスウェット"
                width={2000}
                height={2000}
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="h-auto w-full"
              />
              <figcaption className="border-t border-black px-2 py-3 font-mono text-xs uppercase tracking-[0.14em]">
                Off-white / Illustration
              </figcaption>
            </figure>

            <figure className="bg-[#eef1f6] p-3 sm:p-5">
              <Image
                src="/images/paradox/loupe-navy-sweatshirt.png"
                alt="ルーペのグラフィックをプリントしたネイビーのスウェット"
                width={2000}
                height={2000}
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="h-auto w-full"
              />
              <figcaption className="border-t border-black px-2 py-3 font-mono text-xs uppercase tracking-[0.14em]">
                Navy / Loupe
              </figcaption>
            </figure>
          </div>

          <div className="mt-10 flex items-end justify-between border border-black px-4 py-4 sm:px-6">
            <h3 className="text-4xl font-black tracking-[-0.06em] sm:text-6xl">CAP</h3>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-black/45">Headwear</p>
          </div>
          <div className="grid gap-px border-x border-b border-black bg-black lg:grid-cols-2">
            <figure className="bg-[#f5f5f5] p-3 sm:p-6">
              <Image
                src="/images/paradox/paradox-beanie.png"
                alt="paradox@!!!%.comのグラフィックをプリントしたネイビーのビーニー"
                width={2000}
                height={2000}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-auto w-full"
              />
              <figcaption className="border-t border-black px-2 py-3 font-mono text-xs uppercase tracking-[0.14em]">
                Navy / Beanie
              </figcaption>
            </figure>

            <figure className="bg-[#f5f5f5] p-3 sm:p-6">
              <Image
                src="/images/paradox/paradox-cap.png"
                alt="白いグラフィックをプリントした黒いキャップ"
                width={2000}
                height={2000}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-auto w-full"
              />
              <figcaption className="border-t border-black px-2 py-3 font-mono text-xs uppercase tracking-[0.14em]">
                Black / Cap
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="grid border-b border-black lg:grid-cols-2">
        <div className="flex min-h-[36rem] items-center justify-center border-b border-black bg-[#f2f2f0] p-8 lg:border-b-0 lg:border-r lg:p-14">
          <figure className="w-full max-w-sm border border-black bg-white p-3 shadow-[14px_14px_0_#111]">
            <Image
              src="/images/paradox/zine-cover.png"
              alt="paradox@!!!%.com ZINEの表紙"
              width={596}
              height={842}
              sizes="(min-width: 1024px) 40vw, 80vw"
              className="h-auto w-full"
            />
          </figure>
        </div>
        <div className="flex flex-col justify-between px-5 py-12 sm:px-10 sm:py-16 lg:px-14">
          <div>
            <p className="font-mono text-sm uppercase tracking-[0.24em]">Publishing archive</p>
            <h2 className="mt-6 text-6xl font-black leading-none tracking-[-0.07em] sm:text-8xl">ZINE</h2>
            <p className="mt-8 max-w-xl text-lg leading-9 text-black/65">
              48ページのZINE。衣服だけでは収まらない言葉やイメージも、paradox@!!!%.comの活動として記録していきます。
            </p>
          </div>
          <p className="mt-16 border-t border-black pt-5 font-mono text-xs uppercase tracking-[0.16em] text-black/50">
            Digital edition / Preparing a mobile-friendly version
          </p>
        </div>
      </section>

      <section className="bg-[#ff2de2] px-5 py-16 sm:px-8 sm:py-24">
        <Link
          href="/events/passing-through"
          className="group mx-auto grid max-w-7xl border border-black bg-white transition hover:-translate-y-1 hover:shadow-[12px_12px_0_#00efd1] lg:grid-cols-[1fr_auto]"
        >
          <div className="p-7 sm:p-12">
            <p className="font-mono text-sm uppercase tracking-[0.22em]">Produced project / Exhibition</p>
            <h2 className="mt-6 text-4xl font-black leading-tight tracking-[-0.06em] sm:text-6xl">
              通過するもの
              <br />
              変容するもの
            </h2>
            <p className="mt-7 text-base font-semibold group-hover:text-[#d900bc]">展示会ページを見る</p>
          </div>
          <div className="flex min-w-40 items-end justify-end border-t border-black bg-black p-7 text-white lg:border-l lg:border-t-0 sm:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.16em]">Presented by<br />paradox@!!!%.com</p>
          </div>
        </Link>
      </section>
    </main>
  );
}
