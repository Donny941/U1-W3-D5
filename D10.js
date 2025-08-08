/*
REGOLE
- Tutte le risposte devono essere scritte in JavaScript
- Se sei in difficoltà puoi chiedere aiuto a un Teaching Assistant
- Puoi usare Google / StackOverflow ma solo quanto ritieni di aver bisogno di qualcosa che non è stato spiegato a lezione
- Puoi testare il tuo codice in un file separato, o de-commentando un esercizio alla volta
- Per farlo puoi utilizzare il terminale Bash, quello di VSCode o quello del tuo sistema operativo (se utilizzi macOS o Linux)
*/

// JS Basics

/* ESERCIZIO A
  Crea una variabile chiamata "sum" e assegnaci il risultato della somma tra i valori 10 e 20.
*/
let sum = 10 + 20;
console.log(sum);

console.log("###############################");
/* ESERCIZIO B
Crea una variabile chiamata "random" e assegnaci un numero casuale tra 0 e 20 (deve essere generato dinamicamente a ogni esecuzione).
*/
let random = Math.floor(Math.random() * 20) + 1;
console.log(random);
console.log("###############################");
/* ESERCIZIO C
Crea una variabile chiamata "me" e assegnaci un oggetto contenente le seguenti proprietà: name = il tuo nome, surname = il tuo cognome, age = la tua età.
*/
let me = {
  name: "Alan",
  surname: "Donati",
  age: 30,
};

console.log(me);
console.log("###############################");
/* ESERCIZIO D
Crea del codice per rimuovere programmaticamente la proprietà "age" dall'oggetto precedentemente creato.
*/
delete me.age;
console.log(me);

console.log("###############################");
/* ESERCIZIO E
Crea del codice per aggiungere programmaticamente all'oggetto precedentemente creato un array chiamato "skills", contenente i linguaggi di programmazione che conosci.
*/
me.skills = ["HTML, CSS, JS"];
console.log(me);
console.log("###############################");
/* ESERCIZIO F
Crea un pezzo di codice per aggiungere un nuovo elemento all'array "skills" contenuto nell'oggetto "me".
*/
me.skills.push("C#");
console.log(me.skills);
console.log("###############################");
/* ESERCIZIO G
Crea un pezzo di codice per rimuovere programmaticamente l'ultimo elemento dall'array "skills" contenuto nell'oggetto "me".
*/
me.skills.pop();
console.log(me.skills);
console.log("###############################");
// Funzioni

/* ESERCIZIO 1
Crea una funzione chiamata "dice": deve generare un numero casuale tra 1 e 6.
*/
const dice = function () {
  let random = Math.ceil(Math.random() * 6);
  return random;
};
let launchDice = dice();
console.log(launchDice);
console.log("###############################");
/* ESERCIZIO 2
Crea una funzione chiamata "whoIsBigger" che riceve due numeri come parametri e ritorna il maggiore dei due.
*/
const whoIsBigger = function (a, b) {
  if (a > b) {
    return console.log(`${a} is Bigger number!`);
  } else if (b > a) {
    return console.log(`${b} is Bigger number!`);
  }
};

whoIsBigger(100, 50);
whoIsBigger(20, 50);
console.log("###############################");
/* ESERCIZIO 3
Crea una funzione chiamata "splitMe" che riceve una stringa come parametro e ritorna un'array contenente ogni parola della stringa.

Es.: splitMe("I love coding") => ritorna ["I", "Love", "Coding"]
*/
const splitMe = function (string) {
  let stringArray = [];
  let words = string.split(" ");

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    let upper = word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    stringArray.push(upper);
  }

  return stringArray;
};

let splitted = splitMe("I love coding");

console.log(splitted);

