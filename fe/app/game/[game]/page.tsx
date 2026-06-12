import { notFound } from "next/navigation";
import { GamePageClient } from "@/components/game-page-client";
import { getGame, getTopic, getWordsForCategory } from "@/data/vocab";

type GameRouteProps = {
  params: Promise<{
    game: string;
  }>;
  searchParams: Promise<{
    category?: string;
  }>;
};

export default async function GameRoutePage({
  params,
  searchParams,
}: GameRouteProps) {
  const { game: gameId } = await params;
  const { category = "all" } = await searchParams;
  const game = getGame(gameId);

  if (!game) {
    notFound();
  }

  const categoryLabel = category === "all" ? "Mixed Challenge" : getTopic(category)?.title;
  const words = getWordsForCategory(category);

  if (!categoryLabel || words.length === 0) {
    notFound();
  }

  return (
    <GamePageClient
      game={game}
      categoryLabel={categoryLabel}
      categorySlug={category}
      words={words}
    />
  );
}
