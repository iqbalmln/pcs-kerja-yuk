<script setup lang="ts">
import { defineProps } from 'vue'

defineProps<{
  name: string
  role: string
  memberSince: string
  location: string
  type: 'ICO' | 'IDO'
}>()
</script>


<template>
  <div
    class="bg-linear-to-r from-red-500 to-pink-600 shadow-lg text-white text-sm rounded-xl p-4 flex flex-col gap-4"
  >
    <div class="flex justify-between gap-0.5 w-full">
      <div class="flex gap-2">
        <figure class="w-12 h-12">
          <img
            src="@/assets/avatar/avatar.png"
            alt="Member Avatar"
            class="object-cover rounded-full mb-2"
          />
        </figure>
        <div class="flex flex-col">
          <h3 class="font-semibold text-base">{{ name }}</h3>
          <p class="text-sm opacity-90 italic">{{ role }}</p>
        </div>
      </div>
      <div class="flex flex-col items-end">
        <p class="text-xs italic opacity-80">Member since</p>
        <p class="font-semibold text-base">{{ memberSince }}</p>
      </div>
    </div>

    <div class="flex justify-between items-end">
      <div>
        <p class="opacity-90">Location</p>
        <p class="font-medium mb-1">{{ location }}</p>
      </div>
      <span class="text-xs italic">{{ type }}</span>
    </div>
  </div>
</template>