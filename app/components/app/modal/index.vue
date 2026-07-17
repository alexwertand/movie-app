<template>
  <Teleport to="body">
    <div class="fixed inset-0 z-9999">
      <!-- Backdrop -->
      <div
        class="absolute inset-0 bg-black/70"
        @click="emit('close')"
      />

      <!-- Container -->
      <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
        <!-- Modal -->
        <div class="pointer-events-auto rounded-lg bg-app-slate-900 p-6">
          <slot />
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
  const emit = defineEmits<{
    close: []
  }>()

  function onKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      emit('close')
    }
  }

  onMounted(() => {
    window.addEventListener('keydown', onKeydown)
  })

  onUnmounted(() => {
    window.removeEventListener('keydown', onKeydown)
  })
</script>