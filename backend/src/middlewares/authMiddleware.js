// src/middlewares/authMiddleware.js

const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  // 1. "O cliente tem um crachá? Deixa eu ver no bolso 'Authorization' do casaco dele."
  // O crachá (token) geralmente vem no formato "Bearer [token]"
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // 2. "Ok, ele tem. Deixa eu pegar apenas o crachá, sem a palavra 'Bearer'."
      token = req.headers.authorization.split(' ')[1];

      // 3. "Agora vou verificar a assinatura deste crachá com o nosso segredo."
      // Se o crachá for falso ou expirado, isso vai dar um erro.
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 4. "A assinatura é válida! Vou pegar as informações do usuário no nosso sistema."
      // O 'decoded.id' vem de dentro do crachá que criamos no login.
      // O '-password' é para garantir que a senha (mesmo codificada) não seja trazida.
      req.user = await User.findById(decoded.id).select('-password');

      // 5. "Ok, usuário identificado. Pode passar para a próxima etapa (a receita do controller)!"
      next();

    } catch (error) {
      // "Opa! O crachá é falso ou expirou. Acesso negado!"
      console.error(error);
      res.status(401).json({ message: 'Não autorizado, token inválido' });
    }
  }

  // Se ele nem sequer tinha um crachá no bolso...
  if (!token) {
    // "Sem crachá, sem acesso. Acesso negado!"
    res.status(401).json({ message: 'Não autorizado, sem token' });
  }
};

module.exports = { protect };