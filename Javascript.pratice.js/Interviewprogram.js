//To reverse a string using function//
function string(str){
    let reverse="";
    for(let i=str.length - 1; i>=0; i--){
        reverse+=str[i];
    }
        return reverse;
}
console.log(string('Playwright Testing'));

//To reverse a order of words in a sentence//

function n(sentence){
    let words=sentence.trim().split(" ");
    for(let left=0, right=words.length -1; left<right; left++, right--){
        [words[left],words[right]]=[words[right],words[left]];
    }
    return words.join(" ");
}
console.log(n("This is automation"));

//To reverse a words in a sentence without changing the order of words//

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

//To check whether a string is palindrome or not//

function isPalindrome(str){
    let reversed="";
    for(let i=str.length -1; i>=0; i--){
        reversed+=str[i];
        
    }
    return reversed==str;
}
console.log(isPalindrome('playwright'));

//count vowels and consonants in a string//

function counVandC(str){
    let vowels=['a','e','i','o','u'];
    let consonants=['b','c','d','f','g','h','j','k','l','m','n','p','q','r','s','t','v','w','x','y','z'];
    let vowelCount=0;
    let consonantCount=0;
    str=str.toLowerCase();
    for(let char of str){
        if(vowels.includes(char)){
            vowelCount++;
        }
        else if(consonants.includes(char)){
            consonantCount++;
        } 
    }
    return {vowelCount,consonantCount};
}
console.log(counVandC('playwright'));

//Count the frequency of each character//

function countCharacters(text) {
  let frequency ={};

  for (let char of text) {
    frequency[char] = (frequency[char] || 0) +1;
  }
  return frequency;
}
console.log(countCharacters('frequency'));



