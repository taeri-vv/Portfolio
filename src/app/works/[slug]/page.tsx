import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects, getProject, getNextProject } from "@/data/projects";
import ImageSlot from "@/components/ImageSlot";
import MetaTable from "@/components/MetaTable";
import Reveal from "@/components/Reveal";
import { overviewRows } from "@/components/ProjectMeta";
import Tag from "@/components/Tag";

// projects.ts 에 있는 프로젝트만 페이지로 만든다.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return { title: p ? p.title : "Works" };
}

export default async function WorkDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const next = getNextProject(slug);

  // 장표 이미지가 아직 없으면 빈 자리를 보여준다.
  const slides: (string | undefined)[] =
    p.slides.length > 0
      ? p.slides
      : Array.from({ length: p.placeholderSlides ?? 4 }, () => undefined);

  return (
    <article className="container page-top">
      <Link href="/works/" className="label back-link">
        ← Works
      </Link>

      {/* 제목 + 개요 표 (상세 페이지에서 유일한 글 영역) */}
      <header className="detail-head grid">
        <div className="detail-title">
          <Tag>{p.kind}</Tag>
          <h1 className="line-mask">
            <span className="line">{p.title}</span>
          </h1>
          <p className="muted">{p.summary}</p>
        </div>
        <MetaTable className="detail-meta" rows={overviewRows(p)} />
      </header>

      {/* 장표 이미지 */}
      <div className="slides">
        {slides.map((src, i) => (
          <Reveal key={i}>
            <ImageSlot
              src={src}
              alt={`${p.title} 장표 ${i + 1}`}
              label={`장표 ${i + 1}`}
            />
          </Reveal>
        ))}
      </div>

      {next && (
        <Link href={`/works/${next.slug}/`} className="next-project grid">
          <span className="label col-label">Next</span>
          <span className="next-title">{next.title} →</span>
        </Link>
      )}
    </article>
  );
}
