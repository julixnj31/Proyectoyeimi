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
    res.json({ totalIncidentes, incidentesCriticos, alertasActivas, totalUsuarios, totalEmpresas, ultimosIncidentes, incidentesPorEstado });
}));

module.exports = router;
