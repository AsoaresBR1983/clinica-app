// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import LoginView from '../views/LoginView.vue';
import DashboardView from '../views/DashboardView.vue';
import RegisterView from '../views/RegisterView.vue';

const routes = [
  {
    path: '/',
    redirect: '/dashboard', // Agora a página inicial tenta ser o dashboard
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView,
  },
  // 2. ADICIONE A NOVA ROTA DE CADASTRO
  {
    path: '/register',
    name: 'register',
    component: RegisterView,
  },
  {

    path: '/dashboard',
    name: 'dashboard',
    component: DashboardView,
    meta: { requiresAuth: true }, // **NOVO: Marcamos esta rota como protegida**
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// **NOVO: Criando o "Segurança" (Navigation Guard)**
router.beforeEach((to, from, next) => {
  // Pega as informações do nosso "cérebro" (Pinia)
  const authStore = useAuthStore();

  // Verifica se a rota para onde o usuário vai (to) requer autenticação
  const requiresAuth = to.meta.requiresAuth;

  // Se a rota é protegida E o usuário NÃO está logado...
  if (requiresAuth && !authStore.isLoggedIn) {
    // ...redireciona o usuário para a página de login.
    next('/login');
  } else {
    // ...caso contrário, permite que ele continue para a página de destino.
    next();
  }
});

export default router;