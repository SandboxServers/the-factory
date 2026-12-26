import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// Every factory workflow is started by the hub's dispatcher. Only `workflow_dispatch` or
// `workflow_call` may start one; `ci.yml` alone may also have `pull_request` and `push`.
// The `on:` block is read with the line rules the other wiring tests use, so no YAML parser.
const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
const wfDir = resolve(root, '.github/workflows');
const files = readdirSync(wfDir).filter((f) => /\.ya?ml$/.test(f)).sort();
const read = (f) => readFileSync(resolve(wfDir, f), 'utf8');

const RUN_NAME = 'run-name: factory ${{ inputs.intent_id }}';
const DISPATCH = [
  '  workflow_dispatch:',
  '    inputs:',
  '      intent_id: { description: Intent ID, required: true, type: string }',
  '      target: { description: Numeric repository ID, required: true, type: string }',
  "      issue: { description: Issue number, required: false, default: '', type: string }",
  "      comment_id: { description: Comment ID, required: false, default: '', type: string }",
];

// The lines of the `on:` block: from the bare `on:` line to the next line that starts at column 0 and is not a comment; comment lines are dropped.
// Returns null when there is no bare `on:` line, as in `on: [push]`.
function onBlock(text) {
  const lines = text.split(/\r?\n/);
  const start = lines.indexOf('on:');
  if (start < 0) return null;
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((l) => /^[^\s#]/.test(l));
  return (end < 0 ? rest : rest.slice(0, end)).filter((l) => l.trim() !== '' && !l.trim().startsWith('#'));
}

// The trigger names: the keys at two spaces of indent inside `on:`.
function triggersOf(block) {
  return block.filter((l) => /^ {2}\S/.test(l)).map((l) => l.trim().replace(/:$/, ''));
}

test('every workflow is started by dispatch or call only; ci.yml alone may have push and pull_request', () => {
  for (const f of files) {
    const block = onBlock(read(f));
    assert.ok(block, `${f}: no bare on: block`);
    const triggers = triggersOf(block);
    assert.ok(triggers.length > 0, `${f}: no trigger`);
    const allowed = f === 'ci.yml'
      ? ['workflow_dispatch', 'workflow_call', 'pull_request', 'push']
      : ['workflow_dispatch', 'workflow_call'];
    for (const t of triggers) assert.ok(allowed.includes(t), `${f}: trigger ${t}`);
  }
});

test('every workflow_dispatch file has the four inputs and the run-name, except the code probe', () => {
  const checked = [];
  for (const f of files) {
    if (f === 'factory-code-probe.yml') continue;
    const block = onBlock(read(f));
    if (!block.includes('  workflow_dispatch:')) continue;
    checked.push(f);
    assert.deepEqual(block, DISPATCH, `${f}: on block`);
    assert.ok(read(f).split(/\r?\n/).includes(RUN_NAME), `${f}: run-name`);
  }
  assert.ok(checked.length >= 6, `only ${checked.length} files checked`);
});
