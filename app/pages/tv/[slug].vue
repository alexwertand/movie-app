<template>
  <div>{{ tvId }}</div>
</template>

<script setup lang="ts">
  definePageMeta({
    layout: 'default'
  })

  const route = useRoute()

  const slug = route.params.slug as string

  const tvId = computed(() => {
    return Number(slug.split('-')[0])
  })

  const { data } = await useFetch(() =>
    `/api/tmdb/tv/${tvId.value}`
  )
</script>