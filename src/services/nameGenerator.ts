import { FIRST_NAMES, LAST_NAMES } from '@/constants/names'
import { shuffle } from '@/utils/random'

/**
 * Readable unique name generator (first name + last name) based on two dictionaries.
 * On creation, shuffles copies of the arrays and then returns one at a time.
 * Not optimal
 * Todo: mem efficient version
 */
export function* createNameGenerator(): Generator<string> {
  const firstNamesPool = FIRST_NAMES.slice()
  shuffle(firstNamesPool)

  const lastNamesPool = LAST_NAMES.slice()
  shuffle(lastNamesPool)

  const combos: string[] = []
  for (const first of firstNamesPool) {
    for (const last of lastNamesPool) {
      combos.push(`${first} ${last}`)
    }
  }
  shuffle(combos)

  for (const name of combos) {
    yield name
  }
}
