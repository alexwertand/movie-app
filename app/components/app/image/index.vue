<template>
  <NuxtImg
    v-if="src"
    :src="src"
    :alt="alt"
    loading="lazy"
    decoding="async"
    @error="hasError = true"
  />

  <AppImagePlaceholder
    v-else
    :text="alt || 'No Image'"
  />
</template>

<script setup lang="ts">
  import type { TmdbImageSize } from '#shared/types/tmdb/image-size'

  const props = withDefaults(defineProps<{
    path: string | null
    size?: TmdbImageSize
    alt?: string
  }>(), {
    size: 'w500',
    alt: '',
  })

  const hasError = ref(false)

  const src = computed(() => {
    if (!props.path || hasError.value) {
      return null
    }

    return getTmdbImage(props.path, props.size)
  })

  watch(
    () => props.path,
    () => {
      hasError.value = false
    }
  )
</script>