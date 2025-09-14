// src/controllers/authController.js

const User = require('../models/User'); // Importamos nossa "receita" de usuário
const jwt = require('jsonwebtoken'); // Importamos nossa "máquina de crachás"

// Função auxiliar para criar o crachá (token)
const generateToken = (id) => {
  // Usamos o ID do usuário e nosso segredo do .env para criar um crachá válido por 8 horas
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '8h',
  });
};

// --- RECEITA 1: CADASTRAR NOVO USUÁRIO ---
const registerUser = async (req, res) => {
  // 1. Pegar os ingredientes (dados) que o cliente enviou: nome, email, senha.
  const { name, email, password } = req.body;

  try {
    // 2. Verificar no estoque (DB) se já existe um usuário com este e-mail.
    const userExists = await User.findOne({ email });

    if (userExists) {
      // 3. Se já existir, avisar o cliente.
      return res.status(400).json({ message: 'Este e-mail já está cadastrado.' });
    }

    // 4. Se não existir, criar um novo usuário seguindo a nossa "receita" do User.js.
    // A senha será criptografada automaticamente pelo 'pre-save' que criamos no Módulo 2.
    const user = await User.create({
      name,
      email,
      password,
    });

    // 5. Se o usuário foi criado com sucesso...
    if (user) {
      // 6. Entregar a resposta para o cliente com seus dados e um "crachá" de acesso.
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id), // Geramos o crachá!
      });
    } else {
      res.status(400).json({ message: 'Dados inválidos.' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Erro no servidor' });
  }
};

// --- RECEITA 2: FAZER LOGIN (VERIFICAR IDENTIDADE) ---
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  // ---- ESPIÃO 1: O que o Frontend enviou? ----
  console.log('--- Novo Pedido de Login ---');
  console.log('E-mail recebido:', email);
  console.log('Senha recebida:', password);
  // ------------------------------------------

  try {
    const user = await User.findOne({ email });

    // ---- ESPIÃO 2: O que encontramos no Banco de Dados? ----
    if (user) {
      console.log('Usuário encontrado no BD:', user.email);
    } else {
      console.log('Nenhum usuário encontrado no BD com esse e-mail.');
    }
    // ----------------------------------------------------

    if (user && (await user.matchPassword(password))) {
      console.log('Sucesso! A senha bateu.');
      res.status(200).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      console.log('Falha! Usuário não encontrado ou a senha não bateu.');
      res.status(401).json({ message: 'E-mail ou senha inválidos' });
    }
  } catch (error) {
    console.error('Ocorreu um erro no servidor:', error);
    res.status(500).json({ message: 'Erro no servidor' });
  }
};

// Exportamos as DUAS receitas agora.
module.exports = { registerUser, loginUser };