const name = "Siddharth"
const repoCount = "10"

// console.log(name + repoCount + " value"); outdated

//string interpolation

console.log(`hello my name is ${name} and my Repo Count is ${repoCount}`);


const gameName = new String('Siddharth-commet')

console.log(typeof name);
console.log(typeof gameName);
console.log(gameName.__proto__);
console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(0));

console.log(gameName.indexOf('h'));

const newString = gameName.substring(0,4);
console.log(newString);

const anoterString = gameName.slice(-8,4);
console.log(anoterString);

const newStringOne = "  Siddhart   ";
console.log(newStringOne.trim());

const url = 'hhtps://sidd.com/Siddhart commet';
console.log(url.replace(' ','-'));
console.log(url);
console.log(url.includes('commet'));

console.log(url.split('/'));




