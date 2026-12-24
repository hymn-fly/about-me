This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal portfolio site (Korean UI) for a single owner, aimed at both prospective clients and interviewers. Static Astro site, to be deployed on Vercel.

## Commands

```sh
npm run dev       # dev server, http://localhost:4321
npm run build     # astro check (type + content schema validation) then static build → dist/
npm run preview   # serve dist/
npx astro check   # type/schema check only
npx astro sync    # regenerate content collection types after editing src/content.config.ts
```

There is no test suite or linter; `npm run build` is the verification step (it fails on schema violations in Markdown frontmatter and on missing images).

## Version constraints (see docs/adr.md)

- **Astro 6, not 7**: local Node is 22.22.x and Astro 7 requires >=22.23.4. Use Astro 6 APIs: `z` comes from `astro/zod` (not `astro:content`), collections must use the Content Layer `glob` loader, and `<Image>` crops by default when both width and height are given (use the `position` prop for the focal point).
- **`overrides.vite: ^7.3.8` in package.json is load-bearing**: without it `@tailwindcss/vite` resolves Vite 8 and the build fails with `Missing field 'tsconfigPaths'`. Remove/raise it only together with an Astro 7 upgrade.
- **Tailwind v4** via `@tailwindcss/vite`; there is no `tailwind.config.js`. Theme tokens and the dark variant live in `src/styles/global.css`.

## Architecture

Content and presentation are separated; most edits are content-only:

- `src/data/profile.ts` — name, headline, intro, links, `services`, `career`, `skills`. Drives the home page sections and the footer.
- `src/content/work/<slug>.md` — one file per project; schema in `src/content.config.ts`. Each file produces a home Work card and a `/work/<slug>` case study page (`src/pages/work/[slug].astro` via `getStaticPaths`). Almost every field is optional and the UI hides empty ones, so a project can be just `title`, `areas`, `order`.
  - `areas` = project-area badges (e.g. 백엔드, ML, AI); `tags` = tech-stack chips. Keep them distinct.
  - `order` sorts cards and the prev/next links.
  - Images go in `src/assets/work/<slug>/` and are referenced by relative path from frontmatter (validated by `image()`).
  - `cover` is optional and shown both at the top of the home card and on the case study page.
  - Case-study body headings (h2/h3) become the sticky table of contents (`Toc.astro`, IntersectionObserver highlight).

Key cross-file behaviors:

- **"제품 화면 보기" gallery**: shown on home cards (not on case study pages) when `gallery` is non-empty. It replaces a live-demo link because the projects have no live product. `WorkCard.astro` renders a button with `data-gallery-open="gallery-<slug>"` plus a `ScreenGallery` instance with the matching `id`. `ScreenGallery.astro` is a native `<dialog>` whose single bundled script uses document-level event delegation, so it supports many instances per page. Keep that id contract if you touch either side.
- **Theming**: `Base.astro` sets `html[data-theme]` in an inline pre-paint script (saved choice → OS preference) and owns the toggle. Use the semantic Tailwind colors (`bg-paper`, `bg-surface`, `text-ink`, `text-muted`, `border-edge`, `bg-accent`, `text-accent-ink`) and the `dark:` variant rather than raw colors, and the shared classes `.container-page .section .section-title .btn-primary .btn-secondary .area .tag`.
- Home page section ids (`#work`, `#services`, `#about`, `#skills`, `#contact`) are linked from the header nav in `Base.astro` and from case study pages.

## Repo layout notes

- `legacy/` holds the retired Jekyll resume site (content reference only; not built). The pre-migration state is the git tag `legacy-jekyll`.
- `docs/adr.md` records version/tooling decisions; add new ADRs there.
- Company projects are marked `confidential: true`; screenshots of internal products must be masked before being added.


## Content Rule
- When a body paragraph spans two or more lines, add `&emsp;` at the very beginning of the paragraph for a four-space first-line indent.
- text explain about image should follow the image. First display the image and explain it by text.

## Reference
- job application documents folder: /Users/gilgeun-o/Desktop/채용지원
- Virtual Office code repo path: /Users/gilgeun-o/Downloads/VirtualOffice_WebServer
- finance-document-rag repo path : ~/Desktop/Projects/finance-documents-rag
