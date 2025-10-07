// Substitua a palavra `"Java"` por `"JavaScript"` na frase `"Eu gosto de Java"`.
const languagePreference = 'Eu gosto de Java';
// console.log(languagePreference.replace('Java', 'JavaScript'));

// Em um texto, troque todas as vírgulas por ponto e vírgula.
const dot = 'Eu, gosto, de, Java';
// console.log(dot.replace(/,/g, '.'));

// Troque o primeiro espaço em branco de uma frase por um traço.
console.log(languagePreference.replace(' ', '-'));

// Remova a palavra `"errado"` de uma string.
function erradoRemoval(string) {
   if (!string.includes('errado')) return;
   return string.replace('errado', '');
}
const erradoStr = 'Isso é errado';
// console.log(erradoRemoval(erradoStr));

// Substitua todas as ocorrências de `"a"` por `"@"` (utilizando expressão regular global).
function aCharRemoval(char) {
   if (!char.includes('a')) return;
   return char.replace(/a/g, '@');
}

console.log(aCharRemoval(languagePreference));
