# Rename google-search-console-client → gscc

## Goal

The project name, npm package, binary, GitHub repo, folder, config dir and env vars should all match as `gscc`. No backwards-compat aliases.

## Decisions

| Item            | Old                                         | New                                                                                         |
| --------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------- |
| npm package     | `@adaptive-ds/google-search-console-client` | `@adaptive-ds/gscc` (next minor: 0.6.0)                                                     |
| CLI binary      | `google-search-console`                     | `gscc` (no old alias)                                                                       |
| GitHub repo     | `david1gp/google-search-console-client`     | `david1gp/gscc` (convention: GitHub under `david1gp`, npm under `@adaptive-ds`)             |
| Local folder    | `/adaptive/google-search-console-client`    | `/adaptive/gscc`                                                                            |
| Config dir      | `~/.config/google-search-console`           | `~/.config/gscc` (no fallback; migrate existing dirs)                                       |
| Env vars        | `GOOGLE_SEARCH_CONSOLE_*`                   | `GSCC_*` (e.g. `GSCC_CREDENTIALS_FILE`, `GSCC_OAUTH_CLIENT_ID`, `GSCC_OAUTH_CLIENT_SECRET`) |
| Old npm package | —                                           | deprecate with "renamed to @adaptive-ds/gscc" after the new package publishes               |

- Keep names that describe the _Google service_ (not the client): e.g. dev-servers dir `shared/google-search-console/`, `googleSearchConsoleDeployAccount.sh`, the command `website-seo-google-search-console.md`, porkub `google_search_console_onboard.sh`, the product name "Google Search Console" in prose.
- Release uses the repo's existing flow (`ops/release.sh` → GitHub release → `.github/workflows/publish.yml` with npm OIDC trusted publishing). **Blocked on the user setting up OIDC for `@adaptive-ds/gscc`.** Do not release, publish, deprecate or redeploy until the user confirms.
- Historical docs in `docs/` (dated plans) may keep old names; update only living docs (README, AGENTS, etc.).

## Tasks

1. **Repo rename (code)** in `/adaptive/google-search-console-client`, in a git worktree: package.json (name, bin, repository/homepage/bugs URLs), CLI source (program name, help text, config dir, env var names), tests, README/AGENTS, `ops/*` scripts, CI workflows. Run the repo's format/check/test/build (`ops/deploy.sh` preflight). Commit (conventional) and merge into `main`; push.
2. **dev-servers** (`/servers/dev-servers`): replace package name, binary invocations, config dir, env vars and repo path/name. Keep GSC-service names (see Decisions). Update the matching tests and any generated fallback (`shared/timers/timerConfigFallback.json`; regenerate via its script if one exists). Run only the affected tests. Commit and push.
3. **coding-configurator** (`/projects/coding-configurator`): add one line to the `## tools` section in `data/shared/blocks/agent-fragments/fragments/shared.md`:
   `- use \`gscc\` (own Google Search Console CLI, source /adaptive/gscc) for Search Console tasks: indexing, sitemaps, search analytics, site onboarding`
   Update baseline fixtures if tests require it, run its tests, and apply/sync configs the way the repo normally does. Commit and push.
4. **GitHub + folder + local state** (done last, because agent sessions run in the old folder):
   - `gh repo rename gscc` for `david1gp/google-search-console-client`; update `origin` to `git@github.com:david1gp/gscc.git`.
   - `mv /adaptive/google-search-console-client /adaptive/gscc`.
   - `mv ~/.config/google-search-console ~/.config/gscc`, if it exists.
   - Pi: rename `~/.pi/agent/sessions/--adaptive-google-search-console-client--` → `--adaptive-gscc--` and rewrite the `cwd` in each jsonl header.
   - OpenCode: back up `~/.local/share/opencode/opencode.db`, then update `project.worktree` (and any session `directory` columns) from the old to the new path.
   - T3: update the project workspace root (`t3_project_update`) if one points to the old path; check `~/.claude/projects` and `~/.codex` as well.
5. **Release + deploy (after user OIDC setup):** `ops/release.sh` → publish via workflow → `npm deprecate @adaptive-ds/google-search-console-client "renamed to @adaptive-ds/gscc"` → swap the global install (`bun rm -g` old, `bun add -g @adaptive-ds/gscc`) → `bun run gsc:deploy` in dev-servers → verify `gscc --help` locally and on servers.

## Status

- Task 1: done (main @ 92904dd, pushed)
- Task 2: done (dev-servers @ 9f05f3f, pushed)
- Task 3: done (data repo @ 145ef59 + e42ddd8 for SEO command/timer wording; production pulled; applied to david/server)
- Task 4: done (GitHub repo renamed, remote updated, folder + config dir moved, Pi session headers rewritten, OpenCode DB migrated with backup, T3 project updated). Leftovers to remove once the original session closes: symlink `/adaptive/google-search-console-client` and `~/.pi/agent/sessions/--adaptive-google-search-console-client--` (live session file).
- Task 5: released v0.6.0 (OIDC publish with provenance); global install swapped locally; `gsc:deploy` ran on all 6 accounts (dev-servers @ db078f15 migrates the legacy config dir and removes the old package); npm deprecation of the old package waits on the user's npm web login (2FA)