console.log("###############################");
/* ESERCIZIO 4
Crea una funzione chiamata "deleteOne" che riceve una stringa e un booleano come parametri.
Se il valore booleano è true la funzione deve ritornare la stringa senza il primo carattere,
altrimenti la deve ritornare senza l'ultimo.
*/
const deleteOne = function (string, boolean) {
  if (boolean === true) {
    return string.slice(1);
  } else if (boolean === false) {
    return string.slice(0, -1);
  }
};
const deleted = deleteOne("EPICODE", true);
console.log(deleted);
const deleted2 = deleteOne("EPICODE", false);
console.log(deleted2);
console.log("###############################");
/* ESERCIZIO 5
Crea una funzione chiamata "onlyLetters" che riceve una stringa come parametro e la ritorna eliminando tutte le cifre numeriche.

Es.: onlyLetters("I have 4 dogs") => ritorna "I have dogs"
*/
// TODO
const onlyLetters = function (string) {
  const arrayTest = [];

  for (let i = 0; i < string.length; i++) {
    const checkOne = string[i];
    if (isNaN(checkOne) || checkOne === " ") {
      arrayTest.push(checkOne);
    }
  }
  return arrayTest.join("");
};

let testOnlyLetter = onlyLetters("I have 4 cats and 3 dogs");

console.log(testOnlyLetter);
console.log("###############################");
/* ESERCIZIO 6
Crea una funzione chiamata "isThisAnEmail" che riceve una stringa come parametro e ritorna true se la stringa è un valido indirizzo email.
*/
const isThisAnEmail = function (string) {
  if (string.includes("@") && string.includes(".")) {
    return true;
    // console.log("Mail valid!");
  } else {
    // console.log("Mail not valid!");
    return false;
  }
};
// isThisAnEmail("giampierggioggero@bellavita.com");
// isThisAnEmail("giampierggioggero@bellavitacom");
// isThisAnEmail("giampierggioggerobellavita.com");

let validEmail = isThisAnEmail("giampierggioggero@bellavita.com");

let validEmail1 = isThisAnEmail("giampierggioggerobellavita.com");

console.log(validEmail);

console.log(validEmail1);

console.log("###############################");
/* ESERCIZIO 7
Scrivi una funzione chiamata "whatDayIsIt" che ritorna il giorno della settimana corrente.
*/
let whatDayIsIt = function () {
  return new Date();
};

let date = whatDayIsIt();

console.log(date);

console.log("###############################");
/* ESERCIZIO 8
Scrivi una funzione chiamata "rollTheDices" che riceve un numero come parametro.
Deve invocare la precedente funzione dice() il numero di volte specificato nel parametro, 
e deve tornare un oggetto contenente una proprietà "sum":
il suo valore deve rappresentare il totale di tutti i valori estratti con le invocazioni di dice().
L'oggetto ritornato deve anche contenere una proprietà "values", contenente un array 
con tutti i valori estratti dalle invocazioni di dice().

Example:
rollTheDices(3) => ritorna {
  sum: 10
  values: [3, 3, 4]
  }
  */
let object = {};
let mySum = 0;
let numArray = [];
const rollTheDices = function (num) {
  for (let i = 0; i < num; i++) {
    let random = dice();
    numArray.push(random);
    mySum += random;
  }
  return (object = { sum: `${mySum}`, value: `${numArray}` });
};

rollTheDices(10);

console.log(object);

console.log("###############################");
/* ESERCIZIO 9
Scrivi una funzione chiamata "howManyDays" che riceve una
data come parametro e ritorna il numero di giorni trascorsi da tale data.
*/

let oldDate = new Date("2021-12-04");
let todayDate = new Date();

console.log(`Date: ${todayDate.toDateString()}`);

const dateDiff = function (oldDate) {
  let diffDate = Math.floor((todayDate - oldDate) / 86400000);
  return diffDate;
};

let dateResult = dateDiff(oldDate);

console.log(`The difference in day by: ${oldDate.toDateString()}, to today is: ${dateResult} days`);

console.log("###############################");
/* ESERCIZIO 10
Scrivi una funzione chiamata "isTodayMyBirthday" che deve ritornare true se oggi è il tuo compleanno, falso negli altri casi.
*/
// TODO
let birthDate = new Date("2021-8-08"); // ---- true
let birthDate1 = new Date("2021-8-10"); //----- false

const isTodayMyBirthday = function (birthDate) {
  let month = birthDate.getMonth();
  let day = birthDate.getDate();
  let monthNow = todayDate.getMonth();
  let dayNow = todayDate.getDate();

  if (month === monthNow && day === dayNow) {
    return true;
  } else {
    return false;
  }
};

