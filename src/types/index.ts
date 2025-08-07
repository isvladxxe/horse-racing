export interface Horse {
  id: number
  name: string
  color: string
  condition: number
}

export type RoundResult = {
  horseId: number
  ticks: number
  traveled: number
}

export type RaceRound = {
  id: number
  distance: number
  results: RoundResult[]
}

export type HorsesView = {
  name: string
  color: string
  condition: number
}

export type LapProgView = {
  lapId: number
  distance: number
  items: ProgramView[]
}

export type LapResView = {
  lapId: number
  distance: number
  items: ResultView[]
}

export type ProgramView = {
  ['track №']: number
  name: string
}

export type ResultView = {
  ['Place']: number
  name: string
}
