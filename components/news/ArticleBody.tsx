import type { ContentBlock } from "@/lib/articles";
import { RichText } from "@/components/news/RichText";

export function ArticleBody({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="space-y-5 text-[17px] leading-relaxed text-ink/90">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "heading":
            return (
              <h2 key={i} className="pt-4 text-2xl font-semibold tracking-tight text-ink">
                {b.text}
              </h2>
            );
          case "paragraph":
            return (
              <p key={i}>
                <RichText text={b.text} />
              </p>
            );
          case "list":
            return (
              <ul key={i} className="space-y-2.5">
                {b.items.map((item, j) => (
                  <li key={j} className="flex gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue" />
                    <span>
                      <RichText text={item} />
                    </span>
                  </li>
                ))}
              </ul>
            );
          case "quote":
            return (
              <blockquote key={i} className="border-l-4 border-blue pl-5 text-lg italic">
                <RichText text={b.text} />
                {b.author && <footer className="mt-2 text-sm not-italic text-muted">— {b.author}</footer>}
              </blockquote>
            );
          case "table":
            return (
              <div key={i} className="overflow-x-auto rounded-xl border border-line bg-paper">
                <table className="w-full min-w-[520px] text-left text-sm">
                  <thead className="bg-blue-soft text-ink">
                    <tr>
                      {b.headers.map((h, j) => (
                        <th key={j} className="px-4 py-3 font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((row, j) => (
                      <tr key={j} className="border-t border-line">
                        {row.map((cell, k) => (
                          <td key={k} className="px-4 py-3">
                            <RichText text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </div>
  );
}
