// src/models/User.js

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs'); // Precisamos instalar essa ferramenta!

// Esta é a nossa "ficha de cadastro" ou "receita" para um usuário.
// Diz quais "ingredientes" (informações) são necessários.
const userSchema = new mongoose.Schema({
  name: { type: String, required: true }, // Nome: é um texto e é obrigatório
  email: { type: String, required: true, unique: true }, // Email: texto, obrigatório e não pode se repetir
  password: { type: String, required: true }, // Senha: texto e obrigatório
  role: { type: String, enum: ['patient', 'secretary'], default: 'patient' }, // Função: só pode ser 'patient' ou 'secretary'
});

// INSTRUÇÃO ESPECIAL NA RECEITA:
// Antes de guardar (save) um usuário novo, execute esta função!
userSchema.pre('save', async function (next) {
  // Se a senha não foi modificada, não faça nada.
  if (!this.isModified('password')) {
    return next();
  }

  // "Codificador de Senha": Transforma a senha em um código secreto.
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt); // Substitui a senha original pelo código secreto
  next(); // Continua o processo de salvar
});

// INSTRUÇÃO ESPECIAL: Método para verificar a senha
// Compara a senha que o usuário digitou no login com a senha "codificada" no banco
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
module.exports = User;