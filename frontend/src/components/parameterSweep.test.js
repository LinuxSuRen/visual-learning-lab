import { test } from 'node:test'
import assert from 'node:assert/strict'
import { sweepValue } from './parameterSweep.js'

test('parameter sweep starts from current value and reverses at bounds', () => {
  assert.equal(sweepValue(5, 0, 1000, 0, 10, 1), 5)
  assert.equal(sweepValue(5, 500, 1000, 0, 10, 1), 10)
  assert.equal(sweepValue(5, 1000, 1000, 0, 10, 1), 5)
  assert.equal(sweepValue(5, 1500, 1000, 0, 10, 1), 0)
  assert.equal(sweepValue(5, 2000, 1000, 0, 10, 1), 5)
})

test('parameter sweep respects fractional steps and negative ranges', () => {
  assert.equal(sweepValue(-1, 150, 1000, -3, 3, 0.1), -0.1)
  assert.equal(sweepValue(0.2, 500, 1000, 0.2, 2, 0.1), 1.1)
})
