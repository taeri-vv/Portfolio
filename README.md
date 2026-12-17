# Portfolio

프로덕트 디자이너 포트폴리오 사이트. Next.js 정적 빌드, Vercel 배포.

## 로컬에서 실행

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인.

## 빌드

```bash
npm run build
```

결과물은 `out/` 폴더에 정적 파일로 나온다. Vercel이 아닌 곳(GitHub Pages 등)에도 이 폴더를 그대로 올릴 수 있다.

## 배포

GitHub 저장소를 Vercel에 연결해 두면, `main` 브랜치에 push할 때마다 자동으로 배포된다.

## 폴더 구조

```
docs/                    브리프, 디자인 노트 (사이트에는 안 나옴)
public/
  fonts/                 Clash Grotesk 폰트 파일 넣는 곳
  works/{slug}/          프로젝트별 썸네일, 장표 이미지 넣는 곳
src/
  data/
    projects.ts          프로젝트 데이터 (여기만 고치면 목록·상세가 바뀜)
    profile.ts           이름, 한 줄 소개, 연락처, About 내용
  components/            헤더, 푸터, 이미지 자리, 정보 표, 스크롤 등장 효과
  app/
    page.tsx             랜딩 (/)
    about/page.tsx       소개 (/about)
    works/page.tsx       목록 (/works)
    works/[slug]/page.tsx 상세 (/works/{slug})
    tokens.css           디자인 토큰 (색, 폰트, 크기, 여백, 움직임 값)
    globals.css          화면 스타일 (tokens.css 변수를 씀)
```

## 새 프로젝트 추가하는 방법

1. `public/works/{slug}/` 폴더를 만들고 썸네일과 장표 이미지를 넣는다. 이미지는 넣기 전에 용량을 줄인다 (자동 최적화를 쓰지 않음).
2. `src/data/projects.ts` 의 `projects` 배열에 항목을 하나 추가한다.
   - `slug`: 주소에 쓰일 영문 이름 (예: `"newproject"` → `/works/newproject`)
   - `thumbnail`: `"/works/newproject/thumb.jpg"`
   - `slides`: `["/works/newproject/01.jpg", "/works/newproject/02.jpg", ...]` 순서대로
   - `featured: true` 이면 랜딩의 Selected Works 에도 나온다.
3. 끝. 목록 카드와 상세 페이지가 자동으로 생긴다.

비어 있는 값(`""`, `[]`)은 화면에 "입력 예정"으로 표시된다.

## 폰트

- 한글: Pretendard — npm 패키지 `pretendard` 로 불러온다 (`src/app/layout.tsx`).
- 영문: Clash Grotesk — Fontshare에서 받은 `ClashGrotesk-Variable.woff2` 를 `public/fonts/` 에 넣으면 적용된다. 파일이 없으면 Pretendard 로 보인다.

## 작업 규칙

- 확인되지 않은 성과 수치는 쓰지 않는다.
- 레퍼런스 사이트의 문구, 이미지, 로고, 일러스트, 폰트는 가져오지 않는다. 출처는 `docs/design-notes.md` 에 기록한다.
- 무거운 스크롤 연출은 쓰지 않는다. 가벼운 등장 애니메이션(`src/components/Reveal.tsx`)만 쓴다.
- 서버가 필요한 Next.js 기능(서버 함수, 이미지 최적화, Cache Components 등)은 쓰지 않는다. `next.config.ts` 의 `output: "export"` 를 유지한다.
