<template>
  <NuxtLinkLocale
    :to="castMemberUrl"
    class="block border-app-slate-600 rounded-lg overflow-hidden">
    <span class="block h-74.25 mb-4 rounded-lg overflow-hidden">
      <AppImage
        :path="castMember.profilePath"
      />
    </span>

    <h3 class="pl-2 pr-2 pb-2 text-app-slate-300 overflow-hidden">
      {{ castMember.name }}
    </h3>

     <span class="block pl-2 pr-2 pb-2 italic">
      {{ castMember.character }}
    </span>
  </NuxtLinkLocale>
</template>

<script setup lang="ts">
  import type { MovieCastMember } from '#shared/types/app/movie/MovieCastMember'
  import { ROUTES } from '#shared/types/tmdb/routing/routes'

  const props = defineProps<{
    item: MovieCastMember
  }>()

  //console.log(props.item)

  const castMember = props.item

  const castMemberUrl = createEntityUrl({
    segment: ROUTES.person,
    id: castMember.id,
    slug: castMember.name
  })

  //console.log(media)
</script>