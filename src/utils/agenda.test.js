import assert from 'node:assert/strict'
import test from 'node:test'
import { conciertos } from '../data/conciertos.js'
import { duracion, hora, minutosTotales, motivoRechazo, solapan } from './agenda.js'

const porId = (id) => conciertos.find((concierto) => concierto.id === id)

test('formatea horas y calcula la duración total de la agenda', () => {
  const agenda = [1, 3, 4, 6, 7].map(porId)

  assert.equal(hora(1100), '18:20')
  assert.equal(duracion(porId(1)), 45)
  assert.equal(minutosTotales(agenda), 225)
})

test('rechaza horarios solapados y permite conciertos compatibles', () => {
  assert.equal(solapan(porId(1), porId(2)), true)
  assert.equal(motivoRechazo([porId(1)], porId(2)), 'Se solapa con BRUMA (concierto 1).')
  assert.equal(solapan(porId(1), porId(3)), false)
  assert.equal(motivoRechazo([porId(1)], porId(3)), null)
})

test('rechaza un ID que ya está en la agenda', () => {
  assert.equal(motivoRechazo([porId(1)], porId(1)), 'El concierto 1 ya está en la agenda.')
})

test('combina correctamente artista y género en los datos del cartel', () => {
  const brumaIndie = conciertos.filter(
    (concierto) => concierto.artista === 'BRUMA' && concierto.genero === 'indie',
  )
  const brumaRock = conciertos.filter(
    (concierto) => concierto.artista === 'BRUMA' && concierto.genero === 'rock',
  )

  assert.equal(brumaIndie.length, 1)
  assert.equal(brumaRock.length, 0)
})
