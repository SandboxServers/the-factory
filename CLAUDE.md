# Agent rules for the-factory

The-factory is the code home of the factory: the workflows, the commands and the tests
that run agent work on other repositories. Read this file before you change anything.

## Rules

3. No `git stash`, no `git worktree prune`, no push. Commit locally and name each path.
4. LF line endings for every file in the-factory.
5. Files: 500 lines soft limit, 700 hard limit.
6. Tests run offline. Never call GitHub from a test, and never create anything on GitHub.
7. Never print a secret, a token or its length. No host name, IP address or account name in a
   file, except the code-owner login in `CODEOWNERS`.
8. Do not change the text `cimmeria-factory` anywhere: comments on live issues hold it.
9. Every test you add must fail when your change is reverted. Try it, and write the result in the report.
11. Files under `factory/` that came from the donor (`factory/commands`, `factory/lib`, and the
    others listed in `factory/upstream/manifest.json`) are changed by hand and then recorded with
    `node factory/upstream/sync.mjs record-local --dest <file> --id L<n> --why "<text>"`. Use the
    next free number, L20 or higher. `node factory/upstream/sync.mjs check` must pass.

## Checks

Run them from the root of the clone, in this order:

1. The new or changed test files: `node --test --import ./factory/tests/setup.mjs <file>`
2. `npm run test:factory`
3. `node factory/upstream/sync.mjs check`

## Factory rules

- A factory workflow starts by dispatch only. No pull request, push or comment trigger.
- No cache action in a factory workflow.
- This repository is public: no host name, no private repository, no private address in any file.
- The-factory never serves itself. It works on other repositories, and its own changes are
  reviewed by a code owner like any other change.
- `ci.yml` holds no secret, no Environment and read-only permissions. Keep it that way.
