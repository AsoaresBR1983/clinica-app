// server.js - VERSÃO CORRIGIDA

const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors'); // <-- 1. ADICIONE ESTA LINHA para chamar o pacote cors
const connectDB = require('./src/config/db');
const authRoutes = require('./src/routes/authRoutes');
const userRoutes = require('./src/routes/userRoutes');
const appointmentRoutes = require('./src/routes/appointmentRoutes');
const cepRoutes = require('./src/routes/cepRoutes'); // 1. IMPORTE O NOVO ARQUIVO

dotenv.config();
connectDB();
const app = express();

// --- MIDDLEWARES ---
// A ordem aqui é crucial!
app.use(cors()); // <-- 2. ADICIONE ESTA LINHA para ativar o cors
app.use(express.json()); // O cors() deve vir ANTES das rotas

const PORTA = 3000; // Mantive sua variável, sem problemas.

// --- ROTAS DA API ---
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/appointments', appointmentRoutes); // 2. APRESENTE O NOVO CARDÁPIO AO CHEF
app.use('/api/cep', cepRoutes); // 2. APRESENTE O NOVO CARDÁPIO AO CHEF

app.get('/', (req, res) => {
  res.send('Olá! A cozinha do sistema da clínica está funcionando!');
});

app.listen(PORTA, () => {
  console.log(`Cozinha aberta e recebendo pedidos no ramal ${PORTA}`);
});