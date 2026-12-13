"use client";

import Link from "next/link";
import { useState } from "react";

export function HeroLead({
  href,
  brief,
  excerpt,
  forWhom,
  inPractice,
}: {
  href: string;
  brief: string[];
  excerpt: string;
  forWhom?: string;
  inPractice?: string;
}) {
  const [mode, setMode] = useState<"short" | "long">(brief.length > 0 ? "short" : "long");
  return (
    <>
      {brief.length > 0 && (
        <div className="seg" role="group" aria-label="Режим чтения">
          <button type="button" aria-pressed={mode === "short"} onClick={() => setMode("short")}>⚡ За 30 сек</button>
          <button type="button" aria-pressed={mode === "long"} onClick={() => setMode("long")}>Подробно</button>
        </div>
      )}
      <div className="pane" key={mode}>
        {mode === "short" ? (
          <ol>
            {brief.map((b, i) => (
              <li key={i}><span className="num-dot">{i + 1}</span>{b}</li>
            ))}
          </ol>
        ) : (
          <div>
            <p>{excerpt}</p>
            <Link href={href} className="rd">Читать полностью →</Link>
          </div>
        )}
      </div>
      {(forWhom || inPractice) && (
        <div className="chg">
          <h3>Что это меняет</h3>
          {forWhom ? (
            <Link href={href + "#chto-menyaet"}>
              <b>Для кого</b>
              <p>{forWhom}</p>
            </Link>
          ) : null}
          {inPractice ? (
            <Link href={href + "#chto-menyaet"}>
              <b>На практике</b>
              <p>{inPractice}</p>
            </Link>
          ) : null}
        </div>
      )}
    </>
  );
}
