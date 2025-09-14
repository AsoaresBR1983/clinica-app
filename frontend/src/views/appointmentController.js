// src/controllers/appointmentController.js
const Appointment = require('../models/Appointment');

// --- RECEITA 1: CRIAR UMA NOVA CONSULTA ---
// @desc    Criar um novo agendamento
// @route   POST /api/appointments
// @access  Private (só para usuários logados)
const createAppointment = async (req, res) => {
  try {
    // 1. Pegamos os "ingredientes" do pedido: médico, data e hora.
    const { doctorName, date, time } = req.body;

    // 2. Verificamos se o horário já está ocupado para este médico.
    const existingAppointment = await Appointment.findOne({ doctorName, date, time });
    if (existingAppointment) {
      return res.status(400).json({ message: 'Este horário não está mais disponível.' });
    }

    // 3. Criamos o novo agendamento usando nosso molde.
    // O ID do paciente vem do nosso "segurança" (authMiddleware), que o anexa em req.user.
    const appointment = new Appointment({
      patientId: req.user._id, // ID do usuário logado
      doctorName,
      date,
      time,
    });

    // 4. Salvamos o agendamento no banco de dados.
    const createdAppointment = await appointment.save();
    res.status(201).json(createdAppointment);

  } catch (error) {
    res.status(500).json({ message: 'Erro no servidor ao criar agendamento', error: error.message });
  }
};

// --- RECEITA 2: LISTAR MINHAS CONSULTAS ---
// @desc    Obter os agendamentos do usuário logado
// @route   GET /api/appointments/my-appointments
// @access  Private
const getMyAppointments = async (req, res) => {
  try {
    // Buscamos no banco todos os agendamentos cujo patientId seja igual ao do usuário logado.
    const appointments = await Appointment.find({ patientId: req.user._id }).sort({ date: 'asc' });
    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ message: 'Erro no servidor ao buscar agendamentos', error: error.message });
  }
};

module.exports = {
  createAppointment,
  getMyAppointments,
};