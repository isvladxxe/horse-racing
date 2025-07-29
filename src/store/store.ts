import { generateHorses } from '@/services/horseGenerator'
import type { Horse, RaceRound } from '@/types'
import { createStore, type ActionTree, type GetterTree, type MutationTree } from 'vuex'

export interface State {
  isPlaying: boolean

  horses: Horse[]
  race: RaceRound
}
export enum MutationTypes {
  SET_PLAYSTATE = 'SET_PLAYSTATE',
  GENERATE_HORSES = 'GENERATE_HORSES',
}

const state: State = {
  isPlaying: false,

  horses: [],
  race: {
    distance: 1200,
    results: [],
  },
}
const getters: GetterTree<State, State> = {
  isPlaying: (s): boolean => s.isPlaying,

  currentRace: (s) => s.race,

  currentRaceProgress: (s, g): number[] => {
    const race = g.currentRace as RaceRound
    if (!race || race.distance === 0) return []
    return race.results.map((traveled) =>
      Math.min(Math.round((traveled / race.distance) * 100), 100),
    )
  },

  isCurrentRoundEnded: (s, g): boolean => g.currentRaceProgress.every((p: number) => p === 100),
}

const actions: ActionTree<State, State> = {}

const mutations: MutationTree<State> = {
  [MutationTypes.SET_PLAYSTATE](state: State) {
    state.isPlaying = !state.isPlaying
  },

  [MutationTypes.GENERATE_HORSES](state: State) {
    state.horses = [...generateHorses()]
    state.race = {
      distance: 1200,
      results: [0, 100, 200, 500, 1000, 1200, 5000, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    }
  },
}

export const store = createStore({ state, getters, actions, mutations })
