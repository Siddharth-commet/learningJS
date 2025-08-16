const myObjects ={

    js:"JavaScript",
    cpp:"C++",
    rb:"Ruby",
    swift: "swift by apple"
}

for (const key in myObjects) {
    console.log(`${key} shortcut is for ${myObjects[key]}`);
}

const programming = ["js","rb","py","java","cpp"]

for (const key in programming) {
    console.log(programming[key])
        
}

console.log("======================")

programming.forEach( function (item) {
    console.log(item);
}  )

programming.forEach( (item)=> {
    console.log(item);
} )

console.log("Print me Daddy!")

programming.forEach((item,index,programming) => {
    console.log(item,index,programming)
})



const myCoding = [
    {
        languageName: "Java",
        fileNAme: "Java"

    },
    
    {
        languageName: "python ",
        fileNAme: "py"

    },
    
    {
        languageName: "C++",
        fileNAme: "cpp"

    }
]

console.log("Print me Daddy!")

myCoding.forEach( (item)=> {
    console.log(item.languageName)
} )