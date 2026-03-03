const express = require('express');
const { listFavoritos, agregarFavorito, eliminarFavorito, favoritosDelUsuario } = require('../controllers/favoritosController');
const { authenticateToken } = require('../controllers/authController');

const router = express.Router();
router.use(authenticateToken);

router.get('/', favoritosDelUsuario);
router.post('/', agregarFavorito);
router.delete('/:mascotaId', eliminarFavorito);

module.exports = router;