let isMyBirth = isTodayMyBirthday(birthDate);
let isMyBirth1 = isTodayMyBirthday(birthDate1);
console.log(isMyBirth);
console.log(isMyBirth1);

console.log("###############################");
// Arrays & Oggetti
const movies = [
  {
    Title: "The Lord of the Rings: The Fellowship of the Ring",
    Year: "2001",
    imdbID: "tt0120737",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BN2EyZjM3NzUtNWUzMi00MTgxLWI0NTctMzY4M2VlOTdjZWRiXkEyXkFqcGdeQXVyNDUzOTQ5MjY@._V1_SX300.jpg",
  },

  {
    Title: "The Lord of the Rings: The Return of the King",
    Year: "2003",
    imdbID: "tt0167260",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BNzA5ZDNlZWMtM2NhNS00NDJjLTk4NDItYTRmY2EwMWZlMTY3XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg",
  },
  {
    Title: "The Lord of the Rings: The Two Towers",
    Year: "2002",
    imdbID: "tt0167261",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BNGE5MzIyNTAtNWFlMC00NDA2LWJiMjItMjc4Yjg1OWM5NzhhXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg",
  },
  {
    Title: "Lord of War",
    Year: "2005",
    imdbID: "tt0399295",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BMTYzZWE3MDAtZjZkMi00MzhlLTlhZDUtNmI2Zjg3OWVlZWI0XkEyXkFqcGdeQXVyNDk3NzU2MTQ@._V1_SX300.jpg",
  },
  {
    Title: "Lords of Dogtown",
    Year: "2005",
    imdbID: "tt0355702",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BNDBhNGJlOTAtM2ExNi00NmEzLWFmZTQtYTZhYTRlNjJjODhmXkEyXkFqcGdeQXVyNDk3NzU2MTQ@._V1_SX300.jpg",
  },
  {
    Title: "The Lord of the Rings",
    Year: "1978",
    imdbID: "tt0077869",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BOGMyNWJhZmYtNGQxYi00Y2ZjLWJmNjktNTgzZWJjOTg4YjM3L2ltYWdlXkEyXkFqcGdeQXVyNTAyODkwOQ@@._V1_SX300.jpg",
  },
  {
    Title: "Lord of the Flies",
    Year: "1990",
    imdbID: "tt0100054",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BOTI2NTQyODk0M15BMl5BanBnXkFtZTcwNTQ3NDk0NA@@._V1_SX300.jpg",
  },
  {
    Title: "The Lords of Salem",
    Year: "2012",
    imdbID: "tt1731697",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BMjA2NTc5Njc4MV5BMl5BanBnXkFtZTcwNTYzMTcwOQ@@._V1_SX300.jpg",
  },
  {
    Title: "Greystoke: The Legend of Tarzan, Lord of the Apes",
    Year: "1984",
    imdbID: "tt0087365",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BMTM5MzcwOTg4MF5BMl5BanBnXkFtZTgwOTQwMzQxMDE@._V1_SX300.jpg",
  },
  {
    Title: "Lord of the Flies",
    Year: "1963",
    imdbID: "tt0057261",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BOGEwYTlhMTgtODBlNC00ZjgzLTk1ZmEtNmNkMTEwYTZiM2Y0XkEyXkFqcGdeQXVyMzU4Nzk4MDI@._V1_SX300.jpg",
  },
  {
    Title: "The Avengers",
    Year: "2012",
    imdbID: "tt0848228",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BNDYxNjQyMjAtNTdiOS00NGYwLWFmNTAtNThmYjU5ZGI2YTI1XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg",
  },
  {
    Title: "Avengers: Infinity War",
    Year: "2018",
    imdbID: "tt4154756",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BMjMxNjY2MDU1OV5BMl5BanBnXkFtZTgwNzY1MTUwNTM@._V1_SX300.jpg",
  },
  {
    Title: "Avengers: Age of Ultron",
    Year: "2015",
    imdbID: "tt2395427",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BMTM4OGJmNWMtOTM4Ni00NTE3LTg3MDItZmQxYjc4N2JhNmUxXkEyXkFqcGdeQXVyNTgzMDMzMTg@._V1_SX300.jpg",
  },
  {
    Title: "Avengers: Endgame",
    Year: "2019",
    imdbID: "tt4154796",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_SX300.jpg",
  },
];

