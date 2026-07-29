const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/database');
const { asyncHandler } = require('../shared/http');

router.post('/', asyncHandler(async (req, res) => {
    const { correo, password } = req.body;
    if (!correo || !password) {
        return res.status(400).json({ error: 'Correo y contrasena requeridos' });
    }

    const [rows] = await pool.query('SELECT * FROM usuarios WHERE correo = ?', [correo]);
    const usuario = rows[0];
    if (!usuario || usuario.estado === 'Inactivo') {
        return res.status(401).json({ error: 'Credenciales invalidas' });
    }

    const valido = usuario.password.startsWith('$2')
        ? await bcrypt.compare(password, usuario.password)
        : password === usuario.password;
    if (!valido) return res.status(401).json({ error: 'Credenciales invalidas' });

    await pool.query('UPDATE usuarios SET ultimo_acceso = NOW() WHERE id_usuario = ?', [usuario.id_usuario]);
    const token = jwt.sign(
        { id: usuario.id_usuario, id_rol: usuario.id_rol, correo: usuario.correo },
        process.env.JWT_SECRET,
        { expiresIn: '8h' }
    );
    res.json({ token, id_usuario: usuario.id_usuario, nombre: usuario.nombre, apellido: usuario.apellido, correo: usuario.correo, rol: usuario.id_rol });
}));

module.exports = router;
