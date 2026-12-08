'use strict';

const fn = (name, description, properties, required) => ({
  type: 'function',
  function: { name, description, parameters: { type: 'object', properties, required } },
});

const FIELDS = {
  monto: { type: 'number', description: 'Monto positivo.' },
  moneda: { type: 'string', enum: ['USD', 'VES'], description: 'Moneda que dijo el usuario; debe coincidir con la de la cuenta.' },
  cuenta_id: { type: 'integer', description: 'Dónde está el dinero (lista de cuentas).' },
  categoria_id: { type: 'integer', description: 'El motivo del movimiento (lista de categorías).' },
  descripcion: { type: 'string', description: 'Descripción corta, ej. "Perros calientes".' },
  fecha: { type: 'string', description: 'YYYY-MM-DD. Obligatoria si el usuario dice "ayer" o una fecha; omitir si es hoy.' },
};
const ID = { id: { type: 'integer', description: 'id de la lista de últimos movimientos.' } };

const TOOLS = [
  fn('registrar_movimiento', 'Registra un gasto o ingreso NUEVO.', FIELDS, ['monto', 'moneda', 'cuenta_id', 'categoria_id', 'descripcion']),
  fn('corregir_movimiento', 'Corrige un movimiento ya registrado. Envía solo los campos que cambian.', { ...ID, ...FIELDS }, ['id']),
  fn('eliminar_movimiento', 'Elimina un movimiento ya registrado.', ID, ['id']),
  fn('ajustar_saldo', 'Fija el saldo actual de una cuenta cuando el usuario dice cuánto tiene ahora. Crea un ajuste por la diferencia.', {
    cuenta_id: FIELDS.cuenta_id,
    saldo: { type: 'number', description: 'Saldo que el usuario dice que tiene ahora.' },
    moneda: FIELDS.moneda,
  }, ['cuenta_id', 'saldo', 'moneda']),
];

module.exports = { TOOLS };
