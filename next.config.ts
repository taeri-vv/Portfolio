import type { NextConfig } from "next";

// 정적 사이트로 빌드한다 (out/ 폴더). Vercel 외 다른 곳으로도 옮길 수 있게
// 서버가 필요한 기능은 쓰지 않는다.
// Cache Components / Partial Prefetching 은 정적 빌드에서 지원되지 않아 끈다.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
