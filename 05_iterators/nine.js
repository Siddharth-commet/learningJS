//reduce js mdn
const myNums = [1,2,3,4,5,6,7,8,9]

const myTotal = myNums.reduce((acc,currval)=>{
    console.log(`acc: ${acc} and currval: ${currval}`)
    return acc+currval;
},0)



console.log(myTotal)

let courses = [{
    itemName: "Python Course",
    price: 2999
    },
    {
        itemName: "JS Course",
        price: 3999
    },
    {
        itemName: "Mobile Dev Course",
        price: 4999
    },
    {
        itemName: "Data Science Course",
        price: 2999
    },
    {
        itemName: "Web3 Course",
        price: 12999
    }   
]

let cartValue = courses.reduce((acc,currval)=> acc + currval.price,0)
console.log(cartValue);