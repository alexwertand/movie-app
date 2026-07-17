<template>
  <LayoutAppMain>
    <div
      :class="heroTheme.textColor" 
      class="pt-7.5 pb-7.5 relative overflow-hidden">
      <div
        class="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        :style="{
          backgroundImage: `url(${getTmdbImage(movieDetails.backdropPath, 'original')})`,
          backgroundPosition: 'left calc((50vw - 170px) - 340px) top',
        }">
      </div>

      <div
        class="absolute inset-0 z-1"
        :style="heroTheme.backgroundStyle">
      </div>

      <LayoutAppContainer class="grid grid-cols-[300px_1fr] relative z-5">
        <div class="w-75 h-112 rounded-lg overflow-hidden">
          <NuxtImg
            class="h-full w-full object-cover"
            :src="getTmdbImage(movieDetails.posterPath, 'original')"
          />
        </div>

        <section class="pl-10">
          <h1 class="text-[36px] text-app-slate-100">{{ movieDetails.title }}</h1>

          <div class="flex items-center mb-4">
            <span>
              {{ movieDetails.releaseDate }}
            </span>

            <span class="ml-2">•</span>

            <span class="ml-2">
              {{ genreTitles }}
            </span>

            <span class="ml-2">•</span>

            <span class="ml-2">
              {{ movieDetails.runtime }} mins
            </span>
          </div>

          <div class="mb-4">
            <button
              @click="openTrailerModal"
              type="button">Play Trailer</button>
          </div>

          <div class="mb-5 text-[20px] italic">
            {{ movieDetails.tagline }}
          </div>

          <div>
            <div class="mb-2 text-[20px] font-semibold">Overview</div>

            <div>
              {{ movieDetails.overview }}
            </div>
          </div>
        </section>
      </LayoutAppContainer>
    </div>
  </LayoutAppMain>
</template>

<script setup lang="ts">
  import { getTmdbImage } from '#shared/utils/getTmdbImage'
  import { getPrimaryMovieVideo } from '#shared/utils/movie/getPrimaryMovieVideo'
  import { formatGenres } from '#shared/utils/movie/formatGenres'
  import { mapMovieDetails } from '#shared/mappers/tmdb/mapMovieDetails'
  import { MODAL } from '#shared/types/app/modal/modalIds'

  definePageMeta({
    layout: 'default'
  })

  const route = useRoute()
  const { locale } = useI18n()
  const slug = route.params.slug as string

  const movieId = computed(() => {
    return Number(slug.split('-')[0])
  })

  const { data } = await useMovieDetails(movieId.value)

  if (!data.value) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Movie not found',
    })
  }

  const movieDetails = mapMovieDetails(data.value)

  const heroTheme = await useHeroTheme(
    getTmdbImage(movieDetails.posterPath, 'original'),
    'vibrant'
  )

  const genreTitles = formatGenres(movieDetails.genres, locale.value)

  const modalStore = useModalStore()

  const { data: videos } = await useFetch(`/api/tmdb/movie/${movieId.value}/videos`)

  const primaryVideo = computed(() =>
    videos.value ? getPrimaryMovieVideo(videos.value) : null
  )

  const openTrailerModal = () => {
    if (!primaryVideo.value) return
    
    modalStore.open(MODAL.VIDEO_PLAYER, {
      youtubeKey: primaryVideo.value.key,
    })
  }

  onMounted(() => {
    //console.log('here')
    //modalStore.open(MODAL.VIDEO_PLAYER)
  })

  //console.log(genreTitles)
</script>