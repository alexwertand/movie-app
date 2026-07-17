<template>
  <component
    v-for="(payload, id) in modalStore.modals"
    :key="id"
    :is="modalRegistry[id]"
  />
</template>

<script setup lang="ts">
  import { modalRegistry } from './modalRegistry'

  const modalStore = useModalStore()
</script>