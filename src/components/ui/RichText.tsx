import { Fragment, type ReactNode } from "react";

export type Token = { text: string; style: "plain" | "bold" | "accent" | "accent2" };

/** Split a string on `**bold**`, `*accent*` and `~secondary accent~` markers. */
export function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|~(.+?)~/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(input))) {
    if (m.index > last) tokens.push({ text: input.slice(last, m.index), style: "plain" });
    tokens.push(
      m[1] ? { text: m[1], style: "bold" } : m[2] ? { text: m[2], style: "accent" } : { text: m[3], style: "accent2" },
    );
    last = re.lastIndex;
  }
  if (last < input.length) tokens.push({ text: input.slice(last), style: "plain" });
  return tokens;
}

export const tokenClass: Record<Token["style"], string> = {
  plain: "",
  bold: "font-semibold text-white",
  accent: "font-serif italic text-accent",
  accent2: "text-accent-2",
};

/** Render config text with `*accent*` / `**bold**` formatting and `\n` breaks. */
export default function RichText({ text }: { text: string }): ReactNode {
  return text.split("\n").map((line, i, arr) => (
    <Fragment key={i}>
      {tokenize(line).map((t, j) =>
        t.style === "plain" ? (
          <Fragment key={j}>{t.text}</Fragment>
        ) : (
          <span key={j} className={tokenClass[t.style]}>
            {t.text}
          </span>
        ),
      )}
      {i < arr.length - 1 && <br />}
    </Fragment>
  ));
}
