// 프로젝트 데이터는 이 파일 한 곳에서 관리한다.
// 배열에 항목을 하나 추가하면 랜딩 / 목록 / 상세 페이지가 함께 생긴다.
// 비어 있는 값("" 또는 [])은 화면에 "입력 예정"으로 표시된다.
// 확인되지 않은 성과 수치는 넣지 않는다.

export type Project = {
  /** 주소에 쓰이는 이름. /works/{slug} */
  slug: string;
  title: string;
  /** 목록 카드에 들어가는 한 줄 요약 */
  summary: string;
  kind: "개인" | "팀";
  /** 예: "2025.03 – 2025.05" */
  period: string;
  /** 예: "1명", "5명" */
  team: string;
  role: string;
  tools: string[];
  /** 목록 썸네일. public/ 아래 경로. 예: "/works/yogiyo/thumb.jpg" */
  thumbnail: string;
  /** 상세 페이지 장표 이미지들. public/ 아래 경로를 순서대로. */
  slides: string[];
  /** slides 가 비어 있을 때 보여줄 빈 자리 개수 (뼈대 확인용) */
  placeholderSlides?: number;
  /** 랜딩에 대표 프로젝트로 보여줄지 */
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "yogiyo",
    title: "요기요",
    summary: "배달 앱의 탐색·비교 과정 개선",
    kind: "개인",
    period: "",
    team: "1명",
    role: "리서치, 기획, UI 디자인",
    tools: [],
    thumbnail: "",
    slides: [],
    placeholderSlides: 6,
    featured: true,
  },
  {
    slug: "walla",
    title: "왈라",
    summary: "폼 빌더 웹 서비스 개선",
    kind: "팀",
    period: "",
    team: "5명",
    role: "기획, 리서치, 디자인 참여",
    tools: [],
    thumbnail: "",
    slides: [],
    placeholderSlides: 6,
    featured: true,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1 || projects.length < 2) return undefined;
  return projects[(i + 1) % projects.length];
}
