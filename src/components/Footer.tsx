import { profile } from "@/data/profile";

// 공통 요소 제안: 연락처는 모든 페이지 맨 아래 푸터에 둔다.
// 랜딩의 "연락처" 섹션도 이 푸터가 맡는다.
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer" id="contact">
      <div className="container grid">
        <p className="label col-label">Contact</p>
        <div className="footer-main">
          {profile.email ? (
            <a className="footer-email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          ) : (
            <span className="footer-email placeholder">[이메일]</span>
          )}
          <ul className="footer-links">
            {profile.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noreferrer">
                  {l.label} ↗
                </a>
              </li>
            ))}
            {profile.resumeUrl && (
              <li>
                <a href={profile.resumeUrl} download>
                  이력서 PDF ↓
                </a>
              </li>
            )}
          </ul>
        </div>
        <p className="label footer-copy">
          © {year} {profile.name || "[이름]"}
        </p>
      </div>
    </footer>
  );
}
