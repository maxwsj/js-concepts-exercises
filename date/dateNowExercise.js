// Obtenha o timestamp atual em milissegundos.
const dateNow = Date.now();
// console.log(dateNow);

// Calcule quanto tempo se passou desde o timestamp `1650000000000`.
const hasPassed = Date.now() - 1650000000000;
// console.log(hasPassed);

// Armazene a hora de início de um processo com `Date.now()` e depois calcule o tempo total ao final.
function startTimeOfaProcess() {
   const startTime = Date.now();

   setTimeout(() => {
      const endTime = Date.now();
      const totalTimeMs = endTime - startTime;

      console.log(`Tempo total do processo: ${totalTimeMs} ms`);
      console.log(`≈ ${Math.floor(totalTimeMs / 1000)} segundos`);
   });
}

startTimeOfaProcess();

// Crie uma função `tempoRestante(timestampFuturo)` que calcule quantos milissegundos faltam.
function timeRemaining(futureTimestamp) {
   const now = Date.now();
   const remainingMs = futureTimestamp - now;
   return remainingMs > 0 ? remainingMs : 0;
}

const futureTime = Date.now() + 3000;
// console.log(timeRemaining(futureTime));

// Converta `Date.now()` em segundos (dividindo por 1000 e arredondando).
const now = Math.ceil(Date.now() / 1000);

console.log(`NOW: ${now}`);
