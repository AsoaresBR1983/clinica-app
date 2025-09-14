<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router'; // Importa o nosso "mapa"
import { useAuthStore } from '../stores/auth'; // Importa nosso "cérebro"

// Criamos as "caixas" reativas
const email = ref('');
const password = ref('');
const errorMessage = ref(null); // Caixa para guardar mensagens de erro

// Inicializamos as ferramentas
const router = useRouter();
const authStore = useAuthStore();

const handleLogin = async () => {
  errorMessage.value = null; // Limpa erros antigos
  try {
    // Chamamos a ação de login do nosso "cérebro"
    await authStore.login(email.value, password.value);
    // Se o login funcionou, navegamos para o painel
    router.push('/dashboard');
  } catch (error) {
    // Se o login falhou, o "cérebro" nos avisa, e nós mostramos uma mensagem
    errorMessage.value = 'E-mail ou senha inválidos. Tente novamente.';
    console.error(error);
  }
};
</script>

<template>
  <div class="login-container">
    <div class="login-box">
      <h1>Login</h1>
      <p>Acesse o painel da clínica</p>
      <form @submit.prevent="handleLogin">
        <div v-if="errorMessage" class="error-message">{{ errorMessage }}</div>

        <div class="input-group">
          <label for="email">E-mail</label>
          <input type="email" id="email" v-model="email" required />
        </div>
        <div class="input-group">
          <label for="password">Senha</label>
          <input type="password" id="password" v-model="password" required />
        </div>
        
        <button type="submit" class="login-button">Entrar</button>
      </form>
      
      <p class="register-link">Não tem uma conta? <router-link to="/register">Cadastre-se</router-link></p>

    </div>
  </div>
</template>

<style scoped>
/* ... (todo o seu CSS de antes) ... */
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #f0f4f8;
}
.login-box {
  padding: 40px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  text-align: center;
  width: 100%;
  max-width: 400px;
}
h1 {
  margin-top: 0;
  color: #1a202c;
}
p {
  color: #718096;
  margin-bottom: 24px;
}
.input-group {
  margin-bottom: 20px;
  text-align: left;
}
label {
  display: block;
  margin-bottom: 8px;
  color: #4a5568;
  font-weight: bold;
}
input {
  width: 100%;
  padding: 10px;
  border: 1px solid #cbd5e0;
  border-radius: 4px;
  box-sizing: border-box;
}
.login-button {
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
.register-link {
  margin-top: 20px;
  font-size: 0.9em;
  color: #718096;
}
.register-link a {
  color: #3490dc;
  text-decoration: none;
  font-weight: bold;
}
.login-button:hover {
  background-color: #2779bd;
}

/* Estilo para a mensagem de erro */
.error-message {
  background-color: #fef2f2;
  color: #991b1b;
  padding: 12px;
  border-radius: 4px;
  margin-bottom: 20px;
  text-align: center;
}
</style>