import './App.css'
import Cabecera from './Cabecera.jsx'
import { useState } from 'react'
import { conciertos } from './data/conciertos.js'
import { duracion, hora, minutosTotales, motivoRechazo } from './utils/agenda.js'

function App() {
  const [filtroArtista, setFiltroArtista] = useState('')
  const [filtroGenero, setFiltroGenero] = useState('')
  const [agenda, setAgenda] = useState(() => conciertos.filter(({ id }) => [1, 3, 4, 6, 7].includes(id)))
  const [idBuscado, setIdBuscado] = useState('')
  const [mensaje, setMensaje] = useState('')

  const conciertosVisibles = [...conciertos]
    .filter((concierto) => concierto.artista.toLowerCase().includes(filtroArtista.trim().toLowerCase()))
    .filter((concierto) => filtroGenero === '' || concierto.genero === filtroGenero)
    .sort((a, b) => a.inicio - b.inicio)

  function agregarConcierto(concierto) {
    const rechazo = motivoRechazo(agenda, concierto)

    if (rechazo) {
      setMensaje(rechazo)
      return
    }

    setAgenda((agendaActual) => [...agendaActual, concierto])
    setMensaje(`${concierto.artista} se añadió a la agenda.`)
  }

  function quitarConcierto(id) {
    setAgenda((agendaActual) => agendaActual.filter((concierto) => concierto.id !== id))
    setMensaje(`Se quitó el concierto ${id} de la agenda.`)
  }

  function manejarEnvio(evento) {
    evento.preventDefault()
    const concierto = conciertos.find((item) => item.id === Number(idBuscado))

    if (!concierto) {
      setMensaje('Introduce un ID de concierto válido (1–7).')
      return
    }

    agregarConcierto(concierto)
  }

  return (
    <>
      <Cabecera titulo="Festival React 2026" />
      <main className="agenda">
        <section aria-labelledby="cartel-titulo">
          <h2 id="cartel-titulo">Cartel</h2>
          <div className="filtros">
            <label>
              Buscar artista
              <input
                type="search"
                value={filtroArtista}
                onChange={(evento) => setFiltroArtista(evento.target.value)}
                placeholder="Ej.: BRUMA"
              />
            </label>
            <label>
              Género
              <select value={filtroGenero} onChange={(evento) => setFiltroGenero(evento.target.value)}>
                <option value="">Todos</option>
                <option value="indie">Indie</option>
                <option value="rock">Rock</option>
                <option value="pop">Pop</option>
                <option value="folk">Folk</option>
              </select>
            </label>
          </div>
          <p className="contador" aria-live="polite">
            {conciertosVisibles.length} {conciertosVisibles.length === 1 ? 'concierto' : 'conciertos'}
          </p>
          <ul className="lista-conciertos">
            {conciertosVisibles.map((concierto) => (
              <li className="card" key={concierto.id}>
                <div>
                  <h3>{concierto.artista}</h3>
                  <p>{concierto.genero} · {hora(concierto.inicio)}–{hora(concierto.fin)}</p>
                </div>
                <button type="button" onClick={() => agregarConcierto(concierto)}>
                  Añadir
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="agenda-titulo">
          <h2 id="agenda-titulo">Mi agenda</h2>
          <form className="formulario" onSubmit={manejarEnvio}>
            <label htmlFor="id-concierto">Añadir por ID</label>
            <input
              id="id-concierto"
              type="number"
              min="1"
              max="7"
              value={idBuscado}
              onChange={(evento) => setIdBuscado(evento.target.value)}
              placeholder="1–7"
            />
            <button type="submit">Añadir a la agenda</button>
          </form>
          {mensaje && <p className="mensaje" role="status">{mensaje}</p>}
          {agenda.length === 0 ? (
            <p>Aún no has añadido conciertos.</p>
          ) : (
            <ul className="lista-conciertos">
              {agenda
                .slice()
                .sort((a, b) => a.inicio - b.inicio)
                .map((concierto) => (
                  <li className="card" key={concierto.id}>
                    <div>
                      <h3>{concierto.artista}</h3>
                      <p>
                        {hora(concierto.inicio)}–{hora(concierto.fin)} · {duracion(concierto)} min
                      </p>
                    </div>
                    <button type="button" onClick={() => quitarConcierto(concierto.id)}>
                      Quitar
                    </button>
                  </li>
                ))}
            </ul>
          )}
          <p className="total">Tiempo total: {minutosTotales(agenda)} minutos</p>
        </section>
      </main>
    </>
  )
}

export default App