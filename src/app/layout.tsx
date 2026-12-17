import type { Metadata } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./tokens.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CursorLabel from "@/components/CursorLabel";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: profile.name ? `${profile.name} — ${profile.role}` : profile.role,
  description: "프로덕트 디자이너 포트폴리오",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <CursorLabel />
      </body>
    </html>
  );
}
