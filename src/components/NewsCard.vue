<script setup lang="ts">
import dayjs from 'dayjs'
import localizedFormat from 'dayjs/plugin/localizedFormat'

defineProps<{
  avatarSenderUrl?: string
  senderName: string
  date: Date | string
  messages: string[]
}>()

dayjs.extend(localizedFormat)

const getDay = (date: Date | string) => {
  return dayjs(date).format('dddd')
}

const formatDate = (date: Date | string) => {
  return dayjs(date).format('D MMM YYYY')
}
</script>


<template>
  <div
    class="shrink-0 flex flex-col gap-4 min-h-48 w-full bg-white rounded-2xl shadow-sm p-4 snap-start hover:shadow-md transition"
  >
    <div class="flex items-center justify-between mb-2">
      <div class="flex items-center gap-2">
        <figure class="w-8 h-8">
          <img :src=avatarSenderUrl alt="avatar sender" class="rounded-full object-cover" />
        </figure>
        <h3 class="text-sm font-semibold text-red-600">{{ senderName }}</h3>
      </div>
      <div class="flex flex-col items-end">
        <p class="text-xs text-gray-500">{{ getDay(date) }}</p>
        <span class="text-xs text-gray-500">{{ formatDate(date) }}</span>
      </div>
    </div>

    <ul class="space-y-1">
      <li
        v-for="(message, index) in messages"
        :key="index"
        class="text-xs text-gray-600 leading-snug"
      >{{ message }}
      </li>
    </ul>
  </div>
</template>