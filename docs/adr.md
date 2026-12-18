# Architecture Decision Records

## ADR-001. Astro 6 사용 (Astro 7 대신)

- 날짜: 2026-12-18
- 상태: 채택

### 배경

포트폴리오 사이트를 Jekyll(`sproogen/modern-resume-theme`)에서 Astro + Tailwind CSS로 옮기면서 Astro 버전을 정해야 했다. 작성 시점의 최신 버전은 Astro 7.5.2였다.

### 결정

Astro **6.x** (`astro@^6.4.8`)를 쓴다.

### 이유

- Astro 7은 Node.js `>=22.23.4`를 요구한다. 로컬 개발 환경의 Node.js는 `22.22.2`라서 Astro 7 CLI가 실행되지 않았다 (`Node.js v22.22.2 is not supported by Astro!`).
- Astro 6은 Node.js `>=22.12.0`을 지원해서 지금 환경에서 바로 동작한다.
- 이 사이트가 쓰는 기능(Content Layer API 기반 content collections, `image()` 스키마, `getStaticPaths()` 정적 페이지 생성, `astro:assets`)은 Astro 6에서 모두 지원된다.
- 개발 환경의 Node.js를 바꾸는 것보다 Astro 버전을 낮추는 쪽이 영향 범위가 작다.

### 결과

- Astro 6 규칙을 따른다. `z`는 `astro:content`가 아니라 `astro/zod`에서 가져온다. legacy content collections는 쓸 수 없다.
- Node.js를 22.23.4 이상으로 올리면 Astro 7로 업그레이드할 수 있다. 업그레이드할 때는 ADR-002의 Vite 고정도 함께 검토한다.

---

## ADR-002. Vite 7로 버전 고정 (npm `overrides`)

- 날짜: 2026-12-18
- 상태: 채택

### 배경

Tailwind CSS v4를 `@tailwindcss/vite`(4.3.5)로 붙였더니 `astro build`가 다음 오류로 실패했다.

```
[@tailwindcss/vite:generate:build] Missing field 'tsconfigPaths' on BindingViteResolvePluginConfig.resolveOptions
```

`node_modules`에 Vite가 두 버전 설치되어 있었다.

- `astro@6.4.8` → `vite@7.3.8`
- `@tailwindcss/vite@4.3.5` → `vite@8.4.4` (rolldown 기반). 처음 Astro 7 설치를 시도할 때 최상위에 올라간 버전이 남아 있었다.

Tailwind 플러그인이 Vite 8 내부 API로 Astro의 Vite 7 설정을 다루다가 충돌했다.

### 결정

`package.json`의 npm `overrides`로 모든 패키지가 Astro와 같은 Vite 7을 쓰게 한다.

```json
"overrides": {
  "vite": "^7.3.8"
}
```

### 이유

- `@tailwindcss/vite`의 peer dependency는 `vite: ^5.2.0 || ^6 || ^7 || ^8`이라 Vite 7에서도 정식으로 지원된다.
- Astro 6이 Vite 7을 기준으로 만들어졌으므로, Astro에 맞추는 것이 가장 안전하다.
- Tailwind 플러그인 버전을 낮추는 방법보다 Tailwind 최신 기능을 그대로 쓸 수 있다.

### 결과

- `npm ls vite`에서 모든 패키지가 `vite@7.3.8` 하나로 정리되고, `npm run build`가 통과한다.
- Astro 7(Vite 8 기반)로 업그레이드할 때는 이 `overrides`를 제거하거나 `^8`로 바꿔야 한다. 그대로 두면 Astro 7과 충돌한다.

---

## ADR-003. Tailwind CSS v4 (`@tailwindcss/vite`)

- 날짜: 2026-12-18
- 상태: 채택

### 결정

Tailwind CSS **v4** (`tailwindcss@^4.3.5`)를 공식 Vite 플러그인 `@tailwindcss/vite`로 붙인다 (`npx astro add tailwind`). `@astrojs/tailwind` 통합은 쓰지 않는다.

### 이유

- Astro 공식 문서가 Astro 5.2 이상에서 Tailwind 4를 붙이는 방법으로 Vite 플러그인을 안내한다.
- v4는 `@theme`와 `@custom-variant`로 CSS 안에서 디자인 토큰과 다크 모드 변형을 정의할 수 있어 별도 `tailwind.config.js`가 필요 없다 (`src/styles/global.css`).
