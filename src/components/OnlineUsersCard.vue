<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  users: {
    id: number | string
    name: string
    avatarUrl: string
    location: string
  }[]
}>()

const MAX_VISIBLE = 11

const visibleUsers = computed(() => props.users.slice(0, MAX_VISIBLE - 1))

const remaining = computed(() => {
  const diff = props.users.length - (MAX_VISIBLE - 1)
  return diff > 0 ? diff : 0
})
</script>

<template>
  <div class="bg-white rounded-2xl shadow-sm px-4 pt-4 pb-12">
    <div class="flex -space-x-1 overflow-visible relative">
      <template v-for="(user) in visibleUsers" :key="user.id">
        <div class="relative inline-block text-center">
          <img
            :src="user.avatarUrl"
            :alt="user.name"
            class="inline-block size-10 rounded-full ring-2 ring-white object-cover hover:scale-105 transition"
            :title="user.name"
          />
          <div class="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-16">
            <p class="text-[10px] font-semibold text-gray-800 truncate">{{ user.name }}</p>
            <p class="text-[9px] text-gray-500 truncate">{{ user.location }}</p>
          </div>
        </div>
      </template>
      <div
        v-if="remaining > 0"
        class="relative inline-flex items-center justify-center size-10 rounded-full bg-pink-600 text-xs font-semibold text-white ring-2 ring-white cursor-pointer hover:bg-pink-700 transition text-center"
      >
        +{{ remaining }}
        <div class="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-10">
          <p class="text-[10px] font-semibold text-gray-800 truncate">More</p>
        </div>
      </div>
    </div>
  </div>
</template>
