const router = require('express').Router();
const pool = require('../config/database');
const { authenticate } = require('../middleware/auth');
const { asyncHandler } = require('../shared/http');

router.use(authenticate);
router.get('/roles', asyncHandler(async (req, res) => { const [rows] = await pool.query('SELECT id_rol, nombre, descripcion FROM roles'); res.json(rows); }));
router.get('/tipos-incidente', asyncHandler(async (req, res) => { const [rows] = await pool.query('SELECT id_tipo, nombre, descripcion FROM tipos_incidente'); res.json(rows); }));
router.get('/normativas', asyncHandler(async (req, res) => { const [rows] = await pool.query('SELECT * FROM normativas ORDER BY fecha_publicacion DESC'); res.json(rows); }));
router.get('/cumplimientos', asyncHandler(async (req, res) => { const [rows] = await pool.query(`SELECT c.*, n.nombre AS normativa, a.accion AS auditoria_accion, a.fecha AS auditoria_fecha FROM cumplimiento_normativas c JOIN normativas n ON c.id_normativa = n.id_normativa JOIN auditorias a ON c.id_auditoria = a.id_auditoria ORDER BY c.fecha_revision DESC`); res.json(rows); }));
router.get('/auditorias', asyncHandler(async (req, res) => { const [rows] = await pool.query(`SELECT a.*, CONCAT(u.nombre, ' ', u.apellido) AS usuario FROM auditorias a JOIN usuarios u ON a.id_usuario = u.id_usuario ORDER BY a.fecha DESC`); res.json(rows); }));

module.exports = router;
