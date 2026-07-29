const router = require('express').Router();

router.use('/login', require('./features/auth'));
router.use('/dashboard', require('./features/dashboard'));
router.use('/usuarios', require('./features/usuarios'));
router.use('/empresas', require('./features/empresas'));
router.use('/incidentes', require('./features/incidentes'));
router.use('/alertas', require('./features/alertas'));
router.use('/reportes', require('./features/reportes'));
router.use('/', require('./features/catalogos'));

module.exports = router;
