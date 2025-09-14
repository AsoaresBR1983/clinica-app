// src/config/db.js

const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config(); // Carrega os segredos do nosso cofre .env

const connectDB = async () => {
  // Vamos TENTAR nos conectar ao estoque
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`Estoque (MongoDB) Conectado com sucesso: ${conn.connection.host}`);
  } catch (error) {
    // Se a tentativa der erro (ex: senha errada), avisamos e paramos a cozinha.
    console.error(`Erro! Não foi possível conectar ao estoque: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;