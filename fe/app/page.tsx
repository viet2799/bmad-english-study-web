import Link from "next/link";
import { HomeStats } from "@/components/home-stats";
import { Reveal } from "@/components/reveal";
import { gameCards, topics } from "@/data/vocab";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(191,219,254,0.9),_transparent_34%),radial-gradient(circle_at_top_right,_rgba(254,249,195,0.85),_transparent_36%),linear-gradient(180deg,_#edf9ff_0%,_#fff9d6_100%)] text-slate-800">
      <div className="doodle-orb left-[6%] top-[8rem] h-16 w-16 bg-pink-200/50" />
      <div
        className="doodle-orb right-[8%] top-[13rem] h-24 w-24 bg-amber-200/50"
        style={{ animationDelay: "1.2s" }}
      />
      <div
        className="doodle-orb left-[12%] top-[34rem] h-10 w-10 bg-sky-200/60"
        style={{ animationDelay: "2.1s" }}
      />
      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <section className="pt-10 text-center">
          <Reveal className="mx-auto max-w-3xl">
            <p className="hero-title motion-pop font-display text-[clamp(3rem,8vw,6rem)] leading-none tracking-tight text-transparent bg-gradient-to-r from-sky-500 via-violet-600 to-pink-500 bg-clip-text">
              VocabQuest
            </p>
            <p
              className="hero-subtitle motion-rise mt-3 font-display text-[clamp(1.4rem,3vw,2.4rem)] leading-tight text-slate-800"
              style={{ animationDelay: "0.15s" }}
            >
              Learn English words through fun games! 🎮
            </p>
          </Reveal>

          <HomeStats />
        </section>

        <section className="mt-16">
          <Reveal className="flex items-end justify-between gap-4" delay={80}>
            <div>
              <p className="text-sm font-extrabold uppercase tracking-[0.3em] text-slate-500">
                Arcade
              </p>
              <h2 className="font-display text-5xl leading-none">Choose a Game</h2>
            </div>
            <div className="hidden rounded-full bg-white/70 px-4 py-2 text-sm font-extrabold text-slate-600 shadow-md sm:block">
              Tap any card to start
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
            {gameCards.map((game, index) => (
              <Reveal key={game.id} delay={index * 90}>
                <Link
                  href={`/game/${game.id}?category=all`}
                  className="game-card hover-lift group block rounded-[2rem] bg-white/90 px-4 py-7 text-center shadow-[0_12px_0_rgba(226,232,240,0.9),0_22px_45px_rgba(15,23,42,0.08)]"
                >
                  <div className="game-card-icon motion-float text-5xl">{game.icon}</div>
                  <div
                    className={`mt-4 bg-gradient-to-r ${game.accent} bg-clip-text font-display text-3xl text-transparent`}
                  >
                    {game.title}
                  </div>
                  <p className="mt-2 text-sm font-bold text-slate-500">{game.blurb}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mt-18">
          <Reveal className="flex items-end justify-between gap-4" delay={100}>
            <div>
              <p className="text-sm font-extrabold uppercase tracking-[0.3em] text-amber-500">
                Topics
              </p>
              <h2 className="font-display text-5xl leading-none">Choose a Topic</h2>
            </div>
            <p className="hidden max-w-xs text-right text-sm font-bold text-slate-600 md:block">
              All six topics are routable and each one can launch every game.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {topics.map((topic, index) => {
              const card = (
                <article
                  className={`topic-card hover-lift motion-pop rounded-[2.25rem] border-[3px] ${topic.border} bg-gradient-to-b ${topic.cardTone} p-5 ${topic.glow}`}
                  style={{ animationDelay: `${0.16 * index + 0.42}s` }}
                >
                  <div className="rounded-[1.8rem] bg-white/55 p-6 text-center backdrop-blur-sm">
                    <div className="topic-card-icon motion-wobble text-7xl">
                      {topic.icon}
                    </div>
                    <h3 className="mt-4 font-display text-4xl text-slate-800">
                      {topic.title}
                    </h3>
                    <p className="mt-2 text-sm font-extrabold uppercase tracking-[0.2em] text-slate-500">
                      {topic.words.length} study cards
                    </p>
                  </div>
                </article>
              );

              return (
                <Reveal key={topic.slug} delay={index * 90}>
                  <Link href={`/category/${topic.slug}`} className="block">
                    {card}
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>

        <Reveal
          className="mt-18 rounded-[2.4rem] border border-white/70 bg-white/78 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)] backdrop-blur"
          delay={120}
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-extrabold uppercase tracking-[0.3em] text-emerald-500">
                Challenge
              </p>
              <h2 className="font-display text-5xl leading-none">Mixed Challenge</h2>
            </div>
            <p className="max-w-lg text-sm font-bold text-slate-600">
              This mirrors the original shortcut area: every game can start with
              `category=all` from the landing page.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {gameCards.map((game) => (
              <Link
                key={`${game.id}-mixed`}
                href={`/game/${game.id}?category=all`}
                className="rounded-full bg-slate-900 px-4 py-3 text-sm font-extrabold text-white transition hover:-translate-y-0.5"
              >
                {game.icon} Play {game.title}
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </main>
  );
}
