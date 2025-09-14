// src/models/Appointment.js

const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctorName: { type: String, required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  status: { type: String, enum: ['scheduled', 'confirmed', 'canceled'], default: 'scheduled' },
  weatherAlert: { type: Boolean, default: false },
}, { timestamps: true });

// A MÁGICA ACONTECE AQUI:
// Nós criamos o modelo a partir do schema...
const Appointment = mongoose.model('Appointment', appointmentSchema);

// ...E EXPORTAMOS O MODELO DIRETAMENTE.
module.exports = Appointment; // <-- GARANTA QUE ESTA LINHA ESTEJA ASSIM