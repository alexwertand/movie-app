<template>
  <AppSwiper preset="default">
    <SwiperSlide
      class="w-50!"
      v-for="item in items"
      :key="item.id">
      <MediaCard :item="item" />
    </SwiperSlide>
  </AppSwiper>
</template>

<script setup lang="ts">
  import type { TrendingItem } from '#shared/types/tmdb/lists/trending/TrendingItem'
  import type { MovieItem } from '#shared/types/tmdb/lists/movie/MovieItem'
  import type { TvItem } from '#shared/types/tmdb/lists/tv/TvItem'
  import { SwiperSlide } from 'swiper/vue'

  defineProps<{
    items: (MovieItem | TvItem)[]
  }>()
</script>