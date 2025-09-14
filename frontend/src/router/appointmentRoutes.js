// src/routes/appointmentRoutes.js
const express = require('express');
const router = express.Router();
const { createAppointment, getMyAppointments } = require('../controllers/appointmentController');
const { protect } = require('../middlewares/authMiddleware'); // Importamos nosso "segurança"

// --- Definindo as rotas e protegendo-as ---

// Rota para criar um novo agendamento.
// O 'protect' garante que só um usuário logado pode acessar esta rota.
router.post('/', protect, createAppointment);

// Rota para o usuário ver seus próprios agendamentos.
router.get('/my-appointments', protect, getMyAppointments);

module.exports = router;