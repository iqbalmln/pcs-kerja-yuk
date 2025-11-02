import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import NotificationView from '../views/NotificationView.vue'
import ChartsView from '@/views/ChartsView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { title: 'Home | PCS Portal' },
    },
    {
      path: '/notification',
      name: 'notification',
      component: NotificationView,
      meta: { title: 'Notification | PCS Portal' },
    },
    {
      path: '/chart',
      name: 'Chart',
      component: ChartsView,
      meta: { title: 'Chart' },
    },
  ],
})

router.afterEach((to) => {
  document.title = (to.meta.title as string) || 'PCS Portal'
})

export default router
