
let a=[10,50,30,40,80];
/*console.log(a.length);

a.push(20);
console.log(a);

a.pop();
console.log(a);

a.shift();
console.log(a);

a.unshift(60);
console.log(a);

let b=[56,60,80];
console.log(a.concat(b));

console.log(a.join(','));

console.log(a.slice(1,4));*/

let fruits=['Banana', 'Kiwi', 'Papaya', 'lichee'];

fruits.splice(1,3,'watermelon','grapes');
console.log(fruits);

console.log(fruits.reverse());

fruits.sort();
console.log(fruits);

console.log(fruits.includes('Pome'));

//let f=fruits.toString();
//console.log(f);

let f=fruits.at(2);
console.log(f);

console.log(Array.isArray(fruits));

delete fruits(2);
console.log(fruits);



