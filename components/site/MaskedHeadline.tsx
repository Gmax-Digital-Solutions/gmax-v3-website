import type { CSSProperties, ElementType } from "react";

type Word = string | { text: string; color?: string };

/** Headline whose words rise out of masks on load (.w > span, staggered by --i). */
export function MaskedHeadline({
  as: Tag = "h1",
  words,
  className = "",
  style,
}: {
  as?: ElementType;
  words: Word[];
  className?: string;
  style?: CSSProperties;
}) {
  const label = words.map((w) => (typeof w === "string" ? w : w.text)).join(" ");
  return (
    <Tag className={`disp ${className}`} style={style} aria-label={label}>
      {words.map((w, i) => {
        const text = typeof w === "string" ? w : w.text;
        const color = typeof w === "string" ? undefined : w.color;
        return (
          <span key={i}>
            <span className="w" aria-hidden="true">
              <span style={{ ["--i" as string]: i, color }}>{text}</span>
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        );
      })}
    </Tag>
  );
}
