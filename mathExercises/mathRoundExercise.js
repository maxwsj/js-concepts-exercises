// Arredonde `4.6` para o inteiro mais próximo.
const integer = 4.6;
// console.log(Math.round(integer));

// Faça uma função que arredonda uma nota de 0 a 10 com uma casa decimal para o inteiro mais próximo.
const studentGrade = 8.44;
// console.log(Math.round(studentGrade.toFixed(1)));

// Calcule a média de três notas e arredonde o resultado.
const studentGradeA = 8.44;
const studentGradeB = 5.44;
const studentGradeC = 3.44;

const avgGrade = Math.round(studentGradeA + studentGradeB + studentGradeC / 3);
// console.log(avgGrade);

// Em uma calculadora de IMC, arredonde o valor final para facilitar a leitura.
function calculateIMC(weight, height) {
   return Math.round(weight / height ** 2);
}
console.log(calculateIMC(80, 1.71));

// Arredonde o valor `3.5` e observe o comportamento: para cima ou para baixo?
const integerR = 3.5;
console.log(Math.round(integerR));
