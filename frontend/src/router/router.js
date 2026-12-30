import { createRouter, createWebHistory } from 'vue-router'
import { LOCALES, localePath, rememberedLocale, setLocale } from '@/utils/i18n'

const MainView = () => import(/* webpackChunkName: "main" */ '@/views/MainView.vue');
const Home = () => import(/*webpackChunkName: "home"*/ '@/views/Home.vue');
const ProjectDetail = () => import(/*webpackChunkName: "project-detail*/ '@/views/ProjectDetail.vue');

// An address without a language opens in the visitor's last choice, or English.
const addLocale = (path) => (to) => ({
  path: localePath(path(to), rememberedLocale()),
  query: to.query,
  hash: to.hash
})

const routes = [
  {
    // "/en/", "/es/project/1"...
    path: `/:locale(${LOCALES.map(({ code }) => code).join('|')})`,
    component: MainView,
    children: [
      {
        path: '',
        component: Home
      },
      {
        path: 'project/:id',
        component: ProjectDetail
      }
    ]
  },
  // Links shared before the languages existed keep working.
  { path: '/project/:id', redirect: addLocale((to) => `/project/${to.params.id}`) },
  { path: '/:unknown(.*)*', redirect: addLocale(() => '/') }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // Changing only the language: stay where the visitor was reading.
    if (from.matched.length && to.params.locale !== from.params.locale && to.params.id === from.params.id) return false
    if (to.hash) {
      const target = document.querySelector(to.hash)
      if (target) {
        return {
          top: target.getBoundingClientRect().top + window.scrollY - 32,
          // Coming from another page, jump: content above is still loading and a
          // smooth scroll would aim at a position that is about to move.
          behavior: to.path === from.path ? 'smooth' : 'instant'
        }
      }
    }
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0 }
  }
})

router.beforeEach((to) => {
  const { locale } = to.params
  // "/es" and "/es/" are the same page; keep one address for it.
  if (to.path === `/${locale}`) return { path: `/${locale}/`, query: to.query, hash: to.hash, replace: true }
  setLocale(locale)
})

export default router