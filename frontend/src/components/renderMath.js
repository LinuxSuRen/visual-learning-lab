import katex from 'katex'

export function renderMath(formula, displayMode = false) {
  return katex.renderToString(formula, {
    displayMode,
    output: 'htmlAndMathml',
    throwOnError: false,
    trust: false,
    maxExpand: 1000,
    maxSize: 10,
  })
}
