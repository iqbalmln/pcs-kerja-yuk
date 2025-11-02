import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import NotificationView from '../views/NotificationView.vue'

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
  ],
})

router.afterEach((to) => {
  document.title = (to.meta.title as string) || 'PCS Portal'
})

export default router
