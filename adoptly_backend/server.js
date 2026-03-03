const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Conexión a MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('Conectado a MongoDB');
}).catch((err) => {
  console.error('Error de conexión a MongoDB:', err);
});

// Rutas
const authRoutes = require('./routes/auth');
const publicacionesRoutes = require('./routes/publicaciones');
const solicitudesRoutes = require('./routes/solicitudes');
const favoritosRoutes = require('./routes/favoritos');

app.use('/api/auth', authRoutes);
app.use('/api/publicaciones', publicacionesRoutes);
app.use('/api/solicitudes', solicitudesRoutes);
app.use('/api/favoritos', favoritosRoutes);

app.get('/', (req, res) => {
  // #region agent log
  fetch('http://127.0.0.1:7733/ingest/bf4bfe23-63f0-49c0-ba92-e2471fd78dbd',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'444a46'},body:JSON.stringify({sessionId:'444a46',runId:'root',hypothesisId:'H_root',location:'server.js:root',message:'root_hit',data:{url:req.url,method:req.method},timestamp:Date.now()})}).catch(()=>{});
  // #endregion
  res.send('API Adoptly funcionando');
});

// Iniciar servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
});
