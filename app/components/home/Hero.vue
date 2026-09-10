<template>
  <div class="h-dvh bg-app-slate-900">
    <AppSwiper
      class="h-full"
      preset="hero">
      <SwiperSlide></SwiperSlide>
    </AppSwiper>
  </div>
</template>

<script setup lang="ts">
  import { SwiperSlide } from 'swiper/vue'
  /* import 'swiper/css'
  import 'swiper/css/effect-fade'; */

  const onSwiper = (Swiper: any) => {
    //console.log(Swiper);
  };

  const onSlideChange = () => {
    //console.log('slide change');
  };
</script>