// for


// for (let index = 0; index <= 10; index++) {
//     const element = index;
//     if(element==5){
//         console.log("5 is the number")
//     }
//     console.log(element);
// }


for (let i  = 0; i  <= 10; i++) {
    for(let j = 0; j <= 10; j++){
        console.log(`${i} * ${j} = ${i*j}`);
    }
}

// break and continue

for (let index = 0; index <= 20 ; index++) {

    if (index==5) {
        console.log(`deteted 5`);
        break;
    }
    console.log(`value of i is ${index}`);

}
