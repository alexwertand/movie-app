<template>
  <AppModal @close="close">
    <iframe
      :src="videoUrl"
      class="aspect-video w-240 max-w-[90vw] rounded-lg"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      referrerpolicy="strict-origin-when-cross-origin"
      allowfullscreen
    />
  </AppModal>
</template>

<script setup lang="ts">
  import { MODAL } from '#shared/types/app/modal/modalIds'
  import type { VideoPlayerPayload } from '#shared/types/app/modal/VideoPlayerPayload'

  const modalStore = useModalStore()

  const payload = computed(() => {
    return modalStore.modals[MODAL.VIDEO_PLAYER] as VideoPlayerPayload
  })

  const videoUrl = computed(() => {
    return `https://www.youtube.com/embed/${payload.value.youtubeKey}?autoplay=1`
  })

  function close() {
    modalStore.close(MODAL.VIDEO_PLAYER)
  }
</script>