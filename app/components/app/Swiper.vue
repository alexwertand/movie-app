<template>
  <Swiper
    v-bind="config"
    @swiper="swiper = $event">
    <slot />
  </Swiper>
</template>

<script setup lang="ts">
import { swiperPresets } from '#shared/configs/swiper/presets'
import type { SwiperPreset } from '#shared/types/swiper/presets'

import { Swiper } from 'swiper/vue'
import type { Swiper as SwiperInstance } from 'swiper'

/* import 'swiper/css' */

const props = defineProps<{
  preset: SwiperPreset
}>()

const swiper = ref<SwiperInstance | null>(null)

defineExpose({
  swiper,
})

const config = computed(() => {
  return swiperPresets[props.preset]
})
</script>