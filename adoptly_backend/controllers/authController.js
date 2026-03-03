const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Registrar usuario
const register = async (req, res) => {
  try {
    const { nombre, correo, contrasena, rol = 'usuario' } = req.body;
    if (!nombre || !correo || !contrasena) {
      return res.status(400).json({ error: 'Completa todos los campos' });
    }
    const existing = await User.findOne({ correo });
    if (existing) {
      return res.status(400).json({ error: 'Usuario ya registrado' });
    }
    // #region agent log
    fetch('http://127.0.0.1:7733/ingest/bf4bfe23-63f0-49c0-ba92-e2471fd78dbd',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'444a46'},body:JSON.stringify({sessionId:'444a46',runId:'initial',hypothesisId:'H1',location:'authController.js:register:beforeSave',message:'register_before_save',data:{correo,rol},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    const user = new User({ nombre, correo, contrasena, rol });
    await user.save();
    // #region agent log
    fetch('http://127.0.0.1:7733/ingest/bf4bfe23-63f0-49c0-ba92-e2471fd78dbd',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'444a46'},body:JSON.stringify({sessionId:'444a46',runId:'initial',hypothesisId:'H2',location:'authController.js:register:afterSave',message:'register_after_save',data:{userId:user._id.toString(),correo:user.correo,rol:user.rol},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    const token = jwt.sign({ userId: user._id, correo: user.correo, rol: user.rol }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token, user: { id: user._id, nombre: user.nombre, correo: user.correo, rol: user.rol } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error del servidor' });
  }
};

// Iniciar sesión
const login = async (req, res) => {
  try {
    const { correo, contrasena } = req.body;
    if (!correo || !contrasena) {
      return res.status(400).json({ error: 'Completa todos los campos' });
    }
    const user = await User.findOne({ correo });
    if (!user) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }
    const isMatch = await bcrypt.compare(contrasena, user.contrasena);
    if (!isMatch) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }
    const token = jwt.sign({ userId: user._id, correo: user.correo, rol: user.rol }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token, user: { id: user._id, nombre: user.nombre, correo: user.correo, rol: user.rol } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error del servidor' });
  }
};

// Middleware: verificar token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Token requerido' });
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Token inválido' });
    req.user = user;
    next();
  });
};

// Middleware: roles
const authorizeRole = (roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.rol)) {
    return res.status(403).json({ error: 'No autorizado' });
  }
  next();
};

module.exports = { register, login, authenticateToken, authorizeRole };
