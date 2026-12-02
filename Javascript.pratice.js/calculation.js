
//largest of two numbers//

function largestoftwo(a,b){
    if(a>b){
        return a;
    }
    else if(b>a){
        return b;
    }
    else{
        return "Both numbers are equal";
    }
}
console.log(largestoftwo(45,78))

//Largest of three numbers//

function largestOfThree(x,y,z){

    if(x>y & x>z){
        return x;
    }
    else if(y>x & y>z){
        return y;
    }
    else{
        return z;
    }
}

console.log(largestOfThree(89,56,47))

//To reverse a number//

function originalNumber(n){
let reversedNumber=0

while(n>0){
    digit=n%10;
    reversedNumber = reversedNumber*10 +digit;
    n=Math.floor(n/10);
}
    return reversedNumber;


}
console.log(originalNumber(78956));


//To check Palindrome//

function isPalindrome(num){
    if(num<0){
        return false;
    }

let actual=num;
let reverse=0; 

while(num>0){

    digit=num%10;
    reverse=reverse*10 +digit;
    num=Math.floor(num/10);

}
return actual===reverse;

}

console.log(isPalindrome(12121))

//To check for an armstrong number//

function isArmstrongNumber(n){

let originalnumber=n;
let addedvalue=0;
let power=String(n).length;

    while(n>0){
         let digit=n%10;
       addedvalue += digit ** power;
        n=Math.floor(n/10);
    }

        return n === addedvalue;
    
}
console.log(isArmstrongNumber(153))

//To print fizzbuzz//

for(let i=1; i<=5; i++){
  if(i%3==0 && i%5==0){
    console.log('FizzBuzz')
  }

  else if(i%3==0){
  console.log('Fizz')
  }

  else if(i%5==0){
    console.log('Buzz')
  }

  else{
    console.log(i)
  }
  
}

//To check fibonacci series upto N terms//

let p=0;
let q=1;
let no=5;

for(let i=1; i<=no; i++){
    
    console.log(p)

    r=p+q
    p=q
    q=r
}

//To reverse a string//

function reversedString(str){

    let reversed='';

    for(let i=str.length - 1; i>=0; i--){

        reversed += str[i];

    }
        return reversed;

}

console.log(reversedString('Gomathi'))

//To reverse a sentence//

function reversedSentence(str){

    let reversed=('');

    for(let i=str.length - 1; i>=0; i--){

        reversed += str[i];

    }

        return reversed;
}

console.log(reversedSentence("This is Playwright Automation"))

// To swap a sentence//

function reverseWords(sentence){

    let words=sentence.split("");
    let left=0;
    let right=words.length -1;

    while(left < right){

        const temp=words[left];
        words[left]=words[right];
        words[right]=temp;

        left++;
        right--;
    }

            return words.join("");
}

console.log(reverseWords("Practice makes Perfect"))


function removeDuplicates(array){

    return array.filter((value,index)=>array.indexOf(value)===index);
}
console.log(removeDuplicates([1,1,2,2,3,4,4,5]))

