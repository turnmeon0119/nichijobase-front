import Link from "next/link";
import { createMetadata } from "@/lib/metadata";

const eventPath = "/events/passing-through";
const artistPath = `${eventPath}/artists/air`;

export const metadata = createMetadata({
  title: "Air｜Toothbrush Dinosaur — Unearthing a Fabrication｜通過するもの 変容するもの",
  description:
    "「出土と5W1H」をキーワードに、終わりを迎えた建築から出土するものを手がかりとして時間のチャプターを額装するAirの作品「Toothbrush Dinosaur — Unearthing a Fabrication（捏造の出土）」。",
  path: artistPath,
  image: "/images/events/passing-through-hero.jpg",
});

export default function AirArtistPage() {
  return (
    <main className="bg-[#e8e8e3] text-black">
      <header className="border-b border-black px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <Link href={eventPath} className="font-bold transition hover:text-[#f000cc]">
            ← 展示会トップへ
          </Link>
          <p className="font-mono text-xs uppercase tracking-[0.22em]">Artist / work profile / 2F B</p>
        </div>
      </header>

      <section className="border-b border-black px-5 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em]">
            <span className="rounded-full border border-black px-4 py-2">2F / B</span>
            <span className="rounded-full bg-black px-4 py-2 text-white">Installation</span>
          </div>
          <div className="mt-12 border-y border-black py-7">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-black/45">Artist</p>
              <p className="mt-2 text-3xl font-black">Air</p>
            </div>
          </div>
          <h1 className="mt-4 font-black leading-[0.9] tracking-[-0.07em]">
            <span className="block font-mono text-xs uppercase tracking-[0.24em] text-black/45">Works</span>
            <span className="mt-5 block text-[clamp(3rem,8vw,7rem)]">Toothbrush Dinosaur</span>
            <span className="mt-5 block text-[clamp(2.25rem,5vw,4.75rem)] leading-[0.95]">
              Unearthing a Fabrication
            </span>
            <span className="mt-4 block text-xl tracking-[-0.03em] sm:text-3xl">（捏造の出土）</span>
          </h1>
        </div>
      </section>

      <section className="border-b border-black px-5 py-14 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.65fr_1.35fr]">
          <aside>
            <p className="font-mono text-xs uppercase tracking-[0.26em]">Statement / Japanese</p>
            <div className="mt-6 grid grid-cols-2 gap-px border border-black bg-black font-mono text-xs uppercase">
              {[
                ["When", "いつ"],
                ["Where", "どこで"],
                ["Who", "誰が"],
                ["What", "何を"],
                ["Why", "なぜ"],
                ["How", "どのように"],
              ].map(([en, ja]) => (
                <div key={en} className="bg-[#e8e8e3] p-4">
                  <strong className="block text-lg">{en}</strong>
                  <span className="mt-1 block text-black/45">{ja}</span>
                </div>
              ))}
            </div>
          </aside>

          <article className="text-lg leading-9 sm:text-xl sm:leading-10">
            <div className="mb-10 border-b border-black pb-7">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-black/45">Keyword</p>
              <h2 className="mt-2 text-4xl font-black tracking-[-0.04em] sm:text-5xl">出土と5W1H</h2>
            </div>
            <p>
              恐竜の化石が出土すると、ひとつの骨から、何千万年も前の地球の姿が見えてくる。同窓会でタイムカプセルを開けると、一枚の写真から、かつての教室や友人の顔が浮かぶ。時間のスケールは違っても、ひとつの物を手がかりに、それがあった頃の世界が広がっていく。
            </p>
            <p className="mt-8">
              終わりを迎えた建築の内部から、タバコの空き箱などが出土する。誰かが意図して納めたものもあれば、工事の途中で不意に入り込んだものもある。誰も見向きしないような空き箱ひとつから、壁が閉じられる前に誰かが一服した時間や、当時の街の風景が浮かぶ。我々が発見したのは、建築の表層から内部へと視線を移すことで、かつてその外にあった世界が広がっていくということだ。内と外が、ネガとポジのように反転する。
            </p>
            <p className="mt-8">
              我々は、すでに終わりを迎えたものを始まりに選び、いまに終わりをつくる。その二点で時間を切り取り、一本のフィルムにする。そこに「いつ、どこで、誰が、何を、なぜ、どのように」という5W1Hの額縁を当てはめ、ひとつの場面を額装することで、チャプターをつくる。同じフィルムからでも、5W1Hの答えを変えれば、いくつものチャプターを捏造できる。
            </p>
            <p className="mt-8">
              コンクリートに埋め込んだ5W1Hを掘り起こすと、異なる時代のものが同じ場面に居合わせるという、時間の「バグ」が出土する。我々が発掘したのは、《ティースブラシダイナソー》という現象そのものだ。
            </p>
            <p className="mt-8">
              今回展示するのは、5W1Hによって額装されたチャプターである。その傍らに、恐竜と歯ブラシが対面する歯ブラシ立てを置く。恐竜と歯ブラシの組み合わせは、この現象がどんなものを生みうるかを、手に取れる形で示した一例だ。
            </p>
          </article>
        </div>
      </section>

      <section lang="en" className="border-b border-black bg-black px-5 py-14 text-white sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.65fr_1.35fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-white/45">Keyword / English</p>
            <h2 className="mt-4 text-5xl font-black leading-none tracking-[-0.06em]">
              Excavation
              <br />
              and 5W1H
            </h2>
          </div>

          <article className="text-base leading-8 text-white/65 sm:text-lg sm:leading-9">
            <p>
              When a dinosaur fossil is excavated, a single bone can reveal the Earth as it was tens of millions
              of years ago. When a time capsule is opened at a school reunion, one photograph can bring back a
              former classroom and the faces of old friends. The scales of time may differ, but a single object can
              open up the world that once surrounded it.
            </p>
            <p className="mt-7">
              Empty cigarette packs and other objects emerge from inside architecture that has reached its end.
              Some were placed there deliberately; others slipped in unexpectedly during construction. Even a
              discarded pack can evoke the moment someone took a smoke before the wall was sealed, or the streets
              of that time. We discovered that shifting our gaze from a building&apos;s surface to its interior can
              reveal a world that once existed outside it. Inside and outside reverse like negative and positive.
            </p>
            <p className="mt-7">
              We choose something that has already ended as our beginning, then create an ending in the present.
              We cut time at those two points and turn it into a single strip of film. By applying the frame of
              5W1H—when, where, who, what, why, and how—and framing one scene, we make a chapter. Even from the same
              film, changing the answers to 5W1H allows us to fabricate many different chapters.
            </p>
            <p className="mt-7">
              When the 5W1H embedded in concrete is unearthed, a “bug” in time appears: objects from different eras
              occupy the same scene. What we have excavated is the phenomenon we call “Toothbrush Dinosaur.”
            </p>
            <p className="mt-7">
              This exhibition presents a chapter framed through 5W1H. Beside it stands a toothbrush holder in
              which a dinosaur and a toothbrush face one another. The pairing of dinosaur and toothbrush is one
              tangible example of what this phenomenon can produce.
            </p>
          </article>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs uppercase tracking-[0.24em]">Continue exploring</p>
          <div className="mt-6 grid border border-black sm:grid-cols-3">
            <Link
              href={eventPath}
              className="group flex min-h-32 items-end justify-between border-b border-black p-6 text-xl font-black transition hover:bg-[#ff2de2] sm:border-b-0 sm:border-r"
            >
              展示会トップ
              <span className="transition group-hover:translate-x-1">→</span>
            </Link>
            <Link
              href={`${eventPath}#floor-guide`}
              className="group flex min-h-32 items-end justify-between border-b border-black p-6 text-xl font-black transition hover:bg-[#00efd1] sm:border-b-0 sm:border-r"
            >
              1F / 2F案内
              <span className="transition group-hover:translate-x-1">→</span>
            </Link>
            <Link
              href={`${eventPath}#artists`}
              className="group flex min-h-32 items-end justify-between p-6 text-xl font-black transition hover:bg-[#b8ff00]"
            >
              参加アーティスト一覧
              <span className="transition group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
