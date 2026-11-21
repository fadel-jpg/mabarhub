import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'
import LfgPage from '@/pages/LfgPage.vue'
import TournamentsPage from '@/pages/TournamentsPage.vue'
import TournamentDetailPage from '@/pages/TournamentDetailPage.vue'
import AdminPage from '@/pages/AdminPage.vue'
import AboutPage from '@/pages/AboutPage.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
    meta: { title: 'Beranda - MabarHub' },
  },
  {
    path: '/lfg',
    name: 'lfg',
    component: LfgPage,
    meta: { title: 'Cari Party MLBB (LFG) - MabarHub' },
  },
  {
    path: '/turnamen',
    name: 'tournaments',
    component: TournamentsPage,
    meta: { title: 'Agenda Turnamen Lokal Kaltim - MabarHub' },
  },
  {
    path: '/turnamen/:id',
    name: 'tournament-detail',
    component: TournamentDetailPage,
    meta: { title: 'Detail Turnamen - MabarHub' },
  },
  {
    path: '/admin',
    name: 'admin',
    component: AdminPage,
    meta: { title: 'Panel Admin - MabarHub' },
  },
  {
    path: '/about',
    name: 'about',
    component: AboutPage,
    meta: { title: 'Tentang & Panduan - MabarHub' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

router.afterEach((to) => {
  if (typeof document !== 'undefined' && to.meta?.title) {
    document.title = to.meta.title
  }
})

export default router
