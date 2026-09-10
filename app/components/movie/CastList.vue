<template>
  <AppSwiper
    class="app-swiper-list"
    preset="default">
    <SwiperSlide
      class="w-50!"
      v-for="item in items"
      :key="item.id">
      <MovieCastItem :item="item" />
    </SwiperSlide>
  </AppSwiper>
</template>

<script setup lang="ts">
  import type { MovieCastMember } from '#shared/types/app/movie/MovieCastMember'
  import { SwiperSlide } from 'swiper/vue'

  defineProps<{
    items: MovieCastMember[]
  }>()
</script>