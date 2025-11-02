<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { notifications } from '@/constants/notifications'
import NotificationItemCard from '@/components/NotificationItemCard.vue'
import { PhArrowLeft } from '@phosphor-icons/vue'

const listRef = ref<HTMLElement | null>(null)
const hasShadow = ref(false)

const onListScroll = () => {
  if (!listRef.value) return
  hasShadow.value = listRef.value.scrollTop > 8
}

onMounted(() => {
  listRef.value?.addEventListener('scroll', onListScroll, { passive: true })
})

onUnmounted(() => {
  listRef.value?.removeEventListener('scroll', onListScroll)
})
</script>

<template>
  <div class="w-full h-screen flex justify-center bg-white">
    <section class="container mx-auto max-w-md h-full flex flex-col overflow-hidden shadow-md">
      <header
        class="flex items-center gap-3 px-4 py-3 bg-white sticky top-0 z-20 transition-shadow duration-200"
        :class="hasShadow ? 'shadow-md' : ''"
      >
      <router-link to="/"><PhArrowLeft /></router-link>
        <h1 class="font-semibold text-lg">Notification</h1>
      </header>
      <main
        ref="listRef"
        class="flex flex-col grow overflow-y-auto no-scrollbar"
      >
        <NotificationItemCard
          v-for="(item, i) in notifications"
          :key="i"
          :title="item.title"
          :message="item.message"
          :date="item.date"
          :icon="item.icon"
          :status="item.status"
          :is-clicked="item.isClicked"
        />
      </main>
    </section>
  </div>
</template>
