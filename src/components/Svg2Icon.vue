<template>
  <div class="svg-wrapper" v-html="rawSrc" :style="{ fill: color }" />
</template>

<script setup lang="ts">
const props = defineProps({
  rawSrc: {
    type: String,
    required: true,
  },
  color: {
    type: String,
    default: 'black',
  },
})
</script>

<style scoped>
.svg-wrapper svg {
  width: 100%;
  height: auto;
  display: block;
  fill: currentColor;
}
</style>
