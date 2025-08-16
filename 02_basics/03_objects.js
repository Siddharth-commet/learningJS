const JsUser = {
    name: "Siddharth",
    age: 18,
    location: "california",
    email: "sid@google.com",
    isLoggedIn: true,
    lastLoginDays: ["28-3-2025"]
}

console.log(JsUser.email)
console.log(JsUser["email"])


JsUser.email = "Siddhart@BlackRock.com"
//Object.freeze(JsUser)

console.log(JsUser.email)
JsUser.email = "Siddhart@Amazon.com"
console.log(JsUser.email)


JsUser.greeting = function(){

    console.log("hello JS user")
}



console.log(JsUser.greeting());
//console.log(JsUser.greeting);



JsUser.greeting2 = function(){

    console.log(`Hello JS user ${this.name}`);
}

console.log(JsUser.greeting2())



