const router = require('express').Router();
const pool = require('../config/database');
const { authenticate } = require('../middleware/auth');
const { asyncHandler } = require('../shared/http');

router.get('/', authenticate, asyncHandler(async (req, res) => {
    const [[{ totalIncidentes }]] = await pool.query('SELECT COUNT(*) AS totalIncidentes FROM incidentes');
    const [[{ incidentesCriticos }]] = await pool.query("SELECT COUNT(*) AS incidentesCriticos FROM incidentes WHERE nivel_riesgo='Critico' AND estado!='Cerrado'");
    const [[{ alertasActivas }]] = await pool.query('SELECT COUNT(*) AS alertasActivas FROM vw_alertas_activas');
    const [[{ totalUsuarios }]] = await pool.query('SELECT COUNT(*) AS totalUsuarios FROM usuarios');
    const [[{ totalEmpresas }]] = await pool.query('SELECT COUNT(*) AS totalEmpresas FROM empresas');
    const [ultimosIncidentes] = await pool.query('SELECT * FROM vw_incidentes ORDER BY fecha_reporte DESC LIMIT 5');
    const [incidentesPorEstado] = await pool.query('SELECT estado, COUNT(*) AS total FROM incidentes GROUP BY estado');
    const [incidentesPorRiesgo] = await pool.query('SELECT nivel_riesgo AS riesgo, COUNT(*) AS total FROM incidentes GROUP BY nivel_riesgo');
    const [incidentesPorPrioridad] = await pool.query('SELECT prioridad, COUNT(*) AS total FROM incidentes GROUP BY prioridad');
    res.json({ totalIncidentes, incidentesCriticos, alertasActivas, totalUsuarios, totalEmpresas, ultimosIncidentes, incidentesPorEstado, incidentesPorRiesgo, incidentesPorPrioridad });
}));

module.exports = router;
