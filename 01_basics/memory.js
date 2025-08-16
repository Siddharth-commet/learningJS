// =================================Memory================

// Stack(Primitive) == value/copy
//Heap (Non-primitive) == reference



//Stack
let myYoutubename = "Siddharth"

let anotherName = myYoutubename

anotherName = "CoffeeCode"

console.log(anotherName)
console.log(myYoutubename)


//HEAP
let user1 = {

    email:  "user@gmail.com",
    upi:  "user@ybl"
}
let user2 = user1

user2.email = "userSid@gmail.com"

console.log(user1.email);
console.log(user2.email);