<script setup lang="ts">
import { ref } from 'vue'

const searchQuery = ref('')

const emit = defineEmits<{
  (e: 'submitSearch', query: string): void
}>()
</script>

<template>
  <div class="mb-4 flex flex-row gap-2">
    <input
      v-model="searchQuery"
      type="text"
      class="border p-2 rounded w-full"
      placeholder="Search projects…"
      aria-label="Search projects"
    />
    <button
      data-testid="submit-search-button"
      @click="emit('submitSearch', searchQuery)"
      class="button-primary"
      aria-label="Submit search"
    >
      Search
    </button>
    <button
      data-testid="clear-search-button"
      @click="
        () => {
          searchQuery = ''
          emit('submitSearch', '')
        }
      "
      class="button-secondary"
      aria-label="Clear search"
    >
      Clear
    </button>
  </div>
</template>
