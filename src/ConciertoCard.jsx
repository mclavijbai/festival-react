function ConciertoCard({ artista, genero, horario }) {
  function manejarClic() {
    console.log(`Clic de prueba en la tarjeta de ${artista}`)
  }

  return (
    <article className="card">
      <h2>{artista}</h2>
      <p>Género: {genero}</p>
      <p>Horario: {horario}</p>
      <button onClick={manejarClic}>Probar clic</button>
    </article>
  )
}

export default ConciertoCard