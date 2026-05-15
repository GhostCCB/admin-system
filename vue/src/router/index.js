import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/Admin.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/manager/home',},
    { path: '/manager', component: () => import('../views/Manager.vue'),
      children:[
        { path: 'home', component: () => import('../views/Home.vue'),},
        { path: 'admin', component: () => import('../views/Admin.vue'),},
        { path: 'about', component: () => import('../views/About.vue'),},
        { path: 'data-class', component: () => import('../views/DataClass.vue'),},
      ]
    },
    { path: '/notFound', component: () => import('../views/404.vue'),},
    { path: '/:pathMatch(.*)*', redirect: '/notFound',},
  ],
})

export default router
