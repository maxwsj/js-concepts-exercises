// Arredonde para cima o número `4.2`.
const integerNumber = 4.2;
// console.log(Math.ceil(integerNumber));

// Dado o tempo estimado em horas fracionárias (ex: 3.1h), calcule o número total de dias (sempre arredondando para cima).
function dayTimeCalc(hour) {
   return Math.ceil(hour / 24);
}

// console.log(dayTimeCalc(25));

// Calcule quantos carros completos são necessários para transportar `37` pessoas em carros de `4` lugares.
function carTransport(peopleQty) {
   return Math.ceil(peopleQty / 4);
}

// console.log(carTransport(37));

// Arredonde qualquer número negativo (ex: `2.8`) para cima (ainda mais próximo de zero).

function numberRounding(number) {
   return Math.ceil(number);
}

// console.log(numberRounding(-2.8));

// Dado um valor de compra e o valor de parcelas, calcule o número mínimo de parcelas necessárias.
function paymentCalculator(productPrice, numOfPortions) {
   return Math.ceil(productPrice / numOfPortions);
}
console.log(paymentCalculator(388, 12));
