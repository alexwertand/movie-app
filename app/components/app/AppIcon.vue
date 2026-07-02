<template>
  <Icon
    :name="resolvedName"
    :class="class"
    :size="size" />
</template>

<script setup lang="ts">
import { ICONS, type IconName } from '#shared/types/icons/icon-registry'

const props = withDefaults(defineProps<{
  name: IconName,
  class?: string,
  size?: number | string
}>(), {
  size: 20
})

const resolvedName = computed(() => ICONS[props.name])
</script>