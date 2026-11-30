export function hora(minutos) {
  const horas = Math.floor(minutos / 60)
  const minutosRestantes = minutos % 60

  return `${String(horas).padStart(2, '0')}:${String(minutosRestantes).padStart(2, '0')}`
}

export function duracion(concierto) {
  return concierto.fin - concierto.inicio
}

export function solapan(conciertoA, conciertoB) {
  return conciertoA.inicio < conciertoB.fin && conciertoB.inicio < conciertoA.fin
}

export function motivoRechazo(agenda, concierto) {
  if (agenda.some((item) => item.id === concierto.id)) {
    return `El concierto ${concierto.id} ya está en la agenda.`
  }

  const conflicto = agenda.find((item) => solapan(item, concierto))

  if (conflicto) {
    return `Se solapa con ${conflicto.artista} (concierto ${conflicto.id}).`
  }

  return null
}

export function minutosTotales(agenda) {
  let total = 0

  for (const concierto of agenda) {
    total += duracion(concierto)
  }

  return total
}
