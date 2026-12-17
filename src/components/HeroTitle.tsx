"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { HeadlinePart } from "@/data/profile";

const INTERVAL = 2200;

// 히어로 문장 + 렌즈.
// 문장은 연한 회색(강조 단어만 검정)으로 두고, 마우스를 올리면 동그란 렌즈가 따라다닌다.
// 렌즈 안에서는 같은 문장이 진하고 조금 크게 보인다.
// 렌즈 층은 같은 문장을 한 번 더 그린 것이고, 강조 단어도 같은 순번으로 바뀐다.
// 터치 기기와 '움직임 줄이기' 설정에서는 렌즈 없이 문장만 보인다.
export default function HeroTitle({ parts }: { parts: HeadlinePart[] }) {
  const [tick, setTick] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setInterval(() => setTick((v) => v + 1), INTERVAL);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const loop = () => {
      cx += (x - cx) * 0.35;
      cy += (y - cy) * 0.35;
      el.style.setProperty("--lx", `${cx}px`);
      el.style.setProperty("--ly", `${cy}px`);
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x = e.clientX - r.left;
      y = e.clientY - r.top;
    };
    const onEnter = (e: PointerEvent) => {
      onMove(e);
      cx = x;
      cy = y;
      el.classList.add("lens-on");
    };
    const onLeave = () => el.classList.remove("lens-on");

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.classList.add("lens-ready");
    raf = requestAnimationFrame(loop);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  const render = (layer: "base" | "lens") =>
    parts.map((part, i) =>
      part.chip ? (
        <span className="chip" key={i}>
          <span className="chip-word" key={tick % part.chip.length}>
            {part.chip[tick % part.chip.length]}
          </span>
        </span>
      ) : (
        <span key={`${layer}-${i}`} className={part.dim ? "dim" : "plain"}>
          {" "}
          {part.text}{" "}
        </span>
      )
    );

  const label = parts
    .map((p) => (p.chip ? p.chip.join(" / ") : p.text))
    .join(" ");

  return (
    <div className="hero-lens" ref={wrap} style={{} as CSSProperties}>
      <h1 className="hero-title" aria-label={label}>
        <span aria-hidden>{render("base")}</span>
      </h1>
      <p className="hero-title lens-layer" aria-hidden>
        {render("lens")}
      </p>
    </div>
  );
}
