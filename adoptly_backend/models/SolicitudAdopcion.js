const mongoose = require('mongoose');

const solicitudSchema = new mongoose.Schema({
  mascota: { type: mongoose.Schema.Types.ObjectId, ref: 'Mascota' },
  estado: { type: String, enum: ['pendiente', 'aprobada', 'rechazada'], default: 'pendiente' },
  fecha: { type: Date, default: Date.now },
  idSolicitante: { type: String },
  idPublicador: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('SolicitudAdopcion', solicitudSchema);
