import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import login from '@/views/login.vue'
import shop from '@/views/shop.vue'
import Qoshimcha from '@/views/qoshimcha.vue'
import chalenj from '@/views/chalenj.vue'
import birbir from '@/views/birbir.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/login',
      name: 'login',
      component: login,
    },
    {
      path: '/shop',
      name: 'shop',
      component: shop,
    },
     {
      path: '/dars',
      name: 'qoshimcha',
      component: Qoshimcha,
    },
    {
      path: '/chalenj',
      name: 'chalenj',
      component: chalenj,
    },
    {
      path: '/bir',
      name: 'bir',
      component: birbir,
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
  ],
})

export default router
