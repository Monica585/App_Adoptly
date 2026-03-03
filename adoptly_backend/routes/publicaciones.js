const express = require('express');
const { createPublicacion, listPublicaciones, getPublicacion, updatePublicacion, deletePublicacion, aprobarPublicacion, rechazarPublicacion } = require('../controllers/publicacionesController');
const { authenticateToken } = require('../controllers/authController');

const router = express.Router();
router.use(authenticateToken);

router.post('/', createPublicacion);
router.get('/', listPublicaciones);
router.get('/:id', getPublicacion);
router.put('/:id', updatePublicacion);
router.delete('/:id', deletePublicacion);
router.post('/:id/aprobar', aprobarPublicacion);
router.post('/:id/rechazar', rechazarPublicacion);

module.exports = router;
