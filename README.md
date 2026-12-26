# The Factory

The Factory is a set of GitHub workflows and hub code that triages, plans and
codes changes in a target repository from labelled issues and `/factory`
commands.

**Status: in construction. It serves no repository yet.** Nothing here runs
against a live repository; the workflows start only by dispatch and their jobs
are not wired up yet.

## Layout

- `factory/` is the hub code: the commands, the lanes and the tests.
- `plugins/cimmeria-factory/` is the plugin the first target uses.
- `.github/workflows/` holds the workflow files. Each one starts by dispatch only.
- `docs/architecture/` holds the design: `factory.md`, `factory-plan-lane.md`,
  `factory-code-lane.md` and `factory-issue-forms.md`.

## Running the tests

The tests run offline and need Node.js 22 (the version in `.nvmrc`).

```sh
npm run test:factory
node factory/upstream/sync.mjs check
```

A single test file runs with:

```sh
node --test --import ./factory/tests/setup.mjs factory/tests/<file>.test.mjs
```

## Where the design is

Start with [docs/architecture/factory.md](docs/architecture/factory.md). The
donor project and its local changes are described in
[NOTICE.md](NOTICE.md) and [factory/upstream/NOTICE.md](factory/upstream/NOTICE.md).

## Licence

MIT. See [LICENSE](LICENSE).
