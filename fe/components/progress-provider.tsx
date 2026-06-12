"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

type ProgressState = {
  totalScore: number;
  gamesPlayed: number;
  learnedWordIds: string[];
};

type GameResult = {
  gameId: string;
  score: number;
  learnedWordIds?: string[];
};

type ProgressContextValue = ProgressState & {
  markWordsLearned: (wordIds: string[]) => void;
  recordGameResult: (result: GameResult) => void;
};

const STORAGE_KEY = "vocabquest_progress";

const defaultProgress: ProgressState = {
  totalScore: 0,
  gamesPlayed: 0,
  learnedWordIds: [],
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [progress, setProgress] = useState<ProgressState>(() => {
    if (typeof window === "undefined") {
      return defaultProgress;
    }

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);

      if (raw) {
        return {
          ...defaultProgress,
          ...JSON.parse(raw),
        };
      }
    } catch {
      return defaultProgress;
    }

    return defaultProgress;
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const value = useMemo<ProgressContextValue>(
    () => ({
      ...progress,
      markWordsLearned(wordIds) {
        setProgress((current) => {
          const merged = Array.from(
            new Set([...current.learnedWordIds, ...wordIds]),
          );

          if (merged.length === current.learnedWordIds.length) {
            return current;
          }

          return {
            ...current,
            learnedWordIds: merged,
          };
        });
      },
      recordGameResult(result) {
        setProgress((current) => ({
          totalScore: current.totalScore + result.score,
          gamesPlayed: current.gamesPlayed + 1,
          learnedWordIds: Array.from(
            new Set([
              ...current.learnedWordIds,
              ...(result.learnedWordIds ?? []),
            ]),
          ),
        }));
      },
    }),
    [progress],
  );

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const value = useContext(ProgressContext);

  if (!value) {
    throw new Error("useProgress must be used inside ProgressProvider.");
  }

  return value;
}
