<script setup lang="ts">
import horseSvg from '@/assets/horse.svg'
const props = defineProps({
  progress: {
    type: Number,
    required: true,
  },
})
</script>

<template>
  <div class="lane">
    <div class="lane-title">
      <slot name="laneTitle"></slot>
    </div>

    <div class="line">
      <slot name="text"></slot>
    </div>
    <div class="progress-container">
      <div
        class="progress"
        :style="{
          left: `clamp(0px, calc(${props.progress}% - 25px), calc(100% - 50px))`,
        }"
      >
        <img :src="horseSvg" alt="horse" />
      </div>
    </div>
    <div class="finish-line"></div>
  </div>
</template>

<style lang="scss" scoped>
$titleWith: 30px;

.finish-line {
  position: absolute;
  width: 3px;
  height: 100%;
  right: 50px;
  background-color: red;
}

.lane {
  position: relative;
  display: flex;
  height: 60px;
  border-top: 2px dashed gray;

  &:first-child {
    border-top: 2px dashed gray;
  }

  &:last-child {
    border-bottom: 2px dashed gray;
  }
}

.lane-title {
  width: $titleWith;
  height: 60px;
  background-color: green;
  color: white;
  font-weight: bold;
  display: flex;
  justify-content: center;
  align-items: center;
  border: 2px solid white;
}

.line {
  position: absolute;
  top: 50%;
  left: $titleWith;
  width: calc(100% - $titleWith);
  transform: translateY(-50%);
  display: grid;
  place-items: center;
}

.progress-container {
  position: relative;
  margin-left: $titleWith;
  width: calc(100% - $titleWith);
}

.progress {
  position: absolute;
  transform: translate(-50%, -50%);
  top: 50%;
  width: 50px;
}
</style>
