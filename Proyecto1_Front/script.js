const API = 'http://localhost:5000/api';

document.addEventListener('DOMContentLoaded', () => {
    cargarResumen();
    cargarEquipos();
    cargarTemporadas();
    cargarStandings();
    cargarPredicciones();
    cargarSelectsEquiposPrediccion();
});

function mostrarSeccion(id) {
    document.querySelectorAll('.seccion').forEach(seccion => {
        seccion.classList.remove('activa');
    });

    document.getElementById(id).classList.add('activa');
}

async function cargarResumen() {
    try {
        const respuesta = await fetch(`${API}/resumen`);
        const data = await respuesta.json();

        document.getElementById('totalEquipos').textContent = data.equipos;
        document.getElementById('totalTemporadas').textContent = data.temporadas;
        document.getElementById('totalPartidos').textContent = data.partidos;
        document.getElementById('totalPredicciones').textContent = data.predicciones;
    } catch (error) {
        console.error(error);
    }
}

async function cargarEquipos() {
    const respuesta = await fetch(`${API}/equipos`);
    const equipos = await respuesta.json();

    mostrarEquipos(equipos);
}

async function filtrarConferencia(conferencia) {
    const respuesta = await fetch(`${API}/equipos/conferencia/${conferencia}`);
    const equipos = await respuesta.json();

    mostrarEquipos(equipos);
}

function mostrarEquipos(equipos) {
    const contenedor = document.getElementById('contenedorEquipos');
    contenedor.innerHTML = '';

    if (!equipos || equipos.length === 0) {
        contenedor.innerHTML = `<div class="mensaje-vacio">No se encontraron equipos.</div>`;
        return;
    }

    equipos.forEach(equipo => {
        contenedor.innerHTML += `
            <div class="equipo-card">
                <div class="equipo-header">
                    <div class="equipo-abreviatura">${equipo.abreviatura ?? 'NHL'}</div>
                    <div>
                        <h3>${equipo.nombre_equipo}</h3>
                        <span>${equipo.ciudad ?? 'Ciudad no registrada'}</span>
                    </div>
                </div>

                <div class="equipo-info">
                    <p><strong>Conferencia:</strong> ${equipo.conferencia ?? 'N/A'}</p>
                    <p><strong>División:</strong> ${equipo.division_nhl ?? 'N/A'}</p>
                    <p><strong>Estadio:</strong> ${equipo.nombre_estadio ?? 'N/A'}</p>
                    <p><strong>Capacidad:</strong> ${equipo.capacidad ?? 'N/A'}</p>
                </div>
            </div>
        `;
    });
}

async function cargarTemporadas() {
    const respuesta = await fetch(`${API}/temporadas`);
    const temporadas = await respuesta.json();

    const select = document.getElementById('selectTemporadas');
    select.innerHTML = `<option value="">Selecciona una temporada</option>`;

    temporadas.forEach(temp => {
        select.innerHTML += `
            <option value="${temp.id_temporada}">
                ${temp.nombre_temporada}
            </option>
        `;
    });
}

async function cargarTemporadaCompleta() {
    const id = document.getElementById('selectTemporadas').value;

    if (!id) return;

    const respuestaPartidos = await fetch(`${API}/partidos/temporada/${id}`);
    const partidos = await respuestaPartidos.json();

    const respuestaStandings = await fetch(`${API}/standings/temporada/${id}`);
    const standings = await respuestaStandings.json();

    mostrarResumenTemporada(standings, partidos);
    crearTablaStandingsProfesional(
        standings,
        'theadStandingsTemporada',
        'tbodyStandingsTemporada'
    );
    mostrarPartidosTemporada(partidos);
}

function mostrarResumenTemporada(standings, partidos) {
    const contenedor = document.getElementById('resumenTemporada');

    if (!standings || standings.length === 0) {
        contenedor.innerHTML = `
            <h3>Resumen no disponible</h3>
            <p>No hay standings registrados para esta temporada.</p>
        `;
        return;
    }

    const mejorEquipo = standings[0];
    const totalPartidos = partidos.length;

    const playoffs = partidos.filter(p => {
        const fase = String(p.fase).toLowerCase();
        return fase.includes('playoff') || fase.includes('final');
    });

    contenedor.innerHTML = `
        <h3>Resumen de temporada</h3>

        <div class="resumen-grid">
            <div>
                <span>Mejor equipo</span>
                <strong>${mejorEquipo.nombre_equipo}</strong>
            </div>
            <div>
                <span>Puntos</span>
                <strong>${mejorEquipo.puntos}</strong>
            </div>
            <div>
                <span>Partidos registrados</span>
                <strong>${totalPartidos}</strong>
            </div>
            <div>
                <span>Playoffs / Finales</span>
                <strong>${playoffs.length}</strong>
            </div>
        </div>
    `;
}

