import {
   javascript,
   personNames,
   productsList,
   urls,
   images,
} from '../dummyData.js';

// Verifique se a string `"JavaScript"` começa com `"Java"`.
console.log(javascript.startsWith('Java'));

// Em um array de nomes, filtre os que começam com `"A"`.
console.log(personNames.filter((name) => name.startsWith('A')));

// Valide se um código de produto começa com `"PRD-"`.
console.log(productsList.filter((product) => product.name.startsWith('PRD-')));

// Cheque se uma URL começa com `"https"`.
console.log(urls.filter((url) => url.startsWith('https')));

// Veja se o nome de arquivo começa com `"img_"`.
console.log(images.filter((image) => image.startsWith('img_')));
