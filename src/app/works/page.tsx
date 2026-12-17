import Link from "next/link";
import type { Metadata } from "next";
import { projects } from "@/data/projects";
import ImageSlot from "@/components/ImageSlot";
import Reveal from "@/components/Reveal";
import Tag from "@/components/Tag";

export const metadata: Metadata = { title: "Works" };

export default function WorksPage() {
  return (
    <section className="container page-top">
      <div className="page-head grid">
        <h1 className="page-title line-mask">
          <span className="line">Works</span>
        </h1>
        <p className="label section-count">
          {String(projects.length).padStart(2, "0")}
        </p>
      </div>

      <ul className="card-grid">
        {projects.map((p) => (
          <li key={p.slug}>
            <Reveal>
              <Link
                href={`/works/${p.slug}/`}
                className={`card kind-${p.kind}`}
                data-cursor="보기 →"
              >
                <ImageSlot
                  src={p.thumbnail}
                  alt={`${p.title} 썸네일`}
                  label="썸네일"
                  ratio="16 / 10"
                />
                <div className="card-body">
                  <h2 className="line-mask">
                    <span className="line">{p.title}</span>
                  </h2>
                  <p className="muted">{p.summary}</p>
                  <p className="card-meta">
                    <Tag>{p.kind}</Tag>
                    <span className={p.period ? "" : "placeholder"}>
                      {p.period || "기간 입력 예정"}
                    </span>
                    <span>{p.role}</span>
                  </p>
                </div>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
