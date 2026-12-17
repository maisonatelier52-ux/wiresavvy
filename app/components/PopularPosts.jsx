import Link from "next/link";
import Image from "next/image";
import details from "@/data/details.json";

export default function PopularPosts({ article }) {
  const popularPosts = details.articles
    .filter(p => p.category !== article.category && p.slug !== article.slug && !p.name && p.published !== false)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(3, 9);

  if (!popularPosts.length) return null;

  return (
    <div className="lg:w-[300px] shrink-0 w-full border border-gray-200 p-5 h-fit lg:sticky top-16 lg:order-3 order-3">
      <h2 className="text-lg font-bold uppercase text-[var(--accent,#dc2626)] mb-5">Popular Posts</h2>

      <ul className="flex flex-col gap-5">
        {popularPosts.map((p) => {
          const pAuthor = details.authors.find(a => a.id === p.authorId);

          return (
            <li key={p.slug} className="list-none">
              <Link href={`/${p.category}/${p.slug}`} title={p.title} className="flex gap-4 items-start group">

                <Image width={80} height={80}
                  src={p.image}
                  alt={p.title}
                  title={p.title}
                  className="w-20 h-20 object-cover shadow-md shrink-0"
                  loading="lazy"
                />

                <div className="flex flex-col">
                  <p className="text-sm font-semibold group-hover:text-[var(--accent,#dc2626)]">
                    {p.title}
                  </p>

                  <span className="text-xs font-bold uppercase text-[var(--accent,#dc2626)] hover:text-black">
                    {pAuthor?.name || p.authorName || "Wiresavvy Staff"}
                  </span>

                  <span className="text-[11px] uppercase text-zinc-600 mt-1">
                    {p.date}
                  </span>
                </div>

              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
