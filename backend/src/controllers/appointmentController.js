// src/controllers/appointmentController.js
const Appointment = require('../models/Appointment');
const axios = require('axios'); // Precisamos do axios para a chamada de clima
const { differenceInDays } = require('date-fns'); // Uma biblioteca útil para lidar com datas

// --- RECEITA 1: CRIAR UMA NOVA CONSULTA (VERSÃO ATUALIZADA) ---
const createAppointment = async (req, res) => {
  try {
    const { doctorName, date, time } = req.body;

    const existingAppointment = await Appointment.findOne({ doctorName, date, time });
    if (existingAppointment) {
      return res.status(400).json({ message: 'Este horário não está mais disponível.' });
    }

    // --- LÓGICA DO ALERTA DE CHUVA ---
    let weatherAlert = false; // Começamos com o alerta como falso
    const appointmentDate = new Date(date);
    const today = new Date();
    // A API gratuita do OpenWeatherMap fornece previsão para os próximos 7 dias.
    // Verificamos se a data do agendamento está dentro desse período.
    const daysDifference = differenceInDays(appointmentDate, today);

    if (daysDifference >= 0 && daysDifference <= 7) {
      const lat = process.env.CLINIC_LAT;
      const lon = process.env.CLINIC_LON;
      const apiKey = process.env.OPENWEATHER_API_KEY;
      const weatherUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=pt_br`;
      
      try {
        const weatherResponse = await axios.get(weatherUrl);
        // A resposta contém uma lista 'list' com previsões a cada 3 horas.
        // Vamos procurar na lista por uma previsão para o dia da consulta.
        for (const forecast of weatherResponse.data.list) {
          const forecastDate = new Date(forecast.dt_txt);
          // Se encontrarmos uma previsão para o dia correto que contenha "Rain" na descrição...
          if (forecastDate.toDateString() === appointmentDate.toDateString() && forecast.weather[0].main.includes('Rain')) {
            weatherAlert = true; // ...marcamos nosso alerta como verdadeiro...
            break; // ...e paramos de procurar.
          }
        }
      } catch (weatherError) {
        // Se a API de clima falhar, apenas registramos o erro e continuamos sem o alerta.
        console.error("Erro ao consultar a API de clima:", weatherError.message);
      }
    }
    // --- FIM DA LÓGICA DO ALERTA DE CHUVA ---

    const appointment = new Appointment({
      patientId: req.user._id,
      doctorName,
      date,
      time,
      weatherAlert, // Usamos o valor da nossa variável de alerta
    });

    const createdAppointment = await appointment.save();
    res.status(201).json(createdAppointment);

  } catch (error) {
    res.status(500).json({ message: 'Erro no servidor ao criar agendamento', error: error.message });
  }
};

// --- RECEITA 2: LISTAR MINHAS CONSULTAS (sem alterações) ---
const getMyAppointments = async (req, res) => {
  try {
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