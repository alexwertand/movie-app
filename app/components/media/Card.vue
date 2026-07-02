<template>
  <NuxtLinkLocale
    :to="mediaUrl"
    class="block w-50 bg-app-slate-800 border border-app-slate-600 rounded-lg overflow-hidden">
    <div class="rounded-bl-lg rounded-br-lg overflow-hidden">
      <NuxtImg
        class="w-full h-auto"
        :src="getTmdbImage(media.posterPath, 'original')"
        :alt="media.title"
      />
    </div>

    <div class="pl-2 pt-4 pr-2 pb-4">
      <h3 class="text-app-slate-300">
        {{ media.title }}
      </h3>

      <div>
        {{ media.releaseDate }}
      </div>
    </div>
  </NuxtLinkLocale>
</template>

<script setup lang="ts">
  import type { TrendingItem } from '#shared/types/tmdb/lists/trending/TrendingItem'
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