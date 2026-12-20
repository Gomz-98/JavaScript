//1.To reverse a string using function//

function string(str){
    let reverse="";
    for(let i=str.length - 1; i>=0; i--){
        reverse+=str[i];
    }
        return reverse;
}
console.log(string('Playwright Testing'));

//2.To reverse a order of words in a sentence//

function n(sentence){
    let words=sentence.trim().split(" ");
    for(let left=0, right=words.length -1; left<right; left++, right--){
        [words[left],words[right]]=[words[right],words[left]];
    }
    return words.join(" ");
}
console.log(n("This is automation"));

//3.To reverse a words in a sentence without changing the order of words//

function reverseeachword(sentence){
    let words=sentence.split(" ");
    for(let i=0; i<words.length; i++){
        let reversed=" ";
        for(let letter of words[i]){
            reversed=letter+reversed;
        }
        words[i]=reversed;

    }
    return words.join(" ");
}
console.log(reverseeachword("This is automation"));

//4.To check whether a string is palindrome or not//

function isPalindrome(str){
    let reversed="";
    for(let i=str.length -1; i>=0; i--){
        reversed+=str[i];
        
    }
    return reversed==str;
}
console.log(isPalindrome('playwright'));

//5.Count vowels and consonants in a string//

function countVowels(str) {
let vowels = 0, consonants = 0;
for (let char of str.toLowerCase()) {
if ('aeiou'.includes(char)) vowels++;
else if (char >= 'a' && char <= 'z') consonants++;
}
return { vowels, consonants };
}
console.log(countVowels('Automation Testing'));

//6.Count the frequency of each character//

function countCharacters(text) {
  let frequency ={};
  for (let char of text) {
    frequency[char] = (frequency[char] || 0) +1;
  }
  return frequency;
}
console.log(countCharacters('frequency'));

//7.find the most frequent character in a string//

function mostFrequentCharacter(str){
    if(str.length===0){
        return null;
    }
    let charCount = {};
  let maxChar = '';
  let maxCount = 0;
  for (let char of str) {
    charCount[char] = (charCount[char] || 0) + 1;
    if (charCount[char] > maxCount) {
      maxCount = charCount[char];
      maxChar = char;
    }
  }
  return {maxChar, maxCount};
}
console.log(mostFrequentCharacter("beekeeper",)); 

//8.Find the first non-repeating character//

function uniquecharacter(str){
    let count={};
    for(let char of str)
         count[char]=(count[char] || 0) +1;
        for (let char of str)
             if(count[char]===1)
            return {Nonrepeatingfirstcharacter: char};
        return null;
};
console.log(uniquecharacter("subsidy"));

//9. Find duplicate characters//
 
function findDuplicates(str){
    let charCount={};
    let duplicates=[];
    for(let char of str)
        charCount[char]=(charCount[char] || 0) +1;
    for(let char in charCount)
        if(charCount[char]>1){
            duplicates.push(char)
    }
    return duplicates;
}
console.log(findDuplicates("management"));

//10.Remove duplicates in a string//

let str="managemnent";
let uniquechars=[...new Set(str)].join("");
console.log(uniquechars);

//11.check whether two string are anagrams//

function isAnagram(str1,str2){
    let checkFirst=str1.replace("").toLowerCase();
    let checkSecond=str2.replace("").toLowerCase();
    if(checkFirst.length !== checkSecond.length){
        return false
    }
let charCount={};
for(let char of checkFirst){
    charCount[char]=(charCount[char] || 0) +1;
}
for(let char of checkSecond){
    if(!charCount[char])return false
    charCount[char];
}
return true;
}
console.log(isAnagram("Listen","Silent"))
console.log(isAnagram("Hello","World"))

//12.Capitalise the first letter in each word in a sentence

let text = "hello world from javascript";
let titleCase = text.replace(/\b\w/g, 
    (char) => char.toUpperCase());
console.log(titleCase); 

//13.Toggle the case the each character

const toggleCase = (str) =>
  str.split('').map((char) =>
      char === char.toUpperCase() ? char.toLowerCase() : char.toUpperCase()
    )
    .join('');

console.log(toggleCase("This is Automation Testing"))

//14.Compress a string (run-length encoding)

function compressStringLoop(str) {
    let compressed = '';
    let count = 1;
    for (let i = 0; i < str.length; i++) {
        if (str[i] === str[i + 1]) {
            count++;
        } else {
            compressed += count + str[i];
            count = 1;
        }
    }
    console.log(compressed);
}
compressStringLoop("aaabbccc");
compressStringLoop("heeellllooooo");

//15. Count occurrences of a word in a sentence

const sentence = "apple banana apple orange apple";
const target = "apple";
const count = sentence
  .toLowerCase()
  .split(" ")
  .filter(word => word === target.toLowerCase()).length;
console.log(count);

//16.check whether number is even or odd//

let z=8;
if(z%2==0){
    console.log("Even Number")
}
else(
    console.log("Odd Number")
)

