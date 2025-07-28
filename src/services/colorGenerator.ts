import { COLORS } from '@/constants/colors'
import { shuffle } from '@/utils/random'

export function* createColorGenerator(): Generator<string> {
  const pool = COLORS.slice()
  shuffle(pool)

  for (const color of pool) {
    yield color
  }
}
