# Website development

Static site built with Astro, Tailwind CSS and shadcn/ui (Base UI), served by Caddy. This file is separate from `README.md` because GitHub shows that one on the profile page.

```sh
npm install
npm run dev      # http://localhost:3000
npm run check    # type checks
npx playwright install chromium   # once, before the first test run
npm test         # browser and accessibility tests
```

## Editing content

| What | Where |
| --- | --- |
| Research interests, education, work, toolbox, setup | `src/site.ts` |
| Introduction | `src/pages/index.astro` |
| Projects | GitHub, with optional overrides in `src/content/projects.yaml` |
| Which topics belong to which area | `src/lib/areas.ts` |
| Technology links in project descriptions | `src/lib/technologies.ts` |
| Publications | `src/content/publications.yaml` |
| Colors | `src/styles/global.css` |

Projects are read from GitHub at build time. A repository is listed when one of its topics belongs to an area, so to add one, give it a description and a matching topic on GitHub, then rebuild. Forks and archived repositories are left out unless they have an entry in `projects.yaml`, where `hidden: true` also removes a repository from the site. If GitHub is unreachable, the build uses `src/data/github-snapshot.json`.

## Deploying

```sh
cp .env.example .env   # optional: email address and analytics
docker compose up --build -d
```

`.env` is read at build time, so rebuild after changing it. To run the tests against a running container built with `MAIL_ADDRESS=test@example.com`, use `BASE_URL=http://localhost:3000 npm test`.
