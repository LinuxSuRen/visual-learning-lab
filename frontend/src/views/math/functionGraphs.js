export function evaluateFunction(type, x, parameter) {
  switch (type) {
    case 'power':
      if (x === 0 && parameter < 0) return NaN
      return x ** parameter
    case 'exponential':
      return parameter ** x
    case 'logarithm':
      if (x <= 0 || parameter <= 0 || parameter === 1) return NaN
      return Math.log(x) / Math.log(parameter)
    case 'reciprocal':
      return x === 0 ? NaN : parameter / x
    case 'sine':
      return Math.sin(parameter * x)
    case 'cosine':
      return Math.cos(parameter * x)
    case 'tangent': {
      const angle = parameter * x
      return Math.abs(Math.cos(angle)) < 1e-12 ? NaN : Math.tan(angle)
    }
    case 'cotangent': {
      const angle = parameter * x
      return Math.abs(Math.sin(angle)) < 1e-12 ? NaN : Math.cos(angle) / Math.sin(angle)
    }
    case 'secant': {
      const cosine = Math.cos(parameter * x)
      return Math.abs(cosine) < 1e-12 ? NaN : 1 / cosine
    }
    case 'cosecant': {
      const sine = Math.sin(parameter * x)
      return Math.abs(sine) < 1e-12 ? NaN : 1 / sine
    }
    case 'square-root':
      return x < 0 ? NaN : Math.sqrt(x)
    case 'absolute':
      return Math.abs(x)
    default:
      return NaN
  }
}

export function parseFunctionFormula(input) {
  if (typeof input !== 'string') return null

  const expression = input
    .trim()
    .replace(/^y\s*=\s*/i, '')
    .replace(/\s+/g, '')
    .replace(/[−–]/g, '-')
    .replace(/×/g, '*')
  const number = '(?:\\d+(?:\\.\\d*)?|\\.\\d+)'
  let match

  if (/^(?:sqrt\(x\)|√x)$/i.test(expression)) return { type: 'square-root', parameter: 0 }
  if (/^(?:abs\(x\)|\|x\|)$/i.test(expression)) return { type: 'absolute', parameter: 0 }

  match = expression.match(new RegExp(`^x\\^\\(?([+-]?\\d+)\\)?$`, 'i'))
  if (match) {
    const exponent = Number(match[1])
    return Number.isInteger(exponent) && exponent >= -3 && exponent <= 5
      ? { type: 'power', parameter: exponent }
      : null
  }

  match = expression.match(new RegExp(`^\\(?((?:e)|(?:${number}))\\)?\\^x$`, 'i'))
  if (match) {
    const base = match[1].toLowerCase() === 'e' ? Math.E : Number(match[1])
    return base >= 0.2 && base <= 10 ? { type: 'exponential', parameter: base } : null
  }

  if (/^ln\(?x\)?$/i.test(expression)) return { type: 'logarithm', parameter: Math.E }
  if (/^log\(?x\)?$/i.test(expression)) return { type: 'logarithm', parameter: 10 }
  match = expression.match(new RegExp(`^log_?(e|${number})\\(?x\\)?$`, 'i'))
  if (match) {
    const base = match[1].toLowerCase() === 'e' ? Math.E : Number(match[1])
    return base >= 0.2 && base <= 10 && base !== 1 ? { type: 'logarithm', parameter: base } : null
  }

  match = expression.match(new RegExp(`^([+-]?${number})/x$`, 'i'))
  if (match) {
    const coefficient = Number(match[1])
    return Math.abs(coefficient) <= 5 ? { type: 'reciprocal', parameter: coefficient } : null
  }

  match = expression.match(new RegExp(`^(sin|cos|tan|cot|sec|csc)\\(?(${number})?x\\)?$`, 'i'))
  if (match) {
    const type = { sin: 'sine', cos: 'cosine', tan: 'tangent', cot: 'cotangent', sec: 'secant', csc: 'cosecant' }[match[1].toLowerCase()]
    const frequency = match[2] ? Number(match[2]) : 1
    return frequency >= 0.5 && frequency <= 3 ? { type, parameter: frequency } : null
  }

  return null
}
