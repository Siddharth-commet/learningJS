// function sayMyname(a,b){
//     console.log(a+b);
// }

function sayMyname(a,b){
    let result = a+b;
    return result
}

sayMyname(3,"a")

const result = sayMyname(3,5)
console.log(result)

function loginUserMessage(username) {
    if(!username){
        console.log("please enter a username");
        return;
    }
    return`${username} just logged in`
}
let message = loginUserMessage()
console.log(message)


function CalculateCartPrice(val1,val2,...num1){

    return num1;
}

console.log(CalculateCartPrice(200,300,500,1000))

let user ={
    username:"siddharth",
    age:18,
}

function handleObject(anyObject){
    console.log(`User name is ${anyObject.username} ane age is ${anyObject.age} `);
}

//handleObject(user);

handleObject({
    username:"Sid",
    age: 18
})

const myNewArray =[100,200,300,400]

function returnsecondValue(getaary) {
    return getaary[1];    
}

console.log(returnsecondValue([100,200,3000]))