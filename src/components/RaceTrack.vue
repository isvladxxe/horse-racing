<template>
  <div class="race-track">
    <div class="track">
      <Lane v-for="(progress, index) in horsesProgress" :key="index" :progress="progress">
        <template #laneTitle>
          {{ index + 1 }}
        </template>
        <template #text>
          <span class="horse-name"> {{ horses[race.results[index].horseId].name }} </span>
        </template>
      </Lane>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'
import Lane from './Lane.vue'

const store = useStore()
const horsesProgress = computed(() => store.getters.currentRaceProgress)
const horses = computed(() => store.state.horses)

const race = computed(() => store.getters.currentRace)
</script>

<style lang="scss" scoped>
.race-track {
  position: relative;
  width: 100%;
  height: 680px;
  background-color: #e0e0e0;
}

.track {
  display: flex;
  flex-direction: column;
}
</style>