// NOTA: l'array "movies" usato in alcuni esercizi è definito alla fine di questo file

/* ESERCIZIO 11
Scrivi una funzione chiamata "deleteProp" che riceve un oggetto e una stringa come parametri; 
deve ritornare l'oggetto fornito dopo aver eliminato
in esso la proprietà chiamata come la stringa passata come secondo parametro.
*/
let objDelete = { name: "Alan", surname: "Donati", age: 30 };
console.log(objDelete);
const deleteProp = function (obj, string) {
  if (string in obj) {
    delete obj[string];
  }
};

deleteProp(objDelete, "surname");
console.log(objDelete);

console.log("###############################");
/* ESERCIZIO 12
Scrivi una funzione chiamata "newestMovie" che trova il film più 
recente nell'array "movies" fornito.
*/

const newestMovie = function () {
  let newest = movies[0];
  for (let i = 0; i < movies.length; i++) {
    const courrent = movies[i];
    if (parseInt(newest.Year) < parseInt(courrent.Year)) {
      newest = movies[i];
    }
  }
  return newest;
};

let newestFilm = newestMovie();
console.log(newestFilm);

console.log("###############################");
/* ESERCIZIO 13
Scrivi una funzione chiamata countMovies che ritorna il numero di film 
contenuti nell'array "movies" fornito.
*/
const countMovies = function () {
  return movies.length;
};
let count = countMovies();
console.log(count);

console.log("###############################");
/* ESERCIZIO 14
Scrivi una funzione chiamata "onlyTheYears" che crea un array con solamente gli anni di uscita dei film contenuti nell'array "movies" fornito.
*/
const onlyTheYears = function () {
  let onlyYears = [];
  for (let i = 0; i < movies.length; i++) {
    const movie = movies[i];
    onlyYears.push(movie.Year);
  }
  return onlyYears;
};

let onlyYear = onlyTheYears();
console.log(onlyYear);

console.log("###############################");
/* ESERCIZIO 15
  Scrivi una funzione chiamata "onlyInLastMillennium" che ritorna solamente i film prodotto nel 
  millennio scorso contenuti nell'array "movies" fornito.
*/
const onlyInLastMillennium = function () {
  let onlyLast = [];
  for (let i = 0; i < movies.length; i++) {
    const movie = movies[i];
    if (movie.Year < 2000) {
      onlyLast.push(movie);
    }
  }
  return onlyLast;
};
let onlyLast = onlyInLastMillennium();
console.log(onlyLast);

console.log("###############################");
/* ESERCIZIO 16
  Scrivi una funzione chiamata "sumAllTheYears" che ritorna la somma di 
  tutti gli anni in cui sono stati prodotti i film contenuti nell'array "movies" fornito.
*/
const sumAllTheYears = function () {
  let summed = 0;
  for (let i = 0; i < movies.length; i++) {
    const movie = movies[i];
    summed += parseInt(movie.Year);
  }
  return summed;
};

let summedYears = sumAllTheYears();
console.log(summedYears);

console.log("###############################");
/* ESERCIZIO 17
Scrivi una funzione chiamata "searchByTitle" che riceve una stringa come parametro e ritorna 
i film nell'array "movies" fornito che la contengono nel titolo.
*/
const searchByTitle = function (string) {
  let searched = [];
  for (let i = 0; i < movies.length; i++) {
    const movie = movies[i];
    if (movie.Title.toLowerCase().includes(string)) {
      searched.push(movie);
    }
  }
  return searched;
};
let searched = searchByTitle("end");
let searched1 = searchByTitle("gers");
console.log(searched);
console.log(searched1);

console.log("###############################");
/* ESERCIZIO 18
  Scrivi una funzione chiamata "searchAndDivide" che riceve una stringa come parametro e 
  ritorna un oggetto contenente due array: "match" e "unmatch".
  "match" deve includere tutti i film dell'array "movies" fornito 
  che contengono la stringa fornita all'interno del proprio titolo, 
  mentre "unmatch" deve includere tutti i rimanenti.
*/
const searchAndDivide = function (string) {
  let research = {
    match: [],
    unmatch: [],
  };
  for (let i = 0; i < movies.length; i++) {
    const movie = movies[i];
    if (movie.Title.toLowerCase().includes(string)) {
      research.match.push(movie);
    } else {
      research.unmatch.push(movie);
    }
  }
  return research;
};

