export type HeadlinePart =
  | { text: string; dim?: boolean; chip?: undefined }
  | { chip: string[]; text?: undefined; dim?: undefined };

// 이름, 소개 문장, 연락처 같은 개인 정보는 이 파일에서 관리한다.
// 비어 있는 값은 화면에 자리 표시로 나오거나(소개 문장), 아예 숨겨진다(링크, 이력서).

export const profile = {
  name: "",
  role: "Product Designer",
  /**
   * 랜딩 첫 화면의 큰 문장 (핵심 메시지, 미정).
   * 글 조각과 칩을 순서대로 이어 붙인다.
   * - { text } : 그냥 글 (회색). dim: true 면 더 옅은 회색.
   * - { chip } : 강조 단어. 검정 글자 + 형광펜 색, 단어와 색이 바뀐다.
   * 지금 값은 구조 확인용 자리 표시다.
   */
  headline: [
    { text: "[문장 앞부분]" },
    { chip: ["단어 1", "단어 2", "단어 3"] },
    { text: "[문장 가운데]", dim: true },
    { chip: ["단어 A", "단어 B"] },
    { text: "[문장 끝]" },
  ] as HeadlinePart[],
  /** 한 줄 소개 밑 부연 1~2줄 */
  subline: "",
  email: "",
  /** 예: [{ label: "LinkedIn", href: "https://..." }] */
  links: [] as { label: string; href: string }[],
  /** 이력서 PDF. public/ 아래 경로. 비어 있으면 버튼이 안 보인다. */
  resumeUrl: "",
};

// About 페이지 내용
export const about = {
  intro: "",
  ways: [
    { title: "인터뷰", body: "" },
    { title: "솔루션 도출", body: "" },
    { title: "화면 고도화", body: "" },
  ],
  /** 예: [{ label: "2024", value: "OO대학교 OO학과 졸업" }] */
  education: [] as { label: string; value: string }[],
  experience: [] as { label: string; value: string }[],
  tools: [] as string[],
};
