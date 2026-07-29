const router = require('express').Router();
const bcrypt = require('bcryptjs');
const pool = require('../config/database');
const validator = require('../shared/validation');
const { authenticate } = require('../middleware/auth');
const { asyncHandler, notFound } = require('../shared/http');

const selectUsuarios = `SELECT u.*, r.nombre AS rol, e.nombre AS empresa FROM usuarios u JOIN roles r ON u.id_rol = r.id_rol LEFT JOIN empresas e ON u.id_empresa = e.id_empresa`;
const validar = (data, crear = false) => {
    validator.requerido(data.nombre, 'Nombre'); validator.requerido(data.apellido, 'Apellido');
    if (crear) { validator.requerido(data.documento, 'Documento'); validator.requerido(data.password, 'Contrasena'); validator.requerido(data.id_rol, 'Rol'); }
    validator.requerido(data.correo, 'Correo'); validator.email(data.correo); if (data.documento) validator.documento(data.documento);
};

router.use(authenticate);
router.get('/', asyncHandler(async (req, res) => { const [rows] = await pool.query(selectUsuarios); res.json(rows); }));
router.get('/buscar/:documento', asyncHandler(async (req, res) => { const [rows] = await pool.query('CALL sp_buscar_usuario(?)', [req.params.documento]); const usuario = rows[0]?.[0]; if (!usuario) throw notFound('Usuario'); res.json(usuario); }));
router.get('/:id', asyncHandler(async (req, res) => { const [rows] = await pool.query(`${selectUsuarios} WHERE u.id_usuario = ?`, [req.params.id]); if (!rows[0]) throw notFound('Usuario'); res.json(rows[0]); }));
router.post('/', asyncHandler(async (req, res) => { const data = req.body; validar(data, true); const hash = await bcrypt.hash(data.password, 10); const [result] = await pool.query('INSERT INTO usuarios (id_rol, id_empresa, nombre, apellido, documento, correo, password, telefono, estado) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)', [data.id_rol, data.id_empresa || null, data.nombre, data.apellido, data.documento, data.correo, hash, data.telefono, data.estado || 'Activo']); res.status(201).json({ id_usuario: result.insertId, ...data, password: undefined }); }));
router.put('/:id', asyncHandler(async (req, res) => { const data = req.body; validar(data); const values = [data.id_rol, data.id_empresa || null, data.nombre, data.apellido, data.documento, data.correo]; let sql = 'UPDATE usuarios SET id_rol=?, id_empresa=?, nombre=?, apellido=?, documento=?, correo=?'; if (data.password) { sql += ', password=?'; values.push(await bcrypt.hash(data.password, 10)); } sql += ', telefono=?, estado=? WHERE id_usuario=?'; values.push(data.telefono, data.estado, req.params.id); await pool.query(sql, values); const [rows] = await pool.query(`${selectUsuarios} WHERE u.id_usuario = ?`, [req.params.id]); if (!rows[0]) throw notFound('Usuario'); res.json(rows[0]); }));
router.delete('/:id', asyncHandler(async (req, res) => { await pool.query('DELETE FROM usuarios WHERE id_usuario = ?', [req.params.id]); res.json({ mensaje: 'Usuario eliminado' }); }));

module.exports = router;
