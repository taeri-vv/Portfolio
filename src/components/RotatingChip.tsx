"use client";

import { useEffect, useState } from "react";

// 포인트 색은 코랄 하나. 색을 더 쓰고 싶으면 여기에 추가하면 번갈아 바뀐다.
const COLORS = ["var(--c-coral)"];

// 문장 안에서 강조하는 단어. 일정 간격으로 단어가 바뀐다.
export default function RotatingChip({
  words,
  interval = 2200,
  colorOffset = 0,
}: {
  words: string[];
  interval?: number;
  colorOffset?: number;
}) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (words.length < 2) return;
    const t = setInterval(() => setI((v) => (v + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);

  const color = COLORS[(i + colorOffset) % COLORS.length];

  return (
    <span
      className="chip"
      style={{ ["--hl" as string]: color }}
      aria-label={words.join(", ")}
    >
      <span className="chip-word" key={i} aria-hidden>
        {words[i]}
      </span>
    </span>
  );
}
