<template>
  <NuxtLinkLocale
    :to="mediaUrl"
    class="block border-app-slate-600 rounded-lg overflow-hidden">
    <span class="block h-74.25 mb-4 rounded-lg overflow-hidden">
      <NuxtImg
        class="h-full w-full object-cover"
        :src="getTmdbImage(media.posterPath, 'w500')"
        :alt="media.title"
      />
    </span>

    <h3 class="pl-2 pr-2 pb-2 text-app-slate-300 overflow-hidden">
      {{ media.title }}
    </h3>

     <span class="block pl-2 pr-2 pb-2">
      {{ media.releaseDate }}
    </span>
  </NuxtLinkLocale>
</template>

<script setup lang="ts">
  import type { MovieItem } from '#shared/types/tmdb/lists/movie/MovieItem'
  import type { TvItem } from '#shared/types/tmdb/lists/tv/TvItem'
  import { getTmdbImage } from '#shared/utils/getTmdbImage'
  import { createEntityUrl } from '#shared/utils/createEntityUrl'
  //import { ROUTES } from '#shared/types/tmdb/routing/routes.ts'
  import { mapMedia } from '#shared/mappers/tmdb/media'

  const props = defineProps<{
    item: MovieItem | TvItem
  }>()

  //console.log(props.item)

  const media = mapMedia(props.item)

  const mediaUrl = createEntityUrl({
    segment: media.mediaType,
    id: media.id,
    slug: media.title
  })

  //console.log(media)
</script>