// src/controllers/cepController.js

const axios = require('axios'); // Importamos o axios para fazer a chamada externa

// --- RECEITA: BUSCAR ENDEREÇO POR CEP ---
const getAddressByCep = async (req, res) => {
  try {
    // 1. Pegamos o CEP que foi enviado na URL (ex: /api/cep/01001000)
    const { cep } = req.params;

    // 2. Montamos a URL do serviço ViaCEP com o CEP recebido
    const viaCepUrl = `https://viacep.com.br/ws/${cep}/json/`;

    // 3. Usamos o axios para "ligar" para o ViaCEP e pegar a resposta
    const response = await axios.get(viaCepUrl);

    // 4. O ViaCEP retorna um objeto com a propriedade 'erro' se o CEP for inválido
    if (response.data.erro) {
      return res.status(404).json({ message: 'CEP não encontrado.' });
    }

    // 5. Se deu tudo certo, devolvemos o endereço para quem pediu (nosso frontend)
    res.status(200).json(response.data);

  } catch (error) {
    console.error('Erro ao consultar o ViaCEP:', error);
    res.status(500).json({ message: 'Erro interno no servidor ao consultar o CEP.' });
  }
};

module.exports = {
  getAddressByCep,
};