# 🏥 Sistema de Atendimento Inteligente para Clínicas Médicas

![Badge de Status](https://img.shields.io/badge/status-concluído-green)
![Badge da Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-blue)

Um sistema web full-stack para agendamento de consultas em clínicas de pequeno porte, construído com Vue.js e Node.js. O projeto abrange desde a autenticação segura de usuários até integrações com APIs externas para uma experiência de usuário aprimorada.

---

## 🚀 Links do Projeto

> **Aplicação Frontend (Vue.js):** `URL_DO_SEU_FRONTEND_AQUI`  
> **API Backend (Node.js):** `URL_DA_SUA_API_AQUI`

*(Nota: Estes links serão preenchidos após a etapa de deploy.)*

---

## ✨ Funcionalidades Principais

O sistema permite que pacientes e secretários gerenciem agendamentos de forma eficiente e segura.

### Para Pacientes:
- **✅ Cadastro Seguro:** Criação de conta com validação de dados.
- **📍 Endereço Automático:** Preenchimento automático de endereço ao informar o CEP, utilizando a API [ViaCEP](https://viacep.com.br/).
- **🔐 Autenticação:** Login seguro para acesso ao painel pessoal.
- **🗓️ Agendamento de Consultas:** Interface para visualizar e selecionar horários disponíveis.
- **☔ Alerta de Clima:** Ao agendar uma consulta, o sistema verifica a previsão do tempo para o dia (via [OpenWeatherMap](https://openweathermap.org/)) e exibe um alerta em caso de chuva.
- **📄 Visualização de Consultas:** Painel para listar todas as consultas marcadas.

### Para Secretários (Administrativo):
- 📊 **Painel de Gerenciamento:** Acesso a um painel para visualizar e gerenciar todos os atendimentos da clínica (funcionalidade a ser expandida).
- 🔄 **Controle de Status:** Capacidade de confirmar ou cancelar agendamentos.

---

## 🛠️ Tecnologias Utilizadas

Este projeto foi construído utilizando um ecossistema moderno de JavaScript, tanto no frontend quanto no backend.

### Frontend (O "Salão")
- **[Vue.js](https://vuejs.org/)**: Framework progressivo para a construção da interface.
- **[Vite](https://vitejs.dev/)**: Ferramenta de build extremamente rápida para o desenvolvimento frontend.
- **[Vue Router](https://router.vuejs.org/)**: Para gerenciamento de rotas e navegação na aplicação de página única (SPA).
- **[Pinia](https://pinia.vuejs.org/)**: Para gerenciamento de estado centralizado e reativo.
- **[Axios](https://axios-http.com/)**: Para realizar as requisições HTTP para o backend.

### Backend (A "Cozinha")
- **[Node.js](https://nodejs.org/)**: Ambiente de execução para o JavaScript no servidor.
- **[Express.js](https://expressjs.com/pt-br/)**: Framework para a construção da API REST.
- **[MongoDB](https://www.mongodb.com/)**: Banco de dados NoSQL para armazenamento de dados.
- **[Mongoose](https://mongoosejs.com/)**: Para modelagem dos dados do MongoDB.
- **[JSON Web Tokens (JWT)](https://jwt.io/)**: Para a implementação de autenticação segura baseada em tokens.
- **[Bcrypt.js](https://www.npmjs.com/package/bcryptjs)**: Para a criptografia de senhas (hashing).
- **[CORS](https://www.npmjs.com/package/cors)**: Para habilitar a comunicação entre domínios diferentes (frontend e backend).
- **[Dotenv](https://www.npmjs.com/package/dotenv)**: Para gerenciar as variáveis de ambiente.

---

## ⚙️ Como Executar o Projeto Localmente

Siga os passos abaixo para rodar a aplicação no seu ambiente de desenvolvimento.

### Pré-requisitos
- [Node.js](https://nodejs.org/en/) (versão 18 ou superior)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (ou uma instância local do MongoDB)
- Um editor de código, como o [VS Code](https://code.visualstudio.com/)

### 1. Clonar o Repositório
```bash
git clone [https://github.com/seu-usuario/nome-do-repositorio.git](https://github.com/seu-usuario/nome-do-repositorio.git)
cd nome-do-repositorio
```

### 2. Configurar o Backend
```bash
# Navegue para a pasta do backend
cd backend

# Instale as dependências
npm install

# Crie um arquivo .env na raiz da pasta /backend e adicione as seguintes variáveis:
MONGO_URI=sua_string_de_conexao_do_mongodb
JWT_SECRET=seu_segredo_jwt_super_secreto
OPENWEATHER_API_KEY=sua_chave_da_api_openweathermap
CLINIC_LAT=latitude_da_clinica
CLINIC_LON=longitude_da_clinica

# Inicie o servidor do backend
npm run dev
```
> O servidor estará rodando em `http://localhost:3000`.

### 3. Configurar o Frontend
```bash
# Em um novo terminal, navegue para a pasta do frontend
cd frontend

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```
> A aplicação estará acessível em `http://localhost:5173` (ou outra porta indicada no terminal).