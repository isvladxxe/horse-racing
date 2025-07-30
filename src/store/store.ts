import { createStore } from 'vuex'
import type { ActionTree, MutationTree, GetterTree } from 'vuex'
import { generateHorses } from '@/services/horseGenerator'
import type { Horse, RaceRound, RoundResult } from '@/types'
import { createLoopService } from '@/services/loopService'
import { DISTANCES, RACE_HORSE_LIMIT, RACE_ROUNDS } from '@/constants/race'
import { shuffle } from '@/utils/random'
import { calcTickDistance, rollCondition } from './raceHelpers'

let loopService: ReturnType<typeof createLoopService> | null = null

export enum MutationTypes {
  SET_PLAYSTATE = 'SET_PLAYSTATE',
  GENERATE_HORSES = 'GENERATE_HORSES',
  PROCESS_RACE = 'PROCESS_RACE',
  INCREMENT_RACE_NO = 'INCREMENT_RACE_NO',
}

export enum ActionTypes {
  START_STOP = 'START_STOP',
  TICK = 'TICK',
}

export interface State {
  isPlaying: boolean
  horses: Horse[]
  raceNo: number
  rounds: RaceRound[]
}

const state: State = {
  isPlaying: false,
  horses: [],
  raceNo: 0,
  rounds: [],
}

const getters: GetterTree<State, State> = {
  isPlaying: (s): boolean => s.isPlaying,
  isCanPlay: (s, g): boolean => {
    if (s.rounds.length === 0) return false
    const hasNextRound = s.raceNo < s.rounds.length - 1
    return hasNextRound || !g.isCurrentRoundEnded
  },

  currentRace: (s): RaceRound | undefined => s.rounds[s.raceNo],

  currentRaceProgress: (s, g): number[] => {
    const race = g.currentRace as RaceRound
    if (!race || race.distance === 0) return []
    return race.results.map((res) =>
      Math.min(Math.round((res.traveled / race.distance) * 100), 100),
    )
  },

  isCurrentRoundEnded: (s, g): boolean => g.currentRaceProgress.every((p: number) => p === 100),
}

const mutations: MutationTree<State> = {
  [MutationTypes.SET_PLAYSTATE](state: State) {
    state.isPlaying = !state.isPlaying
  },

  [MutationTypes.GENERATE_HORSES](state: State) {
    state.isPlaying = false
    state.raceNo = 0
    state.horses = [...generateHorses()]

    state.rounds = DISTANCES.map((distance, idx) => {
      const horseIds = state.horses.map((horse) => horse.id)
      shuffle(horseIds)
      horseIds.length = RACE_HORSE_LIMIT

      const results: RoundResult[] = horseIds.map((id) => ({ horseId: id, traveled: 0 }))
      return { id: idx + 1, distance, results }
    })
  },

  [MutationTypes.PROCESS_RACE](state: State) {
    const round = state.rounds[state.raceNo]
    round.results.forEach((result) => {
      if (result.traveled < round.distance) {
        const distance = calcTickDistance(state.horses[result.horseId].condition)
        result.traveled += distance
        state.horses[result.horseId].condition = rollCondition(
          state.horses[result.horseId].condition,
        )
      }
    })
  },

  [MutationTypes.INCREMENT_RACE_NO](s: State) {
    s.raceNo = Math.min(s.raceNo + 1, RACE_ROUNDS - 1)
  },
}

const actions: ActionTree<State, State> = {
  [ActionTypes.START_STOP]({ state, commit, dispatch }) {
    commit(MutationTypes.SET_PLAYSTATE)

    if (!loopService) {
      loopService = createLoopService(() => dispatch(ActionTypes.TICK), 10)
    }

    state.isPlaying ? loopService.start() : loopService.stop()
  },

  [ActionTypes.TICK]({ commit }) {
    commit(MutationTypes.PROCESS_RACE)
  },
}

export const store = createStore({ state, getters, actions, mutations })

store.watch(
  () => store.getters.isCurrentRoundEnded as boolean,
  (ended: boolean) => {
    if (ended) {
      loopService?.stop()
      store.commit(MutationTypes.SET_PLAYSTATE)
      store.commit(MutationTypes.INCREMENT_RACE_NO)
    }
  },
)
