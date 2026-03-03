const Favorito = require('../models/Favorito');
const Mascota = require('../models/Mascota');

exports.listFavoritos = async (req, res) => {
  try {
    const userId = req.user?.userId;
    const items = await Favorito.find({ usuarioId: userId }).populate('mascota');
    res.json(items);
  } catch (e) { res.status(500).json({ error: 'Error' }); }
};

exports.agregarFavorito = async (req, res) => {
  try {
    const userId = req.user?.userId;
    const { mascotaId } = req.body;
    if (!mascotaId) return res.status(400).json({ error: 'Falta mascotaId' });
    const mascota = await Mascota.findById(mascotaId);
    if (!mascota) return res.status(400).json({ error: 'Mascota no encontrada' });
    const exists = await Favorito.findOne({ usuarioId: userId, mascota: mascotaId });
    if (exists) return res.status(400).json({ error: 'Ya está en favoritos' });
    // #region agent log
    fetch('http://127.0.0.1:7733/ingest/bf4bfe23-63f0-49c0-ba92-e2471fd78dbd',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'444a46'},body:JSON.stringify({sessionId:'444a46',runId:'initial',hypothesisId:'H_F1',location:'favoritosController.js:agregarFavorito:beforeSave',message:'agregar_favorito_before_save',data:{userId,mascotaId},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    const fav = new Favorito({ usuarioId: userId, mascota: mascotaId });
    await fav.save();
    // #region agent log
    fetch('http://127.0.0.1:7733/ingest/bf4bfe23-63f0-49c0-ba92-e2471fd78dbd',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'444a46'},body:JSON.stringify({sessionId:'444a46',runId:'initial',hypothesisId:'H_F2',location:'favoritosController.js:agregarFavorito:afterSave',message:'agregar_favorito_after_save',data:{favoritoId:fav._id.toString(),userId:fav.usuarioId,mascota:fav.mascota},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    res.status(201).json(fav);
  } catch (e) { res.status(500).json({ error: 'Error' }); }
};

exports.eliminarFavorito = async (req, res) => {
  try {
    const userId = req.user?.userId;
    const { mascotaId } = req.params;
    const del = await Favorito.findOneAndDelete({ usuarioId: userId, mascota: mascotaId });
    if (!del) return res.status(404).json({ error: 'Favorito no encontrado' });
    res.json({ mensaje: 'Eliminado' });
  } catch (e) { res.status(500).json({ error: 'Error' }); }
};

exports.favoritosDelUsuario = async (req, res) => {
  try {
    const userId = req.user?.userId;
    const favs = await Favorito.find({ usuarioId: userId }).populate('mascota');
    res.json(favs);
  } catch (e) { res.status(500).json({ error: 'Error' }); }
};
