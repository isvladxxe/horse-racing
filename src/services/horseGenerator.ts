import type { Horse } from '@/types'
import { createNameGenerator } from './nameGenerator'
import { createColorGenerator } from './colorGenerator'
import { randomInRange } from '@/utils/random'

export function generateHorses(count = 20): Horse[] {
  const nameGen = createNameGenerator()
  const colorGen = createColorGenerator()
  const horses: Horse[] = []

  for (let i = 0; i < count; i++) {
    const name = nameGen.next()
    const color = colorGen.next()

    if (name.done || color.done) {
      throw new Error(`Need more colors or names to generate ${count} horses`)
    }

    horses.push({
      id: i,
      name: name.value,
      color: color.value,
      condition: randomInRange(1, 100),
    })
  }

  return horses
}
