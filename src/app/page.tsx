import Link from "next/link";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import ImageSlot from "@/components/ImageSlot";
import MetaTable from "@/components/MetaTable";
import Reveal from "@/components/Reveal";
import HeroTitle from "@/components/HeroTitle";
import Tag from "@/components/Tag";

export default function Home() {
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      {/* 첫 화면: 이름, 한 줄 소개, 부연 */}
      <section className="hero container grid">
        <p className="label col-label">{profile.role}</p>
        <div className="hero-main">
          <HeroTitle parts={profile.headline} />
          <p className={`hero-sub ${profile.subline ? "" : "placeholder"}`}>
            {profile.subline || "[부연 1~2줄]"}
          </p>
        </div>
      </section>

      {/* 대표 프로젝트 */}
      <section className="container section">
        <div className="section-head grid">
          <Reveal className="col-label">
            <p className="label line-mask">
              <span className="line">Selected Works</span>
            </p>
          </Reveal>
          <p className="label section-count">
            {String(featured.length).padStart(2, "0")}
          </p>
        </div>

        <ol className="project-rows">
          {featured.map((p, i) => (
            <li key={p.slug}>
              <Reveal>
                <Link
                  href={`/works/${p.slug}/`}
                  className={`project-row grid kind-${p.kind}`}
                  data-cursor="보기 →"
                >
                  <span className="label row-index">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="row-title">
                    <Tag>{p.kind}</Tag>
                    <h2 className="line-mask">
                      <span className="line">{p.title}</span>
                    </h2>
                    <p className="muted">{p.summary}</p>
                  </div>
                  <MetaTable
                    className="row-meta"
                    rows={[
                      { label: "인원", value: p.team },
                      { label: "역할", value: p.role },
                    ]}
                  />
                  <div className="row-thumb">
                    <ImageSlot
                      src={p.thumbnail}
                      alt={`${p.title} 썸네일`}
                      label="썸네일"
                      ratio="16 / 10"
                    />
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="section-foot">
          <Link href="/works/" className="text-link">
            전체 프로젝트 보기 →
          </Link>
        </div>
      </section>
    </>
  );
}
