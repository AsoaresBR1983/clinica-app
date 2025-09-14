// src/routes/authRoutes.js

const express = require('express');
const router = express.Router();
// Agora importamos as duas receitas do controller
const { registerUser, loginUser } = require('../controllers/authController');

// Rota para registrar
router.post('/register', registerUser);

// Rota para fazer login
router.post('/login', loginUser);

module.exports = router;