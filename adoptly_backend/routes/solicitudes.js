const express = require('express');
const { listSolicitudes, createSolicitud, aprobarSolicitud, rechazarSolicitud, solicitudesPorMascota, solicitudesPorPublicador, solicitudesPorSolicitante } = require('../controllers/solicitudesController');
const { authenticateToken } = require('../controllers/authController');

const router = express.Router();
router.use(authenticateToken);

router.get('/', listSolicitudes);
router.post('/', createSolicitud);
router.post('/:id/aprobar', aprobarSolicitud);
router.post('/:id/rechazar', rechazarSolicitud);
router.get('/mascota/:mascotaId', solicitudesPorMascota);
router.get('/publicador/:publicadorId', solicitudesPorPublicador);
router.get('/solicitante/:solicitanteId', solicitudesPorSolicitante);

module.exports = router;
