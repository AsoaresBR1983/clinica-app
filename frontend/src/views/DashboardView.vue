<script setup>
import { onMounted } from 'vue';
import { useAuthStore } from '../stores/auth';

// Importamos os nossos componentes "peças de Lego"
import AppointmentForm from '../components/AppointmentForm.vue';
import AppointmentList from '../components/AppointmentList.vue';

// Inicializamos a nossa store
const authStore = useAuthStore();

// 'onMounted' é um "gancho" do ciclo de vida do Vue.
// A função dentro dele será executada assim que o componente for "montado" na tela.
onMounted(() => {
  // Pedimos ao nosso "cérebro" para buscar os agendamentos assim que a página carregar.
  authStore.fetchMyAppointments();
});
</script>

<template>
  <div class="dashboard-layout">
    <header class="dashboard-header">
      <h1>Painel da Clínica</h1>
      <div class="user-info">
        <span>Olá, <strong>{{ authStore.user?.name }}</strong>!</span>
        <button @click="authStore.logout()" class="logout-button">Sair</button>
      </div>
    </header>

    <main class="dashboard-main">
      <AppointmentForm />

      <AppointmentList :appointments="authStore.appointments" />
    </main>
  </div>
</template>

<style scoped>
.dashboard-layout {
  background-color: #f0f4f8;
  min-height: 100vh;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 40px;
  background-color: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.user-info {
  display: flex;
  align-items: center;
  gap: 20px;
}

.logout-button {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  background-color: #e53e3e;
  color: white;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.logout-button:hover {
  background-color: #c53030;
}

.dashboard-main {
  padding: 40px;
  max-width: 800px;
  margin: 0 auto;
}
</style>