import './App.css'
import Cabecera from './Cabecera.jsx'
import ConciertoCard from './ConciertoCard.jsx'

// Comentario de línea: datos ficticios del concierto
/* Comentario de bloque:
   este objeto se pasa como props a ConciertoCard */
const concierto = {
  artista: 'Eladio Carrión',
  genero: 'Trap',
  horario: '21:05 - 22:45',
}

function App() {
  return (
    <>
      <Cabecera titulo="Festival React 2026" />
      <main>
        <ConciertoCard
          artista={concierto.artista}
          genero={concierto.genero}
          horario={concierto.horario}
        />
      </main>
    </>
  )
}

export default App