<template>
  <div
    class="flex h-full w-full items-center justify-center overflow-hidden"
    :style="{
      background,
      borderRadius: typeof radius === 'number' ? `${radius}px` : radius,
    }"
  >
    <svg
      viewBox="0 0 400 600"
      class="h-full w-full"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="1"
        y="1"
        width="398"
        height="598"
        rx="16"
        fill="none"
        stroke="var(--color-app-slate-600)"
        stroke-width="2"
      />

      <g :fill="iconColor" :stroke="iconColor" opacity=".55">
        <rect
          x="85"
          y="145"
          width="230"
          height="180"
          rx="12"
          fill="none"
          stroke-width="10"
        />

        <circle
          cx="150"
          cy="200"
          r="22"
          stroke="none"
        />

        <path
          d="M105 290L170 225L225 275L265 245L315 310H105Z"
          stroke="none"
        />
      </g>

      <text
        x="200"
        y="395"
        text-anchor="middle"
        font-size="22"
        font-weight="600"
        font-family="system-ui,sans-serif"
        :fill="textColor"
      >
        {{ text }}
      </text>
    </svg>
  </div>
</template>

<script setup lang="ts">
  withDefaults(
    defineProps<{
      text?: string
      background?: string
      iconColor?: string
      textColor?: string
      radius?: number | string
    }>(),
    {
      text: 'No Image',
      background: 'var(--color-app-slate-800)',
      iconColor: 'var(--color-app-slate-500)',
      textColor: 'var(--color-app-slate-400)',
      radius: 16
    }
  )
</script>