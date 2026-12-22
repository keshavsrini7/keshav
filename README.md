# Portfolio

A personal site for a designer or developer: a counted preloader, an
oversized name, a services marquee, a selected-work grid with parallax and a
cursor-following label, an about teaser, an expanding services list, rotating
testimonials and a contact section with a working form. Each project has a
case-study page with a next-project link, and there is a full about page.

## Run it

```sh
bun install
bun run dev        # http://localhost:5173
bun run build      # dist/client (assets) + dist/portfolio/index.js (Worker)
```

## Make it yours

- `src/data/site.ts` is the whole site: your name, role, location, socials,
  projects, services, testimonials and experience. Images live in
  `public/images`; each project has one cover and the case-study page crops it
  for detail shots until you add more.
- `src/app/pages/*` are the three pages; `src/app/components/motion.tsx` holds
  the reusable animation pieces (masked line reveals, parallax, magnetic
  buttons, the rotating badge).
- `src/styles.css` holds the tokens: a paper canvas, ink text, one electric
  accent, Bricolage Grotesque for display type. Everything rounded is a
  squircle via `corner-shape`; true circles use `.round`.
- `src/worker/index.ts` receives the contact form at `/api/contact`. Forward
  it to your inbox with an email API (key in Sites → Secrets) or save it to D1.

Motion respects `prefers-reduced-motion`, and the preloader runs once per tab.

## Deploy to GitHub Pages

GitHub Pages serves the `gh-pages` branch at
https://keshavsrini7.github.io/keshavsrinivasan/. To publish a new build:

```sh
bun run build:pages          # writes dist/client with the /keshavsrinivasan/ base
git worktree add --detach /tmp/ghp
cd /tmp/ghp && git checkout --orphan gh-pages && git rm -rf .
cp -R <project>/dist/client/. .
touch .nojekyll && git add -A && git commit -m "Deploy" && git push origin gh-pages
git -C <project> worktree remove --force /tmp/ghp
```

## Resume

The resume source is `resume/resume.html` (A4, print CSS, fonts loaded from
`node_modules`). The generated PDF lives at `public/Keshav_Srinivasan_Resume.pdf`
so it is served with the site. Regenerate it after editing:

```sh
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --disable-gpu --no-pdf-header-footer \
  --user-data-dir=/tmp/chrome-resume-profile \
  --print-to-pdf="$PWD/public/Keshav_Srinivasan_Resume.pdf" \
  "file://$PWD/resume/resume.html"
```
