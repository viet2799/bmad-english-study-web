"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { gameCards } from "@/data/vocab";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isGameRoute = pathname.startsWith("/game/");

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/65 bg-white/78 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="font-display text-2xl text-slate-900">
              VocabQuest
            </Link>
            <span className="hidden text-sm font-extrabold text-slate-500 sm:inline">
              created by Pham Tien Tam
            </span>
          </div>
          <nav className="hidden items-center gap-2 md:flex">
            {gameCards.map((game) => (
              <Link
                key={game.id}
                href={`/game/${game.id}?category=all`}
                className={`rounded-full px-3 py-2 text-sm font-extrabold transition ${
                  pathname === `/game/${game.id}`
                    ? "bg-slate-900 text-white"
                    : "bg-white text-slate-600 hover:bg-sky-50 hover:text-sky-700"
                }`}
              >
                {game.icon} {game.title}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      {children}
      {isGameRoute ? null : (
        <footer className="border-t border-white/60 bg-white/70 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm font-bold text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <p>Frontend mirrors the route flow of the reference app.</p>
            <p>Pages: landing, category study, and six dedicated game screens.</p>
          </div>
        </footer>
      )}
    </>
  );
}
