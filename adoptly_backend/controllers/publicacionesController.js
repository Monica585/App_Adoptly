const Mascota = require('../models/Mascota');
const mongoose = require('mongoose');

exports.createPublicacion = async (req, res) => {
  try {
    const data = req.body;
    if (!data.id) data.id = new mongoose.Types.ObjectId().toString();
    // #region agent log
    fetch('http://127.0.0.1:7733/ingest/bf4bfe23-63f0-49c0-ba92-e2471fd78dbd',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'444a46'},body:JSON.stringify({sessionId:'444a46',runId:'initial',hypothesisId:'H3',location:'publicacionesController.js:createPublicacion:beforeSave',message:'create_publicacion_before_save',data:{id:data.id,tipo:data.tipo,estadoAprobacion:data.estadoAprobacion},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    const mascota = new Mascota(data);
    await mascota.save();
    // #region agent log
    fetch('http://127.0.0.1:7733/ingest/bf4bfe23-63f0-49c0-ba92-e2471fd78dbd',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'444a46'},body:JSON.stringify({sessionId:'444a46',runId:'initial',hypothesisId:'H4',location:'publicacionesController.js:createPublicacion:afterSave',message:'create_publicacion_after_save',data:{id:mascota.id,dbId:mascota._id.toString(),estadoAprobacion:mascota.estadoAprobacion},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    res.status(201).json(mascota);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al crear publicación' });
  }
};

exports.listPublicaciones = async (req, res) => {
  try {
    const items = await Mascota.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener publicaciones' });
  }
};

exports.getPublicacion = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Mascota.findOne({ id });
    if (!item) return res.status(404).json({ error: 'Publicación no encontrada' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: 'Error' });
  }
};

exports.updatePublicacion = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = req.body;
    const mascota = await Mascota.findOneAndUpdate({ id }, updated, { new: true });
    if (!mascota) return res.status(404).json({ error: 'Publicación no encontrada' });
    res.json(mascota);
  } catch (err) {
    res.status(500).json({ error: 'Error' });
  }
};

exports.deletePublicacion = async (req, res) => {
  try {
    const { id } = req.params;
    const resultado = await Mascota.findOneAndDelete({ id });
    if (!resultado) return res.status(404).json({ error: 'Publicación no encontrada' });
    res.json({ message: 'Eliminada' });
  } catch (err) {
    res.status(500).json({ error: 'Error' });
  }
};

exports.aprobarPublicacion = async (req, res) => {
  try {
    const { id } = req.params;
    const m = await Mascota.findOne({ id });
    if (!m) return res.status(404).json({ error: 'Publicación no encontrada' });
    m.estadoAprobacion = 'aprobada';
    await m.save();
    res.json(m);
  } catch (err) {
    res.status(500).json({ error: 'Error' });
  }
};

exports.rechazarPublicacion = async (req, res) => {
  try {
    const { id } = req.params;
    const m = await Mascota.findOne({ id });
    if (!m) return res.status(404).json({ error: 'Publicación no encontrada' });
    m.estadoAprobacion = 'rechazada';
    await m.save();
    res.json(m);
  } catch (err) {
    res.status(500).json({ error: 'Error' });
  }
};
