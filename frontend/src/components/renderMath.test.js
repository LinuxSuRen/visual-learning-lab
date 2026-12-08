import test from 'node:test'
import assert from 'node:assert/strict'
import { renderMath } from './renderMath.js'

test('renders powers, fractions, and roots with mathematical markup', () => {
  const html = renderMath('y = \\frac{1}{\\sqrt{x^2}}')
  assert.match(html, /<mfrac>/)
  assert.match(html, /<msup>/)
  assert.match(html, /<msqrt>/)
})

test('renders display formulas and reports invalid TeX without throwing', () => {
  assert.match(renderMath('a^2+b^2=c^2', true), /katex-display/)
  assert.match(renderMath('\\notACommand'), /mathcolor="#cc0000"/)
})
