const router = require('express').Router();
const pool = require('../config/database');
const { authenticate } = require('../middleware/auth');
const { asyncHandler, notFound } = require('../shared/http');

router.use(authenticate);
router.get('/', asyncHandler(async (req, res) => { const [rows] = req.query.activas ? await pool.query('SELECT * FROM vw_alertas_activas') : await pool.query('SELECT a.*, i.titulo AS incidente_titulo FROM alertas a JOIN incidentes i ON a.id_incidente = i.id_incidente ORDER BY a.fecha_generacion DESC'); res.json(rows); }));
router.get('/:id', asyncHandler(async (req, res) => { const [rows] = await pool.query('SELECT a.*, i.titulo AS incidente_titulo FROM alertas a JOIN incidentes i ON a.id_incidente = i.id_incidente WHERE a.id_alerta = ?', [req.params.id]); if (!rows[0]) throw notFound('Alerta'); res.json(rows[0]); }));
router.put('/:id/atender', asyncHandler(async (req, res) => { await pool.query("UPDATE alertas SET estado = 'Atendida', fecha_atencion = NOW() WHERE id_alerta = ?", [req.params.id]); const [rows] = await pool.query('SELECT a.*, i.titulo AS incidente_titulo FROM alertas a JOIN incidentes i ON a.id_incidente = i.id_incidente WHERE a.id_alerta = ?', [req.params.id]); if (!rows[0]) throw notFound('Alerta'); res.json(rows[0]); }));

module.exports = router;
