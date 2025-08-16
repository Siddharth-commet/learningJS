// primitive

// 7 types: String,Number,boolean,null,undefined,symbol,BigInt


const score = 100
const scorevalue =100.3
const Loggedin = false
const Temp = null

let userEmail;
const id = Symbol('123');
const anotherId = Symbol('123')

console.log(id===anotherId);

const BigNumber = 65698799511223369n

//==============================================
// Refrence (Non primitive):

//Array, objects, Functions,

const heros =['BatMan', 'naagraj','doga'];

let Obj = {
    firstName : "Siddharth",
    age : 18,
}

const Myfunc = function(){
    console.log("hello World");

}


console.log(typeof BigNumber);

console.log(typeof Myfunc)


