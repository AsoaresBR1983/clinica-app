// src/services/api.js
import axios from 'axios';

const api = axios.create({
  // O endereço da nossa "cozinha" (backend)
  baseURL: 'http://localhost:3000/api',
});

export default api;