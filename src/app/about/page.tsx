import type { Metadata } from "next";
import { about } from "@/data/profile";
import MetaTable from "@/components/MetaTable";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = { title: "About" };

function Ph({ text, fallback }: { text: string; fallback: string }) {
  return <span className={text ? "" : "placeholder"}>{text || fallback}</span>;
}

export default function AboutPage() {
  return (
    <div className="container page-top">
      <div className="page-head grid">
        <h1 className="page-title line-mask">
          <span className="line">About</span>
        </h1>
      </div>

      {/* 자기소개 */}
      <section className="about-block grid">
        <p className="label col-label">자기소개</p>
        <p className="about-intro">
          <Ph text={about.intro} fallback="[자기소개 작성 예정]" />
        </p>
      </section>

      {/* 일하는 방식 */}
      <Reveal className="about-block grid">
        <p className="label col-label">일하는 방식</p>
        <ol className="ways">
          {about.ways.map((w, i) => (
            <li key={w.title}>
              <span className="label">{String(i + 1).padStart(2, "0")}</span>
              <h2>{w.title}</h2>
              <p className="muted">
                <Ph text={w.body} fallback="[작성 예정]" />
              </p>
            </li>
          ))}
        </ol>
      </Reveal>

      {/* 이력 · 교육 · 툴 */}
      <Reveal className="about-block grid">
        <p className="label col-label">이력 · 교육 · 툴</p>
        <div className="about-lists">
          <div>
            <h3 className="label">교육</h3>
            <MetaTable
              rows={
                about.education.length
                  ? about.education
                  : [{ label: "기간", value: "" }]
              }
            />
          </div>
          <div>
            <h3 className="label">경험</h3>
            <MetaTable
              rows={
                about.experience.length
                  ? about.experience
                  : [{ label: "기간", value: "" }]
              }
            />
          </div>
          <div>
            <h3 className="label">툴</h3>
            <p className={about.tools.length ? "" : "placeholder"}>
              {about.tools.length ? about.tools.join(", ") : "입력 예정"}
            </p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
