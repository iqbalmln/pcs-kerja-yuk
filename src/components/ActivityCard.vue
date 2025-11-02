<script setup lang="ts">
import { PhClock, PhClockClockwise } from '@phosphor-icons/vue';
import { defineProps } from 'vue'

defineProps<{
  checkInTime?: string
  workingHours?: string
  checkOutTime?: string
}>()
</script>
<template>
  <section
    class="rounded-2xl p-4 flex flex-col gap-4"
  >
    <div class="flex items-center justify-between">
      <h2 class="text-base font-bold text-gray-800">Today's Activity</h2>
    </div>
    <div class="flex items-center justify-between text-center px-4">
      <div class="flex flex-col items-center gap-2">
        <PhClock :size="32" color="red" />
        <p
          class="text-sm font-semibold"
        >
          {{ checkInTime || '-' }}
        </p>
        <p class="text-xs text-gray-500 mb-1">Check In</p>
      </div>
      <div class="flex flex-col items-center gap-2">
        <PhClockClockwise :size="32" color="red" />
        <p
          class="text-base font-bold text-red-500"
        >
          {{ workingHours || '0h 0m' }}
        </p>
        <p class="text-xs text-gray-500 mb-1">Working Hours</p>
      </div>
      <div class="flex flex-col items-center gap-2">
        <PhClockAfternoon :size="32" color="red" />
        <p
        class="text-sm font-semibold"
        >
        {{ checkOutTime || '--:--' }}
      </p>
      <p class="text-xs text-gray-500 mb-1">Check Out</p>
      </div>
    </div>
  </section>
</template>

