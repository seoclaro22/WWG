// Comprobacion de schemaDates. Ejecutar: npx tsx lib/event-night.check.ts
import assert from 'node:assert/strict'
import { schemaDates } from './event-night'

// Invierno, antes de medianoche.
assert.deepEqual(schemaDates('2026-12-31T22:00:00+00:00', '2027-01-01T05:00:00+00:00'),
  { startDate: '2026-12-31T22:00:00+01:00', endDate: '2027-01-01T05:00:00+01:00' })
// Verano y de madrugada: guardado el viernes 7, empieza de verdad el sabado 8.
assert.deepEqual(schemaDates('2026-08-07T00:30:00+00:00', '2026-08-07T06:00:00+00:00'),
  { startDate: '2026-08-08T00:30:00+02:00', endDate: '2026-08-08T06:00:00+02:00' })
// Cruza el cambio de hora del 25 de octubre.
assert.deepEqual(schemaDates('2026-10-24T23:00:00+00:00', '2026-10-25T06:00:00+00:00'),
  { startDate: '2026-10-24T23:00:00+02:00', endDate: '2026-10-25T06:00:00+01:00' })
// Sin hora de fin no se inventa una.
assert.deepEqual(schemaDates('2026-08-07T23:00:00+00:00'), { startDate: '2026-08-07T23:00:00+02:00' })
console.log('ok')
