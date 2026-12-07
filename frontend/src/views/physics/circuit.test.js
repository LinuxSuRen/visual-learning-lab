import { test } from 'node:test'
import assert from 'node:assert/strict'
import { calculateCircuit } from './circuit.js'

const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-10, `${actual} != ${expected}`)

test('series resistors share current and divide voltage', () => {
  const result = calculateCircuit(12, [[10], [20]])
  close(result.totalResistance, 30)
  close(result.current, 0.4)
  close(result.groups[0].voltage, 4)
  close(result.groups[1].voltage, 8)
  close(result.power, 4.8)
})

test('parallel branches share voltage and their currents add', () => {
  const result = calculateCircuit(12, [[6, 12]])
  close(result.totalResistance, 4)
  close(result.current, 3)
  close(result.groups[0].branches[0].current, 2)
  close(result.groups[0].branches[1].current, 1)
  close(result.groups[0].branches[0].power, 24)
})

test('mixed circuit combines parallel and series parts', () => {
  const result = calculateCircuit(12, [[6, 12], [8]])
  close(result.totalResistance, 12)
  close(result.current, 1)
  close(result.groups[0].voltage, 4)
  close(result.groups[1].voltage, 8)
  close(result.groups[0].branches[0].current + result.groups[0].branches[1].current, result.current)
})
