export function proofDiagram(a, b, scale) {
  const av = a * scale
  const bv = b * scale
  const outer = av + bv
  return {
    triangles: [
      [[0, outer], [av, outer], [0, av]],
      [[av, outer], [outer, outer], [outer, bv]],
      [[outer, bv], [outer, 0], [bv, 0]],
      [[bv, 0], [0, 0], [0, av]],
    ],
    inner: [[av, outer], [outer, bv], [bv, 0], [0, av]],
  }
}
