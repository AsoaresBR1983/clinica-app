<script setup>
// Este componente recebe uma "propriedade" chamada 'appointments' de seu componente pai.
// Pense nisso como um "dado" que é passado de cima para baixo.
defineProps({
  appointments: {
    type: Array,
    required: true,
  },
});

// Função para formatar a data para o padrão brasileiro (dd/mm/aaaa)
const formatDate = (dateString) => {
  const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
  return new Date(dateString).toLocaleDateString('pt-BR', options);
};
</script>

<template>
  <div class="list-container">
    <h2>Minhas Consultas</h2>
    <div v-if="appointments.length === 0" class="no-appointments">
      Você ainda não tem nenhuma consulta agendada.
    </div>

    <ul v-else class="appointments-list">
      <li v-for="appointment in appointments" :key="appointment._id" class="appointment-item">
        <div class="appointment-details">
          
          <div class="details-top-row">
            <span class="doctor-name">Dr(a). {{ appointment.doctorName }}</span>
            <span v-if="appointment.weatherAlert" class="weather-alert" title="Previsão de chuva para este dia">☔️</span>
          </div>

          <span class="appointment-date">{{ formatDate(appointment.date) }} às {{ appointment.time }}</span>
        </div>
        <div class="appointment-status" :class="appointment.status">
          {{ appointment.status }}
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.list-container {
  padding: 24px;
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
h2 {
  margin-top: 0;
  text-align: center;
  margin-bottom: 20px;
}
.no-appointments {
  text-align: center;
  color: #718096;
  padding: 20px;
}
.appointments-list {
  list-style-type: none;
  padding: 0;
  margin: 0;
}
.appointment-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #e2e8f0;
}
.appointment-item:last-child {
  border-bottom: none;
}
.appointment-details {
  display: flex;
  flex-direction: column;
}
.doctor-name {
  font-weight: bold;
  color: #2d3748;
}
.appointment-date {
  color: #718096;
  font-size: 0.9em;
}
.appointment-status {
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.8em;
  font-weight: bold;
  text-transform: capitalize;
}
/* Cores para os diferentes status */
.appointment-status.scheduled {
  background-color: #ebf8ff;
  color: #3182ce;
}
.appointment-status.confirmed {
  background-color: #f0fff4;
  color: #38a169;
}
.appointment-status.canceled {
  background-color: #fff5f5;
  color: #c53030;
}
.details-top-row {
  display: flex;
  align-items: center;
  gap: 8px; /* Espaço entre o nome e o ícone */
}

.weather-alert {
  font-size: 1.2em; /* Deixa o ícone um pouco maior */
  cursor: pointer;
}
</style>