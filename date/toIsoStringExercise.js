// Converta a data atual para o formato ISO.
const now = new Date();
console.log(now.toISOString());

// Pegue a data `"2025-07-29T12:00:00.000Z"` e transforme em uma string ISO.
const newDate = new Date('2025-07-29T12:00:00.000Z');
console.log(newDate.toISOString());

// Use `.toISOString()` para salvar uma data no banco (formato UTC padrão).

// Gere um log de atividade com timestamp ISO.

// Compare duas datas em formato ISO para saber qual vem antes (ordenação).