//17.To check whether the year is leap year or not//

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

//18.To check whether a number is palindrome or not//

function isPalindrome(num){
    let reversed="";
    for(let i=num.length -1; i>=0; i--){
        reversed+=num[i];
         reversed==num;
    }
    return true;
}
console.log(isPalindrome(12321));

//19.swap using third variable//

let a=5;
let b=6;
let c=a;
a=b;
b=c;
console.log(a,b)

//20.swap without third variable//

let x=5;
let y=10;
[x,y]=[y,x]
console.log(x,y)

//21.To check Palindrome//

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

//22.Find the Largest of two numbers//

let s=54
let t=88
if(t>=s){
    console.log(" The largest number is", (t))
}
else if(s>=t){
    console.log("The largest number is", (s))
}
else{
    console.log("Both numbers are equal")
}

//23.Find the largest of three numbers//

let num1=88
let num2=64
let num3=98

let val
{
    val=Math.max(num1,num2,num3)
}
console.log(val)

//24.Sum of numbers 1 to 100//

let d=100;
let sum=0;
for(let i=1; i<=d; i++){ 
    sum+=i;
}
console.log(sum)

//25.Factorial of a number//

let r=5;
let total=1;
for(let i=1; i<=r; i++){
    total*=i
}
console.log(total)

//26.To store array in a list//
const numbers = [4, 7, 2];

for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}

//27.To get Square root//

const square = (number)=>{
    return number*number
} 
console.log(square(25))


//28.To print fizzbuzz numbers//

for(let i=1; i<=100; i++){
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

//29.Merge two arrays and remove duplicates//
let arr1 = [1, 2, 3, 4];
let arr2 = [3, 4, 5, 6];
const mergedUnique = [...new Set([...arr1,...arr2])]
console.log(mergedUnique)

//30. TO reverse an array//

function reverseArray(arr){
    let left=0;
    let right=arr.length-1;
while(left<right){
    const temp=arr[left];
     arr[left]=arr[right];
     arr[right]=temp;
    left++;
    right--;
}
    return arr;
}
console.log(reverseArray([1,2,3,4,5]))

//31.To sort an array//

function array(arr){
    return arr.sort()
}
console.log(array([10,87,56,44]))


//32.largest of two numbers//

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

//33.Largest of three numbers//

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

//34.To reverse a number//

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

//35.To check for an armstrong number//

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

//36.Find largest in an array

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

//37.sum in array//

let k =[10,20,30];
let l = 0;
for (let i of k) {
  l=l+i;
}
console.log(l); 

//38.Factorial without using array//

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

//39.factorial without using map//

let v = [1, 2, 3, 4];
for (let i=1; i < v.length; i++){

         v[i]=v[i]*2;
}
console.log(v);

//40.sum in array without using map//

let m = [1, 2, 3, 4];
for (let i=1; i < m.length; i++){
         m[i]=m[i]+5;
}
console.log(m);

//41.filter even number in array without using filter//

let ab = [1, 2, 3, 4, 5, 6];
let even = [];
for (let i of ab) {
  if (i % 2 === 0) {
    even.push(i);
  }
}
console.log(even);

//42.find the largest amd smallest number without Math.max

function minMax(arr){
    let min=arr[0]
    let max=arr[0]
    for(let num of arr){
        if(num>max)
            max=num;
        if(num<min)
            min=num;
    }
    return {max,min};
}
console.log(minMax([55,46,63,76,89]))

//43.Find the second largest number

function secondLargest(arr){
    let first=-Infinity;
    let second=-Infinity;
    for(let num of arr){
        if(num>first){second=first;first=num}
        if(num>second && num!=first)second=num;
    }
    return second;
}
console.log(secondLargest([10,14,56,45,32]))

//44.Check whether the number is prime
function isPrime(n) {
if (n < 2) return false;
for (let i = 2; i * i <= n; i++) {
if (n % i === 0) return false;
}
return true;
}
console.log(isPrime(29), isPrime(1), isPrime(51));

//45.Sum of digits of a number

function sumOfDigits(n) {
let sum = 0;
while (n > 0) {
sum += n % 10;
n = Math.floor(n / 10);
}
return sum;
}
console.log(sumOfDigits(9875));

//46.count the digits in a number

function countDigits(n) {
if (n === 0) return 1;
let count = 0;
n = Math.abs(n);
while (n > 0) { n = Math.floor(n / 10); count++; }
return count;
}
console.log(countDigits(4096012));

//47.check for a perfect number

function isPerfect(n) {
let sum = 0;
for (let i = 1; i < n; i++) if (n % i === 0) sum += i;
return sum === n;
}
console.log(isPerfect(28), isPerfect(12));

//48. Find the largest and smallest number without Math.max

function minMax(arr) {
let min = arr[0], max = arr[0];
for (const n of arr) {
if (n > max) max = n;
if (n < min) min = n;
}
return { min, max };
}
console.log(minMax([12, 45, 3, 67, 23]));

//49.













