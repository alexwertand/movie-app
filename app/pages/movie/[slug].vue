<template>
  <div>{{ movieId }}</div>
</template>

<script setup lang="ts">
  definePageMeta({
    layout: 'default'
  })

  const route = useRoute()

  const slug = route.params.slug as string

  const movieId = computed(() => {
    return Number(slug.split('-')[0])
  })

  const { data } = await useFetch(() =>
    `/api/tmdb/movie/${movieId.value}`
  )

  /* console.log(route, 'route') */
  /* console.log(slug, 'slug') */

  /* console.log(data.value) */
</script>