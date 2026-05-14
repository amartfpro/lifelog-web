import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/LoginView.vue'),
    meta: { public: true, hideShell: true },
  },
  {
    path: '/registro',
    name: 'register',
    component: () => import('@/views/RegisterView.vue'),
    meta: { public: true, hideShell: true },
  },
  {
    path: '/olvide-contrasena',
    name: 'forgot-password',
    component: () => import('@/views/ForgotPasswordView.vue'),
    meta: { public: true, hideShell: true },
  },
  { path: '/', redirect: '/diario' },
  {
    path: '/diario',
    name: 'diario',
    component: () => import('@/views/DiarioView.vue'),
    meta: { pageIndex: 1 },
  },
  {
    path: '/habitos',
    name: 'habitos',
    component: () => import('@/views/HabitosView.vue'),
    meta: { pageIndex: 2 },
  },
  {
    path: '/objetivos',
    name: 'objetivos',
    component: () => import('@/views/ObjetivosView.vue'),
    meta: { pageIndex: 3 },
  },
  {
    path: '/configuracion',
    name: 'configuracion',
    component: () => import('@/views/ConfiguracionView.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { public: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to) => {
  const auth = useAuthStore();
  if (!auth.initialized) {
    await auth.initialize();
  }
  if (!to.meta.public && !auth.isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } };
  }
  if (to.meta.public && to.name === 'login' && auth.isAuthenticated) {
    return { name: 'diario' };
  }
});

export default router;
