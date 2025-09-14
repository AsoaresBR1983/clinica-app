// src/routes/cepRoutes.js

const express = require('express');
const router = express.Router();

// Importamos a "receita" do nosso chef especialista
const { getAddressByCep } = require('../controllers/cepController');

// Quando um pedido GET chegar em um caminho como '/:cep'...
// ...execute a receita 'getAddressByCep'.
// O ':cep' significa que essa parte da URL é uma variável.
router.get('/:cep', getAddressByCep);

module.exports = router;