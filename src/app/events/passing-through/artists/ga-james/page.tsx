import Link from "next/link";
import { createMetadata } from "@/lib/metadata";

const eventPath = "/events/passing-through";
const artistPath = `${eventPath}/artists/ga-james`;

export const metadata = createMetadata({
  title: "が⭐︎ジェームズ｜通過するもの 変容するもの",
  description:
    "タブレット純、スケボー、絵。混乱を抱えながら『あの感じ』に挑み続ける、が⭐︎ジェームズのプロフィール。",
  path: artistPath,
  image: "/images/events/passing-through-hero.jpg",
});

export default function GaJamesArtistPage() {
  return (
    <main className="overflow-hidden bg-[#f7eee4] text-[#121212]">
      <header className="border-b-2 border-black px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <Link href={eventPath} className="font-bold transition hover:text-[#f0441f]">
            ← 展示会トップへ
          </Link>
          <p className="font-mono text-xs uppercase tracking-[0.22em]">Artist profile / 2F C / D</p>
        </div>
      </header>

      <section className="relative border-b-2 border-black px-5 py-14 sm:px-8 sm:py-24">
        <div className="pointer-events-none absolute -right-28 top-12 size-80 rotate-12 rounded-[45%] bg-[#f0441f] sm:size-[30rem]" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-32 right-16 h-56 w-12 -rotate-[58deg] bg-[#0877d9]" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl">
          <div className="flex flex-wrap gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em]">
            <span className="rounded-full bg-[#f0d900] px-4 py-2">2F / C / D</span>
            <span className="rounded-full bg-black px-4 py-2 text-white">Painting / Exhibition</span>
          </div>
          <p className="mt-16 font-mono text-xs uppercase tracking-[0.28em]">Artist</p>
          <h1 className="mt-4 max-w-5xl break-words text-[clamp(3.5rem,11vw,9rem)] font-black leading-[0.88] tracking-[-0.08em]">
            が⭐︎ジェームズ
          </h1>
          <p className="mt-7 font-mono text-sm uppercase tracking-[0.3em]">Ga⭐︎james</p>
          <p className="mt-16 max-w-3xl text-2xl font-black leading-tight tracking-[-0.04em] sm:text-4xl sm:leading-[1.08]">
            混乱こそ、
            <br />
            面白くていいじゃないか！
          </p>
        </div>
      </section>

      <section className="border-b-2 border-black bg-white px-5 py-14 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-4xl">
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#f0441f]">Biography / Japanese</p>
          <article className="mt-8 text-lg leading-9 sm:text-xl sm:leading-10">
            <p className="text-3xl font-black tracking-[-0.04em] sm:text-5xl">1998年生まれ。東京都中野区出身。</p>
            <p className="mt-10">
              18歳の時、実家の近所に住んでいた芸人&amp;歌手のタブレット純さんを見た途端、これだ！と思い、あの感じを別の形で表現しよう！と興奮する。そして、とりあえず絵を描き始める。
            </p>
            <p className="mt-8">
              しかし、タブレット純さんを見て感じた「あの感じ」がなかなか掴めず、まずは体に染み込ませようと考えた。ムード歌謡のEPを集め、歌詞を覚えて、カラオケでもムード歌謡を恥ずかしながら歌ってみたりした。もちろん引かれた。
            </p>
            <p className="mt-8">
              バイトも中野の老舗喫茶店で働き、生活が変わった。しかし、途中でスケボーにハマり、hiphopも聴き、喫茶店でも坊主頭に太めのdickiesスタイルで働く。タブレット純・スケボー・絵が頭の中でごっちゃになり、混乱していた。
            </p>
            <div className="my-12 border-y-2 border-black py-8 text-2xl font-black leading-tight tracking-[-0.03em] sm:text-4xl">
              混乱こそ面白くていいじゃないか！
            </div>
            <p>
              そんな中、2024年にライブペイントユニット「ザンラッキーズ」を結成。ザンラッキーズでの活動を通して、そう感じた。混乱し続け、歳を重ねた自分やザンラッキーズでの表現は、きっと面白い。
            </p>
            <p className="mt-8 font-bold">
              「あの感じ」にも挑み続けている。ちなみに今はインド雑貨屋で働いている。
            </p>
          </article>
        </div>
      </section>

      <section lang="en" className="border-b-2 border-black bg-[#121212] px-5 py-14 text-white sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.62fr_1.38fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#f0d900]">Biography / English</p>
            <h2 className="mt-5 text-5xl font-black leading-[0.9] tracking-[-0.06em] sm:text-7xl">
              Confusion
              <br />
              is the fun.
            </h2>
          </div>
          <article className="text-base leading-8 text-white/70 sm:text-lg sm:leading-9">
            <p className="font-bold text-white">Born in 1998 in Nakano, Tokyo.</p>
            <p className="mt-7">
              At eighteen, the moment he saw comedian and singer Tablet Jun—who lived near his family home—he
              thought, “That’s it!” Excited by the idea of expressing that particular feeling in another form, he
              began, for the time being, to draw.
            </p>
            <p className="mt-7">
              But the feeling he found in Tablet Jun was difficult to grasp. He decided first to let it soak into
              his body: collecting mood-kayō EPs, memorizing the lyrics, and shyly singing the songs at karaoke.
              People were, of course, taken aback. Working at a long-established coffee shop in Nakano changed his
              daily life as well.
            </p>
            <p className="mt-7">
              Then he became absorbed in skateboarding and hip-hop, working at the coffee shop with a shaved head
              and loose Dickies. Tablet Jun, skateboarding, and painting became tangled together in his mind. He
              was confused.
            </p>
            <p className="mt-7">
              In 2024, amid that confusion, he formed the live-painting unit Zanluckys. Through its activities he
              came to feel that confusion itself could be interesting. A self that keeps changing and growing
              older—and the expression developed with Zanluckys—will surely remain interesting.
            </p>
            <p className="mt-7 font-bold text-white">
              He continues to pursue “that feeling.” These days, he works at an Indian-goods shop.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-[#f7eee4] px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs uppercase tracking-[0.24em]">Continue exploring</p>
          <div className="mt-6 grid border-2 border-black sm:grid-cols-3">
            <Link href={eventPath} className="flex min-h-32 items-end border-b-2 border-black p-6 text-xl font-black transition hover:bg-[#f0d900] sm:border-b-0 sm:border-r-2">展示会トップ</Link>
            <Link href={`${eventPath}#floor-guide`} className="flex min-h-32 items-end border-b-2 border-black p-6 text-xl font-black transition hover:bg-[#0877d9] hover:text-white sm:border-b-0 sm:border-r-2">1F / 2F案内</Link>
            <Link href={`${eventPath}#artists`} className="flex min-h-32 items-end p-6 text-xl font-black transition hover:bg-[#f0441f] hover:text-white">参加アーティスト一覧</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
