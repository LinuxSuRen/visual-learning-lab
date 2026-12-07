import { test } from 'node:test'
import assert from 'node:assert/strict'
import { proofDiagram } from './pythagorean.js'

function area(points) {
  return Math.abs(points.reduce((sum, [x, y], i) => {
    const [nextX, nextY] = points[(i + 1) % points.length]
    return sum + x * nextY - y * nextX
  }, 0)) / 2
}

test('proof diagram partitions the outer square into four equal triangles and a square', () => {
  for (const [a, b] of [[3, 4], [3, 12], [12, 3], [12, 12], [8, 15]]) {
    const { triangles, inner } = proofDiagram(a, b, 1)
    for (const triangle of triangles) assert.equal(area(triangle), a * b / 2)
    const squaredLengths = inner.map(([x, y], i) => {
      const [nextX, nextY] = inner[(i + 1) % inner.length]
      return (nextX - x) ** 2 + (nextY - y) ** 2
    })
    assert.deepEqual(squaredLengths, Array(4).fill(a ** 2 + b ** 2))
    assert.equal(area(inner), a ** 2 + b ** 2)
    assert.equal(triangles.reduce((sum, triangle) => sum + area(triangle), area(inner)), (a + b) ** 2)
  }
})
