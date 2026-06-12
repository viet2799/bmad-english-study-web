"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useProgress } from "@/components/progress-provider";
import { Reveal } from "@/components/reveal";
import { gameCards, type Topic, type VocabWord, shuffle } from "@/data/vocab";

type StudyMode = "grid" | "flashcard";

function WordCard({ word }: { word: VocabWord }) {
  return (
    <article className="hover-lift rounded-[1.8rem] border border-white/70 bg-white/88 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-4xl leading-none text-slate-800">
            {word.word}
          </h3>
          <p className="mt-2 text-base font-bold text-slate-500">{word.phonetic}</p>
        </div>
        <span className="text-5xl">{word.emoji}</span>
      </div>
      <p className="mt-4 text-xl font-extrabold text-fuchsia-600">{word.meaning}</p>
      <p className="mt-3 text-base font-bold text-slate-600">{word.example}</p>
    </article>
  );
}

export function CategoryStudy({ topic }: { topic: Topic }) {
  const [mode, setMode] = useState<StudyMode>("grid");
  const [page, setPage] = useState(0);
  const [flashIndex, setFlashIndex] = useState(0);
  const { markWordsLearned, learnedWordIds } = useProgress();
  const perPage = 10;
  const totalPages = Math.ceil(topic.words.length / perPage);
  const pagedWords = useMemo(
    () => topic.words.slice(page * perPage, page * perPage + perPage),
    [page, topic.words],
  );
  const currentFlashcard = topic.words[flashIndex];
  const learnedInTopic = topic.words.filter((word) =>
    learnedWordIds.includes(word.id),
  ).length;

  useEffect(() => {
    markWordsLearned(pagedWords.map((word) => word.id));
  }, [markWordsLearned, pagedWords]);

  useEffect(() => {
    markWordsLearned([currentFlashcard.id]);
  }, [currentFlashcard.id, markWordsLearned]);

  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal className="surface-card rounded-[2.4rem] p-6">
          <p className="text-sm font-extrabold uppercase tracking-[0.24em] text-rose-500">
            Topic
          </p>
          <h1 className="mt-3 font-display text-5xl leading-none text-slate-900">
            {topic.icon} {topic.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg font-bold text-slate-600">
            {topic.description}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-[1.75rem] bg-rose-50 p-5">
              <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-rose-500">
                Learned
              </p>
              <p className="mt-2 font-display text-4xl">{learnedInTopic}</p>
            </div>
            <div className="rounded-[1.75rem] bg-sky-50 p-5">
              <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-sky-500">
                Total
              </p>
              <p className="mt-2 font-display text-4xl">{topic.words.length}</p>
            </div>
            <div className="rounded-[1.75rem] bg-amber-50 p-5">
              <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-amber-500">
                Views
              </p>
              <p className="mt-2 font-display text-4xl">
                {mode === "grid" ? page + 1 : flashIndex + 1}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal
          className="arcade-panel rounded-[2.4rem] border border-white/70 bg-slate-900 p-6 text-white shadow-[0_18px_50px_rgba(15,23,42,0.18)]"
          delay={120}
        >
          <p className="text-sm font-extrabold uppercase tracking-[0.24em] text-fuchsia-300">
            Study Mode
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {(["grid", "flashcard"] as StudyMode[]).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setMode(item)}
                className={`rounded-full px-4 py-3 text-sm font-extrabold transition ${
                  item === mode
                    ? "bg-white text-slate-900"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                {item === "grid" ? "Grid View" : "Flashcard View"}
              </button>
            ))}
          </div>
          <p className="mt-5 text-base font-bold text-slate-200">
            Grid mode mirrors the 10-card study sheet. Flashcard mode gives
            one word at a time with previous, random, and next actions.
          </p>
        </Reveal>
      </section>

      {mode === "grid" ? (
        <section className="space-y-5">
          <div className="grid gap-4 lg:grid-cols-2">
            {pagedWords.map((word, index) => (
              <Reveal key={word.id} delay={index * 80}>
                <WordCard word={word} />
              </Reveal>
            ))}
          </div>
          <div className="flex items-center justify-between gap-4 rounded-[1.6rem] bg-white/75 px-5 py-4 shadow-[0_12px_30px_rgba(15,23,42,0.06)]">
            <button
              type="button"
              onClick={() => setPage((current) => Math.max(current - 1, 0))}
              disabled={page === 0}
              className="rounded-full bg-slate-900 px-4 py-2 text-sm font-extrabold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              Prev
            </button>
            <p className="text-sm font-extrabold text-slate-600">
              Page {page + 1} / {totalPages}
            </p>
            <button
              type="button"
              onClick={() =>
                setPage((current) => Math.min(current + 1, totalPages - 1))
              }
              disabled={page === totalPages - 1}
              className="rounded-full bg-slate-900 px-4 py-2 text-sm font-extrabold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              Next
            </button>
          </div>
        </section>
      ) : (
        <Reveal className="surface-card rounded-[2.2rem] p-6">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-[2rem] bg-gradient-to-br from-white to-sky-50 p-6">
              <p className="text-sm font-extrabold uppercase tracking-[0.24em] text-sky-500">
                Flashcard
              </p>
              <h2 className="mt-4 font-display text-6xl leading-none text-slate-900">
                {currentFlashcard.word}
              </h2>
              <p className="mt-3 text-lg font-bold text-slate-500">
                {currentFlashcard.phonetic}
              </p>
              <p className="mt-5 text-6xl">{currentFlashcard.emoji}</p>
              <p className="mt-5 text-2xl font-extrabold text-fuchsia-600">
                {currentFlashcard.meaning}
              </p>
              <p className="mt-4 text-base font-bold text-slate-600">
                {currentFlashcard.example}
              </p>
            </div>
            <div className="flex flex-col justify-between rounded-[2rem] bg-slate-900 p-6 text-white">
              <div>
                <p className="text-sm font-extrabold uppercase tracking-[0.24em] text-slate-300">
                  Navigation
                </p>
                <p className="mt-3 text-lg font-bold text-slate-200">
                  Move through the topic like the original flashcard study
                  flow, or jump to a random card.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setFlashIndex((current) =>
                      current === 0 ? topic.words.length - 1 : current - 1,
                    )
                  }
              className="rounded-full bg-white px-4 py-3 text-sm font-extrabold text-slate-900"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const pool = topic.words.filter(
                      (word) => word.id !== currentFlashcard.id,
                    );
                    const randomWord = shuffle(pool)[0] ?? currentFlashcard;
                    setFlashIndex(
                      topic.words.findIndex((word) => word.id === randomWord.id),
                    );
                  }}
              className="rounded-full bg-fuchsia-500 px-4 py-3 text-sm font-extrabold text-white"
                >
                  Random
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setFlashIndex((current) => (current + 1) % topic.words.length)
                  }
              className="rounded-full bg-white px-4 py-3 text-sm font-extrabold text-slate-900"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      )}

      <Reveal className="surface-card rounded-[2.2rem] p-6" delay={120}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.24em] text-violet-500">
              Practice
            </p>
            <h2 className="mt-2 font-display text-4xl text-slate-800">
              Launch a game from this topic
            </h2>
          </div>
          <Link
            href="/"
            className="rounded-full bg-slate-900 px-4 py-3 text-sm font-extrabold text-white"
          >
            Back home
          </Link>
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-3 xl:grid-cols-6">
          {gameCards.map((game) => (
            <Link
              key={game.id}
              href={`/game/${game.id}?category=${topic.slug}`}
              className="hover-lift rounded-[1.6rem] border border-white/70 bg-white px-4 py-4 text-center transition hover:border-sky-300 hover:bg-sky-50"
            >
              <div className="text-3xl">{game.icon}</div>
              <div className="mt-2 font-display text-2xl">{game.title}</div>
            </Link>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
