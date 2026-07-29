const router = require('express').Router();
const pool = require('../config/database');
const validator = require('../shared/validation');
const { authenticate } = require('../middleware/auth');
const { asyncHandler, notFound } = require('../shared/http');

router.use(authenticate);
router.get('/', asyncHandler(async (req, res) => { const [rows] = req.query.criticos ? await pool.query('CALL sp_incidentes_criticos()') : req.query.todos ? await pool.query('SELECT * FROM vw_incidentes ORDER BY fecha_reporte DESC') : await pool.query('CALL sp_listar_incidentes()'); res.json(req.query.todos ? rows : rows[0]); }));
router.get('/:id', asyncHandler(async (req, res) => { const [rows] = await pool.query('SELECT i.*, ti.nombre AS tipo_incidente_nombre FROM incidentes i JOIN tipos_incidente ti ON i.id_tipo = ti.id_tipo WHERE i.id_incidente = ?', [req.params.id]); if (!rows[0]) throw notFound('Incidente'); res.json(rows[0]); }));
router.post('/', asyncHandler(async (req, res) => { const data = req.body; validator.requerido(data.id_usuario, 'Usuario'); validator.requerido(data.id_tipo, 'Tipo de incidente'); validator.requerido(data.titulo, 'Titulo'); const [result] = await pool.query('INSERT INTO incidentes (id_usuario, id_tipo, titulo, descripcion, nivel_riesgo, prioridad, estado) VALUES (?, ?, ?, ?, ?, ?, ?)', [data.id_usuario, data.id_tipo, data.titulo, data.descripcion, data.nivel_riesgo || 'Medio', data.prioridad || 'Media', data.estado || 'Abierto']); res.status(201).json({ id_incidente: result.insertId, ...data }); }));
router.put('/:id', asyncHandler(async (req, res) => { const data = req.body; await pool.query('UPDATE incidentes SET id_tipo=?, titulo=?, descripcion=?, nivel_riesgo=?, prioridad=?, estado=? WHERE id_incidente=?', [data.id_tipo, data.titulo, data.descripcion, data.nivel_riesgo, data.prioridad, data.estado, req.params.id]); const [rows] = await pool.query('SELECT i.*, ti.nombre AS tipo_incidente_nombre FROM incidentes i JOIN tipos_incidente ti ON i.id_tipo = ti.id_tipo WHERE i.id_incidente = ?', [req.params.id]); if (!rows[0]) throw notFound('Incidente'); res.json(rows[0]); }));
router.delete('/:id', asyncHandler(async (req, res) => { await pool.query('DELETE FROM incidentes WHERE id_incidente = ?', [req.params.id]); res.json({ mensaje: 'Incidente eliminado' }); }));

module.exports = router;
