// 개인 / 팀 구분 태그. 색은 globals.css 의 .tag-개인, .tag-팀.
export default function Tag({ children }: { children: string }) {
  return <span className={`tag tag-${children}`}>{children}</span>;
}
