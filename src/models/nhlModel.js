const db = require('../config/db');

const getAllEquipos = async () => {
    const [rows] = await db.query(`
        SELECT 
            E.id_equipo,
            E.nombre_equipo,
            E.abreviatura,
            E.ciudad,
            E.conferencia,
            E.division_nhl,
            ES.nombre_estadio,
            ES.capacidad
        FROM Equipos E
        LEFT JOIN Estadios ES ON E.id_estadio = ES.id_estadio
        ORDER BY E.conferencia, E.division_nhl, E.nombre_equipo
    `);

    return rows;
};

const getEquiposPorConferencia = async (conferencia) => {
    const [rows] = await db.query(`
        SELECT 
            E.id_equipo,
            E.nombre_equipo,
            E.abreviatura,
            E.ciudad,
            E.conferencia,
            E.division_nhl,
            ES.nombre_estadio,
            ES.capacidad
        FROM Equipos E
        LEFT JOIN Estadios ES ON E.id_estadio = ES.id_estadio
        WHERE LOWER(E.conferencia) LIKE LOWER(?)
        ORDER BY E.division_nhl, E.nombre_equipo
    `, [`%${conferencia}%`]);

    return rows;
};

const getAllTemporadas = async () => {
    const [rows] = await db.query(`
        SELECT *
        FROM Temporadas
        ORDER BY anio_inicio DESC
    `);

    return rows;
};

const getAllEstadios = async () => {
    const [rows] = await db.query(`
        SELECT *
        FROM Estadios
        ORDER BY nombre_estadio
    `);

    return rows;
};

const getAllPartidos = async () => {
    const [rows] = await db.query(`
        SELECT 
            P.id_partido,
            T.nombre_temporada,
            P.fecha_partido,
            P.fase,
            EC.nombre_equipo AS equipo_casa,
            EF.nombre_equipo AS equipo_fuera,
            P.goles_casa,
            P.goles_fuera,
            P.estado_partido,
            P.sede
        FROM Partidos P
        JOIN Temporadas T ON P.id_temporada = T.id_temporada
        JOIN Equipos EC ON P.id_equipo_casa = EC.id_equipo
        JOIN Equipos EF ON P.id_equipo_fuera = EF.id_equipo
        ORDER BY P.fecha_partido DESC
    `);

    return rows;
};

const getAllStandings = async () => {
    const [rows] = await db.query(`
        SELECT 
            T.nombre_temporada,
            E.nombre_equipo,
            E.conferencia,
            E.division_nhl,
            S.partidos_jugados,
            S.victorias,
            S.derrotas,
            S.derrotas_tiempo_extra,
            S.puntos,
            S.goles_favor,
            S.goles_contra,
            S.diferencia_goles,
            S.posicion_conferencia,
            S.posicion_division
        FROM Standings S
        JOIN Equipos E ON S.id_equipo = E.id_equipo
        JOIN Temporadas T ON S.id_temporada = T.id_temporada
        ORDER BY T.anio_inicio DESC, S.puntos DESC
    `);

    return rows;
};

const getResumen = async () => {
    const [[equipos]] = await db.query('SELECT COUNT(*) AS total FROM Equipos');
    const [[temporadas]] = await db.query('SELECT COUNT(*) AS total FROM Temporadas');
    const [[partidos]] = await db.query('SELECT COUNT(*) AS total FROM Partidos');
    const [[predicciones]] = await db.query('SELECT COUNT(*) AS total FROM Predicciones');

    return {
        equipos: equipos.total,
        temporadas: temporadas.total,
        partidos: partidos.total,
        predicciones: predicciones.total
    };
};

const getEquiposPorDivision = async (division) => {
    const [rows] = await db.query(`
        SELECT 
            E.id_equipo,
            E.nombre_equipo,
            E.abreviatura,
            E.ciudad,
            E.conferencia,
            E.division_nhl,
            ES.nombre_estadio,
            ES.capacidad
        FROM Equipos E
        LEFT JOIN Estadios ES ON E.id_estadio = ES.id_estadio
        WHERE LOWER(E.division_nhl) LIKE LOWER(?)
        ORDER BY E.nombre_equipo
    `, [`%${division}%`]);

    return rows;
};