function mostrarPartidosTemporada(partidos) {
    const contenedor = document.getElementById('partidosTemporada');
    contenedor.innerHTML = '';

    if (!partidos || partidos.length === 0) {
        contenedor.innerHTML = `
            <div class="mensaje-vacio">
                No hay partidos registrados para esta temporada.
            </div>
        `;
        return;
    }

    partidos.forEach(partido => {
        contenedor.innerHTML += crearCardPartido(partido);
    });
}

async function cargarStandings() {
    const respuesta = await fetch(`${API}/standings`);
    const standings = await respuesta.json();

    crearTablaStandingsProfesional(standings, 'theadStandings', 'tbodyStandings');
}

function crearTablaStandingsProfesional(datos, theadId, tbodyId) {
    const thead = document.getElementById(theadId);
    const tbody = document.getElementById(tbodyId);

    thead.innerHTML = `
        <tr>
            <th>Pos</th>
            <th>Equipo</th>
            <th>Conferencia</th>
            <th>División</th>
            <th>PJ</th>
            <th>V</th>
            <th>D</th>
            <th>OT</th>
            <th>PTS</th>
            <th>GF</th>
            <th>GC</th>
            <th>DIF</th>
        </tr>
    `;

    tbody.innerHTML = '';

    if (!datos || datos.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="12">No hay información disponible.</td>
            </tr>
        `;
        return;
    }

    datos.forEach((equipo, index) => {
        const claseTop = index < 3 ? 'top-ranking' : '';

        tbody.innerHTML += `
            <tr class="${claseTop}">
                <td>
                    <span class="ranking">${index + 1}</span>
                </td>
                <td class="equipo-tabla">
                    <strong>${equipo.nombre_equipo}</strong>
                </td>
                <td>${equipo.conferencia ?? 'N/A'}</td>
                <td>${equipo.division_nhl ?? 'N/A'}</td>
                <td>${equipo.partidos_jugados ?? 0}</td>
                <td>${equipo.victorias ?? 0}</td>
                <td>${equipo.derrotas ?? 0}</td>
                <td>${equipo.derrotas_tiempo_extra ?? 0}</td>
                <td><strong>${equipo.puntos ?? 0}</strong></td>
                <td>${equipo.goles_favor ?? 0}</td>
                <td>${equipo.goles_contra ?? 0}</td>
                <td>${equipo.diferencia_goles ?? 0}</td>
            </tr>
        `;
    });
}

async function buscarPartidosPorFecha() {
    const fecha = document.getElementById('fechaPartido').value;
    const contenedor = document.getElementById('resultadosFecha');

    if (!fecha) {
        alert('Selecciona una fecha');
        return;
    }

    const respuesta = await fetch(`${API}/partidos/fecha/${fecha}`);
    const partidos = await respuesta.json();

    contenedor.innerHTML = '';

    if (!partidos || partidos.length === 0) {
        contenedor.innerHTML = `
            <div class="mensaje-vacio">
                No hay partidos registrados para esta fecha.
            </div>
        `;
        return;
    }

    partidos.forEach(partido => {
        contenedor.innerHTML += crearCardPartido(partido);
    });
}

function crearCardPartido(partido) {
    return `
        <div class="partido-card">
            <div class="partido-fase">${partido.fase ?? 'Partido'}</div>

            <div class="equipos-partido">
                <div>
                    <h3>${partido.equipo_fuera}</h3>
                    <span>Visitante</span>
                </div>

                <div class="marcador">
                    ${partido.goles_fuera ?? '-'} - ${partido.goles_casa ?? '-'}
                </div>

                <div>
                    <h3>${partido.equipo_casa}</h3>
                    <span>Local</span>
                </div>
            </div>

            <div class="detalle-partido">
                <p><strong>Fecha:</strong> ${formatearFecha(partido.fecha_partido)}</p>
                <p><strong>Estado:</strong> ${partido.estado_partido ?? 'N/A'}</p>
                <p><strong>Sede:</strong> ${partido.sede ?? 'No registrada'}</p>
            </div>
        </div>
    `;
}

async function cargarPredicciones() {
    const respuesta = await fetch(`${API}/predicciones`);
    const predicciones = await respuesta.json();

    const contenedor = document.getElementById('contenedorPredicciones');
    contenedor.innerHTML = '';

    if (!predicciones || predicciones.length === 0) {
        contenedor.innerHTML = `
            <div class="mensaje-vacio">
                No hay predicciones guardadas.
            </div>
        `;
        return;
    }

    predicciones.forEach(pred => {
        contenedor.innerHTML += `
            <div class="prediccion-card">
                <h3>${pred.equipo_predicho ?? 'Equipo predicho'}</h3>
                <p><strong>Modelo:</strong> ${pred.nombre_modelo ?? 'N/A'}</p>
                <p><strong>Probabilidad:</strong> ${pred.probabilidad_victoria ?? 'N/A'}%</p>
                <p><strong>Confianza:</strong> ${pred.nivel_confianza ?? 'N/A'}</p>
                <p>${pred.comentario_prediccion ?? ''}</p>
            </div>
        `;
    });
}

async function cargarSelectsEquiposPrediccion() {
    const respuesta = await fetch(`${API}/equipos`);
    const equipos = await respuesta.json();

    const selectLocal = document.getElementById('equipoLocal');
    const selectVisitante = document.getElementById('equipoVisitante');

    selectLocal.innerHTML = '<option value="">Selecciona equipo local</option>';
    selectVisitante.innerHTML = '<option value="">Selecciona equipo visitante</option>';

    equipos.forEach(equipo => {
        selectLocal.innerHTML += `
            <option value="${equipo.id_equipo}">
                ${equipo.nombre_equipo}
            </option>
        `;

        selectVisitante.innerHTML += `
            <option value="${equipo.id_equipo}">
                ${equipo.nombre_equipo}
            </option>
        `;
    });
}

async function predecirPartido() {
    const local = document.getElementById('equipoLocal');
    const visitante = document.getElementById('equipoVisitante');
    const contenedor = document.getElementById('resultadoPrediccion');

    if (!local.value || !visitante.value) {
        alert('Selecciona ambos equipos');
        return;
    }

    if (local.value === visitante.value) {
        alert('No puedes seleccionar el mismo equipo');
        return;
    }

    const nombreLocal = local.options[local.selectedIndex].text;
    const nombreVisitante = visitante.options[visitante.selectedIndex].text;

    const fuerzaLocal = Math.floor(Math.random() * 35) + 45;
    const fuerzaVisitante = Math.floor(Math.random() * 35) + 40;

    const total = fuerzaLocal + fuerzaVisitante;

    const probLocal = Math.round((fuerzaLocal / total) * 100);
    const probVisitante = 100 - probLocal;

    const golesLocal = Math.max(1, Math.round(probLocal / 18));
    const golesVisitante = Math.max(1, Math.round(probVisitante / 22));

    const ganador = probLocal >= probVisitante ? nombreLocal : nombreVisitante;
    const confianza = Math.abs(probLocal - probVisitante) >= 18 ? 'Alta' : 'Media';

    contenedor.innerHTML = `
        <h2>Predicción del partido</h2>

        <div class="prediccion-matchup">
            <div>
                <span>Local</span>
                <strong>${nombreLocal}</strong>
                <p>${probLocal}%</p>
            </div>

            <div class="vs">VS</div>

            <div>
                <span>Visitante</span>
                <strong>${nombreVisitante}</strong>
                <p>${probVisitante}%</p>
            </div>
        </div>

        <div class="resultado-final">
            <p><strong>Ganador probable:</strong> ${ganador}</p>
            <p><strong>Marcador estimado:</strong> ${golesLocal} - ${golesVisitante}</p>
            <p><strong>Goles esperados:</strong> ${golesLocal + golesVisitante}</p>
            <p><strong>Nivel de confianza:</strong> ${confianza}</p>
        </div>
    `;
}

function formatearFecha(fecha) {
    if (!fecha) return 'N/A';
    return String(fecha).substring(0, 10);
}
