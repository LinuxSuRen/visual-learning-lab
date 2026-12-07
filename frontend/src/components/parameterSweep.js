export function sweepValue(start, elapsed, duration, min, max, step) {
  const span = max - min
  const phase = ((start - min) / span + elapsed / duration) % 2
  const position = phase <= 1 ? phase : 2 - phase
  const steps = Math.round((position * span) / step)
  return Number(Math.min(max, min + steps * step).toFixed(8))
}
