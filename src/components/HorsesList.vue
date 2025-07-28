<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'
import type { State } from '@/store/store'
const store = useStore<State>()
const horses = computed(() => store.state.horses)
</script>

<template>
  <section class="horse-table">
    <div class="horse-header">
      <div class="cell">Name</div>
      <div class="cell">Condition</div>
      <div class="cell">Color</div>
    </div>

    <div class="horse-row" v-for="horse in horses" :key="horse.id" :style="{ color: horse.color }">
      <div class="cell">{{ horse.name }}</div>
      <div class="cell">{{ horse.condition }}</div>
      <div class="cell">{{ horse.color }}</div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.horse-table {
  display: flex;
  flex-direction: column;
  border: 1px solid #ccc;
  border-radius: 4px;
  overflow: hidden;
  font-family: sans-serif;
  font-size: 14px;
}

.horse-header {
  display: grid;
  color: black;
  grid-template-columns: 3fr 1fr 1fr;
  background-color: #f4f4f4;
  font-weight: bold;
  padding: 0.5rem;
  border-bottom: 1px solid #ccc;

  .cell {
    padding: 0 0.5rem;
  }
}

.horse-row {
  display: grid;
  grid-template-columns: 3fr 1fr 1fr;
  padding: 0.5rem;
  border-bottom: 1px solid #eee;
  align-items: center;

  &:last-child {
    border-bottom: none;
  }

  .cell {
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    padding: 0 0.5rem;
  }
}
</style>
