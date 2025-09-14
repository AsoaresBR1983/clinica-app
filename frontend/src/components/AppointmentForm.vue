<script setup>
import { ref } from 'vue';
import { useAuthStore } from '../stores/auth';

// Inicializamos a store para poder usar a ação de agendamento
const authStore = useAuthStore();

// "Caixas" reativas para guardar os dados do formulário
const doctorName = ref('');
const date = ref('');
const time = ref('');

// "Caixas" para feedback ao usuário
const errorMessage = ref(null);
const successMessage = ref(null);

// Definimos um "evento" que este componente pode disparar para avisar o componente "pai"
const emit = defineEmits(['appointment-created']);

const handleSubmit = async () => {
  // Limpa mensagens antigas
  errorMessage.value = null;
  successMessage.value = null;

  // Monta o objeto com os dados do agendamento
  const appointmentData = {
    doctorName: doctorName.value,
    date: date.value,
    time: time.value,
  };

  try {
    // Chama a ação da nossa store para criar o agendamento
    await authStore.scheduleAppointment(appointmentData);
    
    // Mostra uma mensagem de sucesso
    successMessage.value = 'Consulta agendada com sucesso!';

    // Limpa o formulário
    doctorName.value = '';
    date.value = '';
    time.value = '';

    // Dispara o evento para avisar ao componente pai que um novo agendamento foi criado
    emit('appointment-created');

  } catch (error) {
    // Mostra a mensagem de erro que veio da API (se houver) ou uma genérica
    errorMessage.value = error.response?.data?.message || 'Ocorreu um erro ao agendar a consulta.';
  }
};
</script>

<template>
  <div class="form-container">
    <h2>Agendar Nova Consulta</h2>
    <form @submit.prevent="handleSubmit">
      <div v-if="successMessage" class="success-message">{{ successMessage }}</div>
      <div v-if="errorMessage" class="error-message">{{ errorMessage }}</div>

      <div class="input-group">
        <label for="doctor">Médico</label>
        <select id="doctor" v-model="doctorName" required>
          <option disabled value="">Selecione um médico</option>
          <option>Dr. House</option>
          <option>Dr. Grey</option>
          <option>Dr. Strange</option>
        </select>
      </div>

      <div class="input-group">
        <label for="date">Data</label>
        <input type="date" id="date" v-model="date" required />
      </div>

      <div class="input-group">
        <label for="time">Hora</label>
        <input type="time" id="time" v-model="time" required />
      </div>

      <button type="submit" class="submit-button">Agendar</button>
    </form>
  </div>
</template>

<style scoped>
.form-container {
  padding: 24px;
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
}
h2 {
  margin-top: 0;
  text-align: center;
}
.input-group {
  margin-bottom: 16px;
}
label {
  display: block;
  margin-bottom: 8px;
  font-weight: bold;
}
input, select {
  width: 100%;
  padding: 10px;
  border: 1px solid #cbd5e0;
  border-radius: 4px;
  box-sizing: border-box;
}
.submit-button {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 4px;
  background-color: #3490dc;
  color: white;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s;
}
.submit-button:hover {
  background-color: #2779bd;
}
.success-message, .error-message {
  padding: 12px;
  border-radius: 4px;
  margin-bottom: 20px;
  text-align: center;
}
.success-message {
  background-color: #f0fff4;
  color: #2f855a;
}
.error-message {
  background-color: #fef2f2;
  color: #991b1b;
}
</style>