// src/routes/appointmentRoutes.js

const express = require('express');
const router = express.Router();

// Importa as "receitas" do nosso chef de agendamentos
const { createAppointment, getMyAppointments } = require('../controllers/appointmentController');

// Importa nosso "segurança"
const { protect } = require('../middlewares/authMiddleware');

// --- Definindo as rotas e protegendo-as ---

// Rota para criar um novo agendamento (Ex: POST /api/appointments)
// O 'protect' garante que só um usuário logado pode acessar esta rota.
router.post('/', protect, createAppointment);

// Rota para o usuário ver seus próprios agendamentos (Ex: GET /api/appointments/my-appointments)
router.get('/my-appointments', protect, getMyAppointments);

module.exports = router;