const express = require('express');
const router = express.Router();

const nhlController = require('../controllers/nhlController');

// Dashboard
router.get('/resumen', nhlController.getResumen);

// Tablas principales
router.get('/equipos', nhlController.getAllEquipos);
router.get('/temporadas', nhlController.getAllTemporadas);
router.get('/estadios', nhlController.getAllEstadios);
router.get('/partidos', nhlController.getAllPartidos);
router.get('/standings', nhlController.getAllStandings);
router.get('/predicciones', nhlController.getAllPredicciones);

// Filtros
router.get(
    '/equipos/conferencia/:conferencia',
    nhlController.getEquiposPorConferencia
);

router.get(
    '/equipos/division/:division',
    nhlController.getEquiposPorDivision
);

router.get(
    '/partidos/temporada/:idTemporada',
    nhlController.getPartidosPorTemporada
);

router.get(
    '/standings/temporada/:idTemporada',
    nhlController.getStandingsPorTemporada
);

// Historial entre equipos
router.get(
    '/historial/:equipoUno/:equipoDos',
    nhlController.getHistorialEquipos
);
router.get('/partidos/fecha/:fecha', nhlController.getPartidosPorFecha);

module.exports = router;