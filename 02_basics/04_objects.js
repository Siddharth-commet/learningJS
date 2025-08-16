const tinderUser = new Object()

tinderUser.id = "sid123"
tinderUser.name = "Sid"
tinderUser.isLoggedIn = false


// console.log(tinderUser);

let regularUser ={

    email: "someone@gmail.com",
    fullname: {
        userFullName: {
            firstname: "Siddharth",
            lastname: "Jhamb"
        }
    }
}


console.log(regularUser.fullname.userFullName.firstname)

let obj1={
    1:"A",
    2:"B",
}

let obj2={
    3:"a",
    4:"b",
}

//const obj3= {obj1,obj2}

const obj4 = Object.assign({},obj1,obj2)
console.log(obj4)

const obj5 = {...obj1,...obj2}
console.log(obj5)


console.log(tinderUser);
console.log(Object.keys(tinderUser));
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser));

console.log(tinderUser.hasOwnProperty('isLoggedin'));



//destructuring

const course ={
    coursename:"js in hindi",
    price : "999",
    courseInstructor: "Siddharth"
}

// const {courseInstructor:instructor} = course

// console.log(courseInstructor)

// {
//     "name":"hitesh",
//     "coursename": "js in hindi",
//     "price":"free"

// }






