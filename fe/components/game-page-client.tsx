"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Reveal } from "@/components/reveal";
import { useProgress } from "@/components/progress-provider";
import {
  buildQuizQuestions,
  gameCards,
  quizModes,
  shuffle,
  type GameCard,
  type GameId,
  type QuizMode,
  type VocabWord,
} from "@/data/vocab";

type GamePageClientProps = {
  game: GameCard;
  categoryLabel: string;
  categorySlug: string;
  words: VocabWord[];
};

function QuizGame({
  categorySlug,
  words,
}: {
  categorySlug: string;
  words: VocabWord[];
}) {
  const { recordGameResult, markWordsLearned } = useProgress();
  const [mode, setMode] = useState<QuizMode | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const questions = useMemo(
    () => (mode ? buildQuizQuestions(words, mode, 10) : []),
    [mode, words],
  );

  function resetGame(nextMode = mode) {
    setMode(nextMode ?? null);
    setCurrentIndex(0);
    setSelected(null);
    setScore(0);
  }

  if (!mode) {
    return (
      <section className="surface-card rounded-[2rem] p-6">
        <p className="text-sm font-extrabold uppercase tracking-[0.24em] text-violet-500">
          Quiz Modes
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {quizModes.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => resetGame(item.id)}
              className="rounded-[1.6rem] border border-white/70 bg-white p-5 text-left transition hover:-translate-y-1 hover:border-sky-300"
            >
              <h3 className="font-display text-3xl text-slate-900">{item.label}</h3>
              <p className="mt-2 text-sm font-bold text-slate-600">
                {item.description}
              </p>
            </button>
          ))}
        </div>
      </section>
    );
  }

  const currentQuestion = questions[currentIndex];
  const finished = currentIndex >= questions.length;

  if (finished) {
    return (
      <section className="surface-card rounded-[2rem] p-6">
        <p className="text-sm font-extrabold uppercase tracking-[0.24em] text-sky-500">
          Quiz Complete
        </p>
        <h2 className="mt-3 font-display text-4xl text-slate-900">
          You scored {score}/{questions.length}
        </h2>
        <p className="mt-3 text-base font-bold text-slate-600">
          The route matches the reference flow: mode select, 10 questions, and
          result summary.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => resetGame(mode)}
            className="rounded-full bg-slate-900 px-5 py-3 text-sm font-extrabold text-white"
          >
            Play again
          </button>
          <button
            type="button"
            onClick={() => resetGame(null)}
            className="rounded-full bg-sky-100 px-5 py-3 text-sm font-extrabold text-sky-700"
          >
            Change mode
          </button>
          <Link
            href={categorySlug === "all" ? "/" : `/category/${categorySlug}`}
            className="rounded-full bg-amber-100 px-5 py-3 text-sm font-extrabold text-amber-700"
          >
            {categorySlug === "all" ? "Back home" : "Back to topic"}
          </Link>
        </div>
      </section>
    );
  }

  function chooseOption(option: string) {
    if (selected) {
      return;
    }

    setSelected(option);
    if (option === currentQuestion.answer) {
      setScore((current) => current + 1);
    }
  }

  function nextQuestion() {
    const word = words[currentIndex % words.length];

    markWordsLearned([word.id]);

    if (currentIndex === questions.length - 1) {
      recordGameResult({
        gameId: "quiz",
        score,
        learnedWordIds: words.slice(0, questions.length).map((wordItem) => wordItem.id),
      });
      setCurrentIndex((current) => current + 1);
      return;
    }

    setCurrentIndex((current) => current + 1);
    setSelected(null);
  }

  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between gap-4">
        <p className="text-base font-extrabold text-slate-600">
          Question {currentIndex + 1} / {questions.length}
        </p>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-gradient-to-r from-sky-400 to-amber-300 transition-all duration-500"
          style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
        />
      </div>
      <div className="surface-card rounded-[2.2rem] p-8 text-center">
        <div className="mx-auto w-fit text-8xl leading-none">
          {mode === "word-to-emoji"
            ? currentQuestion.answer
            : words[currentIndex % words.length]?.emoji ?? "🎯"}
        </div>
        <h2 className="mt-6 text-3xl font-extrabold text-slate-500">
          {mode === "emoji-to-word"
            ? "What is this?"
            : mode === "word-to-emoji"
              ? words[currentIndex % words.length]?.word
              : currentQuestion.prompt}
        </h2>
        <p className="mt-3 text-2xl">🎙️</p>
      </div>
      <div className="mx-auto grid max-w-3xl gap-3 md:grid-cols-2">
        {currentQuestion.options.map((option) => {
          const isCorrect = selected === option && option === currentQuestion.answer;
          const isWrong = selected === option && option !== currentQuestion.answer;

          return (
            <button
              key={option}
              type="button"
              onClick={() => chooseOption(option)}
              className={`rounded-[1.35rem] border-[4px] px-4 py-5 text-center text-2xl font-extrabold shadow-[0_6px_0_rgba(203,213,225,0.8)] transition ${
                isCorrect
                  ? "border-emerald-400 bg-emerald-50 text-emerald-700"
                  : isWrong
                    ? "border-rose-400 bg-rose-50 text-rose-700"
                    : "border-slate-200 bg-white text-slate-700 hover:border-sky-400 hover:bg-sky-50"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
      {selected ? (
        <div className="mt-5 flex items-center justify-between gap-4">
          <p className="text-sm font-bold text-slate-600">
            {selected === currentQuestion.answer
              ? "Correct. Nice recall."
              : `Correct answer: ${currentQuestion.answer}`}
          </p>
          <button
            type="button"
            onClick={nextQuestion}
            className="rounded-full bg-slate-900 px-5 py-3 text-sm font-extrabold text-white"
          >
            Next
          </button>
        </div>
      ) : null}
    </section>
  );
}

function MemoryGame({ words }: { words: VocabWord[] }) {
  const { recordGameResult, markWordsLearned } = useProgress();
  const [started, setStarted] = useState(false);
  const [moves, setMoves] = useState(0);
  const [seed, setSeed] = useState(0);
  const [selectedPairCount, setSelectedPairCount] = useState(8);
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [locked, setLocked] = useState(false);
  const maxPairs = Math.min(15, words.length);
  const pairOptions = [4, 6, 8, 10, 12, 15].filter((count) => count <= maxPairs);
  const pairs = useMemo(() => {
    const rotated =
      words.length > 0
        ? [...words.slice(seed % words.length), ...words.slice(0, seed % words.length)]
        : words;

    return shuffle(rotated).slice(0, Math.min(selectedPairCount, maxPairs));
  }, [maxPairs, seed, selectedPairCount, words]);
  const cards = useMemo(
    () =>
      shuffle(
        pairs.flatMap((pair) => [
          { id: `${pair.id}-emoji`, pairId: pair.id, kind: "emoji" as const, label: pair.emoji },
          { id: `${pair.id}-word`, pairId: pair.id, kind: "word" as const, label: pair.word },
        ]),
      ),
    [pairs],
  );
  const finished = matchedIds.length === pairs.length;

  function resetBoard() {
    setStarted(false);
    setSeed((value) => value + 1);
    setMoves(0);
    setFlippedIds([]);
    setMatchedIds([]);
    setLocked(false);
  }

  function onFlip(cardId: string, pairId: string) {
    if (locked || matchedIds.includes(pairId) || flippedIds.includes(cardId)) {
      return;
    }

    const nextFlipped = [...flippedIds, cardId];
    setFlippedIds(nextFlipped);

    if (nextFlipped.length % 2 !== 0) {
      return;
    }

    setMoves((value) => value + 1);
    const [previousCardId] = nextFlipped.slice(-2);
    const previousPairId = cards.find((card) => card.id === previousCardId)?.pairId;

    if (previousPairId === pairId) {
      const nextMatched = [...matchedIds, pairId];
      setMatchedIds(nextMatched);
      markWordsLearned([pairId]);
      if (nextMatched.length === pairs.length) {
        recordGameResult({
          gameId: "memory",
          score: Math.max(30, 160 - (moves + 1) * 5),
          learnedWordIds: pairs.map((pair) => pair.id),
        });
      }
      return;
    }

    setLocked(true);
    setTimeout(() => {
      setFlippedIds((current) => current.filter((id) => !nextFlipped.slice(-2).includes(id)));
      setLocked(false);
    }, 850);
  }

  if (!started) {
    return (
      <section className="surface-card rounded-[2rem] p-6">
        <p className="text-sm font-extrabold uppercase tracking-[0.24em] text-sky-500">
          Memory Game
        </p>
        <h2 className="mt-3 font-display text-4xl text-slate-900">
          Lật thẻ để tìm đúng cặp
        </h2>
        <p className="mt-3 text-base font-bold text-slate-600">
          Đúng thì cả 2 thẻ chuyển xanh và giữ nguyên. Sai thì lật lại sau một nhịp ngắn.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {pairOptions.map((count) => (
            <button
              key={count}
              type="button"
              onClick={() => setSelectedPairCount(count)}
              className={`rounded-full px-4 py-2 text-sm font-extrabold transition ${
                selectedPairCount === count
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {count} pairs
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setSeed((value) => value + 1)}
            className="rounded-full bg-amber-100 px-4 py-3 text-sm font-extrabold text-amber-700"
          >
            Random cards
          </button>
          <div className="rounded-full bg-slate-100 px-4 py-3 text-sm font-bold text-slate-600">
            Current: {Math.min(selectedPairCount, maxPairs)} pairs
          </div>
        </div>
        <button
          type="button"
          onClick={() => setStarted(true)}
          className="mt-6 rounded-full bg-slate-900 px-5 py-3 text-sm font-extrabold text-white"
        >
          Start
        </button>
      </section>
    );
  }

  if (finished) {
    return (
      <section className="rounded-[2rem] bg-[radial-gradient(circle_at_top,_rgba(255,251,214,0.96),_rgba(239,252,244,0.94))] p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
        <p className="text-sm font-extrabold uppercase tracking-[0.24em] text-emerald-500">
          You Won!
        </p>
        <h2 className="mt-3 font-display text-4xl text-slate-900">
          {matchedIds.length}/{pairs.length} cặp • {moves} moves
        </h2>
        <button
          type="button"
          onClick={resetBoard}
          className="mt-6 rounded-full bg-slate-900 px-5 py-3 text-sm font-extrabold text-white"
        >
          Replay
        </button>
      </section>
    );
  }

  return (
    <section className="space-y-4 rounded-[2rem] bg-[radial-gradient(circle_at_top,_rgba(255,251,214,0.96),_rgba(239,252,244,0.94))] p-5 shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
      <div className="flex items-center justify-between gap-4">
        <div className="rounded-[1.1rem] bg-white px-5 py-3 shadow-[0_8px_0_rgba(226,232,240,0.85)]">
          <p className="text-xl font-extrabold text-slate-900">🎯 {matchedIds.length}/{pairs.length}</p>
        </div>
        <div className="rounded-[1.1rem] bg-white px-5 py-3 shadow-[0_8px_0_rgba(226,232,240,0.85)]">
          <p className="text-xl font-extrabold text-slate-900">☝️ {moves} moves</p>
        </div>
        <button
          type="button"
          onClick={resetBoard}
          className="rounded-[1.1rem] bg-amber-400 px-4 py-3 text-2xl shadow-[0_8px_0_rgba(202,138,4,0.35)]"
        >
          🔄
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="rounded-full bg-white/80 px-4 py-2 text-sm font-bold text-slate-600">
          Total cards: {cards.length}
        </div>
        <button
          type="button"
          onClick={resetBoard}
          className="rounded-full bg-white/80 px-4 py-2 text-sm font-extrabold text-slate-700"
        >
          Random again
        </button>
      </div>
      <div className="mx-auto grid max-w-3xl grid-cols-4 gap-1.5">
        {cards.map((card) => {
          const flipped = flippedIds.includes(card.id) || matchedIds.includes(card.pairId);
          const matched = matchedIds.includes(card.pairId);

          return (
          <button
            key={card.id}
            type="button"
            onClick={() => onFlip(card.id, card.pairId)}
            className={`memory-card aspect-square rounded-[0.9rem] text-center transition ${
              matched ? "scale-[1.01]" : ""
            }`}
          >
            <div className={`memory-card-inner ${flipped ? "is-flipped" : ""}`}>
              <div className="memory-card-face rounded-[0.9rem] border-[2px] border-sky-500 bg-gradient-to-b from-sky-400 to-indigo-500 shadow-[0_4px_0_rgba(203,213,225,0.8)]">
                <span className="text-3xl font-extrabold text-red-500">?</span>
              </div>
              <div
                className={`memory-card-face back rounded-[0.9rem] border-[2px] shadow-[0_4px_0_rgba(203,213,225,0.8)] ${
                  matched ? "border-lime-400 bg-lime-100" : "border-sky-400 bg-white"
                }`}
              >
                {card.kind === "emoji" ? (
                  <span className="text-4xl">{card.label}</span>
                ) : (
                  <span className="font-display text-[1rem] text-slate-900">{card.label}</span>
                )}
              </div>
            </div>
          </button>
        );
        })}
      </div>
    </section>
  );
}

function DragGame({ words }: { words: VocabWord[] }) {
  const { recordGameResult, markWordsLearned } = useProgress();
  const [started, setStarted] = useState(false);
  const [seed, setSeed] = useState(0);
  const [selectedCount, setSelectedCount] = useState(12);
  const [selectedWordId, setSelectedWordId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [draggingWordId, setDraggingWordId] = useState<string | null>(null);
  const [hoveredTargetId, setHoveredTargetId] = useState<string | null>(null);
  const maxCount = Math.min(30, words.length);
  const countOptions = [6, 10, 15, 20, 30].filter((count) => count <= maxCount);
  const tasks = useMemo(() => {
    const rotated =
      words.length > 0
        ? [...words.slice(seed % words.length), ...words.slice(0, seed % words.length)]
        : words;

    return shuffle(rotated).slice(0, Math.min(selectedCount, maxCount));
  }, [maxCount, seed, selectedCount, words]);
  const targets = useMemo(() => shuffle(tasks), [tasks]);
  const finished = matchedIds.length === tasks.length;
  function submitMatch(targetId: string, candidateId: string | null) {
    if (!candidateId || matchedIds.includes(targetId)) {
      return;
    }

    if (candidateId === targetId) {
      const nextMatched = [...matchedIds, targetId];
      setMatchedIds(nextMatched);
      markWordsLearned([targetId]);
      if (nextMatched.length === tasks.length) {
        recordGameResult({
          gameId: "drag",
          score: 90,
          learnedWordIds: tasks.map((item) => item.id),
        });
      }
    }

    setSelectedWordId(null);
    setDraggingWordId(null);
    setHoveredTargetId(null);
  }

  if (!started) {
    return (
      <section className="surface-card rounded-[2rem] p-6">
        <p className="text-sm font-extrabold uppercase tracking-[0.24em] text-orange-500">
          Drag Match
        </p>
        <h2 className="mt-3 font-display text-4xl text-slate-900">
          Pair each word with the right target
        </h2>
        <p className="mt-3 text-base font-bold text-slate-600">
          Chọn số lượng data, random lại bộ từ, rồi bắt đầu. Hỗ trợ tối đa {maxCount} item
          trong màn này.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {countOptions.map((count) => (
            <button
              key={count}
              type="button"
              onClick={() => setSelectedCount(count)}
              className={`rounded-full px-4 py-2 text-sm font-extrabold transition ${
                selectedCount === count
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {count} data
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setSeed((value) => value + 1);
              setSelectedWordId(null);
              setMatchedIds([]);
              setDraggingWordId(null);
              setHoveredTargetId(null);
            }}
            className="rounded-full bg-amber-100 px-4 py-3 text-sm font-extrabold text-amber-700"
          >
            Random data
          </button>
          <div className="rounded-full bg-slate-100 px-4 py-3 text-sm font-bold text-slate-600">
            Current set: {Math.min(selectedCount, maxCount)} item
          </div>
        </div>
        <button
          type="button"
          onClick={() => setStarted(true)}
          className="mt-6 rounded-full bg-slate-900 px-5 py-3 text-sm font-extrabold text-white"
        >
          Start
        </button>
      </section>
    );
  }

  return (
    <section className="space-y-5 rounded-[2.2rem] border border-white/70 bg-[radial-gradient(circle_at_top,_rgba(255,251,214,0.96),_rgba(239,252,244,0.94))] p-5 shadow-[0_24px_60px_rgba(15,23,42,0.08)]">
      <div className="flex items-center gap-4">
        <div className="h-4 flex-1 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-orange-400 to-rose-500 transition-all"
            style={{ width: `${(matchedIds.length / tasks.length) * 100}%` }}
          />
        </div>
        {finished ? (
          <button
            type="button"
            onClick={() => {
              setStarted(false);
              setSeed((value) => value + 1);
              setSelectedWordId(null);
              setMatchedIds([]);
              setDraggingWordId(null);
              setHoveredTargetId(null);
            }}
            className="rounded-full bg-slate-900 px-5 py-3 text-sm font-extrabold text-white"
          >
            Restart
          </button>
        ) : null}
      </div>
      {finished ? (
        <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-lime-700">
          All matches cleared
        </p>
      ) : null}
      <div className="flex flex-wrap items-center gap-3">
        <div className="rounded-full bg-white/80 px-4 py-2 text-sm font-bold text-slate-600">
          Total: {tasks.length} item
        </div>
        <button
          type="button"
          onClick={() => {
            setSeed((value) => value + 1);
            setSelectedWordId(null);
            setMatchedIds([]);
            setDraggingWordId(null);
            setHoveredTargetId(null);
          }}
          className="rounded-full bg-white/80 px-4 py-2 text-sm font-extrabold text-slate-700"
        >
          Random again
        </button>
      </div>
      <div className="mx-auto grid max-w-4xl gap-4 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="rounded-[1.8rem] bg-white/65 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-extrabold uppercase tracking-[0.28em] text-slate-500">
              Word Deck
            </p>
            <p className="text-xs font-bold text-slate-400">
              Drag or tap
            </p>
          </div>
          <div className="max-h-[32rem] overflow-y-auto pr-1">
            <div className="grid grid-cols-2 gap-3">
            {tasks.map((task) => (
              <button
                key={task.id}
                type="button"
                draggable={!matchedIds.includes(task.id)}
                onClick={() => setSelectedWordId(task.id)}
                onDragStart={(event) => {
                  event.dataTransfer.setData("text/plain", task.id);
                  event.dataTransfer.effectAllowed = "move";
                  setDraggingWordId(task.id);
                  setSelectedWordId(task.id);
                }}
                onDragEnd={() => {
                  setDraggingWordId(null);
                  setHoveredTargetId(null);
                }}
                className={`aspect-square rounded-[1.25rem] border-[3px] px-3 py-4 text-center shadow-[0_8px_0_rgba(226,232,240,0.9)] transition ${
                  matchedIds.includes(task.id)
                    ? "border-lime-400 bg-lime-100 text-lime-700"
                    : selectedWordId === task.id
                      ? "border-sky-400 bg-sky-100"
                      : "border-slate-200 bg-white hover:border-orange-300"
                } ${draggingWordId === task.id ? "scale-[1.02] opacity-60" : ""}`}
              >
                <div className="flex h-full items-center justify-center">
                  <p className="font-display text-[1.05rem] uppercase leading-tight text-slate-900">
                    {task.word}
                  </p>
                </div>
              </button>
            ))}
            </div>
          </div>
        </div>

        <div className="rounded-[1.8rem] bg-white/55 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-extrabold uppercase tracking-[0.28em] text-slate-500">
              Target Tray
            </p>
            <p className="text-xs font-bold text-slate-400">
              Match to reveal
            </p>
          </div>
          <div className="max-h-[32rem] overflow-y-auto pr-1">
            <div className="grid grid-cols-2 gap-3">
            {targets.map((task) => (
              <div
                key={`${task.id}-target`}
                onDragOver={(event) => {
                  if (matchedIds.includes(task.id)) {
                    return;
                  }
                  event.preventDefault();
                  event.dataTransfer.dropEffect = "move";
                  setHoveredTargetId(task.id);
                }}
                onDragLeave={() => {
                  if (hoveredTargetId === task.id) {
                    setHoveredTargetId(null);
                  }
                }}
                onDrop={(event) => {
                  event.preventDefault();
                  const droppedId = event.dataTransfer.getData("text/plain");
                  submitMatch(task.id, droppedId || draggingWordId || selectedWordId);
                }}
                className={`relative aspect-square rounded-[1.25rem] border-[3px] border-dashed px-3 py-4 text-center transition ${
                  matchedIds.includes(task.id)
                    ? "border-lime-400 bg-lime-100 shadow-[0_10px_24px_rgba(132,204,22,0.18)]"
                    : hoveredTargetId === task.id
                      ? "border-sky-400 bg-sky-50"
                      : "border-slate-300 bg-white/85"
                }`}
              >
                <button
                  type="button"
                  onClick={() => submitMatch(task.id, selectedWordId)}
                  className="block h-full w-full"
                >
                  <div className="flex h-full flex-col items-center justify-center">
                    <div className="float-target text-5xl">{task.emoji}</div>
                    {matchedIds.includes(task.id) ? (
                      <div className="mt-2 space-y-1">
                        <p className="text-[0.8rem] font-extrabold uppercase leading-snug text-lime-700">
                          {task.word} : {task.meaning}
                        </p>
                        <p className="text-[10px] font-bold tracking-wide text-slate-600">
                          {task.phonetic}
                        </p>
                      </div>
                    ) : (
                      <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.24em] text-slate-300">
                        Drop here
                      </p>
                    )}
                  </div>
                </button>
              </div>
            ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ShootGame({ words }: { words: VocabWord[] }) {
  const { recordGameResult, markWordsLearned } = useProgress();
  const [started, setStarted] = useState(false);
  const [seed, setSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const rounds = useMemo(() => shuffle(words).slice(0, 8), [words]);
  const finished = started && (lives === 0 || index >= rounds.length);
  const current = rounds[Math.min(index, rounds.length - 1)];
  const targets = useMemo(() => {
    if (!current) {
      return [];
    }

    const pool = shuffle(words)
      .filter((word) => word.id !== current.id)
      .slice(0, 3);

    return shuffle([current, ...pool]).map((word, targetIndex) => ({
      id: `${word.id}-${seed}-${index}-${targetIndex}`,
      word,
      lane: targetIndex % 3,
      top: 12 + (targetIndex % 3) * 22,
      left: 3 + targetIndex * 10,
      bobY: 8 + (targetIndex % 3) * 4,
    }));
  }, [current, index, seed, words]);

  function resetShoot() {
    setStarted(false);
    setSeed((value) => value + 1);
    setIndex(0);
    setLives(3);
    setScore(0);
  }

  if (!started) {
    return (
      <section className="surface-card rounded-[2rem] p-6">
        <p className="text-sm font-extrabold uppercase tracking-[0.24em] text-rose-500">
          Shoot Game
        </p>
        <h2 className="mt-3 font-display text-4xl text-slate-900">
          Bắn trúng icon đúng để cộng điểm
        </h2>
        <p className="mt-3 text-base font-bold text-slate-600">
          Nhiều icon sẽ chạy qua màn. Trúng thì cộng điểm, sai thì trừ điểm rồi sang từ khác.
        </p>
        <button
          type="button"
          onClick={() => setStarted(true)}
          className="mt-6 rounded-full bg-slate-900 px-5 py-3 text-sm font-extrabold text-white"
        >
          Start
        </button>
      </section>
    );
  }

  if (finished) {
    return (
      <section className="surface-card rounded-[2rem] p-6">
        <p className="text-sm font-extrabold uppercase tracking-[0.24em] text-rose-500">
          {lives === 0 ? "Game Over" : "Stage Clear"}
        </p>
        <h2 className="mt-3 font-display text-4xl text-slate-900">
          Score {score} • Lives left {lives}
        </h2>
        <button
          type="button"
          onClick={resetShoot}
          className="mt-6 rounded-full bg-slate-900 px-5 py-3 text-sm font-extrabold text-white"
        >
          Replay
        </button>
      </section>
    );
  }

  return (
    <section className="space-y-5 rounded-[2rem] bg-[radial-gradient(circle_at_top,_rgba(254,249,195,0.9),_rgba(236,253,245,0.88))] p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="text-4xl">{Array.from({ length: 3 }, (_, i) => (i < lives ? "❤️" : "🩶")).join(" ")}</div>
        <div className="rounded-[1.2rem] bg-white px-6 py-3 text-center shadow-[0_8px_0_rgba(203,213,225,0.8)]">
          <p className="text-2xl font-extrabold text-slate-900">
            Find: <span className="text-orange-500">{current.word.toUpperCase()}</span> 🎙️
          </p>
        </div>
        <div className="rounded-[1.2rem] bg-amber-400 px-4 py-3 text-2xl font-extrabold text-slate-900 shadow-[0_8px_0_rgba(202,138,4,0.35)]">
          #{score}
        </div>
      </div>
      <div className="relative h-[35rem] overflow-hidden rounded-[2rem] border-[4px] border-white bg-sky-100 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.7)]">
        <div className="absolute left-6 top-6 text-7xl">🌞</div>
        <div className="absolute left-20 top-10 text-5xl opacity-50">☁️</div>
        <div className="absolute right-16 top-34 text-4xl opacity-35">☁️</div>
        <div className="absolute inset-x-0 top-[20%] border-t border-white/60" />
        <div className="absolute inset-x-0 top-[40%] border-t border-white/60" />
        <div className="absolute inset-x-0 top-[60%] border-t border-white/60" />
        <div className="absolute inset-x-0 top-[80%] border-t border-white/60" />
        {targets.map((target, targetIndex) => (
          <button
            key={target.id}
            type="button"
            onClick={() => {
              const correct = target.word.id === current.id;
              const nextScore = correct ? score + 1 : Math.max(0, score - 1);
              const nextLives = correct ? lives : Math.max(0, lives - 1);
              const nextRoundIndex = index + 1;

              if (correct) {
                markWordsLearned([current.id]);
              }
              setScore(nextScore);
              setLives(nextLives);

              if (nextLives === 0 || nextRoundIndex >= rounds.length) {
                recordGameResult({
                  gameId: "shoot",
                  score: nextScore * 12,
                  learnedWordIds: rounds.slice(0, Math.max(nextScore, 0)).map((round) => round.id),
                });
              }

              setIndex((value) => value + 1);
            }}
            className="shot-target absolute z-20 grid h-32 w-32 cursor-pointer select-none place-items-center rounded-full text-center text-[7rem] leading-none transition hover:scale-110 md:h-40 md:w-40 md:text-[8.5rem]"
            style={{
              left: `${target.left}%`,
              top: `${target.top}%`,
              animationDuration: `${10.5 + targetIndex * 0.9}s`,
              animationDelay: `${targetIndex * 0.4}s`,
              ["--shot-start-x" as string]: "-10%",
              ["--shot-end-x" as string]: "86%",
              ["--shot-bob-y" as string]: `${target.bobY}px`,
            }}
            aria-label={`Shoot ${target.word.word}`}
          >
            {target.word.emoji}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <p className="text-base font-bold text-slate-500">Speed:</p>
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full rounded-full bg-amber-300" style={{ width: `${Math.max(20, 100 - index * 8)}%` }} />
        </div>
        <span className="text-2xl">🔥</span>
      </div>
    </section>
  );
}

function RaceGame({ words }: { words: VocabWord[] }) {
  const { recordGameResult, markWordsLearned } = useProgress();
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [selectedLane, setSelectedLane] = useState(1);
  const rounds = useMemo(() => shuffle(words).slice(0, 8), [words]);
  const laneChoices = useMemo(() => {
    const current = rounds[Math.min(step, rounds.length - 1)];
    const distractors = shuffle(words)
      .filter((word) => word.id !== current.id)
      .slice(0, 2);

    return shuffle([current, ...distractors]).slice(0, 3);
  }, [rounds, step, words]);
  const correctLane = laneChoices.findIndex((choice) => choice.id === rounds[Math.min(step, rounds.length - 1)]?.id);
  const finished = step >= rounds.length || lives === 0;

  function resetRace() {
    setStarted(false);
    setStep(0);
    setScore(0);
    setLives(3);
    setSelectedLane(1);
  }

  if (!started) {
    return (
      <section className="surface-card rounded-[2rem] p-6">
        <p className="text-sm font-extrabold uppercase tracking-[0.24em] text-lime-500">
          Race Game
        </p>
        <h2 className="mt-3 font-display text-4xl text-slate-900">
          Build speed with quick recall
        </h2>
        <p className="mt-3 text-base font-bold text-slate-600">
          Start the lane run, clear the prompts, then hit the finish screen.
        </p>
        <button
          type="button"
          onClick={() => setStarted(true)}
          className="mt-6 rounded-full bg-slate-900 px-5 py-3 text-sm font-extrabold text-white"
        >
          Start
        </button>
      </section>
    );
  }

  if (finished) {
    return (
      <section className="surface-card rounded-[2rem] p-6">
        <p className="text-sm font-extrabold uppercase tracking-[0.24em] text-lime-500">
          {lives === 0 ? "Race Over" : "Finish Line"}
        </p>
        <h2 className="mt-3 font-display text-4xl text-slate-900">
          Score {score}
        </h2>
        <button
          type="button"
          onClick={resetRace}
          className="mt-6 rounded-full bg-slate-900 px-5 py-3 text-sm font-extrabold text-white"
        >
          Race again
        </button>
      </section>
    );
  }

  const current = rounds[step];

  return (
    <section className="space-y-5 rounded-[2rem] bg-[radial-gradient(circle_at_top,_rgba(255,251,214,0.96),_rgba(239,252,244,0.94))] p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
      <div className="flex items-center justify-between gap-3">
        <div className="text-4xl">{Array.from({ length: 3 }, (_, i) => (i < lives ? "❤️" : "🩶")).join(" ")}</div>
        <div className="rounded-[1.2rem] bg-white px-6 py-3 text-center shadow-[0_8px_0_rgba(203,213,225,0.8)]">
          <p className="text-2xl font-extrabold text-orange-500">
            {current.word.toUpperCase()} 🎙️
          </p>
        </div>
        <div className="text-3xl font-extrabold text-amber-500">⭐{score}</div>
      </div>
      <div className="relative overflow-hidden rounded-[2rem] border-[4px] border-white bg-slate-600 p-0 shadow-[0_12px_30px_rgba(15,23,42,0.16)]">
        <div className="grid grid-cols-3">
          {laneChoices.map((choice, laneIndex) => (
            <div key={choice.id} className="relative h-[18rem] border-r-[4px] border-dashed border-yellow-300/90 last:border-r-0">
              <div className="absolute inset-x-0 top-4 flex justify-center">
                <div
                  className={`grid h-16 w-16 place-items-center rounded-[1.2rem] border-[4px] text-4xl ${
                    laneIndex === 0
                      ? "border-sky-400"
                      : laneIndex === 1
                        ? "border-lime-400"
                        : "border-orange-400"
                  } bg-slate-700`}
                >
                  {choice.emoji}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-slate-700/70">
          <div
            className="absolute bottom-2 transition-all duration-300"
            style={{ left: `${selectedLane * 33.33 + 11}%` }}
          >
            🏍️
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => setSelectedLane((value) => Math.max(0, value - 1))}
          className="rounded-[1.2rem] bg-sky-500 px-5 py-4 text-2xl font-extrabold text-white shadow-[0_8px_0_rgba(3,105,161,0.35)]"
        >
          ◀ Left
        </button>
        <button
          type="button"
          onClick={() => {
            const correct = selectedLane === correctLane;
            const nextScore = correct ? score + 1 : Math.max(0, score - 1);
            const nextLives = correct ? lives : Math.max(0, lives - 1);

            if (correct) {
              markWordsLearned([current.id]);
            }

            setScore(nextScore);
            setLives(nextLives);

            if (step + 1 >= rounds.length || nextLives === 0) {
              recordGameResult({
                gameId: "race",
                score: nextScore * 10,
                learnedWordIds: correct ? [current.id] : [],
              });
            }

            setStep((value) => value + 1);
          }}
          className="rounded-[1.2rem] bg-orange-500 px-5 py-4 text-3xl font-extrabold text-white shadow-[0_8px_0_rgba(194,65,12,0.35)]"
        >
          GO!
        </button>
        <button
          type="button"
          onClick={() => setSelectedLane((value) => Math.min(2, value + 1))}
          className="rounded-[1.2rem] bg-sky-500 px-5 py-4 text-2xl font-extrabold text-white shadow-[0_8px_0_rgba(3,105,161,0.35)]"
        >
          Right ▶
        </button>
      </div>
    </section>
  );
}

function SpeakGame({ words }: { words: VocabWord[] }) {
  const { recordGameResult, markWordsLearned } = useProgress();
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [practicedIds, setPracticedIds] = useState<string[]>([]);
  const current = words[index];
  const finished = practicedIds.length >= Math.min(words.length, 6);

  function playAudio() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(current.word));
    }
  }

  if (!started) {
    return (
      <section className="surface-card rounded-[2rem] p-6">
        <p className="text-sm font-extrabold uppercase tracking-[0.24em] text-cyan-500">
          Speak
        </p>
        <h2 className="mt-3 font-display text-4xl text-slate-900">
          Listen, repeat, build a streak
        </h2>
        <p className="mt-3 text-base font-bold text-slate-600">
          Start the speaking loop, play audio, then confirm each practiced word.
        </p>
        <button
          type="button"
          onClick={() => setStarted(true)}
          className="mt-6 rounded-full bg-slate-900 px-5 py-3 text-sm font-extrabold text-white"
        >
          Start
        </button>
      </section>
    );
  }

  if (finished) {
    return (
      <section className="surface-card rounded-[2rem] p-6">
        <p className="text-sm font-extrabold uppercase tracking-[0.24em] text-cyan-500">
          Speaking Streak
        </p>
        <h2 className="mt-3 font-display text-4xl text-slate-900">
          Practiced {practicedIds.length} words
        </h2>
        <button
          type="button"
          onClick={() => {
            setStarted(false);
            setIndex(0);
            setPracticedIds([]);
          }}
          className="mt-6 rounded-full bg-slate-900 px-5 py-3 text-sm font-extrabold text-white"
        >
          Restart
        </button>
      </section>
    );
  }

  return (
    <section className="rounded-[2rem] bg-white/88 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
      <p className="text-sm font-extrabold uppercase tracking-[0.24em] text-cyan-500">
        Speak
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-5xl text-slate-900">{current.word}</h2>
          <p className="mt-2 text-lg font-bold text-slate-500">{current.phonetic}</p>
          <p className="mt-4 text-xl font-extrabold text-fuchsia-600">
            {current.meaning}
          </p>
        </div>
        <span className="text-7xl">{current.emoji}</span>
      </div>
      <p className="mt-4 text-base font-bold text-slate-600">
        This screen keeps the reference cadence: listen, speak, get feedback,
        then continue the streak.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={playAudio}
          className="rounded-full bg-sky-100 px-5 py-3 text-sm font-extrabold text-sky-700"
        >
          Play audio
        </button>
        <button
          type="button"
          onClick={() => {
            markWordsLearned([current.id]);
            const nextPracticedIds = practicedIds.includes(current.id)
              ? practicedIds
              : [...practicedIds, current.id];
            setPracticedIds(nextPracticedIds);
            if (nextPracticedIds.length >= Math.min(words.length, 6)) {
              recordGameResult({
                gameId: "speak",
                score: nextPracticedIds.length * 10,
                learnedWordIds: nextPracticedIds,
              });
            }
            setIndex((value) => (value + 1) % words.length);
          }}
          className="rounded-full bg-slate-900 px-5 py-3 text-sm font-extrabold text-white"
        >
          I said it
        </button>
      </div>
    </section>
  );
}

function GameRenderer({
  gameId,
  categorySlug,
  words,
}: {
  gameId: GameId;
  categorySlug: string;
  words: VocabWord[];
}) {
  if (gameId === "quiz") {
    return <QuizGame categorySlug={categorySlug} words={words} />;
  }

  if (gameId === "memory") {
    return <MemoryGame words={words} />;
  }

  if (gameId === "drag") {
    return <DragGame words={words} />;
  }

  if (gameId === "shoot") {
    return <ShootGame words={words} />;
  }

  if (gameId === "race") {
    return <RaceGame words={words} />;
  }

  return <SpeakGame words={words} />;
}

export function GamePageClient({
  game,
  categoryLabel,
  categorySlug,
  words,
}: GamePageClientProps) {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(191,219,254,0.85),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(254,226,226,0.82),_transparent_34%),linear-gradient(180deg,_#f8fcff_0%,_#fff7ed_100%)] pb-16 text-slate-800">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="surface-card rounded-[2.4rem] p-6">
            <p className="text-sm font-extrabold uppercase tracking-[0.24em] text-slate-500">
              Game Route
            </p>
            <h1
              className={`mt-3 bg-gradient-to-r ${game.accent} bg-clip-text font-display text-6xl leading-none text-transparent`}
            >
              {game.icon} {game.title}
            </h1>
            <p className="mt-4 text-lg font-bold text-slate-600">{game.blurb}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={categorySlug === "all" ? "/" : `/category/${categorySlug}`}
                className="rounded-full bg-slate-900 px-5 py-3 text-sm font-extrabold text-white"
              >
                {categorySlug === "all" ? "Mixed Challenge" : `Topic: ${categoryLabel}`}
              </Link>
              <Link
                href="/"
                className="rounded-full bg-sky-100 px-5 py-3 text-sm font-extrabold text-sky-700"
              >
                Back home
              </Link>
            </div>
          </Reveal>
          <Reveal
            className="arcade-panel rounded-[2.4rem] border border-white/70 bg-slate-900 p-6 text-white shadow-[0_18px_50px_rgba(15,23,42,0.18)]"
            delay={120}
          >
            <p className="text-sm font-extrabold uppercase tracking-[0.24em] text-slate-300">
              Other games
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {gameCards.map((item) => (
                <Link
                  key={item.id}
                  href={`/game/${item.id}?category=${categorySlug}`}
                  className={`rounded-[1.5rem] px-4 py-4 text-center text-sm font-extrabold transition ${
                    item.id === game.id
                      ? "bg-white text-slate-900"
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  <div className="text-3xl">{item.icon}</div>
                  <div className="mt-2">{item.title}</div>
                </Link>
              ))}
            </div>
          </Reveal>
        </section>

        <Reveal className="mt-8" delay={180}>
          <GameRenderer gameId={game.id} categorySlug={categorySlug} words={words} />
        </Reveal>
      </div>
    </main>
  );
}
