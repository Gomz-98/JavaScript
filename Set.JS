
//To create or add a set//

let s=new Set()

s.add(45)
s.add(90)
s.add(56)
s.add(45)
s.add(89)
console.log(s)

//To find size//
console.log(s.size)

//To delete s//
s.delete(56)
console.log(s)

//To check particular element present or not//
console.log(s.has(89))

//To check value where set wont come//
for(let value of s){
    console.log(value)
}

//To clear the entire set//
s.clear()
console.log(s)


//To convert Array to Set// To remove duplicates//
let number=[10,20,30,40,50,60,10,20,80]
let myset=new Set(number)

console.log(myset)