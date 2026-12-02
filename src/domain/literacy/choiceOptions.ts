export function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items]
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    const current = copy[index]
    const next = copy[swapIndex]
    if (current === undefined || next === undefined) continue
    copy[index] = next
    copy[swapIndex] = current
  }
  return copy
}

/** 三个选项里有且只有一个正确答案，其余来自同一课。 */
export function buildChoices(correctId: string, pool: readonly string[]): string[] {
  const others = shuffle(pool.filter((id) => id !== correctId))
  const first = others[0]
  const second = others[1]
  if (first === undefined || second === undefined) return [correctId]
  return shuffle([correctId, first, second])
}
