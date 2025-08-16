const programming = ["js","rb","py","java","cpp"]

const language = programming.forEach( (item)=>{
    //console.log(item);
    return item
} )
console.log(language)

const myNums = [1,2,3,4,5,6,7,8,9,10]

const filterdNums = myNums.filter((num)=>{
    return num > 4
})

console.log(filterdNums);