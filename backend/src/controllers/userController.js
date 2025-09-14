// src/controllers/userController.js

// @desc    Obter perfil do usuário
// @route   GET /api/users/profile
// @access  Private (Protegida)
const getUserProfile = async (req, res) => {
  // Graças ao nosso "segurança" (middleware), já temos os dados do usuário em 'req.user'.
  // Se chegamos até aqui, significa que o usuário é válido.
  const user = req.user;

  if (user) {
    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
    });
  } else {
    res.status(404).json({ message: 'Usuário não encontrado' });
  }
};

module.exports = { getUserProfile };