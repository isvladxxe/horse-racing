import { BASE_TICK_DISTANCE, MAX_TICK_DISTANCE } from '@/constants/race'
import { randomInRange } from '@/utils/random'

export function rollCondition(prev: number): number {
  if (Math.random() < 0.003) return Math.min(prev + 4, 100)
  if (Math.random() < 0.01) return Math.max(prev - 2, 1)
  return prev
}

export function calcTickDistance(condition: number): number {
  const roll = randomInRange(BASE_TICK_DISTANCE, MAX_TICK_DISTANCE)
  return 1 + Math.floor((roll * condition) / 100)
}
