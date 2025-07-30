export interface Horse {
  id: number
  name: string
  color: string
  condition: number
}

export type RoundResult = {
  horseId: number
  traveled: number
}

export type RaceRound = {
  distance: number
  results: RoundResult[]
}
