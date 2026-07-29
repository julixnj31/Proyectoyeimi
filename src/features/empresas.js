const router = require('express').Router();
const pool = require('../config/database');
const validator = require('../shared/validation');
const { authenticate } = require('../middleware/auth');
const { asyncHandler, notFound } = require('../shared/http');

router.use(authenticate);
router.get('/', asyncHandler(async (req, res) => { const [rows] = await pool.query('SELECT * FROM empresas'); res.json(rows); }));
router.get('/:id', asyncHandler(async (req, res) => { const [rows] = await pool.query('SELECT * FROM empresas WHERE id_empresa = ?', [req.params.id]); if (!rows[0]) throw notFound('Empresa'); res.json(rows[0]); }));
router.post('/', asyncHandler(async (req, res) => { const data = req.body; validator.requerido(data.nombre, 'Nombre'); validator.email(data.correo); validator.nit(data.nit); validator.telefono(data.telefono); const [result] = await pool.query('INSERT INTO empresas (nombre, nit, direccion, ciudad, telefono, correo, estado, pagina_web) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', [data.nombre, data.nit, data.direccion, data.ciudad, data.telefono, data.correo, data.estado || 'Activa', data.pagina_web]); res.status(201).json({ id_empresa: result.insertId, ...data }); }));
router.put('/:id', asyncHandler(async (req, res) => { const data = req.body; validator.requerido(data.nombre, 'Nombre'); validator.email(data.correo); await pool.query('UPDATE empresas SET nombre=?, nit=?, direccion=?, ciudad=?, telefono=?, correo=?, estado=?, pagina_web=? WHERE id_empresa=?', [data.nombre, data.nit, data.direccion, data.ciudad, data.telefono, data.correo, data.estado, data.pagina_web, req.params.id]); const [rows] = await pool.query('SELECT * FROM empresas WHERE id_empresa = ?', [req.params.id]); if (!rows[0]) throw notFound('Empresa'); res.json(rows[0]); }));
router.delete('/:id', asyncHandler(async (req, res) => { await pool.query('DELETE FROM empresas WHERE id_empresa = ?', [req.params.id]); res.json({ mensaje: 'Empresa eliminada' }); }));

module.exports = router;
