<script setup lang="ts">
import ActivityCard from '@/components/ActivityCard.vue'
import MemberCard from '@/components/MemberCard.vue'
import {
  PhBell,
  PhHouse,
  PhCalendarCheck,
  PhFileText,
  PhGear,
  PhSignOut,
} from '@phosphor-icons/vue'

import NewsCard from '@/components/NewsCard.vue'
import OnlineUsersCard from '@/components/OnlineUsersCard.vue'
import { newsList, onlineUsers } from '@/constants/home'
import { onMounted, onUnmounted, ref } from 'vue'
import emblaCarouselVue from 'embla-carousel-vue'

const homeRef = ref<HTMLElement | null>(null)
const hasShadow = ref(false)
const greeting = ref('')

const updateGreeting = () => {
  const hour = new Date().getHours()
  if (hour < 12) greeting.value = 'Good Morning!'
  else if (hour < 17) greeting.value = 'Good Afternoon!'
  else if (hour < 21) greeting.value = 'Good Evening!'
  else greeting.value = 'Good Night!'
}

const onListScroll = () => {
  if (!homeRef.value) return
  hasShadow.value = homeRef.value.scrollTop > 8
}

onMounted(() => {
  updateGreeting()
  homeRef.value?.addEventListener('scroll', onListScroll, { passive: true })
})

onUnmounted(() => {
  homeRef.value?.removeEventListener('scroll', onListScroll)
})

const options = {
  loop: true,
  align: 'center' as const,
  dragFree: false,
  slidesToScroll: 1,
}

const [emblaRef, emblaApi] = emblaCarouselVue(options)

const selectedIndex = ref(0)
const scrollSnaps = ref<number[]>([])

onMounted(() => {
  if (!emblaApi.value) return
  scrollSnaps.value = emblaApi.value.scrollSnapList()
  const onSelect = () => {
    selectedIndex.value = emblaApi.value?.selectedScrollSnap() ?? 0
  }
  emblaApi.value.on('select', onSelect)
  onSelect()
})

const scrollTo = (index: number) => {
  emblaApi.value?.scrollTo(index)
}

</script>

<template>
  <div class="w-full h-screen overflow-hidden flex justify-center">
    <section
      class="container mx-auto max-w-md shadow-md h-full flex flex-col relative bg-white"
    >
      <header
        class="flex items-center justify-between px-4 py-8 shrink-0 sticky top-0 bg-white z-20 transition-shadow duration-300"
        :class="hasShadow ? 'shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)]' : ''"
      >
        <figure>
          <img alt="Vue logo" class="logo" src="@/assets/logo.png" width="125" height="125" />
        </figure>
        <router-link
          to="/notification"
          class="relative text-gray-700 hover:text-red-500 transition-colors duration-200"
        >
          <PhBell :size="24" />
          <span
            class="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border border-white"
          ></span>
        </router-link>
      </header>

      <main
        ref="homeRef"
        class="flex flex-col gap-4 overflow-y-auto overflow-x-hidden px-4 pb-10 grow no-scrollbar"
      >
        <section class="flex flex-col gap-2">
          <p class="text-sm">{{greeting}}</p>
          <MemberCard
            name="Iqbal Maulana"
            role="Software Engineer"
            memberSince="December 2025"
            type="ICO"
            location="Jakarta, IDN"
          />
        </section>

        <section class="flex flex-col gap-2">
          <ActivityCard checkInTime="08:00" workingHours="03:00:00" checkOutTime="" />
        </section>

        <section class="relative flex flex-col gap-2">
          <h2 class="font-bold">PCS News</h2>
          <div class="embla pb-4" ref="emblaRef">
            <div class="embla__container flex gap-6 px-2">
              <div
                v-for="(item, index) in newsList"
                :key="index"
                class="embla__slide shrink-0 w-[75%] flex justify-center shadow-lg rounded-2xl"
              >
                <NewsCard
                  :senderName="item.senderName"
                  :avatar-sender-url="item.avatarSenderUrl"
                  :date="item.date"
                  :messages="item.messages"
                />
              </div>
            </div>
          </div>

          <div class="flex justify-center mt-3 gap-2">
            <button
              v-for="(snap, index) in scrollSnaps"
              :key="index"
              @click="scrollTo(index)"
              class="w-2.5 h-2.5 rounded-full transition-all duration-300"
              :class="index === selectedIndex ? 'bg-red-500 scale-110' : 'bg-gray-300'"
            ></button>
          </div>
        </section>

        <section class="relative flex flex-col gap-2">
          <h2 class="font-bold">Online</h2>
          <OnlineUsersCard :users="onlineUsers" />
        </section>
      </main>

      <footer
        class="sticky bottom-0 bg-white border-t border-gray-200 flex justify-between items-end py-2 h-16"
      >
        <button class="flex-1 flex flex-col items-center text-red-500">
          <PhHouse :size="24" />
          <span class="text-xs font-bold">Home</span>
        </button>

        <button class="flex-1 flex flex-col items-center text-gray-400">
          <PhCalendarCheck :size="24" />
          <span class="text-xs font-medium">Attendance</span>
        </button>

        <button class="flex-1 flex flex-col items-center relative">
          <div
            class="bg-red-500 p-5 rounded-full text-white shadow-md flex items-center justify-center -translate-y-0.5 scale-105"
          >
            <PhSignOut :size="28" />
          </div>
          <span class="text-xs font-bold text-red-500 mt-1">Check Out</span>
        </button>

        <button class="flex-1 flex flex-col items-center text-gray-400">
          <PhFileText :size="24" />
          <span class="text-xs font-medium">Form</span>
        </button>

        <button class="flex-1 flex flex-col items-center text-gray-400">
          <PhGear :size="24" />
          <span class="text-xs font-medium">Setting</span>
        </button>
      </footer>
    </section>
  </div>
</template>