// import { COLORS } from '@/constants/colors'
import { shuffle } from '@/utils/random'
import { DARK_COLORS as COLORS } from '@/constants/colors'

export function* createColorGenerator(): Generator<string> {
  const pool = COLORS.slice()
  shuffle(pool)

  for (const color of pool) {
    yield color
  }
}
