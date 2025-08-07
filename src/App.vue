<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'
import { MutationTypes, ActionTypes, type State } from './store/store'
import type { HorsesView, LapProgView, LapResView } from './types'
import Table from './components/Table.vue'
import RaceTrack from './components/RaceTrack.vue'

const store = useStore<State>()

const isPlaying = computed<Boolean>(() => store.getters.isPlaying)
const isCanPlay = computed<Boolean>(() => store.getters.isCanPlay)

const horsesView = computed<HorsesView[]>(() => store.getters.horsesView)
const lapProgView = computed<LapProgView[]>(() => store.getters.lapProgView)
const lapResView = computed<LapResView[]>(() => store.getters.lapResView)
</script>

<template>
  <div class="grid-container">
    <header class="header bg-c-red">
      <h1>Horse Racing</h1>
      <div class="controls">
        <button :disabled="!!isPlaying" @click="store.commit(MutationTypes.GENERATE_HORSES)">
          Generate Program
        </button>
        <button :disabled="!isCanPlay" @click="store.dispatch(ActionTypes.START_STOP)">
          {{ isPlaying ? 'Pause' : 'Start' }}
        </button>
      </div>
    </header>
    <Table :items="horsesView">
      <template #title>
        <h3 class="bg-c-yellow">Horse List (1-20)</h3>
      </template>
    </Table>
    <RaceTrack class="track" />

    <section class="info">
      <div>
        <h3 class="bg-c-blue">Program</h3>
        <Table
          v-for="currentRound in lapProgView"
          :key="'prog' + currentRound.lapId"
          :items="currentRound.items"
        >
          <template #title>
            <span class="bg-c-red"
              >{{ currentRound.lapId }}ST Lap - {{ currentRound.distance }}m
            </span>
          </template>
        </Table>
      </div>
      <div>
        <h3 class="bg-c-green">Results</h3>
        <Table
          v-for="currentRound in lapResView"
          :key="'res' + currentRound.lapId"
          :items="currentRound.items"
        >
          <template #title>
            <span class="bg-c-red"
              >{{ currentRound.lapId }}ST Lap - {{ currentRound.distance }}m
            </span>
          </template>
        </Table>
      </div>
    </section>
  </div>
</template>

<style lang="scss">
html,
body {
  margin: 0;
  padding: 0;
  height: 100%;
  overflow: auto;
  background-color: #e0e0e0;
  max-height: 100vh;
}
</style>

<style lang="scss" scoped>
span {
  display: block;
  text-align: center;
  margin: 0;
}

h3 {
  text-align: center;
  margin: 0;
  padding: 1em;
}

.bg-c-red {
  background-color: lightcoral;
}

.bg-c-blue {
  background-color: lightblue;
}

.bg-c-green {
  background-color: darkcyan;
}

.bg-c-yellow {
  background-color: darkgoldenrod;
}

.grid-container {
  display: grid;
  grid-template-rows: auto 1fr;
  grid-template-columns: 1fr 2fr 1.3fr;
  grid-template-areas:
    'header  header  header'
    'sidebar track   info';
  height: 95vh;
  gap: 16px;
  padding: 16px;

  > .header {
    grid-area: header;
    display: flex;
    justify-content: space-between;
    align-items: center;

    padding-left: 1em;
    padding-right: 1em;

    > .controls > button {
      font-size: 2rem;
      margin-left: 1rem;
    }
  }

  > .sidebar {
    grid-area: sidebar;
    overflow-y: auto;
    background: #f5f5f5;
  }

  > .track {
    grid-area: track;
    background: #e0e0e0;
  }

  > .info {
    grid-area: info;
    overflow-y: auto;
    background: #f9f9f9;

    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1rem;

    > div {
      background: #f0f0f0;
      border-radius: 6px;
    }
  }

  @media (max-width: 768px) {
    grid-template-rows: auto repeat(3, auto);
    grid-template-columns: 1fr;
    grid-template-areas:
      'header'
      'sidebar'
      'track'
      'info';
    height: auto;
  }
}
</style>
