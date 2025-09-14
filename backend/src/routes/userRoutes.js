// src/routes/userRoutes.js
const express = require('express');
const router = express.Router();
const { getUserProfile } = require('../controllers/userController');
const { protect } = require('../middlewares/authMiddleware'); // Importamos nosso "segurança"

// Para acessar a rota '/profile', o cliente DEVE passar pelo segurança 'protect' PRIMEIRO.
// Se o segurança liberar, aí sim ele chega na receita 'getUserProfile'.
router.get('/profile', protect, getUserProfile);

module.exports = router;