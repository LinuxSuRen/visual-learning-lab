import { test } from 'node:test'
import assert from 'node:assert/strict'
import { traceTelescopeRay } from './telescope.js'

const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-10, `${actual} != ${expected}`)

test('parallel axial rays meet at the common focal plane and emerge parallel', () => {
  for (const height of [-12, 0, 12]) {
    const ray = traceTelescopeRay(60, 15, 0, height)
    close(ray.focalHeight, 0)
    close(ray.outgoingSlope, 0)
  }
})

test('off-axis rays converge at one point and emerge parallel with inverted slope', () => {
  for (const [objective, eyepiece, angle] of [[60, 15, 1], [40, 25, 2], [80, 10, 2]]) {
    const incomingSlope = Math.tan(angle * Math.PI / 180)
    for (const height of [-12, 0, 12]) {
      const ray = traceTelescopeRay(objective, eyepiece, angle, height)
      close(ray.focalHeight, objective * incomingSlope)
      close(ray.outgoingSlope, -objective / eyepiece * incomingSlope)
    }
  }
})
