<script setup lang="ts">
defineProps<{ projectDescription: string }>()
</script>

<template>
  <div class="mt-4 p-4 border-t border-gray-300">
    <p>{{ projectDescription }}</p>
  </div>
</template>
