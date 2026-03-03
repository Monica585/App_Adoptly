const mongoose = require('mongoose');

const favoritoSchema = new mongoose.Schema({
  usuarioId: { type: String, required: true },
  mascota: { type: mongoose.Schema.Types.ObjectId, ref: 'Mascota', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Favorito', favoritoSchema);
