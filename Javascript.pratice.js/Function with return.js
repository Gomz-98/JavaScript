
//function with return value//

function add(a,b){
    return a+b
}

let sum=add(8,65);
console.log(sum);


//Arrow function//
let digit=(x,y)=>x+y
console.log(digit(75,45))

let divide=(c,d)=>c/d
console.log(divide(20,5))

//function with return value to add two numbers//

function add(a,s){
    return a+s
}

let call=add(45,78)
console.log(call)

//function with return value to subtract two numbers//

function subtract(g,h){
    return g-h
}

let result=subtract(88,65)
console.log(result)

//funtion with return value to multiply three numbers//

function multiply(p,q,r){
    return p*q*r
}

let m=multiply(2,3,2)
console.log(m)

//function with return value to divide two numbers//
function division(r,s){
    return r/s
}
let d=division(40,8)
console.log(d)

//function to find the square root of a number//

function getsquareroot(k){
    return Math.sqrt(k)
}
let sqrt=getsquareroot(64)
console.log(sqrt)

//create a arrow function to add two numbers//

let e=(e,b)=>(e+b)
console.log(e(45,25))

//create arrow function to subtract two numbers//

let r=(u,i)=>(u-i)
console.log(r(89,110))

//create a arrow function to check whether a number is positive or negative//

let val=(n)=>{
    if(n>0){
        return "Postive"
    }
    else if(n<0){
        return "Negative"
       }
    else{
       "Zero"
    }
}

console.log(val(6))
console.log(val(-5))

//Create an arrow function to find the largest of three numbers//

let verifylargest=(x,y,z)=>{
    return Math.max(x,y,z)
}

console.log(verifylargest(54,89,76))
console.log(verifylargest(23,45,64))