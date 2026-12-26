import { test } from 'node:test';
import assert from 'node:assert/strict';
import { evalExpr } from '../../cimmeria/workflow-guards.mjs';

test('evaluator: operands, negation, case, functions', () => {
  assert.equal(evalExpr("'' || 'b'", {}), 'b');
  assert.equal(evalExpr("'a' && 'b'", {}), 'b');
  assert.equal(evalExpr("null && 'b' || 'c'", {}), 'c');
  assert.equal(evalExpr("'' && 'b'", {}), '');
  assert.equal(evalExpr("null && 'b'", {}), null);
  assert.equal(evalExpr("'a' || 'b'", {}), 'a');
  assert.equal(evalExpr('!a.b', { a: { b: false } }), true);
  assert.equal(evalExpr("a == 'HOSTED'", { a: 'hosted' }), true);
  assert.equal(evalExpr("a != 'x'", { a: 'y' }), true);
  assert.equal(evalExpr("startsWith(a, 'FACTORY/')", { a: 'factory/x' }), true);
  assert.equal(evalExpr("contains(format(',{0},', a), ',lint,')", { a: 'lint,fmt' }), true);
  assert.equal(evalExpr("contains(format(',{0},', a), ',lint,')", { a: 'fmt' }), false);
  assert.equal(evalExpr("contains(format(',{0},', a), ',lint,')", { a: ',lint,' }), true);
  assert.equal(evalExpr("format(',{0},', '')", {}), ',,');
  assert.equal(evalExpr('a.b.c', {}), null);
});

test('evaluator: unknown syntax throws', () => {
  assert.throws(() => evalExpr('a ? b : c', {}));
  assert.throws(() => evalExpr("fromJSON('1')", {}));
  assert.throws(() => evalExpr("'open", {}));
  assert.throws(() => evalExpr('a &&', {}));
});
