<script setup>
defineProps({
  direction: { type: String, default: 'up-right' },
})
</script>

<template>
  <svg class="arrow-icon" :class="{ 'arrow-down': direction === 'down' }" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <path :d="direction === 'up-right' ? 'M4 12l8-8M7 4h5v5' : 'M8 12V4M4.5 7.5 8 4l3.5 3.5'" />
  </svg>
</template>
