<script setup lang="ts">
import { computed } from 'vue'
import dayjs from 'dayjs'
import localizedFormat from 'dayjs/plugin/localizedFormat'
import relativeTime from 'dayjs/plugin/relativeTime'
import isToday from 'dayjs/plugin/isToday'
import isYesterday from 'dayjs/plugin/isYesterday'
import { PhArrowRight, PhCheck, PhClock, PhX } from '@phosphor-icons/vue'

dayjs.extend(localizedFormat)
dayjs.extend(relativeTime)
dayjs.extend(isToday)
dayjs.extend(isYesterday)

const props = defineProps<{
  title: string
  message: string
  date?: string | Date
  icon?: string
  status?: 'approved' | 'rejected' | 'reviewed' | 'pending'
  isClicked?: boolean
}>()

const formattedDate = computed(() => {
  if (!props.date) return ''
  const d = dayjs(props.date)

  if (d.isToday()) return 'Today'
  if (d.isYesterday()) return 'Yesterday'

  const diffDays = dayjs().diff(d, 'day')
  if (diffDays <= 30) return d.fromNow()

  return d.format('MMM D, YYYY')
})

const statusColor = computed(() => {
  switch (props.status) {
    case 'approved': return 'bg-green-500'
    case 'rejected': return 'bg-red-500'
    case 'reviewed': return 'bg-blue-500'
    case 'pending': return 'bg-yellow-400'
    default: return 'bg-gray-300'
  }
})

const StatusIcon = computed(() => {
  switch (props.status) {
    case 'approved': return PhCheck
    case 'rejected': return PhX
    case 'pending': return PhClock
    case 'reviewed': return PhArrowRight
    default: return null
  }
})
</script>

<template>
  <div
    class="flex items-start gap-3 p-3 border border-gray-100 transition-colors duration-200"
    :class="isClicked ? 'bg-blue-50' : 'bg-white'"
  >
    <div class="relative w-10 h-10 shrink-0">
      <div
        class="w-10 h-10 flex items-center justify-center rounded-md bg-linear-to-r from-red-500 to-pink-600"
      >
        <img v-if="icon" :src="icon" alt="icon" class="w-8 h-8" />
      </div>
      <span
        v-if="status && StatusIcon"
        :class="`absolute -bottom-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-white ${statusColor}`"
      >
        <component :is="StatusIcon" :size="10" />
      </span>
    </div>

    <div class="flex-1 text-sm leading-snug">
      <p class="font-semibold text-gray-800">{{ title }}</p>
      <p class="text-gray-600">{{ message }}</p>
    </div>

    <div class="text-xs text-gray-400 whitespace-nowrap">
      {{ formattedDate }}
    </div>
  </div>
</template>
