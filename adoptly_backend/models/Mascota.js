const mongoose = require('mongoose');

const mascotaSchema = new mongoose.Schema({
  id: { type: String },
  nombre: { type: String },
  tipo: { type: String },
  raza: { type: String },
  edad: { type: String },
  imagen: { type: String },
  imagenBytes: { type: Buffer },
  descripcion: { type: String },
  estado: { type: String },
  estadoAprobacion: { type: String, enum: ['pendiente', 'aprobada', 'rechazada'], default: 'pendiente' }
}, { timestamps: true });

module.exports = mongoose.model('Mascota', mascotaSchema);
