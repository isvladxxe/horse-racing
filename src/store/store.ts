import { generateHorses } from '@/services/horseGenerator'
import type { Horse } from '@/types'
import { createStore } from 'vuex'

export interface State {
  horses: Horse[]
}

export enum MutationTypes {
  GENERATE_HORSES = 'GENERATE_HORSES',
}

const state: State = {
  horses: [],
}
const getters = {}
const actions = {}
const mutations = {
  [MutationTypes.GENERATE_HORSES](state: State) {
    state.horses = [...generateHorses()]
  },
}

export const store = createStore({ state, getters, actions, mutations })
