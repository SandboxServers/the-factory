// The CI workflow runs on every pull request, so it must hold no secret, no Environment and no
// trigger that runs with the base repository's rights. These checks read ci.yml as text.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const CI = readFileSync(new URL('../../../.github/workflows/ci.yml', import.meta.url), 'utf8');

test('ci.yml has no secret and no environment', () => {
  assert.doesNotMatch(CI, /secrets\./);
  assert.doesNotMatch(CI, /^\s*environment:/m);
});

test('ci.yml has no pull_request_target and no workflow_run trigger', () => {
  assert.doesNotMatch(CI, /pull_request_target/);
  assert.doesNotMatch(CI, /workflow_run/);
});

test('ci.yml runs on ubuntu-latest only', () => {
  const runners = [...CI.matchAll(/runs-on:\s*(\S+)/g)].map((m) => m[1]);
  assert.ok(runners.length > 0, 'ci.yml names no runner');
  for (const runner of runners) assert.equal(runner, 'ubuntu-latest');
});

test('ci.yml has read-only permissions and no write grant', () => {
  assert.match(CI, /^permissions:\n {2}contents: read$/m);
  assert.doesNotMatch(CI, /:\s*write\b/);
});
