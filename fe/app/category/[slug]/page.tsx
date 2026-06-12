import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryStudy } from "@/components/category-study";
import { getTopic } from "@/data/vocab";

type CategoryPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const topic = getTopic(slug);

  if (!topic) {
    notFound();
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(224,242,254,0.95),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(254,226,226,0.85),_transparent_34%),linear-gradient(180deg,_#fffef4_0%,_#fef3f2_100%)] pb-16 text-slate-800">
      <div className="doodle-orb left-[7%] top-[10rem] h-14 w-14 bg-sky-200/50" />
      <div
        className="doodle-orb right-[10%] top-[24rem] h-20 w-20 bg-rose-200/45"
        style={{ animationDelay: "1.4s" }}
      />
      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-5 sm:px-6 lg:px-8">
        <div className="mb-6 mt-2">
          <Link
            href="/"
            className="inline-flex rounded-full bg-slate-900 px-4 py-3 text-sm font-extrabold text-white"
          >
            Back home
          </Link>
        </div>

        <CategoryStudy topic={topic} />
      </div>
    </main>
  );
}
