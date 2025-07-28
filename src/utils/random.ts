export function randomInRange(min = 0, max = 100): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function shuffle<T>(arr: T[]): void {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randomInRange(0, i)
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
}
