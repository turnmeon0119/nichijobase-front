import Link from "next/link";
import { createMetadata } from "@/lib/metadata";

const eventPath = "/events/passing-through";
const artistPath = `${eventPath}/artists/jumpei`;

export const metadata = createMetadata({
  title: "順平｜Molting 脱皮 / Log rotation｜通過するもの 変容するもの",
  description:
    "日々の変化と記録の循環を見つめる、順平の作品「Molting 脱皮」と「Log rotation」。",
  path: artistPath,
  image: "/images/events/passing-through-hero.jpg",
});

export default function JumpeiArtistPage() {
  return (
    <main className="bg-white text-black">
      <header className="border-b border-black px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <Link href={eventPath} className="font-bold transition hover:text-[#f0441f]">
            ← 展示会トップへ
          </Link>
          <p className="font-mono text-xs uppercase tracking-[0.22em]">Artist / work profile / 1F + 2F</p>
        </div>
      </header>

      <section className="border-b border-black bg-[#f4f1e9] px-5 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em]">
            <span className="rounded-full bg-[#f0441f] px-4 py-2 text-white">1F / 1</span>
            <span className="rounded-full bg-[#63a83b] px-4 py-2 text-white">2F / D–E</span>
            <span className="rounded-full border border-black px-4 py-2">Movie / Exhibition</span>
          </div>
          <p className="mt-14 font-mono text-xs uppercase tracking-[0.26em] text-black/45">Artist</p>
          <h1 className="mt-3 text-[clamp(4rem,12vw,9rem)] font-black leading-[0.88] tracking-[-0.08em]">
            順平
          </h1>
          <p className="mt-5 font-mono text-sm uppercase tracking-[0.28em] text-black/50">Jumpei</p>
          <div className="mt-14 grid border-y border-black sm:grid-cols-2">
            <a href="#log-rotation" className="group p-6 transition hover:bg-[#f0441f] hover:text-white sm:border-r sm:border-black">
              <span className="font-mono text-xs uppercase tracking-[0.22em]">1F / Work 01</span>
              <strong className="mt-3 block text-2xl tracking-[-0.04em] sm:text-3xl">Log rotation</strong>
            </a>
            <a href="#molting" className="group border-t border-black p-6 transition hover:bg-[#63a83b] hover:text-white sm:border-t-0">
              <span className="font-mono text-xs uppercase tracking-[0.22em]">2F / Work 02</span>
              <strong className="mt-3 block text-2xl tracking-[-0.04em] sm:text-3xl">Molting / 脱皮</strong>
            </a>
          </div>
        </div>
      </section>

      <section id="log-rotation" className="scroll-mt-20 border-b border-black px-5 py-14 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#f0441f] px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-white">
              1F / 1
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-black/45">Movie</span>
          </div>
          <h2 className="mt-7 border-b border-black pb-8 font-black leading-[0.9] tracking-[-0.065em]">
            <span className="block text-[clamp(3.25rem,9vw,7.5rem)]">Log rotation</span>
            <span className="mt-4 block text-3xl tracking-[-0.04em] sm:text-5xl">ログローテーション</span>
          </h2>

          <div className="mt-12 grid gap-14 lg:grid-cols-2">
            <article className="text-lg leading-9 sm:text-xl sm:leading-10">
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#f0441f]">Statement / Japanese</p>
              <p className="mt-7 font-bold">
                一定の期間やファイルサイズに達したログファイルを切り替え・圧縮・削除し、ログの肥大化やディスク容量不足を防ぐ仕組みのことを言う。
              </p>
              <p className="mt-8">
                日常のワンシーンを切り抜くことは、カメラを向けない限り抜粋することは無い。一旦はそれの意味の有無は関係なく、とりあえずは忘れていく生き物だ。
              </p>
              <p className="mt-8">
                日常の中で何が通過して、変容していくのだろうか。
              </p>
              <div className="mt-12 border-y border-black py-8 font-mono text-xl leading-9 sm:text-2xl">
                <p>It’s just floating passing no meaning</p>
                <p>Sometimes it seems it has but no meaning</p>
              </div>
            </article>

            <article lang="en" className="border-t border-black pt-8 text-base leading-8 text-black/65 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0 sm:text-lg sm:leading-9">
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-black/45">Statement / English</p>
              <p className="mt-7 font-bold text-black">
                Log rotation is a system that switches, compresses, or deletes log files after a set period or
                once they reach a certain size, preventing logs from growing indefinitely and exhausting disk
                space.
              </p>
              <p className="mt-7">
                A scene from everyday life is never excerpted unless a camera is pointed at it. Whether or not it
                carries meaning is beside the point; for the moment, we are creatures that keep forgetting.
              </p>
              <p className="mt-7">
                Within the everyday, what passes through us—and what is transformed?
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="molting" className="scroll-mt-20 border-b border-black bg-[#111] px-5 py-14 text-white sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#63a83b] px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-white">
              2F / D–E
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-white/45">Exhibition</span>
          </div>
          <h2 className="mt-7 border-b border-white/35 pb-8 font-black leading-[0.9] tracking-[-0.065em]">
            <span className="block text-[clamp(3.25rem,9vw,7.5rem)]">Molting</span>
            <span className="mt-4 block text-3xl tracking-[-0.04em] sm:text-5xl">脱皮</span>
          </h2>

          <div className="mt-12 grid gap-14 lg:grid-cols-2">
            <article className="text-lg leading-9 sm:text-xl sm:leading-10">
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#9ecf74]">Statement / Japanese</p>
              <p className="mt-7 text-3xl font-black tracking-[-0.05em] sm:text-5xl">スーハー</p>
              <p className="mt-9">
                息を吸って吐く、毎日、寝て起きる、<br />
                書いて消す、人と話す、笑って、泣く、怒り、<br />
                新しい服を纏う、物が無くなる、雨に打たれる。<br />
                何かを捨てる、気分が変わる。<br />
                新しい場所にいく、晴れた丘で海を眺める。
              </p>
              <p className="mt-8">いつもと違う注文をする。</p>
              <p className="mt-8">
                風呂に入る、水を飲む、トイレへ行く。<br />
                本を読む、歌を歌う、違う自分を見る。
              </p>
              <p className="mt-8">
                それは細胞が生まれ変わるのと同様に、<br />
                原体験一つでその人の規模感は変わる。
              </p>
              <p className="mt-8 font-bold">
                この絵を描くときに<br />
                喉の奥を鏡で見たけど、<br />
                そこには誰もいなかった。<br />
                いつも自分が一番自分と近い。
              </p>
            </article>

            <article lang="en" className="border-t border-white/35 pt-8 text-base leading-8 text-white/65 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0 sm:text-lg sm:leading-9">
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-white/45">Statement / English</p>
              <p className="mt-7 text-3xl font-black text-white sm:text-5xl">Breathe in. Breathe out.</p>
              <p className="mt-9">
                Breathing in and out. Sleeping and waking, every day. Writing and erasing. Talking with someone.
                Laughing, crying, getting angry. Putting on new clothes. Losing things. Getting caught in the
                rain. Letting something go. A change of mood. Going somewhere new. Looking out at the sea from a
                sunlit hill.
              </p>
              <p className="mt-7">Ordering something different from usual.</p>
              <p className="mt-7">
                Taking a bath. Drinking water. Going to the bathroom. Reading a book. Singing a song. Seeing a
                different self.
              </p>
              <p className="mt-7">
                Just as cells are renewed, a single formative experience can change the scale of a person’s world.
              </p>
              <p className="mt-7 font-bold text-white">
                While making this painting, I looked into the back of my throat in a mirror. No one was there. I
                am always the one closest to myself.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f1e9] px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs uppercase tracking-[0.24em]">Continue exploring</p>
          <div className="mt-6 grid border border-black sm:grid-cols-3">
            <Link href={eventPath} className="flex min-h-32 items-end border-b border-black p-6 text-xl font-black transition hover:bg-[#f0441f] sm:border-b-0 sm:border-r">
              展示会トップ
            </Link>
            <Link href={`${eventPath}#floor-guide`} className="flex min-h-32 items-end border-b border-black p-6 text-xl font-black transition hover:bg-[#63a83b] sm:border-b-0 sm:border-r">
              1F / 2F案内
            </Link>
            <Link href={`${eventPath}#artists`} className="flex min-h-32 items-end p-6 text-xl font-black transition hover:bg-[#eeff00]">
              参加アーティスト一覧
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
