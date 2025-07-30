<template>
  <div class="race-track">
    <div class="track">
      <Lane v-for="(progress, index) in horsesProgress" :key="index" :progress="progress">
        <template #laneTitle>
          {{ index + 1 }}
        </template>
        <template #text>
          <span class="horse-name" :style="{ color: horses[race.results[index].horseId].color }">
            {{ horses[race.results[index].horseId].name }}
          </span>
        </template>
        <template #runner>
          <Svg2Icon
            class="icon"
            :color="horses[race.results[index].horseId].color"
            :rawSrc="rawSvg"
          >
          </Svg2Icon>
        </template>
      </Lane>
    </div>

    <div class="lap-label">{{ raceNo }}.st Lap {{ raceDistance }}m</div>

    <div class="finish-line">
      <span>FINISH</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'
import Lane from './Lane.vue'
import Svg2Icon from '@/components/Svg2Icon.vue'
import rawSvg from '@/assets/horse.svg?raw'

const store = useStore()
const horsesProgress = computed(() => store.getters.currentRaceProgress)
const raceNo = computed(() => store.state.raceNo + 1)
const raceDistance = computed(() => store.state.rounds[store.state.raceNo]?.distance)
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

.finish-line {
  position: absolute;
  height: 668px;
  top: 0px;
  right: 50px;
  width: 3px;
  background-color: red;
  display: flex;
  justify-content: center;
  align-items: flex-end;
}

.finish-line span {
  font-size: large;
  color: red;
  font-weight: bold;
  background-color: #e0e0e0;
  padding-top: 25px;
}

.lap-label {
  position: absolute;
  top: 640px;
  font-size: 20px;
  font-weight: bold;
  left: calc(50% - 70px);
  color: red;
}

.icon {
  width: 50px;
}
</style>
