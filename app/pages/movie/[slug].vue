<template>
  <LayoutAppMain>
    <div class="mb-7.5 pt-7.5 pb-7.5 relative overflow-hidden">
      <div
        class="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        :style="{
          backgroundImage: `url(${getTmdbImage(movieDetails.backdropPath, 'original')})`,
          backgroundPosition: 'left calc((50vw - 170px) - 340px) top',
        }">
      </div>

      <div
        :style="heroTheme.backgroundStyle"
        class="absolute inset-0 z-1">
      </div>

      <LayoutAppContainer class="grid grid-cols-[300px_1fr] relative z-5">
        <div class="w-75 h-112 rounded-lg overflow-hidden">
          <NuxtImg
            class="h-full w-full object-cover"
            :src="getTmdbImage(movieDetails.posterPath, 'original')"
          />
        </div>

        <section
          :class="heroTheme.textColor"
          class="pl-10">
          <h1 class="text-[36px]">{{ movieDetails.title }}</h1>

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

    <section>
      <LayoutAppContainer>
        <h2 class="mb-4 text-[24px] text-app-slate-100">Top Billed Cast</h2>

        <MovieCastList :items="cast" />
      </LayoutAppContainer>
    </section>
  </LayoutAppMain>
</template>

<script setup lang="ts">
  import { getTmdbImage } from '#shared/utils/getTmdbImage'
  import { getPrimaryMovieVideo } from '#shared/utils/movie/getPrimaryMovieVideo'
  import { formatGenres } from '#shared/utils/movie/formatGenres'
  import { MODAL } from '#shared/types/app/modal/modalIds'

  definePageMeta({
    layout: 'default'
  })

  const route = useRoute()
  const { locale } = useI18n()

  const movieId = computed(() =>
    Number((route.params.slug as string).split('-')[0])
  )

  const { data } = await useMovieDetails(movieId.value)

  if (!data.value) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Movie not found',
    })
  }

  const movieDetails = data.value.movie
  const heroTheme = data.value.heroTheme

  //console.log(heroTheme, 'heroTheme')

  const genreTitles = formatGenres(movieDetails.genres, locale.value)

  const modalStore = useModalStore()

  const { data: videos } = await useFetch(`/api/tmdb/movie/${movieId.value}/videos`)
  const { data: credits } = await useMovieCredits(movieId.value)

  //console.log(credits.value, 'credits')

  const cast = computed(() =>
    credits.value ? credits.value.cast : []
  )

  const crew = computed(() =>
    credits.value ? credits.value.crew : null
  )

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