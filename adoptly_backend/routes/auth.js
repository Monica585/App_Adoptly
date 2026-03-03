const express = require('express');
const { register, login, authenticateToken, authorizeRole } = require('../controllers/authController');

const router = express.Router();

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected route (example)
router.get('/profile', authenticateToken, (req, res) => {
  res.json({ message: 'Perfil de usuario', userId: req.user.userId });
});

// Admin route (ejemplo)
router.get('/admin', authenticateToken, authorizeRole(['administrador']), (req, res) => {
  res.json({ message: 'Área administrativa' });
});

module.exports = router;
