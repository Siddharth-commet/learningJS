var c = 300;
let a = 300



if (true) {
    let a = 10;
    const b= 20;
    c = 30;
    console.log("inner: ",a)
}



console.log(a);
//console.log(b);
console.log(c);



function one() {
    const username = "siddharth";
    function two() {
        const website = "youtube";
        console.log(username);
    }
    //console.log(website);
    two();
}

one()


if (true) {
    const username = "Siddharth"
    if (username === "Siddharth") {
        const website ="Youtube";
        console.log(username+website);
    }
    //console.log(website);
}

//console.log(username);



//+++++++++++++++++++++++++++++interesting+++++++++++++++++++++++++++++

console.log(addon(4))

function addon(num) {
    return num+1;
}


console.log(addTwo(4))


const addTwo =function(num){
    return num+2;
}

