import { images, email, javascript, personNames, urls } from '../dummyData.js';

// Veja se o arquivo `"foto.jpg"` termina com `".jpg"`.
console.log(images.filter((image) => image.endsWith('.jpg')));

// Valide se um domínio de email termina com `"@gmail.com"`.
console.log(email.endsWith('@gmail.com'));

// Verifique se um texto termina com ponto `"."`.
console.log(javascript.endsWith('.'));

// Filtre nomes que terminam com `"son"`.
console.log(personNames.filter((name) => name.endsWith('son')));

// Em uma URL, veja se termina com `"/home"`.
console.log(urls.filter((url) => url.endsWith('/home')));
