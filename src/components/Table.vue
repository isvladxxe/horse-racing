<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ items: Record<string, any>[] }>()

const columns = computed((): string[] => {
  if (!props.items.length) return []
  return Object.keys(props.items[0])
})

function formatValue(value: any): string {
  if (value === null || value === undefined) return ''
  if (typeof value === 'object') return JSON.stringify(value)
  return String(value)
}
</script>

<template>
  <section class="generic-table">
    <header class="table-title">
      <slot name="title"></slot>
    </header>
    <div class="table-header" v-if="columns.length">
      <div class="cell" v-for="(column, index) in columns" :key="index">
        {{ column }}
      </div>
    </div>
    <TransitionGroup name="row" tag="div">
      <div class="table-row" v-for="item in items" :key="item.name">
        <div class="cell" v-for="column in columns" :key="column">
          {{ formatValue(item[column]) }}
        </div>
      </div>
    </TransitionGroup>
  </section>
</template>

<style scoped lang="scss">
.row-move {
  transition: transform 0.8s ease;
}

.row-enter-active,
.row-leave-active {
  transition: opacity 0.8s ease;
}

.row-enter-from,
.row-leave-to {
  opacity: 0;
}

.generic-table {
  display: flex;
  flex-direction: column;
  border: 1px solid #ccc;
  border-radius: 4px;
  overflow: hidden;
  font-family: sans-serif;
  font-size: 14px;
}

.table-title {
  font-size: 1.25rem;
  font-weight: bold;
  background-color: #fafafa;
  border-bottom: 1px solid #ccc;
}

.table-header {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(50px, 2fr));
  background-color: #f4f4f4;
  font-weight: bold;
  padding: 0.5rem;
  border-bottom: 1px solid #ccc;

  .cell {
    padding: 0 0.5rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}

.table-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(50px, 2fr));
  padding: 0.5rem;
  border-bottom: 1px solid #eee;
  align-items: center;

  &:last-child {
    border-bottom: none;
  }

  .cell {
    padding: 0 0.5rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}
</style>
