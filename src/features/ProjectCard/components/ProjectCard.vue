<script setup lang="ts">
import type { Project } from '@/types/Project'
import ProjectStatusBadge from './ProjectStatusBadge.vue'

defineProps<{ project: Project }>()
</script>

<template>
  <div class="card">
    <span class="flex sm:flex-row flex-col sm:gap-4 justify-between">
      <h3 class="text-xl font-semibold mb-2">{{ project.name }}</h3>
      <ProjectStatusBadge :projectStatus="project.status" />
    </span>
    <div class="mt-2 flex flex-col sm:flex-row sm:items-end sm:justify-between">
      <span>
        <p>Owner: {{ project.owner }}</p>
        <p>Created At: {{ new Date(project.createdAt).toLocaleDateString() }}</p>
      </span>
      <button class="button-primary mt-4" aria-labelledby="View details">View details</button>
    </div>
  </div>
</template>
