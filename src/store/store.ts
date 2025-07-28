import { generateHorses } from '@/services/horseGenerator'
import type { Horse } from '@/types'
import { createStore } from 'vuex'

export interface State {
  horses: Horse[]
}

const state: State = {
  horses: [...generateHorses()],
}
const getters = {}
const actions = {}
const mutations = {}

export const store = createStore({ state, getters, actions, mutations })
