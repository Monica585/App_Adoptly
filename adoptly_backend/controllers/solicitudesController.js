const Solicitud = require('../models/SolicitudAdopcion');
const Mascota = require('../models/Mascota');

exports.listSolicitudes = async (req, res) => {
  try {
    const list = await Solicitud.find().populate('mascota');
    res.json(list);
  } catch (e) { res.status(500).json({ error: 'Error' }); }
};

exports.createSolicitud = async (req, res) => {
  try {
    const { mascotaId, idSolicitante, idPublicador } = req.body;
    const mascota = await Mascota.findById(mascotaId);
    if (!mascota) return res.status(400).json({ error: 'Mascota no encontrada' });
    // #region agent log
    fetch('http://127.0.0.1:7733/ingest/bf4bfe23-63f0-49c0-ba92-e2471fd78dbd',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'444a46'},body:JSON.stringify({sessionId:'444a46',runId:'initial',hypothesisId:'H_S1',location:'solicitudesController.js:createSolicitud:beforeSave',message:'create_solicitud_before_save',data:{mascotaId,idSolicitante,idPublicador},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    const solicitud = new Solicitud({ mascota: mascotaId, idSolicitante, idPublicador, estado: 'pendiente' });
    await solicitud.save();
    // #region agent log
    fetch('http://127.0.0.1:7733/ingest/bf4bfe23-63f0-49c0-ba92-e2471fd78dbd',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'444a46'},body:JSON.stringify({sessionId:'444a46',runId:'initial',hypothesisId:'H_S2',location:'solicitudesController.js:createSolicitud:afterSave',message:'create_solicitud_after_save',data:{solicitudId:solicitud._id.toString(),mascota:solicitud.mascota},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    res.status(201).json(solicitud);
  } catch (e) { res.status(500).json({ error: 'Error' }); }
};

exports.aprobarSolicitud = async (req, res) => {
  try {
    const { id } = req.params;
    const s = await Solicitud.findById(id);
    if (!s) return res.status(404).json({ error: 'Solicitud no encontrada' });
    s.estado = 'aprobada';
    await s.save();
    res.json(s);
  } catch (e) { res.status(500).json({ error: 'Error' }); }
};

exports.rechazarSolicitud = async (req, res) => {
  try {
    const { id } = req.params;
    const s = await Solicitud.findById(id);
    if (!s) return res.status(404).json({ error: 'Solicitud no encontrada' });
    s.estado = 'rechazada';
    await s.save();
    res.json(s);
  } catch (e) { res.status(500).json({ error: 'Error' }); }
};

exports.solicitudesPorMascota = async (req, res) => {
  try {
    const { mascotaId } = req.params;
    const list = await Solicitud.find({ mascota: mascotaId }).populate('mascota');
    res.json(list);
  } catch (e) { res.status(500).json({ error: 'Error' }); }
};

exports.solicitudesPorPublicador = async (req, res) => {
  try {
    const { publicadorId } = req.params;
    const list = await Solicitud.find({ idPublicador: publicadorId }).populate('mascota');
    res.json(list);
  } catch (e) { res.status(500).json({ error: 'Error' }); }
};

exports.solicitudesPorSolicitante = async (req, res) => {
  try {
    const { solicitanteId } = req.params;
    const list = await Solicitud.find({ idSolicitante: solicitanteId }).populate('mascota');
    res.json(list);
  } catch (e) { res.status(500).json({ error: 'Error' }); }
};
