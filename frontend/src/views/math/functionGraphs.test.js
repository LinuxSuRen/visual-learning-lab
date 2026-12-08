import test from 'node:test'
import assert from 'node:assert/strict'
import { evaluateFunction, parseFunctionFormula } from './functionGraphs.js'

test('exponential and logarithmic functions are inverses for positive x', () => {
  assert.equal(evaluateFunction('exponential', 3, 2), 8)
  assert.equal(evaluateFunction('logarithm', 8, 2), 3)
  assert.equal(evaluateFunction('exponential', -1, 2), 0.5)
  assert.equal(evaluateFunction('exponential', 0, Math.E), 1)
})

test('logarithm and reciprocal function respect their domains', () => {
  assert.ok(Number.isNaN(evaluateFunction('logarithm', 0, 2)))
  assert.ok(Number.isNaN(evaluateFunction('logarithm', 4, 1)))
  assert.ok(Number.isNaN(evaluateFunction('reciprocal', 0, 2)))
})

test('power and square-root functions handle domain boundaries', () => {
  assert.ok(Number.isNaN(evaluateFunction('power', 0, -1)))
  assert.equal(evaluateFunction('power', -2, 3), -8)
  assert.ok(Number.isNaN(evaluateFunction('square-root', -1, 0)))
  assert.equal(evaluateFunction('square-root', 9, 0), 3)
})

test('trigonometric functions use radian input and exclude tangent poles', () => {
  assert.equal(evaluateFunction('sine', Math.PI / 2, 1), 1)
  assert.equal(evaluateFunction('cosine', Math.PI, 1), -1)
  assert.ok(Number.isNaN(evaluateFunction('tangent', Math.PI / 2, 1)))
  assert.ok(Number.isNaN(evaluateFunction('cotangent', Math.PI, 1)))
  assert.ok(Math.abs(evaluateFunction('cotangent', Math.PI / 4, 1) - 1) < 1e-12)
  assert.ok(Number.isNaN(evaluateFunction('secant', Math.PI / 2, 1)))
  assert.ok(Number.isNaN(evaluateFunction('cosecant', Math.PI, 1)))
  assert.equal(evaluateFunction('secant', 0, 1), 1)
  assert.ok(Math.abs(evaluateFunction('cosecant', Math.PI / 2, 1) - 1) < 1e-12)
})

test('parses supported formula edits without evaluating arbitrary input', () => {
  assert.deepEqual(parseFunctionFormula('y = e^x'), { type: 'exponential', parameter: Math.E })
  assert.deepEqual(parseFunctionFormula('log_2(x)'), { type: 'logarithm', parameter: 2 })
  assert.deepEqual(parseFunctionFormula('x^(-2)'), { type: 'power', parameter: -2 })
  assert.deepEqual(parseFunctionFormula('sin(2x)'), { type: 'sine', parameter: 2 })
  assert.equal(parseFunctionFormula('x;alert(1)'), null)
  assert.equal(parseFunctionFormula('log_1(x)'), null)
  assert.equal(parseFunctionFormula('x^8'), null)
  assert.equal(parseFunctionFormula('0.1^x'), null)
})
