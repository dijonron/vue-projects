<script setup lang="ts">
import { useProjectsList } from '../composables/useProjectsList'
import { Loader2 } from 'lucide-vue-next'
import ProjectCard from '@/features/ProjectCard/components/ProjectCard.vue'
import SearchBar from './SearchBar.vue'
import { computed, ref } from 'vue'

const { data, error, isError, isPending, refetch } = useProjectsList()
const search = ref('')

const filtered = computed(() => {
  if (!data.value) return []
  if (!search.value.trim()) return data.value
  return data.value.filter((p) => p.name.toLowerCase().includes(search.value.toLowerCase()))
})

const handleSearch = (e: string) => {
  search.value = e
}
</script>

<template>
  <div class="page-container">
    <div v-if="isPending" class="flex flex-col items-center">
      <Loader2 :size="64" class="animate-spin mx-auto text-gray-500" />
      Loading projects...
    </div>

    <div v-else-if="isError" class="flex flex-col gap-4 items-center text-red-600">
      <p data-testid="error-message">Error loading projects: {{ error?.message }}</p>
      <button
        data-testid="retry-button"
        class="w-32 button-primary"
        @click="() => refetch()"
        aria-labelledby="Retry"
      >
        Retry
      </button>
    </div>

    <div v-else-if="data" class="max-w-4xl m-auto">
      <SearchBar @submitSearch="(e: string) => handleSearch(e)" />
      <p v-if="filtered.length === 0" class="text-center text-gray-600 mt-8">
        No projects found matching "{{ search }}"
      </p>
      <ProjectCard v-for="project in filtered" :key="project.id" :project="project" />
    </div>
  </div>
</template>
