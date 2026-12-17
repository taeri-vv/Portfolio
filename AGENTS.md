# AGENTS.md — 포트폴리오 사이트 작업 규칙

AI 도구(Cursor, Codex, Claude Code 등)가 이 프로젝트를 고칠 때 따르는 규칙입니다.
사람이 매번 설명하지 않도록 여기에 모아 둡니다.

## 프로젝트

- 신입 프로덕트 디자이너의 포트폴리오 사이트. 보는 사람은 채용 담당자
- 톤: 구조적인, 정연한, 모던한
- 페이지: 랜딩 `/`, 목록 `/works`, 상세 `/works/[slug]`, 소개 `/about`

## 스택과 명령어

- Next.js 16 (App Router) + React 19 + TypeScript
- 스타일은 일반 CSS. Tailwind, CSS-in-JS, UI 라이브러리 없음
- 정적 사이트로 빌드 (`output: "export"`), 배포는 Vercel
- 서버 기능(API, 서버 함수, DB, 로그인)과 Vercel 전용 기능은 쓰지 않음

```bash
npm install     # 처음 한 번
npm run dev     # 개발 서버 (http://localhost:3000)
npm run lint    # 고친 뒤 확인
npm run build   # 고친 뒤 확인. out/ 폴더에 정적 파일이 생김
```

코드를 고친 뒤에는 `npm run lint`와 `npm run build`가 통과하는지 확인합니다.

## 폴더

| 위치 | 내용 |
|---|---|
| `src/app/tokens.css` | 디자인 토큰 (아래 참고) |
| `src/app/globals.css` | 화면 스타일 |
| `src/app/` | 페이지 |
| `src/components/` | 공통 컴포넌트 |
| `src/data/projects.ts` | 프로젝트 정보. 배열에 하나 추가하면 목록과 상세 페이지가 생김 |
| `src/data/profile.ts` | 이름, 소개 문장, 연락처, 소개 페이지 내용 |
| `public/fonts/` | Clash Grotesk 폰트 파일 |
| `public/works/` | 프로젝트 이미지 |
| `docs/` | 기획·디자인 기록 (브리프, 디자인 노트, 시안 정리) |

## 디자인 토큰

- 색, 폰트, 글자 크기, 여백, 모서리, 움직임 값은 **`src/app/tokens.css`의 `:root` 변수**로만 정합니다.
- `layout.tsx`에서 `tokens.css`를 `globals.css`보다 먼저 불러옵니다.
- `globals.css`와 컴포넌트에서는 `var(--fg)`, `var(--fs-body)`처럼 변수를 가져다 씁니다. 새 값이 필요하면 `tokens.css`에 변수를 추가합니다.
- Tailwind를 쓰지 않으므로 Tailwind 설정 파일과 연결하지 않습니다.

주요 토큰:

| 변수 | 값 | 용도 |
|---|---|---|
| `--bg` / `--fg` | #EEF0F3 / #0E0E0E | 쿨한 밝은 회색 바탕 / 글자 |
| `--muted` | #7C818A | 보조 글자, 라벨 |
| `--faint` | #B9BEC7 | 히어로 문장 (렌즈로 들여다보는 연한 글자) |
| `--line` | #D9DDE3 | 구분선 |
| `--slot` / `--slot-label` | #E2E5EA / #A3A9B3 | 빈 이미지 자리 |
| `--accent` | `--c-lemon` #FCE98E | **포인트 색. 면(렌즈, 커서, 그라데이션)에만 쓰고 글자 색으로는 안 씀** |
| `--font-display` | Clash Grotesk → Pretendard | 영문 제목, 메뉴, 큰 문장 |
| `--font-body` | Pretendard | 한글, 본문 |
| `--ease` / `--dur` | cubic-bezier(0.2, 0.8, 0.2, 1) / 0.35s | 움직임 |

팔레트의 다른 색(`--c-coral`, `--c-lime` 등)은 변수로만 남아 있고 지금은 쓰지 않습니다.

## 디자인 규칙

- 쿨한 밝은 회색 바탕 + 검정 글자. 포인트 색은 노랑 하나이고 면으로만 씀
- 포인트 색을 쓰는 곳: 히어로 렌즈, 히어로 뒤 그라데이션, 프로젝트 위 커서 동그라미
- 히어로 문장은 연한 회색, 강조 단어는 검정. 마우스를 올리면 렌즈로 들여다본 부분만 진하고 크게 보임 (`HeroTitle.tsx`). 이 사이트의 대표 장치라 다른 곳에 렌즈를 더 늘리기 전에 먼저 물어볼 것
- 강조에 형광펜 배경, 상자형 태그, 알약 모양 칩을 쓰지 않습니다
- 폰트는 Clash Grotesk(영문)와 Pretendard(한글) 두 개만. 다른 서체를 추가하지 않습니다
- 상세 페이지는 맨 위 제목·개요 표만 글이고, 나머지는 장표 이미지로만 구성합니다
- 움직임은 빠르고 가볍게 (0.3~0.4초). 화면을 붙잡는 스크롤 연출, 로딩 화면, 페이지 전환 막은 쓰지 않습니다

## 내용 규칙

- 정해지지 않은 내용(이름, 소개 문장, 이메일, 기간, 툴, 이미지)은 `[이름]`처럼 자리 표시로 두고 **지어내지 않습니다**
- 확인되지 않은 경력, 성과, 수치를 쓰지 않습니다
- 문장은 짧게, 한 문단 3문장 이내. 과한 수식어, 추상적인 표현, AI식 상투어를 쓰지 않습니다

## 작업 방식

- 새 디자인 요소나 구조 변경은 **바로 넣지 말고 먼저 물어봅니다**
- 레퍼런스 사이트의 문구, 이미지, 로고, 일러스트, 폰트를 가져오지 않습니다. 참고한 출처는 `docs/design-notes.md`에 기록합니다
- 디자인을 바꾸면 무엇을 바꿨는지 `docs/design-notes.md`에 한 줄 남깁니다
- `.env` 파일, API 키, 개인 연락처를 커밋하지 않습니다

---

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
