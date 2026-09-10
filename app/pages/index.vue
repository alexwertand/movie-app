<template>
  <div class="">
    <HomeHero class="mb-16" />

    <section class="app-section relative mb-16">
      <div class="container ml-auto mr-auto pt-4 relative z-5">
        <h2 class="mb-5 text-app-slate-100">Trending</h2>

        <MediaList
          v-if="trendingList.length"
          :items="trendingList" />
      </div>
    </section>

    <!-- <section class="bg-app-slate-900">
      <h2 class="text-app-slate-100">Latest Trailers</h2>
    </section> -->

    <section class="container ml-auto mr-auto mb-16">
      <h2 class="mb-5 text-app-slate-100">nowPlayingMoviesList</h2>

      <MediaList
        v-if="nowPlayingMoviesList.length"
        :items="nowPlayingMoviesList" />
    </section>

    <section class="container ml-auto mr-auto mb-16">
      <h2 class="mb-5 text-app-slate-100">airingTodayTvList</h2>

      <MediaList
        v-if="airingTodayTvList.length"
        :items="airingTodayTvList" />
    </section>
  </div>
</template>

<script setup lang="ts">
  definePageMeta({
    layout: 'default'
  })

  const { data: trending } = await useTrendingList('all', 'day')
  const { data: nowPlayingMovies } = await useMediaList('movie', 'now_playing')
  const { data: airingTodayTvs } = await useMediaList('tv', 'airing_today')

  const trendingList = computed(() => trending.value?.results ?? [])
  const nowPlayingMoviesList = computed(() => nowPlayingMovies.value?.results ?? [])
  const airingTodayTvList = computed(() => airingTodayTvs.value?.results ?? [])

  //console.log(nowPlayingMoviesList, 'nowPlayingMoviesList')
</script>