const nhlModel = require('../models/nhlModel');

const getAllEquipos = async (req, res) => {
    try {
        const data = await nhlModel.getAllEquipos();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getAllTemporadas = async (req, res) => {
    try {
        const data = await nhlModel.getAllTemporadas();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getAllEstadios = async (req, res) => {
    try {
        const data = await nhlModel.getAllEstadios();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getAllPartidos = async (req, res) => {
    try {
        const data = await nhlModel.getAllPartidos();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getAllStandings = async (req, res) => {
    try {
        const data = await nhlModel.getAllStandings();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getResumen = async (req, res) => {
    try {
        const data = await nhlModel.getResumen();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getEquiposPorConferencia = async (req, res) => {
    try {
        const data = await nhlModel.getEquiposPorConferencia(req.params.conferencia);
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getEquiposPorDivision = async (req, res) => {
    try {
        const data = await nhlModel.getEquiposPorDivision(req.params.division);
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getPartidosPorTemporada = async (req, res) => {
    try {
        const data = await nhlModel.getPartidosPorTemporada(req.params.idTemporada);
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getStandingsPorTemporada = async (req, res) => {
    try {
        const data = await nhlModel.getStandingsPorTemporada(req.params.idTemporada);
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getHistorialEquipos = async (req, res) => {
    try {
        const data = await nhlModel.getHistorialEquipos(
            req.params.equipoUno,
            req.params.equipoDos
        );
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getAllPredicciones = async (req, res) => {
    try {
        const data = await nhlModel.getAllPredicciones();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
const getPartidosPorFecha = async (req, res) => {
    try {
        const data = await nhlModel.getPartidosPorFecha(req.params.fecha);
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
module.exports = {
    getAllEquipos,
    getAllTemporadas,
    getAllEstadios,
    getAllPartidos,
    getAllStandings,
    getResumen,
    getEquiposPorConferencia,
    getEquiposPorDivision,
    getPartidosPorTemporada,
    getStandingsPorTemporada,
    getHistorialEquipos,
    getAllPredicciones,
    getPartidosPorFecha
};