# about-me

포트폴리오 사이트 (Astro 6 + Tailwind CSS v4, Vercel 배포 예정).

## 개발

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # astro check + 정적 빌드 → dist/
```

## 내용 수정

- 프로필 · 서비스 · 경력 · 스킬: `src/data/profile.ts`
- 케이스 스터디: `src/content/work/<slug>.md` (한 파일 = 한 프로젝트, `/work/<slug>` 페이지 자동 생성)
  - 이미지: `src/assets/work/<slug>/`
  - `gallery`: 홈 카드의 "제품 화면 보기" 버튼으로 여는 스크린샷 목록
  - `live` / `repo`: 있을 때만 Visit / Source 버튼 표시
  - `confidential: true`: 사내 프로젝트 안내 문구 표시
- 스키마: `src/content.config.ts`

## 예전 사이트

Jekyll 이력서 사이트(2023)는 `legacy/`에 보관했습니다 (빌드에 포함되지 않음). 당시 상태는 git 태그 `legacy-jekyll`.


## Todo
-[ ] RAG 시스템 프론트 디자인 개선 (안내 영역과, 인용문 조항이 눈에 띄게 드러나지 않음)