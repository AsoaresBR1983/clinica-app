<script setup>
import { ref, watch } from 'vue';
import api from '../services/api'; // Nosso garçom (Axios)
import { useRouter } from 'vue-router';

const router = useRouter();

// "Caixas" reativas para todos os campos do formulário
const name = ref('');
const email = ref('');
const password = ref('');
const cep = ref('');
const street = ref('');
const city = ref('');
const state = ref('');
const feedbackMessage = ref(''); // Para mensagens de sucesso ou erro

// O "Espião" do Vue: A função watch
// Ele fica "observando" a variável 'cep'. Quando ela muda, ele executa uma função.
watch(cep, async (newCep) => {
  // Removemos caracteres não numéricos e verificamos se o CEP tem 8 dígitos
  const numericCep = newCep.replace(/\D/g, '');
  if (numericCep.length === 8) {
    try {
      // Chamamos nosso novo endpoint no backend
      const response = await api.get(`/cep/${numericCep}`);
      const address = response.data;

      if (address.erro) {
        feedbackMessage.value = 'CEP não encontrado.';
      } else {
        // Preenchemos os campos de endereço com a resposta
        street.value = address.logradouro;
        city.value = address.localidade;
        state.value = address.uf;
        feedbackMessage.value = 'Endereço encontrado!';
      }
    } catch (error) {
      console.error('Erro ao buscar CEP:', error);
      feedbackMessage.value = 'Erro ao buscar CEP. Tente novamente.';
    }
  }
});

const handleRegister = async () => {
  // Lógica para registrar o usuário (vamos implementar em breve)
  alert('Funcionalidade de registrar ainda não implementada.');
};
</script>

<template>
  <div class="register-container">
    <div class="register-box">
      <h1>Cadastro de Paciente</h1>
      <form @submit.prevent="handleRegister">
        <div v-if="feedbackMessage" class="feedback-message">{{ feedbackMessage }}</div>

        <input v-model="name" type="text" placeholder="Nome Completo" required />
        <input v-model="email" type="email" placeholder="E-mail" required />
        <input v-model="password" type="password" placeholder="Senha" required />
        <input v-model="cep" type="text" placeholder="CEP (apenas números)" maxlength="8" required />
        <input v-model="street" type="text" placeholder="Rua" readonly />
        <input v-model="city" type="text" placeholder="Cidade" readonly />
        <input v-model="state" type="text" placeholder="Estado" readonly />

        <button type="submit">Cadastrar</button>
      </form>
      <p class="login-link">Já tem uma conta? <router-link to="/login">Faça login</router-link></p>
    </div>
  </div>
</template>

<style scoped>
.register-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f0f4f8;
  padding: 20px;
}
.register-box {
  width: 100%;
  max-width: 450px;
  padding: 40px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  text-align: center;
}
h1 {
  margin-bottom: 24px;
}
input {
  width: 100%;
  padding: 12px;
  margin-bottom: 16px;
  border: 1px solid #cbd5e0;
  border-radius: 4px;
  box-sizing: border-box;
}
input[readonly] {
  background-color: #f1f1f1;
  cursor: not-allowed;
}
button {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 4px;
  background-color: #3490dc;
  color: white;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
}
.login-link {
  margin-top: 20px;
  font-size: 0.9em;
  color: #718096;
}
.login-link a {
  color: #3490dc;
  text-decoration: none;
  font-weight: bold;
}
.feedback-message {
  padding: 10px;
  margin-bottom: 16px;
  border-radius: 4px;
  background-color: #ebf8ff;
  color: #3182ce;
}
</style>