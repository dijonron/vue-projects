<script setup lang="ts">
import { useProjectsList } from '../composables/useProjectsList'
import { Loader2 } from 'lucide-vue-next'
import ProjectCard from '@/features/ProjectCard/components/ProjectCard.vue'

const { data, error, isError, isPending, refetch } = useProjectsList()
</script>

<template>
  <div class="page-container">
    <div v-if="isPending" class="flex flex-col items-center">
      <Loader2 :size="64" class="animate-spin mx-auto text-gray-500" />
      Loading projects...
    </div>

    <div v-else-if="isError" class="flex flex-col gap-4 items-center text-red-600">
      Error loading projects: {{ error?.message }}
      <button class="w-32 button-primary" @click="() => refetch()" aria-labelledby="Retry">
        Retry
      </button>
    </div>

    <div v-else-if="data && data.length === 0">No projects found.</div>

    <div v-else class="max-w-4xl m-auto">
      <ProjectCard v-for="project in data" :key="project.id" :project="project" />
    </div>
  </div>
</template>
