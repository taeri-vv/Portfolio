"use client";

import { useEffect, useRef, useState } from "react";

// data-cursor="보기" 같은 속성이 있는 요소 위에 마우스를 올리면
// 커서 옆에 색 동그라미가 따라다닌다. 색은 그 요소의 --hl 값(개인 라임, 팀 피치 핑크).
// 터치 기기에서는 숨긴다.
export default function CursorLabel() {
  const ref = useRef<HTMLDivElement>(null);
  const [text, setText] = useState("");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;

    const loop = () => {
      // 빠르게 따라붙도록 보간 비율을 높게
      cx += (x - cx) * 0.45;
      cy += (y - cy) * 0.45;
      el.style.transform = `translate(${cx + 10}px, ${cy + 10}px)`;
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor]"
      );
      const label = target?.dataset.cursor ?? "";
      setText(label);
      if (target) {
        const color = getComputedStyle(target).getPropertyValue("--hl").trim();
        if (color) el.style.setProperty("--cursor-bg", color);
      }
      el.classList.toggle("is-on", Boolean(label));
    };

    window.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="cursor-label" aria-hidden>
      {text || "보기"}
    </div>
  );
}
