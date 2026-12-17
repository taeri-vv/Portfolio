import Link from "next/link";
import { profile } from "@/data/profile";

// 공통 요소 제안: 위쪽에 얇게 고정되는 헤더.
// 왼쪽은 이름(홈으로), 오른쪽은 Works / About / Contact.
export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="header-name">
          {profile.name || "[이름]"}
        </Link>
        <nav className="header-nav" aria-label="주요 메뉴">
          <Link href="/works/">Works</Link>
          <Link href="/about/">About</Link>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
