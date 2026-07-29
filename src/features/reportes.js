const router = require('express').Router();
const pool = require('../config/database');
const validator = require('../shared/validation');
const { authenticate } = require('../middleware/auth');
const { asyncHandler, notFound } = require('../shared/http');

router.use(authenticate);
router.get('/', asyncHandler(async (req, res) => { const [rows] = await pool.query('SELECT * FROM vw_reportes'); res.json(rows); }));
router.get('/:id', asyncHandler(async (req, res) => { const [rows] = await pool.query(`SELECT r.*, i.titulo AS incidente_titulo, CONCAT(u.nombre, ' ', u.apellido) AS usuario_nombre FROM reportes r JOIN incidentes i ON r.id_incidente = i.id_incidente JOIN usuarios u ON r.id_usuario = u.id_usuario WHERE r.id_reporte = ?`, [req.params.id]); if (!rows[0]) throw notFound('Reporte'); res.json(rows[0]); }));
router.post('/', asyncHandler(async (req, res) => { const data = req.body; validator.requerido(data.id_incidente, 'Incidente'); validator.requerido(data.id_usuario, 'Usuario'); validator.requerido(data.titulo, 'Titulo'); validator.requerido(data.formato, 'Formato'); const [result] = await pool.query('INSERT INTO reportes (id_incidente, id_usuario, titulo, formato, observaciones, estado) VALUES (?, ?, ?, ?, ?, ?)', [data.id_incidente, data.id_usuario, data.titulo, data.formato, data.observaciones, data.estado || 'Pendiente']); res.status(201).json({ id_reporte: result.insertId, ...data }); }));

module.exports = router;
