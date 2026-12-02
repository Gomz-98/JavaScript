
function palindrome(str){
    let reverse="";
    for(let i=str.length -1; i>=0; i--){
        reverse+=str[i];
    }
    if(str===reverse){
        console.log("Palindrome")
    }
    
    else{
        console.log("Not a Palindrome")
    }
}
(palindrome("madam"))


function reverseArray(arr){
    
    let left=0;
    let right=arr.length -1;
   
    while(right>left){
        let temp=arr[left];
        arr[left]=arr[right];
        arr[right]=temp;

        left++;
        right--;
    }
    
    return arr;
    
    }
    console.log(reverseArray([1,2,3,4,5]));

    function findLargest(arr) {
  let largest = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }
  return largest;
}
console.log(findLargest([1,2,3,4,5,]));

let array=[10,20,10,30,20,40]
let set = new Set(array)
console.log(set)


let year=2026
if(year%4==0){
        console.log("Leap year")
    }
else if(year%400==0){
    console.log("Leap year")
}
else if(year%100==0){
    console.log("Leap year")
}
else{
    console.log("Not a Leap year")
}

//sum in array//

let numbers =[10,20,30];
let sum = 0;
for (let i of numbers) {
  sum=sum+i;
}
console.log(sum); 

//Factorial without using array//

let num=5;
let startvalue=1;
for(let i=1; i<=num; i++){
    startvalue=startvalue*i
}
console.log("Factorial of a given number 5 is", startvalue)


//Factorial in array//

let number=[1,2,3,4,5];
let multiple=1;
for(let i=1; i<number.length; i++){
    multiple=multiple*number[i];
}
console.log(multiple);

//factorial without using map//

let n = [1, 2, 3, 4];
for (let i=1; i < n.length; i++){

         n[i]=n[i]*2;
}
console.log(n);

// sum in array without using map//

let a = [1, 2, 3, 4];
for (let i=1; i < a.length; i++){
         a[i]=a[i]+5;
}
console.log(a);

//filter even number in array without using filter//
let ab = [1, 2, 3, 4, 5, 6];
let even = [];
for (let i of ab) {
  if (i % 2 === 0) {
    even.push(i);
  }
}
console.log(even);
