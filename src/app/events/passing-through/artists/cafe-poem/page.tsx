import Link from "next/link";
import { createMetadata } from "@/lib/metadata";

const eventPath = "/events/passing-through";
const artistPath = `${eventPath}/artists/cafe-poem`;

export const metadata = createMetadata({
  title: "カフェ“ポエム”｜通過するもの 変容するもの",
  description:
    "詩を起点に表現を続ける星乃祐月によるカフェ“ポエム”と、ブレンド珈琲「初恋」のプロフィール。",
  path: artistPath,
  image: "/images/events/passing-through-hero.jpg",
});

export default function CafePoemArtistPage() {
  return (
    <main className="bg-[#f4ede1] text-[#211913]">
      <header className="border-b border-[#211913] px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <Link href={eventPath} className="font-bold transition hover:text-[#9a3d23]">
            ← 展示会トップへ
          </Link>
          <p className="font-mono text-xs uppercase tracking-[0.22em]">Artist profile / 1F ⑤</p>
        </div>
      </header>

      <section className="border-b border-[#211913] px-5 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em]">
            <span className="rounded-full border border-[#211913] px-4 py-2">1F / ⑤</span>
            <span className="rounded-full bg-[#211913] px-4 py-2 text-[#f4ede1]">Coffee / Poetry</span>
          </div>
          <p className="mt-12 font-mono text-xs uppercase tracking-[0.28em]">Cafe &amp; artist profile</p>
          <h1 className="mt-4 text-[clamp(3rem,10vw,8rem)] font-black leading-[0.9] tracking-[-0.075em]">
            カフェ“ポエム”
          </h1>
          <p className="mt-7 text-xl font-bold sm:text-3xl">星乃 祐月（ホシノ ユヅキ）</p>
        </div>
      </section>

      <section className="border-b border-[#211913] px-5 py-14 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.26em]">Profile / Japanese</p>
            <p className="mt-5 text-4xl font-black leading-tight tracking-[-0.04em] sm:text-5xl">
              詩から始まり、
              <br />
              珈琲へ。
            </p>
          </div>

          <div className="text-lg leading-9 sm:text-xl sm:leading-10">
            <p>カフェ“ポエム”店主の星乃 祐月（ホシノ ユヅキ）です。</p>
            <p className="mt-7">
              アーティストとしてのメインは、「詩」です。ここから始まり、僕のすべての表現に通じています。そのひとつが「珈琲」です。
            </p>
            <p className="mt-7">
              僕と創作の関係は、まさに通過と変容に掛かっています。僕は事実からしか表現ができません。その事実は僕の目の前で起きて、僕の中を通過し変容して出力され、受け手を通過し変容して、双方に記録される。それが僕の表現です。
            </p>
            <p className="mt-7">珈琲も同じですね。</p>
            <p className="mt-7">
              僕のブレンドは、僕が淹れることで豆から液体になり、コップを介してお客様にお渡しします。お客さまの鼻や口を通過して、やがて身体の中で変容していく。もしかしたら精神的にも作用してくるかもしれません。
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#211913] bg-[#211913] px-5 py-16 text-[#f4ede1] sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#d6a67b]">Original blend</p>
            <h2 className="mt-4 text-[clamp(4rem,11vw,8rem)] font-black leading-none tracking-[-0.08em]">初恋</h2>
          </div>

          <div className="text-lg leading-9 text-[#f4ede1]/80 sm:text-xl sm:leading-10">
            <p className="font-bold text-[#f4ede1]">ブレンドの名前は「初恋」。</p>
            <div className="my-10 border-y border-[#f4ede1]/30 py-9 text-2xl font-bold leading-relaxed text-[#f4ede1] sm:text-3xl">
              <p>淹れた瞬間から、何かを思い出せそうな薫り。</p>
              <p>一度口に含めば、色も温度も蘇って、</p>
              <p>現実に戻っても薄れない、甘酸っぱい余韻。</p>
            </div>
            <p>
              一杯の珈琲を飲む時間は、徐（おもむ）ろに過去と現在を行き来してしまう。つまり、いまは過去の上にある。それに気づいたとき、あなたは、自分の大切な誰かや何かを想わずにはいられなくなるのです。
            </p>
            <p className="mt-7">そんな言葉の魔法を、このブレンドには掛けています。</p>
            <p className="mt-7">もちろん、現実の薫りにも味にも、抜かりありません。</p>
          </div>
        </div>
      </section>

      <section lang="en" className="border-b border-[#211913] px-5 py-14 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.26em]">English</p>
            <h2 className="mt-4 text-5xl font-black tracking-[-0.06em]">First Love</h2>
          </div>

          <div className="text-base leading-8 text-[#211913]/65 sm:text-lg sm:leading-9">
            <p>My name is Yuzuki Hoshino, owner of Café “Poem.”</p>
            <p className="mt-6">
              My primary medium as an artist is poetry. Everything begins there, and it runs through every form
              of expression I create. Coffee is one of them.
            </p>
            <p className="mt-6">
              My relationship with creation is deeply tied to passage and transformation. I can only express
              what grows from fact. A fact occurs before my eyes, passes through me, is transformed and expressed;
              it then passes through the recipient, transforms again, and is recorded in both of us. That is my
              expression.
            </p>
            <p className="mt-6">Coffee is the same.</p>
            <p className="mt-6">
              When I brew my blend, the beans are transformed into liquid and passed to the customer through a
              cup. It passes through the nose and mouth, then gradually transforms within the body. Perhaps it may
              affect the mind as well.
            </p>
            <p className="mt-6 font-bold text-[#211913]">The blend is called “First Love.”</p>
            <div className="my-8 border-y border-[#211913]/20 py-7 text-xl font-semibold leading-9 text-[#211913]">
              <p>From the moment it is brewed, its aroma feels as though it might bring something back.</p>
              <p>One sip revives its color and temperature,</p>
              <p>leaving a sweet-and-tart aftertaste that lingers even after you return to the present.</p>
            </div>
            <p>
              Time spent drinking a cup of coffee quietly carries us between past and present. In other words, the
              present rests upon the past. When you realize this, you cannot help but think of someone or something
              precious to you.
            </p>
            <p className="mt-6">I have cast that magic of words into this blend.</p>
            <p className="mt-6">And of course, no detail has been overlooked in its actual aroma or flavor.</p>
          </div>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs uppercase tracking-[0.24em]">Continue exploring</p>
          <div className="mt-6 grid border border-[#211913] sm:grid-cols-3">
            <Link
              href={eventPath}
              className="group flex min-h-32 items-end justify-between border-b border-[#211913] p-6 text-xl font-black transition hover:bg-[#d6a67b] sm:border-b-0 sm:border-r"
            >
              展示会トップ
              <span className="transition group-hover:translate-x-1">→</span>
            </Link>
            <Link
              href={`${eventPath}#floor-guide`}
              className="group flex min-h-32 items-end justify-between border-b border-[#211913] p-6 text-xl font-black transition hover:bg-[#d6a67b] sm:border-b-0 sm:border-r"
            >
              1F / 2F案内
              <span className="transition group-hover:translate-x-1">→</span>
            </Link>
            <Link
              href={`${eventPath}#artists`}
              className="group flex min-h-32 items-end justify-between p-6 text-xl font-black transition hover:bg-[#d6a67b]"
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