let searchDivided = searchAndDivide("end");

console.log(searchDivided);

console.log("###############################");
/* ESERCIZIO 19
Scrivi una funzione chiamata "removeIndex" che riceve un numero come parametro 
e ritorna l'array "movies" fornito privo dell'elemento nella posizione ricevuta come parametro.
*/

const removeIndex = function (num) {
  for (let i = 0; i < movies.length; i++) {
    if (i === num) {
      movies.splice(i, 1);
    }
  }
  return movies;
};
let remover = removeIndex(3);
console.log(remover);

console.log("###############################");
// DOM (nota: gli elementi che selezionerai non si trovano realmente nella pagina)

/* ESERCIZIO 20
Scrivi una funzione per selezionare l'elemento dotato di id "container" 
all'interno della pagina.
*/
const container = document.getElementById("container");

console.log(container);
console.log("###############################");
/* ESERCIZIO 21
Scrivi una funzione per selezionare ogni tag <td> all'interno della pagina.
*/
const allTds = document.getElementsByTagName("td");
console.log(allTds);
console.log("###############################");
/* ESERCIZIO 22
Scrivi una funzione che, tramite un ciclo, stampa in console il 
testo contenuto in ogni tag <td> all'interno della pagina.
*/
const tdText = function () {
  let tds = document.querySelectorAll("td");
  for (let i = 0; i < tds.length; i++) {
    console.log(tds[i].textContent);
  }
};
tdText();
console.log("###############################");
/* ESERCIZIO 23
Scrivi una funzione per aggiungere un background di colore rosso a 
ogni link all'interno della pagina.
*/
let links = document.querySelectorAll("a");

const changeColor = function () {
  for (let i = 0; i < links.length; i++) {
    const link = links[i];
    link.className = "redBack";
  }
};

changeColor();
console.log("###############################");
/* ESERCIZIO 24
Scrivi una funzione per aggiungere un nuovo elemento alla lista non ordinata con id "myList".
*/
const ul = document.getElementById("myList");
console.log(ul);

const addLi = function () {
  let newLi = document.createElement("li");
  newLi.innerText = "!";
  ul.appendChild(newLi);
};

addLi();
console.log("###############################");
/* ESERCIZIO 25
Scrivi una funzione per svuotare la lista non ordinata con id "myList".
*/
const removeLi = function () {
  ul.remove("li");
};

removeLi();

/* ESERCIZIO 26
Scrivi una funzione per aggiungere ad ogni tag <tr> la classe CSS "test"
*/
const tr = document.querySelectorAll("tr");
const addClassTr = function () {
  for (let i = 0; i < tr.length; i++) {
    const singleTr = tr[i];
    singleTr.className = "test";
  }
};

addClassTr();
// [EXTRA] JS Avanzato

/* ESERCIZIO 27
Crea una funzione chiamata "halfTree" che riceve un numero come parametro e costruisce 
un mezzo albero di "*" (asterischi) dell'altezza fornita.

Esempio:
halfTree(3)

*
**
***

*/
const halfTree = function (num) {
  for (let x = 1; x <= num; x++) {
    let riga = "";
    for (let i = 0; i < x; i++) {
      riga += "*";
    }
    console.log(riga);
  }
};
halfTree(8);
console.log("###############################");
/* ESERCIZIO 28
Crea una funzione chiamata "tree" che riceve un numero come parametro e costruisce un albero
di "*" (asterischi) dell'altezza fornita.

Esempio:
tree(3)

*
***
*****

*/
// const tree = function (num) {
//   for (let i = 0; i < num; i++) {
//     if (i === 0) {
//       console.log("  *");
//     } else if (i === 1) {
//       console.log(" *** ");
//     } else if (i === 2) {
//       console.log("*****");
//     }
//   }
// };

// tree(3);

console.log("###############################");
/* ESERCIZIO 29
  Crea una funzione chiamata "isItPrime" che riceve un numero come parametro e 
  ritorna true se il numero fornito è un numero primo.
*/

/* Questo array viene usato per gli esercizi. Non modificarlo. */
