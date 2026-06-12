"use client";

import { topics } from "@/data/vocab";
import { CountUp } from "@/components/count-up";
import { useProgress } from "@/components/progress-provider";
import { Reveal } from "@/components/reveal";

function StatCard({
  icon,
  label,
  value,
  rawValue,
  suffix,
}: {
  icon: string;
  label: string;
  value: string;
  rawValue?: number;
  suffix?: string;
}) {
  return (
    <div className="rounded-[1.75rem] bg-white px-5 py-4 shadow-[0_10px_0_rgba(148,163,184,0.22),0_22px_45px_rgba(15,23,42,0.08)]">
      <p className="text-2xl">{icon}</p>
      <p className="mt-1 text-sm font-extrabold text-slate-500">{label}</p>
      <p className="font-display text-3xl text-slate-800">
        {typeof rawValue === "number" ? <CountUp value={rawValue} suffix={suffix} /> : value}
      </p>
    </div>
  );
}

export function HomeStats() {
  const { totalScore, gamesPlayed, learnedWordIds } = useProgress();
  const totalWords = topics.reduce((sum, topic) => sum + topic.words.length, 0);

  return (
    <div className="mx-auto mt-8 grid max-w-3xl gap-4 sm:grid-cols-3">
      <Reveal className="motion-glow" delay={140}>
        <StatCard
          icon="⭐"
          label="Total Score"
          value={String(totalScore)}
          rawValue={totalScore}
        />
      </Reveal>
      <Reveal className="motion-glow" delay={220}>
        <StatCard
          icon="📚"
          label="Words Learned"
          value={`${learnedWordIds.length} / ${totalWords}`}
        />
      </Reveal>
      <Reveal className="motion-glow" delay={300}>
        <StatCard
          icon="🕹️"
          label="Games Played"
          value={String(gamesPlayed)}
          rawValue={gamesPlayed}
        />
      </Reveal>
    </div>
  );
}
