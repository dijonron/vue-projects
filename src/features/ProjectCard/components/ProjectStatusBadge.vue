<script lang="ts" setup>
import type { Status } from '@/types/status'
import { Archive, CircleCheck, CirclePause } from 'lucide-vue-next'

defineProps<{ projectStatus: Status }>()
</script>

<template>
  <div
    class="badge"
    :class="{
      'bg-green-200 text-green-800': projectStatus === 'active',
      'bg-yellow-200 text-yellow-800': projectStatus === 'paused',
      'bg-gray-200 text-gray-800': projectStatus === 'archived',
    }"
  >
    <component
      :is="
        projectStatus === 'active'
          ? CircleCheck
          : projectStatus === 'paused'
            ? CirclePause
            : Archive
      "
      class="inline-block"
      :size="16"
    />
    {{ projectStatus }}
  </div>
</template>
