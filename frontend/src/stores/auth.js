// src/stores/auth.js
import { defineStore } from 'pinia';
import api from '../services/api';
import router from '../router';

export const useAuthStore = defineStore('auth', {
  state: () => {
    const userFromStorage = localStorage.getItem('user');
    const tokenFromStorage = localStorage.getItem('token');

    return {
      // Só faz o parse se userFromStorage for uma string válida e não for "undefined"
      user: userFromStorage && userFromStorage !== 'undefined' ? JSON.parse(userFromStorage) : null,
      token: tokenFromStorage,
      appointments: [],
    };
  },
  getters: {
    isLoggedIn: (state) => !!state.token,
  },
  actions: {
    async login(email, password) {
      // (código de login existente... sem alterações aqui)
      try {
        const response = await api.post('/auth/login', { email, password });
        const { user, token } = response.data;
        this.user = user;
        this.token = token;
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('token', token);
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        router.push('/dashboard');
      } catch (error) {
        this.user = null;
        this.token = null;
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        console.error('Falha no login:', error);
        throw error;
      }
    },

    logout() {
      // (código de logout existente... sem alterações aqui)
      this.user = null;
      this.token = null;
      this.appointments = []; // Limpa os agendamentos ao sair
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      delete api.defaults.headers.common['Authorization'];
      router.push('/login');
    },

    // **NOVO: Ação para buscar os agendamentos do usuário**
    async fetchMyAppointments() {
      // Verifica se o usuário está logado para não fazer pedidos desnecessários
      if (!this.isLoggedIn) return;

      try {
        // Usamos nosso "garçom" para pedir a lista na rota que criamos no backend
        const response = await api.get('/appointments/my-appointments');
        // Guardamos a lista recebida na nossa "gaveta" (state)
        this.appointments = response.data;
      } catch (error) {
        console.error('Erro ao buscar agendamentos:', error);
        // Opcional: mostrar uma notificação de erro para o usuário
      }
    },

    // **NOVO: Ação para criar um novo agendamento**
    async scheduleAppointment(appointmentData) {
      if (!this.isLoggedIn) return;

      try {
        // Envia os dados do novo agendamento (ex: { doctorName, date, time }) para a API
        await api.post('/appointments', appointmentData);
        // Após criar com sucesso, buscamos a lista atualizada para refletir a mudança
        await this.fetchMyAppointments();
      } catch (error) {
        console.error('Erro ao criar agendamento:', error);
        // É importante relançar o erro para que o formulário saiba que falhou
        throw error;
      }
    },
  },
});