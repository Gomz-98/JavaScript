//For in loop//

let details={
    "Name":"Gomathi",
    "Age":12
};
for(let y in details){
    console.log(y, details[y]);
}

//For of loop//

let numbers=[1,2,3,4,5,6,7,8,8,9,7];
for(let x of numbers){
    console.log(x);
}


//Print two tables using for loop//
let b=2;

for(let i=1; i<=10; i++){
    console.log("2X"+ i + "=" + (i*b))
}


//To reverse a string//

let n="Ashok";

for(let i=n.length -1; i>=0; i--){
    console.log(n[i]);
}

//function with parameter//

function sum(a,b){
    console.log(a+b);
}
sum(10,5);

//function with return//

function subtract(a,b){
    return a-b;
}
  console.log(subtract(20,14));

  //function expression//
  const res=sum(15,16)
  console.log(res);

  //function with arrow//
  const f=(a,b)=>a+b;
  console.log(f(15,16));

