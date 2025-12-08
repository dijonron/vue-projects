<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Project } from '@/types/project'
import ProjectStatusBadge from './ProjectStatusBadge.vue'
import ProjectDetails from './ProjectDetails.vue'

defineProps<{ project: Project }>()

const showDetails = ref(false)

const actionLabel = computed(() => (showDetails.value ? 'Hide details' : 'View details'))

function toggleDetails() {
  showDetails.value = !showDetails.value
}
</script>

<template>
  <div class="card" data-testid="project-card">
    <span class="flex sm:flex-row flex-col sm:gap-4 justify-between">
      <h3 class="text-xl font-semibold mb-2">{{ project.name }}</h3>
      <ProjectStatusBadge :projectStatus="project.status" />
    </span>
    <div class="mt-2 flex flex-col sm:flex-row sm:items-end sm:justify-between">
      <span>
        <p>Owner: {{ project.owner }}</p>
        <p>Created At: {{ new Date(project.createdAt).toLocaleDateString() }}</p>
      </span>
      <button
        data-testid="toggle-details-button"
        class="button-primary mt-4"
        :aria-label="actionLabel"
        @click="toggleDetails"
      >
        {{ actionLabel }}
      </button>
    </div>

    <transition
      enter-active-class="transition-all duration-300 ease-out overflow-hidden"
      enter-from-class="max-h-0 opacity-0"
      enter-to-class="max-h-40 opacity-100"
      leave-active-class="transition-all duration-200 ease-in overflow-hidden"
      leave-from-class="max-h-40 opacity-100"
      leave-to-class="max-h-0 opacity-0"
    >
      <ProjectDetails v-if="showDetails" :projectDescription="project.description" />
    </transition>
  </div>
</template>