const getPartidosPorTemporada = async (idTemporada) => {
    const [rows] = await db.query(`
        SELECT 
            P.id_partido,
            T.nombre_temporada,
            P.fecha_partido,
            P.fase,
            EC.nombre_equipo AS equipo_casa,
            EF.nombre_equipo AS equipo_fuera,
            P.goles_casa,
            P.goles_fuera,
            P.estado_partido,
            P.sede
        FROM Partidos P
        JOIN Temporadas T ON P.id_temporada = T.id_temporada
        JOIN Equipos EC ON P.id_equipo_casa = EC.id_equipo
        JOIN Equipos EF ON P.id_equipo_fuera = EF.id_equipo
        WHERE P.id_temporada = ?
        ORDER BY P.fecha_partido ASC
    `, [idTemporada]);

    return rows;
};

const getStandingsPorTemporada = async (idTemporada) => {
    const [rows] = await db.query(`
        SELECT 
            E.nombre_equipo,
            E.conferencia,
            E.division_nhl,
            S.partidos_jugados,
            S.victorias,
            S.derrotas,
            S.derrotas_tiempo_extra,
            S.puntos,
            S.goles_favor,
            S.goles_contra,
            S.diferencia_goles,
            S.posicion_conferencia,
            S.posicion_division
        FROM Standings S
        JOIN Equipos E ON S.id_equipo = E.id_equipo
        WHERE S.id_temporada = ?
        ORDER BY S.puntos DESC
    `, [idTemporada]);

    return rows;
};

const getHistorialEquipos = async (equipoUno, equipoDos) => {
    const [rows] = await db.query(`
        SELECT 
            H.id_historial,
            T.nombre_temporada,
            E1.nombre_equipo AS equipo_uno,
            E2.nombre_equipo AS equipo_dos,
            H.partidos_jugados,
            H.victorias_equipo_uno,
            H.victorias_equipo_dos,
            H.goles_equipo_uno,
            H.goles_equipo_dos
        FROM HistorialEnfrentamientos H
        JOIN Temporadas T ON H.id_temporada = T.id_temporada
        JOIN Equipos E1 ON H.id_equipo_uno = E1.id_equipo
        JOIN Equipos E2 ON H.id_equipo_dos = E2.id_equipo
        WHERE 
            (H.id_equipo_uno = ? AND H.id_equipo_dos = ?)
            OR
            (H.id_equipo_uno = ? AND H.id_equipo_dos = ?)
    `, [equipoUno, equipoDos, equipoDos, equipoUno]);

    return rows;
};

const getAllPredicciones = async () => {
    const [rows] = await db.query(`
        SELECT 
            PR.id_prediccion,
            PR.id_partido,
            M.nombre_modelo,
            E.nombre_equipo AS equipo_predicho,
            PR.probabilidad_victoria,
            PR.nivel_confianza,
            PR.comentario_prediccion,
            PR.fecha_prediccion
        FROM Predicciones PR
        JOIN ModelosPredictivos M ON PR.id_modelo = M.id_modelo
        JOIN Equipos E ON PR.id_equipo_predicho = E.id_equipo
        ORDER BY PR.fecha_prediccion DESC
    `);

    return rows;
};
const getPartidosPorFecha = async (fecha) => {
    const [rows] = await db.query(`
        SELECT 
            P.id_partido,
            P.fecha_partido,
            P.fase,
            EC.nombre_equipo AS equipo_casa,
            EF.nombre_equipo AS equipo_fuera,
            P.goles_casa,
            P.goles_fuera,
            P.estado_partido,
            P.sede
        FROM Partidos P
        JOIN Equipos EC ON P.id_equipo_casa = EC.id_equipo
        JOIN Equipos EF ON P.id_equipo_fuera = EF.id_equipo
        WHERE P.fecha_partido = ?
        ORDER BY P.id_partido ASC
    `, [fecha]);

    return rows;
};

module.exports = {
    getAllEquipos,
    getEquiposPorConferencia,
    getAllTemporadas,
    getAllEstadios,
    getAllPartidos,
    getAllStandings,
    getResumen,
    getEquiposPorDivision,
    getPartidosPorTemporada,
    getStandingsPorTemporada,
    getHistorialEquipos,
    getAllPredicciones,
    getPartidosPorFecha,
};