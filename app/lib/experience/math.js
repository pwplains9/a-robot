export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v))

export const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

export const lerp = (a, b, t) => a + (b - a) * t
