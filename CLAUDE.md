# ryanatkn.com

Personal site (`ryanatkn/ryanatkn.com`) — a SvelteKit app.

`src/routes/+layout.ts` prerenders every page and turns client-side rendering
off (`csr = false`), so nothing in a page hydrates. `/modules` turns it back on.

## Project & repo data

- `gitops.config.ts` — repos tracked by fuz_repos, fetched into the large
  generated `src/routes/repos.json` (don't hand-edit the JSON) by
  `gro task src/tasks/gitops_sync.task.ts`. The `src/tasks/gitops_*.task.ts`
  files make fuz_repos's tasks from its factories, passing the config and the
  programs each may run, and run by path with `gro task`.
  The stack's release cascade runs from this checkout: `gitops_plan.task.ts`
  shows what would publish, and `gitops_release.task.ts` runs a step. Publishing
  is the maintainer's.
- `src/lib/projects.gen.ts` — curated homepage project list (merges
  metadata from `repos.json`). Edit here, then `gro gen` to regenerate
  `src/lib/projects.ts`.
