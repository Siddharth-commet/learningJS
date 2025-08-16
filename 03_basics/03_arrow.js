const user = {

    username: "Siddharth",
    price : 999,
    welcomeMessage: function(){
        console.log(`Welcome to website, ${this.username}`)
    }
}
user.welcomeMessage();
user.username = " Sam";
user.welcomeMessage();


console.log(this)//===> window object in browser

function Latte(){
    console.log(this);
}

Latte();


const Chai = ()=>{
    let username ="Siddharth";
    console.log(this.username)
}



const addTwo = (num1 , num2) =>{
    return num1 + num2;
}

const addTwo1 = (num1 , num2) =>   num1 + num2
const addTwo2 = (num1 , num2) =>   (num1 + num2)
const addTwo3 = (num1, num2) => ({username : "Siddharth"})
 



console.log(addTwo(2,6))
