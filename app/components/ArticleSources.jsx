import { ArrowUpRight } from "lucide-react";

function inlineSources(content = "") {
  // Some legacy stories already end with their own bibliography.
  if (/\bsources?\s*[:<]/i.test(content)) return [];

  const links = new Map();
  for (const [, raw] of content.matchAll(/<a\b[^>]*\bhref=["'](https?:\/\/[^"']+)["']/gi)) {
    const href = raw.replaceAll("&amp;", "&");
    if (!URL.canParse(href)) continue;
    const { hostname } = new URL(href);
    if (/(^|\.)wiresavvy\.com$/i.test(hostname)) continue;
    links.set(href, { href, label: hostname.replace(/^www\./, "") });
  }
  return [...links.values()];
}

export default function ArticleSources({ content, sources = inlineSources(content) }) {
  if (!sources.length) return null;

  return (
    <section className="mt-10 border-t-2 border-stone-800 font-sans">
      <h2 className="py-4 text-sm font-bold uppercase tracking-widest">Sources</h2>
      <ol className="divide-y divide-stone-200 border-y border-stone-200">
        {sources.map(({ href, label }, index) => (
          <li key={href}>
            <a href={href} className="flex items-baseline gap-3 py-3 text-sm leading-6 hover:underline underline-offset-4">
              <span aria-hidden="true" className="text-xs tabular-nums text-stone-500">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="grow break-words">{label}</span>
              <ArrowUpRight aria-hidden="true" size={16} className="shrink-0 self-center text-[var(--accent,#dc2626)]" />
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
